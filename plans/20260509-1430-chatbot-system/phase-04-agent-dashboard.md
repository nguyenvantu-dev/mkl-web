# Phase 4: Agent Dashboard

## Context Links

- [plan.md](./plan.md)
- [phase-03-human-handoff.md](./phase-03-human-handoff.md)
- Existing admin auth: `hooks/use-auth.ts`, `lib/api.ts`
- Existing admin pages pattern: `app/(admin)/admin/lien-he/page.tsx`

## Overview

- **Priority**: P1
- **Status**: pending (depends on phases 1–3)
- **Effort**: ~4h

Agent-facing UI inside the existing admin panel. Lists waiting + active sessions live, renders the message thread, allows replying, accepting (`waiting → human`), and closing sessions. Uses existing SSO JWT for auth on every API call.

## Key Insights

- Reuse the same Supabase Realtime channel approach as the visitor side, but with a different JWT: agents get a token with `role='agent'` so RLS can grant broad SELECT on all non-closed sessions.
- Agent writes never go through the Supabase JS client — they always POST to `/api/chatbot/agent/*` so the SSO JWT is verified server-side and the message is attributed to the correct `agent_id`.
- "Accept" on a `waiting` session is a race: two agents could click simultaneously. Use a conditional UPDATE (`where status = 'waiting'`) and treat zero-row-affected as "already taken."
- All agent-visible strings in Vietnamese to match the existing `lien-he` admin page.

## Requirements

### Functional

- `/admin/chatbot` page lists sessions in two groups: **Đang chờ** (status=`waiting`), **Đang hỗ trợ** (status=`human`, agent_id = me).
- Clicking a session opens its thread on the right pane.
- Reply input sends via `/api/chatbot/agent/reply` — message appears immediately in agent UI and on visitor side via Realtime.
- "Tiếp nhận" button on a `waiting` session: sets status=`human`, agent_id=current user. If race lost, show toast "Phiên đã được nhân viên khác tiếp nhận."
- "Đóng phiên" button: sets status=`closed`. Removes from list.
- Live updates: a new `waiting` session appears within ~1s; new visitor messages on the open thread render without manual refresh.
- Page guarded by existing `useAuth` — redirect to `/admin/login` if not authenticated.

### Non-functional

- Initial load shows skeleton while fetching session list.
- Reply round-trip under 500ms p50.
- Session list capped at 50 most-recent non-closed sessions (paginate later).

## Architecture

### New API routes

| Route | Method | Auth | Purpose |
|---|---|---|---|
| `/api/chatbot/agent/sessions` | GET | SSO JWT | List non-closed sessions with last message preview |
| `/api/chatbot/agent/messages` | GET `?session_id=` | SSO JWT | Fetch full thread |
| `/api/chatbot/agent/accept` | POST | SSO JWT | Atomic claim of a waiting session |
| `/api/chatbot/agent/reply` | POST | SSO JWT | Insert agent message |
| `/api/chatbot/agent/close` | POST | SSO JWT | Set status=closed |
| `/api/chatbot/agent/realtime-token` | GET | SSO JWT | Mint agent JWT for Realtime |

### SSO JWT verification helper (server)

The existing `lib/api.ts` only verifies tokens client-side. For server routes we need to verify signature against SSO. Two options:

1. **Trust + claim only** (cheap, used in v1): decode JWT body, check `exp`, accept any well-formed token; the JWT itself was issued by SSO API on login. (Risk: anyone with a stolen token can impersonate.)
2. **Verify via SSO API call** (safer, needs network round-trip): call SSO `/sso/verifyToken` endpoint per request.

**Decision**: v1 uses option 1 (decode + exp check) — same trust model as the existing admin pages, which already authenticate API calls based on token presence. Document this and revisit if SSO exposes a public verify endpoint.

### Agent Realtime auth

Mint a JWT with `role='agent'`, embedded `agent_id`. Add RLS policies allowing `role='agent'` to SELECT all non-closed sessions/messages.

```sql
create policy sessions_agent_select on sessions
  for select to anon
  using (auth.jwt() ->> 'role' = 'agent' and status <> 'closed');

create policy messages_agent_select on messages
  for select to anon
  using (
    auth.jwt() ->> 'role' = 'agent'
    and exists (select 1 from sessions s where s.id = messages.session_id and s.status <> 'closed')
  );
```

Keep `to anon` (Supabase doesn't have a built-in 'agent' role) — RLS distinguishes via JWT claim.

### File responsibility map

| File | Role |
|---|---|
| `lib/sso-jwt.ts` | Server-side `verifySsoToken(req)` → returns `{userId, username, fullName}` or null |
| `app/api/chatbot/agent/sessions/route.ts` | GET list |
| `app/api/chatbot/agent/messages/route.ts` | GET thread |
| `app/api/chatbot/agent/accept/route.ts` | Atomic claim |
| `app/api/chatbot/agent/reply/route.ts` | Insert agent message |
| `app/api/chatbot/agent/close/route.ts` | Close session |
| `app/api/chatbot/agent/realtime-token/route.ts` | Mint agent Realtime JWT |
| `hooks/use-agent-dashboard.ts` | Fetch list + Realtime subscribe + actions |
| `app/(admin)/admin/chatbot/page.tsx` | UI |
| `lib/supabase-jwt.ts` | Add `signAgentRealtimeJwt` |

## Related Code Files

### Create

- `lib/sso-jwt.ts`
- `app/api/chatbot/agent/sessions/route.ts`
- `app/api/chatbot/agent/messages/route.ts`
- `app/api/chatbot/agent/accept/route.ts`
- `app/api/chatbot/agent/reply/route.ts`
- `app/api/chatbot/agent/close/route.ts`
- `app/api/chatbot/agent/realtime-token/route.ts`
- `hooks/use-agent-dashboard.ts`
- `app/(admin)/admin/chatbot/page.tsx`

### Modify

- `lib/supabase-jwt.ts` (add agent variant)
- `app/(admin)/admin/page.tsx` (add link to chatbot dashboard if there's a nav)

## Implementation Steps

### Step 1 — RLS additions

Run the agent SELECT policies above in Supabase SQL editor.

### Step 2 — `lib/sso-jwt.ts`

```ts
import { NextRequest } from 'next/server';

export interface SsoUser {
  userId: number;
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
    if (typeof payload.exp !== 'number' || Date.now() / 1000 >= payload.exp) return null;
    return {
      userId: payload.userId ?? payload.id ?? payload.sub,
      username: payload.username ?? '',
      fullName: payload.fullName ?? payload.full_name ?? '',
    };
  } catch {
    return null;
  }
}
```

(Adjust claim names after inspecting an actual SSO token payload during implementation.)

### Step 3 — Extend `lib/supabase-jwt.ts`

```ts
export function signAgentRealtimeJwt(agentId: string): string {
  const secret = process.env.SUPABASE_JWT_SECRET!;
  const header = { alg: 'HS256', typ: 'JWT' };
  const body = {
    role: 'agent',
    agent_id: agentId,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 60 * 60 * 4, // 4h shift
  };
  // ... same base64url + HMAC pattern as signRealtimeJwt
}
```

### Step 4 — `app/api/chatbot/agent/sessions/route.ts`

```ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerClient } from '@/lib/supabase';
import { verifySsoToken } from '@/lib/sso-jwt';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  const user = verifySsoToken(req);
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const sb = getServerClient();
  const { data: sessions } = await sb
    .from('sessions')
    .select('*')
    .neq('status', 'closed')
    .order('updated_at', { ascending: false })
    .limit(50);
  // Hydrate last message per session
  const ids = (sessions ?? []).map((s) => s.id);
  const { data: msgs } = await sb
    .from('messages')
    .select('session_id, content, sender_type, created_at')
    .in('session_id', ids)
    .order('created_at', { ascending: false });
  const lastBySession = new Map<string, (typeof msgs)[number]>();
  for (const m of msgs ?? []) {
    if (!lastBySession.has(m.session_id)) lastBySession.set(m.session_id, m);
  }
  return NextResponse.json({
    sessions: (sessions ?? []).map((s) => ({ ...s, last_message: lastBySession.get(s.id) ?? null })),
  });
}
```

### Step 5 — `app/api/chatbot/agent/messages/route.ts`

```ts
export async function GET(req: NextRequest) {
  const user = verifySsoToken(req);
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const session_id = req.nextUrl.searchParams.get('session_id');
  if (!session_id) return NextResponse.json({ error: 'session_id required' }, { status: 400 });
  const sb = getServerClient();
  const { data } = await sb
    .from('messages')
    .select('*')
    .eq('session_id', session_id)
    .order('created_at', { ascending: true });
  return NextResponse.json({ messages: data ?? [] });
}
```

### Step 6 — `app/api/chatbot/agent/accept/route.ts`

```ts
export async function POST(req: NextRequest) {
  const user = verifySsoToken(req);
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const { session_id } = await req.json();
  const sb = getServerClient();
  const { data, error } = await sb
    .from('sessions')
    .update({ status: 'human', agent_id: user.username })
    .eq('id', session_id)
    .eq('status', 'waiting') // race-safe: only succeeds if still waiting
    .select('*')
    .maybeSingle();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!data) return NextResponse.json({ error: 'already_taken' }, { status: 409 });
  await sb.from('messages').insert({
    session_id,
    sender_type: 'bot',
    content: `Nhân viên ${user.fullName || user.username} đã tham gia hỗ trợ.`,
    message_type: 'text',
  });
  return NextResponse.json({ session: data });
}
```

### Step 7 — `app/api/chatbot/agent/reply/route.ts`

```ts
export async function POST(req: NextRequest) {
  const user = verifySsoToken(req);
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const { session_id, content } = await req.json();
  if (!session_id || !content?.trim()) {
    return NextResponse.json({ error: 'missing fields' }, { status: 400 });
  }
  const sb = getServerClient();
  // Optional: verify this agent owns the session
  const { data: session } = await sb
    .from('sessions')
    .select('agent_id, status')
    .eq('id', session_id)
    .single();
  if (!session || session.status === 'closed') {
    return NextResponse.json({ error: 'invalid session' }, { status: 400 });
  }
  if (session.agent_id && session.agent_id !== user.username) {
    return NextResponse.json({ error: 'not_your_session' }, { status: 403 });
  }
  const { data: msg } = await sb
    .from('messages')
    .insert({
      session_id,
      sender_type: 'agent',
      sender_id: user.username,
      content,
      message_type: 'text',
    })
    .select('*')
    .single();
  await sb.from('sessions').update({ updated_at: new Date().toISOString() }).eq('id', session_id);
  return NextResponse.json({ message: msg });
}
```

### Step 8 — `app/api/chatbot/agent/close/route.ts`

```ts
export async function POST(req: NextRequest) {
  const user = verifySsoToken(req);
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const { session_id } = await req.json();
  const sb = getServerClient();
  await sb.from('sessions').update({ status: 'closed' }).eq('id', session_id);
  await sb.from('messages').insert({
    session_id,
    sender_type: 'bot',
    content: 'Phiên hỗ trợ đã kết thúc. Cảm ơn bạn!',
    message_type: 'text',
  });
  return NextResponse.json({ ok: true });
}
```

### Step 9 — `app/api/chatbot/agent/realtime-token/route.ts`

```ts
export async function GET(req: NextRequest) {
  const user = verifySsoToken(req);
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  return NextResponse.json({ token: signAgentRealtimeJwt(user.username) });
}
```

### Step 10 — `hooks/use-agent-dashboard.ts`

```ts
'use client';
import { useEffect, useState, useCallback } from 'react';
import { getBrowserClient } from '@/lib/supabase';
import { getStoredToken } from '@/lib/api';
import type { DbMessage, DbSession } from '@/types/chatbot';

export interface SessionListItem extends DbSession {
  last_message: { content: string; sender_type: string; created_at: string } | null;
}

function authHeaders(): HeadersInit {
  const t = getStoredToken();
  return t ? { Authorization: `Bearer ${t}`, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' };
}

export function useAgentDashboard() {
  const [sessions, setSessions] = useState<SessionListItem[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [thread, setThread] = useState<DbMessage[]>([]);
  const [loading, setLoading] = useState(true);

  const loadSessions = useCallback(async () => {
    const r = await fetch('/api/chatbot/agent/sessions', { headers: authHeaders() });
    const d = await r.json();
    setSessions(d.sessions ?? []);
    setLoading(false);
  }, []);

  const loadThread = useCallback(async (id: string) => {
    setActiveId(id);
    const r = await fetch(`/api/chatbot/agent/messages?session_id=${id}`, { headers: authHeaders() });
    const d = await r.json();
    setThread(d.messages ?? []);
  }, []);

  // Initial load + Realtime
  useEffect(() => {
    loadSessions();
    let cleanup: (() => void) | undefined;
    (async () => {
      const r = await fetch('/api/chatbot/agent/realtime-token', { headers: authHeaders() });
      const { token } = await r.json();
      if (!token) return;
      const sb = getBrowserClient();
      sb.realtime.setAuth(token);
      const channel = sb
        .channel('agent-dashboard')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'sessions' }, () => loadSessions())
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, (p) => {
          const m = p.new as DbMessage;
          setThread((prev) => (prev.length && prev[0].session_id === m.session_id ? [...prev, m] : prev));
          loadSessions();
        })
        .subscribe();
      cleanup = () => sb.removeChannel(channel);
    })();
    return () => cleanup?.();
  }, [loadSessions]);

  const accept = useCallback(async (id: string) => {
    const r = await fetch('/api/chatbot/agent/accept', {
      method: 'POST', headers: authHeaders(), body: JSON.stringify({ session_id: id }),
    });
    if (r.status === 409) return { error: 'already_taken' as const };
    await loadSessions();
    await loadThread(id);
    return { ok: true as const };
  }, [loadSessions, loadThread]);

  const reply = useCallback(async (id: string, content: string) => {
    await fetch('/api/chatbot/agent/reply', {
      method: 'POST', headers: authHeaders(), body: JSON.stringify({ session_id: id, content }),
    });
    // Realtime INSERT will append to thread
  }, []);

  const close = useCallback(async (id: string) => {
    await fetch('/api/chatbot/agent/close', {
      method: 'POST', headers: authHeaders(), body: JSON.stringify({ session_id: id }),
    });
    if (activeId === id) {
      setActiveId(null);
      setThread([]);
    }
    await loadSessions();
  }, [activeId, loadSessions]);

  return { sessions, activeId, thread, loading, loadThread, accept, reply, close };
}
```

### Step 11 — `app/(admin)/admin/chatbot/page.tsx`

```tsx
'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { useAgentDashboard } from '@/hooks/use-agent-dashboard';

export default function AdminChatbotPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const { sessions, activeId, thread, loadThread, accept, reply, close } = useAgentDashboard();
  const [input, setInput] = useState('');

  useEffect(() => {
    if (!isLoading && !isAuthenticated) router.push('/admin/login');
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !isAuthenticated) return null;

  const waiting = sessions.filter((s) => s.status === 'waiting');
  const mine = sessions.filter((s) => s.status === 'human');
  const active = sessions.find((s) => s.id === activeId);

  return (
    <div className="grid grid-cols-[320px_1fr] h-screen">
      {/* Left: queue */}
      <aside className="border-r overflow-y-auto p-3 space-y-4">
        <Section title="Đang chờ" sessions={waiting} activeId={activeId} onPick={loadThread} accept={accept} />
        <Section title="Đang hỗ trợ" sessions={mine} activeId={activeId} onPick={loadThread} />
      </aside>
      {/* Right: thread */}
      <main className="flex flex-col">
        {active ? (
          <>
            <header className="border-b px-4 py-2 flex justify-between items-center">
              <span className="text-sm">Visitor: {active.visitor_id.slice(0, 8)} • {active.status}</span>
              <button onClick={() => close(active.id)} className="text-xs text-red-600">Đóng phiên</button>
            </header>
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {thread.map((m) => (
                <div key={m.id} className={`max-w-[70%] px-3 py-2 rounded-lg text-sm ${m.sender_type === 'agent' ? 'bg-blue-100 ml-auto' : m.sender_type === 'visitor' ? 'bg-gray-100' : 'bg-yellow-50 italic'}`}>
                  {m.content}
                </div>
              ))}
            </div>
            {active.status === 'human' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (input.trim()) { reply(active.id, input); setInput(''); }
                }}
                className="border-t p-3 flex gap-2"
              >
                <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Nhập trả lời..." className="flex-1 border rounded px-3 py-2" />
                <button className="bg-blue-600 text-white px-4 rounded">Gửi</button>
              </form>
            )}
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">Chọn một phiên để xem</div>
        )}
      </main>
    </div>
  );
}

function Section({ title, sessions, activeId, onPick, accept }: any) {
  return (
    <section>
      <h2 className="text-xs font-bold text-gray-500 uppercase mb-2">{title} ({sessions.length})</h2>
      <ul className="space-y-1">
        {sessions.map((s: any) => (
          <li
            key={s.id}
            className={`p-2 rounded cursor-pointer ${activeId === s.id ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
            onClick={() => onPick(s.id)}
          >
            <div className="text-xs font-mono">{s.visitor_id.slice(0, 8)}</div>
            <div className="text-xs text-gray-500 truncate">{s.last_message?.content ?? '...'}</div>
            {accept && (
              <button
                onClick={async (e) => { e.stopPropagation(); const r = await accept(s.id); if (r?.error) alert('Phiên đã được nhân viên khác tiếp nhận.'); }}
                className="mt-1 text-xs bg-yellow-500 text-white px-2 py-0.5 rounded"
              >
                Tiếp nhận
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
```

### Step 12 — Compile + verify

```bash
npx tsc --noEmit
npm run lint
```

Manual end-to-end test:

1. Visitor opens widget, clicks "Gặp nhân viên".
2. Agent logs into `/admin/chatbot` — sees session under "Đang chờ" within ~1s.
3. Agent clicks "Tiếp nhận" → moves to "Đang hỗ trợ"; visitor sees "Đã kết nối".
4. Agent types reply, hits send → visitor sees it via Realtime within ~500ms.
5. Visitor types follow-up → agent sees it live.
6. Open second agent session in another browser; both click "Tiếp nhận" on a `waiting` row → one wins, the other gets the toast.
7. Agent clicks "Đóng phiên" → both sides see closed status; session disappears from agent list.

## Todo List

- [ ] Apply agent RLS policies SQL
- [ ] Create `lib/sso-jwt.ts`
- [ ] Extend `lib/supabase-jwt.ts` with `signAgentRealtimeJwt`
- [ ] Create `/api/chatbot/agent/sessions/route.ts`
- [ ] Create `/api/chatbot/agent/messages/route.ts`
- [ ] Create `/api/chatbot/agent/accept/route.ts`
- [ ] Create `/api/chatbot/agent/reply/route.ts`
- [ ] Create `/api/chatbot/agent/close/route.ts`
- [ ] Create `/api/chatbot/agent/realtime-token/route.ts`
- [ ] Create `hooks/use-agent-dashboard.ts`
- [ ] Create `app/(admin)/admin/chatbot/page.tsx`
- [ ] Inspect actual SSO token payload; adjust claim names in `verifySsoToken`
- [ ] `npx tsc --noEmit` & lint
- [ ] Manual end-to-end tests 1–7
- [ ] Add link to `/admin/chatbot` in admin nav (if applicable)

## Success Criteria

- Agent dashboard lists all non-closed sessions live.
- Accept is race-safe (DB-level conditional update).
- Reply round-trip end-to-end under 1s p50.
- Close removes session from list and disables visitor input.
- All SSO-authenticated routes reject calls without a valid Bearer token.
- No regression in visitor-side behavior from phases 1–3.

## Risk Assessment

| Risk | Mitigation |
|---|---|
| Stolen SSO token impersonates agent | v1 documented limitation; revisit when SSO exposes verify endpoint |
| Agent abandons session, visitor stuck in `human` | Add stale-session sweeper (cron) later — not in v1 scope |
| Realtime connection drops on agent side mid-shift | Supabase JS auto-reconnects; on reconnect re-subscribe via cleanup pattern |
| Accept race causes ghost messages | Only the winning UPDATE proceeds to insert the "joined" message; loser gets 409 |
| Large message thread loads slowly | v1 capped at session lifetime (typically <200 msgs); add pagination if abuse observed |

## Security Considerations

- All agent API routes require `verifySsoToken`; no public endpoints.
- Service role key only used inside `app/api/**`.
- Agent Realtime JWT scoped to `role='agent'` claim — RLS enforces SELECT-only and no anon writes.
- Reply endpoint additionally verifies the requesting agent owns the session (`agent_id` check) to prevent cross-agent message injection.

## Unresolved Questions

1. Exact claim names in the SSO JWT — verify by decoding a real token before finalizing `lib/sso-jwt.ts`.
2. Does SSO expose a public `/sso/verifyToken` endpoint usable from server? If yes, switch from claim-only check to network verify.
3. Should `agent_id` store SSO `username` or numeric `userId`? Plan uses `username`; revisit if reporting needs numeric IDs.
4. Notification when agent is offline and a session enters `waiting` — out of scope v1 but flag for v2 (email? Slack webhook? Telegram bot?).
5. Concurrency: should one agent be allowed to handle multiple sessions in parallel? Plan assumes yes (no exclusivity enforcement beyond `agent_id` ownership of accepted sessions).
