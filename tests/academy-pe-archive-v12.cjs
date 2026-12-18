'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const context={window:{}};
vm.createContext(context);
vm.runInContext(fs.readFileSync('academy-pe-archive-v12.js','utf8'),context);
const api=context.window.GameGuessAcademyPEArchiveV12;
assert.ok(api,'PE archive v12 exports its API');
assert.equal(api.version,'12.0.0');
assert.equal(api.curated.length,7,'seven verified external PE exam records are catalogued');
for(const exam of api.curated){
  assert.ok(exam.proofUrl&&/^https:\/\//.test(exam.proofUrl),'proof URL is present: '+exam.id);
  assert.ok(exam.answerUrl&&/^https:\/\//.test(exam.answerUrl),'answer-key URL is present: '+exam.id);
  assert.ok(api.normaliseKey(exam),'answer-key length and annulled markers match: '+exam.id);
  assert.equal(exam.answerStatus==='official_final'||exam.answerStatus==='official_final_retified',true);
  assert.equal(exam.contentState,'pdf_reference_only','external PDF is not falsely counted as imported questions');
}
const pedagogo=api.curated.find(x=>x.id==='petrolina-2021-pedagogo');
assert.deepEqual(Array.from(pedagogo.annulled),[1,10]);
const professor=api.curated.find(x=>x.id==='petrolina-2021-professor-anos-iniciais');
assert.deepEqual(Array.from(professor.annulled),[8]);
const history=api.curated.find(x=>x.id==='petrolina-2021-professor-historia');
assert.deepEqual(Array.from(history.annulled),[19]);
const cremepe=api.curated.find(x=>x.id==='cremepe-2021-agente-fiscal');
assert.deepEqual(Array.from(cremepe.annulled),[14,20]);
const cro=api.curated.find(x=>x.id==='cro-pe-2021-auxiliar-administracao');
assert.deepEqual(Array.from(cro.annulled),[14]);
const petrolina2019=api.curated.find(x=>x.id==='petrolina-2019-assistente-administrativo');
assert.equal(petrolina2019.examDate,'2019-02-03');
assert.equal(petrolina2019.answerStatus,'official_final');
assert.equal(petrolina2019.resolutionItems.length,20,'the Petrolina 2019 medium-level exam has a stored explanation for every question');
assert.ok(petrolina2019.resolutionSource.includes('Comentários didáticos originais'),'the Academia does not present its explanations as official board commentary');
for(const item of petrolina2019.resolutionItems){
  assert.equal(item.answer,petrolina2019.answerKey[item.number-1],'stored resolution matches the definitive key for question '+item.number);
  assert.ok(item.explanation.length>60,'question '+item.number+' has a substantive explanation');
  assert.equal(item.optionExplanations.length,4,'question '+item.number+' explains all four options');
}
const camara2019=api.curated.find(x=>x.id==='petrolina-2019-camara-agente-administrativo');
assert.ok(api.normaliseKey(camara2019));
assert.deepEqual(Array.from(camara2019.annulled),[12,14,16,20]);
const loaded=api.extractLoadedExams([
 {id:'a',origin:'prova-anterior',ano:2018,orgao:'COMPESA',cargo:'Técnico',banca:'FGV',sourceUrl:'https://example.org/prova.pdf'},
 {id:'b',origin:'prova-anterior',ano:2018,orgao:'COMPESA',cargo:'Técnico',banca:'FGV',sourceUrl:'https://example.org/prova.pdf'},
 {id:'c',origin:'autoral',ano:2024,orgao:'PE fictício',cargo:'Cargo',banca:'Autoral'},
 {id:'d',origin:'prova-anterior',ano:2024,orgao:'Prefeitura de São Paulo',cargo:'Cargo',banca:'Vunesp',sourceUrl:'https://example.org/sp.pdf'}
]);
assert.equal(loaded.length,1,'only Pernambuco exams are included in the PE archive');
assert.equal(loaded[0].questionCount,2);
assert.equal(JSON.stringify(api.summary(loaded,api.curated).byYear[2021]),JSON.stringify({year:2021,loadedExams:0,loadedQuestions:0,referenceExams:5,referenceQuestions:180}));
assert.equal(JSON.stringify(api.summary([],api.curated).byYear[2019]),JSON.stringify({year:2019,loadedExams:0,loadedQuestions:0,referenceExams:2,referenceQuestions:60}));
const core=fs.readFileSync('index.html','utf8');
const pkg=JSON.parse(fs.readFileSync('package.json','utf8'));
assert.ok(core.includes('/academy-pe-archive-v12.js?v=12.0.0'),'PE archive script is loaded');
assert.ok(fs.readFileSync('academy-pe-archive-v12.js','utf8').includes('gpep12-provenance'),'authored explanations are identified separately from official answer keys');
assert.ok(core.includes('/academy-pe-archive-v12.css?v=12.0.0'),'PE archive CSS is loaded');
assert.equal(pkg.version,'50.0.0');
assert.ok(pkg.scripts.test.includes('academy-pe-archive-v12.cjs'),'PE archive tests run in npm test');
console.log('Academia PE archive V12: verified 2019/2021 sources and definitive keys, annulled questions, dynamic loaded-bank index passed.');
