(() => {
  'use strict';
  const $=id=>document.getElementById(id), CORE=()=>window.GameGuessCore, BANK=()=>window.GameGuessQuizBank;
  const PROFILE_KEY='gameGuessArcadeV4';
  const DIFF={easy:{label:'Fácil',icon:'🌱',seconds:25,mult:.9},normal:{label:'Normal',icon:'🎯',seconds:20,mult:1},hard:{label:'Difícil',icon:'🔥',seconds:15,mult:1.25},insane:{label:'Insano',icon:'💀',seconds:12,mult:1.55}};
  const MODES={classic:{label:'Clássico',icon:'🏁',description:'Tempo e pontuação equilibrados'},practice:{label:'Treino',icon:'📘',description:'Sem tempo ou ranking, aprenda no seu ritmo'},blitz:{label:'Blitz',icon:'⚡',description:'12 segundos por pergunta'}};
  let config={category:'random',difficulty:'normal',count:10,mode:'classic'};
  let state=null,timer=null,loading=false,retryQuestions=null;
  function readProfile(){try{return CORE()?.getProfile?.()||JSON.parse(localStorage.getItem(PROFILE_KEY)||'{}')}catch{return {}}}
  function saveProfile(p){CORE()?.replaceProfile?.(p);CORE()?.saveProfile?.();window.GameGuessFirebase?.syncLocalProfile?.(p);}
  function show(id){CORE()?.showScreen?.(id)}
  function meta(cat){return cat==='random'?{icon:'🎲',title:'Aleatório'}:(BANK()?.categories?.[cat]||{icon:'🧠',title:cat})}
  function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function renderSetup(){
    const cats=$('quizCategoryChoices'),diffs=$('quizDifficultyChoices');
    if(cats){cats.innerHTML=`<button class="quiz-choice${config.category==='random'?' active':''}" data-quiz-category="random"><span>🎲</span><b>Aleatório</b><small>Mistura todas</small></button>`+Object.entries(BANK()?.categories||{}).map(([k,v])=>`<button class="quiz-choice${config.category===k?' active':''}" data-quiz-category="${k}"><span>${v.icon}</span><b>${esc(v.title)}</b><small>Categoria</small></button>`).join('');}
    if(diffs){diffs.innerHTML=Object.entries(DIFF).map(([k,v])=>`<button class="quiz-choice${config.difficulty===k?' active':''}" data-quiz-difficulty="${k}"><span>${v.icon}</span><b>${v.label}</b><small>${v.seconds}s por pergunta</small></button>`).join('');}
    let modeHost=$('quizModeChoices');
    if(!modeHost){
      const countCard=$('quizQuestionCount')?.closest('.setup-card');
      if(countCard){const card=document.createElement('div');card.className='setup-card ggv24-mode-setup';card.innerHTML='<div class="setup-card-title"><span>🎮 Estilo da partida</span><small>Escolha seu ritmo</small></div><div class="quiz-choice-grid ggv24-mode-grid" id="quizModeChoices"></div>';countCard.parentNode.insertBefore(card,countCard);modeHost=card.querySelector('#quizModeChoices');}
    }
    if(modeHost){modeHost.innerHTML=Object.entries(MODES).map(([k,v])=>`<button type="button" class="quiz-choice ggv24-mode-choice${config.mode===k?' active':''}" data-quiz-mode="${k}"><span>${v.icon}</span><b>${v.label}</b><small>${v.description}</small></button>`).join('');}
    if($('quizQuestionCount')){
      const sel=$('quizQuestionCount');
      const values=[5,10,15,20];
      if(!values.includes(config.count))config.count=config.category==='random'?10:10;
      sel.innerHTML=values.map(v=>`<option value="${v}">${v} perguntas</option>`).join('');
      sel.value=String(config.count);
    }
    updateSetupSummary();
  }
  function updateSetupSummary(){const c=meta(config.category),d=DIFF[config.difficulty],m=MODES[config.mode]||MODES.classic,available=BANK()?.questions?.filter?.(q=>config.category==='random'||q.category===config.category).length||0;if($('quizSetupSummary'))$('quizSetupSummary').innerHTML=`<div><span>Categoria</span><b>${c.icon} ${esc(c.title)}</b></div><div><span>Dificuldade</span><b>${d.icon} ${d.label}</b></div><div><span>Formato</span><b>${m.icon} ${m.label}</b></div><div><span>Perguntas</span><b>${config.count}</b></div><div><span>Banco local</span><b>${available} disponíveis + gerador online</b></div><div><span>Tempo</span><b>${config.mode==='practice'?'Sem limite':config.mode==='blitz'?'12s por pergunta':d.seconds+'s por pergunta'}</b></div>`;}
  function openSetup(){if(!BANK())return CORE()?.toast?.('Quiz ainda carregando','Tente novamente em um instante.');try{const saved=localStorage.getItem('ggQuizSuggestedDifficulty');if(saved&&DIFF[saved])config.difficulty=saved;}catch{}renderSetup();show('quizSetupScreen');}
  async function start(){
    if(loading)return;const bank=BANK();if(!bank)return CORE()?.toast?.('Quiz ainda carregando','Tente novamente em um instante.');
    loading=true;const btn=$('quizStartButton'),again=$('quizResultAgain');
    if(btn){btn.disabled=true;btn.dataset.old=btn.textContent;btn.textContent='BUSCANDO PERGUNTAS NOVAS...';}
    if(again){again.disabled=true;}
    try{
      const replayingMistakes=Array.isArray(retryQuestions)&&retryQuestions.length>0;
      const questions=replayingMistakes?retryQuestions.splice(0):bank.fetchQuestions?await bank.fetchQuestions({category:config.category,count:config.count,difficulty:config.difficulty}):bank.getQuestions({category:config.category,count:config.count});
      if(!Array.isArray(questions)||questions.length<(replayingMistakes?1:5))throw new Error('Não consegui preparar perguntas suficientes agora.');
      state={questions,index:0,score:0,correct:0,wrong:0,streak:0,bestStreak:0,answered:false,finished:false,history:[],startedAt:Date.now(),deadline:0};
      show('quizGameScreen');loadQuestion();
    }catch(e){CORE()?.toast?.('Quiz indisponível',e.message||'Tente novamente.','error');}
    finally{loading=false;if(btn){btn.disabled=false;btn.textContent=btn.dataset.old||'COMEÇAR QUIZ ▶';}if(again)again.disabled=false;}
  }
  function clearTimer(){if(timer){clearInterval(timer);timer=null}}
  function current(){return state?.questions?.[state.index]}
  function ensureQuizEnhancements(){
    const stage=document.querySelector('#quizGameScreen .quiz-stage');
    if(stage&&!$('quizV24Progress')){const progress=document.createElement('div');progress.id='quizV24Progress';progress.className='ggv24-quiz-progress';progress.innerHTML='<div class="ggv24-progress-copy"><span id="quizV24ProgressText">Preparando rodada</span><strong id="quizV24ProgressPercent">0%</strong></div><div class="ggv24-progress-track"><i id="quizV24ProgressFill"></i></div><div class="ggv24-timer-track"><i id="quizV24TimerFill"></i></div>';stage.insertBefore(progress,stage.firstChild);}
    const game=document.getElementById('quizGameScreen');if(game)game.classList.add('ggv24-quiz-screen');
  }
  function updateProgress(){if(!state)return;const total=state.questions.length,done=state.index,pct=Math.round(done/total*100);if($('quizV24ProgressText'))$('quizV24ProgressText').textContent=`Pergunta ${Math.min(done+1,total)} de ${total}`;if($('quizV24ProgressPercent'))$('quizV24ProgressPercent').textContent=`${pct}% concluído`;if($('quizV24ProgressFill'))$('quizV24ProgressFill').style.width=`${pct}%`;}
  function questionSeconds(){return config.mode==='practice'?0:config.mode==='blitz'?12:(DIFF[config.difficulty]?.seconds||20);}
  function loadQuestion(){
    clearTimer();if(!state||state.index>=state.questions.length)return finish();
    state.answered=false;const q=current(),m=meta(q.category);
    updateProgress();
    if($('quizRound'))$('quizRound').textContent=`${state.index+1} / ${state.questions.length}`;
    if($('quizScore'))$('quizScore').textContent=state.score;
    if($('quizStreak'))$('quizStreak').textContent=`🔥 ${state.streak}`;
    if($('quizCategoryBadge'))$('quizCategoryBadge').textContent=`${m.icon} ${m.title}`;
    if($('quizQuestion'))$('quizQuestion').textContent=q.question;
    const opts=$('quizOptions');if(opts){opts.innerHTML=q.options.map((o,i)=>`<button type="button" class="quiz-option" data-answer="${esc(o)}" aria-label="Alternativa ${String.fromCharCode(65+i)}: ${esc(o)}"><span>${String.fromCharCode(65+i)}</span><b>${esc(o)}</b></button>`).join('');}
    if($('quizFeedback')){$('quizFeedback').setAttribute('role','status');$('quizFeedback').className='quiz-feedback';$('quizFeedback').textContent=config.mode==='practice'?'Modo treino: responda no seu ritmo.':'Escolha uma alternativa antes que o tempo acabe.';}
    const seconds=questionSeconds();state.deadline=seconds?Date.now()+seconds*1000:0;
    if($('quizTimer'))$('quizTimer').textContent=seconds?`⏱️ ${seconds}`:'∞ Treino';
    if($('quizV24TimerFill')){$('quizV24TimerFill').style.width='100%';$('quizV24TimerFill').parentElement.hidden=!seconds;}
    if(seconds){updateClock();timer=setInterval(updateClock,200);}
  }
  function updateClock(){if(!state||!state.deadline)return;const total=questionSeconds(),left=Math.max(0,Math.ceil((state.deadline-Date.now())/1000)),pct=total?Math.max(0,left/total*100):100;if($('quizTimer'))$('quizTimer').textContent=`⏱️ ${left}`;if($('quizV24TimerFill'))$('quizV24TimerFill').style.width=`${pct}%`;const game=$('quizGameScreen');game?.classList.toggle('ggv24-time-critical',left<=5);if(left<=0&&!state.answered)answer(null,true);}
  function points(left){
    if(config.mode==='practice')return 0;
    const scoreConfig={timeLeft:left,streak:state.streak,formula:'accuracyBased'};
    const pts=window.GameGuessScoring?.calculateScore?.('quiz',scoreConfig);
    return pts||Math.max(100,Math.round((350+left*18+state.streak*25)*(DIFF[config.difficulty]?.mult||1)));
  }
  function answer(raw,timeout=false){
    if(!state||state.answered)return;state.answered=true;clearTimer();const q=current(),seconds=questionSeconds(),left=seconds?Math.max(0,Math.ceil((state.deadline-Date.now())/1000)):0,correct=raw===q.correct;
    state.history.push({id:q.id||'',category:q.category||config.category,question:q.question,selected:raw,correctAnswer:q.correct,isCorrect:correct,timedOut:Boolean(timeout),source:q.source||'',explanation:q.explanation||q.explicacao||''});
    document.querySelectorAll('#quizOptions .quiz-option').forEach(b=>{b.disabled=true;const val=b.dataset.answer;const isCorrect=val===q.correct,isWrong=Boolean(raw&&val===raw&&!isCorrect);if(isCorrect)b.classList.add('correct');else if(isWrong)b.classList.add('wrong');const mark=document.createElement('span');mark.className='ggv36-option-mark';mark.setAttribute('aria-hidden','true');mark.textContent=isCorrect?'✓':isWrong?'✗':'';if(mark.textContent)b.appendChild(mark);});
    let earned=0;if(correct){earned=points(left);state.score+=earned;state.correct++;state.streak++;state.bestStreak=Math.max(state.bestStreak,state.streak);CORE()?.playSound?.('win');}
    else{state.wrong++;state.streak=0;CORE()?.playSound?.('error');}
    if($('quizScore'))$('quizScore').textContent=state.score;if($('quizStreak'))$('quizStreak').textContent=`🔥 ${state.streak}`;
    const source=q.source?`<span class="ggv24-answer-source">Fonte: ${esc(q.source)}</span>`:'';
    const explanation=q.explanation||q.explicacao||`Resposta correta: ${q.correct}. Tema: ${meta(q.category).title}.`;
    if($('quizFeedback')){$('quizFeedback').className=`quiz-feedback ${correct?'success':'error'} ggv24-feedback`; $('quizFeedback').innerHTML=`<div class="ggv24-feedback-heading">${correct?`<strong>✓ Acertou! +${earned} pontos</strong>`:timeout?'<strong>⌛ Tempo esgotado</strong>':'<strong>✕ Não foi dessa vez</strong>'}</div><p>${correct?'Boa!':`A resposta certa é <b>${esc(q.correct)}</b>.`} ${esc(explanation)}</p>${source}<button type="button" class="primary-btn ggv24-next-question" data-quiz-next>${state.index+1>=state.questions.length?'VER RESULTADO':'PRÓXIMA PERGUNTA →'}</button>`;}
    $('quizGameScreen')?.classList.remove('ggv24-time-critical');
    CORE()?.announce?.(correct?`Resposta correta. Você ganhou ${earned} pontos.`:timeout?`Tempo esgotado. A resposta correta era ${q.correct}.`:`Resposta incorreta. A resposta correta era ${q.correct}.`);
  }
  function advanceQuestion(){if(!state||!state.answered)return;state.index++;loadQuestion();}
  function saveQuizHistory(){
    if(!state)return;const key='ggV24QuizHistory';let history=[];try{history=JSON.parse(localStorage.getItem(key)||'[]');if(!Array.isArray(history))history=[];}catch{history=[];}
    const accuracy=Math.round(state.correct/state.questions.length*100),entry={date:new Date().toISOString(),category:config.category,difficulty:config.difficulty,mode:config.mode,score:state.score,correct:state.correct,total:state.questions.length,accuracy,bestStreak:state.bestStreak,review:state.history.slice(0,30)};
    history.unshift(entry);try{localStorage.setItem(key,JSON.stringify(history.slice(0,25)));}catch{}
    let stats={};try{stats=JSON.parse(localStorage.getItem('ggV24QuizStats')||'{}');if(!stats||typeof stats!=='object')stats={};}catch{stats={};}
    const catKey=config.category||'random',prev=stats[catKey]||{played:0,correct:0,questions:0,bestScore:0,bestAccuracy:0};
    stats[catKey]={played:prev.played+1,correct:prev.correct+state.correct,questions:prev.questions+state.questions.length,bestScore:Math.max(prev.bestScore,state.score),bestAccuracy:Math.max(prev.bestAccuracy,accuracy),lastPlayed:entry.date};
    try{localStorage.setItem('ggV24QuizStats',JSON.stringify(stats));}catch{}
    return entry;
  }
  function renderReview(){
    const stats=$('quizResultStats');if(!stats||!state)return;
    if(stats.nextElementSibling?.classList.contains('ggv24-review'))stats.nextElementSibling.remove();
    const missed=state.history.filter(x=>!x.isCorrect);
    const rows=state.history.map((x,i)=>`<article class="ggv24-review-row ${x.isCorrect?'is-correct':'is-wrong'}"><span class="ggv24-review-index">${String(i+1).padStart(2,'0')}</span><div><b>${esc(x.question)}</b><small>Sua resposta: ${esc(x.selected||'Não respondeu')}</small>${x.isCorrect?'':`<small class="ggv24-review-correct">Correta: ${esc(x.correctAnswer)}</small>`}</div><strong>${x.isCorrect?'✓':'×'}</strong></article>`).join('');
    const wrap=document.createElement('details');wrap.className='ggv24-review';wrap.innerHTML=`<summary>Revisar respostas <span>${missed.length} erro(s) • ${state.history.length} questões</span></summary><div class="ggv24-review-list">${rows}</div>${missed.length?'<button type="button" class="primary-btn ggv24-retry-wrong" data-quiz-retry-wrong>JOGAR SÓ AS QUE ERREI</button>':''}`;stats.insertAdjacentElement('afterend',wrap);
  }
  function finish(){
    clearTimer();if(!state||state.finished)return;state.finished=true;const p=readProfile(),won=config.mode!=='practice'&&state.correct>=Math.ceil(state.questions.length*.6),cat=meta(config.category);
    p.gamesPlayed=Number(p.gamesPlayed||0)+1;if(won)p.gamesWon=Number(p.gamesWon||0)+1;
    const coinsEarned=config.mode==='practice'?0:(window.GameGuessScoring?.pointsToCoinReward?.(state.score,config.difficulty)||Math.max(2,Math.min(10,Math.round(state.correct/2)+(won?2:0))));
    p.coins=Number(p.coins||0)+coinsEarned;p.highScore=Math.max(Number(p.highScore||0),state.score);p.bestStreak=Math.max(Number(p.bestStreak||0),state.bestStreak);p.modeWins={...(p.modeWins||{})};if(won)p.modeWins.quiz=Number(p.modeWins.quiz||0)+1;p.multiverseWins={...(p.multiverseWins||{})};if(won)p.multiverseWins.quiz=Number(p.multiverseWins.quiz||0)+1;
    if(config.mode!=='practice')window.GameGuessRanked?.record?.(p,{kind:'quiz',score:state.score,mode:'quiz',universe:'quiz',challenge:config.category==='random'?'misto':config.category,difficulty:config.difficulty,correct:state.correct,wrong:state.wrong,won});saveProfile(p);
    saveQuizHistory();
    if(won)CORE()?.spawnConfetti?.();
    if($('quizResultTitle'))$('quizResultTitle').textContent=config.mode==='practice'?'Treino concluído':won?'Mandou bem!':'Fim do Quiz';
    if($('quizResultScore'))$('quizResultScore').textContent=config.mode==='practice'?`${state.correct} acertos • treino`:`${state.score} pts`;
    const accuracy=Math.round(state.correct/state.questions.length*100);
    const order=['easy','normal','hard','insane'],currentIndex=order.indexOf(config.difficulty);
    const recommended=accuracy>80?order[Math.min(order.length-1,currentIndex+1)]:accuracy<40?order[Math.max(0,currentIndex-1)]:config.difficulty;
    try{localStorage.setItem('ggQuizSuggestedDifficulty',recommended);}catch{}
    const recommendation=recommended!==config.difficulty?`<div class="ggv36-adaptive"><span>🧭 Próxima dificuldade sugerida</span><b>${DIFF[recommended].icon} ${DIFF[recommended].label}</b><small>${accuracy>80?'Você superou 80% de acertos. Vamos aumentar o desafio.':'Seu aproveitamento ficou abaixo de 40%. Vamos ajustar o ritmo.'}</small></div>`:`<div class="ggv36-adaptive"><span>🧭 Dificuldade sugerida</span><b>${DIFF[recommended].icon} Manter ${DIFF[recommended].label}</b><small>Seu aproveitamento ficou na faixa de manutenção.</small></div>`;
    if($('quizResultStats'))$('quizResultStats').innerHTML=`<div><span>✅ Acertos</span><b>${state.correct}/${state.questions.length}</b></div><div><span>🎯 Aproveitamento</span><b>${accuracy}%</b></div><div><span>🔥 Sequência</span><b>${state.bestStreak}</b></div><div><span>📚 Categoria</span><b>${cat.icon} ${esc(cat.title)}</b></div>${recommendation}`;
    renderReview();
    $('quizResultOverlay')?.classList.add('active');$('quizResultOverlay')?.setAttribute('aria-hidden','false');
  }
  function closeResult(){$('quizResultOverlay')?.classList.remove('active');$('quizResultOverlay')?.setAttribute('aria-hidden','true');}
  function openArena(){window.GameGuessDuel?.open?.();setTimeout(()=>{const u=$('duelUniverseSelect');if(u){u.value='quiz';u.dispatchEvent(new Event('change'));}},80);}
  function bind(){
    ensureQuizEnhancements();
    $('quizFeedback')?.addEventListener('click',e=>{if(e.target.closest('[data-quiz-next]'))advanceQuestion();});
    $('quizResultOverlay')?.addEventListener('click',e=>{if(!e.target.closest('[data-quiz-retry-wrong]')||!state)return;retryQuestions=state.questions.filter((q,i)=>state.history[i]&&!state.history[i].isCorrect);if(!retryQuestions.length)return;config.count=retryQuestions.length;closeResult();start();CORE()?.announce?.(`Iniciando treino com ${retryQuestions.length} pergunta(s) que você errou.`);});
    document.addEventListener('keydown',e=>{const screen=$('quizGameScreen');if(!screen?.classList.contains('active')||!state||e.altKey||e.ctrlKey||e.metaKey||/input|textarea|select/i.test(e.target?.tagName||''))return;if(e.key==='Enter'&&state.answered){e.preventDefault();$('quizFeedback')?.querySelector('[data-quiz-next]')?.click();return;}if(state.answered)return;const n=Number(e.key);if(n>=1&&n<=4){e.preventDefault();const option=$('quizOptions')?.querySelectorAll('.quiz-option')[n-1];option?.click();}});
    $('quizSetupScreen')?.addEventListener('click',e=>{const b=e.target.closest('[data-quiz-mode]');if(!b)return;config.mode=b.dataset.quizMode;renderSetup();});
    $('homeQuizButton')?.addEventListener('click',openSetup);$('homeQuizArenaButton')?.addEventListener('click',openArena);$('quizBackButton')?.addEventListener('click',()=>show('homeScreen'));$('quizQuitButton')?.addEventListener('click',()=>{clearTimer();show('homeScreen');});$('quizStartButton')?.addEventListener('click',start);
    $('quizCategoryChoices')?.addEventListener('click',e=>{const b=e.target.closest('[data-quiz-category]');if(!b)return;config.category=b.dataset.quizCategory;renderSetup();});
    $('quizDifficultyChoices')?.addEventListener('click',e=>{const b=e.target.closest('[data-quiz-difficulty]');if(!b)return;config.difficulty=b.dataset.quizDifficulty;renderSetup();});
    $('quizQuestionCount')?.addEventListener('change',e=>{config.count=Math.max(5,Math.min(20,Number(e.target.value)||10));updateSetupSummary();});
    $('quizOptions')?.addEventListener('click',e=>{const b=e.target.closest('.quiz-option');if(!b||b.disabled)return;answer(b.dataset.answer,false);});
    $('quizResultAgain')?.addEventListener('click',()=>{closeResult();start();});$('quizResultHome')?.addEventListener('click',()=>{closeResult();show('homeScreen');});
  }
  window.GameGuessQuiz={open:openSetup,start,getHistory:()=>{try{return JSON.parse(localStorage.getItem('ggV24QuizHistory')||'[]')}catch{return[]}},getStats:()=>{try{return JSON.parse(localStorage.getItem('ggV24QuizStats')||'{}')}catch{return{}}}};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind);else bind();
})();
