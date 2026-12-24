import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const BASE = import.meta.env.BASE_URL || './';
const TRACK_URL = 'https://www.youtube.com/watch?v=F8cPDpXnQa0';
const TRACK_TITLE = 'Braum, the Heart of the Freljord';

const AudioContext = createContext({
  isPlaying: false,
  isMuted: false,
  volume: 0.35,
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
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(0.35);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
    audio.muted = isMuted;
  }, [volume, isMuted]);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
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
    audio.pause();
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      if (isMuted || volume === 0) {
        setIsMuted(false);
        if (volume === 0) setVolumeState(0.35);
      }
      play();
    } else {
      pause();
    }
  }, [isMuted, volume, play, pause]);

  const setVolume = useCallback(
    (nextVal) => {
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
    },
    []
  );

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
        preload="none"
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
