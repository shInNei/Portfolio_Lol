import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Crown, Lightbulb, Sparkles } from 'lucide-react';
import { CLASS_LABELS, formatNumber, formatShortDateVN } from '../utils/formatters';
import { personalNotes } from '../data/personal-notes';
import { useLanguage } from '../i18n/LanguageContext';
import ChapterBackdrop from './ChapterBackdrop';
import NextChapterButton from './NextChapterButton';

export default function HallOfFameChapter({ data }) {
  const { lang } = useLanguage();
  const { mastery } = data;
  const topChamps = mastery.topChampions;
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [useIconicSkin, setUseIconicSkin] = useState(true);
  const activeChamp = topChamps[selectedIdx];
  const activeTip = personalNotes.championTips?.[activeChamp.name]?.[lang];

  const activeSplash =
    useIconicSkin && activeChamp.iconicSkinSplash
      ? activeChamp.iconicSkinSplash
      : activeChamp.splashUrl;

  const podiumColors = [
    'from-amber-300 via-hextech-gold to-amber-700',
    'from-slate-200 via-slate-300 to-slate-500',
    'from-orange-300 via-amber-600 to-amber-900',
  ];

  const champNote = personalNotes.championNotes[activeChamp.name]?.[lang];

  return (
    <section
      id="hall-of-fame"
      className="relative min-h-screen flex flex-col justify-center px-6 py-28 overflow-hidden"
    >
      {/* Unified dynamic full-bleed background splash */}
      <ChapterBackdrop
        imageUrl={activeSplash}
        imageKey={`${activeChamp.id}-${useIconicSkin}`}
        skinLabel={
          useIconicSkin
            ? lang === 'vi'
              ? activeChamp.iconicSkinNameVi || activeChamp.iconicSkinName
              : activeChamp.iconicSkinName
            : activeChamp.name
        }
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-mono tracking-[0.3em] uppercase text-hextech-gold mb-3">
            {lang === 'vi' ? 'CHƯƠNG II • ĐẠI SẢNH DANH VỌNG (ALL-TIME)' : 'CHAPTER II • ALL-TIME HALL OF FAME'}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-hextech-bright">
            {lang === 'vi' ? 'Những Vị Tướng Làm Nên Tên Tuổi' : 'The Champions That Defined You'}
          </h2>
        </motion.div>

        {/* Spotlight Card */}
        <motion.div
          layout
          className="rounded-3xl overflow-hidden hex-border bg-rift-900/75 backdrop-blur-md grid grid-cols-1 lg:grid-cols-12 mb-10"
        >
          <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[340px] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={`${activeChamp.id}-${useIconicSkin}`}
                src={activeSplash}
                alt={activeChamp.name}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="w-full h-full object-cover object-top"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-rift-950 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-rift-900/95" />
            <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-mono font-bold text-rift-950 bg-gradient-to-r ${
                    podiumColors[selectedIdx] || 'from-hextech-cyan to-sky-400'
                  }`}
                >
                  #{selectedIdx + 1} ALL-TIME
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-rift-950/80 border border-hextech-gold/40 text-hextech-gold">
                  Mastery Lv.{activeChamp.level}
                </span>
              </div>

              {activeChamp.iconicSkinSplash && activeChamp.iconicSkinSplash !== activeChamp.splashUrl && (
                <button
                  onClick={() => setUseIconicSkin((s) => !s)}
                  className="px-3 py-1 rounded-full text-[11px] font-mono bg-rift-950/85 border border-white/15 text-hextech-bright hover:border-hextech-gold/60 transition-colors"
                >
                  {useIconicSkin
                    ? `${lang === 'vi' ? activeChamp.iconicSkinNameVi || activeChamp.iconicSkinName : activeChamp.iconicSkinName}`
                    : lang === 'vi'
                    ? 'Đang xem: Mặc định'
                    : 'Viewing: Classic'}
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-2">
              <Crown className="w-5 h-5 text-hextech-gold" />
              <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                {activeChamp.tags.map((t) => CLASS_LABELS[lang][t] || t).join(' • ')}
              </span>
            </div>

            <h3 className="font-display text-4xl sm:text-5xl font-black text-hextech-bright">
              {activeChamp.name}
            </h3>
            <p className="text-sm italic text-hextech-gold/80 capitalize mt-1">{activeChamp.title}</p>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-3xl sm:text-4xl font-extrabold text-hextech-cyan">
                {formatNumber(activeChamp.points, lang)}
              </span>
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                {lang === 'vi' ? 'Điểm thông thạo' : 'Mastery Points'}
              </span>
            </div>

            {champNote && (
              <p className="mt-5 text-sm text-slate-200/90 bg-rift-950/60 border-l-2 border-hextech-gold pl-4 py-2.5 rounded-r-lg leading-relaxed">
                “{champNote}”
              </p>
            )}

            <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-slate-400 font-mono">
              <span>{lang === 'vi' ? 'Lần cuối ra trận' : 'Last played'}</span>
              <span className="text-hextech-bright">{formatShortDateVN(activeChamp.lastPlayTime, lang)}</span>
            </div>
          </div>
        </motion.div>

        {/* Top 12 Champion Selector Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-12">
          {topChamps.map((champ, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <button
                key={champ.id}
                onClick={() => setSelectedIdx(idx)}
                className={`group relative rounded-xl p-2.5 text-left transition-all duration-200 border ${
                  isSelected
                    ? 'bg-hextech-gold/15 border-hextech-gold shadow-[0_0_24px_-6px_rgba(200,170,110,0.5)] scale-[1.02]'
                    : 'bg-rift-900/70 border-white/10 hover:border-hextech-gold/40 hover:bg-rift-800/80'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <img
                    src={champ.iconUrl}
                    alt={champ.name}
                    className="w-10 h-10 rounded-lg object-cover border border-hextech-gold/30 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-hextech-bright truncate">
                      #{idx + 1} {champ.name}
                    </div>
                    <div className="text-[11px] font-mono text-hextech-gold/90">
                      {(champ.points / 1000).toFixed(0)}k pts
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom row: Playstyle DNA + Forgotten Champion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 rounded-2xl bg-rift-900/75 border border-white/10 p-6 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-hextech-cyan" />
              <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-hextech-cyan">
                {lang === 'vi'
                  ? `DNA Lối Chơi (Theo Điểm Thông Thạo Toàn Bộ ${mastery.totalChampionsPlayed} Tướng)`
                  : `Playstyle DNA (Across All ${mastery.totalChampionsPlayed} Champions)`}
              </h4>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {mastery.classDistribution.map((cls) => (
                <div key={cls.name}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-hextech-bright font-medium">
                      {CLASS_LABELS[lang][cls.name] || cls.name}
                    </span>
                    <span className="font-mono text-hextech-gold">{cls.percent}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-rift-950 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.min(100, cls.percent * 2)}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9 }}
                      className="h-full rounded-full bg-gradient-to-r from-hextech-blue to-hextech-cyan"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl bg-rift-900/75 border border-hextech-gold/25 p-6 flex items-start gap-4 backdrop-blur-sm">
            <img
              src={activeChamp.iconUrl}
              alt={activeChamp.name}
              className="w-12 h-12 rounded-xl object-cover border border-hextech-gold/40 shrink-0 mt-0.5"
            />
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-hextech-gold">
                <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {lang === 'vi' ? `Mẹo Chơi ${activeChamp.name}` : `${activeChamp.name} Pro Tip`}
                </span>
              </div>
              <p className="text-xs text-slate-200/90 mt-1.5 leading-relaxed">
                {activeTip ||
                  (lang === 'vi'
                    ? `Mastery Lv.${activeChamp.level} — ${formatNumber(activeChamp.points, lang)} điểm thông thạo.`
                    : `Mastery Lv.${activeChamp.level} — ${formatNumber(activeChamp.points, lang)} mastery points.`)}
              </p>
            </div>
          </div>
        </div>

        <NextChapterButton targetId="aram-god" labelVi="Chiến Thần ARAM" labelEn="ARAM God" />
      </div>
    </section>
  );
}
