import { NextRequest, NextResponse } from 'next/server';
import { verifySsoToken } from '@/lib/sso-jwt';
import { signAgentRealtimeJwt } from '@/lib/supabase-jwt';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  const user = verifySsoToken(req);
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const token = signAgentRealtimeJwt(String(user.userId));
  return NextResponse.json({ realtime_token: token });
}
