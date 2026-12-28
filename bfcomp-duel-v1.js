/* BlocoFogo Competitivo — Fase 2: cliente 1x1 (duelo online).
   window.openBFCompDuel() abre o overlay fullscreen.
   Depende só de: Three.js 0.160.0 (cdnjs, sob demanda, mesmo padrão da
   fase 1) e window.BFCompShared (bfcomp-shared-v1.js). Se o Shared não
   estiver carregado, usa uma tabela mínima de reserva para não quebrar.
   Servidor autoritativo via WebSocket JSON; este cliente faz predição do
   próprio movimento, interpolação do oponente (~100 ms) e reconciliação
   suave. Não publica nada e não altera o BlocoFogo atual. */
(function () {
  'use strict';
  if (window.__bfcompDuelLoaded) return; window.__bfcompDuelLoaded = true;

  /* ---------- tabela de reserva (só se BFCompShared faltar) ---------- */
  function fallbackShared() {
    var raw = [
      ['faca','Faca de Bloco','faca',55,1.6,0,0,0,1.08],['classica','Clássica','pistola',26,6.5,12,48,1.5,1],
      ['vespa','Vespa','pistola',22,10,15,60,1.7,1],['trovao','Trovão','pistola',55,2.2,6,30,2.4,0.99],
      ['zumbido','Zumbido','smg',19,13,30,90,2,0.98],['vespeiro','Vespeiro','smg',22,11,32,96,2.2,0.97],
      ['trincheira','Trincheira','escopeta',11,1.1,6,30,2.6,0.97],['padrao','Padrão','fuzil',32,9,25,75,2.3,0.96],
      ['martelo','Martelo','fuzil',40,9.5,30,90,2.5,0.95],['rajada','Rajada','fuzil',34,9,24,72,2.4,0.96],
      ['olho','Olho','sniper',95,0.9,5,25,3,0.94],['sentenca','Sentença','sniper',150,0.55,5,25,3.6,0.92],
      ['muralha-fogo','Muralha de Fogo','metralhadora',30,10,75,150,4.5,0.9]];
    var weapons = raw.map(function (r) {
      var recoil = []; for (var i = 0; i < 30; i++) recoil.push([0, 0.006]);
      return {id:r[0],nome:r[1],tipo:r[2],dano:r[3],cadencia:r[4],pente:r[5],reserva:r[6],
        recarga:r[7],velocidade:r[8],zoom:1.2,preco:0,penetracao:0.4,spreadBase:0.0015,recoil:recoil};
    });
    return {WEAPONS:weapons,MOVE:{andar:4.6,devagar:2.3,agachado:2.0,pulo:5.2,gravidade:14,
      alturaOlho:1.62,alturaAgachado:1.15},version:'reserva'};
  }
  var S = window.BFCompShared || fallbackShared();

  /* ---------- utilidades ---------- */
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function fmtTime(sec) {
    if (sec == null || !isFinite(sec)) return '--:--';
    sec = Math.max(0, Math.ceil(sec));
    return Math.floor(sec / 60) + ':' + ('0' + (sec % 60)).slice(-2);
  }
  function angleLerp(a, b, t) {
    var d = (b - a) % (Math.PI * 2);
    if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2;
    return a + d * t;
  }
  /* fase do servidor -> categoria local (aceita variações de nome) */
  function phaseKind(p) {
    var s = String(p == null ? '' : p).toLowerCase();
    if (/count|contag|prepar|freeze|congel/.test(s)) return 'countdown';
    if (/wait|aguard|lobby|espera/.test(s)) return 'waiting';
    if (/match|partida|final|fim|ended|over/.test(s)) return 'matchEnd';
    if (/round|rodada/.test(s)) return 'roundEnd';
    if (/live|play|jogo|playing|ativo|round/.test(s)) return 'live';
    return s ? 'live' : 'waiting';
  }
  function weaponIndex(ref, fallback) {
    if (typeof ref === 'number' && S.WEAPONS[ref]) return ref;
    var id = ref && typeof ref === 'object' ? ref.id : ref;
    for (var i = 0; i < S.WEAPONS.length; i++) if (S.WEAPONS[i].id === id) return i;
    return fallback;
  }

  function loadThree(cb, onErr) {
    if (window.THREE) return cb();
    var sc = document.createElement('script');
    sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.min.js';
    sc.onload = cb;
    sc.onerror = function () { if (onErr) onErr(); };
    document.head.appendChild(sc);
  }

  window.openBFCompDuel = function () {
    if (document.getElementById('bfcompDuelRoot')) return;
    loadThree(start, function () {
      alert('Não foi possível carregar o motor 3D (Three.js). Verifique a conexão.');
    });
  };

  /* ---------- texturas procedurais (mesma família da fase 1) ---------- */
  function tex(draw) {
    var c = document.createElement('canvas'); c.width = c.height = 256;
    draw(c.getContext('2d'), 256, 256);
    var t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  function textures() {
    var terra = tex(function (g, w, h) { g.fillStyle = '#8a6f4d'; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 900; i++) { g.fillStyle = ['#7a6040','#9a7d57','#6e5638','#a8895f'][i % 4];
        g.fillRect(Math.random() * w, Math.random() * h, 3, 3); } });
    var tijolo = tex(function (g, w, h) { g.fillStyle = '#b8a894'; g.fillRect(0, 0, w, h);
      for (var y = 0; y < 8; y++) for (var x = 0; x < 4; x++) {
        g.fillStyle = ['#a34a3a','#96422f','#b05240'][(x + y) % 3];
        g.fillRect(x * 64 + (y % 2 ? 32 : 0) - 32, y * 32 + 2, 60, 28); } });
    var tabua = tex(function (g, w, h) { for (var y = 0; y < 6; y++) {
      g.fillStyle = ['#9c3d33','#8f372e','#a8453a'][y % 3]; g.fillRect(0, y * 43, w, 41);
      g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, y * 43 + 40, w, 3); } });
    var madeira = tex(function (g, w, h) { for (var y = 0; y < 4; y++) {
      g.fillStyle = ['#a97c50','#9c7147','#b3865a'][y % 3]; g.fillRect(0, y * 64, w, 62);
      g.strokeStyle = 'rgba(90,60,30,.5)'; g.strokeRect(4, y * 64 + 4, w - 8, 54); } });
    var concreto = tex(function (g, w, h) { g.fillStyle = '#9aa0a6'; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 500; i++) { g.fillStyle = i % 2 ? '#8b9197' : '#a8adb3';
        g.fillRect(Math.random() * w, Math.random() * h, 4, 4); } });
    return {terra:terra, tijolo:tijolo, tabua:tabua, madeira:madeira, concreto:concreto};
  }

  function start() {
    if (document.getElementById('bfcompDuelRoot')) return;
    var root = document.createElement('div');
    root.id = 'bfcompDuelRoot'; document.body.appendChild(root);
    var prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    root.innerHTML =
      '<div class="bfd-hud">' +
      '<div class="bfd-pill bfd-score" id="bfdScore">0 × 0<small id="bfdPhase">lobby</small></div>' +
      '<div class="bfd-pill bfd-net" id="bfdNet">sem conexão</div>' +
      '<div class="bfd-pill bfd-hp">❤ <b id="bfdHp">100</b><div class="bfd-hpbar"><i id="bfdHpBar"></i></div></div>' +
      '<div class="bfd-pill bfd-ammo"><b id="bfdAmmo">—</b><small id="bfdWeapon">—</small></div>' +
      '<svg class="bfd-cross" id="bfdCross" width="72" height="72" viewBox="0 0 72 72"></svg>' +
      '<div class="bfd-hitmark" id="bfdHitmark"></div>' +
      '<div class="bfd-dmg" id="bfdDmg"></div>' +
      '<div class="bfd-banner" id="bfdBanner"></div>' +
      '<div class="bfd-toast" id="bfdToast"></div>' +
      '<div class="bfd-hurt" id="bfdHurt"></div>' +
      '<div class="bfd-death" id="bfdDeath"><div>Você caiu<small id="bfdDeathSub">aguardando o próximo round…</small></div></div>' +
      '<button class="bfd-btn bfd-close" id="bfdClose">✕ Sair</button>' +
      '<div class="bfd-touch" id="bfdTouch"><div class="bfd-joy" id="bfdJoy"><i></i></div>' +
      '<button class="bfd-tbtn bfd-fire" id="bfdFire">◎</button>' +
      '<button class="bfd-tbtn bfd-jump" id="bfdJump">⬆</button>' +
      '<button class="bfd-tbtn bfd-crouch" id="bfdCrouch">⬇</button>' +
      '<button class="bfd-tbtn bfd-reload" id="bfdReload">R</button>' +
      '<button class="bfd-tbtn bfd-weapon" id="bfdWeaponBtn">ARMA</button></div>' +
      '<div class="bfd-aim" id="bfdAim"><div><h2>⚔ Duelo 1x1</h2>' +
      '<p><b>Clique para mirar</b></p>' +
      '<p>WASD mover · Shift devagar/silencioso · Ctrl/C agachar · Espaço pular<br>' +
      'Clique atira · botão direito mira · R recarrega · 1–9/0 e rodinha trocam de arma · Esc solta o mouse</p>' +
      '<button class="bfd-btn" id="bfdLeaveBtn">Sair da sala</button></div></div>' +
      /* lobby */
      '<div class="bfd-panel" id="bfdLobby"><div class="bfd-card">' +
      '<h2>⚔ BlocoFogo — Duelo 1x1</h2>' +
      '<p>Crie uma sala e mande o código (ou o link) para o seu oponente.</p>' +
      '<div><label for="bfdName">Seu nome</label>' +
      '<input id="bfdName" maxlength="24" placeholder="Ex.: alysson" autocomplete="off"></div>' +
      '<button class="bfd-btn bfd-btn-primary" id="bfdCreate">Criar sala</button>' +
      '<div class="bfd-divider">ou entre com um código</div>' +
      '<div class="bfd-row"><input id="bfdCode" class="bfd-code-input" maxlength="12" placeholder="CÓDIGO" autocomplete="off">' +
      '<button class="bfd-btn" id="bfdJoin">Entrar</button></div>' +
      '<div><label for="bfdServer">Servidor (wss://…)</label>' +
      '<input id="bfdServer" placeholder="wss://seu-servidor.exemplo" autocomplete="off" spellcheck="false">' +
      '<div class="bfd-hint">Endereço do servidor do duelo. Fica salvo neste aparelho; ' +
      'o link de convite já leva o servidor junto.</div></div>' +
      '<div class="bfd-warn" id="bfdWarn"></div>' +
      '<div class="bfd-status" id="bfdLobbyStatus"></div>' +
      '</div></div>' +
      /* aguardando oponente */
      '<div class="bfd-panel" id="bfdWait" style="display:none"><div class="bfd-card">' +
      '<h2>Sala criada</h2><p>Passe o código para o oponente:</p>' +
      '<div class="bfd-bigcode" id="bfdBigCode">—</div>' +
      '<button class="bfd-btn bfd-btn-primary" id="bfdCopyLink">Copiar link de convite</button>' +
      '<button class="bfd-btn" id="bfdCopyCode">Copiar código</button>' +
      '<div class="bfd-status" id="bfdWaitStatus">Aguardando oponente…</div>' +
      '<button class="bfd-btn" id="bfdCancelWait">Cancelar e voltar</button>' +
      '</div></div>' +
      /* fim de partida */
      '<div class="bfd-panel" id="bfdEnd" style="display:none"><div class="bfd-card">' +
      '<h2 id="bfdEndTitle">Fim da partida</h2>' +
      '<div class="bfd-end-score" id="bfdEndScore">0 × 0</div>' +
      '<p id="bfdEndSub"></p>' +
      '<button class="bfd-btn bfd-btn-primary" id="bfdAgain">Jogar de novo</button>' +
      '<button class="bfd-btn" id="bfdEndLeave">Sair da sala</button>' +
      '</div></div>' +
      '</div>';
    var $ = function (id) { return root.querySelector('#' + id); };
    var ac = ('AbortController' in window) ? new AbortController() : null;
    var sig = ac ? {signal: ac.signal} : undefined;
    function on(target, ev, fn, opts) {
      var o = {}; if (opts) for (var k in opts) o[k] = opts[k];
      if (ac) o.signal = ac.signal;
      target.addEventListener(ev, fn, o);
    }

    /* ---------------- estado ---------------- */
    var touchMode = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
    var ws = null, wsOpen = false, inRoom = false, isCreator = false;
    var myId = null, myName = '', enemyName = '', roomCode = '', roomToken = '';
    var serverUrl = '', phase = 'waiting', prevPhase = 'waiting', timeLeft = null;
    var scoreMe = 0, scoreFoe = 0, pingMs = null, seq = 0;
    var intentionalClose = false, reconnectTimer = null, reconnectTries = 0;
    var initialReconnect = false; /* reconectando ao abrir, com token salvo */
    var pendingAction = null; /* {kind:'create'|'join'|'reconnect', code} aguardando socket abrir */
    var mapData = null, bounds = [36, 24], colliders = []; /* {x,z,w,d,h} centro + tamanhos */
    var hp = 100, alive = true, ammoDisp = 0, reserveDisp = 0;
    var weaponIdx = weaponIndex('classica', 1);
    var pos = null, vel = null, yaw = 0, pitch = 0; /* pos = olho (predição local) */
    var crouched = false, slow = false, onGround = true, ads = false;
    var keys = {}, firing = false, locked = false, lastShot = 0, shotCount = 0;
    var recoilPitch = 0, recoilYaw = 0, reloadingUntil = 0, burstLeft = 0;
    var correction = null; /* vetor de reconciliação suave */
    var enemyBuf = [];     /* snapshots p/ interpolação (~100 ms) */
    var enemyAlive = false, enemyWeaponIdx = 1, walkPhase = 0, lastEnemyPos = null;
    var closed = false, raf = 0, inputTimer = 0, pingTimer = 0;
    var bannerTimer = 0, toastTimer = 0, dmgTimer = 0, hurtTimer = 0, hitTimer = 0;
    var lastCountdownShown = -1, bobAcc = 0;

    function weapon() { return S.WEAPONS[weaponIdx]; }
    function eyeHeight() { return crouched ? S.MOVE.alturaAgachado : S.MOVE.alturaOlho; }
    /* servidor pode mandar y dos pés (0 no chão) ou do olho (~1,62):
       pulo máximo dos pés é ~0,97 e olho agachado é 1,15, então 1,05 separa. */
    function toEyeY(y) { return (y == null ? eyeHeight() : (y <= 1.05 ? y + eyeHeight() : y)); }
    function toFeetY(y) { return (y == null ? 0 : (y > 1.05 ? y - S.MOVE.alturaOlho : y)); }

    /* ---------------- cena 3D ---------------- */
    var renderer = new THREE.WebGLRenderer({antialias: innerWidth >= 760});
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
    renderer.setSize(innerWidth, innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    root.insertBefore(renderer.domElement, root.firstChild);
    var scene = new THREE.Scene();
    scene.background = new THREE.Color(0xcfe4f2);
    scene.fog = new THREE.Fog(0xcfe4f2, 45, 120);
    var camera = new THREE.PerspectiveCamera(82, innerWidth / innerHeight, 0.05, 300);
    camera.rotation.order = 'YXZ';
    var sun = new THREE.DirectionalLight(0xfff2dd, 2.6);
    sun.position.set(24, 38, 16); sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -30; sun.shadow.camera.right = 30;
    sun.shadow.camera.top = 30; sun.shadow.camera.bottom = -30;
    scene.add(sun);
    scene.add(new THREE.HemisphereLight(0xdfefff, 0x8a6f4d, 0.9));
    var T = textures();
    pos = new THREE.Vector3(0, S.MOVE.alturaOlho, 8);
    vel = new THREE.Vector3();
    correction = new THREE.Vector3();

    function matFor(name, rx, ry) {
      var aliases = {wood:'madeira', plank:'tabua', planks:'tabua', brick:'tijolo',
        dirt:'terra', ground:'terra', concrete:'concreto', crate:'madeira', box:'madeira'};
      var key = aliases[String(name || '').toLowerCase()] || String(name || '').toLowerCase();
      if (key && key[0] === '#') return new THREE.MeshStandardMaterial({color:key, roughness:0.9});
      var t = (T[key] || T.madeira).clone(); t.needsUpdate = true;
      t.repeat.set(Math.max(1, Math.round(rx || 1)), Math.max(1, Math.round(ry || 1)));
      return new THREE.MeshStandardMaterial({map:t, roughness:0.9});
    }
    var mapGroup = null;
    function buildMap(map) {
      if (mapGroup) { scene.remove(mapGroup); disposeGroup(mapGroup); }
      mapGroup = new THREE.Group(); colliders = [];
      bounds = (map && map.bounds && map.bounds.length >= 2) ? map.bounds : [36, 24];
      var bw = bounds[0], bd = bounds[1];
      var ground = new THREE.Mesh(new THREE.PlaneGeometry(bw + 40, bd + 40),
        matFor('terra', (bw + 40) / 4, (bd + 40) / 4));
      ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; mapGroup.add(ground);
      /* perímetro visual na borda do mapa */
      var wallH = 4;
      [[0, -bd / 2 - 0.3, bw + 1.2, 0.6], [0, bd / 2 + 0.3, bw + 1.2, 0.6],
       [-bw / 2 - 0.3, 0, 0.6, bd + 1.2], [bw / 2 + 0.3, 0, 0.6, bd + 1.2]].forEach(function (w, i) {
        var m = new THREE.Mesh(new THREE.BoxGeometry(w[2], wallH, w[3]),
          matFor(i % 2 ? 'tijolo' : 'tabua', Math.max(w[2], w[3]) / 3, 1));
        m.position.set(w[0], wallH / 2, w[1]); m.castShadow = m.receiveShadow = true;
        mapGroup.add(m);
      });
      var boxes = (map && map.boxes) || [];
      boxes.forEach(function (b) {
        var w = b.w || 1, d = b.d || 1, h = b.h || 1;
        var mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d),
          matFor(b.mat, Math.max(w, d) / 2, h / 2));
        mesh.position.set(b.x || 0, h / 2, b.z || 0);
        mesh.castShadow = mesh.receiveShadow = true;
        mapGroup.add(mesh);
        colliders.push({x:b.x || 0, z:b.z || 0, w:w, d:d, h:h});
      });
      /* pinheiros decorativos fora da arena */
      for (var i = 0; i < 12; i++) {
        var a = i / 12 * Math.PI * 2;
        var px = Math.cos(a) * (bw / 2 + 7), pz = Math.sin(a) * (bd / 2 + 7);
        var trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.25, 1.6, 6),
          new THREE.MeshStandardMaterial({color:0x6e4a2a}));
        trunk.position.set(px, 0.8, pz); mapGroup.add(trunk);
        for (var k = 0; k < 3; k++) {
          var cone = new THREE.Mesh(new THREE.ConeGeometry(1.5 - k * 0.35, 2.2, 8),
            new THREE.MeshStandardMaterial({color:0x2e6b3e, roughness:1}));
          cone.position.set(px, 2.4 + k * 1.2, pz); cone.castShadow = true; mapGroup.add(cone);
        }
      }
      scene.add(mapGroup);
    }
    function disposeGroup(g) {
      g.traverse(function (o) {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          (Array.isArray(o.material) ? o.material : [o.material]).forEach(function (m) {
            if (m.map) m.map.dispose(); m.dispose();
          });
        }
      });
    }
    buildMap(null); /* chão provisório atrás do lobby */

    /* viewmodel simples (arma na mão do jogador) */
    var vm = new THREE.Group();
    var vmBody = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.11, 0.52),
      new THREE.MeshStandardMaterial({color:0x2b2f36, roughness:0.5, metalness:0.4}));
    var vmBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.3, 8),
      new THREE.MeshStandardMaterial({color:0x1c1f24, metalness:0.6, roughness:0.4}));
    vmBarrel.rotation.x = Math.PI / 2; vmBarrel.position.set(0, 0.03, -0.38);
    var vmMag = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 0.08),
      new THREE.MeshStandardMaterial({color:0x3a3f47}));
    vmMag.position.set(0, -0.12, -0.05); vmMag.rotation.x = 0.25;
    var handMat = new THREE.MeshStandardMaterial({color:0xf2c79b, roughness:0.8});
    var hand1 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.12), handMat);
    hand1.position.set(0, -0.08, 0.16);
    var hand2 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.12), handMat);
    hand2.position.set(0, -0.07, -0.28);
    vm.add(vmBody, vmBarrel, vmMag, hand1, hand2);
    vm.position.set(0.24, -0.24, -0.55);
    camera.add(vm); scene.add(camera);
    function fitViewmodel() {
      var tipo = weapon().tipo;
      var len = {faca:0.45, pistola:0.7, smg:0.9, escopeta:1.15, fuzil:1.1,
        sniper:1.45, metralhadora:1.25}[tipo] || 1;
      vm.scale.set(1, 1, len);
      vmBarrel.visible = tipo !== 'faca';
      vmMag.visible = tipo !== 'faca' && tipo !== 'escopeta';
    }

    /* oponente em blocos, articulado (andar + arma na mão) */
    function buildEnemy() {
      var g = new THREE.Group();
      var skin = new THREE.MeshStandardMaterial({color:0xf2c79b, roughness:0.8});
      var shirt = new THREE.MeshStandardMaterial({color:0xd94f4f, roughness:0.85});
      var pants = new THREE.MeshStandardMaterial({color:0x33415e, roughness:0.9});
      var head = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), skin);
      head.position.y = 1.62;
      var cap = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.1, 0.38),
        new THREE.MeshStandardMaterial({color:0x8f2f2f, roughness:0.85}));
      cap.position.y = 1.83;
      var brim = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.04, 0.2), cap.material);
      brim.position.set(0, 1.78, -0.26);
      var torso = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.72, 0.32), shirt);
      torso.position.y = 1.08;
      function limb(x, y, mat, len, thick) {
        var pivot = new THREE.Group(); pivot.position.set(x, y, 0);
        var m = new THREE.Mesh(new THREE.BoxGeometry(thick, len, thick), mat);
        m.position.y = -len / 2; pivot.add(m); g.add(pivot); return pivot;
      }
      var armL = limb(-0.36, 1.4, shirt, 0.62, 0.16);
      var armR = limb(0.36, 1.4, shirt, 0.62, 0.16);
      var legL = limb(-0.15, 0.74, pants, 0.74, 0.2);
      var legR = limb(0.15, 0.74, pants, 0.74, 0.2);
      var gun = new THREE.Group();
      var gunBody = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.1, 0.55),
        new THREE.MeshStandardMaterial({color:0x23262c, roughness:0.5, metalness:0.4}));
      gunBody.position.z = -0.18;
      var gunBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.28, 8),
        gunBody.material);
      gunBarrel.rotation.x = Math.PI / 2; gunBarrel.position.set(0, 0.02, -0.58);
      gun.add(gunBody, gunBarrel);
      gun.position.set(0, -0.62, -0.05);
      armR.add(gun);
      [head, cap, brim, torso].forEach(function (p) { p.castShadow = true; g.add(p); });
      g.traverse(function (o) { if (o.isMesh) o.castShadow = true; });
      g.visible = false;
      scene.add(g);
      return {group:g, armL:armL, armR:armR, legL:legL, legR:legR, gun:gun, torso:torso};
    }
    var enemyChar = buildEnemy();
    function fitEnemyGun() {
      var tipo = S.WEAPONS[enemyWeaponIdx].tipo;
      var len = {faca:0.4, pistola:0.65, smg:0.85, escopeta:1.1, fuzil:1.05,
        sniper:1.4, metralhadora:1.2}[tipo] || 1;
      enemyChar.gun.scale.set(1, 1, len);
    }

    /* traçantes e impactos */
    var tracers = [], particles = [];
    var particleGeo = new THREE.BoxGeometry(0.045, 0.045, 0.045);
    function tracer(from, to, color) {
      var geo = new THREE.BufferGeometry().setFromPoints([from, to]);
      var line = new THREE.Line(geo, new THREE.LineBasicMaterial(
        {color:color || 0xffd98a, transparent:true, opacity:0.95}));
      scene.add(line);
      tracers.push({line:line, until:performance.now() + 90});
    }
    function impact(p, hit) {
      var mat = new THREE.MeshBasicMaterial({color: hit ? 0xff6a4d : 0xd9c9a8});
      for (var i = 0; i < 8; i++) {
        var m = new THREE.Mesh(particleGeo, mat);
        m.position.copy(p);
        scene.add(m);
        particles.push({m:m, until:performance.now() + 380,
          vx:(Math.random() - 0.5) * 2.4, vy:Math.random() * 2.2, vz:(Math.random() - 0.5) * 2.4});
      }
    }

    /* ---------------- áudio sintetizado ---------------- */
    var AC = null, master = null;
    function audio() {
      if (AC) { if (AC.state === 'suspended') AC.resume(); return; }
      try {
        AC = new (window.AudioContext || window.webkitAudioContext)();
        var comp = AC.createDynamicsCompressor();
        master = AC.createGain(); master.gain.value = 0.5;
        master.connect(comp); comp.connect(AC.destination);
      } catch (e) { /* sem áudio, segue o jogo */ }
    }
    function noiseSnd(dur, freq, gain, type) {
      if (!AC) return;
      var n = AC.createBufferSource();
      var b = AC.createBuffer(1, Math.max(1, AC.sampleRate * dur), AC.sampleRate);
      var d = b.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
      n.buffer = b;
      var f = AC.createBiquadFilter(); f.type = type || 'lowpass'; f.frequency.value = freq;
      var g = AC.createGain(); g.gain.value = gain;
      n.connect(f); f.connect(g); g.connect(master); n.start();
    }
    function toneSnd(f0, f1, dur, gain) {
      if (!AC) return;
      var o = AC.createOscillator(), g = AC.createGain();
      o.frequency.setValueAtTime(f0, AC.currentTime);
      o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), AC.currentTime + dur);
      g.gain.setValueAtTime(gain, AC.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + dur);
      o.connect(g); g.connect(master); o.start(); o.stop(AC.currentTime + dur);
    }
    function shotSound(tipo, vol) {
      noiseSnd(0.14, tipo === 'sniper' ? 900 : 1600, 0.5 * vol);
      toneSnd(150, 52, 0.12, 0.35 * vol);
    }

    /* ---------------- HUD / avisos ---------------- */
    function drawCross(gap) {
      var cx = 36, cy = 36, t = 9, a = 4 + (gap || 0);
      var lines = [[cx,cy-a-t,cx,cy-a],[cx,cy+a,cx,cy+a+t],[cx-a-t,cy,cx-a,cy],[cx+a,cy,cx+a+t,cy]];
      var out = '';
      [5, 2].forEach(function (w) {
        var cor = w === 5 ? '#000' : '#43d9c0';
        lines.forEach(function (l) {
          out += '<line x1="' + l[0] + '" y1="' + l[1] + '" x2="' + l[2] + '" y2="' + l[3] +
            '" stroke="' + cor + '" stroke-width="' + w + '" stroke-linecap="round"/>';
        });
      });
      out += '<circle cx="36" cy="36" r="3.4" fill="#000"/><circle cx="36" cy="36" r="1.8" fill="#43d9c0"/>';
      $('bfdCross').innerHTML = out;
    }
    var lastCrossGap = -1, lastScoreTxt = '', lastNetTxt = '';
    function hud() {
      var w = weapon();
      $('bfdHp').textContent = Math.max(0, Math.round(hp));
      var bar = $('bfdHpBar');
      bar.style.width = clamp(hp, 0, 100) + '%';
      bar.style.background = hp > 50 ? '#43d9c0' : hp > 25 ? '#ffd24d' : '#ff6a4d';
      $('bfdAmmo').textContent = w.pente ? ammoDisp + ' / ' + reserveDisp : '∞';
      $('bfdWeapon').textContent = w.nome + (reloadingUntil > performance.now() ? ' · recarregando…' : '');
      var phaseTxt = {waiting:'aguardando oponente', countdown:'preparar…',
        live:'ao vivo', roundEnd:'fim do round', matchEnd:'fim da partida'}[phase] || phase;
      var scoreTxt = (myName || 'Você') + ' ' + scoreMe + ' × ' + scoreFoe + ' ' +
        (enemyName || 'Oponente') + '|' + phaseTxt + ' · ' + fmtTime(timeLeft);
      if (scoreTxt !== lastScoreTxt) {
        lastScoreTxt = scoreTxt;
        $('bfdScore').childNodes[0].textContent =
          (myName || 'Você') + ' ' + scoreMe + ' × ' + scoreFoe + ' ' + (enemyName || 'Oponente');
        $('bfdPhase').textContent = phaseTxt + ' · ' + fmtTime(timeLeft);
      }
      var netTxt = !inRoom ? 'sem conexão'
        : 'sala ' + roomCode + ' · ping ' + (pingMs == null ? '—' : Math.round(pingMs) + ' ms');
      if (netTxt !== lastNetTxt) { lastNetTxt = netTxt; $('bfdNet').textContent = netTxt; }
    }
    function banner(html, ms) {
      var b = $('bfdBanner'); b.innerHTML = html; b.style.opacity = 1;
      clearTimeout(bannerTimer);
      bannerTimer = setTimeout(function () { b.style.opacity = 0; }, ms || 2200);
    }
    function toast(txt, ms) {
      var t = $('bfdToast'); t.textContent = txt; t.style.opacity = 1;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { t.style.opacity = 0; }, ms || 2600);
    }
    function showWarn(txt) {
      var w = $('bfdWarn');
      w.textContent = txt || ''; w.style.display = txt ? 'block' : 'none';
    }
    function lobbyStatus(txt) { $('bfdLobbyStatus').textContent = txt || ''; }
    function showPanel(id) {
      ['bfdLobby', 'bfdWait', 'bfdEnd'].forEach(function (p) {
        $(p).style.display = p === id ? 'flex' : 'none';
      });
      updateAim();
    }
    function panelsOpen() {
      return $('bfdLobby').style.display !== 'none' ||
             $('bfdWait').style.display !== 'none' ||
             $('bfdEnd').style.display !== 'none';
    }
    function updateAim() {
      var show = inRoom && !locked && !touchMode && !panelsOpen() &&
        (phase === 'live' || phase === 'countdown' || phase === 'roundEnd');
      $('bfdAim').style.display = show ? 'flex' : 'none';
    }

    /* ---------------- sessão / configuração ---------------- */
    var LS_SERVER = 'bfcompServer', LS_NAME = 'bfcompName', SS_SESSION = 'bfcompDuelSession';
    function lsGet(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
    function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
    function saveSession() {
      try { sessionStorage.setItem(SS_SESSION, JSON.stringify(
        {code:roomCode, token:roomToken, server:serverUrl, name:myName})); } catch (e) {}
    }
    function loadSession() {
      try { return JSON.parse(sessionStorage.getItem(SS_SESSION) || 'null'); }
      catch (e) { return null; }
    }
    function clearSession() { try { sessionStorage.removeItem(SS_SESSION); } catch (e) {} }

    function normalizeServer(raw) {
      var s = String(raw || '').trim();
      if (!s) return '';
      if (/^https:\/\//i.test(s)) s = 'wss://' + s.slice(8);
      else if (/^http:\/\//i.test(s)) s = 'ws://' + s.slice(7);
      else if (!/^wss?:\/\//i.test(s)) s = 'wss://' + s;
      try {
        var u = new URL(s);
        if (u.protocol !== 'ws:' && u.protocol !== 'wss:') return '';
        return u.href.replace(/\/$/, '');
      } catch (e) { return ''; }
    }
    function inviteLink() {
      var base = location.origin && location.origin !== 'null'
        ? location.origin + location.pathname
        : location.href.split(/[?#]/)[0];
      return base + '?duelo=' + encodeURIComponent(roomCode) +
        '&server=' + encodeURIComponent(serverUrl);
    }
    function copyText(txt, okMsg) {
      function done() { toast(okMsg); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(done, function () { fallbackCopy(); });
      } else fallbackCopy();
      function fallbackCopy() {
        var ta = document.createElement('textarea');
        ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); }
        catch (e) { toast('Copie manualmente: ' + txt, 5000); }
        ta.remove();
      }
    }

    /* ---------------- rede ---------------- */
    function send(obj) {
      if (ws && wsOpen) { try { ws.send(JSON.stringify(obj)); } catch (e) {} }
    }
    function connect(action) {
      pendingAction = action;
      intentionalClose = false;
      if (ws) { try { ws.close(); } catch (e) {} ws = null; wsOpen = false; }
      var socket;
      try { socket = new WebSocket(serverUrl); }
      catch (e) { showWarn('Endereço do servidor inválido: ' + serverUrl); return; }
      ws = socket;
      socket.onopen = function () {
        if (ws !== socket) return;
        wsOpen = true; reconnectTries = 0;
        var a = pendingAction; pendingAction = null;
        if (!a) return;
        if (a.kind === 'create') send({t:'create', name:myName});
        else if (a.kind === 'join') send({t:'join', code:a.code, name:myName});
        else if (a.kind === 'reconnect') send({t:'reconnect', code:a.code, token:roomToken});
      };
      socket.onmessage = function (ev) {
        if (ws !== socket) return;
        var msg; try { msg = JSON.parse(ev.data); } catch (e) { return; }
        handleMessage(msg);
      };
      socket.onerror = function () { /* onclose trata */ };
      socket.onclose = function () {
        if (ws !== socket) return;
        wsOpen = false; ws = null;
        if (closed || intentionalClose) return;
        var hadPending = !!pendingAction; pendingAction = null;
        if (inRoom && roomCode && roomToken) scheduleReconnect();
        else if (hadPending || !inRoom) {
          showPanel('bfdLobby');
          showWarn('Não foi possível conectar ao servidor. Confira o endereço (wss://…) e tente de novo.');
          lobbyStatus('');
          setLobbyBusy(false);
        }
      };
    }
    function scheduleReconnect() {
      if (reconnectTimer || closed) return;
      reconnectTries++;
      if (reconnectTries > (initialReconnect ? 3 : 12)) {
        var wasInitial = initialReconnect; initialReconnect = false;
        if (wasInitial) clearSession();
        leaveRoom(false);
        showPanel('bfdLobby');
        showWarn(wasInitial
          ? 'Não foi possível retomar a sala anterior (sessão expirada ou servidor fora do ar). Crie ou entre numa sala.'
          : 'Conexão perdida. Entre de novo com o código da sala.');
        return;
      }
      var wait = Math.min(8000, 800 * Math.pow(1.7, reconnectTries - 1));
      toast('Conexão caiu — reconectando… (' + reconnectTries + ')', wait + 600);
      reconnectTimer = setTimeout(function () {
        reconnectTimer = null;
        if (!closed && inRoom) connect({kind:'reconnect', code:roomCode});
      }, wait);
    }
    function setLobbyBusy(busy) {
      $('bfdCreate').disabled = busy; $('bfdJoin').disabled = busy;
    }
    function readLobbyInputs() {
      myName = $('bfdName').value.trim() || 'Jogador';
      lsSet(LS_NAME, myName);
      var raw = $('bfdServer').value;
      if (!raw.trim()) {
        showWarn('Configure o servidor do duelo (campo "Servidor (wss://…)") para criar ou entrar numa sala.');
        $('bfdServer').focus();
        return false;
      }
      serverUrl = normalizeServer(raw);
      if (!serverUrl) {
        showWarn('Endereço do servidor inválido. Use algo como wss://seu-servidor.exemplo');
        $('bfdServer').focus();
        return false;
      }
      $('bfdServer').value = serverUrl;
      lsSet(LS_SERVER, serverUrl);
      showWarn('');
      return true;
    }
    function startCreate() {
      audio();
      if (!readLobbyInputs()) return;
      isCreator = true; setLobbyBusy(true);
      lobbyStatus('Conectando ao servidor…');
      connect({kind:'create'});
    }
    function startJoin(code) {
      audio();
      if (!readLobbyInputs()) return;
      code = String(code || $('bfdCode').value || '').trim().toUpperCase();
      if (!code) { showWarn('Digite o código da sala para entrar.'); $('bfdCode').focus(); return; }
      $('bfdCode').value = code;
      isCreator = false; setLobbyBusy(true);
      lobbyStatus('Conectando ao servidor…');
      connect({kind:'join', code:code});
    }
    function leaveRoom(clearSaved) {
      intentionalClose = true;
      clearTimeout(reconnectTimer); reconnectTimer = null;
      if (ws) { try { ws.close(); } catch (e) {} ws = null; wsOpen = false; }
      inRoom = false; roomToken = ''; pingMs = null;
      enemyBuf = []; enemyChar.group.visible = false;
      $('bfdDeath').style.display = 'none';
      if (clearSaved) clearSession();
      setLobbyBusy(false);
      hud(); updateAim();
    }

    /* placar e vencedor podem vir em formatos variados; normaliza aqui */
    function parseScore(score) {
      if (!score) return;
      if (Array.isArray(score)) {
        if (myId === 1) { scoreMe = score[1] || 0; scoreFoe = score[0] || 0; }
        else { scoreMe = score[0] || 0; scoreFoe = score[1] || 0; }
        return;
      }
      if (typeof score === 'object') {
        if ('you' in score || 'enemy' in score) {
          scoreMe = score.you || 0; scoreFoe = score.enemy || 0; return;
        }
        if ('me' in score || 'foe' in score) {
          scoreMe = score.me || 0; scoreFoe = score.foe || 0; return;
        }
        var keysAB = ('a' in score || 'b' in score) ? ['a', 'b']
          : ('p1' in score || 'p2' in score) ? ['p1', 'p2'] : null;
        if (keysAB) {
          var mineFirst = myId !== 1 && myId !== 'b' && myId !== 'p2';
          scoreMe = score[mineFirst ? keysAB[0] : keysAB[1]] || 0;
          scoreFoe = score[mineFirst ? keysAB[1] : keysAB[0]] || 0;
          return;
        }
        if (myId != null && myId in score) {
          scoreMe = score[myId] || 0;
          for (var k in score) if (String(k) !== String(myId)) scoreFoe = score[k] || 0;
        }
      }
    }
    function isMe(ref) {
      if (ref == null) return false;
      if (ref === 'you' || ref === 'me') return true;
      if (myId != null && String(ref) === String(myId)) return true;
      if (myName && ref === myName && ref !== enemyName) return true;
      return false;
    }

    function enterRoom(msg) {
      inRoom = true; initialReconnect = false;
      roomCode = String(msg.code || roomCode || '').toUpperCase();
      if (msg.token) roomToken = msg.token;
      if (msg.you != null) myId = (typeof msg.you === 'object') ? (msg.you.id != null ? msg.you.id : myId) : msg.you;
      if (msg.map) { mapData = msg.map; buildMap(mapData); }
      saveSession();
      setLobbyBusy(false);
      scoreMe = 0; scoreFoe = 0; enemyBuf = []; lastCountdownShown = -1;
      $('bfdBigCode').textContent = roomCode || '—';
      $('bfdWaitStatus').textContent = isCreator
        ? 'Aguardando oponente entrar com o código…'
        : 'Você entrou. Aguardando o início…';
      showPanel('bfdWait');
      hud();
    }

    function handleMessage(msg) {
      if (!msg || !msg.t) return;
      switch (msg.t) {
        case 'created': isCreator = true; enterRoom(msg); break;
        case 'joined': enterRoom(msg); break;
        case 'opponentJoined':
          enemyName = msg.name || enemyName || 'Oponente';
          toast(enemyName + ' entrou na sala!');
          $('bfdWaitStatus').textContent = enemyName + ' entrou! Preparando…';
          hud();
          break;
        case 'opponentLeft':
          enemyName = ''; enemyBuf = []; enemyChar.group.visible = false;
          banner('Oponente saiu<small>aguardando outro jogador com o código ' + esc(roomCode) + '</small>', 3200);
          if (phase !== 'matchEnd') showPanel('bfdWait');
          $('bfdWaitStatus').textContent = 'O oponente saiu. Aguardando outro jogador…';
          hud();
          break;
        case 'state': onState(msg); break;
        case 'shot': onShot(msg); break;
        case 'roundEnd': {
          parseScore(msg.score);
          var draw = msg.winner == null || /draw|empate/i.test(String(msg.winner));
          banner((draw ? 'Round empatado' : isMe(msg.winner) ? '🏆 Round seu!' : 'Round do oponente') +
            '<small>' + scoreMe + ' × ' + scoreFoe + '</small>', 2600);
          toneSnd(isMe(msg.winner) ? 660 : 330, isMe(msg.winner) ? 990 : 220, 0.25, 0.15);
          hud();
          break;
        }
        case 'matchEnd': {
          parseScore(msg.score);
          phase = 'matchEnd';
          clearSession(); /* partida acabou: não reconectar sozinho depois */
          if (document.pointerLockElement) document.exitPointerLock();
          $('bfdEndTitle').textContent =
            (msg.winner == null || /draw|empate/i.test(String(msg.winner))) ? 'Empate'
            : isMe(msg.winner) ? '🏆 Você venceu!' : 'Derrota';
          $('bfdEndScore').textContent = scoreMe + ' × ' + scoreFoe;
          $('bfdEndSub').textContent = (myName || 'Você') + ' × ' + (enemyName || 'Oponente') +
            ' · sala ' + roomCode;
          showPanel('bfdEnd');
          toneSnd(isMe(msg.winner) ? 523 : 262, isMe(msg.winner) ? 1046 : 196, 0.45, 0.18);
          hud();
          break;
        }
        case 'pong':
          if (msg.ts) pingMs = Math.max(0, Date.now() - msg.ts);
          hud();
          break;
        case 'error': {
          var txt = msg.msg || 'Erro do servidor.';
          if (initialReconnect) {
            initialReconnect = false;
            leaveRoom(true);
            showPanel('bfdLobby');
            showWarn('Não foi possível retomar a sala anterior: ' + txt);
            lobbyStatus('');
          } else if (!inRoom) {
            setLobbyBusy(false);
            showPanel('bfdLobby');
            showWarn(txt);
            lobbyStatus('');
            if (/token|reconect|sess/i.test(txt)) clearSession();
          } else toast(txt, 4200);
          break;
        }
      }
    }

    function onState(msg) {
      prevPhase = phase;
      phase = phaseKind(msg.phase);
      if (msg.timeLeft != null) timeLeft = msg.timeLeft;
      parseScore(msg.score);
      var you = msg.you || {};
      if (you.hp != null) hp = you.hp;
      var wasAlive = alive;
      if (you.alive != null) alive = !!you.alive;
      if (you.weapon != null && phase !== 'live') weaponIdx = weaponIndex(you.weapon, weaponIdx);
      if (you.ammo != null) ammoDisp = you.ammo;
      if (you.reserve != null) reserveDisp = you.reserve;
      if (you.name) myName = you.name;
      /* posição: snap no spawn/contagem/morte; reconciliação suave no jogo */
      if (you.x != null && you.z != null) {
        var serverPos = new THREE.Vector3(you.x, toEyeY(you.y), you.z);
        var dist = pos.distanceTo(serverPos);
        var spawning = phase === 'countdown' || phase === 'waiting' ||
          (alive && !wasAlive) || dist > 3.5;
        if (spawning) {
          pos.copy(serverPos); vel.set(0, 0, 0); correction.set(0, 0, 0);
          if (you.yaw != null && (phase === 'countdown' || phase === 'waiting')) yaw = you.yaw;
        } else {
          correction.copy(serverPos).sub(pos);
          if (correction.length() < 0.02) correction.set(0, 0, 0);
        }
      }
      if (!alive && wasAlive && phase === 'live') {
        firing = false;
        $('bfdDeath').style.display = 'flex';
      }
      if (alive) $('bfdDeath').style.display = 'none';
      /* oponente: buffer p/ interpolação; null = sem linha de visão */
      if (msg.enemy) {
        var e = msg.enemy;
        enemyAlive = e.alive !== false;
        if (e.weapon != null) { enemyWeaponIdx = weaponIndex(e.weapon, enemyWeaponIdx); fitEnemyGun(); }
        if (e.name) enemyName = e.name;
        enemyBuf.push({t:performance.now(), x:e.x, y:toFeetY(e.y), z:e.z,
          yaw:e.yaw || 0, pitch:e.pitch || 0, hp:e.hp, alive:enemyAlive});
        var cutoff = performance.now() - 600;
        while (enemyBuf.length > 2 && enemyBuf[0].t < cutoff) enemyBuf.shift();
      } else {
        enemyBuf = []; enemyAlive = false; enemyChar.group.visible = false;
      }
      /* painéis conforme a fase */
      if (phase === 'countdown' || phase === 'live' || phase === 'roundEnd') {
        if ($('bfdWait').style.display !== 'none' || $('bfdLobby').style.display !== 'none')
          showPanel(null);
      } else if (phase === 'waiting' && inRoom && $('bfdEnd').style.display === 'none') {
        if (!panelsOpen()) showPanel('bfdWait');
      }
      if (phase === 'countdown' && timeLeft != null) {
        var n = Math.ceil(timeLeft);
        if (n !== lastCountdownShown && n >= 0 && n <= 10) {
          lastCountdownShown = n;
          if (n > 0) { banner(String(n), 900); toneSnd(440, 440, 0.09, 0.12); }
        }
      }
      if (phase === 'live' && prevPhase === 'countdown') {
        banner('VALENDO!', 900); toneSnd(880, 880, 0.14, 0.16);
        lastCountdownShown = -1;
      }
      fitViewmodel();
      hud(); updateAim();
    }

    function onShot(msg) {
      var mine = isMe(msg.from);
      var hitPoint = (msg.x != null && msg.y != null && msg.z != null)
        ? new THREE.Vector3(msg.x, msg.y, msg.z) : null;
      if (mine) {
        if (hitPoint) {
          var origin = pos.clone(); origin.y -= 0.12;
          tracer(origin, hitPoint, 0xffd98a);
          impact(hitPoint, !!msg.hit);
        }
        if (msg.hit) {
          var dmgEl = $('bfdDmg');
          dmgEl.textContent = (msg.region === 'cabeca' ? '💥 ' : '') + (msg.dmg != null ? msg.dmg : '');
          dmgEl.style.color = msg.region === 'cabeca' ? '#ff6a4d' : '#ffd24d';
          dmgEl.style.opacity = 1;
          clearTimeout(dmgTimer);
          dmgTimer = setTimeout(function () { dmgEl.style.opacity = 0; }, 550);
          var hm = $('bfdHitmark'); hm.style.opacity = 1;
          clearTimeout(hitTimer);
          hitTimer = setTimeout(function () { hm.style.opacity = 0; }, 160);
          toneSnd(980, 620, 0.07, 0.14);
        }
      } else {
        var ePos = enemyChar.group.visible ? enemyChar.group.position : null;
        if (hitPoint && ePos) {
          var from = ePos.clone(); from.y += 1.45;
          tracer(from, hitPoint, 0xff9a7a);
          impact(hitPoint, !!msg.hit);
        } else if (hitPoint) impact(hitPoint, !!msg.hit);
        var dist = ePos ? pos.distanceTo(ePos) : 18;
        shotSound(S.WEAPONS[enemyWeaponIdx].tipo, clamp(14 / Math.max(4, dist), 0.12, 0.8));
        if (msg.hit) {
          var hurt = $('bfdHurt'); hurt.style.opacity = 1;
          clearTimeout(hurtTimer);
          hurtTimer = setTimeout(function () { hurt.style.opacity = 0; }, 320);
          toneSnd(160, 70, 0.16, 0.25);
          if (msg.dmg != null) toast('-' + msg.dmg + ' de vida', 900);
        }
      }
    }

    /* ---------------- entrada (teclado/mouse/touch) ---------------- */
    var joyVec = {x:0, y:0}, joyId = null, lookId = null, lastLook = null;
    var touchCrouch = false;
    function inputActive() {
      return inRoom && alive && phase === 'live' && !panelsOpen() && (locked || touchMode);
    }
    function inputAxes() {
      if (!inputActive()) return {f:0, s:0};
      var f = (keys.KeyW ? 1 : 0) - (keys.KeyS ? 1 : 0) - joyVec.y;
      var s = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0) + joyVec.x;
      return {f:clamp(f, -1, 1), s:clamp(s, -1, 1)};
    }
    function wantCrouch() {
      return (locked || touchMode) && !!(keys.ControlLeft || keys.ControlRight || keys.KeyC || touchCrouch);
    }
    function wantSlow() { return !!(keys.ShiftLeft || keys.ShiftRight); }
    function wantJump() { return inputActive() && !!keys.Space; }

    function sendInput() {
      if (!inRoom || !wsOpen) return;
      var ax = inputAxes();
      /* mx = lateral (direita +), mz = frente (+), nos eixos do jogador;
         o servidor gira pelo yaw. */
      send({t:'input', seq:++seq, mx:+ax.s.toFixed(3), mz:+ax.f.toFixed(3),
        yaw:yaw, pitch:pitch, jump:wantJump(), crouch:wantCrouch() && phase === 'live',
        slow:wantSlow(), weapon:weapon().id});
    }

    function switchWeapon(i) {
      weaponIdx = ((i % S.WEAPONS.length) + S.WEAPONS.length) % S.WEAPONS.length;
      shotCount = 0; reloadingUntil = 0;
      fitViewmodel(); hud(); sendInput();
      toast(weapon().nome, 700);
    }
    function reload() {
      var w = weapon(), now = performance.now();
      if (!w.pente || reloadingUntil > now || ammoDisp >= w.pente) return;
      send({t:'reload'}); /* servidor confirma munição no state */
      reloadingUntil = now + w.recarga * 1000;
      noiseSnd(0.1, 1200, 0.2);
      hud();
    }
    function shootLocal(now) {
      var w = weapon();
      if (w.pente && ammoDisp <= 0) {
        noiseSnd(0.05, 3000, 0.15, 'highpass');
        firing = false; reload(); return;
      }
      if (w.pente) ammoDisp--; /* otimista; o state corrige */
      send({t:'shoot', weapon:w.id, yaw:yaw + recoilYaw, pitch:pitch + recoilPitch});
      var pat = (w.recoil && w.recoil[Math.min(shotCount, w.recoil.length - 1)]) || [0, 0.006];
      recoilYaw += pat[0]; recoilPitch += pat[1]; shotCount++;
      vm.position.z = -0.48; vm.rotation.x = 0.06;
      shotSound(w.tipo, 1);
      if (w.tipo === 'pistola' && w.id !== 'vespa' || w.tipo === 'sniper' ||
          w.tipo === 'escopeta' || w.tipo === 'faca') firing = false; /* semiautomática */
      hud();
    }

    on(document, 'pointerlockchange', function () {
      locked = document.pointerLockElement === renderer.domElement;
      if (!locked) { keys = {}; firing = false; ads = false; }
      updateAim();
    });
    on(document, 'mousemove', function (e) {
      if (!locked) return;
      yaw -= e.movementX * 0.0022;
      pitch = clamp(pitch - e.movementY * 0.0022, -1.45, 1.45);
    });
    on(renderer.domElement, 'mousedown', function (e) {
      if (!locked) return;
      if (e.button === 0 && inputActive()) firing = true;
      if (e.button === 2) ads = true;
    });
    on(window, 'mouseup', function (e) {
      if (e.button === 0) { firing = false; shotCount = 0; }
      if (e.button === 2) ads = false;
    });
    on(renderer.domElement, 'contextmenu', function (e) { e.preventDefault(); });
    on(window, 'wheel', function (e) {
      if (!locked || panelsOpen()) return;
      switchWeapon(weaponIdx + (e.deltaY > 0 ? 1 : -1));
    }, {passive:true});
    on(window, 'keydown', function (e) {
      var tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      keys[e.code] = true;
      if (e.code === 'Space') e.preventDefault();
      if (!inRoom || panelsOpen()) return;
      if (e.code === 'KeyR') reload();
      if (/^Digit[0-9]$/.test(e.code))
        switchWeapon(e.code === 'Digit0' ? 9 : +e.code.slice(5) - 1);
    });
    on(window, 'keyup', function (e) { keys[e.code] = false; });
    on(window, 'blur', function () { keys = {}; firing = false; ads = false; });
    on(window, 'resize', function () {
      camera.aspect = innerWidth / innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight);
    });

    /* touch: joystick à esquerda, olhar arrastando à direita, botões nas bordas */
    var joy = $('bfdJoy');
    on(joy, 'touchstart', function (e) {
      joyId = e.changedTouches[0].identifier; audio();
    }, {passive:true});
    on(root, 'touchmove', function (e) {
      for (var i = 0; i < e.changedTouches.length; i++) {
        var t = e.changedTouches[i];
        if (t.identifier === joyId) {
          var r = joy.getBoundingClientRect();
          joyVec.x = clamp((t.clientX - (r.left + 55)) / 45, -1, 1);
          joyVec.y = clamp((t.clientY - (r.top + 55)) / 45, -1, 1);
          joy.querySelector('i').style.transform =
            'translate(' + joyVec.x * 32 + 'px,' + joyVec.y * 32 + 'px)';
        } else if (inRoom && !panelsOpen() && t.clientX > innerWidth * 0.4) {
          if (lastLook && t.identifier === lookId) {
            yaw -= (t.clientX - lastLook.x) * 0.005;
            pitch = clamp(pitch - (t.clientY - lastLook.y) * 0.005, -1.45, 1.45);
          }
          lookId = t.identifier; lastLook = {x:t.clientX, y:t.clientY};
        }
      }
      if (inRoom && !panelsOpen()) e.preventDefault();
    }, {passive:false});
    on(root, 'touchend', function (e) {
      for (var i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === joyId) {
          joyVec = {x:0, y:0}; joyId = null;
          joy.querySelector('i').style.transform = '';
        }
        if (e.changedTouches[i].identifier === lookId) { lookId = null; lastLook = null; }
      }
    }, {passive:true});
    function bindTouch(id, down, up) {
      var el = $(id);
      on(el, 'touchstart', function (e) { e.preventDefault(); audio(); down(); }, {passive:false});
      on(el, 'touchend', function (e) { e.preventDefault(); if (up) up(); }, {passive:false});
    }
    bindTouch('bfdFire', function () { if (inputActive()) firing = true; },
      function () { firing = false; shotCount = 0; });
    bindTouch('bfdJump', function () { keys.Space = true; }, function () { keys.Space = false; });
    bindTouch('bfdCrouch', function () { touchCrouch = !touchCrouch; });
    bindTouch('bfdReload', function () { reload(); });
    bindTouch('bfdWeaponBtn', function () { switchWeapon(weaponIdx + 1); });

    /* ---------------- lobby: fiação e convite ---------------- */
    $('bfdCreate').onclick = startCreate;
    $('bfdJoin').onclick = function () { startJoin(); };
    ['bfdName', 'bfdCode', 'bfdServer'].forEach(function (id) {
      on($(id), 'keydown', function (e) {
        if (e.key !== 'Enter') return;
        if ($('bfdCode').value.trim()) startJoin(); else startCreate();
      });
    });
    $('bfdCopyLink').onclick = function () { copyText(inviteLink(), 'Link de convite copiado!'); };
    $('bfdCopyCode').onclick = function () { copyText(roomCode, 'Código copiado!'); };
    $('bfdCancelWait').onclick = function () {
      leaveRoom(true); showPanel('bfdLobby'); lobbyStatus('');
    };
    function leaveToLobby() {
      if (document.pointerLockElement) document.exitPointerLock();
      leaveRoom(true); showPanel('bfdLobby'); lobbyStatus('');
    }
    $('bfdLeaveBtn').onclick = function (e) { e.stopPropagation(); leaveToLobby(); };
    $('bfdEndLeave').onclick = leaveToLobby;
    $('bfdAgain').onclick = function () {
      /* sem mensagem de revanche no protocolo: entra de novo na mesma sala
         e o servidor reinicia a partida (se recusar, cai no lobby com erro) */
      audio();
      scoreMe = 0; scoreFoe = 0; phase = 'waiting'; enemyBuf = [];
      $('bfdBigCode').textContent = roomCode || '—';
      $('bfdWaitStatus').textContent = 'Pedindo revanche na sala ' + roomCode + '…';
      showPanel('bfdWait');
      if (ws && wsOpen) send({t:'join', code:roomCode, name:myName});
      else connect({kind:'join', code:roomCode});
      hud();
    };
    on($('bfdAim'), 'click', function () {
      audio();
      if (!touchMode) renderer.domElement.requestPointerLock();
      else updateAim();
    });

    var params = new URLSearchParams(location.search);
    var inviteCode = (params.get('duelo') || '').trim().toUpperCase();
    var inviteServer = params.get('server') || '';
    $('bfdName').value = lsGet(LS_NAME);
    $('bfdServer').value = inviteServer || lsGet(LS_SERVER);
    if (inviteServer) lsSet(LS_SERVER, normalizeServer(inviteServer) || inviteServer);
    if (inviteCode) {
      $('bfdCode').value = inviteCode;
      lobbyStatus('Convite detectado para a sala ' + inviteCode +
        '. Confira seu nome e toque em Entrar.');
    }
    if (!$('bfdServer').value.trim())
      showWarn('Servidor do duelo ainda não configurado: preencha o campo "Servidor (wss://…)" ' +
        'ou abra um link de convite, que já traz o servidor.');
    /* reconexão automática ao reabrir (token da sessão), salvo se o convite
       for para outra sala */
    var saved = loadSession();
    if (saved && saved.code && saved.token && saved.server &&
        (!inviteCode || inviteCode === String(saved.code).toUpperCase())) {
      myName = saved.name || $('bfdName').value.trim() || 'Jogador';
      $('bfdName').value = myName;
      roomCode = String(saved.code).toUpperCase();
      roomToken = saved.token;
      serverUrl = normalizeServer(saved.server) || saved.server;
      $('bfdServer').value = serverUrl;
      inRoom = true; initialReconnect = true;
      $('bfdBigCode').textContent = roomCode;
      $('bfdWaitStatus').textContent = 'Reconectando à sala ' + roomCode + '…';
      showPanel('bfdWait');
      connect({kind:'reconnect', code:roomCode});
    }

    /* ---------------- timers de rede ---------------- */
    inputTimer = setInterval(sendInput, 33);           /* ~30 Hz */
    pingTimer = setInterval(function () {
      if (wsOpen) send({t:'ping', ts:Date.now()});
    }, 2000);

    /* ---------------- predição local + colisão simples ---------------- */
    function supportAt(x, z, maxTop) {
      var support = 0;
      for (var i = 0; i < colliders.length; i++) {
        var c = colliders[i];
        if (Math.abs(x - c.x) <= c.w / 2 + 0.15 && Math.abs(z - c.z) <= c.d / 2 + 0.15 &&
            c.h <= maxTop && c.h > support) support = c.h;
      }
      return support;
    }
    function collideHorizontal(p, feetY) {
      var r = 0.35;
      for (var i = 0; i < colliders.length; i++) {
        var c = colliders[i];
        if (c.h <= feetY + 0.55) continue; /* baixo o bastante p/ subir */
        var minX = c.x - c.w / 2 - r, maxX = c.x + c.w / 2 + r;
        var minZ = c.z - c.d / 2 - r, maxZ = c.z + c.d / 2 + r;
        if (p.x > minX && p.x < maxX && p.z > minZ && p.z < maxZ) {
          var dxl = p.x - minX, dxr = maxX - p.x, dzl = p.z - minZ, dzr = maxZ - p.z;
          var m = Math.min(dxl, dxr, dzl, dzr);
          if (m === dxl) p.x = minX; else if (m === dxr) p.x = maxX;
          else if (m === dzl) p.z = minZ; else p.z = maxZ;
        }
      }
      p.x = clamp(p.x, -bounds[0] / 2 + r, bounds[0] / 2 - r);
      p.z = clamp(p.z, -bounds[1] / 2 + r, bounds[1] / 2 - r);
    }
    function predict(dt) {
      crouched = wantCrouch(); slow = wantSlow();
      var ax = inputAxes();
      var len = Math.hypot(ax.f, ax.s);
      var f = len > 1 ? ax.f / len : ax.f, s = len > 1 ? ax.s / len : ax.s;
      var maxSpeed = (crouched ? S.MOVE.agachado : slow ? S.MOVE.devagar : S.MOVE.andar) *
        (weapon().velocidade || 1);
      var sin = Math.sin(yaw), cos = Math.cos(yaw);
      var tx = (s * cos - f * sin) * maxSpeed;
      var tz = (-f * cos - s * sin) * maxSpeed;
      var accel = onGround ? 14 : 2.5;
      vel.x += (tx - vel.x) * Math.min(1, accel * dt);
      vel.z += (tz - vel.z) * Math.min(1, accel * dt);
      if (wantJump() && onGround) { vel.y = S.MOVE.pulo; onGround = false; }
      vel.y -= S.MOVE.gravidade * dt;
      var feetBefore = pos.y - eyeHeight();
      pos.x += vel.x * dt; pos.z += vel.z * dt;
      collideHorizontal(pos, feetBefore);
      pos.y += vel.y * dt;
      var groundEye = supportAt(pos.x, pos.z, feetBefore + 0.55) + eyeHeight();
      if (pos.y <= groundEye) { pos.y = groundEye; vel.y = 0; onGround = true; }
      else onGround = false;
    }

    /* ---------------- oponente interpolado ---------------- */
    var lastEnemyHp = null, enemyFlashUntil = 0;
    function renderEnemy(now, dt) {
      var show = enemyBuf.length > 0 && enemyAlive &&
        (phase === 'live' || phase === 'countdown' || phase === 'roundEnd');
      enemyChar.group.visible = !!show;
      if (!show) { lastEnemyPos = null; return; }
      var renderT = now - 100; /* buffer de interpolação */
      var a = enemyBuf[0], b = enemyBuf[enemyBuf.length - 1];
      for (var i = 0; i < enemyBuf.length - 1; i++) {
        if (enemyBuf[i].t <= renderT && enemyBuf[i + 1].t >= renderT) {
          a = enemyBuf[i]; b = enemyBuf[i + 1]; break;
        }
      }
      var span = Math.max(1, b.t - a.t);
      var t = a === b ? 1 : clamp((renderT - a.t) / span, 0, 1);
      var x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t, z = a.z + (b.z - a.z) * t;
      var eYaw = angleLerp(a.yaw, b.yaw, t);
      var ePitch = a.pitch + (b.pitch - a.pitch) * t;
      var speed = 0;
      if (lastEnemyPos && dt > 0)
        speed = Math.hypot(x - lastEnemyPos.x, z - lastEnemyPos.z) / dt;
      lastEnemyPos = {x:x, z:z};
      if (speed > 0.4) walkPhase += dt * speed * 2.3;
      var swing = Math.sin(walkPhase) * clamp(speed / S.MOVE.andar, 0, 1) * 0.65;
      var g = enemyChar.group;
      g.position.set(x, y + Math.abs(Math.sin(walkPhase)) * 0.04 * clamp(speed / 4, 0, 1), z);
      g.rotation.y = eYaw;
      enemyChar.legL.rotation.x = swing;
      enemyChar.legR.rotation.x = -swing;
      enemyChar.armL.rotation.x = -swing * 0.7 + 0.25;
      enemyChar.armR.rotation.x = Math.PI / 2 + ePitch; /* arma apontada p/ onde mira */
      var latestHp = enemyBuf[enemyBuf.length - 1].hp;
      if (latestHp != null && lastEnemyHp != null && latestHp < lastEnemyHp)
        enemyFlashUntil = now + 140;
      if (latestHp != null) lastEnemyHp = latestHp;
      enemyChar.torso.material.emissive.setHex(now < enemyFlashUntil ? 0x771111 : 0x000000);
    }

    /* ---------------- laço principal ---------------- */
    var last = performance.now(), lastHudAt = 0;
    function loop(now) {
      if (closed) return;
      raf = requestAnimationFrame(loop);
      var dt = Math.min(0.05, (now - last) / 1000); last = now;

      var showTouch = touchMode && inRoom && !panelsOpen();
      if (showTouch !== $('bfdTouch').classList.contains('on'))
        $('bfdTouch').classList.toggle('on', showTouch);

      if (phase === 'live' && alive && inRoom) predict(dt);
      else { crouched = wantCrouch(); vel.x *= 0.8; vel.z *= 0.8; }
      /* reconciliação suave com o state.you */
      if (correction.lengthSq() > 0.000001) {
        var step = correction.clone().multiplyScalar(Math.min(1, dt * 7));
        pos.add(step); correction.sub(step);
      }
      /* recarga otimista (o state confirma) */
      if (reloadingUntil && now >= reloadingUntil) {
        var w0 = weapon();
        var take = Math.min(w0.pente - ammoDisp, reserveDisp);
        ammoDisp += take; reserveDisp -= take; reloadingUntil = 0; hud();
      }
      /* tiro com cadência local da arma */
      if (firing && inputActive() && !(reloadingUntil > now)) {
        var interval = 1000 / Math.max(0.1, weapon().cadencia);
        if (now - lastShot >= interval) { shootLocal(now); lastShot = now; }
      }
      if (!firing) {
        recoilPitch *= Math.pow(0.001, dt); recoilYaw *= Math.pow(0.001, dt);
        if (Math.abs(recoilPitch) < 0.0001) recoilPitch = 0;
      }
      if (timeLeft != null && (phase === 'live' || phase === 'countdown') && timeLeft > 0)
        timeLeft = Math.max(0, timeLeft - dt);
      if (now - lastHudAt > 250) { lastHudAt = now; hud(); }

      var speed = Math.hypot(vel.x, vel.z);
      var gap = Math.round(clamp((speed - S.MOVE.devagar) * 2, 0, 8) +
        clamp(Math.abs(recoilPitch) * 260, 0, 6));
      if (gap !== lastCrossGap) { lastCrossGap = gap; drawCross(gap); }

      camera.position.copy(pos);
      camera.rotation.y = yaw + recoilYaw;
      camera.rotation.x = pitch + recoilPitch;
      var targetFov = 82 / (ads ? (weapon().zoom || 1.2) : 1);
      if (Math.abs(camera.fov - targetFov) > 0.1) {
        camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 14);
        camera.updateProjectionMatrix();
      }
      bobAcc += speed * dt;
      vm.position.x += ((ads ? 0 : 0.24) - vm.position.x) * Math.min(1, dt * 12);
      vm.position.y = -0.24 + (onGround ? Math.sin(bobAcc * 2.2) * 0.008 * clamp(speed / 4, 0, 1) : 0);
      vm.position.z += (-0.55 - vm.position.z) * Math.min(1, dt * 10);
      vm.rotation.x += (0 - vm.rotation.x) * Math.min(1, dt * 10);
      vm.visible = alive && inRoom;

      renderEnemy(now, dt);
      for (var i = tracers.length - 1; i >= 0; i--) {
        if (now > tracers[i].until) {
          scene.remove(tracers[i].line);
          tracers[i].line.geometry.dispose(); tracers[i].line.material.dispose();
          tracers.splice(i, 1);
        } else tracers[i].line.material.opacity = 0.95 * (tracers[i].until - now) / 90;
      }
      for (var j = particles.length - 1; j >= 0; j--) {
        var p = particles[j];
        if (now > p.until) { scene.remove(p.m); particles.splice(j, 1); continue; }
        p.vy -= 7 * dt;
        p.m.position.x += p.vx * dt; p.m.position.y += p.vy * dt; p.m.position.z += p.vz * dt;
      }
      renderer.render(scene, camera);
    }

    /* ---------------- fechar limpo ---------------- */
    function closeOverlay() {
      if (closed) return;
      closed = true;
      cancelAnimationFrame(raf);
      clearInterval(inputTimer); clearInterval(pingTimer);
      [bannerTimer, toastTimer, dmgTimer, hurtTimer, hitTimer, reconnectTimer]
        .forEach(clearTimeout);
      if (ac) ac.abort();
      if (document.pointerLockElement) document.exitPointerLock();
      intentionalClose = true; /* sessão fica salva: reabrir reconecta */
      if (ws) { try { ws.close(); } catch (e) {} ws = null; wsOpen = false; }
      disposeGroup(scene);
      particleGeo.dispose();
      renderer.dispose();
      if (renderer.forceContextLoss) renderer.forceContextLoss();
      document.body.style.overflow = prevOverflow;
      root.remove();
    }
    $('bfdClose').onclick = closeOverlay;

    fitViewmodel(); fitEnemyGun(); drawCross(0); hud(); updateAim();
    raf = requestAnimationFrame(loop);
  }
})();
