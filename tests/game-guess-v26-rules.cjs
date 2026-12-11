const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const html=read('index.html'),source=read('experience-v26.js'),css=read('experience-v26.css'),achievements=read('achievements.js'),pkg=JSON.parse(read('package.json'));
assert.match(html,/experience-v26\.css\?v=26\.0\.0/);
assert.match(html,/experience-v26\.js\?v=26\.0\.0/);
assert.match(source,/const WHO=\[/);assert.match(source,/const CONNECTIONS=\[/);
assert.match(source,/function submitWho\(\)/);assert.match(source,/function resolveConnection\(selected\)/);
assert.match(source,/GameGuessRanked\?\.record/);assert.match(source,/ggGlobalXP/);assert.match(source,/Imagem Misteriosa/);
assert.match(achievements,/gg_who_perfect/);assert.match(achievements,/gg_connection_perfect/);assert.match(achievements,/gg_connection_streak/);
assert.match(css,/\.ggv26-connection-tiles/);assert.match(css,/@media\(max-width:560px\)/);assert.match(css,/prefers-reduced-motion/);
assert.ok(pkg.scripts.test.includes('tests/game-guess-v26-rules.cjs'));
for(const file of ['experience-v26.js','achievements.js']){const result=spawnSync(process.execPath,['--check',path.join(root,file)],{encoding:'utf8'});assert.equal(result.status,0,result.stderr);}
console.log('Game Guess V26: integração, minijogos, conquistas, ranking e responsividade OK.');