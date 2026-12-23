import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Flag, ShieldCheck, Swords } from 'lucide-react';
import { LANE_LABELS, formatDateVN, formatDuration, formatNumber } from '../utils/formatters';
import { useLanguage } from '../i18n/LanguageContext';
import ChapterBackdrop from './ChapterBackdrop';
import NextChapterButton from './NextChapterButton';

export default function FinalGameChapter({ data }) {
  const { lang } = useLanguage();
  const finalGame = data.recentStats.highlights.finalGame;
  if (!finalGame) return null;

  return (
    <section
      id="final-game"
      className="relative min-h-screen flex flex-col justify-center px-6 py-28 overflow-hidden"
    >
      <ChapterBackdrop
        imageUrl={finalGame.championSplash}
        skinLabel={finalGame.championName}
      />

      <div className="relative z-10 max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-xs font-mono tracking-[0.3em] uppercase text-hextech-gold mb-3">
            {lang === 'vi' ? 'CHƯƠNG VI • TRẬN CUỐI CÙNG' : 'CHAPTER VI • THE FINAL GAME'}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-hextech-bright">
            {finalGame.win
              ? lang === 'vi'
                ? 'Khép Lại Bằng Một Chiến Thắng'
                : 'Ending on a Victory'
              : lang === 'vi'
              ? 'Trận Chiến Cuối Cùng'
              : 'The Final Battle'}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl bg-rift-900/85 backdrop-blur-md hex-border overflow-hidden"
        >
          <div
            className={`px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 ${
              finalGame.win
                ? 'bg-gradient-to-r from-emerald-500/20 via-hextech-cyan/10 to-transparent'
                : 'bg-gradient-to-r from-rose-500/20 to-transparent'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Flag className={`w-5 h-5 ${finalGame.win ? 'text-emerald-400' : 'text-rose-400'}`} />
              <span
                className={`font-display text-xl font-black tracking-wider ${
                  finalGame.win ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {finalGame.win ? 'VICTORY • FINAL MATCH' : 'DEFEAT • FINAL MATCH'}
              </span>
            </div>
            <div className="flex items-center gap-4 text-xs font-mono text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-hextech-gold" />
                {formatDateVN(finalGame.gameCreation, lang)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-hextech-cyan" />
                {formatDuration(finalGame.gameDuration, lang)}
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5 flex items-center gap-4">
              <div className="relative">
                <img
                  src={finalGame.championIcon}
                  alt={finalGame.championName}
                  className="w-20 h-20 rounded-2xl border-2 border-hextech-gold shadow-lg"
                />
                <span className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-md bg-rift-950 border border-hextech-gold text-[10px] font-mono font-bold text-hextech-gold">
                  {finalGame.position || 'FLEX'}
                </span>
              </div>
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-hextech-cyan">
                  {finalGame.queueName}
                </div>
                <div className="font-display text-3xl font-black text-hextech-bright">
                  {finalGame.championName}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  {LANE_LABELS[lang][finalGame.position] || "Summoner's Rift"}
                </div>
              </div>
            </div>

            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl bg-rift-950/75 p-3.5 border border-white/5 text-center">
                <div className="text-[11px] text-slate-400">K / D / A</div>
                <div className="text-lg font-mono font-bold text-hextech-bright mt-1">
                  {finalGame.kills}/{finalGame.deaths}/{finalGame.assists}
                </div>
              </div>
              <div className="rounded-xl bg-rift-950/75 p-3.5 border border-white/5 text-center">
                <div className="text-[11px] text-slate-400">{lang === 'vi' ? 'Lính (CS)' : 'Minions (CS)'}</div>
                <div className="text-lg font-mono font-bold text-hextech-gold mt-1">
                  {finalGame.cs}
                </div>
              </div>
              <div className="rounded-xl bg-rift-950/75 p-3.5 border border-white/5 text-center">
                <div className="text-[11px] text-slate-400">{lang === 'vi' ? 'Sát Thương' : 'Damage'}</div>
                <div className="text-lg font-mono font-bold text-orange-300 mt-1">
                  {formatNumber(finalGame.damage, lang)}
                </div>
              </div>
              <div className="rounded-xl bg-rift-950/75 p-3.5 border border-white/5 text-center">
                <div className="text-[11px] text-slate-400">KP%</div>
                <div className="text-lg font-mono font-bold text-hextech-cyan mt-1">
                  {finalGame.killParticipation}%
                </div>
              </div>
            </div>
          </div>

          <div className="px-6 sm:px-8 pb-7 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                {lang === 'vi' ? 'Trang bị cuối cùng mang theo' : 'Final Build'}
              </div>
              <div className="flex items-center gap-2">
                {finalGame.items.map((it, i) => (
                  <img
                    key={`${it.id}-${i}`}
                    src={it.iconUrl}
                    alt={`Item ${it.id}`}
                    className="w-10 h-10 rounded-lg border border-hextech-gold/40 bg-rift-950"
                  />
                ))}
              </div>
            </div>

            <div className="text-right font-mono text-xs text-slate-500">
              <div className="inline-flex items-center gap-1.5 text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-hextech-gold" />
                <span>Match ID: {finalGame.matchId}</span>
              </div>
              <div className="mt-1 inline-flex items-center gap-1.5 ml-3 text-slate-500">
                <Swords className="w-3.5 h-3.5" />
                <span>Vision: {finalGame.visionScore}</span>
              </div>
            </div>
          </div>
        </motion.div>

        <NextChapterButton targetId="receipt" labelVi="Hóa Đơn Giải Nghệ" labelEn="Uninstall Receipt" />
      </div>
    </section>
  );
}
