import { NextRequest, NextResponse } from 'next/server';
import { getServerClient } from '@/lib/supabase';
import { verifyVisitorId, VISITOR_COOKIE } from '@/lib/visitor-id';
import { processMessage } from '@/lib/chatbot-engine';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const { visitor_id, session_id, content } = body;

  if (!visitor_id || !session_id || !content) {
    return NextResponse.json({ error: 'visitor_id, session_id, content required' }, { status: 400 });
  }

  const cookie = req.cookies.get(VISITOR_COOKIE)?.value;
  if (!verifyVisitorId(cookie, visitor_id)) {
    return NextResponse.json({ error: 'invalid visitor cookie' }, { status: 401 });
  }

  const sb = getServerClient();
  const { data: session } = await sb
    .from('sessions')
    .select('*')
    .eq('id', session_id)
    .eq('visitor_id', visitor_id)
    .single();

  if (!session) {
    return NextResponse.json({ error: 'session not found' }, { status: 404 });
  }

  const { data: userMsg, error: insertErr } = await sb
    .from('messages')
    .insert({
      session_id,
      sender_type: 'visitor',
      sender_id: visitor_id,
      content,
      message_type: 'text',
    })
    .select('*')
    .single();

  if (insertErr) {
    return NextResponse.json({ error: insertErr.message }, { status: 500 });
  }

  // If session is handled by human agent, no auto-reply
  if (session.status === 'human' || session.status === 'waiting') {
    return NextResponse.json({ user: userMsg, bot: null });
  }

  const reply = await processMessage(session, content);

  const { data: botMsg } = await sb
    .from('messages')
    .insert({
      session_id,
      sender_type: 'bot',
      content: reply.content,
      message_type: reply.message_type,
      options: reply.options ?? null,
    })
    .select('*')
    .single();

  if (reply.sessionPatch) {
    // Normalize undefined → null so Supabase actually clears the columns
    const patch = Object.fromEntries(
      Object.entries(reply.sessionPatch).map(([k, v]) => [k, v ?? null]),
    );
    await sb.from('sessions').update(patch).eq('id', session_id);
  }

  return NextResponse.json({ user: userMsg, bot: botMsg });
}
