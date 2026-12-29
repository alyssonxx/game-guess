import { randomUUID } from 'node:crypto';
import { quotaServices } from '../server/geo-google-quota.js';

const VALID_GAMES = new Set(['kf2k2mp2', 'samsh5spho', 'mvsc', 'xmvsfur1']);
const RANKS = [
  { key: 'rookie', label: 'Recruta', icon: '🎮', min: 0, coins: 0, unlocks: ['title_rookie', 'frame_rookie'] },
  { key: 'bronze', label: 'Bronze', icon: '🥉', min: 200, coins: 100, unlocks: ['frame_bronze', 'avatar_gloves_bronze'] },
  { key: 'silver', label: 'Prata', icon: '🥈', min: 500, coins: 200, unlocks: ['frame_silver', 'title_competidor', 'avatar_jacket_competitor'] },
  { key: 'gold', label: 'Ouro', icon: '🥇', min: 800, coins: 300, unlocks: ['frame_gold', 'banner_gold', 'avatar_shoes_gold'] },
  { key: 'platinum', label: 'Platina', icon: '💠', min: 1100, coins: 500, unlocks: ['frame_platinum', 'banner_platinum', 'title_elite', 'avatar_outfit_neon'] },
  { key: 'diamond', label: 'Diamante', icon: '💎', min: 1400, coins: 750, unlocks: ['frame_diamond', 'effect_diamond', 'avatar_aura_diamond'] },
  { key: 'master', label: 'Mestre', icon: '🔥', min: 1700, coins: 1000, unlocks: ['frame_master', 'banner_master', 'title_mestre_arcade', 'effect_flame', 'avatar_pose_master'] },
  { key: 'grandmaster', label: 'Grão-Mestre', icon: '👑', min: 2000, coins: 2000, unlocks: ['frame_grandmaster', 'banner_grandmaster', 'title_grandmaster', 'effect_crown', 'avatar_crown_grandmaster'] }
];
const MILESTONES = [
  { key: 'first_win', coins: 25, test: s => s.wins >= 1, unlocks: ['title_primeira_vitoria'] },
  { key: 'placement_10', coins: 100, test: s => s.played >= 10, unlocks: ['title_classificado'] },
  { key: 'streak_5', coins: 50, test: s => s.currentStreak >= 5, unlocks: ['title_em_chamas'] },
  { key: 'streak_10', coins: 120, test: s => s.currentStreak >= 10, unlocks: ['effect_streak'] },
  { key: 'streak_20', coins: 300, test: s => s.currentStreak >= 20, unlocks: ['title_imparavel'] },
  { key: 'wins_25', coins: 150, test: s => s.wins >= 25, unlocks: [] },
  { key: 'wins_50', coins: 250, test: s => s.wins >= 50, unlocks: ['banner_veteran'] },
  { key: 'wins_100', coins: 500, test: s => s.wins >= 100, unlocks: ['title_centuriao'] }
];
const UPSETS = [
  { gap: 300, key: 'giant_300', coins: 80, unlocks: ['title_giant_killer'] },
  { gap: 500, key: 'giant_500', coins: 150, unlocks: ['effect_sparks'] },
  { gap: 700, key: 'giant_700', coins: 250, unlocks: ['title_titan_slayer'] }
];
const PASS_REWARDS = [
  { level: 2, coins: 50, unlocks: [] },
  { level: 5, coins: 100, unlocks: ['avatar_hair_season'] },
  { level: 10, coins: 150, unlocks: ['avatar_jacket_season'] },
  { level: 15, coins: 200, unlocks: ['effect_pulse'] },
  { level: 20, coins: 250, unlocks: ['avatar_mask_arcade'] },
  { level: 25, coins: 350, unlocks: ['banner_cosmic'] },
  { level: 30, coins: 500, unlocks: ['avatar_aura_season', 'title_lenda'] }
];
const SEASON_REWARDS = [
  { max: 1, label: '#1 da temporada', coins: 2500, unlocks: ['title_season_champion', 'frame_podium', 'effect_champion', 'avatar_aura_season'] },
  { max: 3, label: 'Top 3', coins: 1500, unlocks: ['frame_podium', 'banner_top10'] },
  { max: 10, label: 'Top 10', coins: 1000, unlocks: ['frame_top10', 'banner_top10'] },
  { max: 50, label: 'Top 50', coins: 500, unlocks: ['banner_top50'] },
  { max: 100, label: 'Top 100', coins: 250, unlocks: ['banner_top100'] }
];
const SHOP = {
  title_desafiante: { type: 'title', price: 150 },
  frame_neon: { type: 'frame', price: 250 },
  banner_retrowave: { type: 'banner', price: 400 },
  effect_pulse: { type: 'effect', price: 500 },
  frame_crimson: { type: 'frame', price: 650 },
  banner_cosmic: { type: 'banner', price: 800 },
  effect_sparks: { type: 'effect', price: 900 },
  title_lenda: { type: 'title', price: 1200 },
  avatar_hair_pixel: { type: 'avatar', price: 300 },
  avatar_mask_shadow: { type: 'avatar', price: 450 },
  avatar_jacket_cyber: { type: 'avatar', price: 600 },
  avatar_aura_neon: { type: 'avatar', price: 800 },
  avatar_pose_victory: { type: 'avatar', price: 900 },
  avatar_outfit_retrowave: { type: 'avatar', price: 1000 },
  avatar_dragon_aura: { type: 'avatar', price: 1400 }
};
const ITEM_TYPES = {
  title_rookie: 'title', title_competidor: 'title', title_elite: 'title', title_mestre_arcade: 'title', title_grandmaster: 'title',
  title_primeira_vitoria: 'title', title_classificado: 'title', title_em_chamas: 'title', title_imparavel: 'title',
  title_centuriao: 'title', title_campeao: 'title', title_desafiante: 'title', title_giant_killer: 'title',
  title_titan_slayer: 'title', title_season_champion: 'title', title_lenda: 'title',
  frame_rookie: 'frame', frame_bronze: 'frame', frame_silver: 'frame', frame_gold: 'frame', frame_platinum: 'frame',
  frame_diamond: 'frame', frame_master: 'frame', frame_grandmaster: 'frame', frame_champion: 'frame', frame_neon: 'frame',
  frame_crimson: 'frame', frame_top10: 'frame', frame_podium: 'frame',
  banner_gold: 'banner', banner_platinum: 'banner', banner_master: 'banner', banner_grandmaster: 'banner', banner_veteran: 'banner',
  banner_retrowave: 'banner', banner_cosmic: 'banner', banner_top100: 'banner', banner_top50: 'banner', banner_top10: 'banner',
  effect_diamond: 'effect', effect_flame: 'effect', effect_crown: 'effect', effect_streak: 'effect', effect_pulse: 'effect',
  effect_sparks: 'effect', effect_champion: 'effect',
  avatar_gloves_bronze: 'avatar', avatar_jacket_competitor: 'avatar', avatar_shoes_gold: 'avatar',
  avatar_outfit_neon: 'avatar', avatar_aura_diamond: 'avatar', avatar_pose_master: 'avatar', avatar_crown_grandmaster: 'avatar',
  avatar_hair_pixel: 'avatar', avatar_mask_shadow: 'avatar', avatar_jacket_cyber: 'avatar', avatar_aura_neon: 'avatar',
  avatar_pose_victory: 'avatar', avatar_outfit_retrowave: 'avatar', avatar_dragon_aura: 'avatar',
  avatar_hair_season: 'avatar', avatar_jacket_season: 'avatar', avatar_mask_arcade: 'avatar', avatar_aura_season: 'avatar'
};

const clamp = (value, min, max) => Math.max(min, Math.min(max, Math.round(Number(value) || 0)));
const cleanCode = value => String(value || '').trim().toUpperCase();
const validCode = value => /^[A-HJ-NP-Z2-9]{6}$/.test(cleanCode(value));
const safeSeason = value => /^[A-Z0-9_-]{1,24}$/.test(String(value || '').toUpperCase());
const safeObject = value => value && typeof value === 'object' && !Array.isArray(value) ? value : {};
const safeNumber = value => Number.isFinite(Number(value)) ? Number(value) : 0;
const keyOf = value => String(value || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
const emptyRank = () => ({ version: 2, rp: 0, played: 0, wins: 0, losses: 0, currentStreak: 0, bestStreak: 0, revision: 0, updatedAt: 0, lastMatchCode: '', lastDelta: 0, games: {}, appliedMatches: {} });
function normalizeRank(value) {
  const v = safeObject(value);
  if (Number(v.version) !== 2) return emptyRank();
  const games = {};
  for (const [key, raw] of Object.entries(safeObject(v.games))) {
    const g = safeObject(raw);
    games[keyOf(key)] = { rp: clamp(g.rp, 0, 999999), played: clamp(g.played, 0, 999999), wins: clamp(g.wins, 0, 999999), losses: clamp(g.losses, 0, 999999) };
  }
  const wins = clamp(v.wins, 0, 999999), losses = clamp(v.losses, 0, 999999);
  return {
    version: 2, rp: clamp(v.rp, 0, 999999), played: Math.max(clamp(v.played, 0, 999999), wins + losses),
    wins, losses, currentStreak: clamp(v.currentStreak, 0, 999999), bestStreak: clamp(v.bestStreak, 0, 999999),
    revision: clamp(v.revision, 0, 99999999), updatedAt: clamp(v.updatedAt, 0, 9999999999999),
    lastMatchCode: String(v.lastMatchCode || ''), lastDelta: Math.round(safeNumber(v.lastDelta)),
    games, appliedMatches: { ...safeObject(v.appliedMatches) }
  };
}
function emptyRewards(seasonId) {
  return { version: 1, coins: 0, earned: 0, spent: 0, revision: 0, updatedAt: 0, matchClaims: {}, rankClaims: {}, milestoneClaims: {}, tournamentClaims: {}, seasonPlacementClaims: {}, challengeClaims: {}, purchases: {}, unlocks: { title_rookie: 1, frame_rookie: 1 }, equipped: { title: 'title_rookie', frame: 'frame_rookie', banner: '', effect: '' }, seasonBadges: {}, seasonPass: { seasonId, xp: 0, level: 1, claims: {} }, trophies: { tournaments: 0 } };
}
function normalizeRewards(value, seasonId) {
  const v = safeObject(value);
  if (Number(v.version) !== 1) return emptyRewards(seasonId);
  const state = emptyRewards(seasonId);
  for (const field of ['matchClaims', 'rankClaims', 'milestoneClaims', 'tournamentClaims', 'seasonPlacementClaims', 'challengeClaims', 'purchases', 'unlocks', 'equipped', 'seasonBadges']) state[field] = { ...safeObject(v[field]) };
  state.coins = clamp(v.coins, 0, 9999999);
  state.earned = clamp(v.earned, 0, 99999999);
  state.spent = clamp(v.spent, 0, 99999999);
  state.revision = clamp(v.revision, 0, 99999999);
  state.updatedAt = clamp(v.updatedAt, 0, 9999999999999);
  state.unlocks.title_rookie = state.unlocks.title_rookie || 1;
  state.unlocks.frame_rookie = state.unlocks.frame_rookie || 1;
  state.equipped = { title: 'title_rookie', frame: 'frame_rookie', banner: '', effect: '', ...state.equipped };
  if (Number(v.seasonPass?.seasonId === seasonId ? v.seasonPass?.xp : 0) < 0) state.seasonPass.xp = 0;
  const xp = clamp(v.seasonPass?.seasonId === seasonId ? v.seasonPass?.xp : 0, 0, 999999);
  state.seasonPass = { seasonId, xp, level: Math.max(1, Math.min(30, Math.floor(xp / 100) + 1)), claims: { ...(v.seasonPass?.seasonId === seasonId ? safeObject(v.seasonPass?.claims) : {}) } };
  state.trophies = { tournaments: clamp(v.trophies?.tournaments, 0, 999999) };
  for (const type of ['title', 'frame', 'banner', 'effect']) if (state.equipped[type] && !state.unlocks[state.equipped[type]]) state.equipped[type] = '';
  return state;
}
function rewardUnlock(state, id, at) {
  if ((ITEM_TYPES[id] || String(id).startsWith('badge_')) && !state.unlocks[id]) state.unlocks[id] = at;
}
function applyPass(state, xpGain, now, grant, seasonId) {
  if (state.seasonPass.seasonId !== seasonId) state.seasonPass = { seasonId, xp: 0, level: 1, claims: {} };
  state.seasonPass.xp = clamp(state.seasonPass.xp + Math.max(0, Number(xpGain) || 0), 0, 999999);
  state.seasonPass.level = Math.max(1, Math.min(30, Math.floor(state.seasonPass.xp / 100) + 1));
  let coins = 0;
  const unlocked = [];
  for (const reward of PASS_REWARDS) {
    if (reward.level > state.seasonPass.level || state.seasonPass.claims[reward.level]) continue;
    state.seasonPass.claims[reward.level] = { at: now, level: reward.level, coins: reward.coins };
    coins += reward.coins;
    for (const id of reward.unlocks) { grant(id); unlocked.push(id); }
  }
  return { coins, unlocked, rewards: state.seasonPass.claims };
}
function league(rp) {
  if (rp >= 2000) return { key: 'grandmaster', label: 'Grão-Mestre', icon: '👑', min: 2000, next: 0 };
  if (rp >= 1700) return { key: 'master', label: 'Mestre', icon: '🔥', min: 1700, next: 2000 };
  if (rp >= 1400) return { key: 'diamond', label: 'Diamante', icon: '💎', min: 1400, next: 1700 };
  if (rp >= 1100) return { key: 'platinum', label: 'Platina', icon: '💠', min: 1100, next: 1400 };
  if (rp >= 800) return { key: 'gold', label: 'Ouro', icon: '🥇', min: 800, next: 1100 };
  if (rp >= 500) return { key: 'silver', label: 'Prata', icon: '🥈', min: 500, next: 800 };
  if (rp >= 200) return { key: 'bronze', label: 'Bronze', icon: '🥉', min: 200, next: 500 };
  return { key: 'rookie', label: 'Recruta', icon: '🎮', min: 0, next: 200 };
}
export function competitiveTransfer(winnerRp, loserRp, winnerPlayed, loserPlayed) {
  const diff = clamp(winnerRp, -999999, 999999) - clamp(loserRp, -999999, 999999);
  let points = diff >= 600 ? 6 : diff >= 300 ? 10 : diff >= 100 ? 14 : diff > -100 ? 20 : diff > -300 ? 28 : diff > -600 ? 36 : 48;
  if (clamp(winnerPlayed, 0, 999999) < 10 || clamp(loserPlayed, 0, 999999) < 10) points = Math.min(56, points + 8);
  return points;
}
export function isVerifiedFightResult(room, code) {
  if (!room || room.status !== 'finished' || room.ranked === false || !validCode(code)) return false;
  const ids = Object.keys(safeObject(room.players));
  if (ids.length !== 2 || !ids.includes(room.winnerUid)) return false;
  const loserUid = ids.find(uid => uid !== room.winnerUid);
  if (!loserUid) return false;
  if (room.finishReason === 'forfeit') return room.forfeitUid === loserUid && room.forfeitUid !== room.winnerUid;
  if (room.finishReason === 'disconnect') {
    const p = safeObject(room.players[loserUid]);
    return room.disconnectLoserUid === loserUid && Number(p.disconnectedAt || 0) > 0 && Date.now() >= Number(p.disconnectedAt) + 45000;
  }
  const votes = safeObject(room.resultVotes);
  return ids.every(uid => votes[uid] === room.winnerUid);
}
function verifyTournament(tournament, code, db) {
  if (!tournament || tournament.status !== 'finished') throw new Error('O torneio ainda não terminou.');
  const size = Number(tournament.maxPlayers || 0);
  if (![4, 8, 16].includes(size) || Object.keys(safeObject(tournament.participants)).length !== size) throw new Error('Chave de torneio incompleta.');
  const players = Object.keys(tournament.participants);
  const rounds = Math.log2(size);
  const finalId = 'r' + rounds + 'm1';
  const verifyMatch = async (id, match) => {
    if (!match) throw new Error('Confronto ausente na chave.');
    const codes = Object.keys(safeObject(match.completedFightRooms));
    const wins = {};
    for (const uid of [match.player1Uid, match.player2Uid]) wins[uid] = 0;
    for (const fightCode of codes) {
      if (!validCode(fightCode)) throw new Error('Código de partida inválido na chave.');
      const fight = (await db.ref('fightRooms/' + fightCode).get()).val();
      if (!isVerifiedFightResult(fight, fightCode) || fight.tournamentCode !== code || fight.tournamentMatchId !== id) throw new Error('Uma partida vinculada ao torneio não passou na validação do servidor.');
      const ids = Object.keys(safeObject(fight.players)).sort();
      if (ids[0] !== String(match.player1Uid) || ids[1] !== String(match.player2Uid)) throw new Error('Os jogadores da partida não correspondem ao confronto da chave.');
      if (!wins[fight.winnerUid] && wins[fight.winnerUid] !== 0) throw new Error('Vencedor inválido.');
      wins[fight.winnerUid] += 1;
    }
    const target = Math.ceil(Number(tournament.bestOf || 3) / 2);
    if (Number(match.score1 || 0) !== wins[match.player1Uid] || Number(match.score2 || 0) !== wins[match.player2Uid]) throw new Error('O placar da série não corresponde às partidas verificadas.');
    const winnerUid = wins[match.player1Uid] >= target ? match.player1Uid : wins[match.player2Uid] >= target ? match.player2Uid : '';
    if (match.status === 'finished') {
      if (!winnerUid || match.winnerUid !== winnerUid) throw new Error('O vencedor da série não confere com as partidas verificadas.');
      return { winnerUid, loserUid: winnerUid === match.player1Uid ? match.player2Uid : match.player1Uid };
    }
    if (winnerUid) throw new Error('A série deveria estar encerrada.');
    return null;
  };
  return (async () => {
    const verified = {};
    for (const [id, match] of Object.entries(safeObject(tournament.matches))) verified[id] = await verifyMatch(id, match);
    const final = verified[finalId];
    if (!final || tournament.championUid !== final.winnerUid || tournament.runnerUpUid !== final.loserUid) throw new Error('A colocação final do torneio não confere.');
    if (tournament.thirdPlace) {
      const third = verified.third;
      if (!third || tournament.thirdPlaceUid !== third.winnerUid) throw new Error('O terceiro lugar não confere com a disputa verificada.');
    }
    return { championUid: final.winnerUid, runnerUpUid: final.loserUid, thirdPlaceUid: verified.third?.winnerUid || '' };
  })();
}
function dailyKey(now) {
  const d = new Date(now);
  return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
}
function weeklyKey(now) {
  const d = new Date(now), x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  x.setUTCDate(x.getUTCDate() + 4 - (x.getUTCDay() || 7));
  const y = new Date(Date.UTC(x.getUTCFullYear(), 0, 1));
  return x.getUTCFullYear() + '-W' + String(Math.ceil((((x - y) / 86400000) + 1) / 7)).padStart(2, '0');
}
async function getCurrentSeason(db) {
  const current = (await db.ref('rankedConfig/currentSeason').get()).val() || {};
  const id = String(current.id || 'S1').toUpperCase();
  return { id: safeSeason(id) ? id : 'S1', label: String(current.label || 'Temporada').slice(0, 50) };
}
function publicRewardFields(state) {
  const labels = {
    title_rookie: ['Novato do Arcade', '🎮'], title_competidor: ['Competidor', '⚔️'], title_elite: ['Elite Arcade', '💠'],
    title_mestre_arcade: ['Mestre Arcade', '🔥'], title_grandmaster: ['Grão-Mestre', '👑'],
    title_primeira_vitoria: ['Primeira Vitória', '🏁'], title_classificado: ['Classificado', '📊'],
    title_em_chamas: ['Em Chamas', '🔥'], title_imparavel: ['Imparável', '⚡'], title_centuriao: ['Centurião Arcade', '💯'],
    title_campeao: ['Campeão de Torneio', '🏆'], title_desafiante: ['Desafiante', '🥊'], title_lenda: ['Lenda do Arcade', '🌟'],
    frame_rookie: ['Moldura Recruta', '🎮'], frame_bronze: ['Moldura Bronze', '🥉'], frame_silver: ['Moldura Prata', '🥈'],
    frame_gold: ['Moldura Ouro', '🥇'], frame_platinum: ['Moldura Platina', '💠'], frame_diamond: ['Moldura Diamante', '💎'],
    frame_master: ['Moldura Mestre', '🔥'], frame_grandmaster: ['Moldura Grão-Mestre', '👑'], frame_neon: ['Moldura Neon', '🟦'],
    frame_crimson: ['Moldura Crimson', '🔴'], frame_top10: ['Moldura Top 10', '💎'], frame_podium: ['Moldura Pódio', '🥇'],
    banner_gold: ['Banner Ouro', '🥇'], banner_platinum: ['Banner Platina', '💠'], banner_master: ['Banner Mestre', '🔥'],
    banner_grandmaster: ['Banner Grão-Mestre', '👑'], banner_veteran: ['Banner Veterano', '🛡️'], banner_retrowave: ['Banner Retrowave', '🌆'],
    banner_cosmic: ['Banner Cósmico', '🌌'], banner_top100: ['Banner Top 100', '🏅'], banner_top50: ['Banner Top 50', '💠'], banner_top10: ['Banner Top 10', '💎'],
    effect_diamond: ['Brilho Diamante', '💎'], effect_flame: ['Aura de Mestre', '🔥'], effect_crown: ['Coroa Suprema', '👑'],
    effect_streak: ['Pulso de Sequência', '⚡'], effect_pulse: ['Pulso Arcade', '💫'], effect_sparks: ['Faíscas de Campeão', '✨'],
    effect_champion: ['Aura de Campeão', '🌟']
  };
  const out = {};
  for (const type of ['title', 'frame', 'banner', 'effect']) {
    const id = String(state?.equipped?.[type] || '');
    out[type] = id;
    out[type + 'Label'] = labels[id]?.[0] || '';
    out[type + 'Icon'] = labels[id]?.[1] || '';
  }
  return out;
}
function publicArcadeFields(rank, rewards, seasonId = 'S1') {
  const r = normalizeRank(rank), l = league(r.rp), rw = normalizeRewards(rewards, seasonId), decorated = publicRewardFields(rw);
  const best = Object.entries(r.games).sort((a, b) => b[1].rp - a[1].rp || b[1].wins - a[1].wins)[0]?.[0] || '';
  return {
    arcadeWins: r.wins, arcadeLosses: r.losses, arcadePlayed: r.played, arcadeBestStreak: r.bestStreak,
    arcadeCurrentStreak: r.currentStreak, arcadeRp: r.rp, arcadeRating: r.rp, arcadeRankVersion: 2,
    arcadeDivision: l.label, arcadeDivisionIcon: l.icon, arcadePlacement: Math.min(10, r.played), arcadePlacementTotal: 10,
    arcadeGames: r.games, bestArcadeGame: best, arcadeRewardTitle: decorated.titleLabel,
    arcadeRewardTitleIcon: decorated.titleIcon, arcadeRewardFrame: decorated.frame,
    arcadeRewardBanner: decorated.banner, arcadeRewardEffect: decorated.effect,
    arcadeTournamentTrophies: rw.trophies.tournaments
  };
}
function rankRef(db, seasonId, uid) { return db.ref('arcadeRankedPlayers/' + seasonId + '/' + uid); }
function rewardRef(db, uid) { return db.ref('arcadeRewardProfiles/' + uid); }
async function addRankRewards(db, uid, seasonId, settlement, rankState, entry) {
  const ref = rewardRef(db, uid), claimKey = seasonId + '_' + settlement.code, won = entry.result === 'win';
  let result;
  await ref.transaction(current => {
    const state = normalizeRewards(current, seasonId);
    if (state.matchClaims[claimKey]) { result = state; return; }
    const now = Date.now(), unlocked = [], rankUps = [], milestones = [], upsets = [];
    let bonusCoins = 0;
    const grant = id => { if (ITEM_TYPES[id] || String(id).startsWith('badge_')) { if (!state.unlocks[id]) { state.unlocks[id] = now; unlocked.push(id); } } };
    const baseCoins = won ? 10 : 3;
    for (const rank of RANKS) {
      if (rank.min <= 0 || rankState.rp < rank.min) continue;
      const key = seasonId + '_' + rank.key;
      if (state.rankClaims[key]) continue;
      state.rankClaims[key] = { at: now, rank: rank.key, rp: rankState.rp, coins: rank.coins };
      bonusCoins += rank.coins; rankUps.push(rank.key); rank.unlocks.forEach(grant);
    }
    for (const milestone of MILESTONES) {
      const key = seasonId + '_' + milestone.key;
      if (state.milestoneClaims[key] || !milestone.test(rankState)) continue;
      state.milestoneClaims[key] = { at: now, key: milestone.key, coins: milestone.coins };
      bonusCoins += milestone.coins; milestones.push(milestone.key); milestone.unlocks.forEach(grant);
    }
    const l = league(rankState.rp), oldBadge = state.seasonBadges[seasonId];
    const oldRank = RANKS.find(x => x.key === oldBadge?.rankKey) || RANKS[0];
    if (!oldBadge || l.min >= oldRank.min) state.seasonBadges[seasonId] = { seasonId, rankKey: l.key, label: l.label, icon: l.icon, rp: Math.max(clamp(oldBadge?.rp, 0, 999999), rankState.rp), updatedAt: now };
    const game = String(settlement.game), gameState = rankState.games?.[game] || {};
    for (const gameRank of RANKS) if (gameRank.min > 0 && gameState.rp >= gameRank.min) grant('badge_' + game + '_' + gameRank.key);
    const opponentUid = Object.keys(settlement.players || {}).find(id => id !== uid);
    const opponent = opponentUid ? settlement.players[opponentUid] : null;
    const gap = won && opponent ? Math.max(0, clamp(opponent.beforeRp, 0, 999999) - clamp(entry.beforeRp, 0, 999999)) : 0;
    for (const upset of UPSETS) {
      const key = seasonId + '_' + upset.key;
      if (gap < upset.gap || state.milestoneClaims[key]) continue;
      state.milestoneClaims[key] = { at: now, key: upset.key, coins: upset.coins, gap };
      bonusCoins += upset.coins; upsets.push(upset.key); upset.unlocks.forEach(grant);
    }
    const pass = applyPass(state, won ? 35 : 20, now, grant, seasonId);
    bonusCoins += pass.coins;
    const totalCoins = baseCoins + bonusCoins;
    state.coins += totalCoins; state.earned += totalCoins;
    state.matchClaims[claimKey] = { at: now, code: settlement.code, seasonId, result: won ? 'win' : 'loss', baseCoins, bonusCoins, totalCoins, rankUps, milestones, upsets, passXp: won ? 35 : 20, passRewards: pass.rewards, unlocked };
    state.revision += 1; state.updatedAt = now;
    result = state;
    return state;
  }, { applyLocally: false });
  const snap = await ref.get();
  return normalizeRewards(snap.val(), seasonId);
}
async function settleArcadeMatch(db, uid, code) {
  if (!validCode(code)) throw new Error('Código de partida inválido.');
  const room = (await db.ref('fightRooms/' + code).get()).val();
  if (!room || !isVerifiedFightResult(room, code) || !room.players?.[uid]) throw new Error('Resultado da partida não validado pelo Firebase.');
  const players = Object.keys(room.players);
  if (players.length !== 2) throw new Error('Partida com estrutura inválida.');
  const winnerUid = room.winnerUid, loserUid = players.find(id => id !== winnerUid);
  if (!VALID_GAMES.has(String(room.arcadeGame || 'kf2k2mp2'))) throw new Error('Jogo competitivo inválido.');
  const seasonId = String(room.rankedSeasonId || 'S1').toUpperCase();
  if (!safeSeason(seasonId)) throw new Error('Temporada inválida.');
  const lockRef = db.ref('arcadeRankedLocks/' + seasonId);
  const lockToken = randomUUID();
  const lock = await lockRef.transaction(current => {
    if (current && Number(current.at || 0) > Date.now() - 30000 && current.code !== code) return;
    return { code, token: lockToken, at: Date.now() };
  }, { applyLocally: false });
  if (!lock.committed) throw new Error('Outra partida está sendo contabilizada. Tente novamente em alguns segundos.');
  try {
    const matchRef = db.ref('arcadeRankedMatches/' + seasonId + '/' + code);
    let settlement = (await matchRef.get()).val();
    const expectedPlayers = [winnerUid, loserUid].sort();
    const savedPlayers = Object.keys(safeObject(settlement?.players)).sort();
    const savedIsValid = settlement && Number(settlement.authorityVersion) === 1 &&
      settlement.code === code && settlement.seasonId === seasonId &&
      settlement.winnerUid === winnerUid && settlement.loserUid === loserUid &&
      settlement.game === String(room.arcadeGame || 'kf2k2mp2') &&
      savedPlayers.length === 2 && savedPlayers.every((id, index) => id === expectedPlayers[index]) &&
      settlement.players?.[winnerUid]?.result === 'win' && settlement.players?.[loserUid]?.result === 'loss' &&
      Number.isFinite(Number(settlement.players?.[winnerUid]?.delta)) &&
      Number.isFinite(Number(settlement.players?.[loserUid]?.delta));
    if (!savedIsValid) {
      const [winnerSnap, loserSnap] = await Promise.all([rankRef(db, seasonId, winnerUid).get(), rankRef(db, seasonId, loserUid).get()]);
      const winner = normalizeRank(winnerSnap.val()), loser = normalizeRank(loserSnap.val());
      const game = String(room.arcadeGame || 'kf2k2mp2');
      const wg = winner.games[game] || { rp: 0, played: 0 }, lg = loser.games[game] || { rp: 0, played: 0 };
      const transfer = competitiveTransfer(winner.rp, loser.rp, winner.played, loser.played);
      const gameTransfer = competitiveTransfer(wg.rp, lg.rp, wg.played, lg.played);
      const now = Date.now();
      const winnerDelta = transfer, loserDelta = -Math.min(loser.rp, transfer);
      const gameWinnerDelta = gameTransfer, gameLoserDelta = -Math.min(lg.rp, gameTransfer);
      settlement = {
        authorityVersion: 1, version: 2, matchId: seasonId + '_' + code, code, seasonId, game, winnerUid, loserUid,
        createdAt: now, finishedAt: Number(room.finishedAt || now), sourceRoomCode: code,
        sourceType: room.tournamentCode ? 'tournament' : 'ranked', tournamentCode: String(room.tournamentCode || ''),
        tournamentMatchId: String(room.tournamentMatchId || ''), finishReason: String(room.finishReason || 'confirmed'),
        resultVotes: safeObject(room.resultVotes),
        players: {
          [winnerUid]: { uid: winnerUid, result: 'win', beforeRp: winner.rp, delta: winnerDelta, afterRp: winner.rp + winnerDelta, beforePlayed: winner.played, beforeGameRp: wg.rp, gameDelta: gameWinnerDelta, afterGameRp: wg.rp + gameWinnerDelta },
          [loserUid]: { uid: loserUid, result: 'loss', beforeRp: loser.rp, delta: loserDelta, afterRp: Math.max(0, loser.rp + loserDelta), beforePlayed: loser.played, beforeGameRp: lg.rp, gameDelta: gameLoserDelta, afterGameRp: Math.max(0, lg.rp + gameLoserDelta) }
        }
      };
      await matchRef.set(settlement);
    }
    for (const playerUid of players) {
      const entry = settlement.players?.[playerUid];
      if (!entry || !['win', 'loss'].includes(entry.result)) throw new Error('Registro competitivo inválido.');
      let rankResult = null;
      await rankRef(db, seasonId, playerUid).transaction(current => {
        const state = normalizeRank(current);
        if (state.appliedMatches[code]) { rankResult = state; return state; }
        const won = entry.result === 'win', game = String(settlement.game);
        state.rp = Math.max(0, state.rp + Math.round(safeNumber(entry.delta)));
        state.played += 1;
        if (won) { state.wins += 1; state.currentStreak += 1; state.bestStreak = Math.max(state.bestStreak, state.currentStreak); }
        else { state.losses += 1; state.currentStreak = 0; }
        const gs = state.games[game] || { rp: 0, played: 0, wins: 0, losses: 0 };
        gs.rp = Math.max(0, gs.rp + Math.round(safeNumber(entry.gameDelta)));
        gs.played += 1; if (won) gs.wins += 1; else gs.losses += 1;
        state.games[game] = gs;
        state.revision += 1; state.updatedAt = Date.now(); state.lastMatchCode = code; state.lastDelta = Math.round(safeNumber(entry.delta));
        state.appliedMatches[code] = Number(settlement.finishedAt || state.updatedAt);
        rankResult = state;
        return state;
      }, { applyLocally: false });
      const rankState = normalizeRank((await rankRef(db, seasonId, playerUid).get()).val());
      const rewards = await addRankRewards(db, playerUid, seasonId, settlement, rankState, entry);
      await updateSeasonHistory(db, seasonId, playerUid, rankState);
      const publicFields = publicArcadeFields(rankState, rewards, seasonId);
      await db.ref('leaderboard/' + playerUid).update(publicFields);
      await db.ref('rankedSeasons/' + seasonId + '/leaderboard/' + playerUid).update(publicFields);
    }
    const canonicalPlayers = {};
    for (const playerUid of players) {
      const entry = settlement.players[playerUid];
      const rankState = normalizeRank((await rankRef(db, seasonId, playerUid).get()).val());
      canonicalPlayers[playerUid] = { uid: playerUid, name: String(room.players?.[playerUid]?.name || 'Jogador').slice(0, 20), result: entry.result, beforeRp: entry.beforeRp, delta: entry.delta, expectedAfterRp: entry.afterRp, beforeGameRp: entry.beforeGameRp, gameDelta: entry.gameDelta, expectedAfterGameRp: entry.afterGameRp, appliedRp: rankState.rp };
    }
    const record = {
      version: 1, authorityVersion: 1, matchId: settlement.matchId, code, seasonId, game: settlement.game, status: 'finished', ranked: true,
      sourceType: settlement.sourceType, tournamentCode: settlement.tournamentCode, tournamentMatchId: settlement.tournamentMatchId,
      createdAt: Number(room.createdAt || settlement.createdAt), startedAt: Number(room.launchAt || 0), finishedAt: Number(room.finishedAt || settlement.finishedAt),
      finishReason: settlement.finishReason, winnerUid, loserUid, resultVotes: safeObject(room.resultVotes), players: canonicalPlayers,
      replays: {}, receipts: {}, rematchOf: String(room.rematchOf || ''), rematchCode: '', updatedAt: Date.now()
    };
    const competitiveRef = db.ref('competitiveMatches/' + seasonId + '/' + code);
    const oldCompetitive = (await competitiveRef.get()).val() || {};
    record.replays = safeObject(oldCompetitive.replays);
    await competitiveRef.set(record);
    for (const playerUid of players) await db.ref('arcadeRankedInbox/' + playerUid + '/' + code).remove();
    const personal = normalizeRank((await rankRef(db, seasonId, uid).get()).val());
    const personalRewards = normalizeRewards((await rewardRef(db, uid).get()).val(), seasonId);
    return { settlement, rank: personal, rewards: personalRewards, recorded: true };
  } finally {
    await lockRef.transaction(current => current?.token === lockToken ? null : current, { applyLocally: false }).catch(() => {});
  }
}

async function transactReward(db, uid, seasonId, mutator) {
  const ref = rewardRef(db, uid);
  let changed = false;
  await ref.transaction(current => {
    const state = normalizeRewards(current, seasonId);
    const next = mutator(state);
    if (!next) return;
    next.revision = clamp(state.revision + 1, 0, 99999999);
    next.updatedAt = Date.now();
    changed = true;
    return next;
  }, { applyLocally: false });
  return { state: normalizeRewards((await ref.get()).val(), seasonId), changed };
}
async function updateSeasonHistory(db, seasonId, uid, rank) {
  const r = normalizeRank(rank), l = league(r.rp), ref = db.ref('arcadeSeasonHistory/' + uid + '/' + seasonId);
  await ref.transaction(current => {
    const prior = safeObject(current);
    return {
      ...prior, seasonId, label: seasonId, currentRp: r.rp,
      peakRp: Math.max(clamp(prior.peakRp, 0, 999999), r.rp),
      played: r.played, wins: r.wins, losses: r.losses, bestStreak: r.bestStreak,
      division: l.label, divisionIcon: l.icon, games: r.games, updatedAt: Date.now()
    };
  }, { applyLocally: false });
}
async function claimTournamentReward(db, uid, code, seasonId) {
  code = cleanCode(code);
  if (!validCode(code)) throw new Error('Código de torneio inválido.');
  const tournament = (await db.ref('arcadeTournaments/' + code).get()).val();
  const placement = await verifyTournament(tournament, code, db);
  const position = placement.championUid === uid ? 1 : placement.runnerUpUid === uid ? 2 : placement.thirdPlaceUid === uid ? 3 : 0;
  if (!position) return { awarded: false, reason: 'outside-podium' };
  const base = position === 1 ? { coins: 300, xp: 150, label: 'Campeão' } : position === 2 ? { coins: 150, xp: 80, label: 'Vice-campeão' } : { coins: 80, xp: 50, label: '3º lugar' };
  const result = await transactReward(db, uid, seasonId, state => {
    if (state.tournamentClaims[code]) return;
    const now = Date.now(), unlocked = [];
    const grant = id => { const before = Boolean(state.unlocks[id]); rewardUnlock(state, id, now); if (!before && state.unlocks[id]) unlocked.push(id); };
    if (position === 1) {
      state.trophies.tournaments = clamp(state.trophies.tournaments + 1, 0, 999999);
      grant('title_campeao');
      if (state.trophies.tournaments >= 3) grant('frame_champion');
    }
    const pass = applyPass(state, base.xp, now, grant, seasonId);
    const coins = base.coins + pass.coins;
    state.coins += coins; state.earned += coins;
    state.tournamentClaims[code] = { at: now, placement: position, label: base.label, coins, trophies: state.trophies.tournaments, passXp: base.xp, passRewards: pass.rewards, unlocked };
    return state;
  });
  await updatePublicArcade(db, uid, seasonId);
  return { awarded: result.changed, placement: position, claim: result.state.tournamentClaims[code], coins: result.state.coins, state: result.state };
}
async function claimSeasonReward(db, uid, seasonId) {
  const [metaSnap, rankSnap] = await Promise.all([
    db.ref('rankedSeasons/' + seasonId + '/meta').get(),
    db.ref('rankedSeasons/' + seasonId + '/finalRanks/' + uid).get()
  ]);
  const meta = metaSnap.val() || {}, raw = rankSnap.val();
  const rank = Number(raw?.rank ?? raw ?? 0);
  if (!meta.finalized || !Number.isInteger(rank) || rank < 1) throw new Error('A classificação final desta temporada ainda não foi publicada.');
  const reward = SEASON_REWARDS.find(x => rank <= x.max);
  if (!reward) return { awarded: false, reason: 'outside-top100', rank };
  const result = await transactReward(db, uid, seasonId, state => {
    if (state.seasonPlacementClaims[seasonId]) return;
    const now = Date.now(), unlocked = [];
    for (const id of reward.unlocks) {
      const was = Boolean(state.unlocks[id]); rewardUnlock(state, id, now);
      if (!was && state.unlocks[id]) unlocked.push(id);
    }
    state.coins += reward.coins; state.earned += reward.coins;
    state.seasonPlacementClaims[seasonId] = { at: now, rank, coins: reward.coins, label: reward.label, unlocked };
    return state;
  });
  await updatePublicArcade(db, uid, seasonId);
  return { awarded: result.changed, rank, reward, claim: result.state.seasonPlacementClaims[seasonId], state: result.state };
}
async function claimChallengeReward(db, uid, seasonId, challengeId) {
  const now = Date.now(), day = dailyKey(now), week = weeklyKey(now);
  const data = await db.ref('competitiveMatches/' + seasonId).get();
  const matches = Object.values(data.val() || {}).filter(m => m?.authorityVersion === 1 && m?.players?.[uid] && Number(m.finishedAt || 0) > 0);
  const startDay = Date.parse(day + 'T00:00:00Z');
  const d = new Date(now), dow = d.getUTCDay() || 7;
  const startWeek = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - dow + 1);
  const today = matches.filter(m => Number(m.finishedAt) >= startDay);
  const thisWeek = matches.filter(m => Number(m.finishedAt) >= startWeek);
  const countWins = list => list.filter(m => m.winnerUid === uid).length;
  const countGames = list => new Set(list.map(m => m.game)).size;
  const challenges = [
    { id: 'daily_' + day + '_play2', coins: 25, xp: 30, goal: 2, value: today.length },
    { id: 'daily_' + day + '_win1', coins: 35, xp: 40, goal: 1, value: countWins(today) },
    { id: 'daily_' + day + '_games2', coins: 30, xp: 35, goal: 2, value: countGames(today) },
    { id: 'weekly_' + week + '_play8', coins: 120, xp: 150, goal: 8, value: thisWeek.length },
    { id: 'weekly_' + week + '_win4', coins: 160, xp: 200, goal: 4, value: countWins(thisWeek) },
    { id: 'weekly_' + week + '_games4', coins: 180, xp: 220, goal: 4, value: countGames(thisWeek) }
  ];
  const challenge = challenges.find(x => x.id === challengeId);
  if (!challenge || challenge.value < challenge.goal) throw new Error('Este desafio ainda não foi concluído.');
  const result = await transactReward(db, uid, seasonId, state => {
    if (state.challengeClaims[challenge.id]) return;
    const grant = id => rewardUnlock(state, id, now);
    const pass = applyPass(state, challenge.xp, now, grant, seasonId);
    const total = challenge.coins + pass.coins;
    state.coins += total; state.earned += total;
    state.challengeClaims[challenge.id] = { at: now, coins: challenge.coins, xp: challenge.xp, passRewards: pass.rewards };
    return state;
  });
  await updatePublicArcade(db, uid, seasonId);
  return { claimed: result.changed, challenge, state: result.state };
}
async function buyReward(db, uid, seasonId, itemId) {
  const item = SHOP[String(itemId || '')];
  if (!item) throw new Error('Item da loja inválido.');
  const result = await transactReward(db, uid, seasonId, state => {
    if (state.unlocks[itemId]) return;
    if (state.coins < item.price) throw new Error('Moedas insuficientes.');
    const now = Date.now();
    state.coins -= item.price; state.spent += item.price;
    state.purchases[itemId] = { at: now, price: item.price };
    state.unlocks[itemId] = now;
    return state;
  });
  await updatePublicArcade(db, uid, seasonId);
  return { bought: result.changed, item: { id: itemId, type: item.type, price: item.price }, state: result.state };
}
async function equipReward(db, uid, seasonId, itemId) {
  const type = ITEM_TYPES[String(itemId || '')];
  if (!type || !['title', 'frame', 'banner', 'effect'].includes(type)) throw new Error('Cosmético inválido para equipar.');
  const result = await transactReward(db, uid, seasonId, state => {
    if (!state.unlocks[itemId]) throw new Error('Você ainda não desbloqueou este cosmético.');
    state.equipped[type] = itemId;
    return state;
  });
  await updatePublicArcade(db, uid, seasonId);
  return { equipped: result.changed, item: { id: itemId, type }, state: result.state };
}
function sanitizePublicRow(input) {
  const src = safeObject(input), out = {};
  const numeric = ['rating', 'wins', 'played', 'totalPlayed', 'totalWins', 'bestStreak', 'duelWins', 'duelLosses', 'bestScore', 'arenaBestScore', 'arenaMaxPlayers', 'arenaPlayed', 'geoWins', 'geoPlayed', 'geoBestScore', 'accuracy'];
  for (const key of numeric) if (src[key] !== undefined) out[key] = clamp(src[key], 0, key === 'rating' || key === 'bestScore' || key === 'geoBestScore' ? 1000000000 : 10000000);
  const strings = ['displayName', 'bestMode', 'bestUniverse', 'bestChallenge', 'bestDifficulty', 'termBestMode'];
  for (const key of strings) if (src[key] !== undefined) out[key] = String(src[key] || '').slice(0, key === 'displayName' ? 20 : 80);
  out.displayName = out.displayName || 'Jogador';
  out.updatedAt = Date.now();
  return out;
}
async function updatePublicArcade(db, uid, seasonId) {
  const [rankSnap, rewardSnap] = await Promise.all([rankRef(db, seasonId, uid).get(), rewardRef(db, uid).get()]);
  const fields = publicArcadeFields(rankSnap.val(), rewardSnap.val(), seasonId);
  await Promise.all([
    db.ref('leaderboard/' + uid).update(fields),
    db.ref('rankedSeasons/' + seasonId + '/leaderboard/' + uid).update(fields)
  ]);
}
async function profileSync(db, uid, body) {
  // Never accept score, rating, RP, win/loss or reward values from the browser.
  // The client may update only its display name; competitive fields are re-derived below.
  const displayName = String(body.displayName || 'Jogador').replace(/[<>]/g, '').trim().slice(0, 20) || 'Jogador';
  const season = await getCurrentSeason(db);
  const [rankSnap, rewardSnap] = await Promise.all([
    rankRef(db, season.id, uid).get(),
    rewardRef(db, uid).get()
  ]);
  const fields = publicArcadeFields(rankSnap.val(), rewardSnap.val(), season.id);
  const updatedAt = Date.now();
  await Promise.all([
    db.ref('leaderboard/' + uid).update({ displayName, ...fields, updatedAt }),
    db.ref('rankedSeasons/' + season.id + '/leaderboard/' + uid).update({
      displayName, ...fields, seasonId: season.id, seasonLabel: season.label, updatedAt
    })
  ]);
  return { updatedAt, seasonId: season.id };
}
async function archiveSeason(db, uid, seasonId) {
  if (!safeSeason(seasonId)) throw new Error('Temporada inválida.');
  const snap = await rankRef(db, seasonId, uid).get(), rank = normalizeRank(snap.val()), l = league(rank.rp);
  const ref = db.ref('arcadeSeasonHistory/' + uid + '/' + seasonId);
  await ref.transaction(current => {
    const old = safeObject(current);
    return { ...old, seasonId, label: seasonId, finalRp: rank.rp, currentRp: rank.rp, peakRp: Math.max(clamp(old.peakRp, 0, 999999), rank.rp), division: l.label, divisionIcon: l.icon, played: rank.played, wins: rank.wins, losses: rank.losses, bestStreak: rank.bestStreak, games: rank.games, archivedAt: Date.now() };
  }, { applyLocally: false });
  return (await ref.get()).val();
}
async function linkReplayToMatch(db, uid, replayId) {
  replayId = String(replayId || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 120);
  if (!replayId) throw new Error('Replay inválido.');
  const replay = (await db.ref('arcadeReplays/' + replayId).get()).val();
  if (!replay || replay.uploaderUid !== uid) throw new Error('Replay não pertence a esta conta.');
  const code = cleanCode(replay.room);
  if (!validCode(code)) return { linked: false, reason: 'not-ranked-room' };
  const room = (await db.ref('fightRooms/' + code).get()).val();
  if (!room || room.status !== 'finished' || !room.players?.[uid]) throw new Error('A partida do replay não foi validada.');
  const seasonId = String(room.rankedSeasonId || 'S1').toUpperCase();
  const matchRef = db.ref('competitiveMatches/' + seasonId + '/' + code);
  const match = (await matchRef.get()).val();
  if (!match || Number(match.authorityVersion) !== 1 || !match.players?.[uid]) throw new Error('A partida ainda não possui registro competitivo validado.');
  const replayMeta = {
    id: replayId, visibility: String(replay.visibility || 'participants'),
    inputReplay: Boolean(replay.inputReplay), audio: Boolean(replay.audio),
    uploadedAt: clamp(replay.uploadedAt, 0, 9999999999999), uploaderUid: uid
  };
  await matchRef.child('replays/' + replayId).set(replayMeta);
  await matchRef.child('updatedAt').set(Date.now());
  return { linked: true, code, seasonId };
}
async function linkRematchToMatch(db, uid, code, rematchCode) {
  code = cleanCode(code); rematchCode = cleanCode(rematchCode);
  if (!validCode(code) || !validCode(rematchCode)) throw new Error('Código de revanche inválido.');
  const [oldRoom, nextRoom, match] = await Promise.all([
    db.ref('fightRooms/' + code).get().then(x => x.val()),
    db.ref('fightRooms/' + rematchCode).get().then(x => x.val()),
    db.ref('competitiveMatches/' + String((await getCurrentSeason(db)).id) + '/' + code).get().then(x => x.val()).catch(() => null)
  ]);
  if (!oldRoom?.players?.[uid] || !nextRoom?.players?.[uid] || nextRoom.rematchOf !== code) throw new Error('A revanche não pertence a esta conta ou partida.');
  if (!match || Number(match.authorityVersion) !== 1 || !match.players?.[uid]) return { linked: false };
  const seasonId = String(oldRoom.rankedSeasonId || 'S1').toUpperCase();
  await db.ref('competitiveMatches/' + seasonId + '/' + code + '/rematchCode').set(rematchCode);
  await db.ref('competitiveMatches/' + seasonId + '/' + code + '/updatedAt').set(Date.now());
  return { linked: true };
}
async function runAction(db, uid, body) {
  const action = String(body.action || '');
  const season = await getCurrentSeason(db);
  if (action === 'state') {
    const [rankSnap, rewardSnap] = await Promise.all([rankRef(db, season.id, uid).get(), rewardRef(db, uid).get()]);
    return { season, rank: normalizeRank(rankSnap.val()), rewards: normalizeRewards(rewardSnap.val(), season.id) };
  }
  if (action === 'profileSync') return profileSync(db, uid, body);
  if (action === 'linkReplay') return linkReplayToMatch(db, uid, body.replayId);
  if (action === 'linkRematch') return linkRematchToMatch(db, uid, body.code, body.rematchCode);
  if (action === 'settle') return settleArcadeMatch(db, uid, body.code);
  if (action === 'claimTournament') return claimTournamentReward(db, uid, body.code, season.id);
  if (action === 'claimSeason') return claimSeasonReward(db, uid, String(body.seasonId || season.id).toUpperCase());
  if (action === 'claimChallenge') return claimChallengeReward(db, uid, season.id, String(body.challengeId || ''));
  if (action === 'buyItem') return buyReward(db, uid, season.id, String(body.itemId || ''));
  if (action === 'equipItem') return equipReward(db, uid, season.id, String(body.itemId || ''));
  if (action === 'archiveSeason') return archiveSeason(db, uid, String(body.seasonId || ''));
  throw new Error('Ação de economia Arcade inválida.');
}
const rateWindows = new Map();
function allowRequest(uid) {
  const now = Date.now(), current = rateWindows.get(uid);
  if (!current || now - current.start > 60000) { rateWindows.set(uid, { start: now, count: 1 }); return true; }
  current.count += 1;
  return current.count <= 40;
}
function respond(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}
export default async function handler(req, res) {
  if (req.method !== 'POST') return respond(res, 405, { error: 'Método não permitido.' });
  try {
    const header = String(req.headers?.authorization || req.headers?.Authorization || '');
    const token = header.startsWith('Bearer ') ? header.slice(7) : '';
    if (!token) return respond(res, 401, { error: 'Autenticação necessária.' });
    const { auth, db } = await quotaServices();
    const decoded = await auth.verifyIdToken(token, true);
    const uid = String(decoded.uid || '');
    if (!uid || !allowRequest(uid)) return respond(res, 429, { error: 'Muitas solicitações. Aguarde um minuto.' });
    let body = req.body || {};
    if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
    if (!body || typeof body !== 'object' || JSON.stringify(body).length > 32768) return respond(res, 400, { error: 'Solicitação inválida.' });
    const result = await runAction(db, uid, body);
    return respond(res, 200, { ok: true, result });
  } catch (error) {
    const message = String(error?.message || 'Falha ao processar a solicitação.');
    const status = message.includes('não validado') || message.includes('não foi concluído') || message.includes('não confere') || message.includes('não corresponde') || message.includes('inválido') || message.includes('incompleta') ? 400 : message.includes('Outra partida') ? 409 : 500;
    if (status === 500) console.error('[arcade-authority]', error);
    return respond(res, status, { error: status === 500 ? 'Serviço competitivo indisponível.' : message });
  }
}
