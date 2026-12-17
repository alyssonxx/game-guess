'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const context={window:{}};vm.runInNewContext(fs.readFileSync('academy-v5-content.js','utf8'),context);
const data=context.window.GameGuessAcademyContentV5;
assert.ok(data,'V5 content module is exported');
assert.equal(data.lessons.length,23,'23 structured lessons');
assert.equal(data.questions.length,26,'26 original questions');
assert.equal(data.lessons.reduce((n,l)=>n+l.cards.length,0),46,'46 flashcards');
for(const lesson of data.lessons){
 assert.ok(lesson.goal&&lesson.sections.length===3&&lesson.summary.length>=3,'complete lesson: '+lesson.id);
 assert.ok(lesson.cards.length>=2,'flashcards for '+lesson.id);
}
for(const q of data.questions){
 assert.ok(q.question&&q.options.length>=2,'question options: '+q.id);
 assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length,'valid answer index: '+q.id);
 assert.equal(q.optionExplanations.length,q.options.length,'feedback for every alternative: '+q.id);
 assert.equal(q.origin,'autoral','authorship is explicit');
}
const academy=fs.readFileSync('academy-v3.js','utf8');
const ui=fs.readFileSync('academy-v5-ui.js','utf8');
const html=fs.readFileSync('index.html','utf8');
const css=fs.readFileSync('academy-v5.css','utf8');
assert.ok(academy.includes('GameGuessAcademyContentV5?.questions'),'new question bank is included in original simulator');
assert.ok(academy.includes('secondsLeft:duration*60')&&academy.includes('id="g3duration"'),'simulator uses one overall timer');
assert.ok(!academy.includes('sim.seconds=60'),'timer is not reset on every question');
assert.ok(academy.includes('Análise de todas as alternativas'),'final review provides alternative analysis');
assert.ok(ui.includes('b.dataset.gga5Tab=id')&&ui.includes("data-gga5-syllabus")&&ui.includes("data-gga5-rate"),'new learning views and controls');
assert.ok(ui.includes('intervalDays')&&ui.includes('dueAt'),'flashcards persist spaced-review intervals');
assert.ok(ui.includes('lessonDone')&&ui.includes('customSyllabus'),'lesson and custom syllabus progress');
assert.ok(html.indexOf('/academy-v5-content.js')<html.indexOf('/academy-v5-ui.js'),'content module loads before UI');
assert.ok(html.indexOf('/academy-v3.js')<html.indexOf('/academy-v5-content.js'),'legacy Academy loads before V5 add-on');
assert.ok(html.includes('/academy-v5.css?v=6.0.0'),'Academy V5 styles are loaded');
assert.ok(css.includes('@media(max-width:620px)'),'responsive V5 layout');
console.log('Academia V5 depth checks passed.');
