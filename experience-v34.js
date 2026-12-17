/* Game Guess V34 — biblioteca independente, navegação corrigida e partidas em nova aba */
(()=>{'use strict';
const $=id=>document.getElementById(id);
const CORE=()=>window.GameGuessCore;
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
let internalLaunch=false;
const safeClick=node=>{
 if(!node)return false;
 internalLaunch=true;
 try{node.click();}finally{internalLaunch=false;}
 return true;
};
const routeFor=id=>{
 if(!id||id==='homeScreen')return 'home';
 if(id==='gameLibraryScreen')return 'library';
 if(/ranking/i.test(id))return 'ranking';
 if(/duel|party|arena/i.test(id))return 'arena';
 if(/kof|arcade/i.test(id))return 'arcade';
 if(/setup|game|termo|universe|quiz|guess|draw|solitaire|card/i.test(id))return 'play';
 return 'home';
};
function makeLibrary(){
 const home=$('homeScreen'),main=document.querySelector('main.shell');
 if(!home||!main)return null;
 let page=$('gameLibraryScreen');
 if(!page){
  page=document.createElement('section');page.id='gameLibraryScreen';page.className='screen v34-library-screen';
  page.innerHTML='<header class="v34-library-heading"><p class="eyebrow">BIBLIOTECA GAME GUESS</p><h1>Escolha o que jogar.</h1><p>Todos os modos em um só lugar. Abra qualquer jogo em uma nova aba e mantenha sua página inicial disponível.</p></header><div class="v34-library-content" id="v34LibraryContent"></div>';
  home.insertAdjacentElement('afterend',page);
 }
 const content=$('v34LibraryContent');
 const feature=home.querySelector('.home-section:has(.home-feature-grid)');
 const modes=home.querySelector('.home-section:has(#modeGrid)');
 const universes=home.querySelector('.home-section:has(#universeGrid)');
 const hub=$('ggNewHub');
 [feature,hub,modes,universes].forEach(node=>{if(node&&node.parentElement!==content)content.appendChild(node);});
 const dashboard=$('ggV30Dashboard');
 if(dashboard){
  const target=$('rankingScreenV20')||$('rankingScreen');
  if(target){
   let details=$('v34ProgressDetails');
   if(!details){
    details=document.createElement('details');details.id='v34ProgressDetails';
    details.innerHTML='<summary>Minha progressão, temporada e missões</summary>';
    const layout=target.querySelector('.ranking-layout,.ranking-layout-v20,.ranking-main');
    target.insertBefore(details,layout||null);
   }
   if(dashboard.parentElement!==details)details.appendChild(dashboard);
  }
 }
 return page;
}
function mountHeroGameCard(){
 const home=$('homeScreen'),hero=home?.querySelector('.hero');
 if(!hero)return;
 $('v33HeroPreview')?.remove();
 if($('v34HeroGameCard'))return;
 hero.querySelector('.hero-art')?.remove();
 const card=document.createElement('article');card.id='v34HeroGameCard';
 card.innerHTML='<div class="v34-hero-card-top"><span>DESAFIO IGDB</span><span>IMAGEM MISTERIOSA</span></div><div class="v34-hero-card-art" role="img" aria-label="Prévia temática de adivinhação de videogames"></div><div class="v34-hero-card-info"><small>OBSERVE • DESCUBRA • ACERTE</small><h3>Adivinhe o jogo</h3><p>A partida abre com a imagem do videogame, campo para digitar a resposta e pistas progressivas.</p><button type="button" id="v34HeroPlay">INICIAR ADIVINHAÇÃO ↗</button></div>';
 hero.insertBefore(card,hero.querySelector('.hero-stats'));
}
function mountNavigation(){
 const header=document.querySelector('.topbar');if(!header)return;
 $('v33Nav')?.remove();$('v32Nav')?.remove();
 let nav=$('v34Nav');
 if(!nav){
  nav=document.createElement('nav');nav.id='v34Nav';nav.className='v33-nav v34-nav';nav.setAttribute('aria-label','Navegação principal');
  nav.innerHTML='<button type="button" data-v34-route="home">Início</button><button type="button" data-v34-route="library">Jogar</button><button type="button" data-v34-route="arcade">Arcade</button><button type="button" data-v34-route="arena">Arena</button><button type="button" data-v34-route="ranking">Ranking</button>';
  const actions=header.querySelector('.top-actions');if(actions)header.insertBefore(nav,actions);else header.appendChild(nav);
 }
 function sync(id){
  const active=routeFor(id||document.querySelector('.screen.active')?.id);
  nav.querySelectorAll('[data-v34-route]').forEach(b=>{
   if(b.dataset.v34Route===active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
  });
 }
 function navigate(route){
  if(route==='home')CORE()?.showScreen?.('homeScreen');
  else if(route==='library')CORE()?.showScreen?.('gameLibraryScreen');
  else if(route==='arcade')window.GameGuessArcadeX1?.open?.();
  else if(route==='arena')window.GameGuessDuel?.open?.();
  else if(route==='ranking'){
   if(window.GameGuessRankingV20?.loadRankingV20)window.GameGuessRankingV20.loadRankingV20('rating');
   else CORE()?.showScreen?.('rankingScreen');
  }
  requestAnimationFrame(()=>sync());
 }
 nav.onclick=e=>{const b=e.target.closest('[data-v34-route]');if(b)navigate(b.dataset.v34Route);};
 window.addEventListener('gameguess:screenchange',e=>sync(e.detail?.screen));
 window.GameGuessExperienceV34={version:'34.0.0',navigate,getActiveRoute:()=>routeFor(document.querySelector('.screen.active')?.id)};
 sync();
}
const BUTTON_ROUTES={
 homeQuizButton:'quiz',homeQuizArenaButton:'arena-quiz',homeKofButton:'arcade',homeDuelButton:'arena',
 homeRankingButton:'ranking',duelButton:'arena',rankingButton:'ranking',
 ggDailyStart:'daily',ggOpenGuess:'newgame-guess',ggOpenDraw:'drawing',ggOpenTermo:'newgame-termo',
 ggOpenParty:'party',ggOpenTourney:'tourney',ggOpenSolitaire:'solitaire',ggOpenBlackjack:'blackjack',ggOpenDomino:'domino',
 homeArcadeTournamentButton:'home-tourney',homeArcadeRankingButton:'arcade-ranking',
 homeArcadeReplaysButton:'arcade-replays',homeArcadeRewardsButton:'arcade-rewards',
 homeArcadeProfileButton:'arcade-profile',homeArcadeRankHubButton:'arcade-rankhub',
 arcadeTournamentButton:'arcade-tournament',arcadeRankingButton:'arcade-ranking',
 arcadeReplaysButton:'arcade-replays',arcadeRewardsButton:'arcade-rewards'
};
function launchDescriptor(button){
 if(!button)return null;
 // Academia uses its own same-page click handler; keep it out of the new-tab router.
 if(button.id==='academyNavButton')return null;
 const action=button.dataset?.homeAction;
 if(action==='scroll-modes')return {kind:'library'};
 if(action==='open-termo')return {kind:'termo'};
 if(action==='open-duel')return {kind:'arena'};
 const id=button.id;
 if(BUTTON_ROUTES[id])return {kind:BUTTON_ROUTES[id]};
 if(button.matches('[data-v34-launch]'))return {kind:button.dataset.v34Launch};
 const arcadeMode=button.closest('button[data-arcade-game]');
 if(arcadeMode)return {kind:'arcade-mode',game:arcadeMode.dataset.arcadeGame,mode:arcadeMode.dataset.arcadeMode};
 const modeCard=button.closest('#modeGrid .mode-card');
 if(modeCard)return {kind:'mode',title:modeCard.querySelector('h3')?.textContent?.trim()||modeCard.textContent.trim()};
 if(button.closest('#ggV30MemoryCard'))return {kind:'memory'};
 if(button.closest('#ggV30TruthCard'))return {kind:'truth'};
 return null;
}
function openTab(desc){
 if(desc.kind==='library'){CORE()?.showScreen?.('gameLibraryScreen');return;}
 const url=new URL(location.href);
 url.searchParams.set('ggLaunch',desc.kind);
 if(desc.title)url.searchParams.set('ggModeTitle',desc.title);
 if(desc.game)url.searchParams.set('ggArcadeGame',desc.game);
 if(desc.mode)url.searchParams.set('ggArcadeMode',desc.mode);
 const child=window.open(url.toString(),'_blank');
 if(!child){CORE()?.toast?.('Nova aba bloqueada','Permita pop-ups para abrir o jogo em outra aba.');return;}
 try{child.opener=null;}catch{}
}
function showAcademyBootError(message){
 const screen=$('academyScreen');
 if(screen){
  document.querySelectorAll('.screen').forEach(el=>el.classList.toggle('active',el.id==='academyScreen'));
  screen.innerHTML='<div style="max-width:760px;margin:8vh auto;padding:28px;border:1px solid rgba(255,255,255,.14);border-radius:22px;background:#11182c;color:#fff"><small style="color:#8fe8ff;font-weight:800;letter-spacing:.12em">GAME GUESS • ACADEMIA</small><h2 style="margin:12px 0">Não foi possível carregar a Academia</h2><p style="color:#c5cede;line-height:1.6">'+String(message||'Falha ao iniciar o módulo.').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))+'</p><button type="button" id="academyBootRetry" style="padding:11px 16px;border:0;border-radius:12px;background:#9cf05a;color:#111;font-weight:800">Tentar novamente</button> <button type="button" id="academyBootHome" style="padding:11px 16px;border:1px solid rgba(255,255,255,.2);border-radius:12px;background:transparent;color:#fff">Voltar ao início</button></div>';
  $('academyBootRetry')?.addEventListener('click',()=>openAcademyFromTopbar(true));
  $('academyBootHome')?.addEventListener('click',()=>CORE()?.showScreen?.('homeScreen'));
 }
 console.error('Game Guess Academy:',message);
}
function openAcademyFromTopbar(forceReload=false){
 const run=()=>{
  const api=window.GameGuessAcademyV3;
  if(typeof api?.open!=='function')return false;
  api.open();
  return true;
 };
 try{if(run())return;}catch(error){showAcademyBootError(error?.message||String(error));return;}
 const active=document.querySelector('script[data-academy-v43-loader]');
 if(active)return;
 const script=document.createElement('script');
 script.dataset.academyV43Loader='1';
 script.src='/academy-v3.js?v=48.0.0'+(forceReload?'&retry=1':'');
 script.onload=()=>{
  script.remove();
  try{if(!run())showAcademyBootError('O arquivo academy-v3.js foi carregado, mas não registrou GameGuessAcademyV3. Verifique o erro JavaScript no console.');}
  catch(error){showAcademyBootError(error?.message||String(error));}
 };
 script.onerror=()=>{script.remove();showAcademyBootError('O navegador não conseguiu carregar /academy-v3.js. Verifique a publicação desse arquivo na Vercel.');};
 document.head.appendChild(script);
}
function bindLaunchCapture(){
 document.addEventListener('click',e=>{
  if(internalLaunch)return;
  const button=e.target?.closest?.('button,a,[role="button"]');if(!button)return;
  if(button.closest('.v34-nav'))return;
  if(button.id==='academyNavButton'){
   e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
   openAcademyFromTopbar();
   return;
  }
  const desc=launchDescriptor(button);if(!desc)return;
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();openTab(desc);
 },true);
}
function executeLaunch(kind,params){
 const click=id=>safeClick($(id));
 if(kind==='mode'){
  const wanted=norm(params.get('ggModeTitle')||'Clássico');
  const card=[...document.querySelectorAll('#modeGrid .mode-card')].find(x=>norm(x.querySelector('h3')?.textContent||x.textContent)===wanted);
  return safeClick(card);
 }
 if(kind==='newgame-guess')return window.GameGuessNewGames?.openGuess?(window.GameGuessNewGames.openGuess(),true):false;
 if(kind==='daily')return window.GameGuessNewGames?.openDaily?(window.GameGuessNewGames.openDaily(),true):false;
 if(kind==='drawing')return window.GameGuessNewGames?.openDrawing?(window.GameGuessNewGames.openDrawing(),true):false;
 if(kind==='newgame-termo')return window.GameGuessNewGames?.openTermo?(window.GameGuessNewGames.openTermo(),true):false;
 if(kind==='party')return window.GameGuessNewGames?.openParty?(window.GameGuessNewGames.openParty('guess'),true):false;
 if(kind==='memory')return window.GameGuessExperienceV30?.openMemory?(window.GameGuessExperienceV30.openMemory(),true):false;
 if(kind==='truth')return window.GameGuessExperienceV30?.openTruth?(window.GameGuessExperienceV30.openTruth(),true):false;
 if(kind==='termo')return window.GameGuessTermo?.open?(window.GameGuessTermo.open(),true):false;
 if(kind==='quiz')return click('homeQuizButton');
 if(kind==='arena-quiz')return click('homeQuizArenaButton');
 if(kind==='arena')return window.GameGuessDuel?.open?(window.GameGuessDuel.open(),true):false;
 if(kind==='arcade')return window.GameGuessArcadeX1?.open?(window.GameGuessArcadeX1.open(),true):false;
 if(kind==='ranking')return window.GameGuessRankingV20?.loadRankingV20?(window.GameGuessRankingV20.loadRankingV20('rating'),true):click('rankingButton');
 if(kind==='arcade-mode'){
  const game=params.get('ggArcadeGame'),mode=params.get('ggArcadeMode');
  const b=[...document.querySelectorAll('[data-arcade-game][data-arcade-mode]')].find(x=>x.dataset.arcadeGame===game&&x.dataset.arcadeMode===mode);
  return safeClick(b);
 }
 const buttonMap={
  tourney:'homeArcadeTournamentButton','home-tourney':'homeArcadeTournamentButton',
  'arcade-tournament':'arcadeTournamentButton','arcade-ranking':'arcadeRankingButton',
  'arcade-replays':'arcadeReplaysButton','arcade-rewards':'arcadeRewardsButton',
  'arcade-profile':'homeArcadeProfileButton','arcade-rankhub':'homeArcadeRankHubButton',
  solitaire:'ggOpenSolitaire',blackjack:'ggOpenBlackjack',domino:'ggOpenDomino'
 };
 if(buttonMap[kind])return click(buttonMap[kind]);
 return false;
}
function autoLaunchFromQuery(){
 const params=new URLSearchParams(location.search),kind=params.get('ggLaunch');if(!kind)return;
 const launchParams=new URLSearchParams(params);
 params.delete('ggLaunch');params.delete('ggModeTitle');params.delete('ggArcadeGame');params.delete('ggArcadeMode');
 const clean=location.pathname+(params.toString()?'?'+params.toString():'')+location.hash;
 history.replaceState(null,'',clean);
 let tries=0,done=false;
 const attempt=()=>{
  if(done)return;
  try{done=executeLaunch(kind,launchParams);}catch(error){console.error('Game Guess launch:',error);}
  if(done)return;
  if(++tries<180)requestAnimationFrame(attempt);
  else CORE()?.toast?.('Não foi possível abrir','O módulo deste jogo não terminou de carregar. Atualize a página e tente novamente.','error');
 };
 requestAnimationFrame(()=>requestAnimationFrame(attempt));
}
function init(){
 makeLibrary();
 mountHeroGameCard();
 mountNavigation();
 bindLaunchCapture();
 $('v34HeroPlay')?.addEventListener('click',()=>openTab({kind:'newgame-guess'}));
 autoLaunchFromQuery();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
else init();
})();