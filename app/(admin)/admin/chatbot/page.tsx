'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { getStoredToken } from '@/lib/api';
import { useAgentDashboard } from '@/hooks/use-agent-dashboard';
import type { DbSession } from '@/types/chatbot';

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
}

function statusBadge(status: DbSession['status']) {
  const map: Record<string, { label: string; style: string }> = {
    waiting: { label: 'Chờ tiếp nhận', style: 'bg-amber-100 text-amber-800 border border-amber-300' },
    human:   { label: 'Đang hỗ trợ',   style: 'bg-green-100 text-green-800 border border-green-300' },
    bot:     { label: 'Bot',            style: 'bg-blue-100 text-blue-800 border border-blue-300' },
    closed:  { label: 'Đã đóng',        style: 'bg-gray-100 text-gray-600 border border-gray-200' },
  };
  const cfg = map[status] ?? map.bot;
  return <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${cfg.style}`}>{cfg.label}</span>;
}

export default function ChatbotDashboard() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();
  const [authReady, setAuthReady] = useState(false);
  const [agentAuth, setAgentAuth] = useState<{ token: string; userId: string; username: string; fullName: string } | null>(null);
  const [reply, setReply] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated) { router.replace('/admin/login'); return; }
    const token = getStoredToken();
    if (token && user) {
      setAgentAuth({ token, userId: String(user.id), username: user.username, fullName: user.fullName });
    }
    setAuthReady(true);
  }, [isAuthenticated, isLoading, user]);

  const {
    sessions, selectedSession, selectedMessages,
    waitingSessions, activeSessions,
    selectSession, acceptSession, sendReply, closeSession,
    sending,
  } = useAgentDashboard(authReady ? agentAuth : null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedMessages]);

  const handleReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSession || !reply.trim()) return;
    await sendReply(selectedSession.id, reply);
    setReply('');
  };

  if (isLoading || !authReady) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="flex gap-2 items-center text-gray-500">
          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
          Đang tải...
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-80 flex flex-col bg-white border-r border-gray-200 flex-shrink-0">
        <div className="px-4 py-4 border-b border-gray-100" style={{ background: 'linear-gradient(135deg, #0b2a4e, #0d3560)' }}>
          <h1 className="text-white font-bold text-base">💬 Chatbot Dashboard</h1>
          <p className="text-white/60 text-xs mt-0.5">Xin chào, {user?.fullName || user?.username}</p>
        </div>

        {/* Stats */}
        <div className="flex border-b border-gray-100">
          <div className="flex-1 px-4 py-3 text-center border-r border-gray-100">
            <p className="text-xl font-bold text-amber-600">{waitingSessions.length}</p>
            <p className="text-[10px] text-gray-500 mt-0.5">Chờ tiếp nhận</p>
          </div>
          <div className="flex-1 px-4 py-3 text-center">
            <p className="text-xl font-bold text-green-600">{activeSessions.length}</p>
            <p className="text-[10px] text-gray-500 mt-0.5">Đang hỗ trợ</p>
          </div>
        </div>

        {/* Session list */}
        <div className="flex-1 overflow-y-auto">
          {sessions.length === 0 && (
            <p className="text-center text-sm text-gray-400 py-10">Chưa có phiên nào</p>
          )}
          {sessions.map((s) => (
            <button
              key={s.id}
              onClick={() => selectSession(s.id)}
              className={`w-full text-left px-4 py-3 border-b border-gray-50 hover:bg-blue-50 transition-colors ${selectedSession?.id === s.id ? 'bg-blue-50 border-l-2 border-l-[#00adef]' : ''}`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-semibold text-gray-700 truncate max-w-[140px]">
                  #{s.id.slice(0, 8)}
                </span>
                {statusBadge(s.status)}
              </div>
              <p className="text-[10px] text-gray-400">{formatDate(s.updated_at)}</p>
            </button>
          ))}
        </div>
      </aside>

      {/* Main area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {!selectedSession ? (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <div className="text-5xl mb-3">💬</div>
              <p className="text-sm">Chọn phiên chat để xem nội dung</p>
            </div>
          </div>
        ) : (
          <>
            {/* Session header */}
            <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200 flex-shrink-0">
              <div>
                <h2 className="font-bold text-gray-800 text-sm">Phiên #{selectedSession.id.slice(0, 8)}</h2>
                <div className="flex items-center gap-2 mt-0.5">
                  {statusBadge(selectedSession.status)}
                  <span className="text-[10px] text-gray-400">{formatDate(selectedSession.updated_at)}</span>
                </div>
              </div>
              <div className="flex gap-2">
                {selectedSession.status === 'waiting' && (
                  <button
                    onClick={() => acceptSession(selectedSession.id)}
                    className="px-4 py-2 rounded-lg text-xs font-semibold text-white transition-opacity hover:opacity-85"
                    style={{ background: 'linear-gradient(135deg, #00adef, #008abf)' }}
                  >
                    ✅ Tiếp nhận
                  </button>
                )}
                {(selectedSession.status === 'human' || selectedSession.status === 'waiting') && (
                  <button
                    onClick={() => closeSession(selectedSession.id)}
                    className="px-4 py-2 rounded-lg text-xs font-semibold bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 transition-colors"
                  >
                    ✖ Đóng phiên
                  </button>
                )}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
              {selectedMessages.map((msg) => (
                <div key={msg.id} className={`flex gap-2 ${msg.sender_type === 'visitor' ? 'justify-end' : 'justify-start'}`}>
                  {(msg.sender_type === 'bot' || msg.sender_type === 'agent') && (
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs flex-shrink-0 self-end bg-blue-50 border border-blue-200">
                      {msg.sender_type === 'agent' ? '👤' : '🤖'}
                    </div>
                  )}
                  <div className="flex flex-col gap-0.5 max-w-[70%]">
                    {msg.sender_type === 'agent' && (
                      <span className="text-[10px] text-blue-500 font-medium">Nhân viên</span>
                    )}
                    <div
                      className="px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap"
                      style={
                        msg.sender_type === 'visitor'
                          ? { background: 'linear-gradient(135deg, #00adef, #008abf)', color: 'white', borderBottomRightRadius: 4 }
                          : { backgroundColor: 'white', color: '#1e293b', border: '1px solid #e8edf4', borderBottomLeftRadius: 4, boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }
                      }
                    >
                      {msg.content}
                    </div>
                    <span className={`text-[10px] text-gray-400 ${msg.sender_type === 'visitor' ? 'text-right' : 'text-left'}`}>
                      {formatTime(msg.created_at)}
                    </span>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Reply input — only when agent is active */}
            {selectedSession.status === 'human' && (
              <div className="flex-shrink-0 px-6 py-4 bg-white border-t border-gray-200">
                <form onSubmit={handleReply} className="flex gap-3 items-center">
                  <input
                    type="text"
                    placeholder="Nhập tin nhắn trả lời..."
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    disabled={sending}
                    className="flex-1 px-4 py-2.5 rounded-xl text-sm outline-none border border-gray-200 focus:border-[#00adef] transition-colors bg-gray-50 focus:bg-white disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={!reply.trim() || sending}
                    className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-85 disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ background: 'linear-gradient(135deg, #00adef, #008abf)' }}
                  >
                    Gửi
                  </button>
                </form>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
