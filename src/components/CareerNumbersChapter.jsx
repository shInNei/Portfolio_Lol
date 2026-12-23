import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  CalendarDays,
  Check,
  Clock,
  Crown,
  Edit3,
  Film,
  Footprints,
  Languages,
  Mountain,
  X,
} from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import ChapterBackdrop from './ChapterBackdrop';
import NextChapterButton from './NextChapterButton';
import { TIER_STYLES, formatNumber, getRankEmblemUrl } from '../utils/formatters';
import { personalNotes } from '../data/personal-notes';
import { useLanguage } from '../i18n/LanguageContext';

const TIERS = ['IRON', 'BRONZE', 'SILVER', 'GOLD', 'PLATINUM', 'EMERALD', 'DIAMOND', 'MASTER', 'GRANDMASTER', 'CHALLENGER'];
const DIVISIONS = ['IV', 'III', 'II', 'I', ''];

export default function CareerNumbersChapter({ data }) {
  const { lang } = useLanguage();
  const { profile, mastery, careerMeta, iconicSkins } = data;
  const years = careerMeta.retireYear - careerMeta.startYear;
  const bgSkin = iconicSkins?.Jayce || iconicSkins?.Aatrox;
  const tp = personalNotes.timePlayed;

  const [peakRank, setPeakRank] = useState(() => {
    try {
      const saved = localStorage.getItem('lol-wrapped-peak-rank-v2');
      return saved ? JSON.parse(saved) : personalNotes.peakRank;
    } catch {
      return personalNotes.peakRank;
    }
  });
  const [editingPeak, setEditingPeak] = useState(false);
  const [draftPeak, setDraftPeak] = useState(peakRank);

  const savePeak = () => {
    const cleaned = {
      ...draftPeak,
      rank: ['MASTER', 'GRANDMASTER', 'CHALLENGER'].includes(draftPeak.tier) ? '' : draftPeak.rank || 'I',
    };
    setPeakRank(cleaned);
    try {
      localStorage.setItem('lol-wrapped-peak-rank-v2', JSON.stringify(cleaned));
    } catch {
      // ignore
    }
    setEditingPeak(false);
  };

  const displayTier = editingPeak ? draftPeak.tier : peakRank.tier;
  const peakStyle = TIER_STYLES[displayTier] || TIER_STYLES.MASTER;

  const bigStats = [
    {
      label: lang === 'vi' ? 'Tổng Thời Gian Chơi' : 'Total Hours Played',
      value: tp.hours,
      suffix: lang === 'vi' ? ' giờ' : ' hrs',
      sub:
        lang === 'vi'
          ? `${formatNumber(tp.minutes, lang)} phút sống trong Đấu Trường Công Lý`
          : `${formatNumber(tp.minutes, lang)} life minutes spent on the Rift`,
      icon: Clock,
      accent: 'text-hextech-gold',
    },
    {
      label: lang === 'vi' ? 'Quy Đổi Ra Ngày Liên Tục' : 'Full 24/7 Days',
      value: tp.days,
      suffix: lang === 'vi' ? ' ngày' : ' days',
      sub:
        lang === 'vi'
          ? 'Gần trọn 1 năm trời không ngủ dành cho Liên Minh'
          : 'Almost an entire non-stop year of life',
      icon: CalendarDays,
      accent: 'text-hextech-cyan',
    },
    {
      label: lang === 'vi' ? 'Cấp Độ Tài Khoản' : 'Summoner Level',
      value: profile.summonerLevel,
      suffix: '',
      sub:
        lang === 'vi'
          ? `Đã trải nghiệm đủ ${mastery.totalChampionsPlayed} vị tướng • ~${years} năm gắn bó`
          : `${mastery.totalChampionsPlayed} champions played • ~${years} years`,
      icon: Crown,
      accent: 'text-amber-300',
    },
  ];

  const altReality = [
    {
      icon: BookOpen,
      value: formatNumber(tp.books, lang),
      label: lang === 'vi' ? 'Cuốn sách đã đọc' : 'Books Read',
    },
    {
      icon: Film,
      value: formatNumber(tp.movies, lang),
      label: lang === 'vi' ? 'Bộ phim đã xem' : 'Movies Watched',
    },
    {
      icon: Footprints,
      value: `${formatNumber(tp.kilometers, lang)} km`,
      label: lang === 'vi' ? `Đi bộ (${tp.asiaMultiplier}× châu Á)` : `Walked (${tp.asiaMultiplier}× Asia)`,
    },
    {
      icon: Languages,
      value: `${tp.languages}`,
      label: lang === 'vi' ? 'Ngoại ngữ thông thạo' : 'Languages Mastered',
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
        {/* Chapter Header — clean & tight without redundant subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-mono tracking-[0.3em] uppercase text-hextech-cyan mb-3">
            {lang === 'vi' ? 'CHƯƠNG I • TỔNG THỜI GIAN & CỘT MỐC RANK' : 'CHAPTER I • TIME SPENT & PEAK RANK'}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-hextech-bright drop-shadow">
            {lang === 'vi'
              ? `${formatNumber(tp.hours, lang)} Giờ — Gần Trọn 1 Năm Cuộc Đời`
              : `${formatNumber(tp.hours, lang)} Hours — Nearly a Full Year`}
          </h2>
        </motion.div>

        {/* Big Metric Cards */}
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
                className="relative rounded-2xl bg-rift-950/75 backdrop-blur-md hex-border p-7 overflow-hidden group hover:border-hextech-gold/50 transition-colors"
              >
                <Icon className={`w-6 h-6 ${item.accent} mb-5`} />
                <div className={`font-display text-4xl sm:text-5xl font-black tracking-tight ${item.accent}`}>
                  <AnimatedCounter value={item.value} suffix={item.suffix} />
                </div>
                <div className="mt-3 text-sm font-semibold uppercase tracking-wider text-hextech-bright">
                  {item.label}
                </div>
                <p className="mt-1.5 text-xs text-slate-300/80 leading-relaxed">{item.sub}</p>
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
            {lang === 'vi'
              ? `Nếu không chơi ${formatNumber(tp.hours, lang)} giờ LoL, bạn đã có thể...`
              : `With those ${formatNumber(tp.hours, lang)} hours, you could have...`}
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
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
              {/* Official Riot Rank Emblem PNG */}
              <div className="relative shrink-0">
                <div className="absolute inset-0 rounded-full bg-purple-400/20 blur-2xl scale-90" />
                <img
                  src={getRankEmblemUrl(displayTier)}
                  alt={displayTier}
                  className="relative w-28 h-28 sm:w-32 sm:h-32 object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.75)]"
                />
              </div>

              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-hextech-gold mb-2">
                  <Mountain className="w-4 h-4" />
                  <span>{lang === 'vi' ? 'MỨC RANK CAO NHẤT TỪNG ĐẠT (ALL-TIME PEAK)' : 'ALL-TIME PEAK RANK'}</span>
                </div>

                {!editingPeak ? (
                  <>
                    <div className="flex flex-wrap items-baseline justify-center sm:justify-start gap-3">
                      <span className={`font-display text-4xl sm:text-5xl font-black tracking-wide ${peakStyle.text}`}>
                        {peakRank.tier} {peakRank.rank}
                      </span>
                      {peakRank.lp !== '' && peakRank.lp != null && (
                        <span className="font-mono text-lg text-hextech-bright/90">{peakRank.lp} LP</span>
                      )}
                    </div>
                    <div className="mt-3 flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs font-mono text-slate-200">
                      <span className="px-3 py-1 rounded-full bg-rift-950/80 border border-white/15">
                        {peakRank.queue}
                      </span>
                      {peakRank.season && (
                        <span className="px-3 py-1 rounded-full bg-rift-950/80 border border-hextech-gold/35 text-hextech-gold">
                          {peakRank.season}
                        </span>
                      )}
                    </div>
                  </>
                ) : (
                  <div className="mt-3 grid grid-cols-2 sm:grid-cols-5 gap-2.5 max-w-xl">
                    <select
                      value={draftPeak.tier}
                      onChange={(e) => setDraftPeak({ ...draftPeak, tier: e.target.value })}
                      className="rounded-lg bg-rift-950 border border-hextech-gold/40 px-2.5 py-2 text-xs font-mono text-hextech-bright"
                    >
                      {TIERS.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    <select
                      value={draftPeak.rank}
                      disabled={['MASTER', 'GRANDMASTER', 'CHALLENGER'].includes(draftPeak.tier)}
                      onChange={(e) => setDraftPeak({ ...draftPeak, rank: e.target.value })}
                      className="rounded-lg bg-rift-950 border border-hextech-gold/40 px-2.5 py-2 text-xs font-mono text-hextech-bright disabled:opacity-40"
                    >
                      {DIVISIONS.map((d) => (
                        <option key={d || 'none'} value={d}>{d || '—'}</option>
                      ))}
                    </select>
                    <input
                      type="number"
                      value={draftPeak.lp}
                      onChange={(e) => setDraftPeak({ ...draftPeak, lp: e.target.value })}
                      placeholder="LP"
                      className="rounded-lg bg-rift-950 border border-hextech-gold/40 px-2.5 py-2 text-xs font-mono text-hextech-bright"
                    />
                    <input
                      type="text"
                      value={draftPeak.season}
                      onChange={(e) => setDraftPeak({ ...draftPeak, season: e.target.value })}
                      placeholder="Season"
                      className="rounded-lg bg-rift-950 border border-hextech-gold/40 px-2.5 py-2 text-xs font-mono text-hextech-bright"
                    />
                    <select
                      value={draftPeak.queue}
                      onChange={(e) => setDraftPeak({ ...draftPeak, queue: e.target.value })}
                      className="rounded-lg bg-rift-950 border border-hextech-gold/40 px-2.5 py-2 text-xs font-mono text-hextech-bright"
                    >
                      <option value="Ranked Flex">Ranked Flex</option>
                      <option value="Ranked Solo/Duo">Ranked Solo/Duo</option>
                    </select>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 print:hidden">
              {!editingPeak ? (
                <button
                  onClick={() => {
                    setDraftPeak(peakRank);
                    setEditingPeak(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rift-950/80 border border-hextech-gold/40 text-xs font-mono text-hextech-gold hover:bg-hextech-gold/15 transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{lang === 'vi' ? 'Chỉnh Peak Rank' : 'Edit Peak Rank'}</span>
                </button>
              ) : (
                <>
                  <button
                    onClick={savePeak}
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-emerald-500 text-rift-950 text-xs font-mono font-bold hover:brightness-110"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{lang === 'vi' ? 'Lưu' : 'Save'}</span>
                  </button>
                  <button
                    onClick={() => setEditingPeak(false)}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-rift-950 border border-white/15 text-xs font-mono text-slate-300"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </motion.div>

        <NextChapterButton targetId="hall-of-fame" labelVi="Tướng Tủ" labelEn="Hall of Fame" />
      </div>
    </section>
  );
}
