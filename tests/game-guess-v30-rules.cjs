const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const html=read('index.html'),js=read('experience-v30.js'),css=read('experience-v30.css'),ch=read('challenges.js'),fb=read('firebase.js'),app=read('app.js'),pkg=JSON.parse(read('package.json'));
assert.match(html,/experience-v30\.css\?v=30\.0\.0/);assert.match(html,/experience-v30\\.js\\?v=30\\.0\\.1/);
assert.match(js,/Memória Gamer/);assert.match(js,/Mito ou Verdade/);assert.match(js,/function flipMemory/);assert.match(js,/function answerTruth/);assert.match(js,/memory!==current/);assert.match(js,/memory===completed/);assert.match(js,/function awardGame/);assert.match(js,/ggV30DailyMissions/);assert.match(js,/gameGuessFavoritesV30/);
assert.match(ch,/function isChallengeClaimed/);assert.match(ch,/Missão em andamento/);assert.match(ch,/ggGlobalXP/);
assert.match(fb,/compactChallengeClaims/);assert.match(fb,/mergeChallengeClaims/);assert.match(app,/completedChallenges/);
assert.match(css,/prefers-reduced-motion/);assert.ok(pkg.scripts.test.includes('tests/game-guess-v30-rules.cjs'));
for(const file of ['experience-v30.js','challenges.js','firebase.js','app.js']){const r=spawnSync(process.execPath,['--check',path.join(root,file)],{encoding:'utf8'});assert.equal(r.status,0,file+': '+r.stderr);}
console.log('Game Guess V30: biblioteca, progressão, missões, minijogos e sintaxe OK.');