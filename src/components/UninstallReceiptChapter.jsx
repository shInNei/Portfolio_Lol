import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, CheckCircle2, Stamp } from 'lucide-react';
import { formatNumber, formatTier } from '../utils/formatters';
import { personalNotes } from '../data/personal-notes';
import { useLanguage } from '../i18n/LanguageContext';

const BASE = import.meta.env.BASE_URL || './';

export default function UninstallReceiptChapter({ data }) {
  const { lang, t } = useLanguage();
  const [stamped, setStamped] = useState(false);
  const { profile, careerMeta } = data;

  return (
    <section
      id="receipt"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 overflow-hidden"
    >
      {/* Live Animated Wallpaper Background — Braum, the Heart of the Freljord Login Screen */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-rift-950">
        <video
          src={`${BASE}backgrounds/braum-login.mp4`}
          poster={`${BASE}backgrounds/braum-login.jpg`}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center opacity-[0.44] scale-[1.03]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at top, rgba(56,189,248,0.18), transparent 62%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-rift-950/88 via-rift-950/42 to-rift-950/92" />
        <div className="absolute inset-0 bg-gradient-to-r from-rift-950/65 via-transparent to-rift-950/65" />

        <div className="absolute bottom-5 left-5 hidden sm:flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] text-sky-200/55">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-300/80 animate-pulse" />
          <span>LIVE WALLPAPER • BRAUM, THE HEART OF THE FRELJORD</span>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-2xl flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-xs font-mono tracking-[0.3em] uppercase text-hextech-gold mb-4"
        >
          {t({
            vi: 'CHƯƠNG CUỐI • LỜI KẾT',
            en: 'FINAL CHAPTER • FAREWELL',
            jp: '最終章 • おわりに',
          })}
        </motion.p>

        {/* Minimal Emotional Farewell Card with Interactive RETIRED Stamp */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="relative w-full rounded-3xl bg-rift-950/75 backdrop-blur-md hex-border px-8 py-12 sm:px-14 sm:py-16 overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)]"
        >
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

          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-hextech-bright leading-tight">
            {t(personalNotes.farewellHeadline)}
          </h2>
          <p className="mt-5 text-base sm:text-xl text-hextech-gold/90 font-medium">
            {t(personalNotes.farewellSub)}
          </p>

          <div className="mt-9 pt-7 border-t border-white/10 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-300">
            <span className="px-3.5 py-1.5 rounded-full bg-rift-900/80 border border-white/10">
              {formatNumber(personalNotes.timePlayed.hours, lang)}{' '}
              {t({ vi: 'giờ', en: 'hrs', jp: '時間' })}
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-rift-900/80 border border-white/10">
              LV. {profile.summonerLevel}
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-rift-900/80 border border-hextech-gold/30 text-hextech-gold uppercase">
              {formatTier(personalNotes.peakRank.tier, lang)}
            </span>
          </div>
        </motion.div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => {
              if (!stamped) setStamped(true);
            }}
            disabled={stamped}
            className={`inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm transition-all shadow-lg ${
              stamped
                ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 cursor-default opacity-90'
                : 'bg-gradient-to-r from-hextech-gold to-amber-300 text-rift-950 hover:brightness-110 hover:scale-[1.02]'
            }`}
          >
            {stamped ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {t({
                    vi: 'Đã Đóng Dấu Giải Nghệ!',
                    en: 'Officially Retired!',
                    jp: '引退スタンプ押印済み！',
                  })}
                </span>
              </>
            ) : (
              <>
                <Stamp className="w-4 h-4" />
                <span>
                  {t({
                    vi: 'Đóng Dấu Giải Nghệ',
                    en: 'Stamp Retired',
                    jp: '引退スタンプを押す',
                  })}
                </span>
              </>
            )}
          </button>

          <a
            href="#prologue"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-rift-900/90 border border-white/15 text-slate-300 text-sm hover:text-hextech-bright hover:border-white/30 transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
            <span>{t({ vi: 'Xem lại từ đầu', en: 'Back to top', jp: '最初から見る' })}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
