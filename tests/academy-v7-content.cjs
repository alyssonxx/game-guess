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
assert.ok(core.includes("q.bank==='Game Guess — Banco V7'||q.bank==='Game Guess — Banco V8'")&&core.includes('return String(q.subject||\'\')'),'V7 and V8 subject labels are preserved for weighted selection');
assert.ok(ui.includes('generalContent().lessons')&&ui.includes('generalContent().questions'),'Academia UI includes V7 lessons, flashcards and questions');
assert.ok(ui.includes('function dailyTargets(minutes)')&&ui.includes('questions:45'),'daily study can schedule 45 questions in a 180-minute block');
assert.ok(ui.includes("old.id==='ti-support-infra'"),'legacy TI-only focus is migrated to the broader V7 track');
assert.ok(html.indexOf('/academy-v7-content.js?v=7.0.0')<html.indexOf('/academy-v5-ui.js?v=8.0.0'),'V7 pack loads before the Academy UI');
assert.ok(pkg.version==='47.0.0'&&pkg.scripts.test.includes('academy-v7-content.cjs'),'V7 checks run in npm test');

const advancedContext={window:{}};
vm.runInNewContext(read('academy-v8-content.js'),advancedContext,{filename:'academy-v8-content.js'});
const v8=advancedContext.window.GameGuessAcademyV8Content;
assert.ok(v8,'V8 professional content pack exports to window');
assert.equal(v8.version,'8.0.0');
assert.equal(v8.lessons.length,51,'V8 adds 51 professional lessons');
assert.equal(v8.questions.length,225,'V8 adds 225 authorial questions');
assert.equal(v8.questionGoal,800,'V8 target is 800 total questions');
assert.equal(v8.oabExams.length,30,'archive metadata covers OAB exams 19 to 48');
assert.deepEqual(Object.keys(v8.profiles).sort(),['accounting','general','health','oab','ti']);
const v8Subjects=[...new Set(v8.questions.map(q=>q.subject))].sort();
assert.equal(v8Subjects.length,9,'V8 includes nine specialist subjects');
for(const subject of v8Subjects)assert.equal(v8.questions.filter(q=>q.subject===subject).length,25,'25 questions for '+subject);
const v8AnswerCounts=[0,1,2,3].map(i=>v8.questions.filter(q=>q.answer===i).length);
assert.deepEqual(v8AnswerCounts,[57,56,56,56],'answer positions are balanced in V8');
const v8Ids=new Set();
for(const q of v8.questions){
 assert.ok(q.id&&!v8Ids.has(q.id),'unique V8 question ID: '+q.id);v8Ids.add(q.id);
 assert.equal(q.options.length,4);
 assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4);
 assert.ok(q.explanation&&q.explanation.length>15,'explanation: '+q.id);
 assert.equal(q.optionExplanations.length,4,'alternative feedback: '+q.id);
 assert.ok(q.optionExplanations.every(x=>x.length>10),'each alternative is explained: '+q.id);
 assert.equal(q.bank,'Game Guess — Banco V8');
 assert.equal(q.origin,'autoral');
 assert.equal(q.reviewStatus,'approved');
 assert.ok(String(q.sourceUrl).startsWith('https://'),'primary reference: '+q.id);
}
for(const lesson of v8.lessons){
 assert.ok(lesson.title&&lesson.goal);
 assert.equal(lesson.sections.length,3);
 assert.ok(lesson.sections.every(x=>x.title&&x.body.length>90));
 assert.ok(lesson.example&&lesson.trap&&lesson.summary.length>=3);
 assert.ok(lesson.cards.length>=2);
 assert.ok(lesson.sources.length&&lesson.sources.every(x=>String(x.url).startsWith('https://')),'lesson has primary references: '+lesson.id);
}
for(const [id,profile] of Object.entries(v8.profiles)){
 assert.ok(profile.name&&profile.description);
 assert.ok(profile.subjects.length>=5);
 assert.equal(profile.subjects.reduce((n,x)=>n+Number(x.weight||0),0),100,'weights: '+id);
}
assert.ok(v8.profiles.oab.subjects.some(x=>x.name==='Direito Penal'));
assert.ok(v8.profiles.oab.subjects.some(x=>x.name==='Processo Penal'));
assert.ok(v8.profiles.ti.subjects.some(x=>x.name==='TI Avançada e Segurança'));
assert.ok(v8.profiles.accounting.subjects.some(x=>x.name==='Contabilidade Geral e Pública'));
assert.ok(v8.profiles.health.subjects.some(x=>x.name==='Saúde Pública e SUS'));
assert.equal(v8.oabOfficial.portal,'https://oab.fgv.br/');
assert.ok(v8.oabOfficial.exam46Notice&&v8.oabOfficial.exam46AnswerKey&&v8.oabOfficial.exam45Booklet);
assert.ok(v8.oabExams.some(x=>x.number===19)&&v8.oabExams.some(x=>x.number===48));
assert.ok(v8.oabExams.some(x=>x.number===47&&x.url==='https://oab.fgv.br/home.aspx?key=650'));
assert.ok(v8.oabExams.some(x=>x.number===48&&x.url==='https://oab.fgv.br/home.aspx?key=651'));
assert.ok(v8.oabOfficial.exam47BookletType1&&v8.oabOfficial.exam47DefinitiveAnswerKey,'47th FGV booklet and definitive answer key are linked');
assert.ok(core.includes("q.bank==='Game Guess — Banco V8'"));
assert.ok(core.includes('apply(window.GameGuessAcademyV8Content?.questions)'));
assert.ok(core.includes('function oabArchiveView(c)'));
assert.ok(core.includes("['oabArchive','Provas oficiais OAB']"));
assert.ok(core.includes("preset==='oab1'?80"));
assert.ok(core.includes("preset==='oab1'?300"));
assert.ok(core.includes('correct>=40'));
assert.ok(core.includes('questões autorais'));
assert.ok(ui.includes('advancedContent().lessons')&&ui.includes('advancedContent().questions'));
assert.ok(ui.includes('profiles[selected]')&&ui.includes('gga8Profile'));
const watcher=ui.split(String.fromCharCode(10)).find(line=>line.startsWith('function attachCloudSync'));
assert.ok(watcher&&watcher.includes('A tela atual foi preservada.')&&!watcher.includes('renderPrimary()'),'realtime sync preserves the currently opened secondary screen');
assert.ok(html.indexOf('/academy-v8-content.js?v=8.0.0')<html.indexOf('/academy-v5-ui.js?v=8.0.0'));
assert.ok(html.includes('/academy-v3.js?v=47.0.0')&&html.includes('/academy-v6.css?v=8.0.0'));
assert.ok(pkg.version==='47.0.0'&&pkg.scripts.test.includes('academy-v7-content.cjs'));
console.log('Academia V8: 51 lessons, 225 authorial questions, five career profiles, OAB archive/preset and stable navigation passed.');

console.log('Academia V7: 29 lessons, 300 questions, ten subjects, explanations, flashcards and daily study integration passed.');
