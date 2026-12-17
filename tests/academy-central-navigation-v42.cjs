'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html', 'utf8');
const nav = fs.readFileSync('experience-v34.js', 'utf8');
const academy = fs.readFileSync('academy-v3.js', 'utf8');

assert.ok(html.includes('id="academyNavButton"'), 'Academy button must exist');
assert.ok(html.includes('/experience-v34.js?v=42.0.0'), 'Updated navigation router must bypass cache');
assert.ok(nav.includes("if(button.id==='academyNavButton')return null;"), 'Academy must bypass the central capture handler');
assert.ok(!nav.includes("academyNavButton:'academy'"), 'Academy must not be captured into a new-tab route');
assert.ok(!nav.includes("if(kind==='academy')"), 'Academy must not wait for a deep-link on a separate tab');
assert.ok(academy.includes("academyNavButton.addEventListener('click',open)"), 'Academy module must handle its own click');
assert.ok(academy.includes("core()?.showScreen('academyScreen')"), 'Academy action must display its screen');
console.log('Academia V42 same-tab click tests passed.');
