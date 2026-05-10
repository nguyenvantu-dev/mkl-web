import { NextRequest } from 'next/server';

export interface SsoUser {
  userId: string | number;
  username: string;
  fullName: string;
}

export function verifySsoToken(req: NextRequest): SsoUser | null {
  const auth = req.headers.get('authorization');
  if (!auth?.startsWith('Bearer ')) return null;
  const token = auth.slice(7);
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    let b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const payload = JSON.parse(Buffer.from(b64, 'base64').toString('utf8'));
    if (typeof payload.exp === 'number' && Date.now() / 1000 >= payload.exp) return null;
    return {
      userId: payload.userId ?? payload.id ?? payload.sub ?? '',
      username: payload.username ?? payload.email ?? String(payload.userId ?? payload.sub ?? ''),
      fullName: payload.fullName ?? payload.full_name ?? payload.name ?? '',
    };
  } catch {
    return null;
  }
}
