'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8');

const context={window:{}};
vm.runInNewContext(read('academy-v8-content.js'),context,{filename:'academy-v8-content.js'});
const pack=context.window.GameGuessAcademyV8Content;
assert.ok(pack,'V8 content pack is exported to window');
assert.equal(pack.version,'8.0.0');
assert.equal(pack.lessons.length,51,'51 additional structured professional lessons');
assert.equal(pack.questions.length,225,'225 additional original questions');
assert.equal(pack.questionGoal,800,'800 is the long-term bank target, not current question count');
assert.equal(pack.oabExams.length,29,'official OAB archive includes exams 19 through 47');
assert.deepEqual(Object.keys(pack.profiles).sort(),['accounting','general','health','oab','ti']);

const ids=new Set();
const subjects=[...new Set(pack.questions.map(q=>q.subject))].sort();
assert.equal(subjects.length,9,'V8 contains nine specialist disciplines');
for(const subject of subjects){
 const questions=pack.questions.filter(q=>q.subject===subject);
 assert.equal(questions.length,25,'25 questions for '+subject);
}
const answerCounts=[0,1,2,3].map(i=>pack.questions.filter(q=>q.answer===i).length);
assert.deepEqual(answerCounts,[57,56,56,56],'correct answer positions are distributed across A-D');
for(const q of pack.questions){
 assert.ok(q.id&&!ids.has(q.id),'unique ID: '+q.id);ids.add(q.id);
 assert.equal(q.options.length,4,'four alternatives: '+q.id);
 assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4,'answer index is valid: '+q.id);
 assert.ok(q.explanation&&q.explanation.length>15,'question has explanation: '+q.id);
 assert.equal(q.optionExplanations.length,4,'all alternatives include feedback: '+q.id);
 assert.ok(q.optionExplanations.every(x=>x.length>10),'alternative feedback is substantial: '+q.id);
 assert.equal(q.origin,'autoral','all included questions are explicitly marked authorial');
 assert.equal(q.reviewStatus,'approved','original V8 questions enter practice immediately');
 assert.ok(q.bank==='Game Guess — Banco V8');
 assert.ok(/^https:\/\//.test(q.sourceUrl),'question references an official or primary source: '+q.id);
}
for(const lesson of pack.lessons){
 assert.ok(lesson.id&&lesson.title&&lesson.goal,'lesson identity and goal: '+lesson.id);
 assert.equal(lesson.sections.length,3,'three teaching sections: '+lesson.id);
 assert.ok(lesson.sections.every(x=>x.title&&x.body.length>90),'lessons contain explanations: '+lesson.id);
 assert.ok(lesson.example&&lesson.trap&&lesson.summary.length>=3,'lesson has example, exam trap and summary: '+lesson.id);
 assert.ok(lesson.cards.length>=2,'lesson has flashcards: '+lesson.id);
 assert.ok(lesson.sources.length>=1&&lesson.sources.every(x=>/^https:\/\//.test(x.url)),'lesson has primary references: '+lesson.id);
}
for(const [id,profile] of Object.entries(pack.profiles)){
 assert.ok(profile.name&&profile.description,'profile has name and description: '+id);
 assert.ok(profile.subjects.length>=5,'profile has multiple disciplines: '+id);
 assert.equal(profile.subjects.reduce((n,x)=>n+Number(x.weight||0),0),100,'profile weights sum 100: '+id);
}
assert.ok(pack.profiles.oab.subjects.some(x=>x.name==='Direito Penal'),'OAB track includes Penal');
assert.ok(pack.profiles.oab.subjects.some(x=>x.name==='Processo Penal'),'OAB track includes Criminal Procedure');
assert.ok(pack.profiles.ti.subjects.some(x=>x.name==='TI Avançada e Segurança'),'TI profile includes advanced infrastructure');
assert.ok(pack.profiles.accounting.subjects.some(x=>x.name==='Contabilidade Geral e Pública'),'accounting profile includes accounting');
assert.ok(pack.profiles.health.subjects.some(x=>x.name==='Saúde Pública e SUS'),'health profile includes SUS and public health');
assert.ok(pack.oabOfficial.portal==='https://oab.fgv.br/','official FGV OAB archive is linked');
assert.ok(pack.oabOfficial.exam46Notice&&pack.oabOfficial.exam46AnswerKey&&pack.oabOfficial.exam45Booklet,'direct official documents are linked');
assert.ok(pack.oabExams.some(x=>x.number===19)&&pack.oabExams.some(x=>x.number===47),'historical archive spans multiple years');

const core=read('academy-v3.js');
const ui=read('academy-v5-ui.js');
const engine=read('academy-v4-core.js');
const html=read('index.html');
const pkg=JSON.parse(read('package.json'));
assert.ok(core.includes("q.bank==='Game Guess — Banco V8'"),'V8 subjects remain distinct for weighted selection');
assert.ok(core.includes('apply(window.GameGuessAcademyV8Content?.questions)'),'core includes V8 question bank');
assert.ok(core.includes('function oabArchiveView(c)'),'official exam archive has a dedicated Academy screen');
assert.ok(core.includes("['oabArchive','Provas oficiais OAB']"),'official archive has a visible navigation tab');
assert.ok(core.includes("preset==='oab1'?80"),'OAB preset uses 80 questions');
assert.ok(core.includes("preset==='oab1'?300"),'OAB preset uses five hours');
assert.ok(core.includes("correct>=40"),'OAB results show the 40/80 reference threshold');
assert.ok(core.includes('questões autorais'),'OAB simulation discloses that the bank is authorial');
assert.ok(ui.includes('advancedContent().lessons')&&ui.includes('advancedContent().questions'),'V8 lessons and questions are integrated into the Academia UI');
assert.ok(ui.includes("profiles[selected]")&&ui.includes('gga8Profile'),'learner can switch professional tracks');
assert.ok(ui.includes('A tela atual foi preservada.')&&!ui.split(String.fromCharCode(10)).find(x=>x.startsWith('function attachCloudSync')).includes('renderPrimary()'),'Firebase realtime sync does not rerender and reset open secondary pages');
assert.ok(engine.includes('lastPracticeCorrectAt')&&engine.includes('lastReviewCorrectAt'),'normal practice and spaced reviews are tracked separately');
assert.ok(html.indexOf('/academy-v8-content.js?v=8.0.0')<html.indexOf('/academy-v5-ui.js?v=9.0.0'),'V8 pack loads before the Academia UI');
assert.ok(html.includes('/academy-v3.js?v=49.0.0')&&html.includes('/academy-v6.css?v=8.0.0'),'new core and styles bypass stale caches');
assert.ok(pkg.version==='47.0.0'&&pkg.scripts.test.includes('academy-v8-content.cjs'),'V8 checks are part of npm test');
console.log('Academia V8: 51 lessons, 225 original questions, five career profiles, OAB archive/preset and stable secondary navigation passed.');
