# Phase 3: Human Handoff (Visitor Side)

## Context Links

- [plan.md](./plan.md)
- [phase-01-foundation.md](./phase-01-foundation.md)
- [phase-02-scenario-engine.md](./phase-02-scenario-engine.md)

## Overview

- **Priority**: P1
- **Status**: pending (depends on phases 1–2)
- **Effort**: ~3h

Let a visitor request a human agent. When triggered, the session transitions `bot → waiting`, the bot stops auto-replying, and the visitor sees a "connecting" state. The visitor's widget subscribes to its own session via Supabase Realtime so it instantly receives agent messages and status flips (`waiting → human → closed`) once an agent picks up (full agent tooling lands in phase 4).

## Key Insights

- This is the first phase where the **browser** opens a Supabase connection (Realtime). RLS must allow anon SELECT on its own session/messages — and ONLY its own.
- Two ways for the visitor to escalate: explicit "Gặp nhân viên" button (always visible) and free-text keywords ("nhân viên", "người thật", "gặp người"). Both produce the same state transition.
- Once `status = 'waiting'`, the message engine must NOT respond. Phase 1 already short-circuits on `status in ('waiting','human')`; this phase only adds the trigger.
- `visitor_id` cookie is HttpOnly so the browser can't replay it via Supabase JS. Solution: server returns a **scoped, short-lived JWT** signed with Supabase JWT secret embedding `visitor_id` as a claim, then RLS policies use `auth.jwt() -> 'visitor_id'`.

## Requirements

### Functional

- Visitor clicks "Gặp nhân viên" (or types matching keywords) → bot replies "Đang kết nối với nhân viên...", session.status = 'waiting'.
- Visitor's widget subscribes to its session row + messages via Supabase Realtime; new messages appear without polling.
- When agent picks up (phase 4), session.status = 'human'; widget shows "Đã kết nối với {agent name}".
- When agent closes session, status = 'closed'; widget shows "Phiên hỗ trợ đã kết thúc" and disables input.
- If session is `waiting` more than 5 minutes with no agent, fallback message: "Hiện không có nhân viên trực. Vui lòng để lại SĐT hoặc gọi 0979 250 080."

### Non-functional

- Realtime message delivery latency under 500ms p95.
- Visitor never receives messages from a session that isn't theirs (RLS enforced + verified by manual test).
- Reconnection handled silently if WebSocket drops.

## Architecture

### New `/api/chatbot/handoff` route

Sets `status = 'waiting'`, inserts a system bot message, returns a short-lived JWT for the visitor to use with Supabase Realtime.

### Supabase Realtime auth model

Browser receives a custom JWT from `/api/chatbot/session` (extended in this phase). Token has:

```json
{
  "role": "anon",
  "visitor_id": "<uuid>",
  "session_id": "<uuid>",
  "exp": <now + 1h>
}
```

Browser calls `supabase.realtime.setAuth(token)` before subscribing.

### Updated RLS

```sql
-- Allow anon to SELECT messages/session for their own session via JWT claim
create policy sessions_self_select on sessions
  for select to anon
  using (visitor_id = auth.jwt() ->> 'visitor_id');

create policy messages_self_select on messages
  for select to anon
  using (session_id::text = auth.jwt() ->> 'session_id');

-- Realtime publication
alter publication supabase_realtime add table sessions;
alter publication supabase_realtime add table messages;
```

Anon writes remain blocked — visitor sends only via API route.

### Escalation paths

```
                           ┌─► click "Gặp nhân viên" button
visitor escalation ───┤
                           └─► message contains escalation keywords
                                        │
                                        ▼
                            POST /api/chatbot/handoff
                                        │
                                        ▼
                         status = 'waiting', insert bot message,
                         optionally clear current_flow_id
                                        │
                                        ▼
                       widget Realtime sub picks up update
```

### File responsibility map

| File | Role |
|---|---|
| `lib/supabase-jwt.ts` | Sign Realtime JWT with Supabase JWT secret |
| `lib/escalation.ts` | Keyword list + `isEscalationRequest(text)` |
| `app/api/chatbot/handoff/route.ts` | Trigger transition + return refreshed JWT |
| `app/api/chatbot/session/route.ts` | Extended to return `realtime_token` on session create/fetch |
| `hooks/use-chatbot-session.ts` | Subscribe to session + messages; expose `requestHuman()` |
| `components/chatbot/chatbot-widget.tsx` | New "Gặp nhân viên" button + status badge |

## Related Code Files

### Create

- `lib/supabase-jwt.ts`
- `lib/escalation.ts`
- `app/api/chatbot/handoff/route.ts`

### Modify

- `app/api/chatbot/session/route.ts` (return JWT)
- `lib/chatbot-engine.ts` (consult `isEscalationRequest`; emit handoff reply)
- `hooks/use-chatbot-session.ts` (subscribe; `requestHuman`)
- `components/chatbot/chatbot-widget.tsx` (button + status UI)
- `.env.example` (add `SUPABASE_JWT_SECRET`)

## Implementation Steps

### Step 1 — Add envvar

`SUPABASE_JWT_SECRET` is found in Supabase Dashboard → Project Settings → API → JWT Secret. Add to `.env.local`.

### Step 2 — Apply RLS + Realtime publication

Run the SQL block above in Supabase SQL editor.

### Step 3 — `lib/supabase-jwt.ts`

```ts
import crypto from 'node:crypto';

function base64url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=+$/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

export function signRealtimeJwt(payload: { visitor_id: string; session_id: string }): string {
  const secret = process.env.SUPABASE_JWT_SECRET!;
  const header = { alg: 'HS256', typ: 'JWT' };
  const body = {
    role: 'anon',
    visitor_id: payload.visitor_id,
    session_id: payload.session_id,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 60 * 60, // 1h
  };
  const h = base64url(JSON.stringify(header));
  const p = base64url(JSON.stringify(body));
  const sig = base64url(
    crypto.createHmac('sha256', secret).update(`${h}.${p}`).digest(),
  );
  return `${h}.${p}.${sig}`;
}
```

### Step 4 — `lib/escalation.ts`

```ts
import { normalize } from '@/lib/text-normalize';

const ESCALATION_KEYWORDS = [
  'nhân viên',
  'nhan vien',
  'người thật',
  'nguoi that',
  'gặp người',
  'gap nguoi',
  'tư vấn viên',
  'cskh',
  'agent',
  'human',
];

export function isEscalationRequest(text: string): boolean {
  const n = normalize(text);
  return ESCALATION_KEYWORDS.some((k) => n.includes(normalize(k)));
}
```

### Step 5 — `app/api/chatbot/handoff/route.ts`

```ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerClient } from '@/lib/supabase';
import { verifyVisitorId, VISITOR_COOKIE } from '@/lib/visitor-id';
import { signRealtimeJwt } from '@/lib/supabase-jwt';

export const runtime = 'nodejs';

const HANDOFF_TEXT =
  'Đang kết nối với nhân viên... ⏳\nVui lòng đợi trong giây lát. Bạn cũng có thể gọi 0979 250 080 nếu cần gấp.';

export async function POST(req: NextRequest) {
  const { visitor_id, session_id } = await req.json();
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
    .select('*')
    .eq('id', session_id)
    .eq('visitor_id', visitor_id)
    .single();
  if (!session) return NextResponse.json({ error: 'session not found' }, { status: 404 });

  await sb
    .from('sessions')
    .update({ status: 'waiting', current_flow_id: null, current_node_id: null })
    .eq('id', session_id);
  await sb.from('messages').insert({
    session_id,
    sender_type: 'bot',
    content: HANDOFF_TEXT,
    message_type: 'handoff_request',
  });

  const realtime_token = signRealtimeJwt({ visitor_id, session_id });
  return NextResponse.json({ ok: true, realtime_token });
}
```

### Step 6 — Update `app/api/chatbot/session/route.ts`

In both POST and GET responses, include `realtime_token: signRealtimeJwt({ visitor_id, session_id: session.id })`.

### Step 7 — Update `lib/chatbot-engine.ts` to detect escalation keywords

Insert escalation check after scenario triggers, before FAQ:

```ts
import { isEscalationRequest } from '@/lib/escalation';

// ... inside processMessage, after scenario branches:
if (isEscalationRequest(text)) {
  return {
    content: 'Mình sẽ kết nối bạn với nhân viên ngay. Vui lòng đợi một lát.',
    message_type: 'handoff_request',
    sessionPatch: { status: 'waiting', current_flow_id: null, current_node_id: null },
  };
}
```

Note: `app/api/chatbot/message/route.ts` already inserts the bot message with the returned `message_type`. Sessions still flip via `sessionPatch`. (No change needed in the route.)

### Step 8 — Extend `hooks/use-chatbot-session.ts`

```ts
import { getBrowserClient } from '@/lib/supabase';
// ... existing imports

export function useChatbotSession(open: boolean) {
  const [session, setSession] = useState<DbSession | null>(null);
  const [messages, setMessages] = useState<DbMessage[]>([]);
  const [sending, setSending] = useState(false);
  const [realtimeToken, setRealtimeToken] = useState<string | null>(null);

  // ... existing open effect — also reads data.realtime_token and stores it

  // Subscribe to session + messages
  useEffect(() => {
    if (!session || !realtimeToken) return;
    const sb = getBrowserClient();
    sb.realtime.setAuth(realtimeToken);

    const channel = sb
      .channel(`session:${session.id}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'messages', filter: `session_id=eq.${session.id}` },
        (payload) => {
          setMessages((prev) => {
            if (prev.some((m) => m.id === (payload.new as DbMessage).id)) return prev;
            return [...prev, payload.new as DbMessage];
          });
        },
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'sessions', filter: `id=eq.${session.id}` },
        (payload) => setSession(payload.new as DbSession),
      )
      .subscribe();

    return () => {
      sb.removeChannel(channel);
    };
  }, [session, realtimeToken]);

  const requestHuman = useCallback(async () => {
    if (!session) return;
    const visitor_id = getOrCreateVisitorId();
    const res = await fetch('/api/chatbot/handoff', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ visitor_id, session_id: session.id }),
      credentials: 'include',
    });
    const data = await res.json();
    if (data.realtime_token) setRealtimeToken(data.realtime_token);
  }, [session]);

  return { session, messages, send, sending, requestHuman };
}
```

When `send()` echoes back a server reply with `sessionPatch.status = 'waiting'` (escalation keyword path), the realtime UPDATE subscription will already pick up the row change — no extra client code needed.

### Step 9 — Widget UX additions

In `chatbot-widget.tsx`:

- Add a small "Gặp nhân viên 👤" button below the suggestions (visible only when `session?.status === 'bot'`).
- Render a status badge above the input:
  - `waiting`: "🟡 Đang chờ nhân viên..." (also disable the option-bubble-style chips)
  - `human`: "🟢 Đã kết nối với nhân viên"
  - `closed`: "⚫ Phiên hỗ trợ đã kết thúc" + disable input
- After 5 min in `waiting` (client timer), append a local-only fallback message: "Hiện không có nhân viên trực..."

```tsx
{session?.status === 'bot' && (
  <button
    onClick={requestHuman}
    className="text-left px-3.5 py-2 rounded-xl text-xs font-medium"
    style={{ backgroundColor: '#fef3c7', border: '1px solid #fcd34d', color: '#92400e' }}
  >
    👤 Gặp nhân viên
  </button>
)}
```

### Step 10 — Compile + verify

```bash
npx tsc --noEmit
npm run lint
```

Manual test:

1. Click "Gặp nhân viên" → bot says "Đang kết nối...", `status='waiting'` in DB.
2. Send a message after waiting → no auto-reply.
3. In Supabase Studio, manually update `status='human'` → widget badge updates without reload.
4. Insert a row into `messages` with `sender_type='agent'` → widget renders it.
5. Open a second incognito tab with a different visitor_id → confirm RLS prevents seeing the first session's messages.
6. Type "tôi muốn gặp nhân viên" → handoff triggers via keyword.

## Todo List

- [ ] Add `SUPABASE_JWT_SECRET` env var
- [ ] Apply RLS policies + Realtime publication SQL
- [ ] Create `lib/supabase-jwt.ts`
- [ ] Create `lib/escalation.ts`
- [ ] Create `app/api/chatbot/handoff/route.ts`
- [ ] Extend `app/api/chatbot/session/route.ts` to return `realtime_token`
- [ ] Add escalation keyword check in `lib/chatbot-engine.ts`
- [ ] Add Realtime subscription + `requestHuman` to `hooks/use-chatbot-session.ts`
- [ ] Add "Gặp nhân viên" button + status badge in widget
- [ ] Add 5-min waiting fallback timer in widget
- [ ] `npx tsc --noEmit` & lint
- [ ] Manual tests 1–6

## Success Criteria

- Both button click and keyword trigger move session to `waiting`.
- Bot stops replying once status is `waiting` or `human`.
- Visitor sees status changes and new messages live (verified by manually editing DB).
- Cross-visitor RLS isolation verified.
- No regression in phase 1/2 flows.

## Risk Assessment

| Risk | Mitigation |
|---|---|
| JWT secret leak compromises Realtime auth | Server-side only; never bundled to browser; rotate via Supabase if exposed |
| Realtime token expires mid-session (1h) | On any failed Realtime event or after 50min, refetch via GET /api/chatbot/session |
| Visitor abuses handoff to spam queue | Out of scope v1; later add rate limit per visitor_id (e.g. 1 handoff/hour) |
| RLS misconfigured → cross-tenant data leak | Step 5 manual test explicitly verifies isolation across two incognito tabs |

## Security Considerations

- JWT scope is narrow: only the `visitor_id` + `session_id` it was issued for.
- Realtime publication only includes `sessions` and `messages` — no PII tables exposed.
- Anon role still cannot INSERT/UPDATE — writes go through API routes only.
- Cookie remains HttpOnly + Signed; JWT is the only thing the browser hands to Supabase.

## Next Steps

Phase 4 builds the agent dashboard that picks up `waiting` sessions, replies, and closes them.
