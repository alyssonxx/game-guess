'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html', 'utf8');
const nav = fs.readFileSync('experience-v34.js', 'utf8');
const academy = fs.readFileSync('academy-v3.js', 'utf8');

assert.ok(html.includes('id="academyNavButton"'), 'Academy button must exist');
assert.ok(html.includes('/experience-v34.js?v=41.0.0'), 'Updated navigation router must bypass cache');
assert.ok(nav.includes("academyNavButton:'academy'"), 'Academy button must use central navigation');
assert.ok(nav.includes("if(kind==='academy')return window.GameGuessAcademyV3?.open?(window.GameGuessAcademyV3.open(),true):false;"), 'Academy route must call the module open function');
assert.ok(nav.includes("url.searchParams.set('ggLaunch',desc.kind)"), 'Route must survive opening the separate tab');
assert.ok(nav.includes('autoLaunchFromQuery()'), 'New tab must execute the route after loading');
assert.ok(academy.includes("academyNavButton.addEventListener('click',open)"), 'Academy module must keep its direct handler');
assert.ok(academy.includes("core()?.showScreen('academyScreen')"), 'Academy must display its screen');
console.log('Academia V41 central navigation tests passed.');
