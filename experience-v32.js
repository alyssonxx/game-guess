/* Game Guess V32 — primary navigation and semantic route groups */
(()=>{'use strict';
const $=id=>document.getElementById(id);
const core=()=>window.GameGuessCore;
const routeForScreen=id=>{
 if(!id||id==='homeScreen')return 'home';
 if(/ranking/i.test(id))return 'ranking';
 if(/duel|party|arena/i.test(id))return 'arena';
 if(/kof|arcade/i.test(id))return 'arcade';
 if(/setup|game|termo|universe|quiz|guess|draw/i.test(id))return 'play';
 return 'home';
};
function init(){
 const header=document.querySelector('.topbar');
 if(!header||$('v32Nav'))return;
 const nav=document.createElement('nav');
 nav.id='v32Nav';nav.className='v32-nav';nav.setAttribute('aria-label','Navegação principal');
 nav.innerHTML=
  '<button type="button" data-v32-route="home"><span class="v32-nav-icon" aria-hidden="true">⌂</span><span>Início</span></button>'+
  '<button type="button" data-v32-route="play"><span class="v32-nav-icon" aria-hidden="true">▦</span><span>Jogar</span></button>'+
  '<button type="button" data-v32-route="arcade"><span class="v32-nav-icon" aria-hidden="true">▣</span><span>Arcade</span></button>'+
  '<button type="button" data-v32-route="arena"><span class="v32-nav-icon" aria-hidden="true">⚔</span><span>Arena</span></button>'+
  '<button type="button" data-v32-route="ranking"><span class="v32-nav-icon" aria-hidden="true">🏆</span><span>Ranking</span></button>';
 const actions=header.querySelector('.top-actions');
 if(actions)header.insertBefore(nav,actions);else header.appendChild(nav);
 function sync(screenId){
  const id=screenId||document.querySelector('.screen.active')?.id||'homeScreen';
  const active=routeForScreen(id);
  nav.querySelectorAll('[data-v32-route]').forEach(button=>{
   const selected=button.dataset.v32Route===active;
   if(selected)button.setAttribute('aria-current','page');
   else button.removeAttribute('aria-current');
  });
 }
 function open(route){
  const api=core();
  if(route==='home'){api?.showScreen?.('homeScreen');}
  else if(route==='play'){
   api?.showScreen?.('homeScreen');
   requestAnimationFrame(()=>$('modeGrid')?.scrollIntoView({behavior:'smooth',block:'start'}));
  }else if(route==='arcade'){
   if(window.GameGuessArcadeX1?.open)window.GameGuessArcadeX1.open();
   else $('homeKofButton')?.click();
  }else if(route==='arena'){
   if(window.GameGuessDuel?.open)window.GameGuessDuel.open();
   else $('homeDuelButton')?.click();
  }else if(route==='ranking'){
   if(window.GameGuessRankingV20?.loadRankingV20)window.GameGuessRankingV20.loadRankingV20('rating');
   else api?.showScreen?.('rankingScreen');
  }
  requestAnimationFrame(()=>sync());
 }
 nav.addEventListener('click',event=>{
  const button=event.target.closest('[data-v32-route]');
  if(button)open(button.dataset.v32Route);
 });
 window.addEventListener('gameguess:screenchange',event=>sync(event.detail?.screen));
 sync();
 window.GameGuessExperienceV32={version:'32.0.0',navigate:open,getActiveRoute:()=>routeForScreen(document.querySelector('.screen.active')?.id)};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
else init();
})();