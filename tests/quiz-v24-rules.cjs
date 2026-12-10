const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const quiz = fs.readFileSync(path.join(root, 'quiz.js'), 'utf8');
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const styles = fs.readFileSync(path.join(root, 'experience-v24.css'), 'utf8');
const experience = fs.readFileSync(path.join(root, 'experience-v24.js'), 'utf8');

assert.match(quiz, /practice:\{label:'Treino'/);
assert.match(quiz, /blitz:\{label:'Blitz'/);
assert.match(quiz, /insane:\{label:'Insano'/);
assert.match(quiz, /function questionSeconds\(\)/);
assert.match(quiz, /function updateProgress\(\)/);
assert.match(quiz, /function advanceQuestion\(\)/);
assert.match(quiz, /ggV24QuizHistory/);
assert.match(quiz, /ggV24QuizStats/);
assert.match(quiz, /function renderReview\(\)/);
assert.match(quiz, /data-quiz-next/);
assert.doesNotMatch(quiz, /setTimeout\(\(\)=>\{state\.index\+\+;loadQuestion\(\);\},1250\)/);

assert.match(index, /experience-v24\.css\?v=24\.0\.0/);
assert.match(index, /experience-v24\.js\?v=24\.0\.0/);
assert.match(index, /quiz\.js\?v=24\.0\.0/);
assert.match(styles, /ggv24-quickbar/);
assert.match(styles, /ggv24-command-overlay/);
assert.match(styles, /ggv24-review/);
assert.match(experience, /Ctrl K/);
assert.match(experience, /function openPalette\(\)/);


const installer = fs.readFileSync(path.join(root, 'APLICAR-V24.ps1'), 'utf8');
const launcher = fs.readFileSync(path.join(root, 'APLICAR-V24.bat'), 'utf8');
assert.ok(installer.includes('$Branch = "release/game-guess-v24-redesign-quiz"'));
assert.match(installer, /git stash push -u/);
assert.match(installer, /npm test/);
assert.ok(launcher.includes('APLICAR-V24.ps1'));

console.log('PASS: V24 quiz modes, progress, manual advance, answer review, local history, command palette and visual assets.');
