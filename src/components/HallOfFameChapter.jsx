import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Crown, Lightbulb, Sparkles } from 'lucide-react';
import { CHAMPION_L10N, CLASS_LABELS, formatNumber, formatShortDateVN } from '../utils/formatters';
import { personalNotes } from '../data/personal-notes';
import { useLanguage } from '../i18n/LanguageContext';
import ChapterBackdrop from './ChapterBackdrop';
import NextChapterButton from './NextChapterButton';

export default function HallOfFameChapter({ data }) {
  const { lang, t } = useLanguage();
  const { mastery } = data;
  const topChamps = mastery.topChampions;
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [useIconicSkin, setUseIconicSkin] = useState(true);
  const activeChamp = topChamps[selectedIdx];
  const activeTip = t(personalNotes.championTips?.[activeChamp.name]);

  const activeSplash =
    useIconicSkin && activeChamp.iconicSkinSplash
      ? activeChamp.iconicSkinSplash
      : activeChamp.splashUrl;

  const podiumColors = [
    'from-amber-300 via-hextech-gold to-amber-700',
    'from-slate-200 via-slate-300 to-slate-500',
    'from-orange-300 via-amber-600 to-amber-900',
  ];

  const champL10n = CHAMPION_L10N[activeChamp.id];
  const skinDisplay =
    lang === 'vi'
      ? activeChamp.iconicSkinNameVi || activeChamp.iconicSkinName
      : lang === 'jp'
        ? champL10n?.skinJa || activeChamp.iconicSkinName
        : activeChamp.iconicSkinName;
  const titleDisplay =
    lang === 'vi'
      ? champL10n?.titleVi || activeChamp.title
      : lang === 'jp'
        ? champL10n?.titleJa || activeChamp.title
        : activeChamp.title;

  return (
    <section
      id="hall-of-fame"
      className="relative min-h-screen flex flex-col justify-center px-6 py-28 overflow-hidden"
    >
      <ChapterBackdrop
        imageUrl={activeSplash}
        imageKey={`${activeChamp.id}-${useIconicSkin}`}
        skinLabel={useIconicSkin ? skinDisplay : activeChamp.name}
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
            {t({
              vi: 'CHƯƠNG II • ĐẠI SẢNH DANH VỌNG (ALL-TIME)',
              en: 'CHAPTER II • ALL-TIME HALL OF FAME',
              jp: '第2章 • 殿堂入りチャンピオン',
            })}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-hextech-bright">
            {t({
              vi: 'Những Vị Tướng Làm Nên Tên Tuổi',
              en: 'The Champions That Defined You',
              jp: '歴史を彩った愛用チャンピオン',
            })}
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
                  {t({
                    vi: `#${selectedIdx + 1} TRỌN ĐỜI`,
                    en: `#${selectedIdx + 1} ALL-TIME`,
                    jp: `通算 #${selectedIdx + 1}`,
                  })}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-rift-950/80 border border-hextech-gold/40 text-hextech-gold">
                  {t({
                    vi: `Thông Thạo Lv.${activeChamp.level}`,
                    en: `Mastery Lv.${activeChamp.level}`,
                    jp: `マスタリー Lv.${activeChamp.level}`,
                  })}
                </span>
              </div>

              {activeChamp.iconicSkinSplash && activeChamp.iconicSkinSplash !== activeChamp.splashUrl && (
                <button
                  onClick={() => setUseIconicSkin((s) => !s)}
                  className="px-3 py-1 rounded-full text-[11px] font-mono bg-rift-950/85 border border-white/15 text-hextech-bright hover:border-hextech-gold/60 transition-colors"
                >
                  {useIconicSkin
                    ? skinDisplay
                    : t({ vi: 'Đang xem: Mặc định', en: 'Viewing: Classic', jp: '表示中: クラシック' })}
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-2">
              <Crown className="w-5 h-5 text-hextech-gold" />
              <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                {activeChamp.tags.map((tag) => CLASS_LABELS[lang]?.[tag] || tag).join(' • ')}
              </span>
            </div>

            <h3 className="font-display text-4xl sm:text-5xl font-black text-hextech-bright">
              {activeChamp.name}
            </h3>
            <p className="text-sm italic text-hextech-gold/80 mt-1">{titleDisplay}</p>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-3xl sm:text-4xl font-extrabold text-hextech-cyan">
                {formatNumber(activeChamp.points, lang)}
              </span>
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                {t({ vi: 'Điểm thông thạo', en: 'Mastery Points', jp: 'マスタリーPt' })}
              </span>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-slate-400 font-mono">
              <span>{t({ vi: 'Lần cuối ra trận', en: 'Last played', jp: '最終プレイ日' })}</span>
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
                      {(champ.points / 1000).toFixed(0)}k {t({ vi: 'điểm', en: 'pts', jp: 'Pt' })}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom row: Playstyle DNA + Dynamic Champion Pro Tip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 rounded-2xl bg-rift-900/75 border border-white/10 p-6 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-hextech-cyan" />
              <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-hextech-cyan">
                {t({
                  vi: `DNA Lối Chơi (Toàn Bộ ${mastery.totalChampionsPlayed} Tướng)`,
                  en: `Playstyle DNA (Across All ${mastery.totalChampionsPlayed} Champions)`,
                  jp: `プレイスタイルDNA（全${mastery.totalChampionsPlayed}体）`,
                })}
              </h4>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {mastery.classDistribution.map((cls) => (
                <div key={cls.name}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-hextech-bright font-medium">
                      {CLASS_LABELS[lang]?.[cls.name] || cls.name}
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
                  {t({
                    vi: `Mẹo Chơi ${activeChamp.name}`,
                    en: `${activeChamp.name} Pro Tip`,
                    jp: `${activeChamp.name} のコツ`,
                  })}
                </span>
              </div>
              <p className="text-xs text-slate-200/90 mt-1.5 leading-relaxed">
                {activeTip ||
                  `Mastery Lv.${activeChamp.level} — ${formatNumber(activeChamp.points, lang)} pts`}
              </p>
            </div>
          </div>
        </div>

        <NextChapterButton
          targetId="aram-god"
          labelVi="Chiến Thần ARAM"
          labelEn="ARAM God"
          labelJp="ARAMの神"
        />
      </div>
    </section>
  );
}
