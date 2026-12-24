import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, Trophy } from 'lucide-react';
import { personalNotes } from '../data/personal-notes';
import { ROLE_LABELS } from '../utils/formatters';
import { useLanguage } from '../i18n/LanguageContext';
import ChapterBackdrop from './ChapterBackdrop';
import HighlightPlayer from './HighlightPlayer';
import NextChapterButton from './NextChapterButton';

export default function EsportsChapter() {
  const { lang, t } = useLanguage();
  const { favoriteTeam, rosterPlayers } = personalNotes.esports;

  // 'team' = IG Worlds 2018 Trophy Lift backdrop + 5-man Pro Roster Cards
  // 'player' = Active player Worlds skin backdrop + Spotlight Card + Native MP4 Highlight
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

  const handleSelectTeamView = () => {
    setBgMode('team');
    setAutoPlay(false);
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

        {/* Entire IG Banner Frame is clickable & hoverable to show full 5-man Pro Roster + Trophy Lift backdrop */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          role="button"
          tabIndex={0}
          onClick={handleSelectTeamView}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleSelectTeamView();
            }
          }}
          className={`group/banner w-full mb-7 rounded-2xl p-5 sm:p-6 backdrop-blur-md border transition-all duration-300 flex flex-col md:flex-row items-center justify-between gap-5 cursor-pointer ${
            bgMode === 'team'
              ? 'bg-gradient-to-r from-white/15 via-rift-950/85 to-rift-950/90 border-hextech-gold/65 shadow-[0_0_35px_-10px_rgba(200,170,110,0.35)]'
              : 'bg-rift-950/75 border-white/15 hover:bg-gradient-to-r hover:from-white/12 hover:via-rift-950/85 hover:to-rift-950/90 hover:border-hextech-gold/55 hover:shadow-[0_0_30px_-12px_rgba(200,170,110,0.3)]'
          }`}
        >
          <div className="flex items-center gap-4 sm:gap-5 text-left">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-rift-900/90 border border-white/15 group-hover/banner:border-hextech-gold/55 p-3 flex items-center justify-center shrink-0 transition-colors">
              <img
                src={favoriteTeam.logo}
                alt={favoriteTeam.name}
                className={`w-full h-full object-contain group-hover/banner:scale-105 transition-transform ${favoriteTeam.logoClass}`}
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
              <h3 className="font-display text-2xl sm:text-3xl font-black text-white group-hover/banner:text-hextech-gold transition-colors">
                {favoriteTeam.name}
              </h3>
            </div>
          </div>

          {/* Interactive 5-man IG Roster Pills (stopPropagation so clicking a player opens their highlight) */}
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2">
            {rosterPlayers.map((member) => {
              const isSelected = bgMode === 'player' && activePlayerId === member.id;
              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectRosterMember(member.id);
                  }}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-mono border transition-all duration-200 cursor-pointer hover:-translate-y-0.5 ${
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

        {/* Bottom Content Area: Switches smoothly between Full 5-Man Pro Roster Showcase vs Active Player Highlight Stage */}
        <AnimatePresence mode="wait">
          {bgMode === 'team' ? (
            <motion.div
              key="team-roster-grid"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
            >
              {rosterPlayers.map((member) => (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => handleSelectRosterMember(member.id)}
                  className="group relative rounded-2xl overflow-hidden bg-gradient-to-b from-white/10 via-rift-950/85 to-rift-950/95 border border-white/15 hover:border-hextech-gold/70 backdrop-blur-md pt-4 pb-5 px-3 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_-14px_rgba(200,170,110,0.4)] cursor-pointer"
                >
                  {/* Subtle top glow on hover */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-hextech-gold/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Role Badge */}
                  <span className="relative z-10 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-[0.2em] uppercase bg-rift-900/90 border border-white/15 text-hextech-gold/90 mb-3">
                    {ROLE_LABELS[lang]?.[member.role] || member.role}
                  </span>

                  {/* Official Pro Cutout Portrait */}
                  <div className="relative z-10 w-full aspect-square max-w-[170px] flex items-end justify-center overflow-hidden mb-3">
                    <div className="absolute inset-x-3 bottom-0 h-24 rounded-full bg-hextech-gold/10 blur-2xl group-hover:bg-hextech-gold/25 transition-colors" />
                    <img
                      src={member.proCutout}
                      alt={member.ign}
                      className="relative z-10 w-full h-full object-contain object-bottom drop-shadow-[0_10px_20px_rgba(0,0,0,0.65)] group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* In-game Name: IG TheShy, IG Ning, ... */}
                  <h3 className="relative z-10 font-display text-lg sm:text-xl font-black tracking-tight text-white group-hover:text-hextech-gold transition-colors">
                    {member.ign}
                  </h3>

                  {/* Signature Champion Icons */}
                  <div className="relative z-10 mt-3.5 flex items-center justify-center gap-2">
                    {member.signatureChamps.map((champ) => (
                      <div
                        key={champ.name}
                        title={champ.name}
                        className="w-9 h-9 rounded-lg overflow-hidden border border-hextech-gold/35 group-hover:border-hextech-gold/80 bg-rift-900 shadow-md transition-colors"
                      >
                        <img
                          src={champ.icon}
                          alt={champ.name}
                          className="w-full h-full object-cover scale-110"
                        />
                      </div>
                    ))}
                  </div>
                </button>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="player-highlight-stage"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
            >
              {/* Left column: Active Player Showcase Card */}
              <div className="lg:col-span-4 relative rounded-2xl p-6 backdrop-blur-md border bg-gradient-to-b from-white/15 via-rift-950/90 to-rift-950/95 border-hextech-gold/55 shadow-[0_0_35px_-10px_rgba(200,170,110,0.3)] flex flex-col items-center justify-center text-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePlayer.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.2 }}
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
                      {ROLE_LABELS[lang]?.[activePlayer.role] || activePlayer.role} • {activePlayer.realName}
                    </div>

                    <h3 className="font-display text-4xl font-black text-white mt-1">
                      {activePlayer.name}
                    </h3>

                    <div className="mt-3 flex flex-wrap justify-center gap-2">
                      {activePlayer.honors.map((h, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-full text-[11px] font-mono bg-rift-900/90 border border-white/15 text-slate-200"
                        >
                          {typeof h === 'string' ? h : t(h)}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-hextech-gold text-rift-950 text-xs font-mono font-bold">
                      <Play className="w-3 h-3 fill-current" />
                      <span>
                        {typeof activePlayer.clipTag === 'string'
                          ? activePlayer.clipTag
                          : t(activePlayer.clipTag)}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right column: Pure Native 16:9 Highlight Player */}
              <HighlightPlayer player={activePlayer} autoPlay={autoPlay} />
            </motion.div>
          )}
        </AnimatePresence>

        <NextChapterButton
          targetId="final-highlight"
          labelVi="Highlight Cuối Cùng"
          labelEn="Final Highlight"
          labelJp="最後のハイライト"
        />
      </div>
    </section>
  );
}
