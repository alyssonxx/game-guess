'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');

const index = fs.readFileSync('index.html', 'utf8');
const academy = fs.readFileSync('academy-v3.js', 'utf8');
const firebase = fs.readFileSync('firebase.js', 'utf8');

assert.match(index, /id="academyNavButton"/, 'navigation must contain the Academy button');
assert.match(index, /id="academyScreen"/, 'Academy screen must be created');
assert.doesNotMatch(index, /<script[^>]+src=["']\\/ranking\\.js/, 'legacy ranking implementation must not be loaded');
assert.match(index, /src=["']\\/firebase\\.js/, 'Firebase ranking implementation must remain loaded');

assert.match(academy, /academyNavButton=\\$\\('academyNavButton'\\)/, 'Academy module must locate its navigation button');
assert.match(academy, /academyNavButton\\.addEventListener\\('click',open\\)/, 'Academy button must directly open its screen');
assert.match(academy, /function open\\(\\)\\{load\\(\\);core\\(\\)\\?\\.showScreen\\('academyScreen'\\);render\\(\\)\\}/, 'Academy entry point must render the screen');

assert.ok(firebase.includes('rankedSeasons/') && firebase.includes('currentUser.uid'), 'ranking must read/write season data per authenticated UID');
assert.match(firebase, /function ratingOf\\(p=\\{\\}\\)/, 'global score must use the canonical profile score function');
assert.ok(firebase.includes('leaderboard/') && firebase.includes('leaderboardRow(merged,currentUser)'), 'lifetime leaderboard row must use the authenticated profile');

console.log('Ranking/Academia V39: navegação direta, remoção do ranking duplicado e contratos de leitura/gravação por UID aprovados.');
