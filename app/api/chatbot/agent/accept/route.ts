import { NextRequest, NextResponse } from 'next/server';
import { getServerClient } from '@/lib/supabase';
import { verifySsoToken } from '@/lib/sso-jwt';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const user = verifySsoToken(req);
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const { session_id } = body;
  if (!session_id) return NextResponse.json({ error: 'session_id required' }, { status: 400 });

  const sb = getServerClient();

  // Only accept if still waiting — prevents race conditions
  const { data: updated } = await sb
    .from('sessions')
    .update({ status: 'human', agent_id: String(user.userId) })
    .eq('id', session_id)
    .eq('status', 'waiting')
    .select('*')
    .maybeSingle();

  if (!updated) {
    return NextResponse.json({ error: 'session not available' }, { status: 409 });
  }

  await sb.from('messages').insert({
    session_id,
    sender_type: 'bot',
    content: `Nhân viên **${user.fullName || user.username}** đã tham gia hỗ trợ.`,
    message_type: 'text',
  });

  return NextResponse.json({ ok: true, session: updated });
}
