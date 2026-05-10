import { NextRequest, NextResponse } from 'next/server';
import { getServerClient } from '@/lib/supabase';
import { verifyVisitorId, VISITOR_COOKIE } from '@/lib/visitor-id';
import { signVisitorRealtimeJwt } from '@/lib/supabase-jwt';

export const runtime = 'nodejs';

const HANDOFF_MSG =
  'Đang kết nối với nhân viên CSKH... ⏳\nVui lòng đợi trong giây lát. Bạn cũng có thể gọi **0979 250 080** nếu cần gấp.';

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const { visitor_id, session_id } = body;
  if (!visitor_id || !session_id) {
    return NextResponse.json({ error: 'missing fields' }, { status: 400 });
  }
  const cookie = req.cookies.get(VISITOR_COOKIE)?.value;
  if (!verifyVisitorId(cookie, visitor_id)) {
    return NextResponse.json({ error: 'invalid visitor cookie' }, { status: 401 });
  }
  const sb = getServerClient();
  const { data: session } = await sb
    .from('sessions')
    .select('id, status')
    .eq('id', session_id)
    .eq('visitor_id', visitor_id)
    .single();
  if (!session) return NextResponse.json({ error: 'session not found' }, { status: 404 });
  if (session.status === 'waiting' || session.status === 'human') {
    return NextResponse.json({ ok: true, realtime_token: signVisitorRealtimeJwt(visitor_id, session_id) });
  }

  await sb
    .from('sessions')
    .update({ status: 'waiting', current_flow_id: null, current_node_id: null })
    .eq('id', session_id);

  await sb.from('messages').insert({
    session_id,
    sender_type: 'bot',
    content: HANDOFF_MSG,
    message_type: 'handoff_request',
  });

  return NextResponse.json({
    ok: true,
    realtime_token: signVisitorRealtimeJwt(visitor_id, session_id),
  });
}
