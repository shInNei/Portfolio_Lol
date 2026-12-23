import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import ChapterBackdrop from './ChapterBackdrop';
import NextChapterButton from './NextChapterButton';
import { TIER_STYLES, formatNumber, getRankMiniCrestUrl } from '../utils/formatters';
import { useLanguage } from '../i18n/LanguageContext';

export default function AramGodChapter({ data }) {
  const { lang } = useLanguage();
  const [showAllAram, setShowAllAram] = useState(false);

  const challenges = data.challenges;
  const aramGod = challenges?.aramGod;
  if (!aramGod) return null;

  const frostSkin = data.iconicSkins?.Lissandra || data.iconicSkins?.Ashe;
  const authority = aramGod.authority;
  const aramList = aramGod.challenges || [];
  const visibleAram = showAllAram ? aramList : aramList.slice(0, 6);
  const totalPts = challenges.totalPoints;

  return (
    <section
      id="aram-god"
      className="relative min-h-screen flex flex-col justify-center px-6 py-24 overflow-hidden"
    >
      <ChapterBackdrop
        imageUrl={frostSkin?.splashUrl}
        skinLabel={frostSkin?.skinName || 'Howling Abyss'}
        radial="radial-gradient(ellipse_at_top,rgba(56,189,248,0.16),transparent_60%)"
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        {/* Minimal Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-mono tracking-[0.3em] uppercase text-sky-300 mb-3">
            {lang === 'vi' ? 'CHƯƠNG III • ALL-TIME ARAM' : 'CHAPTER III • ALL-TIME ARAM'}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-sky-100 to-sky-400">
            {lang === 'vi' ? 'Thách Đấu ARAM' : 'ARAM Challenger'}
          </h2>
        </motion.div>

        {/* ARAM Summary Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-gradient-to-br from-sky-500/15 via-rift-950/85 to-rift-950/90 border border-sky-400/35 p-6 sm:p-8 backdrop-blur-md mb-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-400/15 border border-sky-300/40 text-sky-200 text-xs font-mono font-bold tracking-wider uppercase mb-3">
                <img
                  src={getRankMiniCrestUrl('CHALLENGER')}
                  alt="Challenger"
                  className="w-4 h-4 object-contain drop-shadow-[0_0_6px_rgba(251,191,36,0.6)]"
                />
                <span>{lang === 'vi' ? 'CHIẾN THẦN ARAM' : 'ARAM GOD'}</span>
              </div>

              <h3 className="font-display text-3xl font-black text-white">
                {authority ? (lang === 'vi' ? authority.nameVi : authority.nameEn) : 'ARAM Authority'}
              </h3>

              {authority && (
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-purple-500/20 border border-purple-400/45 text-purple-200 font-mono text-xs font-bold">
                    <img src={getRankMiniCrestUrl(authority.level)} alt={authority.level} className="w-3.5 h-3.5" />
                    {authority.level}
                  </span>
                  <span className="px-3 py-1 rounded-xl bg-rift-950/75 border border-sky-400/30 text-sky-300 font-mono text-xs font-bold">
                    TOP {authority.percentile}%
                  </span>
                  <span className="px-3 py-1 rounded-xl bg-rift-950/75 border border-white/10 text-hextech-gold font-mono text-xs font-bold">
                    {formatNumber(authority.value, lang)} PTS
                  </span>
                </div>
              )}
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-2xl bg-rift-950/80 border border-amber-300/35 p-4 text-center flex flex-col items-center">
                <img src={getRankMiniCrestUrl('CHALLENGER')} alt="Challenger" className="w-5 h-5 mb-1.5" />
                <div className="font-display text-3xl font-black text-amber-300">
                  <AnimatedCounter value={aramGod.challengerCount} />
                </div>
                <div className="mt-1 text-[10px] font-mono uppercase tracking-wider text-amber-200/80">
                  Challenger
                </div>
              </div>
              <div className="rounded-2xl bg-rift-950/80 border border-rose-400/35 p-4 text-center flex flex-col items-center">
                <img src={getRankMiniCrestUrl('GRANDMASTER')} alt="Grandmaster" className="w-5 h-5 mb-1.5" />
                <div className="font-display text-3xl font-black text-rose-400">
                  <AnimatedCounter value={aramGod.grandmasterCount} />
                </div>
                <div className="mt-1 text-[10px] font-mono uppercase tracking-wider text-rose-200/80">
                  Grandmaster
                </div>
              </div>
              <div className="rounded-2xl bg-rift-950/80 border border-purple-400/35 p-4 text-center flex flex-col items-center">
                <img src={getRankMiniCrestUrl('MASTER')} alt="Master" className="w-5 h-5 mb-1.5" />
                <div className="font-display text-3xl font-black text-purple-400">
                  <AnimatedCounter value={aramGod.masterCount} />
                </div>
                <div className="mt-1 text-[10px] font-mono uppercase tracking-wider text-purple-200/80">
                  Master
                </div>
              </div>
              <div className="rounded-2xl bg-rift-950/80 border border-sky-400/35 p-4 text-center flex flex-col items-center justify-center">
                <img src={getRankMiniCrestUrl(totalPts?.level || 'DIAMOND')} alt="Total" className="w-5 h-5 mb-1.5" />
                <div className="font-display text-3xl font-black text-sky-300">
                  <AnimatedCounter value={totalPts?.current || 0} />
                </div>
                <div className="mt-1 text-[10px] font-mono uppercase tracking-wider text-sky-200/80">
                  {lang === 'vi' ? 'Tổng Điểm' : 'Total Pts'}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Compact All-time ARAM Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {visibleAram.map((ch, idx) => {
            const style = TIER_STYLES[ch.level] || TIER_STYLES.GOLD;
            return (
              <motion.div
                key={ch.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: (idx % 6) * 0.04 }}
                className="rounded-2xl bg-rift-950/75 border border-white/10 hover:border-sky-400/40 p-5 backdrop-blur-md transition-colors flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${style.badge}`}>
                    <img src={getRankMiniCrestUrl(ch.level)} alt={ch.level} className="w-3 h-3" />
                    {ch.level}
                  </span>
                  {ch.percentile != null && (
                    <span className="text-[11px] font-mono text-sky-300/90">
                      Top {ch.percentile}%
                    </span>
                  )}
                </div>

                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="font-semibold text-sm text-hextech-bright truncate" title={lang === 'vi' ? ch.nameVi : ch.nameEn}>
                    {lang === 'vi' ? ch.nameVi : ch.nameEn}
                  </h4>
                  <span className={`font-display text-2xl font-black shrink-0 ${style.text}`}>
                    {formatNumber(ch.value, lang)}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Toggle Show All ARAM */}
        {aramList.length > 6 && (
          <div className="text-center">
            <button
              onClick={() => setShowAllAram((v) => !v)}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rift-950/80 border border-sky-400/35 text-xs font-mono text-sky-200 hover:bg-sky-500/15 transition-colors"
            >
              {showAllAram ? (
                <>
                  <ChevronUp className="w-4 h-4" />
                  <span>{lang === 'vi' ? 'Thu gọn' : 'Show less'}</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4" />
                  <span>
                    {lang === 'vi'
                      ? `Xem đủ ${aramList.length} chỉ số ARAM`
                      : `View all ${aramList.length} ARAM stats`}
                  </span>
                </>
              )}
            </button>
          </div>
        )}

        <NextChapterButton targetId="squad" labelVi="Hội Chiến Hữu" labelEn="The Squad" />
      </div>
    </section>
  );
}
