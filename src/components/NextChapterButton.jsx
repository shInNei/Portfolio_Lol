import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function NextChapterButton({ targetId, labelVi, labelEn, labelJp }) {
  const { lang } = useLanguage();
  const label =
    lang === 'vi'
      ? labelVi || 'Trang tiếp theo'
      : lang === 'jp'
      ? labelJp || labelEn || '次の章へ'
      : labelEn || 'Next Chapter';

  return (
    <div className="relative z-20 mt-14 flex justify-center print:hidden">
      <a
        href={`#${targetId}`}
        className="group inline-flex flex-col items-center gap-1.5 px-5 py-2.5 rounded-full bg-rift-950/40 hover:bg-rift-900/75 border border-hextech-gold/20 hover:border-hextech-gold/55 backdrop-blur-sm opacity-60 hover:opacity-100 transition-all duration-300"
      >
        <span className="text-[11px] font-mono tracking-[0.22em] uppercase text-hextech-gold/90 group-hover:text-hextech-gold">
          {label}
        </span>
        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4 text-hextech-gold" />
        </motion.div>
      </a>
    </div>
  );
}
