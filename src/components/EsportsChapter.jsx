import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Play, Trophy } from 'lucide-react';
import { personalNotes } from '../data/personal-notes';
import { useLanguage } from '../i18n/LanguageContext';
import ChapterBackdrop from './ChapterBackdrop';
import NextChapterButton from './NextChapterButton';

export default function EsportsChapter() {
  const { lang } = useLanguage();
  const { favoriteTeam, favoritePlayers } = personalNotes.esports;

  // Default to TheShy (iG) highlight & iG Fiora backdrop
  const [bgSource, setBgSource] = useState({ type: 'player', id: favoritePlayers[0].id });
  const [activePlayerId, setActivePlayerId] = useState(favoritePlayers[0].id);
  const [autoPlay, setAutoPlay] = useState(false);

  const activePlayer =
    favoritePlayers.find((p) => p.id === activePlayerId) || favoritePlayers[0];

  const backdropUrl =
    bgSource.type === 'team' ? favoriteTeam.bgSplash : activePlayer.bgSplash;
  const backdropLabel =
    bgSource.type === 'team' ? favoriteTeam.skinLabel : activePlayer.skinLabel;
  const backdropRadial =
    bgSource.type === 'team' ? favoriteTeam.radial : activePlayer.radial;

  const handleSelectPlayer = (playerId) => {
    setActivePlayerId(playerId);
    setBgSource({ type: 'player', id: playerId });
    setAutoPlay(true);
  };

  return (
    <section
      id="esports"
      className="relative min-h-screen flex flex-col justify-center px-6 py-24 overflow-hidden"
    >
      <ChapterBackdrop
        imageUrl={backdropUrl}
        imageKey={`${bgSource.type}-${bgSource.id}`}
        skinLabel={backdropLabel}
        radial={backdropRadial}
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        {/* Minimal Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-xs font-mono tracking-[0.3em] uppercase text-hextech-gold mb-3">
            {lang === 'vi' ? 'CHƯƠNG V • LOL ESPORTS' : 'CHAPTER V • LOL ESPORTS'}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-hextech-bright">
            {lang === 'vi' ? 'Đội Tuyển & Tuyển Thủ Yêu Thích' : 'Favorite Team & Pro Players'}
          </h2>
        </motion.div>

        {/* Single Favorite Team Hero Banner: Invictus Gaming (iG) */}
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          onClick={() => setBgSource({ type: 'team', id: favoriteTeam.id })}
          className={`w-full text-left mb-7 rounded-2xl p-5 sm:p-6 backdrop-blur-md border transition-all duration-300 flex flex-col md:flex-row items-center justify-between gap-5 ${
            bgSource.type === 'team'
              ? 'bg-gradient-to-r from-white/15 via-rift-950/85 to-rift-950/90 border-slate-300/60 shadow-[0_0_35px_-10px_rgba(255,255,255,0.25)]'
              : 'bg-rift-950/75 border-white/15 hover:border-white/35'
          }`}
        >
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-rift-900/90 border border-white/15 p-3 flex items-center justify-center shrink-0">
              <img
                src={favoriteTeam.logo}
                alt={favoriteTeam.name}
                className={`w-full h-full object-contain ${favoriteTeam.logoClass}`}
              />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-black bg-white/15 text-white border border-white/30">
                  {favoriteTeam.shortName}
                </span>
                <span className="text-xs font-mono text-slate-400">{favoriteTeam.era}</span>
                <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-hextech-gold ml-1">
                  <Trophy className="w-3.5 h-3.5" />
                  {lang === 'vi' ? favoriteTeam.trophyVi : favoriteTeam.trophyEn}
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-black text-white">
                {favoriteTeam.name}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2">
            {favoriteTeam.roster.map((player) => (
              <span
                key={player}
                className={`px-3 py-1 rounded-lg text-xs font-mono border ${
                  player === 'TheShy'
                    ? 'bg-white/15 border-white/50 text-white font-bold'
                    : 'bg-rift-900/80 border-white/10 text-slate-300'
                }`}
              >
                {player}
              </span>
            ))}
          </div>
        </motion.button>

        {/* Bottom Split Section: Left = TheShy / Ruler / Chovy | Right = Big Highlight Screen */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
        >
          {/* Left column: 3 Clickable Player Cards */}
          <div className="lg:col-span-4 flex flex-col gap-3.5 justify-between">
            {favoritePlayers.map((player) => {
              const isSelected = activePlayerId === player.id;
              return (
                <button
                  key={player.id}
                  type="button"
                  onClick={() => handleSelectPlayer(player.id)}
                  className={`group flex-1 text-left relative rounded-2xl p-4 backdrop-blur-md border transition-all duration-300 flex items-center gap-3.5 overflow-hidden ${
                    isSelected
                      ? `bg-gradient-to-r from-hextech-gold/15 via-rift-950/90 to-rift-950/90 ${player.accentBorder} shadow-[0_0_32px_-10px_rgba(200,170,110,0.4)]`
                      : 'bg-rift-950/70 border-white/10 hover:border-white/30'
                  }`}
                >
                  <div
                    className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 border-2 bg-gradient-to-b from-rift-800 to-rift-950 ${
                      isSelected ? player.accentBorder : 'border-white/15'
                    }`}
                  >
                    <img
                      src={player.portrait}
                      alt={player.name}
                      className="w-full h-full object-cover object-top scale-110 group-hover:scale-115 transition-transform duration-500"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 truncate">
                        {player.role} • {player.realName}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 mt-0.5">
                      <h3 className={`font-display text-2xl font-black ${isSelected ? player.accentText : 'text-hextech-bright'}`}>
                        {player.name}
                      </h3>
                      <span
                        className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                          isSelected
                            ? 'bg-hextech-gold text-rift-950'
                            : 'bg-white/10 text-slate-300 group-hover:bg-white/20'
                        }`}
                      >
                        <Play className="w-2.5 h-2.5 fill-current" />
                        <span>{player.clipTag}</span>
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {player.honors.map((h) => (
                        <span
                          key={h}
                          className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-rift-900/90 border border-white/10 text-slate-300"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right column: Big Live Highlight Screen */}
          <div className="lg:col-span-8 rounded-2xl overflow-hidden bg-rift-950/90 border border-hextech-gold/35 backdrop-blur-md flex flex-col shadow-2xl">
            <div className="px-5 py-3 flex items-center justify-between gap-4 border-b border-white/10 bg-rift-900/70">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={activePlayer.portrait}
                  alt={activePlayer.name}
                  className="w-8 h-8 rounded-full object-cover object-top border border-hextech-gold/50 bg-rift-800 shrink-0"
                />
                <div className="text-sm font-bold text-hextech-bright truncate">
                  {lang === 'vi' ? activePlayer.momentVi : activePlayer.momentEn}
                </div>
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${activePlayer.videoId}`}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-rift-950/80 border border-white/15 text-[11px] font-mono text-slate-300 hover:text-hextech-gold hover:border-hextech-gold/40 transition-colors"
              >
                <ExternalLink className="w-3 h-3" />
                <span>YouTube</span>
              </a>
            </div>

            <div className="relative aspect-video w-full bg-black flex-1">
              <iframe
                key={`${activePlayer.videoId}-${autoPlay}`}
                src={`https://www.youtube.com/embed/${activePlayer.videoId}?rel=0${autoPlay ? '&autoplay=1' : ''}`}
                title={activePlayer.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </motion.div>

        <NextChapterButton targetId="receipt" labelVi="Lời Kết" labelEn="Farewell" />
      </div>
    </section>
  );
}
