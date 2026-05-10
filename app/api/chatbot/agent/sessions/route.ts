import { NextRequest, NextResponse } from 'next/server';
import { getServerClient } from '@/lib/supabase';
import { verifySsoToken } from '@/lib/sso-jwt';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  const user = verifySsoToken(req);
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const sb = getServerClient();
  const status = req.nextUrl.searchParams.get('status');

  let query = sb
    .from('sessions')
    .select('*')
    .order('updated_at', { ascending: false })
    .limit(100);

  if (status) {
    query = query.eq('status', status);
  } else {
    query = query.in('status', ['waiting', 'human', 'bot']);
  }

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ sessions: data ?? [] });
}
