import { NextRequest, NextResponse } from 'next/server';
import { getServerClient } from '@/lib/supabase';
import { verifySsoToken } from '@/lib/sso-jwt';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const user = verifySsoToken(req);
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const { session_id, content } = body;
  if (!session_id || !content?.trim()) {
    return NextResponse.json({ error: 'session_id and content required' }, { status: 400 });
  }

  const sb = getServerClient();

  // Verify session is in human mode (or waiting — agent may reply before accept completes)
  const { data: session } = await sb
    .from('sessions')
    .select('id, status')
    .eq('id', session_id)
    .in('status', ['human', 'waiting'])
    .maybeSingle();

  if (!session) return NextResponse.json({ error: 'session not found or not active' }, { status: 404 });

  const { data: message, error } = await sb
    .from('messages')
    .insert({
      session_id,
      sender_type: 'agent',
      sender_id: String(user.userId),
      content: content.trim(),
      message_type: 'text',
    })
    .select('*')
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ message });
}
