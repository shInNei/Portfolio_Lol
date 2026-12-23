import React from 'react';
import { motion } from 'framer-motion';
import { Flame, HeartHandshake } from 'lucide-react';
import { personalNotes } from '../data/personal-notes';
import { formatNumber } from '../utils/formatters';
import { useLanguage } from '../i18n/LanguageContext';
import ChapterBackdrop from './ChapterBackdrop';
import NextChapterButton from './NextChapterButton';

export default function SquadChapter({ data }) {
  const { lang, t } = useLanguage();
  const visibleDuos = (personalNotes.squadAllTime || []).slice(0, 6);
  const bgSkin = data.iconicSkins?.Thresh || data.iconicSkins?.Ahri;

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
            {t({
              vi: 'CHƯƠNG IV • HỘI CHIẾN HỮU',
              en: 'CHAPTER IV • THE SQUAD',
              jp: '第4章 • 戦友たち',
            })}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-hextech-bright">
            {t({
              vi: 'Đồng Đội Đánh Chung Nhiều Nhất',
              en: 'Most Played With',
              jp: '最も一緒に戦った仲間たち',
            })}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleDuos.map((mate, idx) => {
            const isCore = idx < 3;
            return (
              <motion.div
                key={`${mate.gameName}#${mate.tagLine}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`relative rounded-2xl p-5 overflow-hidden backdrop-blur-md transition-all duration-300 flex flex-col justify-between ${
                  isCore
                    ? 'bg-gradient-to-br from-rift-800/80 via-rift-950/85 to-rift-950/90 hex-border hover:border-hextech-gold/60'
                    : 'bg-rift-950/75 border border-white/10 hover:border-white/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={mate.championIcon}
                        alt={mate.gameName}
                        className="w-11 h-11 rounded-xl object-cover border border-hextech-gold/40 shrink-0 bg-rift-900"
                      />
                      <div className="min-w-0">
                        <h3 className="text-base font-bold text-hextech-bright truncate">
                          {mate.gameName}
                          <span className="text-slate-500 font-normal text-xs">#{mate.tagLine}</span>
                        </h3>
                        {mate.pentasStolen > 0 && (
                          <div className="inline-flex items-center gap-1 mt-0.5 px-2 py-0.5 rounded-full bg-rose-500/15 border border-rose-400/35 text-[10px] font-mono text-rose-300">
                            <Flame className="w-3 h-3 shrink-0" />
                            <span>
                              {t({
                                vi: `Cướp ${mate.pentasStolen} Penta`,
                                en: `Stole ${mate.pentasStolen} Penta${mate.pentasStolen > 1 ? 's' : ''}`,
                                jp: `ペンタ${mate.pentasStolen}回強奪`,
                              })}
                            </span>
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
                        {t({ vi: 'Số trận', en: 'Games', jp: '試合数' })}
                      </div>
                      <div className="text-2xl font-display font-extrabold text-hextech-bright mt-0.5">
                        {formatNumber(mate.games, lang)}
                      </div>
                    </div>
                    <div className="rounded-xl bg-rift-900/75 p-3 border border-white/5">
                      <div className="text-[10px] font-mono uppercase text-slate-400">
                        {t({ vi: 'Tỉ lệ thắng', en: 'Winrate', jp: '勝率' })}
                      </div>
                      <div className="text-2xl font-display font-extrabold text-emerald-400 mt-0.5">
                        {mate.winRate}%
                      </div>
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

        {/* Clean Thank-You Note */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-9 text-center"
        >
          <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-rift-950/80 border border-hextech-gold/30 text-xs sm:text-sm text-hextech-bright/90 backdrop-blur-md">
            <HeartHandshake className="w-4 h-4 text-hextech-gold shrink-0" />
            <span>
              {t({
                vi: 'Cảm ơn cả hội vì hàng nghìn trận đấu và những buổi tối không bao giờ quên.',
                en: 'Thank you to the squad for thousands of games and unforgettable nights.',
                jp: '何千試合もの思い出と最高の夜をありがとう。',
              })}
            </span>
          </div>
        </motion.div>

        <NextChapterButton
          targetId="esports"
          labelVi="LoL Esports"
          labelEn="LoL Esports"
          labelJp="LoL Esports"
        />
      </div>
    </section>
  );
}
