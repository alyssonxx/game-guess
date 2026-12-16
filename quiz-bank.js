(() => {
  'use strict';
  let CATEGORIES = {};
  let QUESTIONS = [];
  const DATA_URL='/quiz-bank-data.json';
  const dataReady = fetch(DATA_URL, { cache: 'force-cache' })
    .then(response => { if(!response.ok) throw new Error(`Banco de quiz indisponível (${response.status}).`); return response.json(); })
    .then(data => {
      if(!data || !data.categories || !Array.isArray(data.questions) || !data.questions.length) throw new Error('O arquivo do banco de perguntas está incompleto.');
      CATEGORIES=data.categories;
      QUESTIONS=data.questions.filter(q=>q&&q.id&&q.category&&q.question&&q.correct&&Array.isArray(q.options)&&q.options.length===4);
      if(!QUESTIONS.length) throw new Error('Nenhuma pergunta válida foi encontrada no arquivo JSON.');
      return QUESTIONS;
    })
    .catch(error => { console.error('Quiz banco JSON:',error); return []; });
  function shuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  const SEEN_KEY='gameGuessQuizSeenV14';
  function fp(q){if(q?.dedupeKey)return String(q.dedupeKey);let h=2166136261;const s=String(q?.question||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()+'|'+String(q?.correct||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return (h>>>0).toString(36);}
  function seenList(){try{const x=JSON.parse(localStorage.getItem(SEEN_KEY)||'[]');return Array.isArray(x)?x:[]}catch{return []}}
  function saveSeen(items){try{const next=[...seenList(),...items].slice(-50000);localStorage.setItem(SEEN_KEY,JSON.stringify([...new Set(next)]));}catch{}}
  async function cloudSeen(){try{return await window.GameGuessFirebase?.getQuizHistory?.(50000)||[]}catch{return []}}
  async function rememberCloud(items){try{await window.GameGuessFirebase?.markQuizHistory?.(items)}catch(e){console.warn('Quiz cloud history:',e)}}
  function getQuestions({category='random',count=10}={}){
    if(!QUESTIONS.length)return [];
    let pool=category==='random'?QUESTIONS:QUESTIONS.filter(q=>q.category===category);
    const needed=Math.min(count,pool.length),seen=new Set(seenList());
    let fresh=shuffle(pool).filter(q=>!seen.has(fp(q)));
    if(fresh.length<needed&&pool.length){try{localStorage.removeItem(SEEN_KEY);}catch{}try{window.GameGuessCore?.announce?.('As perguntas inéditas desta categoria acabaram. O histórico local foi reiniciado para permitir uma nova partida completa.');}catch{}fresh=shuffle(pool);}
    const chosen=fresh.slice(0,needed).map(q=>({...q,options:shuffle(q.options)}));
    saveSeen(chosen.map(fp));return chosen;
  }
  async function fetchQuestions({category='random',count=10,difficulty='normal'}={}){
    await dataReady;
    try{
      const localSeen=seenList(),remoteSeen=await cloudSeen(),seen=[...new Set([...localSeen,...remoteSeen])].slice(-50000);
      const r=await fetch('/api/quiz',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({category,count,difficulty,seen})});
      const d=await r.json();
      if(!r.ok||!Array.isArray(d.questions)||d.questions.length<Math.min(5,count))throw new Error(d.error||'Banco online indisponível.');
      const clean=d.questions.filter(x=>x&&x.question&&x.correct&&Array.isArray(x.options)&&x.options.length===4).filter(x=>!seen.includes(fp(x))).map(x=>({...x,options:shuffle(x.options)}));
      if(clean.length<Math.min(5,count))throw new Error('O banco online não retornou perguntas inéditas suficientes.');
      const chosen=clean.slice(0,count),keys=chosen.map(fp);saveSeen(keys);await rememberCloud(keys);return chosen;
    }catch(e){
      console.warn('Quiz infinito fallback:',e);
      return getQuestions({category,count});
    }
  }
  function toDuelQuestion(q){
    const meta=CATEGORIES[q.category]||{icon:'🧠',title:'Quiz'},dedupeKey=fp(q);
    return {id:`quiz:${q.id||dedupeKey}`,dedupeKey,kind:'quiz',challenge:'quiz',universe:'quiz',category:q.category||'geral',name:q.correct,aliases:[],prompt:q.question,options:[...q.options],image:'',source:q.source?`${meta.icon} ${meta.title} • ${q.source}`:`${meta.icon} ${meta.title}`,clues:[],result:[meta.title]};
  }
  window.GameGuessQuizBank={get categories(){return CATEGORIES;},get questions(){return QUESTIONS;},get ready(){return dataReady;},getQuestions,fetchQuestions,toDuelQuestion,shuffle,seenList,fp};
})();
