(()=>{'use strict';
const KEY='ggAcademyV5Progress', $=id=>document.getElementById(id);
const content=()=>window.GameGuessAcademyContentV5||{lessons:[],questions:[]};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const state={lessonDone:{},cards:{},syllabusDone:{},customSyllabus:[],sessions:[]};
let currentTab='learn',lessonId=null,practice=null,activeCard=null,revealed=false;
function load(){try{const saved=JSON.parse(localStorage.getItem(KEY)||'{}');Object.assign(state,saved)}catch{};state.lessonDone=state.lessonDone||{};state.cards=state.cards||{};state.syllabusDone=state.syllabusDone||{};state.customSyllabus=Array.isArray(state.customSyllabus)?state.customSyllabus:[];state.sessions=Array.isArray(state.sessions)?state.sessions:[]}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){console.error('Academia V5: não foi possível salvar o progresso',e)}}
const lessons=()=>content().lessons||[], questions=()=>content().questions||[];
const flashcards=()=>lessons().flatMap(l=>(l.cards||[]).map((card,i)=>({id:l.id+'-card-'+i,lessonId:l.id,subject:l.subject,topic:l.topic,front:card[0],back:card[1]})));
function mountTabs(){
 const nav=document.querySelector('#academyScreen .gga3-tabs');if(!nav)return;
 const defs=[['learn','Trilhas e aulas'],['flash','Flashcards'],['syllabus','Edital verticalizado']];
 defs.forEach(([id,label])=>{let b=nav.querySelector('[data-gga5-tab="'+id+'"]');if(!b){b=document.createElement('button');b.type='button';b.dataset.gga5Tab=id;b.textContent=label;nav.appendChild(b)}});
 renderOverviewSummary();
}
function renderOverviewSummary(){
 const root=$('gga3Content');if(!root||document.querySelector('[data-gga3-tab].active')?.dataset.gga3Tab!=='overview')return;
 if($('gga5Overview'))return;
 const done=Object.values(state.lessonDone).filter(Boolean).length,all=lessons().length;
 const due=flashcards().filter(c=>!state.cards[c.id]||Number(state.cards[c.id].dueAt||0)<=Date.now()).length;
 const topics=lessons().length+state.customSyllabus.length,covered=lessons().filter(l=>state.syllabusDone[l.id]).length+state.customSyllabus.filter(x=>state.syllabusDone[x.id]).length;
 const panel=document.createElement('section');panel.id='gga5Overview';panel.className='gga5-overview';
 panel.innerHTML='<div><small>TRILHAS CONCLUÍDAS</small><b>'+done+'/'+all+'</b><span>Conteúdo teórico</span></div><div><small>FLASHCARDS PENDENTES</small><b>'+due+'</b><span>Cartões para revisar</span></div><div><small>EDITAL COBERTO</small><b>'+(topics?Math.round(covered/topics*100):0)+'%</b><span>'+covered+' de '+topics+' tópicos marcados</span></div>';
 root.appendChild(panel);
}
function setActive(id){document.querySelectorAll('#academyScreen .gga3-tabs button').forEach(b=>b.classList.toggle('active',b.dataset.gga5Tab===id||b.dataset.gga3Tab===id))}
function ensureContent(){return $('gga3Content')}
function showTab(id){currentTab=id;lessonId=null;practice=null;activeCard=null;revealed=false;setActive(id);const c=ensureContent();if(!c)return;if(id==='learn')learnView(c);if(id==='flash')flashView(c);if(id==='syllabus')syllabusView(c)}
function learnView(c){
 const groups=[...new Set(lessons().map(l=>l.subject))];
 const done=lessons().filter(l=>state.lessonDone[l.id]).length;
 c.innerHTML='<section class="gga5-intro"><span class="gga3-kicker">FORMAÇÃO POR ASSUNTO</span><h2>Trilhas de aprendizagem</h2><p>Aulas organizadas por disciplina, com objetivos, explicações, exemplos, pegadinhas de prova, resumos e referências. O conteúdo-base é autoral e não substitui o edital oficial.</p><div class="gga5-progress"><span style="width:'+(lessons().length?done/lessons().length*100:0)+'%"></span></div><small>'+done+' de '+lessons().length+' aulas concluídas</small></section>'+groups.map(subject=>'<section class="gga5-group"><header><h3>'+esc(subject)+'</h3><small>'+lessons().filter(l=>l.subject===subject).filter(l=>state.lessonDone[l.id]).length+'/'+lessons().filter(l=>l.subject===subject).length+' concluídas</small></header><div class="gga5-lesson-grid">'+lessons().filter(l=>l.subject===subject).map(l=>'<article class="gga5-lesson '+(state.lessonDone[l.id]?'done':'')+'"><div class="gga5-lesson-meta"><span>'+esc(l.level)+'</span><span>'+Number(l.minutes||0)+' min</span></div><h4>'+esc(l.title)+'</h4><p>'+esc(l.goal)+'</p><button type="button" data-gga5-open="'+esc(l.id)+'">Estudar aula ↗</button>'+(state.lessonDone[l.id]?'<small class="gga5-complete">✓ Concluída</small>':'')+'</article>').join('')+'</div></section>').join('');
}
function lessonView(c,id){
 const l=lessons().find(x=>x.id===id);if(!l){learnView(c);return}
 lessonId=id;
 c.innerHTML='<button type="button" class="gga5-back" data-gga5-back="learn">← Todas as aulas</button><article class="gga5-detail"><div class="gga5-lesson-meta"><span>'+esc(l.subject)+' • '+esc(l.level)+'</span><span>'+Number(l.minutes||0)+' min</span></div><h2>'+esc(l.title)+'</h2><p class="gga5-goal"><b>Objetivo:</b> '+esc(l.goal)+'</p><div class="gga5-lesson-body">'+l.sections.map((s,i)=>'<section><span>PARTE '+(i+1)+'</span><h3>'+esc(s.title)+'</h3><p>'+esc(s.body)+'</p></section>').join('')+'</div><section class="gga5-example"><span>EXEMPLO COMENTADO</span><p>'+esc(l.example)+'</p></section><section class="gga5-trap"><span>ATENÇÃO NA PROVA</span><p>'+esc(l.trap)+'</p></section><section class="gga5-summary"><h3>Resumo para revisão</h3><ul>'+l.summary.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></section>'+(l.cards?.length?'<section class="gga5-quickcards"><h3>Confira se entendeu</h3>'+l.cards.map(x=>'<details><summary>'+esc(x[0])+'</summary><p>'+esc(x[1])+'</p></details>').join('')+'</section>':'')+(l.sources?.length?'<section class="gga5-sources"><h3>Referências para aprofundar</h3>'+l.sources.map(s=>'<a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(s.label)+' ↗</a>').join('')+'</section>':'')+'<div class="gga5-detail-actions"><button type="button" class="gga5-primary" data-gga5-practice="'+esc(l.id)+'">Praticar este assunto</button><button type="button" data-gga5-done="'+esc(l.id)+'">'+(state.lessonDone[l.id]?'Marcar como não concluída':'Marcar aula como concluída')+'</button></div></article>';
}
function beginPractice(id){
 const l=lessons().find(x=>x.id===id);if(!l)return;
 const qs=questions().filter(q=>q.subject===l.subject&&(q.topic===l.topic||q.topic.includes(l.topic)||l.topic.includes(q.topic)));
 if(!qs.length){const c=ensureContent();c.insertAdjacentHTML('beforeend','<p class="gga5-note">Ainda não há questão autoral vinculada diretamente a este tópico. A aula continua disponível para estudo.</p>');return}
 practice={lessonId:id,items:qs,answers:{},index:0,finished:false};practiceView();
}
function practiceView(){
 const c=ensureContent(),p=practice;if(!p)return;
 if(p.finished){
  const correct=p.items.filter(q=>p.answers[q.id]===q.answer).length;
  state.sessions.push({date:Date.now(),lessonId:p.lessonId,correct,total:p.items.length});state.sessions=state.sessions.slice(-100);save();
  c.innerHTML='<section class="gga5-intro"><span class="gga3-kicker">PRÁTICA CONCLUÍDA</span><h2>'+correct+' de '+p.items.length+' acertos</h2><p>'+Math.round(correct/Math.max(1,p.items.length)*100)+'% neste bloco autoral.</p><button type="button" class="gga5-primary" data-gga5-backlesson="'+esc(p.lessonId)+'">Voltar à aula</button> <button type="button" data-gga5-practice="'+esc(p.lessonId)+'">Refazer prática</button></section>';return;
 }
 const q=p.items[p.index],selected=p.answers[q.id],answered=selected!==undefined;
 c.innerHTML='<button type="button" class="gga5-back" data-gga5-backlesson="'+esc(p.lessonId)+'">← Voltar à aula</button><section class="gga5-practice-head"><span>PRÁTICA POR ASSUNTO</span><b>Questão '+(p.index+1)+' de '+p.items.length+'</b><div class="gga5-progress"><span style="width:'+((p.index+1)/p.items.length*100)+'%"></span></div></section><article class="gga5-practice-card"><small>'+esc(q.subject)+' • '+esc(q.topic)+' • '+esc(q.level)+'</small><h3>'+esc(q.question)+'</h3><div class="gga5-answer-list">'+q.options.map((o,i)=>'<button type="button" data-gga5-answer="'+i+'" class="'+(answered?(i===q.answer?'right':i===selected?'wrong':''): '')+'" '+(answered?'disabled':'')+'><b>'+String.fromCharCode(65+i)+'</b><span>'+esc(o)+'</span></button>').join('')+'</div>'+(answered?'<section class="gga5-feedback '+(selected===q.answer?'right':'wrong')+'"><b>'+(selected===q.answer?'Resposta correta':'Resposta incorreta')+'</b><p>'+esc(q.explanation)+'</p><details><summary>Entender cada alternativa</summary><ul>'+q.optionExplanations.map((x,i)=>'<li><b>'+String.fromCharCode(65+i)+'.</b> '+esc(x)+'</li>').join('')+'</ul></details></section>':'<p class="gga5-note">Escolha uma alternativa para receber a correção comentada.</p>')+'<div class="gga5-practice-actions"><button type="button" data-gga5-practice-prev '+(!p.index?'disabled':'')+'>Anterior</button><button type="button" class="gga5-primary" data-gga5-practice-next '+(!answered?'disabled':'')+'>'+(p.index===p.items.length-1?'Concluir':'Próxima')+'</button></div></article>';
}
function allCards(){return flashcards().sort((a,b)=>{const da=Number(state.cards[a.id]?.dueAt||0),db=Number(state.cards[b.id]?.dueAt||0);return da-db})}
function flashView(c){
 const cards=flashcards(),due=cards.filter(x=>!state.cards[x.id]||Number(state.cards[x.id].dueAt||0)<=Date.now());
 if(!cards.length){c.innerHTML='<div class="gga5-empty">Nenhum flashcard disponível.</div>';return}
 if(!activeCard||!cards.some(x=>x.id===activeCard))activeCard=(due[0]||cards[0]).id;
 const card=cards.find(x=>x.id===activeCard),progress=state.cards[card.id]||{};
 c.innerHTML='<section class="gga5-intro"><span class="gga3-kicker">MEMORIZAÇÃO ATIVA</span><h2>Flashcards inteligentes</h2><p>'+cards.length+' cartões criados a partir das aulas. Avalie a dificuldade para programar a próxima revisão.</p><div class="gga5-flash-stats"><b>'+due.length+'<small>pendentes</small></b><b>'+cards.length+'<small>no acervo</small></b><b>'+Object.keys(state.cards).length+'<small>já revisados</small></b></div></section><div class="gga5-flash-layout"><aside class="gga5-card-queue"><h3>Fila de revisão</h3>'+cards.map(x=>'<button type="button" data-gga5-card="'+esc(x.id)+'" class="'+(x.id===card.id?'selected':'')+'"><span>'+esc(x.subject)+'</span><b>'+esc(x.topic)+'</b><small>'+(Number(state.cards[x.id]?.dueAt||0)<=Date.now()?'Pendente':'Agendado')+'</small></button>').join('')+'</aside><article class="gga5-flash-card"><small>'+esc(card.subject)+' • '+esc(card.topic)+'</small><span class="gga5-card-side">'+(revealed?'RESPOSTA':'PERGUNTA')+'</span><h3>'+esc(revealed?card.back:card.front)+'</h3><p>'+(revealed?'Revise mentalmente a explicação e avalie sua lembrança.':'Tente responder antes de revelar o verso.')+'</p>'+(revealed?'<div class="gga5-ratings"><button type="button" data-gga5-rate="again">Errei</button><button type="button" data-gga5-rate="hard">Difícil</button><button type="button" data-gga5-rate="good">Bom</button><button type="button" data-gga5-rate="easy">Fácil</button></div>':'<button type="button" class="gga5-primary" data-gga5-reveal>Revelar resposta</button>')+'<small>Repetições: '+Number(progress.repetitions||0)+' • Intervalo: '+Number(progress.intervalDays||0)+' dia(s)</small></article></div>';
}
function rateCard(rating){
 const now=Date.now(),old=state.cards[activeCard]||{},rep=Number(old.repetitions||0),interval=Number(old.intervalDays||0);
 let repetitions=rep+1,days=1;
 if(rating==='again'){repetitions=0;days=1}
 if(rating==='hard')days=Math.max(1,Math.round(interval?interval*1.2:1));
 if(rating==='good')days=interval?Math.max(2,Math.round(interval*2)):3;
 if(rating==='easy')days=interval?Math.max(3,Math.round(interval*3)):5;
 state.cards[activeCard]={repetitions,intervalDays:days,dueAt:now+days*86400000,lastRating:rating,lastReviewedAt:now};
 save();revealed=false;
 const cards=allCards(),next=cards.find(c=>!state.cards[c.id]||Number(state.cards[c.id].dueAt||0)<=now);
 activeCard=next?.id||cards[0]?.id||null;flashView(ensureContent());
}
function syllabusView(c){
 const groups=[...new Set(lessons().map(l=>l.subject))],allTopics=lessons().length+state.customSyllabus.length,done=lessons().filter(l=>state.syllabusDone[l.id]).length+state.customSyllabus.filter(x=>state.syllabusDone[x.id]).length;
 c.innerHTML='<section class="gga5-intro"><span class="gga3-kicker">CONTROLE DO EDITAL</span><h2>Edital verticalizado</h2><p>Marque cada assunto conforme estudar. A lista começa com os tópicos cobertos pelas trilhas Game Guess e pode receber itens do seu edital oficial.</p><div class="gga5-progress"><span style="width:'+(allTopics?done/allTopics*100:0)+'%"></span></div><small>'+done+' de '+allTopics+' tópicos concluídos ('+(allTopics?Math.round(done/allTopics*100):0)+'%)</small></section><section class="gga5-import-syllabus"><h3>Adicionar tópicos do seu edital</h3><label>Disciplina<select id="gga5CustomSubject">'+[...new Set([...groups,'Outras'])].map(s=>'<option>'+esc(s)+'</option>').join('')+'</select></label><label>Tópicos (um por linha)<textarea id="gga5CustomTopics" rows="4" placeholder="Ex.: Licitações e contratos\\nPoderes administrativos\\nControle da Administração"></textarea></label><button type="button" class="gga5-primary" data-gga5-addtopics>Adicionar à lista</button><small>A lista-base é sugerida. Confira o conteúdo programático do edital; a Academia não interpreta PDF automaticamente.</small></section>'+groups.map(subject=>'<section class="gga5-syllabus-group"><h3>'+esc(subject)+'</h3>'+lessons().filter(l=>l.subject===subject).map(l=>'<label class="gga5-check '+(state.syllabusDone[l.id]?'done':'')+'"><input type="checkbox" data-gga5-syllabus="'+esc(l.id)+'" '+(state.syllabusDone[l.id]?'checked':'')+'><span><b>'+esc(l.topic)+'</b><small>'+esc(l.title)+'</small></span><em>'+(state.syllabusDone[l.id]?'Concluído':'Pendente')+'</em></label>').join('')+'</section>').join('')+(state.customSyllabus.length?'<section class="gga5-syllabus-group"><h3>Tópicos adicionados por você</h3>'+state.customSyllabus.map(x=>'<label class="gga5-check '+(state.syllabusDone[x.id]?'done':'')+'"><input type="checkbox" data-gga5-syllabus="'+esc(x.id)+'" '+(state.syllabusDone[x.id]?'checked':'')+'><span><b>'+esc(x.title)+'</b><small>'+esc(x.subject)+'</small></span><em>'+(state.syllabusDone[x.id]?'Concluído':'Pendente')+'</em></label>').join('')+'</section>':'');
}
function addTopics(){
 const text=$('gga5CustomTopics')?.value||'',subject=$('gga5CustomSubject')?.value||'Outras';
 const rows=[...new Set(text.split(/\r?\n/).map(x=>x.trim()).filter(Boolean))];
 if(!rows.length)return;
 const existing=new Set(state.customSyllabus.map(x=>(x.subject+'|'+x.title).toLowerCase()));
 rows.forEach((title,i)=>{const key=(subject+'|'+title).toLowerCase();if(!existing.has(key)){state.customSyllabus.push({id:'custom-'+Date.now()+'-'+i,title,subject});existing.add(key)}});
 save();syllabusView(ensureContent());
}
function addDashboardObserver(){
 const root=$('gga3Content');if(!root||root.__gga5Observed)return;
 root.__gga5Observed=true;
 new MutationObserver(()=>{if(document.querySelector('[data-gga3-tab].active')?.dataset.gga3Tab==='overview')renderOverviewSummary()}).observe(root,{childList:true,subtree:false});
}
function patchOpen(){
 const api=window.GameGuessAcademyV3;if(!api||typeof api.open!=='function'||api.__gga5Patched)return;
 const original=api.open;
 api.open=function(...args){const result=original.apply(this,args);load();mountTabs();addDashboardObserver();return result};
 api.__gga5Patched=true;
 if(document.querySelector('#academyScreen.active')){load();mountTabs();addDashboardObserver()}
}
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-gga5-tab]');
 if(t){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();showTab(t.dataset.gga5Tab);return}
 if(e.target.closest('[data-gga3-tab]')){document.querySelectorAll('[data-gga5-tab]').forEach(b=>b.classList.remove('active'));return}
 const open=e.target.closest('[data-gga5-open]');if(open){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();lessonView(ensureContent(),open.dataset.gga5Open);return}
 const back=e.target.closest('[data-gga5-back]');if(back){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();showTab(back.dataset.gga5Back);return}
 const backLesson=e.target.closest('[data-gga5-backlesson]');if(backLesson){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();lessonView(ensureContent(),backLesson.dataset.gga5Backlesson);return}
 const practiceBtn=e.target.closest('[data-gga5-practice]');if(practiceBtn){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();beginPractice(practiceBtn.dataset.gga5Practice);return}
 const done=e.target.closest('[data-gga5-done]');if(done){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();const id=done.dataset.gga5Done;state.lessonDone[id]=!state.lessonDone[id];save();lessonView(ensureContent(),id);return}
 const ans=e.target.closest('[data-gga5-answer]');if(ans&&practice){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();const q=practice.items[practice.index];practice.answers[q.id]=Number(ans.dataset.gga5Answer);practiceView();return}
 if(e.target.closest('[data-gga5-practice-next]')&&practice){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();if(practice.index<practice.items.length-1)practice.index++;else practice.finished=true;practiceView();return}
 if(e.target.closest('[data-gga5-practice-prev]')&&practice){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();practice.index=Math.max(0,practice.index-1);practiceView();return}
 const card=e.target.closest('[data-gga5-card]');if(card){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();activeCard=card.dataset.gga5Card;revealed=false;flashView(ensureContent());return}
 if(e.target.closest('[data-gga5-reveal]')){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();revealed=true;flashView(ensureContent());return}
 const rate=e.target.closest('[data-gga5-rate]');if(rate){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();rateCard(rate.dataset.gga5Rate);return}
 if(e.target.closest('[data-gga5-addtopics]')){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();addTopics();return}
},true);
document.addEventListener('change',e=>{const check=e.target.closest('[data-gga5-syllabus]');if(!check)return;state.syllabusDone[check.dataset.gga5Syllabus]=check.checked;save();const row=check.closest('.gga5-check');row?.classList.toggle('done',check.checked);const label=row?.querySelector('em');if(label)label.textContent=check.checked?'Concluído':'Pendente'});
function boot(){load();patchOpen();if(!window.GameGuessAcademyV3){window.addEventListener('load',patchOpen,{once:true})}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
window.GameGuessAcademyV5={version:'5.0.0',getProgress:()=>({lessonsCompleted:Object.values(state.lessonDone).filter(Boolean).length,lessonsTotal:lessons().length,flashcardsDue:flashcards().filter(c=>!state.cards[c.id]||Number(state.cards[c.id].dueAt||0)<=Date.now()).length,syllabusDone:Object.values(state.syllabusDone).filter(Boolean).length})};
})();