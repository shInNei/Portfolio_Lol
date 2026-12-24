import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Globe, Play, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useAudio } from '../context/AudioContext';

const BASE = import.meta.env.BASE_URL || './';

const LANG_OPTIONS = [
  { code: 'vi', label: 'VI' },
  { code: 'en', label: 'EN' },
  { code: 'jp', label: 'JP' },
];

export default function IntroGate({ open, data, onEnter }) {
  const { lang, setLang, t } = useLanguage();
  const { play, pause, trackTitle } = useAudio();
  const { profile, careerMeta } = data;

  // Lock page scroll while intro curtain is up
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const handleEnterWithMusic = () => {
    play();
    onEnter();
  };

  const handleEnterMuted = () => {
    pause();
    onEnter();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="intro-gate"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-rift-950 px-6 overflow-hidden"
        >
          {/* Subtle animated Braum live backdrop behind the intro */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <video
              src={`${BASE}backgrounds/braum-login.mp4`}
              poster={`${BASE}backgrounds/braum-login.jpg`}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover object-center opacity-[0.26] scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 42%, rgba(200,170,110,0.16), rgba(5,11,20,0.88) 65%)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-rift-950/70 via-rift-950/45 to-rift-950/95" />
          </div>

          {/* Language Switcher top-right */}
          <div className="absolute top-5 right-5 z-20">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center gap-1 p-1 rounded-full bg-rift-900/90 border border-hextech-gold/35 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
            >
              <Globe className="w-3.5 h-3.5 text-hextech-gold ml-2 mr-0.5" />
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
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

          {/* Center Cinematic Gate Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="relative z-10 max-w-3xl w-full flex flex-col items-center text-center"
          >
            {/* Glowing Avatar */}
            <div className="relative mb-7">
              <div className="absolute -inset-2.5 rounded-full bg-gradient-to-tr from-hextech-cyan via-hextech-gold to-amber-200 opacity-60 blur-lg animate-pulse" />
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-b from-hextech-gold via-amber-200/70 to-hextech-dim shadow-2xl">
                <img
                  src={profile.profileIconUrl}
                  alt={profile.riotId}
                  className="w-full h-full rounded-full object-cover bg-rift-900"
                />
              </div>
              <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-rift-950 border border-hextech-gold text-hextech-gold text-[10px] font-mono font-bold tracking-wider whitespace-nowrap">
                LV. {profile.summonerLevel}
              </div>
            </div>

            <p className="text-[11px] font-mono tracking-[0.28em] uppercase text-hextech-gold/90 mb-2">
              {profile.riotId} • {careerMeta.startYear} – {careerMeta.retireYear}
            </p>

            <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-hextech-bright to-hextech-gold leading-tight sm:whitespace-nowrap">
              {t({
                vi: 'Hành Trình 10 Năm LMHT',
                en: 'A Decade on the Rift',
                jp: 'サモナーズリフトでの10年間',
              })}
            </h1>

            <p className="mt-3 text-xs sm:text-sm font-mono text-slate-300/80 inline-flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5 text-hextech-cyan shrink-0" />
              <span>{trackTitle}</span>
            </p>

            {/* Primary CTA: Enter with Music (unlocks instant 35% BGM!) */}
            <button
              type="button"
              onClick={handleEnterWithMusic}
              className="group mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-hextech-gold via-amber-300 to-hextech-gold text-rift-950 font-display font-extrabold text-sm sm:text-base tracking-wide shadow-[0_0_40px_-6px_rgba(200,170,110,0.75)] hover:shadow-[0_0_55px_-4px_rgba(200,170,110,0.95)] hover:scale-[1.03] active:scale-[0.99] transition-all cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current group-hover:translate-x-0.5 transition-transform" />
              <span>
                {t({
                  vi: 'Bắt Đầu Hành Trình',
                  en: 'Begin the Journey',
                  jp: '軌跡をたどる',
                })}
              </span>
            </button>

            {/* Subtle secondary option: enter muted */}
            <button
              type="button"
              onClick={handleEnterMuted}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
            >
              <VolumeX className="w-3.5 h-3.5" />
              <span>
                {t({
                  vi: 'Vào không bật nhạc',
                  en: 'Enter without music',
                  jp: 'ミュートで入る',
                })}
              </span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
