import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useAudio } from '../context/AudioContext';

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function HighlightPlayer({ player, autoPlay }) {
  const { t } = useLanguage();
  const { stopForVideo } = useAudio();

  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const isMutedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isEnded, setIsEnded] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Sync fullscreen state
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Setup & optional instant autoplay when player changes
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return undefined;

    setIsPlaying(false);
    setIsEnded(false);
    setCurrentTime(0);
    setDuration(0);

    vid.currentTime = 0;
    vid.muted = isMutedRef.current;

    if (autoPlay) {
      stopForVideo();
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.then === 'function') {
        setIsPlaying(true);
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    }

    return () => {
      vid.pause();
    };
  }, [player.localVideo, autoPlay]);

  // Synchronous, zero-delay play/pause toggle — freezes on the exact current frame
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
    const nextMuted = !isMuted;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const handleSeek = (e) => {
    e.stopPropagation();
    const target = Number(e.target.value);
    setCurrentTime(target);
    setIsEnded(false);
    if (videoRef.current) {
      videoRef.current.currentTime = target;
    }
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
    <div className="lg:col-span-8 rounded-2xl overflow-hidden bg-rift-950/90 border border-hextech-gold/35 backdrop-blur-md flex flex-col shadow-2xl">
      {/* Clean Header Bar — pure native highlight player, zero external clutter */}
      <div className="px-5 py-3 flex items-center justify-between gap-4 border-b border-white/10 bg-rift-900/70">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={player.portrait}
            alt={player.name}
            className="w-8 h-8 rounded-full object-cover object-top border border-hextech-gold/50 bg-rift-800 shrink-0"
          />
          <div className="text-sm font-bold text-hextech-bright truncate">
            {t(player.moment)}
          </div>
        </div>
        <span className="shrink-0 px-2.5 py-0.5 rounded-md bg-hextech-gold/15 border border-hextech-gold/30 text-[10px] font-mono font-bold uppercase tracking-wider text-hextech-gold">
          {typeof player.clipTag === 'string' ? player.clipTag : t(player.clipTag)}
        </span>
      </div>

      {/* 100% Native 16:9 Video Stage — zero YouTube UI, exact frozen frame on pause */}
      <div
        ref={stageRef}
        onClick={togglePlay}
        className="group/player relative aspect-video w-full bg-black flex-1 overflow-hidden cursor-pointer select-none"
      >
        <video
          key={player.localVideo}
          ref={videoRef}
          src={player.localVideo}
          poster={player.poster}
          playsInline
          preload="auto"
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

        {/* Minimal Center Play/Replay Button on Pause — shows the exact frozen video frame underneath */}
        {!isPlaying && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/25 pointer-events-none">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-hextech-gold/95 text-rift-950 flex items-center justify-center shadow-[0_0_32px_rgba(200,170,110,0.6)] group-hover/player:scale-110 group-hover/player:bg-amber-200 transition-transform duration-150">
              {isEnded ? (
                <RotateCcw className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.5]" />
              ) : (
                <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" />
              )}
            </div>
          </div>
        )}

        {/* Instant Hextech Bottom Control Bar */}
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

            {/* Seek Timeline */}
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
    </div>
  );
}
