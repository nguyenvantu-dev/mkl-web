import { findBestAnswer } from '@/components/chatbot/chatbot-faq-data';
import { processScenario } from '@/lib/scenario-engine';
import type { DbSession, EngineReply } from '@/types/chatbot';

export type { EngineReply };

const ESCALATION_KEYWORDS = [
  'nhân viên', 'người thật', 'gặp người', 'nói chuyện với người',
  'hỗ trợ trực tiếp', 'tư vấn viên',
];

function isEscalationRequest(text: string): boolean {
  const normalized = text.toLowerCase().trim();
  return ESCALATION_KEYWORDS.some((k) => normalized.includes(k));
}

export async function processMessage(session: DbSession, text: string): Promise<EngineReply> {
  // Priority 1: continue or trigger scenario flow
  const scenarioReply = await processScenario(session, text);
  if (scenarioReply) return scenarioReply;

  // Priority 2: escalation keywords
  if (isEscalationRequest(text)) {
    return {
      content: 'Tôi sẽ kết nối bạn với nhân viên hỗ trợ ngay bây giờ. Vui lòng chờ trong giây lát... ⏳',
      message_type: 'handoff_request',
      sessionPatch: { status: 'waiting', current_flow_id: null, current_node_id: null },
    };
  }

  // Priority 3: keyword FAQ
  const answer = findBestAnswer(text);
  return { content: answer, message_type: 'text' };
}

export const WELCOME_MESSAGE =
  'Xin chào! 👋 Tôi là trợ lý của **Minh Khải Logistic**.\nTôi có thể giúp gì cho bạn hôm nay?';
