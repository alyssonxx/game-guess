'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html', 'utf8');
const nav = fs.readFileSync('experience-v34.js', 'utf8');
const academy = fs.readFileSync('academy-v3.js', 'utf8');

assert.ok(html.includes('id="academyNavButton"'), 'Academy button must exist');
assert.ok(html.includes('/academy-v3.js?v=49.0.0'), 'Academy module must bypass stale cache');
assert.ok(html.includes('/experience-v34.js?v=48.0.0'), 'Router must bypass stale cache');
assert.ok(nav.includes("if(button.id==='academyNavButton')"), 'Central capture must own Academy click');
assert.ok(nav.includes('openAcademyFromTopbar();'), 'Central capture must invoke Academy directly in the same tab');
assert.ok(nav.includes("script.src='/academy-v3.js?v=49.0.0'"), 'Router must retry-load the module if the global is absent');
assert.ok(nav.includes("script.onerror=()=>{script.remove();showAcademyBootError"), 'Failed module load must show a visible error');
assert.ok(nav.includes("api.open();"), 'Router must call the module API');
assert.ok(!nav.includes("academyNavButton:'academy'"), 'Academy must not be routed into a new tab');
assert.ok(!nav.includes("if(kind==='academy')"), 'Academy must not use query-string launch');
assert.ok(academy.includes("window.GameGuessAcademyV3={open"), 'Academy module must expose its open API');
console.log('Academia V43 direct-open tests passed.');
