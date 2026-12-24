import React from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  CalendarDays,
  Clock,
  Crown,
  Film,
  Footprints,
  Languages,
  Mountain,
} from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import ChapterBackdrop from './ChapterBackdrop';
import NextChapterButton from './NextChapterButton';
import { TIER_STYLES, formatNumber, formatTier, getRankEmblemUrl } from '../utils/formatters';
import { personalNotes } from '../data/personal-notes';
import { useLanguage } from '../i18n/LanguageContext';

export default function CareerNumbersChapter({ data }) {
  const { lang, t } = useLanguage();
  const { profile, mastery, careerMeta, iconicSkins } = data;
  const years = careerMeta.retireYear - careerMeta.startYear;
  const bgSkin = iconicSkins?.Jayce || iconicSkins?.Aatrox;
  const tp = personalNotes.timePlayed;
  const peakRank = personalNotes.peakRank;
  const peakStyle = TIER_STYLES[peakRank.tier] || TIER_STYLES.MASTER;

  const bigStats = [
    {
      label: t({ vi: 'Tổng Thời Gian Chơi', en: 'Total Hours Played', jp: '総プレイ時間' }),
      value: tp.hours,
      suffix: t({ vi: ' giờ', en: ' hrs', jp: ' 時間' }),
      sub: t({
        vi: `${formatNumber(tp.minutes, lang)} phút trên Đấu Trường`,
        en: `${formatNumber(tp.minutes, lang)} minutes on the Rift`,
        jp: `累計 ${formatNumber(tp.minutes, lang)} 分のプレイ記録`,
      }),
      icon: Clock,
      accent: 'text-hextech-gold',
    },
    {
      label: t({ vi: 'Quy Đổi Ra Ngày Liên Tục', en: 'Full 24/7 Days', jp: '連続日数換算' }),
      value: tp.days,
      suffix: t({ vi: ' ngày', en: ' days', jp: ' 日' }),
      sub: t({
        vi: 'Gần tròn 1 năm không ngủ cùng LMHT',
        en: 'Nearly a full 24/7 year in League',
        jp: 'ほぼ丸1年ぶっ通しのプレイ時間',
      }),
      icon: CalendarDays,
      accent: 'text-hextech-cyan',
    },
    {
      label: t({ vi: 'Cấp Độ Tài Khoản', en: 'Summoner Level', jp: 'サモナーレベル' }),
      value: profile.summonerLevel,
      suffix: '',
      sub: t({
        vi: `${mastery.totalChampionsPlayed} tướng đã chơi • ~${years} năm`,
        en: `${mastery.totalChampionsPlayed} champs played • ~${years} yrs`,
        jp: `全${mastery.totalChampionsPlayed}体プレイ • 約${years}年間`,
      }),
      icon: Crown,
      accent: 'text-amber-300',
    },
  ];

  const altReality = [
    {
      icon: BookOpen,
      value: formatNumber(tp.books, lang),
      label: t({ vi: 'Cuốn sách đã đọc', en: 'Books Read', jp: '読めた本の数' }),
    },
    {
      icon: Film,
      value: formatNumber(tp.movies, lang),
      label: t({ vi: 'Bộ phim đã xem', en: 'Movies Watched', jp: '観られた映画' }),
    },
    {
      icon: Footprints,
      value: `${formatNumber(tp.kilometers, lang)} km`,
      label: t({
        vi: `Đi bộ (${tp.asiaMultiplier}× châu Á)`,
        en: `Walked (${tp.asiaMultiplier}× Asia)`,
        jp: `徒歩 (${tp.asiaMultiplier}× アジア)`,
      }),
    },
    {
      icon: Languages,
      value: `${tp.languages}`,
      label: t({ vi: 'Ngoại ngữ thông thạo', en: 'Languages Mastered', jp: '習得できた外国語' }),
    },
  ];

  return (
    <section
      id="numbers"
      className="relative min-h-screen flex flex-col justify-center px-6 py-24 overflow-hidden"
    >
      <ChapterBackdrop
        imageUrl={bgSkin?.splashUrl}
        skinLabel={lang === 'vi' ? bgSkin?.skinNameVi || bgSkin?.skinName : bgSkin?.skinName}
      />

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-mono tracking-[0.3em] uppercase text-hextech-cyan mb-3">
            {t({
              vi: 'CHƯƠNG I • TỔNG THỜI GIAN & CỘT MỐC RANK',
              en: 'CHAPTER I • TIME SPENT & PEAK RANK',
              jp: '第1章 • 総プレイ時間 ＆ 最高ランク',
            })}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-hextech-bright drop-shadow">
            {t({
              vi: `${formatNumber(tp.hours, lang)} Giờ — Gần Trọn 1 Năm Cuộc Đời`,
              en: `${formatNumber(tp.hours, lang)} Hours — Nearly a Full Year`,
              jp: `${formatNumber(tp.hours, lang)}時間 — ほぼ丸1年の歳月`,
            })}
          </h2>
        </motion.div>

        {/* Big Metric Cards — crisp single-line descriptions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-7">
          {bigStats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="relative rounded-2xl bg-rift-950/75 backdrop-blur-md hex-border p-6 sm:p-7 overflow-hidden group hover:border-hextech-gold/50 transition-colors"
              >
                <Icon className={`w-6 h-6 ${item.accent} mb-5`} />
                <div className={`font-display text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight whitespace-nowrap ${item.accent}`}>
                  <AnimatedCounter value={item.value} suffix={item.suffix} />
                </div>
                <div className="mt-3 text-sm font-bold uppercase tracking-wider text-hextech-bright">
                  {item.label}
                </div>
                <p className="mt-1.5 text-[11px] sm:text-xs text-slate-300/80 whitespace-nowrap truncate" title={item.sub}>
                  {item.sub}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Alternative Reality Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl bg-rift-950/75 border border-white/10 p-5 sm:p-6 mb-8 backdrop-blur-md"
        >
          <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-hextech-gold mb-4 text-center sm:text-left">
            {t({
              vi: `Nếu không chơi ${formatNumber(tp.hours, lang)} giờ LoL, bạn đã có thể...`,
              en: `With those ${formatNumber(tp.hours, lang)} hours, you could have...`,
              jp: `${formatNumber(tp.hours, lang)}時間あればできたこと…`,
            })}
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {altReality.map((a) => {
              const Icon = a.icon;
              return (
                <div
                  key={a.label}
                  className="rounded-xl bg-rift-900/80 border border-white/5 p-4 flex items-center gap-3.5"
                >
                  <Icon className="w-5 h-5 text-hextech-cyan shrink-0" />
                  <div>
                    <div className="font-display text-xl font-black text-hextech-bright">{a.value}</div>
                    <div className="text-[11px] text-slate-400">{a.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Peak Rank Showcase with Official Riot Rank Emblem */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className={`relative rounded-2xl bg-gradient-to-br ${peakStyle.glow} via-rift-950/85 to-rift-950/90 border ${peakStyle.border} p-6 sm:p-8 backdrop-blur-md overflow-hidden`}
        >
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="relative shrink-0">
              <div className="absolute inset-0 rounded-full bg-purple-400/20 blur-2xl scale-90" />
              <img
                src={getRankEmblemUrl(peakRank.tier)}
                alt={peakRank.tier}
                className="relative w-28 h-28 sm:w-32 sm:h-32 object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.75)]"
              />
            </div>

            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-hextech-gold mb-2">
                <Mountain className="w-4 h-4" />
                <span>
                  {t({
                    vi: 'MỨC RANK CAO NHẤT TỪNG ĐẠT',
                    en: 'ALL-TIME PEAK RANK',
                    jp: '歴代最高ランク',
                  })}
                </span>
              </div>

              <div className="flex flex-wrap items-baseline justify-center sm:justify-start gap-3">
                <span className={`font-display text-4xl sm:text-5xl font-black tracking-wide uppercase ${peakStyle.text}`}>
                  {formatTier(peakRank.tier, lang)} {peakRank.rank}
                </span>
                {peakRank.lp !== '' && peakRank.lp != null && (
                  <span className="font-mono text-lg text-hextech-bright/90">{peakRank.lp} LP</span>
                )}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs font-mono text-slate-200">
                <span className="px-3 py-1 rounded-full bg-rift-950/80 border border-white/15">
                  {t(peakRank.queue)}
                </span>
                {peakRank.season && (
                  <span className="px-3 py-1 rounded-full bg-rift-950/80 border border-hextech-gold/35 text-hextech-gold">
                    {t(peakRank.season)}
                  </span>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        <NextChapterButton
          targetId="hall-of-fame"
          labelVi="Tướng Tủ"
          labelEn="Hall of Fame"
          labelJp="殿堂入り"
        />
      </div>
    </section>
  );
}
