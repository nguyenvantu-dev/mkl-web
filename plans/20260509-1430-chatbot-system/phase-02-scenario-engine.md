# Phase 2: Scenario Flow Engine

## Context Links

- [plan.md](./plan.md)
- [phase-01-foundation.md](./phase-01-foundation.md)
- Engine entry point built in phase 1: `lib/chatbot-engine.ts`

## Overview

- **Priority**: P1
- **Status**: pending (depends on phase 1)
- **Effort**: ~4h

Add structured, multi-step scenario flows on top of the FAQ-only engine. A flow is a tree of nodes; each node either presents a message + option buttons (where each option points to the next node) or collects a freeform reply, then transitions. Flow state is stored on `sessions.current_flow_id` + `sessions.current_node_id`.

## Key Insights

- Keep flows declarative (JSON tree) — no embedded code/handlers in v1. Side effects (e.g., creating a quote request via CMS API) are deferred to v2; for now, flows just collect input and end with a confirmation message.
- Engine priority order matters: an active flow takes precedence over both keyword triggers and FAQ. This prevents a flow from being interrupted mid-step by an unrelated FAQ keyword.
- Special command tokens during a flow: `/cancel` exits the flow, `/back` not implemented in v1.
- Scenario data lives in DB so non-engineers can edit via Supabase Studio without redeploying.

## Requirements

### Functional

- Visitor types "báo giá" (or any trigger keyword) → bot starts the `quote_request` flow at its `start` node.
- Each option button click is sent as a normal message with `content` = option's `value`.
- A free-text node accepts any visitor input as the answer to the current question.
- Flow ends when a node has `next: null` and `terminal: true`.
- Typing `/cancel` (or pressing the new "Hủy" button when in flow) clears flow state and returns to default bot mode.

### Non-functional

- Engine resolves a node lookup in O(1) (flow loaded into memory and node map built once per request).
- Adding a new flow requires only an `INSERT` into `scenario_flows` — no code change.
- Trigger matching is case-insensitive, accent-insensitive (Vietnamese normalization), uses substring match.

## Architecture

### Schema additions (run in Supabase)

```sql
create table scenario_flows (
  id text primary key,
  name text not null,
  trigger_keywords text[] not null default '{}',
  config jsonb not null,
  active boolean not null default true,
  updated_at timestamptz not null default now()
);
create trigger scenario_flows_updated_at before update on scenario_flows
  for each row execute function set_updated_at();
```

### Flow `config` JSON shape

```jsonc
{
  "start": "ask_service",
  "nodes": {
    "ask_service": {
      "type": "options",
      "prompt": "Bạn cần báo giá dịch vụ nào?",
      "options": [
        { "label": "Vận tải nội địa", "value": "noi_dia", "next": "ask_route" },
        { "label": "Chuyển phát nhanh", "value": "cpn",    "next": "ask_route" },
        { "label": "Vận chuyển quốc tế", "value": "qt",   "next": "ask_country" }
      ]
    },
    "ask_route": {
      "type": "text",
      "prompt": "Bạn vận chuyển từ đâu đến đâu? (VD: Hà Nội → TP.HCM)",
      "next": "ask_weight"
    },
    "ask_country": {
      "type": "text",
      "prompt": "Hàng vận chuyển từ quốc gia nào?",
      "next": "ask_weight"
    },
    "ask_weight": {
      "type": "text",
      "prompt": "Cân nặng / số kiện hàng ước tính?",
      "next": "ask_contact"
    },
    "ask_contact": {
      "type": "text",
      "prompt": "Cuối cùng, vui lòng để lại số điện thoại để nhân viên liên hệ báo giá:",
      "next": "done"
    },
    "done": {
      "type": "message",
      "prompt": "Cảm ơn bạn! 🙏 Nhân viên Minh Khải sẽ liên hệ trong vòng 15–30 phút. Bạn có thể tiếp tục đặt câu hỏi khác.",
      "terminal": true
    }
  }
}
```

Node types:

| Type | Behavior |
|---|---|
| `options` | Saves bot message with `message_type='options'` + `options[]`. On visitor reply, look up the chosen option's `next`. |
| `text` | Saves bot message; visitor's next message is the answer; transition to `next`. |
| `message` | Saves bot message with no input expected. If `terminal=true`, clears flow state. |

### Engine changes (priority order in `processMessage`)

```
1. session.current_flow_id set?
   → resolve node, transition based on input, return next node's prompt
2. find flow whose trigger_keywords match (normalized substring)?
   → start that flow at its `start` node
3. fall through to phase 1 FAQ
```

### Vietnamese-normalize utility (re-use existing if any, else add)

```ts
// lib/text-normalize.ts
export function normalize(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .trim();
}
```

The existing `chatbot-faq-data.ts` already does keyword matching — check if it exposes a normalize util; if so, reuse via export.

### File responsibility map

| File | Role |
|---|---|
| `lib/scenario-engine.ts` | Pure functions: `loadActiveFlow`, `findTriggerMatch`, `advanceFlow` |
| `lib/text-normalize.ts` | Shared accent-insensitive normalize (or reuse FAQ helper) |
| `lib/chatbot-engine.ts` | Refactored to call scenario engine first, FAQ second |
| `components/chatbot/scenario-node.tsx` | Renders option buttons inside the message bubble |
| `components/chatbot/chatbot-widget.tsx` | Renders option buttons; clicking sends option `value` as message |
| `app/api/chatbot/message/route.ts` | Unchanged signature; engine internals expanded |

## Related Code Files

### Create

- `lib/scenario-engine.ts`
- `lib/text-normalize.ts` (only if not exposable from `chatbot-faq-data.ts`)
- `components/chatbot/scenario-node.tsx`

### Modify

- `lib/chatbot-engine.ts` (add scenario branches)
- `components/chatbot/chatbot-widget.tsx` (render `options` message type)
- `types/chatbot.ts` (add `ScenarioFlow`, `FlowNode` types)

### Delete

- None

## Implementation Steps

### Step 1 — Insert seed flow

```sql
insert into scenario_flows (id, name, trigger_keywords, config) values
('quote_request', 'Yêu cầu báo giá',
 array['báo giá','bao gia','quote','xin báo giá','tính giá','giá vận chuyển'],
 '{ ... full JSON above ... }'::jsonb);
```

### Step 2 — Extend types

```ts
// types/chatbot.ts (additions)
export type FlowNodeType = 'options' | 'text' | 'message';

export interface FlowNode {
  type: FlowNodeType;
  prompt: string;
  options?: { label: string; value: string; next: string }[];
  next?: string | null;
  terminal?: boolean;
}

export interface ScenarioFlowConfig {
  start: string;
  nodes: Record<string, FlowNode>;
}

export interface ScenarioFlow {
  id: string;
  name: string;
  trigger_keywords: string[];
  config: ScenarioFlowConfig;
  active: boolean;
}
```

### Step 3 — `lib/scenario-engine.ts`

```ts
import { getServerClient } from '@/lib/supabase';
import { normalize } from '@/lib/text-normalize';
import type { DbSession, ScenarioFlow, FlowNode } from '@/types/chatbot';
import type { EngineReply } from '@/lib/chatbot-engine';

let cache: { at: number; flows: ScenarioFlow[] } | null = null;
const TTL_MS = 60_000;

async function loadFlows(): Promise<ScenarioFlow[]> {
  if (cache && Date.now() - cache.at < TTL_MS) return cache.flows;
  const sb = getServerClient();
  const { data } = await sb
    .from('scenario_flows')
    .select('*')
    .eq('active', true);
  cache = { at: Date.now(), flows: (data ?? []) as ScenarioFlow[] };
  return cache.flows;
}

export async function findTriggerMatch(text: string): Promise<ScenarioFlow | null> {
  const flows = await loadFlows();
  const n = normalize(text);
  for (const f of flows) {
    if (f.trigger_keywords.some((k) => n.includes(normalize(k)))) return f;
  }
  return null;
}

export async function getFlow(id: string): Promise<ScenarioFlow | null> {
  const flows = await loadFlows();
  return flows.find((f) => f.id === id) ?? null;
}

function nodeToReply(node: FlowNode): Pick<EngineReply, 'content' | 'message_type' | 'options'> {
  if (node.type === 'options' && node.options) {
    return {
      content: node.prompt,
      message_type: 'options',
      options: node.options.map((o) => ({ label: o.label, value: o.value })),
    };
  }
  return { content: node.prompt, message_type: 'text' };
}

export async function startFlow(flow: ScenarioFlow): Promise<EngineReply> {
  const node = flow.config.nodes[flow.config.start];
  return {
    ...nodeToReply(node),
    sessionPatch: { current_flow_id: flow.id, current_node_id: flow.config.start },
  };
}

export async function advanceFlow(
  session: DbSession,
  input: string,
): Promise<EngineReply | null> {
  if (!session.current_flow_id || !session.current_node_id) return null;
  if (input.trim() === '/cancel') {
    return {
      content: 'Đã hủy. Bạn cần hỗ trợ gì khác?',
      message_type: 'text',
      sessionPatch: { current_flow_id: null, current_node_id: null },
    };
  }
  const flow = await getFlow(session.current_flow_id);
  if (!flow) return null;
  const current = flow.config.nodes[session.current_node_id];
  if (!current) return null;

  let nextId: string | null | undefined;
  if (current.type === 'options' && current.options) {
    const picked = current.options.find((o) => o.value === input || o.label === input);
    if (!picked) {
      // Re-prompt
      return nodeToReply(current);
    }
    nextId = picked.next;
  } else {
    nextId = current.next ?? null;
  }

  if (!nextId) {
    return {
      content: 'Cảm ơn bạn!',
      message_type: 'text',
      sessionPatch: { current_flow_id: null, current_node_id: null },
    };
  }
  const nextNode = flow.config.nodes[nextId];
  const reply = nodeToReply(nextNode);
  const patch = nextNode.terminal
    ? { current_flow_id: null, current_node_id: null }
    : { current_flow_id: flow.id, current_node_id: nextId };
  return { ...reply, sessionPatch: patch };
}
```

### Step 4 — Update `lib/chatbot-engine.ts`

```ts
import { findBestAnswer } from '@/components/chatbot/chatbot-faq-data';
import { advanceFlow, findTriggerMatch, startFlow } from '@/lib/scenario-engine';
import type { DbSession } from '@/types/chatbot';

export interface EngineReply {
  content: string;
  message_type: 'text' | 'options' | 'handoff_request';
  options?: { label: string; value: string }[];
  sessionPatch?: Partial<Pick<DbSession, 'status' | 'current_flow_id' | 'current_node_id'>>;
}

export async function processMessage(
  session: DbSession,
  text: string,
): Promise<EngineReply> {
  // 1. Active scenario flow
  if (session.current_flow_id) {
    const r = await advanceFlow(session, text);
    if (r) return r;
  }
  // 2. Scenario trigger
  const flow = await findTriggerMatch(text);
  if (flow) return startFlow(flow);
  // 3. FAQ fallback
  return { content: findBestAnswer(text), message_type: 'text' };
}

export const WELCOME_MESSAGE =
  'Xin chào! 👋 Tôi là trợ lý của **Minh Khải Logistic**.\nTôi có thể giúp gì cho bạn hôm nay?';
```

### Step 5 — `components/chatbot/scenario-node.tsx`

```tsx
'use client';
import type { ChatOption } from '@/types/chatbot';

export function ScenarioOptions({
  options,
  onPick,
  disabled,
}: {
  options: ChatOption[];
  onPick: (value: string) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5 mt-2">
      {options.map((o) => (
        <button
          key={o.value}
          disabled={disabled}
          onClick={() => onPick(o.value)}
          className="chatbot-chip text-left px-3.5 py-2 rounded-xl text-xs font-medium transition-all duration-150 active:scale-95 cursor-pointer disabled:opacity-50"
          style={{ backgroundColor: 'white', border: '1px solid #e8edf4', color: '#475569' }}
        >
          <span style={{ color: '#00adef' }}>›</span> {o.label}
        </button>
      ))}
    </div>
  );
}
```

### Step 6 — Wire option rendering in `chatbot-widget.tsx`

In the message render loop, when `msg.message_type === 'options'` and `msg.options?.length`, render `<ScenarioOptions options={msg.options} onPick={(v) => send(v)} disabled={sending} />` directly under the bubble. Disable previous option blocks once a newer message exists (only the latest options message is interactive).

### Step 7 — Add `/cancel` UX

When `session.current_flow_id` is non-null, show a small "Hủy" link above the input bar that calls `send('/cancel')`.

### Step 8 — Compile + verify

```bash
npx tsc --noEmit
npm run lint
```

Manual test:

1. Type "tôi muốn báo giá" → flow starts, options rendered.
2. Click "Vận tải nội địa" → moves to ask_route.
3. Type free text "Hà Nội → TP.HCM" → moves to ask_weight.
4. Type "100kg" → ask_contact.
5. Type "0901234567" → terminal "done" message; `current_flow_id` cleared in DB.
6. Type "/cancel" mid-flow → flow cleared.
7. Type FAQ keyword "giới thiệu" → FAQ replies (flow not active).

## Todo List

- [ ] Run scenario_flows schema SQL
- [ ] Insert `quote_request` seed flow
- [ ] Add types in `types/chatbot.ts`
- [ ] Create `lib/text-normalize.ts` (or reuse FAQ helper)
- [ ] Create `lib/scenario-engine.ts`
- [ ] Refactor `lib/chatbot-engine.ts` to layer scenario → FAQ
- [ ] Create `components/chatbot/scenario-node.tsx`
- [ ] Wire option rendering + `/cancel` button in widget
- [ ] `npx tsc --noEmit` & lint
- [ ] Manual test all 7 scenarios above

## Success Criteria

- Trigger keyword starts the seeded flow.
- Option buttons render and advance state.
- Free-text nodes accept any input.
- Terminal node clears `current_flow_id` in DB.
- `/cancel` clears flow state.
- FAQ continues to work when no flow is active.

## Risk Assessment

| Risk | Mitigation |
|---|---|
| Malformed `config` JSON breaks engine | Validate flow on load via Zod (or hand-rolled check); if invalid, skip flow + log |
| Stale flow cache after admin updates flow | 60s TTL; acceptable for a low-edit-frequency surface. Add manual cache-bust route later if needed |
| Visitor stuck in dead-end node (typo in flow) | Engine returns "Cảm ơn bạn!" + clears flow if `next` resolves to nothing |
| Old options buttons remain clickable | Disable all options buttons except the latest in the widget render |

## Security Considerations

- `scenario_flows` content is rendered as plain text in chat (no HTML). The existing `renderMessageText` only auto-links URLs/phones/emails — same safety profile.
- No new auth surface — all flow lookups go through existing service-role API path.
- Caching is in-process per-server-instance only (no shared cache pollution).

## Next Steps

Phase 3 introduces handoff: a special node type or a global escalation keyword that flips `session.status = 'waiting'` and notifies agents.
