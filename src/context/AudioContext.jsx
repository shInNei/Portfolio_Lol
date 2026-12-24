import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const BASE = import.meta.env.BASE_URL || './';
const TRACK_URL = 'https://www.youtube.com/watch?v=F8cPDpXnQa0';
const TRACK_TITLE = 'Braum, the Heart of the Freljord';
const DEFAULT_VOLUME = 0.35;

const AudioContext = createContext({
  isPlaying: false,
  isMuted: false,
  volume: DEFAULT_VOLUME,
  trackTitle: TRACK_TITLE,
  trackUrl: TRACK_URL,
  play: () => {},
  pause: () => {},
  togglePlay: () => {},
  setVolume: () => {},
  toggleMute: () => {},
  stopForVideo: () => {},
});

export function AudioProvider({ children }) {
  const audioRef = useRef(null);
  const manuallyStoppedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(DEFAULT_VOLUME);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
    audio.muted = isMuted;
  }, [volume, isMuted]);

  // Attempt autoplay at 35% on load; if browser blocks autoplay, unlock on first user interaction
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    audio.volume = DEFAULT_VOLUME;
    audio.muted = false;

    const tryStart = () => {
      if (manuallyStoppedRef.current || !audio.paused) return;
      audio.volume = DEFAULT_VOLUME;
      audio.muted = false;
      const p = audio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          setIsPlaying(true);
          cleanupUnlock();
        }).catch(() => {
          // Still waiting for a trusted user gesture
        });
      }
    };

    const onFirstGesture = () => {
      tryStart();
    };

    const cleanupUnlock = () => {
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
      window.removeEventListener('touchstart', onFirstGesture);
    };

    window.addEventListener('pointerdown', onFirstGesture, { passive: true });
    window.addEventListener('keydown', onFirstGesture, { passive: true });
    window.addEventListener('touchstart', onFirstGesture, { passive: true });

    tryStart();

    return cleanupUnlock;
  }, []);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    manuallyStoppedRef.current = false;
    audio.volume = isMuted ? 0 : volume;
    audio.muted = isMuted;
    const p = audio.play();
    if (p && typeof p.then === 'function') {
      setIsPlaying(true);
      p.catch(() => setIsPlaying(false));
    } else {
      setIsPlaying(true);
    }
  }, [isMuted, volume]);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    manuallyStoppedRef.current = true;
    audio.pause();
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      if (isMuted || volume === 0) {
        setIsMuted(false);
        if (volume === 0) setVolumeState(DEFAULT_VOLUME);
      }
      play();
    } else {
      pause();
    }
  }, [isMuted, volume, play, pause]);

  const setVolume = useCallback((nextVal) => {
    const clamped = Math.max(0, Math.min(1, Number(nextVal)));
    setVolumeState(clamped);
    const audio = audioRef.current;
    if (clamped === 0) {
      setIsMuted(true);
      if (audio) {
        audio.volume = 0;
        audio.muted = true;
      }
    } else {
      manuallyStoppedRef.current = false;
      setIsMuted(false);
      if (audio) {
        audio.muted = false;
        audio.volume = clamped;
        if (audio.paused) {
          const p = audio.play();
          if (p && typeof p.then === 'function') {
            setIsPlaying(true);
            p.catch(() => setIsPlaying(false));
          }
        }
      }
    }
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      const audio = audioRef.current;
      if (audio) {
        audio.muted = next;
        audio.volume = next ? 0 : volume;
      }
      return next;
    });
  }, [volume]);

  // Automatically turns off background music whenever any highlight video starts playing
  const stopForVideo = useCallback(() => {
    manuallyStoppedRef.current = true;
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
    }
    setIsPlaying(false);
  }, []);

  return (
    <AudioContext.Provider
      value={{
        isPlaying,
        isMuted,
        volume,
        trackTitle: TRACK_TITLE,
        trackUrl: TRACK_URL,
        play,
        pause,
        togglePlay,
        setVolume,
        toggleMute,
        stopForVideo,
      }}
    >
      <audio
        ref={audioRef}
        src={`${BASE}audio/braum-theme.mp3`}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  return useContext(AudioContext);
}
