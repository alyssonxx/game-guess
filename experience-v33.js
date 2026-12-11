/* Game Guess V33 — reproduz o layout do HTML/CSS de referência e conecta os controles atuais */
(()=>{'use strict';
const $=id=>document.getElementById(id);
const core=()=>window.GameGuessCore;
const routeFor=id=>{
 if(!id||id==='homeScreen')return 'home';
 if(/ranking/i.test(id))return 'ranking';
 if(/duel|party|arena/i.test(id))return 'arena';
 if(/kof|arcade/i.test(id))return 'arcade';
 if(/setup|game|termo|universe|quiz|guess|draw/i.test(id))return 'play';
 return 'home';
};
function openClassic(){
 const card=[...document.querySelectorAll('#modeGrid .mode-card')].find(el=>/clássico/i.test(el.textContent||''));
 if(card){card.click();return;}
 core()?.showScreen?.('setupScreen');
}
function mountNavigation(){
 const header=document.querySelector('.topbar');if(!header||$('v33Nav'))return;
 $('v32Nav')?.remove();
 const nav=document.createElement('nav');
 nav.id='v33Nav';nav.className='v33-nav';nav.setAttribute('aria-label','Navegação principal');
 nav.innerHTML=
  '<button type="button" data-v33-route="home">Início</button>'+
  '<button type="button" data-v33-route="play">Jogar</button>'+
  '<button type="button" data-v33-route="arcade">Arcade</button>'+
  '<button type="button" data-v33-route="arena">Arena</button>'+
  '<button type="button" data-v33-route="ranking">Ranking</button>';
 const actions=header.querySelector('.top-actions');
 if(actions)header.insertBefore(nav,actions);else header.appendChild(nav);
 const brandIcon=header.querySelector('.brand-icon');
 if(brandIcon)brandIcon.textContent='GG';
 function sync(id){
  const active=routeFor(id||document.querySelector('.screen.active')?.id);
  nav.querySelectorAll('[data-v33-route]').forEach(b=>{
   if(b.dataset.v33Route===active)b.setAttribute('aria-current','page');
   else b.removeAttribute('aria-current');
  });
 }
 function activate(route){
  if(route==='home')core()?.showScreen?.('homeScreen');
  else if(route==='play')openClassic();
  else if(route==='arcade'){
   if(window.GameGuessArcadeX1?.open)window.GameGuessArcadeX1.open();
   else $('homeKofButton')?.click();
  }else if(route==='arena'){
   if(window.GameGuessDuel?.open)window.GameGuessDuel.open();
   else $('homeDuelButton')?.click();
  }else if(route==='ranking'){
   if(window.GameGuessRankingV20?.loadRankingV20)window.GameGuessRankingV20.loadRankingV20('rating');
   else core()?.showScreen?.('rankingScreen');
  }
  requestAnimationFrame(()=>sync());
 }
 nav.addEventListener('click',e=>{
  const b=e.target.closest('[data-v33-route]');if(b)activate(b.dataset.v33Route);
 });
 window.addEventListener('gameguess:screenchange',e=>sync(e.detail?.screen));
 window.GameGuessExperienceV33={version:'33.0.0',navigate:activate,getActiveRoute:()=>routeFor(document.querySelector('.screen.active')?.id)};
 sync();
}
function mountHeroPreview(){
 const home=$('homeScreen'),hero=home?.querySelector('.hero');
 if(!hero||$('v33HeroPreview'))return;
 const art=hero.querySelector('.hero-art');if(art)art.hidden=true;
 const preview=document.createElement('div');preview.id='v33HeroPreview';
 const tiles=Array.from({length:24},()=>'<i aria-hidden="true"></i>').join('');
 preview.innerHTML=
  '<div class="v33-preview-hud"><span>CLÁSSICO</span><span>1 / 20</span><span>NORMAL</span></div>'+
  '<div class="v33-preview-body"><div class="v33-preview-tiles">'+tiles+'</div>'+
  '<h3>Que jogo é esse?</h3><div class="v33-preview-answer">'+
  '<div class="v33-preview-prompt">Observe a imagem e arrisque</div>'+
  '<button type="button" id="v33PreviewGuess">Adivinhar</button></div></div>';
  hero.insertBefore(preview,hero.querySelector('.hero-stats'));
  $('v33PreviewGuess').addEventListener('click',openClassic);
 const stats=hero.querySelector('.hero-stats');
 if(stats)hero.insertAdjacentElement('afterend',stats);
 const focus=hero.querySelector('.home-focus-note');
 const actions=hero.querySelector('.hero-quick-actions');
 if(focus&&actions)actions.insertAdjacentElement('afterend',focus);
}
function mountArenaHomeCard(){
 const arena=document.querySelector('#homeScreen .arena-callout');
 if(!arena||$('v33ArenaCode'))return;
 const code=document.createElement('div');code.id='v33ArenaCode';
 code.innerHTML='<span class="v33-code-label">CÓDIGO DA SALA</span>'+
  '<div class="v33-code-slots" aria-hidden="true">'+Array.from({length:6},()=>'<i>-</i>').join('')+'</div>'+
  '<small>2–8 jogadores por sala</small>';
 arena.appendChild(code);
}
function mountChoiceChips(selectId){
 const select=$(selectId);if(!select||select.dataset.v33Mounted==='1')return;
 select.dataset.v33Mounted='1';select.classList.add('v33-native-select');
 const label=select.closest('label');
 if(label){
  const textNode=[...label.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());
  if(textNode){const title=document.createElement('span');title.className='v33-field-title';title.textContent=textNode.textContent.trim();label.replaceChild(title,textNode);}
 }
 const group=document.createElement('div');group.className='v33-option-group';group.dataset.forSelect=selectId;
 const sync=()=>{
  group.querySelectorAll('button').forEach(button=>{
   const active=button.dataset.value===select.value;
   button.setAttribute('aria-pressed',active?'true':'false');
  });
 };
 [...select.options].forEach(option=>{
  const button=document.createElement('button');button.type='button';
  button.dataset.value=option.value;button.textContent=option.textContent.trim();
  button.addEventListener('click',()=>{
   select.value=option.value;
   select.dispatchEvent(new Event('change',{bubbles:true}));
   sync();
  });
  group.appendChild(button);
 });
 select.insertAdjacentElement('afterend',group);
 select.addEventListener('change',sync);sync();
}
function mountArenaOptions(){
 ['duelUniverseSelect','duelDifficultySelect','duelQuizCategorySelect','duelChallengeSelect'].forEach(mountChoiceChips);
 const input=$('joinDuelCode');
 if(input&&!$('v33JoinSlots')){
  input.placeholder='';input.setAttribute('aria-label','Código da sala, seis caracteres');
  const wrap=document.createElement('div');wrap.className='v33-code-input-wrap';
  const slots=document.createElement('div');slots.id='v33JoinSlots';slots.className='v33-code-slots-input';
  for(let i=0;i<6;i++){const slot=document.createElement('i');slot.textContent='-';slots.appendChild(slot);}
  input.parentNode.insertBefore(wrap,input);wrap.appendChild(slots);wrap.appendChild(input);
  const render=()=>{
   const value=(input.value||'').toUpperCase().slice(0,6);
   [...slots.children].forEach((slot,i)=>slot.textContent=value[i]||'-');
  };
  input.addEventListener('input',render);render();
  slots.addEventListener('click',()=>input.focus());
 }
}
function init(){
 mountNavigation();
 mountHeroPreview();
 mountArenaOptions();
 mountArenaHomeCard();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
else init();
})();