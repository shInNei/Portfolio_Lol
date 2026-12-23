import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');

async function loadEnv() {
  const envPath = path.join(ROOT_DIR, '.env');
  const raw = await fs.readFile(envPath, 'utf8');
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const QUEUE_NAMES = {
  400: 'Normal Draft',
  420: 'Ranked Solo/Duo',
  430: 'Normal Blind',
  440: 'Ranked Flex',
  450: 'ARAM',
  480: 'Swiftplay',
  490: 'Quickplay',
  700: 'Clash',
  720: 'ARAM Clash',
  900: 'ARURF',
  1020: 'One for All',
  1300: 'Nexus Blitz',
  1400: 'Ultimate Spellbook',
  1700: 'Arena',
  1710: 'Arena',
  1900: 'URF',
  2400: 'ARAM: Mayhem',
};

function getQueueName(queueId) {
  return QUEUE_NAMES[queueId] || `Mode #${queueId}`;
}

async function fetchJson(url, apiKey = null, retries = 5) {
  const headers = apiKey ? { 'X-Riot-Token': apiKey } : {};
  for (let attempt = 1; attempt <= retries; attempt++) {
    const res = await fetch(url, { headers });
    if (res.status === 429) {
      const retryAfter = Number(res.headers.get('Retry-After') || 10);
      console.log(`  Rate limited (429). Waiting ${retryAfter + 1}s...`);
      await sleep((retryAfter + 1) * 1000);
      continue;
    }
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(`HTTP ${res.status} for ${url}: ${text.slice(0, 200)}`);
    }
    return res.json();
  }
  throw new Error(`Failed after ${retries} retries: ${url}`);
}

async function fetchIconicSkins(ddragonVersion, champIds) {
  const preferredKeywords = [
    'Pulsefire', 'Battle Academia', 'PROJECT', 'Spirit Blossom', 'Dark Cosmic',
    'High Noon', 'Arcane', 'Star Guardian', 'Blood Moon', 'Winterblessed',
    'Empyrean', 'Soul Fighter', 'Dawnbringer', 'Nightbringer', 'Heavenscale',
    'Lunar', 'Coven', 'God', 'Mecha', 'Storm Dragon', 'Freljord', 'Frozen',
  ];
  const results = {};
  for (const id of champIds) {
    try {
      const detail = await fetchJson(
        `https://ddragon.leagueoflegends.com/cdn/${ddragonVersion}/data/en_US/champion/${id}.json`
      );
      const skins = (detail.data[id]?.skins || []).filter(
        (s) => s.num > 0 && !s.name.includes('(') && !s.name.includes('Chroma')
      );
      let chosen = null;
      // Prefer iconic non-chroma skins and verify splash URL returns 200
      const prioritized = [
        ...skins.filter((s) => preferredKeywords.some((kw) => s.name.includes(kw))),
        ...skins.reverse(),
      ];
      for (const cand of prioritized) {
        const url = `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${id}_${cand.num}.jpg`;
        const head = await fetch(url, { method: 'HEAD' }).catch(() => null);
        if (head && head.ok) {
          chosen = { ...cand, splashUrl: url };
          break;
        }
      }
      if (!chosen) {
        chosen = {
          num: 0,
          name: id,
          splashUrl: `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${id}_0.jpg`,
        };
      }
      results[id] = {
        championId: id,
        skinNum: chosen.num,
        skinName: chosen.name === 'default' ? id : chosen.name,
        splashUrl: chosen.splashUrl,
        allSkinsCount: skins.length,
      };
    } catch {
      results[id] = {
        championId: id,
        skinNum: 0,
        skinName: id,
        splashUrl: `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${id}_0.jpg`,
        allSkinsCount: 1,
      };
    }
  }
  return results;
}

async function main() {
  await loadEnv();

  const apiKey = process.env.RIOT_API_KEY;
  const gameName = process.env.RIOT_GAME_NAME;
  const tagLine = process.env.RIOT_TAG_LINE;
  const platform = (process.env.RIOT_PLATFORM || 'vn2').toLowerCase();
  const matchRegion = (process.env.RIOT_MATCH_REGION || 'sea').toLowerCase();
  const accountRegion = (process.env.RIOT_ACCOUNT_REGION || 'asia').toLowerCase();
  const startYear = process.env.CAREER_START_YEAR || '2016';

  if (!apiKey || !gameName || !tagLine) {
    throw new Error('Missing RIOT_API_KEY, RIOT_GAME_NAME, or RIOT_TAG_LINE in .env');
  }

  console.log(`\nFetching Data Dragon metadata...`);
  const versions = await fetchJson('https://ddragon.leagueoflegends.com/api/versions.json');
  const ddragonVersion = versions[0];
  console.log(`  Data Dragon version: ${ddragonVersion}`);

  const champData = await fetchJson(
    `https://ddragon.leagueoflegends.com/cdn/${ddragonVersion}/data/en_US/champion.json`
  );
  const champByKey = {};
  for (const champ of Object.values(champData.data)) {
    champByKey[Number(champ.key)] = {
      id: champ.id,
      key: Number(champ.key),
      name: champ.name,
      title: champ.title,
      tags: champ.tags,
      iconUrl: `https://ddragon.leagueoflegends.com/cdn/${ddragonVersion}/img/champion/${champ.id}.png`,
      splashUrl: `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${champ.id}_0.jpg`,
      loadingUrl: `https://ddragon.leagueoflegends.com/cdn/img/champion/loading/${champ.id}_0.jpg`,
    };
  }

  console.log(`\n1. Fetching Riot Account for ${gameName}#${tagLine}...`);
  const account = await fetchJson(
    `https://${accountRegion}.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}`,
    apiKey
  );
  const puuid = account.puuid;
  console.log(`  Found account: ${account.gameName}#${account.tagLine}`);

  console.log(`2. Fetching Summoner profile on ${platform.toUpperCase()}...`);
  const summoner = await fetchJson(
    `https://${platform}.api.riotgames.com/lol/summoner/v4/summoners/by-puuid/${puuid}`,
    apiKey
  );
  console.log(`  Level: ${summoner.summonerLevel}, Icon: ${summoner.profileIconId}`);

  console.log(`3. Fetching Ranked entries...`);
  let rankedEntries = [];
  try {
    rankedEntries = await fetchJson(
      `https://${platform}.api.riotgames.com/lol/league/v4/entries/by-puuid/${puuid}`,
      apiKey
    );
  } catch (err) {
    if (summoner.id) {
      rankedEntries = await fetchJson(
        `https://${platform}.api.riotgames.com/lol/league/v4/entries/by-summoner/${summoner.id}`,
        apiKey
      );
    } else {
      console.warn(`  Warning: Could not fetch ranked entries: ${err.message}`);
    }
  }
  console.log(`  Ranked queues found: ${rankedEntries.length}`);

  console.log(`4. Fetching all-time Champion Mastery...`);
  const [masteries, totalMasteryScore] = await Promise.all([
    fetchJson(
      `https://${platform}.api.riotgames.com/lol/champion-mastery/v4/champion-masteries/by-puuid/${puuid}`,
      apiKey
    ),
    fetchJson(
      `https://${platform}.api.riotgames.com/lol/champion-mastery/v4/scores/by-puuid/${puuid}`,
      apiKey
    ),
  ]);
  console.log(`  Champions with mastery: ${masteries.length}, Total Mastery Score: ${totalMasteryScore}`);

  console.log(`5. Fetching Lifetime Challenges & ARAM God data...`);
  let challengesSummary = null;
  try {
    const [playerChallenges, cdragonEn, cdragonVi] = await Promise.all([
      fetchJson(
        `https://${platform}.api.riotgames.com/lol/challenges/v1/player-data/${puuid}`,
        apiKey
      ),
      fetchJson(
        'https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/challenges.json'
      ).catch(() => null),
      fetchJson(
        'https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/vi_vn/v1/challenges.json'
      ).catch(() => null),
    ]);

    const enMap = cdragonEn?.challenges || {};
    const viMap = cdragonVi?.challenges || {};

    const levelWeight = {
      CHALLENGER: 9,
      GRANDMASTER: 8,
      MASTER: 7,
      DIAMOND: 6,
      PLATINUM: 5,
      GOLD: 4,
      SILVER: 3,
      BRONZE: 2,
      IRON: 1,
      NONE: 0,
    };

    const enrichChallenge = (c) => {
      const en = enMap[String(c.challengeId)];
      const vi = viMap[String(c.challengeId)];
      return {
        id: c.challengeId,
        nameEn: en?.name || `Challenge #${c.challengeId}`,
        nameVi: vi?.name || en?.name || `Thử thách #${c.challengeId}`,
        descEn: en?.shortDescription || en?.description || '',
        descVi: vi?.shortDescription || vi?.description || en?.shortDescription || '',
        level: c.level,
        value: c.value,
        percentile: c.percentile != null ? Number((c.percentile * 100).toFixed(2)) : null,
        achievedTime: c.achievedTime || null,
        rankWeight: levelWeight[c.level] || 0,
      };
    };

    const allEnriched = (playerChallenges.challenges || [])
      .filter((c) => c.value > 0 && (enMap[String(c.challengeId)] || viMap[String(c.challengeId)]))
      .map(enrichChallenge);

    // ARAM Authority (101000) & all ARAM challenges (101xxx)
    const aramAuthority = allEnriched.find((c) => c.id === 101000) || null;
    const aramList = allEnriched
      .filter((c) => c.id >= 101100 && c.id < 102000)
      .sort((a, b) => b.rankWeight - a.rankWeight || (a.percentile ?? 99) - (b.percentile ?? 99));

    const topLifetimeChallenges = allEnriched
      .filter((c) => c.id >= 100000 && c.rankWeight >= 7 && !(c.id >= 101000 && c.id < 102000))
      .sort((a, b) => b.rankWeight - a.rankWeight || (a.percentile ?? 99) - (b.percentile ?? 99))
      .slice(0, 12);

    challengesSummary = {
      totalPoints: playerChallenges.totalPoints || null,
      categoryPoints: playerChallenges.categoryPoints || null,
      preferences: playerChallenges.preferences || null,
      aramGod: {
        authority: aramAuthority,
        isAramGod: aramAuthority ? aramAuthority.rankWeight >= 7 : false,
        challengerCount: aramList.filter((c) => c.level === 'CHALLENGER').length,
        grandmasterCount: aramList.filter((c) => c.level === 'GRANDMASTER').length,
        masterCount: aramList.filter((c) => c.level === 'MASTER').length,
        challenges: aramList,
      },
      topLifetimeChallenges,
    };
    console.log(
      `  Challenges loaded! Total: ${challengesSummary.totalPoints?.current} (${challengesSummary.totalPoints?.level}), ARAM challenges: ${aramList.length}, ARAM God: ${challengesSummary.aramGod.isAramGod}`
    );
  } catch (err) {
    console.warn(`  Warning: Challenges fetch failed (${err.message})`);
  }

  console.log(`6. Fetching iconic skin splashes from Data Dragon...`);
  const topMasteryIds = masteries
    .slice(0, 8)
    .map((m) => champByKey[m.championId]?.id)
    .filter(Boolean);
  const extraIconicIds = ['Ashe', 'Lissandra', 'Yasuo', 'Jhin', 'Thresh', 'LeeSin', 'Ahri', 'Viktor'];
  const uniqueSkinIds = [...new Set([...topMasteryIds, ...extraIconicIds])];
  const iconicSkins = await fetchIconicSkins(ddragonVersion, uniqueSkinIds);
  console.log(`  Loaded ${Object.keys(iconicSkins).length} verified iconic skin splashes.`);

  console.log(`7. Paginating ALL available match IDs from ${matchRegion.toUpperCase()}...`);
  const matchIds = [];
  for (let start = 0; start < 500; start += 100) {
    const batch = await fetchJson(
      `https://${matchRegion}.api.riotgames.com/lol/match/v5/matches/by-puuid/${puuid}/ids?start=${start}&count=100`,
      apiKey
    );
    if (!Array.isArray(batch) || batch.length === 0) break;
    matchIds.push(...batch);
    if (batch.length < 100) break;
  }
  console.log(`  Found ${matchIds.length} total match IDs in Riot Match-V5 history.`);

  // Fetch all available matches (respecting Riot's 100 req / 2 min rate limit automatically)
  const rawMatches = [];
  for (let i = 0; i < matchIds.length; i++) {
    const id = matchIds[i];
    try {
      const m = await fetchJson(
        `https://${matchRegion}.api.riotgames.com/lol/match/v5/matches/${id}`,
        apiKey
      );
      rawMatches.push(m);
    } catch (err) {
      console.warn(`  Skipped match ${id}: ${err.message}`);
    }
    if ((i + 1) % 20 === 0 || i === matchIds.length - 1) {
      console.log(`  Fetched ${i + 1}/${matchIds.length} matches...`);
    }
    await sleep(160);
  }

  const validMatches = rawMatches.filter((m) => m?.info?.gameDuration >= 240);

  // Process masteries
  const totalMasteryPoints = masteries.reduce((sum, m) => sum + m.championPoints, 0);
  const classCounts = {};
  const enrichedMasteries = masteries.map((m) => {
    const meta = champByKey[m.championId] || {
      id: `Champ${m.championId}`,
      name: `Champion #${m.championId}`,
      title: '',
      tags: [],
      iconUrl: '',
      splashUrl: '',
      loadingUrl: '',
    };
    for (const tag of meta.tags) {
      classCounts[tag] = (classCounts[tag] || 0) + m.championPoints;
    }
    return {
      championId: m.championId,
      id: meta.id,
      name: meta.name,
      title: meta.title,
      tags: meta.tags,
      level: m.championLevel,
      points: m.championPoints,
      lastPlayTime: m.lastPlayTime,
      iconUrl: meta.iconUrl,
      splashUrl: meta.splashUrl,
      iconicSkinSplash: iconicSkins[meta.id]?.splashUrl || meta.splashUrl,
      iconicSkinName: iconicSkins[meta.id]?.skinName || meta.name,
      loadingUrl: meta.loadingUrl,
    };
  });

  const classDistribution = Object.entries(classCounts)
    .map(([roleClass, points]) => ({
      name: roleClass,
      points,
      percent: totalMasteryPoints > 0 ? Math.round((points / totalMasteryPoints) * 1000) / 10 : 0,
    }))
    .sort((a, b) => b.points - a.points);

  // Process matches
  let wins = 0;
  let losses = 0;
  let totalKills = 0;
  let totalDeaths = 0;
  let totalAssists = 0;
  let totalDamage = 0;
  let totalGold = 0;
  let totalCS = 0;
  let totalVision = 0;
  let totalWardsPlaced = 0;
  let totalDurationSec = 0;
  let totalTimeDeadSec = 0;
  let totalEnemyMissingPings = 0;
  let totalDoubleKills = 0;
  let totalTripleKills = 0;
  let totalQuadraKills = 0;
  let totalPentaKills = 0;
  let firstBloods = 0;

  const queueCounts = {};
  const laneCounts = {};
  const hourBuckets = Array(24).fill(0);
  const dayBuckets = Array(7).fill(0);
  const recentChampStats = {};
  const duoMap = {};
  const matchSummaries = [];

  let longestWinStreak = 0;
  let longestLossStreak = 0;
  let curWin = 0;
  let curLoss = 0;

  const chronoMatches = [...validMatches].sort(
    (a, b) => (a.info.gameCreation || 0) - (b.info.gameCreation || 0)
  );

  for (const m of chronoMatches) {
    const info = m.info;
    const me = info.participants.find((p) => p.puuid === puuid);
    if (!me) continue;

    if (me.win) {
      wins++;
      curWin++;
      curLoss = 0;
      if (curWin > longestWinStreak) longestWinStreak = curWin;
    } else {
      losses++;
      curLoss++;
      curWin = 0;
      if (curLoss > longestLossStreak) longestLossStreak = curLoss;
    }

    const cs = (me.totalMinionsKilled || 0) + (me.neutralMinionsKilled || 0);
    totalKills += me.kills || 0;
    totalDeaths += me.deaths || 0;
    totalAssists += me.assists || 0;
    totalDamage += me.totalDamageDealtToChampions || 0;
    totalGold += me.goldEarned || 0;
    totalCS += cs;
    totalVision += me.visionScore || 0;
    totalWardsPlaced += me.wardsPlaced || 0;
    totalDurationSec += info.gameDuration || 0;
    totalTimeDeadSec += me.totalTimeSpentDead || 0;
    totalEnemyMissingPings += me.enemyMissingPings || 0;
    totalDoubleKills += me.doubleKills || 0;
    totalTripleKills += me.tripleKills || 0;
    totalQuadraKills += me.quadraKills || 0;
    totalPentaKills += me.pentaKills || 0;
    if (me.firstBloodKill) firstBloods++;

    const qName = getQueueName(info.queueId);
    queueCounts[qName] = (queueCounts[qName] || 0) + 1;

    const pos = me.teamPosition || me.individualPosition || '';
    if (pos && pos !== 'Invalid' && pos !== 'NONE') {
      laneCounts[pos] = (laneCounts[pos] || 0) + 1;
    }

    const vnDate = new Date((info.gameCreation || 0) + 7 * 3600 * 1000);
    hourBuckets[vnDate.getUTCHours()]++;
    dayBuckets[vnDate.getUTCDay()]++;

    const cMeta = champByKey[me.championId] || {
      id: me.championName,
      name: me.championName,
      iconUrl: `https://ddragon.leagueoflegends.com/cdn/${ddragonVersion}/img/champion/${me.championName}.png`,
      splashUrl: `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${me.championName}_0.jpg`,
    };
    if (!recentChampStats[me.championName]) {
      recentChampStats[me.championName] = {
        id: cMeta.id,
        name: cMeta.name,
        iconUrl: cMeta.iconUrl,
        splashUrl: cMeta.splashUrl,
        games: 0,
        wins: 0,
        kills: 0,
        deaths: 0,
        assists: 0,
        damage: 0,
      };
    }
    const csObj = recentChampStats[me.championName];
    csObj.games++;
    if (me.win) csObj.wins++;
    csObj.kills += me.kills || 0;
    csObj.deaths += me.deaths || 0;
    csObj.assists += me.assists || 0;
    csObj.damage += me.totalDamageDealtToChampions || 0;

    for (const mate of info.participants) {
      if (mate.puuid === puuid || mate.teamId !== me.teamId) continue;
      if (!mate.puuid || mate.puuid === 'BOT') continue;
      if (!duoMap[mate.puuid]) {
        duoMap[mate.puuid] = {
          puuid: mate.puuid,
          riotId: mate.riotIdGameName
            ? `${mate.riotIdGameName}#${mate.riotIdTagline || ''}`
            : mate.summonerName || 'Unknown',
          gameName: mate.riotIdGameName || mate.summonerName || 'Unknown',
          tagLine: mate.riotIdTagline || '',
          games: 0,
          wins: 0,
          champions: {},
        };
      }
      const d = duoMap[mate.puuid];
      d.games++;
      if (me.win) d.wins++;
      d.champions[mate.championName] = (d.champions[mate.championName] || 0) + 1;
    }

    const items = [me.item0, me.item1, me.item2, me.item3, me.item4, me.item5, me.item6]
      .filter((item) => item && item > 0)
      .map((item) => ({
        id: item,
        iconUrl: `https://ddragon.leagueoflegends.com/cdn/${ddragonVersion}/img/item/${item}.png`,
      }));

    const teamKills = info.participants
      .filter((p) => p.teamId === me.teamId)
      .reduce((s, p) => s + (p.kills || 0), 0);
    const kp = teamKills > 0 ? Math.round(((me.kills + me.assists) / teamKills) * 100) : 0;

    matchSummaries.push({
      matchId: m.metadata.matchId,
      gameCreation: info.gameCreation,
      gameDuration: info.gameDuration,
      queueId: info.queueId,
      queueName: qName,
      win: me.win,
      championId: me.championId,
      championName: cMeta.name,
      championKey: cMeta.id,
      championIcon: cMeta.iconUrl,
      championSplash: cMeta.splashUrl,
      kills: me.kills,
      deaths: me.deaths,
      assists: me.assists,
      kda: Number(((me.kills + me.assists) / Math.max(1, me.deaths)).toFixed(2)),
      cs,
      damage: me.totalDamageDealtToChampions || 0,
      gold: me.goldEarned || 0,
      visionScore: me.visionScore || 0,
      killParticipation: kp,
      timeSpentDead: me.totalTimeSpentDead || 0,
      pentaKills: me.pentaKills || 0,
      quadraKills: me.quadraKills || 0,
      tripleKills: me.tripleKills || 0,
      items,
      position: pos,
    });
  }

  matchSummaries.sort((a, b) => b.gameCreation - a.gameCreation);

  const gamesAnalyzed = matchSummaries.length;
  const oldestMatchDate = matchSummaries[gamesAnalyzed - 1]?.gameCreation || null;
  const newestMatchDate = matchSummaries[0]?.gameCreation || null;

  const finalGame = matchSummaries[0] || null;
  const bestCarryGame =
    [...matchSummaries]
      .filter((m) => m.win)
      .sort((a, b) => b.kda * 1000 + b.damage / 50 - (a.kda * 1000 + a.damage / 50))[0] ||
    finalGame;
  const highestDamageGame =
    [...matchSummaries].sort((a, b) => b.damage - a.damage)[0] || finalGame;
  const grayScreenGame =
    [...matchSummaries].sort((a, b) => b.timeSpentDead - a.timeSpentDead)[0] || finalGame;
  const longestGame =
    [...matchSummaries].sort((a, b) => b.gameDuration - a.gameDuration)[0] || finalGame;

  const topDuos = Object.values(duoMap)
    .filter((d) => d.games >= 2)
    .sort((a, b) => b.games - a.games || b.wins - a.wins)
    .slice(0, 6)
    .map((d) => {
      const favChamp = Object.entries(d.champions).sort((a, b) => b[1] - a[1])[0]?.[0] || '';
      return {
        gameName: d.gameName,
        tagLine: d.tagLine,
        riotId: d.riotId,
        games: d.games,
        wins: d.wins,
        winRate: Math.round((d.wins / d.games) * 100),
        favoriteChampion: favChamp,
        favoriteChampionIcon: favChamp
          ? `https://ddragon.leagueoflegends.com/cdn/${ddragonVersion}/img/champion/${favChamp}.png`
          : '',
      };
    });

  const topRecentChampions = Object.values(recentChampStats)
    .sort((a, b) => b.games - a.games || b.wins - a.wins)
    .slice(0, 8)
    .map((c) => ({
      ...c,
      winRate: Math.round((c.wins / c.games) * 100),
      avgKda: Number(((c.kills + c.assists) / Math.max(1, c.deaths)).toFixed(2)),
      avgKills: Number((c.kills / c.games).toFixed(1)),
      avgDeaths: Number((c.deaths / c.games).toFixed(1)),
      avgAssists: Number((c.assists / c.games).toFixed(1)),
    }));

  const peakHour = hourBuckets.indexOf(Math.max(...hourBuckets));
  const nightGames =
    hourBuckets.slice(22).reduce((a, b) => a + b, 0) +
    hourBuckets.slice(0, 5).reduce((a, b) => a + b, 0);
  const nightOwlPercent = gamesAnalyzed > 0 ? Math.round((nightGames / gamesAnalyzed) * 100) : 0;

  const playTimes = masteries.map((m) => m.lastPlayTime).filter((t) => t > 0);
  const latestActivityTs = playTimes.length > 0 ? Math.max(...playTimes) : Date.now();
  const oldestChampLastPlayed =
    enrichedMasteries
      .filter((m) => m.lastPlayTime > 0)
      .sort((a, b) => a.lastPlayTime - b.lastPlayTime)[0] || null;

  const output = {
    generatedAt: new Date().toISOString(),
    ddragonVersion,
    careerMeta: {
      startYear: Number(startYear),
      retireYear: new Date().getFullYear(),
      server: platform.toUpperCase(),
      region: matchRegion.toUpperCase(),
      latestActivityTs,
      oldestMatchDate,
      newestMatchDate,
    },
    profile: {
      puuid,
      gameName: account.gameName,
      tagLine: account.tagLine,
      riotId: `${account.gameName}#${account.tagLine}`,
      summonerLevel: summoner.summonerLevel,
      profileIconId: summoner.profileIconId,
      profileIconUrl: `https://ddragon.leagueoflegends.com/cdn/${ddragonVersion}/img/profileicon/${summoner.profileIconId}.png`,
    },
    iconicSkins,
    ranked: rankedEntries.map((r) => ({
      queueType:
        r.queueType === 'RANKED_SOLO_5x5'
          ? 'Ranked Solo/Duo'
          : r.queueType === 'RANKED_FLEX_SR'
          ? 'Ranked Flex'
          : r.queueType,
      rawQueueType: r.queueType,
      tier: r.tier,
      rank: r.rank,
      leaguePoints: r.leaguePoints,
      wins: r.wins,
      losses: r.losses,
      winRate: r.wins + r.losses > 0 ? Math.round((r.wins / (r.wins + r.losses)) * 100) : 0,
    })),
    mastery: {
      totalScore: totalMasteryScore,
      totalPoints: totalMasteryPoints,
      totalChampionsPlayed: masteries.length,
      level7OrHigherCount: masteries.filter((m) => m.championLevel >= 7).length,
      level10OrHigherCount: masteries.filter((m) => m.championLevel >= 10).length,
      topChampions: enrichedMasteries.slice(0, 12),
      oldestDustyChampion: oldestChampLastPlayed,
      classDistribution,
    },
    challenges: challengesSummary,
    recentStats: {
      gamesAnalyzed,
      wins,
      losses,
      winRate: gamesAnalyzed > 0 ? Math.round((wins / gamesAnalyzed) * 100) : 0,
      totalHours: Number((totalDurationSec / 3600).toFixed(1)),
      totalTimeDeadMinutes: Math.round(totalTimeDeadSec / 60),
      avgKda: Number(((totalKills + totalAssists) / Math.max(1, totalDeaths)).toFixed(2)),
      avgKills: gamesAnalyzed > 0 ? Number((totalKills / gamesAnalyzed).toFixed(1)) : 0,
      avgDeaths: gamesAnalyzed > 0 ? Number((totalDeaths / gamesAnalyzed).toFixed(1)) : 0,
      avgAssists: gamesAnalyzed > 0 ? Number((totalAssists / gamesAnalyzed).toFixed(1)) : 0,
      totalKills,
      totalDeaths,
      totalAssists,
      totalDamage,
      totalGold,
      totalCS,
      totalVision,
      totalWardsPlaced,
      totalEnemyMissingPings,
      firstBloods,
      multikills: {
        doubles: totalDoubleKills,
        triples: totalTripleKills,
        quadras: totalQuadraKills,
        pentas: totalPentaKills,
      },
      longestWinStreak,
      longestLossStreak,
      queueBreakdown: Object.entries(queueCounts)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count),
      laneBreakdown: Object.entries(laneCounts)
        .map(([lane, count]) => ({ lane, count }))
        .sort((a, b) => b.count - a.count),
      hourBuckets,
      dayBuckets,
      peakHour,
      nightOwlPercent,
      topRecentChampions,
      topDuos,
      recentStreakDots: matchSummaries.slice(0, 25).map((m) => ({
        win: m.win,
        championName: m.championName,
        kda: `${m.kills}/${m.deaths}/${m.assists}`,
        queueName: m.queueName,
      })),
      highlights: {
        finalGame,
        bestCarryGame,
        highestDamageGame,
        grayScreenGame,
        longestGame,
      },
    },
  };

  const outDir = path.join(ROOT_DIR, 'src', 'data');
  await fs.mkdir(outDir, { recursive: true });
  const outPath = path.join(outDir, 'career-data.json');
  await fs.writeFile(outPath, JSON.stringify(output, null, 2), 'utf8');

  console.log(`\nSUCCESS! Saved deep LoL career snapshot to ${outPath}`);
  console.log(`  Matches Analyzed: ${output.recentStats.gamesAnalyzed} (${output.recentStats.winRate}% WR, ${output.recentStats.avgKda} KDA)`);
  if (output.challenges?.aramGod) {
    console.log(`  ARAM God: ${output.challenges.aramGod.isAramGod} (${output.challenges.aramGod.challenges.length} ARAM challenges)`);
  }
}

main().catch((err) => {
  console.error('\nERROR:', err.message);
  process.exit(1);
});
