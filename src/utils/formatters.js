export function formatNumber(n, lang = 'vi') {
  if (n == null || Number.isNaN(n)) return '0';
  return new Intl.NumberFormat(lang === 'vi' ? 'vi-VN' : 'en-US').format(n);
}

export function formatDuration(seconds, lang = 'vi') {
  const m = Math.floor((seconds || 0) / 60);
  const s = Math.floor((seconds || 0) % 60);
  return lang === 'vi'
    ? `${m}p ${String(s).padStart(2, '0')}s`
    : `${m}m ${String(s).padStart(2, '0')}s`;
}

export function formatDateVN(ts, lang = 'vi') {
  if (!ts) return '';
  return new Intl.DateTimeFormat(lang === 'vi' ? 'vi-VN' : 'en-US', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Ho_Chi_Minh',
  }).format(new Date(ts));
}

export function formatShortDateVN(ts, lang = 'vi') {
  if (!ts) return '';
  return new Intl.DateTimeFormat(lang === 'vi' ? 'vi-VN' : 'en-US', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'Asia/Ho_Chi_Minh',
  }).format(new Date(ts));
}

export function getRankEmblemUrl(tier) {
  if (!tier) return '';
  return `https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-shared-components/global/default/${tier.toLowerCase()}.png`;
}

export function getRankMiniCrestUrl(tier) {
  if (!tier) return '';
  return `https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-static-assets/global/default/images/ranked-mini-crests/${tier.toLowerCase()}.svg`;
}

export const TIER_STYLES = {
  IRON: { text: 'text-zinc-400', border: 'border-zinc-500/40', glow: 'from-zinc-500/20', badge: 'bg-zinc-500/20 text-zinc-300 border-zinc-400/40' },
  BRONZE: { text: 'text-amber-600', border: 'border-amber-700/40', glow: 'from-amber-700/20', badge: 'bg-amber-700/20 text-amber-400 border-amber-600/40' },
  SILVER: { text: 'text-slate-300', border: 'border-slate-400/40', glow: 'from-slate-400/20', badge: 'bg-slate-400/20 text-slate-200 border-slate-400/40' },
  GOLD: { text: 'text-yellow-400', border: 'border-yellow-500/40', glow: 'from-yellow-500/20', badge: 'bg-yellow-500/20 text-yellow-300 border-yellow-400/40' },
  PLATINUM: { text: 'text-cyan-300', border: 'border-cyan-400/40', glow: 'from-cyan-400/20', badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/40' },
  EMERALD: { text: 'text-emerald-400', border: 'border-emerald-400/40', glow: 'from-emerald-400/25', badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40' },
  DIAMOND: { text: 'text-sky-400', border: 'border-sky-400/40', glow: 'from-sky-400/25', badge: 'bg-sky-500/20 text-sky-300 border-sky-400/40' },
  MASTER: { text: 'text-purple-400', border: 'border-purple-400/40', glow: 'from-purple-400/25', badge: 'bg-purple-500/20 text-purple-300 border-purple-400/40' },
  GRANDMASTER: { text: 'text-rose-400', border: 'border-rose-400/40', glow: 'from-rose-400/25', badge: 'bg-rose-500/20 text-rose-300 border-rose-400/40' },
  CHALLENGER: { text: 'text-amber-300', border: 'border-amber-300/50', glow: 'from-amber-300/30', badge: 'bg-amber-400/20 text-amber-200 border-amber-300/50' },
};

export const LANE_LABELS = {
  vi: {
    TOP: 'Đường Trên (Top)',
    JUNGLE: 'Đi Rừng (Jungle)',
    MIDDLE: 'Đường Giữa (Mid)',
    BOTTOM: 'Xạ Thủ (ADC)',
    UTILITY: 'Hỗ Trợ (Support)',
  },
  en: {
    TOP: 'Top Lane',
    JUNGLE: 'Jungle',
    MIDDLE: 'Mid Lane',
    BOTTOM: 'Bot (ADC)',
    UTILITY: 'Support',
  },
};

export const CLASS_LABELS = {
  vi: {
    Mage: 'Pháp Sư',
    Fighter: 'Đấu Sĩ',
    Marksman: 'Xạ Thủ',
    Assassin: 'Sát Thủ',
    Tank: 'Đỡ Đòn',
    Support: 'Hỗ Trợ',
  },
  en: {
    Mage: 'Mage',
    Fighter: 'Fighter',
    Marksman: 'Marksman',
    Assassin: 'Assassin',
    Tank: 'Tank',
    Support: 'Support',
  },
};

export const DAY_LABELS = {
  vi: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
};

export const DAY_FULL_LABELS = {
  vi: ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
};
