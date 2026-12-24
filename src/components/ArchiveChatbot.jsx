import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Loader2, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { SUGGESTED_QUESTIONS, askThinhBot } from '../data/knowledge-base';
import { useLanguage } from '../i18n/LanguageContext';

// Render URLs inside chat bubbles as clickable Hextech links
function renderMessageWithLinks(text, isUser) {
  const parts = String(text || '').split(/(https?:\/\/[^\s)]+)/g);
  return parts.map((part, idx) => {
    if (/^https?:\/\//.test(part)) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noreferrer"
          className={`underline underline-offset-2 break-all ${
            isUser
              ? 'text-rift-950 font-semibold'
              : 'text-hextech-cyan hover:text-hextech-gold transition-colors'
          }`}
        >
          {part}
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function ArchiveChatbot() {
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  const welcomeMessage = {
    id: 'welcome',
    role: 'bot',
    text: t({
      vi: 'Chào bạn! Mình là ThinhBot. Hỏi mình bất kỳ điều gì về hành trình LoL của nvnhn#nvnhn hoặc thông tin liên hệ của Nguyễn Hữu Huy Thịnh nhé!',
      en: "Hi! I'm ThinhBot. Ask me anything about nvnhn#nvnhn's League journey or how to reach Nguyen Huu Huy Thinh!",
      jp: 'こんにちは！ThinhBotです。nvnhn#nvnhn のLoLの記録や、作成者（Nguyen Huu Huy Thinh）への連絡先など何でも聞いてくださいね！',
    }),
  };

  const displayMessages = messages.length > 0 ? messages : [welcomeMessage];

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [open, messages, loading]);

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 180);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [open]);

  const sendQuestion = async (questionText) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const historySnapshot = messages
      .filter((m) => m.id !== 'welcome')
      .slice(-6)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => {
      const base = prev.length === 0 ? [welcomeMessage] : prev;
      return [...base, userMsg];
    });
    setInput('');
    setLoading(true);

    try {
      const reply = await askThinhBot(trimmed, lang, historySnapshot);
      const botMsg = {
        id: `b-${Date.now() + 1}`,
        role: 'bot',
        text: reply.text,
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuestion(input);
  };

  const suggestions = SUGGESTED_QUESTIONS[lang] || SUGGESTED_QUESTIONS.en;

  return (
    <>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t({ vi: 'Mở ThinhBot', en: 'Open ThinhBot', jp: 'ThinhBotを開く' })}
        className={`group inline-flex items-center gap-2 px-4 py-2.5 rounded-full border backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.55)] hover:scale-105 transition-all ${
          open
            ? 'bg-hextech-gold text-rift-950 border-hextech-gold font-bold'
            : 'bg-rift-900/90 border-hextech-cyan/45 hover:border-hextech-cyan text-hextech-bright'
        }`}
      >
        {open ? (
          <X className="w-4 h-4" />
        ) : (
          <Sparkles className="w-4 h-4 text-hextech-cyan group-hover:text-cyan-200 transition-colors" />
        )}
        <span className="text-[11px] font-mono font-semibold tracking-wide">ThinhBot</span>
      </button>

      {/* Clean Hextech Chat Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-20 right-5 z-50 w-[calc(100vw-2.5rem)] sm:w-[390px] max-h-[540px] rounded-2xl bg-rift-950/95 border border-hextech-gold/40 backdrop-blur-xl shadow-[0_24px_70px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden print:hidden"
          >
            {/* Clean Minimal Header */}
            <div className="px-4 py-3 border-b border-white/10 bg-gradient-to-r from-rift-900/95 via-rift-900/90 to-rift-950 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-hextech-cyan/15 border border-hextech-cyan/45 flex items-center justify-center text-hextech-cyan shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-hextech-bright">ThinhBot</div>
                  <div className="text-[10px] font-mono text-emerald-400/90 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                    <span>nvnhn#nvnhn</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setMessages([])}
                    title={t({ vi: 'Làm mới hội thoại', en: 'Reset chat', jp: 'チャットをリセット' })}
                    className="w-7 h-7 rounded-lg text-slate-400 hover:text-hextech-gold hover:bg-white/10 flex items-center justify-center transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="w-7 h-7 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div
              ref={listRef}
              className="flex-1 overflow-y-auto px-4 py-3.5 space-y-3 min-h-[240px] max-h-[340px]"
            >
              {displayMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-hextech-gold text-rift-950 font-medium rounded-br-sm'
                        : 'bg-rift-900/90 border border-white/10 text-slate-100 rounded-bl-sm'
                    }`}
                  >
                    {renderMessageWithLinks(msg.text, msg.role === 'user')}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex items-start">
                  <div className="rounded-2xl rounded-bl-sm px-3.5 py-2.5 bg-rift-900/90 border border-white/10 text-hextech-cyan inline-flex items-center gap-2 text-xs">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span className="text-slate-400">...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Suggested Chips */}
            <div className="px-4 py-2 border-t border-white/5 bg-rift-900/40 flex flex-wrap gap-1.5">
              {suggestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendQuestion(q)}
                  className="px-2.5 py-1 rounded-full bg-rift-900/90 border border-white/12 hover:border-hextech-cyan/60 text-[10px] text-slate-300 hover:text-hextech-cyan transition-colors text-left"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-white/10 bg-rift-950 flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t({
                  vi: 'Nhắn cho ThinhBot...',
                  en: 'Ask ThinhBot...',
                  jp: 'ThinhBotに質問…',
                })}
                className="flex-1 bg-rift-900/90 border border-white/15 focus:border-hextech-gold/70 rounded-xl px-3.5 py-2 text-xs text-hextech-bright placeholder:text-slate-500 outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Send message"
                className="w-9 h-9 rounded-xl bg-hextech-gold text-rift-950 hover:bg-amber-200 disabled:opacity-40 disabled:hover:bg-hextech-gold flex items-center justify-center transition-colors shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
