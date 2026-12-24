import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ExternalLink,
  Github,
  Globe,
  Music,
  Pause,
  Play,
  Volume1,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useAudio } from '../context/AudioContext';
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
  const [volumeOpen, setVolumeOpen] = useState(false);
  const [hoverAudio, setHoverAudio] = useState(false);
  const audioControlRef = useRef(null);

  const { lang, setLang, t } = useLanguage();
  const { isPlaying, isMuted, volume, trackTitle, trackUrl, play, togglePlay, setVolume, toggleMute } =
    useAudio();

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

  // Close vertical volume popover on outside click
  useEffect(() => {
    if (!volumeOpen) return undefined;
    const onPointerDown = (e) => {
      if (audioControlRef.current && !audioControlRef.current.contains(e.target)) {
        setVolumeOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [volumeOpen]);

  const effectiveVol = isMuted ? 0 : volume;
  const volPercent = Math.round(effectiveVol * 100);

  const handleAudioButtonClick = () => {
    if (!isPlaying && !volumeOpen) {
      play();
    }
    setVolumeOpen((prev) => !prev);
  };

  const renderVolumeIcon = (cls = 'w-4 h-4') => {
    if (!isPlaying || isMuted || volume === 0) return <VolumeX className={cls} />;
    if (volume < 0.5) return <Volume1 className={cls} />;
    return <Volume2 className={cls} />;
  };

  return (
    <>
      {/* Top cinematic progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-hextech-cyan via-hextech-gold to-amber-200 origin-left z-50 print:hidden"
      />

      {/* Right-top Controls: Background Music (Hover = track link, Click = vertical volume slider) + VI / EN / JP */}
      <div className="fixed top-5 right-5 z-50 print:hidden flex items-center gap-2.5">
        {/* Background Music Widget — fixed 36x36 anchor so tooltip & vertical dropdown stay perfectly aligned */}
        <div
          ref={audioControlRef}
          onMouseEnter={() => setHoverAudio(true)}
          onMouseLeave={() => setHoverAudio(false)}
          className="relative w-9 h-9 flex items-center justify-center"
        >
          {/* Hover Tooltip to the left: dead-center aligned with the 36px speaker button */}
          <AnimatePresence>
            {hoverAudio && (
              <div className="absolute right-full top-0 h-9 flex items-center pr-2.5 z-50">
                <motion.a
                  href={trackUrl}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 6 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rift-950/95 border border-hextech-gold/45 hover:border-hextech-cyan text-[11px] font-mono text-hextech-bright hover:text-hextech-cyan backdrop-blur-md shadow-[0_8px_28px_rgba(0,0,0,0.65)] whitespace-nowrap transition-colors"
                >
                  <Music className="w-3.5 h-3.5 text-hextech-gold shrink-0" />
                  <span>{trackTitle}</span>
                  <ExternalLink className="w-3 h-3 opacity-75 shrink-0" />
                </motion.a>
              </div>
            )}
          </AnimatePresence>

          {/* Main Sound Toggle Button */}
          <button
            type="button"
            onClick={handleAudioButtonClick}
            aria-label={t({
              vi: 'Bật/tắt & chỉnh âm lượng nhạc nền',
              en: 'Toggle background music & volume',
              jp: 'BGMの再生・音量調整',
            })}
            className={`relative w-9 h-9 rounded-full border backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.5)] flex items-center justify-center transition-all ${
              isPlaying && !isMuted
                ? 'bg-hextech-gold/20 border-hextech-gold text-hextech-gold shadow-[0_0_20px_rgba(200,170,110,0.35)]'
                : 'bg-rift-900/90 border-hextech-gold/35 text-slate-300 hover:text-hextech-gold hover:border-hextech-gold/70'
            }`}
          >
            {isPlaying && !isMuted && (
              <span className="pointer-events-none absolute inset-0 rounded-full border border-hextech-gold/60 animate-ping opacity-25" />
            )}
            {renderVolumeIcon('w-4 h-4')}
          </button>

          {/* Vertical Volume Slider Panel dropping straight down (out of flex flow so button & tooltip never shift!) */}
          <AnimatePresence>
            {volumeOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2.5 z-50">
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.94 }}
                  transition={{ duration: 0.16 }}
                  className="w-11 py-3 px-1.5 rounded-2xl bg-rift-950/95 border border-hextech-gold/40 backdrop-blur-xl shadow-[0_16px_40px_rgba(0,0,0,0.75)] flex flex-col items-center gap-2.5"
                >
                  {/* Play / Pause BGM */}
                  <button
                    type="button"
                    onClick={togglePlay}
                    title={isPlaying ? 'Pause BGM' : 'Play BGM'}
                    className="w-7 h-7 rounded-full bg-hextech-gold/15 hover:bg-hextech-gold hover:text-rift-950 text-hextech-gold flex items-center justify-center transition-colors"
                  >
                    {isPlaying ? (
                      <Pause className="w-3.5 h-3.5 fill-current" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                    )}
                  </button>

                  {/* Vertical Volume Track (bottom = 0%, top = 100%) */}
                  <div className="relative h-28 w-7 flex items-center justify-center">
                    <div className="relative w-1.5 h-full rounded-full bg-white/15 overflow-hidden">
                      <div
                        className="absolute inset-x-0 bottom-0 rounded-full bg-gradient-to-t from-hextech-cyan via-hextech-gold to-amber-200 transition-[height] duration-75"
                        style={{ height: `${volPercent}%` }}
                      />
                    </div>
                    {/* Thumb indicator */}
                    <div
                      className="pointer-events-none absolute left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-hextech-gold border-2 border-rift-950 shadow-[0_0_10px_rgba(200,170,110,0.8)]"
                      style={{ bottom: `calc(${volPercent}% - 7px)` }}
                    />
                    {/* Accessible vertical range input */}
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.01}
                      value={effectiveVol}
                      onChange={(e) => setVolume(e.target.value)}
                      aria-label="Background music volume"
                      className="absolute w-28 h-7 -rotate-90 opacity-0 cursor-pointer"
                    />
                  </div>

                  {/* Percentage */}
                  <span className="text-[10px] font-mono font-bold text-slate-300 tabular-nums">
                    {volPercent}%
                  </span>

                  {/* Mute / Unmute */}
                  <button
                    type="button"
                    onClick={toggleMute}
                    title={isMuted ? 'Unmute' : 'Mute'}
                    className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/15 text-slate-300 hover:text-hextech-gold flex items-center justify-center transition-colors"
                  >
                    {renderVolumeIcon('w-3.5 h-3.5')}
                  </button>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Language Switcher Pill */}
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

      {/* Bottom-right Floating Dock: ThinhBot + Contact Me */}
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
