import careerData from './career-data.json';
import { personalNotes } from './personal-notes';
import { CHAMPION_L10N, CLASS_LABELS, formatDuration, formatNumber, formatTier } from '../utils/formatters';

function normalizeText(str = '') {
  return String(str)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u306f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\u3040-\u30ff\u4e00-\u9faf#'.\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const UNKNOWN_RESPONSES = {
  vi: 'Mình chưa có dữ liệu về câu hỏi này trong hồ sơ giải nghệ của nvnhn#nvnhn nên không dám đoán bừa đâu! Bạn thử hỏi về giờ chơi, rank cao nhất, tướng tủ, ARAM, đồng đội, IG Esports hoặc thông tin liên hệ của Nguyễn Hữu Huy Thịnh nhé.',
  en: "I don't have data for that in nvnhn#nvnhn's archive, so I won't guess! Feel free to ask about playtime, peak rank, Top 12 mains, ARAM, squadmates, IG Esports, or how to contact Nguyen Huu Huy Thinh.",
  jp: 'その情報はアーカイブにデータがないため分かりません。プレイ時間、最高ランク、愛用チャンプ、ARAM、戦友、IG Esports、または作成者（Nguyen Huu Huy Thinh）の連絡先などについて聞いてみてください！',
};

const YEAR_LIMIT_RESPONSES = {
  vi: 'Mình không có dữ liệu chi tiết theo từng năm riêng lẻ trong giai đoạn 2016–2025 (Riot API chỉ giữ lịch sử 149 trận gần nhất năm 2026). Hồ sơ chỉ có số liệu tổng trọn đời như 8,275 giờ chơi, Peak Rank Cao Thủ, 8,179,132 điểm thông thạo, ARAM và hội đồng đội.',
  en: "I don't have season-by-season data for individual years in 2016–2025 (Riot API only retains the 149 most recent games from 2026). I only have all-time totals (8,275 hrs, Master peak rank, 8.17M mastery, ARAM, and squad stats).",
  jp: '2016〜2025年の年別・シーズン別の詳細データは収録されていません（Riot APIで取得できたのは2026年の直近149試合のみです）。通算データ（8,275時間、最高ランク・マスター、通算マスタリー、ARAM、戦友）であればお答えできます。',
};

const PRIVATE_REFUSAL_RESPONSES = {
  vi: 'Các thông tin nhạy cảm (mật khẩu, CCCD, địa chỉ nhà, SĐT riêng tư...) không được lưu công khai. Nếu bạn muốn kết nối với chủ trang là Nguyễn Hữu Huy Thịnh, hãy ghé Portfolio https://shinnei.github.io/ hoặc GitHub https://github.com/shInNei nhé!',
  en: 'Sensitive private details (passwords, phone number, home address, etc.) are not stored here. To connect with Nguyen Huu Huy Thinh, visit his Portfolio https://shinnei.github.io/ or GitHub https://github.com/shInNei.',
  jp: '機密性の高い個人情報（パスワード、電話番号、住所など）は公開していません。作成者の Nguyen Huu Huy Thinh への連絡はポートフォリオ https://shinnei.github.io/ または GitHub https://github.com/shInNei からどうぞ！',
};

export const SUGGESTED_QUESTIONS = {
  vi: [
    'Thông tin liên lạc của chủ web?',
    'nvnhn nghỉ game khi nào?',
    'Ai cướp penta nhiều nhất?',
    'Chơi LoL tổng cộng bao nhiêu giờ?',
  ],
  en: [
    'How can I contact the owner?',
    'When did nvnhn retire?',
    'Who stole the most pentakills?',
    'How many hours played in total?',
  ],
  jp: [
    '作成者の連絡先は？',
    'いつ引退したの？',
    'ペンタを一番奪った戦友は？',
    '総プレイ時間はどのくらい？',
  ],
};

// Compact grounded context string for optional real LLM mode (Cloudflare Worker + Gemini Flash)
export function buildArchiveSystemContext() {
  const { profile, careerMeta, mastery, challenges, recentStats } = careerData;
  const tp = personalNotes.timePlayed;
  const rx = personalNotes.riotExport;
  const top12 = mastery.topChampions
    .map((c, i) => `#${i + 1} ${c.name} (${c.points} pts, Lv.${c.level}, skin: ${c.iconicSkinName})`)
    .join('; ');
  const squad = personalNotes.squadAllTime
    .map((s) => `${s.gameName}#${s.tagLine} (${s.games} games, ${s.winRate}% WR, ${s.pentasStolen} pentas stolen)`)
    .join('; ');
  const ig = personalNotes.esports.rosterPlayers
    .map((p) => `${p.ign} (${p.role}, champs: ${p.signatureChamps.map((c) => c.name).join('/')}, highlight: ${p.moment.en})`)
    .join('; ');
  const fg = recentStats?.highlights?.finalGame;

  return [
    `Owner / Author: Nguyen Huu Huy Thinh (Nguyễn Hữu Huy Thịnh). Portfolio: https://shinnei.github.io/ | GitHub: https://github.com/shInNei`,
    `Riot Account: ${profile.riotId}, Server: ${careerMeta.server} (${careerMeta.region}), Summoner Level: ${profile.summonerLevel}.`,
    `Career Span & Retirement: Played ~10 years from ${careerMeta.startYear} to ${careerMeta.retireYear}. Retired in December ${careerMeta.retireYear}.`,
    `Playtime (wol.gg): ${tp.hours} hours (${tp.minutes} minutes / ${tp.days} continuous days). Equivalent to ${tp.books} books, ${tp.movies} movies, ${tp.kilometers} km walked (${tp.asiaMultiplier}x Asia), or ${tp.languages} languages.`,
    `Riot Privacy Export (01/2023–12/2026): ${rx.activeLoginDays} active login days, ${rx.totalVndSpent} VND spent, ${rx.blueEssenceSpent} Blue Essence spent, 175 skins owned, ${rx.toxicBans} toxic bans.`,
    `All-Time Peak Rank: Master (Ranked Flex).`,
    `Mastery: ${mastery.totalPoints} total points across all ${mastery.totalChampionsPlayed}/175 champions. Top 12: ${top12}.`,
    `ARAM God: ARAM Authority ${challenges.aramGod.authority.value} pts (Top ${challenges.aramGod.authority.percentile}%), ${challenges.aramGod.challengerCount} Challenger, ${challenges.aramGod.grandmasterCount} Grandmaster, ${challenges.aramGod.masterCount} Master across ${challenges.aramGod.challenges.length} ARAM challenges. Total Challenge Points: ${challenges.totalPoints.current} (${challenges.totalPoints.level}).`,
    `Top 6 Squadmates (YearIn.LoL): ${squad}.`,
    `Favorite Esports Team: Invictus Gaming (IG, 2018–2019, Worlds 2018 Champions). Roster: ${ig}.`,
    `Final Highlight Chapter: A 54-second Kalista ARAM highlight (Quadra Kill alongside squadmate khoawawa) recorded on VN2 right before retirement.`,
    `Recent 149 Games (07–12/2026 only — Riot API retention limit): ${recentStats.wins}W-${recentStats.losses}L (${recentStats.winRate}% WR), avg KDA ${recentStats.avgKda}, longest win streak ${recentStats.longestWinStreak}.${fg ? ` Final game: ${fg.championName} (${fg.position}) ${fg.kills}/${fg.deaths}/${fg.assists} (${fg.win ? 'Win' : 'Loss'}).` : ''}`,
    `DATA BOUNDARY: No season-by-season stats for 2016–2025 exist, no mastery points outside Top 12, and no private personal data (phone, email, address).`,
  ].join('\n');
}

function buildKnowledgeChunks(lang) {
  const { profile, careerMeta, mastery, challenges, recentStats } = careerData;
  const tp = personalNotes.timePlayed;
  const rx = personalNotes.riotExport;
  const aram = challenges.aramGod;
  const topChamps = mastery.topChampions;
  const squad = personalNotes.squadAllTime;
  const ig = personalNotes.esports;
  const peakTier = formatTier(personalNotes.peakRank.tier, lang);

  const top5List = topChamps
    .slice(0, 5)
    .map((c, i) => `#${i + 1} ${c.name} (${formatNumber(c.points, lang)})`)
    .join(', ');

  const pentaStealers = squad
    .filter((s) => s.pentasStolen > 0)
    .map((s) => `${s.gameName}#${s.tagLine} (${s.pentasStolen})`)
    .join(', ');

  const squadSummary = squad
    .map((s, i) => `#${i + 1} ${s.gameName}#${s.tagLine} (${formatNumber(s.games, lang)} — ${s.winRate}% WR)`)
    .join(' • ');

  const dnaSummary = mastery.classDistribution
    .map((c) => `${CLASS_LABELS[lang]?.[c.name] || c.name} ${c.percent}%`)
    .join(', ');

  const fg = recentStats?.highlights?.finalGame;
  const bc = recentStats?.highlights?.bestCarryGame;
  const hd = recentStats?.highlights?.highestDamageGame;
  const lg = recentStats?.highlights?.longestGame;

  return [
    {
      id: 'contact',
      keywords: [
        'lien lac', 'lien he', 'thong tin lien lac', 'thong tin lien he', 'thong tin ca nhan',
        'contact', 'email', 'gmail', 'github', 'portfolio', 'shinnei', 'huy thinh', 'nguyen huu huy thinh',
        'chu kenh', 'chu web', 'chu trang', 'chu so huu', 'tac gia', 'ai lam', 'owner', 'author',
        'creator', 'developer', 'who made', 'social', 'ket noi', '連絡先', 'お問い合わせ', 'メール', '作者',
        '作成者', 'ポートフォリオ', 'ギットハブ', 'オーナー',
      ],
      answer: {
        vi: `Chủ nhân của trang web & tài khoản ${profile.riotId} là Nguyễn Hữu Huy Thịnh! Bạn có thể xem thêm dự án và liên hệ qua:\n• Portfolio: https://shinnei.github.io/\n• Email: dst15092004@gmail.com\n• GitHub: https://github.com/shInNei`,
        en: `This site & ${profile.riotId} belong to Nguyen Huu Huy Thinh! You can check out his projects and get in touch here:\n• Portfolio: https://shinnei.github.io/\n• Email: dst15092004@gmail.com\n• GitHub: https://github.com/shInNei`,
        jp: `このサイトと ${profile.riotId} のオーナーは Nguyen Huu Huy Thinh です！プロジェクト一覧や連絡先はこちら：\n• Portfolio: https://shinnei.github.io/\n• Email: dst15092004@gmail.com\n• GitHub: https://github.com/shInNei`,
      },
    },
    {
      id: 'retirement',
      keywords: [
        'nghi game', 'giai nghe', 'bo game', 'khong choi nua', 'khi nao nghi', 'bao gio nghi',
        'thoi gian nghi', 'nam nghi', 'ngay nghi', 'retire', 'retired', 'retirement', 'quit',
        'stop playing', 'when did', 'tu nam nao', 'den nam nao', 'bao nhieu nam', '10 nam',
        '引退', 'いつ引退', 'やめた', '何年間', 'いつから',
      ],
      answer: {
        vi: `${profile.riotId} gắn bó với Liên Minh Huyền Thoại khoảng ${careerMeta.retireYear - careerMeta.startYear} năm (từ ${careerMeta.startYear} đến ${careerMeta.retireYear}) trên server ${careerMeta.server}, và chính thức giải nghệ vào tháng 12/${careerMeta.retireYear} sau 8,275 giờ chơi.${fg ? ` Trận đấu cuối cùng ghi nhận là ${fg.championName} (${fg.position}, KDA ${fg.kills}/${fg.deaths}/${fg.assists} — ${fg.win ? 'Thắng' : 'Thua'}).` : ''}`,
        en: `${profile.riotId} played League of Legends for ~${careerMeta.retireYear - careerMeta.startYear} years (${careerMeta.startYear}–${careerMeta.retireYear}) on ${careerMeta.server}, officially retiring in December ${careerMeta.retireYear} after 8,275 hours.${fg ? ` The final recorded match was ${fg.championName} (${fg.position}, ${fg.kills}/${fg.deaths}/${fg.assists} — ${fg.win ? 'Win' : 'Loss'}).` : ''}`,
        jp: `${profile.riotId} は ${careerMeta.server} サーバーで約${careerMeta.retireYear - careerMeta.startYear}年間（${careerMeta.startYear}〜${careerMeta.retireYear}年）、合計8,275時間プレイし、${careerMeta.retireYear}年12月に引退しました。${fg ? `最後の試合は ${fg.championName}（${fg.kills}/${fg.deaths}/${fg.assists}・${fg.win ? '勝利' : '敗北'}）です。` : ''}`,
      },
    },
    {
      id: 'profile',
      keywords: [
        'profile', 'tai khoan', 'account', 'riot id', 'ingame', 'server', 'may chu',
        'level', 'cap do', 'lv', '904', 'vn2', 'プロフィール', 'アカウント', 'レベル', 'サーバー',
      ],
      answer: {
        vi: `Tài khoản ${profile.riotId} thuộc server ${careerMeta.server} (${careerMeta.region}), chủ sở hữu Nguyễn Hữu Huy Thịnh (https://shinnei.github.io/). Cấp độ tài khoản: Lv.${profile.summonerLevel}, thời gian hoạt động: ${careerMeta.startYear}–${careerMeta.retireYear}.`,
        en: `Account ${profile.riotId} on ${careerMeta.server} (${careerMeta.region}), owned by Nguyen Huu Huy Thinh (https://shinnei.github.io/). Summoner Level: ${profile.summonerLevel}, active ${careerMeta.startYear}–${careerMeta.retireYear}.`,
        jp: `アカウント ${profile.riotId}（${careerMeta.server} / ${careerMeta.region}、オーナー：Nguyen Huu Huy Thinh https://shinnei.github.io/）。サモナーレベル Lv.${profile.summonerLevel}、活動期間 ${careerMeta.startYear}〜${careerMeta.retireYear}年。`,
      },
    },
    {
      id: 'playtime',
      keywords: [
        'gio choi', 'bao nhieu gio', 'tong thoi gian', 'thoi gian choi', 'phut', 'hours',
        'time played', 'minutes', 'days', 'playtime', 'how long', 'sach', 'books', 'phim',
        'movies', 'di bo', 'walk', 'km', 'ngoai ngu', 'languages', 'quy doi',
        'プレイ時間', '何時間', '総プレイ時間', '日数', '本', '映画',
      ],
      answer: {
        vi: `Tổng thời gian chơi của ${profile.riotId} là ${formatNumber(tp.hours, lang)} giờ (${formatNumber(tp.minutes, lang)} phút ≈ ${tp.days} ngày 24/7 liên tục). Quy đổi tương đương đọc ${formatNumber(tp.books, lang)} cuốn sách, xem ${formatNumber(tp.movies, lang)} bộ phim, đi bộ ${formatNumber(tp.kilometers, lang)} km (${tp.asiaMultiplier}× châu Á), hoặc học ${tp.languages} ngoại ngữ.`,
        en: `${profile.riotId} spent ${formatNumber(tp.hours, lang)} hours (${formatNumber(tp.minutes, lang)} minutes ≈ ${tp.days} straight 24/7 days) on League — equal to reading ${formatNumber(tp.books, lang)} books, watching ${formatNumber(tp.movies, lang)} movies, walking ${formatNumber(tp.kilometers, lang)} km (${tp.asiaMultiplier}× Asia), or learning ${tp.languages} languages.`,
        jp: `${profile.riotId} の総プレイ時間は ${formatNumber(tp.hours, lang)}時間（${formatNumber(tp.minutes, lang)}分 ≒ 連続${tp.days}日）です。本${formatNumber(tp.books, lang)}冊、映画${formatNumber(tp.movies, lang)}本、徒歩${formatNumber(tp.kilometers, lang)}km（アジア${tp.asiaMultiplier}周分）、外国語${tp.languages}カ国語に相当します。`,
      },
    },
    {
      id: 'riot-export',
      keywords: [
        'nap', 'tien', 'vnd', 'spent', 'money', 'cost', 'rp', 'tinh hoa lam', 'blue essence',
        'ban', 'toxic', 'khoa tai khoan', 'leaver', 'dang nhap', 'login', 'mo game', 'bao nhieu skin',
        '課金', 'お金', 'バン', 'ログイン', 'スキン', 'ブルーエッセンス',
      ],
      answer: {
        vi: `Theo dữ liệu Riot Privacy Export (01/2023–12/2026): ${formatNumber(rx.activeLoginDays, lang)} ngày mở game, nạp thật ${formatNumber(rx.totalVndSpent, lang)} VNĐ, tiêu ${formatNumber(rx.blueEssenceSpent, lang)} Tinh Hoa Lam, sở hữu 175 skin và ${rx.toxicBans} lần bị ban toxic.`,
        en: `From the Riot Privacy Export (Jan 2023–Dec 2026): ${formatNumber(rx.activeLoginDays, lang)} active login days, ${formatNumber(rx.totalVndSpent, lang)} VND spent, ${formatNumber(rx.blueEssenceSpent, lang)} Blue Essence spent, 175 skins owned, and ${rx.toxicBans} toxic bans.`,
        jp: `Riot公式エクスポート（2023年1月〜2026年12月）によると、ログイン日数 ${formatNumber(rx.activeLoginDays, lang)}日、課金額 ${formatNumber(rx.totalVndSpent, lang)} VND、消費ブルーエッセンス ${formatNumber(rx.blueEssenceSpent, lang)}、所持スキン175種、暴言BANは ${rx.toxicBans}回です。`,
      },
    },
    {
      id: 'peak-rank',
      keywords: [
        'rank', 'xep hang', 'cao thu', 'master', 'peak', 'cao nhat', 'flex', 'linh hoat',
        'bac rank', 'muc rank', 'elo', 'ランク', '最高ランク', 'マスター', 'フレックス',
      ],
      answer: {
        vi: `Mức rank cao nhất trọn đời của ${profile.riotId} là ${peakTier} (Master) ở chế độ Xếp Hạng Linh Hoạt (Ranked Flex).`,
        en: `${profile.riotId}'s All-Time Peak Rank is ${peakTier} in Ranked Flex.`,
        jp: `${profile.riotId} の歴代最高ランクはフレックスランクの「${peakTier}」です。`,
      },
    },
    {
      id: 'top-champions',
      keywords: [
        'tuong tu', 'main', 'top champion', 'top tuong', 'thong thao', 'mastery', 'choi nhieu nhat',
        'danh nhieu nhat', 'favorite champion', 'best champion', 'bao nhieu tuong', '175',
        '愛用', '得意', 'マスタリー', 'チャンピオン', 'チャンプ', 'メイン',
      ],
      answer: {
        vi: `${profile.riotId} đã chơi đủ ${mastery.totalChampionsPlayed}/175 tướng với tổng ${formatNumber(mastery.totalPoints, lang)} điểm thông thạo. Top 5 tướng tủ cao nhất: ${top5List}.`,
        en: `${profile.riotId} played all ${mastery.totalChampionsPlayed} champions for ${formatNumber(mastery.totalPoints, lang)} total Mastery Points. Top 5 mains: ${top5List}.`,
        jp: `全${mastery.totalChampionsPlayed}体のチャンピオンをプレイし、累計マスタリーポイントは ${formatNumber(mastery.totalPoints, lang)} Ptです。Top 5は ${top5List} です。`,
      },
    },
    {
      id: 'playstyle-dna',
      keywords: [
        'dna', 'loi choi', 'playstyle', 'class', 'vai tro', 'phap su', 'dau si', 'xa thu',
        'sat thu', 'do don', 'ho tro', 'mage', 'fighter', 'marksman', 'assassin', 'tank', 'support',
        'プレイスタイル', 'クラス', 'ロール',
      ],
      answer: {
        vi: `DNA lối chơi trên toàn bộ ${mastery.totalChampionsPlayed} tướng: ${dnaSummary}. Nổi bật nhất là Pháp Sư (42.3%) và Đấu Sĩ (36.7%).`,
        en: `Playstyle DNA across all ${mastery.totalChampionsPlayed} champions: ${dnaSummary}. Highest affinity: Mage (42.3%) and Fighter (36.7%).`,
        jp: `全${mastery.totalChampionsPlayed}体のプレイスタイルDNA：${dnaSummary}。メイジ（42.3%）とファイター（36.7%）が中心です。`,
      },
    },
    {
      id: 'aram',
      keywords: [
        'aram', 'chien than', 'thach dau aram', 'aram god', 'challenge', 'thu thach',
        'howling abyss', 'vuc gio hu', 'challenger', 'ランダムミッド', 'チャレンジ', 'アラム',
      ],
      answer: {
        vi: `${profile.riotId} đạt danh hiệu Chiến Thần ARAM / Trùm ARAM (${formatNumber(aram.authority.value, lang)} điểm, Top ${aram.authority.percentile}%). Trong ${aram.challenges.length} chỉ số ARAM có ${aram.challengerCount} Thách Đấu, ${aram.grandmasterCount} Đại Cao Thủ và ${aram.masterCount} Cao Thủ. Tổng điểm Thử Thách: ${formatNumber(challenges.totalPoints.current, lang)} điểm (${formatTier(challenges.totalPoints.level, lang)}).`,
        en: `${profile.riotId} earned ARAM God / ARAM Authority (${formatNumber(aram.authority.value, lang)} pts, Top ${aram.authority.percentile}%). Across ${aram.challenges.length} ARAM stats: ${aram.challengerCount} Challenger, ${aram.grandmasterCount} Grandmaster, and ${aram.masterCount} Master. Total Challenge Points: ${formatNumber(challenges.totalPoints.current, lang)} (${formatTier(challenges.totalPoints.level, lang)}).`,
        jp: `「ARAMの神 / ランダムミッドの支配者」（${formatNumber(aram.authority.value, lang)} Pt、上位 ${aram.authority.percentile}%）を獲得。全${aram.challenges.length}項目のうちチャレンジャー${aram.challengerCount}、グランドマスター${aram.grandmasterCount}、マスター${aram.masterCount}。総チャレンジポイントは ${formatNumber(challenges.totalPoints.current, lang)} Pt（${formatTier(challenges.totalPoints.level, lang)}）です。`,
      },
    },
    {
      id: 'penta-stealers',
      keywords: [
        'cuop penta', 'penta', 'pentakill', 'stole', 'steal', 'ks penta', 'ペンタ', '強奪', '奪った',
      ],
      answer: {
        vi: `Người cướp Penta nhiều nhất là khoawawa#4532 với 5 lần cướp Penta! Danh sách đầy đủ: ${pentaStealers}.`,
        en: `The #1 Penta thief is khoawawa#4532 with 5 stolen Pentakills! Full list: ${pentaStealers}.`,
        jp: `ペンタキルを一番奪った戦友は khoawawa#4532（5回強奪）です！リスト：${pentaStealers}。`,
      },
    },
    {
      id: 'squad',
      keywords: [
        'dong doi', 'ban be', 'chien huu', 'squad', 'duo', 'choi chung', 'friend',
        'teammate', 'nhieu tran nhat', '戦友', 'フレンド', '仲間', '一緒に',
      ],
      answer: {
        vi: `Top 6 đồng đội đánh chung nhiều nhất: ${squadSummary}. Đánh chung nhiều nhất là khoawawa#4532 (${formatNumber(squad[0].games, lang)} trận, ${squad[0].winRate}% WR).`,
        en: `Top 6 most played with squadmates: ${squadSummary}. Most games together: khoawawa#4532 (${formatNumber(squad[0].games, lang)} games, ${squad[0].winRate}% WR).`,
        jp: `最も一緒に戦った戦友Top 6：${squadSummary}。最多は khoawawa#4532（${formatNumber(squad[0].games, lang)}試合、勝率${squad[0].winRate}%）です。`,
      },
    },
    {
      id: 'esports',
      keywords: [
        'esports', 'doi tuyen', 'invictus', 'ig', 'cktg', 'worlds', 'vo dich', 'tuyen thu',
        'favorite team', 'roster', 'pro player', 'msi', 'チーム', '選手', '優勝',
      ],
      answer: {
        vi: `Đội tuyển yêu thích nhất là ${ig.favoriteTeam.name} (IG, ${ig.favoriteTeam.era} — Vô Địch CKTG 2018) với đội hình huyền thoại: IG TheShy, IG Ning (FMVP), IG Rookie, IG JackeyLove và IG Baolan.`,
        en: `Favorite esports team: ${ig.favoriteTeam.name} (IG, ${ig.favoriteTeam.era} — Worlds 2018 Champions) with the 5-man roster: IG TheShy, IG Ning (FMVP), IG Rookie, IG JackeyLove, and IG Baolan.`,
        jp: `お気に入りのチームは ${ig.favoriteTeam.name}（IG、${ig.favoriteTeam.era}・Worlds 2018 優勝）。メンバーは IG TheShy、IG Ning（決勝MVP）、IG Rookie、IG JackeyLove、IG Baolan の5名です。`,
      },
    },
    {
      id: 'final-highlight',
      keywords: [
        'highlight cuoi', 'final highlight', 'clip cuoi', 'video cuoi', 'kalista', '最後のハイライト', 'カリスタ',
      ],
      answer: {
        vi: `Chương VI "Highlight Cuối Cùng" ngay sau mục LoL Esports là pha xử lý Kalista ARAM (Quadrakill đánh chung cùng khoawawa) dài 54 giây của ${profile.riotId} trước khi giải nghệ!`,
        en: `Chapter VI ("The Final Highlight") right after LoL Esports features ${profile.riotId}'s 54-second Kalista ARAM Quadra Kill (playing alongside khoawawa)!`,
        jp: `LoL Esportsの次の第6章「最後のハイライト」には、${profile.riotId} の引退前ラストハイライト（カリスタ ARAM クアドラキル・54秒）を収録しています！`,
      },
    },
    {
      id: 'recent-matches',
      keywords: [
        'gan day', 'gan nhat', '2026', 'kda', 'ti le thang', 'winrate', 'win rate', '149',
        'chuoi thang', 'win streak', 'tran cuoi', 'final game', 'damage', 'sat thuong',
        'longest', 'dai nhat', 'carry', '直近', '勝率', '最後の試合', 'ダメージ',
      ],
      answer: {
        vi: `Trong 149 trận gần nhất (07–12/2026): ${recentStats.wins} thắng / ${recentStats.losses} thua (${recentStats.winRate}% WR), KDA trung bình ${recentStats.avgKda} (${recentStats.avgKills}/${recentStats.avgDeaths}/${recentStats.avgAssists}), chuỗi thắng dài nhất ${recentStats.longestWinStreak} trận.${fg ? ` Trận cuối cùng: ${fg.championName} (${fg.position}) KDA ${fg.kills}/${fg.deaths}/${fg.assists} (${fg.win ? 'Thắng' : 'Thua'}).` : ''}${hd ? ` Sát thương cao nhất: ${hd.championName} (${formatNumber(hd.damage, lang)} dmg).` : ''}${bc ? ` Carry KDA cao nhất: ${bc.championName} (${bc.kills}/${bc.deaths}/${bc.assists}).` : ''}${lg ? ` Trận dài nhất: ${lg.championName} (${formatDuration(lg.gameDuration, lang)}).` : ''}`,
        en: `Across the 149 most recent games (Jul–Dec 2026): ${recentStats.wins}W–${recentStats.losses}L (${recentStats.winRate}% WR), avg KDA ${recentStats.avgKda}, longest win streak ${recentStats.longestWinStreak}.${fg ? ` Final game: ${fg.championName} (${fg.position}) ${fg.kills}/${fg.deaths}/${fg.assists} (${fg.win ? 'Win' : 'Loss'}).` : ''}${hd ? ` Highest damage: ${hd.championName} (${formatNumber(hd.damage, lang)} dmg).` : ''}${bc ? ` Best KDA game: ${bc.championName} (${bc.kills}/${bc.deaths}/${bc.assists}).` : ''}${lg ? ` Longest game: ${lg.championName} (${formatDuration(lg.gameDuration, lang)}).` : ''}`,
        jp: `直近149試合（2026年7〜12月）：${recentStats.wins}勝${recentStats.losses}敗（勝率${recentStats.winRate}%）、平均KDA ${recentStats.avgKda}、最長連勝 ${recentStats.longestWinStreak}連勝。${fg ? `最後の試合は ${fg.championName}（${fg.kills}/${fg.deaths}/${fg.assists}、${fg.win ? '勝利' : '敗北'}）。` : ''}${hd ? `最大ダメージは ${hd.championName}（${formatNumber(hd.damage, lang)}）。` : ''}${lg ? `最長試合は ${lg.championName}（${formatDuration(lg.gameDuration, lang)}）。` : ''}`,
      },
    },
    {
      id: 'greeting',
      isGreeting: true,
      keywords: [
        'hello', 'hi', 'hey', 'xin chao', 'chao ban', 'chao', 'alo', 'ban la ai', 'who are you',
        'help', 'giup', 'thinhbot', 'こんにちは', 'はじめまして', 'ヘルプ',
      ],
      answer: {
        vi: 'Chào bạn! Mình là ThinhBot — trợ lý trang hồ sơ LoL của Nguyễn Hữu Huy Thịnh (nvnhn#nvnhn). Bạn cứ hỏi về giờ chơi, rank, tướng tủ, ARAM, hội đồng đội, IG Esports hoặc thông tin liên hệ nhé!',
        en: "Hi! I'm ThinhBot — the assistant for Nguyen Huu Huy Thinh's (nvnhn#nvnhn) LoL archive. Ask me about playtime, peak rank, mains, ARAM, squadmates, IG Esports, or contact links!",
        jp: 'こんにちは！Nguyen Huu Huy Thinh（nvnhn#nvnhn）のLoLアーカイブ案内役、ThinhBotです。プレイ時間、ランク、愛用チャンプ、ARAM、戦友、IG Esports、連絡先など何でも聞いてくださいね！',
      },
    },
  ];
}

function matchSpecificEntity(normQ, rawQ, lang) {
  const { mastery, recentStats } = careerData;

  // 1. Top 12 Champion + Pro Tip lookup
  const champAliases = {
    Ezreal: ['ezreal', 'ez', 'エズリアル'],
    Renekton: ['renekton', 'renek', 'レネクトン'],
    Jayce: ['jayce', 'ジェイス'],
    Jax: ['jax', 'ジャックス'],
    Jhin: ['jhin', 'ジン'],
    Aatrox: ['aatrox', 'エイトロックス'],
    Kaisa: ['kaisa', "kai'sa", 'カイサ', 'カイ＝サ'],
    LeeSin: ['lee sin', 'leesin', 'リーシン', 'リー・シン'],
    Lucian: ['lucian', 'ルシアン'],
    Thresh: ['thresh', 'スレッシュ'],
    Yasuo: ['yasuo', 'ヤスオ'],
    Viktor: ['viktor', 'ビクター'],
  };

  for (let idx = 0; idx < mastery.topChampions.length; idx += 1) {
    const c = mastery.topChampions[idx];
    const aliases = champAliases[c.id] || [c.name.toLowerCase()];
    const matched = aliases.some((alias) => {
      if (/^[a-z0-9']+$/.test(alias) && alias.length <= 3) {
        return new RegExp(`\\b${alias}\\b`).test(normQ);
      }
      return normQ.includes(alias) || rawQ.includes(alias);
    });

    if (matched) {
      const tip = personalNotes.championTips?.[c.name]?.[lang] || '';
      const skin =
        lang === 'vi'
          ? c.iconicSkinNameVi || c.iconicSkinName
          : lang === 'jp'
            ? CHAMPION_L10N[c.id]?.skinJa || c.iconicSkinName
            : c.iconicSkinName;

      const text = {
        vi: `${c.name} đứng #${idx + 1} tướng tủ của nvnhn#nvnhn: ${formatNumber(c.points, lang)} điểm thông thạo (Thông Thạo Lv.${c.level}), skin đại diện: ${skin}.${tip ? ` Mẹo chơi: ${tip}` : ''}`,
        en: `${c.name} is #${idx + 1} all-time for nvnhn#nvnhn: ${formatNumber(c.points, lang)} Mastery Points (Mastery Lv.${c.level}), signature skin: ${skin}.${tip ? ` Pro Tip: ${tip}` : ''}`,
        jp: `${c.name} は歴代 #${idx + 1} の愛用チャンピオンです：マスタリー ${formatNumber(c.points, lang)} Pt（Lv.${c.level}）、代表スキン「${skin}」。${tip ? `コツ：${tip}` : ''}`,
      }[lang];

      return { text, grounded: true };
    }
  }

  // 2. Squadmate lookup
  for (let idx = 0; idx < personalNotes.squadAllTime.length; idx += 1) {
    const s = personalNotes.squadAllTime[idx];
    const key = normalizeText(s.gameName);
    if (normQ.includes(key)) {
      const text = {
        vi: `${s.gameName}#${s.tagLine} đứng #${idx + 1} trong hội đồng đội: chơi chung ${formatNumber(s.games, lang)} trận, tỉ lệ thắng ${s.winRate}%${s.pentasStolen > 0 ? `, và đã cướp ${s.pentasStolen} cú Penta!` : ', chưa cướp cú Penta nào.'}`,
        en: `${s.gameName}#${s.tagLine} is #${idx + 1} squadmate: ${formatNumber(s.games, lang)} games together, ${s.winRate}% WR${s.pentasStolen > 0 ? `, and stole ${s.pentasStolen} Pentakill(s)!` : ', 0 Pentas stolen.'}`,
        jp: `${s.gameName}#${s.tagLine} は戦友 #${idx + 1}：一緒に ${formatNumber(s.games, lang)}試合（勝率 ${s.winRate}%）、ペンタ強奪は ${s.pentasStolen}回です。`,
      }[lang];
      return { text, grounded: true };
    }
  }

  // 3. IG Esports player lookup
  for (const p of personalNotes.esports.rosterPlayers) {
    const key = normalizeText(p.name);
    if (normQ.includes(key)) {
      const champs = p.signatureChamps.map((c) => c.name).join(', ');
      const moment = p.moment[lang] || p.moment.en;
      const text = {
        vi: `${p.ign} (${p.realName}) — vị trí ${p.role} của Invictus Gaming (Vô Địch CKTG 2018). Tướng thương hiệu: ${champs}. Highlight trên web: ${moment}.`,
        en: `${p.ign} (${p.realName}) — ${p.role} for Invictus Gaming (Worlds 2018 Champions). Signature champions: ${champs}. Featured highlight: ${moment}.`,
        jp: `${p.ign}（${p.realName}）— Invictus Gaming（Worlds 2018 優勝）の ${p.role}。代表チャンピオン：${champs}。収録ハイライト：${moment}。`,
      }[lang];
      return { text, grounded: true };
    }
  }

  // 4. Recent Final Game Lulu lookup
  const fg = recentStats?.highlights?.finalGame;
  if (fg && (normQ.includes('lulu') || rawQ.includes('ルル'))) {
    const text = {
      vi: `Lulu là vị tướng ở trận đấu cuối cùng năm 2026 (TOP, KDA ${fg.kills}/${fg.deaths}/${fg.assists} — ${fg.win ? 'Thắng' : 'Thua'}). Điểm thông thạo trọn đời của Lulu không nằm trong Top 12 nên không có số chi tiết.`,
      en: `Lulu was played in the Final Game in 2026 (TOP, ${fg.kills}/${fg.deaths}/${fg.assists} — ${fg.win ? 'Win' : 'Loss'}). All-time mastery points for Lulu aren't in the stored Top 12.`,
      jp: `ルルは2026年の最後の試合（TOP、${fg.kills}/${fg.deaths}/${fg.assists}・${fg.win ? '勝利' : '敗北'}）のチャンピオンです。通算マスタリーはTop12外のため詳細記録はありません。`,
    }[lang];
    return { text, grounded: true };
  }

  return null;
}

export function askArchiveAssistant(rawQuestion, lang = 'vi') {
  const safeLang = ['vi', 'en', 'jp'].includes(lang) ? lang : 'vi';
  const rawQ = String(rawQuestion || '').trim();
  const normQ = normalizeText(rawQ);

  if (!normQ) {
    return { text: UNKNOWN_RESPONSES[safeLang], grounded: false };
  }

  // Guardrail 1: Truly private sensitive info (passwords, phone, home address, ID card)
  // Note: General contact / owner / portfolio / github queries are answered with public Portfolio & GitHub!
  const sensitiveTerms = [
    'sdt', 'so dien thoai', 'phone number', 'dia chi nha', 'home address', 'mat khau',
    'password', 'api key', 'cccd', 'cmnd', 'luong', 'salary', 'nguoi yeu', 'girlfriend',
    'boyfriend', 'ngay sinh', 'birthday', '電話番号', '住所', 'パスワード',
  ];
  if (sensitiveTerms.some((term) => normQ.includes(term) || rawQ.includes(term))) {
    return { text: PRIVATE_REFUSAL_RESPONSES[safeLang], grounded: false };
  }

  // Guardrail 2: Historical year queries (2016–2025) outside IG / Riot Export / career span
  const yearMatch = normQ.match(/\b(201[6-9]|202[0-5])\b/);
  const isIgContext =
    /\b(ig|invictus|theshy|ning|rookie|jackeylove|baolan|worlds|cktg|msi|esports|g2|kt|fnc|fnatic|caps)\b/.test(normQ) ||
    /選手|チーム|優勝/.test(rawQ);
  const isCareerSpan = /(2016\s*[-–]\s*2026|bao nhieu nam|tu nam nao|den nam nao|nghi game|giai nghe|retire|how many years|何年間|いつから|引退)/.test(
    `${normQ} ${rawQ}`
  );
  const isExportContext = /(nap|tien|vnd|skin|ban|toxic|login|tinh hoa|spent|課金|バン)/.test(`${normQ} ${rawQ}`);

  if (yearMatch && !isIgContext && !isCareerSpan && !isExportContext) {
    return { text: YEAR_LIMIT_RESPONSES[safeLang], grounded: false };
  }

  // Step 3: Exact Entity lookup (Top 12 champs, 6 squadmates, 5 IG players)
  const entityHit = matchSpecificEntity(normQ, rawQ, safeLang);
  if (entityHit) {
    return entityHit;
  }

  // Guardrail 3: Out-of-scope champions / players not in archive
  const otherEntities = [
    'zed', 'ahri', 'teemo', 'lux', 'vayne', 'darius', 'garen', 'katarina', 'yone', 'sylas',
    'viego', 'jinx', 'caitlyn', 'ashe', 'morgana', 'blitzcrank', 'pyke', 'kassadin', 'master yi',
    'faker', 't1', 'gen g', 'geng', 'chovy', 'ruler', 'zeus', 'keria', 'oner', 'gumayusi',
  ];
  if (otherEntities.some((name) => new RegExp(`\\b${name}\\b`).test(normQ))) {
    return { text: UNKNOWN_RESPONSES[safeLang], grounded: false };
  }

  // Step 4: Exact phrase / word-boundary weighted scoring (no broken substring false positives!)
  const chunks = buildKnowledgeChunks(safeLang);
  let bestTopic = null;
  let bestTopicScore = 0;
  let greetingMatch = null;

  for (const chunk of chunks) {
    let score = 0;
    for (const kw of chunk.keywords) {
      const isCjk = /[\u3040-\u30ff\u4e00-\u9faf]/.test(kw);
      if (isCjk) {
        if (rawQ.includes(kw)) {
          score += kw.length >= 3 ? 3.2 : 2.2;
        }
      } else if (kw.includes(' ')) {
        if (normQ.includes(kw)) {
          score += 3.5;
        }
      } else {
        const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        if (new RegExp(`\\b${escaped}\\b`).test(normQ)) {
          score += kw.length >= 4 ? 2.5 : 2.0;
        }
      }
    }

    if (chunk.isGreeting) {
      if (score >= 2.0) greetingMatch = chunk;
    } else if (score > bestTopicScore) {
      bestTopicScore = score;
      bestTopic = chunk;
    }
  }

  if (bestTopic && bestTopicScore >= 2.0) {
    return {
      text: bestTopic.answer[safeLang] || bestTopic.answer.en,
      grounded: true,
    };
  }

  if (greetingMatch) {
    return {
      text: greetingMatch.answer[safeLang] || greetingMatch.answer.en,
      grounded: true,
    };
  }

  return { text: UNKNOWN_RESPONSES[safeLang], grounded: false };
}

// Async wrapper: uses VITE_CHAT_API_URL (GitHub Pages -> Vercel API) or same-origin /api/thinhbot
// (works automatically on both `npm run dev` and Vercel deployments!), with instant grounded local fallback.
export async function askThinhBot(rawQuestion, lang = 'vi', history = []) {
  const isGitHubPages =
    typeof window !== 'undefined' && window.location.hostname.endsWith('github.io');
  const apiUrl =
    import.meta.env?.VITE_CHAT_API_URL ||
    (import.meta.env?.DEV || !isGitHubPages ? '/api/thinhbot' : '');
  if (apiUrl) {
    try {
      const resp = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: String(rawQuestion || '').trim().slice(0, 300),
          lang,
          history: Array.isArray(history) ? history.slice(-4) : [],
        }),
      });
      if (resp.ok) {
        const data = await resp.json();
        if (data?.reply) {
          return { text: data.reply, grounded: true };
        }
      }
    } catch {
      // Fall back cleanly to local grounded engine
    }
  }
  return askArchiveAssistant(rawQuestion, lang);
}
