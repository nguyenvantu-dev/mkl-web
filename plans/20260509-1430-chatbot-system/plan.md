---
title: "Full-stack Chatbot System (Supabase + Realtime + Agent Handoff)"
description: "Persisted chatbot with scenario flows, FAQ engine, human handoff, and agent dashboard backed by Supabase Realtime."
status: pending
priority: P1
effort: 16h
branch: main
tags: [chatbot, supabase, realtime, agent-dashboard, scenario-flows]
created: 2026-05-09
---

# Full-stack Chatbot System

## Goal

Upgrade the existing stateless keyword chatbot widget into a persisted, real-time conversational system with scenario-based flows and human handoff to admin agents. Storage and realtime via Supabase, agent auth reuses existing SSO JWT.

## Architecture (already decided)

| Concern | Choice |
|---|---|
| Database | Supabase (Postgres + Realtime) |
| Real-time transport | Supabase Realtime (WebSocket browser ↔ Supabase) |
| FAQ data | Existing `chatbot-faq-data.ts` (TypeScript, in-repo) |
| Scenario flows | JSONB in Supabase `scenario_flows` table |
| Agent auth | Existing SSO JWT (`ghtm_access_token` in localStorage) |
| Anon visitor identity | UUID generated client-side, stored in localStorage |

## Data Flow Summary

```
Visitor browser ──HTTP──> /api/chatbot/* ──> Supabase (anon key, RLS)
       │
       └──WebSocket──> Supabase Realtime ──> session/message updates

Agent browser ──HTTP+SSO JWT──> /api/chatbot/agent/* ──> Supabase (service role)
       │
       └──WebSocket──> Supabase Realtime ──> live session queue
```

## Engine Priority Order (per inbound visitor message)

1. Active scenario flow continues (session has `current_flow_id` + `current_node_id`)
2. Scenario trigger keyword match → start new flow
3. Keyword FAQ (`findBestAnswer`) → return FAQ answer
4. Escalation keywords ("nhân viên", "người thật", "gặp người") → handoff
5. Default fallback message

## Phases

| # | Phase | Status | Effort | File |
|---|---|---|---|---|
| 1 | Foundation: Supabase + Session Persistence | pending | 5h | [phase-01-foundation.md](./phase-01-foundation.md) |
| 2 | Scenario Flow Engine | pending | 4h | [phase-02-scenario-engine.md](./phase-02-scenario-engine.md) |
| 3 | Human Handoff (visitor side) | pending | 3h | [phase-03-human-handoff.md](./phase-03-human-handoff.md) |
| 4 | Agent Dashboard | pending | 4h | [phase-04-agent-dashboard.md](./phase-04-agent-dashboard.md) |

## Key Dependencies

- **External**: Supabase project (must be created out-of-band; URL + anon + service role keys provisioned)
- **Internal**: `lib/api.ts` (SSO JWT verify utility — phase 4 reuses)
- **Package**: `@supabase/supabase-js` (added in phase 1; no other deps)

## Cross-cutting Concerns

- **RLS**: anon role can only insert/read its own `visitor_id`-scoped rows; agent writes go through API route with service role key (never sent to browser).
- **No PII in logs**: messages may contain personal data — server-side logs must redact `content`.
- **Backward compat**: existing FAQ widget keeps working until phase 1 wiring lands; phases 1–4 each ship independently shippable user-visible value.
- **Vietnamese-first UI**: all visitor-facing strings in Vietnamese to match existing widget.

## Environment Variables to Add

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

## Out of Scope

- File/image attachments in chat
- Push notifications when agent replies offline
- Multi-tenant scenario authoring UI (scenarios edited via SQL/Supabase studio for now)
- Analytics/reporting dashboards
- Rate limiting (rely on Supabase + Vercel defaults until abuse observed)
