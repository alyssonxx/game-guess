/* BlocoFogo Competitivo — Fase 1: movimento e tiro em campo de treino.
   Código novo e limpo; regras/tabelas em bfcomp-shared-v1.js (window.BFCompShared).
   Carrega Three.js sob demanda. Não altera o BlocoFogo atual. */
(function () {
  'use strict';
  if (window.__bfcompLoaded) return; window.__bfcompLoaded = true;
  var S = window.BFCompShared;
  var LS = 'bfcomp-settings-v1';
  var settings = {sens:1,fov:82,qualidade:(innerWidth<760?'media':'alta'),
    cross:{cor:'#43d9c0',tamanho:10,abertura:4,ponto:true,espessura:2},
    teclas:{frente:'KeyW',tras:'KeyS',esquerda:'KeyA',direita:'KeyD',pular:'Space',agachar:'ControlLeft',devagar:'ShiftLeft',recarregar:'KeyR',config:'KeyP'}};
  try { var saved = JSON.parse(localStorage.getItem(LS)||'null'); if (saved) settings = Object.assign(settings, saved, {cross:Object.assign(settings.cross,saved.cross||{}),teclas:Object.assign(settings.teclas,saved.teclas||{})}); } catch(e){}
  function save(){ try{localStorage.setItem(LS,JSON.stringify(settings));}catch(e){} }

  function loadThree(cb){
    if (window.THREE) return cb();
    var sc=document.createElement('script');
    sc.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.min.js';
    sc.onload=cb; sc.onerror=function(){alert('Não foi possível carregar o motor 3D (Three.js). Verifique a conexão.');};
    document.head.appendChild(sc);
  }

  window.openBFComp = function(){ loadThree(start); };

  function tex(draw,w,h){var c=document.createElement('canvas');c.width=w||256;c.height=h||256;draw(c.getContext('2d'),c.width,c.height);
    var t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t;}
  function textures(){
    var terra=tex(function(g,w,h){g.fillStyle='#8a6f4d';g.fillRect(0,0,w,h);
      for(var i=0;i<900;i++){g.fillStyle=['#7a6040','#9a7d57','#6e5638','#a8895f'][i%4];g.fillRect(Math.random()*w,Math.random()*h,3,3);}});
    var tijolo=tex(function(g,w,h){g.fillStyle='#b8a894';g.fillRect(0,0,w,h);
      for(var y=0;y<8;y++)for(var x=0;x<4;x++){g.fillStyle=['#a34a3a','#96422f','#b05240'][(x+y)%3];
        g.fillRect(x*64+(y%2?32:0)-32,y*32+2,60,28);}});
    var tabua=tex(function(g,w,h){for(var y=0;y<6;y++){g.fillStyle=['#9c3d33','#8f372e','#a8453a'][y%3];g.fillRect(0,y*43,w,41);
      g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,y*43+40,w,3);}});
    var concreto=tex(function(g,w,h){g.fillStyle='#9aa0a6';g.fillRect(0,0,w,h);
      for(var i=0;i<500;i++){g.fillStyle=i%2?'#8b9197':'#a8adb3';g.fillRect(Math.random()*w,Math.random()*h,4,4);}});
    var madeira=tex(function(g,w,h){for(var y=0;y<4;y++){g.fillStyle=['#a97c50','#9c7147','#b3865a'][y%3];g.fillRect(0,y*64,w,62);
      g.strokeStyle='rgba(90,60,30,.5)';g.strokeRect(4,y*64+4,w-8,54);}});
    return {terra:terra,tijolo:tijolo,tabua:tabua,concreto:concreto,madeira:madeira};
  }

  function start(){
    if (document.getElementById('bfcompRoot')) return;
    var root=document.createElement('div'); root.id='bfcompRoot'; document.body.appendChild(root);
    var prevOverflow=document.body.style.overflow; document.body.style.overflow='hidden';
    root.innerHTML =
      '<div class="bfc-hud">'+
      '<div class="bfc-pill bfc-top" id="bfcWeapon">—</div>'+
      '<div class="bfc-pill bfc-stats" id="bfcStats">Tiros 0 · Acertos 0 · Precisão —</div>'+
      '<div class="bfc-pill bfc-hp">❤ <b>100</b><br><small>treino</small></div>'+
      '<div class="bfc-pill bfc-ammo" id="bfcAmmo"><b>—</b></div>'+
      '<svg class="bfc-cross" id="bfcCross" width="80" height="80" viewBox="0 0 80 80"></svg>'+
      '<div class="bfc-hit" id="bfcHit"></div>'+
      '<button class="bfc-btn bfc-close" id="bfcClose">✕ Sair</button>'+
      '<div class="bfc-touch" id="bfcTouch"><div class="bfc-joy" id="bfcJoy"><i></i></div>'+
      '<button class="bfc-tbtn bfc-fire" id="bfcFire">◎</button><button class="bfc-tbtn bfc-jump" id="bfcJump">⬆</button>'+
      '<button class="bfc-tbtn bfc-crouch" id="bfcCrouch">⬇</button><button class="bfc-tbtn bfc-reload" id="bfcReload">R</button></div>'+
      '<div class="bfc-aim" id="bfcAim"><div><h2>🎯 BlocoFogo Competitivo — Treino</h2>'+
      '<p>Fase 1: movimento e tiro justo. Parado ou andando devagar (Shift) a mira é precisa; correndo e pulando espalha.</p>'+
      '<p><b>Clique para mirar</b> · WASD mover · Shift devagar/silencioso · Ctrl agachar · Espaço pular<br>'+
      'Botão direito mira (ADS) · R recarrega · 1–9/0 troca arma · P configurações · Esc pausa</p>'+
      '<button class="bfc-btn" id="bfcCfgBtn">⚙ Configurações / crosshair</button></div></div>'+
      '<div class="bfc-panel" id="bfcPanel" style="display:none"></div></div>';
    var $=function(id){return root.querySelector('#'+id);};

    var renderer=new THREE.WebGLRenderer({antialias:settings.qualidade!=='baixa'});
    renderer.setPixelRatio(Math.min(devicePixelRatio||1, settings.qualidade==='alta'?2:settings.qualidade==='media'?1.5:1));
    renderer.setSize(innerWidth,innerHeight);
    renderer.shadowMap.enabled=settings.qualidade!=='baixa';
    renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    root.insertBefore(renderer.domElement, root.firstChild);
    var scene=new THREE.Scene();
    scene.background=new THREE.Color(0xcfe4f2);
    scene.fog=new THREE.Fog(0xcfe4f2,55,140);
    var camera=new THREE.PerspectiveCamera(settings.fov,innerWidth/innerHeight,0.05,300);
    var sun=new THREE.DirectionalLight(0xfff2dd,2.6); sun.position.set(30,45,20);
    sun.castShadow=settings.qualidade!=='baixa';
    sun.shadow.mapSize.set(settings.qualidade==='alta'?2048:1024,settings.qualidade==='alta'?2048:1024);
    sun.shadow.camera.left=-45;sun.shadow.camera.right=45;sun.shadow.camera.top=45;sun.shadow.camera.bottom=-45;
    scene.add(sun); scene.add(new THREE.HemisphereLight(0xdfefff,0x8a6f4d,0.9));

    var T=textures();
    var colliders=[]; // {min:Vector3,max:Vector3,pen:0..1|null}
    function box(x,y,z,sx,sy,sz,mat,pen){
      var m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),mat);
      m.position.set(x,y,z); m.castShadow=m.receiveShadow=true; scene.add(m);
      colliders.push({min:new THREE.Vector3(x-sx/2,y-sy/2,z-sz/2),max:new THREE.Vector3(x+sx/2,y+sy/2,z+sz/2),pen:pen,mesh:m});
      return m;
    }
    function mat(t,rx,ry){var c=t.clone();c.needsUpdate=true;c.repeat.set(rx||1,ry||1);
      return new THREE.MeshStandardMaterial({map:c,roughness:0.9});}
    // Chão e perímetro
    var ground=new THREE.Mesh(new THREE.PlaneGeometry(90,90),mat(T.terra,18,18));
    ground.rotation.x=-Math.PI/2; ground.receiveShadow=true; scene.add(ground);
    box(0,3,-32,64,6,1.2,mat(T.tabua,10,1)); box(0,3,32,64,6,1.2,mat(T.tijolo,10,1));
    box(-32,3,0,1.2,6,64,mat(T.tijolo,10,1)); box(32,3,0,1.2,6,64,mat(T.tabua,10,1));
    // Parede de spray (norte) com marcas de impacto persistentes
    var sprayWall=box(0,2.2,-20,16,4.4,0.6,mat(T.concreto,4,1));
    // Caixas e parede fina penetrável
    box(-8,0.6,-8,1.2,1.2,1.2,mat(T.madeira),0.55); box(-8,1.8,-8,1.2,1.2,1.2,mat(T.madeira),0.55);
    box(8,0.6,-10,1.2,1.2,1.2,mat(T.madeira),0.55); box(10,1,-4,4,2,0.25,mat(T.madeira,2,1),0.5);
    box(-12,1.5,4,1.5,3,6,mat(T.tijolo,2,1)); box(14,1.5,8,6,3,1.5,mat(T.tabua,2,1));
    box(0,0.5,14,8,1,2,mat(T.concreto,3,1));
    // Pinheiros decorativos fora das rotas
    for(var i=0;i<14;i++){var a=i/14*Math.PI*2,px=Math.cos(a)*38,pz=Math.sin(a)*38;
      var trunk=new THREE.Mesh(new THREE.CylinderGeometry(0.18,0.25,1.6,6),new THREE.MeshStandardMaterial({color:0x6e4a2a}));
      trunk.position.set(px,0.8,pz);scene.add(trunk);
      for(var k=0;k<3;k++){var cone=new THREE.Mesh(new THREE.ConeGeometry(1.5-k*0.35,2.2,8),
        new THREE.MeshStandardMaterial({color:0x2e6b3e,roughness:1}));
        cone.position.set(px,2.4+k*1.2,pz);cone.castShadow=true;scene.add(cone);}}

    // Alvos: bonecos com cabeça/corpo/pernas (regiões de dano)
    var targets=[];
    function target(x,z,opts){
      opts=opts||{};
      var g=new THREE.Group(); g.position.set(x,0,z);
      var cor=opts.cor||0xd94f4f;
      var bodyMat=new THREE.MeshStandardMaterial({color:cor,roughness:0.8});
      var head=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.34,0.34),new THREE.MeshStandardMaterial({color:0xf2c79b}));
      head.position.y=1.62; head.userData.region='cabeca';
      var body=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.75,0.32),bodyMat);
      body.position.y=1.08; body.userData.region='corpo';
      var legs=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.7,0.3),new THREE.MeshStandardMaterial({color:0x33415e}));
      legs.position.y=0.35; legs.userData.region='perna';
      [head,body,legs].forEach(function(p){p.castShadow=true;g.add(p);});
      scene.add(g);
      var t={group:g,parts:[head,body,legs],hp:100,baseX:x,baseZ:z,
        move:opts.move||0,phase:Math.random()*6,reaction:!!opts.reaction,visible:true,respawnAt:0};
      targets.push(t); return t;
    }
    target(-6,-16); target(0,-16); target(6,-16);
    target(-14,-12,{move:3,cor:0x4f7fd9}); target(14,-14,{move:4,cor:0x4f7fd9});
    target(-18,0,{reaction:true,cor:0xf2b544}); target(18,-2,{reaction:true,cor:0xf2b544});
    target(0,-26,{cor:0x9b7bff});

    // Viewmodel simples e detalhado
    var vm=new THREE.Group();
    var vmBody=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.11,0.52),new THREE.MeshStandardMaterial({color:0x2b2f36,roughness:0.5,metalness:0.4}));
    var vmBarrel=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.018,0.3,8),new THREE.MeshStandardMaterial({color:0x1c1f24,metalness:0.6,roughness:0.4}));
    vmBarrel.rotation.x=Math.PI/2; vmBarrel.position.set(0,0.03,-0.38);
    var vmStock=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.1,0.2),mat(T.madeira));
    vmStock.position.set(0,-0.02,0.32);
    var vmMag=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.16,0.08),new THREE.MeshStandardMaterial({color:0x3a3f47}));
    vmMag.position.set(0,-0.12,-0.05); vmMag.rotation.x=0.25;
    var handMat=new THREE.MeshStandardMaterial({color:0xf2c79b,roughness:0.8});
    var hand1=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.07,0.12),handMat); hand1.position.set(0,-0.08,0.16);
    var hand2=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.07,0.12),handMat); hand2.position.set(0,-0.07,-0.28);
    vm.add(vmBody,vmBarrel,vmStock,vmMag,hand1,hand2);
    vm.position.set(0.24,-0.24,-0.55); camera.add(vm); scene.add(camera);

    // Áudio sintetizado (tiro, impacto, passos)
    var AC=null,master=null;
    function audio(){ if(AC) return; try{AC=new (window.AudioContext||window.webkitAudioContext)();
      var comp=AC.createDynamicsCompressor(); master=AC.createGain(); master.gain.value=0.5;
      master.connect(comp); comp.connect(AC.destination);}catch(e){} }
    function noise(dur,freq,gain,type){ if(!AC)return; var n=AC.createBufferSource();
      var b=AC.createBuffer(1,AC.sampleRate*dur,AC.sampleRate),d=b.getChannelData(0);
      for(var i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);
      n.buffer=b; var f=AC.createBiquadFilter(); f.type=type||'lowpass'; f.frequency.value=freq;
      var g=AC.createGain(); g.gain.value=gain; n.connect(f);f.connect(g);g.connect(master); n.start(); }
    function tone(f0,f1,dur,gain){ if(!AC)return; var o=AC.createOscillator(),g=AC.createGain();
      o.frequency.setValueAtTime(f0,AC.currentTime); o.frequency.exponentialRampToValueAtTime(Math.max(30,f1),AC.currentTime+dur);
      g.gain.setValueAtTime(gain,AC.currentTime); g.gain.exponentialRampToValueAtTime(0.001,AC.currentTime+dur);
      o.connect(g);g.connect(master);o.start();o.stop(AC.currentTime+dur); }

    // Estado do jogador
    var pos=new THREE.Vector3(0,S.MOVE.alturaOlho,18), vel=new THREE.Vector3();
    var yaw=0,pitch=0,onGround=true,crouched=false,ads=false;
    var weaponIdx=7, ammo={}, reserve={};
    S.WEAPONS.forEach(function(w){ammo[w.id]=w.pente;reserve[w.id]=w.reserva;});
    var lastShot=0,shotCount=0,reloading=0,burstLeft=0;
    var stats={tiros:0,acertos:0,cabecas:0};
    var keys={}, firing=false, locked=false, touchMode=false;
    var recoilPitch=0,recoilYaw=0,stepAcc=0;

    function weapon(){return S.WEAPONS[weaponIdx];}
    function drawCross(){
      var c=settings.cross,svg=$('bfcCross'),cx=40,cy=40,t=c.tamanho,a=c.abertura;
      var lines=[[cx,cy-a-t,cx,cy-a],[cx,cy+a,cx,cy+a+t],[cx-a-t,cy,cx-a,cy],[cx+a,cy,cx+a+t,cy]];
      svg.innerHTML=lines.map(function(l){return '<line x1="'+l[0]+'" y1="'+l[1]+'" x2="'+l[2]+'" y2="'+l[3]+
        '" stroke="'+c.cor+'" stroke-width="'+c.espessura+'" stroke-linecap="round" style="filter:drop-shadow(0 0 1px #000)"/>';}).join('')+
        (c.ponto?'<circle cx="40" cy="40" r="1.8" fill="'+c.cor+'" style="filter:drop-shadow(0 0 1px #000)"/>':'');
    }
    function hud(){
      var w=weapon();
      $('bfcWeapon').textContent=w.nome+' · $'+w.preco+' · dano '+w.dano+(w.projeteis?'×'+w.projeteis:'');
      $('bfcAmmo').innerHTML='<b>'+(w.pente?ammo[w.id]:'∞')+'</b> / '+(w.pente?reserve[w.id]:'—')+'<br><small>'+w.nome+'</small>';
      $('bfcStats').textContent='Tiros '+stats.tiros+' · Acertos '+stats.acertos+' · Cabeças '+stats.cabecas+
        ' · Precisão '+(stats.tiros?Math.round(100*stats.acertos/stats.tiros)+'%':'—');
    }
    drawCross(); hud();

    var tracers=[],marks=[];
    function tracer(from,to,color){
      var g=new THREE.BufferGeometry().setFromPoints([from,to]);
      var l=new THREE.Line(g,new THREE.LineBasicMaterial({color:color||0xffd98a,transparent:true,opacity:0.9}));
      scene.add(l); tracers.push({l:l,until:performance.now()+70});
    }
    function mark(p){
      var m=new THREE.Mesh(new THREE.CircleGeometry(0.035,8),new THREE.MeshBasicMaterial({color:0x222222}));
      m.position.copy(p); m.lookAt(camera.position); scene.add(m); marks.push(m);
      if(marks.length>300){scene.remove(marks.shift());}
    }
    function hitFeedback(txt,color){
      var h=$('bfcHit'); h.textContent=txt; h.style.color=color||'#ffd24d'; h.style.opacity=1;
      clearTimeout(h._t); h._t=setTimeout(function(){h.style.opacity=0;},450);
    }

    var ray=new THREE.Raycaster();
    function shoot(now){
      var w=weapon();
      if (w.pente && ammo[w.id]<=0){ noise(0.05,3000,0.15,'highpass'); firing=false; return; }
      if (w.pente) ammo[w.id]--;
      var pellets=w.projeteis||1;
      var speed=Math.hypot(vel.x,vel.z);
      for(var p=0;p<pellets;p++){
        var sp=S.spread(w,speed,!onGround,crouched,ads);
        var dir=new THREE.Vector3((Math.random()*2-1)*sp,(Math.random()*2-1)*sp,-1).normalize();
        dir.applyEuler(new THREE.Euler(pitch+recoilPitch,yaw+recoilYaw,0,'YXZ'));
        ray.set(pos,dir); ray.far=200;
        var parts=[]; targets.forEach(function(t){if(t.visible)parts=parts.concat(t.parts);});
        var meshes=colliders.map(function(c){return c.mesh;});
        var hits=ray.intersectObjects(parts.concat(meshes),false);
        var end=pos.clone().add(dir.clone().multiplyScalar(120));
        var penFactor=1, counted=false;
        for(var hi=0;hi<hits.length;hi++){
          var hit=hits[hi];
          if (hit.object.userData.region){
            var t=targets.filter(function(tt){return tt.parts.indexOf(hit.object)>=0;})[0];
            var dmg=S.damage(w,hit.object.userData.region,hit.distance,penFactor);
            t.hp-=dmg; end=hit.point;
            if(!counted){stats.acertos++;counted=true;}
            if(hit.object.userData.region==='cabeca')stats.cabecas++;
            hitFeedback((hit.object.userData.region==='cabeca'?'💥 ':'')+dmg+(penFactor<1?' (penetrou)':''),
              hit.object.userData.region==='cabeca'?'#ff6a4d':'#ffd24d');
            tone(900,500,0.07,0.12);
            if(t.hp<=0){t.visible=false;t.group.visible=false;t.respawnAt=now+2500;}
            break;
          } else {
            var col=colliders.filter(function(c){return c.mesh===hit.object;})[0];
            mark(hit.point); end=hit.point;
            if (col && col.pen && w.penetracao>0 && penFactor===1){
              penFactor=col.pen*w.penetracao; // continua através da parede fina/caixa
              continue;
            }
            break;
          }
        }
        stats.tiros++;
        tracer(pos.clone().add(new THREE.Vector3(0.15,-0.12,0)),end);
      }
      // Recuo: padrão fixo aprendível + recuperação ao soltar o gatilho
      var pat=w.recoil[Math.min(shotCount,w.recoil.length-1)];
      recoilYaw+=pat[0]; recoilPitch+=pat[1]; shotCount++;
      vm.position.z=-0.5; vm.rotation.x=0.06;
      noise(0.14,w.tipo==='sniper'?900:1600,0.5); tone(150,52,0.12,0.35);
      hud();
    }
    function reload(){
      var w=weapon(); if(!w.pente||reloading||ammo[w.id]===w.pente||reserve[w.id]<=0)return;
      reloading=performance.now()+w.recarga*1000; noise(0.1,1200,0.2);
    }
    function switchWeapon(i){
      weaponIdx=((i%S.WEAPONS.length)+S.WEAPONS.length)%S.WEAPONS.length;
      shotCount=0; reloading=0; hud(); hitFeedback(weapon().nome,'#eef2fb');
    }

    // Painel de configurações
    function panel(){
      var p=$('bfcPanel'); p.style.display='block';
      var c=settings.cross;
      p.innerHTML='<div class="bfc-wrap"><h2>⚙ Configurações</h2>'+
      '<h3>Arma de treino</h3><div class="bfc-grid">'+S.WEAPONS.map(function(w,i){
        return '<button class="bfc-card" data-w="'+i+'" aria-pressed="'+(i===weaponIdx)+'"><b>'+w.nome+'</b><small>'+w.tipo+' · $'+w.preco+' · dano '+w.dano+' · pente '+(w.pente||'—')+'</small></button>';}).join('')+'</div>'+
      '<h3>Crosshair</h3>'+
      '<div class="bfc-row"><label>Cor</label><input type="color" id="cfgCor" value="'+c.cor+'"></div>'+
      '<div class="bfc-row"><label>Tamanho</label><input type="range" id="cfgTam" min="4" max="22" value="'+c.tamanho+'"></div>'+
      '<div class="bfc-row"><label>Abertura</label><input type="range" id="cfgAb" min="0" max="16" value="'+c.abertura+'"></div>'+
      '<div class="bfc-row"><label>Espessura</label><input type="range" id="cfgEsp" min="1" max="5" value="'+c.espessura+'"></div>'+
      '<div class="bfc-row"><label>Ponto central</label><input type="checkbox" id="cfgPonto" '+(c.ponto?'checked':'')+'></div>'+
      '<h3>Mouse e tela</h3>'+
      '<div class="bfc-row"><label>Sensibilidade</label><input type="range" id="cfgSens" min="0.3" max="3" step="0.05" value="'+settings.sens+'"></div>'+
      '<div class="bfc-row"><label>FOV</label><input type="range" id="cfgFov" min="65" max="110" value="'+settings.fov+'"></div>'+
      '<div class="bfc-row"><label>Qualidade</label><select id="cfgQ">'+['baixa','media','alta'].map(function(q){
        return '<option '+(settings.qualidade===q?'selected':'')+'>'+q+'</option>';}).join('')+'</select><small>vale ao reabrir</small></div>'+
      '<h3>Teclas (clique e pressione)</h3>'+Object.keys(settings.teclas).map(function(k){
        return '<div class="bfc-row"><label>'+k+'</label><button class="bfc-btn" data-key="'+k+'">'+settings.teclas[k]+'</button></div>';}).join('')+
      '<div class="bfc-row"><button class="bfc-btn" id="cfgBack">▶ Voltar ao treino</button>'+
      '<button class="bfc-btn" id="cfgReset">Zerar contadores</button></div>'+
      '<p><small>Agentes e economia da arquitetura entram nas próximas fases. Servidor grátis: fase 2.</small></p></div>';
      p.querySelectorAll('[data-w]').forEach(function(b){b.onclick=function(){switchWeapon(+b.dataset.w);panel();};});
      var bind=function(id,fn){var el=p.querySelector('#'+id); if(el)el.oninput=function(){fn(el);save();drawCross();};};
      bind('cfgCor',function(el){settings.cross.cor=el.value;});
      bind('cfgTam',function(el){settings.cross.tamanho=+el.value;});
      bind('cfgAb',function(el){settings.cross.abertura=+el.value;});
      bind('cfgEsp',function(el){settings.cross.espessura=+el.value;});
      bind('cfgPonto',function(el){settings.cross.ponto=el.checked;});
      bind('cfgSens',function(el){settings.sens=+el.value;});
      bind('cfgFov',function(el){settings.fov=+el.value;camera.fov=settings.fov;camera.updateProjectionMatrix();});
      bind('cfgQ',function(el){settings.qualidade=el.value;});
      p.querySelectorAll('[data-key]').forEach(function(b){b.onclick=function(){b.textContent='pressione…';
        var h=function(e){e.preventDefault();settings.teclas[b.dataset.key]=e.code;save();panel();
          removeEventListener('keydown',h,true);}; addEventListener('keydown',h,true);};});
      p.querySelector('#cfgBack').onclick=function(){p.style.display='none';};
      p.querySelector('#cfgReset').onclick=function(){stats={tiros:0,acertos:0,cabecas:0};hud();};
    }
    $('bfcCfgBtn').onclick=function(e){e.stopPropagation();audio();panel();};

    // Entrada: pointer lock, teclado, mouse, touch
    var aim=$('bfcAim');
    aim.addEventListener('click',function(){audio(); if(AC&&AC.state==='suspended')AC.resume();
      if(touchMode){aim.style.display='none';} else renderer.domElement.requestPointerLock();});
    document.addEventListener('pointerlockchange',function(){
      locked=document.pointerLockElement===renderer.domElement;
      aim.style.display=locked||touchMode?'none':'flex';
    });
    document.addEventListener('mousemove',function(e){ if(!locked)return;
      yaw-=e.movementX*0.0022*settings.sens; pitch-=e.movementY*0.0022*settings.sens;
      pitch=Math.max(-1.45,Math.min(1.45,pitch)); });
    renderer.domElement.addEventListener('mousedown',function(e){ if(!locked)return;
      if(e.button===0)firing=true; if(e.button===2)ads=true; });
    addEventListener('mouseup',function(e){ if(e.button===0){firing=false;shotCount=0;} if(e.button===2)ads=false; });
    renderer.domElement.addEventListener('contextmenu',function(e){e.preventDefault();});
    addEventListener('keydown',function(e){
      keys[e.code]=true;
      if(e.code===settings.teclas.recarregar)reload();
      if(e.code===settings.teclas.config){panel();}
      if(/^Digit[0-9]$/.test(e.code))switchWeapon(e.code==='Digit0'?9:+e.code.slice(5)-1);
      if(e.code==='Space')e.preventDefault();
    });
    addEventListener('keyup',function(e){keys[e.code]=false;});
    // Touch
    var joyVec={x:0,y:0};
    if('ontouchstart' in window){touchMode=true;$('bfcTouch').classList.add('on');}
    var joy=$('bfcJoy'),joyId=null,lookId=null,lastLook=null;
    joy.addEventListener('touchstart',function(e){joyId=e.changedTouches[0].identifier;audio();aim.style.display='none';},{passive:true});
    addEventListener('touchmove',function(e){
      for(var i=0;i<e.changedTouches.length;i++){var t=e.changedTouches[i];
        if(t.identifier===joyId){var r=joy.getBoundingClientRect();
          joyVec.x=Math.max(-1,Math.min(1,(t.clientX-(r.left+55))/45));
          joyVec.y=Math.max(-1,Math.min(1,(t.clientY-(r.top+55))/45));
          joy.querySelector('i').style.transform='translate('+(joyVec.x*32)+'px,'+(joyVec.y*32)+'px)';}
        else if(t.clientX>innerWidth*0.4){ if(lastLook){yaw-=(t.clientX-lastLook.x)*0.005*settings.sens;
          pitch=Math.max(-1.45,Math.min(1.45,pitch-(t.clientY-lastLook.y)*0.005*settings.sens));}
          lastLook={x:t.clientX,y:t.clientY}; lookId=t.identifier; }}
    },{passive:true});
    addEventListener('touchend',function(e){for(var i=0;i<e.changedTouches.length;i++){
      if(e.changedTouches[i].identifier===joyId){joyVec={x:0,y:0};joy.querySelector('i').style.transform='';}
      if(e.changedTouches[i].identifier===lookId)lastLook=null;}});
    var bindTouch=function(id,down,up){var el=$(id);
      el.addEventListener('touchstart',function(e){e.preventDefault();audio();aim.style.display='none';down();},{passive:false});
      el.addEventListener('touchend',function(e){e.preventDefault();if(up)up();},{passive:false});};
    bindTouch('bfcFire',function(){firing=true;},function(){firing=false;shotCount=0;});
    bindTouch('bfcJump',function(){keys[settings.teclas.pular]=true;},function(){keys[settings.teclas.pular]=false;});
    bindTouch('bfcCrouch',function(){keys[settings.teclas.agachar]=!keys[settings.teclas.agachar];});
    bindTouch('bfcReload',function(){reload();});

    var closed=false;
    $('bfcClose').onclick=function(){
      closed=true;
      if(document.pointerLockElement)document.exitPointerLock();
      document.body.style.overflow=prevOverflow;
      renderer.dispose(); root.remove();
    };
    addEventListener('resize',function(){camera.aspect=innerWidth/innerHeight;
      camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});

    function collide(p){
      var r=0.35;
      colliders.forEach(function(c){
        if(p.x>c.min.x-r&&p.x<c.max.x+r&&p.z>c.min.z-r&&p.z<c.max.z+r&&p.y-1.4<c.max.y&&p.y>c.min.y){
          var dxl=p.x-(c.min.x-r),dxr=(c.max.x+r)-p.x,dzl=p.z-(c.min.z-r),dzr=(c.max.z+r)-p.z;
          var m=Math.min(dxl,dxr,dzl,dzr);
          if(m===dxl)p.x=c.min.x-r; else if(m===dxr)p.x=c.max.x+r;
          else if(m===dzl)p.z=c.min.z-r; else p.z=c.max.z+r;
        }});
      p.x=Math.max(-30,Math.min(30,p.x)); p.z=Math.max(-30,Math.min(30,p.z));
    }

    var last=performance.now();
    function loop(now){
      if(closed)return;
      requestAnimationFrame(loop);
      var dt=Math.min(0.05,(now-last)/1000); last=now;
      var t=now/1000;
      // Alvos móveis e de reação
      targets.forEach(function(tg){
        if(!tg.visible&&now>tg.respawnAt){tg.visible=true;tg.hp=100;tg.group.visible=true;}
        if(tg.move)tg.group.position.x=tg.baseX+Math.sin(t*0.9+tg.phase)*tg.move;
        if(tg.reaction){var cyc=(t+tg.phase)%4; tg.group.visible=tg.visible&&cyc<2.2;
          tg.group.position.y=tg.group.visible?0:-2;}
      });
      var active=locked||touchMode;
      if(active&&$('bfcPanel').style.display==='none'){
        crouched=!!keys[settings.teclas.agachar];
        var slow=!!keys[settings.teclas.devagar];
        var f=(keys[settings.teclas.frente]?1:0)-(keys[settings.teclas.tras]?1:0)-joyVec.y;
        var s=(keys[settings.teclas.direita]?1:0)-(keys[settings.teclas.esquerda]?1:0)+joyVec.x;
        var len=Math.hypot(f,s)||1; f/=len; s/=len;
        var maxSpeed=(crouched?S.MOVE.agachado:slow?S.MOVE.devagar:S.MOVE.andar)*weapon().velocidade;
        var sin=Math.sin(yaw),cos=Math.cos(yaw);
        var tx=(s*cos-f*sin)*maxSpeed, tz=(-f*cos-s*sin)*maxSpeed;
        var accel=onGround?14:2.5;
        vel.x+=(tx-vel.x)*Math.min(1,accel*dt);
        vel.z+=(tz-vel.z)*Math.min(1,accel*dt);
        if(keys[settings.teclas.pular]&&onGround){vel.y=S.MOVE.pulo;onGround=false;}
        vel.y-=S.MOVE.gravidade*dt;
        pos.x+=vel.x*dt; pos.z+=vel.z*dt; pos.y+=vel.y*dt;
        var eye=crouched?S.MOVE.alturaAgachado:S.MOVE.alturaOlho;
        if(pos.y<=eye){pos.y=eye;vel.y=0;onGround=true;}
        collide(pos);
        // Passos: correr faz barulho; devagar/agachado é silencioso
        var speed=Math.hypot(vel.x,vel.z);
        if(onGround&&speed>S.MOVE.devagar+0.2){stepAcc+=speed*dt;
          if(stepAcc>2.6){stepAcc=0;noise(0.07,500,0.12);}}
        // Tiro
        var w=weapon();
        if(reloading&&now>=reloading){var need=w.pente-ammo[w.id],take=Math.min(need,reserve[w.id]);
          ammo[w.id]+=take;reserve[w.id]-=take;reloading=0;hud();}
        var interval=1000/Math.max(0.1,w.cadencia);
        if(firing&&!reloading&&now-lastShot>=interval){
          if(w.rajada){burstLeft=w.rajada;}
          shoot(now); lastShot=now;
          if(!w.projeteis&&w.tipo==='pistola'&&w.id!=='vespa')firing=false; // semiautomática
        } else if(burstLeft>1&&now-lastShot>=70){burstLeft--;shoot(now);lastShot=now;}
        if(!firing){recoilPitch*=Math.pow(0.001,dt);recoilYaw*=Math.pow(0.001,dt);
          if(Math.abs(recoilPitch)<0.0001)recoilPitch=0;}
      }
      camera.position.copy(pos);
      camera.rotation.order='YXZ';
      camera.rotation.y=yaw+recoilYaw; camera.rotation.x=pitch+recoilPitch;
      var targetFov=settings.fov/(ads?weapon().zoom:1);
      if(Math.abs(camera.fov-targetFov)>0.1){camera.fov+=(targetFov-camera.fov)*Math.min(1,dt*14);
        camera.updateProjectionMatrix();}
      vm.position.x+=(((ads?0:0.24))-vm.position.x)*Math.min(1,dt*12);
      vm.position.z+=(-0.55-vm.position.z)*Math.min(1,dt*10);
      vm.rotation.x+=(0-vm.rotation.x)*Math.min(1,dt*10);
      for(var i=tracers.length-1;i>=0;i--)if(now>tracers[i].until){
        scene.remove(tracers[i].l);tracers.splice(i,1);}
      renderer.render(scene,camera);
    }
    requestAnimationFrame(loop);
  }
})();
