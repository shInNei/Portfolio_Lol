import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Play, Trophy } from 'lucide-react';
import { personalNotes } from '../data/personal-notes';
import { useLanguage } from '../i18n/LanguageContext';
import ChapterBackdrop from './ChapterBackdrop';
import NextChapterButton from './NextChapterButton';

export default function EsportsChapter() {
  const { t } = useLanguage();
  const { favoriteTeam, rosterPlayers } = personalNotes.esports;

  // Default to iG Worlds 2018 Trophy Lift photo + TheShy on the highlight stage
  const [bgMode, setBgMode] = useState('team');
  const [activePlayerId, setActivePlayerId] = useState(rosterPlayers[0].id);
  const [autoPlay, setAutoPlay] = useState(false);

  const activePlayer =
    rosterPlayers.find((p) => p.id === activePlayerId) || rosterPlayers[0];

  const backdropUrl =
    bgMode === 'team' ? favoriteTeam.bgSplash : activePlayer.bgSplash;
  const backdropLabel =
    bgMode === 'team' ? favoriteTeam.skinLabel : activePlayer.skinLabel;
  const backdropRadial =
    bgMode === 'team' ? favoriteTeam.radial : activePlayer.radial;

  const handleSelectRosterMember = (playerId) => {
    setActivePlayerId(playerId);
    setBgMode('player');
    setAutoPlay(true);
  };

  return (
    <section
      id="esports"
      className="relative min-h-screen flex flex-col justify-center px-6 py-24 overflow-hidden"
    >
      <ChapterBackdrop
        imageUrl={backdropUrl}
        imageKey={`${bgMode}-${bgMode === 'player' ? activePlayer.id : 'ig'}`}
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
            {t({
              vi: 'CHƯƠNG V • LOL ESPORTS',
              en: 'CHAPTER V • LOL ESPORTS',
              jp: '第5章 • LOL ESPORTS',
            })}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-hextech-bright">
            {t({
              vi: 'Đội Tuyển & Tuyển Thủ Yêu Thích',
              en: 'Favorite Team & Roster',
              jp: 'お気に入りのチーム＆選手',
            })}
          </h2>
        </motion.div>

        {/* Favorite Team Hero Banner: Invictus Gaming + Interactive 5-man Hover/Click Roster */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className={`w-full mb-7 rounded-2xl p-5 sm:p-6 backdrop-blur-md border transition-all duration-300 flex flex-col md:flex-row items-center justify-between gap-5 ${
            bgMode === 'team'
              ? 'bg-gradient-to-r from-white/15 via-rift-950/85 to-rift-950/90 border-hextech-gold/55 shadow-[0_0_35px_-10px_rgba(200,170,110,0.3)]'
              : 'bg-rift-950/75 border-white/15'
          }`}
        >
          {/* Click team logo/title to show Worlds 2018 Trophy Lift backdrop */}
          <button
            type="button"
            onClick={() => setBgMode('team')}
            className="group flex items-center gap-4 sm:gap-5 text-left"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-rift-900/90 border border-white/15 group-hover:border-hextech-gold/50 p-3 flex items-center justify-center shrink-0 transition-colors">
              <img
                src={favoriteTeam.logo}
                alt={favoriteTeam.name}
                className={`w-full h-full object-contain group-hover:scale-105 transition-transform ${favoriteTeam.logoClass}`}
              />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-black bg-white/15 text-white border border-white/30">
                  {favoriteTeam.shortName}
                </span>
                <span className="text-xs font-mono text-slate-400">{favoriteTeam.era}</span>
                <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-hextech-gold ml-1">
                  <Trophy className="w-3.5 h-3.5" />
                  {t(favoriteTeam.trophy)}
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-black text-white group-hover:text-hextech-gold transition-colors">
                {favoriteTeam.name}
              </h3>
            </div>
          </button>

          {/* Interactive 5-man iG Roster Buttons (hover & click switches player + highlight + skin!) */}
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2">
            {rosterPlayers.map((member) => {
              const isSelected = activePlayerId === member.id;
              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => handleSelectRosterMember(member.id)}
                  className={`group/member inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-mono border transition-all duration-200 cursor-pointer hover:-translate-y-0.5 ${
                    isSelected
                      ? 'bg-hextech-gold text-rift-950 border-hextech-gold font-bold shadow-[0_0_20px_-4px_rgba(200,170,110,0.7)] scale-105'
                      : 'bg-rift-900/85 border-white/15 text-slate-200 hover:bg-white/15 hover:border-hextech-gold/60 hover:text-white'
                  }`}
                >
                  <img
                    src={member.portrait}
                    alt={member.name}
                    className="w-5 h-5 rounded-full object-cover object-top bg-rift-800 border border-black/30"
                  />
                  <span>{member.name}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom Split Section: Left = Active iG Member Portrait | Right = Big 16:9 Widescreen Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
        >
          {/* Left column: Active Player Showcase Card */}
          <button
            type="button"
            onClick={() => setBgMode('player')}
            className={`lg:col-span-4 text-left relative rounded-2xl p-6 backdrop-blur-md border transition-all duration-300 flex flex-col items-center justify-center text-center overflow-hidden ${
              bgMode === 'player'
                ? 'bg-gradient-to-b from-white/15 via-rift-950/90 to-rift-950/95 border-hextech-gold/55 shadow-[0_0_35px_-10px_rgba(200,170,110,0.3)]'
                : 'bg-rift-950/75 border-white/15 hover:border-white/35'
            }`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activePlayer.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col items-center"
              >
                <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden border-2 border-hextech-gold/50 bg-gradient-to-b from-rift-800 to-rift-950 mb-5 shadow-xl">
                  <img
                    src={activePlayer.portrait}
                    alt={activePlayer.name}
                    className="w-full h-full object-cover object-top scale-105"
                  />
                </div>

                <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-slate-400">
                  {activePlayer.role} • {activePlayer.realName}
                </div>

                <h3 className="font-display text-4xl font-black text-white mt-1">
                  {activePlayer.name}
                </h3>

                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  {activePlayer.honors.map((h) => (
                    <span
                      key={h}
                      className="px-3 py-1 rounded-full text-[11px] font-mono bg-rift-900/90 border border-white/15 text-slate-200"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-hextech-gold text-rift-950 text-xs font-mono font-bold">
                  <Play className="w-3 h-3 fill-current" />
                  <span>{activePlayer.clipTag}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </button>

          {/* Right column: Big 16:9 Widescreen Highlight Player */}
          <div className="lg:col-span-8 rounded-2xl overflow-hidden bg-rift-950/90 border border-hextech-gold/35 backdrop-blur-md flex flex-col shadow-2xl">
            <div className="px-5 py-3 flex items-center justify-between gap-4 border-b border-white/10 bg-rift-900/70">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={activePlayer.portrait}
                  alt={activePlayer.name}
                  className="w-8 h-8 rounded-full object-cover object-top border border-hextech-gold/50 bg-rift-800 shrink-0"
                />
                <div className="text-sm font-bold text-hextech-bright truncate">
                  {t(activePlayer.moment)}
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
