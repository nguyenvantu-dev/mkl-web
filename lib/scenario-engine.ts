import { getServerClient } from '@/lib/supabase';
import type { DbSession, EngineReply, FlowConfig, FlowNode, ScenarioFlow } from '@/types/chatbot';

// null = not loaded yet, [] = loaded but empty
let flowCache: ScenarioFlow[] | null = null;

async function loadFlows(): Promise<ScenarioFlow[]> {
  if (flowCache !== null) return flowCache;
  const sb = getServerClient();
  const { data, error } = await sb
    .from('scenario_flows')
    .select('*')
    .eq('active', true);
  if (error) {
    console.error('[scenario-engine] loadFlows error:', error.message, error.code);
    return []; // don't cache on error so next call retries
  }
  flowCache = (data ?? []) as ScenarioFlow[];
  console.log('[scenario-engine] loaded flows:', flowCache.map((f) => f.id));
  return flowCache;
}

function validateCollect(text: string, type: 'phone' | 'email'): boolean {
  if (type === 'phone') return /^(0|\+84|84)\d{8,9}$/.test(text.replace(/[\s\-]/g, ''));
  if (type === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);
  return true;
}

function matchTrigger(flows: ScenarioFlow[], text: string): ScenarioFlow | null {
  const normalized = text.toLowerCase().trim();
  for (const flow of flows) {
    if (flow.trigger_keywords.some((k) => normalized.includes(k.toLowerCase()))) {
      return flow;
    }
  }
  return null;
}

function resolveOptionValue(node: FlowNode, text: string): string | null {
  if (!node.options) return null;
  // Exact value match
  const exact = node.options.find((o) => o.value === text);
  if (exact) return exact.value;
  // Label match (lowercase only, no stripping — preserves Vietnamese)
  const normalized = text.toLowerCase().trim();
  const byLabel = node.options.find((o) =>
    normalized.includes(o.label.toLowerCase().trim())
  );
  return byLabel?.value ?? null;
}

function withMainMenu(reply: EngineReply, flows: ScenarioFlow[]): EngineReply {
  const menu = flows.find((f) => f.id === 'main_menu');
  if (!menu) return reply;
  const startId = menu.config.start;
  const startNode = menu.config.nodes[startId];
  if (!startNode) return reply;
  const opts = [
    ...(startNode.options ?? []),
    ...(startNode.cta ?? []).map((c) => ({ label: c.label, value: `__url__${c.url}` })),
  ];
  return {
    ...reply,
    content: `${reply.content}\n\n${startNode.message}`,
    options: opts.length ? opts : undefined,
    sessionPatch: { current_flow_id: menu.id, current_node_id: startId },
  };
}

function isTerminal(reply: EngineReply): boolean {
  const p = reply.sessionPatch;
  return !!p && 'current_flow_id' in p && !p.current_flow_id && !p.status;
}

function nodeToReply(node: FlowNode, flowId: string, nodeId: string): EngineReply {
  // Merge regular options + CTA links into one array
  // CTA links use __url__ prefix so widget can distinguish
  const optionButtons = node.options ?? [];
  const ctaButtons = (node.cta ?? []).map((c) => ({ label: c.label, value: `__url__${c.url}` }));
  const allOptions = [...optionButtons, ...ctaButtons];

  let sessionPatch: EngineReply['sessionPatch'] = undefined;

  if (node.type === 'handoff') {
    sessionPatch = { status: 'waiting', current_flow_id: undefined, current_node_id: undefined };
  } else if (node.type === 'options' || node.type === 'collect') {
    sessionPatch = { current_flow_id: flowId, current_node_id: nodeId };
  } else if (node.type === 'message') {
    sessionPatch = node.next
      ? { current_flow_id: flowId, current_node_id: nodeId }   // park here, auto-advance on next input
      : { current_flow_id: undefined, current_node_id: undefined }; // terminal
  }

  return {
    content: node.message,
    message_type: node.type === 'options' ? 'options' : node.type === 'handoff' ? 'handoff_request' : 'text',
    options: allOptions.length > 0 ? allOptions : undefined,
    sessionPatch,
  };
}

export async function processScenario(
  session: DbSession,
  text: string,
): Promise<EngineReply | null> {
  const flows = await loadFlows();
  if (!flows.length) return null;

  // Case 1: session is in an active flow
  if (session.current_flow_id && session.current_node_id) {
    const flow = flows.find((f) => f.id === session.current_flow_id);
    if (!flow) return null;

    const config: FlowConfig = flow.config;
    const currentNode = config.nodes[session.current_node_id];
    if (!currentNode) return null;

    if (currentNode.type === 'options') {
      const nextNodeId = resolveOptionValue(currentNode, text);
      if (!nextNodeId) return null; // fall through to FAQ / escalation
      const nextNode = config.nodes[nextNodeId];
      if (!nextNode) return null;
      const reply = nodeToReply(nextNode, flow.id, nextNodeId);
      return isTerminal(reply) ? withMainMenu(reply, flows) : reply;
    }

    // message node with next: auto-advance to next node on any input
    if (currentNode.type === 'message' && currentNode.next) {
      const nextNode = config.nodes[currentNode.next];
      if (!nextNode) return null;
      const reply = nodeToReply(nextNode, flow.id, currentNode.next);
      return isTerminal(reply) ? withMainMenu(reply, flows) : reply;
    }

    if (currentNode.type === 'collect') {
      // Validate input if node requires it
      if (currentNode.validation && !validateCollect(text, currentNode.validation)) {
        const hint = currentNode.validation === 'phone'
          ? 'Số điện thoại không hợp lệ. Vui lòng nhập lại (VD: 0979250080):'
          : 'Email không hợp lệ. Vui lòng nhập lại:';
        return {
          content: hint,
          message_type: 'text',
          sessionPatch: { current_flow_id: flow.id, current_node_id: session.current_node_id! },
        };
      }
      const nextNodeId = currentNode.next;
      if (!nextNodeId) {
        return withMainMenu({
          content: 'Cảm ơn bạn đã liên hệ! 🙏 Chúng tôi sẽ phản hồi sớm nhất.',
          message_type: 'text',
          sessionPatch: { current_flow_id: undefined, current_node_id: undefined },
        }, flows);
      }
      const nextNode = config.nodes[nextNodeId];
      if (!nextNode) return null;
      const reply = nodeToReply(nextNode, flow.id, nextNodeId);
      return isTerminal(reply) ? withMainMenu(reply, flows) : reply;
    }

    return null;
  }

  // Case 2: no active flow — check trigger keywords
  const flow = matchTrigger(flows, text);
  if (!flow) return null;

  const startNodeId = flow.config.start;
  const startNode = flow.config.nodes[startNodeId];
  if (!startNode) return null;

  const startReply = nodeToReply(startNode, flow.id, startNodeId);
  return isTerminal(startReply) ? withMainMenu(startReply, flows) : startReply;
}

export function invalidateFlowCache() {
  flowCache = null;
}
