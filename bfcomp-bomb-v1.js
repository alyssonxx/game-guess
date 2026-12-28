/* BlocoFogo Competitivo — Fase 3: Bomba 5x5 contra bots.
   Você + 4 aliados vs 5 inimigos no mapa Porto de Blocos (JSON no módulo
   compartilhado bfcomp-shared-v1.js, o mesmo do servidor). Economia, compra,
   plantar/desarmar, troca de lados, bots com papéis. Carrega sob demanda. */
(function () {
  'use strict';
  if (window.__bfbombLoaded) return; window.__bfbombLoaded = true;
  var S = window.BFCompShared;
  var MAP = S.MAPS[0], RULES = S.BOMB_RULES, ECO = S.ECONOMY;
  var WBY = {}; S.WEAPONS.forEach(function (w) { WBY[w.id] = w; });
  var settings = {sens:1, fov:82, qualidade:(innerWidth<760?'media':'alta'),
    cross:{cor:'#43d9c0',tamanho:10,abertura:4,ponto:true,espessura:2}};
  try { var saved = JSON.parse(localStorage.getItem('bfcomp-settings-v1')||'null');
    if (saved) { settings.sens=saved.sens||1; settings.fov=saved.fov||82;
      if (saved.qualidade) settings.qualidade=saved.qualidade;
      if (saved.cross) settings.cross=Object.assign(settings.cross,saved.cross); } } catch(e){}
  var DIFF = {
    recruta:{nome:'Recruta',reacao:0.85,erro:0.055,giro:2.2,rajada:3,pausa:0.9,vel:0.92,ouvido:22},
    veterano:{nome:'Veterano',reacao:0.5,erro:0.032,giro:3.4,rajada:5,pausa:0.6,vel:0.98,ouvido:30},
    elite:{nome:'Elite',reacao:0.3,erro:0.018,giro:4.6,rajada:7,pausa:0.4,vel:1.0,ouvido:36}
  };
  function loadThree(cb){
    if (window.THREE) return cb();
    var sc=document.createElement('script');
    sc.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.min.js';
    sc.onload=cb; sc.onerror=function(){alert('Não foi possível carregar o motor 3D (Three.js). Verifique a conexão.');};
    document.head.appendChild(sc);
  }
  window.openBFCompBomb = function(){ loadThree(start); };
  var clamp=function(v,a,b){return Math.max(a,Math.min(b,v));};
  var rand=function(a,b){return a+Math.random()*(b-a);};
  var pick=function(arr){return arr[Math.floor(Math.random()*arr.length)];};
  function fmtTime(s){ s=Math.max(0,Math.ceil(s)); return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2); }

  function start(){
    if (document.getElementById('bfbombRoot')) return;
    var root=document.createElement('div'); root.id='bfbombRoot'; document.body.appendChild(root);
    var prevOverflow=document.body.style.overflow; document.body.style.overflow='hidden';
    var abort=new AbortController(), sig={signal:abort.signal};
    var touchMode=('ontouchstart' in window);
    root.innerHTML =
    '<div class="bfb-hud">'+
      '<canvas class="bfb-minimap" id="bfbMap" width="196" height="154"></canvas>'+
      '<div class="bfb-pill bfb-score" id="bfbScore"></div>'+
      '<div class="bfb-feed" id="bfbFeed"></div>'+
      '<div class="bfb-pill bfb-hp" id="bfbHp"></div>'+
      '<div class="bfb-pill bfb-ammo" id="bfbAmmo"></div>'+
      '<svg class="bfb-cross" id="bfbCross" width="80" height="80" viewBox="0 0 80 80"></svg>'+
      '<div class="bfb-hitmark" id="bfbHitmark"></div><div class="bfb-dmg" id="bfbDmg"></div>'+
      '<div class="bfb-banner" id="bfbBanner"></div>'+
      '<div class="bfb-toast" id="bfbToast"></div>'+
      '<div class="bfb-progress" id="bfbProgress"><i></i><span></span></div>'+
      '<div class="bfb-hurt" id="bfbHurt"></div>'+
      '<button class="bfb-btn bfb-close" id="bfbClose">✕ Sair</button>'+
      '<button class="bfb-btn bfb-shopbtn" id="bfbShopBtn" style="display:none">🛒 Loja (B)</button>'+
      '<div class="bfb-touch" id="bfbTouch"><div class="bfb-joy" id="bfbJoy"><i></i></div>'+
      '<button class="bfb-tbtn bfb-tfire" id="bfbTFire">◎</button>'+
      '<button class="bfb-tbtn bfb-tjump" id="bfbTJump">⬆</button>'+
      '<button class="bfb-tbtn bfb-tcrouch" id="bfbTCrouch">⬇</button>'+
      '<button class="bfb-tbtn bfb-treload" id="bfbTReload">R</button>'+
      '<button class="bfb-tbtn bfb-tuse" id="bfbTUse">E</button>'+
      '<button class="bfb-tbtn bfb-tswap" id="bfbTSwap">⇄</button></div>'+
      '<div class="bfb-panel" id="bfbPanel"></div>'+
    '</div>';
    var $=function(id){return root.querySelector('#'+id);};
    if (touchMode) $('bfbTouch').classList.add('on');

    /* ---------- cena / texturas procedurais ---------- */
    var renderer=new THREE.WebGLRenderer({antialias:settings.qualidade!=='baixa'});
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,settings.qualidade==='alta'?2:settings.qualidade==='media'?1.5:1));
    renderer.setSize(innerWidth,innerHeight);
    renderer.shadowMap.enabled=settings.qualidade!=='baixa';
    renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    root.insertBefore(renderer.domElement,root.firstChild);
    var scene=new THREE.Scene();
    scene.background=new THREE.Color(0xbfd9ea);
    scene.fog=new THREE.Fog(0xbfd9ea,70,170);
    var camera=new THREE.PerspectiveCamera(settings.fov,innerWidth/innerHeight,0.05,320);
    scene.add(camera);
    var sun=new THREE.DirectionalLight(0xfff2dd,2.6); sun.position.set(40,55,25);
    sun.castShadow=settings.qualidade!=='baixa';
    sun.shadow.mapSize.set(settings.qualidade==='alta'?2048:1024,settings.qualidade==='alta'?2048:1024);
    Object.assign(sun.shadow.camera,{left:-48,right:48,top:42,bottom:-42,far:160});
    scene.add(sun); scene.add(new THREE.HemisphereLight(0xdfefff,0x7a6a4d,0.95));
    function tex(draw){var c=document.createElement('canvas');c.width=c.height=256;
      draw(c.getContext('2d'),256,256);var t=new THREE.CanvasTexture(c);
      t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t;}
    var TEX={
      tijolo:tex(function(g,w,h){g.fillStyle='#b8a894';g.fillRect(0,0,w,h);
        for(var y=0;y<8;y++)for(var x=0;x<4;x++){g.fillStyle=['#a34a3a','#96422f','#b05240'][(x+y)%3];
          g.fillRect(x*64+(y%2?32:0)-32,y*32+2,60,28);}}),
      concreto:tex(function(g,w,h){g.fillStyle='#9aa0a6';g.fillRect(0,0,w,h);
        for(var i=0;i<600;i++){g.fillStyle=i%2?'#8b9197':'#a8adb3';g.fillRect(Math.random()*w,Math.random()*h,4,4);}
        g.strokeStyle='rgba(60,64,70,.5)';g.strokeRect(2,2,w-4,h-4);}),
      madeira:tex(function(g,w,h){for(var y=0;y<4;y++){g.fillStyle=['#a97c50','#9c7147','#b3865a'][y%3];
        g.fillRect(0,y*64,w,62);g.strokeStyle='rgba(90,60,30,.55)';g.strokeRect(4,y*64+4,w-8,54);}}),
      metal:tex(function(g,w,h){g.fillStyle='#5d7d8c';g.fillRect(0,0,w,h);
        for(var x=0;x<8;x++){g.fillStyle=x%2?'#52707f':'#688a99';g.fillRect(x*32,0,30,h);}
        g.fillStyle='rgba(40,50,58,.6)';for(var i=0;i<16;i++)g.fillRect((i%8)*32+4,Math.floor(i/8)*200+20,5,5);}),
      asfalto:tex(function(g,w,h){g.fillStyle='#6d6a63';g.fillRect(0,0,w,h);
        for(var i=0;i<1100;i++){g.fillStyle=['#625f58','#7a766d','#59564f'][i%3];
          g.fillRect(Math.random()*w,Math.random()*h,3,3);}})
    };
    function mat(t,rx,ry){var c=t.clone();c.needsUpdate=true;c.repeat.set(rx||1,ry||1);
      return new THREE.MeshStandardMaterial({map:c,roughness:0.92});}
    var ground=new THREE.Mesh(new THREE.PlaneGeometry(MAP.bounds[0]+30,MAP.bounds[1]+30),mat(TEX.asfalto,16,13));
    ground.rotation.x=-Math.PI/2; ground.receiveShadow=true; scene.add(ground);
    // Zonas de plantio pintadas + letras A/B no chão e nas paredes
    ['A','B'].forEach(function(k){
      var s=MAP.sites[k],p=s.plantar;
      var zone=new THREE.Mesh(new THREE.PlaneGeometry(p.x2-p.x1,p.z2-p.z1),
        new THREE.MeshBasicMaterial({color:k==='A'?0xff8c42:0x42b6ff,transparent:true,opacity:0.16,depthWrite:false}));
      zone.rotation.x=-Math.PI/2; zone.position.set((p.x1+p.x2)/2,0.02,(p.z1+p.z2)/2); scene.add(zone);
      var letter=tex(function(g){g.clearRect(0,0,256,256);g.fillStyle=k==='A'?'#ff8c42':'#42b6ff';
        g.font='900 190px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(k,128,138);});
      var lp=new THREE.Mesh(new THREE.PlaneGeometry(7,7),
        new THREE.MeshBasicMaterial({map:letter,transparent:true,opacity:0.85,depthWrite:false}));
      lp.rotation.x=-Math.PI/2; lp.position.set(s.centro[0],0.04,s.centro[1]); scene.add(lp);
      var sign=new THREE.Mesh(new THREE.PlaneGeometry(4,4),
        new THREE.MeshBasicMaterial({map:letter,transparent:true}));
      sign.position.set(s.centro[0],3.6,-27.7); scene.add(sign);
    });
    MAP.boxes.forEach(function(b){
      var m=new THREE.Mesh(new THREE.BoxGeometry(b.w,b.h,b.d),
        mat(TEX[b.mat]||TEX.concreto,Math.max(1,Math.round(Math.max(b.w,b.d)/3)),Math.max(1,Math.round(b.h/3))));
      m.position.set(b.x,b.h/2,b.z); m.castShadow=m.receiveShadow=true; scene.add(m);
    });
    // Perímetro visual (contêineres do porto) + decor fora das rotas
    var contColors=[0xb05240,0x3f6d8e,0x4d7a4f,0xc08a3e,0x6b5b95];
    for(var ci=0;ci<26;ci++){
      var side=ci%4, t=(ci/26)*2-1, cx,cz,ry=0;
      if(side===0){cx=t*44;cz=-33;} else if(side===1){cx=t*44;cz=33;}
      else if(side===2){cx=-42;cz=t*30;ry=Math.PI/2;} else {cx=42;cz=t*30;ry=Math.PI/2;}
      var cont=new THREE.Mesh(new THREE.BoxGeometry(9,3.2,3),mat(TEX.metal,3,1));
      cont.material=cont.material.clone(); cont.material.color=new THREE.Color(contColors[ci%5]);
      cont.position.set(cx,1.6+(ci%3===0?3.2:0),cz); cont.rotation.y=ry;
      cont.castShadow=true; scene.add(cont);
    }
    // Viewmodel da arma do jogador
    var vm=new THREE.Group();
    var vmBody=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.11,0.52),
      new THREE.MeshStandardMaterial({color:0x2b2f36,roughness:0.5,metalness:0.4}));
    var vmBarrel=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.018,0.3,8),
      new THREE.MeshStandardMaterial({color:0x1c1f24,metalness:0.6,roughness:0.4}));
    vmBarrel.rotation.x=Math.PI/2; vmBarrel.position.set(0,0.03,-0.38);
    var vmMag=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.16,0.08),
      new THREE.MeshStandardMaterial({color:0x3a3f47}));
    vmMag.position.set(0,-0.12,-0.05); vmMag.rotation.x=0.25;
    vm.add(vmBody,vmBarrel,vmMag); vm.position.set(0.24,-0.24,-0.55); camera.add(vm);
    // Bomba (caixa com luz) e armas no chão
    var bombMesh=new THREE.Group();
    var bombBox=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.3,0.3),
      new THREE.MeshStandardMaterial({color:0x333a2e,roughness:0.6}));
    bombBox.position.y=0.16;
    var bombLight=new THREE.Mesh(new THREE.SphereGeometry(0.05,8,8),
      new THREE.MeshBasicMaterial({color:0xff2222}));
    bombLight.position.set(0.12,0.34,0);
    bombMesh.add(bombBox,bombLight); bombMesh.visible=false; scene.add(bombMesh);

    /* ---------- áudio sintetizado (com distância) ---------- */
    var AC=null,master=null;
    function audio(){ if(AC)return; try{AC=new (window.AudioContext||window.webkitAudioContext)();
      var comp=AC.createDynamicsCompressor(); master=AC.createGain(); master.gain.value=0.5;
      master.connect(comp); comp.connect(AC.destination);}catch(e){} }
    function distGain(x,z){ if(!G||!G.me) return 1;
      var d=Math.hypot(x-G.me.pos.x,z-G.me.pos.z); return clamp(1-d/55,0.04,1); }
    function noiseS(dur,freq,gain,type,x,z){ if(!AC)return; var n=AC.createBufferSource();
      var b=AC.createBuffer(1,AC.sampleRate*dur,AC.sampleRate),d=b.getChannelData(0);
      for(var i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);
      n.buffer=b; var f=AC.createBiquadFilter(); f.type=type||'lowpass'; f.frequency.value=freq;
      var g=AC.createGain(); g.gain.value=gain*(x==null?1:distGain(x,z));
      n.connect(f);f.connect(g);g.connect(master); n.start(); }
    function toneS(f0,f1,dur,gain,x,z){ if(!AC)return; var o=AC.createOscillator(),g=AC.createGain();
      o.frequency.setValueAtTime(f0,AC.currentTime);
      o.frequency.exponentialRampToValueAtTime(Math.max(30,f1),AC.currentTime+dur);
      g.gain.setValueAtTime(gain*(x==null?1:distGain(x,z)),AC.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001,AC.currentTime+dur);
      o.connect(g);g.connect(master);o.start();o.stop(AC.currentTime+dur); }

    /* ---------- geometria (mesmas regras do servidor) ---------- */
    function rayBox(o,dir,b){
      var min={x:b.x-b.w/2,y:0,z:b.z-b.d/2},max={x:b.x+b.w/2,y:b.h,z:b.z+b.d/2};
      var tMin=0,tMax=Infinity;
      var axes=['x','y','z'];
      for(var i=0;i<3;i++){var a=axes[i];
        if(Math.abs(dir[a])<1e-9){ if(o[a]<min[a]||o[a]>max[a]) return Infinity; }
        else{var t1=(min[a]-o[a])/dir[a],t2=(max[a]-o[a])/dir[a];
          if(t1>t2){var tmp=t1;t1=t2;t2=tmp;}
          tMin=Math.max(tMin,t1);tMax=Math.min(tMax,t2);
          if(tMin>tMax)return Infinity;}}
      return tMin;
    }
    function raySphere(o,dir,c,r){
      var ox=o.x-c.x,oy=o.y-c.y,oz=o.z-c.z;
      var b=ox*dir.x+oy*dir.y+oz*dir.z, cc=ox*ox+oy*oy+oz*oz-r*r, disc=b*b-cc;
      if(disc<0)return Infinity;
      var t=-b-Math.sqrt(disc); return t>0?t:Infinity;
    }
    function eyeOf(e){return {x:e.pos.x,y:e.pos.y+(e.crouched?S.MOVE.alturaAgachado:S.MOVE.alturaOlho),z:e.pos.z};}
    function los(a,b){ // olho->ponto livre de caixas altas?
      var dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,dist=Math.hypot(dx,dy,dz);
      if(dist<0.01)return true;
      var dir={x:dx/dist,y:dy/dist,z:dz/dist};
      for(var i=0;i<MAP.boxes.length;i++){
        if(MAP.boxes[i].h<=0.9)continue;
        if(rayBox(a,dir,MAP.boxes[i])<dist-0.05)return false;
      }
      return true;
    }
    function canSee(viewer,target){
      if(!target.alive)return false;
      var a=eyeOf(viewer),b=eyeOf(target);
      return los(a,b)||los(a,{x:target.pos.x,y:target.pos.y+0.95,z:target.pos.z});
    }
    function collide(e){
      var r=0.35;
      MAP.boxes.forEach(function(b){
        if(e.pos.y>=b.h-0.25)return; // em cima da caixa
        if(e.pos.x>b.x-b.w/2-r&&e.pos.x<b.x+b.w/2+r&&e.pos.z>b.z-b.d/2-r&&e.pos.z<b.z+b.d/2+r){
          var dxl=e.pos.x-(b.x-b.w/2-r),dxr=(b.x+b.w/2+r)-e.pos.x;
          var dzl=e.pos.z-(b.z-b.d/2-r),dzr=(b.z+b.d/2+r)-e.pos.z;
          var m=Math.min(dxl,dxr,dzl,dzr);
          if(m===dxl)e.pos.x=b.x-b.w/2-r; else if(m===dxr)e.pos.x=b.x+b.w/2+r;
          else if(m===dzl)e.pos.z=b.z-b.d/2-r; else e.pos.z=b.z+b.d/2+r;
        }});
      e.pos.x=clamp(e.pos.x,-MAP.bounds[0]/2+r,MAP.bounds[0]/2-r);
      e.pos.z=clamp(e.pos.z,-MAP.bounds[1]/2+r,MAP.bounds[1]/2-r);
    }
    function groundY(e){
      var g=0;
      MAP.boxes.forEach(function(b){
        if(e.pos.x>b.x-b.w/2-0.2&&e.pos.x<b.x+b.w/2+0.2&&e.pos.z>b.z-b.d/2-0.2&&e.pos.z<b.z+b.d/2+0.2)
          if(e.pos.y>=b.h-0.6)g=Math.max(g,b.h);
      });
      return g;
    }

    /* ---------- entidades (você + 9 bots) ---------- */
    var grid=S.buildGrid(MAP);
    var BOT_NAMES=['Brisa','Faísca','Muralha','Névoa','Farol','Eco','Brasa','Vigia','Trovão'];
    function makeMesh(e){
      var g=new THREE.Group();
      var vest=new THREE.MeshStandardMaterial({color:e.team==='atk'?0xd96a2b:0x2b5fd9,roughness:0.8});
      var agent=new THREE.MeshStandardMaterial({color:new THREE.Color(e.cor),roughness:0.7});
      var skin=new THREE.MeshStandardMaterial({color:0xf2c79b,roughness:0.8});
      var pants=new THREE.MeshStandardMaterial({color:0x33415e,roughness:0.9});
      var torso=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.72,0.32),vest); torso.position.y=1.1;
      var stripe=new THREE.Mesh(new THREE.BoxGeometry(0.57,0.16,0.34),agent); stripe.position.y=1.28;
      var head=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.34,0.34),skin); head.position.y=1.66;
      var cap=new THREE.Mesh(new THREE.BoxGeometry(0.38,0.12,0.38),agent); cap.position.y=1.86;
      function limb(w,h,d,m,x,y){var pivot=new THREE.Group();pivot.position.set(x,y,0);
        var mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);mesh.position.y=-h/2;
        mesh.castShadow=true;pivot.add(mesh);g.add(pivot);return pivot;}
      e.limbs={legL:limb(0.2,0.74,0.24,pants,-0.15,0.76),legR:limb(0.2,0.74,0.24,pants,0.15,0.76),
        armL:limb(0.16,0.62,0.2,vest,-0.37,1.4),armR:limb(0.16,0.62,0.2,vest,0.37,1.4)};
      e.limbs.armR.rotation.x=-1.25; e.limbs.armL.rotation.x=-1.05; e.limbs.armL.rotation.z=0.5;
      var gun=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.1,0.55),
        new THREE.MeshStandardMaterial({color:0x22262d,roughness:0.5,metalness:0.4}));
      gun.position.set(0.3,1.32,-0.42); g.add(gun); e.gunMesh=gun;
      [torso,stripe,head,cap].forEach(function(m){m.castShadow=true;g.add(m);});
      // Nome sobre a cabeça (só aliados e inimigos visíveis ganham destaque no HUD)
      var c=document.createElement('canvas');c.width=256;c.height=56;
      var ctx=c.getContext('2d');ctx.font='800 34px system-ui';ctx.textAlign='center';
      ctx.shadowColor='#000';ctx.shadowBlur=6;ctx.fillStyle='#fff';ctx.fillText(e.nome,128,38);
      var sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false}));
      sp.scale.set(1.7,0.37,1); sp.position.y=2.25; g.add(sp); e.nameSprite=sp;
      scene.add(g); e.mesh=g;
    }
    function newEntity(nome,team,isPlayer,cor){
      var e={nome:nome,team:team,isPlayer:!!isPlayer,cor:cor,
        pos:new THREE.Vector3(0,0,24),vel:new THREE.Vector3(),yaw:0,pitch:0,
        hp:100,shield:0,alive:true,crouched:false,grounded:true,
        money:RULES.dinheiroInicial,primary:null,secondary:'classica',current:'classica',
        ammo:{},lastShot:0,shotCount:0,reloading:0,burstLeft:0,
        kills:0,deaths:0,assists:0,mvp:0,roundMvp:0,damagers:{},
        earnings:[],spottedUntil:0,lastSeen:null,hasBomb:false,
        bot:isPlayer?null:{role:'',goal:null,path:null,pathI:0,repath:0,target:null,
          reactAt:0,burst:0,pauseUntil:0,strafe:0,strafeDir:1,think:Math.random()*0.15,
          holdYaw:0,state:'idle',waitUntil:0,callAt:0}};
      makeMesh(e); return e;
    }
    function weaponOf(e){return WBY[e.current];}
    function refillAmmo(e){
      [e.primary,e.secondary].forEach(function(id){
        if(id)e.ammo[id]={pente:WBY[id].pente,reserva:WBY[id].reserva};});
    }
    function bestWeapon(e){return e.primary||e.secondary;}

    /* ---------- estado da partida ---------- */
    var G=null;
    var cfg={lado:'atk',dificuldade:'veterano',alvo:RULES.alvoPadrao,qualidade:settings.qualidade};
    function newMatch(){
      // limpa entidades anteriores
      if(G)G.entities.forEach(function(e){scene.remove(e.mesh);});
      var myTeam=cfg.lado==='aleatorio'?(Math.random()<0.5?'atk':'def'):cfg.lado;
      var entities=[],names=BOT_NAMES.slice(),cors=S.AGENTS.map(function(a){return a.cor;});
      var me=newEntity('Você',myTeam,true,'#43d9c0'); entities.push(me);
      for(var i=0;i<9;i++){
        var team=i<4?myTeam:(myTeam==='atk'?'def':'atk');
        entities.push(newEntity(names[i],team,false,cors[i%cors.length]));
      }
      G={entities:entities,me:me,myTeam:myTeam,diff:DIFF[cfg.dificuldade],
        phase:'lobby',phaseT:0,round:0,score:{atk:0,def:0},lossStreak:{atk:0,def:0},
        target:cfg.alvo,halfDone:false,bomb:{state:'none',carrier:null,x:0,z:0,site:null,fuse:0},
        drops:[],plan:null,info:{site:null,at:0},spectate:null,paused:false,
        roundEarnings:{},buySnapshot:null,startedAt:Date.now()};
      entities.forEach(function(e){e.mesh.visible=false;});
      return G;
    }
    function teamOf(t){return G.entities.filter(function(e){return e.team===t;});}
    function aliveOf(t){return teamOf(t).filter(function(e){return e.alive;});}
    function addMoney(e,amount,motivo){
      var before=e.money; e.money=S.capMoney(e.money+amount);
      if(motivo&&amount>0)e.earnings.push({motivo:motivo,valor:e.money-before});
      return e.money-before;
    }

    /* ---------- HUD ---------- */
    function feed(html,cls){
      var d=document.createElement('div'); d.className='bfb-feeditem '+(cls||'');
      d.innerHTML=html; var f=$('bfbFeed'); f.appendChild(d);
      while(f.children.length>6)f.removeChild(f.firstChild);
      setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},5200);
    }
    var bannerTimer=null;
    function banner(main,sub,ms){
      var b=$('bfbBanner'); b.innerHTML=main+(sub?'<small>'+sub+'</small>':'');
      b.style.opacity=1; clearTimeout(bannerTimer);
      bannerTimer=setTimeout(function(){b.style.opacity=0;},ms||2600);
    }
    var toastTimer=null;
    function toast(txt,ms){
      var t=$('bfbToast'); t.textContent=txt; t.style.opacity=1;
      clearTimeout(toastTimer); toastTimer=setTimeout(function(){t.style.opacity=0;},ms||3000);
    }
    function drawCross(){
      var c=settings.cross,svg=$('bfbCross');
      var lines=[[40,40-c.abertura-c.tamanho,40,40-c.abertura],[40,40+c.abertura,40,40+c.abertura+c.tamanho],
        [40-c.abertura-c.tamanho,40,40-c.abertura,40],[40+c.abertura,40,40+c.abertura+c.tamanho,40]];
      svg.innerHTML=lines.map(function(l){return '<line x1="'+l[0]+'" y1="'+l[1]+'" x2="'+l[2]+'" y2="'+l[3]+
        '" stroke="'+c.cor+'" stroke-width="'+c.espessura+'" stroke-linecap="round" style="filter:drop-shadow(0 0 1px #000)"/>';}).join('')+
        (c.ponto?'<circle cx="40" cy="40" r="1.8" fill="'+c.cor+'" style="filter:drop-shadow(0 0 1px #000)"/>':'');
    }
    function hud(){
      if(!G)return;
      var me=G.me,w=weaponOf(me);
      var phaseName={buy:'🛒 Compra',live:'▶ Round '+(G.round),planted:'💣 Bomba plantada',
        roundEnd:'Fim do round',matchEnd:'Fim da partida',lobby:'Lobby'}[G.phase]||G.phase;
      var timer=G.phase==='planted'?G.bomb.fuse:G.phaseT;
      $('bfbScore').innerHTML='<span class="bfb-atk">ATK '+G.score.atk+'</span> · '+fmtTime(timer)+
        ' · <span class="bfb-def">'+G.score.def+' DEF</span><small>'+phaseName+
        ' · primeiro a '+G.target+' · você é '+(me.team==='atk'?'atacante':'defensor')+
        (me.hasBomb?' · 💣 com você':'')+'</small>';
      $('bfbHp').innerHTML='❤ <b>'+Math.max(0,Math.ceil(me.hp))+'</b>'+
        (me.shield>0?' · 🛡 '+Math.ceil(me.shield):'')+'<br><small>$'+me.money+
        ' · '+aliveOf('atk').length+'x'+aliveOf('def').length+' vivos</small>'+
        '<div class="bfb-hpbar"><i style="width:'+clamp(me.hp,0,100)+'%"></i></div>';
      var am=me.ammo[me.current];
      $('bfbAmmo').innerHTML='<b>'+(w.pente?(am?am.pente:0):'∞')+'</b> / '+(w.pente?(am?am.reserva:0):'—')+
        '<br><small>'+w.nome+(me.reloading?' · recarregando…':'')+'</small>';
      $('bfbShopBtn').style.display=(G.phase==='buy')?'block':'none';
    }
    function drawMapCanvas(cv,showNames){
      var g=cv.getContext('2d'),W=cv.width,H=cv.height;
      var sx=function(x){return (x+MAP.bounds[0]/2)/MAP.bounds[0]*W;};
      var sz=function(z){return (z+MAP.bounds[1]/2)/MAP.bounds[1]*H;};
      g.fillStyle='#16233a';g.fillRect(0,0,W,H);
      ['A','B'].forEach(function(k){var p=MAP.sites[k].plantar;
        g.fillStyle=k==='A'?'rgba(255,140,66,.35)':'rgba(66,182,255,.35)';
        g.fillRect(sx(p.x1),sz(p.z1),sx(p.x2)-sx(p.x1),sz(p.z2)-sz(p.z1));});
      MAP.boxes.forEach(function(b){
        g.fillStyle=b.h>2?'#8fa3bf':b.mat==='madeira'?'#a97c50':'#5f718c';
        g.fillRect(sx(b.x-b.w/2),sz(b.z-b.d/2),Math.max(1.5,sx(b.x+b.w/2)-sx(b.x-b.w/2)),
          Math.max(1.5,sz(b.z+b.d/2)-sz(b.z-b.d/2)));});
      g.font='900 15px system-ui';g.textAlign='center';
      g.fillStyle='#ffb37a';g.fillText('A',sx(MAP.sites.A.centro[0]),sz(MAP.sites.A.centro[1])+5);
      g.fillStyle='#8fd0ff';g.fillText('B',sx(MAP.sites.B.centro[0]),sz(MAP.sites.B.centro[1])+5);
      if(showNames){g.font='700 8.5px system-ui';g.fillStyle='rgba(238,242,251,.85)';
        MAP.areas.forEach(function(a){if(a.nome.indexOf('Local')===0)return;
          g.fillText(a.nome,sx(a.x),sz(a.z));});}
      if(!G||G.phase==='lobby')return;
      var now=performance.now();
      G.entities.forEach(function(e){
        if(!e.alive)return;
        var ally=e.team===G.me.team;
        if(!ally&&now>e.spottedUntil)return; // inimigo só com informação da equipe
        g.beginPath();g.arc(sx(e.pos.x),sz(e.pos.z),e.isPlayer?4:3,0,7);
        g.fillStyle=e.isPlayer?'#fff':ally?'#43d9c0':'#ff6a4d';g.fill();
        if(e.isPlayer){g.strokeStyle='#43d9c0';g.lineWidth=2;
          g.beginPath();g.moveTo(sx(e.pos.x),sz(e.pos.z));
          g.lineTo(sx(e.pos.x-Math.sin(e.yaw)*4),sz(e.pos.z-Math.cos(e.yaw)*4));g.stroke();}
        if(e.hasBomb){g.font='11px system-ui';g.fillText('💣',sx(e.pos.x),sz(e.pos.z)-6);}
      });
      if(G.bomb.state==='planted'||G.bomb.state==='dropped'){
        g.font='13px system-ui';g.fillText('💣',sx(G.bomb.x),sz(G.bomb.z)+4);
      }
    }

    /* ---------- lobby ---------- */
    function showLobby(){
      G.phase='lobby';
      var p=$('bfbPanel'); p.style.display='flex';
      function seg(id,opts,val){return '<div class="bfb-seg" id="'+id+'">'+opts.map(function(o){
        return '<button data-v="'+o[0]+'" class="'+(o[0]===val?'on':'')+'">'+o[1]+'</button>';}).join('')+'</div>';}
      p.innerHTML='<div class="bfb-wrap"><h2>💣 BlocoFogo — Bomba 5x5</h2>'+
      '<p>Você + 4 bots aliados contra 5 bots no <b>Porto de Blocos</b>: plante (ou desarme) a bomba nos locais A/B. '+
      'Primeiro a 13 com troca de lados na metade — ou versão curta para testar.</p>'+
      '<div class="bfb-lobbygrid"><div>'+
      '<label>Seu lado</label>'+seg('lbLado',[['atk','⚔️ Atacante'],['def','🛡️ Defensor'],['aleatorio','🎲 Aleatório']],cfg.lado)+
      '<label>Dificuldade dos bots</label>'+seg('lbDif',[['recruta','Recruta'],['veterano','Veterano'],['elite','Elite']],cfg.dificuldade)+
      '<label>Duração</label>'+seg('lbAlvo',[['13','Primeiro a 13'],['5','Curta: primeiro a 5']],String(cfg.alvo))+
      '<label>Qualidade</label>'+seg('lbQ',[['baixa','Baixa'],['media','Média'],['alta','Alta']],cfg.qualidade)+
      '<label>Mapa</label>'+seg('lbMapa',[['porto','Porto de Blocos']],'porto')+
      '<p class="bfb-help">WASD mover · Shift devagar/silencioso · Ctrl agachar · Espaço pular · mouse mira (clique captura, Esc pausa)<br>'+
      'B loja na compra · 1/2/3 armas · R recarrega · <b>E segura</b> planta/desarma · <b>G</b> dropa arma p/ aliado · Tab placar</p>'+
      '<button class="bfb-btn bfb-btn-primary bfb-big" id="lbStart">▶ Jogar</button>'+
      '</div><div><canvas id="lbPlanta" width="340" height="266" class="bfb-planta"></canvas>'+
      '<p class="bfb-help">Planta do Porto de Blocos: A/B ao norte, meio disputável, fundo = rotação.</p></div></div></div>';
      drawMapCanvas(p.querySelector('#lbPlanta'),true);
      function bind(id,fn){p.querySelectorAll('#'+id+' button').forEach(function(b){
        b.onclick=function(){p.querySelectorAll('#'+id+' button').forEach(function(x){x.classList.remove('on');});
          b.classList.add('on');fn(b.dataset.v);};});}
      bind('lbLado',function(v){cfg.lado=v;});
      bind('lbDif',function(v){cfg.dificuldade=v;});
      bind('lbAlvo',function(v){cfg.alvo=+v;});
      bind('lbQ',function(v){cfg.qualidade=v;settings.qualidade=v;
        try{var s=JSON.parse(localStorage.getItem('bfcomp-settings-v1')||'{}');
          s.qualidade=v;localStorage.setItem('bfcomp-settings-v1',JSON.stringify(s));}catch(e){}
        toast('Qualidade vale ao reabrir o modo.');});
      p.querySelector('#lbStart').onclick=function(){
        audio(); if(AC&&AC.state==='suspended')AC.resume();
        newMatch(); p.style.display='none'; startRound(true);
      };
      hud();
    }

    /* ---------- loja / economia ---------- */
    function slotOf(w){return w.tipo==='pistola'?'secondary':w.tipo==='faca'?'knife':'primary';}
    function buyItem(e,id){
      if(id.indexOf('escudo')===0){
        var sh=S.SHIELDS.filter(function(s){return s.id===id;})[0];
        if(!sh||e.shield>=sh.valor||e.money<sh.preco)return false;
        e.money-=sh.preco; e.shield=sh.valor; return true;
      }
      var w=WBY[id]; if(!w||w.preco===0||e.money<w.preco)return false;
      var slot=slotOf(w);
      if(e[slot]===id)return false;
      e.money-=w.preco; e[slot]=id;
      e.ammo[id]={pente:w.pente,reserva:w.reserva};
      if(slot==='primary'||e.current==='classica')e.current=id;
      return true;
    }
    function botBuy(e){
      var m=e.money;
      // Eco quando pobre; força no meio; compra completa quando rico.
      if(m>=4500){ buyItem(e,Math.random()<0.18?'sentenca':'martelo'); buyItem(e,'escudo-pesado'); }
      else if(m>=3100){ buyItem(e,'padrao'); buyItem(e,'escudo-pesado'); }
      else if(m>=2100&&!e.primary){ buyItem(e,'padrao'); if(e.money>=400)buyItem(e,'escudo-leve'); }
      else if(m>=1600){ if(!e.primary)buyItem(e,'vespeiro'); buyItem(e,'escudo-leve'); }
      else if(m>=1100&&Math.random()<0.6){ if(!e.primary)buyItem(e,'zumbido'); }
      else if(m>=700&&Math.random()<0.5){ buyItem(e,'trovao'); }
      else if(m>=400&&Math.random()<0.4){ buyItem(e,'vespa'); }
      if(e.shield===0&&e.money>=1000&&e.primary)buyItem(e,'escudo-pesado');
      else if(e.shield===0&&e.money>=400&&e.primary&&Math.random()<0.7)buyItem(e,'escudo-leve');
      e.current=bestWeapon(e);
    }
    function botDropForAlly(){
      // Bot rico dropa fuzil para o aliado mais pobre (inclusive você).
      ['atk','def'].forEach(function(t){
        var rich=teamOf(t).filter(function(e){return !e.isPlayer&&e.money>=5200;})[0];
        if(!rich)return;
        var poor=teamOf(t).filter(function(e){return e!==rich&&!e.primary&&e.money<2100;})
          .sort(function(a,b){return a.money-b.money;})[0];
        if(!poor)return;
        if(buyItem(rich,'padrao')){ var dr=dropWeapon(rich,'padrao');
          if(dr){dr.x=poor.pos.x;dr.z=poor.pos.z;dr.mesh.position.set(poor.pos.x,0,poor.pos.z);}
          feed('🎁 <b>'+rich.nome+'</b> dropou um Padrão para <b>'+poor.nome+'</b>','ally'); }
      });
    }
    function dropWeapon(e,id){
      id=id||e.current;
      if(id==='faca'||!id)return null;
      var slot=slotOf(WBY[id]);
      if(e[slot]!==id)return null;
      e[slot]=slot==='secondary'?'classica':null;
      if(slot==='secondary'&&id!=='classica')e.ammo.classica={pente:12,reserva:48};
      if(e.current===id)e.current=bestWeapon(e);
      var mesh=new THREE.Group();
      var body=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.12,0.7),
        new THREE.MeshStandardMaterial({color:0x2b2f36,roughness:0.5,metalness:0.4}));
      body.position.y=0.12; mesh.add(body);
      mesh.position.set(e.pos.x-Math.sin(e.yaw)*0.7,0,e.pos.z-Math.cos(e.yaw)*0.7);
      mesh.rotation.y=e.yaw; scene.add(mesh);
      var drop={id:id,ammo:e.ammo[id]||{pente:WBY[id].pente,reserva:WBY[id].reserva},
        x:mesh.position.x,z:mesh.position.z,mesh:mesh};
      G.drops.push(drop); return drop;
    }
    function pickupDrop(e,drop){
      var slot=slotOf(WBY[drop.id]);
      if(e[slot]&&e[slot]!=='classica')dropWeapon(e,e[slot]);
      e[slot]=drop.id; e.ammo[drop.id]=drop.ammo; e.current=drop.id;
      scene.remove(drop.mesh);
      G.drops.splice(G.drops.indexOf(drop),1);
      if(e.isPlayer)toast('Pegou: '+WBY[drop.id].nome);
    }
    function showShop(){
      var me=G.me,p=$('bfbPanel'); p.style.display='flex';
      var cats=[['pistola','Pistolas'],['smg','SMGs'],['escopeta','Escopeta'],
        ['fuzil','Fuzis'],['sniper','Snipers'],['metralhadora','Metralhadora']];
      var html='<div class="bfb-wrap"><h2>🛒 Loja — round '+G.round+
        ' <span class="bfb-money">$'+me.money+'</span></h2>'+
        '<p>Compra em <b id="shopTimer">'+fmtTime(G.phaseT)+'</b> · jogadores parados, sem dano. '+
        'Vitória $'+ECO.vitoria+' · derrota $'+ECO.derrota.join('→')+' · eliminação $'+ECO.eliminacao+'</p>';
      cats.forEach(function(cat){
        html+='<h3>'+cat[1]+'</h3><div class="bfb-grid">'+S.WEAPONS.filter(function(w){
          return w.tipo===cat[0]&&w.preco>0;}).map(function(w){
          var owned=me[slotOf(w)]===w.id;
          return '<button class="bfb-card'+(owned?' owned':'')+'" data-buy="'+w.id+'" '+
            (owned||me.money<w.preco?'disabled':'')+'><b>'+w.nome+'</b><small>$'+w.preco+
            ' · dano '+w.dano+(w.projeteis?'×'+w.projeteis:'')+' · pente '+w.pente+
            (owned?' · sua':'')+'</small></button>';}).join('')+'</div>';
      });
      html+='<h3>Escudos</h3><div class="bfb-grid">'+S.SHIELDS.map(function(sh){
        var owned=me.shield>=sh.valor;
        return '<button class="bfb-card'+(owned?' owned':'')+'" data-buy="'+sh.id+'" '+
          (owned||me.money<sh.preco?'disabled':'')+'><b>'+sh.nome+'</b><small>$'+sh.preco+
          ' · +'+sh.valor+' de escudo'+(owned?' · seu':'')+'</small></button>';}).join('')+'</div>'+
        '<div class="bfb-row"><button class="bfb-btn bfb-btn-primary bfb-big" id="shopReady">▶ Pronto — começar round</button>'+
        '<button class="bfb-btn" id="shopRefund">↩ Reembolsar compras do round</button></div>'+
        '<p class="bfb-help">G dropa sua arma para um aliado · quem sobrevive mantém arma e escudo · teto $'+ECO.teto+'</p></div>';
      p.innerHTML=html;
      p.querySelectorAll('[data-buy]').forEach(function(b){
        b.onclick=function(){ audio();
          if(buyItem(me,b.dataset.buy)){toneS(880,660,0.08,0.15);showShop();hud();}
        };});
      p.querySelector('#shopReady').onclick=function(){beginLive(true);};
      p.querySelector('#shopRefund').onclick=function(){
        if(!G.buySnapshot)return;
        me.money=G.buySnapshot.money; me.primary=G.buySnapshot.primary;
        me.secondary=G.buySnapshot.secondary; me.shield=G.buySnapshot.shield;
        me.current=bestWeapon(me); refillAmmo(me); showShop(); hud();
      };
    }

    /* ---------- posições táticas (espelhadas A/B) ---------- */
    function mx(site,x){return site==='A'?x:-x;}
    var POS={
      siteHold:function(s){return [[mx(s,-31),-14.5],[mx(s,-23),-24],[mx(s,-30),-23],[mx(s,-21.5),-15.5]];},
      siteEntry:function(s){return [mx(s,-25),-6];},
      connector:function(s){return [mx(s,-9),-12];},
      main:function(s){return [mx(s,-26),2];},
      defSite:function(s){return [[mx(s,-27),-15],[mx(s,-16.5),-16]];}, // local + conector
      defMid:[0,-13.5], atkMid:[0,6], midPush:[0,-6]
    };
    function assignRoles(){
      var atk=teamOf('atk'),def=teamOf('def');
      var site=Math.random()<0.5?'A':'B', other=site==='A'?'B':'A';
      var style=pick(['exec','exec','split','fake']);
      G.plan={site:site,other:other,style:style};
      G.info={site:null,at:0};
      // Atacantes: entrada x2, cobertura, meio, pressão falsa
      var atkBots=atk.filter(function(e){return !e.isPlayer;});
      var roles;
      if(style==='exec')roles=['entrada','entrada','cobertura','meio','falsa'];
      else if(style==='split')roles=['entrada','conector','conector','meio','falsa'];
      else roles=['entrada','cobertura','falsa','falsa','meio'];
      var ri=0;
      atk.forEach(function(e){
        var role=e.isPlayer?roles[4]:roles[ri<4?ri++:3]; // jogador livre, sugestão = última
        if(e.isPlayer)G.plan.playerRole=role;
        if(e.bot){e.bot.role=role;e.bot.state='exec';e.bot.waitUntil=0;}
      });
      // Portador da bomba: às vezes você, senão um bot de entrada/cobertura
      var carrier=null;
      var meAtk=atk.filter(function(e){return e.isPlayer;})[0];
      if(meAtk&&Math.random()<0.4)carrier=meAtk;
      else carrier=atkBots.filter(function(e){return e.bot.role==='entrada'||e.bot.role==='cobertura';})[0]||atkBots[0];
      G.entities.forEach(function(e){e.hasBomb=(e===carrier);});
      G.bomb={state:'carried',carrier:carrier,x:carrier.pos.x,z:carrier.pos.z,site:null,fuse:0,
        plantProgress:0,defuseProgress:0,actor:null};
      // Defensores: 2A / 2B / meio
      var defRoles=['A','A','B','B','meio'],di=0;
      def.forEach(function(e){
        var role=e.isPlayer?'meio':defRoles[di<4?di++:4];
        if(e.isPlayer)G.plan.playerRole=role;
        if(e.bot){e.bot.role=role;e.bot.state='hold';e.bot.waitUntil=0;
          e.bot.holdPos=role==='meio'?POS.defMid:POS.defSite(role)[defRoles.slice(0,di).filter(function(r){return r===role;}).length-1]||POS.defSite(role)[0];}
      });
      if(G.me.team==='atk')
        feed('📋 Plano: <b>'+({exec:'executar '+site,split:'split '+site+' (principal + conector)',fake:'pressão falsa '+other+', depois '+site}[style])+
          '</b> · sua sugestão: '+G.plan.playerRole+(G.me.hasBomb?' · 💣 você carrega a bomba':'') ,'ally');
      else feed('📋 Defesa: 2A / 2B / meio · sua sugestão: '+(G.plan.playerRole==='meio'?'segurar o meio':'local '+G.plan.playerRole),'ally');
    }
    function botGoal(e){
      var b=e.bot,plan=G.plan;
      if(G.bomb.state==='planted'){
        if(e.team==='atk'){ // segura o local plantado
          var holds=POS.siteHold(G.bomb.site);
          return holds[G.entities.indexOf(e)%holds.length];
        }
        // Retomada agrupada: junta no conector, depois entra junto
        var staging=POS.connector(G.bomb.site);
        var near=aliveOf('def').filter(function(d){
          return Math.hypot(d.pos.x-staging[0],d.pos.z-staging[1])<9;}).length;
        var dBomb=Math.hypot(e.pos.x-G.bomb.x,e.pos.z-G.bomb.z);
        if(b.role==='desarmador'||dBomb<3)return [G.bomb.x,G.bomb.z];
        if(near>=2||G.bomb.fuse<11||aliveOf('def').length===1)
          return [G.bomb.x+rand(-4,4),G.bomb.z+rand(-4,4)];
        return staging;
      }
      if(e.team==='atk'){
        if(G.bomb.state==='dropped'&&b.role==='pegarBomba')return [G.bomb.x,G.bomb.z];
        var s=plan.site,o=plan.other,elapsed=RULES.round-G.phaseT;
        var near=function(pt,d){return Math.hypot(e.pos.x-pt[0],e.pos.z-pt[1])<d;};
        if(e.hasBomb)return MAP.sites[s].centro;
        switch(b.role){
          case 'entrada': return near(POS.siteEntry(s),4)?MAP.sites[s].centro:POS.siteEntry(s);
          case 'cobertura': return elapsed>22?POS.siteHold(s)[1]:POS.main(s);
          case 'conector': return near(POS.connector(s),4)?MAP.sites[s].centro:POS.connector(s);
          case 'meio': return elapsed>26?POS.connector(s):(plan.style==='split'?POS.midPush:POS.atkMid);
          case 'falsa': return (elapsed>34||aliveOf('atk').length<=3)?POS.siteEntry(s):POS.main(o);
          default: return POS.main(s);
        }
      }
      // Defensor: posição do papel, rotação com informação
      if(G.info.site&&b.state==='rotate')return POS.connector(G.info.site);
      return b.holdPos||POS.defMid;
    }

    /* ---------- fluxo de round / partida ---------- */
    function resetPositions(){
      ['atk','def'].forEach(function(t){
        teamOf(t).forEach(function(e,i){
          var sp=MAP.spawns[t][i%5];
          e.pos.set(sp[0],0,sp[1]); e.vel.set(0,0,0);
          e.yaw=sp[2]; e.pitch=0; e.hp=100; e.alive=true; e.crouched=false;
          e.reloading=0; e.damagers={}; e.earnings=[]; e.roundMvp=0; e.spottedUntil=0;
          e.mesh.visible=!e.isPlayer; e.mesh.rotation.set(0,0,0);
          if(e.bot){e.bot.path=null;e.bot.target=null;e.bot.state='idle';}
          refillAmmo(e); e.current=bestWeapon(e);
        });
      });
      G.drops.forEach(function(d){scene.remove(d.mesh);}); G.drops=[];
      bombMesh.visible=false;
    }
    function startRound(first){
      G.round++;
      resetPositions();
      assignRoles();
      G.phase='buy'; G.phaseT=RULES.compra; G.paused=false; G.spectate=null;
      G.buySnapshot={money:G.me.money,primary:G.me.primary,secondary:G.me.secondary,shield:G.me.shield};
      G.entities.forEach(function(e){if(e.bot)botBuy(e);});
      botDropForAlly();
      banner('Round '+G.round+' — compra','ATK '+G.score.atk+' x '+G.score.def+' DEF · primeiro a '+G.target,2200);
      if(document.pointerLockElement)document.exitPointerLock();
      showShop(); hud();
    }
    function beginLive(fromClick){
      if(G.phase!=='buy')return;
      $('bfbPanel').style.display='none';
      G.phase='live'; G.phaseT=RULES.round;
      G.entities.forEach(function(e){if(e.bot){e.bot.state=e.team==='def'?'hold':'exec';}});
      banner('▶ Round '+G.round+' valendo!',G.me.team==='atk'?'Plante a bomba em A ou B':'Defenda A e B',1800);
      toneS(660,990,0.18,0.25);
      if(!touchMode&&fromClick)renderer.domElement.requestPointerLock();
      else if(!touchMode&&!locked)toast('Clique na tela para capturar o mouse e mirar');
      hud();
    }
    function endRound(winner,reason){
      if(G.phase==='roundEnd'||G.phase==='matchEnd')return;
      var planted=G.bomb.state==='planted'||G.bomb.plantedThisRound;
      G.score[winner]++;
      // Economia do fim do round
      G.entities.forEach(function(e){
        if(e.team===winner)addMoney(e,ECO.vitoria,'vitória');
        else{
          addMoney(e,S.lossBonus(G.lossStreak[e.team]+1),'derrota');
          if(e.team==='atk'&&planted)addMoney(e,ECO.plantarPerderEquipe,'plantou e perdeu');
        }
        if(!e.alive){e.primary=null;e.shield=0;e.secondary='classica';e.current='classica';}
      });
      G.lossStreak[winner]=0; G.lossStreak[winner==='atk'?'def':'atk']++;
      // MVP do round
      var mvp=G.entities.slice().sort(function(a,b){return b.roundMvp-a.roundMvp;})[0];
      var iWon=G.me.team===winner;
      banner((iWon?'🏆 Round seu!':'Round do adversário'),
        reason+' · ATK '+G.score.atk+' x '+G.score.def+' DEF · MVP: '+mvp.nome,3400);
      toneS(iWon?523:330,iWon?784:220,0.35,0.3);
      feed((winner==='atk'?'⚔️':'🛡️')+' <b>'+(winner==='atk'?'Atacantes':'Defensores')+'</b> vencem — '+reason+
        ' · MVP do round: <b>'+mvp.nome+'</b>','sys');
      showSummary(winner,reason,mvp);
      var half=G.target-1;
      if(G.score.atk>=G.target||G.score.def>=G.target){
        G.phase='matchEnd'; G.phaseT=0;
        setTimeout(function(){if(G&&G.phase==='matchEnd')showFinal();},RULES.fimRound*1000);
      }else{
        G.phase='roundEnd'; G.phaseT=RULES.fimRound;
        G.pendingHalf=(!G.halfDone&&G.round>=half);
      }
      hud();
    }
    function doHalftime(){
      G.halfDone=true;
      G.entities.forEach(function(e){
        e.team=e.team==='atk'?'def':'atk';
        e.money=RULES.dinheiroInicial; e.primary=null; e.secondary='classica';
        e.shield=0; e.current='classica';
        scene.remove(e.mesh); makeMesh(e); // colete da nova cor
      });
      G.lossStreak={atk:0,def:0};
      banner('🔄 Troca de lados!','Você agora é '+(G.me.team==='atk'?'atacante':'defensor')+
        ' · economia zerada ($'+RULES.dinheiroInicial+')',3600);
      feed('🔄 <b>Troca de lados</b> — ATK '+G.score.atk+' x '+G.score.def+' DEF','sys');
    }
    function earningsHtml(e){
      if(!e.earnings.length)return '—';
      var tot={};
      e.earnings.forEach(function(x){tot[x.motivo]=(tot[x.motivo]||0)+x.valor;});
      return Object.keys(tot).map(function(k){return k+' +$'+tot[k];}).join(' · ');
    }
    function scoreTable(){
      var rows=G.entities.slice().sort(function(a,b){
        return (b.kills*2+b.assists+b.mvp)-(a.kills*2+a.assists+a.mvp);});
      var mvp=rows[0];
      return '<table class="bfb-table"><tr><th>Jogador</th><th>Lado</th><th>K</th><th>D</th><th>A</th><th>$</th></tr>'+
        rows.map(function(e){return '<tr class="'+(e.isPlayer?'me':'')+'"><td>'+e.nome+
          (e===mvp?' ⭐':'')+'</td><td>'+(e.team==='atk'?'ATK':'DEF')+'</td><td>'+e.kills+
          '</td><td>'+e.deaths+'</td><td>'+e.assists+'</td><td>'+e.money+'</td></tr>';}).join('')+'</table>';
    }
    function showSummary(winner,reason,mvp){
      var p=$('bfbPanel'); p.style.display='flex';
      p.innerHTML='<div class="bfb-wrap"><h2>'+(G.me.team===winner?'🏆 Round vencido':'Round perdido')+
        ' — ATK '+G.score.atk+' x '+G.score.def+' DEF</h2><p>'+reason+' · MVP do round: <b>'+mvp.nome+'</b></p>'+
        '<p>💰 Seus ganhos: <b>'+earningsHtml(G.me)+'</b> · saldo $'+G.me.money+'</p>'+
        scoreTable()+'<p class="bfb-help">Próxima compra em instantes… (Tab mostra o placar durante o round)</p></div>';
      if(document.pointerLockElement)document.exitPointerLock();
    }
    function showFinal(){
      var winner=G.score.atk>G.score.def?'atk':'def';
      var rows=G.entities.slice().sort(function(a,b){return b.mvp-a.mvp;});
      var p=$('bfbPanel'); p.style.display='flex';
      if(document.pointerLockElement)document.exitPointerLock();
      p.innerHTML='<div class="bfb-wrap"><h2>'+(G.me.team===winner?'🏆 VITÓRIA!':'Derrota')+
        ' — ATK '+G.score.atk+' x '+G.score.def+' DEF</h2>'+
        '<p>⭐ MVP da partida: <b>'+rows[0].nome+'</b> · seus números: '+G.me.kills+' eliminações, '+
        G.me.deaths+' mortes, '+G.me.assists+' assistências</p>'+scoreTable()+
        '<div class="bfb-row"><button class="bfb-btn bfb-btn-primary bfb-big" id="finAgain">↻ Jogar de novo</button>'+
        '<button class="bfb-btn" id="finLobby">Lobby</button></div></div>';
      p.querySelector('#finAgain').onclick=function(){newMatch();p.style.display='none';startRound(true);};
      p.querySelector('#finLobby').onclick=function(){newMatch();showLobby();};
      hud();
    }

    /* ---------- dano, eliminação, informação ---------- */
    var tracers=[],particles=[];
    function tracer(from,to,color){
      var geo=new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(from.x,from.y,from.z),new THREE.Vector3(to.x,to.y,to.z)]);
      var l=new THREE.Line(geo,new THREE.LineBasicMaterial({color:color||0xffd98a,transparent:true,opacity:0.85}));
      scene.add(l); tracers.push({l:l,until:performance.now()+70});
    }
    function puff(x,y,z,color,n,spread,up){
      for(var i=0;i<(n||8);i++){
        var m=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.07,0.07),
          new THREE.MeshBasicMaterial({color:color}));
        m.position.set(x,y,z); scene.add(m);
        particles.push({m:m,vx:rand(-spread,spread),vy:rand(0.5,up||2.5),vz:rand(-spread,spread),
          until:performance.now()+rand(350,800)});
      }
    }
    function makeNoise(x,z,radius,team){
      // Tiro/passos: defensores ouvem e rotacionam com informação (não é wallhack).
      G.entities.forEach(function(e){
        if(!e.bot||!e.alive||e.team===team)return;
        var d=Math.hypot(e.pos.x-x,e.pos.z-z);
        if(d>radius)return;
        if(e.team==='def'){
          var site=x<-8?'A':x>8?'B':null;
          if(site&&G.phase==='live')defRotate(site,e);
        }else if(e.bot.state==='exec'&&d<16){
          e.bot.investigate=[x,z]; e.bot.investigateUntil=performance.now()+4000;
        }
      });
    }
    function defRotate(site,hearer){
      if(G.info.site===site&&performance.now()-G.info.at<6000)return;
      G.info={site:site,at:performance.now()};
      var defs=aliveOf('def').filter(function(e){return e.bot;});
      defs.forEach(function(e){
        if(e.bot.role==='meio'){e.bot.state='rotate';}
        else if(e.bot.role!==site){
          // um do local oposto rotaciona; o outro segura (até plantar)
          var others=defs.filter(function(d){return d.bot.role===e.bot.role;});
          if(others[0]===e)e.bot.state='rotate';
        }
      });
      if(G.me.team==='def')feed('📻 Informação: contato no <b>'+site+'</b> — meio e um do outro local rotacionando','ally');
    }
    function applyDamage(victim,amount,attacker,region){
      if(!victim.alive||G.phase==='buy'||G.phase==='roundEnd'||G.phase==='matchEnd')return;
      var res=S.shieldAbsorb(amount,victim.shield);
      victim.shield=res.escudoRestante; victim.hp-=res.danoVida;
      if(attacker&&attacker!==victim)
        victim.damagers[attacker.nome]=(victim.damagers[attacker.nome]||0)+amount;
      puff(victim.pos.x,victim.pos.y+1.1,victim.pos.z,0xff5544,5,1.2,2);
      if(victim.isPlayer){
        $('bfbHurt').style.opacity=0.9;
        setTimeout(function(){$('bfbHurt').style.opacity=0;},180);
        toneS(160,70,0.15,0.35);
      }
      if(victim.bot&&attacker){victim.bot.lastAttacker=attacker;
        victim.bot.investigate=[attacker.pos.x,attacker.pos.z];
        victim.bot.investigateUntil=performance.now()+3500;}
      if(victim.hp<=0)kill(victim,attacker,region);
      hud();
    }
    function kill(victim,attacker,region){
      victim.alive=false; victim.hp=0; victim.deaths++;
      victim.mesh.visible=true; victim.mesh.rotation.x=-Math.PI/2; victim.mesh.position.y=0.25;
      if(victim.primary)dropWeapon(victim,victim.primary);
      if(victim.hasBomb){
        victim.hasBomb=false;
        G.bomb.state='dropped'; G.bomb.carrier=null;
        G.bomb.x=victim.pos.x; G.bomb.z=victim.pos.z;
        bombMesh.position.set(G.bomb.x,0,G.bomb.z); bombMesh.visible=true;
        feed('💣 Bomba caiu em <b>'+areaName(G.bomb.x,G.bomb.z)+'</b>','sys');
        var atkBots=aliveOf('atk').filter(function(e){return e.bot;});
        if(atkBots.length){
          atkBots.sort(function(a,b){return Math.hypot(a.pos.x-G.bomb.x,a.pos.z-G.bomb.z)-
            Math.hypot(b.pos.x-G.bomb.x,b.pos.z-G.bomb.z);});
          if(!G.me.hasBomb&&!(G.me.team==='atk'&&Math.hypot(G.me.pos.x-G.bomb.x,G.me.pos.z-G.bomb.z)<10))
            atkBots[0].bot.role='pegarBomba';
        }
      }
      if(attacker&&attacker!==victim){
        attacker.kills++; attacker.roundMvp+=2; attacker.mvp+=2;
        addMoney(attacker,ECO.eliminacao,'eliminação');
        Object.keys(victim.damagers).forEach(function(nome){
          if(nome!==attacker.nome&&victim.damagers[nome]>=40){
            var a=G.entities.filter(function(e){return e.nome===nome;})[0];
            if(a){a.assists++;a.roundMvp+=1;a.mvp+=1;}
          }});
        feed('<b class="'+(attacker.team==='atk'?'bfb-atk':'bfb-def')+'">'+attacker.nome+'</b> '+
          (region==='cabeca'?'💥 ':'')+'▸ <b class="'+(victim.team==='atk'?'bfb-atk':'bfb-def')+'">'+
          victim.nome+'</b> <small>'+WBY[attacker.current].nome+'</small>',
          attacker.team===G.me.team?'ally':'enemy');
        if(attacker.isPlayer){hitmark(region==='cabeca');}
        // Morte de defensor = informação para rotação
        if(victim.team==='def'&&G.phase==='live')
          defRotate(victim.pos.x<0?'A':'B',victim);
      }
      if(victim.isPlayer){
        banner('☠️ Você caiu','Assistindo um aliado — clique/Espaço troca de câmera',2600);
        G.spectate=aliveOf(G.me.team)[0]||null;
      }
      checkElimination();
      hud();
    }
    function areaName(x,z){
      var best=null,bd=1e9;
      MAP.areas.forEach(function(a){var d=Math.hypot(a.x-x,a.z-z);if(d<bd){bd=d;best=a.nome;}});
      return best;
    }
    function checkElimination(){
      if(G.phase!=='live'&&G.phase!=='planted')return;
      var atk=aliveOf('atk').length,def=aliveOf('def').length;
      if(def===0)endRound('atk','defensores eliminados');
      else if(atk===0&&G.bomb.state!=='planted')endRound('def','atacantes eliminados');
      // com bomba plantada, round segue até desarmar/explodir mesmo sem atacantes
    }
    function hitmark(head){
      var h=$('bfbHitmark'); h.style.opacity=1;
      h.style.filter=head?'drop-shadow(0 0 4px #ff6a4d)':'none';
      setTimeout(function(){h.style.opacity=0;},160);
    }

    /* ---------- tiro (jogador e bots, mesmas regras) ---------- */
    function shoot(e,yaw,pitch){
      var w=weaponOf(e),now=performance.now();
      if(!e.alive||(G.phase!=='live'&&G.phase!=='planted'))return;
      if(now-e.lastShot<1000/Math.max(0.1,w.cadencia))return;
      if(e.reloading)return;
      var am=e.ammo[e.current];
      if(w.pente){ if(!am||am.pente<=0){ if(e.isPlayer){noiseS(0.05,3000,0.15,'highpass');} reload(e); return; }
        am.pente--; }
      e.lastShot=now;
      var origin=eyeOf(e);
      var speed=Math.hypot(e.vel.x,e.vel.z);
      var pellets=w.projeteis||1;
      for(var p=0;p<pellets;p++){
        var sp=S.spread(w,speed,!e.grounded,e.crouched,e.isPlayer&&ads);
        var err=e.bot?G.diff.erro*(e.bot.target&&performance.now()<e.bot.reactAt?2.2:1):0;
        var y=yaw+(Math.random()*2-1)*(sp+err), pp=clamp(pitch+(Math.random()*2-1)*(sp+err),-1.45,1.45);
        var dir={x:-Math.sin(y)*Math.cos(pp),y:Math.sin(pp),z:-Math.cos(y)*Math.cos(pp)};
        var maxRange=w.tipo==='faca'?2.2:90;
        // inimigo mais próximo atingido
        var bestT=Infinity,bestE=null,bestRegion=null;
        G.entities.forEach(function(t){
          if(!t.alive||t.team===e.team)return;
          var s=t.crouched?0.78:1;
          var spheres=[['cabeca',1.52*s,0.30],['corpo',0.95*s,0.45],['perna',0.35*s,0.38]];
          spheres.forEach(function(sp2){
            var tt=raySphere(origin,dir,{x:t.pos.x,y:t.pos.y+sp2[1],z:t.pos.z},sp2[2]);
            if(tt<bestT&&tt<maxRange){bestT=tt;bestE=t;bestRegion=sp2[0];}
          });
        });
        var boxHits=[];
        MAP.boxes.forEach(function(b){var t=rayBox(origin,dir,b);if(t<maxRange)boxHits.push({t:t,box:b});});
        boxHits.sort(function(a,b){return a.t-b.t;});
        var factor=1,blocked=Infinity;
        for(var hi=0;hi<boxHits.length;hi++){
          if(boxHits[hi].t>=bestT)break;
          if(boxHits[hi].box.mat==='madeira'&&w.penetracao>0)factor*=w.penetracao;
          else{blocked=boxHits[hi].t;break;}
        }
        var groundT=dir.y<-1e-6?-origin.y/dir.y:Infinity;
        var endT=Math.min(bestT<blocked?bestT:Infinity,blocked,groundT,maxRange);
        var end={x:origin.x+dir.x*endT,y:Math.max(0,origin.y+dir.y*endT),z:origin.z+dir.z*endT};
        tracer({x:origin.x+Math.cos(yaw)*0.18,y:origin.y-0.12,z:origin.z-Math.sin(yaw)*0.18},end,
          e.team==='atk'?0xffc98a:0x9ad0ff);
        if(bestE&&bestT<blocked){
          var dmg=S.damage(w,bestRegion,bestT,factor);
          if(e.isPlayer){hitmark(bestRegion==='cabeca');
            var dd=$('bfbDmg');dd.textContent=(bestRegion==='cabeca'?'💥 ':'')+dmg+(factor<1?' (penetrou)':'');
            dd.style.opacity=1;setTimeout(function(){dd.style.opacity=0;},420);}
          applyDamage(bestE,dmg,e,bestRegion);
        }else if(endT<maxRange){
          puff(end.x,end.y,end.z,0xcfc4ae,3,0.7,1.2);
        }
      }
      // recuo padrão aprendível (jogador)
      if(e.isPlayer){
        var pat=w.recoil[Math.min(e.shotCount,w.recoil.length-1)];
        recoilYaw+=pat[0]; recoilPitch+=pat[1]; e.shotCount++;
        vm.position.z=-0.49; vm.rotation.x=0.06;
      }
      noiseS(0.14,w.tipo==='sniper'?900:1600,e.isPlayer?0.5:0.42,'lowpass',e.pos.x,e.pos.z);
      toneS(150,52,0.12,0.3,e.pos.x,e.pos.z);
      makeNoise(e.pos.x,e.pos.z,G.diff.ouvido,e.team);
      hud();
    }
    function reload(e){
      var w=weaponOf(e),am=e.ammo[e.current];
      if(!w.pente||e.reloading||!am||am.pente>=w.pente||am.reserva<=0)return;
      e.reloading=performance.now()+w.recarga*1000;
      if(e.isPlayer)noiseS(0.1,1200,0.2);
    }

    /* ---------- plantar / desarmar / explosão ---------- */
    function siteAt(x,z){
      var found=null;
      ['A','B'].forEach(function(k){var p=MAP.sites[k].plantar;
        if(x>=p.x1&&x<=p.x2&&z>=p.z1&&z<=p.z2)found=k;});
      return found;
    }
    function tryPlant(e,dt){
      var site=siteAt(e.pos.x,e.pos.z);
      if(!site||!e.hasBomb||G.bomb.state!=='carried')return false;
      G.bomb.plantProgress+=dt; G.bomb.actor=e;
      if(Math.floor(G.bomb.plantProgress*2)!==Math.floor((G.bomb.plantProgress-dt)*2))
        toneS(1200,1200,0.07,0.2,e.pos.x,e.pos.z);
      if(G.bomb.plantProgress>=RULES.plantar){
        e.hasBomb=false;
        G.bomb.state='planted'; G.bomb.site=site; G.bomb.x=e.pos.x; G.bomb.z=e.pos.z;
        G.bomb.fuse=RULES.fusivel; G.bomb.plantedThisRound=true; G.bomb.plantProgress=0;
        bombMesh.position.set(G.bomb.x,0,G.bomb.z); bombMesh.visible=true;
        G.phase='planted';
        addMoney(e,ECO.plantar,'plantar'); e.roundMvp+=3; e.mvp+=3;
        banner('💣 Bomba plantada no '+site+'!',e.team===G.me.team?'Segure o local':'Retome e desarme (E segura)',3000);
        feed('💣 <b>'+e.nome+'</b> plantou no <b>'+site+'</b> (+$'+ECO.plantar+')','sys');
        toneS(880,1320,0.25,0.3);
        // Defensores: todos rotacionam; o mais perto vira desarmador
        var defs=aliveOf('def').filter(function(d){return d.bot;});
        defs.sort(function(a,b){return Math.hypot(a.pos.x-G.bomb.x,a.pos.z-G.bomb.z)-
          Math.hypot(b.pos.x-G.bomb.x,b.pos.z-G.bomb.z);});
        defs.forEach(function(d,i){d.bot.state='retake';d.bot.role=i===0?'desarmador':'retomada';});
        hud();
      }
      return true;
    }
    function tryDefuse(e,dt){
      if(G.bomb.state!=='planted')return false;
      if(Math.hypot(e.pos.x-G.bomb.x,e.pos.z-G.bomb.z)>2.2)return false;
      G.bomb.defuseProgress+=dt; G.bomb.actor=e;
      if(Math.floor(G.bomb.defuseProgress*3)!==Math.floor((G.bomb.defuseProgress-dt)*3))
        toneS(700,700,0.05,0.18,e.pos.x,e.pos.z);
      if(G.bomb.defuseProgress>=RULES.desarmar){
        G.bomb.state='defused'; G.bomb.defuseProgress=0;
        addMoney(e,ECO.desarmar,'desarmar'); e.roundMvp+=3; e.mvp+=3;
        feed('🛡️ <b>'+e.nome+'</b> desarmou a bomba (+$'+ECO.desarmar+')','sys');
        toneS(660,990,0.3,0.3);
        endRound('def','bomba desarmada');
      }
      return true;
    }
    function explode(){
      G.bomb.state='exploded';
      bombMesh.visible=false;
      puff(G.bomb.x,1,G.bomb.z,0xff8c42,60,7,9);
      puff(G.bomb.x,1,G.bomb.z,0x555555,40,5,7);
      var flash=new THREE.PointLight(0xffa040,60,45);
      flash.position.set(G.bomb.x,2.5,G.bomb.z); scene.add(flash);
      setTimeout(function(){scene.remove(flash);},450);
      noiseS(1.1,300,0.95); toneS(90,30,1.0,0.8);
      var dMe=Math.hypot(G.me.pos.x-G.bomb.x,G.me.pos.z-G.bomb.z);
      if(dMe<RULES.raioExplosao*1.6){shake=Math.max(shake,1-dMe/(RULES.raioExplosao*1.6));}
      G.entities.forEach(function(e){
        if(!e.alive)return;
        var d=Math.hypot(e.pos.x-G.bomb.x,e.pos.z-G.bomb.z);
        if(d<RULES.raioExplosao&&los({x:G.bomb.x,y:1,z:G.bomb.z},eyeOf(e)))
          applyDamage(e,Math.round(160*(1-d/RULES.raioExplosao))+20,null,'corpo');
      });
      endRound('atk','a bomba explodiu no '+G.bomb.site);
    }

    /* ---------- IA dos bots ---------- */
    function botThink(e,now){
      var b=e.bot;
      // Percepção: inimigo visível mais próximo (com campo de visão)
      var best=null,bd=1e9;
      G.entities.forEach(function(t){
        if(!t.alive||t.team===e.team)return;
        var d=Math.hypot(t.pos.x-e.pos.x,t.pos.z-e.pos.z);
        if(d>60||d>=bd)return;
        var ang=Math.atan2(-(t.pos.x-e.pos.x),-(t.pos.z-e.pos.z));
        var diff=Math.abs(((ang-e.yaw)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI);
        if(d>6&&diff>1.25)return; // fora do campo de visão
        if(canSee(e,t)){best=t;bd=d;}
      });
      if(best){
        if(b.target!==best){b.target=best;b.reactAt=now+G.diff.reacao*1000*rand(0.8,1.25);}
        best.spottedUntil=now+3000; // informação para a equipe (minimapa)
        if(e.team==='def'&&G.phase==='live'&&now>b.callAt){
          b.callAt=now+8000; defRotate(best.pos.x<0?'A':'B',e);
        }
      }else if(b.target&&(!b.target.alive||!canSee(e,b.target))){
        b.lastKnown=[b.target.pos.x,b.target.pos.z]; b.target=null;
      }
      // Objetivo de movimento
      var goal=botGoal(e);
      if(b.investigate&&now<b.investigateUntil&&!b.target&&G.bomb.state!=='planted')
        goal=b.investigate;
      if(e.hasBomb&&G.bomb.state==='carried'&&siteAt(e.pos.x,e.pos.z)){
        var enemyNear=G.entities.some(function(t){return t.alive&&t.team!==e.team&&
          Math.hypot(t.pos.x-e.pos.x,t.pos.z-e.pos.z)<9&&canSee(e,t);});
        b.planting=!enemyNear;
        if(b.planting)goal=[e.pos.x,e.pos.z];
      }else{ if(b.planting&&G.bomb.actor===e)G.bomb.plantProgress=0; b.planting=false; }
      b.defusing=(e.team==='def'&&G.bomb.state==='planted'&&b.role==='desarmador'&&
        Math.hypot(e.pos.x-G.bomb.x,e.pos.z-G.bomb.z)<2.0&&
        (!b.target||G.bomb.fuse<9));
      if(!goal)return;
      var goalChanged=!b.goal||Math.hypot(goal[0]-b.goal[0],goal[1]-b.goal[1])>2.5;
      if(goalChanged||now>b.repath){
        b.goal=goal; b.repath=now+4000;
        b.path=S.findPath(MAP,grid,[e.pos.x,e.pos.z],goal);
        b.pathI=b.path&&b.path.length>1?1:0;
      }
    }
    function botUpdate(e,dt,now){
      var b=e.bot;
      if(now>b.think){b.think=now+120+Math.random()*60;botThink(e,now);}
      var w=weaponOf(e);
      var moving=false;
      // Plantar/desarmar parado
      if(b.planting){tryPlant(e,dt);e.vel.x=e.vel.z=0;}
      else if(b.defusing){tryDefuse(e,dt);e.vel.x=e.vel.z=0;}
      else if(b.path&&b.pathI<b.path.length){
        var pt=b.path[b.pathI];
        var dx=pt[0]-e.pos.x,dz=pt[1]-e.pos.z,dist=Math.hypot(dx,dz);
        if(dist<0.55){b.pathI++;}
        else{
          // Para e atira com precisão; Elite faz strafe curto
          var combatStop=b.target&&now>=b.reactAt&&cfg.dificuldade!=='elite';
          if(!combatStop){
            var slowNear=b.target||(e.team==='atk'&&siteAt(e.pos.x,e.pos.z));
            var speed=S.MOVE.andar*w.velocidade*G.diff.vel*(slowNear?0.62:1);
            e.vel.x=dx/dist*speed; e.vel.z=dz/dist*speed;
            moving=true;
            if(!b.target)e.yaw=Math.atan2(-dx,-dz);
          }else{e.vel.x=e.vel.z=0;}
        }
      }else{e.vel.x=e.vel.z=0;}
      // Separação entre aliados
      G.entities.forEach(function(o){
        if(o===e||!o.alive)return;
        var dx=e.pos.x-o.pos.x,dz=e.pos.z-o.pos.z,d=Math.hypot(dx,dz);
        if(d>0.01&&d<0.8){e.pos.x+=dx/d*(0.8-d)*0.5;e.pos.z+=dz/d*(0.8-d)*0.5;}
      });
      e.pos.x+=e.vel.x*dt; e.pos.z+=e.vel.z*dt;
      collide(e);
      e.pos.y=groundY(e); e.grounded=true;
      // Passos correndo fazem barulho
      if(moving&&Math.hypot(e.vel.x,e.vel.z)>S.MOVE.devagar+0.2){
        b.stepAcc=(b.stepAcc||0)+Math.hypot(e.vel.x,e.vel.z)*dt;
        if(b.stepAcc>3.2){b.stepAcc=0;makeNoise(e.pos.x,e.pos.z,11,e.team);
          noiseS(0.06,480,0.08,'lowpass',e.pos.x,e.pos.z);}
      }
      // Combate
      if(b.target&&b.target.alive){
        var t=b.target;
        var desiredYaw=Math.atan2(-(t.pos.x-e.pos.x),-(t.pos.z-e.pos.z));
        var dy=((desiredYaw-e.yaw)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;
        e.yaw+=clamp(dy,-G.diff.giro*dt,G.diff.giro*dt);
        var distT=Math.hypot(t.pos.x-e.pos.x,t.pos.z-e.pos.z);
        e.pitch=Math.atan2(1.05-1.62,Math.max(1,distT));
        if(now>=b.reactAt&&Math.abs(dy)<0.12&&canSee(e,t)){
          if(b.burst<=0&&now>=b.pauseUntil){b.burst=G.diff.rajada;}
          if(b.burst>0){
            var before=e.lastShot;
            shoot(e,e.yaw,e.pitch);
            if(e.lastShot!==before){b.burst--;
              if(b.burst<=0)b.pauseUntil=now+G.diff.pausa*1000*rand(0.8,1.3);}
          }
        }
      }else{
        e.pitch*=0.9;
        if(b.holdPos&&e.team==='def'&&G.bomb.state!=='planted'&&!moving){
          // olha para a entrada mais provável
          var look=b.role==='meio'?[0,10]:POS.siteEntry(b.role==='A'||b.role==='B'?b.role:'A');
          var ly=Math.atan2(-(look[0]-e.pos.x),-(look[1]-e.pos.z));
          var dly=((ly-e.yaw)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;
          e.yaw+=clamp(dly,-2*dt,2*dt);
        }
      }
      if(e.ammo[e.current]&&e.ammo[e.current].pente===0)reload(e);
      // Pegar bomba/arma do chão
      if(G.bomb.state==='dropped'&&e.team==='atk'&&
         Math.hypot(e.pos.x-G.bomb.x,e.pos.z-G.bomb.z)<1.3){
        e.hasBomb=true;G.bomb.state='carried';G.bomb.carrier=e;bombMesh.visible=false;
        if(b.role==='pegarBomba')b.role='entrada';
        feed('💣 <b>'+e.nome+'</b> pegou a bomba','ally');
      }
      G.drops.slice().forEach(function(drop){
        if(Math.hypot(e.pos.x-drop.x,e.pos.z-drop.z)<1.1&&!e.primary&&
           slotOf(WBY[drop.id])==='primary')pickupDrop(e,drop);
      });
    }

    /* ---------- entrada do jogador ---------- */
    var keys={},firing=false,ads=false,locked=false,shake=0;
    var recoilPitch=0,recoilYaw=0,stepAcc=0,interactHeld=false;
    var joyVec={x:0,y:0};
    function playerWeaponSwitch(id){
      var me=G.me; if(!id||me.current===id)return;
      me.current=id; me.shotCount=0; me.reloading=0; hud();
      toast(WBY[id].nome,900);
    }
    document.addEventListener('pointerlockchange',function(){
      locked=document.pointerLockElement===renderer.domElement;
      if(!locked&&(G.phase==='live'||G.phase==='planted')&&!touchMode&&G.me.alive)
        showPause();
      else if(locked&&$('bfbPanel').dataset.pause){$('bfbPanel').style.display='none';
        delete $('bfbPanel').dataset.pause;G.paused=false;}
    },sig);
    function showPause(){
      G.paused=true;
      var p=$('bfbPanel'); p.style.display='flex'; p.dataset.pause='1';
      p.innerHTML='<div class="bfb-wrap"><h2>⏸ Pausado</h2>'+
        '<p>Clique para voltar a mirar (o mouse fica capturado no jogo; Esc pausa de novo).</p>'+
        '<div class="bfb-row"><button class="bfb-btn bfb-btn-primary bfb-big" id="pauseBack">▶ Continuar</button>'+
        '<button class="bfb-btn" id="pauseQuit">Sair da partida</button></div></div>';
      p.querySelector('#pauseBack').onclick=function(){renderer.domElement.requestPointerLock();};
      p.querySelector('#pauseQuit').onclick=function(){close();};
    }
    document.addEventListener('mousemove',function(e){
      if(!locked||!G||G.paused)return;
      G.me.yaw-=e.movementX*0.0022*settings.sens;
      G.me.pitch=clamp(G.me.pitch-e.movementY*0.0022*settings.sens,-1.45,1.45);
    },sig);
    renderer.domElement.addEventListener('mousedown',function(e){
      if(!locked)return;
      if(G&&!G.me.alive){var alive=aliveOf(G.me.team);
        if(alive.length){var i=alive.indexOf(G.spectate);
          G.spectate=alive[(i+1)%alive.length];toast('Assistindo: '+G.spectate.nome,1200);}return;}
      if(e.button===0)firing=true; if(e.button===2)ads=true;
    },sig);
    addEventListener('mouseup',function(e){
      if(e.button===0){firing=false;if(G)G.me.shotCount=0;}
      if(e.button===2)ads=false;
    },sig);
    renderer.domElement.addEventListener('contextmenu',function(e){e.preventDefault();},sig);
    renderer.domElement.addEventListener('click',function(){
      if(!touchMode&&!locked&&(G.phase==='live'||G.phase==='planted'))showPause();
    },sig);
    addEventListener('keydown',function(e){
      keys[e.code]=true;
      if(!G)return;
      if(e.code==='Space')e.preventDefault();
      if(e.code==='Tab'){e.preventDefault();showScoreboard(true);}
      if(e.code==='KeyR')reload(G.me);
      if(e.code==='Digit1')playerWeaponSwitch(G.me.primary);
      if(e.code==='Digit2')playerWeaponSwitch(G.me.secondary);
      if(e.code==='Digit3')playerWeaponSwitch('faca');
      if(e.code==='KeyQ')playerWeaponSwitch(G.me.current===G.me.primary?G.me.secondary:G.me.primary);
      if(e.code==='KeyG'&&(G.phase==='buy'||G.phase==='live'||G.phase==='planted')){
        var d=dropWeapon(G.me); if(d){toast('Dropou '+WBY[d.id].nome+' para um aliado');hud();}
      }
      if(e.code==='KeyB'&&G.phase==='buy')showShop();
      if(e.code==='KeyE')interactHeld=true;
      if(e.code==='Enter'&&G.phase==='buy')beginLive(true);
    },sig);
    addEventListener('keyup',function(e){
      keys[e.code]=false;
      if(e.code==='Tab')showScoreboard(false);
      if(e.code==='KeyE'){interactHeld=false;
        if(G.bomb.actor===G.me){G.bomb.plantProgress=0;G.bomb.defuseProgress=0;}}
    },sig);
    function showScoreboard(on){
      var p=$('bfbPanel');
      if(on&&(G.phase==='live'||G.phase==='planted')){
        p.style.display='flex';
        p.innerHTML='<div class="bfb-wrap"><h2>Placar — ATK '+G.score.atk+' x '+G.score.def+
          ' DEF</h2>'+scoreTable()+'</div>';
      }else if(!on&&!p.dataset.pause&&(G.phase==='live'||G.phase==='planted')){
        p.style.display='none';
      }
    }
    $('bfbShopBtn').onclick=function(){if(G.phase==='buy')showShop();};
    // Touch: joystick + olhar arrastando + botões nas bordas
    var joy=$('bfbJoy'),joyId=null,lookId=null,lastLook=null;
    joy.addEventListener('touchstart',function(e){joyId=e.changedTouches[0].identifier;audio();},{passive:true});
    addEventListener('touchmove',function(e){
      for(var i=0;i<e.changedTouches.length;i++){var t=e.changedTouches[i];
        if(t.identifier===joyId){var r=joy.getBoundingClientRect();
          joyVec.x=clamp((t.clientX-(r.left+55))/45,-1,1);
          joyVec.y=clamp((t.clientY-(r.top+55))/45,-1,1);
          joy.querySelector('i').style.transform='translate('+(joyVec.x*32)+'px,'+(joyVec.y*32)+'px)';}
        else if(t.clientX>innerWidth*0.4&&G){if(lastLook){
            G.me.yaw-=(t.clientX-lastLook.x)*0.005*settings.sens;
            G.me.pitch=clamp(G.me.pitch-(t.clientY-lastLook.y)*0.005*settings.sens,-1.45,1.45);}
          lastLook={x:t.clientX,y:t.clientY};lookId=t.identifier;}}
    },{passive:true,signal:abort.signal});
    addEventListener('touchend',function(e){
      for(var i=0;i<e.changedTouches.length;i++){
        if(e.changedTouches[i].identifier===joyId){joyVec={x:0,y:0};joy.querySelector('i').style.transform='';}
        if(e.changedTouches[i].identifier===lookId)lastLook=null;}
    },sig);
    function bindTouch(id,down,up){var el=$(id);
      el.addEventListener('touchstart',function(e){e.preventDefault();audio();down();},{passive:false});
      el.addEventListener('touchend',function(e){e.preventDefault();if(up)up();},{passive:false});}
    bindTouch('bfbTFire',function(){firing=true;},function(){firing=false;G.me.shotCount=0;});
    bindTouch('bfbTJump',function(){keys.Space=true;},function(){keys.Space=false;});
    bindTouch('bfbTCrouch',function(){keys.ControlLeft=!keys.ControlLeft;});
    bindTouch('bfbTReload',function(){reload(G.me);});
    bindTouch('bfbTUse',function(){interactHeld=true;},function(){interactHeld=false;
      if(G.bomb.actor===G.me){G.bomb.plantProgress=0;G.bomb.defuseProgress=0;}});
    bindTouch('bfbTSwap',function(){playerWeaponSwitch(
      G.me.current===G.me.primary?G.me.secondary:G.me.primary);});

    function playerUpdate(dt,now){
      var me=G.me;
      if(!me.alive)return;
      var active=(locked||touchMode)&&!G.paused&&(G.phase==='live'||G.phase==='planted');
      if(active){
        me.crouched=!!keys.ControlLeft;
        var slow=!!keys.ShiftLeft;
        var f=(keys.KeyW?1:0)-(keys.KeyS?1:0)-joyVec.y;
        var s=(keys.KeyD?1:0)-(keys.KeyA?1:0)+joyVec.x;
        var len=Math.hypot(f,s)||1; f/=len; s/=len;
        var w=weaponOf(me);
        var maxSpeed=(me.crouched?S.MOVE.agachado:slow?S.MOVE.devagar:S.MOVE.andar)*w.velocidade;
        var sin=Math.sin(me.yaw),cos=Math.cos(me.yaw);
        var tx=(s*cos-f*sin)*maxSpeed,tz=(-f*cos-s*sin)*maxSpeed;
        var accel=me.grounded?14:2.5;
        me.vel.x+=(tx-me.vel.x)*Math.min(1,accel*dt);
        me.vel.z+=(tz-me.vel.z)*Math.min(1,accel*dt);
        if(keys.Space&&me.grounded){me.vel.y=S.MOVE.pulo;me.grounded=false;}
        me.vel.y-=S.MOVE.gravidade*dt;
        me.pos.x+=me.vel.x*dt; me.pos.z+=me.vel.z*dt; me.pos.y+=me.vel.y*dt;
        var gy=groundY(me);
        if(me.pos.y<=gy){me.pos.y=gy;me.vel.y=0;me.grounded=true;}
        collide(me);
        var speed=Math.hypot(me.vel.x,me.vel.z);
        if(me.grounded&&speed>S.MOVE.devagar+0.2){stepAcc+=speed*dt;
          if(stepAcc>2.6){stepAcc=0;noiseS(0.07,500,0.12);
            makeNoise(me.pos.x,me.pos.z,11,me.team);}}
        // Interação: plantar/desarmar segurando E (parado), pegar/trocar arma
        var interacting=false;
        if(interactHeld&&speed<0.6){
          if(me.team==='atk')interacting=tryPlant(me,dt);
          else interacting=tryDefuse(me,dt);
          if(!interacting){
            var drop=G.drops.filter(function(d){
              return Math.hypot(me.pos.x-d.x,me.pos.z-d.z)<1.6;})[0];
            if(drop){pickupDrop(me,drop);interactHeld=false;hud();}
          }
        }
        if(!interactHeld&&G.bomb.actor===me){G.bomb.plantProgress=0;G.bomb.defuseProgress=0;}
        // Pegar bomba e arma dropada ao passar por cima
        if(G.bomb.state==='dropped'&&me.team==='atk'&&
           Math.hypot(me.pos.x-G.bomb.x,me.pos.z-G.bomb.z)<1.3){
          me.hasBomb=true;G.bomb.state='carried';G.bomb.carrier=me;bombMesh.visible=false;
          toast('💣 Você pegou a bomba — plante em A ou B (E segura)');
          feed('💣 <b>Você</b> pegou a bomba','ally'); hud();
        }
        G.drops.slice().forEach(function(drop){
          if(Math.hypot(me.pos.x-drop.x,me.pos.z-drop.z)<1.1&&!me.primary&&
             slotOf(WBY[drop.id])==='primary'){pickupDrop(me,drop);hud();}
        });
        // Tiro
        if(me.reloading&&now>=me.reloading){
          var am=me.ammo[me.current];
          var take=Math.min(w.pente-am.pente,am.reserva);
          am.pente+=take;am.reserva-=take;me.reloading=0;hud();
        }
        if(firing&&!interacting){
          var before=me.lastShot;
          shoot(me,me.yaw+recoilYaw,me.pitch+recoilPitch);
          if(w.tipo==='pistola'&&w.id!=='vespa')firing=false;
          if(w.rajada&&me.lastShot!==before)me.burstLeft=w.rajada-1;
        }else if(me.burstLeft>0&&now-me.lastShot>=70){
          me.burstLeft--;shoot(me,me.yaw+recoilYaw,me.pitch+recoilPitch);
        }
        if(!firing){recoilPitch*=Math.pow(0.001,dt);recoilYaw*=Math.pow(0.001,dt);}
      }
    }

    /* ---------- loop principal ---------- */
    var closed=false,last=performance.now(),mapAt=0,hudAt=0,beepAt=0;
    function loop(now){
      if(closed)return;
      requestAnimationFrame(loop);
      var dt=Math.min(0.05,(now-last)/1000); last=now;
      if(G&&!G.paused){
        // Fases por tempo
        if(G.phase==='buy'){
          G.phaseT-=dt;
          var st=$('bfbPanel').querySelector('#shopTimer');
          if(st)st.textContent=fmtTime(G.phaseT);
          if(G.phaseT<=5&&now>beepAt){beepAt=now+1000;toneS(990,990,0.07,0.15);}
          if(G.phaseT<=0)beginLive(false);
        }else if(G.phase==='live'){
          G.phaseT-=dt;
          if(G.phaseT<=0)endRound('def','tempo esgotado sem plantar');
        }else if(G.phase==='planted'){
          G.bomb.fuse-=dt;
          var interval=G.bomb.fuse<5?0.28:G.bomb.fuse<10?0.55:1.0;
          if(now>beepAt){beepAt=now+interval*1000;
            toneS(1560,1560,0.06,0.22,G.bomb.x,G.bomb.z);
            bombLight.material.color.setHex(0xff2222);}
          bombLight.visible=(now%500)<320;
          if(G.bomb.fuse<=0)explode();
        }else if(G.phase==='roundEnd'){
          G.phaseT-=dt;
          if(G.phaseT<=0){
            if(G.pendingHalf){G.pendingHalf=false;doHalftime();}
            startRound(false);
          }
        }
        if(G.phase==='live'||G.phase==='planted'){
          G.entities.forEach(function(e){
            if(!e.alive)return;
            if(e.reloading&&now>=e.reloading){
              var w=weaponOf(e),am=e.ammo[e.current];
              if(am){var take=Math.min(w.pente-am.pente,am.reserva);
                am.pente+=take;am.reserva-=take;}
              e.reloading=0;
            }
            if(e.bot)botUpdate(e,dt,now);
          });
          playerUpdate(dt,now);
        }
        // Progresso plantar/desarmar
        var prog=$('bfbProgress'),pv=0,plabel='';
        if(G.bomb.plantProgress>0){pv=G.bomb.plantProgress/RULES.plantar;
          plabel='Plantando… '+(G.bomb.actor?G.bomb.actor.nome:'');}
        else if(G.bomb.defuseProgress>0){pv=G.bomb.defuseProgress/RULES.desarmar;
          plabel='Desarmando… '+(G.bomb.actor?G.bomb.actor.nome:'');}
        else if(G.me.alive&&G.phase==='live'&&G.me.hasBomb&&siteAt(G.me.pos.x,G.me.pos.z))
          plabel='Segure E para plantar';
        else if(G.me.alive&&G.phase==='planted'&&G.me.team==='def'&&
          Math.hypot(G.me.pos.x-G.bomb.x,G.me.pos.z-G.bomb.z)<2.2)
          plabel='Segure E para desarmar';
        prog.style.opacity=plabel?1:0;
        prog.querySelector('i').style.width=(pv*100)+'%';
        prog.querySelector('span').textContent=plabel;
        // Animações dos bonecos
        G.entities.forEach(function(e){
          if(e.isPlayer)return;
          e.mesh.position.set(e.pos.x,e.alive?e.pos.y:0.25,e.pos.z);
          if(e.alive){
            e.mesh.rotation.y=e.yaw;
            var sp=Math.hypot(e.vel.x,e.vel.z),t=now/1000;
            var swing=sp>0.3?Math.sin(t*9)*0.55:0;
            e.limbs.legL.rotation.x=swing;e.limbs.legR.rotation.x=-swing;
            e.mesh.scale.y=e.crouched?0.78:1;
            e.nameSprite.visible=(e.team===G.me.team)||canSee(G.me,e);
          }
        });
        if(now>mapAt){mapAt=now+150;drawMapCanvas($('bfbMap'),true);}
        if(now>hudAt){hudAt=now+250;hud();}
      }
      // Câmera: você ou aliado espectado
      var camE=G.me;
      if(!G.me.alive&&G.spectate&&G.spectate.alive)camE=G.spectate;
      else if(!G.me.alive){var alive=aliveOf(G.me.team);G.spectate=alive[0]||null;camE=G.spectate||G.me;}
      var eye=eyeOf(camE);
      camera.position.set(eye.x,eye.y,eye.z);
      if(shake>0){camera.position.x+=rand(-shake,shake)*0.12;
        camera.position.y+=rand(-shake,shake)*0.12;shake*=Math.pow(0.01,dt);}
      camera.rotation.order='YXZ';
      camera.rotation.y=camE.yaw+(camE.isPlayer?recoilYaw:0);
      camera.rotation.x=camE.pitch+(camE.isPlayer?recoilPitch:0);
      var targetFov=settings.fov/(ads&&G.me.alive?weaponOf(G.me).zoom:1);
      if(Math.abs(camera.fov-targetFov)>0.1){camera.fov+=(targetFov-camera.fov)*Math.min(1,dt*14);
        camera.updateProjectionMatrix();}
      vm.visible=G.me.alive&&(G.phase==='live'||G.phase==='planted'||G.phase==='buy');
      vm.position.x+=(((ads?0:0.24))-vm.position.x)*Math.min(1,dt*12);
      vm.position.z+=(-0.55-vm.position.z)*Math.min(1,dt*10);
      vm.rotation.x+=(0-vm.rotation.x)*Math.min(1,dt*10);
      for(var i=tracers.length-1;i>=0;i--)if(now>tracers[i].until){
        scene.remove(tracers[i].l);tracers.splice(i,1);}
      for(var j=particles.length-1;j>=0;j--){var pt=particles[j];
        pt.m.position.x+=pt.vx*dt;pt.m.position.y+=pt.vy*dt;pt.m.position.z+=pt.vz*dt;
        pt.vy-=6*dt;
        if(now>pt.until){scene.remove(pt.m);particles.splice(j,1);}}
      renderer.render(scene,camera);
    }
    addEventListener('resize',function(){
      camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
      renderer.setSize(innerWidth,innerHeight);
    },sig);
    function close(){
      closed=true; abort.abort();
      if(document.pointerLockElement)document.exitPointerLock();
      document.body.style.overflow=prevOverflow;
      renderer.dispose(); root.remove();
    }
    $('bfbClose').onclick=close;
    drawCross();
    newMatch();
    showLobby();
    requestAnimationFrame(loop);
  }
})();
