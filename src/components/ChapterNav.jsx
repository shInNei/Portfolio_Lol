import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const CHAPTERS = [
  { id: 'prologue', vi: 'Mở Đầu', en: 'Prologue' },
  { id: 'numbers', vi: '10 Năm & Rank', en: 'Decade & Rank' },
  { id: 'hall-of-fame', vi: 'Tướng Tủ', en: 'Hall of Fame' },
  { id: 'aram-god', vi: 'Chiến Thần ARAM', en: 'ARAM God' },
  { id: 'squad', vi: 'Đồng Đội', en: 'The Squad' },
  { id: 'esports', vi: 'LoL Esports', en: 'LoL Esports' },
  { id: 'final-game', vi: 'Trận Cuối', en: 'Final Game' },
  { id: 'receipt', vi: 'Hóa Đơn', en: 'Receipt' },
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

      {/* Right-top VI / EN Language Switcher */}
      <div className="fixed top-5 right-5 z-50 print:hidden">
        <div
          role="group"
          aria-label="Language switcher"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-rift-900/90 border border-hextech-gold/35 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
        >
          <Globe className="w-3.5 h-3.5 text-hextech-gold ml-2 mr-0.5" />
          <button
            onClick={() => setLang('vi')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider transition-all ${
              lang === 'vi'
                ? 'bg-hextech-gold text-rift-950 shadow-sm'
                : 'text-slate-300 hover:text-hextech-bright'
            }`}
          >
            VI
          </button>
          <button
            onClick={() => setLang('en')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider transition-all ${
              lang === 'en'
                ? 'bg-hextech-gold text-rift-950 shadow-sm'
                : 'text-slate-300 hover:text-hextech-bright'
            }`}
          >
            EN
          </button>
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
                {ch[lang]}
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
    </>
  );
}
