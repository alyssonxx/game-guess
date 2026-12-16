'use strict';
const fs=require('fs'),assert=require('assert');
const html=fs.readFileSync('index.html','utf8');
const css=fs.readFileSync('experience-v33.css','utf8');
const js=fs.readFileSync('experience-v33.js','utf8');
const required=[
 ['home hero preview','#v33HeroPreview'],['home stats','hero-stats'],['ranked area','#homeArcadeRankedSection'],
 ['feature cards','.home-feature-grid'],['mode library','#modeGrid'],['friends arena','.arena-callout'],
 ['classic game view','#gameScreen .game-layout'],['arcade catalog','#kofScreen .arcade-v2-grid'],
 ['arena room setup','#duelLobbyScreen .duel-lobby-grid']
];
for(const [label,token] of required)assert(css.includes(token), 'Missing prototype layout: '+label);
for(const token of ['#FF2E93','#22E4FF','#8B5CFF','#FFD23F','#7CFF6B','#0B0B14','#13132A','#2C2C54'])assert(css.includes(token),'Missing reference color '+token);
for(const id of ['imageShell','guessInput','guessButton','skipButton','roundScorePreview','assistResult','duelUniverseSelect','duelDifficultySelect','duelQuizCategorySelect','duelChallengeSelect','joinDuelCode','createDuelButton','joinDuelButton'])assert(html.includes('id="'+id+'"'),'Missing real control '+id);
for(const token of ['mountHeroPreview','mountArenaOptions','mountArenaHomeCard','v33-option-group','GameGuessArcadeX1.open','GameGuessDuel.open'])assert(js.includes(token),'Missing functional connection '+token);
assert(html.includes('experience-v33.css?v=33.0.0'),'V33 styles not loaded');
assert(html.includes('experience-v33.js?v=33.0.0'),'V33 script not loaded');
assert(!html.includes('experience-v32.css?v=32.0.0')&&!html.includes('experience-v32.js?v=32.0.0'),'Previous V32 approximation must be disabled');
console.log('Game Guess V33 exact-prototype layout and functional control checks passed.');
