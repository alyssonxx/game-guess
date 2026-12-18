'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const context={window:{GameGuessAcademyContentV5:{questions:[]}}};
const run=p=>vm.runInNewContext(fs.readFileSync(p,'utf8'),context,{filename:p});
run('academy-v5-content.js');
run('academy-v6-focus-content.js');
run('academy-v7-content.js');
run('academy-v8-content.js');
run('academy-pe2027-focus-v50.js');
[
 'academy-bank-ufpe2023-assistente-adm.js',
 'academy-bank-ifpe2025-assistente-adm.js',
 'academy-bank-ifpe2025-analista-ti-infra.js',
 'academy-bank-ufrpe2024-assistente-administracao.js',
 'academy-bank-ufape2024-assistente-administracao.js',
 'academy-bank-cebraspe-stj2024ti.js',
 'academy-bank-tcesp2023-auxiliar-ti.js'
].forEach(run);
run('academy-pe2027-exam-v51.js');
const api=context.window.GameGuessAcademyPE2027ExamsV51;
assert.ok(api,'V51 exports exam builder');
assert.equal(api.profiles.length,4);
const pool=context.window.GameGuessAcademyContentV5.questions;
assert.ok(pool.length>500,'combined official and authorial question bank loaded');
const rng=()=>0.37;
for(const profile of api.profiles){
 const analysis=api.analyzePool(profile.id,pool);
 assert.ok(analysis.total>0);
 const result=api.buildExam(profile.id,pool,{random:rng});
 assert.equal(result.complete,true,profile.id+' can assemble the complete 60-question structure: '+JSON.stringify(result.sections.map(s=>({id:s.id,have:s.available,need:s.needed}))));
 assert.equal(result.total,60);
 assert.equal(result.questions.length,60);
 assert.equal(new Set(result.questions.map(q=>q.id)).size,60,'no duplicate question IDs for '+profile.id);
 for(const section of profile.sections){
  const built=result.sections.find(x=>x.id===section.id);
  assert.equal(built.selected,section.count,profile.id+' quota '+section.id);
  assert.equal(built.questions.length,section.count);
 }
 assert.ok(result.questions.every(q=>api.validQuestion(q)));
 if(profile.id==='crc-suporte'||profile.id==='crc-ti'){const basic=result.sections.find(x=>x.id==='basicos');assert.ok(basic.questions.some(q=>String(q.subject||'').toLowerCase().includes('ingl')||String(q.subject||'').toLowerCase().includes('english')),profile.id+' must include English when the bank has eligible English items')}
}
const incomplete=api.buildExam('ufpe-assistente',pool.slice(0,1),{random:rng});
assert.equal(incomplete.complete,false,'incomplete source pool must never be presented as a complete mock');
assert.ok(incomplete.sections.some(s=>s.selected<s.count));
console.log('Academia PE 2027 V51: all four edital profiles assemble distinct, section-balanced 60-question mocks; insufficient pools are safely blocked.');
