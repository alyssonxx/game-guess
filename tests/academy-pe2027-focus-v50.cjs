'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const context={window:{GameGuessAcademyContentV5:{questions:[]}}};
vm.runInNewContext(fs.readFileSync('academy-pe2027-focus-v50.js','utf8'),context,{filename:'academy-pe2027-focus-v50.js'});
const api=context.window.GameGuessAcademyPE2027Focus;
assert.ok(api,'focus module exports');
assert.equal(api.version,'1.0.0');
assert.equal(api.profiles.length,4);
assert.equal(api.lessons.length,22);
assert.equal(api.questions.length,54);
assert.equal(new Set(api.questions.map(q=>q.id)).size,54);
for(const profile of api.profiles){
  assert.equal(api.lessons.filter(x=>x.p===profile.id).length,profile.id==='crc-suporte'||profile.id==='crc-ti'?6:5,'lesson count per profile: '+profile.id);
  assert.equal(api.questions.filter(x=>x.profile===profile.id).length,profile.id==='crc-suporte'||profile.id==='crc-ti'?15:12,'question count per profile: '+profile.id);
}
for(const q of api.questions){
  assert.ok(q.id&&q.question&&q.explanation);
  assert.equal(q.options.length,5,'five alternatives: '+q.id);
  assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<5,'valid answer: '+q.id);
  assert.equal(q.why.length,5,'all alternatives explained: '+q.id);
  assert.equal(q.origin,'autoral');
  assert.equal(q.reviewStatus,'approved');
  assert.equal(q.answerStatus,'validated');
  assert.ok(q.sourceUrl.startsWith('https://'));
}
for(const lesson of api.lessons){
  assert.ok(lesson.id&&lesson.t&&lesson.g&&lesson.example);
  assert.equal(lesson.parts.length,3,'three teaching blocks: '+lesson.id);
  assert.ok(lesson.parts.every(x=>x.length>70),'substantive lesson sections: '+lesson.id);
  assert.ok(lesson.source.startsWith('https://'));
}
assert.equal(context.window.GameGuessAcademyContentV5.questions.length,54,'author questions are registered in the shared V5 content pool');
assert.ok(api.profiles.find(x=>x.id==='ufpe-assistente').format.includes('15 a 20 linhas'));
assert.ok(api.profiles.filter(x=>x.id.startsWith('crc-')).every(x=>x.disc.includes('20 a 30 linhas')));
assert.ok(api.profiles.find(x=>x.id==='crc-suporte').format.includes('Inglês'));
assert.ok(api.profiles.find(x=>x.id==='crc-ti').format.includes('Inglês'));
const html=fs.readFileSync('index.html','utf8');
const css=fs.readFileSync('academy-pe2027-focus-v50.css','utf8');
const pkg=JSON.parse(fs.readFileSync('package.json','utf8'));
assert.ok(html.includes('/academy-pe2027-focus-v50.css?v=1.0.0'));
assert.ok(html.includes('/academy-pe2027-focus-v50.js?v=1.0.0'));
assert.ok(html.indexOf('/academy-pe2027-batch30.js')<html.indexOf('/academy-pe2027-focus-v50.js'),'focus pack loads after exam banks');
assert.ok(css.includes('.pe27f-summary')&&css.includes('@media'));
assert.ok(pkg.version==='48.0.0');
assert.ok(pkg.scripts.test.includes('academy-pe2027-focus-v50.cjs'));
console.log('Academia PE 2027 Focus V50: 22 lessons, 54 authorial questions, four role-specific tracks, English for TI, discursive formats, answer rationales and shared question-pool registration passed.');
