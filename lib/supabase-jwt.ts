import crypto from 'node:crypto';

function base64url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=+$/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function sign(payload: Record<string, unknown>): string {
  const secret = process.env.SUPABASE_JWT_SECRET!;
  const h = base64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const p = base64url(JSON.stringify(payload));
  const sig = base64url(
    crypto.createHmac('sha256', secret).update(`${h}.${p}`).digest(),
  );
  return `${h}.${p}.${sig}`;
}

export function signVisitorRealtimeJwt(visitorId: string, sessionId: string): string {
  return sign({
    role: 'anon',
    visitor_id: visitorId,
    session_id: sessionId,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 60 * 60, // 1h
  });
}

export function signAgentRealtimeJwt(agentId: string): string {
  return sign({
    role: 'authenticated',
    is_agent: true,
    agent_id: agentId,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 60 * 60 * 4, // 4h
  });
}
