/* Bloco FPS — FPS voxel original do Game Guess.
   Inspirado no gênero arena rápida; nome, mapa, personagens e código próprios.
   Three.js é carregado sob demanda, só ao abrir o jogo. */
(() => {
'use strict';
const $ = id => document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rand=(a,b)=>a+Math.random()*(b-a);
const CLASSES={
 rifle:{name:'Fuzil',icon:'🔫',desc:'Automático equilibrado',damage:16,head:2,rate:8.5,mag:30,reserve:150,reload:1.5,spread:.012,pellets:1,speed:8.2,color:0x2563eb,zoom:62},
 sniper:{name:'Sniper',icon:'🎯',desc:'Zoom, dano alto, lento',damage:95,head:1.6,rate:.75,mag:5,reserve:30,reload:2.4,spread:.0005,pellets:1,speed:7.6,color:0x7c3aed,zoom:28},
 shotgun:{name:'Escopeta',icon:'💥',desc:'Devastadora de perto',damage:11,head:1.4,rate:1.15,mag:6,reserve:42,reload:2.1,spread:.055,pellets:8,speed:8.4,color:0xf97316,zoom:66},
 smg:{name:'SMG',icon:'⚡',desc:'Rapidíssima e ágil',damage:10,head:1.7,rate:13,mag:36,reserve:216,reload:1.25,spread:.026,pellets:1,speed:9.0,color:0x16a34a,zoom:64}
};
const DIFFS={recruta:{label:'Recruta',bots:4,hp:85,dmg:6,acc:.17,react:1.55,speed:5.0},veterano:{label:'Veterano',bots:5,hp:100,dmg:8,acc:.30,react:1.0,speed:5.9},elite:{label:'Elite',bots:6,hp:115,dmg:10,acc:.43,react:.7,speed:6.7}};
let overlay,canvas,hud={},threeReady=null,renderer,scene,camera,clock;
let state='menu',selectedClass='rifle',difficulty='veterano';
const AGENTS={
 Brisa:{icon:'💨',color:'#39c6e8',role:'Duelista',abil:'Investida · Salto alto · Vendaval',cls:'smg'},
 Muralha:{icon:'🧱',color:'#8b6cf0',role:'Controlador',abil:'Fumaça · Barreira · Fortaleza',cls:'shotgun'},
 Farol:{icon:'📡',color:'#f0b33c',role:'Iniciador',abil:'Sonar · Clarão · Varredura',cls:'rifle'},
 Brasa:{icon:'🔥',color:'#e8603c',role:'Sentinela',abil:'Torre · Armadilha · Chuva de brasas',cls:'sniper'},
 Lume:{icon:'✨',color:'#ffd23c',role:'Duelista',abil:'Clarão · Investida · Eclipse',cls:'smg'},
 'Névoa':{icon:'🌫️',color:'#7fd4c1',role:'Controladora',abil:'Névoa · Pântano · Maré baixa',cls:'shotgun'},
 Eco:{icon:'🦇',color:'#5c8aff',role:'Iniciador',abil:'Pulso eco · Mina sônica · Onda total',cls:'rifle'},
 Sopro:{icon:'🍃',color:'#6fe07a',role:'Suporte',abil:'Cura · Cortina · Primavera',cls:'rifle'},
 'Faísca':{icon:'🧨',color:'#ff8a3c',role:'Duelista',abil:'Granada · Salto · Bombardeio',cls:'smg'},
 'Vigia':{icon:'🛡️',color:'#b8c4d4',role:'Sentinela',abil:'Torre · Muro de aço · Bastião',cls:'sniper'}};
const LOBBY_MAPS=['Porto Antigo','Oásis','Cidade Alta','Fundição','Arena'];
const LOBBY_MODES=['Tático','Curto','Treino','Arena'];
let lobby={agent:'Brisa',map:'Porto Antigo',mode:'Tático',diff:'Veterano'},lobbyTeams=null,lobbyTimer=null;
function makeTeams(){
 const names=Object.keys(AGENTS),others=names.filter(n=>n!==lobby.agent);
 const shuffle=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
 const allyAgents=[lobby.agent,...shuffle(others).slice(0,4)];
 const foeAgents=shuffle(names).slice(0,5);
 lobbyTeams={ally:['Você','Lia','Caio','Nina','Téo'].map((name,i)=>({name,agent:allyAgents[i]})),
             foe:['Rex','Vera','Iuri','Zara','Ode'].map((name,i)=>({name,agent:foeAgents[i]}))};
 return lobbyTeams;
}
let obstacles=[],pickups=[],bots=[],tracers=[],particles=[];
let keys={},yaw=0,pitch=0,mouseDown=false,ads=false;
let player,matchTime=180,score=0,deaths=0,countdown=0,protectUntil=0,lastShot=0,reloading=0,slideUntil=0,slideCd=0;
let audio=null,masterGain,muted=false,volume=.8,voices=0;
let joy={x:0,y:0,id:null},lookTouch={id:null,x:0,y:0},touchFire=false;
let awaitingLock=false,pendingFire=false;
const BOT_NAMES=['Pixel','Cubinho','Vox','Bloco','Zé Rampas','Nina','Turbo','Laje'];
const SPAWNS=[[-16,-16],[16,-16],[-16,16],[16,16],[-16,-4],[16,4],[-4,-16],[4,16],[-10,-16],[10,16],[-16,9],[16,-9],[9,-16],[-9,16]];

function loadThree(){
 if(window.THREE)return Promise.resolve();
 if(threeReady)return threeReady;
 threeReady=new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.min.js';s.onload=res;s.onerror=rej;document.head.appendChild(s);});
 return threeReady;
}
function buildDom(){
 if(overlay)return;
 overlay=document.createElement('div');overlay.id='bfpsOverlay';
 overlay.innerHTML=`
 <canvas id="bfpsCanvas"></canvas>
 <div class="bfps-hud" id="bfpsHud" style="display:none">
  <div id="bfpsDamageVin"></div><div id="bfpsScope"></div><div id="bfpsCross"></div><div id="bfpsHit">✕</div>
  <div id="bfpsTop"><div class="bfps-box" id="bfpsScore">0</div><div class="bfps-box" id="bfpsTimer">3:00</div><div class="bfps-box" id="bfpsGoal">🏆 15</div></div>
  <div id="bfpsShield">🛡️ PROTEGIDO</div><canvas id="bfpsMinimap" width="118" height="118"></canvas>
  <div id="bfpsFeed"></div><div id="bfpsCenterMsg"></div>
  <div id="bfpsBottom">
   <div class="bfps-box"><b id="bfpsHpText">❤️ 100</b><div id="bfpsHpBarWrap"><div id="bfpsHpBar"></div></div></div>
   <div class="bfps-box"><div id="bfpsClassName">FUZIL</div><div id="bfpsAmmo">30 / 150</div></div>
  </div>
 </div>
 <div id="bfpsTopBtns" style="display:none">
   <input id="bfpsVol" type="range" min="0" max="100" value="80" title="Volume">
   <button class="bfps-iconbtn" id="bfpsMute" type="button">🔊</button>
   <button class="bfps-iconbtn" id="bfpsPause" type="button">⏸️</button>
   <button class="bfps-iconbtn" id="bfpsClose" type="button">✕</button>
 </div>
 <div id="bfpsLockPrompt" style="display:none;position:absolute;inset:0;z-index:15;align-items:center;justify-content:center;background:rgba(8,20,40,.45);cursor:pointer"><div class="bfps-box" style="text-align:center;font-size:clamp(22px,4vw,34px);font-weight:1000;padding:22px 30px">🖱️ Clique para mirar<div style="font-size:15px;font-weight:700;margin-top:8px">O jogo só começa com o mouse capturado</div></div></div>
 <div id="bfpsTouch">
   <div id="bfpsJoy"><div id="bfpsJoyKnob"></div></div>
   <button class="bfps-tbtn" id="bfpsBtnFire" type="button">ATIRAR</button>
   <button class="bfps-tbtn" id="bfpsBtnJump" type="button">PULAR</button>
   <button class="bfps-tbtn" id="bfpsBtnSlide" type="button">SLIDE</button>
   <button class="bfps-tbtn" id="bfpsBtnReload" type="button">R</button>
 </div>
 <div class="bfps-panel" id="bfpsMenu">
  <div class="bfps-lobby">
   <div class="bfps-lobby-head"><h2>🧱 LOBBY</h2><span id="bfpsLobbyStatus">Escolha agente e mapa</span></div>
   <div class="bfps-lobby-grid">
    <section><h3>Agente</h3><div class="bfps-agents" id="bfpsAgents"></div></section>
    <section><h3>Mapa</h3><div class="bfps-chips" id="bfpsMaps"></div>
     <h3>Modo</h3><div class="bfps-chips" id="bfpsModes"></div>
     <h3>Dificuldade</h3><div class="bfps-chips" id="bfpsDiffs"></div></section>
    <section class="bfps-teams"><h3>Equipes 5×5</h3>
     <div class="bfps-team ally"><b>Sua equipe</b><ul id="bfpsTeamAlly"></ul></div>
     <div class="bfps-team foe"><b>Adversários</b><ul id="bfpsTeamFoe"></ul></div>
    </section>
   </div>
   <div class="bfps-row">
     <button class="bfps-btn bfps-start" id="bfpsStart" type="button">▶ Iniciar partida</button>
     <button class="bfps-btn secondary" id="bfpsExitMenu" type="button">Voltar</button>
   </div>
   <div class="bfps-controls-help" id="bfpsRecord"></div>
  </div>
 </div>
 <div class="bfps-panel" id="bfpsEnd" style="display:none"><div class="bfps-card">
   <h2 id="bfpsEndTitle">🏆 Vitória!</h2><p id="bfpsEndText"></p>
   <div class="bfps-row"><button class="bfps-btn" id="bfpsAgain" type="button">↻ Jogar de novo</button>
   <button class="bfps-btn warn" id="bfpsChangeClass" type="button">Voltar ao lobby</button>
   <button class="bfps-btn secondary" id="bfpsExitEnd" type="button">Sair</button></div>
 </div></div>`;
 document.body.appendChild(overlay);
 canvas=$('bfpsCanvas');
 ['bfpsHud','bfpsScore','bfpsTimer','bfpsFeed','bfpsShield','bfpsCenterMsg','bfpsHpText','bfpsHpBar','bfpsAmmo','bfpsClassName','bfpsHit','bfpsScope','bfpsDamageVin','bfpsMinimap'].forEach(id=>hud[id]=$(id));
 const chipRow=(id,items,get,set)=>{
   const el=$(id);el.innerHTML='';
   items.forEach(name=>{const b=document.createElement('button');b.type='button';b.className='bfps-chip';b.textContent=name;
     b.onclick=()=>{set(name);initAudio();sfx('click');renderLobby();};el.appendChild(b);});
   el._sync=()=>[...el.children].forEach(b=>b.classList.toggle('sel',b.textContent===get()));
 };
 const ag=$('bfpsAgents');
 Object.entries(AGENTS).forEach(([name,a])=>{
   const b=document.createElement('button');b.type='button';b.className='bfps-agent';b.dataset.agent=name;
   b.style.setProperty('--agent',a.color);
   b.innerHTML=`<span class="ico">${a.icon}</span><span class="who"><b>${name}</b><small>${a.role}</small><small>${a.abil}</small></span>`;
   b.onclick=()=>{lobby.agent=name;initAudio();sfx('click');renderLobby();};
   ag.appendChild(b);
 });
 chipRow('bfpsMaps',LOBBY_MAPS,()=>lobby.map,v=>{lobby.map=v;if(v==='Arena')lobby.mode='Arena';else if(lobby.mode==='Arena')lobby.mode='Tático';});
 chipRow('bfpsModes',LOBBY_MODES,()=>lobby.mode,v=>{lobby.mode=v;if(v==='Arena')lobby.map='Arena';else if(lobby.map==='Arena')lobby.map='Porto Antigo';});
 chipRow('bfpsDiffs',['Recruta','Veterano','Elite'],()=>lobby.diff,v=>lobby.diff=v);
 makeTeams();renderLobby();
 $('bfpsStart').onclick=()=>startFromLobby();
 $('bfpsAgain').onclick=()=>startFromLobby(true);
 $('bfpsChangeClass').onclick=()=>showMenu();
 $('bfpsExitMenu').onclick=closeGame;$('bfpsExitEnd').onclick=closeGame;$('bfpsClose').onclick=closeGame;
 $('bfpsPause').onclick=()=>pauseGame();
 $('bfpsMute').onclick=()=>{muted=!muted;$('bfpsMute').textContent=muted?'🔇':'🔊';applyVolume();};
 const vol=$('bfpsVol');if(vol)vol.oninput=e=>{volume=e.target.value/100;applyVolume();};
 bindInput();
 updateRecord();
}
function renderLobby(){
 if(!$('bfpsAgents'))return;
 [...$('bfpsAgents').children].forEach(b=>b.classList.toggle('sel',b.dataset.agent===lobby.agent));
 ['bfpsMaps','bfpsModes','bfpsDiffs'].forEach(id=>{const el=$(id);if(el&&el._sync)el._sync();});
 if(!lobbyTeams||lobbyTeams.ally[0].agent!==lobby.agent)makeTeams();
 const fill=(id,team)=>{$(id).innerHTML=team.map(u=>{const a=AGENTS[u.agent];
   return `<li><span class="dot" style="background:${a.color}">${a.icon}</span><b>${u.name}</b><small>${u.agent} · ${a.role}</small></li>`;}).join('');};
 fill('bfpsTeamAlly',lobbyTeams.ally);fill('bfpsTeamFoe',lobbyTeams.foe);
 $('bfpsLobbyStatus').textContent=`${lobby.agent} · ${lobby.map} · ${lobby.mode} · ${lobby.diff}`;
}
function startFromLobby(again=false){
 if(lobbyTimer)return;
 initAudio();sfx('click');
 selectedClass=AGENTS[lobby.agent].cls;
 difficulty=lobby.diff.toLowerCase();
 let n=3;const btn=$('bfpsStart'),status=$('bfpsLobbyStatus');
 const launch=()=>{lobbyTimer=null;btn.disabled=false;btn.textContent='▶ Iniciar partida';
   if(lobby.mode==='Arena')startMatch();
   else openTactical({agent:lobby.agent,map:lobby.map,mode:lobby.mode,diff:lobby.diff,teams:lobbyTeams});};
 if(again){launch();return;}
 btn.disabled=true;
 const tick=()=>{btn.textContent=`Partida iniciando em ${n}…`;status.textContent='Equipes prontas — boa partida!';
   if(n--<=0){launch();return;}lobbyTimer=setTimeout(tick,700);};
 tick();
}
function updateRecord(){
 try{const r=JSON.parse(localStorage.getItem('blocoFpsRecord')||'{}');
 $('bfpsRecord').textContent=r.kills?`Recorde: ${r.kills} eliminações · ${r.wins||0} vitórias`:'';
 }catch(e){}
}
/* ---------- Áudio (sem chiado, com limitador) ---------- */
function initAudio(){
 if(audio){if(audio.state==='suspended')audio.resume();return;}
 try{
  audio=new (window.AudioContext||window.webkitAudioContext)();
  const comp=audio.createDynamicsCompressor();
  comp.threshold.value=-14;comp.knee.value=24;comp.ratio.value=12;comp.attack.value=.002;comp.release.value=.16;
  masterGain=audio.createGain();masterGain.gain.value=volume*.9;
  masterGain.connect(comp);comp.connect(audio.destination);
 }catch(e){audio=null;}
}
function applyVolume(){if(masterGain)masterGain.gain.value=muted?0:volume*.9;}
function noiseBuffer(){
 if(noiseBuffer.buf)return noiseBuffer.buf;
 const len=audio.sampleRate*.5,buf=audio.createBuffer(1,len,audio.sampleRate),d=buf.getChannelData(0);
 let last=0;for(let i=0;i<len;i++){const w=Math.random()*2-1;last=(last+.035*w)/1.035;d[i]=last*3.2;} // ruído rosa aproximado
 return noiseBuffer.buf=buf;
}
function sfx(type,dist=0){
 if(!audio||muted||voices>13)return;
 const t=audio.currentTime,att=clamp(1-dist/55,.08,1);
 const out=audio.createGain();out.gain.value=att;out.connect(masterGain);voices++;
 const done=()=>{voices=Math.max(0,voices-1);try{out.disconnect();}catch(e){}};
 const tone=(f0,f1,dur,g,typeOsc='sine',delay=0)=>{
   const o=audio.createOscillator(),gn=audio.createGain();o.type=typeOsc;
   o.frequency.setValueAtTime(f0,t+delay);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+delay+dur);
   gn.gain.setValueAtTime(g,t+delay);gn.gain.exponentialRampToValueAtTime(.001,t+delay+dur);
   o.connect(gn);gn.connect(out);o.start(t+delay);o.stop(t+delay+dur+.02);
 };
 const noise=(dur,g,freq,delay=0)=>{
   const src=audio.createBufferSource();src.buffer=noiseBuffer();
   const f=audio.createBiquadFilter();f.type='lowpass';f.frequency.value=freq;
   const gn=audio.createGain();gn.gain.setValueAtTime(g,t+delay);gn.gain.exponentialRampToValueAtTime(.001,t+delay+dur);
   src.connect(f);f.connect(gn);gn.connect(out);src.start(t+delay);src.stop(t+delay+dur+.02);
 };
 if(type==='shot'){tone(150,52,.16,.55);noise(.13,.5,2600);noise(.05,.25,5200);}
 else if(type==='sniper'){tone(110,38,.34,.8);noise(.3,.65,1800);}
 else if(type==='shotgun'){tone(120,42,.26,.8);noise(.24,.7,1500);}
 else if(type==='smg'){tone(180,70,.09,.38);noise(.07,.34,3200);}
 else if(type==='botshot'){tone(130,55,.12,.22);noise(.1,.2,1400);}
 else if(type==='hit'){tone(880,660,.07,.25,'triangle');}
 else if(type==='head'){tone(1320,990,.1,.3,'triangle');}
 else if(type==='kill'){tone(660,660,.1,.28,'triangle');tone(990,990,.16,.28,'triangle',.09);}
 else if(type==='hurt'){tone(95,55,.2,.5);}
 else if(type==='reload'){noise(.06,.22,900);noise(.06,.22,700,.28);noise(.07,.3,1100,.55);}
 else if(type==='empty'){noise(.04,.2,1600);}
 else if(type==='pickup'){tone(620,930,.14,.25,'triangle');}
 else if(type==='count'){tone(440,440,.12,.3,'triangle');}
 else if(type==='go'){tone(880,880,.28,.35,'triangle');}
 else if(type==='jump'){noise(.08,.08,700);}
 else if(type==='slide'){noise(.28,.16,600);}
 else if(type==='click'){tone(700,700,.05,.15,'triangle');}
 else if(type==='win'){[523,659,784,1046].forEach((f,i)=>tone(f,f,.22,.3,'triangle',i*.13));}
 else if(type==='lose'){[392,330,262].forEach((f,i)=>tone(f,f,.26,.28,'triangle',i*.16));}
 setTimeout(done,700);
}
/* ---------- Cena e mapa voxel original ---------- */
function mat(color){return new THREE.MeshLambertMaterial({color});}
function aTex(fn,rx=1,ry=1){const c=document.createElement('canvas');c.width=c.height=256;fn(c.getContext('2d'));
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);
 if('colorSpace' in t&&THREE.SRGBColorSpace)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;}
function aGrain(g,n,a){for(let i=0;i<n;i++){g.fillStyle=Math.random()<.5?`rgba(0,0,0,${a})`:`rgba(255,255,255,${a})`;g.fillRect(rand(0,256),rand(0,256),rand(1,5),rand(1,3));}}
const ATEX={
 planks:(base,dark)=>aTex(g=>{g.fillStyle=base;g.fillRect(0,0,256,256);for(let x=0;x<256;x+=36){g.fillStyle='rgba(255,255,255,.07)';g.fillRect(x,0,16,256);g.fillStyle=dark;g.fillRect(x+33,0,3,256);for(let i=0;i<7;i++){g.strokeStyle='rgba(0,0,0,.16)';g.beginPath();g.moveTo(x+rand(3,30),0);g.lineTo(x+rand(3,30),256);g.stroke();}}aGrain(g,900,.08);},3,1),
 brick:base=>aTex(g=>{g.fillStyle='#cbb9a4';g.fillRect(0,0,256,256);for(let y=0;y<256;y+=28)for(let x=-32;x<256;x+=64){const ox=x+(y/28%2)*32;g.fillStyle=base;g.fillRect(ox+3,y+3,58,22);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(ox+3,y+3,58,5);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(ox+3,y+19,58,6);}aGrain(g,1200,.07);},3,1),
 roof:()=>aTex(g=>{g.fillStyle='#5a4638';g.fillRect(0,0,256,256);for(let y=0;y<256;y+=30)for(let x=-20;x<256;x+=42){const ox=x+(y/30%2)*21;g.fillStyle=['#6e5540','#7d6248','#634c39'][Math.abs(x+y)%3];g.fillRect(ox+2,y+2,38,26);g.fillStyle='rgba(0,0,0,.28)';g.fillRect(ox+2,y+22,38,6);}aGrain(g,700,.08);},4,1),
 dirt:()=>aTex(g=>{g.fillStyle='#8a6a4a';g.fillRect(0,0,256,256);for(let i=0;i<46;i++){g.fillStyle=Math.random()<.5?'rgba(60,40,22,.20)':'rgba(255,235,200,.13)';g.beginPath();g.ellipse(rand(0,256),rand(0,256),rand(12,52),rand(6,24),rand(0,3),0,7);g.fill();}for(let i=0;i<260;i++){g.fillStyle='rgba(70,90,45,.35)';g.fillRect(rand(0,256),rand(0,256),2,rand(3,8));}aGrain(g,5200,.11);},14,14),
 wood:()=>aTex(g=>{g.fillStyle='#a8733f';g.fillRect(0,0,256,256);aGrain(g,2000,.1);g.strokeStyle='#5e3a1c';g.lineWidth=22;g.strokeRect(11,11,234,234);g.lineWidth=14;g.beginPath();g.moveTo(20,20);g.lineTo(236,236);g.stroke();}),
 concrete:()=>aTex(g=>{g.fillStyle='#9a958c';g.fillRect(0,0,256,256);aGrain(g,4200,.09);g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=3;g.strokeRect(2,2,252,252);},2,2),
 window:()=>aTex(g=>{g.fillStyle='#3a2c20';g.fillRect(0,0,256,256);g.fillStyle='#b9d4de';g.fillRect(28,28,200,200);g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.moveTo(40,228);g.lineTo(140,28);g.lineTo(190,28);g.lineTo(90,228);g.fill();g.fillStyle='#f2ead8';g.fillRect(118,20,20,216);g.fillRect(20,118,216,20);g.strokeStyle='#241a12';g.lineWidth=10;g.strokeRect(24,24,208,208);})
};
const aMat=map=>new THREE.MeshStandardMaterial({map,roughness:.92});
function addBox(x,y,z,w,h,d,color,solid=true){
 const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),color&&color.isMaterial?color:mat(color));
 m.position.set(x,y+h/2,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);
 if(solid)obstacles.push({min:new THREE.Vector3(x-w/2,y,z-d/2),max:new THREE.Vector3(x+w/2,y+h,z+d/2),mesh:m});
 return m;
}
function addRamp(x,z,dir,steps,color){
 for(let i=0;i<steps;i++){
   const h=(i+1)*.55,off=i*1.05;
   const px=x+(dir==='E'?off:dir==='W'?-off:0),pz=z+(dir==='S'?off:dir==='N'?-off:0);
   addBox(px,0,pz,dir==='E'||dir==='W'?1.05:3,h,dir==='N'||dir==='S'?1.05:3,color);
 }
}
function buildScene(){
 renderer=new THREE.WebGLRenderer({canvas,antialias:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 scene=new THREE.Scene();scene.background=new THREE.Color(0x87ceeb);
 scene.fog=new THREE.Fog(0xd7e4ea,42,115);renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;if('outputColorSpace' in renderer&&THREE.SRGBColorSpace)renderer.outputColorSpace=THREE.SRGBColorSpace;
 camera=new THREE.PerspectiveCamera(82,1,.08,220);
 scene.add(new THREE.HemisphereLight(0xdcecf5,0x7a6248,1.0));scene.add(new THREE.AmbientLight(0xfff2e0,.16));
 const sun=new THREE.DirectionalLight(0xffe3c0,1.9);sun.shadow.bias=-.0008;sun.position.set(28,42,18);sun.castShadow=true;
 sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-32;sun.shadow.camera.right=32;sun.shadow.camera.top=32;sun.shadow.camera.bottom=-32;
 scene.add(sun);
 // chão de terra texturizado (mesmo visual aprovado do tático)
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(46,46),aMat(ATEX.dirt()));
 ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
 // muros do perímetro
 const wallPlanks=aMat(ATEX.planks('#9e3d2e','rgba(40,14,8,.55)')),wallBrick=aMat(ATEX.brick('#9e3d2e'));
 addBox(0,0,-22.6,46.4,5,1.2,wallPlanks);addBox(0,0,22.6,46.4,5,1.2,wallBrick);
 addBox(-22.6,0,0,1.2,5,46.4,wallBrick);addBox(22.6,0,0,1.2,5,46.4,wallPlanks);
 const roofMat=aMat(ATEX.roof());
 [[0,-22.6,47.4,2.2,0],[0,22.6,47.4,2.2,0],[-22.6,0,2.2,47.4,1],[22.6,0,2.2,47.4,1]].forEach(([x,z,w,d,side])=>{
   const r=new THREE.Mesh(new THREE.BoxGeometry(w,.18,d),roofMat);
   r.position.set(x,5.45,z);r.rotation[side?'z':'x']=.4;r.castShadow=r.receiveShadow=true;scene.add(r);});
 const winMat=new THREE.MeshStandardMaterial({map:ATEX.window(),roughness:.4,metalness:.08});
 for(let i=-18;i<=18;i+=6){
   [[i,-21.95,0],[i,21.95,Math.PI],[-21.95,i,Math.PI/2],[21.95,i,-Math.PI/2]].forEach(([x,z,ry])=>{
     const win=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.5),winMat);
     win.position.set(x,3.1,z);win.rotation.y=ry;scene.add(win);});}
 // barris decorativos encostados nos muros (sem colisão nova)
 const barrelMat=aMat(ATEX.planks('#7a4a32','rgba(30,16,8,.5)'));
 [[-20,-20],[20,-20],[-20,20],[20,20],[0,-20.8],[0,20.8]].forEach(([x,z])=>{
   const b=new THREE.Mesh(new THREE.CylinderGeometry(.36,.36,.98,14),barrelMat);
   b.position.set(x,.49,z);b.castShadow=b.receiveShadow=true;scene.add(b);});
 // bloco central com plataforma e rampas
 addBox(0,0,0,8,3.3,8,aMat(ATEX.brick('#a34a34')));
 addBox(0,3.3,0,5,1.1,5,aMat(ATEX.planks('#8a3b2c','rgba(40,14,8,.55)')));
 addRamp(-10.2,0,'E',6,aMat(ATEX.concrete()));addRamp(10.2,0,'W',6,aMat(ATEX.concrete()));
 addRamp(0,-10.2,'S',6,aMat(ATEX.concrete()));addRamp(0,10.2,'N',6,aMat(ATEX.concrete()));
 // plataformas laterais e pontes
 addBox(-15,1.65,-13,8,.7,6,0x22c55e);addRamp(-15,-6.6,'N',4,0x4ade80);
 addBox(15,1.65,13,8,.7,6,0xec4899);addRamp(15,6.6,'S',4,0xf472b6);
 addBox(-15,1.65,13,7,.7,5,0x06b6d4);addBox(15,1.65,-13,7,.7,5,0xf97316);
 // caixas e coberturas coloridas
 const cover=[[-8,-8,2.2,0xef4444],[8,8,2.2,0x3b82f6],[-8,8,1.6,0x22c55e],[8,-8,1.6,0xeab308],
 [-15,0,2.8,0x8b5cf6],[15,0,2.8,0x14b8a6],[0,-15,2,0xf43f5e],[0,15,2,0x6366f1],
 [-11,-16,1.4,0xf97316],[11,16,1.4,0x06b6d4],[-19,-6,1.8,0xeab308],[19,6,1.8,0xef4444],
 [-5,-18,1.2,0x22c55e],[5,18,1.2,0x3b82f6],[-19,15,2.4,0x64748b],[19,-15,2.4,0x64748b]];
 const crateMat=aMat(ATEX.wood());cover.forEach(([x,z,h,c])=>{addBox(x,0,z,2.4,h,2.4,crateMat);if(h>2)addBox(x,h,z,1.5,.9,1.5,crateMat);});
 // pilares
 [[-12,-12],[12,12],[-12,12],[12,-12]].forEach(([x,z])=>addBox(x,0,z,1.6,6,1.6,aMat(ATEX.concrete())));
 // pinheiros low-poly fora dos muros
 for(let i=0;i<22;i++){const a=i/22*Math.PI*2,px=Math.cos(a)*rand(30,40),pz=Math.sin(a)*rand(30,40),h=rand(5,8.5);
   const tr=new THREE.Mesh(new THREE.CylinderGeometry(.22,.34,h*.3,7),mat(0x5e4230));tr.position.set(px,h*.15,pz);scene.add(tr);
   [[.36,1.7],[.58,1.3],[.8,.85]].forEach(([yy,r],k)=>{const c=new THREE.Mesh(new THREE.ConeGeometry(r,h*.34,8),mat([0x2e5d3a,0x356b42,0x3f7a4a][k]));c.position.set(px,h*yy,pz);c.castShadow=true;scene.add(c)});}
 // nuvens em blocos
 for(let i=0;i<9;i++){
   const g=new THREE.Group(),cx=rand(-38,38),cy=rand(17,25),cz=rand(-38,38);
   for(let j=0;j<4;j++){const m=new THREE.Mesh(new THREE.BoxGeometry(rand(3,6),1.1,rand(2,3.4)),mat(0xffffff));m.position.set(cx+j*2.2,cy+rand(-.3,.3),cz+rand(-1,1));g.add(m);}
   scene.add(g);
 }
 // pickups
 pickups=[];
 [[-18,-18,'hp'],[18,18,'hp'],[-18,18,'ammo'],[18,-18,'ammo'],[0,-19,'hp'],[0,19,'ammo']].forEach(([x,z,type])=>{
   const g=new THREE.Group();
   const base=new THREE.Mesh(new THREE.BoxGeometry(.9,.9,.9),mat(type==='hp'?0xffffff:0x14532d));base.castShadow=true;g.add(base);
   const c1=new THREE.Mesh(new THREE.BoxGeometry(.62,.2,.95),mat(type==='hp'?0xef4444:0xfacc15));g.add(c1);
   const c2=new THREE.Mesh(new THREE.BoxGeometry(.2,.62,.95),mat(type==='hp'?0xef4444:0xfacc15));g.add(c2);
   g.position.set(x,.8,z);scene.add(g);
   pickups.push({x,z,type,mesh:g,active:true,timer:0});
 });
 clock=new THREE.Clock();
 resize();
}
function resize(){
 if(!renderer)return;
 const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
}
/* ---------- Colisão ---------- */
function overlaps(pos,r,h){
 for(const o of obstacles){
   if(pos.x+r>o.min.x&&pos.x-r<o.max.x&&pos.z+r>o.min.z&&pos.z-r<o.max.z&&pos.y+h>o.min.y&&pos.y<o.max.y-.02)return o;
 }
 return null;
}
function supportY(x,z,fromY){
 let y=0;
 for(const o of obstacles){
   if(x>o.min.x-.3&&x<o.max.x+.3&&z>o.min.z-.3&&z<o.max.z+.3&&o.max.y<=fromY+.65)y=Math.max(y,o.max.y);
 }
 return y;
}
function moveEntity(e,dt){
 const r=.36,h=1.72;
 const tryAxis=(axis,delta)=>{
   e.pos[axis]+=delta;
   if(overlaps(e.pos,r,h)){
     const sup=supportY(e.pos.x,e.pos.z,e.pos.y+.62);
     if(sup>e.pos.y&&sup<=e.pos.y+.62){e.pos.y=sup;if(!overlaps(e.pos,r,h))return;}
     e.pos[axis]-=delta;e.vel[axis]=0;e.blocked=true;
   }
 };
 tryAxis('x',e.vel.x*dt);tryAxis('z',e.vel.z*dt);
 e.vel.y-=23*dt;e.pos.y+=e.vel.y*dt;
 const ground=supportY(e.pos.x,e.pos.z,e.pos.y+Math.max(0,-e.vel.y*dt)+.1);
 if(e.pos.y<=ground){e.pos.y=ground;e.vel.y=0;e.onGround=true;}else e.onGround=false;
 e.pos.x=clamp(e.pos.x,-21.4,21.4);e.pos.z=clamp(e.pos.z,-21.4,21.4);
 if(e.pos.y<0){e.pos.y=0;e.vel.y=0;e.onGround=true;}
}
function segmentBlocked(a,b){
 const dir=new THREE.Vector3().subVectors(b,a),len=dir.length();dir.normalize();
 for(const o of obstacles){
   let tmin=0,tmax=len,ok=true;
   for(const ax of ['x','y','z']){
     if(Math.abs(dir[ax])<1e-6){if(a[ax]<o.min[ax]||a[ax]>o.max[ax]){ok=false;break;}}
     else{let t1=(o.min[ax]-a[ax])/dir[ax],t2=(o.max[ax]-a[ax])/dir[ax];if(t1>t2)[t1,t2]=[t2,t1];tmin=Math.max(tmin,t1);tmax=Math.min(tmax,t2);if(tmin>tmax){ok=false;break;}}
   }
   if(ok&&tmin<len-.15)return true;
 }
 return false;
}
function rayObstacleDist(origin,dir,maxDist){
 let best=maxDist;
 for(const o of obstacles){
   let tmin=0,tmax=best,ok=true;
   for(const ax of ['x','y','z']){
     if(Math.abs(dir[ax])<1e-6){if(origin[ax]<o.min[ax]||origin[ax]>o.max[ax]){ok=false;break;}}
     else{let t1=(o.min[ax]-origin[ax])/dir[ax],t2=(o.max[ax]-origin[ax])/dir[ax];if(t1>t2)[t1,t2]=[t2,t1];tmin=Math.max(tmin,t1);tmax=Math.min(tmax,t2);if(tmin>tmax){ok=false;break;}}
   }
   if(ok&&tmin>0.05&&tmin<best)best=tmin;
 }
 return best;
}
/* ---------- Personagens em blocos ---------- */
function makeCharacter(color){
 const g=new THREE.Group();g.scale.set(1,1,1);
 const skin=0xf2c79b,dark=0x1f2937;
 const limb=(w,h,d,c,x,y,z)=>{const pivot=new THREE.Group();pivot.position.set(x,y,z);
   const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.position.y=-h/2;m.castShadow=true;pivot.add(m);g.add(pivot);return pivot;};
 const legL=limb(.34,.72,.38,dark,-.2,.74,0),legR=limb(.34,.72,.38,dark,.2,.74,0);
 const torso=new THREE.Mesh(new THREE.BoxGeometry(.82,.86,.46),mat(color));torso.position.y=1.15;torso.castShadow=true;g.add(torso);
 const armL=limb(.28,.78,.32,color,-.56,1.52,0),armR=limb(.28,.78,.32,color,.56,1.52,0);
 armL.rotation.x=-.55;armR.rotation.x=-1.25; // braços para a frente segurando a arma, nunca em T
 const head=new THREE.Mesh(new THREE.BoxGeometry(.58,.58,.58),mat(skin));head.position.y=1.92;head.castShadow=true;g.add(head);
 const hair=new THREE.Mesh(new THREE.BoxGeometry(.62,.18,.62),mat(0x3b2f2f));hair.position.y=2.24;g.add(hair);
 const eyeL=new THREE.Mesh(new THREE.BoxGeometry(.09,.09,.03),mat(0x111827));eyeL.position.set(-.14,1.96,.3);g.add(eyeL);
 const eyeR=eyeL.clone();eyeR.position.x=.14;g.add(eyeR);
 const gun=new THREE.Mesh(new THREE.BoxGeometry(.16,.2,.95),mat(0x111827));gun.position.set(.42,1.28,.48);gun.castShadow=true;g.add(gun);
 g.userData={legL,legR,armL,armR,torso,head};
 scene.add(g);return g;
}
function makeViewWeapon(cls){
 if(player.weaponMesh)camera.remove(player.weaponMesh);
 const g=new THREE.Group(),c=CLASSES[cls];
 const body=new THREE.Mesh(new THREE.BoxGeometry(.13,.2,cls==='sniper'?.95:cls==='shotgun'?.78:.66),mat(c.color));
 const barrel=new THREE.Mesh(new THREE.BoxGeometry(.07,.07,cls==='sniper'?.5:.3),mat(0x111827));
 barrel.position.set(0,.045,-(cls==='sniper'?.68:.45));
 const grip=new THREE.Mesh(new THREE.BoxGeometry(.1,.28,.13),mat(0x1f2937));grip.position.set(0,-.2,.12);grip.rotation.x=.35;
 const mag=new THREE.Mesh(new THREE.BoxGeometry(.09,.3,.13),mat(0x334155));mag.position.set(0,-.22,-.12);mag.rotation.x=-.18;
 const sight=new THREE.Mesh(new THREE.BoxGeometry(.07,.13,.16),mat(0x111827));sight.position.set(0,.17,-.05);
 g.add(body,barrel,grip,mag,sight);
 if(cls==='shotgun'){const pump=new THREE.Mesh(new THREE.BoxGeometry(.15,.14,.24),mat(0x92400e));pump.position.set(0,-.06,-.34);g.add(pump);}
 const woodMat=aMat(ATEX.planks('#8a5a34','rgba(50,28,12,.5)'));
 const stock=new THREE.Mesh(new THREE.BoxGeometry(.11,.17,.3),woodMat);stock.position.set(0,-.05,.34);stock.rotation.x=.18;g.add(stock);
 const rail=new THREE.Mesh(new THREE.BoxGeometry(.06,.045,.5),mat(0x1f2937));rail.position.set(0,.13,-.12);g.add(rail);
 const gloveMat=mat(0x2a2f3c),skinMat=mat(0xd9a27e),sleeveMat=mat(0x2c5c9a);
 const handR=new THREE.Mesh(new THREE.BoxGeometry(.11,.13,.16),skinMat);handR.position.set(.01,-.24,.1);handR.rotation.x=.35;g.add(handR);
 const cuffR=new THREE.Mesh(new THREE.BoxGeometry(.13,.12,.14),sleeveMat);cuffR.position.set(.02,-.34,.2);g.add(cuffR);
 const handL=new THREE.Mesh(new THREE.BoxGeometry(.12,.11,.18),gloveMat);handL.position.set(-.01,-.13,-.34);g.add(handL);
 const cuffL=new THREE.Mesh(new THREE.BoxGeometry(.13,.11,.16),sleeveMat);cuffL.position.set(-.05,-.2,-.2);cuffL.rotation.z=.4;g.add(cuffL);
 g.scale.setScalar(cls==='sniper'?.58:.66);g.position.set(.27,-.27,-.88);g.rotation.y=.03;
 camera.add(g);scene.add(camera);
 player.weaponMesh=g;player.recoil=0;
}
/* ---------- Partida ---------- */
function obstacleClearance(x,z,y){
 let best=99;
 for(const o of obstacles){
   if(o.max.y<=y+.25)continue; // chão/degrau baixo não bloqueia o corpo
   const dx=Math.max(o.min.x-x,0,x-o.max.x),dz=Math.max(o.min.z-z,0,z-o.max.z);
   best=Math.min(best,Math.hypot(dx,dz));
 }
 return best;
}
function safeSpawn(avoidPos){
 let best=null,bestScore=-1e9;
 for(const [x,z] of SPAWNS){
   const p=new THREE.Vector3(x,supportY(x,z,3),z);
   const clear=obstacleClearance(x,z,p.y);
   if(clear<1.6)continue; // nunca colado em parede/caixa
   let score=rand(0,3)+Math.min(clear,5)*6;
   // espaço livre à frente, olhando para o centro/área aberta
   const fwd=new THREE.Vector3(-x,0,-z).normalize();
   const eye=p.clone();eye.y+=1.62;
   const ahead=rayObstacleDist(eye,fwd,12);
   score+=Math.min(ahead,12)*3;if(ahead<5)score-=(5-ahead)*25;
   const all=[player?player.pos:null,...bots.filter(b=>b.alive).map(b=>b.pos)].filter(Boolean);
   for(const q of all){
     const d=p.distanceTo(q);score+=Math.min(d,24)*2;if(d<16)score-=(16-d)*14;
     const qEye=q.clone();qEye.y+=1.65;
     if(!segmentBlocked(eye,qEye))score-=55;
   }
   if(avoidPos)score+=p.distanceTo(avoidPos);
   if(score>bestScore){bestScore=score;best=p;}
 }
 return best||new THREE.Vector3(-16,0,-16);
}
function newPlayer(){
 if(player&&player.weaponMesh)camera.remove(player.weaponMesh);
 const c=CLASSES[selectedClass];
 player={pos:new THREE.Vector3(-18,0,-18),vel:new THREE.Vector3(),hp:100,alive:true,onGround:true,cls:selectedClass,
   ammo:c.mag,reserve:c.reserve,weaponMesh:null,recoil:0,bhop:0};
 makeViewWeapon(selectedClass);
}
function spawnPlayer(first=false){
 const p=safeSpawn();player.pos.copy(p);player.vel.set(0,0,0);player.hp=100;player.alive=true;
 const c=CLASSES[player.cls];player.ammo=c.mag;player.reserve=Math.max(player.reserve,c.reserve);
 pitch=0;
 // olha para o centro/área aberta (frente livre garantida no safeSpawn)
 yaw=Math.atan2(player.pos.x,player.pos.z);
 countdown=3;protectUntil=performance.now()+6000;
 bots.forEach(b=>{b.react=DIFFS[difficulty].react+1.2;b.burst=0;});
 feed(first?'🏁 Prepare-se!':'↻ Você renasceu');
 updateHud();
}
function createBots(){
 bots.forEach(b=>scene.remove(b.mesh));bots=[];
 const d=DIFFS[difficulty],colors=[0xef4444,0x8b5cf6,0xf97316,0xec4899,0x06b6d4,0xeab308];
 for(let i=0;i<d.bots;i++){
   const mesh=makeCharacter(colors[i%colors.length]);
   const bot={name:BOT_NAMES[i],mesh,pos:new THREE.Vector3(),vel:new THREE.Vector3(),hp:d.hp,maxHp:d.hp,alive:true,
     yaw:rand(0,6.28),targetYaw:0,waypoint:null,react:d.react+1,burst:0,shotCd:rand(.4,1.2),respawn:0,anim:rand(0,6),kills:0,blocked:false,onGround:true,protect:2,aimTime:0,stuckT:0,lastPos:new THREE.Vector3()};
   bot.pos.copy(safeSpawn());bot.mesh.position.copy(bot.pos);
   bots.push(bot);
 }
}
async function startMatch(){
 initAudio();
 try{await loadThree();}catch(e){alert('Não foi possível carregar o motor 3D. Verifique a conexão e tente de novo.');return;}
 if(!renderer)buildScene();
 $('bfpsMenu').style.display='none';$('bfpsEnd').style.display='none';
 hud.bfpsHud.style.display='block';$('bfpsTopBtns').style.display='flex';
 if(matchMedia('(pointer:coarse)').matches)$('bfpsTouch').style.display='block';
 score=0;deaths=0;matchTime=180;state='playing';
 newPlayer();createBots();spawnPlayer(true);
 pickups.forEach(p=>{p.active=true;p.mesh.visible=true;p.timer=0;});
 awaitingLock=!matchMedia('(pointer:coarse)').matches;
 $('bfpsLockPrompt').style.display=awaitingLock?'flex':'none';
 if(awaitingLock)canvas.requestPointerLock&&canvas.requestPointerLock();
 clock.getDelta();requestAnimationFrame(loop);
}
function showMenu(){
 state='menu';awaitingLock=false;document.exitPointerLock&&document.exitPointerLock();
 const lp=$('bfpsLockPrompt');if(lp)lp.style.display='none';
 hud.bfpsHud.style.display='none';$('bfpsTouch').style.display='none';$('bfpsTopBtns').style.display='none';
 $('bfpsEnd').style.display='none';$('bfpsMenu').style.display='flex';renderLobby();updateRecord();
}
function pauseGame(){
 if(state!=='playing')return;
 state='paused';document.exitPointerLock&&document.exitPointerLock();
 hud.bfpsCenterMsg.textContent='⏸️ PAUSADO';
 const resume=document.createElement('button');resume.className='bfps-btn';resume.textContent='▶ Continuar';
 resume.style.cssText='position:absolute;left:50%;top:52%;transform:translate(-50%,-50%);z-index:20;pointer-events:auto';
 resume.id='bfpsResume';overlay.appendChild(resume);
 resume.onclick=()=>{resume.remove();state='playing';hud.bfpsCenterMsg.textContent='';
   awaitingLock=!matchMedia('(pointer:coarse)').matches;
   $('bfpsLockPrompt').style.display=awaitingLock?'flex':'none';
   if(awaitingLock)canvas.requestPointerLock&&canvas.requestPointerLock();
   clock.getDelta();requestAnimationFrame(loop);};
}
function closeGame(){
 state='menu';document.exitPointerLock&&document.exitPointerLock();
 overlay.classList.remove('open');document.body.style.overflow='';
 const r=$('bfpsResume');if(r)r.remove();
}

/* BlocoFogo Tático: carregado só ao escolher o modo (nada eager no index) */
let tacticalReady=null;
function loadTactical(){
 if(window.BlocoFogo)return Promise.resolve();
 if(tacticalReady)return tacticalReady;
 tacticalReady=new Promise((res,rej)=>{
  const css=document.createElement('link');
  css.rel='stylesheet';css.href='/bloco-fogo-v1.css?v=1.5.0';
  document.head.appendChild(css);
  const s=document.createElement('script');
  s.src='/bloco-fogo-v1.js?v=1.5.0';
  s.onload=()=>window.BlocoFogo?res():rej(new Error('blocofogo'));
  s.onerror=()=>{tacticalReady=null;rej(new Error('blocofogo'))};
  document.head.appendChild(s);
 });
 return tacticalReady;
}
async function openTactical(cfg){
 initAudio();sfx('click');
 try{
  await loadTactical();
  closeGame(); // fecha o overlay da arena e restaura o overflow
  window.BlocoFogo.open(cfg);
 }catch(e){
  alert('Não foi possível carregar o BlocoFogo Tático. Verifique a conexão e tente de novo.');
 }
}
async function openGame(){
 buildDom();overlay.classList.add('open');document.body.style.overflow='hidden';
 showMenu();
 try{await loadThree();if(!renderer)buildScene();resize();renderMenuBackdrop();}catch(e){}
}
function renderMenuBackdrop(){
 if(!camera||state!=='menu')return;
 camera.position.set(24,17,24);camera.lookAt(0,1,0);renderer.render(scene,camera);
}
function feed(text){
 const d=document.createElement('div');d.textContent=text;hud.bfpsFeed.prepend(d);
 while(hud.bfpsFeed.children.length>4)hud.bfpsFeed.lastChild.remove();
 setTimeout(()=>{if(d.parentNode)d.remove();},4200);
}
function updateHud(){
 if(!player)return;
 hud.bfpsScore.textContent=`⭐ ${score} · 💀 ${deaths}`;
 const t=Math.max(0,Math.ceil(matchTime));
 hud.bfpsTimer.textContent=`${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`;
 hud.bfpsHpText.textContent=`❤️ ${Math.max(0,Math.ceil(player.hp))}`;
 hud.bfpsHpBar.style.width=clamp(player.hp,0,100)+'%';
 hud.bfpsHpBar.style.background=player.hp>45?'linear-gradient(90deg,#37e08b,#b6f34d)':'linear-gradient(90deg,#ef4444,#f97316)';
 hud.bfpsAmmo.textContent=reloading>0?'RECARREGANDO…':`${player.ammo} / ${player.reserve}`;
 hud.bfpsClassName.textContent=CLASSES[player.cls].icon+' '+CLASSES[player.cls].name.toUpperCase();
 const prot=performance.now()<protectUntil||countdown>0;
 hud.bfpsShield.style.display=prot&&state==='playing'?'block':'none';
}
/* ---------- Tiro do jogador ---------- */
function tracer(from,to,color=0xffe66d){
 const geo=new THREE.BufferGeometry().setFromPoints([from,to]);
 const line=new THREE.Line(geo,new THREE.LineBasicMaterial({color,transparent:true,opacity:.95}));
 scene.add(line);tracers.push({line,life:.07});
}
function burst(pos,color,n=10){
 n=Math.min(n,Math.max(0,90-particles.length));
 for(let i=0;i<n;i++){
   const m=new THREE.Mesh(new THREE.BoxGeometry(.11,.11,.11),mat(color));
   m.position.copy(pos);scene.add(m);
   particles.push({mesh:m,vel:new THREE.Vector3(rand(-2.4,2.4),rand(1,4.4),rand(-2.4,2.4)),life:rand(.35,.7)});
 }
}
function shoot(now){
 const c=CLASSES[player.cls];
 if(countdown>0||reloading>0||!player.alive)return;
 if(now-lastShot<1000/c.rate)return;
 if(player.ammo<=0){sfx('empty');lastShot=now;startReload();return;}
 lastShot=now;player.ammo--;protectUntil=0;player.recoil=Math.min(1,player.recoil+(player.cls==='sniper'?.9:player.cls==='shotgun'?.75:.28));
 pitch+=player.cls==='sniper'?.018:player.cls==='shotgun'?.014:.004;
 sfx(player.cls==='sniper'?'sniper':player.cls==='shotgun'?'shotgun':player.cls==='smg'?'smg':'shot');
 const origin=camera.position.clone();
 for(let p=0;p<c.pellets;p++){
   const dir=new THREE.Vector3(rand(-c.spread,c.spread),rand(-c.spread,c.spread),-1).normalize()
     .applyEuler(new THREE.Euler(pitch,yaw,0,'YXZ'));
   const wallDist=rayObstacleDist(origin,dir,90);
   let bestBot=null,bestDist=wallDist,head=false;
   for(const b of bots){
     if(!b.alive)continue;
     // esfera do corpo + esfera da cabeça
     const tests=[{c:b.pos.clone().add(new THREE.Vector3(0,1.15,0)),r:.62,head:false},
                  {c:b.pos.clone().add(new THREE.Vector3(0,1.92,0)),r:.36,head:true}];
     for(const t of tests){
       const oc=new THREE.Vector3().subVectors(origin,t.c);
       const bq=oc.dot(dir),cq=oc.lengthSq()-t.r*t.r,disc=bq*bq-cq;
       if(disc<0)continue;
       const dist=-bq-Math.sqrt(disc);
       if(dist>0&&dist<bestDist){bestDist=dist;bestBot=b;head=t.head;}
     }
   }
   const end=origin.clone().add(dir.multiplyScalar(bestDist));
   tracer(origin.clone().add(new THREE.Vector3(0,-.12,0)),end);
   if(bestBot){
     let dmg=c.damage*(head?c.head:1);
     if(player.cls==='shotgun')dmg*=clamp(1.25-bestDist/26,.18,1.15);
     damageBot(bestBot,dmg,head,end);
   }else if(wallDist<90)burst(end,0xd6c9a8,3);
 }
 updateHud();
 if(player.ammo===0)startReload();
}
function damageBot(bot,dmg,head,pos){
 if(bot.protect>0)return;
 bot.hp-=dmg;burst(pos,head?0xffd93b:0xef4444,head?12:7);
 hud.bfpsHit.textContent=head?'💥':'✕';hud.bfpsHit.style.opacity=1;
 setTimeout(()=>hud.bfpsHit.style.opacity=0,130);
 sfx(head?'head':'hit');
 if(bot.hp<=0){
   bot.alive=false;bot.respawn=2.4;bot.mesh.visible=false;score++;
   burst(bot.pos.clone().add(new THREE.Vector3(0,1.2,0)),0xffd93b,22);
   feed(`⭐ Você eliminou ${bot.name}${head?' (headshot!)':''}`);sfx('kill');
   updateHud();checkEnd();
 }
}
function startReload(){
 const c=CLASSES[player.cls];
 if(reloading>0||player.ammo>=c.mag||player.reserve<=0)return;
 reloading=c.reload;sfx('reload');updateHud();
}
function finishReload(){
 const c=CLASSES[player.cls],need=c.mag-player.ammo,take=Math.min(need,player.reserve);
 player.ammo+=take;player.reserve-=take;updateHud();
}
function damagePlayer(dmg,fromName){
 if(!player.alive||countdown>0||performance.now()<protectUntil)return;
 player.hp-=dmg;sfx('hurt');
 hud.bfpsDamageVin.style.opacity=1;setTimeout(()=>hud.bfpsDamageVin.style.opacity=0,180);
 updateHud();
 if(player.hp<=0){
   deaths++;player.alive=false;feed(`💀 ${fromName} eliminou você`);
   const killer=bots.find(b=>b.name===fromName);if(killer)killer.kills++;
   updateHud();
   if(!checkEnd())setTimeout(()=>{if(state==='playing')spawnPlayer();},1400);
 }
}
function checkEnd(){
 const botBest=Math.max(0,...bots.map(b=>b.kills));
 if(score>=15||botBest>=15||matchTime<=0){
   state='ended';document.exitPointerLock&&document.exitPointerLock();
   const win=score>botBest;
   $('bfpsEndTitle').textContent=win?'🏆 Vitória!':'💀 Derrota';
   $('bfpsEndText').textContent=`Você fez ${score} eliminações e caiu ${deaths} vez(es). Melhor bot: ${botBest} eliminações.`;
   $('bfpsEnd').style.display='flex';hud.bfpsCenterMsg.textContent='';
   sfx(win?'win':'lose');
   try{const r=JSON.parse(localStorage.getItem('blocoFpsRecord')||'{}');
     r.kills=Math.max(r.kills||0,score);r.wins=(r.wins||0)+(win?1:0);
     localStorage.setItem('blocoFpsRecord',JSON.stringify(r));}catch(e){}
   return true;
 }
 return false;
}
/* ---------- Bots ---------- */
function updateBot(b,dt,now){
 if(!b.alive){
   b.respawn-=dt;
   if(b.respawn<=0){
     const d=DIFFS[difficulty];b.hp=d.hp;b.alive=true;b.mesh.visible=true;b.protect=2;
     b.pos.copy(safeSpawn(player.pos));b.vel.set(0,0,0);b.react=d.react+.7;
     b.yaw=Math.atan2(b.pos.x,b.pos.z)+Math.PI;b.aimTime=0;b.mesh.scale.set(1,1,1); // nasce sem mirar no jogador
   }
   return;
 }
 b.protect=Math.max(0,b.protect-dt);
 const eye=b.pos.clone().add(new THREE.Vector3(0,1.65,0));
 const pEye=player.pos.clone().add(new THREE.Vector3(0,1.45,0));
 const dist=b.pos.distanceTo(player.pos);
 const canSee=player.alive&&countdown<=0&&dist<42&&!segmentBlocked(eye,pEye);
 let moveDir=null,speed=DIFFS[difficulty].speed;
 if(canSee){
   b.react-=dt;b.aimTime+=dt;
   const toP=new THREE.Vector3().subVectors(player.pos,b.pos);toP.y=0;toP.normalize();
   b.targetYaw=Math.atan2(-toP.x,-toP.z);
   const strafe=Math.sin(now/700+b.anim*3)>.25?1:-1;
   const side=new THREE.Vector3(-toP.z,0,toP.x).multiplyScalar(strafe*.65);
   moveDir=toP.clone().multiplyScalar(dist>13?1:dist<6?-.7:.15).add(side).normalize();
   // tiro em rajadas
   b.shotCd-=dt;
   if(b.react<=0&&b.shotCd<=0){
     b.shotCd=rand(.55,1.05);b.burst=3;
   }
   if(b.burst>0){
     b.burstT=(b.burstT||0)-dt;
     if(b.burstT<=0){
       b.burstT=.13;b.burst--;
       const from=eye.clone();from.y-=.25;
       // cada tiro confere a linha de visão de novo: parede/caixa bloqueia de verdade
       if(segmentBlocked(from,pEye)){b.burst=0;b.aimTime=0;}
       else{
       const spread=rand(-1.5,1.5);
       const end=pEye.clone();end.x+=spread;end.y+=rand(-.6,.6);end.z+=rand(-1.5,1.5);
       const dir=end.clone().sub(from),dl=dir.length();dir.normalize();
       const wallD=rayObstacleDist(from,dir,dl);
       tracer(from,from.clone().add(dir.multiplyScalar(Math.min(dl,wallD))),0xff8a5c);sfx('botshot',dist);
       const d=DIFFS[difficulty];
       // mira humana: precisa de tempo exposto para firmar; alvo parado não é acerto garantido
       let acc=d.acc*clamp(1.25-dist/48,.3,1.05)*clamp(b.aimTime/1.4,.25,1);
       if(performance.now()<slideUntil)acc*=.55;
       if(Math.hypot(player.vel.x,player.vel.z)>9)acc*=.75;
       if(wallD>=dl-.2&&Math.random()<acc)damagePlayer(d.dmg*rand(.8,1.25),b.name);
       }
     }
   }
 }else{
   b.aimTime=0;b.burst=0;
   b.react=Math.max(b.react,DIFFS[difficulty].react*.7);
   if(!b.waypoint||b.pos.distanceTo(b.waypoint)<2||Math.random()<dt*.05){
     for(let t=0;t<8;t++){const wx=rand(-18,18),wz=rand(-18,18);
       if(obstacleClearance(wx,wz,0)>1.3){b.waypoint=new THREE.Vector3(wx,0,wz);break;}}
     if(!b.waypoint)b.waypoint=new THREE.Vector3(0,0,0);
   }
   const toW=new THREE.Vector3().subVectors(b.waypoint,b.pos);toW.y=0;
   if(toW.lengthSq()>.1){toW.normalize();moveDir=toW;b.targetYaw=Math.atan2(-toW.x,-toW.z);}
   speed*=.72;
 }
 let dy=b.targetYaw-b.yaw;
 while(dy>Math.PI)dy-=Math.PI*2;while(dy<-Math.PI)dy+=Math.PI*2;
 b.yaw+=dy*Math.min(1,dt*7);
 b.blocked=false;
 if(moveDir){b.vel.x=moveDir.x*speed;b.vel.z=moveDir.z*speed;}else{b.vel.x*=.8;b.vel.z*=.8;}
 moveEntity(b,dt);
 // separação: bots não se empilham nem clipam uns nos outros / no jogador
 for(const o of [...bots.filter(x=>x!==b&&x.alive),player]){
   if(!o||Math.abs(o.pos.y-b.pos.y)>1.8)continue;
   const dx=b.pos.x-o.pos.x,dz=b.pos.z-o.pos.z,d=Math.hypot(dx,dz);
   if(d>0.001&&d<.85){b.pos.x+=dx/d*(.85-d);b.pos.z+=dz/d*(.85-d);}
 }
 if(overlaps(b.pos,.36,1.72)){ // empurrado para dentro de bloco: volta ao ponto seguro mais próximo
   let fixed=false;
   for(const [sx,sz] of SPAWNS){const sy=supportY(sx,sz,3);
     if(!overlaps(new THREE.Vector3(sx,sy,sz),.36,1.72)){b.pos.set(sx,sy,sz);fixed=true;break;}}
   if(!fixed)b.pos.y=supportY(b.pos.x,b.pos.z,3);
 }
 if(b.blocked&&b.onGround){b.vel.y=7.6;b.waypoint=null;}
 // preso no mesmo lugar: troca de rota
 if(b.pos.distanceTo(b.lastPos)<dt*.6)b.stuckT+=dt;else b.stuckT=0;
 b.lastPos.copy(b.pos);
 if(b.stuckT>1.6){b.stuckT=0;b.waypoint=null;if(b.onGround)b.vel.y=7.6;}
 b.anim+=dt*(Math.hypot(b.vel.x,b.vel.z)>0.5?9:2);
 const sw=Math.sin(b.anim)*.65,u=b.mesh.userData;
 u.legL.rotation.x=sw;u.legR.rotation.x=-sw;u.armL.rotation.x=-.55-sw*.25;u.armR.rotation.x=-1.25;
 b.mesh.position.copy(b.pos);b.mesh.rotation.y=b.yaw+Math.PI;
}
/* ---------- Jogador e loop ---------- */
function updatePlayer(dt,now){
 const c=CLASSES[player.cls];
 let ix=0,iz=0;
 if(keys.KeyW||keys.ArrowUp)iz-=1;
 if(keys.KeyS||keys.ArrowDown)iz+=1;
 if(keys.KeyA||keys.ArrowLeft)ix-=1;
 if(keys.KeyD||keys.ArrowRight)ix+=1;
 ix+=joy.x;iz+=joy.y;
 const len=Math.hypot(ix,iz);if(len>1){ix/=len;iz/=len;}
 const sin=Math.sin(yaw),cos=Math.cos(yaw);
 const wish=new THREE.Vector3(ix*cos-iz*sin,0,-ix*sin-iz*cos);
 // direção: frente = -Z local rotacionado por yaw
 wish.set(0,0,0);
 const fwd=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw));
 const right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));
 wish.addScaledVector(fwd,-iz).addScaledVector(right,ix);
 if(wish.lengthSq()>1)wish.normalize();
 const sprint=keys.ShiftLeft||keys.ShiftRight;
 const sliding=now<slideUntil;
 let speed=c.speed*(sprint?1.28:1)*(ads?.55:1);
 if(sliding)speed=c.speed*1.85;
 const accel=player.onGround?13:3.2; // bunny hop: pouco atrito no ar
 player.vel.x+=(wish.x*speed-player.vel.x)*Math.min(1,accel*dt*(player.onGround?1:.35));
 player.vel.z+=(wish.z*speed-player.vel.z)*Math.min(1,accel*dt*(player.onGround?1:.35));
 if((keys.Space||touchJump)&&player.onGround&&countdown<=3){
   player.vel.y=8.6;player.onGround=false;
   if(now-player.bhop<450){player.vel.x*=1.06;player.vel.z*=1.06;} // impulso de bunny hop
   player.bhop=now;sfx('jump');
 }
 moveEntity(player,dt);
 // câmera
 const eyeH=sliding?1.05:1.62;
 camera.position.set(player.pos.x,player.pos.y+eyeH,player.pos.z);
 camera.rotation.order='YXZ';camera.rotation.y=yaw;camera.rotation.x=pitch;
 camera.rotation.z=sliding?.06:0;
 const targetFov=ads?c.zoom:(sprint&&len>.1?88:82);
 camera.fov+=(targetFov-camera.fov)*Math.min(1,dt*12);camera.updateProjectionMatrix();
 hud.bfpsScope.style.display=ads&&player.cls==='sniper'?'block':'none';
 if(player.weaponMesh){
   player.recoil=Math.max(0,player.recoil-dt*7);
   const bob=(player.onGround&&len>.1)?Math.sin(now/95)*.012:0;
   player.weaponMesh.position.set(ads?0:.27,(ads?-.19:-.27)+bob,-.88+player.recoil*.07);
   player.weaponMesh.rotation.x=player.recoil*.16+(reloading>0?.7:0);
   player.weaponMesh.visible=!(ads&&player.cls==='sniper');
 }
 if((mouseDown||touchFire)&&player.alive)shoot(now);
 if(reloading>0){reloading-=dt;if(reloading<=0)finishReload();}
 // pickups
 for(const p of pickups){
   if(!p.active){p.timer-=dt;if(p.timer<=0){p.active=true;p.mesh.visible=true;}continue;}
   p.mesh.rotation.y+=dt*2;p.mesh.position.y=.8+Math.sin(now/350)*.12;
   if(player.alive&&Math.hypot(player.pos.x-p.x,player.pos.z-p.z)<1.25&&player.pos.y<2){
     if(p.type==='hp'&&player.hp<100){player.hp=Math.min(100,player.hp+50);feed('❤️ +50 de vida');}
     else if(p.type==='ammo'){player.reserve+=60;feed('🔋 +60 de munição');}
     else continue;
     p.active=false;p.mesh.visible=false;p.timer=18;sfx('pickup');updateHud();
   }
 }
}
let touchJump=false,lastCountSec=99;
function loop(){
 if(state!=='playing')return;
 requestAnimationFrame(loop);
 const rawDt=clock.getDelta(),now=performance.now();
 if(awaitingLock){ // sem mouse capturado: cena parada atrás do aviso, relógio não anda
   if(player)camera.position.set(player.pos.x,player.pos.y+1.62,player.pos.z);
   camera.rotation.order='YXZ';camera.rotation.y=yaw;camera.rotation.x=pitch;
   renderer.render(scene,camera);return;
 }
 const dt=Math.min(rawDt,.25); // tempo real (teto seguro p/ aba travada), sem câmera lenta
 if(countdown>0){
   countdown-=dt;
   const sec=Math.ceil(countdown);
   if(sec!==lastCountSec&&sec>0){lastCountSec=sec;sfx('count');}
   hud.bfpsCenterMsg.textContent=countdown>0?String(Math.max(1,sec)):'VALENDO!';
   if(countdown<=0){sfx('go');setTimeout(()=>{if(state==='playing')hud.bfpsCenterMsg.textContent='';},650);lastCountSec=99;}
 }else{
   matchTime-=dt;
   if(matchTime<=0){matchTime=0;updateHud();checkEnd();}
 }
 // física em subpassos: dt grande não atravessa parede nem desacelera o jogo
 const steps=Math.max(1,Math.min(8,Math.ceil(dt/.033))),sdt=dt/steps;
 for(let i=0;i<steps;i++){updatePlayer(sdt,now);bots.forEach(b=>updateBot(b,sdt,now));}
 for(let i=tracers.length-1;i>=0;i--){tracers[i].life-=dt;tracers[i].line.material.opacity=Math.max(0,tracers[i].life/.07);
   if(tracers[i].life<=0){scene.remove(tracers[i].line);tracers.splice(i,1);}}
 for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.life-=dt;p.vel.y-=14*dt;
   p.mesh.position.addScaledVector(p.vel,dt);p.mesh.rotation.x+=dt*7;p.mesh.rotation.y+=dt*5;
   if(p.life<=0){scene.remove(p.mesh);particles.splice(i,1);}}
 drawMinimap();updateHud();
 renderer.render(scene,camera);
}
function drawMinimap(){
 const cv=hud.bfpsMinimap,ctx=cv.getContext('2d');
 ctx.clearRect(0,0,118,118);ctx.fillStyle='rgba(74,160,80,.85)';ctx.fillRect(0,0,118,118);
 ctx.fillStyle='rgba(255,255,255,.55)';
 for(const o of obstacles){if(o.max.y>6)continue;
   ctx.fillRect((o.min.x+22)/44*118,(o.min.z+22)/44*118,Math.max(2,(o.max.x-o.min.x)/44*118),Math.max(2,(o.max.z-o.min.z)/44*118));}
 const dot=(x,z,color,r)=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc((x+22)/44*118,(z+22)/44*118,r,0,7);ctx.fill();};
 pickups.filter(p=>p.active).forEach(p=>dot(p.x,p.z,p.type==='hp'?'#fff':'#facc15',3));
 bots.filter(b=>b.alive).forEach(b=>dot(b.pos.x,b.pos.z,'#ef4444',3.5));
 if(player)dot(player.pos.x,player.pos.z,'#2563eb',4.5);
}
/* ---------- Entrada ---------- */
function bindInput(){
 addEventListener('resize',resize);
 addEventListener('keydown',e=>{
   if(!overlay.classList.contains('open'))return;
   keys[e.code]=true;
   if(state==='playing'){
     if(['Space','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();
     if(e.code==='KeyR')startReload();
     if((e.code==='ControlLeft'||e.code==='KeyC')&&player&&player.onGround&&performance.now()>slideCd){
       slideUntil=performance.now()+620;slideCd=performance.now()+1100;sfx('slide');
     }
     const map={Digit1:'rifle',Digit2:'sniper',Digit3:'shotgun',Digit4:'smg'};
     if(map[e.code]&&player&&map[e.code]!==player.cls){
       player.cls=map[e.code];selectedClass=player.cls;
       const c=CLASSES[player.cls];player.ammo=c.mag;player.reserve=c.reserve;reloading=0;
       makeViewWeapon(player.cls);feed(c.icon+' Classe: '+c.name);updateHud();
     }
     if(e.code==='Escape')pauseGame();
   }
 });
 addEventListener('keyup',e=>keys[e.code]=false);
 document.addEventListener('mousemove',e=>{
   if(state!=='playing'||document.pointerLockElement!==canvas)return;
   const sens=ads?.0011:.0021;
   yaw-=e.movementX*sens;pitch=clamp(pitch-e.movementY*sens,-1.45,1.45);
 });
 const lockPrompt=$('bfpsLockPrompt');
 if(lockPrompt)lockPrompt.addEventListener('mousedown',e=>{
   initAudio();pendingFire=e.button===0;
   canvas.requestPointerLock&&canvas.requestPointerLock();
 });
 canvas.addEventListener('mousedown',e=>{
   if(state!=='playing')return;
   initAudio();
   if(document.pointerLockElement!==canvas&&!matchMedia('(pointer:coarse)').matches){
     pendingFire=e.button===0;canvas.requestPointerLock();return;
   }
   if(e.button===0)mouseDown=true;
   if(e.button===2)ads=true;
 });
 addEventListener('mouseup',e=>{if(e.button===0){mouseDown=false;pendingFire=false;}if(e.button===2)ads=false;});
 canvas.addEventListener('contextmenu',e=>e.preventDefault());
 document.addEventListener('pointerlockchange',()=>{
   const locked=document.pointerLockElement===canvas;
   if(locked){
     awaitingLock=false;const lp=$('bfpsLockPrompt');if(lp)lp.style.display='none';
     clock.getDelta();
     if(pendingFire){mouseDown=true;pendingFire=false;} // o clique que capturou já atira
   }else if(state==='playing'&&!matchMedia('(pointer:coarse)').matches&&!awaitingLock){
     mouseDown=false;ads=false;
     pauseGame(); // Esc do navegador: pausa para não ficar sem controle
   }
 });
 // touch
 const joyEl=$('bfpsJoy'),knob=$('bfpsJoyKnob');
 const setJoy=t=>{
   const r=joyEl.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
   let dx=(t.clientX-cx)/44,dy=(t.clientY-cy)/44;
   const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l;}
   joy.x=dx;joy.y=dy;knob.style.transform=`translate(calc(-50% + ${dx*36}px),calc(-50% + ${dy*36}px))`;
 };
 joyEl.addEventListener('touchstart',e=>{e.preventDefault();initAudio();joy.id=e.changedTouches[0].identifier;setJoy(e.changedTouches[0]);},{passive:false});
 joyEl.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches)if(t.identifier===joy.id)setJoy(t);},{passive:false});
 const endJoy=e=>{for(const t of e.changedTouches)if(t.identifier===joy.id){joy={x:0,y:0,id:null};knob.style.transform='translate(-50%,-50%)';}};
 joyEl.addEventListener('touchend',endJoy);joyEl.addEventListener('touchcancel',endJoy);
 canvas.addEventListener('touchstart',e=>{initAudio();for(const t of e.changedTouches){
   if(t.clientX>innerWidth*.38&&lookTouch.id===null)lookTouch={id:t.identifier,x:t.clientX,y:t.clientY};}},{passive:true});
 canvas.addEventListener('touchmove',e=>{for(const t of e.changedTouches)if(t.identifier===lookTouch.id){
   yaw-=(t.clientX-lookTouch.x)*.005;pitch=clamp(pitch-(t.clientY-lookTouch.y)*.005,-1.45,1.45);
   lookTouch.x=t.clientX;lookTouch.y=t.clientY;}},{passive:true});
 const endLook=e=>{for(const t of e.changedTouches)if(t.identifier===lookTouch.id)lookTouch.id=null;};
 canvas.addEventListener('touchend',endLook);canvas.addEventListener('touchcancel',endLook);
 const hold=(id,on,off)=>{const el=$(id);
   el.addEventListener('touchstart',e=>{e.preventDefault();initAudio();on();},{passive:false});
   el.addEventListener('touchend',e=>{e.preventDefault();off&&off();},{passive:false});};
 hold('bfpsBtnFire',()=>touchFire=true,()=>touchFire=false);
 hold('bfpsBtnJump',()=>touchJump=true,()=>touchJump=false);
 hold('bfpsBtnSlide',()=>{if(player&&player.onGround&&performance.now()>slideCd){slideUntil=performance.now()+620;slideCd=performance.now()+1100;sfx('slide');}});
 hold('bfpsBtnReload',()=>startReload());
}
/* ---------- Ligação com o site ---------- */
function wire(){
 ['fpsNavButton','homeFpsButton','fpsArcadeButton','blocoFpsButton'].forEach(id=>{
   const el=$(id);if(el)el.addEventListener('click',openGame);
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wire);else wire();
window.BlocoFPS={open:openGame};
})();
