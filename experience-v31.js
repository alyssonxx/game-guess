/* Game Guess V31 navigation — direct handlers only */
(()=>{'use strict';
const $=id=>document.getElementById(id);
function init(){
 const header=document.querySelector('.topbar');
 if(!header||$('v31Nav'))return;
 const nav=document.createElement('nav');
 nav.id='v31Nav';nav.className='v31-nav';nav.setAttribute('aria-label','Navegação principal');
 nav.innerHTML='<button type="button" data-v31="home">⌂<span>Início</span></button><button type="button" data-v31="games">▦<span>Jogos</span></button><button type="button" data-v31="quiz">✦<span>Quiz</span></button><button type="button" data-v31="arcade">▣<span>Arcade</span></button><button type="button" data-v31="arena">⚔<span>Arena</span></button>';
 header.insertBefore(nav,header.querySelector('.top-actions'));
 function sync(){
  const id=document.querySelector('.screen.active')?.id||'';
  nav.querySelectorAll('button').forEach(b=>{
   const k=b.dataset.v31;
   const on=(k==='home'&&id==='homeScreen')||(k==='games'&&id==='homeScreen')||(k==='quiz'&&/^quiz/.test(id))||(k==='arcade'&&/kof|arcade/i.test(id))||(k==='arena'&&/duel|party/i.test(id));
   if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
  });
 }
 function activate(which){
  if(which==='home')window.GameGuessCore?.showScreen('homeScreen');
  else if(which==='games'){
   window.GameGuessCore?.showScreen('homeScreen');
   requestAnimationFrame(()=>$('modeGrid')?.scrollIntoView({behavior:'smooth',block:'start'}));
  }else if(which==='quiz')$('homeQuizButton')?.click();
  else if(which==='arcade')$('homeKofButton')?.click();
  else if(which==='arena'){
   if(window.GameGuessDuel?.open)window.GameGuessDuel.open();
   else $('homeDuelButton')?.click();
  }
  requestAnimationFrame(sync);
 }
 nav.addEventListener('click',e=>{
  const button=e.target.closest('[data-v31]');
  if(button)activate(button.dataset.v31);
 });
 sync();
 window.GameGuessExperienceV31={version:'31.0.2',navigate:activate};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
else init();
})();