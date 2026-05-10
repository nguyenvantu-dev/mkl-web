'use client';

import { useRef, useEffect, useState } from 'react';
import { FiSend, FiX, FiMessageSquare, FiChevronDown } from 'react-icons/fi';
import { SUGGESTED_QUESTIONS } from './chatbot-faq-data';
import { useChatbotSession } from '@/hooks/use-chatbot-session';
import type { DbMessage } from '@/types/chatbot';

const LINK_REGEX = /(https?:\/\/[^\s]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|0\d{3}\s?\d{3}\s?\d{3})/g;

function getTime(iso?: string) {
  const d = iso ? new Date(iso) : new Date();
  return d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
}

function renderMessageText(text: string) {
  return text.split('\n').map((line, lineIdx, arr) => {
    const parts = line.split(LINK_REGEX);
    const rendered = parts.map((part, i) => {
      if (/^https?:\/\//.test(part)) {
        return <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted break-all" style={{ color: '#00adef' }}>{part}</a>;
      }
      if (/^[^\s]+@[^\s]+\.[^\s]+$/.test(part)) {
        return <a key={i} href={`mailto:${part}`} className="underline decoration-dotted" style={{ color: '#00adef' }}>{part}</a>;
      }
      if (/^0\d{3}\s?\d{3}\s?\d{3}$/.test(part)) {
        return <a key={i} href={`tel:${part.replace(/\s/g, '')}`} className="underline decoration-dotted font-semibold" style={{ color: '#00adef' }}>{part}</a>;
      }
      if (part.includes('**')) {
        return <span key={i}>{part.split(/\*\*(.*?)\*\*/).map((s, j) => j % 2 === 1 ? <strong key={j}>{s}</strong> : s)}</span>;
      }
      return <span key={i}>{part}</span>;
    });
    return <span key={lineIdx}>{rendered}{lineIdx < arr.length - 1 && <br />}</span>;
  });
}

function isFromBot(msg: DbMessage) {
  return msg.sender_type === 'bot' || msg.sender_type === 'agent';
}

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [hasUnread, setHasUnread] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { messages, send, sending, loading, session, requestHuman } = useChatbotSession(isOpen);
  const [waitingFallback, setWaitingFallback] = useState(false);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  useEffect(() => {
    if (isOpen) {
      setHasUnread(false);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  useEffect(() => {
    const t = setTimeout(() => setHasUnread(true), 4000);
    return () => clearTimeout(t);
  }, []);

  // Hide suggestions once user has sent a message
  useEffect(() => {
    const hasVisitorMsg = messages.some((m) => m.sender_type === 'visitor');
    if (hasVisitorMsg) setShowSuggestions(false);
  }, [messages]);

  // 5-min fallback when waiting for agent
  useEffect(() => {
    if (session?.status !== 'waiting') { setWaitingFallback(false); return; }
    const t = setTimeout(() => setWaitingFallback(true), 5 * 60 * 1000);
    return () => clearTimeout(t);
  }, [session?.status]);

  const handleSend = (text: string) => {
    if (!text.trim() || sending) return;
    send(text);
    setInput('');
    setShowSuggestions(false);
  };

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleSend(input);
  };

  const isWaiting = session?.status === 'waiting';
  const isHuman = session?.status === 'human';
  const isClosed = session?.status === 'closed';
  const isTyping = sending && !isWaiting && !isHuman;

  return (
    <>
      <style>{`
        @keyframes chatbot-slide-up {
          from { opacity: 0; transform: translateY(16px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes chatbot-msg-in {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes chatbot-typing-dot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30%            { transform: translateY(-5px); opacity: 1; }
        }
        @keyframes chatbot-pulse-ring {
          0%   { box-shadow: 0 0 0 0 rgba(0,173,239,0.5); }
          70%  { box-shadow: 0 0 0 10px rgba(0,173,239,0); }
          100% { box-shadow: 0 0 0 0 rgba(0,173,239,0); }
        }
        .chatbot-pulse { animation: chatbot-pulse-ring 2s ease-out infinite; }
        .chatbot-window { animation: chatbot-slide-up 0.25s cubic-bezier(0.34,1.56,0.64,1) both; }
        .chatbot-msg { animation: chatbot-msg-in 0.2s ease both; }
        .chatbot-typing-dot { animation: chatbot-typing-dot 1.2s ease-in-out infinite; }
        .chatbot-typing-dot:nth-child(2) { animation-delay: 0.2s; }
        .chatbot-typing-dot:nth-child(3) { animation-delay: 0.4s; }
        .chatbot-scroll::-webkit-scrollbar { width: 4px; }
        .chatbot-scroll::-webkit-scrollbar-track { background: transparent; }
        .chatbot-scroll::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 4px; }
        .chatbot-chip:hover { background-color: #00adef !important; color: white !important; }
        .chatbot-chip:hover span { color: white !important; }
      `}</style>

      {/* Floating toggle button */}
      <button
        onClick={() => setIsOpen((v) => !v)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all duration-200 hover:scale-110 active:scale-95 ${!isOpen && hasUnread ? 'chatbot-pulse' : ''}`}
        style={{ backgroundColor: '#00adef' }}
        aria-label="Mở hỗ trợ trực tuyến"
      >
        <span className="transition-all duration-200">
          {isOpen
            ? <FiChevronDown className="w-6 h-6 text-white" />
            : <FiMessageSquare className="w-6 h-6 text-white" />}
        </span>
        {!isOpen && hasUnread && (
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold text-white" style={{ backgroundColor: '#ef4444' }}>1</span>
        )}
      </button>

      {/* Chat window */}
      {isOpen && (
        <div
          className="chatbot-window fixed bottom-24 right-6 z-50 flex flex-col rounded-2xl overflow-hidden shadow-2xl"
          style={{ width: '360px', height: '520px', border: '1px solid rgba(0,0,0,0.08)', backgroundColor: '#f8fafc' }}
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 flex-shrink-0" style={{ background: 'linear-gradient(135deg, #0b2a4e 0%, #0d3560 100%)' }}>
            <div className="relative flex-shrink-0">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-inner" style={{ backgroundColor: 'rgba(0,173,239,0.15)', border: '2px solid rgba(0,173,239,0.6)' }}>
                🚚
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#0b2a4e]" style={{ backgroundColor: isHuman ? '#22c55e' : isWaiting ? '#f59e0b' : '#22c55e' }} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-bold text-sm leading-tight">Hỗ trợ khách hàng</p>
              <p className="text-xs truncate" style={{ color: 'rgba(255,255,255,0.6)' }}>
                {isTyping
                  ? <span style={{ color: '#86efac' }}>● Đang soạn tin...</span>
                  : isWaiting
                  ? <span style={{ color: '#fbbf24' }}>● Đang chờ nhân viên...</span>
                  : isHuman
                  ? <span style={{ color: '#86efac' }}>● Nhân viên đang hỗ trợ</span>
                  : 'Minh Khải Logistic • T2–T6: 8:30–17:30'}
              </p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-white/10 flex-shrink-0"
              aria-label="Đóng"
            >
              <FiX className="w-4 h-4 text-white/70" />
            </button>
          </div>

          {/* Messages */}
          <div className="chatbot-scroll flex-1 overflow-y-auto px-4 py-3 space-y-3">
            {loading && (
              <div className="flex items-center justify-center py-8">
                <div className="flex gap-1.5">
                  <span className="chatbot-typing-dot w-2 h-2 rounded-full inline-block" style={{ backgroundColor: '#94a3b8' }} />
                  <span className="chatbot-typing-dot w-2 h-2 rounded-full inline-block" style={{ backgroundColor: '#94a3b8' }} />
                  <span className="chatbot-typing-dot w-2 h-2 rounded-full inline-block" style={{ backgroundColor: '#94a3b8' }} />
                </div>
              </div>
            )}

            {messages.map((msg, idx) => {
              const isLast = idx === messages.length - 1;
              const chatOptions = msg.options?.filter((o) => !o.value.startsWith('__url__'));
              const ctaLinks = msg.options?.filter((o) => o.value.startsWith('__url__'));
              return (
                <div key={msg.id} className={`chatbot-msg flex gap-2 ${msg.sender_type === 'visitor' ? 'justify-end' : 'justify-start'}`}>
                  {isFromBot(msg) && (
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-xs flex-shrink-0 self-end mb-4"
                      style={{ backgroundColor: 'rgba(0,173,239,0.1)', border: '1px solid rgba(0,173,239,0.35)' }}
                    >
                      {msg.sender_type === 'agent' ? '👤' : '🚚'}
                    </div>
                  )}
                  <div className="flex flex-col gap-1.5 max-w-[82%]">
                    {msg.sender_type === 'agent' && (
                      <span className="text-[10px] font-medium" style={{ color: '#00adef' }}>Nhân viên hỗ trợ</span>
                    )}
                    <div
                      className="px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed"
                      style={
                        msg.sender_type === 'visitor'
                          ? { background: 'linear-gradient(135deg, #00adef, #008abf)', color: 'white', borderBottomRightRadius: '6px', boxShadow: '0 2px 8px rgba(0,173,239,0.35)' }
                          : { backgroundColor: 'white', color: '#1e293b', borderBottomLeftRadius: '6px', border: '1px solid #e8edf4', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }
                      }
                    >
                      {isFromBot(msg) ? renderMessageText(msg.content) : msg.content}
                    </div>

                    {/* Chat option buttons — only on last bot message */}
                    {isFromBot(msg) && isLast && chatOptions && chatOptions.length > 0 && (
                      <div className="flex flex-col gap-1.5 mt-0.5">
                        {chatOptions.map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() => handleSend(opt.value)}
                            disabled={sending || loading}
                            className="chatbot-chip text-left px-3.5 py-2 rounded-xl text-xs font-medium transition-all duration-150 active:scale-95 cursor-pointer disabled:opacity-40"
                            style={{ backgroundColor: 'white', border: '1.5px solid #00adef', color: '#0b2a4e', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* CTA link buttons */}
                    {isFromBot(msg) && ctaLinks && ctaLinks.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-0.5">
                        {ctaLinks.map((cta) => (
                          <a
                            key={cta.value}
                            href={cta.value.replace('__url__', '')}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-150 hover:opacity-85 active:scale-95"
                            style={{ background: 'linear-gradient(135deg, #00adef, #008abf)', color: 'white', boxShadow: '0 2px 6px rgba(0,173,239,0.35)' }}
                          >
                            {cta.label}
                          </a>
                        ))}
                      </div>
                    )}

                    <span className={`text-[10px] ${msg.sender_type === 'visitor' ? 'text-right' : 'text-left'}`} style={{ color: '#94a3b8' }}>{getTime(msg.created_at)}</span>
                  </div>
                </div>
              );
            })}

            {/* Typing indicator */}
            {isTyping && (
              <div className="chatbot-msg flex gap-2 justify-start">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs flex-shrink-0 self-end" style={{ backgroundColor: 'rgba(0,173,239,0.1)', border: '1px solid rgba(0,173,239,0.35)' }}>
                  🚚
                </div>
                <div className="px-4 py-3 rounded-2xl flex gap-1.5 items-center" style={{ backgroundColor: 'white', border: '1px solid #e8edf4', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', borderBottomLeftRadius: '6px' }}>
                  <span className="chatbot-typing-dot w-2 h-2 rounded-full inline-block" style={{ backgroundColor: '#94a3b8' }} />
                  <span className="chatbot-typing-dot w-2 h-2 rounded-full inline-block" style={{ backgroundColor: '#94a3b8' }} />
                  <span className="chatbot-typing-dot w-2 h-2 rounded-full inline-block" style={{ backgroundColor: '#94a3b8' }} />
                </div>
              </div>
            )}

            {/* Waiting for agent indicator */}
            {isWaiting && (
              <div className="chatbot-msg flex justify-center">
                <span className="px-3 py-1.5 rounded-full text-xs" style={{ backgroundColor: '#fef3c7', color: '#92400e', border: '1px solid #fde68a' }}>
                  ⏳ Đang kết nối với nhân viên...
                </span>
              </div>
            )}

            {/* Suggestion chips + Gặp nhân viên button */}
            {showSuggestions && !isTyping && !loading && messages.length <= 1 && (
              <div className="chatbot-msg pt-1">
                <p className="text-xs font-medium mb-2" style={{ color: '#94a3b8' }}>Câu hỏi thường gặp:</p>
                <div className="flex flex-col gap-1.5">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      onClick={() => handleSend(q)}
                      className="chatbot-chip text-left px-3.5 py-2 rounded-xl text-xs font-medium transition-all duration-150 active:scale-95 cursor-pointer"
                      style={{ backgroundColor: 'white', border: '1px solid #e8edf4', color: '#475569', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}
                    >
                      <span style={{ color: '#00adef' }}>›</span> {q}
                    </button>
                  ))}
                  {session?.status === 'bot' && (
                    <button
                      onClick={requestHuman}
                      className="text-left px-3.5 py-2 rounded-xl text-xs font-medium transition-all duration-150 active:scale-95 cursor-pointer"
                      style={{ backgroundColor: '#fef3c7', border: '1px solid #fcd34d', color: '#92400e' }}
                    >
                      👤 Gặp nhân viên hỗ trợ
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* 5-min waiting fallback */}
            {waitingFallback && isWaiting && (
              <div className="chatbot-msg">
                <div className="px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed" style={{ backgroundColor: '#fff7ed', border: '1px solid #fed7aa', color: '#9a3412', borderBottomLeftRadius: '6px' }}>
                  Hiện không có nhân viên trực. Vui lòng để lại SĐT hoặc gọi <strong>0979 250 080</strong>.
                </div>
              </div>
            )}

            {/* Closed session notice */}
            {isClosed && (
              <div className="chatbot-msg flex justify-center">
                <span className="px-3 py-1.5 rounded-full text-xs" style={{ backgroundColor: '#f1f5f9', color: '#64748b', border: '1px solid #e2e8f0' }}>
                  ⚫ Phiên hỗ trợ đã kết thúc
                </span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input bar */}
          <div className="flex-shrink-0 px-3 py-3" style={{ backgroundColor: 'white', borderTop: '1px solid #e8edf4' }}>
            {isClosed ? (
              <p className="text-center text-xs py-2" style={{ color: '#94a3b8' }}>Phiên đã đóng. Tải lại trang để bắt đầu mới.</p>
            ) : (
            <form onSubmit={handleSubmit} className="flex gap-2 items-center">
              <input
                ref={inputRef}
                type="text"
                placeholder={isWaiting ? 'Nhắn tin cho nhân viên...' : isHuman ? 'Nhắn tin...' : 'Nhập câu hỏi của bạn...'}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={sending || loading}
                className="flex-1 px-3.5 py-2.5 rounded-xl text-sm outline-none transition-colors disabled:opacity-50"
                style={{ backgroundColor: '#f1f5f9', border: '1.5px solid transparent', color: '#1e293b' }}
                onFocus={(e) => { e.target.style.border = '1.5px solid #00adef'; e.target.style.backgroundColor = 'white'; }}
                onBlur={(e) => { e.target.style.border = '1.5px solid transparent'; e.target.style.backgroundColor = '#f1f5f9'; }}
              />
              <button
                type="submit"
                disabled={!input.trim() || sending || loading}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-150 hover:opacity-85 active:scale-95 flex-shrink-0 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                style={{ background: 'linear-gradient(135deg, #00adef, #008abf)', boxShadow: '0 2px 8px rgba(0,173,239,0.4)' }}
                aria-label="Gửi"
              >
                <FiSend className="w-4 h-4 text-white" />
              </button>
            </form>
            )}
            <p className="text-center text-[10px] mt-2" style={{ color: '#cbd5e1' }}>Minh Khải Logistic © 2024</p>
          </div>
        </div>
      )}
    </>
  );
}
