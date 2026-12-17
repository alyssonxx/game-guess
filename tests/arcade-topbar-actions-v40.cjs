'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');

const index = fs.readFileSync('index.html', 'utf8');
const arcade = fs.readFileSync('arcade-competitive.js', 'utf8');
const academy = fs.readFileSync('academy-v3.js', 'utf8');
const navigation = fs.readFileSync('experience-v34.js', 'utf8');

assert.ok(index.includes('id="arcadeCoinsTop"') && index.includes('aria-label="Abrir recompensas Arcade Coins"'), 'AC must be exposed as a rewards navigation control');
assert.ok(index.includes('id="arcadeRpTop"') && index.includes('aria-label="Abrir ranking Arcade Ranked"'), 'RP must be exposed as a ranking navigation control');
assert.ok(index.includes('/arcade-competitive.js?v=40.0.0'), 'Arcade button bindings must bypass stale browser caches');
assert.ok(index.includes('/academy-v3.js?v=40.0.0'), 'Academy fix must bypass stale browser caches');

assert.ok(arcade.includes("$('arcadeCoinsTop')?.addEventListener('click', openRewards)"), 'AC click must open the rewards screen');
assert.ok(arcade.includes("$('arcadeRpTop')?.addEventListener('click', openRanked)"), 'RP click must open the Arcade Ranked view');
assert.ok(arcade.includes("FB()?.loadRanking?.('arcadeRp')"), 'RP action must filter ranking to Arcade RP');
assert.ok(academy.includes("academyNavButton.addEventListener('click',open)"), 'Academy click must directly open the Academy screen');
assert.ok(academy.includes("core()?.showScreen('academyScreen')"), 'Academy action must switch to its screen');
assert.ok(navigation.includes("academyNavButton:'academy'"), 'Academy must be registered in the central launch router');
assert.ok(navigation.includes("if(kind==='academy')return window.GameGuessAcademyV3?.open?(window.GameGuessAcademyV3.open(),true):false;"), 'Academy deep-link must execute its open method');
assert.ok(index.includes('/experience-v34.js?v=40.0.0'), 'Central navigation router must bypass the stale browser cache');

console.log('Topbar V40: AC, RP e Academia com destinos e cache bust aprovados.');
