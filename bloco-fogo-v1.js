/* BlocoFogo tático — FPS tático 5x5 contra bots, original do Game Guess.
   Gênero tático com bomba, agentes e economia; nome, mapas, agentes e artes próprios.
   Carregado sob demanda pelo menu do Bloco FPS; Three.js 0.160.0 (cdnjs) compartilhado. */
(() => {
'use strict';
let overlay=null,isOpen=false,threeReady=null,rafId=0,prevOverflow='';
const settings=(()=>{const d={sens:1,volume:.8,muted:false,fov:75,cross:'#ffffff',crossGap:9,quality:(matchMedia('(pointer:coarse)').matches||innerWidth<900)?'media':'alta'};
 try{return Object.assign(d,JSON.parse(localStorage.getItem('blocoFogoSettings')||'{}'))}catch(e){return d}})();
function saveSettings(){try{localStorage.setItem('blocoFogoSettings',JSON.stringify(settings))}catch(e){}}
function loadThree(){
 if(window.THREE)return Promise.resolve();
 if(threeReady)return threeReady;
 threeReady=new Promise((res,rej)=>{const s=document.createElement('script');
  s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.min.js';
  s.onload=()=>window.THREE?res():rej(new Error('three'));s.onerror=()=>{threeReady=null;rej(new Error('three'))};
  document.head.appendChild(s)});
 return threeReady;
}
function buildDom(){
 if(overlay)return;
 overlay=document.createElement('div');overlay.id='bfogoOverlay';
 overlay.innerHTML=`
 <div id="bfogoGame">
  <div id="bfogoScope" hidden></div><div id="bfogoHurt"></div><div id="bfogoFlash"></div><div id="bfogoUltFx"></div><div id="bfogoCast" hidden><span></span><i></i></div>
  <div id="bfogoDmgDir"><i></i></div><div id="bfogoCross"></div>
  <canvas id="bfogoMap" width="128" height="144" aria-label="Minimapa"></canvas>
  <div class="bfogo-box" id="bfogoTop"></div><div id="bfogoFeed"></div><div id="bfogoMsg"></div>
  <div id="bfogoBar" hidden><i></i></div>
  <div class="bfogo-box" id="bfogoStat"></div><div class="bfogo-box" id="bfogoAmmo"></div>
  <div id="bfogoAbil"></div>
  <div id="bfogoBuy" hidden><span id="bfogoBuyTxt"></span>
    <button id="bfogoShopbtn" type="button">🛒 Loja</button>
    <button id="bfogoReady" type="button">Pronto ▶</button></div>
  <div id="bfogoSlots"></div><div id="bfogoTouch"></div>
  <div id="bfogoTopBtns">
    <button id="bfogoScoreBtn" type="button" title="Placar (Tab)">☰</button>
    <button id="bfogoPauseBtn" type="button" title="Pausar">⏸</button>
    <button id="bfogoCloseBtn" type="button" title="Sair">✕</button>
  </div>
  <div id="bfogoLock"><div>🖱️ Clique para mirar<small>O mouse fica capturado; Esc pausa a partida</small></div></div>
  <div id="bfogoScorePanel"><div id="bfogoScoreCard"></div></div>
  <div class="bfogo-panel" id="bfogoMenu"><div class="bfogo-wrap bfogo-home">
   <h1>Lobby · BlocoFogo</h1>
   <div class="bfogo-sub">Tático 5×5 contra bots · plante ou desarme a bomba</div>
   <div id="bfogoErr" hidden></div>
   <button class="bfogo-go bfogo-play" id="bfogoPlay" type="button">▶ Iniciar partida</button>
   <div class="bfogo-pick"><span>Equipes 5×5</span><div class="bfogo-teams" id="bfogoTeams"></div></div>
   <div class="bfogo-pick"><span>Agente</span><div class="bfogo-grid bfogo-chips" id="bfogoAgents"></div></div>
   <div class="bfogo-pick"><span>Mapa</span><div class="bfogo-grid bfogo-chips" id="bfogoMaps"></div></div>
   <div class="bfogo-pick"><span>Modo</span><div class="bfogo-grid bfogo-chips" id="bfogoModes"></div></div>
   <div id="bfogoRank" class="bfogo-help"></div>
   <details class="bfogo-more"><summary>Mais opções</summary>
     <div class="bfogo-pick"><span>Dificuldade</span><div class="bfogo-grid bfogo-chips" id="bfogoDiffs"></div></div>
     <div class="bfogo-pick"><span>Skin das armas</span><div class="bfogo-grid bfogo-chips" id="bfogoSkins"></div></div>
     <div class="bfogo-row">
       <label>Sensibilidade <input id="bfogoSens" type="range" min="40" max="220"></label>
       <label>Volume <input id="bfogoVolMenu" type="range" min="0" max="100"></label>
       <label>Campo de visão <input id="bfogoFov" type="range" min="65" max="95"></label>
       <label>Mira <select id="bfogoCrossSel">
         <option value="#ffffff">Branca</option><option value="#7CFC00">Verde</option>
         <option value="#00e5ff">Ciano</option><option value="#ffcc4d">Amarela</option><option value="#ff5a4f">Vermelha</option>
       </select></label>
       <label>Abertura da mira <input id="bfogoCrossGap" type="range" min="5" max="16"></label>
       <label>Gráficos <select id="bfogoQuality">
         <option value="baixa">Baixa (celular fraco)</option><option value="media">Média</option><option value="alta">Alta</option>
       </select></label>
     </div>
   </details>
   <details class="bfogo-more"><summary>Como jogar</summary>
     <div class="bfogo-help">Cada rodada começa com <b>40 s de compra</b> na base: abra a <b>Loja</b>, compre armas, colete e habilidades e toque <b>Pronto</b> para começar antes. Vence quem fizer <b>5 rodadas</b>; os lados trocam após a 4ª.<br>
     PC: WASD anda · Shift silencioso · Ctrl/C agacha · Espaço pula · mouse mira/atira · botão direito aproxima · R recarrega · 1–4 arma · Q/E habilidades · X suprema · F (segurar) planta/desarma · G larga/pega · Z ping · B loja · Tab placar · Esc pausa.<br>
     Celular: joystick + arrastar para mirar + botões agrupados à direita; toque no minimapa para pingar. Vire a tela de lado.</div>
   </details>
   <button id="bfogoExitMenu" type="button">Voltar ao Game Guess</button>
  </div></div>
  <div class="bfogo-panel" id="bfogoShop" hidden><div class="bfogo-wrap">
   <div id="bfogoShopHead"></div><h2 id="bfogoMoney"></h2><div id="bfogoShopTabs" class="bfogo-row"></div>
   <div class="bfogo-row"><button id="bfogoUndo" type="button">↩ Desfazer compra</button>
   <span class="bfogo-help">Desfazer só vale nesta fase de compra. Colete não rebaixa: o pesado cobra só a diferença.</span></div>
   <div id="bfogoList" class="bfogo-wrap"></div>
   <div class="bfogo-row"><button id="bfogoCloseShop" type="button">Fechar loja</button><button class="bfogo-go" id="bfogoReadyShop" type="button">Pronto ▶ começar</button></div>
  </div></div>
  <div class="bfogo-panel" id="bfogoPause" hidden><div class="bfogo-wrap">
   <h2>⏸️ Pausado</h2>
   <div class="bfogo-row"><label>Volume <input id="bfogoVolPause" type="range" min="0" max="100"></label>
   <label>Sensibilidade <input id="bfogoSensPause" type="range" min="40" max="220"></label></div>
   <button class="bfogo-go" id="bfogoResume" type="button">▶ Continuar</button>
   <button id="bfogoRestart" type="button">↻ Reiniciar partida</button>
   <button id="bfogoQuitPause" type="button">Sair para o menu</button>
  </div></div>
  <div class="bfogo-panel" id="bfogoEnd" hidden><div class="bfogo-wrap">
   <h2 id="bfogoEndTitle"></h2><div id="bfogoEndBody"></div>
   <button class="bfogo-go" id="bfogoAgain" type="button">↻ Jogar de novo</button>
   <button id="bfogoEndMenu" type="button">Trocar agente/mapa</button>
   <button id="bfogoEndExit" type="button">Sair</button>
  </div></div>
 </div>`;
 document.body.appendChild(overlay);
 choices('bfogoAgents','agent',Object.entries(AG).map(([n,a])=>[n,a.icon+' '+a.d.split('·')[0].trim()]));
 choices('bfogoMaps','map',[['Porto Antigo','Pontos A · B · C'],['Oásis','Teleportadores A ↔ B'],['Cidade Alta','Prédios, pontes e ruas'],['Fundição','Fábrica, meio forte e C']]);
 choices('bfogoModes','mode',[['Tático','5 rodadas'],['Curto','3 rodadas'],['Treino','Mata-mata']]);
 choices('bfogoDiffs','diff',Object.entries(DIFFS).map(([n,d])=>[d.label,d.desc]));
 choices('bfogoSkins','skin',Object.keys(SKINS).map(n=>[n,'Só visual']));
 const syncSettings=()=>{
  $('bfogoSens').value=settings.sens*100;$('bfogoSensPause').value=settings.sens*100;
  $('bfogoVolMenu').value=settings.volume*100;$('bfogoVolPause').value=settings.volume*100;
  $('bfogoFov').value=settings.fov;$('bfogoQuality').value=settings.quality;$('bfogoCrossSel').value=settings.cross;$('bfogoCrossGap').value=settings.crossGap;
  const c=$('bfogoCross');c.style.setProperty('--cc',settings.cross);c.style.setProperty('--cg',settings.crossGap+'px');
  applyVolume();
 };
 const onSens=e=>{settings.sens=e.target.value/100;saveSettings();syncSettings()};
 const onVol=e=>{settings.volume=e.target.value/100;settings.muted=settings.volume===0;saveSettings();syncSettings()};
 $('bfogoSens').oninput=onSens;$('bfogoSensPause').oninput=onSens;
 $('bfogoVolMenu').oninput=onVol;$('bfogoVolPause').oninput=onVol;
 $('bfogoFov').oninput=e=>{settings.fov=+e.target.value;saveSettings();syncSettings()};
 $('bfogoCrossSel').onchange=e=>{settings.cross=e.target.value;saveSettings();syncSettings()};
 $('bfogoCrossGap').oninput=e=>{settings.crossGap=+e.target.value;saveSettings();syncSettings()};
 $('bfogoQuality').onchange=e=>{settings.quality=e.target.value;saveSettings();applyQuality();if(R&&scene)buildLevel()};
 $('bfogoPlay').onclick=startFromMenu;
 $('bfogoAgain').onclick=()=>{$('bfogoEnd').hidden=true;startFromMenu(true)};
 $('bfogoEndMenu').onclick=()=>{$('bfogoEnd').hidden=true;showMenu()};
 $('bfogoEndExit').onclick=closeGame;$('bfogoExitMenu').onclick=closeGame;$('bfogoCloseBtn').onclick=closeGame;
 $('bfogoPauseBtn').onclick=()=>{if(state==='play'&&!paused)togglePause()};
 $('bfogoResume').onclick=()=>{if(paused)togglePause()};
 $('bfogoRestart').onclick=()=>{paused=false;$('bfogoPause').hidden=true;newMatch()};
 $('bfogoQuitPause').onclick=()=>{paused=false;$('bfogoPause').hidden=true;showMenu()};
 $('bfogoScoreBtn').onclick=()=>toggleScore();
 $('bfogoShopbtn').onclick=()=>openShop(!shopOpen);
 $('bfogoReady').onclick=readyBuy;$('bfogoReadyShop').onclick=readyBuy;
 $('bfogoMap').addEventListener('pointerdown',e=>{const r=e.target.getBoundingClientRect();pingAt((e.clientX-r.left)/r.width*GW*CS,(e.clientY-r.top)/r.height*GH*CS)});
 $('bfogoCloseShop').onclick=()=>openShop(false);
 $('bfogoUndo').onclick=undoBuy;
 $('bfogoLock').addEventListener('mousedown',e=>{e.preventDefault();requestLock()});
 $('bfogoScorePanel').addEventListener('mousedown',()=>toggleScore(false));
 syncSettings();
 bindInput();buildTouch();
}
function showMenu(){
 state='menu';paused=false;shopOpen=false;firing=false;
 if(document.exitPointerLock)document.exitPointerLock();
 renderLobbyTeams();
 $('bfogoMenu').hidden=false;$('bfogoShop').hidden=true;$('bfogoPause').hidden=true;$('bfogoEnd').hidden=true;
 $('bfogoLock').style.display='none';toggleScore(false);
 if(R&&scene){buildGrid();buildLevel();viewModel('Recruta')}
}
let lobbyCountdown=null;
function startFromMenu(instant=false){
 if(lobbyCountdown)return;
 initAudio();
 const begin=()=>{lobbyCountdown=null;const b=$('bfogoPlay');if(b){b.disabled=false;b.textContent='▶ Iniciar partida'}
  $('bfogoMenu').hidden=true;$('bfogoEnd').hidden=true;$('bfogoFeed').textContent='';
  paused=false;resize();newMatch();};
 if(instant){begin();return;}
 let n=3;const btn=$('bfogoPlay');btn.disabled=true;
 const tick=()=>{btn.textContent='Partida iniciando em '+n+'…';if(n--<=0){begin();return}lobbyCountdown=setTimeout(tick,700)};
 tick();
}
async function openGame(cfg){
 buildDom();
 if(cfg){
  if(AG[cfg.agent])sel.agent=cfg.agent;
  if(MAPS[cfg.map])sel.map=cfg.map;
  if(['Tático','Curto','Treino'].includes(cfg.mode))sel.mode=cfg.mode;
  if(cfg.diff)sel.diff=cfg.diff;
  if(cfg.teams&&cfg.teams.ally&&cfg.teams.foe)lobbyTeams=cfg.teams;else makeLobbyTeams();
  // sincroniza os chips do lobby interno com a seleção recebida
  [['bfogoAgents',sel.agent],['bfogoMaps',sel.map],['bfogoModes',sel.mode],['bfogoDiffs',sel.diff]].forEach(([id,val])=>{
   const el=$(id);if(el)[...el.children].forEach(c=>c.setAttribute('aria-pressed',c.querySelector('b')&&c.querySelector('b').textContent===val));});
  renderLobbyTeams();
 }
 if(isOpen)return;
 isOpen=true;prevOverflow=document.body.style.overflow;document.body.style.overflow='hidden';
 overlay.classList.add('open');
 const err=$('bfogoErr');err.hidden=true;
 try{await loadThree()}catch(e){
  err.hidden=false;err.textContent='Não foi possível carregar o motor 3D (Three.js). Verifique a conexão e tente abrir de novo.';
  return;
 }
 if(!isOpen)return;
 if(!R)initEngine();
 if(cfg){updateRank();resize();startFromMenu(true)}else{showMenu();updateRank();resize()}
 if(!rafId){prev=performance.now();rafId=requestAnimationFrame(loop)}
}
function closeGame(){
 isOpen=false;state='menu';paused=false;shopOpen=false;firing=false;useHeld=false;
 if(document.exitPointerLock)document.exitPointerLock();
 if(overlay)overlay.classList.remove('open');
 document.body.style.overflow=prevOverflow||'';
 disposeEngine();
}
function requestLock(){
 if(!R||matchMedia('(pointer:coarse)').matches)return;
 try{const p=R.domElement.requestPointerLock();if(p&&p.catch)p.catch(()=>{})}catch(e){}
}

let T=null,$=id=>document.getElementById(id),rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* ---------- dados ---------- */
// nome, categoria, preço, dano, cabeça (x), intervalo, pente, recarga, espalhamento, projéteis, automática, zoom
const W={};
[['Recruta','Pistolas',0,26,3,.16,12,1.5,.012],['Toco','Pistolas',300,12,2,.5,2,1.6,.075,8],['Rajada','Pistolas',450,26,3,.09,13,1.5,.03,1,1],['Sombra','Pistolas',500,30,3.5,.15,15,1.5,.007],['Duelo','Pistolas',600,39,3.6,.3,8,1.6,.01],['Trovão','Pistolas',800,55,2.9,.4,6,2.2,.008],
['Vespa','Submetralhadoras',1100,27,2.4,.063,20,2.2,.035,1,1],['Zumbido','Submetralhadoras',1600,26,3,.075,30,2.2,.022,1,1],
['Marreta','Escopetas',850,20,1.7,.9,5,2.4,.065,12],['Trator','Escopetas',1850,17,2,.28,7,2.2,.07,12,1],
['Mastim','Fuzis',2050,35,3.3,.105,24,2.4,.02,1,1],['Vigia','Fuzis',2250,65,3,.2,12,2.3,.004,1,0,45],['Lince','Fuzis',2600,38,3.5,.1,28,2.4,.014,1,1,55],['Corvo','Fuzis',2900,39,4,.091,30,2.4,.011,1,1,55],['Fúria','Fuzis',2900,40,4,.103,25,2.5,.014,1,1,55],
['Falcão','Precisão',950,101,2,.8,5,2.5,.002,1,0,32],['Gavião','Precisão',2400,140,2,1.1,2,3,.002,1,0,28],['Águia','Precisão',4700,150,1.7,1.6,5,3.6,.001,1,0,18],
['Britadeira','Metralhadoras',1600,30,2.4,.078,50,3.2,.03,1,1],['Colosso','Metralhadoras',3200,38,2.5,.068,100,4.8,.028,1,1],
['Faca','Corpo a corpo',0,50,2,.5,0,0,0]
].forEach(a=>W[a[0]]={n:a[0],cat:a[1],price:a[2],dmg:a[3],hs:a[4],rate:a[5],mag:a[6],rel:a[7],spread:a[8],pel:a[9]||1,auto:!!a[10],zoom:a[11]||0});
const AG={
 Brisa:{icon:'💨',c:0x39c6e8,d:'Duelista · mobilidade e cura própria',q:['Investida','dash',2,150],e:['Salto alto','leap',2,200],ult:['Vendaval','Velocidade, cargas de movimento e cura própria',6]},
 Muralha:{icon:'🧱',c:0x8b6cf0,d:'Controlador · fumaça e parede',q:['Fumaça','smoke',2,200],e:['Barreira','wall',1,300],ult:['Fortaleza','Fumaça grande, barreira e escudo',6]},
 Farol:{icon:'📡',c:0xf0b33c,d:'Iniciador · reconhecimento e clarão',q:['Sonar','sonar',2,150],e:['Clarão','blind',2,250],ult:['Varredura','Revela todos os inimigos por 6 s',5]},
 Brasa:{icon:'🔥',c:0xe8603c,d:'Sentinela · torre, armadilha e apoio',q:['Torre de brasas','turret',1,250],e:['Armadilha de brasas','trap',2,200],ult:['Chuva de brasas','Chamas no alvo e cura dos aliados próximos',7]},
 Lume:{icon:'✨',c:0xffd23c,d:'Duelista · clarão e entrada rápida',q:['Clarão cegante','blind',2,200],e:['Investida luminosa','dash',1,200],ult:['Eclipse','Cega inimigos próximos e ganha velocidade',6]},
 'Névoa':{icon:'🌫️',c:0x7fd4c1,d:'Controladora · fumaça e zona lenta',q:['Névoa densa','smoke',2,150],e:['Pântano','slow',1,250],ult:['Maré baixa','Fumaça enorme que também desacelera',6]},
 Eco:{icon:'🦇',c:0x5c8aff,d:'Iniciador · sonar e armadilha sônica',q:['Pulso eco','sonar',2,150],e:['Mina sônica','trap',2,200],ult:['Onda total','Revela e cega inimigos próximos',6]},
 Sopro:{icon:'🍃',c:0x6fe07a,d:'Suporte · cura e cobertura',q:['Sopro vital','heal',2,200],e:['Cortina verde','smoke',1,250],ult:['Primavera','Cura toda a equipe próxima',6]},
 'Faísca':{icon:'🧨',c:0xff8a3c,d:'Duelista · explosivos e mobilidade',q:['Granada de fogo','nade',2,250],e:['Salto explosivo','leap',1,200],ult:['Bombardeio','Chuva de fogo no alvo',7]},
 'Vigia':{icon:'🛡️',c:0xb8c4d4,d:'Sentinela · torre e barreira',q:['Torre vigia','turret',1,250],e:['Muro de aço','wall',1,300],ult:['Bastião','Escudo máximo e segunda torre',6]}};
// retângulos abertos [x1,y1,x2,y2]; o resto é parede. caixas [x,y,altura]
const MAPS={
 'Porto Antigo':{wall:'#9e3d2e',sky:['#7fa8c9','#c7d8e2','#e8e2d2'],ground:'#8a6a4a',
  open:[[11,30,20,34],[12,1,19,5],[2,5,10,13],[21,5,29,13],[3,14,6,29],[6,27,11,30],[25,14,28,29],[20,27,25,30],[14,14,17,29],[10,17,13,19],[9,13,11,19],[18,17,22,19],[20,13,22,19],[7,2,12,4],[7,4,9,5],[19,2,24,4],[22,4,24,5],[15,5,16,14]],
  box:[[4,8,1.2],[5,8,1.2],[8,11,2.4],[3,12,1.2],[26,8,1.2],[27,8,1.2],[23,11,2.4],[28,6,1.2],[15,22,1.2],[16,16,1.2],[4,21,1.2],[27,21,2.4]],
  A:[2,5,10,13],B:[21,5,29,13]},
 'Oásis':{wall:'#c99a5b',sky:['#6fa8cf','#cfe4ee','#f2e4c4'],ground:'#b98d5a',
  open:[[11,30,20,34],[12,1,19,5],[2,6,9,14],[22,8,29,15],[2,14,4,31],[4,29,11,31],[27,15,29,25],[20,23,29,25],[20,25,22,31],[12,16,19,23],[14,23,17,29],[9,18,12,19],[7,14,9,19],[19,17,24,18],[23,15,24,18],[5,2,12,3],[5,3,7,6],[19,2,26,3],[24,3,26,8],[15,5,16,16]],
  box:[[4,9,1.2],[7,11,2.4],[8,8,1.2],[24,11,1.2],[25,11,1.2],[27,13,2.4],[14,19,2.4],[17,20,1.2],[16,26,1.2],[3,22,1.2]],
  A:[2,6,9,14],B:[22,8,29,15]}};
MAPS['Cidade Alta']={wall:'#8a5a48',sky:['#6f9fd0','#cfe0ea','#eee0c8'],ground:'#7a6a58',theme:'cidade',
 open:[[11,30,20,34],[12,1,19,5],[2,4,10,12],[22,4,29,12],[14,13,17,24],[3,13,6,29],[25,13,28,29],[6,27,11,30],[20,27,25,30],[7,15,13,17],[18,15,24,17],[9,20,14,22],[17,20,22,22],[15,5,16,13],[5,24,9,26],[22,24,26,26],[10,9,13,11],[18,9,21,11]],
 box:[[4,7,1.2],[8,10,2.4],[24,7,1.2],[27,10,2.4],[15,18,1.2],[5,20,2.4],[26,20,1.2],[12,28,1.2],[19,28,2.4],[15,14,1.2]],
 plat:[[6,8,.6],[25,8,.6],[14,21,.6],[17,21,1.2],[15,16,.6]],
 door:[[15,12],[8,16],[23,16],[15,24]],
 mid:[15,19],C:[14,18,17,22],rope:[14,21],teleport:[[3,11],[28,11]],A:[2,4,10,12],B:[22,4,29,12]};
MAPS['Fundição']={wall:'#6e4a3a',sky:['#8a7a8a','#d8c4b4','#f0d8b8'],ground:'#5e5248',theme:'fundicao',
 open:[[11,30,20,34],[12,1,19,5],[2,5,9,13],[22,6,29,14],[12,14,19,23],[2,15,5,29],[26,16,29,29],[5,27,11,30],[20,27,26,30],[6,17,12,19],[19,18,25,20],[14,23,17,29],[15,5,16,14],[8,10,12,12],[19,10,23,12],[6,23,10,25],[21,23,25,25],[3,13,5,16],[26,14,28,17]],
 box:[[4,8,2.4],[7,11,1.2],[24,9,1.2],[27,12,2.4],[15,17,2.4],[13,20,1.2],[18,20,1.2],[4,21,1.2],[27,22,2.4],[15,26,1.2]],
 plat:[[5,9,.6],[25,10,.6],[14,18,.6],[17,18,1.2],[15,24,.6]],
 door:[[15,13],[9,18],[22,19],[15,23]],
 mid:[15,18],C:[13,16,18,21],rope:[17,18],A:[2,5,9,13],B:[22,6,29,14]};
const DIFFS={
 Recruta:{label:'Recruta',desc:'Reação lenta, mira imprecisa',react:[.85,1.3],acc:.55,speed:3.7,burst:2},
 Veterano:{label:'Veterano',desc:'Reação e mira equilibradas',react:[.5,.85],acc:.8,speed:4.1,burst:3},
 Elite:{label:'Elite',desc:'Reação rápida, mira precisa',react:[.28,.5],acc:1.1,speed:4.45,burst:4}};
const RESERVE={Pistolas:60,Submetralhadoras:90,Escopetas:24,Fuzis:90,'Precisão':20,Metralhadoras:200};
const FALLOFF={Pistolas:[14,.55],Submetralhadoras:[13,.5],Escopetas:[7,.25],Fuzis:[26,.75],'Precisão':[60,1],Metralhadoras:[22,.7]};
Object.values(W).forEach(w=>{w.reserve=RESERVE[w.cat]||0;w.fall=FALLOFF[w.cat]||[30,.8]});
const SKINS={'Padrão':[0x565f6e,0x8a5a34],'Lava':[0xe8502a,0x2a1a18],'Ouro':[0xe6b422,0x3a2c10],'Neon':[0x7a3cf0,0x18e0c8]};
MAPS['Porto Antigo'].plat=[[6,8,.6],[25,8,.6],[14,22,.6],[17,22,1.2]];
MAPS['Porto Antigo'].door=[[15,13],[10,18],[21,18]];
MAPS['Porto Antigo'].box.push([14,25,1.2],[17,16,1.2],[9,6,1.2],[22,6,1.2]);
MAPS['Porto Antigo'].mid=[15,21];MAPS['Porto Antigo'].C=[14,20,17,24];MAPS['Porto Antigo'].rope=[14,21];
MAPS['Oásis'].plat=[[6,11,.6],[23,13,.6],[13,22,.6],[18,17,1.2]];
MAPS['Oásis'].door=[[15,15],[11,18],[20,17]];
MAPS['Oásis'].box.push([6,10,1.2],[18,22,1.2],[12,17,1.2],[28,10,1.2]);
MAPS['Oásis'].mid=[15,19];MAPS['Oásis'].teleport=[[3,13],[28,14]];
const GW=32,GH=36,CS=2;
let sel={agent:'Brisa',map:'Porto Antigo',skin:'Padrão',diff:'Veterano',mode:'Tático'},M,H,doorCells=new Set(),doorMeshes=[];
let lobbyTeams=null;
function makeLobbyTeams(){
 const names=Object.keys(AG),others=names.filter(n=>n!==sel.agent);
 const sh=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
 const ally=[sel.agent,...sh(others).slice(0,4)];
 const foe=sh(names).slice(0,5);
 lobbyTeams={ally:['Você','Lia','Caio','Nina','Téo'].map((name,i)=>({name,agent:ally[i]})),
             foe:['Rex','Vera','Iuri','Zara','Ode'].map((name,i)=>({name,agent:foe[i]}))};
 return lobbyTeams;
}
function renderLobbyTeams(){
 const el=$('bfogoTeams');if(!el)return;
 if(!lobbyTeams||lobbyTeams.ally[0].agent!==sel.agent)makeLobbyTeams();
 const col=(title,team,cls)=>'<div class="bfogo-team '+cls+'"><b>'+title+'</b><ul>'+
  team.map(u=>'<li><span>'+AG[u.agent].icon+'</span><b>'+u.name+'</b><small>'+u.agent+'</small></li>').join('')+'</ul></div>';
 el.innerHTML=col('Sua equipe',lobbyTeams.ally,'ally')+col('Adversários',lobbyTeams.foe,'foe');
}
/* ---------- grade: colisão, visão, caminhos ---------- */
function buildGrid(){M=MAPS[sel.map];H=[];for(let y=0;y<GH;y++)H.push(new Array(GW).fill(5));
 M.open.forEach(r=>{for(let y=r[1];y<=r[3];y++)for(let x=r[0];x<=r[2];x++)H[y][x]=0});
 (M.plat||[]).forEach(b=>H[b[1]][b[0]]=b[2]);M.box.forEach(b=>H[b[1]][b[0]]=b[2]);
 doorCells=new Set((M.door||[]).map(d=>d[0]+','+d[1]));
 (M.door||[]).forEach(d=>H[d[1]][d[0]]=3)}
const cell=v=>Math.floor(v/CS),hAt=(x,z)=>{const i=cell(x),j=cell(z);return i<0||j<0||i>=GW||j>=GH?5:H[j][i]};
const groundAt=(x,z)=>{const h=hAt(x,z);return h>=5?0:h};
function free(x,z,r=.42,uy=0){for(const [cx,cz] of [[x-r,z-r],[x+r,z-r],[x-r,z+r],[x+r,z+r]]){
 const h=hAt(cx,cz);if(h>=5||h>uy+.66)return false}return true}
function move(u,dx,dz){const uy=u===me?py:(u.y||0);
 if(free(u.x+dx,u.z,.42,uy))u.x+=dx;else u.blocked=true;
 if(free(u.x,u.z+dz,.42,uy))u.z+=dz;else u.blocked=true}
function rayWall(o,d,max){for(let t=0;t<max;t+=.2){const x=o.x+d.x*t,y=o.y+d.y*t,z=o.z+d.z*t;if(y<0||(y<5&&y<hAt(x,z)))return t}return max}
let smokes=[];
function smoked(a,b){return smokes.some(s=>{const dx=b.x-a.x,dz=b.z-a.z,k=clamp(((s.x-a.x)*dx+(s.z-a.z)*dz)/(dx*dx+dz*dz||1),0,1);return Math.hypot(a.x+dx*k-s.x,a.z+dz*k-s.z)<s.r})}
function sees(a,b){const dx=b.x-a.x,dz=b.z-a.z,dist=Math.hypot(dx,dz)||.01;
 const ay=(a===me?py:(a.y||0))+1.6,by=(b===me?py:(b.y||0))+1.3;
 const o={x:a.x,y:ay,z:a.z},d={x:dx/dist,y:(by-ay)/dist,z:dz/dist};
 return rayWall(o,d,dist)>=dist&&!smoked(a,b)}
function path(sx,sz,tx,tz){const s=cell(sx)+cell(sz)*GW,t=cell(tx)+cell(tz)*GW,prev=new Int32Array(GW*GH).fill(-1),q=[t];prev[t]=t;
 const pass=(x,y)=>x>=0&&y>=0&&x<GW&&y<GH&&(H[y][x]<3||doorCells.has(x+','+y));
 for(let h=0;h<q.length&&prev[s]<0;h++){const c=q[h],x=c%GW,y=c/GW|0;
  for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,ny=y+b,n=nx+ny*GW;
   if(pass(nx,ny)&&prev[n]<0&&H[y][x]-H[ny][nx]<=1.35){prev[n]=c;q.push(n)}}}
 const out=[];if(prev[s]<0)return out;
 for(let c=s;c!==t;){c=prev[c];out.push({x:(c%GW+.5)*CS,z:((c/GW|0)+.5)*CS})}return out}
const center=r=>({x:(r[0]+r[2]+1)*CS/2,z:(r[1]+r[3]+1)*CS/2}),inRect=(u,r)=>cell(u.x)>=r[0]&&cell(u.x)<=r[2]&&cell(u.z)>=r[1]&&cell(u.z)<=r[3];
function nearFree(p){for(let i=0;i<40;i++){const x=p.x+rnd(-5,5),z=p.z+rnd(-5,5);if(free(x,z,.6))return{x,z}}return p}
/* ---------- render ---------- */
let root,R,cam,vScene,vCam,scene,level,vm,muzzle,kick=0,swing=0;
const QUALITY={baixa:{pr:1,shadow:512,aniso:2,decor:.45},media:{pr:1.5,shadow:1024,aniso:4,decor:.75},alta:{pr:2,shadow:2048,aniso:8,decor:1}};
const q=()=>QUALITY[settings.quality]||QUALITY.media;
function applyQuality(){if(!R)return;R.setPixelRatio(Math.min(window.devicePixelRatio||1,q().pr));R.shadowMap.enabled=settings.quality!=='baixa';resize()}
let skinA,skinB,steel,glove,sleeve,skinC;
function resize(){if(!R||!root)return;const w=root.clientWidth||800,h=root.clientHeight||500;R.setSize(w,h);cam.aspect=vCam.aspect=w/h;cam.updateProjectionMatrix();vCam.updateProjectionMatrix()}
function initEngine(){
 T=window.THREE;root=$('bfogoGame');
 R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
 R.setPixelRatio(Math.min(window.devicePixelRatio||1,q().pr));
 if('outputColorSpace' in R&&T.SRGBColorSpace)R.outputColorSpace=T.SRGBColorSpace;
 R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.08;
 R.shadowMap.enabled=settings.quality!=='baixa';R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.autoClear=false;
 root.prepend(R.domElement);
 cam=new T.PerspectiveCamera(settings.fov,1,.1,400);cam.rotation.order='YXZ';
 vScene=new T.Scene();vCam=new T.PerspectiveCamera(60,1,.02,10);
 vScene.add(new T.HemisphereLight(0xdfeaff,0x55403a,1.15));const vl=new T.DirectionalLight(0xffe0bd,1.6);vl.position.set(-2,3,1);vScene.add(vl);
 skinA=std(0x565f6e,{metalness:.55,roughness:.35});skinB=std(0xffffff,{map:TEX.planks('#8a5a34','rgba(50,28,12,.5)'),roughness:.6});
 steel=std(0xffffff,{map:TEX.metal('#2a2f3a'),metalness:.65,roughness:.38});glove=std(0x2a2f3c);sleeve=std(0x2c5c9a);skinC=std(0xd9a27e);
 const sk=SKINS[sel.skin];skinA.color.setHex(sk[0]);skinB.color.setHex(sel.skin==='Padrão'?0xffffff:sk[1]);
 vm=new T.Group();vScene.add(vm);
 resize();
}
function disposeScene(sc){if(!sc)return;sc.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m.map)m.map.dispose();m.dispose()})}})}
function disposeEngine(){
 if(rafId)cancelAnimationFrame(rafId);rafId=0;
 disposeScene(scene);disposeScene(vScene);scene=level=vScene=vm=null;
 if(R){R.dispose();R.domElement.remove();R=null}
 units=[];effects=[];fx=[];smokes=[];dropped=[];projectiles=[];
}
const std=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.7},o));
function mesh(geo,m,x,y,z,p){const o=new T.Mesh(geo,m);o.position.set(x,y,z);p.add(o);return o}
const bx=(a,b,c,m,x,y,z,p)=>mesh(new T.BoxGeometry(a,b,c),m,x,y,z,p);
const cyl=(r,l,m,x,y,z,p)=>{const o=mesh(new T.CylinderGeometry(r,r,l,14),m,x,y,z,p);o.rotation.x=Math.PI/2;return o};
function tex(fn,rx=1,ry=1){const c=document.createElement('canvas');c.width=c.height=256;fn(c.getContext('2d'));const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);if('colorSpace' in t&&T.SRGBColorSpace)t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function noise(g,base,n){g.fillStyle=base;g.fillRect(0,0,256,256);for(let i=0;i<n;i++){g.fillStyle=Math.random()<.5?'rgba(0,0,0,.09)':'rgba(255,255,255,.09)';g.fillRect(rnd(0,256),rnd(0,256),rnd(1,4),rnd(1,4))}}
/* texturas procedurais (canvas) — madeira, tijolo, telha, terra, concreto, metal */
function grain(g,n,a){for(let i=0;i<n;i++){g.fillStyle=Math.random()<.5?`rgba(0,0,0,${a})`:`rgba(255,255,255,${a})`;g.fillRect(rnd(0,256),rnd(0,256),rnd(1,5),rnd(1,3))}}
const TEX={
 planks:(base,dark)=>tex(g=>{g.fillStyle=base;g.fillRect(0,0,256,256);for(let x=0;x<256;x+=36){g.fillStyle='rgba(255,255,255,.07)';g.fillRect(x,0,16,256);g.fillStyle=dark;g.fillRect(x+33,0,3,256);for(let i=0;i<7;i++){g.strokeStyle='rgba(0,0,0,.16)';g.beginPath();g.moveTo(x+rnd(3,30),0);g.lineTo(x+rnd(3,30),256);g.stroke()}}grain(g,900,.08)},1,2),
 brick:base=>tex(g=>{g.fillStyle='#cbb9a4';g.fillRect(0,0,256,256);for(let y=0;y<256;y+=28)for(let x=-32;x<256;x+=64){const ox=x+(y/28%2)*32;g.fillStyle=base;g.fillRect(ox+3,y+3,58,22);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(ox+3,y+3,58,5);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(ox+3,y+19,58,6)}grain(g,1200,.07)},1,2),
 roof:()=>tex(g=>{g.fillStyle='#5a4638';g.fillRect(0,0,256,256);for(let y=0;y<256;y+=30)for(let x=-20;x<256;x+=42){const ox=x+(y/30%2)*21;g.fillStyle=['#6e5540','#7d6248','#634c39'][(x+y)%3];g.fillRect(ox+2,y+2,38,26);g.fillStyle='rgba(0,0,0,.28)';g.fillRect(ox+2,y+22,38,6)}grain(g,700,.08)},2,1),
 dirt:base=>tex(g=>{g.fillStyle=base;g.fillRect(0,0,256,256);for(let i=0;i<46;i++){g.fillStyle=Math.random()<.5?'rgba(60,40,22,.20)':'rgba(255,235,200,.13)';g.beginPath();g.ellipse(rnd(0,256),rnd(0,256),rnd(12,52),rnd(6,24),rnd(0,3),0,7);g.fill()}for(let i=0;i<260;i++){g.fillStyle='rgba(70,90,45,.35)';g.fillRect(rnd(0,256),rnd(0,256),2,rnd(3,8))}grain(g,5200,.11)},GW/2,GH/2),
 concrete:()=>tex(g=>{g.fillStyle='#9a958c';g.fillRect(0,0,256,256);grain(g,4200,.09);g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=3;g.strokeRect(2,2,252,252);for(let i=0;i<8;i++){g.strokeStyle='rgba(0,0,0,.13)';g.beginPath();g.moveTo(rnd(0,256),0);g.lineTo(rnd(0,256),256);g.stroke()}},1,2),
 metal:base=>tex(g=>{g.fillStyle=base;g.fillRect(0,0,256,256);for(let x=0;x<256;x+=24){g.fillStyle='rgba(255,255,255,.16)';g.fillRect(x,0,8,256);g.fillStyle='rgba(0,0,0,.24)';g.fillRect(x+15,0,7,256)}grain(g,800,.07)},1,1),
 asphalt:()=>tex(g=>{g.fillStyle='#4a4d52';g.fillRect(0,0,256,256);grain(g,6000,.12);g.fillStyle='rgba(255,220,120,.75)';for(let y=0;y<256;y+=64)g.fillRect(122,y+8,12,34)},GW/2,GH/2),
 grass:base=>tex(g=>{g.fillStyle=base;g.fillRect(0,0,256,256);for(let i=0;i<2400;i++){g.fillStyle=['rgba(40,90,40,.5)','rgba(120,180,80,.45)','rgba(70,130,60,.5)'][i%3];g.fillRect(rnd(0,256),rnd(0,256),2,rnd(4,10))}grain(g,1500,.06)},GW/2,GH/2),
 stone:()=>tex(g=>{g.fillStyle='#8f8a82';g.fillRect(0,0,256,256);for(let y=0;y<256;y+=52)for(let x=-40;x<256;x+=84){const ox=x+(y/52%2)*42;g.fillStyle=['#9b968d','#87827a','#a39d93'][(x+y)%3];g.fillRect(ox+3,y+3,78,46);g.strokeStyle='rgba(0,0,0,.3)';g.strokeRect(ox+3,y+3,78,46)}grain(g,2600,.09)},1,2),
 glass:()=>tex(g=>{g.fillStyle='#274b5e';g.fillRect(0,0,256,256);for(let y=0;y<256;y+=64)for(let x=0;x<256;x+=64){g.fillStyle='rgba(160,215,235,.8)';g.fillRect(x+6,y+6,52,52);g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.moveTo(x+10,y+58);g.lineTo(x+38,y+6);g.lineTo(x+52,y+6);g.lineTo(x+24,y+58);g.fill()}},1,2),
 window:()=>tex(g=>{g.fillStyle='#3a2c20';g.fillRect(0,0,256,256);g.fillStyle='#b9d4de';g.fillRect(28,28,200,200);g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.moveTo(40,228);g.lineTo(140,28);g.lineTo(190,28);g.lineTo(90,228);g.fill();g.fillStyle='#f2ead8';g.fillRect(118,20,20,216);g.fillRect(20,118,216,20);g.strokeStyle='#241a12';g.lineWidth=10;g.strokeRect(24,24,208,208)}),
};
function pine(x,y,z,h,p){const g=new T.Group();g.position.set(x,y,z);p.add(g);
 const trunk=mesh(new T.CylinderGeometry(.13,.2,h*.32,7),std(0x5e4230,{roughness:.95}),0,h*.16,0,g);trunk.castShadow=true;
 [[.34,.30,1.15],[.58,.24,.88],[.8,.20,.58]].forEach(([yy,hh,r],i)=>{const c=mesh(new T.ConeGeometry(r*h*.42,h*hh,8),std([0x2e5d3a,0x356b42,0x3f7a4a][i],{roughness:.95}),0,h*yy,0,g);c.castShadow=true});
 return g}
function barrel(x,z,p){const b=mesh(new T.CylinderGeometry(.34,.34,.95,14),std(0xffffff,{map:TEX.metal('#7a4a32'),metalness:.35,roughness:.55}),x,.48,z,p);b.castShadow=b.receiveShadow=true;
 [.18,.78].forEach(y=>{const r=mesh(new T.TorusGeometry(.345,.025,6,18),steel||std(0x333333),x,y,z,p);r.rotation.x=Math.PI/2})}
function buildLevel(){
 if(scene)disposeScene(scene);
 scene=new T.Scene();level=new T.Group();scene.add(level);scene.fog=new T.Fog(new T.Color(M.sky[2]),38,118);
 const sky=tex(g=>{const d=g.createLinearGradient(0,0,0,256);d.addColorStop(0,M.sky[0]);d.addColorStop(.36,M.sky[1]);d.addColorStop(.5,M.sky[2]);g.fillStyle=d;g.fillRect(0,0,256,256)});
 mesh(new T.SphereGeometry(200,32,20),new T.MeshBasicMaterial({map:sky,side:T.BackSide,fog:false,toneMapped:false}),32,0,36,scene);
 scene.add(new T.HemisphereLight(0xdcecf5,0x8a6a4c,1.0));scene.add(new T.AmbientLight(0xfff2e0,.18));
 const sun=new T.DirectionalLight(0xffe3c0,2.05);sun.position.set(-5,55,10);sun.target.position.set(36,0,40);scene.add(sun,sun.target);sun.castShadow=true;
 sun.shadow.mapSize.set(q().shadow,q().shadow);sun.castShadow=settings.quality!=='baixa';Object.assign(sun.shadow.camera,{left:-55,right:55,top:55,bottom:-55,far:160});sun.shadow.bias=-.0008;
 const floorTex=M.theme==='cidade'?TEX.asphalt():M.theme==='fundicao'?TEX.stone():TEX.dirt(M.ground);
 const floor=mesh(new T.PlaneGeometry(GW*CS,GH*CS),std(0xffffff,{map:floorTex,roughness:1}),GW,0,GH,level);
 floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;
 const wallMats=[std(0xffffff,{map:TEX.planks(M.wall,'rgba(40,14,8,.55)'),roughness:.92}),
  std(0xffffff,{map:TEX.brick(M.wall),roughness:.95}),
  std(0xffffff,{map:TEX.planks('#7d4a34','rgba(35,18,10,.55)'),roughness:.92}),
  std(0xffffff,{map:TEX.concrete(),roughness:.95})];
 wallMats.forEach(m=>{if(m.map)m.map.anisotropy=q().aniso});
 const walls=[],m4=new T.Matrix4(),mq=new T.Quaternion(),me=new T.Euler(),ms=new T.Vector3(1,1,1),mp=new T.Vector3();
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(H[y][x]===5){let edge=false;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(H[y+a]&&H[y+a][x+b]<5)edge=true;if(edge)walls.push([x,y])}
 const hash=(x,y)=>Math.abs((x*73856093)^(y*19349663))%wallMats.length;
 wallMats.forEach((mat,mi)=>{const cells=walls.filter(c=>hash(c[0],c[1])===mi);if(!cells.length)return;
  const o=new T.InstancedMesh(new T.BoxGeometry(CS,5,CS),mat,cells.length);
  cells.forEach((c,i)=>{m4.makeTranslation((c[0]+.5)*CS,2.5,(c[1]+.5)*CS);o.setMatrixAt(i,m4)});
  o.castShadow=o.receiveShadow=true;o.frustumCulled=false;level.add(o)});
 // telhados inclinados + cumeeira sobre os prédios da borda
 const roofMat=std(0xffffff,{map:TEX.roof(),roughness:.95});
 const roofs=new T.InstancedMesh(new T.BoxGeometry(CS+.55,.16,CS+.9),roofMat,walls.length);
 walls.forEach((c,i)=>{me.set((hash(c[0],c[1])%2?1:-1)*.42,hash(c[1],c[0])%2?Math.PI/2:0,0);mq.setFromEuler(me);
  mp.set((c[0]+.5)*CS,5.42,(c[1]+.5)*CS);m4.compose(mp,mq,ms);roofs.setMatrixAt(i,m4)});
 roofs.castShadow=roofs.receiveShadow=true;roofs.frustumCulled=false;level.add(roofs);
 const trim=new T.InstancedMesh(new T.BoxGeometry(CS+.14,.4,CS+.14),std(0xf2ead8,{roughness:.85}),walls.length);
 walls.forEach((c,i)=>{m4.makeTranslation((c[0]+.5)*CS,.2,(c[1]+.5)*CS);trim.setMatrixAt(i,m4)});
 trim.receiveShadow=true;trim.frustumCulled=false;level.add(trim);
 // janelas e portas decorativas nas fachadas voltadas para áreas abertas (sem colisão nova)
 const winMat=new T.MeshStandardMaterial({map:TEX.window(),roughness:.4,metalness:.08});
 const doorMat=std(0xffffff,{map:TEX.planks('#4c3423','rgba(20,10,5,.6)'),roughness:.9});
 let decorN=0;const decorMax=Math.floor(90*q().decor);
 walls.forEach(([x,y])=>{if(decorN>=decorMax)return;
  for(const [dx,dy,ry] of [[1,0,Math.PI/2],[-1,0,-Math.PI/2],[0,1,0],[0,-1,Math.PI]]){
   const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=GW||ny>=GH||H[ny][nx]>=3)continue;
   if(hash(x+dx*7,y+dy*13)%3)return;
   const isDoor=hash(x*3,y*5)%5===0;
   const o=mesh(new T.PlaneGeometry(isDoor?1.05:1.15,isDoor?2.3:1.3),isDoor?doorMat:winMat,
    (x+.5)*CS+dx*(CS/2+.02),isDoor?1.16:2.9,(y+.5)*CS+dy*(CS/2+.02),level);
   o.rotation.y=ry;decorN++;return}});
 // pinheiros, pedras e barris fora das rotas (sobre muros / encostados em parede)
 const treeMax=Math.floor(26*q().decor);let trees=0;
 for(let i=0;i<walls.length&&trees<treeMax;i+=3){const [x,y]=walls[(i*7)%walls.length];
  if(hash(x,y)%2)continue;pine((x+.5)*CS+rnd(-.4,.4),5.1,(y+.5)*CS+rnd(-.4,.4),rnd(3.4,5.4),level);trees++}
 for(let i=0;i<Math.floor(16*q().decor);i++){const a=i/16*Math.PI*2;
  pine(32+Math.cos(a)*rnd(46,58),0,36+Math.sin(a)*rnd(50,62),rnd(6,10),level)}
 walls.forEach(([x,y],i)=>{if(i%17||decorN>decorMax+30)return;
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;
   if(nx<0||ny<0||nx>=GW||ny>=GH||H[ny][nx]!==0)continue;
   barrel((x+.5)*CS+dx*(CS/2+.42),(y+.5)*CS+dy*(CS/2+.42),level);decorN++;return}});
 for(let i=0;i<Math.floor(20*q().decor);i++){const a=rnd(0,Math.PI*2),r=rnd(44,60);
  const rock=mesh(new T.DodecahedronGeometry(rnd(.5,1.5),0),std(0x8d8a84,{roughness:1,flatShading:true}),32+Math.cos(a)*r,.35,36+Math.sin(a)*r,level);
  rock.rotation.set(rnd(0,3),rnd(0,3),rnd(0,3));rock.castShadow=true}
 const wood=std(0xffffff,{map:tex(g=>{noise(g,'#a8733f',2000);g.strokeStyle='#5e3a1c';g.lineWidth=22;g.strokeRect(11,11,234,234);g.lineWidth=14;g.beginPath();g.moveTo(20,20);g.lineTo(236,236);g.stroke()})});
 M.box.forEach(b=>{const n=b[2]>2?2:1;for(let k=0;k<n;k++){const o=bx(1.96-k*.2,1.2,1.96-k*.2,wood,(b[0]+.5)*CS,.6+k*1.2,(b[1]+.5)*CS,level);o.rotation.y=k*.25;o.castShadow=o.receiveShadow=true}});
 ['A','B'].concat(M.C?['C']:[]).forEach(k=>{const p=center(M[k]),r=M[k];const d=tex(g=>{g.clearRect(0,0,256,256);g.strokeStyle='#ffcc4d';g.lineWidth=12;g.setLineDash([34,18]);g.strokeRect(8,8,240,240);g.fillStyle='#ffcc4d';g.font='bold 150px sans-serif';g.textAlign='center';g.fillText(k,128,182)});
  const o=mesh(new T.PlaneGeometry((r[2]-r[0]+1)*CS-.6,(r[3]-r[1]+1)*CS-.6),new T.MeshBasicMaterial({map:d,transparent:true,opacity:.75,depthWrite:false}),p.x,.03,p.z,level);o.rotation.x=-Math.PI/2});
 (M.plat||[]).forEach(b=>{const o=bx(1.96,b[2],1.96,std(0x7d7468,{roughness:.9}),(b[0]+.5)*CS,b[2]/2,(b[1]+.5)*CS,level);o.castShadow=o.receiveShadow=true;
  bx(2.02,.08,2.02,std(0xffcc4d),(b[0]+.5)*CS,b[2]+.04,(b[1]+.5)*CS,level)});
 doorMeshes=(M.door||[]).map(d=>{const pivot=new T.Group();pivot.position.set(d[0]*CS,0,(d[1]+.5)*CS);level.add(pivot);
  const panel=bx(.14,3.1,CS-.1,std(0x3f6d8e,{metalness:.35,roughness:.5}),0,1.55,0,pivot);panel.castShadow=true;
  bx(.2,.5,.5,std(0xffcc4d),0,1.5,0,pivot);
  return{x:d[0],y:d[1],pivot,open:0,hp:120}});
 if(M.teleport)M.teleport.forEach(tp=>{
  const ring=mesh(new T.TorusGeometry(1.1,.09,10,28),
   new T.MeshStandardMaterial({color:0x18e0c8,emissive:0x0a8a7a,emissiveIntensity:1.2}),
   (tp[0]+.5)*CS,1.4,(tp[1]+.5)*CS,level);
  bx(2.2,.12,2.2,std(0x14424a),(tp[0]+.5)*CS,.06,(tp[1]+.5)*CS,level);
 });
 if(M.rope){
  const rx=(M.rope[0]+.5)*CS,rz=(M.rope[1]+.5)*CS;
  const rope=mesh(new T.CylinderGeometry(.05,.05,3.4,8),std(0xc9a86a),rx,1.7,rz,level);
  bx(1.8,.18,1.8,std(0x7d7468),rx,2.45,rz,level);
 }
 // prédios e guindastes ao fundo
 for(let i=0;i<30;i++){const a=i/30*Math.PI*2,h=rnd(7,20),bw=rnd(6,11),bxp=32+Math.cos(a)*64,bzp=36+Math.sin(a)*68;
  const b=bx(bw,h,bw,wallMats[i%wallMats.length],bxp,h/2,bzp,level);b.rotation.y=-a;
  const rf=bx(bw+1.2,.35,bw+1.6,roofMat,bxp,h+.7,bzp,level);rf.rotation.set(.32,-a,0)}
 // arquitetura: segundo andar, sacadas, pontes, escadas, toldos, carros e placas (decorativos, sem mudar rotas)
 const archMax=Math.floor(70*q().decor);let archN=0;
 const glassMat=std(0xffffff,{map:TEX.glass(),roughness:.25,metalness:.15});
 const stoneMat=std(0xffffff,{map:TEX.stone(),roughness:.95});
 walls.forEach(([x,y],i)=>{
  if(archN>=archMax||i%2)return;
  const cx=(x+.5)*CS,cz=(y+.5)*CS,h=hash(x*7,y*11);
  if(h%4===0){const f=bx(CS+.3,2.6,CS+.3,wallMats[h%wallMats.length],cx,6.3,cz,level);f.castShadow=f.receiveShadow=true;
   const rf=bx(CS+.9,.18,CS+1.1,roofMat,cx,7.85,cz,level);rf.rotation.z=.38;rf.castShadow=true;archN++}
  else if(h%4===1){const w=bx(CS*.92,2.2,.12,glassMat,cx,3.4,cz-CS/2-.06,level);archN++}
  else if(h%4===2){const aw=bx(CS*.95,.1,1.1,std([0xb8433a,0x2e7d6b,0x33549e,0xd98a2b][h%4],{roughness:.8}),cx,2.75,cz-CS/2-.55,level);aw.rotation.x=.35;aw.castShadow=true;archN++}
 });
 // pontes sobre o meio e escadas decorativas nas plataformas
 if(M.mid){const mx=(M.mid[0]+.5)*CS,mz=(M.mid[1]+.5)*CS;
  const deck=bx(11,.35,2.6,stoneMat,mx,4.6,mz,level);deck.castShadow=deck.receiveShadow=true;
  [-1.15,1.15].forEach(dz=>bx(11,.7,.12,steel||std(0x333333),mx,5.15,mz+dz,level));
  [-4.6,4.6].forEach(dx=>{for(let st=0;st<6;st++)bx(1.1,.28,2.4,stoneMat,mx+dx+(dx<0?-st*.75:st*.75),.5+st*.72,mz,level)});}
 (M.plat||[]).forEach(b=>{for(let st=0;st<3;st++)
  bx(1.7,.22,.62,stoneMat,(b[0]+.5)*CS,.18+st*(b[2]/3),(b[1]+1)*CS+.3+st*.55,level)});
 // carros estacionados encostados em paredes (fora das rotas)
 const carCols=[0xb8433a,0x33549e,0xd8d3c8,0x2e7d6b,0xe0a52e];
 let cars=0;walls.forEach(([x,y],i)=>{
  if(cars>=Math.floor(8*q().decor)||i%23)return;
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;
   if(nx<0||ny<0||nx>=GW||ny>=GH||H[ny][nx]!==0)continue;
   const g=new T.Group();g.position.set((x+.5)*CS+dx*(CS/2+.85),0,(y+.5)*CS+dy*(CS/2+.85));
   g.rotation.y=dx?0:Math.PI/2;level.add(g);
   const body=bx(1.5,.55,3.6,std(carCols[cars%carCols.length],{metalness:.4,roughness:.35}),0,.55,0,g);body.castShadow=true;
   bx(1.34,.5,1.9,glassMat,0,1.05,-.15,g);
   [[-.72,-1.2],[.72,-1.2],[-.72,1.2],[.72,1.2]].forEach(w=>{const wh=mesh(new T.CylinderGeometry(.34,.34,.22,12),std(0x1a1c20),w[0],.34,w[1],g);wh.rotation.z=Math.PI/2});
   bx(1.2,.16,.1,std(0xfff2b0,{emissive:0xffcc66,emissiveIntensity:.8}),0,.62,1.82,g);
   cars++;return}});
 // placas coloridas nas fachadas
 walls.forEach(([x,y],i)=>{if(i%19||archN>archMax+24)return;
  const s=bx(1.5,.55,.08,std([0xff5a4f,0xffcc4d,0x43d9c0,0x5c8aff][i%4],{emissive:[0x801a12,0x7a5a08,0x0a5a4c,0x163a80][i%4],emissiveIntensity:.7}),(x+.5)*CS,3.9,(y+.5)*CS-CS/2-.08,level);archN++});
 // postes com lanternas
 M.open.forEach((r,i)=>{if(i%2)return;const x=r[0]*CS+.12,z=(r[1]+.5)*CS;bx(.12,.5,.35,std(0x23262f),x,3.2,z,level);bx(.18,.26,.22,std(0xffdd99,{emissive:0xffaa44,emissiveIntensity:1.4}),x+.1,3.15,z,level)});
 R.shadowMap.needsUpdate=true}
/* ---------- personagens ---------- */
function makeBody(u){
 const g=new T.Group(),ally=u.team===me.team,team=ally?0x2bbfa8:0xd9434b;
 const c=std(AG[u.agent].c),t=std(team),dk=std(0x232734),sk=std(0xd9a27e);
 const limb=(x,y,len,m,w)=>{const p=new T.Group();p.position.set(x,y,0);g.add(p);bx(w,len,w,m,0,-len/2,0,p);return p};
 const body=new T.Group();g.add(body);u.body=body;
 u.legs=[limb(-.17,.82,.7,dk,.24),limb(.17,.82,.7,dk,.24)];
 u.legs.forEach(l=>{bx(.27,.15,.38,std(0x111319),0,-.74,.06,l);bx(.26,.2,.06,c,0,-.42,.15,l)});
 // tronco: cor do agente + colete da equipe (aliado verde / inimigo vermelho)
 bx(.66,.62,.36,c,0,1.13,0,body);bx(.54,.42,.46,t,0,1.15,0,body);bx(.62,.12,.4,dk,0,.82,0,body);
 bx(.4,.5,.16,dk,0,1.16,-.3,body);
 [-.14,.14].forEach(x=>{bx(.2,.16,.08,dk,x,1.02,.26,body);bx(.2,.1,.08,std(0xffcc4d),x,1.3,.26,body)});
 // faixa da equipe no braço e nas costas: leitura rápida de longe
 bx(.5,.14,.05,t,0,1.34,-.4,body);
 u.arms=[-.42,.42].map(x=>{
  bx(.26,.2,.36,t,x,1.38,0,body);
  const a=limb(x,1.34,.55,c,.17);a.rotation.x=-1.25;a.rotation.z=x>0?-.25:.35;
  bx(.18,.16,.2,dk,0,-.58,.02,a);return a});
 // cabeça + visor
 const head=new T.Group();head.position.set(0,1.66,0);body.add(head);u.head=head;
 mesh(new T.SphereGeometry(.21,16,12),sk,0,0,0,head);
 bx(.34,.09,.08,std(0x8ff6ff,{emissive:0x2aa6b8}),0,0,.2,head);
 // rosto, cabelo e detalhes únicos (leitura de personagem, sem T-pose)
 const hairCol={Brisa:0x2a1c14,Muralha:0x1c1428,Farol:0x4a2c14,Brasa:0x201410,Lume:0xf2d06b,'Névoa':0xd8e8e2,Eco:0x141c30,Sopro:0x3a5a2a,'Faísca':0xb83a1a,Vigia:0x5a6470}[u.agent]||0x2a1c14;
 bx(.36,.13,.36,std(hairCol),0,.17,-.02,head);bx(.38,.2,.1,std(hairCol),0,.08,-.17,head);
 [-.09,.09].forEach(x=>{bx(.045,.045,.02,std(0x14161c),x,.015,.215,head);bx(.07,.018,.02,std(hairCol),x,.075,.215,head)});
 bx(.035,.07,.035,sk,0,-.045,.21,head);bx(.11,.022,.02,std(0x8a4a3a),0,-.13,.2,head);
 bx(.16,.12,.16,sk,0,-.28,0,body); // pescoço
 [-.17,.17].forEach(x=>bx(.27,.18,.08,c,x,-.42,.16,u.legs[x<0?0:1])); // joelheiras da cor do agente
 bx(.68,.09,.4,std(0x171b24),0,.76,0,body);
 [-.2,0,.2].forEach(x=>bx(.13,.16,.07,dk,x,.72,.22,body)); // bolsos do cinto
 bx(.1,.34,.1,c,-.36,1.05,.2,body); // faixa/emblema do agente no peito
 const emblem=mesh(new T.OctahedronGeometry(.09),new T.MeshBasicMaterial({color:AG[u.agent].c}),0,1.32,.28,body);emblem.rotation.z=Math.PI/4;
 // acessórios únicos por agente
 if(u.agent==='Brisa'){ // boné virado + lenço ciano + rabo de cavalo
  const cap=mesh(new T.SphereGeometry(.25,16,10,0,Math.PI*2,0,Math.PI/1.8),c,0,.03,0,head);cap.scale.y=.95;
  bx(.3,.05,.26,c,0,.14,-.26,head);bx(.12,.34,.12,std(0x3a2a20),0,-.12,-.24,head);
  bx(.4,.12,.4,c,0,-.3,0,body);
 }else if(u.agent==='Muralha'){ // capuz roxo + ombreiras grandes + mochila reforçada
  const hood=mesh(new T.SphereGeometry(.3,16,12,0,Math.PI*2,0,Math.PI/1.55),c,0,.05,-.04,head);hood.scale.y=1.05;
  [-.46,.46].forEach(x=>bx(.34,.26,.44,c,x,1.42,0,body));
  bx(.52,.62,.24,c,0,1.14,-.42,body);bx(.54,.16,.26,dk,0,.86,-.42,body);
 }else if(u.agent==='Farol'){ // antena com luz + viseira âmbar + colete de bolsos
  const hm=mesh(new T.SphereGeometry(.25,16,10,0,Math.PI*2,0,Math.PI/1.8),t,0,.03,0,head);hm.scale.y=.95;
  bx(.34,.05,.26,c,0,.14,.24,head);
  const ant=mesh(new T.CylinderGeometry(.015,.015,.5,6),dk,.16,.42,-.05,head);
  u.antenna=mesh(new T.SphereGeometry(.05,10,8),new T.MeshBasicMaterial({color:0xffcc4d}),.16,.7,-.05,head);
  [-.16,0,.16].forEach(x=>bx(.13,.18,.07,c,x,1.0,.27,body));
 }else if(u.agent==='Lume'){bx(.56,.16,.56,std(0xffe98a),0,1.98,0,body);bx(.34,.12,.1,std(0xfff6c8,{emissive:0xffd23c,emissiveIntensity:1}),0,1.72,.3,body)}
 else if(u.agent==='Névoa'){bx(.6,.5,.6,std(0xd8f2ec),0,1.78,-.05,body);bx(.5,.14,.5,std(0x7fd4c1),0,2.02,0,body)}
 else if(u.agent==='Eco'){bx(.1,.55,.1,dk,0,2.25,0,body);u.antenna=bx(.16,.16,.16,std(0xffcc4d),0,2.56,0,body);bx(.52,.18,.52,std(0x2a3a6e),0,1.94,0,body)}
 else if(u.agent==='Sopro'){bx(.58,.2,.58,std(0x9fe8a8),0,1.95,0,body);bx(.44,.5,.24,std(0x2e7d4a),0,1.2,-.38,body)}
 else if(u.agent==='Faísca'){bx(.54,.34,.54,std(0x3a2a20),0,1.86,0,body);bx(.16,.42,.16,std(0xff8a3c),-.3,1.25,-.36,body);bx(.16,.42,.16,std(0xff8a3c),.3,1.25,-.36,body)}
 else if(u.agent==='Vigia'){bx(.66,.24,.66,std(0x8a97a8,{metalness:.5}),0,1.96,0,body);bx(.7,.5,.2,std(0xb8c4d4,{metalness:.45}),0,1.25,.34,body)}
 else{ // Brasa: máscara laranja + tanques nas costas + luvas
  const hm=mesh(new T.SphereGeometry(.25,16,10,0,Math.PI*2,0,Math.PI/1.8),t,0,.03,0,head);hm.scale.y=.95;
  bx(.36,.2,.1,c,0,-.12,.18,head);
  [-.14,.14].forEach(x=>{const tk=mesh(new T.CylinderGeometry(.11,.11,.55,12),std(0xb8432f,{metalness:.4,roughness:.45}),x,1.18,-.44,body)});
  u.arms.forEach(a=>bx(.2,.18,.22,c,0,-.6,.02,a));
 }
 // arma nas mãos (grupo animável: recarga/habilidade)
 const gun=new T.Group();gun.position.set(.08,1.1,.55);body.add(gun);u.gun=gun;
 bx(.1,.14,.8,dk,0,0,0,gun);bx(.07,.22,.1,dk,0,-.13,-.05,gun);
 bx(.06,.06,.3,c,0,.09,-.2,gun);
 const sh=mesh(new T.CircleGeometry(.5,20),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.35,depthWrite:false}),0,.02,0,g);sh.rotation.x=-Math.PI/2;
 const mk=mesh(new T.OctahedronGeometry(.16),new T.MeshBasicMaterial({color:ally?0x43d9c0:0xff4040,depthTest:false,transparent:true}),0,2.35,0,g);mk.renderOrder=9;u.mark=mk;
 u.anim=Math.random()*6;u.castT=0;u.deathT=0;u.px=u.x;u.pz=u.z;
 u.mesh=g;scene.add(g)}
/* ---------- armas na mão ---------- */
function hand(x,y,z,p,side){bx(.075,.085,.1,glove,x,y,z,p);const th=bx(.025,.07,.03,glove,x-side*.045,y+.01,z-.02,p);th.rotation.z=side*.5;bx(.08,.03,.105,std(0x171b24),x,y+.045,z,p);for(let i=0;i<3;i++)bx(.085,.022,.03,glove,x,y+.03-i*.028,z-.055,p);const a=bx(.095,.095,.36,sleeve,x+side*.07,y-.09,z+.2,p);a.rotation.set(.4,side*.35,0);bx(.085,.085,.05,skinC,x+side*.012,y-.015,z+.055,p)}
function viewModel(name){vScene.remove(vm);vm=new T.Group();vScene.add(vm);const w=W[name]||{cat:'Bomba'},p=vm;
 if(name==='Faca'){const s=new T.Shape();s.moveTo(0,0);s.lineTo(.3,.012);s.lineTo(.38,.06);s.lineTo(.22,.07);s.lineTo(0,.055);
  const b=mesh(new T.ExtrudeGeometry(s,{depth:.008,bevelEnabled:true,bevelSize:.004,bevelThickness:.004,bevelSegments:1}),std(0xdfe6f0,{metalness:.9,roughness:.2}),0,-.01,-.08,p);b.rotation.y=Math.PI/2;
  bx(.04,.085,.025,skinA,0,.015,-.065,p);bx(.035,.05,.15,skinB,0,.015,.02,p);hand(0,0,.02,p,1)}
 else if(name==='Bomba'){bx(.26,.17,.12,std(0x3b4230),0,0,-.05,p);[-.07,0,.07].forEach(x=>cyl(.028,.2,std(0xb8432f),x,.11,-.05,p).rotation.set(0,0,0));bx(.12,.05,.01,std(0x60ff90,{emissive:0x22cc55}),0,.02,.012,p);hand(-.15,-.04,0,p,-1);hand(.15,-.04,0,p,1)}
 else{const c=w.cat,pistol=c==='Pistolas',sn=c==='Precisão',hv=c==='Metralhadoras',sg=c==='Escopetas',smg=c==='Submetralhadoras';
  const len=pistol?.22:smg?.34:sn?.56:hv?.52:.46,bl=pistol?(name==='Trovão'?.14:.03):smg?.14:sn?.42:sg?.26:.27,tall=pistol?.065:hv?.14:.1;
  bx(pistol?.055:.085,tall,len,skinA,0,0,0,p);bx(pistol?.045:.06,.025,len*.95,steel,0,tall/2+.012,0,p);
  cyl(sg?.032:sn?.022:.018,bl,steel,0,.012,-len/2-bl/2,p);if(name==='Sombra'||name==='Corvo')cyl(.034,.16,steel,0,.012,-len/2-bl,p);if(sg)cyl(.02,bl,steel,0,-.035,-len/2-bl/2,p);
  const gr=bx(.052,.15,.08,pistol?skinB:steel,0,-tall/2-.06,len*.3,p);gr.rotation.x=.3;
  if(!pistol){bx(.07,.11,.16,skinB,0,-.02,len/2+.08,p);bx(.075,.15,.04,steel,0,-.03,len/2+.17,p);bx(.095,.07,len*.34,skinB,0,-.02,-len*.33,p);
   if(hv)cyl(.09,.13,skinB,0,-.14,-.03,p).rotation.set(0,0,Math.PI/2);else if(!sg){const mg=bx(.048,smg?.2:.17,.09,steel,0,-.14,-.05,p);mg.rotation.x=-.22}
   for(let i=0;i<7;i++)bx(.07,.014,.018,steel,0,tall/2+.03,-.14+i*.045,p);
   bx(.02,.02,.02,std(0xc8ccd4,{metalness:.8,roughness:.25}),.045,.01,len*.18,p);
   bx(.02,.02,.02,std(0xc8ccd4,{metalness:.8,roughness:.25}),-.045,-.01,-len*.05,p);
   if(!sg&&!hv){const fg=bx(.045,.11,.06,steel,0,-.1,-len*.3,p);fg.rotation.x=.18}}
  if(sn){cyl(.042,.28,steel,0,tall/2+.08,0,p);cyl(.052,.06,steel,0,tall/2+.08,-.16,p);bx(.03,.05,.04,steel,0,tall/2+.03,.02,p)}
  else{bx(.012,.035,.014,steel,0,tall/2+.042,-len/2+.02,p);bx(.04,.028,.014,steel,0,tall/2+.038,len/2-.03,p)}
  hand(.012,-tall/2-.07,len*.3+.01,p,1);if(!pistol)hand(-.03,-.085,-len*.3,p,-1);else hand(-.04,-tall/2-.09,len*.3,p,-1);
  muzzle=mesh(new T.OctahedronGeometry(.055),new T.MeshBasicMaterial({color:0xffd166}),0,.012,-len/2-bl-.05,p);muzzle.visible=false}
 swing=1}
/* ---------- som sintetizado com compressor, volume e mudo ---------- */
let ac=null,nbuf=null,masterGain=null,voices=0;
function initAudio(){
 if(ac){if(ac.state==='suspended')ac.resume();return}
 try{
  ac=new (window.AudioContext||window.webkitAudioContext)();
  const comp=ac.createDynamicsCompressor();
  comp.threshold.value=-14;comp.knee.value=24;comp.ratio.value=12;comp.attack.value=.002;comp.release.value=.16;
  masterGain=ac.createGain();masterGain.gain.value=settings.muted?0:settings.volume*.9;
  masterGain.connect(comp);comp.connect(ac.destination);
  nbuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);
  const d=nbuf.getChannelData(0);let last=0;
  for(let i=0;i<d.length;i++){const w=Math.random()*2-1;last=(last+.035*w)/1.035;d[i]=last*3.2}
 }catch(e){ac=null}
}
function applyVolume(){if(masterGain)masterGain.gain.value=settings.muted?0:settings.volume*.9}
function sound(vol,dur,freq){
 if(!ac||settings.muted||voices>13)return;
 try{
  voices++;
  const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
  s.buffer=nbuf;f.type='lowpass';f.frequency.value=freq;
  g.gain.setValueAtTime(vol,ac.currentTime);
  g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+dur);
  s.connect(f);f.connect(g);g.connect(masterGain);
  s.start();s.stop(ac.currentTime+dur);
  s.onended=()=>{voices=Math.max(0,voices-1)};
 }catch(e){voices=Math.max(0,voices-1)}
}
function tone(f0,f1,dur,vol){
 if(!ac||settings.muted||voices>13)return;
 try{voices++;const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';
  o.frequency.setValueAtTime(f0,ac.currentTime);
  o.frequency.exponentialRampToValueAtTime(Math.max(30,f1),ac.currentTime+dur);
  g.gain.setValueAtTime(vol,ac.currentTime);
  g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+dur);
  o.connect(g);g.connect(masterGain);o.start();o.stop(ac.currentTime+dur+.02);
  o.onended=()=>{voices=Math.max(0,voices-1)};
 }catch(e){voices=Math.max(0,voices-1)}
}
/* ---------- estado ---------- */
let units=[],me={team:0},state='menu',phase='buy',tm=0,round=0,score=[0,0],atk=0,bomb=null,site='A';
let effects=[],fx=[],slot=2,cool=0,reloadT=0,reloadName=null,zoomed=false,firing=false,useHeld=false,useT=0,msgT=0;
let yaw=0,pitch=0,vy=0,py=0,clock=0,paused=false,shopOpen=false,onGround=true,touchCrouch=false,crouching=false;
let dropped=[],projectiles=[],pings=[],lossStreak=[0,0],purchases=[],spray=0,recoilPitch=0,recoilYaw=0;
let heavyKnife=false,stepT=0,dmgDirT=0,scoreShown=false,infoSite=null,infoT=0,winRounds=5,matchEnded=false,teleCd=0,dmTime=0;
let shopCat='Tudo',lastEarn=null,meCastT=0,meCastDur=0,meCastName='';
const ECON={kill:200,assist:100,plant:300,defuse:300,win:3000,loss:[1900,2400,2900],plantTeam:800,cap:9000};
function earn(u,amt,why){if(!u||!amt)return;const before=u.money;u.money=Math.min(ECON.cap,u.money+amt);u.earnLog=u.earnLog||{};u.earnLog[why]=(u.earnLog[why]||0)+(u.money-before)}
function say(s,t=2){$('bfogoMsg').textContent=s;msgT=t}
function feed(s){const d=document.createElement('div');d.textContent=s;$('bfogoFeed').prepend(d);
 if($('bfogoFeed').children.length>4)$('bfogoFeed').lastChild.remove();setTimeout(()=>d.remove(),4000)}
const ensureAmmo=(u,n)=>{if(!u.ammo[n])u.ammo[n]={mag:W[n].mag,res:W[n].reserve};return u.ammo[n]};
function newMatch(){
 buildGrid();buildLevel();score=[0,0];round=0;atk=0;lossStreak=[0,0];units=[];
 if(!lobbyTeams||lobbyTeams.ally[0].agent!==sel.agent)makeLobbyTeams();
 const teamList=[lobbyTeams.ally,lobbyTeams.foe];
 for(let t=0;t<2;t++)for(let i=0;i<5;i++){
  units.push({team:t,name:teamList[t][i].name,agent:teamList[t][i].agent,
   money:800,primary:null,side:'Recruta',armor:0,alive:false,kills:0,deaths:0,ammo:{},
   q:1,e:0,ultPts:0,kit:false,x:32,z:36,y:0,vy:0,ry:0,path:[],target:null,earnLog:{},qCd:0,eCd:0,castId:null,castDur:0,shootT:0,swapT:0,dmgBy:{}});
 }
 me=units[0];units.forEach(makeBody);matchEnded=false;
 winRounds=sel.mode==='Curto'?3:5;
 if(sel.mode==='Curto')units.forEach(u=>u.money=1200);
 if(sel.mode==='Treino')startDeathmatch();else newRound();
}
function newRound(){
 round++;
 if(round===(sel.mode==='Curto'?3:5)){atk=1;lossStreak=[0,0];
  units.forEach(u=>{u.money=800;u.primary=null;u.side='Recruta';u.armor=0;u.kit=false;u.q=1;u.e=0;u.ammo={}});
  say('Troca de lados: agora vocês defendem',3)}
 smokes=[];effects.forEach(e=>e.end&&e.end());effects=[];projectiles.forEach(p=>scene.remove(p.o));projectiles=[];
 dropped.forEach(d=>scene.remove(d.mesh));dropped=[];pings=[];purchases=[];infoSite=null;infoT=0;
 if(bomb&&bomb.mesh)scene.remove(bomb.mesh);
 bomb={state:'carried',carrier:null,actor:null,beep:0};site=Math.random()<.5?'A':'B';
 const sp=[center([12,1,19,5]),center([11,30,20,34])];
 const atkUnits=units.filter(u=>u.team===atk),defUnits=units.filter(u=>u.team!==atk);
 bomb.carrier=atkUnits[(round-1)%atkUnits.length]; // portador alterna entre os atacantes
 units.forEach((u,i)=>{u.earnLog={};u.qCd=0;u.eCd=0;u.castId=null;
  if(!u.alive&&round>1){u.primary=null;u.side='Recruta';u.armor=0;u.kit=false;u.q=1;u.e=0;u.ammo={}}
  u.q=Math.max(u.q,1);
  const attack=u.team===atk,p=sp[attack?1:0],idx=i%5;
  Object.assign(u,{x:p.x+(idx-2)*2.2,z:p.z+(idx%2)*1.5,y:0,vy:0,hp:100,alive:true,
   ry:attack?Math.PI:0,path:[],think:rnd(0,.5),react:0,cd:0,target:null,blind:0,seen:0,
   goalT:0,stuckT:0,sigT:0,lastX:0,lastZ:0,blocked:false,magCount:0,botReload:0,burst:0,strafe:0,
   heard:null,heardT:0,abilCd:rnd(2,6),crouch:false,walk:0,stepT:rnd(0,.4),buffT:0,retakeWait:0});
  u.mesh.visible=u!==me;u.mesh.rotation.set(0,u.ry,0);
  if(attack){
   const order=atkUnits.indexOf(u);
   u.role=u===bomb.carrier?'carrier':order===3?'other':order===4?'mid':'site';
   u.post=u.role==='other'?(site==='A'?'B':'A'):u.role==='mid'?'M':site;
  }else{
   const order=defUnits.indexOf(u);
   u.post=order<2?'A':order<4?'B':'M';u.role='defend';
  }
  if(u!==me)botBuy(u);
 });
 py=0;vy=0;onGround=true;crouching=false;touchCrouch=false;spray=0;recoilPitch=recoilYaw=0;
 yaw=me.team===atk?0:Math.PI;pitch=0;phase='buy';tm=40;state='play';useT=0;
 equip(me.primary?1:2);openShop(false);
 say('Compra 40 s · '+(me.team===atk?'Ataque: plante em A ou B':'Defesa: proteja A e B')+(bomb.carrier===me?' · Você está com a bomba':''),4);
}
const ESCALATION=['Recruta','Toco','Rajada','Sombra','Trovão','Vespa','Marreta','Mastim','Lince','Corvo','Falcão','Águia'];
function escWeapon(u){
 const n=ESCALATION[Math.min(u.esc||0,ESCALATION.length-1)];
 if(W[n].cat==='Pistolas'){u.side=n;u.primary=null}else u.primary=n;
 u.ammo={};ensureAmmo(u,n);u.magCount=W[n].mag;
 if(u===me)equip(W[n].cat==='Pistolas'?2:1);
}
function startDeathmatch(){
 smokes=[];effects.forEach(e=>e.end&&e.end());effects=[];dropped=[];projectiles=[];pings=[];
 bomb={state:'none',carrier:null,actor:null,beep:0};
 score=[0,0];phase='live';tm=180;dmTime=180;state='play';
 const spots=[[14,32],[17,32],[4,9],[26,9],[15,20],[5,20],[26,20],[15,8],[8,28],[23,28]];
 units.forEach((u,i)=>{
  Object.assign(u,{x:(spots[i][0]+.5)*CS,z:(spots[i][1]+.5)*CS,y:0,vy:0,hp:100,armor:50,alive:true,
   ry:rnd(0,6.28),path:[],think:rnd(0,.4),react:0,cd:0,target:null,blind:0,seen:0,esc:0,
   q:1,e:1,sigT:0,buffT:0,abilCd:rnd(3,8),respawn:0,heard:null,heardT:0,goalT:0,stuckT:0,blocked:false,botReload:0,burst:0,crouch:false,walk:0,stepT:0});
  u.mesh.visible=u!==me;escWeapon(u);
 });
 py=0;vy=0;yaw=0;pitch=0;equip(2);openShop(false);
 say('Treino mata-mata: cada eliminação sobe sua arma. Primeiro a 12 eliminações!',3.5);
}
function botBuy(u){
 const spend=n=>{u.money-=n};
 const teamAvg=units.filter(v=>v.team===u.team).reduce((s,v)=>s+v.money,0)/5;
 const ecoRound=teamAvg<1800&&u.money<2400; // equipe pobre: bots também fazem eco
 if(!u.primary){
  const tiers=ecoRound?[]:u.money>=4200?['Corvo','Fúria','Águia','Lince']:u.money>=2400?['Lince','Mastim','Zumbido','Trator']:
   u.money>=1500?['Vespa','Marreta','Zumbido']:u.money>=900?['Marreta','Vespa']:[];
  const opts=tiers.filter(n=>W[n].price<=u.money-(u.armor<50?400:0));
  if(opts.length){u.primary=opts[Math.random()*opts.length|0];spend(W[u.primary].price);delete u.ammo[u.primary]}
 }
 if(u.armor<25&&u.money>=400){u.armor=25;spend(400)}
 else if(u.armor<50&&u.money>=1400){u.armor=50;spend(u.armor===25?600:1000)}
 if(u.team!==atk&&!u.kit&&u.money>=700){u.kit=true;spend(400)}
 const a=AG[u.agent];
 if(u.e<a.e[2]&&u.money>=a.e[3]+200){u.e++;spend(a.e[3])}
 if(u.q<a.q[2]&&u.money>=a.q[3]+300){u.q++;spend(a.q[3])}
 u.magCount=W[u.primary||u.side].mag;
}
/* ---------- loja e inventário ---------- */
function readyBuy(){if(phase!=='buy')return;openShop(false);tm=Math.min(tm,.01)}
function openShop(v){
 v=!!(v&&phase==='buy'&&me.alive);shopOpen=v;$('bfogoShop').hidden=!v;
 if(v){firing=false;if(document.exitPointerLock)document.exitPointerLock();drawShop()}
 else if(state==='play'&&phase==='live'&&me.alive&&!matchMedia('(pointer:coarse)').matches){
  $('bfogoLock').style.display=locked?'none':'flex'}
}
function snapshot(){
 purchases.push(JSON.stringify({money:me.money,primary:me.primary,side:me.side,armor:me.armor,
  kit:me.kit,q:me.q,e:me.e,ammo:me.ammo}));
}
function undoBuy(){
 if(phase!=='buy'||!purchases.length){say('Nada para desfazer',1.2);return}
 const s=JSON.parse(purchases.pop());
 Object.assign(me,{money:s.money,primary:s.primary,side:s.side,armor:s.armor,kit:s.kit,q:s.q,e:s.e,ammo:s.ammo});
 equip(me.primary?1:2);drawShop();sound(.08,.08,900);
}
function weaponIcon(w){
 const icons={Pistolas:'🔫',Submetralhadoras:'⚡',Escopetas:'💥',Fuzis:'🎯','Precisão':'🔭',Metralhadoras:'🧨'};
 return icons[w.cat]||'🔫';
}
function statBar(label,val){return '<span class="bfogo-statline"><small>'+label+'</small><i><b style="width:'+clamp(val,4,100)+'%"></b></i></span>'}
function drawShop(){
 const t=Math.max(0,Math.ceil(tm));
 $('bfogoMoney').textContent='🛒 Loja · $'+me.money+' · '+t+' s';
 $('bfogoUndo').disabled=!purchases.length;
 const allyAvg=Math.round(units.filter(u=>u.team===me.team).reduce((s,u)=>s+u.money,0)/5);
 const foeAvg=Math.round(units.filter(u=>u.team!==me.team).reduce((s,u)=>s+u.money,0)/5);
 const sug=allyAvg<1800?['ECO','guardar créditos: pistola, colete leve e habilidade']:
  allyAvg<3400?['FORÇA','comprar o que der e brigar a rodada']:
  ['COMPLETA','fuzil, colete pesado, kit e habilidades'];
 $('bfogoShopHead').innerHTML='<div class="bfogo-econ">'+
  '<span>Seu saldo <b>$'+me.money+'</b></span><span>Equipe <b>$'+allyAvg+'</b> média</span>'+
  '<span>Adversário <b>$'+foeAvg+'</b> média</span><span class="bfogo-sug">'+sug[0]+' · '+sug[1]+'</span>'+
  (lastEarn?'<span class="bfogo-earn">Último round: '+lastEarn+'</span>':'')+
  '<span class="bfogo-earn">Ganhos: vitória $'+ECON.win+' · derrota $'+ECON.loss.join('/')+
  ' · eliminação $'+ECON.kill+' · assistência $'+ECON.assist+' · plantar $'+ECON.plant+' (+$'+ECON.plantTeam+' p/ equipe se perder)</span></div>';
 const tabs=$('bfogoShopTabs');tabs.textContent='';
 ['Tudo','Armas','Colete e utilidades','Habilidades'].forEach(c=>{
  const b=document.createElement('button');b.type='button';b.textContent=c;
  b.setAttribute('aria-pressed',shopCat===c);b.onclick=()=>{shopCat=c;drawShop()};tabs.append(b)});
 const L=$('bfogoList');L.textContent='';
 const qb=document.createElement('div');qb.className='bfogo-row bfogo-quick';
 [['💸 Eco','eco'],['⚔️ Força','force'],['👑 Completa','full']].forEach(([label,kind])=>{
  const b=document.createElement('button');b.type='button';b.textContent='Compra '+label;
  if(sug[0].toLowerCase().startsWith(kind==='full'?'comp':kind))b.classList.add('bfogo-reco');
  b.onclick=()=>quickBuy(kind);qb.append(b)});
 L.append(qb);
 const sec=(title,items)=>{
  if(!items.length)return;
  const h=document.createElement('h2');h.className='bfogo-shopsec';h.textContent=title;
  const g=document.createElement('div');g.className='bfogo-grid bfogo-shopgrid';L.append(h,g);
  items.forEach(it=>{
   const b=document.createElement('button');b.type='button';b.className='bfogo-item';
   b.innerHTML='<span class="bfogo-itemtop"><span class="bfogo-icon">'+it.icon+'</span><b>'+it.name+'</b>'+
    '<strong>'+(it.owned?'Equipado':'$'+it.price)+'</strong></span><small>'+it.info+'</small>'+(it.stats||'');
   b.setAttribute('aria-pressed',!!it.owned);b.disabled=!!it.owned;
   if(!it.owned&&it.price>me.money)b.classList.add('bfogo-cant');
   b.onclick=()=>{
    if(it.owned)return;
    if(me.money<it.price){say('Falta dinheiro para '+it.name,1.2);sound(.08,.08,500);return}
    snapshot();me.money-=it.price;it.buy();sound(.1,.1,1200);tone(880,1320,.09,.12);drawShop();
   };
   g.append(b)});
 };
 if(shopCat==='Tudo'||shopCat==='Armas')
  ['Pistolas','Submetralhadoras','Escopetas','Fuzis','Precisão','Metralhadoras'].forEach(c=>
   sec(c,Object.values(W).filter(w=>w.cat===c).map(w=>({
    icon:weaponIcon(w),name:w.n,price:w.price,owned:me.primary===w.n||me.side===w.n,
    info:w.dmg+(w.pel>1?'×'+w.pel:'')+' dano · pente '+w.mag+' · reserva '+w.reserve+' · recarga '+w.rel+'s',
    stats:statBar('Dano',w.dmg*(w.pel>1?2.2:1))+statBar('Cadência',clamp(100-w.rate*55,8,100))+statBar('Alcance',w.fall[0]*3.2),
    buy:()=>{if(c==='Pistolas'){me.side=w.n;equip(2)}else{me.primary=w.n;equip(1)}delete me.ammo[w.n];ensureAmmo(me,w.n)}
   }))));
 const a=AG[me.agent];
 if(shopCat==='Tudo'||shopCat==='Colete e utilidades')
  sec('Colete e utilidades',[
   {icon:'🦺',name:'Colete leve',price:400,info:'25 de escudo',owned:me.armor>=25,buy:()=>me.armor=Math.max(me.armor,25)},
   {icon:'🛡️',name:'Colete pesado',price:me.armor===25?600:1000,info:'50 de escudo'+(me.armor===25?' (só a diferença)':''),owned:me.armor>=50,buy:()=>me.armor=50},
   {icon:'🧰',name:'Kit de desarme',price:400,info:'Desarma em 4 s em vez de 7 s',owned:me.kit,buy:()=>me.kit=true},
   {icon:'📦',name:'Munição reserva',price:200,info:'Recarrega a reserva das suas armas',owned:false,
    buy:()=>[me.primary,me.side].forEach(n=>{if(n)ensureAmmo(me,n).res=W[n].reserve})}
  ]);
 if(shopCat==='Tudo'||shopCat==='Habilidades')
  sec('Habilidades · '+me.agent,[
   {icon:a.icon,name:'Q · '+a.q[0],price:a.q[3],info:'Assinatura · cargas '+me.q+'/'+a.q[2]+' · recarrega em 25 s',owned:me.q>=a.q[2],buy:()=>me.q++},
   {icon:'✦',name:'E · '+a.e[0],price:a.e[3],info:'Cargas '+me.e+'/'+a.e[2],owned:me.e>=a.e[2],buy:()=>me.e++},
   {icon:'★',name:'Suprema · '+a.ult[0],price:0,info:a.ult[1]+' · '+me.ultPts+'/'+a.ult[2]+' pontos',owned:true,buy:()=>{}}
  ]);
}
function quickBuy(kind){
 if(phase!=='buy')return;
 snapshot();
 const a=AG[me.agent];
 const buyArmor=heavy=>{
  if(heavy&&me.armor<50&&me.money>=(me.armor===25?600:1000)){me.money-=me.armor===25?600:1000;me.armor=50}
  else if(!heavy&&me.armor<25&&me.money>=400){me.money-=400;me.armor=25}
 };
 if(kind==='eco'){
  buyArmor(false);
  if(me.e<a.e[2]&&me.money>=a.e[3]){me.money-=a.e[3];me.e++}
 }else{
  const opts=kind==='full'?['Corvo','Fúria','Lince','Mastim']:['Lince','Mastim','Zumbido','Vespa','Marreta'];
  if(!me.primary){
   const n=opts.find(n=>W[n].price<=me.money-(kind==='full'?1000:400));
   if(n){me.money-=W[n].price;me.primary=n;delete me.ammo[n];ensureAmmo(me,n)}
  }
  buyArmor(kind==='full');
  if(me.team!==atk&&!me.kit&&me.money>=400){me.money-=400;me.kit=true}
  if(me.e<a.e[2]&&me.money>=a.e[3]){me.money-=a.e[3];me.e++}
  if(me.q<a.q[2]&&me.money>=a.q[3]){me.money-=a.q[3];me.q++}
 }
 equip(me.primary?1:2);sound(.12,.12,1200);drawShop();
}
const curName=()=>slot===1?me.primary:slot===2?me.side:slot===3?'Faca':'Bomba';
const ammoOf=n=>ensureAmmo(me,n).mag;
const reserveOf=n=>ensureAmmo(me,n).res;
function equip(s){
 if(s===1&&!me.primary)return;
 if(s===4&&bomb.carrier!==me)return;
 slot=s;reloadT=0;reloadName=null;zoomed=false;cool=Math.max(cool,.25);me.swapT=.32;
 viewModel(curName());drawSlots();
}
function drawSlots(){
 const el=$('bfogoSlots');el.textContent='';
 [[1,me.primary||'Principal'],[2,me.side],[3,'Faca'],[4,'Bomba']].forEach(([n,label])=>{
  if(n===4&&bomb.carrier!==me)return;
  const b=document.createElement('button');b.type='button';b.textContent=(n===3?'🔪':n===4?'💣':n)+' '+label;b.title=label;
  b.setAttribute('aria-pressed',slot===n);b.onclick=()=>equip(n);el.append(b)});
}
function reload(){
 const n=curName();
 if(slot>2||reloadT>0||ammoOf(n)>=W[n].mag||reserveOf(n)<=0)return;
 reloadT=W[n].rel;reloadName=n;zoomed=false;sound(.12,.15,900);
}
function dropMesh(name,x,z,y){
 const g=new T.Group();
 bx(.12,.16,.85,std(0x2a2f3c),0,.1,0,g);bx(.07,.07,.35,steel,0,.13,-.55,g);
 bx(.08,.24,.1,std(0x8a5a34),0,.02,.1,g);
 g.position.set(x,y||0,z);g.rotation.y=rnd(0,6.28);scene.add(g);return g;
}
function dropWeapon(u,name,ammo){
 if(!name)return;
 dropped.push({name,ammo:ammo||{mag:W[name].mag,res:W[name].reserve},
  x:u.x,z:u.z,mesh:dropMesh(name,u.x,u.z,u===me?py:(u.y||0))});
}
function dropOrPickup(){
 if(!me.alive||phase==='buy')return;
 const near=dropped.find(d=>Math.hypot(d.x-me.x,d.z-me.z)<2.2);
 if(near){
  dropped=dropped.filter(d=>d!==near);scene.remove(near.mesh);
  const isPistol=W[near.name].cat==='Pistolas';
  if(isPistol){if(me.side!=='Recruta')dropWeapon(me,me.side,me.ammo[me.side]);me.side=near.name;equip(2)}
  else{if(me.primary)dropWeapon(me,me.primary,me.ammo[me.primary]);me.primary=near.name;equip(1)}
  me.ammo[near.name]=near.ammo;say('Pegou '+near.name,1.2);sound(.1,.1,1000);return;
 }
 if(slot===1&&me.primary){
  dropWeapon(me,me.primary,me.ammo[me.primary]);delete me.ammo[me.primary];me.primary=null;equip(2);
  say('Largou a arma principal (G perto dela para pegar)',1.5);
 }else say('Nenhuma arma por perto para pegar',1.2);
}
/* ---------- combate ---------- */
function damage(v,d,by,head,allowEnd){
 if(!v.alive||phase==='buy'||(phase==='end'&&!allowEnd))return;
 const a=Math.min(v.armor,d*.66);v.armor-=a;v.hp-=d-a;
 if(by&&by!==v&&by.team!==v.team){v.dmgBy=v.dmgBy||{};v.dmgBy[by.name]=(v.dmgBy[by.name]||0)+d}
 if(v===me){
  $('bfogoHurt').style.opacity=.8;
  if(by&&by!==v){
   const ang=Math.atan2(by.x-me.x,by.z-me.z);
   const rel=ang-(yaw+Math.PI);
   const el=$('bfogoDmgDir');el.style.transform='rotate('+(-rel*180/Math.PI)+'deg)';
   el.style.opacity=1;dmgDirT=.9;
  }
 }else if(by&&by!==v&&by.team!==v.team){
  v.heard={x:by.x,z:by.z};v.heardT=3;
  if(!v.target){v.target=by;v.react=Math.min(v.react||.4,.4)}
 }
 if(v.hp<=0){
  v.alive=false;v.hp=0;v.deaths++;v.deathT=0;v.ultPts=Math.min(AG[v.agent].ult[2],(v.ultPts||0)+1); // cair também gera ponto de suprema
  if(by&&by.team!==v.team&&phase!=='end'){
   by.kills++;earn(by,ECON.kill,'eliminações');by.ultPts++;
   units.forEach(u=>{if(u!==by&&u.team===by.team&&(v.dmgBy||{})[u.name]>=40)earn(u,ECON.assist,'assistências')});
   if(by===me)say('+$'+ECON.kill+' eliminação',1);
   if(by===me){tone(660,990,.16,.22);if(me.ultPts>=AG[me.agent].ult[2])say('Suprema pronta! Tecla X',2)}
  }
  feed((by?by.name:'Bomba')+(head?' ◎ ':' ▸ ')+v.name);
  if(sel.mode==='Treino'){
   v.respawn=2;
   if(by&&by.team!==v.team){by.esc=(by.esc||0)+1;escWeapon(by);
    if(by===me)say('Arma nova: '+(me.primary||me.side),1.4)}
  }
  if(v.primary){dropWeapon(v,v.primary,v.ammo[v.primary]);v.primary=null}
  if(bomb.carrier===v){bomb.carrier=null;bomb.state='dropped';bomb.x=v.x;bomb.z=v.z;placeBomb();drawSlots()}
  if(v===me){shopOpen=false;$('bfogoShop').hidden=true;zoomed=false;firing=false;
   if(document.exitPointerLock)document.exitPointerLock();
   say('Você caiu. Assistindo sua equipe',3)}
 }
}
function placeBomb(){
 if(bomb.mesh)scene.remove(bomb.mesh);
 const g=new T.Group();
 bx(.6,.25,.4,std(0x3b4230),0,.13,0,g);
 bomb.led=bx(.12,.08,.12,new T.MeshBasicMaterial({color:0xff3030}),0,.3,0,g);
 g.position.set(bomb.x,groundAt(bomb.x,bomb.z),bomb.z);scene.add(g);bomb.mesh=g;
}
function tracer(a,b){const l=new T.Line(new T.BufferGeometry().setFromPoints([a,b]),
 new T.LineBasicMaterial({color:0xffe6a0,transparent:true}));scene.add(l);fx.push({o:l,t:.07})}
function puff(p,c){const o=mesh(new T.SphereGeometry(.09,8,6),
 new T.MeshBasicMaterial({color:c,transparent:true}),p.x,p.y,p.z,scene);fx.push({o,t:.18,grow:true})}
function hitUnit(o,d,u){
 const uy=u===me?py:(u.y||0),crouchH=u.crouch?.72:1;
 const hx=u.x-o.x,hy=uy+1.66*crouchH-o.y,hz=u.z-o.z;
 const th=hx*d.x+hy*d.y+hz*d.z;
 if(th>0&&hx*hx+hy*hy+hz*hz-th*th<.065)return{t:th,head:true};
 const A=d.x*d.x+d.z*d.z;if(A<1e-6)return null;
 const t=((u.x-o.x)*d.x+(u.z-o.z)*d.z)/A;if(t<0)return null;
 const y=o.y+d.y*t;
 return Math.hypot(o.x+d.x*t-u.x,o.z+d.z*t-u.z)<.45&&y>uy&&y<uy+1.5*crouchH?{t,head:false}:null;
}
const eyeH=()=>crouching?1.12:1.6;
const eye=()=>({x:me.x,y:eyeH()+py,z:me.z});
function dirFrom(sp){
 const d={x:-Math.sin(yaw)*Math.cos(pitch)+rnd(-sp,sp),
          y:Math.sin(pitch)+rnd(-sp,sp),
          z:-Math.cos(yaw)*Math.cos(pitch)+rnd(-sp,sp)};
 const l=Math.hypot(d.x,d.y,d.z);d.x/=l;d.y/=l;d.z/=l;return d;
}
const falloff=(w,dist)=>dist<=w.fall[0]?1:Math.max(w.fall[1],1-(dist-w.fall[0])*.012);
function attack(){
 if(!me.alive||phase!=='live'||cool>0||reloadT>0||slot===4)return;
 const n=curName(),w=W[n];cool=w.rate;
 if(slot!==3){
  const am=ensureAmmo(me,n);
  if(am.mag<=0){sound(.06,.05,1600);reload();return}
  am.mag--;kick=1;me.shootT=.18;
  if(muzzle){muzzle.visible=true;setTimeout(()=>{if(muzzle)muzzle.visible=false},45)}
  sound(n==='Sombra'||n==='Corvo'?.08:.22,w.dmg>60?.3:.14,n==='Sombra'||n==='Corvo'?900:2600);
 }else{swing=1;sound(.08,.1,500)}
 const moving=Math.hypot(input.x,input.y)>.2;
 let sp=w.spread;
 if(crouching&&!moving)sp*=.45;          // agachado e parado: mais preciso
 else if(!moving)sp*=.7;                  // parado
 else if(crouching)sp*=1.4;
 else sp*=2.4;                            // andando/correndo: bem menos preciso
 if(!onGround)sp*=3.2;
 if(zoomed)sp*=.35;
 if(w.cat==='Precisão'&&!zoomed)sp+=.05;
 sp+=spray*(w.cat==='Metralhadoras'?.0016:w.cat==='Submetralhadoras'?.0022:.0012);
 const o=eye();
 for(let p=0;p<w.pel;p++){
  const d=dirFrom(sp);
  let best=rayWall(o,d,slot===3?2.3:90),hit=null,head=false;
  for(const u of units){
   if(u.team===me.team||!u.alive)continue;
   const h=hitUnit(o,d,u);
   if(h&&h.t<best){best=h.t;hit=u;head=h.head}
  }
  const end=new T.Vector3(o.x+d.x*best,o.y+d.y*best,o.z+d.z*best);
  if(slot!==3)tracer(new T.Vector3(o.x+d.x*.6,o.y-.12,o.z+d.z*.6),end);
  if(hit){
   damage(hit,w.dmg*(head?w.hs:1)*falloff(w,best)*(slot===3&&heavyKnife?2:1),me,head);
   puff(end,head?0xffcc4d:0xff5a4f);puff(end,0xffffff);if(head)feed('🎯 Headshot em '+hit.name);
   const c=$('bfogoCross');c.style.transform='rotate(45deg)';
   setTimeout(()=>{c.style.transform=''},90);
   sound(.15,.05,5000);
  }else if(best<(slot===3?2.3:90)){
   puff(end,0xcfc8bb);
   const dc=doorMeshes.find(dd=>dd.hp>0&&cell(end.x+d.x*.15)===dd.x&&cell(end.z+d.z*.15)===dd.y);
   if(dc)hurtDoor(dc,w.cat==='Metralhadoras'?55:34);
   else if(w.cat==='Metralhadoras'||w.cat==='Fuzis'){
    // penetração leve: dano reduzido atrás de caixa/parede fina
    for(const u of units){
     if(u.team===me.team||!u.alive)continue;
     const h=hitUnit(o,d,u);
     if(h&&h.t>best&&h.t<best+3.5){damage(u,w.dmg*.4,me,h.head);puff(end,0xff9d2e);break}
    }
   }
  }
 }
 // recuo controlável: sobe e deriva por categoria; puxar o mouse para baixo compensa
 spray=Math.min(spray+1,30);
 const kickAmt={Pistolas:.008,Submetralhadoras:.006,Escopetas:.02,Fuzis:.009,'Precisão':.025,Metralhadoras:.007}[w.cat]||.008;
 const drift=spray<6?0:(spray<14?.35:-.3);
 pitch=clamp(pitch+kickAmt,-1.3,1.3);yaw+=kickAmt*drift;
 recoilPitch+=kickAmt;recoilYaw+=kickAmt*drift;
 // tiros são ouvidos: bots próximos investigam
 units.forEach(u=>{if(u!==me&&u.alive&&u.team!==me.team&&Math.hypot(u.x-me.x,u.z-me.z)<26){
  u.heard={x:me.x,z:me.z};u.heardT=3}});
}

/* ---------- efeitos de habilidade: partículas, anéis, rastros e sons ---------- */
function burst(x,y,z,color,n=14,speed=3,life=.6,size=.07,grav=-4){
 for(let i=0;i<n;i++){
  const o=mesh(new T.BoxGeometry(size,size,size),new T.MeshBasicMaterial({color,transparent:true}),x,y,z,scene);
  const a=rnd(0,Math.PI*2),e=rnd(-.4,1);
  fx.push({o,t:life*rnd(.6,1.15),life,vx:Math.cos(a)*speed*rnd(.3,1),vy:e*speed,vz:Math.sin(a)*speed*rnd(.3,1),grav,spin:rnd(-7,7)});
 }
}
function ringFx(x,y,z,color,maxR=4,life=.7){
 const o=mesh(new T.TorusGeometry(1,.045,8,40),new T.MeshBasicMaterial({color,transparent:true,opacity:.9}),x,y,z,scene);
 o.rotation.x=Math.PI/2;fx.push({o,t:life,life,ring:maxR});
}
function beamFx(a,b,color){
 const l=new T.Line(new T.BufferGeometry().setFromPoints([a,b]),new T.LineBasicMaterial({color,transparent:true}));
 scene.add(l);fx.push({o:l,t:.35,life:.35});
}
function abilitySound(id,dist=0){
 const v=clamp(.22-dist*.006,.03,.22);
 if(id==='smoke'){sound(v,.7,420);tone(180,90,.5,v*.6)}
 else if(id==='blind'){sound(v,.35,6500);tone(1560,2340,.28,v)}
 else if(id==='sonar'){tone(740,1480,.32,v);setTimeout(()=>tone(990,1980,.25,v*.7),110)}
 else if(id==='dash'){sound(v,.28,1400);tone(320,880,.22,v*.7)}
 else if(id==='leap'){sound(v,.3,700);tone(240,720,.3,v*.8)}
 else if(id==='wall'){sound(v,.45,300);tone(120,240,.4,v)}
 else if(id==='heal'){tone(523,784,.35,v);setTimeout(()=>tone(659,988,.35,v*.8),120)}
 else if(id==='turret'||id==='trap'){sound(v,.25,900);tone(440,660,.2,v)}
 else if(id==='slow'){sound(v,.8,350);tone(300,150,.7,v*.7)}
 else if(id==='nade'||id==='fire'){sound(v,.5,600);tone(200,70,.5,v)}
 else tone(660,990,.25,v);
}
function castFx(u,id){
 const y=(u===me?py:(u.y||0))+1.15,c=AG[u.agent].c;
 burst(u.x,y,u.z,c,id==='ult'?30:16,id==='ult'?4.5:2.6,id==='ult'?.9:.55,.075,-2);
 ringFx(u.x,(u===me?py:(u.y||0))+.12,u.z,c,id==='ult'?5:2.6,id==='ult'?.9:.55);
 if(id==='dash'||id==='leap')for(let i=0;i<5;i++)
  setTimeout(()=>{if(isOpen)burst(u.x,(u===me?py:(u.y||0))+1,u.z,c,7,1.2,.45,.09,0)},i*55);
 if(id==='heal')for(let i=0;i<3;i++)
  setTimeout(()=>{if(isOpen)burst(u.x,y-.4,u.z,0x6fe07a,10,1.4,.8,.06,2.5)},i*140);
}
function ultBanner(u){
 const el=$('bfogoUltFx');if(!el)return;
 el.textContent=(u===me?'★ ':'')+u.name+' · '+AG[u.agent].ult[0];
 el.style.setProperty('--uc','#'+AG[u.agent].c.toString(16).padStart(6,'0'));
 el.classList.remove('show');void el.offsetWidth;el.classList.add('show');
}
/* ---------- habilidades ---------- */
function aimPoint(u){
 if(u!==me){
  const t=u.target||u.heard||u;
  return{x:t.x,y:.1,z:t.z};
 }
 const o=eye(),d=dirFrom(0),t=Math.max(0,rayWall(o,d,26)-.6);
 return{x:o.x+d.x*t,y:Math.max(.1,o.y+d.y*t),z:o.z+d.z*t};
}
function zone(u,p,r,color,opacity,life,extra){
 const o=mesh(new T.SphereGeometry(r,20,14),
  new T.MeshStandardMaterial({color,transparent:true,opacity,roughness:1,side:T.DoubleSide,depthWrite:false}),
  p.x,Math.max(1,p.y||0),p.z,scene);
 const e=Object.assign({t:life,x:p.x,z:p.z,r,o,by:u,
  end:()=>{scene.remove(o);smokes=smokes.filter(s=>s.o!==o)}},extra||{});
 effects.push(e);return e;
}
function facing(u){
 if(u===me)return{x:-Math.sin(yaw),z:-Math.cos(yaw)};
 return{x:Math.sin(u.ry),z:Math.cos(u.ry)};
}
function throwAt(u,id,p){
 const from=u===me?eye():{x:u.x,y:(u.y||0)+1.5,z:u.z};
 const dx=p.x-from.x,dz=p.z-from.z,dist=Math.hypot(dx,dz);
 const flight=clamp(dist/16,.35,1.4);
 const o=mesh(new T.SphereGeometry(.13,10,8),
  new T.MeshStandardMaterial({color:AG[u.agent].c,emissive:AG[u.agent].c,emissiveIntensity:.5}),
  from.x,from.y,from.z,scene);
 projectiles.push({id,by:u,o,trailT:0,x:from.x,y:from.y,z:from.z,
  vx:dx/flight,vz:dz/flight,vy:(0.2-from.y)/flight+9*flight,t:flight+1});
 sound(clamp(.14-dist*.004,.03,.14),.12,700);
}
function effectAt(u,id,p){
 const foes=units.filter(v=>v.alive&&v.team!==u.team);
 if(id==='smoke'){
  const e=zone(u,p,3.2,0xc9c2e8,.96,14);e.o.scale.set(.25,.25,.25);e.expand=1;smokes.push({x:p.x,z:p.z,r:3.2,o:e.o});burst(p.x,1,p.z,0xc9c2e8,22,2.2,.9,.12,1);abilitySound('smoke',Math.hypot(p.x-me.x,p.z-me.z));
 }else if(id==='sonar'){
  zone(u,p,1,0xffcc4d,.5,.6,{grow:9});ringFx(p.x,.25,p.z,0xffcc4d,13,.8);ringFx(p.x,1.2,p.z,0xffe9a0,9,.65);burst(p.x,1,p.z,0xffcc4d,14,2,.6,.06,0);
  let n=0;foes.forEach(v=>{if(Math.hypot(v.x-p.x,v.z-p.z)<13){v.seen=5;n++}});
  if(u===me)say(n+' inimigo(s) no sonar',1.5);
  tone(880,1320,.25,.15);
 }else if(id==='blind'){
  zone(u,p,.8,0xffffff,1,.25);burst(p.x,1.4,p.z,0xffffff,30,5,.5,.07,0);ringFx(p.x,1.4,p.z,0xffffff,5,.45);abilitySound('blind',Math.hypot(p.x-me.x,p.z-me.z));
  foes.forEach(v=>{
   const d=Math.hypot(v.x-p.x,v.z-p.z);
   if(d<16&&sees({x:p.x,z:p.z,y:0},v)){
    if(v===me)$('bfogoFlash').style.opacity=clamp(1.1-d/18,.35,1);
    else{v.blind=Math.max(v.blind||0,2.6);v.target=null}
   }});
  sound(.2,.3,5000);
 }else if(id==='slow'){
  zone(u,p,3.4,0x7fd4c1,.4,7,{slow:true});ringFx(p.x,.18,p.z,0x7fd4c1,3.6,.9);burst(p.x,.5,p.z,0x7fd4c1,20,1.8,1,.09,1);abilitySound('slow',Math.hypot(p.x-me.x,p.z-me.z));
 }else if(id==='fire'||id==='trapfire'||id==='nade'){
  zone(u,p,3,0xff7a2a,.45,6,{burn:true});burst(p.x,.6,p.z,0xff7a2a,34,4,.8,.1,2);burst(p.x,.4,p.z,0xffcc4d,18,2.5,.7,.07,3);ringFx(p.x,.2,p.z,0xff7a2a,3.2,.6);abilitySound('fire',Math.hypot(p.x-me.x,p.z-me.z));
 }else if(id==='trap'){
  const o=mesh(new T.CylinderGeometry(.45,.55,.18,12),
   new T.MeshStandardMaterial({color:0x8a3a20,emissive:0xff5a1a,emissiveIntensity:.7}),
   p.x,.1,p.z,scene);
  effects.push({t:45,x:p.x,z:p.z,r:3.6,o,by:u,trap:true,end:()=>scene.remove(o)});
  burst(p.x,.35,p.z,0xff8a3c,14,1.6,.6,.06,1);ringFx(p.x,.16,p.z,0xff8a3c,1.4,.7);if(u===me)say('Armadilha de brasas armada',1.2);
 }else if(id==='turret'){
  const g=new T.Group();g.position.set(p.x,groundAt(p.x,p.z),p.z);scene.add(g);
  bx(.5,.7,.5,std(0x4a3428),0,.35,0,g);
  const head=bx(.42,.34,.62,std(0xe8603c,{emissive:0x7a2408}),0,.9,0,g);
  bx(.1,.1,.5,steel,0,.9,.5,g);
  effects.push({t:40,x:p.x,z:p.z,r:18,o:g,head,by:u,turret:true,cd:0,end:()=>scene.remove(g)});
  g.scale.set(.2,.2,.2);effects[effects.length-1].assemble=1;burst(p.x,.7,p.z,AG[u.agent].c,18,2,.6,.07,1);if(u===me)say('Torre posicionada',1.2);
 }
}
function ability(u,k){
 if(!u.alive||phase!=='live'||u[k]<=0||(u[k+'Cd']||0)>0)return;
 const id=AG[u.agent][k][1],p=aimPoint(u),f=facing(u);
 if(id==='dash'){
  for(let i=0;i<16;i++)move(u,f.x*.42,f.z*.42);
  puff(new T.Vector3(u.x,(u===me?py:(u.y||0))+1,u.z),0x9fe8ff);
 }else if(id==='leap'){
  if(u===me){if(!onGround)return;vy=10.5;onGround=false}
  else{if((u.y||0)>groundAt(u.x,u.z)+.1)return;u.vy=10.5}
 }else if(id==='wall'){
  const side=Math.abs(f.x)>.7,cells=[];
  for(let i=-1;i<2;i++){
   const cx=cell(p.x)+(side?0:i),cy=cell(p.z)+(side?i:0);
   if(H[cy]&&H[cy][cx]===0&&!units.some(v=>v.alive&&Math.abs(v.x-(cx+.5)*CS)<1.7&&Math.abs(v.z-(cy+.5)*CS)<1.7)){
    H[cy][cx]=3;cells.push([cx,cy]);
   }
  }
  if(!cells.length){if(u===me)say('Sem espaço para a barreira',1.5);return}
  const ms=cells.map(c=>{const m=bx(CS,3,CS,
   std(0x7fe8ff,{transparent:true,opacity:.8,emissive:0x1a6a80}),
   (c[0]+.5)*CS,.15,(c[1]+.5)*CS,scene);m.scale.y=.08;return m});
  burst(p.x,.4,p.z,0x7fe8ff,20,2,.6,.08,1);
  effects.push({t:12,x:p.x,z:p.z,r:3,o:ms[0],wallMs:ms,by:u,
   end:()=>{cells.forEach(c=>{if(H[c[1]][c[0]]===3)H[c[1]][c[0]]=0});ms.forEach(m=>scene.remove(m))}});
 }else if(id==='heal'){
  units.forEach(v=>{if(v.alive&&v.team===u.team&&Math.hypot(v.x-u.x,v.z-u.z)<9)v.hp=Math.min(100,v.hp+45)});
  zone(u,{x:u.x,y:1,z:u.z},1.6,0x6fe07a,.35,1);units.forEach(v=>{if(v.alive&&v.team===u.team)burst(v.x,(v.y||0)+1,v.z,0x6fe07a,14,1.3,.9,.06,2.5)});ringFx(u.x,.2,u.z,0x6fe07a,4,.8);
  if(u===me)say('Sopro vital: equipe curada',1.4);
 }else if(id==='turret'||id==='trap'){
  // sentinela posiciona perto de si, em chão livre
  const q={x:u.x+f.x*1.6,z:u.z+f.z*1.6};
  effectAt(u,id,free(q.x,q.z,.5,u===me?py:(u.y||0))?q:{x:u.x,z:u.z});
 }else{
  throwAt(u,id,p); // fumaça, sonar e clarão voam em arco até o alvo
 }
 u[k]--;u.castT=.55;u.castDur=.55;u.castId=id;u[k+'Cd']=1.1;
 castFx(u,id);abilitySound(id,Math.hypot(u.x-me.x,u.z-me.z));
 if(k==='q'&&u.q<=0)u.sigT=25; // assinatura recarrega
 if(u===me){meCastT=.55;meCastDur=.55;meCastName=AG[u.agent][k][0]}
}
function ultimate(u){
 if(!u.alive||phase!=='live')return;
 const a=AG[u.agent];
 if(u.ultPts<a.ult[2]){if(u===me)say('Suprema: '+u.ultPts+'/'+a.ult[2]+' pontos (eliminação, plantar, desarmar)',1.6);return}
 u.ultPts=0;u.castT=.85;u.castDur=.85;u.castId='ult';castFx(u,'ult');ultBanner(u);abilitySound('ult',Math.hypot(u.x-me.x,u.z-me.z));
 if(u===me){meCastT=.85;meCastDur=.85;meCastName=a.ult[0]}
 const p=aimPoint(u);
 if(u.agent==='Brisa'){
  u.buffT=6;u.q=Math.max(u.q,1);u.e=Math.max(u.e,1);
  u.hp=Math.min(100,u.hp+50); // cura própria do duelista
  zone(u,{x:u.x,y:1,z:u.z},1.4,0x39c6e8,.35,1.2);
 }else if(u.agent==='Muralha'){
  const e=zone(u,p,4.6,0xb9a8f0,.97,16);smokes.push({x:p.x,z:p.z,r:4.6,o:e.o});
  u.armor=Math.max(u.armor,50);
  const keep=u.e;u.e=Math.max(u.e,1);ability(u,'e');u.e=Math.max(keep,u.e);
 }else if(u.agent==='Farol'){
  units.forEach(v=>{if(v.alive&&v.team!==u.team)v.seen=6});
  zone(u,{x:u.x,y:1,z:u.z},1,0xffcc4d,.5,.8,{grow:16});
 }else if(u.agent==='Lume'){
  u.buffT=6;effectAt(u,'blind',{x:u.x,y:1,z:u.z});zone(u,{x:u.x,y:1,z:u.z},1.4,0xffd23c,.4,1);
 }else if(u.agent==='Névoa'){
  const e=zone(u,p,5.2,0xbfe8de,.97,16,{slow:true});smokes.push({x:p.x,z:p.z,r:5.2,o:e.o});
 }else if(u.agent==='Eco'){
  units.forEach(v=>{if(v.alive&&v.team!==u.team){v.seen=6;if(Math.hypot(v.x-u.x,v.z-u.z)<16)v.blind=Math.max(v.blind||0,2)}});
  zone(u,{x:u.x,y:1,z:u.z},1,0x5c8aff,.5,.8,{grow:16});
 }else if(u.agent==='Sopro'){
  units.forEach(v=>{if(v.alive&&v.team===u.team)v.hp=Math.min(100,v.hp+70)});
  zone(u,{x:u.x,y:1,z:u.z},2.2,0x6fe07a,.4,1.4);
 }else if(u.agent==='Faísca'){
  for(let i=0;i<6;i++){const q={x:p.x+rnd(-4.5,4.5),z:p.z+rnd(-4.5,4.5)};
   setTimeout(()=>{if(isOpen&&state==='play'&&phase==='live')effectAt(u,'fire',q)},i*300)}
 }else if(u.agent==='Vigia'){
  u.armor=50;effectAt(u,'turret',{x:u.x+facing(u).x*1.8,z:u.z+facing(u).z*1.8});
  zone(u,{x:u.x,y:1,z:u.z},1.5,0xb8c4d4,.4,1);
 }else if(u.agent==='Brasa'){
  for(let i=0;i<5;i++){
   const q={x:p.x+rnd(-4,4),z:p.z+rnd(-4,4)};
   setTimeout(()=>{if(isOpen&&state==='play'&&phase==='live')effectAt(u,'fire',q)},i*350);
  }
  units.forEach(v=>{ // apoio do sentinela: cura aliados próximos
   if(v.alive&&v.team===u.team&&Math.hypot(v.x-u.x,v.z-u.z)<10)v.hp=Math.min(100,v.hp+40)});
 }
 feed(u.name+' usou '+a.ult[0]+'!');
 if(u===me){say('Suprema: '+a.ult[0],2);tone(523,1046,.4,.25)}
 else sound(clamp(.2-Math.hypot(u.x-me.x,u.z-me.z)*.005,.02,.2),.4,600);
}
function altFire(){
 if(!me.alive||phase!=='live')return;
 const n=curName(),w=W[n];
 if(slot===3){heavyKnife=true;cool=0;attack();heavyKnife=false;cool=.8;say('Golpe pesado de faca',.8);return}
 if(w&&w.zoom){zoomed=!zoomed;return}
 if(w&&w.cat==='Escopetas'&&ammoOf(n)>=2){
  attack();cool=0;attack();cool=.9;say('Tiro duplo da escopeta',.8);return;
 }
 if(n==='Rajada'){
  let shots=0;const burst=()=>{if(isOpen&&phase==='live'&&me.alive&&shots<3){cool=0;attack();shots++;setTimeout(burst,90)}};
  burst();return;
 }
 zoomed=!zoomed; // mira aproximada genérica
}
function pingHere(){if(!me.alive||phase!=='live')return;const p=aimPoint(me);pingAt(p.x,p.z)}
function pingAt(px,pz){
 if(!me.alive||phase!=='live')return;
 const p={x:px,z:pz};
 pings.push({x:p.x,z:p.z,t:6});
 tone(990,990,.12,.2);
 say('Ping marcado — aliados vão olhar/rotacionar',1.4);
 units.forEach(u=>{
  if(u!==me&&u.alive&&u.team===me.team){u.pingGoal={x:p.x,z:p.z};u.pingT=7;u.path=[]}
  if(u.alive&&u.team!==me.team&&Math.hypot(u.x-p.x,u.z-p.z)<4)u.seen=Math.max(u.seen,3);
 });
}
function updateProjectiles(dt){
 projectiles=projectiles.filter(pr=>{
  pr.t-=dt;pr.vy-=18*dt;
  pr.x+=pr.vx*dt;pr.y+=pr.vy*dt;pr.z+=pr.vz*dt;
  pr.o.position.set(pr.x,pr.y,pr.z);pr.o.rotation.x+=dt*9;pr.o.rotation.z+=dt*7;
  pr.trailT-=dt;if(pr.trailT<=0){pr.trailT=.045;burst(pr.x,pr.y,pr.z,AG[pr.by.agent].c,2,.25,.35,.05,0)}
  const ground=groundAt(pr.x,pr.z);
  if(pr.y<=ground+.15||pr.t<=0||hAt(pr.x,pr.z)>=5){
   scene.remove(pr.o);pr.o.geometry.dispose();pr.o.material.dispose();
   effectAt(pr.by,pr.id,{x:pr.x,y:ground,z:pr.z});
   return false;
  }
  return true;
 });
}
function updateEffects(dt){
 effects=effects.filter(e=>{
  e.t-=dt;
  if(e.expand&&e.o){const sc=Math.min(1,e.o.scale.x+dt*2.2);e.o.scale.set(sc,sc,sc);if(sc>=1)e.expand=0}
  if(e.assemble&&e.o){const sc=Math.min(1,e.o.scale.x+dt*2.6);e.o.scale.set(sc,sc,sc);if(sc>=1)e.assemble=0}
  if(e.wallMs)e.wallMs.forEach(m=>{if(m.scale.y<1){m.scale.y=Math.min(1,m.scale.y+dt*2.4);m.position.y=1.5*m.scale.y}});
  if(e.trap&&e.o){const pul=1+Math.sin(clock*7)*.12;e.o.scale.set(pul,1,pul)}
  if(e.slow&&Math.random()<dt*8)burst(e.x+rnd(-e.r,e.r),.4,e.z+rnd(-e.r,e.r),0x7fd4c1,2,.5,.7,.06,1);
  if(e.burn&&Math.random()<dt*20)burst(e.x+rnd(-e.r,e.r),.5,e.z+rnd(-e.r,e.r),Math.random()<.5?0xff7a2a:0xffcc4d,3,1.2,.6,.07,2.5);
  if(e.grow&&e.o){const s=1+(1-Math.max(e.t,0)/.6)*e.grow;e.o.scale.set(s,s,s)}
  if(e.burn){
   if(e.o)e.o.scale.y=.25+Math.random()*.08;
   units.forEach(v=>{
    if(v.alive&&Math.hypot(v.x-e.x,v.z-e.z)<e.r&&(v.team!==e.by.team||v===e.by))
     damage(v,22*dt,e.by);
   });
   damageDoorsNear(e.x,e.z,e.r,30*dt);
  }
  if(e.trap){
   const foe=units.find(v=>v.alive&&v.team!==e.by.team&&Math.hypot(v.x-e.x,v.z-e.z)<e.r);
   if(foe){effectAt(e.by,'fire',{x:e.x,z:e.z});sound(.25,.4,800);e.t=0}
  }
  if(e.turret){
   e.cd-=dt;
   const foe=units.filter(v=>v.alive&&v.team!==e.by.team&&Math.hypot(v.x-e.x,v.z-e.z)<e.r&&sees({x:e.x,z:e.z,y:0},v))
    .sort((a,b)=>Math.hypot(a.x-e.x,a.z-e.z)-Math.hypot(b.x-e.x,b.z-e.z))[0];
   if(foe){
    e.head.rotation.y=Math.atan2(foe.x-e.x,foe.z-e.z);
    if(e.cd<=0){
     e.cd=.55;
     tracer(new T.Vector3(e.x,1.1,e.z),new T.Vector3(foe.x,(foe.y||0)+1.1,foe.z));
     if(Math.random()<.55)damage(foe,8,e.by);
     sound(clamp(.12-Math.hypot(e.x-me.x,e.z-me.z)*.004,.01,.12),.08,2400);
    }
   }
  }
  if(e.t>0)return true;
  e.end();return false;
 });
}
function damageDoorsNear(x,z,r,dmg){
 doorMeshes.forEach(d=>{
  if(d.hp>0&&Math.hypot((d.x+.5)*CS-x,(d.y+.5)*CS-z)<r)hurtDoor(d,dmg);
 });
}
function hurtDoor(d,dmg){
 if(d.hp<=0)return;
 d.hp-=dmg;
 if(d.hp<=0){
  H[d.y][d.x]=0;d.open=1;d.pivot.rotation.y=1.5;d.pivot.position.y=-2.6;
  feed('Porta destruída');
  sound(.4,.5,500);
 }
}
/* ---------- bots ---------- */
const siteCenter=k=>center(k==='C'&&M.C?M.C:M[k]);
function nearestSite(u){
 const opts=['A','B'].concat(M.C?['C']:[]);
 return opts.sort((a,b)=>{
  const pa=siteCenter(a),pb=siteCenter(b);
  return Math.hypot(pa.x-u.x,pa.z-u.z)-Math.hypot(pb.x-u.x,pb.z-u.z)})[0];
}
function goal(u){
 if(u.pingGoal&&u.pingT>0)return u.pingGoal;
 if(sel.mode==='Treino'){
  const foes=units.filter(v=>v.alive&&v.team!==u.team);
  if(foes.length)return foes.sort((a,b)=>Math.hypot(a.x-u.x,a.z-u.z)-Math.hypot(b.x-u.x,b.z-u.z))[0];
  return{x:32,z:36};
 }
 if(bomb.state==='planted'){
  if(u.team===atk)return nearFree(bomb); // pós-plant: cobrir a bomba
  const mates=units.filter(v=>v!==u&&v.alive&&v.team===u.team);
  const near=mates.filter(v=>Math.hypot(v.x-bomb.x,v.z-bomb.z)<16).length;
  if(near>=1||tm<14||!mates.length)return bomb; // retomada em grupo
  return nearFree(siteCenter(nearestSite(bomb))); // espera agrupar
 }
 if(u.team===atk){
  if(bomb.state==='dropped'){
   const mates=units.filter(v=>v.alive&&v.team===atk)
    .sort((a,b)=>Math.hypot(a.x-bomb.x,a.z-bomb.z)-Math.hypot(b.x-bomb.x,b.z-bomb.z));
   return mates.indexOf(u)<2?bomb:nearFree(siteCenter(site));
  }
  if(u.role==='other'&&tm>62)return nearFree(siteCenter(u.post)); // pressão falsa
  if(u.role==='mid'&&tm>70&&!infoSite)return nearFree({x:(M.mid[0]+.5)*CS,z:(M.mid[1]+.5)*CS});
  return u===bomb.carrier?siteCenter(site):nearFree(siteCenter(site));
 }
 // defesa: rotaciona com informação (plant, visto ou ouvido no ponto)
 if(infoSite&&u.post!==infoSite&&(bomb.state==='planted'||infoT>0)){
  const rotators=units.filter(v=>v.alive&&v.team===u.team&&v.post!==infoSite);
  if(rotators.indexOf(u)<2)return nearFree(siteCenter(infoSite));
 }
 if(u.heard&&u.heardT>0)return u.heard;
 return nearFree(u.post==='M'?{x:(M.mid[0]+.5)*CS,z:(M.mid[1]+.5)*CS}:siteCenter(u.post));
}
function botAbility(u){
 if(u.abilCd>0)return;
 const a=AG[u.agent],t=u.target;
 const distT=t?Math.hypot(t.x-u.x,t.z-u.z):99;
 const entering=u.team===atk&&bomb.state!=='planted'&&
  Math.hypot(siteCenter(site).x-u.x,siteCenter(site).z-u.z)<18;
 const defending=u.team!==atk&&bomb.state==='planted';
 const postPlant=bomb.state==='planted'&&u.team===atk;
 if(u.ultPts>=a.ult[2]&&(t||entering||defending||postPlant)){ultimate(u);u.abilCd=6;return}
 const want=id=>{
  if(id==='smoke'||id==='wall'||id==='slow')return entering||defending||postPlant;
  if(id==='blind'||id==='nade')return t&&distT<20;
  if(id==='sonar')return entering||(!t&&u.heard);
  if(id==='dash'||id==='leap')return entering||(t&&distT>10);
  if(id==='heal')return units.some(v=>v.alive&&v.team===u.team&&v.hp<65&&Math.hypot(v.x-u.x,v.z-u.z)<9);
  if(id==='turret'||id==='trap')return !t&&(defending||postPlant||u.post);
  return false;
 };
 for(const k of ['e','q']){
  if(u[k]>0&&want(a[k][1])&&Math.random()<.75){ability(u,k);u.abilCd=rnd(5,10);return}
 }
}
function bot(u,dt){
 const diff=DIFFS[sel.diff];
 u.cd-=dt;u.think-=dt;u.abilCd-=dt;u.heardT-=dt;u.pingT=(u.pingT||0)-dt;
 if(u.sigT>0&&(u.sigT-=dt)<=0)u.q=Math.max(u.q,1);
 if(u.buffT>0)u.buffT-=dt;
 // física vertical: subir em caixas/plataformas e cair
 const ground=groundAt(u.x,u.z);
 u.vy=(u.vy||0)-18*dt;u.y=(u.y||0)+u.vy*dt;
 if(u.y<=ground){u.y=ground;u.vy=0}
 if(u.blind>0){u.blind-=dt;u.walk=0;return}
 if(u.think<=0){
  u.think=.18;
  let best=null,bd=44;
  for(const v of units){
   if(!v.alive||v.team===u.team)continue;
   const d=Math.hypot(v.x-u.x,v.z-u.z);
   let ang=Math.atan2(v.x-u.x,v.z-u.z)-u.ry;
   while(ang>Math.PI)ang-=Math.PI*2;while(ang<-Math.PI)ang+=Math.PI*2;
   if(d<bd&&(d<7||Math.abs(ang)<1.15)&&sees(u,v)){best=v;bd=d}
  }
  if(best&&best!==u.target)u.react=rnd(diff.react[0],diff.react[1]);
  u.target=best;
  if(best){
   best.seen=Math.max(best.seen,1.2);
   const s=nearestSite(best),c=siteCenter(s);
   if(Math.hypot(best.x-c.x,best.z-c.z)<15){infoSite=s;infoT=8}
  }
  botAbility(u);
 }
 const t=u.target;
 let walking=false;
 const w=W[u.primary||u.side];
 if(u.botReload>0){u.botReload-=dt;if(u.botReload<=0)u.magCount=w.mag}
 if(t&&t.alive&&sees(u,t)){
  u.ry=Math.atan2(t.x-u.x,t.z-u.z);
  u.react-=dt;
  const d=Math.hypot(t.x-u.x,t.z-u.z);
  u.crouch=d>16&&Math.random()<.01?true:(d<9?false:u.crouch);
  // strafe curto entre rajadas, parado ao atirar (precisão)
  if(u.cd>0.12){
   u.strafe-=dt;
   if(u.strafe<=0)u.strafe=rnd(.4,.9);
   const side=Math.sin(clock*2+u.x)>0?1:-1;
   move(u,Math.cos(u.ry)*side*1.6*dt,-Math.sin(u.ry)*side*1.6*dt);
   walking=true;
  }
  if(u.react<=0&&u.cd<=0&&u.botReload<=0){
   if(u.magCount<=0){u.botReload=w.rel;u.cd=w.rel}
   else{
    u.magCount--;u.burst++;u.shootT=.18;
    u.cd=u.burst>=diff.burst?rnd(.45,.8):Math.max(w.rate*2.2,.16);
    if(u.burst>=diff.burst)u.burst=0;
    const near=w.cat==='Escopetas';
    let chance=clamp(.52-d*.01,.08,.5)*diff.acc;
    if(near)chance=clamp(.95-d*.08,0,.85)*diff.acc;
    if(w.cat==='Precisão')chance=.58*diff.acc;
    if(t===me&&crouching)chance*=.8;
    if(u.crouch)chance*=1.15;
    const hit=Math.random()<chance;
    const ty=(t===me?py:(t.y||0))+1.25;
    tracer(new T.Vector3(u.x,(u.y||0)+1.35,u.z),
     new T.Vector3(t.x+(hit?0:rnd(-.7,.7)),ty+(hit?0:rnd(-.4,.4)),t.z+(hit?0:rnd(-.7,.7))));
    sound(clamp(.13-d*.003,.015,.13),.1,1800);
    if(hit){
     const head=Math.random()<.12*diff.acc;
     const dmg=Math.min(w.dmg*(near?3.2:1)*(head?w.hs:1),w.cat==='Precisão'?120:150)*.72*falloff(w,d);
     damage(t,dmg,u,head);
    }
   }
  }
 }else{
  u.crouch=false;
  u.goalT-=dt;
  // recalcula rota periodicamente, se bloqueado ou travado
  const stuck=Math.hypot(u.x-u.lastX,u.z-u.lastZ)<.05&&u.path.length>0;
  u.stuckT=stuck?u.stuckT+dt:0;
  if(!u.path.length||u.goalT<=0||u.blocked||u.stuckT>.7){
   const g=goal(u);
   u.path=path(u.x,u.z,g.x,g.z);
   u.goalT=rnd(.9,1.5);u.blocked=false;u.stuckT=0;
  }
  u.lastX=u.x;u.lastZ=u.z;
  const n=u.path[0];
  if(n){
   const dx=n.x-u.x,dz=n.z-u.z,d=Math.hypot(dx,dz);
   if(d<.35)u.path.shift();
   else{
    // separação: não empilha em aliado nem atravessa inimigo
    let sx=0,sz=0;
    units.forEach(v=>{
     if(v===u||!v.alive)return;
     const dd=Math.hypot(u.x-v.x,u.z-v.z);
     if(dd<1.1&&dd>.01){sx+=(u.x-v.x)/dd*(1.1-dd);sz+=(u.z-v.z)/dd*(1.1-dd)}
    });
    const speed=diff.speed*(u.buffT>0?1.35:1)*(w.cat==='Metralhadoras'?.9:1);
    const step=Math.min(d,speed*dt);
    move(u,dx/d*step+sx*dt*2,dz/d*step+sz*dt*2);
    u.ry=Math.atan2(dx,dz);walking=true;
    // pula para caixa/plataforma do próximo passo
    const nh=groundAt(n.x,n.z);
    if(nh>(u.y||0)+.66&&d<2.2&&Math.abs(u.vy)<.1)u.vy=7.4;
    // passos audíveis para o jogador
    u.stepT-=dt;
    if(u.stepT<=0){
     u.stepT=.38;
     const pd=Math.hypot(u.x-me.x,u.z-me.z);
     if(pd<15&&me.alive)sound(clamp(.09-pd*.005,.01,.09),.07,500);
    }
   }
  }
  // pega arma largada se estiver sem principal
  if(!u.primary){
   const drop=dropped.find(dd=>Math.hypot(dd.x-u.x,dd.z-u.z)<1.6&&W[dd.name].cat!=='Pistolas');
   if(drop){
    dropped=dropped.filter(dd=>dd!==drop);scene.remove(drop.mesh);
    u.primary=drop.name;u.ammo[drop.name]=drop.ammo;u.magCount=drop.ammo.mag;
   }
  }
 }
 u.walk=walking?(u.walk||0)+dt*9:0;
}
/* ---------- regras da rodada ---------- */
function endRound(team,why){
 if(phase==='end')return;
 phase='end';tm=4.5;score[team]++;
 const planted=bomb.state==='planted'||bomb.state==='defused';
 units.forEach(u=>{
  if(u.team===team){earn(u,ECON.win,'vitória');lossStreak[u.team]=0}
  else{
   lossStreak[u.team]++;
   earn(u,ECON.loss[Math.min(lossStreak[u.team]-1,2)],'derrota');
   if(u.team===atk&&planted)earn(u,ECON.plantTeam,'plant da equipe');
  }
 });
 const parts=Object.entries(me.earnLog||{}).map(([k,v])=>k+' +$'+v);
 lastEarn=(parts.length?parts.join(' · '):'sem ganhos')+' → saldo $'+me.money;
 say((team===me.team?'Rodada vencida: ':'Rodada perdida: ')+why+' · '+lastEarn,4.5);
 feed('💰 '+lastEarn);
 tone(team===me.team?784:392,team===me.team?1046:262,.35,.22);
}
function endMatch(){
 if(matchEnded)return;
 matchEnded=true;state='end';
 if(document.exitPointerLock)document.exitPointerLock();
 const won=score[me.team]>score[1-me.team];
 const mvp=units.slice().sort((a,b)=>b.kills-a.kills||a.deaths-b.deaths)[0];
 // patente local por vitórias (nomes originais)
 let rank={wins:0,points:0};
 try{rank=Object.assign(rank,JSON.parse(localStorage.getItem('blocoFogoRank')||'{}'))}catch(e){}
 if(won){rank.wins++;rank.points+=25}else rank.points+=5;
 try{localStorage.setItem('blocoFogoRank',JSON.stringify(rank))}catch(e){}
 $('bfogoEndTitle').textContent=won?'🏆 Vitória '+score[me.team]+' a '+score[1-me.team]
  :'Derrota '+score[me.team]+' a '+score[1-me.team];
 $('bfogoEndBody').innerHTML='<p>MVP da partida: <b>'+mvp.name+'</b> ('+mvp.agent+') — '+
  mvp.kills+' eliminações, '+mvp.deaths+' mortes.</p><p>Sua patente: <b>'+rankName(rank.points)+
  '</b> · '+rank.wins+' vitória(s) neste aparelho.</p>'+scoreTable();
 $('bfogoEnd').hidden=false;$('bfogoLock').style.display='none';
 tone(won?880:330,won?1320:220,.5,.25);
}
const RANKS=[[0,'Pedra'],[50,'Bronze de Bloco'],[125,'Ferro'],[225,'Prata'],[350,'Ouro'],[525,'Platina'],[750,'Diamante'],[1050,'Mestre do Bloco']];
function rankName(points){
 let name=RANKS[0][1];
 RANKS.forEach(r=>{if(points>=r[0])name=r[1]});
 return name;
}
function rules(dt){
 if(sel.mode==='Treino')return;
 const at=units.filter(u=>u.team===atk&&u.alive);
 const df=units.filter(u=>u.team!==atk&&u.alive);
 if(infoT>0)infoT-=dt;
 if(bomb.state==='dropped'){
  const u=at.find(u=>Math.hypot(u.x-bomb.x,u.z-bomb.z)<1.6);
  if(u){
   bomb.state='carried';bomb.carrier=u;
   if(bomb.mesh)scene.remove(bomb.mesh);
   feed(u.name+' pegou a bomba');
   if(u===me){say('Você pegou a bomba — plante em A, B'+(M.C?' ou C':''),2);drawSlots()}
  }
 }
 let actor=null,need=0;
 if(bomb.state==='carried'&&bomb.carrier&&bomb.carrier.alive){
  const c=bomb.carrier;
  const inSite=inRect(c,M.A)||inRect(c,M.B)||(M.C&&inRect(c,M.C));
  if(inSite&&(c===me?useHeld:(!c.target||units.some(v=>v.alive&&v.team===c.team&&v!==c&&Math.hypot(v.x-c.x,v.z-c.z)<9))))
   {actor=c;need=4}
 }else if(bomb.state==='planted'){
  const near=df.filter(u=>Math.hypot(u.x-bomb.x,u.z-bomb.z)<2.2);
  actor=near.find(u=>u===me&&useHeld)||
        near.filter(u=>u!==me&&!u.target).sort((a,b)=>(b.kit?1:0)-(a.kit?1:0))[0];
  if(actor)need=actor.kit?4:7;
 }
 if(actor){
  if(bomb.actor!==actor){bomb.actor=actor;useT=0}
  useT+=dt;
  if(actor!==me){actor.path=[];actor.crouch=true}
  if(useT>=need){
   useT=0;bomb.actor=null;
   if(need===4){
    bomb.state='planted';bomb.x=actor.x;bomb.z=actor.z;bomb.carrier=null;
    placeBomb();tm=40;bomb.beep=0;
    earn(actor,ECON.plant,'plantar');actor.ultPts++;if(actor===me)say('+$'+ECON.plant+' por plantar',1.5);
    infoSite=nearestSite(bomb);infoT=40;
    say('Bomba plantada no ponto '+infoSite,3);tone(440,880,.3,.22);
    drawSlots();
    if(actor===me)equip(me.primary?1:2);
   }else{
    bomb.state='defused';earn(actor,ECON.defuse,'desarmar');actor.ultPts++;
    endRound(1-atk,'bomba desarmada');
   }
  }
 }else{useT=0;bomb.actor=null}
 $('bfogoBar').hidden=!(actor===me);
 if(actor===me)$('bfogoBar').firstChild.style.width=(useT/need*100)+'%';
 if(phase==='end')return;
 if(bomb.state==='planted'){
  bomb.beep-=dt;
  if(bomb.beep<=0){
   bomb.beep=Math.max(.15,tm/40);
   sound(.16,.06,6000);
   if(bomb.led)bomb.led.visible=!bomb.led.visible;
  }
  if(tm<=0){
   sound(.8,1.2,400);
   units.forEach(u=>{
    if(u.alive&&Math.hypot(u.x-bomb.x,u.z-bomb.z)<14)damage(u,999,null,false,true);
   });
   $('bfogoFlash').style.opacity=1;
   endRound(atk,'a bomba explodiu');
  }else if(!df.length)endRound(atk,'defesa eliminada');
 }else{
  if(!df.length)endRound(atk,'defesa eliminada');
  else if(!at.length)endRound(1-atk,'ataque eliminado');
  else if(tm<=0)endRound(1-atk,'o tempo acabou');
 }
}
/* ---------- atualização ---------- */
const input={x:0,y:0},keys={};
function update(dt){
 clock+=dt;tm-=dt;
 if(msgT>0&&(msgT-=dt)<=0)$('bfogoMsg').textContent='';
 $('bfogoFlash').style.opacity=Math.max(0,+$('bfogoFlash').style.opacity-dt*.45);
 $('bfogoHurt').style.opacity=Math.max(0,+$('bfogoHurt').style.opacity-dt*2);
 if(dmgDirT>0){dmgDirT-=dt;if(dmgDirT<=0)$('bfogoDmgDir').style.opacity=0}
 // portas abrem perto de unidade viva (se não destruídas)
 doorMeshes.forEach(d=>{
  if(d.hp<=0)return;
  const cx=(d.x+.5)*CS,cz=(d.y+.5)*CS;
  const near=units.some(u=>u.alive&&Math.hypot(u.x-cx,u.z-cz)<3.4);
  d.open=clamp(d.open+(near?dt*2.4:-dt*2.4),0,1);
  H[d.y][d.x]=d.open>.55?0:3;
  d.pivot.rotation.y=d.open*1.45;
 });
 if(phase==='buy'){
  if(shopOpen)$('bfogoMoney').textContent='Loja: $'+me.money+' · '+Math.max(0,Math.ceil(tm))+' s';
  if(tm<=0){
   phase='live';tm=100;shopOpen=false;$('bfogoShop').hidden=true;say('Valendo!',1.5);tone(880,880,.25,.2);
   if(me.alive&&!matchMedia('(pointer:coarse)').matches&&!locked)
    $('bfogoLock').style.display='flex';
  }
 }
 if(phase==='end'&&tm<=0){
  if(score[0]>=winRounds||score[1]>=winRounds){endMatch();return}
  newRound();
 }
 if(sel.mode==='Treino'&&phase==='live'){
  const top=units.slice().sort((a,b)=>b.kills-a.kills)[0];
  if(top.kills>=12||tm<=0){
   score[top.team]=winRounds;score[1-top.team]=0;
   if(top!==me&&top.team===me.team)score[me.team]=winRounds;
   phase='end';tm=0;endMatch();return;
  }
  units.forEach(u=>{
   if(!u.alive&&u.respawn>0&&(u.respawn-=dt)<=0){
    const spots=[[14,32],[4,9],[26,9],[15,20],[5,20],[26,20]];
    const s=spots[Math.random()*spots.length|0];
    Object.assign(u,{x:(s[0]+.5)*CS,z:(s[1]+.5)*CS,y:0,vy:0,hp:100,armor:50,alive:true,target:null,blind:0});
    if(u===me){py=0;vy=0;say('Você voltou ao treino',1.2)}
   }
  });
 }
 input.x=(keys.KeyD?1:0)-(keys.KeyA?1:0)+joy.x;
 input.y=(keys.KeyS?1:0)-(keys.KeyW?1:0)+joy.y;
 if(phase==='buy'){input.x=0;input.y=0;firing=false}
 cool-=dt;
 if(reloadT>0&&(reloadT-=dt)<=0&&reloadName){
  const am=ensureAmmo(me,reloadName),need=W[reloadName].mag-am.mag;
  const take=Math.min(need,am.res);am.mag+=take;am.res-=take;reloadName=null;
 }
 if(me.sigT>0&&(me.sigT-=dt)<=0){me.q=Math.max(me.q,1);say('Assinatura recarregada (Q)',1.2)}
 if(me.buffT>0)me.buffT-=dt;
 // recuo recupera e spray esfria
 if(spray>0)spray=Math.max(0,spray-dt*14);
 const rec=Math.min(recoilPitch,dt*.05);
 pitch=clamp(pitch-rec,-1.3,1.3);recoilPitch-=rec;
 const recY=Math.sign(recoilYaw)*Math.min(Math.abs(recoilYaw),dt*.03);
 yaw-=recY;recoilYaw-=recY;
 crouching=!!(keys.ControlLeft||keys.ControlRight||keys.KeyC||touchCrouch)&&me.alive;
 if(crouching&&onGround&&Math.hypot(input.x,input.y)>.2&&phase==='live'&&!me.slideT)me.slideT=.55;
 if(me.slideT>0)me.slideT-=dt;
 me.crouch=crouching;
 if(me.alive){
  const moving=Math.hypot(input.x,input.y)>.2;
  const w=W[curName()];
  let speed=keys.ShiftLeft||keys.ShiftRight?2.6:slot===3?6:4.8;
  if(crouching)speed=me.slideT>0?7.2:2.3;
  if(w&&w.cat==='Metralhadoras')speed*=.9;
  if(w&&w.cat==='Precisão')speed*=.94;
  if(me.buffT>0)speed*=1.35;if(effects.some(e=>e.slow&&e.by.team!==me.team&&Math.hypot(me.x-e.x,me.z-e.z)<e.r))speed*=.55;
  if(zoomed)speed*=.55;
  const l=Math.max(1,Math.hypot(input.x,input.y)),sp=speed*dt/l;
  const sn=Math.sin(yaw),cs=Math.cos(yaw),ox=me.x,oz=me.z;
  move(me,(input.x*cs+input.y*sn)*sp,(-input.x*sn+input.y*cs)*sp);
  if(phase==='buy'){
   const z=center(me.team===atk?[11,30,20,34]:[12,1,19,5]);
   if(Math.hypot(me.x-z.x,me.z-z.z)>11){me.x=ox;me.z=oz}
  }
  // vertical: chão, caixas, plataformas e corda
  const ground=groundAt(me.x,me.z);
  let onRope=false;
  if(M.rope&&Math.hypot(me.x-(M.rope[0]+.5)*CS,me.z-(M.rope[1]+.5)*CS)<1.6&&(keys.Space||useHeld)){
   py=Math.min(2.45,py+3*dt);vy=0;onRope=true;onGround=false;
  }
  if(!onRope){
   py+=vy*dt;vy-=18*dt;
   if(py<=ground){py=ground;vy=0;onGround=true}else onGround=false;
  }
  // passos: corrida é ouvida por bots próximos; agachado/devagar é silencioso
  if(moving&&onGround){
   stepT-=dt;
   if(stepT<=0){
    stepT=crouching?.55:.36;
    const silent=crouching||keys.ShiftLeft||keys.ShiftRight;
    if(!silent){
     sound(.05,.06,480);
     units.forEach(u=>{
      if(u!==me&&u.alive&&u.team!==me.team&&Math.hypot(u.x-me.x,u.z-me.z)<13){
       u.heard={x:me.x,z:me.z};u.heardT=3;
      }
     });
    }
   }
  }
  if(firing){
   attack();
   const ww=W[curName()];
   if(!ww||!ww.auto)firing=false;
  }
 }
 // teleporte (Oásis): par de portais com recarga
 teleCd-=dt;
 if(M.teleport&&teleCd<=0){
  for(const u of units){
   if(!u.alive)continue;
   M.teleport.forEach((tp,i)=>{
    const px=(tp[0]+.5)*CS,pz=(tp[1]+.5)*CS;
    if(Math.hypot(u.x-px,u.z-pz)<1.3){
     const other=M.teleport[1-i];
     u.x=(other[0]+.5)*CS+(i?1.8:-1.8);u.z=(other[1]+.5)*CS;
     u.path=[];teleCd=3;
     if(u===me){say('Teleportado!',1);tone(660,1320,.25,.2)}
     else sound(clamp(.15-Math.hypot(u.x-me.x,u.z-me.z)*.005,.01,.15),.2,900);
    }
   });
  }
 }
 pings=pings.filter(p=>(p.t-=dt)>0);
 if(phase==='live'){
  units.forEach(u=>{if(u!==me&&u.alive)bot(u,dt)});
  rules(dt);
 }
 updateProjectiles(dt);
 updateEffects(dt);
 if(meCastT>0)meCastT-=dt;
 units.forEach(u=>{
  u.seen-=dt;if(u.castT>0)u.castT-=dt;if(u.qCd>0)u.qCd-=dt;if(u.eCd>0)u.eCd-=dt;if(u.shootT>0)u.shootT-=dt;if(u.swapT>0)u.swapT-=dt;
  const g=u.mesh,uy=u===me?py:(u.y||0);
  g.visible=!(u===me&&me.alive);
  // velocidade real a partir do deslocamento (vale p/ jogador e bots)
  const spd=dt>0?Math.hypot(u.x-(u.px??u.x),u.z-(u.pz??u.z))/dt:0;u.px=u.x;u.pz=u.z;
  const moving=u.alive&&spd>.6,air=u.alive&&uy>groundAt(u.x,u.z)+.25;
  u.anim=(u.anim||0)+dt*(moving?spd*2.1:2);
  const sw=moving?Math.sin(u.anim)*clamp(spd/5,.4,1)*.75:0;
  const planting=bomb.actor===u,reloading=u===me?reloadT>0:(u.botReload||0)>0;
  const aiming=u.alive&&(!!u.target||planting||u.castT>0||reloading);
  // animações suaves com interpolação (sem cortes nem T-pose)
  const lerp=(o,k,target,sp=14)=>{o[k]+=(target-o[k])*Math.min(1,dt*sp)};
  const slide=u===me&&me.slideT>0;
  let legL,legR;
  if(!u.alive){legL=.25;legR=-.15}
  else if(slide){legL=-1.25;legR=.35}
  else if(air){legL=.65;legR=-.45}
  else if(u.crouch||planting){legL=-1.15;legR=.55}
  else{legL=sw;legR=-sw}
  lerp(u.legs[0].rotation,'x',legL);lerp(u.legs[1].rotation,'x',legR);
  const armSwing=aiming?0:sw*.55;
  const castK=u.castT>0?Math.sin(clamp(1-u.castT/(u.castDur||.55),0,1)*Math.PI):0;
  let armL=-1.25+armSwing,armR=-1.25-armSwing;
  if(planting){armL+=.85;armR+=.85}
  if(reloading)armR+=.55;
  if(u.castT>0){
   if(u.castId==='dash'||u.castId==='leap'){armL+=.9*castK;armR+=.9*castK}
   else if(u.castId==='heal'||u.castId==='ult'){armL-=1.15*castK;armR-=1.15*castK}
   else if(u.castId==='wall'||u.castId==='turret'||u.castId==='trap'){armL-=.75*castK;armR-=.35*castK}
   else{armL-=1.0*castK;armR+=.25*castK} // arremesso/gesto da habilidade
  }
  if(u.shootT>0)armR+=.16*(u.shootT/.18);
  lerp(u.arms[0].rotation,'x',armL,18);lerp(u.arms[1].rotation,'x',armR,18);
  lerp(u.arms[0].rotation,'z',.35-castK*.45,16);lerp(u.arms[1].rotation,'z',-.25+castK*.45,16);
  const bob=moving?Math.abs(Math.sin(u.anim))*.07:Math.sin(clock*2+u.anim)*.012;
  lerp(u.body.position,'y',(u.crouch||planting?-.34:slide?-.42:0)+bob,16);
  lerp(u.body.rotation,'z',moving?Math.sin(u.anim)*.045:0,12);
  lerp(u.body.rotation,'x',planting?.5:slide?.55:(moving?.1:0)+(u.shootT>0?.07:0)-castK*.12,14);
  lerp(u.head.rotation,'y',aiming?0:Math.sin(clock*.7+u.anim)*.14,8);
  lerp(u.head.rotation,'x',planting?.45:u.castT>0?-.18:0,12);
  if(u.antenna&&u.antenna.material&&u.antenna.material.color)u.antenna.material.color.setHex(Math.sin(clock*6)>0?0xffcc4d:0x8a6a1a);
  lerp(u.gun.rotation,'x',reloading?-.9:(u.castT>0?.45:0)+(u.shootT>0?-.18:0)+(u.swapT>0?.7:0),18);
  lerp(u.gun.position,'y',1.1+(reloading?-.12:0)+(planting?-.35:0)-(u.swapT>0?.18:0),16);
  // morte: cai de costas com animação
  if(!u.alive)u.deathT=Math.min(1,(u.deathT||0)+dt*2.6);
  const fall=u.alive?0:(1-Math.pow(1-u.deathT,3));
  g.position.set(u.x,uy+fall*.28,u.z);
  g.rotation.y=u===me?yaw+Math.PI:u.ry;
  g.rotation.x=-fall*Math.PI/2;
  g.scale.y=1;
  u.mark.visible=u.alive&&(u.team===me.team||u.seen>0);
  u.mark.position.y=2.35+Math.sin(clock*4+u.anim)*.07;
 });
 fx=fx.filter(f=>{
  f.t-=dt;
  if(f.vx!==undefined){f.vy+=(f.grav||0)*dt;f.o.position.x+=f.vx*dt;f.o.position.y+=f.vy*dt;f.o.position.z+=f.vz*dt;
   f.o.rotation.x+=(f.spin||0)*dt;f.o.rotation.y+=(f.spin||0)*.7*dt;
   if(f.o.material.transparent)f.o.material.opacity=clamp(f.t/(f.life||1),0,1)}
  if(f.ring){const k=1-Math.max(f.t,0)/(f.life||1),sc=.3+k*f.ring;f.o.scale.set(sc,sc,sc);
   if(f.o.material.transparent)f.o.material.opacity=.9*(1-k)}
  if(f.grow)f.o.scale.multiplyScalar(1+dt*9);
  if(f.t>0)return true;
  scene.remove(f.o);f.o.geometry.dispose();f.o.material.dispose();return false;
 });
 if(scoreShown)drawScore();
}
/* ---------- desenho ---------- */
function view(){
 let zoom=settings.fov;
 if(me.alive){
  cam.position.set(me.x,eyeH()+py,me.z);
  cam.rotation.set(pitch,yaw,0);
  const w=W[curName()];
  if(zoomed&&w)zoom=w.zoom||settings.fov-12;
  if(me.buffT>0)zoom+=6;
 }else{
  const a=units.find(u=>u.alive&&u.team===me.team)||me;
  cam.position.set(a.x-Math.sin(a.ry)*3,(a.y||0)+3.4,a.z-Math.cos(a.ry)*3);
  if(hAt(cam.position.x,cam.position.z)>=5)cam.position.set(a.x,(a.y||0)+4.5,a.z);
  cam.lookAt(a.x+Math.sin(a.ry)*4,(a.y||0)+1,a.z+Math.cos(a.ry)*4);
  if(a!==me)a.mesh.visible=true;
 }
 if(Math.abs(cam.fov-zoom)>.1){cam.fov=zoom;cam.updateProjectionMatrix()}
 const scoped=me.alive&&zoomed&&W[curName()]&&W[curName()].cat==='Precisão';
 $('bfogoScope').hidden=!scoped;
 kick*=.82;swing*=.88;
 const moving=Math.hypot(input.x,input.y)>.2;
 const bob=moving&&onGround?Math.sin(clock*11)*.012:Math.sin(clock*2)*.003;
 const nar=cam.aspect<1;
 vm.position.set(zoomed?0:(nar?.11:.21),
  -.2+bob-(reloadT>0?.22:0)-swing*.08-(crouching?.03:0)-(me.swapT>0?.14:0)+(meCastT>0?.05:0),-.55+kick*.07);
 vm.rotation.set(kick*.12+(reloadT>0?-.6:0)+(meCastT>0?-.55*Math.sin(clamp(1-meCastT/(meCastDur||.55),0,1)*Math.PI):0)+(me.swapT>0?.5:0),
  zoomed?0:.06+(slot===3?.35+swing*1.2:0),slot===3?.25:0);
 vm.visible=me.alive;
 R.clear();R.render(scene,cam);
 if(me.alive&&!scoped){R.clearDepth();R.render(vScene,vCam)}
}
let mc=null;
function minimap(){
 if(!mc)mc=$('bfogoMap').getContext('2d');
 const s=4;
 mc.fillStyle='rgba(9,13,24,.88)';mc.fillRect(0,0,128,144);
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(H[y][x]<5){
  mc.fillStyle=doorCells.has(x+','+y)?'#3f6d8e':H[y][x]?'#6b5f52':'#47516b';
  mc.fillRect(x*s,y*s,s,s);
 }
 mc.fillStyle='#ffcc4d';mc.font='bold 14px sans-serif';
 ['A','B'].concat(M.C?['C']:[]).forEach(k=>{
  const p=center(M[k]);mc.fillText(k,p.x/CS*s-4,p.z/CS*s+5)});
 mc.font='bold 8px sans-serif';mc.fillStyle='#cfe0ff';
 mc.fillText('MEIO',(M.mid[0]+.5)*s-11,(M.mid[1]+.5)*s+3);
 mc.fillText('DEF',58,12);mc.fillText('ATK',58,140);
 if(M.teleport){mc.fillStyle='#18e0c8';
  M.teleport.forEach(tp=>mc.fillRect(tp[0]*s+1,tp[1]*s+1,3,3))}
 pings.forEach(p=>{
  mc.strokeStyle='#ffcc4d';mc.lineWidth=2;
  mc.beginPath();mc.arc(p.x/CS*s,p.z/CS*s,4+Math.sin(clock*8)*1.5,0,7);mc.stroke();
 });
 units.forEach(u=>{
  // inimigo só aparece com informação: visto, sonar ou ping
  if(!u.alive||(u.team!==me.team&&u.seen<=0))return;
  mc.fillStyle=u===me?'#fff':u.team===me.team?'#43d9c0':'#ff5a4f';
  mc.beginPath();mc.arc(u.x/CS*s,u.z/CS*s,u===me?3.5:2.6,0,7);mc.fill();
 });
 if(bomb.state!=='carried'&&bomb.state!=='none'&&(bomb.state==='planted'||me.team===atk)){
  mc.fillStyle='#ff9d2e';mc.fillRect(bomb.x/CS*s-3,bomb.z/CS*s-3,6,6);
 }
}
function hud(){
 const t=Math.max(0,Math.ceil(tm));
 const al=k=>units.filter(u=>u.team===k&&u.alive).length;
 $('bfogoTop').innerHTML=sel.mode==='Treino'
  ?'Treino <b>'+me.kills+'</b>/12 · '+t+'s'
  :'<span class="bfogo-ally">'+al(me.team)+'●</span><b>'+score[me.team]+'</b>'+
   '<span class="bfogo-clock">'+(bomb.state==='planted'?'💣':'')+t+'</span>'+
   '<b>'+score[1-me.team]+'</b><span class="bfogo-foe">●'+al(1-me.team)+'</span>';
 const a=AG[me.agent],hp=Math.max(0,Math.ceil(me.hp)),arm=Math.ceil(me.armor);
 $('bfogoStat').innerHTML='<b>'+hp+'</b><span class="bfogo-hpbar"><i style="width:'+hp+'%"></i></span>'+
  '<small>'+(arm?'🛡'+arm+' · ':'')+'$'+me.money+(me.kit?' · kit':'')+'</small>';
 const n=curName(),w=W[n];
 $('bfogoAmmo').innerHTML=w&&w.mag
  ?'<b>'+(reloadT>0?'…':ammoOf(n))+'</b><small>/'+reserveOf(n)+' '+n+'</small>'
  :'<b>'+(n==='Faca'?'🔪':'💣')+'</b><small>'+(n==='Bomba'?'segure F no ponto':n)+'</small>';
 const ultReady=me.ultPts>=a.ult[2];
 const qCd=me.q<=0&&me.sigT>0?clamp(1-me.sigT/25,0,1):me.qCd>0?clamp(1-me.qCd/1.1,0,1):1;
 const eCd=me.eCd>0?clamp(1-me.eCd/1.1,0,1):1;
 const ultPct=clamp(me.ultPts/a.ult[2],0,1);
 $('bfogoAbil').innerHTML=
  '<span class="bfogo-ab'+(me.q>0?' on':'')+'" title="'+a.q[0]+' (Q)"><b class="bfogo-cd" style="width:'+(qCd*100)+'%"></b>'+a.icon+'<i>Q</i><em>'+me.q+(me.sigT>0?' · '+Math.ceil(me.sigT)+'s':'')+'</em></span>'+
  '<span class="bfogo-ab'+(me.e>0?' on':'')+'" title="'+a.e[0]+' (E)"><b class="bfogo-cd" style="width:'+(eCd*100)+'%"></b>✦<i>E</i><em>'+me.e+'</em></span>'+
  '<span class="bfogo-ab bfogo-ult'+(ultReady?' on ready':'')+'" title="'+a.ult[0]+' (X)"><b class="bfogo-cd ult" style="width:'+(ultPct*100)+'%"></b>★<i>X</i><em>'+me.ultPts+'/'+a.ult[2]+'</em></span>';
 const castEl=$('bfogoCast');
 if(castEl){castEl.hidden=meCastT<=0;
  if(meCastT>0){castEl.querySelector('span').textContent=meCastName;
   castEl.querySelector('i').style.width=(clamp(1-meCastT/(meCastDur||.55),0,1)*100)+'%'}}
 // banner da fase de compra (40 s) com Loja + Pronto
 const buy=phase==='buy'&&me.alive;
 $('bfogoBuy').hidden=!buy||shopOpen;
 if(buy)$('bfogoBuyTxt').textContent='🛒 Compra · '+t+'s';
 const nearDrop=dropped.find(d=>Math.hypot(d.x-me.x,d.z-me.z)<2.2);
 if(nearDrop&&me.alive&&phase==='live'&&msgT<=0)
  $('bfogoMsg').textContent='G para pegar '+nearDrop.name;
 else if(msgT<=0&&$('bfogoMsg').textContent.startsWith('G para pegar'))
  $('bfogoMsg').textContent='';
}
function scoreTable(){
 const row=u=>'<tr'+(u===me?' class="bfogo-me"':'')+'><td>'+(u.alive?'':'💀 ')+u.name+
  '</td><td>'+u.agent+'</td><td>'+u.kills+'/'+u.deaths+'</td><td>$'+u.money+
  '</td><td>'+(u.primary||u.side)+'</td><td>'+u.ultPts+'/'+AG[u.agent].ult[2]+'</td></tr>';
 const team=t=>'<h3>'+(t===me.team?'Sua equipe':'Equipe adversária')+' — '+score[t]+' rodada(s)</h3>'+
  '<table><tr><th>Jogador</th><th>Agente</th><th>K/D</th><th>Créditos</th><th>Arma</th><th>Suprema</th></tr>'+
  units.filter(u=>u.team===t).sort((a,b)=>b.kills-a.kills).map(row).join('')+'</table>';
 return team(me.team)+team(1-me.team);
}
function drawScore(){
 $('bfogoScoreCard').innerHTML='<h2>Placar</h2>'+scoreTable()+
  '<p class="bfogo-help">Solte Tab ou toque para fechar.</p>';
}
function toggleScore(show){
 scoreShown=show===undefined?!scoreShown:show;
 $('bfogoScorePanel').style.display=scoreShown?'flex':'none';
 if(scoreShown&&units.length)drawScore();
}
function updateRank(){
 let rank={wins:0,points:0};
 try{rank=Object.assign(rank,JSON.parse(localStorage.getItem('blocoFogoRank')||'{}'))}catch(e){}
 const el=$('bfogoRank');
 if(el)el.textContent='Sua patente local: '+rankName(rank.points)+' · '+rank.wins+
  ' vitória(s) neste aparelho (vencer partida sobe a patente).';
}
/* ---------- controles ---------- */
const joy={x:0,y:0};let locked=false,drag=null,bound=false;
const look=(dx,dy,s)=>{const k=(zoomed?.35:1)*settings.sens;yaw-=dx*s*k;pitch=clamp(pitch-dy*s*k,-1.3,1.3)};
const playing=()=>isOpen&&state==='play'&&!paused&&!shopOpen;
function togglePause(){
 if(state!=='play')return;
 paused=!paused;firing=false;
 $('bfogoPause').hidden=!paused;
 if(paused){if(document.exitPointerLock)document.exitPointerLock()}
 else{$('bfogoMsg').textContent='';if(me.alive&&phase!=='buy')requestLock()}
}
function bindInput(){
 if(bound)return;bound=true;
 window.addEventListener('resize',()=>{if(isOpen)resize()});
 window.addEventListener('keydown',e=>{
  if(!isOpen)return;
  if(['Space','Tab','ControlLeft','ControlRight'].includes(e.code)&&state==='play')e.preventDefault();
  keys[e.code]=true;
  if(e.code==='Tab'&&state==='play'){toggleScore(true);return}
  if(state!=='play')return;
  if(e.code==='Escape'&&!locked&&!shopOpen){togglePause();return}
  if(shopOpen&&['Digit1','Digit2','Digit3'].includes(e.code)){quickBuy(['eco','force','full'][+e.code.slice(-1)-1]);return}
  if(e.code==='KeyB'){openShop(!shopOpen);return}
  if(!playing())return;
  if(/^Digit[1-4]$/.test(e.code))equip(+e.code[5]);
  if(e.code==='KeyR')reload();
  if(e.code==='KeyQ')ability(me,'q');
  if(e.code==='KeyE')ability(me,'e');
  if(e.code==='KeyX')ultimate(me);
  if(e.code==='KeyG')dropOrPickup();
  if(e.code==='KeyZ')pingHere();
  if(e.code==='KeyF')useHeld=true;
  if(e.code==='Space'&&me.alive&&onGround&&phase!=='buy')vy=7.4;
 });
 window.addEventListener('keyup',e=>{
  keys[e.code]=false;
  if(e.code==='KeyF')useHeld=false;
  if(e.code==='Tab'&&isOpen)toggleScore(false);
 });
 window.addEventListener('blur',()=>{for(const k in keys)keys[k]=false;firing=useHeld=false});
 document.addEventListener('pointerdown',e=>{
  if(!isOpen||!R||e.target!==R.domElement)return;
  initAudio();
  if(paused||shopOpen||state!=='play')return;
  if(e.pointerType==='mouse'){
   if(e.button===1){e.preventDefault();pingHere();return}
   if(e.button===2){altFire();return}
   if(!locked&&!matchMedia('(pointer:coarse)').matches){requestLock();return}
   firing=true;
  }
  drag={id:e.pointerId,x:e.clientX,y:e.clientY};
 });
 window.addEventListener('pointermove',e=>{
  if(!isOpen)return;
  if(locked){if(playing())look(e.movementX,e.movementY,.0022);return}
  if(drag&&e.pointerId===drag.id){look(e.clientX-drag.x,e.clientY-drag.y,.006);drag.x=e.clientX;drag.y=e.clientY}
 });
 window.addEventListener('pointerup',e=>{
  if(e.pointerType==='mouse')firing=false;
  if(drag&&e.pointerId===drag.id)drag=null;
 });
 window.addEventListener('contextmenu',e=>{if(isOpen)e.preventDefault()});
 document.addEventListener('pointerlockchange',()=>{
  const was=locked;locked=!!(R&&document.pointerLockElement===R.domElement);
  const lp=$('bfogoLock');if(lp)lp.style.display=(!locked&&playing()&&me.alive&&phase!=='buy'&&!matchMedia('(pointer:coarse)').matches)?'flex':'none';
  if(was&&!locked){firing=false;if(playing()&&me.alive&&phase!=='buy')togglePause()}
 });
}
function buildTouch(){
 if(!('ontouchstart' in window)||$('bfogoJoy'))return;
 const box=$('bfogoTouch'),j=document.createElement('div');j.id='bfogoJoy';
 const knob=document.createElement('i');j.append(knob);box.append(j);let jid=null;
 const jm=e=>{const r=j.getBoundingClientRect();let x=(e.clientX-r.left-55)/45,y=(e.clientY-r.top-55)/45;
  const l=Math.max(1,Math.hypot(x,y));joy.x=x/l;joy.y=y/l;knob.style.transform='translate('+joy.x*34+'px,'+joy.y*34+'px)'};
 const jo=()=>{jid=null;joy.x=joy.y=0;knob.style.transform=''};
 j.onpointerdown=e=>{jid=e.pointerId;j.setPointerCapture(jid);jm(e)};
 j.onpointermove=e=>{if(e.pointerId===jid)jm(e)};
 j.onpointerup=j.onpointercancel=jo;
 const btn=(label,right,bottom,down,up)=>{const b=document.createElement('button');b.type='button';
  b.className='bfogo-tbtn';b.textContent=label;b.style.right=right+'px';b.style.bottom=bottom+'px';let last;
  b.onpointerdown=e=>{e.preventDefault();initAudio();b.setPointerCapture(e.pointerId);last={x:e.clientX,y:e.clientY};if(playing())down()};
  b.onpointermove=e=>{if(last&&label==='◎'){look(e.clientX-last.x,e.clientY-last.y,.006);last={x:e.clientX,y:e.clientY}}};
  b.onpointerup=b.onpointercancel=()=>{last=null;if(up)up()};
  box.append(b);return b};
 const tb={};
 tb.fire=btn('◎',14,78,()=>{firing=true},()=>{firing=false});
 tb.fire.classList.add('bfogo-fire');tb.fire.setAttribute('aria-label','Atirar');
 tb.jump=btn('⤒',94,68,()=>{if(onGround&&phase!=='buy')vy=7.4});tb.jump.setAttribute('aria-label','Pular');
 tb.crouch=btn('⤓',94,118,()=>{touchCrouch=!touchCrouch});tb.crouch.setAttribute('aria-label','Agachar');
 tb.reload=btn('↻',20,152,reload);tb.reload.setAttribute('aria-label','Recarregar');
 tb.aim=btn('⌖',82,164,()=>altFire());tb.aim.setAttribute('aria-label','Mira');
 tb.use=btn('F',146,84,()=>{useHeld=true},()=>{useHeld=false});tb.use.setAttribute('aria-label','Usar (plantar/desarmar)');
 tb.q=btn('Q',146,132,()=>ability(me,'q'));
 tb.e=btn('E',146,180,()=>ability(me,'e'));
 tb.x=btn('★',194,104,()=>ultimate(me));tb.x.classList.add('bfogo-ultbtn');tb.x.setAttribute('aria-label','Suprema');
 window.__bfogoTouchBtns=tb;
}
/* ---------- menu ---------- */
function choices(id,key,list){
 const el=$(id);el.textContent='';
 list.forEach(([name,info])=>{
  const b=document.createElement('button'),s=document.createElement('b'),m=document.createElement('small');
  b.type='button';s.textContent=name;m.textContent=info;b.append(s,m);
  b.setAttribute('aria-pressed',sel[key]===name);
  b.onclick=()=>{sel[key]=name;if(key==='agent')makeLobbyTeams();renderLobbyTeams();[...el.children].forEach(c=>c.setAttribute('aria-pressed',c===b));
   initAudio();
   if(key==='skin'&&skinA){skinA.color.setHex(SKINS[name][0]);skinB.color.setHex(name==='Padrão'?0xffffff:SKINS[name][1])}
   if(key==='map'&&R){buildGrid();buildLevel()}};
  el.append(b)});
}
let prev=0,mt=0;
function loop(now){
 if(!isOpen||!R){rafId=0;return}
 rafId=requestAnimationFrame(loop);
 const dt=Math.min(.05,(now-prev)/1000||0);prev=now;
 if(state==='play'){
  if(!paused)update(dt);
  if(state==='play'&&R){view();hud();if((mt-=dt)<=0){mt=.1;minimap()}}
 }else if(scene){
  const a=now*.00008;cam.position.set(32+Math.cos(a)*34,24,36+Math.sin(a)*38);
  cam.lookAt(32,0,34);R.clear();R.render(scene,cam);
 }
}
window.BlocoFogo={open:openGame,close:closeGame};
})();
