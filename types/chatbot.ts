export type SessionStatus = 'bot' | 'waiting' | 'human' | 'closed';
export type SenderType = 'visitor' | 'bot' | 'agent';
export type MessageType = 'text' | 'options' | 'handoff_request';

export interface ChatOption {
  label: string;
  value: string;
}

export interface DbSession {
  id: string;
  visitor_id: string;
  status: SessionStatus;
  current_flow_id: string | null;
  current_node_id: string | null;
  agent_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface DbMessage {
  id: string;
  session_id: string;
  sender_type: SenderType;
  sender_id: string | null;
  content: string;
  message_type: MessageType;
  options: ChatOption[] | null;
  created_at: string;
}

export interface SessionDto {
  session: DbSession;
  messages: DbMessage[];
}

export interface EngineReply {
  content: string;
  message_type: 'text' | 'options' | 'handoff_request';
  options?: { label: string; value: string }[];
  sessionPatch?: Partial<Pick<DbSession, 'status' | 'current_flow_id' | 'current_node_id'>>;
}

// Scenario flow types
export interface FlowOption {
  label: string;
  value: string;
}

export interface FlowCta {
  label: string;
  url: string;
}

export interface FlowNode {
  type: 'options' | 'collect' | 'message' | 'handoff';
  message: string;
  options?: FlowOption[];
  cta?: FlowCta[];
  next?: string | null;
  validation?: 'phone' | 'email' | null;
}

export interface FlowConfig {
  start: string;
  nodes: Record<string, FlowNode>;
}

export interface ScenarioFlow {
  id: string;
  name: string;
  trigger_keywords: string[];
  config: FlowConfig;
  active: boolean;
}
