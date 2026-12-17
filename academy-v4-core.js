(function(root){
'use strict';
function shuffle(items,rng){const out=[...items];for(let i=out.length-1;i>0;i--){const j=Math.floor((rng||Math.random)()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
function chooseQuestions(pool,recentIds,count,rng){
 const unique=[...new Map((pool||[]).filter(q=>q&&q.id).map(q=>[String(q.id),q])).values()];
 const n=Math.max(0,Math.min(Number(count)||0,unique.length));
 const used=new Set((recentIds||[]).map(String));
 const fresh=unique.filter(q=>!used.has(String(q.id)));
 const old=unique.filter(q=>used.has(String(q.id)));
 return [...shuffle(fresh,rng),...shuffle(old,rng)].slice(0,n);
}
function buildAttempt(items,answers,now){
 const review=(items||[]).map(q=>{const selected=Object.prototype.hasOwnProperty.call(answers||{},q.id)?Number(answers[q.id]):null;return{id:q.id,question:q,selected,correct:selected===q.answer};});
 const breakdown={};
 review.forEach(x=>{const s=x.question.subject||'Outras';breakdown[s]??={correct:0,total:0};breakdown[s].total++;if(x.correct)breakdown[s].correct++;});
 const correct=review.filter(x=>x.correct).length;
 return{date:Number(now)||Date.now(),total:review.length,correct,breakdown,ids:review.map(x=>x.id),errors:review.filter(x=>!x.correct).map(x=>x.id),review};
}
function updateMistakeBook(book,review,now,fromReview){
 const map=new Map((book||[]).filter(x=>x&&x.question&&x.question.id).map(x=>[String(x.question.id),{...x}]));
 const timestamp=Number(now)||Date.now();
 (review||[]).forEach(result=>{
  const id=String(result.id||(result.question&&result.question.id)||'');if(!id)return;
  const previous=map.get(id);
  if(result.correct){
   if(previous){
    if(fromReview){const streak=Number(previous.streak||0)+1;if(streak>=2)map.delete(id);else map.set(id,{...previous,streak,dueAt:timestamp+3*86400000,lastSeenAt:timestamp,lastReviewCorrectAt:timestamp});}
    else map.set(id,{...previous,lastPracticeCorrectAt:timestamp,lastSeenAt:timestamp});
   }
  }else{
   map.set(id,{question:result.question||(previous&&previous.question),lastAnswer:result.selected==null?null:result.selected,attempts:Number(previous&&previous.attempts||0)+1,streak:0,dueAt:timestamp+86400000,lastSeenAt:timestamp});
  }
 });
 return [...map.values()].sort((a,b)=>Number(a.dueAt||0)-Number(b.dueAt||0));
}
root.GameGuessAcademyCore={chooseQuestions,buildAttempt,updateMistakeBook};
})(typeof window!=='undefined'?window:globalThis);
