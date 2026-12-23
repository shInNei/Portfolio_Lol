import React from 'react';
import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import ChapterBackdrop from './ChapterBackdrop';
import NextChapterButton from './NextChapterButton';

export default function SquadChapter({ data }) {
  const { lang } = useLanguage();
  const { recentStats, iconicSkins } = data;
  const duos = recentStats.topDuos || [];
  const bgSkin = iconicSkins?.Thresh || iconicSkins?.Ahri;

  return (
    <section
      id="squad"
      className="relative min-h-screen flex flex-col justify-center px-6 py-24 overflow-hidden"
    >
      <ChapterBackdrop
        imageUrl={bgSkin?.splashUrl}
        skinLabel={lang === 'vi' ? bgSkin?.skinNameVi || bgSkin?.skinName : bgSkin?.skinName}
        radial="radial-gradient(circle_at_top,rgba(10,200,185,0.12),transparent_55%)"
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-mono tracking-[0.3em] uppercase text-hextech-gold mb-3">
            {lang === 'vi' ? 'CHƯƠNG IV • HỘI CHIẾN HỮU' : 'CHAPTER IV • THE SQUAD'}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-hextech-bright">
            {lang === 'vi' ? 'Đồng Đội Đánh Chung Nhiều Nhất' : 'Most Played With'}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {duos.map((mate, idx) => {
            const isCore = idx < 3;
            return (
              <motion.div
                key={mate.riotId}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className={`relative rounded-2xl p-5 overflow-hidden backdrop-blur-md transition-all duration-300 ${
                  isCore
                    ? 'bg-gradient-to-br from-rift-800/80 via-rift-950/85 to-rift-950/90 hex-border hover:border-hextech-gold/60'
                    : 'bg-rift-950/75 border border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3 min-w-0">
                    {mate.favoriteChampionIcon ? (
                      <img
                        src={mate.favoriteChampionIcon}
                        alt={mate.favoriteChampion}
                        className="w-11 h-11 rounded-xl object-cover border border-hextech-gold/40 shrink-0"
                      />
                    ) : (
                      <div className="w-11 h-11 rounded-xl bg-rift-800 flex items-center justify-center shrink-0">
                        <Users className="w-5 h-5 text-hextech-gold" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-hextech-bright truncate">
                        {mate.gameName}
                        <span className="text-slate-500 font-normal text-xs">#{mate.tagLine}</span>
                      </h3>
                      {mate.favoriteChampion && (
                        <div className="text-[11px] font-mono text-hextech-gold/80">
                          {mate.favoriteChampion}
                        </div>
                      )}
                    </div>
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full bg-rift-950/80 border border-hextech-gold/30 text-xs font-mono font-bold text-hextech-gold shrink-0">
                    #{idx + 1}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div className="rounded-xl bg-rift-900/75 p-3 border border-white/5">
                    <div className="text-[10px] font-mono uppercase text-slate-400">
                      {lang === 'vi' ? 'Trận chung' : 'Games'}
                    </div>
                    <div className="text-2xl font-display font-extrabold text-hextech-bright mt-0.5">
                      {mate.games}
                    </div>
                  </div>
                  <div className="rounded-xl bg-rift-900/75 p-3 border border-white/5">
                    <div className="text-[10px] font-mono uppercase text-slate-400">Winrate</div>
                    <div className="text-2xl font-display font-extrabold text-emerald-400 mt-0.5">
                      {mate.winRate}%
                    </div>
                  </div>
                </div>

                <div className="h-1.5 rounded-full bg-rift-900 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${mate.winRate}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.15 }}
                    className="h-full rounded-full bg-gradient-to-r from-hextech-cyan to-emerald-400"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        <NextChapterButton targetId="esports" labelVi="LoL Esports" labelEn="LoL Esports" />
      </div>
    </section>
  );
}
