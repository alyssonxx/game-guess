(() => {
'use strict';
const VERSION='1.0.0', $=id=>document.getElementById(id), LETTERS=['A','B','C','D','E','F'];
const PROFILES=[
 {id:'ufpe-assistente',label:'UFPE • Assistente',name:'UFPE — Assistente em Administração',sections:[{id:'portugues',label:'Língua Portuguesa',count:20},{id:'logica',label:'Raciocínio Lógico',count:5},{id:'legislacao',label:'Legislação Aplicada ao Servidor',count:10},{id:'especificos',label:'Conhecimentos Específicos',count:25}]},
 {id:'crc-assistente',label:'CRC • Assistente',name:'CRC-PE — Assistente Administrativo',sections:[{id:'basicos',label:'Conhecimentos Básicos',count:20},{id:'complementares',label:'Conhecimentos Complementares',count:10},{id:'especificos',label:'Conhecimentos Específicos',count:30}]},
 {id:'crc-suporte',label:'CRC • Analista Suporte',name:'CRC-PE — Analista de Suporte',sections:[{id:'basicos',label:'Conhecimentos Básicos (inclui Inglês)',count:20},{id:'complementares',label:'Conhecimentos Complementares',count:10},{id:'especificos',label:'Conhecimentos Específicos de TI',count:30}]},
 {id:'crc-ti',label:'CRC • Analista TI',name:'CRC-PE — Analista de Tecnologia da Informação',sections:[{id:'basicos',label:'Conhecimentos Básicos (inclui Inglês)',count:20},{id:'complementares',label:'Conhecimentos Complementares',count:10},{id:'especificos',label:'Conhecimentos Específicos de TI',count:30}]}
];
const norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function meta(q){return norm([q.subject,q.topic,q.curso,q.cargo,q.orgao,q.bank,q.banca,q.source,q.contest].filter(Boolean).join(' '))}
function isPortuguese(q){return norm(q.subject).includes('portugues')}
function isLogic(q){const s=norm(q.subject);return s.includes('raciocinio')||s.includes('matematica')}
function isEnglish(q){const s=norm(q.subject);return s==='ingles'||s.includes('lingua inglesa')||s.includes('english')}
function isLaw(q){const s=norm(q.subject),m=meta(q);return /legislacao|direito constitucional|direito administrativo|etica|lgpd|acesso a informacao|processo administrativo|regimento/.test(s+' '+m)}
function isTechnicalIT(q){const s=norm(q.subject),m=meta(q);const technical=/redes|infraestrutura|suporte|seguranca da informacao|banco de dados|desenvolvimento|programacao|sistemas operacionais|linux|windows server|governanca de ti|gestao de ti|computacao|virtualizacao|cloud|nuvem|tcp|dns|dhcp|firewall|backup|active directory|sql|powershell|bash/.test(s+' '+m);const genericInfo=s==='informatica'||s.includes('informatica basica');const tagged=m.includes('ti / suporte')||m.includes('analista de ti')||m.includes('analista de tecnologia')||m.includes('suporte em ti')||m.includes('infraestrutura e seguranca')||m.includes('tecnico de informatica');return technical||(genericInfo&&tagged)}
function isAdminSpecific(q){const s=norm(q.subject),m=meta(q);return /administracao|gestao de pessoas|gestao de materiais|materiais|patrimonio|arquivologia|arquivo|redacao oficial|atendimento|protocolo|almoxarifado|rotinas administrativas|conhecimentos especificos|servico publico|organizacao administrativa/.test(s+' '+m)}
function categoryFor(id,q){
 if(id==='ufpe-assistente'){if(isPortuguese(q))return 'portugues';if(isLogic(q))return 'logica';if(isLaw(q))return 'legislacao';if(isAdminSpecific(q))return 'especificos';return ''}
 if(id==='crc-assistente'){if(isPortuguese(q)||isLogic(q)||isEnglish(q))return 'basicos';if(isLaw(q))return 'complementares';if(isAdminSpecific(q))return 'especificos';if(norm(q.subject)==='informatica')return 'basicos';return ''}
 if(id==='crc-suporte'||id==='crc-ti'){if(isPortuguese(q)||isEnglish(q)||isLogic(q))return 'basicos';if(isLaw(q))return 'complementares';if(isTechnicalIT(q))return 'especificos';return ''}
 return '';
}
function validQuestion(q){return Boolean(q&&q.id&&String(q.question||'').trim()&&Array.isArray(q.options)&&q.options.length>=2&&q.options.length<=6&&Number.isInteger(Number(q.answer))&&Number(q.answer)>=0&&Number(q.answer)<q.options.length&&q.reviewStatus!=='pending_review'&&q.reviewStatus!=='rejected'&&String(q.explanation||'').trim().length>5)}
function uniquePool(pool){const map=new Map();(Array.isArray(pool)?pool:[]).forEach(q=>{if(validQuestion(q)&&!map.has(String(q.id)))map.set(String(q.id),q)});return [...map.values()]}
function relevance(id,section,q){
 const m=meta(q),source=norm(q.source),bank=norm(q.bank),cargo=norm(q.cargo),orgao=norm(q.orgao);let score=0;
 if(id==='ufpe-assistente'){if(/ufpe/.test(source+' '+bank+' '+cargo+' '+orgao))score+=90;if(/ufrpe|ufape|ifpe/.test(source+' '+bank+' '+cargo+' '+orgao))score+=45;if(section==='especificos'&&/assistente em administracao|administracao/.test(cargo+' '+m))score+=15}
 else if(id==='crc-assistente'){if(/assistente em administracao|assistente administrativo|assistente de apoio administrativo/.test(cargo+' '+m))score+=45;if(/ufpe|ufrpe|ufape|ifpe|sefaz-pe/.test(source+' '+bank+' '+orgao))score+=35;if(section==='especificos'&&/administracao|gestao|arquivo|materiais|atendimento/.test(m))score+=15}
 else{if(/analista de ti|tecnologia da informacao|suporte em ti|infraestrutura e seguranca|auxiliar tecnico da fiscalizacao.*ti/.test(cargo+' '+m))score+=60;if(/ifpe|stj|tce-sp|tce sp|tce-pe/.test(source+' '+bank+' '+orgao))score+=35;if(section==='especificos'&&isTechnicalIT(q))score+=20}
 if(q.origin==='autoral'||norm(q.license).includes('autoral'))score+=4;return score;
}
function analyzePool(id,pool){
 const profile=PROFILES.find(p=>p.id===id);if(!profile)return null;const list=uniquePool(pool);
 return {profileId:id,total:list.length,sections:profile.sections.map(s=>({id:s.id,label:s.label,needed:s.count,available:list.filter(q=>categoryFor(id,q)===s.id).length}))};
}
function buildExam(id,pool,options={}){
 const profile=PROFILES.find(p=>p.id===id);if(!profile)return {complete:false,error:'Perfil não encontrado.',sections:[],questions:[]};
 const list=uniquePool(pool),used=new Set(),sections=[],questions=[],random=typeof options.random==='function'?options.random:Math.random;
 const shuffle=items=>{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 for(const section of profile.sections){
  const candidates=list.filter(q=>categoryFor(id,q)===section.id&&!used.has(String(q.id)));
  const ranked=candidates.map((q,i)=>({q,i,score:relevance(id,section.id,q)}));ranked.sort((a,b)=>b.score-a.score||a.i-b.i);
  const top=ranked.length?ranked[0].score:0,priority=ranked.filter(x=>x.score>=top-25),rest=ranked.filter(x=>x.score<top-25);
  const chosen=shuffle(priority).concat(shuffle(rest)).slice(0,section.count).map(x=>x.q);
  if((id==='crc-suporte'||id==='crc-ti')&&section.id==='basicos'&&!chosen.some(isEnglish)){const english=shuffle(candidates.filter(q=>isEnglish(q)&&!chosen.some(x=>String(x.id)===String(q.id))))[0];if(english){if(chosen.length>=section.count)chosen[chosen.length-1]=english;else chosen.push(english)}}
  chosen.forEach(q=>used.add(String(q.id)));questions.push(...chosen);
  sections.push({...section,available:candidates.length,selected:chosen.length,complete:chosen.length===section.count,questions:chosen});
 }
 return {profileId:id,profile,complete:sections.every(s=>s.complete)&&questions.length===60,total:questions.length,sections,questions};
}
function clone(v){return JSON.parse(JSON.stringify(v))}
let active=null,profileId='ufpe-assistente',reviewResult=null,clock=null;
const core=()=>window.GameGuessAcademyV3,learning=()=>core()?.getLearningData?.()||{};
function saveLearning(update){const data=learning();Object.assign(data,update||{});core()?.setLearningData?.(data)}
function persist(){if(!active)return;active.updatedAt=Date.now();saveLearning({pe27ExamActive:clone(active)})}
function getPool(){return core()?.getQuestions?.()||window.GameGuessAcademyContentV5?.questions||[]}
function sourceLabel(q){return q.source||q.bank||q.banca||'Origem não informada'}
function beginExam(id,duration){
 const built=buildExam(id,getPool());if(!built.complete)return {ok:false,built};
 const api=core(),items=api?.randomizeQuestionBatch?api.randomizeQuestionBatch(built.questions):(api?.randomizeQuestion?built.questions.map(q=>api.randomizeQuestion(q)):built.questions),minutes=Number(duration)||0,now=Date.now();
 active={id:'pe27-exam-'+now+'-'+id,profileId:id,profileName:built.profile.name,items,answers:{},flags:{},index:0,startedAt:now,durationMinutes:minutes,deadlineAt:minutes?now+minutes*60000:0,updatedAt:now};
 profileId=id;reviewResult=null;persist();return {ok:true,built};
}
function resumeExam(){const saved=learning().pe27ExamActive;if(!saved||!Array.isArray(saved.items)||saved.items.length!==60)return false;active=clone(saved);profileId=active.profileId;reviewResult=null;render();return true}
function stopClock(){if(clock){clearInterval(clock);clock=null}}
function remaining(){return active?.deadlineAt?Math.max(0,Math.ceil((active.deadlineAt-Date.now())/1000)):0}
function fmt(sec){return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')}
function h(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function renderBuilder(){
 const analysis=analyzePool(profileId,getPool()),saved=learning().pe27ExamActive;
 const resume=saved&&Array.isArray(saved.items)&&saved.items.length===60?'<div class="pe51-resume"><div><b>Há um simulado salvo</b><p>'+h(saved.profileName)+' • '+Object.keys(saved.answers||{}).length+'/60 respondidas • questão '+(Number(saved.index||0)+1)+'</p></div><div class="pe51-actions"><button type="button" class="pe51-primary" data-pe51-resume>Retomar</button><button type="button" data-pe51-discard>Descartar salvo</button></div></div>':'';
 return '<section class="pe51"><header class="pe51-hero"><span>ACADEMIA • SIMULADOS POR EDITAL</span><h2>Provas completas de 60 questões</h2><p>Questões anteriores e autorais do acervo Game Guess, distribuídas pela estrutura do edital. Cada questão mantém sua origem identificada. Não são cadernos oficiais da prova de 2027.</p></header>'+resume+
 '<div class="pe51-panel"><label>Concurso e cargo<select id="pe51Profile">'+PROFILES.map(p=>'<option value="'+p.id+'" '+(p.id===profileId?'selected':'')+'>'+h(p.name)+'</option>').join('')+'</select></label><label>Tempo de treino<select id="pe51Duration"><option value="0">Sem limite</option><option value="120">120 minutos</option><option value="180" selected>180 minutos</option><option value="240">240 minutos</option></select></label><div class="pe51-stat"><b>'+analysis.total+'</b><span>questões válidas no acervo carregado</span></div><div class="pe51-sections">'+analysis.sections.map(s=>'<article class="'+(s.available>=s.needed?'ready':'short')+'"><div><b>'+h(s.label)+'</b><small>'+s.available+' disponíveis • '+s.needed+' necessárias</small></div><strong>'+Math.min(s.available,s.needed)+'/'+s.needed+'</strong></article>').join('')+'</div><p class="pe51-note">'+(analysis.sections.every(s=>s.available>=s.needed)?'O acervo tem quantidade para montar os 60 itens deste modelo.':'Ainda faltam questões em uma ou mais seções. O sistema não iniciará uma prova incompleta nem preencherá a quota com matéria errada.')+'</p><button type="button" class="pe51-primary" data-pe51-start '+(analysis.sections.every(s=>s.available>=s.needed)?'':'disabled')+'>Montar simulado de 60 questões</button></div><div class="pe51-panel"><h3>Como a prova é montada</h3><p>As quotas reproduzem a divisão de disciplinas publicada no edital. As questões são sorteadas sem repetição; questões pendentes de revisão são excluídas. Questões de outros concursos são apoio de treino e ficam identificadas pela sua fonte.</p></div></section>';
}
function renderQuestion(){
 if(!active)return;const q=active.items[active.index],chosen=active.answers[q.id],flag=Boolean(active.flags[q.id]),answeredCount=Object.keys(active.answers).length,remainingCount=60-answeredCount;
 const map=active.items.map((item,i)=>'<button type="button" data-pe51-jump="'+i+'" class="'+(i===active.index?'current ':'')+(active.answers[item.id]!==undefined?'answered ':'')+(active.flags[item.id]?'flagged':'')+'">'+(i+1)+'</button>').join('');
 const timer=active.deadlineAt?'<span class="pe51-clock" id="pe51Clock">'+fmt(remaining())+'</span>':'<span class="pe51-clock">Sem limite</span>';
 $('gga3Content').innerHTML='<section class="pe51"><header class="pe51-exam-head"><div><span>SIMULADO EM ANDAMENTO</span><h2>'+h(active.profileName)+'</h2><p>'+answeredCount+'/60 respondidas • '+remainingCount+' em branco</p></div>'+timer+'</header><div class="pe51-progress"><i style="width:'+(answeredCount/60*100)+'%"></i></div><div class="pe51-map"><b>Mapa da prova</b><div>'+map+'</div><small>Azul: atual • Verde: respondida • Amarelo: marcada para revisar</small></div><article class="pe51-question"><div class="pe51-qmeta"><span>QUESTÃO '+(active.index+1)+' DE 60</span><span>'+h(q.subject||'Conhecimentos gerais')+' • '+h(q.topic||'')+'</span></div><h3>'+h(q.question)+'</h3><div class="pe51-options">'+q.options.map((option,i)=>'<button type="button" data-pe51-answer="'+i+'" class="'+(chosen===i?'selected':'')+'"><b>'+LETTERS[i]+'.</b><span>'+h(option)+'</span></button>').join('')+'</div><div class="pe51-source"><b>Origem:</b> '+h(sourceLabel(q))+(q.sourceUrl?' • <a href="'+h(q.sourceUrl)+'" target="_blank" rel="noopener noreferrer">consultar fonte</a>':'')+'</div><div class="pe51-actions"><button type="button" data-pe51-flag>'+(flag?'★ Desmarcar revisão':'☆ Marcar para revisar')+'</button><div><button type="button" data-pe51-prev '+(!active.index?'disabled':'')+'>Anterior</button><button type="button" class="pe51-primary" data-pe51-next>'+(active.index===59?'Finalizar prova':'Próxima')+'</button></div></div></article><div class="pe51-finish"><button type="button" data-pe51-finish>Entregar prova e ver resultado</button></div></section>';
 bindQuestion();
}
function bindQuestion(){
 document.querySelectorAll('[data-pe51-answer]').forEach(b=>b.addEventListener('click',()=>{if(!active)return;active.answers[active.items[active.index].id]=Number(b.dataset.pe51Answer);persist();renderQuestion()}));
 document.querySelectorAll('[data-pe51-jump]').forEach(b=>b.addEventListener('click',()=>{if(!active)return;active.index=Number(b.dataset.pe51Jump);persist();renderQuestion()}));
 $('[data-pe51-prev]')?.addEventListener('click',()=>{active.index=Math.max(0,active.index-1);persist();renderQuestion()});
 $('[data-pe51-next]')?.addEventListener('click',()=>{if(active.index===59)finishExam();else{active.index++;persist();renderQuestion()}});
 $('[data-pe51-flag]')?.addEventListener('click',()=>{const id=active.items[active.index].id;active.flags[id]=!active.flags[id];persist();renderQuestion()});
 $('[data-pe51-finish]')?.addEventListener('click',finishExam);
}
function finishExam(){
 if(!active)return;stopClock();
 const review=active.items.map(q=>({id:q.id,question:q,selected:Object.prototype.hasOwnProperty.call(active.answers,q.id)?active.answers[q.id]:null,correct:Object.prototype.hasOwnProperty.call(active.answers,q.id)&&Number(active.answers[q.id])===Number(q.answer)}));
 const correct=review.filter(x=>x.correct).length,wrong=review.filter(x=>x.selected!==null&&!x.correct).length,blank=review.filter(x=>x.selected===null).length;
 review.filter(x=>!x.correct).forEach(x=>core()?.recordPracticeAttempt?.(x.question,x.selected===null?undefined:x.selected,{mode:'Simulado completo PE 2027'}));
 const attempt={id:active.id,profileId:active.profileId,profileName:active.profileName,date:Date.now(),total:60,correct,wrong,blank,percent:Math.round(correct/60*100),durationMinutes:active.durationMinutes,review};
 const history=Array.isArray(learning().pe27ExamHistory)?learning().pe27ExamHistory:[];
 const historyItem={id:attempt.id,profileId:attempt.profileId,profileName:attempt.profileName,date:attempt.date,total:60,correct,wrong,blank,percent:attempt.percent,durationMinutes:attempt.durationMinutes};
 saveLearning({pe27ExamActive:null,pe27ExamHistory:[historyItem,...history].slice(0,20)});
 active=null;reviewResult=attempt;if(document.querySelector('[data-pe51-tab].active'))renderResult();
}
function renderResult(){
 const r=reviewResult;if(!r)return;
 const rows=r.review.map((x,i)=>'<article class="pe51-review"><div><b>Questão '+(i+1)+' • '+h(x.question.subject||'')+'</b><span class="'+(x.correct?'correct':x.selected===null?'blank':'wrong')+'">'+(x.correct?'Acertou':x.selected===null?'Em branco':'Errou')+'</span></div><p>'+h(x.question.question)+'</p><p>Marcada: '+(x.selected===null?'Em branco':LETTERS[x.selected])+' • Gabarito: '+LETTERS[x.question.answer]+'</p><p>'+h(x.question.explanation)+'</p>'+(Array.isArray(x.question.optionExplanations)&&x.question.optionExplanations.length?'<details><summary>Explicação de todas as alternativas</summary><ul>'+x.question.optionExplanations.map((v,j)=>'<li><b>'+LETTERS[j]+'.</b> '+h(v)+'</li>').join('')+'</ul></details>':'')+'<small>'+h(sourceLabel(x.question))+'</small></article>').join('');
 $('gga3Content').innerHTML='<section class="pe51"><header class="pe51-hero"><span>RESULTADO DO SIMULADO</span><h2>'+h(r.profileName)+'</h2><p>Simulado registrado no histórico da Academia. Erros e questões em branco foram enviados ao caderno de erros.</p></header><div class="pe51-score"><article><b>'+r.correct+'/60</b><small>Acertos</small></article><article><b>'+r.percent+'%</b><small>Aproveitamento</small></article><article><b>'+r.wrong+'</b><small>Erros</small></article><article><b>'+r.blank+'</b><small>Em branco</small></article></div><div class="pe51-actions"><button type="button" class="pe51-primary" data-pe51-new>Nova prova</button><button type="button" data-pe51-errors>Ir ao caderno de erros</button></div><h3>Correção comentada</h3>'+rows.join('')+'</section>';
 $('[data-pe51-new]')?.addEventListener('click',()=>{reviewResult=null;renderBuilder()});
 $('[data-pe51-errors]')?.addEventListener('click',()=>core()?.show?.('errors'));
}
function render(){stopClock();if(active){renderQuestion();if(active.deadlineAt)clock=setInterval(()=>{if(!active)return;const sec=remaining(),node=$('pe51Clock');if(node)node.textContent=fmt(sec);if(sec<=0)finishExam()},1000)}else if(reviewResult)renderResult();else renderBuilder()}
function boot(){
 const navs=()=>[document.querySelector('#academyScreen #gga6Nav'),document.querySelector('#academyScreen .gga3-tabs')].filter(Boolean);
 const mount=()=>navs().forEach(nav=>{if(nav.querySelector('[data-pe51-tab]'))return;const b=document.createElement('button');b.type='button';b.dataset.pe51Tab='exam';b.textContent=nav.id==='gga6Nav'?'📝 Provas 60q':'Provas 60q';b.addEventListener('click',()=>{navs().forEach(n=>n.querySelectorAll('button').forEach(x=>x.classList.remove('active')));b.classList.add('active');const saved=learning().pe27ExamActive;if(!active&&saved&&Array.isArray(saved.items)&&saved.items.length===60)active=clone(saved);render()});nav.appendChild(b)});
 new MutationObserver(mount).observe(document.documentElement,{childList:true,subtree:true});mount();
 document.addEventListener('click',e=>{const start=e.target.closest('[data-pe51-start]');if(start){const result=beginExam(profileId,Number($('pe51Duration')?.value||0));if(result.ok)render();return}if(e.target.closest('[data-pe51-resume]')){resumeExam();return}if(e.target.closest('[data-pe51-discard]')){if(confirm('Descartar o simulado salvo?')){saveLearning({pe27ExamActive:null});active=null;renderBuilder()}return}if(e.target.closest('[data-pe51-new]')){active=null;reviewResult=null;renderBuilder();return}},true);
 document.addEventListener('change',e=>{if(e.target.id==='pe51Profile'){profileId=e.target.value;renderBuilder()}});
 window.addEventListener('beforeunload',persist);
}
window.GameGuessAcademyPE2027ExamsV51={version:VERSION,profiles:PROFILES,validQuestion,categoryFor,analyzePool,buildExam};
if(typeof document!=='undefined')boot();
})();