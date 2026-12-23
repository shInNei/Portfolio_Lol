const BASE = import.meta.env.BASE_URL || './';

// Bạn có thể tự do chỉnh sửa file này để cập nhật Peak Rank,
// đồng đội, đội tuyển / tuyển thủ yêu thích, hoặc lời tạm biệt!
export const personalNotes = {
  // Tổng thời gian chơi (wol.gg — 23/12/2026)
  timePlayed: {
    minutes: 496555,
    hours: 8275,
    days: 344,
    books: 1034,
    movies: 4137,
    kilometers: 33103,
    showers: 49655,
    languages: 7,
    asiaMultiplier: 4.1,
  },
  // Số liệu thật từ Riot Account Export (01/2023 – 12/2026)
  riotExport: {
    activeLoginDays: 1335,
    totalVndSpent: 575000,
    blueEssenceSpent: 901550,
    toxicBans: 0,
  },
  // Mức Rank cao nhất cả sự nghiệp
  peakRank: {
    tier: 'MASTER',
    rank: '',
    lp: '',
    season: 'All-Time',
    queue: 'Ranked Flex',
  },
  careerTitle: {
    vi: 'Một Thập Kỷ Trên Đấu Trường Công Lý',
    en: 'A Decade on Summoner’s Rift',
  },
  farewellHeadline: {
    vi: 'Cảm ơn vì 10 năm đáng nhớ.',
    en: 'Thank you for 10 unforgettable years.',
  },
  farewellSub: {
    vi: 'Hẹn gặp lại một ngày không xa — GG WP.',
    en: 'See you again someday — GG WP.',
  },
  // Đồng đội đánh chung nhiều nhất (từ YearIn.LoL)
  squadAllTime: [
    {
      gameName: 'khoawawa',
      tagLine: '4532',
      games: 1767,
      winRate: 54.4,
      pentasStolen: 5,
      championIcon: 'https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Sona.png',
    },
    {
      gameName: 'Remonn',
      tagLine: 'n9hq',
      games: 1121,
      winRate: 58.8,
      pentasStolen: 1,
      championIcon: 'https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Aphelios.png',
    },
    {
      gameName: 'Vitlee',
      tagLine: 'duck',
      games: 1079,
      winRate: 58.3,
      pentasStolen: 0,
      championIcon: 'https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/JarvanIV.png',
    },
    {
      gameName: 'varlungtung',
      tagLine: 'vn2',
      games: 435,
      winRate: 55.4,
      pentasStolen: 1,
      championIcon: 'https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Ryze.png',
    },
    {
      gameName: 'Bennn',
      tagLine: 'Nhan',
      games: 123,
      winRate: 56.1,
      pentasStolen: 0,
      championIcon: 'https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Teemo.png',
    },
    {
      gameName: 'semaicho000',
      tagLine: '9960',
      games: 85,
      winRate: 58.8,
      pentasStolen: 0,
      championIcon: 'https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Jhin.png',
    },
    {
      gameName: 'Đau Như NYC',
      tagLine: 'LIDAP',
      games: 40,
      winRate: 55.0,
      pentasStolen: 0,
      championIcon: 'https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Ahri.png',
    },
    {
      gameName: 'NoSiroNoLife',
      tagLine: 'vn2',
      games: 31,
      winRate: 61.3,
      pentasStolen: 0,
      championIcon: 'https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Yasuo.png',
    },
    {
      gameName: 'NOTE',
      tagLine: 'HRG2',
      games: 30,
      winRate: 73.3,
      pentasStolen: 0,
      championIcon: 'https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Thresh.png',
    },
    {
      gameName: 'ohayo kitty',
      tagLine: '2105',
      games: 11,
      winRate: 72.7,
      pentasStolen: 0,
      championIcon: 'https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Nautilus.png',
    },
  ],
  // Đội tuyển & Tuyển thủ LoL Esports yêu thích
  esports: {
    favoriteTeam: {
      id: 'ig',
      shortName: 'iG',
      name: 'Invictus Gaming',
      era: '2018 – 2019',
      logo: `${BASE}esports/ig.png`,
      logoClass: 'invert drop-shadow-[0_0_18px_rgba(255,255,255,0.45)]',
      trophyVi: 'Vô Địch CKTG 2018',
      trophyEn: 'Worlds 2018 Champions',
      roster: ['TheShy', 'Ning', 'Rookie', 'JackeyLove', 'Baolan'],
      bgSplash: `${BASE}esports/ig-worlds-2018.jpg`,
      skinLabel: 'Invictus Gaming • Worlds 2018 Trophy Lift',
      radial: 'radial-gradient(ellipse_at_top,rgba(251,191,36,0.16),transparent_60%)',
    },
    favoritePlayer: {
      id: 'theshy',
      name: 'TheShy',
      realName: 'Kang Seung-lok',
      role: 'TOP',
      portrait: `${BASE}esports/theshy.png`,
      honors: ['Worlds 2018 Champion', 'iG • WBG'],
      clipTag: 'Aatrox 1v4',
      momentVi: 'TheShy — Aatrox 1v4 hủy diệt G2 (CKTG 2018)',
      momentEn: 'TheShy — Legendary Aatrox 1v4 vs G2 (Worlds 2018)',
      bgSplash: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Fiora_31.jpg',
      skinLabel: 'iG Fiora (Worlds 2018)',
      videoId: 'iz1pJvR1nfU',
      accentBorder: 'border-slate-200/60',
      accentText: 'text-white',
      radial: 'radial-gradient(ellipse_at_top,rgba(226,232,240,0.2),transparent_60%)',
    },
  },
  championTips: {
    Ezreal: {
      vi: 'Xen đánh thường giữa mỗi Q để giữ 5 stack Nội Tại; dùng R + Flash đổi góc bắn bất ngờ khi giao tranh.',
      en: 'Weave autos between every Q to keep 5 passive stacks; use R + Flash to reposition mid-cast.',
    },
    Renekton: {
      vi: 'Hủy hoạt ảnh W cường hóa bằng R hoặc Tiamat để dồn sát thương tức thì; giữ W nộ để phá giáp ảo.',
      en: 'Cancel empowered W animation with R or Tiamat for instant burst, and save Fury W to shatter shields.',
    },
    Jayce: {
      vi: 'Luôn bắn Q trước rồi đặt E sát người (Q → E) để đối thủ gần như không kịp né cầu sấm.',
      en: 'Fire Q before dropping E right on yourself (Q → E) so enemies have almost zero time to dodge.',
    },
    Jax: {
      vi: 'Dùng W ngắt đòn đánh thường để trao đổi nhanh; căn thời gian kích hoạt lại E ngay lúc Q nhảy vào mục tiêu.',
      en: 'Use W as an instant auto-reset for quick trades, and time E reactivation right as you Q in.',
    },
    Jhin: {
      vi: 'Bật Q nảy qua 3 lính sắp chết vào tướng địch để cấu rỉa cực đau; giữ viên đạn thứ 4 để gây áp lực kết liễu.',
      en: 'Bounce Q through 3 dying minions onto enemies for huge poke; hold your 4th shot for execute pressure.',
    },
    Aatrox: {
      vi: 'Kết hợp E trong lúc vung Q để căn rìa ngọt chuẩn xác, và tạo đột biến tuyến sau bằng Q3 + Flash.',
      en: 'Use E mid-swing to guarantee Q sweetspots, and catch backline carries off-guard with Q3 + Flash.',
    },
    "Kai'Sa": {
      vi: 'Cô lập mục tiêu để toàn bộ tên lửa Q dồn lên 1 người; dùng W + Flash giấu hướng bắn kích nổ Điện Tích.',
      en: 'Isolate targets so every Q missile hits one champ; hide Plasma burst angles with W + Flash.',
    },
    'Lee Sin': {
      vi: 'R + Flash nhanh và khó phản ứng hơn hẳn Flash + R — luôn ấn R trước rồi mới Tốc Biến chỉnh góc đá.',
      en: 'R + Flash gives enemies far less reaction time than Flash + R — always buffer kick before flashing.',
    },
    Lucian: {
      vi: 'Bắn đủ 2 viên Nội Tại sau mỗi kỹ năng (E → AA → Q → AA → W → AA) để hồi chiêu E liên tục.',
      en: 'Always weave passive double-shots between spells (E → AA → Q → AA → W → AA) to reset E nonstop.',
    },
    Thresh: {
      vi: 'Hướng mặt một bên nhưng kéo Q sang hướng khác để đánh lừa; ném W lồng đèn trước rồi Q2 kéo đồng đội bay theo.',
      en: 'Face one way and hook another to disguise Q; drop W lantern early so your ally rides in on Q2.',
    },
    Yasuo: {
      vi: 'Luyện combo E + Q3 + Flash (Beyblade) và E + Q + R (Airblade) để thêm sát thương Q và giữ sẵn 1 cộng dồn lốc.',
      en: 'Use E + Q3 + Flash (Beyblade) and E + Q + R (Airblade) for guaranteed knockups and extra Q burst.',
    },
    Viktor: {
      vi: 'Luôn nâng cấp E Tia Chết Chóc đầu tiên để dọn lính 1 chiêu; đặt W Trường Trọng Lực chặn góc lao vào.',
      en: 'Always evolve E first for 1-spell waveclear, and drop W defensively on divers or tight choke points.',
    },
  },
  championNotes: {},
};
