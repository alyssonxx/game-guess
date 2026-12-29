'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');

const index = fs.readFileSync('index.html', 'utf8');
const academy = fs.readFileSync('academy-v3.js', 'utf8');
const firebase = fs.readFileSync('firebase.js', 'utf8');

assert.ok(index.includes('id="academyNavButton"'), 'navigation must contain the Academy button');
assert.ok(index.includes('id="academyScreen"'), 'Academy screen must be created');
assert.ok(!index.includes('src="/ranking.js'), 'legacy ranking implementation must not be loaded');
assert.ok(index.includes('src="/firebase.js'), 'Firebase ranking implementation must remain loaded');

assert.ok(academy.includes("academyNavButton=$('academyNavButton')"), 'Academy module must locate its navigation button');
assert.ok(academy.includes("academyNavButton.addEventListener('click',open)"), 'Academy button must directly open its screen');
assert.ok(academy.includes("function open(){load();core()?.showScreen('academyScreen');render()}"), 'Academy entry point must render the screen');

const rules = JSON.parse(fs.readFileSync('database.rules.json', 'utf8')).rules;
const dispatcher = fs.readFileSync('api/[...path].js', 'utf8');
const authority = fs.readFileSync('api-handlers/arcade-authority.js', 'utf8');
assert.ok(firebase.includes('rankedSeasons/') && firebase.includes('currentUser.uid'), 'ranking readers remain scoped to the authenticated user');
assert.ok(firebase.includes('function ratingOf(p={})'), 'global score still uses its canonical calculation');
assert.ok(firebase.includes("arcadeAuthorityRequest('profileSync'"), 'public profile sync goes through the server endpoint');
assert.ok(!firebase.includes("set(ref(db,`leaderboard/"), 'browser cannot write lifetime leaderboard rows');
assert.equal(rules.leaderboard.$uid['.write'], false, 'lifetime leaderboard writes are server-only');
assert.equal(rules.rankedSeasons.$seasonId.leaderboard.$uid['.write'], false, 'season leaderboard writes are server-only');
assert.equal(rules.arcadeRankedPlayers.$seasonId.$uid['.write'], false, 'rank points are server-only');
assert.equal(rules.arcadeRankedMatches.$seasonId.$code['.write'], false, 'rank settlements are server-only');
assert.equal(rules.arcadeRewardProfiles.$uid['.write'], false, 'coin and unlock profiles are server-only');
assert.equal(rules.arcadeRankedInbox.$uid.$code['.write'], false, 'rank inbox is server-only');
assert.equal(rules.competitiveMatches.$seasonId.$code['.write'], false, 'canonical match history is server-only');
assert.ok(dispatcher.includes("import arcadeAuthority from '../api-handlers/arcade-authority.js'"), 'catch-all dispatcher imports Arcade authority');
assert.ok(dispatcher.includes("'arcade-authority': arcadeAuthority"), 'Arcade authority is reachable through the existing dispatcher');
assert.ok(authority.includes('auth.verifyIdToken(token, true)'), 'server verifies Firebase ID tokens and revocation');
assert.ok(authority.includes('isVerifiedFightResult(room, code)'), 'server verifies match results before settlement');
assert.ok(!authority.includes('sanitizePublicRow(body.row)'), 'server never accepts client-supplied leaderboard scores');

console.log('Ranking/Academia V39+: navigation and server-authoritative Arcade ranking/rewards passed.');
