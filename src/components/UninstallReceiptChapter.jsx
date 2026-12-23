import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, CheckCircle2, Printer, Stamp } from 'lucide-react';
import { formatNumber } from '../utils/formatters';
import { personalNotes } from '../data/personal-notes';
import { useLanguage } from '../i18n/LanguageContext';
import ChapterBackdrop from './ChapterBackdrop';

export default function UninstallReceiptChapter({ data }) {
  const { lang } = useLanguage();
  const [stamped, setStamped] = useState(false);
  const { profile, careerMeta, mastery, recentStats, ranked, challenges, iconicSkins } = data;
  const top1 = mastery.topChampions[0];
  const topDuo = recentStats.topDuos[0];
  const finalGame = recentStats.highlights.finalGame;
  const topRank = ranked[0];
  const bgSkin = iconicSkins?.Yasuo || iconicSkins?.Viktor;

  let savedPeak = personalNotes.peakRank;
  try {
    const raw = localStorage.getItem('lol-wrapped-peak-rank-v2');
    if (raw) savedPeak = JSON.parse(raw);
  } catch {
    // ignore
  }

  const { activeLoginDays, totalVndSpent, blueEssenceSpent, toxicBans } = personalNotes.riotExport;

  const receiptItems = [
    {
      qty: '01',
      name: lang === 'vi' ? 'TỔNG THỜI GIAN CHƠI' : 'TOTAL HOURS PLAYED',
      val: `${formatNumber(personalNotes.timePlayed.hours, lang)}H (${personalNotes.timePlayed.days}D)`,
    },
    {
      qty: '02',
      name: lang === 'vi' ? 'CẤP ĐỘ TÀI KHOẢN' : 'SUMMONER LEVEL',
      val: `LV. ${profile.summonerLevel}`,
    },
    {
      qty: '03',
      name: lang === 'vi' ? 'SỐ TƯỚNG ĐÃ CẦM QUA' : 'CHAMPIONS PLAYED',
      val: `${mastery.totalChampionsPlayed} CHAMPS`,
    },
    {
      qty: '04',
      name: lang === 'vi' ? 'TƯỚNG TỦ SỐ 1' : '#1 MAIN CHAMPION',
      val: `${top1.name.toUpperCase()} (LV.${top1.level})`,
    },
    {
      qty: '05',
      name: lang === 'vi' ? 'RANK CAO NHẤT (PEAK)' : 'ALL-TIME PEAK RANK',
      val: `${savedPeak.tier} ${savedPeak.rank}`.trim(),
    },
    {
      qty: '06',
      name: lang === 'vi' ? 'DANH HIỆU ARAM' : 'ARAM LEGACY',
      val: challenges?.aramGod?.isAramGod
        ? lang === 'vi'
          ? 'THÁCH ĐẤU ARAM'
          : 'ARAM CHALLENGER'
        : 'VETERAN',
    },
    {
      qty: '07',
      name: lang === 'vi' ? 'NGÀY MỞ GAME (23–26)' : 'LOGIN DAYS (23–26)',
      val: `${formatNumber(activeLoginDays, lang)} ${lang === 'vi' ? 'NGÀY' : 'DAYS'}`,
    },
    {
      qty: '08',
      name: lang === 'vi' ? 'TỔNG NẠP (23–26)' : 'TOTAL SPENT (23–26)',
      val: `${formatNumber(totalVndSpent, lang)} VND`,
    },
    {
      qty: '09',
      name: lang === 'vi' ? 'TINH HOA LAM ĐÃ TIÊU' : 'BLUE ESSENCE SPENT',
      val: formatNumber(blueEssenceSpent, lang),
    },
    {
      qty: '10',
      name: lang === 'vi' ? 'SỐ LẦN BAN TOXIC' : 'TOXIC BANS',
      val: `${toxicBans} (CLEAN)`,
    },
    {
      qty: '11',
      name: lang === 'vi' ? 'CHIẾN HỮU THÂN NHẤT' : 'RIDE-OR-DIE DUO',
      val: topDuo ? `${topDuo.gameName} (${topDuo.games}G)` : 'SOLO',
    },
    {
      qty: '12',
      name: lang === 'vi' ? 'TRẬN CUỐI CÙNG' : 'FINAL GAME',
      val: finalGame ? `${finalGame.championName.toUpperCase()} (${finalGame.win ? 'WIN' : 'LOSS'})` : 'GG WP',
    },
  ];

  return (
    <section
      id="receipt"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-28 overflow-hidden"
    >
      <ChapterBackdrop
        imageUrl={bgSkin?.splashUrl}
        skinLabel={lang === 'vi' ? bgSkin?.skinNameVi || bgSkin?.skinName : bgSkin?.skinName}
      />

      <div className="relative z-10 w-full flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 max-w-2xl"
        >
          <p className="text-xs font-mono tracking-[0.3em] uppercase text-hextech-gold mb-3">
            {lang === 'vi' ? 'CHƯƠNG CUỐI • HÓA ĐƠN GIẢI NGHỆ' : 'FINAL CHAPTER • UNINSTALL RECEIPT'}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-hextech-bright">
            Uninstall Receipt
          </h2>
        </motion.div>

        {/* Thermal Receipt Paper */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative w-full max-w-md"
        >
          <div className="h-[10px] w-full receipt-edge" />

          <div className="relative bg-[#F4EFE4] text-[#1C1B18] px-7 py-8 font-mono shadow-[0_25px_70px_-15px_rgba(0,0,0,0.85)]">
            <AnimatePresence>
              {stamped && (
                <motion.div
                  initial={{ scale: 2.8, opacity: 0, rotate: -25 }}
                  animate={{ scale: 1, opacity: 0.92, rotate: -14 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 border-[5px] border-rose-700 text-rose-700 px-5 py-2.5 rounded-lg text-center bg-[#F4EFE4]/85 shadow-lg"
                >
                  <div className="text-3xl font-black tracking-[0.2em] leading-none">RETIRED</div>
                  <div className="text-[11px] font-bold tracking-[0.25em] mt-1">
                    GG WP • {careerMeta.retireYear}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="text-center border-b-2 border-dashed border-[#1C1B18]/30 pb-5">
              <div className="text-xs tracking-[0.25em] font-bold text-[#1C1B18]/70">
                SUMMONER’S RIFT ARCHIVE
              </div>
              <div className="text-2xl font-black tracking-wider mt-1">UNINSTALL RECEIPT</div>
              <div className="text-xs mt-2 text-[#1C1B18]/80">
                ORDER #{careerMeta.server}-{profile.summonerLevel}-{careerMeta.retireYear}
              </div>
              <div className="text-xs font-bold mt-1">PLAYER: {profile.riotId}</div>
              <div className="text-[11px] text-[#1C1B18]/70 mt-0.5">
                ERA: ~{careerMeta.startYear} — {careerMeta.retireYear}
              </div>
            </div>

            <div className="py-5 space-y-2.5 text-xs border-b-2 border-dashed border-[#1C1B18]/30">
              <div className="flex justify-between font-bold text-[11px] text-[#1C1B18]/60 pb-1">
                <span>{lang === 'vi' ? 'QTY • HẠNG MỤC' : 'QTY • ITEM'}</span>
                <span>{lang === 'vi' ? 'GIÁ TRỊ' : 'VALUE'}</span>
              </div>
              {receiptItems.map((row) => (
                <div key={row.qty} className="flex items-baseline justify-between gap-2">
                  <span className="truncate">
                    <span className="text-[#1C1B18]/50 mr-1.5">{row.qty}</span>
                    {row.name}
                  </span>
                  <span className="font-bold text-right shrink-0">{row.val}</span>
                </div>
              ))}
            </div>

            <div className="py-5 border-b-2 border-dashed border-[#1C1B18]/30 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span>{lang === 'vi' ? 'TIỀN NẠP & THỜI GIAN' : 'TIME & RP SPENT'}</span>
                <span>{lang === 'vi' ? 'VÔ GIÁ' : 'PRICELESS'}</span>
              </div>
              <div className="flex justify-between">
                <span>{lang === 'vi' ? 'CẢM XÚC & KỶ NIỆM' : 'MEMORIES MADE'}</span>
                <span>{lang === 'vi' ? '100% TRỌN VẸN' : '100% WORTH IT'}</span>
              </div>
              <div className="flex justify-between text-base font-black pt-2">
                <span>{lang === 'vi' ? 'TỔNG CỘNG' : 'TOTAL'}</span>
                <span>GG WP</span>
              </div>
            </div>

            <div className="pt-5 text-center">
              <p className="text-[11px] leading-relaxed italic text-[#1C1B18]/80 px-2">
                “{personalNotes.farewellQuote[lang]}”
              </p>

              <div className="mt-5 flex items-center justify-center gap-[2px] h-10 opacity-85">
                {[2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 1, 3, 2, 1, 4, 1, 2, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1, 3].map(
                  (w, i) => (
                    <div key={i} style={{ width: `${w * 2}px` }} className="h-full bg-[#1C1B18]" />
                  )
                )}
              </div>
              <div className="text-[10px] tracking-[0.35em] mt-1.5 text-[#1C1B18]/65">
                {profile.gameName.toUpperCase()}-2016-2026-RETIRED
              </div>
            </div>
          </div>

          <div className="h-[10px] w-full receipt-edge-bottom" />
        </motion.div>

        {/* Action buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 print:hidden">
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

          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-rift-900 border border-white/15 text-hextech-bright text-sm hover:border-hextech-gold/50 transition-colors"
          >
            <Printer className="w-4 h-4 text-hextech-gold" />
            <span>{lang === 'vi' ? 'In / Lưu PDF' : 'Print / Save PDF'}</span>
          </button>

          <a
            href="#prologue"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-rift-900 border border-white/10 text-slate-300 text-sm hover:text-hextech-bright hover:border-white/25 transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
            <span>{lang === 'vi' ? 'Xem lại từ đầu' : 'Back to top'}</span>
          </a>
        </div>

        <footer className="mt-16 text-center text-xs text-slate-500 font-mono print:hidden">
          {lang === 'vi' ? 'Snapshot lưu cứng ngày' : 'Static snapshot captured'}{' '}
          {new Date(data.generatedAt).toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-US')} • Riot Games API & Data Dragon v
          {data.ddragonVersion}
        </footer>
      </div>
    </section>
  );
}
