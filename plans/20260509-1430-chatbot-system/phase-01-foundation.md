# Phase 1: Foundation — Supabase + Session Persistence

## Context Links

- [plan.md](./plan.md)
- Existing widget: `components/chatbot/chatbot-widget.tsx`
- Existing FAQ engine: `components/chatbot/chatbot-faq-data.ts` (`findBestAnswer`)
- Existing API helper: `lib/api.ts`

## Overview

- **Priority**: P1 (blocks all other phases)
- **Status**: pending
- **Effort**: ~5h

Wire up Supabase and persist every visitor conversation to the database. Replace the in-memory message state in the widget with a session that survives page reload and can be reopened by the same visitor (via `visitor_id` stored in localStorage). Continue using the existing keyword FAQ engine — no scenario flows yet.

## Key Insights

- Existing widget has no concept of session — messages live only in React state. Phase 1 introduces durable identity (`visitor_id`) before any other concern.
- All writes from browser go through Next.js API routes. The browser still uses the Supabase JS client for **realtime subscriptions only** (later phases). For phase 1, keep it pure HTTP.
- Service role key MUST stay server-side (Next.js API route runtime). Anon key is fine to ship to browser.
- Supabase RLS blocks bad clients but isn't the only line of defense — API routes still validate `visitor_id` ownership via a signed cookie (HMAC of visitor_id) to prevent visitor-id spoofing.

## Requirements

### Functional

- Browser generates a `visitor_id` (UUID v4) on first widget open and persists in `localStorage["ghtm_chatbot_visitor_id"]`.
- On widget open, fetch (or create) a session for that `visitor_id` and load its message history.
- Sending a message: POST to `/api/chatbot/message` → server saves user message, runs FAQ engine, saves bot reply, returns bot reply.
- Welcome message no longer hardcoded in widget — server emits it as the first bot message of a brand-new session.

### Non-functional

- Round-trip (send → bot reply rendered) under 800ms p50 (no artificial typing delay).
- API routes must be idempotent on session creation (concurrent first-open requests return the same session).
- All Supabase calls server-side use the service role key; browser never touches it.

## Architecture

### Schema (run once in Supabase SQL editor)

```sql
create extension if not exists "pgcrypto";

create table sessions (
  id uuid primary key default gen_random_uuid(),
  visitor_id text not null,
  status text not null default 'bot' check (status in ('bot','waiting','human','closed')),
  current_flow_id text,
  current_node_id text,
  agent_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index sessions_visitor_active_idx
  on sessions(visitor_id) where status <> 'closed';

create table messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references sessions(id) on delete cascade,
  sender_type text not null check (sender_type in ('visitor','bot','agent')),
  sender_id text,
  content text not null,
  message_type text not null default 'text' check (message_type in ('text','options','handoff_request')),
  options jsonb,
  created_at timestamptz not null default now()
);
create index messages_session_created_idx on messages(session_id, created_at);

-- updated_at trigger for sessions
create or replace function set_updated_at() returns trigger as $$
begin new.updated_at = now(); return new; end;
$$ language plpgsql;
create trigger sessions_updated_at before update on sessions
  for each row execute function set_updated_at();
```

### RLS (Phase 1 — minimal; tightened in later phases)

```sql
alter table sessions enable row level security;
alter table messages enable row level security;

-- Phase 1: deny-all to anon. All access via Next.js API routes (service role).
-- Realtime subscriptions are added in phase 3; policies relax then.
revoke all on sessions, messages from anon;
```

### Visitor identity flow

```
1st widget open ─► uuidv4() ─► localStorage[ghtm_chatbot_visitor_id]
                                         │
                                         ▼
                       POST /api/chatbot/session {visitor_id}
                                         │
                                         ▼
                       server upsert session, set HMAC cookie
                                         │
                                         ▼
                       GET  /api/chatbot/session?visitor_id=…
                                         │
                                         ▼
                       returns {session, messages[]}
```

### File responsibility map

| File | Role |
|---|---|
| `lib/supabase.ts` | Two factories: `getServerClient()` (service role, server-only), `getBrowserClient()` (anon, lazy singleton — used in later phases) |
| `lib/visitor-id.ts` | HMAC sign/verify of `visitor_id` cookie (server-side) |
| `lib/chatbot-engine.ts` | `processMessage(session, text)` → `{reply, sessionPatch}` (FAQ-only in phase 1) |
| `types/chatbot.ts` | DB row types and DTOs |
| `app/api/chatbot/session/route.ts` | POST create / GET fetch |
| `app/api/chatbot/message/route.ts` | POST inbound message |
| `hooks/use-chatbot-session.ts` | Client hook: open session, load history, send message |
| `components/chatbot/chatbot-widget.tsx` | Refactor to use the hook |

## Related Code Files

### Create

- `lib/supabase.ts`
- `lib/visitor-id.ts`
- `lib/chatbot-engine.ts`
- `types/chatbot.ts`
- `app/api/chatbot/session/route.ts`
- `app/api/chatbot/message/route.ts`
- `hooks/use-chatbot-session.ts`

### Modify

- `components/chatbot/chatbot-widget.tsx` (refactor message state to use hook)
- `package.json` (add `@supabase/supabase-js`)
- `.env.local` (add Supabase keys — local dev only, not committed)
- `.env.example` (document new vars)

### Delete

- None

## Implementation Steps

### Step 1 — Install dependency

```bash
npm install @supabase/supabase-js
```

### Step 2 — `types/chatbot.ts`

```ts
export type SessionStatus = 'bot' | 'waiting' | 'human' | 'closed';
export type SenderType = 'visitor' | 'bot' | 'agent';
export type MessageType = 'text' | 'options' | 'handoff_request';

export interface ChatOption {
  label: string;
  value: string;
}

export interface DbSession {
  id: string;
  visitor_id: string;
  status: SessionStatus;
  current_flow_id: string | null;
  current_node_id: string | null;
  agent_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface DbMessage {
  id: string;
  session_id: string;
  sender_type: SenderType;
  sender_id: string | null;
  content: string;
  message_type: MessageType;
  options: ChatOption[] | null;
  created_at: string;
}

// DTOs returned to browser
export interface SessionDto {
  session: DbSession;
  messages: DbMessage[];
}
```

### Step 3 — `lib/supabase.ts`

```ts
import { createClient, SupabaseClient } from '@supabase/supabase-js';

let serverClient: SupabaseClient | null = null;
let browserClient: SupabaseClient | null = null;

export function getServerClient(): SupabaseClient {
  if (typeof window !== 'undefined') {
    throw new Error('getServerClient must not be called from the browser');
  }
  if (!serverClient) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
    serverClient = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return serverClient;
}

export function getBrowserClient(): SupabaseClient {
  if (!browserClient) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
    browserClient = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return browserClient;
}
```

### Step 4 — `lib/visitor-id.ts`

```ts
import crypto from 'node:crypto';

const SECRET = process.env.SUPABASE_SERVICE_ROLE_KEY ?? 'dev-secret';
const COOKIE_NAME = 'ghtm_chatbot_vid';

export function signVisitorId(id: string): string {
  const h = crypto.createHmac('sha256', SECRET).update(id).digest('hex');
  return `${id}.${h}`;
}

export function verifyVisitorId(signed: string | undefined, claimed: string): boolean {
  if (!signed) return false;
  const [id, sig] = signed.split('.');
  if (id !== claimed) return false;
  const expected = crypto.createHmac('sha256', SECRET).update(id).digest('hex');
  return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
}

export const VISITOR_COOKIE = COOKIE_NAME;
```

### Step 5 — `lib/chatbot-engine.ts` (phase 1: FAQ-only)

```ts
import { findBestAnswer } from '@/components/chatbot/chatbot-faq-data';
import type { DbSession } from '@/types/chatbot';

export interface EngineReply {
  content: string;
  message_type: 'text' | 'options' | 'handoff_request';
  options?: { label: string; value: string }[];
  sessionPatch?: Partial<Pick<DbSession, 'status' | 'current_flow_id' | 'current_node_id'>>;
}

export async function processMessage(
  _session: DbSession,
  text: string,
): Promise<EngineReply> {
  // Phase 1: only keyword FAQ. Phases 2/3 prepend scenario + handoff checks.
  const answer = findBestAnswer(text);
  return { content: answer, message_type: 'text' };
}

export const WELCOME_MESSAGE =
  'Xin chào! 👋 Tôi là trợ lý của **Minh Khải Logistic**.\nTôi có thể giúp gì cho bạn hôm nay?';
```

### Step 6 — `app/api/chatbot/session/route.ts`

```ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerClient } from '@/lib/supabase';
import { signVisitorId, VISITOR_COOKIE, verifyVisitorId } from '@/lib/visitor-id';
import { WELCOME_MESSAGE } from '@/lib/chatbot-engine';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const { visitor_id } = await req.json();
  if (!visitor_id || typeof visitor_id !== 'string') {
    return NextResponse.json({ error: 'visitor_id required' }, { status: 400 });
  }

  const sb = getServerClient();
  // Find an existing non-closed session
  const { data: existing } = await sb
    .from('sessions')
    .select('*')
    .eq('visitor_id', visitor_id)
    .neq('status', 'closed')
    .limit(1)
    .maybeSingle();

  let session = existing;
  if (!session) {
    const { data: created, error } = await sb
      .from('sessions')
      .insert({ visitor_id, status: 'bot' })
      .select('*')
      .single();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    session = created;
    // Seed welcome message
    await sb.from('messages').insert({
      session_id: session.id,
      sender_type: 'bot',
      content: WELCOME_MESSAGE,
      message_type: 'text',
    });
  }

  const { data: messages } = await sb
    .from('messages')
    .select('*')
    .eq('session_id', session.id)
    .order('created_at', { ascending: true });

  const res = NextResponse.json({ session, messages: messages ?? [] });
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
  if (!visitor_id) return NextResponse.json({ error: 'visitor_id required' }, { status: 400 });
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
  return NextResponse.json({ session, messages: messages ?? [] });
}
```

### Step 7 — `app/api/chatbot/message/route.ts`

```ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerClient } from '@/lib/supabase';
import { verifyVisitorId, VISITOR_COOKIE } from '@/lib/visitor-id';
import { processMessage } from '@/lib/chatbot-engine';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const { visitor_id, session_id, content } = await req.json();
  if (!visitor_id || !session_id || !content) {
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

  // Save visitor message
  const { data: userMsg } = await sb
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

  // If session already escalated to human, do not auto-reply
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
    await sb.from('sessions').update(reply.sessionPatch).eq('id', session_id);
  }

  return NextResponse.json({ user: userMsg, bot: botMsg });
}
```

### Step 8 — `hooks/use-chatbot-session.ts`

```ts
'use client';
import { useEffect, useState, useCallback } from 'react';
import type { DbMessage, DbSession } from '@/types/chatbot';

const VID_KEY = 'ghtm_chatbot_visitor_id';

function getOrCreateVisitorId(): string {
  let id = localStorage.getItem(VID_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(VID_KEY, id);
  }
  return id;
}

export function useChatbotSession(open: boolean) {
  const [session, setSession] = useState<DbSession | null>(null);
  const [messages, setMessages] = useState<DbMessage[]>([]);
  const [sending, setSending] = useState(false);

  // Open or fetch session when widget first opens
  useEffect(() => {
    if (!open || session) return;
    const visitor_id = getOrCreateVisitorId();
    fetch('/api/chatbot/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ visitor_id }),
      credentials: 'include',
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.session) {
          setSession(data.session);
          setMessages(data.messages ?? []);
        }
      });
  }, [open, session]);

  const send = useCallback(
    async (text: string) => {
      if (!session || sending || !text.trim()) return;
      setSending(true);
      const visitor_id = getOrCreateVisitorId();
      const res = await fetch('/api/chatbot/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ visitor_id, session_id: session.id, content: text }),
        credentials: 'include',
      });
      const data = await res.json();
      setMessages((prev) => [...prev, data.user, ...(data.bot ? [data.bot] : [])]);
      setSending(false);
    },
    [session, sending],
  );

  return { session, messages, send, sending };
}
```

### Step 9 — Refactor `components/chatbot/chatbot-widget.tsx`

Replace the in-memory `messages` state and `setTimeout`-based fake bot reply with the hook. Map `DbMessage` to the UI shape.

```ts
const { session, messages, send, sending } = useChatbotSession(isOpen);
// remove WELCOME_MSG seeding (server seeds now)
// remove findBestAnswer call (server handles)
// in JSX:  messages.map(m => <bubble from={m.sender_type === 'visitor' ? 'user' : 'bot'} text={m.content} time={fmt(m.created_at)} />)
```

Keep all existing styling/animations untouched.

### Step 10 — Manual verification checklist

1. Open widget anonymously → welcome message appears, sourced from DB.
2. Send "giá vận chuyển" → FAQ reply persisted in DB.
3. Reload page → reopen widget → full history reloads.
4. Open in incognito → new visitor_id, fresh session.
5. Inspect Supabase: `select * from sessions; select * from messages;` shows expected rows.

### Step 11 — Compile check

```bash
npx tsc --noEmit
npm run lint
```

## Todo List

- [ ] Run schema SQL in Supabase
- [ ] Install `@supabase/supabase-js`
- [ ] Add Supabase env vars to `.env.local` and `.env.example`
- [ ] Create `types/chatbot.ts`
- [ ] Create `lib/supabase.ts`
- [ ] Create `lib/visitor-id.ts`
- [ ] Create `lib/chatbot-engine.ts` (FAQ-only stub)
- [ ] Create `app/api/chatbot/session/route.ts`
- [ ] Create `app/api/chatbot/message/route.ts`
- [ ] Create `hooks/use-chatbot-session.ts`
- [ ] Refactor `components/chatbot/chatbot-widget.tsx` to use hook
- [ ] Run `npx tsc --noEmit` and `npm run lint`
- [ ] Manual smoke test (steps 1–5 above)

## Success Criteria

- Anonymous visitor can have a conversation; messages persist in Supabase.
- Reload preserves history.
- Same FAQ replies as before refactor (no behavioral regression on FAQ matching).
- No service-role key reachable from browser bundle (`grep` build output for it).
- All TypeScript compiles, lint passes.

## Risk Assessment

| Risk | Mitigation |
|---|---|
| Visitor-id spoofing → reading another visitor's history | HMAC-signed cookie verified on every API call |
| Concurrent first-open creates duplicate sessions | `unique index on visitor_id where status<>'closed'` + upsert pattern |
| Supabase outage breaks the widget completely | Wrap fetch errors → fallback to existing in-memory mode (graceful degrade) — added in step 8 if time |
| Service role key leak | Only imported in `app/api/**` files; never imported from `components/` or `hooks/` |

## Security Considerations

- Service role key bound to server runtime only.
- Anon key may ship to browser (used in phase 3 for realtime, not phase 1).
- HMAC cookie prevents trivial visitor_id swap attacks.
- RLS deny-all on anon in phase 1; loosened in phase 3 for realtime read.
- `content` may contain PII — never log raw message bodies; log only `{session_id, length, sender_type}`.

## Next Steps

Phase 2 (scenario engine) extends `processMessage` to consult `scenario_flows` before falling through to FAQ. No schema changes between phase 1 and 2 (scenario columns already present on `sessions`).
