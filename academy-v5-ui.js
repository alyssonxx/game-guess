(()=>{'use strict';
const LEGACY_KEY='ggAcademyV5Progress', $=id=>document.getElementById(id), academy=()=>window.GameGuessAcademyV3, firebase=()=>window.GameGuessFirebase;
const content=()=>window.GameGuessAcademyContentV5||{lessons:[],questions:[]};
const focusContent=()=>window.GameGuessAcademyFocusV6||{lessons:[],questions:[],target:null};
const generalContent=()=>window.GameGuessAcademyV7Content||{lessons:[],questions:[],target:null};
const advancedContent=()=>window.GameGuessAcademyV8Content||{lessons:[],questions:[],profiles:{},questionGoal:800};
const defaultFocus=()=>JSON.parse(JSON.stringify(advancedContent().profiles?.general||generalContent().target||focusContent().target||{id:'general-contests-v7',profileId:'general',name:'Concursos — Base Geral Multidisciplinar',subjects:[]}));
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const state={lessonDone:{},cards:{},syllabusDone:{},customSyllabus:[],sessions:[],todaySession:null,focusContest:null};
let currentTab='today',lessonId=null,practice=null,activeCard=null,revealed=false,cloudUnsub=null,cloudTimer=null,cloudBusy=false,applyingCloud=false,lastCloudUpdatedAt=0;
function mergeProgress(a={},b={}){const out={...a,...b};for(const k of ['lessonDone','cards','syllabusDone','bookmarks'])out[k]={...(a[k]||{}),...(b[k]||{})};const list=(x,y,key)=>{const m=new Map();[...(Array.isArray(x)?x:[]),...(Array.isArray(y)?y:[])].forEach(v=>{if(v&&v[key]!=null)m.set(String(v[key]),v)});return [...m.values()]};out.customSyllabus=list(a.customSyllabus,b.customSyllabus,'id');const sessions=new Map();[...(a.sessions||[]),...(b.sessions||[])].forEach(x=>sessions.set(String(x.id||x.date)+'|'+String(x.lessonId||''),x));out.sessions=[...sessions.values()].slice(-500);const reports=new Map();[...(a.questionReports||[]),...(b.questionReports||[])].forEach(x=>reports.set(String(x.id||x.date)+'|'+String(x.questionId||''),x));out.questionReports=[...reports.values()].slice(-300);return out}
function load(){const api=academy();let legacy={};try{legacy=JSON.parse(localStorage.getItem(LEGACY_KEY)||'{}')}catch{};const saved=api?.getLearningData?.()||{};Object.assign(state,mergeProgress(legacy,saved));state.lessonDone=state.lessonDone||{};state.cards=state.cards||{};state.syllabusDone=state.syllabusDone||{};state.customSyllabus=Array.isArray(state.customSyllabus)?state.customSyllabus:[];state.sessions=Array.isArray(state.sessions)?state.sessions:[];const general=defaultFocus(),old=state.focusContest;if(!old||old.id==='ti-support-infra'||old.id==='general-contests-v7'||old.name==='Concursos — Base Geral Multidisciplinar (trilha-base)'){state.focusContest={...general,...(old||{}),id:general.id,profileId:old?.profileId||'general',name:old?.name&&old.name!=='Concursos — Base Geral Multidisciplinar (trilha-base)'?old.name:general.name,examDate:old?.examDate||'',subjects:Array.isArray(old?.subjects)&&old.subjects.length?old.subjects:general.subjects}}else if(!Array.isArray(old.subjects)||!old.subjects.length){state.focusContest={...general,...old,profileId:old?.profileId||'custom',subjects:general.subjects}}else if(!old.profileId){state.focusContest={...old,profileId:'custom'}}api?.setLearningData?.(state);if(localStorage.getItem(LEGACY_KEY))localStorage.removeItem(LEGACY_KEY)}
function save(){academy()?.setLearningData?.(state);if(!applyingCloud)scheduleCloudSync()}
const lessons=()=>[...(content().lessons||[]),...(focusContent().lessons||[]),...(generalContent().lessons||[]),...(advancedContent().lessons||[])];
const questions=()=>{const base=academy()?.getQuestions?.()||[];const merged=[...(content().questions||[]),...(focusContent().questions||[]),...(generalContent().questions||[]),...(advancedContent().questions||[]),...base];return [...new Map(merged.filter(q=>q&&q.id).map(q=>[String(q.id),q])).values()]};
function questionGoal(){return Number(advancedContent().questionGoal||generalContent().questionGoal||focusContent().questionGoal||800)}
function dailyTargets(minutes){if(minutes<=30)return{cards:5,questions:5};if(minutes<=60)return{cards:10,questions:15};if(minutes<=90)return{cards:15,questions:25};if(minutes<=120)return{cards:20,questions:35};return{cards:25,questions:45}}
const flashcards=()=>lessons().flatMap(l=>(l.cards||[]).map((card,i)=>({id:l.id+'-card-'+i,lessonId:l.id,subject:l.subject,topic:l.topic,front:card[0],back:card[1]})));
function scheduleCloudSync(){clearTimeout(cloudTimer);cloudTimer=setTimeout(()=>syncCloudNow().catch(e=>console.warn('Academia Firebase sync:',e)),1200)}
async function syncCloudNow(){
 const fb=firebase(),api=academy(),status=$('gga6CloudStatus');
 if(!fb?.ready?.())throw new Error('Firebase não está configurado. O progresso continua salvo neste navegador.');
 if(!fb.getUser?.()?.uid)throw new Error('Entre na sua conta Game Guess para sincronizar entre dispositivos.');
 if(!fb.loadAcademyProgress||!fb.saveAcademyProgress||!api?.getSyncPayload)throw new Error('Os módulos de sincronização da Academia não terminaram de carregar.');
 if(cloudBusy||applyingCloud)throw new Error('Já existe uma sincronização em andamento. Aguarde a conclusão.');
 cloudBusy=true;
 try{
  const remote=await fb.loadAcademyProgress();
  if(remote?.payload){
   api.mergeSyncPayload(remote.payload);
   Object.assign(state,mergeProgress(state,api.getLearningData()));
   lastCloudUpdatedAt=Math.max(lastCloudUpdatedAt,Number(remote.updatedAt||0));
  }
  const payload=api.getSyncPayload(),saved=await fb.saveAcademyProgress(payload);
  lastCloudUpdatedAt=Math.max(lastCloudUpdatedAt,Number(saved?.updatedAt||0));
  if(status)status.textContent='Sincronização concluída. Seu progresso está salvo na conta Game Guess.';
  return {status:'success',updatedAt:saved?.updatedAt||0};
 }catch(error){
  if(status)status.textContent='Falha na sincronização: '+error.message+' O progresso local foi preservado.';
  throw error;
 }finally{cloudBusy=false}
}
function detachCloudSync(){try{cloudUnsub?.()}catch{}cloudUnsub=null;lastCloudUpdatedAt=0}
function attachCloudSync(){const fb=firebase(),api=academy();if(!fb?.ready?.()||!fb.getUser?.()?.uid||!fb.watchAcademyProgress||!api?.mergeSyncPayload)return;detachCloudSync();syncCloudNow().catch(e=>console.warn('Academia cloud initial sync:',e));cloudUnsub=fb.watchAcademyProgress(remote=>{if(!remote?.payload||Number(remote.updatedAt||0)<=lastCloudUpdatedAt)return;applyingCloud=true;try{api.mergeSyncPayload(remote.payload);Object.assign(state,mergeProgress(state,api.getLearningData()));lastCloudUpdatedAt=Number(remote.updatedAt||0);const status=$('gga6CloudStatus');if(status)status.textContent='Progresso sincronizado. A tela atual foi preservada.'}finally{applyingCloud=false}})}


function mountTabs(){
 const nav=document.querySelector('#academyScreen .gga3-tabs');if(!nav)return;
 const defs=[['learn','Trilhas e aulas'],['flash','Flashcards'],['syllabus','Edital verticalizado']];
 defs.forEach(([id,label])=>{let b=nav.querySelector('[data-gga5-tab="'+id+'"]');if(!b){b=document.createElement('button');b.type='button';b.dataset.gga5Tab=id;b.textContent=label;nav.appendChild(b)}});
 let primary=$('gga6Nav');if(!primary){primary=document.createElement('nav');primary.id='gga6Nav';primary.className='gga6-primary-nav';primary.innerHTML=[['today','Hoje','☀️'],['learn','Aprender','📚'],['practice','Praticar','🧠'],['progress','Progresso','📈']].map(([id,label,icon])=>'<button type="button" data-gga6-tab="'+id+'"><span>'+icon+'</span>'+label+'</button>').join('');nav.parentElement?.insertBefore(primary,nav.nextSibling)}
 setActive(currentTab);attachCloudSync();
}
function renderOverviewSummary(){}
function setActive(id){document.querySelectorAll('#academyScreen .gga3-tabs button').forEach(b=>b.classList.toggle('active',b.dataset.gga5Tab===id||b.dataset.gga3Tab===id));document.querySelectorAll('[data-gga6-tab]').forEach(b=>b.classList.toggle('active',b.dataset.gga6Tab===id))}
function ensureContent(){return $('gga3Content')}
function showTab(id){currentTab=id;lessonId=null;practice=null;activeCard=null;revealed=false;setActive(id);const c=ensureContent();if(!c)return;if(id==='today')todayView(c);if(id==='learn')learnView(c);if(id==='flash')flashView(c);if(id==='practice')practiceHubView(c);if(id==='progress')progressView(c);if(id==='syllabus')syllabusView(c)}
function renderPrimary(){showTab(currentTab||'today')}
function focusSubjects(){return (state.focusContest?.subjects||generalContent().target?.subjects||focusContent().target?.subjects||[]).filter(x=>Number(x.weight||0)>0).map(x=>x.name)}
function isInFocus(item){const set=focusSubjects(),direct=item?.focusSubject||item?.subject;if(!set.length||set.includes(direct))return true;const subject=academy()?.resolveFocusSubject?.(item)||direct;return set.includes(subject)}
function targetDays(){const date=state.focusContest?.examDate;if(!date)return null;const d=new Date(date+'T00:00:00');if(Number.isNaN(d.getTime()))return null;return Math.ceil((d-Date.now())/86400000)}
function chooseTodayLesson(){
 const candidates=lessons().filter(l=>isInFocus(l)&&!state.lessonDone[l.id]),pool=candidates.length?candidates:lessons().filter(isInFocus),attempts=academy()?.getSyncPayload?.()?.attempts||[],performance={};
 attempts.forEach(a=>Object.entries(a.breakdown||{}).forEach(([s,v])=>{performance[s]??={correct:0,total:0};performance[s].correct+=v.correct;performance[s].total+=v.total}));
 return pool.sort((a,b)=>{const x=performance[a.subject],y=performance[b.subject],px=x?.total?x.correct/x.total:-0.01,py=y?.total?y.correct/y.total:-0.01;return px-py})[0]||null;
}
function buildTodaySession(){
 const minutes=Math.max(20,Math.min(480,Number(academy()?.getSyncPayload?.()?.settings?.dailyMinutes)||90)),quota=dailyTargets(minutes),cardCount=quota.cards,questionCount=quota.questions;
 const cards=flashcards().filter(x=>isInFocus(x)&&(!state.cards[x.id]||Number(state.cards[x.id].dueAt||0)<=Date.now())).sort((a,b)=>Number(state.cards[a.id]?.dueAt||0)-Number(state.cards[b.id]?.dueAt||0)).slice(0,cardCount);
 const lesson=chooseTodayLesson(),pool=questions().filter(q=>isInFocus(q)&&q.reviewStatus!=='pending_review');
 const lessonQuestions=lesson?pool.filter(q=>q.topic===lesson.topic):[],rest=pool.filter(q=>!lessonQuestions.includes(q)).sort(()=>Math.random()-.5),picked=[...lessonQuestions.sort(()=>Math.random()-.5),...rest].slice(0,questionCount).map(q=>q.id);
 const questionItems=picked.map(id=>{const q=pool.find(x=>x.id===id);return q?(academy()?.randomizeQuestion?.(q)||q):null}).filter(Boolean);state.todaySession={id:'today-'+new Date().toISOString().slice(0,10)+'-'+Date.now(),date:new Date().toISOString().slice(0,10),status:'active',step:cards.length?'flash':lesson?'lesson':'practice',flashIds:cards.map(x=>x.id),flashIndex:0,lessonId:lesson?.id||'',questionIds:questionItems.map(q=>q.id),questionItems,questionIndex:0,answers:{},createdAt:Date.now(),updatedAt:Date.now()};
 save();return state.todaySession;
}
function startTodaySession(){const s=state.todaySession;if(!s||s.date!==new Date().toISOString().slice(0,10)||s.status!=='active')buildTodaySession();resumeTodaySession()}
function resumeTodaySession(){
 const s=state.todaySession;if(!s||s.status!=='active'){todayView(ensureContent());return}
 if(s.step==='flash'){const id=s.flashIds?.[s.flashIndex];if(id){activeCard=id;revealed=false;showTab('flash');return}s.step='lesson'}
 if(s.step==='lesson'){const l=lessons().find(x=>x.id===s.lessonId);if(l){lessonView(ensureContent(),l.id);return}s.step='practice'}
 if(s.step==='practice'){beginTodayPractice();return}
 if(s.step==='done'){s.status='completed';save();todayView(ensureContent())}
}
function beginTodayPractice(){
 const s=state.todaySession;if(!s)return;
 const selected=(Array.isArray(s.questionItems)&&s.questionItems.length?s.questionItems:(s.questionIds||[]).map(id=>questions().find(q=>q.id===id)).filter(Boolean).map(q=>academy()?.randomizeQuestion?.(q)||q)).filter(q=>q&&q.answer!==null&&q.answer!==undefined&&Number.isInteger(Number(q.answer))&&Number(q.answer)>=0&&Number(q.answer)<(q.options||[]).length&&String(q.explanation||'').trim());
 if(!selected.length){s.status='completed';save();todayView(ensureContent());return}
 practice={lessonId:s.lessonId||'today',items:selected,answers:{...(s.answers||{})},index:Math.min(Number(s.questionIndex||0),selected.length-1),finished:false,today:true};practiceView();
}
function todayView(c){
 const s=state.todaySession,active=s?.date===new Date().toISOString().slice(0,10)&&s.status==='active',minutes=Math.max(20,Math.min(480,Number(academy()?.getSyncPayload?.()?.settings?.dailyMinutes)||90)),due=flashcards().filter(x=>isInFocus(x)&&(!state.cards[x.id]||Number(state.cards[x.id].dueAt||0)<=Date.now())).length,lesson=chooseTodayLesson(),qCount=questions().filter(q=>isInFocus(q)&&q.reviewStatus!=='pending_review').length,days=targetDays(),target=state.focusContest||generalContent().target||focusContent().target,quota=dailyTargets(minutes);
 c.innerHTML='<section class="gga6-today-hero"><span class="gga3-kicker">SUA SESSÃO DE ESTUDO</span><h2>Estudar hoje</h2><p>Uma sessão montada a partir do tempo disponível, revisões vencidas e assuntos com menor aproveitamento.</p><div class="gga6-focus-name"><b>'+esc(target?.name||'Concursos — Base Geral Multidisciplinar')+'</b><span>'+(days===null?'Data da prova não definida':days<0?'Data informada já passou':days===0?'Prova hoje':'Faltam '+days+' dias para a prova')+'</span></div></section><div class="gga6-today-settings"><label>Tempo de estudo<select id="gga6Minutes">'+[30,60,90,120,180].map(x=>'<option value="'+x+'" '+(minutes===x?'selected':'')+'>'+x+' minutos</option>').join('')+'</select></label><button type="button" data-gga6-save-minutes>Salvar tempo diário</button></div><div class="gga6-today-grid"><article><small>REVISÕES</small><b>'+(active?s.flashIds.length:Math.min(due,quota.cards))+'</b><span>Flashcards vencidos ou novos</span></article><article><small>AULA</small><b>'+(active?(s.lessonId?'1':'0'):(lesson?'1':'0'))+'</b><span>'+(active?esc(lessons().find(x=>x.id===s.lessonId)?.title||'Aula'):esc(lesson?.title||'Sem aula disponível'))+'</span></article><article><small>QUESTÕES</small><b>'+(active?s.questionIds.length:Math.min(qCount,quota.questions))+'</b><span>Questões do foco atual</span></article></div>'+(active?'<div class="gga6-active-session"><b>Sessão em andamento</b><p>Etapa: '+esc(s.step)+' • '+(s.flashIndex||0)+' revisões concluídas • '+(s.questionIndex||0)+' questões percorridas.</p><button type="button" class="gga3-primary" data-gga6-start-today>Continuar sessão</button> <button type="button" data-gga6-reset-today>Recomeçar sessão</button></div>':'<div class="gga6-active-session"><p>Plano sugerido: '+(minutes<=30?'5 revisões, 1 aula e 5 questões':minutes<=60?'10 revisões, 1 aula e 15 questões':minutes<=90?'15 revisões, 1 aula e 25 questões':minutes<=120?'20 revisões, 1 aula e 35 questões':'25 revisões, 1 aula e 45 questões')+'. A sessão se ajusta ao tempo e ao banco disponível.</p><button type="button" class="gga3-primary" data-gga6-start-today>Montar e começar sessão de hoje</button></div>')+'<div class="gga6-today-links"><button type="button" data-gga6-tab="learn">Abrir trilhas</button><button type="button" data-gga6-tab="practice">Ir para prática</button><button type="button" data-gga6-tab="progress">Ver progresso</button></div>';
}
function practiceHubView(c){
 const pool=questions().filter(q=>isInFocus(q)&&q.reviewStatus!=='pending_review'),target=state.focusContest||generalContent().target||focusContent().target;
 c.innerHTML='<section class="gga5-intro"><span class="gga3-kicker">TREINO E SIMULADOS</span><h2>Praticar</h2><p>Questões priorizadas para o foco atual. Importações precisam ser revisadas antes de aparecerem nos simulados.</p><b>'+esc(target?.name||'Concursos — Base Geral Multidisciplinar')+'</b><p>'+pool.length+' questões disponíveis neste foco; meta inicial: '+questionGoal()+'.</p></section><div class="gga6-practice-grid"><article><h3>Simulado de prova</h3><p>Tempo total, mapa, marcação para rever, penalidade configurável e retomada automática.</p><button type="button" class="gga3-primary" data-gga6-open-sim>Configurar simulado</button></article><article><h3>Praticar por aula</h3><p>Questões comentadas vinculadas ao conteúdo. Erros entram no caderno.</p><button type="button" data-gga6-tab="learn">Escolher aula</button></article><article><h3>Caderno de erros</h3><p>Revisite questões erradas em simulados e práticas.</p><button type="button" data-gga6-open-errors>Revisar erros</button></article><article><h3>Questões marcadas</h3><p>Retome questões marcadas para rever durante uma prova.</p><button type="button" data-gga6-bookmarks>Ver questões marcadas ('+Object.values(academy()?.getLearningData?.()?.bookmarks||{}).filter(Boolean).length+')</button></article></div>';
}
function progressView(c){
 const done=lessons().filter(l=>state.lessonDone[l.id]).length,cardCount=flashcards().length,due=flashcards().filter(x=>!state.cards[x.id]||Number(state.cards[x.id].dueAt||0)<=Date.now()).length,payload=academy()?.getSyncPayload?.()||{},attempts=payload.attempts||[],target=state.focusContest||defaultFocus(),days=targetDays(),topics=lessons().length+state.customSyllabus.length,covered=lessons().filter(l=>state.syllabusDone[l.id]).length+state.customSyllabus.filter(x=>state.syllabusDone[x.id]).length,weights=(target?.subjects||[]),weightInputs=weights.map((x,i)=>'<label class="gga6-weight-row"><span>'+esc(x.name)+'</span><input type="number" min="0" max="100" data-gga6-weight="'+i+'" value="'+Number(x.weight||0)+'"><small>%</small></label>').join(''),profileOptions=Object.entries(advancedContent().profiles||{}).map(([id,p])=>'<option value="'+esc(id)+'" '+((target.profileId||'general')===id?'selected':'')+'>'+esc(p.name)+'</option>').join('')+'<option value="custom" '+(target.profileId==='custom'?'selected':'')+'>Personalizado</option>';
 c.innerHTML='<section class="gga5-intro"><span class="gga3-kicker">SEU DESEMPENHO</span><h2>Progresso</h2><p>Seu histórico, revisão espaçada e edital ficam na mesma base da Academia.</p></section><div class="gga6-progress-cards"><article><small>AULAS CONCLUÍDAS</small><b>'+done+'/'+lessons().length+'</b></article><article><small>FLASHCARDS PENDENTES</small><b>'+due+'/'+cardCount+'</b></article><article><small>SIMULADOS/PRÁTICAS</small><b>'+attempts.length+'</b></article><article><small>EDITAL COBERTO</small><b>'+(topics?Math.round(covered/topics*100):0)+'%</b></article></div><section class="gga6-focus-editor"><span class="gga3-kicker">TRILHA POR PERFIL</span><h3>Área de preparação</h3><label>Escolha uma trilha<select id="gga8Profile">'+profileOptions+'</select></label><p>Alterne entre OAB/Direito, TI, Contabilidade, Saúde e base geral. As disciplinas e os pesos serão ajustados automaticamente.</p><span class="gga3-kicker">OBJETIVO ATUAL</span><h3>Concurso-alvo</h3><label>Nome do concurso ou cargo<input id="gga6TargetName" maxlength="120" value="'+esc(target?.name||'Concursos — Base Geral Multidisciplinar')+'"></label><label>Data da prova<input id="gga6ExamDate" type="date" value="'+esc(target?.examDate||'')+'"></label><p class="gga3-muted">'+(days===null?'Informe a data quando houver edital definido.':days<0?'Data informada já passou.':days===0?'Prova prevista para hoje.':'Contagem atual: '+days+' dias.')+'</p><h4>Peso das disciplinas</h4>'+weightInputs+'<button type="button" class="gga3-primary" data-gga6-save-focus>Salvar concurso e pesos</button><small>As novas trilhas e questões são autorais e organizadas por área. Ajuste os pesos conforme o edital vigente; cadernos oficiais da OAB ficam na aba Provas oficiais OAB.</small></section><section class="gga6-progress-tools"><h3>Ferramentas</h3><button type="button" data-gga3-tab="errors">Caderno de erros</button><button type="button" data-gga3-tab="history">Histórico</button><button type="button" data-gga3-tab="plan">Plano semanal</button><button type="button" data-gga5-tab="syllabus">Edital verticalizado</button><button type="button" data-gga3-tab="bank">Banco e importação</button></section><section class="gga6-cloud-state"><b>Sincronização</b><p id="gga6CloudStatus">'+(firebase()?.getUser?.()?.uid?'Conta conectada; sincronização ativada.':'Progresso local. Entre na conta Game Guess para sincronizar entre dispositivos.')+'</p><button type="button" data-gga6-sync>Sincronizar agora</button><button type="button" id="g3export">Exportar backup completo</button></section>';
}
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
 const qs=questions().filter(q=>q.reviewStatus!=='pending_review'&&q.answer!==null&&q.answer!==undefined&&Number.isInteger(Number(q.answer))&&Number(q.answer)>=0&&Number(q.answer)<(q.options||[]).length&&String(q.explanation||'').trim()&&q.subject===l.subject&&(q.topic===l.topic||q.topic.includes(l.topic)||l.topic.includes(q.topic)));
 if(!qs.length){const c=ensureContent();c.insertAdjacentHTML('beforeend','<p class="gga5-note">Ainda não há questão vinculada diretamente a este tópico. A aula continua disponível para estudo.</p>');return}
 const items=qs.map(q=>academy()?.randomizeQuestion?.(q)||q);
 practice={lessonId:id,items,answers:{},index:0,finished:false,today:false};practiceView();
}function practiceView(){
 const c=ensureContent(),p=practice;if(!p)return;
 if(p.finished){
  const correct=p.items.filter(q=>p.answers[q.id]===q.answer).length;
  state.sessions.push({id:'session-'+Date.now(),date:Date.now(),lessonId:p.lessonId,correct,total:p.items.length,kind:p.today?'Estudar hoje':'Prática por aula'});state.sessions=state.sessions.slice(-300);
  if(p.today&&state.todaySession){state.todaySession.status='completed';state.todaySession.step='done';state.todaySession.completedAt=Date.now()}
  save();
  c.innerHTML='<section class="gga5-intro"><span class="gga3-kicker">PRÁTICA CONCLUÍDA</span><h2>'+correct+' de '+p.items.length+' acertos</h2><p>'+Math.round(correct/Math.max(1,p.items.length)*100)+'% de aproveitamento. Os erros foram enviados ao caderno de erros.</p><button type="button" class="gga5-primary" data-gga5-backlesson="'+esc(p.lessonId)+'">Voltar à aula</button> <button type="button" data-gga5-practice="'+esc(p.lessonId)+'">Refazer prática</button> <button type="button" data-gga6-tab="today">Voltar a Hoje</button></section>';return;
 }
 const q=p.items[p.index],selected=p.answers[q.id],answered=selected!==undefined;
 c.innerHTML='<button type="button" class="gga5-back" data-gga5-backlesson="'+esc(p.lessonId)+'">← Voltar à aula</button><section class="gga5-practice-head"><span>'+(p.today?'SESSÃO ESTUDAR HOJE':'PRÁTICA POR ASSUNTO')+'</span><b>Questão '+(p.index+1)+' de '+p.items.length+'</b><div class="gga5-progress"><span style="width:'+((p.index+1)/p.items.length*100)+'%"></span></div></section><article class="gga5-practice-card"><small>'+esc(q.subject)+' • '+esc(q.topic)+' • '+esc(q.level)+'</small><button type="button" class="gga6-report-inline" data-gga5-report="'+esc(q.id)+'">Reportar problema nesta questão</button><h3>'+esc(q.question)+'</h3><div class="gga5-answer-list">'+q.options.map((o,i)=>'<button type="button" data-gga5-answer="'+i+'" class="'+(answered?(i===q.answer?'right':i===selected?'wrong':''): '')+'" '+(answered?'disabled':'')+'><b>'+String.fromCharCode(65+i)+'</b><span>'+esc(o)+'</span></button>').join('')+'</div>'+(answered?'<section class="gga5-feedback '+(selected===q.answer?'right':'wrong')+'"><b>'+(selected===q.answer?'Resposta correta':'Resposta incorreta')+'</b><p>'+esc(q.explanation)+'</p><details><summary>Entender cada alternativa</summary><ul>'+(q.optionExplanations||[]).map((x,i)=>'<li><b>'+String.fromCharCode(65+i)+'.</b> '+esc(x)+'</li>').join('')+'</ul></details></section>':'<p class="gga5-note">Escolha uma alternativa para receber a correção comentada.</p>')+'<div class="gga5-practice-actions"><button type="button" data-gga5-practice-prev '+(!p.index?'disabled':'')+'>Anterior</button><button type="button" class="gga5-primary" data-gga5-practice-next '+(!answered?'disabled':'')+'>'+(p.index===p.items.length-1?'Concluir':'Próxima')+'</button></div></article>';
}function allCards(){return flashcards().sort((a,b)=>{const da=Number(state.cards[a.id]?.dueAt||0),db=Number(state.cards[b.id]?.dueAt||0);return da-db})}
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
 const session=state.todaySession;
 if(session?.status==='active'&&session.step==='flash'){
  session.flashIndex=Number(session.flashIndex||0)+1;session.updatedAt=now;save();
  const next=session.flashIds?.[session.flashIndex];
  if(next){activeCard=next;flashView(ensureContent());return}
  session.step=session.lessonId?'lesson':'practice';save();resumeTodaySession();return;
 }
 const cards=allCards(),next=cards.find(c=>!state.cards[c.id]||Number(state.cards[c.id].dueAt||0)<=now);
 activeCard=next?.id||cards[0]?.id||null;flashView(ensureContent());
}function syllabusView(c){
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
 api.open=function(...args){const result=original.apply(this,args);load();mountTabs();addDashboardObserver();currentTab='today';showTab('today');return result};
 api.__gga5Patched=true;
 if(document.querySelector('#academyScreen.active')){load();mountTabs();addDashboardObserver()}
}
function bookmarksView(c){
 const map=academy()?.getLearningData?.()?.bookmarks||{},qs=questions(),marked=Object.keys(map).filter(id=>map[id]).map(id=>qs.find(q=>q.id===id)).filter(Boolean);
 c.innerHTML='<section class="gga5-intro"><span class="gga3-kicker">REVISÃO DA PROVA</span><h2>Questões marcadas</h2><p>Questões que você marcou durante os simulados para voltar depois.</p></section>'+ (marked.length?marked.map(q=>'<article class="gga4-question"><div><span class="gga3-tag">'+esc(q.subject)+' • '+esc(q.topic)+'</span><h3>'+esc(q.question)+'</h3><small>'+esc(q.source||'Questão do banco')+'</small></div><div class="gga4-actions"><button data-gga6-unbookmark="'+esc(q.id)+'">Retirar marcação</button></div></article>').join(''):'<div class="gga4-empty">Nenhuma questão marcada.</div>');
}
document.addEventListener('click',e=>{
 const primary=e.target.closest('[data-gga6-tab]');
 if(primary){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();showTab(primary.dataset.gga6Tab);return}
 const t=e.target.closest('[data-gga5-tab]');
 if(t){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();showTab(t.dataset.gga5Tab);return}
 const legacyTab=e.target.closest('[data-gga3-tab]');if(legacyTab){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();academy()?.show?.(legacyTab.dataset.gga3Tab);return}
 const open=e.target.closest('[data-gga5-open]');if(open){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();lessonView(ensureContent(),open.dataset.gga5Open);return}
 const back=e.target.closest('[data-gga5-back]');if(back){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();showTab(back.dataset.gga5Back);return}
 const backLesson=e.target.closest('[data-gga5-backlesson]');if(backLesson){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();lessonView(ensureContent(),backLesson.dataset.gga5Backlesson);return}
 const practiceBtn=e.target.closest('[data-gga5-practice]');if(practiceBtn){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();beginPractice(practiceBtn.dataset.gga5Practice);return}
 const done=e.target.closest('[data-gga5-done]');
 if(done){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();const id=done.dataset.gga5Done;state.lessonDone[id]=!state.lessonDone[id];save();if(state.todaySession?.status==='active'&&state.todaySession.step==='lesson'&&state.todaySession.lessonId===id&&state.lessonDone[id]){state.todaySession.step='practice';save();resumeTodaySession()}else lessonView(ensureContent(),id);return}
 const report=e.target.closest('[data-gga5-report]');if(report&&practice){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();const q=practice.items[practice.index],reason=prompt('Qual é o problema?\\n1 - Gabarito incorreto\\n2 - Enunciado ambíguo\\n3 - Alternativa incorreta\\n4 - Assunto fora do edital\\n5 - Outro','1');if(reason!==null){academy()?.reportQuestionIssue?.(q,reason);alert('Relato registrado para revisão.')}return}
 const ans=e.target.closest('[data-gga5-answer]');
 if(ans&&practice){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();const q=practice.items[practice.index],selected=Number(ans.dataset.gga5Answer);practice.answers[q.id]=selected;academy()?.recordPracticeAttempt?.(q,selected,{lessonId:practice.lessonId,reviewMode:false});if(practice.today&&state.todaySession){state.todaySession.answers=practice.answers;state.todaySession.updatedAt=Date.now();save()}practiceView();return}
 if(e.target.closest('[data-gga5-practice-next]')&&practice){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();if(practice.index<practice.items.length-1)practice.index++;else practice.finished=true;if(practice.today&&state.todaySession){state.todaySession.questionIndex=practice.index;state.todaySession.answers=practice.answers;state.todaySession.updatedAt=Date.now();save()}practiceView();return}
 if(e.target.closest('[data-gga5-practice-prev]')&&practice){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();practice.index=Math.max(0,practice.index-1);if(practice.today&&state.todaySession){state.todaySession.questionIndex=practice.index;save()}practiceView();return}
 const card=e.target.closest('[data-gga5-card]');if(card){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();activeCard=card.dataset.gga5Card;revealed=false;flashView(ensureContent());return}
 if(e.target.closest('[data-gga5-reveal]')){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();revealed=true;flashView(ensureContent());return}
 const rate=e.target.closest('[data-gga5-rate]');if(rate){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();rateCard(rate.dataset.gga5Rate);return}
 if(e.target.closest('[data-gga5-addtopics]')){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();addTopics();return}
 if(e.target.closest('[data-gga6-start-today]')){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();startTodaySession();return}
 if(e.target.closest('[data-gga6-reset-today]')){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();state.todaySession=null;save();startTodaySession();return}
 if(e.target.closest('[data-gga6-save-minutes]')){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();academy()?.setSettings?.({dailyMinutes:Number($('gga6Minutes')?.value)||90});todayView(ensureContent());return}
 if(e.target.closest('[data-gga6-save-focus]')){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();const previous=state.focusContest||defaultFocus(),selected=$('gga8Profile')?.value||previous.profileId||'general',profiles=advancedContent().profiles||{};if(selected!==(previous.profileId||'general')){const chosen=profiles[selected];state.focusContest=selected==='custom'?{...previous,profileId:'custom',updatedAt:Date.now()}:chosen?{...chosen,profileId:selected,examDate:previous.examDate||'',updatedAt:Date.now()}:previous;state.targetUpdatedAt=Date.now();save();progressView(ensureContent());return}
 const target={...previous};target.name=String($('gga6TargetName')?.value||target.name||'').trim();target.examDate=$('gga6ExamDate')?.value||'';target.subjects=(target.subjects||[]).map((x,i)=>({...x,weight:Math.max(0,Math.min(100,Number(document.querySelector('[data-gga6-weight="'+i+'"]')?.value)||0))}));target.profileId=selected;target.updatedAt=Date.now();state.focusContest=target;state.targetUpdatedAt=target.updatedAt;save();progressView(ensureContent());return}
 if(e.target.closest('[data-gga6-open-sim]')){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();academy()?.show?.('sim');return}
 if(e.target.closest('[data-gga6-open-errors]')){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();academy()?.show?.('errors');return}
 if(e.target.closest('[data-gga6-bookmarks]')){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();bookmarksView(ensureContent());return}
 const unmark=e.target.closest('[data-gga6-unbookmark]');if(unmark){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();const data=academy()?.getLearningData?.()||{};data.bookmarks=data.bookmarks||{};data.bookmarks[unmark.dataset.gga6Unbookmark]=false;academy()?.setLearningData?.(data);Object.assign(state,mergeProgress(state,data));bookmarksView(ensureContent());return}
 if(e.target.closest('[data-gga6-sync]')){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();syncCloudNow().then(()=>{const node=$('gga6CloudStatus');if(node)node.textContent='Sincronização concluída.'}).catch(err=>{const node=$('gga6CloudStatus');if(node)node.textContent='Não foi possível sincronizar: '+err.message});return}
},true);
document.addEventListener('change',e=>{const check=e.target.closest('[data-gga5-syllabus]');if(!check)return;state.syllabusDone[check.dataset.gga5Syllabus]=check.checked;save();const row=check.closest('.gga5-check');row?.classList.toggle('done',check.checked);const label=row?.querySelector('em');if(label)label.textContent=check.checked?'Concluído':'Pendente'});
function boot(){load();patchOpen();attachCloudSync();window.addEventListener('gameguess:authchange',e=>{if(e.detail?.user)attachCloudSync();else detachCloudSync()});window.addEventListener('gameguess:academychange',scheduleCloudSync);if(!window.GameGuessAcademyV3)window.addEventListener('load',()=>{patchOpen();attachCloudSync()},{once:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
window.GameGuessAcademyV5={version:'6.0.0',getProgress:()=>({lessonsCompleted:Object.values(state.lessonDone).filter(Boolean).length,lessonsTotal:lessons().length,flashcardsDue:flashcards().filter(c=>!state.cards[c.id]||Number(state.cards[c.id].dueAt||0)<=Date.now()).length,syllabusDone:Object.values(state.syllabusDone).filter(Boolean).length,focusContest:state.focusContest?.name||'',cloudReady:Boolean(firebase()?.ready?.()&&firebase()?.getUser?.()?.uid)})};
})();