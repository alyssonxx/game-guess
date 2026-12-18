'use strict';
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const context={window:{}};
vm.runInNewContext(fs.readFileSync('academy-pe2027-batch30.js','utf8'),context,{filename:'academy-pe2027-batch30.js'});
const api=context.window.GameGuessAcademyPE2027Batch30;
assert.ok(api,'PE 2027 batch module exports');
assert.equal(api.version,'1.0.0');
assert.equal(api.exams.length,30,'the study batch contains exactly 30 exams');
assert.equal(new Set(api.exams.map(x=>x.id)).size,30,'exam IDs are unique');
assert.equal(new Set(api.exams.map(x=>x.prefix)).size,30,'question ID prefixes are unique');
const targetIds=new Set(api.targets.map(x=>x.id));
for(const exam of api.exams)for(const id of exam.targets)assert.ok(targetIds.has(id),'all exam target links resolve: '+exam.id+' -> '+id);
assert.ok(api.targets.some(x=>x.id==='ufpe-assistente'&&x.date==='2027-01-17'));
assert.ok(api.targets.some(x=>x.id==='crcpe-assistente'&&x.date==='2027-04-04'));
assert.ok(api.targets.some(x=>x.id==='pppe'&&x.date==='2027-03-21'));
assert.ok(api.targets.some(x=>x.id==='mppe'&&x.kind==='forecast'));
assert.ok(api.targets.some(x=>x.id==='upe'&&x.kind==='forecast'&&x.detail.includes('169 vagas')));
assert.ok(api.targets.some(x=>x.id==='sespe'&&x.kind==='forecast'));
assert.ok(api.exams.some(x=>x.id==='cbmpe-soldado-2024'&&x.expected===34&&/parcial/i.test(x.note)));
assert.ok(api.exams.some(x=>x.id==='mppe-tecnico-2018'&&/não FCC/i.test(x.note)));
const fake=[
 {id:'serespe2022-policialpenal-001',answer:0,options:['A','B'],explanation:'Comentário',answerStatus:'provided_unverified'},
 {id:'serespe2022-policialpenal-002',answer:null,options:['A','B'],explanation:'',answerStatus:'needs_resolution'},
 {id:'serespe2022-policialpenal-003',answer:1,options:['Certo','Errado'],explanation:'Comentário de item C/E',answerStatus:'provided_unverified'},
 {id:'ufpe2023-assistente-adm-001',answer:2,options:['A','B','C','D'],explanation:'Comentário'},
 {id:'ufpe2023-assistente-adm-002',answer:1,options:['A','B','C','D'],explanation:'',answerStatus:'needs_explanation'}
];
const cat=api.catalog(fake);
const pp=cat.find(x=>x.id==='pppe-seres-2022');
assert.equal(pp.loadedCount,3);
assert.equal(pp.readyCount,2,'unresolved questions are excluded from practice');
const ufpe=cat.find(x=>x.id==='ufpe-assistente-2023');
assert.equal(ufpe.loadedCount,2);
assert.equal(ufpe.readyCount,1);
assert.ok(api.exams.some(x=>x.targets.includes('upe')),'UPE 2027 has source banks connected');
assert.ok(api.practiceable(fake[2]),'Certo/Errado items are trainable');
assert.ok(!api.practiceable(fake[1]),'unresolved items are not trainable');
const html=fs.readFileSync('index.html','utf8');
const css=fs.readFileSync('academy-pe2027-batch30.css','utf8');
const pkg=JSON.parse(fs.readFileSync('package.json','utf8'));
assert.ok(html.includes('/academy-pe2027-batch30.css?v=1.0.0'),'batch CSS is loaded');
assert.ok(html.includes('/academy-pe2027-batch30.js?v=1.0.0'),'batch script is loaded');
assert.ok(css.includes('.pe27b-target-grid')&&css.includes('@media'),'responsive dashboard styles exist');
assert.ok(pkg.scripts.test.includes('academy-pe2027-batch30.cjs'),'batch test is in npm test');
assert.equal(pkg.version,'49.0.0');
console.log('PE 2027 Batch 30: 30 prova-base definitions, confirmed/forecast contest dates, dynamic bank matching, unresolved-question guard and responsive UI passed.');
