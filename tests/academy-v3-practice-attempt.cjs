'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const mistakes=[];
const window={
 GameGuessAcademyCore:{
  updateMistakeBook(book,review){
   const map=new Map((book||[]).map(x=>[x.question.id,x]));
   for(const item of review){if(!item.correct)map.set(item.id,{question:item.question,lastAnswer:item.selected,attempts:1})}
   return [...map.values()];
  }
 },
 addEventListener(){},
 dispatchEvent(){}
};
const document={getElementById(){return null},querySelector(){return null},querySelectorAll(){return []},addEventListener(){}};
const localStorage={getItem(){return null},setItem(){}};
const context={window,document,localStorage,CustomEvent:function(){},console,Date,Map,Set,Math,JSON};
vm.runInNewContext(fs.readFileSync('academy-v3.js','utf8'),context,{filename:'academy-v3.js'});
const api=window.GameGuessAcademyV3;
assert.equal(typeof api.randomizeQuestionBatch,'function','batch answer randomizer is exported');
const source=Array.from({length:60},(_,i)=>({id:'q'+i,subject:'Português',question:'Questão '+i,options:['A','B','C','D'],answer:i%4,optionExplanations:['exp A','exp B','exp C','exp D']}));
const randomized=api.randomizeQuestionBatch(source,()=>0.31);
const counts=[0,0,0,0];
randomized.forEach((q,i)=>{
 counts[q.answer]++;
 assert.equal(q.options[q.answer],source[i].options[source[i].answer],'correct option text is preserved');
 assert.equal(q.optionExplanations[q.answer],source[i].optionExplanations[source[i].answer],'explanation remains attached to the correct alternative');
 assert.equal(new Set(q.options).size,4,'all alternatives remain unique');
});
assert.deepEqual(counts,[15,15,15,15],'60 four-option questions distribute correct answers evenly across A-D');
const q5=Array.from({length:25},(_,i)=>({id:'five'+i,question:'Q'+i,options:['A','B','C','D','E'],answer:4,explanation:'reason'}));
const randomizedFive=api.randomizeQuestionBatch(q5,()=>0.19);
const fiveCounts=[0,0,0,0,0];
randomizedFive.forEach((q,i)=>{fiveCounts[q.answer]++;assert.equal(q.options[q.answer],q5[i].options[4])});
assert.deepEqual(fiveCounts,[5,5,5,5,5],'five-option questions distribute correct positions evenly');
const withoutAlternatives=api.randomizeQuestionBatch([{id:'no-explanations',question:'Q',options:['A','B','C','D'],answer:0,optionExplanations:[]}],()=>0.2)[0];
assert.equal(withoutAlternatives.optionExplanations.length,0,'empty explanation arrays must not become empty per-option explanation panels');
const blankQ={id:'blank-answer-a',subject:'Português',question:'Item em branco',options:['Correta','Errada'],answer:0,explanation:'Explicação da resposta A.'};
const blankResult=api.recordPracticeAttempt(blankQ,null,{mode:'Teste de regressão'});
assert.equal(blankResult.correct,false,'null must not be coerced into answer index zero');
assert.equal(api.mistakeCount(),1,'blank answer with answer key A enters the error notebook');
const correctQ={id:'real-answer-a',subject:'Português',question:'Item marcado A',options:['Correta','Errada'],answer:0,explanation:'Explicação.'};
assert.equal(api.recordPracticeAttempt(correctQ,0,{}).correct,true);
assert.equal(api.mistakeCount(),1,'a genuinely correct A answer is not added as a new error');
const undefinedResult=api.recordPracticeAttempt({...blankQ,id:'undefined-answer-a'},undefined,{});
assert.equal(undefinedResult.correct,false,'undefined must not be coerced into answer index zero');
assert.equal(api.mistakeCount(),2);
const ui=fs.readFileSync('academy-v5-ui.js','utf8');
assert.ok(ui.includes("wasOpen=Boolean(document.querySelector('#academyScreen.active'))"),'repeat open call detects already-open Academy');
assert.ok(ui.includes("currentTab=wasOpen?previousTab:'today'"),'repeat open call preserves the current subtab');
console.log('Academia V51 reliability: balanced answer distribution, blank-answer notebook handling and tab preservation passed.');
