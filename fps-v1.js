/* Arena FPS — Game Guess
   FPS original no navegador (sem assets de terceiros). Three.js carrega
   via CDN somente ao abrir o jogo; nada pesado entra na home. */
(function () {
  'use strict';
  var THREE_URL = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  var $ = function (id) { return document.getElementById(id); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var rand = function (a, b) { return a + Math.random() * (b - a); };
  var dist2d = function (a, b) { var dx = a.x - b.x, dz = a.z - b.z; return Math.hypot(dx, dz); };

  var screen, wrap, hud = {}, built = false, threeLoading = null;
  var renderer, scene, camera, clock, raf = 0, running = false, paused = false;
  var obstacles = [], obstacleMeshes = [], bots = [], tracers = [], pickups = [];
  var keys = {}, yaw = 0, pitch = 0, velocityY = 0, onGround = true;
  var player, weapon, muzzle, flashLight, audioCtx = null, muted = false;
  var masterGain = null, noiseBuf = null, activeVoices = 0;
  var volume = 0.8;
  try { var savedVol = parseFloat(localStorage.getItem('ggArenaFpsVolume')); if (!isNaN(savedVol)) volume = clamp(savedVol, 0, 1); } catch (e) {}
  var difficulty = 'veterano';
  var DIFF = {
    recruta:  { bots: 4, botHp: 80,  dmg: 6,  acc: 0.20, speed: 3.0, react: 0.85, label: 'Recruta' },
    veterano: { bots: 5, botHp: 100, dmg: 9,  acc: 0.32, speed: 3.7, react: 0.55, label: 'Veterano' },
    elite:    { bots: 6, botHp: 120, dmg: 13, acc: 0.45, speed: 4.4, react: 0.35, label: 'Elite' }
  };
  var BOT_NAMES = ['Vetor', 'Sombra', 'Falcão', 'Trovão', 'Lince', 'Eco'];
  // Pontos de nascimento nos cantos/bordas, atrás de pilares e contêineres.
  var SPAWNS = [
    { x: -25, z: -25 }, { x: 25, z: -25 }, { x: -25, z: 25 }, { x: 25, z: 25 },
    { x: -25, z: -11 }, { x: 25, z: 11 }, { x: -11, z: 25 }, { x: 11, z: -25 },
    { x: -25, z: 17 }, { x: 25, z: -17 }, { x: 17, z: 25 }, { x: -17, z: -25 }
  ];
  var SPAWN_PROTECT = 3;      // segundos de proteção ao nascer/renascer
  var SPAWN_MIN_DIST = 18;    // distância mínima desejada de adversários
  var WAYPOINTS = SPAWNS.concat([
    { x: -14, z: -8 }, { x: 14, z: 8 }, { x: -8, z: 15 }, { x: 9, z: -15 },
    { x: 0, z: 0 }, { x: -18, z: 18 }, { x: 18, z: -18 }
  ]);
  var ARENA = 30; // metade do lado jogável

  function best() {
    try { return JSON.parse(localStorage.getItem('ggArenaFpsBest') || '{}'); } catch (e) { return {}; }
  }
  function saveBest(b) { try { localStorage.setItem('ggArenaFpsBest', JSON.stringify(b)); } catch (e) {} }

  function buildDom() {
    if (built) return;
    built = true;
    screen = document.createElement('section');
    screen.className = 'fps-screen';
    screen.id = 'fpsScreen';
    screen.hidden = true;
    screen.setAttribute('aria-label', 'Arena FPS');
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) screen.classList.add('touch');
    screen.innerHTML =
      '<div class="fps-canvas-wrap" id="fpsWrap"></div>' +
      '<div class="fps-hud" id="fpsHud" hidden>' +
        '<div class="fps-damage-vignette" id="fpsVignette"></div>' +
        '<div class="fps-crosshair" id="fpsCrosshair"></div>' +
        '<div class="fps-hitmarker" id="fpsHitmarker">+</div>' +
        '<div class="fps-score"><span class="you">VOCÊ <b id="fpsKills">0</b></span><span id="fpsTimer">3:00</span><span class="bots">BOTS <b id="fpsBotScore">0</b></span><span>🎯 15</span></div>' +
        '<canvas class="fps-minimap" id="fpsMinimap" width="132" height="132"></canvas>' +
        '<div class="fps-feed" id="fpsFeed"></div>' +
        '<div class="fps-center-msg" id="fpsCenterMsg"></div>' +
        '<div class="fps-countdown" id="fpsCountdown" hidden></div>' +
        '<div class="fps-shield" id="fpsShield" hidden>🛡️ PROTEGIDO</div>' +
        '<div class="fps-bottom"><div class="fps-health"><div class="fps-health-label"><span>❤️ VIDA</span><span id="fpsHpText">100</span></div>' +
        '<div class="fps-bar" id="fpsHpBar"><i style="width:100%"></i></div></div>' +
        '<div class="fps-ammo"><span id="fpsAmmo">30</span><small id="fpsReserve">/ 120 • R RECARREGA</small></div></div>' +
      '</div>' +
      '<div class="fps-touch" id="fpsTouch">' +
        '<div class="fps-joy" id="fpsJoy"><i id="fpsJoyKnob"></i></div>' +
        '<button class="fps-touch-btn fps-fire" id="fpsFireBtn" type="button">ATIRAR</button>' +
        '<button class="fps-touch-btn fps-jump" id="fpsJumpBtn" type="button">PULAR</button>' +
        '<button class="fps-touch-btn fps-reload" id="fpsReloadBtn" type="button">RECAR.</button>' +
      '</div>' +
      '<div class="fps-topbar"><button class="fps-btn" id="fpsBack" type="button">← Voltar</button>' +
      '<div class="fps-title">🎯 ARENA FPS<small>Mata-mata contra bots • direto no navegador</small></div>' +
      '<div class="fps-spacer"></div><label class="fps-vol" title="Volume">🔊<input id="fpsVolume" type="range" min="0" max="100" value="80" aria-label="Volume do jogo"></label><button class="fps-btn" id="fpsMute" type="button" aria-label="Silenciar">🔊</button></div>' +
      '<div class="fps-panel" id="fpsLobby">' +
        '<div style="font-size:2.4rem">🎯</div><h2>Arena FPS</h2>' +
        '<p>Galpão de contêineres, caixas e corredores. Vença os bots: <b>primeiro a 15 eliminações</b> ou maior placar em 3 minutos. Pegue kits médicos e munição pelo mapa.</p>' +
        '<div class="fps-diff" id="fpsDiff">' +
          '<button type="button" data-diff="recruta">🟢 Recruta • 4 bots</button>' +
          '<button type="button" data-diff="veterano" class="active">🟡 Veterano • 5 bots</button>' +
          '<button type="button" data-diff="elite">🔴 Elite • 6 bots</button></div>' +
        '<div class="fps-controls-grid">' +
          '<div>🖱️ <b>Mouse</b> mira • <b>clique</b> atira</div><div>⌨️ <b>WASD</b> anda • <b>Shift</b> corre</div>' +
          '<div>␣ <b>Espaço</b> pula • <b>R</b> recarrega</div><div>📱 No celular: joystick + arrastar pra mirar</div></div>' +
        '<p class="fps-best" id="fpsBest"></p>' +
        '<button class="fps-btn primary" id="fpsStart" type="button">▶ ENTRAR NA ARENA</button>' +
        '<p id="fpsLoadStatus" style="min-height:1.4em"></p></div>' +
      '<div class="fps-panel" id="fpsPause" hidden><h2>Pausado</h2><p>O mouse saiu do jogo. Volte quando quiser.</p>' +
        '<button class="fps-btn primary" id="fpsResume" type="button">▶ CONTINUAR</button><br><br>' +
        '<button class="fps-btn" id="fpsQuit" type="button">Encerrar partida</button></div>' +
      '<div class="fps-panel" id="fpsEnd" hidden><div style="font-size:2.4rem" id="fpsEndIcon">🏆</div>' +
        '<h2 id="fpsEndTitle">Vitória!</h2><p id="fpsEndText"></p><p class="fps-best" id="fpsEndBest"></p>' +
        '<button class="fps-btn primary" id="fpsAgain" type="button">↻ JOGAR DE NOVO</button><br><br>' +
        '<button class="fps-btn" id="fpsLobbyBtn" type="button">Voltar ao lobby</button></div>';
    document.body.appendChild(screen);
    wrap = $('fpsWrap');
    ['fpsHud','fpsKills','fpsBotScore','fpsTimer','fpsFeed','fpsCenterMsg','fpsCountdown','fpsShield','fpsHpText','fpsHpBar','fpsAmmo','fpsReserve','fpsHitmarker','fpsVignette','fpsMinimap','fpsCrosshair','fpsTouch'].forEach(function (id) { hud[id] = $(id); });
    bindDom();
    updateBestLabel();
  }

  function updateBestLabel() {
    var b = best(), el = $('fpsBest');
    if (!el) return;
    el.textContent = b.kills ? ('🏅 Recorde: ' + b.kills + ' eliminações' + (b.wins ? ' • ' + b.wins + ' vitória(s)' : '')) : '';
  }

  function loadThree() {
    if (window.THREE) return Promise.resolve();
    if (threeLoading) return threeLoading;
    threeLoading = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = THREE_URL;
      s.onload = resolve;
      s.onerror = function () { threeLoading = null; reject(new Error('cdn')); };
      document.head.appendChild(s);
    });
    return threeLoading;
  }

  function open() {
    buildDom();
    screen.hidden = false;
    document.body.style.overflow = 'hidden';
    $('fpsLobby').hidden = false;
    $('fpsPause').hidden = true;
    $('fpsEnd').hidden = true;
    updateBestLabel();
  }
  function close() {
    stopMatch();
    if (document.pointerLockElement) document.exitPointerLock();
    screen.hidden = true;
    document.body.style.overflow = '';
  }

  function bindDom() {
    $('fpsBack').addEventListener('click', close);
    var volSlider = $('fpsVolume');
    volSlider.value = Math.round(volume * 100);
    volSlider.addEventListener('input', function () {
      volume = clamp(this.value / 100, 0, 1);
      muted = volume === 0;
      $('fpsMute').textContent = muted ? '🔇' : '🔊';
      try { localStorage.setItem('ggArenaFpsVolume', String(volume)); } catch (e) {}
      applyVolume();
    });
    $('fpsMute').addEventListener('click', function () {
      muted = !muted;
      this.textContent = muted ? '🔇' : '🔊';
      applyVolume();
    });
    $('fpsDiff').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-diff]');
      if (!btn) return;
      difficulty = btn.getAttribute('data-diff');
      Array.prototype.forEach.call(this.children, function (c) { c.classList.toggle('active', c === btn); });
    });
    $('fpsStart').addEventListener('click', startFromLobby);
    $('fpsAgain').addEventListener('click', startFromLobby);
    $('fpsResume').addEventListener('click', function () {
      $('fpsPause').hidden = true;
      paused = false;
      lockPointer();
    });
    $('fpsQuit').addEventListener('click', function () { stopMatch(); open(); });
    $('fpsLobbyBtn').addEventListener('click', function () { stopMatch(); open(); });

    document.addEventListener('pointerlockchange', function () {
      if (!running || screen.hidden) return;
      if (!document.pointerLockElement && !screen.classList.contains('touch')) {
        paused = true;
        $('fpsPause').hidden = false;
      }
    });
    document.addEventListener('mousemove', function (e) {
      if (!running || paused || document.pointerLockElement !== renderer.domElement) return;
      yaw -= e.movementX * 0.0022;
      pitch = clamp(pitch - e.movementY * 0.0022, -1.45, 1.45);
    });
    document.addEventListener('mousedown', function (e) {
      if (!running || paused || e.button !== 0) return;
      if (document.pointerLockElement === renderer.domElement) player.firing = true;
    });
    document.addEventListener('mouseup', function (e) { if (e.button === 0 && player) player.firing = false; });
    document.addEventListener('keydown', function (e) {
      if (screen.hidden) return;
      keys[e.code] = true;
      if (running && ['Space','KeyW','KeyA','KeyS','KeyD'].indexOf(e.code) >= 0) e.preventDefault();
      if (running && !paused) {
        if (e.code === 'KeyR') reload();
        if (e.code === 'Space') jump();
      }
    });
    document.addEventListener('keyup', function (e) { keys[e.code] = false; });
    wrap.addEventListener('click', function () {
      if (running && !paused && !document.pointerLockElement) lockPointer();
    });
    window.addEventListener('resize', resize);
    bindTouch();
  }

  var joyVec = { x: 0, y: 0 };
  function bindTouch() {
    var joy = $('fpsJoy'), knob = $('fpsJoyKnob'), joyId = null, lookId = null, lastLook = null;
    joy.addEventListener('touchstart', function (e) { joyId = e.changedTouches[0].identifier; e.preventDefault(); }, { passive: false });
    document.addEventListener('touchmove', function (e) {
      if (!running || paused) return;
      for (var i = 0; i < e.changedTouches.length; i++) {
        var t = e.changedTouches[i];
        if (t.identifier === joyId) {
          var r = joy.getBoundingClientRect();
          var dx = t.clientX - (r.left + r.width / 2), dy = t.clientY - (r.top + r.height / 2);
          var len = Math.hypot(dx, dy), max = 46;
          if (len > max) { dx = dx / len * max; dy = dy / len * max; }
          knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
          joyVec.x = dx / max; joyVec.y = dy / max;
        } else if (t.identifier === lookId && lastLook) {
          yaw -= (t.clientX - lastLook.x) * 0.005;
          pitch = clamp(pitch - (t.clientY - lastLook.y) * 0.005, -1.45, 1.45);
          lastLook = { x: t.clientX, y: t.clientY };
        }
      }
      if (joyId !== null || lookId !== null) e.preventDefault();
    }, { passive: false });
    document.addEventListener('touchend', function (e) {
      for (var i = 0; i < e.changedTouches.length; i++) {
        var id = e.changedTouches[i].identifier;
        if (id === joyId) { joyId = null; joyVec.x = joyVec.y = 0; knob.style.transform = ''; }
        if (id === lookId) { lookId = null; lastLook = null; }
      }
    });
    wrap.addEventListener('touchstart', function (e) {
      if (!running || paused) return;
      var t = e.changedTouches[0];
      if (t.clientX > window.innerWidth * 0.4) { lookId = t.identifier; lastLook = { x: t.clientX, y: t.clientY }; }
    }, { passive: true });
    var fire = $('fpsFireBtn');
    fire.addEventListener('touchstart', function (e) { if (player) player.firing = true; e.preventDefault(); }, { passive: false });
    fire.addEventListener('touchend', function () { if (player) player.firing = false; });
    $('fpsJumpBtn').addEventListener('touchstart', function (e) { jump(); e.preventDefault(); }, { passive: false });
    $('fpsReloadBtn').addEventListener('touchstart', function (e) { reload(); e.preventDefault(); }, { passive: false });
  }

  function lockPointer() {
    if (screen.classList.contains('touch') || !renderer) return;
    var p = renderer.domElement.requestPointerLock && renderer.domElement.requestPointerLock();
    if (p && p.catch) p.catch(function () {});
  }

  function startFromLobby() {
    var status = $('fpsLoadStatus');
    status.textContent = 'Carregando motor 3D…';
    loadThree().then(function () {
      status.textContent = '';
      if (!renderer) initScene();
      startMatch();
    }).catch(function () {
      status.textContent = 'Não consegui carregar o motor 3D. Confira a conexão e tente de novo.';
    });
  }

  /* ---------- Cena / mapa original ---------- */
  function canvasTexture(draw, size) {
    var c = document.createElement('canvas'); c.width = c.height = size || 256;
    draw(c.getContext('2d'), c.width);
    var t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  }
  function addBox(x, y, z, w, h, d, color, opts) {
    opts = opts || {};
    var mat = opts.material || new THREE.MeshLambertMaterial({ color: color });
    var mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = !!opts.shadow; mesh.receiveShadow = true;
    scene.add(mesh);
    if (!opts.noCollide) {
      obstacles.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, top: y + h / 2 });
      obstacleMeshes.push(mesh);
    }
    return mesh;
  }
  function initScene() {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    wrap.appendChild(renderer.domElement);
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87b5d9);
    scene.fog = new THREE.Fog(0x87b5d9, 55, 130);
    camera = new THREE.PerspectiveCamera(78, 1, 0.08, 220);
    clock = new THREE.Clock();

    scene.add(new THREE.HemisphereLight(0xcfe8ff, 0x4a4238, 0.95));
    var sun = new THREE.DirectionalLight(0xfff2d8, 1.15);
    sun.position.set(35, 55, 20);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -45; sun.shadow.camera.right = 45;
    sun.shadow.camera.top = 45; sun.shadow.camera.bottom = -45;
    scene.add(sun);

    var floorTex = canvasTexture(function (g, s) {
      g.fillStyle = '#6b7280'; g.fillRect(0, 0, s, s);
      g.fillStyle = '#757d89'; g.fillRect(0, 0, s / 2, s / 2); g.fillRect(s / 2, s / 2, s / 2, s / 2);
      g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 4; g.strokeRect(0, 0, s, s);
      g.fillStyle = 'rgba(250,204,21,.5)'; g.fillRect(0, s / 2 - 3, s, 6);
    });
    floorTex.repeat.set(16, 16);
    var floor = new THREE.Mesh(new THREE.PlaneGeometry(ARENA * 2 + 24, ARENA * 2 + 24),
      new THREE.MeshLambertMaterial({ map: floorTex }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
    scene.add(floor);
    obstacleMeshes.push(floor);

    var wallMat = new THREE.MeshLambertMaterial({ color: 0x9a8f7d });
    var W = ARENA + 1;
    addBox(0, 3, -W, ARENA * 2 + 4, 6, 2, 0, { material: wallMat, shadow: true });
    addBox(0, 3, W, ARENA * 2 + 4, 6, 2, 0, { material: wallMat, shadow: true });
    addBox(-W, 3, 0, 2, 6, ARENA * 2 + 4, 0, { material: wallMat, shadow: true });
    addBox(W, 3, 0, 2, 6, ARENA * 2 + 4, 0, { material: wallMat, shadow: true });

    var crateTex = canvasTexture(function (g, s) {
      g.fillStyle = '#a97c50'; g.fillRect(0, 0, s, s);
      g.strokeStyle = '#7c5836'; g.lineWidth = 14; g.strokeRect(8, 8, s - 16, s - 16);
      g.beginPath(); g.moveTo(0, 0); g.lineTo(s, s); g.moveTo(s, 0); g.lineTo(0, s); g.stroke();
    });
    var crateMat = new THREE.MeshLambertMaterial({ map: crateTex });
    function crate(x, z, stack) {
      for (var i = 0; i < (stack || 1); i++) addBox(x, 0.75 + i * 1.5, z, 1.5, 1.5, 1.5, 0, { material: crateMat, shadow: true });
    }
    function container(x, z, color, vertical) {
      var w = vertical ? 2.6 : 7, d = vertical ? 7 : 2.6;
      addBox(x, 1.35, z, w, 2.7, d, color, { shadow: true });
      addBox(x, 2.85, z, w + 0.15, 0.3, d + 0.15, 0x334155, { noCollide: true });
    }
    // Layout original: corredores, meio aberto e cantos com cobertura.
    container(-13, -14, 0x2563eb); container(13, 14, 0xdc2626);
    container(14, -13, 0x059669, true); container(-14, 13, 0xd97706, true);
    container(0, -20, 0x7c3aed); container(0, 20, 0x0891b2);
    addBox(-20, 1.5, 0, 2.6, 3, 8, 0x475569, { shadow: true });
    addBox(20, 1.5, 0, 2.6, 3, 8, 0x475569, { shadow: true });
    addBox(0, 1.1, 0, 5, 2.2, 5, 0x64748b, { shadow: true }); // bloco central
    crate(-6, -6, 2); crate(-4.4, -6, 1); crate(6, 6, 2); crate(4.4, 6, 1);
    crate(-6, 7, 1); crate(7, -6, 1); crate(-22, -22, 2); crate(22, 22, 2);
    crate(-22, 21, 1); crate(21, -22, 1); crate(0, -10, 2); crate(0, 11, 1);
    crate(-11, 0, 1); crate(11, 1, 2); crate(-17, -4, 1); crate(17, 5, 1);
    // Pilares e cobertura alta decorativa
    [[-24,-8],[24,8],[-8,24],[8,-24]].forEach(function (p) { addBox(p[0], 3, p[1], 1.6, 6, 1.6, 0x78716c, { shadow: true }); });

    buildWeapon();
    resize();
  }

  function buildWeapon() {
    weapon = new THREE.Group();
    var dark = new THREE.MeshLambertMaterial({ color: 0x1f2937 });
    var accent = new THREE.MeshLambertMaterial({ color: 0x0ea5e9 });
    function part(w, h, d, x, y, z, mat) {
      var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || dark);
      m.position.set(x, y, z); weapon.add(m); return m;
    }
    part(0.09, 0.14, 0.62, 0, 0, -0.18);                 // corpo
    part(0.05, 0.05, 0.34, 0, 0.035, -0.62);             // cano
    part(0.035, 0.09, 0.035, 0, 0.11, -0.72);            // mira frontal
    part(0.07, 0.2, 0.1, 0, -0.15, -0.28);               // carregador
    part(0.075, 0.16, 0.09, 0, -0.13, 0.08);             // empunhadura
    part(0.08, 0.11, 0.24, 0, -0.015, 0.24);             // coronha
    part(0.095, 0.03, 0.3, 0, 0.085, -0.2, accent);      // detalhe
    muzzle = new THREE.Object3D(); muzzle.position.set(0, 0.035, -0.82); weapon.add(muzzle);
    var flash = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34),
      new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
    flash.position.copy(muzzle.position); flash.name = 'flash'; weapon.add(flash);
    flashLight = new THREE.PointLight(0xffb703, 0, 9);
    scene.add(flashLight);
    weapon.position.set(0.28, -0.26, -0.55);
    camera.add(weapon);
    scene.add(camera);
  }

  function makeBotMesh(name) {
    var g = new THREE.Group();
    var suit = new THREE.MeshLambertMaterial({ color: 0xb91c1c });
    var dark = new THREE.MeshLambertMaterial({ color: 0x27272a });
    var skin = new THREE.MeshLambertMaterial({ color: 0xe7b98a });
    function part(geo, mat, x, y, z, partName) {
      var m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z); m.castShadow = true;
      m.userData.part = partName;
      g.add(m); return m;
    }
    part(new THREE.BoxGeometry(0.52, 0.72, 0.3), suit, 0, 1.12, 0, 'body');
    part(new THREE.SphereGeometry(0.21, 14, 12), skin, 0, 1.72, 0, 'head');
    part(new THREE.BoxGeometry(0.44, 0.12, 0.44), dark, 0, 1.88, 0, 'head'); // capacete
    part(new THREE.BoxGeometry(0.17, 0.78, 0.2), dark, -0.16, 0.39, 0, 'leg');
    part(new THREE.BoxGeometry(0.17, 0.78, 0.2), dark, 0.16, 0.39, 0, 'leg');
    part(new THREE.BoxGeometry(0.14, 0.58, 0.16), suit, -0.36, 1.16, -0.08, 'arm');
    part(new THREE.BoxGeometry(0.14, 0.58, 0.16), suit, 0.36, 1.16, -0.08, 'arm');
    part(new THREE.BoxGeometry(0.08, 0.1, 0.72), dark, 0.22, 1.28, -0.42, 'gun');
    // Barra de vida (sprite sempre de frente)
    var c = document.createElement('canvas'); c.width = 128; c.height = 32;
    var tex = new THREE.CanvasTexture(c);
    var sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
    sprite.scale.set(1.25, 0.31, 1); sprite.position.y = 2.25;
    g.add(sprite);
    g.userData.hpCanvas = c; g.userData.hpTex = tex; g.userData.name = name;
    return g;
  }
  function drawBotHp(bot) {
    var c = bot.mesh.userData.hpCanvas, g = c.getContext('2d');
    g.clearRect(0, 0, 128, 32);
    g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(14, 16, 100, 10);
    g.fillStyle = bot.hp > 35 ? '#4ade80' : '#f87171';
    g.fillRect(15, 17, 98 * clamp(bot.hp / bot.maxHp, 0, 1), 8);
    g.fillStyle = '#fff'; g.font = 'bold 13px sans-serif'; g.textAlign = 'center';
    g.fillText(bot.name, 64, 13);
    bot.mesh.userData.hpTex.needsUpdate = true;
  }

  function makePickup(type, x, z) {
    var g = new THREE.Group();
    var color = type === 'hp' ? 0xffffff : 0xf59e0b;
    var box = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.34, 0.62), new THREE.MeshLambertMaterial({ color: color }));
    box.position.y = 0.55; g.add(box);
    if (type === 'hp') {
      var red = new THREE.MeshBasicMaterial({ color: 0xdc2626 });
      var a = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.13, 0.05), red); a.position.set(0, 0.55, 0.32); g.add(a);
      var b = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.42, 0.05), red); b.position.set(0, 0.55, 0.32); g.add(b);
    }
    g.position.set(x, 0, z);
    scene.add(g);
    return { type: type, mesh: g, pos: { x: x, z: z }, active: true, timer: 0 };
  }

  /* ---------- Partida ---------- */
  // Escolhe nascimento justo: longe de adversários vivos e, sempre que
  // possível, sem linha de visão direta deles (atrás de cobertura).
  function chooseSpawn(avoid) {
    var best = null, bestScore = -Infinity;
    SPAWNS.forEach(function (sp) {
      var minDist = Infinity, seen = 0;
      avoid.forEach(function (a) {
        var d = dist2d(sp, a);
        if (d < minDist) minDist = d;
        var eye = new THREE.Vector3(a.x, 1.55, a.z);
        var chest = new THREE.Vector3(sp.x, 1.35, sp.z);
        if (d < 46 && hasLineOfSight(eye, chest)) seen++;
      });
      var score = Math.min(minDist, 34) * 2 - seen * 26 + Math.random() * 4;
      if (minDist < SPAWN_MIN_DIST) score -= (SPAWN_MIN_DIST - minDist) * 6;
      if (score > bestScore) { bestScore = score; best = sp; }
    });
    return best;
  }
  function resetPlayer(spawn) {
    player = {
      pos: new THREE.Vector3(spawn.x, 1.62, spawn.z), hp: 100, ammo: 30, reserve: 120,
      firing: false, lastShot: 0, reloading: 0, dead: false, respawn: 0, recoil: 0, bob: 0,
      protect: SPAWN_PROTECT
    };
    yaw = Math.atan2(spawn.x, spawn.z); // olhando para o centro, com cobertura atrás
    pitch = 0; velocityY = 0;
  }
  // Contagem 3-2-1 de nascimento: jogador pode se organizar (andar/olhar),
  // bots não atiram e ninguém recebe dano nesse período.
  function startCountdown() {
    match.countdown = SPAWN_PROTECT;
    match.countShown = 4;
    bots.forEach(function (b) { b.shootCd = Math.max(b.shootCd, SPAWN_PROTECT + rand(0.8, 1.6)); b.burst = 0; });
    updateCountdownHud();
  }
  function updateCountdownHud() {
    var el = hud.fpsCountdown;
    if (!el) return;
    if (match && match.countdown > 0) {
      el.hidden = false;
      el.textContent = String(Math.ceil(match.countdown));
    } else {
      el.hidden = true;
    }
    if (hud.fpsShield) {
      var prot = player && !player.dead && player.protect > 0;
      hud.fpsShield.hidden = !prot;
      if (prot) hud.fpsShield.textContent = '🛡️ PROTEGIDO ' + Math.ceil(player.protect) + 's';
    }
  }
  function startMatch() {
    var cfg = DIFF[difficulty];
    bots.forEach(function (b) { scene.remove(b.mesh); });
    pickups.forEach(function (p) { scene.remove(p.mesh); });
    tracers.forEach(function (t) { scene.remove(t.line); });
    bots = []; pickups = []; tracers = [];
    match = { kills: 0, deaths: 0, botScore: 0, time: 180, over: false, startedAt: performance.now(), countdown: 0, countShown: 0 };
    resetPlayer(SPAWNS[Math.floor(Math.random() * 4)]); // canto protegido
    for (var i = 0; i < cfg.bots; i++) {
      var avoid = [player.pos].concat(bots.map(function (b) { return b.pos; }));
      var spawn = chooseSpawn(avoid);
      var bot = {
        name: BOT_NAMES[i], mesh: makeBotMesh(BOT_NAMES[i]),
        pos: new THREE.Vector3(spawn.x, 0, spawn.z), hp: cfg.botHp, maxHp: cfg.botHp,
        alive: true, respawn: 0, target: null, think: rand(0, 0.4), shootCd: SPAWN_PROTECT + rand(1.0, 2.0), protect: SPAWN_PROTECT,
        burst: 0, strafeDir: Math.random() < 0.5 ? -1 : 1, strafeT: rand(1, 2.5), walkPhase: rand(0, 6)
      };
      bot.mesh.position.copy(bot.pos);
      bot.mesh.rotation.y = Math.atan2(-spawn.x, -spawn.z) + Math.PI; // nasce de costas p/ o centro, sem mirar em ninguém
      bot.mesh.traverse(function (o) { o.userData.bot = bot; });
      scene.add(bot.mesh);
      bots.push(bot);
      drawBotHp(bot);
    }
    pickups.push(makePickup('hp', -18, 18), makePickup('hp', 18, -18), makePickup('hp', 9, -9));
    pickups.push(makePickup('ammo', -18, -18), makePickup('ammo', 18, 18));
    $('fpsLobby').hidden = true; $('fpsEnd').hidden = true; $('fpsPause').hidden = true;
    hud.fpsHud.hidden = false;
    hud.fpsTouch.classList.add('playing');
    hud.fpsFeed.innerHTML = '';
    centerMsg('🎯 Primeiro a 15! Organize-se…', 1600);
    ensureAudio();
    startCountdown();
    running = true; paused = false;
    clock.getDelta();
    cancelAnimationFrame(raf);
    loop();
    lockPointer();
    updateHud();
  }
  var match = null;
  function stopMatch() {
    running = false; paused = false;
    cancelAnimationFrame(raf);
    if (hud.fpsHud) hud.fpsHud.hidden = true;
    if (hud.fpsTouch) hud.fpsTouch.classList.remove('playing');
  }
  function endMatch(won, reason) {
    if (!match || match.over) return;
    match.over = true;
    var secs = Math.round((performance.now() - match.startedAt) / 1000);
    var b = best();
    b.kills = Math.max(b.kills || 0, match.kills);
    if (won) { b.wins = (b.wins || 0) + 1; if (!b.fastestWin || secs < b.fastestWin) b.fastestWin = secs; }
    saveBest(b);
    stopMatch();
    if (document.pointerLockElement) document.exitPointerLock();
    $('fpsEndIcon').textContent = won ? '🏆' : '💀';
    $('fpsEndTitle').textContent = won ? 'Vitória!' : 'Derrota';
    $('fpsEndText').textContent = reason + ' Placar: você ' + match.kills + ' × ' + match.botScore +
      ' bots • ' + match.deaths + ' morte(s) • ' + Math.floor(secs / 60) + 'min' + ('0' + secs % 60).slice(-2) + 's • ' + DIFF[difficulty].label + '.';
    $('fpsEndBest').textContent = '🏅 Recorde: ' + b.kills + ' eliminações' + (b.wins ? ' • ' + b.wins + ' vitória(s)' : '') +
      (b.fastestWin ? ' • vitória mais rápida: ' + b.fastestWin + 's' : '');
    $('fpsEnd').hidden = false;
    endSound(won);
  }

  /* ---------- Física simples / colisão ---------- */
  function collide(pos, radius) {
    pos.x = clamp(pos.x, -ARENA + radius, ARENA - radius);
    pos.z = clamp(pos.z, -ARENA + radius, ARENA - radius);
    for (var i = 0; i < obstacles.length; i++) {
      var o = obstacles[i];
      if (o.top > 2.6 && pos.y !== undefined && pos.y > o.top) continue;
      var nx = clamp(pos.x, o.minX, o.maxX), nz = clamp(pos.z, o.minZ, o.maxZ);
      var dx = pos.x - nx, dz = pos.z - nz, d2 = dx * dx + dz * dz;
      if (d2 < radius * radius) {
        if (d2 < 0.0001) { pos.x = o.maxX + radius; continue; }
        var d = Math.sqrt(d2);
        pos.x = nx + dx / d * radius;
        pos.z = nz + dz / d * radius;
      }
    }
  }
  function hasLineOfSight(from, to) {
    var dir = new THREE.Vector3().subVectors(to, from);
    var len = dir.length();
    var ray = new THREE.Raycaster(from, dir.normalize(), 0.1, len - 0.4);
    return ray.intersectObjects(obstacleMeshes, false).length === 0;
  }

  /* ---------- Áudio sintetizado (v2: corpo, sem chiado, com limitador) ---------- */
  function ensureAudio() {
    if (audioCtx) { if (audioCtx.state === 'suspended') audioCtx.resume(); return audioCtx; }
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      // Compressor/limitador: vários tiros juntos não estouram nem distorcem.
      var comp = audioCtx.createDynamicsCompressor();
      comp.threshold.value = -16; comp.knee.value = 18; comp.ratio.value = 12;
      comp.attack.value = 0.002; comp.release.value = 0.18;
      masterGain = audioCtx.createGain();
      masterGain.gain.value = muted ? 0 : volume * 0.9;
      masterGain.connect(comp); comp.connect(audioCtx.destination);
      // Ruído "rosa" pré-gerado: bem menos áspero que ruído branco puro.
      var len = audioCtx.sampleRate, buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      var data = buf.getChannelData(0), last = 0;
      for (var i = 0; i < len; i++) {
        var white = Math.random() * 2 - 1;
        last = (last + 0.04 * white) / 1.04;
        data[i] = last * 3.2;
      }
      noiseBuf = buf;
    } catch (e) { audioCtx = null; }
    return audioCtx;
  }
  function applyVolume() {
    if (masterGain && audioCtx) {
      masterGain.gain.setTargetAtTime(muted ? 0 : volume * 0.9, audioCtx.currentTime, 0.03);
    }
  }
  // Limite de vozes simultâneas: rajadas de vários bots não viram uma massa só.
  function claimVoice(priority) {
    if (!ensureAudio() || muted || volume === 0) return false;
    if (activeVoices >= (priority ? 14 : 9)) return false;
    activeVoices++;
    return true;
  }
  function releaseVoice(node, dur) {
    var done = false;
    function dec() { if (!done) { done = true; activeVoices = Math.max(0, activeVoices - 1); } }
    if (node) node.onended = dec;
    setTimeout(dec, (dur + 0.1) * 1000);
  }
  function tone(freq, dur, type, vol, slideTo, delay) {
    if (!claimVoice(false)) return;
    var t = audioCtx.currentTime + (delay || 0);
    var o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(masterGain);
    o.start(t); o.stop(t + dur + 0.02);
    releaseVoice(o, dur + (delay || 0));
  }
  function beep(freq, dur, type, vol) { tone(freq, dur, type === 'square' || type === 'sawtooth' ? 'triangle' : (type || 'sine'), (vol || 0.06) * 0.8); }
  function noiseHit(dur, filterType, freqFrom, freqTo, vol, delay) {
    if (!claimVoice(false)) return;
    var t = audioCtx.currentTime + (delay || 0);
    var src = audioCtx.createBufferSource(); src.buffer = noiseBuf;
    src.playbackRate.value = rand(0.92, 1.08);
    var f = audioCtx.createBiquadFilter(); f.type = filterType; f.Q.value = 0.7;
    f.frequency.setValueAtTime(freqFrom, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(60, freqTo), t + dur);
    var g = audioCtx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(masterGain);
    src.start(t, rand(0, 0.5)); src.stop(t + dur + 0.02);
    releaseVoice(src, dur + (delay || 0));
  }
  // Tiro com corpo: grave que cai + estalo filtrado + cauda curta.
  // dist: distância do atirador (0 = você); longe = mais baixo e abafado.
  function shotSound(dist) {
    dist = dist || 0;
    if (!claimVoice(dist === 0)) return;
    activeVoices--; // as camadas abaixo contam as próprias vozes
    var att = 1 / (1 + dist * 0.055);
    var cutoff = clamp(3400 - dist * 55, 750, 3400);
    tone(rand(150, 175), 0.16, 'sine', 0.5 * att, 52);                    // corpo/grave
    noiseHit(0.13, 'lowpass', cutoff, 420, 0.34 * att);                  // estalo sem chiado
    noiseHit(0.05, 'bandpass', 1500, 900, 0.10 * att);                   // ataque mecânico
    if (dist === 0) noiseHit(0.2, 'lowpass', 900, 240, 0.10, 0.015);     // cauda do próprio tiro
  }
  function reloadSound() {
    noiseHit(0.05, 'bandpass', 1100, 700, 0.12);
    tone(210, 0.06, 'triangle', 0.05, 150, 0.45);
    noiseHit(0.06, 'bandpass', 1500, 900, 0.14, 1.05);
    tone(330, 0.07, 'triangle', 0.06, 240, 1.18);
  }
  function hitSound(head) { tone(head ? 1320 : 980, 0.055, 'sine', 0.09, head ? 1180 : 900); }
  function killSound() { tone(587, 0.1, 'triangle', 0.1); tone(880, 0.16, 'triangle', 0.1, null, 0.09); }
  function hurtSound() { tone(150, 0.14, 'sine', 0.22, 82); noiseHit(0.08, 'lowpass', 700, 300, 0.08); }
  function pickupSound() { tone(659, 0.09, 'sine', 0.08); tone(988, 0.14, 'sine', 0.08, null, 0.08); }
  function emptySound() { noiseHit(0.04, 'bandpass', 1800, 1200, 0.08); }
  function countSound(go) { tone(go ? 880 : 440, go ? 0.28 : 0.14, 'sine', 0.11); }
  function endSound(won) {
    var notes = won ? [523, 659, 784, 1047] : [392, 330, 262];
    notes.forEach(function (n, i) { tone(n, 0.22, 'triangle', 0.1, null, i * 0.14); });
  }

  /* ---------- Combate ---------- */
  function tracer(from, to, color) {
    var geo = new THREE.BufferGeometry().setFromPoints([from, to]);
    var line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: color || 0xffe08a, transparent: true, opacity: 0.9 }));
    scene.add(line);
    tracers.push({ line: line, life: 0.07 });
  }
  function feed(text) {
    var div = document.createElement('div');
    div.textContent = text;
    hud.fpsFeed.appendChild(div);
    while (hud.fpsFeed.children.length > 4) hud.fpsFeed.removeChild(hud.fpsFeed.firstChild);
    setTimeout(function () { if (div.parentNode) div.parentNode.removeChild(div); }, 4200);
  }
  function centerMsg(text, ms) {
    hud.fpsCenterMsg.textContent = text;
    clearTimeout(centerMsg._t);
    centerMsg._t = setTimeout(function () { hud.fpsCenterMsg.textContent = ''; }, ms || 1400);
  }
  function reload() {
    if (!player || player.dead || player.reloading > 0 || player.ammo >= 30 || player.reserve <= 0) return;
    player.reloading = 1.6;
    reloadSound();
  }
  function jump() {
    if (player && !player.dead && onGround) { velocityY = 5.4; onGround = false; }
  }
  function shoot(now) {
    if (match.countdown > 0) { player.firing = false; return; }
    if (player.protect > 0) { player.protect = 0; updateCountdownHud(); }
    if (player.ammo <= 0) { emptySound(); reload(); player.lastShot = now; return; }
    player.ammo--; player.lastShot = now; player.recoil = 1;
    shotSound(0);
    var flash = weapon.getObjectByName('flash');
    if (flash) { flash.material.opacity = 0.95; flash.rotation.z = Math.random() * Math.PI; }
    var muzzleWorld = new THREE.Vector3();
    muzzle.getWorldPosition(muzzleWorld);
    flashLight.position.copy(muzzleWorld); flashLight.intensity = 1.6;

    var dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    dir.x += rand(-0.006, 0.006); dir.y += rand(-0.006, 0.006); dir.z += rand(-0.006, 0.006);
    dir.normalize();
    var ray = new THREE.Raycaster(camera.position.clone(), dir, 0.1, 120);
    var targets = obstacleMeshes.slice();
    bots.forEach(function (b) { if (b.alive) b.mesh.traverse(function (o) { if (o.isMesh) targets.push(o); }); });
    var hits = ray.intersectObjects(targets, false);
    var end = camera.position.clone().add(dir.clone().multiplyScalar(90));
    if (hits.length) {
      end = hits[0].point;
      var bot = hits[0].object.userData.bot;
      if (bot && bot.alive) {
        var head = hits[0].object.userData.part === 'head';
        damageBot(bot, head ? 68 : 34, head);
      }
    }
    tracer(muzzleWorld, end, 0xffe08a);
    pitch = clamp(pitch + 0.011, -1.45, 1.45);
    updateHud();
  }
  function damageBot(bot, dmg, head) {
    if (bot.protect > 0 || (match && match.countdown > 0)) return; // nascimento protegido
    bot.hp -= dmg;
    drawBotHp(bot);
    hud.fpsHitmarker.textContent = head ? '✕' : '+';
    hud.fpsHitmarker.style.color = head ? '#f87171' : '#fff';
    hud.fpsHitmarker.classList.add('show');
    clearTimeout(damageBot._t);
    damageBot._t = setTimeout(function () { hud.fpsHitmarker.classList.remove('show'); }, 110);
    hitSound(head);
    if (bot.hp <= 0 && bot.alive) {
      bot.alive = false; bot.respawn = 3;
      bot.mesh.rotation.x = -Math.PI / 2; bot.mesh.position.y = 0.35;
      match.kills++;
      feed('🎯 Você eliminou ' + bot.name + (head ? ' (headshot!)' : ''));
      killSound();
      if (match.kills >= 15) endMatch(true, 'Você chegou a 15 eliminações!');
    }
    updateHud();
  }
  function damagePlayer(dmg, fromName) {
    if (player.dead || match.over || player.protect > 0 || match.countdown > 0) return;
    player.hp -= dmg;
    hud.fpsVignette.style.opacity = 0.85;
    clearTimeout(damagePlayer._t);
    damagePlayer._t = setTimeout(function () { hud.fpsVignette.style.opacity = 0; }, 160);
    hurtSound();
    if (player.hp <= 0) {
      player.hp = 0; player.dead = true; player.respawn = 2.2; player.firing = false;
      match.deaths++; match.botScore++;
      feed('💀 ' + fromName + ' eliminou você');
      centerMsg('💀 Você caiu! Renascendo…', 2100);
      if (match.botScore >= 15) endMatch(false, 'Os bots chegaram a 15 eliminações.');
    }
    updateHud();
  }

  /* ---------- Bots ---------- */
  function updateBot(bot, dt) {
    var cfg = DIFF[difficulty];
    if (!bot.alive) {
      bot.respawn -= dt;
      if (bot.respawn <= 0) {
        var avoidB = [player.pos].concat(bots.filter(function (o) { return o !== bot && o.alive; }).map(function (o) { return o.pos; }));
        var s = chooseSpawn(avoidB);
        bot.pos.set(s.x, 0, s.z); bot.hp = bot.maxHp; bot.alive = true;
        bot.protect = 2; bot.shootCd = rand(1.6, 2.6); bot.burst = 0; bot.target = null;
        bot.mesh.rotation.set(0, Math.atan2(-s.x, -s.z) + Math.PI, 0);
        bot.mesh.position.copy(bot.pos);
        drawBotHp(bot);
      }
      return;
    }
    var eye = bot.pos.clone(); eye.y = 1.55;
    var playerEye = player.pos.clone();
    var d = dist2d(bot.pos, player.pos);
    if (bot.protect > 0) bot.protect -= dt;
    var sees = !player.dead && player.protect <= 0 && match.countdown <= 0 && d < 42 && hasLineOfSight(eye, playerEye);
    bot.think -= dt;
    if (bot.think <= 0) {
      bot.think = 0.35;
      if (!sees && (!bot.target || dist2d(bot.pos, bot.target) < 2.2)) {
        bot.target = WAYPOINTS[Math.floor(Math.random() * WAYPOINTS.length)];
      }
    }
    var move = new THREE.Vector3();
    if (sees) {
      var toPlayer = new THREE.Vector3(player.pos.x - bot.pos.x, 0, player.pos.z - bot.pos.z).normalize();
      bot.mesh.rotation.y = Math.atan2(-toPlayer.x, -toPlayer.z);
      bot.strafeT -= dt;
      if (bot.strafeT <= 0) { bot.strafeT = rand(0.9, 2.2); bot.strafeDir *= -1; }
      var side = new THREE.Vector3(-toPlayer.z, 0, toPlayer.x).multiplyScalar(bot.strafeDir * 0.75);
      if (d > 13) move.add(toPlayer);
      else if (d < 6) move.sub(toPlayer.clone().multiplyScalar(0.7));
      move.add(side);
      // Tiro em rajadas com reação e precisão por dificuldade/distância.
      bot.shootCd -= dt;
      if (bot.shootCd <= 0) {
        bot.shootCd = cfg.react + rand(0.15, 0.55);
        bot.burst = 3;
      }
      if (bot.burst > 0) {
        bot.burst -= dt * 7;
        if (Math.floor(bot.burst * 7) !== Math.floor((bot.burst + dt * 7) * 7)) {
          var from = bot.pos.clone(); from.y = 1.3;
          var aim = player.pos.clone(); aim.y -= 0.25;
          aim.x += rand(-1, 1) * (1 - cfg.acc) * 2.2;
          aim.z += rand(-1, 1) * (1 - cfg.acc) * 2.2;
          tracer(from, aim, 0xfca5a5);
          shotSound(d);
          var hitChance = cfg.acc * clamp(1.25 - d / 45, 0.35, 1.1);
          if (keys.ShiftLeft || keys.ShiftRight) hitChance *= 0.8;
          if (Math.random() < hitChance) damagePlayer(cfg.dmg, bot.name);
        }
      }
    } else if (bot.target) {
      var to = new THREE.Vector3(bot.target.x - bot.pos.x, 0, bot.target.z - bot.pos.z);
      if (to.length() > 0.5) {
        to.normalize(); move.add(to);
        bot.mesh.rotation.y = Math.atan2(-to.x, -to.z);
      }
    }
    // Separação entre bots
    bots.forEach(function (other) {
      if (other === bot || !other.alive) return;
      var dd = dist2d(bot.pos, other.pos);
      if (dd > 0.01 && dd < 1.4) {
        move.x += (bot.pos.x - other.pos.x) / dd * 0.8;
        move.z += (bot.pos.z - other.pos.z) / dd * 0.8;
      }
    });
    if (move.lengthSq() > 0) {
      move.normalize().multiplyScalar(cfg.speed * dt);
      bot.pos.add(move);
      collide(bot.pos, 0.45);
      bot.walkPhase += dt * 9;
      bot.mesh.position.copy(bot.pos);
      bot.mesh.position.y = Math.abs(Math.sin(bot.walkPhase)) * 0.06;
    }
  }

  /* ---------- Loop ---------- */
  function updatePlayer(dt, now) {
    if (player.dead) {
      player.respawn -= dt;
      camera.position.set(player.pos.x, 2.6, player.pos.z);
      camera.rotation.set(-0.7, yaw, 0, 'YXZ');
      if (player.respawn <= 0 && !match.over) {
        var avoidP = bots.filter(function (b) { return b.alive; }).map(function (b) { return b.pos; });
        var s = chooseSpawn(avoidP);
        var kills = match.kills;
        resetPlayer(s);
        match.kills = kills;
        bots.forEach(function (b) { b.target = null; b.burst = 0; });
        centerMsg('🛡️ Organize-se — protegido!', 1500);
        startCountdown();
        updateHud();
      }
      return;
    }
    var speed = (keys.ShiftLeft || keys.ShiftRight) ? 8.2 : 5.6;
    var fwd = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) - joyVec.y;
    var strafe = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + joyVec.x;
    var sin = Math.sin(yaw), cos = Math.cos(yaw);
    var mx = (-sin * fwd + cos * strafe), mz = (-cos * fwd - sin * strafe);
    var len = Math.hypot(mx, mz);
    if (len > 0.01) {
      var scale = speed * dt / Math.max(1, len);
      player.pos.x += mx * scale;
      player.pos.z += mz * scale;
      player.bob += dt * speed * 1.6;
    }
    collide(player.pos, 0.45);
    velocityY -= 15 * dt;
    player.pos.y += velocityY * dt;
    if (player.pos.y <= 1.62) { player.pos.y = 1.62; velocityY = 0; onGround = true; }

    if (player.reloading > 0) {
      player.reloading -= dt;
      weapon.rotation.x = Math.sin(clamp(1 - player.reloading / 1.6, 0, 1) * Math.PI) * -0.55;
      if (player.reloading <= 0) {
        var take = Math.min(30 - player.ammo, player.reserve);
        player.ammo += take; player.reserve -= take;
        weapon.rotation.x = 0;
        updateHud();
      }
    }
    if (player.firing && player.reloading <= 0 && now - player.lastShot >= 125) shoot(now);
    player.recoil = Math.max(0, player.recoil - dt * 9);
    var bobY = len > 0.01 && onGround ? Math.sin(player.bob) * 0.018 : 0;
    weapon.position.set(0.28, -0.26 + bobY, -0.55 + player.recoil * 0.07);
    weapon.rotation.x = player.recoil * 0.09 + (player.reloading > 0 ? weapon.rotation.x : 0);
    var flash = weapon.getObjectByName('flash');
    if (flash) flash.material.opacity = Math.max(0, flash.material.opacity - dt * 18);
    flashLight.intensity = Math.max(0, flashLight.intensity - dt * 22);
    hud.fpsCrosshair.style.transform = 'translate(-50%,-50%) scale(' + (1 + player.recoil * 0.55) + ')';

    camera.position.copy(player.pos);
    camera.rotation.set(pitch, yaw, 0, 'YXZ');

    pickups.forEach(function (p) {
      if (!p.active) {
        p.timer -= dt;
        if (p.timer <= 0) { p.active = true; p.mesh.visible = true; }
        return;
      }
      p.mesh.rotation.y += dt * 2;
      p.mesh.position.y = Math.sin(now / 350) * 0.08;
      if (dist2d(player.pos, p.pos) < 1.15) {
        if (p.type === 'hp' && player.hp < 100) {
          player.hp = Math.min(100, player.hp + 50);
          feed('❤️ +50 de vida'); pickupSound();
          p.active = false; p.timer = 18; p.mesh.visible = false;
        } else if (p.type === 'ammo' && player.reserve < 240) {
          player.reserve += 60;
          feed('🔫 +60 de munição'); pickupSound();
          p.active = false; p.timer = 18; p.mesh.visible = false;
        }
        updateHud();
      }
    });
  }

  function drawMinimap() {
    var c = hud.fpsMinimap, g = c.getContext('2d'), S = c.width;
    g.clearRect(0, 0, S, S);
    g.fillStyle = 'rgba(15,23,42,.85)'; g.fillRect(0, 0, S, S);
    function px(v) { return (v + ARENA) / (ARENA * 2) * S; }
    g.fillStyle = 'rgba(148,163,184,.75)';
    obstacles.forEach(function (o) {
      if (o.maxX - o.minX > ARENA) return;
      g.fillRect(px(o.minX), px(o.minZ), Math.max(2, px(o.maxX) - px(o.minX)), Math.max(2, px(o.maxZ) - px(o.minZ)));
    });
    pickups.forEach(function (p) {
      if (!p.active) return;
      g.fillStyle = p.type === 'hp' ? '#4ade80' : '#fbbf24';
      g.beginPath(); g.arc(px(p.pos.x), px(p.pos.z), 3, 0, 7); g.fill();
    });
    bots.forEach(function (b) {
      if (!b.alive) return;
      g.fillStyle = '#f87171';
      g.beginPath(); g.arc(px(b.pos.x), px(b.pos.z), 3.5, 0, 7); g.fill();
    });
    g.fillStyle = '#7CFC9B';
    g.beginPath(); g.arc(px(player.pos.x), px(player.pos.z), 4.5, 0, 7); g.fill();
    g.strokeStyle = '#7CFC9B'; g.lineWidth = 2;
    g.beginPath();
    g.moveTo(px(player.pos.x), px(player.pos.z));
    g.lineTo(px(player.pos.x - Math.sin(yaw) * 5), px(player.pos.z - Math.cos(yaw) * 5));
    g.stroke();
  }

  function updateHud() {
    if (!player || !match) return;
    hud.fpsKills.textContent = match.kills;
    hud.fpsBotScore.textContent = match.botScore;
    hud.fpsHpText.textContent = Math.ceil(player.hp);
    hud.fpsHpBar.firstElementChild.style.width = clamp(player.hp, 0, 100) + '%';
    hud.fpsHpBar.classList.toggle('low', player.hp <= 35);
    hud.fpsAmmo.textContent = player.reloading > 0 ? '…' : player.ammo;
    hud.fpsReserve.textContent = '/ ' + player.reserve + (player.ammo === 0 ? ' • R RECARREGA' : ' • R RECARREGA');
  }

  function loop() {
    if (!running) return;
    raf = requestAnimationFrame(loop);
    var dt = Math.min(clock.getDelta(), 0.05);
    var now = performance.now();
    if (!paused && match && !match.over) {
      if (match.countdown > 0) {
        match.countdown -= dt;
        var shown = Math.ceil(Math.max(0, match.countdown));
        if (shown !== match.countShown && shown > 0) { match.countShown = shown; countSound(false); }
        if (match.countdown <= 0) {
          match.countdown = 0;
          countSound(true);
          centerMsg('▶ VALENDO!', 800);
        }
        updateCountdownHud();
      }
      if (player && player.protect > 0 && !player.dead) {
        player.protect = Math.max(0, player.protect - dt);
        updateCountdownHud();
      }
      if (match.countdown <= 0) match.time -= dt;
      var t = Math.max(0, Math.ceil(match.time));
      hud.fpsTimer.textContent = Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2);
      if (match.time <= 0) {
        endMatch(match.kills > match.botScore,
          match.kills === match.botScore ? 'Empate no tempo!' : 'Tempo esgotado!');
      } else {
        updatePlayer(dt, now);
        bots.forEach(function (b) { updateBot(b, dt); });
        drawMinimap();
      }
    }
    for (var i = tracers.length - 1; i >= 0; i--) {
      tracers[i].life -= dt;
      tracers[i].line.material.opacity = Math.max(0, tracers[i].life / 0.07) * 0.9;
      if (tracers[i].life <= 0) { scene.remove(tracers[i].line); tracers.splice(i, 1); }
    }
    renderer.render(scene, camera);
  }

  function resize() {
    if (!renderer || screen.hidden) return;
    var w = wrap.clientWidth || window.innerWidth, h = wrap.clientHeight || window.innerHeight;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function bindEntryPoints() {
    ['fpsNavButton', 'homeFpsButton', 'fpsArcadeButton'].forEach(function (id) {
      var el = $(id);
      if (el) el.addEventListener('click', open);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindEntryPoints);
  else bindEntryPoints();
  window.GameGuessArenaFps = { open: open };
})();
