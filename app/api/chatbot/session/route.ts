import { NextRequest, NextResponse } from 'next/server';
import { getServerClient } from '@/lib/supabase';
import { signVisitorId, verifyVisitorId, VISITOR_COOKIE } from '@/lib/visitor-id';
import { WELCOME_MESSAGE } from '@/lib/chatbot-engine';
import { signVisitorRealtimeJwt } from '@/lib/supabase-jwt';
import type { ScenarioFlow } from '@/types/chatbot';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const { visitor_id } = body;
  if (!visitor_id || typeof visitor_id !== 'string') {
    return NextResponse.json({ error: 'visitor_id required' }, { status: 400 });
  }

  const sb = getServerClient();

  const { data: existing } = await sb
    .from('sessions')
    .select('*')
    .eq('visitor_id', visitor_id)
    .neq('status', 'closed')
    .limit(1)
    .maybeSingle();

  let session = existing;
  if (!session) {
    // Load main_menu flow to show options in welcome message
    const { data: flowRow } = await sb
      .from('scenario_flows')
      .select('*')
      .eq('id', 'main_menu')
      .eq('active', true)
      .maybeSingle();

    const menu = flowRow as ScenarioFlow | null;
    const menuStartId = menu?.config.start ?? null;
    const menuStart = menuStartId ? menu!.config.nodes[menuStartId] : null;
    const menuOptions = menuStart
      ? [
          ...(menuStart.options ?? []),
          ...(menuStart.cta ?? []).map((c) => ({ label: c.label, value: `__url__${c.url}` })),
        ]
      : null;

    const { data: created, error } = await sb
      .from('sessions')
      .insert({
        visitor_id,
        status: 'bot',
        current_flow_id: menuStartId ? 'main_menu' : null,
        current_node_id: menuStartId ?? null,
      })
      .select('*')
      .single();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    session = created;

    await sb.from('messages').insert({
      session_id: session.id,
      sender_type: 'bot',
      content: menuStart
        ? `${WELCOME_MESSAGE}\n\n${menuStart.message}`
        : WELCOME_MESSAGE,
      message_type: menuOptions?.length ? 'options' : 'text',
      options: menuOptions?.length ? menuOptions : null,
    });
  }

  const { data: messages } = await sb
    .from('messages')
    .select('*')
    .eq('session_id', session.id)
    .order('created_at', { ascending: true });

  const realtime_token = signVisitorRealtimeJwt(visitor_id, session.id);
  const res = NextResponse.json({ session, messages: messages ?? [], realtime_token });
  res.cookies.set(VISITOR_COOKIE, signVisitorId(visitor_id), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
  });
  return res;
}

export async function GET(req: NextRequest) {
  const visitor_id = req.nextUrl.searchParams.get('visitor_id');
  if (!visitor_id) {
    return NextResponse.json({ error: 'visitor_id required' }, { status: 400 });
  }

  const cookie = req.cookies.get(VISITOR_COOKIE)?.value;
  if (!verifyVisitorId(cookie, visitor_id)) {
    return NextResponse.json({ error: 'invalid visitor cookie' }, { status: 401 });
  }

  const sb = getServerClient();
  const { data: session } = await sb
    .from('sessions')
    .select('*')
    .eq('visitor_id', visitor_id)
    .neq('status', 'closed')
    .maybeSingle();

  if (!session) return NextResponse.json({ session: null, messages: [] });

  const { data: messages } = await sb
    .from('messages')
    .select('*')
    .eq('session_id', session.id)
    .order('created_at', { ascending: true });

  return NextResponse.json({
    session,
    messages: messages ?? [],
    realtime_token: signVisitorRealtimeJwt(visitor_id, session.id),
  });
}
