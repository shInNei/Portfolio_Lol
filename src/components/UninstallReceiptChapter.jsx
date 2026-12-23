import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, CheckCircle2, Stamp } from 'lucide-react';
import { formatNumber } from '../utils/formatters';
import { personalNotes } from '../data/personal-notes';
import { useLanguage } from '../i18n/LanguageContext';
import ChapterBackdrop from './ChapterBackdrop';

export default function UninstallReceiptChapter({ data }) {
  const { lang } = useLanguage();
  const [stamped, setStamped] = useState(false);
  const { profile, careerMeta, iconicSkins } = data;
  const bgSkin = iconicSkins?.Yasuo || iconicSkins?.Viktor;

  return (
    <section
      id="receipt"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 overflow-hidden"
    >
      <ChapterBackdrop
        imageUrl={bgSkin?.splashUrl}
        skinLabel={lang === 'vi' ? bgSkin?.skinNameVi || bgSkin?.skinName : bgSkin?.skinName}
      />

      <div className="relative z-10 w-full max-w-2xl flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-xs font-mono tracking-[0.3em] uppercase text-hextech-gold mb-4"
        >
          {lang === 'vi' ? 'CHƯƠNG CUỐI • LỜI KẾT' : 'FINAL CHAPTER • FAREWELL'}
        </motion.p>

        {/* Minimal Emotional Farewell Card with Interactive RETIRED Stamp */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="relative w-full rounded-3xl bg-rift-950/80 backdrop-blur-md hex-border px-8 py-12 sm:px-14 sm:py-16 overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)]"
        >
          {/* Animated RETIRED Stamp */}
          <AnimatePresence>
            {stamped && (
              <motion.div
                initial={{ scale: 2.8, opacity: 0, rotate: -24 }}
                animate={{ scale: 1, opacity: 0.94, rotate: -12 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 border-[5px] border-rose-500 text-rose-400 px-7 py-3 rounded-xl text-center bg-rift-950/90 shadow-[0_0_50px_rgba(244,63,94,0.45)]"
              >
                <div className="font-mono text-3xl sm:text-4xl font-black tracking-[0.22em] leading-none">
                  RETIRED
                </div>
                <div className="font-mono text-xs font-bold tracking-[0.28em] mt-1.5 text-rose-300">
                  GG WP • {careerMeta.retireYear}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mini Profile Crest */}
          <div className="flex flex-col items-center mb-7">
            <img
              src={profile.profileIconUrl}
              alt={profile.riotId}
              className="w-16 h-16 rounded-full border-2 border-hextech-gold/70 shadow-lg mb-3"
            />
            <div className="font-mono text-xs tracking-[0.25em] text-hextech-gold/90 uppercase">
              {profile.riotId} • {careerMeta.startYear} – {careerMeta.retireYear}
            </div>
          </div>

          {/* Main Farewell Message */}
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-hextech-bright leading-tight">
            {personalNotes.farewellHeadline[lang]}
          </h2>
          <p className="mt-5 text-base sm:text-xl text-hextech-gold/90 font-medium">
            {personalNotes.farewellSub[lang]}
          </p>

          {/* Subtle 3-pill summary */}
          <div className="mt-9 pt-7 border-t border-white/10 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-300">
            <span className="px-3.5 py-1.5 rounded-full bg-rift-900/80 border border-white/10">
              {formatNumber(personalNotes.timePlayed.hours, lang)} {lang === 'vi' ? 'giờ' : 'hrs'}
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-rift-900/80 border border-white/10">
              LV. {profile.summonerLevel}
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-rift-900/80 border border-hextech-gold/30 text-hextech-gold">
              {personalNotes.peakRank.tier}
            </span>
          </div>
        </motion.div>

        {/* Action buttons (Stamp RETIRED + Back to Top only) */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => setStamped((prev) => !prev)}
            className={`inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm transition-all shadow-lg ${
              stamped
                ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 hover:bg-emerald-500/30'
                : 'bg-gradient-to-r from-hextech-gold to-amber-300 text-rift-950 hover:brightness-110 hover:scale-[1.02]'
            }`}
          >
            {stamped ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>{lang === 'vi' ? 'Đã Đóng Dấu Giải Nghệ!' : 'Officially Retired!'}</span>
              </>
            ) : (
              <>
                <Stamp className="w-4 h-4" />
                <span>{lang === 'vi' ? 'Đóng Dấu Giải Nghệ (RETIRED)' : 'Stamp RETIRED'}</span>
              </>
            )}
          </button>

          <a
            href="#prologue"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-rift-900/90 border border-white/15 text-slate-300 text-sm hover:text-hextech-bright hover:border-white/30 transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
            <span>{lang === 'vi' ? 'Xem lại từ đầu' : 'Back to top'}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
