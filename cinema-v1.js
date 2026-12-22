/* Sala de Cinema P2P — Game Guess
   Transmissão gratuita navegador-a-navegador (WebRTC via PeerJS, broker público).
   O arquivo de vídeo nunca sobe para servidor: sai do aparelho do anfitrião
   direto para cada convidado. A biblioteca PeerJS só carrega ao abrir a sala. */
(function () {
  'use strict';
  var PEERJS_CDN = 'https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js';
  var CODE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  var state = {
    role: null, code: null, peer: null, name: '',
    guests: {},        // host: peerId -> {conn, call, name}
    hostConn: null,    // guest: data conn com o anfitrião
    hostCall: null,
    stream: null, objectUrl: null, fileName: '',
    built: false, peerJsPromise: null, heartbeat: null
  };

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = Math.floor(sec % 60);
    return (h ? h + ':' : '') + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }
  function makeCode() {
    var c = '';
    for (var i = 0; i < 6; i++) c += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
    return c;
  }
  function hostId(code) { return 'gg-cinema-' + code.toLowerCase(); }
  function inviteLink(code) {
    return location.origin + location.pathname + '?sala=' + code;
  }
  function setStatus(text, kind) {
    var el = $('cinemaStatus');
    if (!el) return;
    el.textContent = text;
    el.className = 'cinema-status' + (kind ? ' is-' + kind : '');
  }
  function sysMsg(text) { addChat(null, text, true); }
  function addChat(who, text, system) {
    var box = $('cinemaChatLog');
    if (!box) return;
    var div = document.createElement('div');
    div.className = 'cinema-chat-msg' + (system ? ' is-system' : '');
    div.innerHTML = system ? esc(text) : '<b>' + esc(who) + '</b> ' + esc(text);
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }
  function renderParticipants() {
    var list = $('cinemaParticipants');
    if (!list) return;
    var names = [];
    if (state.role === 'host') {
      names.push(state.name + ' (anfitrião)');
      Object.keys(state.guests).forEach(function (id) { names.push(state.guests[id].name || 'Convidado'); });
    } else if (state.participants) {
      names = state.participants.slice();
    }
    list.innerHTML = names.length
      ? names.map(function (n) { return '<li>👤 ' + esc(n) + '</li>'; }).join('')
      : '<li class="cinema-dim">Ninguém ainda</li>';
    var count = $('cinemaCount');
    if (count) count.textContent = names.length ? names.length + (names.length === 1 ? ' pessoa' : ' pessoas') : '';
  }

  function loadPeerJs() {
    if (window.Peer) return Promise.resolve();
    if (state.peerJsPromise) return state.peerJsPromise;
    state.peerJsPromise = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = PEERJS_CDN;
      s.onload = function () { resolve(); };
      s.onerror = function () { state.peerJsPromise = null; reject(new Error('cdn')); };
      document.head.appendChild(s);
    });
    return state.peerJsPromise;
  }

  function buildScreen() {
    if (state.built) return;
    state.built = true;
    var sec = document.createElement('section');
    sec.className = 'screen cinema-screen';
    sec.id = 'cinemaScreen';
    sec.setAttribute('aria-label', 'Sala de Cinema');
    sec.innerHTML =
      '<div class="cinema-wrap">' +
        '<button class="back-link" id="cinemaBack" type="button">← Voltar</button>' +
        '<div class="cinema-head"><p class="eyebrow">🎬 SALA DE CINEMA</p>' +
        '<h2>Assista junto, ao vivo<span class="brand-dot">.</span></h2>' +
        '<p class="cinema-sub">O anfitrião escolhe um vídeo dos próprios arquivos e transmite direto do aparelho dele para os convidados — sem subir o arquivo para servidor nenhum, 100% gratuito.</p></div>' +

        '<div id="cinemaLobby" class="cinema-lobby">' +
          '<label class="cinema-field"><span>Seu nome na sala</span>' +
          '<input id="cinemaName" type="text" maxlength="24" placeholder="Ex.: Alysson" autocomplete="nickname"></label>' +
          '<div class="cinema-lobby-grid">' +
            '<article class="cinema-card"><div class="cinema-card-icon">🍿</div><h3>Criar uma sala</h3>' +
            '<p>Você escolhe o vídeo e controla play, pausa e avanço para todo mundo.</p>' +
            '<button class="primary-btn" id="cinemaCreate" type="button">CRIAR SALA</button></article>' +
            '<article class="cinema-card"><div class="cinema-card-icon">🎟️</div><h3>Entrar numa sala</h3>' +
            '<p>Tem um código ou link de convite? Entre e assista sincronizado.</p>' +
            '<div class="cinema-join-row"><input id="cinemaJoinCode" type="text" maxlength="6" placeholder="CÓDIGO" autocapitalize="characters" autocomplete="off">' +
            '<button class="secondary-btn" id="cinemaJoin" type="button">ENTRAR</button></div></article>' +
          '</div>' +
          '<div class="cinema-notes">' +
            '<p>⚠️ <b>Como funciona:</b> o vídeo sai do aparelho do anfitrião direto para cada convidado (P2P). O anfitrião precisa ficar na sala com a aba aberta; se ele sair, a transmissão acaba.</p>' +
            '<p>📶 A qualidade depende da internet de <b>upload</b> do anfitrião — funciona melhor com 2 a 4 pessoas e vídeos em qualidade média (720p).</p>' +
            '<p>🖥️ Para transmitir, use Chrome ou Edge (computador ou Android). Para assistir, qualquer navegador moderno serve.</p>' +
            '<p>🔒 O arquivo não é enviado a servidor nenhum e some quando a sala fecha. Use vídeos seus ou que você tenha direito de exibir.</p>' +
          '</div>' +
        '</div>' +

        '<div id="cinemaRoom" class="cinema-room hidden">' +
          '<div class="cinema-room-bar">' +
            '<div class="cinema-room-code">Sala <b id="cinemaCodeLabel">------</b> <span id="cinemaCount" class="cinema-dim"></span></div>' +
            '<div class="cinema-room-actions">' +
              '<button class="secondary-btn" id="cinemaCopy" type="button">🔗 COPIAR CONVITE</button>' +
              '<button class="secondary-btn cinema-danger" id="cinemaLeave" type="button">SAIR</button>' +
            '</div>' +
          '</div>' +
          '<p id="cinemaStatus" class="cinema-status" role="status"></p>' +
          '<div class="cinema-stage">' +
            '<video id="cinemaVideo" playsinline></video>' +
            '<div id="cinemaStageOverlay" class="cinema-stage-overlay"><span id="cinemaOverlayText">Aguardando…</span></div>' +
          '</div>' +
          '<div id="cinemaHostControls" class="cinema-host-controls hidden">' +
            '<label class="cinema-file-btn">🎞️ ESCOLHER VÍDEO<input id="cinemaFile" type="file" accept="video/*" hidden></label>' +
            '<button class="primary-btn" id="cinemaPlayPause" type="button">▶ PLAY</button>' +
            '<input id="cinemaSeek" type="range" min="0" max="1000" value="0" aria-label="Avançar ou voltar">' +
            '<span id="cinemaTime" class="cinema-time">00:00 / 00:00</span>' +
          '</div>' +
          '<p id="cinemaNowPlaying" class="cinema-now"></p>' +
          '<div class="cinema-side">' +
            '<div class="cinema-panel"><h3>Na sala</h3><ul id="cinemaParticipants" class="cinema-participants"></ul></div>' +
            '<div class="cinema-panel cinema-chat"><h3>Chat</h3>' +
              '<div id="cinemaChatLog" class="cinema-chat-log" aria-live="polite"></div>' +
              '<form id="cinemaChatForm" class="cinema-chat-form">' +
              '<input id="cinemaChatInput" type="text" maxlength="300" placeholder="Mensagem…" autocomplete="off">' +
              '<button class="primary-btn" type="submit">Enviar</button></form>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.querySelector('main').appendChild(sec);
    bindRoom();
  }

  function showLobby() {
    $('cinemaLobby').classList.remove('hidden');
    $('cinemaRoom').classList.add('hidden');
  }
  function showRoom() {
    $('cinemaLobby').classList.add('hidden');
    $('cinemaRoom').classList.remove('hidden');
    $('cinemaCodeLabel').textContent = state.code || '------';
  }
  function overlay(text) {
    var o = $('cinemaStageOverlay');
    if (!o) return;
    if (text) { $('cinemaOverlayText').textContent = text; o.classList.remove('hidden'); }
    else o.classList.add('hidden');
  }
  function myName() {
    var v = ($('cinemaName').value || '').trim();
    return v || (state.role === 'host' ? 'Anfitrião' : 'Convidado');
  }

  /* ---------- Anfitrião ---------- */
  function broadcast(msg, exceptId) {
    Object.keys(state.guests).forEach(function (id) {
      if (id === exceptId) return;
      var g = state.guests[id];
      if (g.conn && g.conn.open) { try { g.conn.send(msg); } catch (e) {} }
    });
  }
  function participantNames() {
    var names = [state.name + ' (anfitrião)'];
    Object.keys(state.guests).forEach(function (id) { names.push(state.guests[id].name || 'Convidado'); });
    return names;
  }
  function syncState() {
    var v = $('cinemaVideo');
    return {
      type: 'state', title: state.fileName || '',
      playing: !!(v && !v.paused && !v.ended),
      time: v ? v.currentTime : 0, duration: v && isFinite(v.duration) ? v.duration : 0
    };
  }
  function pushState() { if (state.role === 'host') broadcast(syncState()); }

  function callGuest(id) {
    var g = state.guests[id];
    if (!g || !state.peer || !state.stream) return;
    if (g.call) { try { g.call.close(); } catch (e) {} }
    g.call = state.peer.call(id, state.stream);
    if (g.call) g.call.on('error', function () {});
  }
  function refreshStream() {
    var v = $('cinemaVideo');
    if (!v || typeof v.captureStream !== 'function') return false;
    try { state.stream = v.captureStream(); } catch (e) { return false; }
    Object.keys(state.guests).forEach(callGuest);
    return true;
  }

  function createRoom() {
    state.role = 'host';
    state.name = myName();
    state.code = makeCode();
    showRoom();
    $('cinemaHostControls').classList.remove('hidden');
    $('cinemaVideo').controls = false;
    overlay('Escolha um vídeo para começar a transmitir 🎞️');
    setStatus('Abrindo a sala…');
    renderParticipants();
    loadPeerJs().then(function () {
      state.peer = new window.Peer(hostId(state.code), { debug: 0 });
      state.peer.on('open', function () {
        setStatus('Sala aberta! Compartilhe o convite e escolha o vídeo.', 'ok');
        sysMsg('Sala ' + state.code + ' criada. Envie o link de convite para os amigos.');
      });
      state.peer.on('connection', function (conn) {
        var id = conn.peer;
        state.guests[id] = { conn: conn, call: null, name: 'Convidado' };
        conn.on('data', function (msg) {
          if (!msg || typeof msg !== 'object') return;
          if (msg.type === 'hello') {
            state.guests[id].name = String(msg.name || 'Convidado').slice(0, 24);
            renderParticipants();
            broadcast({ type: 'participants', names: participantNames() });
            sysMsg(state.guests[id].name + ' entrou na sala 👋');
            if (state.stream) callGuest(id);
            conn.send(syncState());
          } else if (msg.type === 'chat') {
            var text = String(msg.text || '').slice(0, 300);
            if (!text) return;
            addChat(state.guests[id].name, text);
            broadcast({ type: 'chat', name: state.guests[id].name, text: text }, id);
          }
        });
        conn.on('close', function () {
          var g = state.guests[id];
          if (g && g.call) { try { g.call.close(); } catch (e) {} }
          var nm = g ? g.name : 'Convidado';
          delete state.guests[id];
          renderParticipants();
          broadcast({ type: 'participants', names: participantNames() });
          sysMsg(nm + ' saiu da sala.');
        });
      });
      state.peer.on('error', function (err) {
        if (err && err.type === 'unavailable-id') {
          state.code = makeCode();
          try { state.peer.destroy(); } catch (e) {}
          createRoomRetry();
        } else {
          setStatus('Problema de conexão com o serviço de sinalização. Verifique a internet e tente criar a sala de novo.', 'err');
        }
      });
      state.heartbeat = setInterval(pushState, 3000);
    }).catch(function () {
      setStatus('Não consegui carregar a biblioteca de transmissão. Verifique a internet e tente de novo.', 'err');
    });
  }
  function createRoomRetry() {
    showRoom();
    setStatus('Código repetido, gerando outro…');
    state.peer = new window.Peer(hostId(state.code), { debug: 0 });
    state.peer.on('open', function () { setStatus('Sala aberta! Compartilhe o convite e escolha o vídeo.', 'ok'); });
    state.peer.on('connection', function (conn) {
      var id = conn.peer;
      state.guests[id] = { conn: conn, call: null, name: 'Convidado' };
      conn.on('data', function (msg) {
        if (!msg) return;
        if (msg.type === 'hello') {
          state.guests[id].name = String(msg.name || 'Convidado').slice(0, 24);
          renderParticipants();
          broadcast({ type: 'participants', names: participantNames() });
          if (state.stream) callGuest(id);
          conn.send(syncState());
        } else if (msg.type === 'chat') {
          var text = String(msg.text || '').slice(0, 300);
          if (!text) return;
          addChat(state.guests[id].name, text);
          broadcast({ type: 'chat', name: state.guests[id].name, text: text }, id);
        }
      });
      conn.on('close', function () {
        delete state.guests[id];
        renderParticipants();
        broadcast({ type: 'participants', names: participantNames() });
      });
    });
  }

  function onFileChosen(file) {
    if (!file) return;
    var v = $('cinemaVideo');
    if (state.objectUrl) URL.revokeObjectURL(state.objectUrl);
    state.objectUrl = URL.createObjectURL(file);
    state.fileName = file.name;
    v.srcObject = null;
    v.src = state.objectUrl;
    v.muted = false;
    $('cinemaNowPlaying').textContent = '🎞️ ' + file.name;
    overlay(null);
    var started = v.play();
    if (started && started.catch) started.catch(function () {
      overlay('Toque em PLAY para começar ▶');
    });
    v.onloadedmetadata = function () {
      if (!refreshStream()) {
        setStatus('Este navegador não consegue transmitir vídeo de arquivo (captureStream indisponível). Tente no Chrome ou Edge.', 'err');
      } else {
        setStatus('Transmitindo ao vivo para a sala 📡', 'ok');
      }
      pushState();
    };
    pushState();
  }

  /* ---------- Convidado ---------- */
  function joinRoom(code) {
    code = String(code || '').trim().toUpperCase();
    if (code.length !== 6) { setStatus('Digite o código de 6 letras/números da sala.', 'err'); return; }
    state.role = 'guest';
    state.name = myName();
    state.code = code;
    state.participants = [];
    showRoom();
    $('cinemaHostControls').classList.add('hidden');
    var v = $('cinemaVideo');
    v.controls = true;
    overlay('Conectando à sala ' + code + '…');
    setStatus('Conectando…');
    renderParticipants();
    loadPeerJs().then(function () {
      state.peer = new window.Peer({ debug: 0 });
      state.peer.on('open', function () {
        var conn = state.peer.connect(hostId(code), { reliable: true });
        state.hostConn = conn;
        var opened = false;
        conn.on('open', function () {
          opened = true;
          conn.send({ type: 'hello', name: state.name });
          setStatus('Conectado! Aguardando o vídeo do anfitrião…', 'ok');
          overlay('Conectado ✅ Aguardando o anfitrião dar play…');
        });
        conn.on('data', function (msg) {
          if (!msg || typeof msg !== 'object') return;
          if (msg.type === 'chat') addChat(msg.name, msg.text);
          else if (msg.type === 'participants') { state.participants = msg.names || []; renderParticipants(); }
          else if (msg.type === 'state') {
            $('cinemaNowPlaying').textContent = msg.title ? '🎞️ ' + msg.title : '';
            if (!state.hostCall) {
              overlay(msg.title
                ? (msg.playing ? 'Recebendo a transmissão…' : 'O anfitrião pausou ⏸️')
                : 'O anfitrião ainda não escolheu o vídeo 🍿');
            }
          } else if (msg.type === 'bye') {
            overlay('O anfitrião encerrou a sala 👋');
            setStatus('Sala encerrada pelo anfitrião.');
          }
        });
        conn.on('close', function () {
          if (opened) { overlay('A conexão com a sala caiu.'); setStatus('Desconectado da sala.', 'err'); }
        });
        setTimeout(function () {
          if (!opened) {
            overlay('Não achei essa sala 🤔');
            setStatus('Sala não encontrada. Confira o código e se o anfitrião já criou a sala.', 'err');
          }
        }, 12000);
      });
      state.peer.on('call', function (call) {
        state.hostCall = call;
        call.answer();
        call.on('stream', function (remote) {
          var vid = $('cinemaVideo');
          vid.src = '';
          vid.srcObject = remote;
          overlay(null);
          setStatus('Assistindo ao vivo 📺', 'ok');
          var p = vid.play();
          if (p && p.catch) p.catch(function () { overlay('Toque no vídeo para assistir ▶'); });
        });
        call.on('close', function () { state.hostCall = null; });
      });
      state.peer.on('error', function (err) {
        if (err && err.type === 'peer-unavailable') {
          overlay('Não achei essa sala 🤔');
          setStatus('Sala não encontrada. Confira o código e se o anfitrião já criou a sala.', 'err');
        }
      });
    }).catch(function () {
      setStatus('Não consegui carregar a biblioteca de transmissão. Verifique a internet e tente de novo.', 'err');
    });
  }

  function leaveRoom() {
    if (state.role === 'host') broadcast({ type: 'bye' });
    if (state.heartbeat) { clearInterval(state.heartbeat); state.heartbeat = null; }
    Object.keys(state.guests).forEach(function (id) {
      var g = state.guests[id];
      if (g.call) { try { g.call.close(); } catch (e) {} }
      if (g.conn) { try { g.conn.close(); } catch (e) {} }
    });
    state.guests = {};
    if (state.hostCall) { try { state.hostCall.close(); } catch (e) {} state.hostCall = null; }
    if (state.hostConn) { try { state.hostConn.close(); } catch (e) {} state.hostConn = null; }
    if (state.peer) { try { state.peer.destroy(); } catch (e) {} state.peer = null; }
    var v = $('cinemaVideo');
    if (v) { v.pause(); v.removeAttribute('src'); v.srcObject = null; v.load(); }
    if (state.objectUrl) { URL.revokeObjectURL(state.objectUrl); state.objectUrl = null; }
    state.stream = null; state.fileName = ''; state.role = null; state.code = null; state.participants = [];
    $('cinemaChatLog').innerHTML = '';
    $('cinemaNowPlaying').textContent = '';
    if (history.replaceState) {
      var url = new URL(location.href);
      url.searchParams.delete('sala');
      history.replaceState(null, '', url.toString());
    }
    showLobby();
  }

  function bindRoom() {
    $('cinemaBack').addEventListener('click', function () {
      if (window.GameGuessCore && window.GameGuessCore.showScreen) window.GameGuessCore.showScreen('homeScreen');
    });
    $('cinemaCreate').addEventListener('click', createRoom);
    $('cinemaJoin').addEventListener('click', function () { joinRoom($('cinemaJoinCode').value); });
    $('cinemaJoinCode').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') joinRoom($('cinemaJoinCode').value);
    });
    $('cinemaLeave').addEventListener('click', leaveRoom);
    $('cinemaCopy').addEventListener('click', function () {
      var link = inviteLink(state.code);
      var done = function () { setStatus('Convite copiado! Cole no WhatsApp dos amigos 🔗', 'ok'); };
      if (navigator.share) {
        navigator.share({ title: 'Sala de Cinema — Game Guess', text: 'Entra na minha sala de cinema! Código ' + state.code, url: link }).catch(function () {});
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link).then(done).catch(function () { window.prompt('Copie o convite:', link); });
      } else {
        window.prompt('Copie o convite:', link);
      }
    });
    $('cinemaFile').addEventListener('change', function (e) { onFileChosen(e.target.files && e.target.files[0]); });
    var v = $('cinemaVideo');
    $('cinemaPlayPause').addEventListener('click', function () {
      if (!state.fileName) { setStatus('Escolha um vídeo primeiro 🎞️'); return; }
      if (v.paused) v.play(); else v.pause();
    });
    ['play', 'pause', 'seeked', 'ended'].forEach(function (ev) {
      v.addEventListener(ev, function () {
        $('cinemaPlayPause').textContent = v.paused ? '▶ PLAY' : '⏸ PAUSAR';
        if (ev === 'play' && state.role === 'host' && !state.stream) refreshStream();
        pushState();
      });
    });
    v.addEventListener('timeupdate', function () {
      if (state.role !== 'host') return;
      var seek = $('cinemaSeek');
      if (isFinite(v.duration) && v.duration > 0 && document.activeElement !== seek) {
        seek.value = Math.round((v.currentTime / v.duration) * 1000);
      }
      $('cinemaTime').textContent = fmtTime(v.currentTime) + ' / ' + fmtTime(v.duration);
    });
    $('cinemaSeek').addEventListener('input', function (e) {
      if (state.role !== 'host' || !isFinite(v.duration) || !v.duration) return;
      v.currentTime = (Number(e.target.value) / 1000) * v.duration;
    });
    $('cinemaChatForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var input = $('cinemaChatInput');
      var text = input.value.trim();
      if (!text) return;
      input.value = '';
      addChat(state.name, text);
      if (state.role === 'host') broadcast({ type: 'chat', name: state.name, text: text });
      else if (state.hostConn && state.hostConn.open) state.hostConn.send({ type: 'chat', text: text });
    });
    window.addEventListener('beforeunload', function () {
      if (state.role === 'host') broadcast({ type: 'bye' });
    });
  }

  function open() {
    buildScreen();
    if (window.GameGuessCore && window.GameGuessCore.showScreen) window.GameGuessCore.showScreen('cinemaScreen');
    else {
      document.querySelectorAll('.screen').forEach(function (el) { el.classList.toggle('active', el.id === 'cinemaScreen'); });
    }
  }

  function init() {
    var navBtn = $('cinemaNavButton');
    if (navBtn) navBtn.addEventListener('click', open);
    var cardBtn = $('homeCinemaButton');
    if (cardBtn) cardBtn.addEventListener('click', open);
    var params = new URLSearchParams(location.search);
    var sala = params.get('sala');
    if (sala) {
      open();
      $('cinemaJoinCode').value = sala.toUpperCase().slice(0, 6);
      setStatus('Você foi convidado para a sala ' + sala.toUpperCase() + '. Coloque seu nome e toque em ENTRAR 🎟️', 'ok');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.GameGuessCinema = { open: open };
})();
