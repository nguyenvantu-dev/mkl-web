'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { getBrowserClient } from '@/lib/supabase';
import type { DbSession, DbMessage } from '@/types/chatbot';

interface AgentAuth {
  token: string;
  userId: string;
  username: string;
  fullName: string;
}

export function useAgentDashboard(auth: AgentAuth | null) {
  const [sessions, setSessions] = useState<DbSession[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Record<string, DbMessage[]>>({});
  const [sending, setSending] = useState(false);
  const [realtimeToken, setRealtimeToken] = useState<string | null>(null);
  const channelRef = useRef<ReturnType<ReturnType<typeof getBrowserClient>['channel']> | null>(null);

  const authHeaders: Record<string, string> = auth ? { Authorization: `Bearer ${auth.token}` } : {};

  // Load sessions
  const loadSessions = useCallback(async () => {
    if (!auth) return;
    const res = await fetch('/api/chatbot/agent/sessions', { headers: authHeaders });
    if (!res.ok) return;
    const data = await res.json();
    setSessions(data.sessions ?? []);
  }, [auth]);

  // Load messages for a session
  const loadMessages = useCallback(async (session_id: string) => {
    if (!auth) return;
    const res = await fetch(`/api/chatbot/agent/messages?session_id=${session_id}`, { headers: authHeaders });
    if (!res.ok) return;
    const data = await res.json();
    setMessages((prev) => ({ ...prev, [session_id]: data.messages ?? [] }));
  }, [auth]);

  // Fetch Realtime token on mount
  useEffect(() => {
    if (!auth) return;
    fetch('/api/chatbot/agent/realtime-token', { headers: authHeaders })
      .then((r) => r.json())
      .then((d) => { if (d.realtime_token) setRealtimeToken(d.realtime_token); })
      .catch(() => {});
  }, [auth?.token]);

  // Subscribe to all session/message changes via Realtime
  useEffect(() => {
    if (!realtimeToken) return;
    const sb = getBrowserClient();
    sb.realtime.setAuth(realtimeToken);

    const channel = sb
      .channel('agent-dashboard')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'sessions' }, () => {
        loadSessions();
      })
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'sessions' }, (payload) => {
        const updated = payload.new as DbSession;
        setSessions((prev) =>
          prev.some((s) => s.id === updated.id)
            ? prev.map((s) => (s.id === updated.id ? updated : s))
            : [updated, ...prev],
        );
      })
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, (payload) => {
        const msg = payload.new as DbMessage;
        setMessages((prev) => {
          const existing = prev[msg.session_id] ?? [];
          if (existing.some((m) => m.id === msg.id)) return prev;
          return { ...prev, [msg.session_id]: [...existing, msg] };
        });
      })
      .subscribe();

    channelRef.current = channel;
    return () => { sb.removeChannel(channel); };
  }, [realtimeToken]);

  // Initial load
  useEffect(() => {
    if (!auth) return;
    loadSessions();
  }, [auth]);

  // Load messages when selecting a session
  const selectSession = useCallback((id: string) => {
    setSelectedId(id);
    if (!messages[id]) loadMessages(id);
  }, [messages, loadMessages]);

  const acceptSession = useCallback(async (session_id: string) => {
    if (!auth) return;
    const res = await fetch('/api/chatbot/agent/accept', {
      method: 'POST',
      headers: { ...authHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify({ session_id }),
    });
    if (res.ok) loadSessions();
  }, [auth]);

  const sendReply = useCallback(async (session_id: string, content: string) => {
    if (!auth || !content.trim()) return;
    setSending(true);
    try {
      await fetch('/api/chatbot/agent/reply', {
        method: 'POST',
        headers: { ...authHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify({ session_id, content }),
      });
    } finally {
      setSending(false);
    }
  }, [auth]);

  const closeSession = useCallback(async (session_id: string) => {
    if (!auth) return;
    await fetch('/api/chatbot/agent/close', {
      method: 'POST',
      headers: { ...authHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify({ session_id }),
    });
    loadSessions();
  }, [auth]);

  const selectedSession = sessions.find((s) => s.id === selectedId) ?? null;
  const selectedMessages = selectedId ? (messages[selectedId] ?? []) : [];
  const waitingSessions = sessions.filter((s) => s.status === 'waiting');
  const activeSessions = sessions.filter((s) => s.status === 'human');

  return {
    sessions, selectedSession, selectedMessages,
    waitingSessions, activeSessions,
    selectSession, acceptSession, sendReply, closeSession,
    sending, loadSessions,
  };
}
