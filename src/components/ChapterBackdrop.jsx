import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function ChapterBackdrop({
  imageUrl,
  imageKey,
  skinLabel,
  opacity = 0.36,
  tint = 'from-rift-950/92 via-rift-950/55 to-rift-950/95',
  radial = 'radial-gradient(ellipse_at_center,rgba(200,170,110,0.12),transparent_65%)',
}) {
  if (!imageUrl) return null;

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <AnimatePresence mode="wait">
        <motion.img
          key={imageKey || imageUrl}
          src={imageUrl}
          alt={skinLabel || 'Champion backdrop'}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity, scale: 1.01 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="w-full h-full object-cover object-top"
        />
      </AnimatePresence>
      <div className={`absolute inset-0 bg-gradient-to-b ${tint}`} />
      <div className="absolute inset-0" style={{ backgroundImage: radial }} />
      {skinLabel && (
        <div className="hidden sm:block absolute bottom-4 left-6 text-[10px] font-mono uppercase tracking-[0.22em] text-hextech-gold/60 select-none">
          SKIN • {skinLabel}
        </div>
      )}
    </div>
  );
}
