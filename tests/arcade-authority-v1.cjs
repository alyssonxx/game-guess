'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
async function main() {
const { competitiveTransfer, isVerifiedFightResult } = await import('../api-handlers/arcade-authority.js');

const room = (patch = {}) => ({
  status: 'finished',
  ranked: true,
  winnerUid: 'winner',
  players: { winner: { uid: 'winner' }, loser: { uid: 'loser' } },
  resultVotes: { winner: 'winner', loser: 'winner' },
  ...patch
});

assert.equal(competitiveTransfer(0, 0, 0, 0), 28, 'first ten placement matches receive the placement adjustment');
assert.equal(competitiveTransfer(2000, 1400, 10, 10), 6, 'a large favorite win receives the smallest transfer');
assert.equal(competitiveTransfer(500, 600, 10, 10), 28, 'a lower-rated winner receives the larger transfer');

assert.equal(isVerifiedFightResult(room(), 'ABC234'), true, 'both players confirming the same winner is valid');
assert.equal(isVerifiedFightResult(room({ resultVotes: { winner: 'winner', loser: 'loser' } }), 'ABC234'), false, 'conflicting result votes are rejected');
assert.equal(isVerifiedFightResult(room({ resultVotes: { winner: 'winner' } }), 'ABC234'), false, 'a single vote cannot settle a match');
assert.equal(isVerifiedFightResult(room({ finishReason: 'forfeit', forfeitUid: 'loser' }), 'ABC234'), true, 'a verified forfeit is valid');
assert.equal(isVerifiedFightResult(room({ finishReason: 'forfeit', forfeitUid: 'winner' }), 'ABC234'), false, 'a player cannot claim a forfeit win against themselves');
assert.equal(isVerifiedFightResult(room({
  finishReason: 'disconnect',
  disconnectLoserUid: 'loser',
  players: { winner: { uid: 'winner' }, loser: { uid: 'loser', disconnectedAt: Date.now() - 60000 } }
}), 'ABC234'), true, 'a disconnect result requires the grace period');
assert.equal(isVerifiedFightResult(room({
  finishReason: 'disconnect',
  disconnectLoserUid: 'loser',
  players: { winner: { uid: 'winner' }, loser: { uid: 'loser', disconnectedAt: Date.now() - 1000 } }
}), 'ABC234'), false, 'a disconnect result cannot skip the grace period');
assert.equal(isVerifiedFightResult(room(), 'BAD!00'), false, 'invalid room codes are rejected');

const rules = JSON.parse(fs.readFileSync('database.rules.json', 'utf8')).rules;
assert.equal(rules.leaderboard.$uid['.write'], false);
assert.equal(rules.rankedSeasons.$seasonId.leaderboard.$uid['.write'], false);
assert.equal(rules.arcadeRankedPlayers.$seasonId.$uid['.write'], false);
assert.equal(rules.arcadeRankedMatches.$seasonId.$code['.write'], false);
assert.equal(rules.arcadeRewardProfiles.$uid['.write'], false);
assert.equal(rules.arcadeRankedInbox.$uid.$code['.write'], false);
assert.equal(rules.competitiveMatches.$seasonId.$code['.write'], false);
assert.equal(rules.arcadeRankedLocks['.write'], false);
assert.ok(rules.fightRooms.$code.forfeitUid['.validate'].includes('auth.uid === newData.val()'));
assert.ok(rules.fightRooms.$code.disconnectLoserUid['.validate'].includes('45000'));

const firebase = fs.readFileSync('firebase.js', 'utf8');
const dispatcher = fs.readFileSync('api/[...path].js', 'utf8');
const authority = fs.readFileSync('api-handlers/arcade-authority.js', 'utf8');
assert.ok(firebase.includes("arcadeAuthorityRequest('settle'"));
assert.ok(firebase.includes("arcadeAuthorityRequest('claimChallenge'"));
assert.ok(firebase.includes("arcadeAuthorityRequest('buyItem'"));
assert.ok(firebase.includes("arcadeAuthorityRequest('profileSync'"));
assert.ok(!firebase.includes("set(ref(db,`leaderboard/"), 'browser code must not write the lifetime leaderboard');
assert.ok(!firebase.includes("set(ref(db,`rankedSeasons/"), 'browser code must not write the season leaderboard');
assert.ok(dispatcher.includes("'arcade-authority': arcadeAuthority"));
assert.ok(authority.includes('auth.verifyIdToken(token, true)'));
assert.ok(authority.includes('settlement.authorityVersion') && authority.includes('savedIsValid'));
assert.ok(authority.includes('async function claimChallengeReward'));
assert.ok(authority.includes('async function claimSeasonReward'));

console.log('Arcade authority V1: server-only ranking/rewards, verified results and disconnect protection passed.');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
