'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { getBrowserClient } from '@/lib/supabase';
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
  const [loading, setLoading] = useState(false);
  const [realtimeToken, setRealtimeToken] = useState<string | null>(null);
  const initialized = useRef(false);

  // Init session on first open
  useEffect(() => {
    if (!open || initialized.current) return;
    initialized.current = true;
    setLoading(true);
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
          if (data.realtime_token) setRealtimeToken(data.realtime_token);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [open]);

  // Supabase Realtime subscription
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
          const newMsg = payload.new as DbMessage;
          setMessages((prev) => {
            if (prev.some((m) => m.id === newMsg.id)) return prev;
            return [...prev, newMsg];
          });
        },
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'sessions', filter: `id=eq.${session.id}` },
        (payload) => setSession(payload.new as DbSession),
      )
      .subscribe();

    return () => { sb.removeChannel(channel); };
  }, [session?.id, realtimeToken]);

  const send = useCallback(async (text: string) => {
    if (!text.trim() || sending) return;
    if (!session) {
      const optimistic: DbMessage = {
        id: crypto.randomUUID(), session_id: '', sender_type: 'visitor',
        sender_id: null, content: text, message_type: 'text', options: null,
        created_at: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, optimistic]);
      return;
    }

    setSending(true);
    const visitor_id = getOrCreateVisitorId();
    const optimisticUser: DbMessage = {
      id: `opt-${Date.now()}`, session_id: session.id, sender_type: 'visitor',
      sender_id: visitor_id, content: text, message_type: 'text', options: null,
      created_at: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, optimisticUser]);

    try {
      const res = await fetch('/api/chatbot/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ visitor_id, session_id: session.id, content: text }),
        credentials: 'include',
      });
      const data = await res.json();
      setMessages((prev) => {
        const without = prev.filter((m) => m.id !== optimisticUser.id);
        const additions = [data.user, ...(data.bot ? [data.bot] : [])].filter(Boolean);
        // Deduplicate: Realtime may have already inserted these before API response
        const deduped = additions.filter((a) => !without.some((m) => m.id === a.id));
        return [...without, ...deduped];
      });
      if (data.bot?.message_type === 'handoff_request') {
        setSession((s) => s ? { ...s, status: 'waiting' } : s);
      }
    } catch {
      const err: DbMessage = {
        id: crypto.randomUUID(), session_id: session.id, sender_type: 'bot',
        sender_id: null, content: 'Xin lỗi, có lỗi xảy ra. Vui lòng thử lại sau.',
        message_type: 'text', options: null, created_at: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, err]);
    } finally {
      setSending(false);
    }
  }, [session, sending]);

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
    setSession((s) => s ? { ...s, status: 'waiting' } : s);
  }, [session]);

  return { session, messages, send, sending, loading, requestHuman };
}
