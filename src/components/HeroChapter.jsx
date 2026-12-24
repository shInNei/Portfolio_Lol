import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Shield, Sparkles } from 'lucide-react';
import { personalNotes } from '../data/personal-notes';
import { formatNumber, getRankMiniCrestUrl } from '../utils/formatters';
import { useLanguage } from '../i18n/LanguageContext';
import ChapterBackdrop from './ChapterBackdrop';
import NextChapterButton from './NextChapterButton';

export default function HeroChapter({ data }) {
  const { lang, t } = useLanguage();
  const { profile, careerMeta, mastery, iconicSkins } = data;
  const topChamp = mastery.topChampions[0];
  const heroSkin = iconicSkins?.[topChamp.id];
  const { hours } = personalNotes.timePlayed;

  return (
    <section
      id="prologue"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 py-24"
    >
      <ChapterBackdrop
        imageUrl={heroSkin?.splashUrl || topChamp.splashUrl}
        skinLabel={lang === 'vi' ? heroSkin?.skinNameVi || heroSkin?.skinName : heroSkin?.skinName || topChamp.name}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Clean top header pill */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rift-900/80 border border-hextech-gold/30 text-hextech-gold text-xs font-mono tracking-[0.2em] uppercase mb-8 backdrop-blur-md"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>
            {t({ vi: 'HỒ SƠ GIẢI NGHỆ', en: 'RETIREMENT ARCHIVE', jp: '引退アーカイブ' })} • {careerMeta.server} • {careerMeta.startYear} – {careerMeta.retireYear}
          </span>
        </motion.div>

        {/* Profile Icon with Hextech Ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative mb-8"
        >
          <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-hextech-cyan via-hextech-gold to-amber-200 opacity-60 blur-md animate-pulse" />
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full p-1 bg-gradient-to-b from-hextech-gold via-amber-200/70 to-hextech-dim">
            <img
              src={profile.profileIconUrl}
              alt={profile.riotId}
              className="w-full h-full rounded-full object-cover bg-rift-900"
            />
          </div>
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-rift-950 border border-hextech-gold text-hextech-gold text-xs font-mono font-bold tracking-wider shadow-lg whitespace-nowrap">
            LV. {profile.summonerLevel}
          </div>
        </motion.div>

        {/* Riot ID */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-hextech-bright via-hextech-bright to-hextech-gold drop-shadow-sm"
        >
          {profile.gameName}
          <span className="text-hextech-gold/70 font-light">#{profile.tagLine}</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-5 text-lg sm:text-2xl font-medium text-hextech-gold tracking-wide"
        >
          {t(personalNotes.careerTitle)}
        </motion.p>

        {/* Quick Career Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <div className="px-4 py-2 rounded-xl bg-rift-900/80 border border-hextech-gold/30 backdrop-blur-md text-xs sm:text-sm inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-hextech-gold" />
            <span className="font-bold text-hextech-bright">
              {formatNumber(hours, lang)} {t({ vi: 'giờ chơi', en: 'hours', jp: '時間' })}
            </span>
          </div>
          <div className="px-4 py-2 rounded-xl bg-purple-950/75 border border-purple-400/40 backdrop-blur-md text-xs sm:text-sm inline-flex items-center gap-2">
            <img src={getRankMiniCrestUrl('MASTER')} alt="Master" className="w-4 h-4 object-contain" />
            <span className="font-bold text-purple-200">
              {t({ vi: 'Cao Thủ Flex', en: 'Master Flex', jp: 'フレックス マスター' })}
            </span>
          </div>
          <div className="px-4 py-2 rounded-xl bg-sky-950/80 border border-sky-400/40 backdrop-blur-md text-xs sm:text-sm inline-flex items-center gap-2">
            <img
              src={getRankMiniCrestUrl('CHALLENGER')}
              alt="Challenger"
              className="w-4 h-4 object-contain drop-shadow-[0_0_6px_rgba(251,191,36,0.55)]"
            />
            <span className="font-bold text-sky-200">
              {t({ vi: 'Thách Đấu ARAM', en: 'ARAM Challenger', jp: 'ARAM チャレンジャー' })}
            </span>
          </div>
          <div className="px-4 py-2 rounded-xl bg-rift-900/80 border border-emerald-400/25 backdrop-blur-md text-xs sm:text-sm inline-flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-bold text-emerald-400">
              {t({ vi: 'GIẢI NGHỆ • GG WP', en: 'RETIRED • GG WP', jp: '引退 • GG WP' })}
            </span>
          </div>
        </motion.div>

        <NextChapterButton
          targetId="numbers"
          labelVi="Cuộn để xem hồi ức"
          labelEn="Scroll to relive"
          labelJp="スクロールして振り返る"
        />
      </div>
    </section>
  );
}
