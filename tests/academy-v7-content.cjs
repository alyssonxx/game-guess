'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8');

const context={window:{}};
vm.runInNewContext(read('academy-v7-content.js'),context,{filename:'academy-v7-content.js'});
const pack=context.window.GameGuessAcademyV7Content;
assert.ok(pack,'V7 content pack exports correctly');
assert.equal(pack.version,'7.0.0');
assert.equal(pack.lessons.length,29,'V7 adds 29 structured lessons');
assert.equal(pack.questions.length,300,'V7 adds 300 authorial questions');
assert.equal(pack.questionGoal,600,'600 remains the long-term bank target, not the current question count');
assert.equal(pack.target.subjects.length,10,'general contest focus covers ten subjects');
assert.equal(pack.target.subjects.reduce((n,x)=>n+Number(x.weight||0),0),100,'subject weights sum to 100');

const subjects=pack.target.subjects.map(x=>x.name).sort();
assert.equal([...new Set(pack.questions.map(q=>q.subject))].sort().join('|'),subjects.join('|'),'questions cover every active target subject');
for(const subject of subjects){
 const list=pack.questions.filter(q=>q.subject===subject);
 assert.equal(list.length,30,'each subject has 30 questions: '+subject);
}
const answers=[0,1,2,3].map(i=>pack.questions.filter(q=>q.answer===i).length);
assert.deepEqual(answers,[75,75,75,75],'correct-answer positions are balanced across the bank');
const ids=new Set();
for(const q of pack.questions){
 assert.ok(q.id&&!ids.has(q.id),'question IDs are unique: '+q.id);ids.add(q.id);
 assert.equal(q.options.length,4,'four alternatives: '+q.id);
 assert.equal(new Set(q.options).size,4,'alternatives are distinct: '+q.id);
 assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4,'answer index is valid: '+q.id);
 assert.ok(typeof q.explanation==='string'&&q.explanation.trim().length>10,'question includes a usable explanation: '+q.id);
 assert.equal(q.optionExplanations.length,4,'each alternative has feedback: '+q.id);
 assert.ok(q.optionExplanations.every(x=>typeof x==='string'&&x.trim().length>10),'alternative feedback is present: '+q.id);
 assert.equal(q.reviewStatus,'approved','original V7 questions are usable immediately');
 assert.equal(q.origin,'autoral');
 assert.ok(q.sourceUrl===''||/^https:\/\//.test(q.sourceUrl),'source links must be HTTPS when present');
}
for(const lesson of pack.lessons){
 assert.ok(lesson.id&&lesson.title&&lesson.goal,'lesson has an identity and objective: '+lesson.id);
 assert.ok(lesson.sections.length>=3,'lesson has at least three teaching sections: '+lesson.id);
 assert.ok(lesson.example&&lesson.trap&&lesson.summary.length>=3,'lesson has example, exam trap and summary: '+lesson.id);
 assert.ok(lesson.cards.length>=2,'lesson produces flashcards: '+lesson.id);
 assert.ok(lesson.sections.every(s=>s.title&&s.body.length>80),'lesson sections contain substantive material: '+lesson.id);
}
const core=read('academy-v3.js');
const ui=read('academy-v5-ui.js');
const html=read('index.html');
const pkg=JSON.parse(read('package.json'));
assert.ok(core.includes('apply(window.GameGuessAcademyV7Content?.questions)'),'Academia core includes V7 questions');
assert.ok(core.includes("if(q.bank==='Game Guess — Banco V7')return String(q.subject||'')"),'V7 subject labels are preserved for weighted selection');
assert.ok(ui.includes('generalContent().lessons')&&ui.includes('generalContent().questions'),'Academia UI includes V7 lessons, flashcards and questions');
assert.ok(ui.includes('function dailyTargets(minutes)')&&ui.includes('questions:45'),'daily study can schedule 45 questions in a 180-minute block');
assert.ok(ui.includes("old.id==='ti-support-infra'"),'legacy TI-only focus is migrated to the broader V7 track');
assert.ok(html.indexOf('/academy-v7-content.js?v=7.0.0')<html.indexOf('/academy-v5-ui.js?v=8.0.0'),'V7 pack loads before the Academy UI');
assert.ok(pkg.version==='47.0.0'&&pkg.scripts.test.includes('academy-v7-content.cjs'),'V7 checks run in npm test');
console.log('Academia V7: 29 lessons, 300 questions, ten subjects, explanations, flashcards and daily study integration passed.');
