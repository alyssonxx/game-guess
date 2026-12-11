/* Game Guess V31 navigation + cross-screen experience */
(()=>{'use strict';
const $=id=>document.getElementById(id);
function init(){
 const header=document.querySelector('.topbar');if(!header||$('v31Nav'))return;
 const nav=document.createElement('nav');nav.id='v31Nav';nav.className='v31-nav';nav.setAttribute('aria-label','Navegação principal');
 nav.innerHTML='<button type="button" data-v31="home">⌂<span>Início</span></button><button type="button" data-v31="games">▦<span>Jogos</span></button><button type="button" data-v31="quiz">✦<span>Quiz</span></button><button type="button" data-v31="arcade">▣<span>Arcade</span></button><button type="button" data-v31="arena">⚔<span>Arena</span></button>';
 header.insertBefore(nav,header.querySelector('.top-actions'));
 function activate(which){
  if(which==='home'){window.GameGuessCore?.showScreen('homeScreen');}
  if(which==='games'){window.GameGuessCore?.showScreen('homeScreen');setTimeout(()=>$('modeGrid')?.scrollIntoView({behavior:'smooth',block:'start'}),40);}
  if(which==='quiz'){$('homeQuizButton')?.click();}
  if(which==='arcade'){$('homeKofButton')?.click();}
  if(which==='arena'){if(window.GameGuessDuel?.open){window.GameGuessDuel.open();}else{$('homeDuelButton')?.click();}}
 }
 nav.addEventListener('click',e=>{const b=e.target.closest('[data-v31]');if(b)activate(b.dataset.v31);});
 function sync(){
  const active=document.querySelector('.screen.active');
  const id=active?.id||'';
  nav.querySelectorAll('button').forEach(b=>{
   const k=b.dataset.v31;
   const on=(k==='home'&&id==='homeScreen')||(k==='quiz'&&/^quiz/.test(id))||(k==='arcade'&&/kof|arcade/i.test(id))||(k==='arena'&&/duel|party/i.test(id))||(k==='games'&&id==='homeScreen');
   if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
  });
 }
 // Atualiza o destaque da navegação apenas quando a navegação central muda de tela.
 // Evita observar o DOM inteiro, que contém componentes de jogos com muitas mutações.
 const core=window.GameGuessCore;
 if(core&&typeof core.showScreen==='function'&&!core.showScreen.__v31Wrapped){
  const original=core.showScreen;
  const wrapped=function(id){
   const result=original.call(this,id);
   sync();
   return result;
  };
  wrapped.__v31Wrapped=true;
  core.showScreen=wrapped;
 }
 nav.addEventListener('click',()=>{window.requestAnimationFrame(sync);});
 sync();
 window.GameGuessExperienceV31={version:'31.0.1',navigate:activate};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();