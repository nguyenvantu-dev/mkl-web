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

  const { data: updated, error } = await sb
    .from('sessions')
    .update({ status: 'closed' })
    .eq('id', session_id)
    .neq('status', 'closed')
    .select('id')
    .maybeSingle();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!updated) return NextResponse.json({ error: 'session not found or already closed' }, { status: 404 });

  await sb.from('messages').insert({
    session_id,
    sender_type: 'bot',
    content: `Phiên hỗ trợ đã được **${user.fullName || user.username}** đóng. Cảm ơn bạn đã liên hệ!`,
    message_type: 'text',
  });

  return NextResponse.json({ ok: true });
}
