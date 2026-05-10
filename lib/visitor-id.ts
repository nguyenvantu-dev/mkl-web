import crypto from 'node:crypto';

const SECRET = process.env.SUPABASE_SERVICE_ROLE_KEY ?? 'dev-secret';
export const VISITOR_COOKIE = 'ghtm_chatbot_vid';

export function signVisitorId(id: string): string {
  const h = crypto.createHmac('sha256', SECRET).update(id).digest('hex');
  return `${id}.${h}`;
}

export function verifyVisitorId(signed: string | undefined, claimed: string): boolean {
  if (!signed) return false;
  const dotIndex = signed.lastIndexOf('.');
  if (dotIndex === -1) return false;
  const id = signed.slice(0, dotIndex);
  const sig = signed.slice(dotIndex + 1);
  if (id !== claimed) return false;
  const expected = crypto.createHmac('sha256', SECRET).update(id).digest('hex');
  try {
    return crypto.timingSafeEqual(Buffer.from(sig, 'hex'), Buffer.from(expected, 'hex'));
  } catch {
    return false;
  }
}
