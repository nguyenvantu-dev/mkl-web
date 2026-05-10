import { NextRequest, NextResponse } from 'next/server';
import { getServerClient } from '@/lib/supabase';
import { verifySsoToken } from '@/lib/sso-jwt';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  const user = verifySsoToken(req);
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const session_id = req.nextUrl.searchParams.get('session_id');
  if (!session_id) return NextResponse.json({ error: 'session_id required' }, { status: 400 });

  const sb = getServerClient();
  const { data, error } = await sb
    .from('messages')
    .select('*')
    .eq('session_id', session_id)
    .order('created_at', { ascending: true });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ messages: data ?? [] });
}
