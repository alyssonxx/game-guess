(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const normalize = (value) => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  let paletteItems = [];
  let selectedIndex = 0;
  const quickActions = [
    {id:'quiz',icon:'🧠',title:'Quiz Mundial',description:'Categorias, dificuldade e desafios',run:()=>$('homeQuizButton')?.click()},
    {id:'guess',icon:'🎯',title:'Game Guess',description:'Adivinhe jogos e suba sua sequência',run:()=>{const mode=document.querySelector('#modeGrid .mode-card');if(mode)mode.click();else $('modeGrid')?.scrollIntoView({behavior:'smooth',block:'center'});}},
    {id:'arcade',icon:'🕹️',title:'Arcade',description:'KOF, Neo Geo e jogos de luta',run:()=>$('homeKofButton')?.click()},
    {id:'termo',icon:'🔤',title:'Termo',description:'Desafios de palavras',run:()=>document.querySelector('[data-home-action="open-termo"]')?.click()},
    {id:'friends',icon:'⚔️',title:'Jogar com amigos',description:'Criar ou entrar em uma sala',run:()=>$('homeDuelButton')?.click()},
    {id:'ranking',icon:'🏆',title:'Ranking',description:'Veja sua posição e os melhores jogadores',run:()=>$('homeRankingButton')?.click()},
    {id:'library',icon:'▦',title:'Biblioteca de jogos',description:'Buscar por nome e modalidade',run:()=>{$('ggv23Catalog')?.scrollIntoView({behavior:'smooth',block:'start'});$('ggv23Search')?.focus({preventScroll:true});}}
  ];

  function injectQuickbar(){
    const home=$('homeScreen'),hero=home?.querySelector('.hero');
    if(!home||!hero||$('ggv24Quickbar'))return;
    const quickbar=document.createElement('section');quickbar.id='ggv24Quickbar';quickbar.className='ggv24-quickbar';quickbar.setAttribute('aria-label','Acesso rápido');
    quickbar.innerHTML='<div class="ggv24-quickbar-heading"><span class="ggv24-kicker">ENTRE EM AÇÃO</span><strong>O que vamos jogar agora?</strong><small>Atalhos para chegar direto à diversão.</small></div><div class="ggv24-quickbar-actions"><button type="button" data-ggv24-action="quiz"><span>🧠</span><b>Quiz</b></button><button type="button" data-ggv24-action="guess"><span>🎯</span><b>Game Guess</b></button><button type="button" data-ggv24-action="arcade"><span>🕹️</span><b>Arcade</b></button><button type="button" data-ggv24-action="termo"><span>🔤</span><b>Termo</b></button><button type="button" data-ggv24-action="friends"><span>⚔️</span><b>Com amigos</b></button><button type="button" data-ggv24-action="palette"><span>⌘</span><b>Buscar</b><kbd>Ctrl K</kbd></button></div>';
    hero.insertAdjacentElement('afterend',quickbar);
    quickbar.addEventListener('click',event=>{const button=event.target.closest('[data-ggv24-action]');if(!button)return;const action=quickActions.find(item=>item.id===button.dataset.ggv24Action);if(action)action.run();if(button.dataset.ggv24Action==='palette')openPalette();});
  }

  function collectGameEntries(){
    const selectors=['#modeGrid .mode-card','.home-feature-grid .feature-card','#ggNewHub .gg-new-card','#homeScreen .arcade-mode-card','#homeScreen .arcade-v2-card','.gg-tg-hub-card'];
    const seen=new Set(),items=[];
    document.querySelectorAll(selectors.join(',')).forEach((card,index)=>{
      const titleNode=card.querySelector('h1,h2,h3,h4,b,.mode-title'),title=(titleNode?.textContent||card.textContent||'').trim().split('\n')[0].trim();
      if(!title||seen.has(normalize(title)))return;seen.add(normalize(title));
      const description=(card.querySelector('p,small')?.textContent||'Abrir esta modalidade').trim();
      items.push({id:'card-'+index,icon:card.querySelector('.feature-icon,.mode-icon,.gg-new-icon,.arcade-v2-icon')?.textContent?.trim()||'🎮',title,description:description.slice(0,100),run:()=>{const action=card.querySelector('button:not([disabled]),[role="button"]');if(card.matches('button,[role="button"]'))card.click();else if(action)action.click();else card.scrollIntoView({behavior:'smooth',block:'center'});}});
    });
    return items;
  }

  function createPalette(){
    if($('ggv24CommandPalette'))return;
    const shell=document.createElement('div');shell.id='ggv24CommandPalette';shell.className='ggv24-command-overlay';shell.hidden=true;
    shell.innerHTML='<section class="ggv24-command-panel" role="dialog" aria-modal="true" aria-labelledby="ggv24CommandTitle"><header class="ggv24-command-header"><div><span class="ggv24-kicker">GAME GUESS • CENTRAL DE COMANDO</span><h2 id="ggv24CommandTitle">Para onde vamos?</h2></div><button type="button" class="ggv24-command-close" data-ggv24-close aria-label="Fechar busca">Esc</button></header><label class="ggv24-command-search"><span>⌕</span><input id="ggv24CommandInput" type="search" placeholder="Busque jogos, modos ou ações…" autocomplete="off"><kbd>Ctrl K</kbd></label><div class="ggv24-command-label"><span>ATALHOS E JOGOS</span><small id="ggv24CommandCount">0 opções</small></div><div class="ggv24-command-list" id="ggv24CommandList" role="listbox" aria-label="Resultados da busca"></div><footer class="ggv24-command-foot"><span><kbd>↑</kbd><kbd>↓</kbd> navegar</span><span><kbd>Enter</kbd> abrir</span><span><kbd>Esc</kbd> fechar</span></footer></section>';
    document.body.appendChild(shell);
    shell.addEventListener('click',event=>{if(event.target===shell||event.target.closest('[data-ggv24-close]'))closePalette();const row=event.target.closest('[data-ggv24-index]');if(row)activatePaletteItem(Number(row.dataset.ggv24Index));});
    $('ggv24CommandInput')?.addEventListener('input',renderPalette);
  }

  function renderPalette(){
    const input=$('ggv24CommandInput'),list=$('ggv24CommandList');if(!input||!list)return;
    const query=normalize(input.value);
    paletteItems=[...quickActions,...collectGameEntries()].filter(item=>!query||normalize(item.title+' '+item.description).includes(query)).slice(0,30);
    selectedIndex=Math.min(selectedIndex,Math.max(0,paletteItems.length-1));
    list.innerHTML=paletteItems.length?paletteItems.map((item,index)=>'<button type="button" class="ggv24-command-item'+(index===selectedIndex?' is-selected':'')+'" role="option" aria-selected="'+(index===selectedIndex?'true':'false')+'" data-ggv24-index="'+index+'"><span class="ggv24-command-icon">'+escapeHTML(item.icon)+'</span><span class="ggv24-command-copy"><b>'+escapeHTML(item.title)+'</b><small>'+escapeHTML(item.description)+'</small></span><span class="ggv24-command-arrow">↗</span></button>').join(''):'<div class="ggv24-command-empty">Nenhum resultado. Tente outro nome.</div>';
    const count=$('ggv24CommandCount');if(count)count.textContent=paletteItems.length+' '+(paletteItems.length===1?'opção':'opções');
  }

  function openPalette(){
    createPalette();const shell=$('ggv24CommandPalette');if(!shell)return;
    shell.hidden=false;document.body.classList.add('ggv24-palette-open');selectedIndex=0;
    if($('ggv24CommandInput'))$('ggv24CommandInput').value='';
    renderPalette();requestAnimationFrame(()=>$('ggv24CommandInput')?.focus());
  }

  function closePalette(){
    const shell=$('ggv24CommandPalette');if(!shell||shell.hidden)return;
    shell.hidden=true;document.body.classList.remove('ggv24-palette-open');
  }

  function activatePaletteItem(index){
    const item=paletteItems[index];if(!item)return;closePalette();
    try{item.run();}catch(error){console.error('Game Guess navigation:',error);}
  }

  function bindKeyboard(){
    document.addEventListener('keydown',event=>{
      const paletteOpen=!$('ggv24CommandPalette')?.hidden;
      if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();paletteOpen?closePalette():openPalette();return;}
      if(!paletteOpen)return;
      if(event.key==='Escape'){event.preventDefault();closePalette();}
      if(event.key==='ArrowDown'||event.key==='ArrowUp'){event.preventDefault();selectedIndex=(selectedIndex+(event.key==='ArrowDown'?1:-1)+paletteItems.length)%Math.max(1,paletteItems.length);renderPalette();$('ggv24CommandList')?.querySelectorAll('[data-ggv24-index]')[selectedIndex]?.scrollIntoView({block:'nearest'});}
      if(event.key==='Enter'){event.preventDefault();activatePaletteItem(selectedIndex);}
    });
  }

  function init(){
    injectQuickbar();createPalette();bindKeyboard();
    const home=$('homeScreen');
    if(home&&'MutationObserver'in window){const observer=new MutationObserver(()=>{if(!$('ggv24Quickbar'))injectQuickbar();});observer.observe(home,{childList:true,subtree:false});}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
  window.GameGuessExperienceV24={openSearch:openPalette,closeSearch:closePalette};
})();