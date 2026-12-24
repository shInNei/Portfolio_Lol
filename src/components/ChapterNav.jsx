import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Github, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import ArchiveChatbot from './ArchiveChatbot';

const CHAPTERS = [
  { id: 'prologue', vi: 'Mở Đầu', en: 'Prologue', jp: 'プロローグ' },
  { id: 'numbers', vi: '10 Năm & Rank', en: 'Decade & Rank', jp: '10年の軌跡' },
  { id: 'hall-of-fame', vi: 'Tướng Tủ', en: 'Hall of Fame', jp: '殿堂入り' },
  { id: 'aram-god', vi: 'Chiến Thần ARAM', en: 'ARAM God', jp: 'ARAMの神' },
  { id: 'squad', vi: 'Đồng Đội', en: 'The Squad', jp: '戦友たち' },
  { id: 'esports', vi: 'LoL Esports', en: 'LoL Esports', jp: 'LoL Esports' },
  { id: 'final-highlight', vi: 'Highlight Cuối', en: 'Final Highlight', jp: '最後のハイライト' },
  { id: 'receipt', vi: 'Lời Kết', en: 'Farewell', jp: 'おわりに' },
];

const LANG_OPTIONS = [
  { code: 'vi', label: 'VI' },
  { code: 'en', label: 'EN' },
  { code: 'jp', label: 'JP' },
];

export default function ChapterNav() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 });
  const [active, setActive] = useState('prologue');
  const { lang, setLang } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0.1 }
    );

    for (const ch of CHAPTERS) {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Top cinematic progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-hextech-cyan via-hextech-gold to-amber-200 origin-left z-50 print:hidden"
      />

      {/* Right-top VI / EN / JP Language Switcher */}
      <div className="fixed top-5 right-5 z-50 print:hidden">
        <div
          role="group"
          aria-label="Language switcher"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-rift-900/90 border border-hextech-gold/35 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
        >
          <Globe className="w-3.5 h-3.5 text-hextech-gold ml-2 mr-0.5" />
          {LANG_OPTIONS.map((opt) => (
            <button
              key={opt.code}
              onClick={() => setLang(opt.code)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider transition-all ${
                lang === opt.code
                  ? 'bg-hextech-gold text-rift-950 shadow-sm'
                  : 'text-slate-300 hover:text-hextech-bright'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Right floating chapter rail (desktop) */}
      <nav
        aria-label="Chapter Navigation"
        className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-end gap-3 print:hidden"
      >
        {CHAPTERS.map((ch) => {
          const isActive = active === ch.id;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="group flex items-center gap-3 py-0.5"
            >
              <span
                className={`text-[11px] font-medium tracking-wider uppercase transition-all duration-300 ${
                  isActive
                    ? 'text-hextech-gold opacity-100 translate-x-0'
                    : 'text-slate-400 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0'
                }`}
              >
                {ch[lang] || ch.en}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-3 h-3 bg-hextech-gold shadow-[0_0_12px_rgba(200,170,110,0.9)]'
                    : 'w-2 h-2 bg-slate-600 group-hover:bg-hextech-bright/70'
                }`}
              />
            </a>
          );
        })}
      </nav>
      {/* Bottom-right Floating Dock: Archive AI Chatbot + Contact Me */}
      <div className="fixed bottom-5 right-5 z-50 print:hidden flex items-center gap-2.5">
        <ArchiveChatbot />
        <a
          href="https://shinnei.github.io/"
          target="_blank"
          rel="noreferrer"
          title="Contact Me — Nguyen Huu Huy Thinh"
          aria-label="Contact Me — Nguyen Huu Huy Thinh"
          className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-rift-900/90 border border-hextech-gold/35 hover:border-hextech-gold text-hextech-bright backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.55)] hover:scale-105 transition-all"
        >
          <Github className="w-4 h-4 text-hextech-gold group-hover:text-amber-200 transition-colors" />
          <span className="text-[11px] font-mono font-semibold tracking-wide text-slate-200 group-hover:text-hextech-gold transition-colors">
            Contact Me
          </span>
        </a>
      </div>
    </>
  );
}
