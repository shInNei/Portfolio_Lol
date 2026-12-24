function getLocale(lang) {
  if (lang === 'vi') return 'vi-VN';
  if (lang === 'jp') return 'ja-JP';
  return 'en-US';
}

export function formatNumber(n, lang = 'vi') {
  if (n == null || Number.isNaN(n)) return '0';
  return new Intl.NumberFormat(getLocale(lang)).format(n);
}

export function formatDuration(seconds, lang = 'vi') {
  const m = Math.floor((seconds || 0) / 60);
  const s = Math.floor((seconds || 0) % 60);
  if (lang === 'vi') return `${m}p ${String(s).padStart(2, '0')}s`;
  if (lang === 'jp') return `${m}分${String(s).padStart(2, '0')}秒`;
  return `${m}m ${String(s).padStart(2, '0')}s`;
}

export function formatDateVN(ts, lang = 'vi') {
  if (!ts) return '';
  return new Intl.DateTimeFormat(getLocale(lang), {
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
  return new Intl.DateTimeFormat(getLocale(lang), {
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

export const TIER_LABELS = {
  vi: {
    IRON: 'Sắt',
    BRONZE: 'Đồng',
    SILVER: 'Bạc',
    GOLD: 'Vàng',
    PLATINUM: 'Bạch Kim',
    EMERALD: 'Lục Bảo',
    DIAMOND: 'Kim Cương',
    MASTER: 'Cao Thủ',
    GRANDMASTER: 'Đại Cao Thủ',
    CHALLENGER: 'Thách Đấu',
  },
  en: {
    IRON: 'Iron',
    BRONZE: 'Bronze',
    SILVER: 'Silver',
    GOLD: 'Gold',
    PLATINUM: 'Platinum',
    EMERALD: 'Emerald',
    DIAMOND: 'Diamond',
    MASTER: 'Master',
    GRANDMASTER: 'Grandmaster',
    CHALLENGER: 'Challenger',
  },
  jp: {
    IRON: 'アイアン',
    BRONZE: 'ブロンズ',
    SILVER: 'シルバー',
    GOLD: 'ゴールド',
    PLATINUM: 'プラチナ',
    EMERALD: 'エメラルド',
    DIAMOND: 'ダイヤモンド',
    MASTER: 'マスター',
    GRANDMASTER: 'グランドマスター',
    CHALLENGER: 'チャレンジャー',
  },
};

export function formatTier(tier, lang = 'vi') {
  if (!tier) return '';
  const key = String(tier).toUpperCase();
  return TIER_LABELS[lang]?.[key] || TIER_LABELS.en[key] || tier;
}

export const ROLE_LABELS = {
  vi: {
    TOP: 'ĐƯỜNG TRÊN',
    JUNGLE: 'ĐI RỪNG',
    MID: 'ĐƯỜNG GIỮA',
    ADC: 'XẠ THỦ',
    SUPPORT: 'HỖ TRỢ',
  },
  en: {
    TOP: 'TOP',
    JUNGLE: 'JUNGLE',
    MID: 'MID',
    ADC: 'ADC',
    SUPPORT: 'SUPPORT',
  },
  jp: {
    TOP: 'トップ',
    JUNGLE: 'ジャングル',
    MID: 'ミッド',
    ADC: 'ボット',
    SUPPORT: 'サポート',
  },
};

export const CHAMPION_L10N = {
  Ezreal: {
    titleVi: 'Nhà Thám Hiểm',
    titleJa: '放蕩の探検家',
    skinJa: 'おしゃれなエズリアル',
  },
  Renekton: {
    titleVi: 'Đồ Tể Sa Mạc',
    titleJa: '砂漠の解体屋',
    skinJa: 'ブラックフロスト レネクトン',
  },
  Jayce: {
    titleVi: 'Người Bảo Hộ Mai Sau',
    titleJa: '未来の守護者',
    skinJa: 'バトルアカデミア ジェイス',
  },
  Jax: {
    titleVi: 'Bậc Thầy Vũ Khí',
    titleJa: '武器の達人',
    skinJa: '龍神の杖ジャックス',
  },
  Jhin: {
    titleVi: 'Nghệ Sĩ Tử Thần',
    titleJa: '凄腕の殺し屋',
    skinJa: 'SKT T1 ジン',
  },
  Aatrox: {
    titleVi: 'Quỷ Kiếm Darkin',
    titleJa: 'ダーキンの剣',
    skinJa: 'メカ エイトロックス',
  },
  Kaisa: {
    titleVi: 'Ái Nữ Hư Không',
    titleJa: 'ヴォイドの娘',
    skinJa: 'IG カイ＝サ',
  },
  LeeSin: {
    titleVi: 'Thầy Tu Mù',
    titleJa: '盲目の修行僧',
    skinJa: '神拳リー・シン',
  },
  Lucian: {
    titleVi: 'Kẻ Thanh Trừng',
    titleJa: '光の番人',
    skinJa: 'PROJECT: ルシアン',
  },
  Thresh: {
    titleVi: 'Cai Ngục Xiềng Xích',
    titleJa: '魂の牢獄',
    skinJa: '荒野のヨウジンボウ スレッシュ',
  },
  Yasuo: {
    titleVi: 'Kẻ Bất Dung Thứ',
    titleJa: '許されざる者',
    skinJa: 'ナイトブリンガー ヤスオ',
  },
  Viktor: {
    titleVi: 'Sứ Giả Máy Móc',
    titleJa: '機械の使者',
    skinJa: 'PsyOps ビクター',
  },
  Lissandra: {
    skinJa: '黒曜石の魔女リサンドラ',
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
  jp: {
    Mage: 'メイジ',
    Fighter: 'ファイター',
    Marksman: 'マークスマン',
    Assassin: 'アサシン',
    Tank: 'タンク',
    Support: 'サポート',
  },
};
