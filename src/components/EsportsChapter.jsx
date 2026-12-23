import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Play, Trophy } from 'lucide-react';
import { personalNotes } from '../data/personal-notes';
import { useLanguage } from '../i18n/LanguageContext';
import ChapterBackdrop from './ChapterBackdrop';
import NextChapterButton from './NextChapterButton';

export default function EsportsChapter() {
  const { lang } = useLanguage();
  const { favoriteTeam, favoritePlayer } = personalNotes.esports;

  // Default to iG Worlds 2018 Trophy Lift photo! Clicking TheShy switches to iG Fiora, clicking iG switches back to Trophy Lift!
  const [bgMode, setBgMode] = useState('team');

  const backdropUrl =
    bgMode === 'team' ? favoriteTeam.bgSplash : favoritePlayer.bgSplash;
  const backdropLabel =
    bgMode === 'team' ? favoriteTeam.skinLabel : favoritePlayer.skinLabel;
  const backdropRadial =
    bgMode === 'team' ? favoriteTeam.radial : favoritePlayer.radial;

  return (
    <section
      id="esports"
      className="relative min-h-screen flex flex-col justify-center px-6 py-24 overflow-hidden"
    >
      <ChapterBackdrop
        imageUrl={backdropUrl}
        imageKey={bgMode}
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
            {lang === 'vi' ? 'Đội Tuyển & Tuyển Thủ Yêu Thích' : 'Favorite Team & Pro Player'}
          </h2>
        </motion.div>

        {/* Favorite Team Hero Banner: Invictus Gaming (iG Worlds 2018 Trophy Lift backdrop) */}
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          onClick={() => setBgMode('team')}
          className={`w-full text-left mb-7 rounded-2xl p-5 sm:p-6 backdrop-blur-md border transition-all duration-300 flex flex-col md:flex-row items-center justify-between gap-5 ${
            bgMode === 'team'
              ? 'bg-gradient-to-r from-white/15 via-rift-950/85 to-rift-950/90 border-hextech-gold/55 shadow-[0_0_35px_-10px_rgba(200,170,110,0.3)]'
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
              <div className="flex flex-wrap items-center gap-2 mb-1">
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

        {/* Bottom Split Section: Left = TheShy Portrait Card | Right = Big 16:9 Widescreen Highlight Screen */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
        >
          {/* Left column: TheShy Showcase Card */}
          <button
            type="button"
            onClick={() => setBgMode('player')}
            className={`lg:col-span-4 text-left relative rounded-2xl p-6 backdrop-blur-md border transition-all duration-300 flex flex-col items-center justify-center text-center overflow-hidden ${
              bgMode === 'player'
                ? 'bg-gradient-to-b from-white/15 via-rift-950/90 to-rift-950/95 border-slate-200/60 shadow-[0_0_35px_-10px_rgba(255,255,255,0.28)]'
                : 'bg-rift-950/75 border-white/15 hover:border-white/35'
            }`}
          >
            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden border-2 border-hextech-gold/50 bg-gradient-to-b from-rift-800 to-rift-950 mb-5 shadow-xl">
              <img
                src={favoritePlayer.portrait}
                alt={favoritePlayer.name}
                className="w-full h-full object-cover object-top scale-105"
              />
            </div>

            <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-slate-400">
              {favoritePlayer.role} • {favoritePlayer.realName}
            </div>

            <h3 className="font-display text-4xl font-black text-white mt-1">
              {favoritePlayer.name}
            </h3>

            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {favoritePlayer.honors.map((h) => (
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
              <span>{favoritePlayer.clipTag}</span>
            </div>
          </button>

          {/* Right column: Big 16:9 Widescreen Highlight Player */}
          <div className="lg:col-span-8 rounded-2xl overflow-hidden bg-rift-950/90 border border-hextech-gold/35 backdrop-blur-md flex flex-col shadow-2xl">
            <div className="px-5 py-3 flex items-center justify-between gap-4 border-b border-white/10 bg-rift-900/70">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={favoritePlayer.portrait}
                  alt={favoritePlayer.name}
                  className="w-8 h-8 rounded-full object-cover object-top border border-hextech-gold/50 bg-rift-800 shrink-0"
                />
                <div className="text-sm font-bold text-hextech-bright truncate">
                  {lang === 'vi' ? favoritePlayer.momentVi : favoritePlayer.momentEn}
                </div>
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${favoritePlayer.videoId}`}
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
                src={`https://www.youtube.com/embed/${favoritePlayer.videoId}?rel=0`}
                title={favoritePlayer.name}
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
