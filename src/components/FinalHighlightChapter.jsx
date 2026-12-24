import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Film, Maximize2, Minimize2, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useAudio } from '../context/AudioContext';
import ChapterBackdrop from './ChapterBackdrop';
import NextChapterButton from './NextChapterButton';

const BASE = import.meta.env.BASE_URL || './';

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function FinalHighlightChapter({ data }) {
  const { t } = useLanguage();
  const { stopForVideo } = useAudio();
  const backdropUrl = 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Kalista_0.jpg';

  const stageRef = useRef(null);
  const videoRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isEnded, setIsEnded] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;

    if (vid.paused || vid.ended) {
      stopForVideo();
      if (vid.ended || isEnded) {
        vid.currentTime = 0;
        setCurrentTime(0);
        setIsEnded(false);
      }
      setIsPlaying(true);
      const p = vid.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => setIsPlaying(false));
      }
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const next = !isMuted;
    setIsMuted(next);
    if (videoRef.current) videoRef.current.muted = next;
  };

  const handleSeek = (e) => {
    e.stopPropagation();
    const target = Number(e.target.value);
    setCurrentTime(target);
    setIsEnded(false);
    if (videoRef.current) videoRef.current.currentTime = target;
  };

  const toggleFullscreen = (e) => {
    e.stopPropagation();
    const el = stageRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section
      id="final-highlight"
      className="relative min-h-screen flex flex-col justify-center px-6 py-24 overflow-hidden"
    >
      <ChapterBackdrop
        imageUrl={backdropUrl}
        skinLabel="Kalista • ARAM"
        radial="radial-gradient(ellipse_at_top,rgba(10,200,185,0.16),transparent_60%)"
      />

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-xs font-mono tracking-[0.3em] uppercase text-hextech-gold mb-3">
            {t({
              vi: 'CHƯƠNG VI • KHOẢNH KHẮC ĐỂ ĐỜI',
              en: 'CHAPTER VI • ONE LAST PLAY',
              jp: '第6章 • 最後のハイライト',
            })}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-hextech-bright">
            {t({
              vi: 'Highlight Cuối Cùng',
              en: 'The Final Highlight',
              jp: '最後のハイライト',
            })}
          </h2>
        </motion.div>

        {/* Cinematic Theater Video Frame */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl overflow-hidden bg-rift-950/90 border border-hextech-gold/45 backdrop-blur-md shadow-[0_30px_90px_-20px_rgba(0,0,0,0.9)]"
        >
          {/* Minimal Theater Bar */}
          <div className="px-5 py-3.5 flex items-center justify-between gap-4 border-b border-white/10 bg-rift-900/75">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={data.profile.profileIconUrl}
                alt={data.profile.riotId}
                className="w-8 h-8 rounded-full object-cover border border-hextech-gold/60 bg-rift-800 shrink-0"
              />
              <div className="text-sm font-bold text-hextech-bright truncate">
                {data.profile.riotId} —{' '}
                {t({
                  vi: 'Pha xử lý cuối cùng trước khi gác chuột',
                  en: 'One final highlight before signing off',
                  jp: '引退前のラストハイライト',
                })}
              </div>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-hextech-gold/15 border border-hextech-gold/30 text-[10px] font-mono font-bold uppercase tracking-wider text-hextech-gold">
              <Film className="w-3 h-3" />
              <span>Kalista • ARAM</span>
            </span>
          </div>

          {/* Native 16:9 Stage */}
          <div
            ref={stageRef}
            onClick={togglePlay}
            className="group/player relative aspect-video w-full bg-black overflow-hidden cursor-pointer select-none"
          >
            <video
              ref={videoRef}
              src={`${BASE}highlights/final-highlight.mp4`}
              poster={`${BASE}highlights/final-highlight.jpg`}
              playsInline
              preload="metadata"
              onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
              onPlay={() => {
                stopForVideo();
                setIsPlaying(true);
                setIsEnded(false);
              }}
              onPause={() => setIsPlaying(false)}
              onEnded={() => {
                setIsPlaying(false);
                setIsEnded(true);
              }}
              className="w-full h-full object-contain bg-black"
            />

            {/* Minimal Center Play/Replay Button on Pause — freezes on exact frame */}
            {!isPlaying && (
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/25 pointer-events-none">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-hextech-gold/95 text-rift-950 flex items-center justify-center shadow-[0_0_36px_rgba(200,170,110,0.65)] group-hover/player:scale-110 group-hover/player:bg-amber-200 transition-transform duration-150">
                  {isEnded ? (
                    <RotateCcw className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.5]" />
                  ) : (
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" />
                  )}
                </div>
              </div>
            )}

            {/* Instant Bottom Hextech Control Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className={`absolute inset-x-0 bottom-0 z-20 px-4 pt-8 pb-3 bg-gradient-to-t from-black/85 via-black/45 to-transparent transition-opacity duration-150 ${
                isPlaying
                  ? 'opacity-0 group-hover/player:opacity-100 focus-within:opacity-100'
                  : 'opacity-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-hextech-gold hover:text-rift-950 text-white flex items-center justify-center transition-colors shrink-0"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  )}
                </button>

                <div className="relative flex-1 flex items-center">
                  <div className="w-full h-1.5 rounded-full bg-white/25 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-hextech-gold to-amber-200 rounded-full"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={duration || 100}
                    step={0.05}
                    value={Math.min(currentTime, duration || 100)}
                    onChange={handleSeek}
                    aria-label="Seek video"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                </div>

                <span className="text-[11px] font-mono text-slate-200 tabular-nums shrink-0">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0"
                >
                  {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        <NextChapterButton
          targetId="receipt"
          labelVi="Lời Kết"
          labelEn="Farewell"
          labelJp="おわりに"
        />
      </div>
    </section>
  );
}
