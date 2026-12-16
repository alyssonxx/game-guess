(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const CORE = () => window.GameGuessCore;
  const FB = () => window.GameGuessFirebase;
  const VERSION = '3.6.2';

  const GAMES = {
    kf2k2mp2: {
      title: 'KOF 2002 Magic Plus II', icon: '🥊', system: 'Neo Geo', core: 'fbneo',
      url: '/roms/v178/kf2k2mp2.zip', size: 86694745
    },
    neobombe: {
      title: 'Neo Bomberman', icon: '💣', system: 'Neo Geo', core: 'fbneo',
      url: '/roms/neogeo/neobombe.zip', size: 7431142
    },
    samsh5spho: {
      title: 'Samurai Shodown V Special', icon: '⚔️', system: 'Neo Geo', core: 'fbneo',
      url: '/roms/arcade/samsh5spho.zip', size: 83295234
    },
    mvsc: {
      title: 'Marvel vs. Capcom', icon: '🦸', system: 'CPS-2', core: 'fbneo',
      url: '/roms/arcade/mvsc.zip', size: 21493122
    },
    xmvsfur1: {
      title: 'X-Men vs. Street Fighter', icon: '✖️', system: 'CPS-2', core: 'fbneo',
      url: '/roms/arcade/xmvsfur1.zip', size: 18468916
    }
  };

  let selected = '';
  let roomCode = '';
  let room = null;
  let unsub = null;
  let sessionArmed = false;
  let launched = false;
  let launching = false;
  let lastLaunchAt = 0;
  let readyRoom = '';
  let readySyncPromise = null;
  let processedFinishedRoom = '';
  let resultSubmitting = false;
  const diagEvents = [];
  function masked(v=''){v=String(v||'');return v?`${v.slice(0,6)}…${v.slice(-4)}`:'';}
  function diag(event,data={}){diagEvents.push({at:new Date().toISOString(),event:String(event||'event'),...data});if(diagEvents.length>250)diagEvents.splice(0,diagEvents.length-250);}
  function diagnosticReport(){const me=user()?.uid||'';return {version:VERSION,generatedAt:new Date().toISOString(),userAgent:navigator.userAgent,online:navigator.onLine,firebaseConnected:Boolean(FB()?.isConnected?.()),selected,roomCode,role:roomCode?(isHost()?'host':'guest'):'none',me:masked(me),launched,sessionArmed,readyRoom,room:room?{code:room.code,status:room.status,launchState:room.launchState,rtcRoomName:room.rtcRoomName||'',hostUid:masked(room.hostUid),guestUid:masked(room.guestUid),players:Object.keys(room.players||{}).map(masked),clientReady:Object.fromEntries(Object.entries(room.clientReady||{}).map(([k,v])=>[masked(k),{ready:Boolean(v?.ready),sessionId:masked(v?.sessionId)}])),presence:Object.fromEntries(Object.entries(room.presence||{}).map(([k,v])=>[masked(k),Object.keys(v||{}).length]))}:null,events:[...diagEvents]};}
  function downloadDiagnostic(){try{const report=diagnosticReport(),blob=new Blob([JSON.stringify(report,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`game-guess-x1-${roomCode||'sem-sala'}-${Date.now()}.json`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),800);toast('Diagnóstico X1','Relatório baixado. Envie o JSON para análise.','achievement');}catch(e){toast('Diagnóstico X1',e?.message||String(e),'error');}}

  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  }[c]));

  function toast(title, message, type='') { CORE()?.toast?.(title, message, type); }
  function show(id) { CORE()?.showScreen?.(id); }
  function user() { return FB()?.getUser?.() || null; }
  function game(key=selected) { return GAMES[key] || null; }
  function playerName() {
    const u = user(), p = CORE()?.getProfile?.() || {};
    return String(p.nickname || u?.displayName || u?.email?.split('@')[0] || 'PLAYER').trim().slice(0,20) || 'PLAYER';
  }

  function setHubStatus(message, kind='info') {
    const el = $('arcadeActionStatus');
    if (!el) return;
    el.dataset.kind = kind;
    const dot = el.querySelector('.arcade-v2-status-dot');
    if (dot) dot.textContent = kind === 'error' ? '!' : kind === 'loading' ? '…' : kind === 'ok' ? '✓' : '';
    const b = el.querySelector('b');
    const span = el.querySelector('span:last-child');
    if (b) b.textContent = kind === 'error' ? 'Atenção.' : kind === 'loading' ? 'Carregando.' : kind === 'ok' ? 'Pronto.' : 'Arcade.';
    if (span) span.textContent = message;
  }

  function setOnlineStatus(message, kind='info') {
    const el = $('arcadeOnlineStatus');
    if (!el) return;
    el.dataset.kind = kind;
    const bullet = el.querySelector('span');
    if (bullet) bullet.textContent = kind === 'error' ? '!' : kind === 'ok' ? '✓' : kind === 'loading' ? '…' : '●';
    const b = el.querySelector('b');
    if (b) b.textContent = message;
  }

  function setPlayStatus(message, kind='info') {
    const el = $('arcadePlayConnection');
    if (!el) return;
    el.dataset.kind = kind;
    el.textContent = message;
  }

  async function head(url, timeout=4500) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeout);
    try {
      const r = await fetch(url, { method:'HEAD', cache:'no-store', signal:ctrl.signal });
      return { ok:r.ok, status:r.status, size:Number(r.headers.get('content-length') || 0) };
    } catch (e) {
      return { ok:false, status:0, error:e?.name === 'AbortError' ? 'timeout' : 'network' };
    } finally { clearTimeout(timer); }
  }

  // Não bloqueia a jogabilidade quando o host não responde HEAD. Só barra 404/410
  // ou tamanho comprovadamente incompatível.
  async function validate(key=selected, { quiet=false }={}) {
    const g = game(key);
    if (!g) return false;
    const r = await head(g.url);
    if (r.status === 404 || r.status === 410) {
      if (!quiet) {
        setHubStatus(`A ROM de ${g.title} não está no deploy: ${g.url}`, 'error');
        setOnlineStatus(`ROM ausente no deploy: ${g.url}`, 'error');
        toast(g.title, `ROM não encontrada: ${g.url}`, 'error');
        showRomMissing(g, `A checagem HTTP retornou ${r.status}.`, key);
      }
      return false;
    }
    if (r.ok && r.size && g.size && r.size !== g.size) {
      if (!quiet) {
        const msg = `ROM com tamanho diferente: ${r.size} bytes; esperado ${g.size}.`;
        showRomMissing(g, msg, key); setHubStatus(msg, 'error'); setOnlineStatus(msg, 'error'); toast(g.title, msg, 'error');
      }
      return false;
    }
    $('arcadeRomMissingPanel')?.classList.add('hidden');
    // Em Vercel/CDNs, HEAD pode falhar mesmo com GET funcionando. O player faz a
    // validação definitiva e mostra erro dentro da própria tela.
    return true;
  }

  function showRomMissing(g, detail='Arquivo não encontrado no deploy.', key=selected) {
    const box=$('arcadeRomMissingPanel'); if(!box)return;
    const file=String(g?.url||'').split('/').pop()||'arquivo ROM';
    const folder=String(g?.url||'').slice(0,String(g?.url||'').lastIndexOf('/'))||'/roms';
    box.classList.remove('hidden');
    box.innerHTML=`<div class="gg-rom-missing-icon">📦</div><div class="gg-rom-missing-copy"><p class="eyebrow">ARQUIVO NECESSÁRIO</p><h3>ROM de ${esc(g?.title||'Jogo')} não encontrada</h3><p>${esc(detail)}</p><dl><div><dt>Arquivo</dt><dd><code>${esc(file)}</code></dd></div><div><dt>Pasta esperada</dt><dd><code>${esc(folder)}/</code></dd></div></dl><div class="gg-rom-missing-actions"><a class="secondary-btn" href="/KOF-SETUP.md" target="_blank" rel="noopener">ABRIR KOF-SETUP.md</a><button type="button" class="primary-btn" data-rom-recheck="${esc(key)}">VERIFICAR NOVAMENTE</button></div></div>`;
  }

  async function renderRomIndicators(){
    const cards=[...document.querySelectorAll('[data-game-card]')];
    await Promise.all(cards.map(async card=>{
      const key=card.dataset.gameCard,g=GAMES[key]; if(!g)return;
      const head=card.querySelector('.arcade-v2-card-head'); if(!head)return;
      let badge=head.querySelector('.gg-rom-indicator');
      if(!badge){badge=document.createElement('span');badge.className='gg-rom-indicator';badge.textContent='Verificando ROM…';head.appendChild(badge);}
      const r=await headCheck(g.url,3000);
      if(r.status===404||r.status===410){badge.textContent='ROM FALTANDO';badge.dataset.state='missing';}
      else if(r.ok&&r.size&&g.size&&r.size!==g.size){badge.textContent='ROM COM TAMANHO DIFERENTE';badge.dataset.state='missing';}
      else if(r.ok){badge.textContent='ROM OK';badge.dataset.state='ok';}
      else {badge.textContent='ROM NÃO CONFIRMADA';badge.dataset.state='unknown';}
    }));
  }
  const headCheck=(url,timeout=3000)=>head(url,timeout);

  function playUrl(mode, launchAt=0) {
    const g = game();
    if (!g) return '';
    const name = playerName();
    if (mode === 'online') {
      const role = isHost() ? 'host' : 'guest';
      const rtc = String(room?.rtcRoomName || '');
      return `/arcade-player.html?v=${VERSION}&game=${encodeURIComponent(selected)}&role=${role}&room=${encodeURIComponent(roomCode)}&gameId=${encodeURIComponent(room?.gameId || 1)}&launch=${encodeURIComponent(launchAt || room?.launchAt || Date.now())}&rtc=${encodeURIComponent(rtc)}&name=${encodeURIComponent(name)}`;
    }
    const players = mode === 'local2' ? 2 : 1;
    return `/arcade-player.html?v=${VERSION}&game=${encodeURIComponent(selected)}&role=local&players=${players}&name=${encodeURIComponent(name)}`;
  }

  function markBusy(button, busy, text='') {
    if (!button) return;
    if (busy) {
      if (!button.dataset.originalHtml) button.dataset.originalHtml = button.innerHTML;
      button.disabled = true;
      button.classList.add('is-busy');
      if (text) button.innerHTML = text;
    } else {
      button.disabled = false;
      button.classList.remove('is-busy');
      if (button.dataset.originalHtml) button.innerHTML = button.dataset.originalHtml;
    }
  }

  async function launchLocal(key, players, button=null) {
    selected = key;
    const g = game();
    if (!g) return;
    markBusy(button, true, '⏳ VERIFICANDO ROM…');
    $('arcadeRomMissingPanel')?.classList.add('hidden');
    setHubStatus(`Verificando o arquivo de ${g.title} antes de abrir…`, 'loading');
    const rom=await head(g.url,4500);
    const missing=rom.status===404||rom.status===410||(rom.ok&&rom.size&&g.size&&rom.size!==g.size);
    if(missing){
      const detail=rom.status===404||rom.status===410?'O servidor respondeu que o arquivo não existe neste endereço.':`O arquivo publicado tem ${rom.size} bytes; o catálogo espera ${g.size} bytes.`;
      showRomMissing(g,detail);setHubStatus(`Não foi possível abrir ${g.title}: ROM ausente ou incompatível.`, 'error');
      markBusy(button,false);CORE()?.announce?.(`ROM de ${g.title} faltando ou incompatível. Consulte o guia de instalação.`);return;
    }
    if(!rom.ok)setHubStatus(`Não foi possível confirmar a ROM de ${g.title} antes de abrir. O player fará a checagem final.`, 'info');
    else setHubStatus(`ROM verificada. Abrindo ${g.title}…`, 'ok');

    const frame = $('arcadePlayFrame');
    $('arcadePlayTitle').textContent = `${g.icon} ${g.title.toUpperCase()}`;
    $('arcadePlayMode').textContent = players === 2 ? '2 PLAYERS LOCAL' : '1 PLAYER LOCAL';
    frame.title = `${g.title} • ${players}P local`;
    frame.src = playUrl(players === 2 ? 'local2' : 'local1');
    setPlayStatus('Carregando ROM e emulador…', 'loading');
    show('arcadePlayScreen');
    setTimeout(() => markBusy(button, false), 450);
  }

  function playerOnline(uid, r=room) { return Boolean(uid && Object.keys(r?.presence?.[uid] || {}).length); }
  function expectedSession(uid, r=room) {
    if (!uid || !r) return '';
    if (uid === r.hostUid) return String(r.hostSessionId || '');
    if (uid === r.guestUid) return String(r.guestSessionId || '');
    return '';
  }
  function playerReady(uid, r=room) {
    const ready = r?.clientReady?.[uid];
    if (!ready?.ready || !playerOnline(uid, r)) return false;
    const expected = expectedSession(uid, r);
    return !expected || !ready.sessionId || String(ready.sessionId) === expected;
  }
  function playerCount() { return room ? Object.keys(room.players || {}).length : 0; }
  function connectedCount() { return room ? Object.keys(room.players || {}).filter(uid => playerOnline(uid)).length : 0; }
  function readyCount() { return room ? Object.keys(room.players || {}).filter(uid => playerReady(uid)).length : 0; }
  function isHost() { const u=user(),sid=FB()?.sessionId; return Boolean(u&&room?.hostUid===u.uid&&(!room?.hostSessionId||!sid||room.hostSessionId===sid)); }

  function opponentUid() {
    const me = user()?.uid;
    return Object.keys(room?.players || {}).find(uid => uid !== me) || '';
  }

  function renderResultActions() {
    const box = $('arcadeMatchResultActions');
    const win = $('arcadeReportWin');
    const loss = $('arcadeReportLoss');
    if (!box) return;
    const me = user()?.uid;
    const active = Boolean(launched && roomCode && room && me && room.players?.[me]);
    box.classList.toggle('hidden', !active);
    box.classList.toggle('active', active);
    if (!active) return;
    const finished = room.status === 'finished' && Boolean(room.winnerUid);
    const myVote = room.resultVotes?.[me] || '';
    const rival = opponentUid();
    if (win) {
      win.disabled = resultSubmitting || finished;
      win.classList.toggle('selected', myVote === me);
      win.textContent = finished ? (room.winnerUid === me ? '🏆 VITÓRIA CONFIRMADA' : '✓ RESULTADO CONFIRMADO') : (myVote === me ? '✓ VOCÊ: EU VENCI' : '🏆 EU VENCI');
    }
    if (loss) {
      loss.disabled = resultSubmitting || finished;
      loss.classList.toggle('selected', Boolean(rival && myVote === rival));
      loss.textContent = finished ? (room.winnerUid === rival ? '🏳 RIVAL VENCEU' : '✓ RESULTADO CONFIRMADO') : (rival && myVote === rival ? '✓ VOCÊ: RIVAL VENCEU' : '🏳 RIVAL VENCEU');
    }
  }

  async function handleFinishedRoom() {
    if (!roomCode || !room?.winnerUid || room.status !== 'finished' || processedFinishedRoom === roomCode) return;
    processedFinishedRoom = roomCode;
    renderResultActions();
    try {
      $('arcadePlayFrame')?.contentWindow?.postMessage({ type:'arcade-replay-stop', meta:{ reason:'confirmed-result', winnerUid:room.winnerUid, fightRoomCode:roomCode } }, location.origin);
    } catch {}
    const me = user()?.uid;
    const won = Boolean(me && room.winnerUid === me);
    setPlayStatus(won ? '🏆 Vitória confirmada pelos dois jogadores.' : 'Resultado confirmado pelos dois jogadores.', won ? 'ok' : 'info');
    let rankedRecord=null;
    try {
      const record = await FB()?.recordArcadeMatchResult?.(roomCode, selected);rankedRecord=record;
      if (record?.recorded) {
        const sign = Number(record.delta||0) > 0 ? '+' : '';
        const placement = Number(record.placement||0) < Number(record.placementTotal||10) ? ` • classificação ${record.placement}/${record.placementTotal||10}` : '';
        const rw=record.reward||{},coinText=Number(rw.totalCoins||0)>0?` • 🪙 +${Number(rw.totalCoins||0)} AC`:'';
        toast('Arcade Ranked', `${record.divisionIcon||'🎮'} ${record.division||'Recruta'} • ${sign}${Number(record.delta||0)} RP • ${Number(record.rp||0)} RP${placement}${coinText}`);
        if(rw.rankUps?.length){const latest=rw.rankUps[rw.rankUps.length-1],rank=FB()?.arcadeRewardRanks?.().find?.(r=>r.key===latest);if(rank)toast('⬆️ Subiu de rank!', `${rank.icon} ${rank.label} • +${Number(rank.coins||0)} Arcade Coins`,'achievement');}
        if(rw.unlocked?.length)toast('🎁 Recompensa desbloqueada', `${rw.unlocked.length} novo(s) cosmético(s) disponível(is) em Recompensas.`,'achievement');
      }
    } catch (e) { console.warn('Arcade ranked result:', e); }
    if (room.tournamentCode && room.tournamentMatchId) {
      try {
        await FB()?.recordArcadeTournamentFightResult?.(room.tournamentCode, room.tournamentMatchId, roomCode, room.winnerUid);
        toast('Torneio', 'Resultado aplicado à série. Volte à chave para continuar.');
      } catch (e) { console.warn('Tournament result:', e); }
    }
    if(rankedRecord?.recorded){try{window.GameGuessCompetitiveUI?.showPostMatch?.({record:rankedRecord,room,game:selected});}catch(e){console.warn('Post-match:',e);}}
  }

  async function submitMyResult(wonMe) {
    if (!roomCode || !room || resultSubmitting) return;
    const me = user()?.uid, rival = opponentUid();
    if (!me || !rival) return setPlayStatus('Aguardando o segundo jogador para confirmar o resultado.', 'error');
    const winnerUid = wonMe ? me : rival;
    resultSubmitting = true; renderResultActions();
    try {
      setPlayStatus('Resultado enviado. Aguardando a confirmação do outro jogador…', 'loading');
      const latest = await FB()?.submitFightResult?.(roomCode, winnerUid);
      if (latest) room = latest;
      renderResultActions();
      if (room?.status === 'finished') await handleFinishedRoom();
      else setPlayStatus('Seu voto foi registrado. O resultado só vale quando os dois jogadores concordarem.', 'info');
    } catch (e) {
      setPlayStatus(e?.message || 'Não foi possível enviar o resultado.', 'error');
    } finally { resultSubmitting = false; renderResultActions(); }
  }

  async function ensureReady() {
    if (readySyncPromise) return readySyncPromise;
    readySyncPromise = (async () => {
    if (!roomCode || !user() || !selected) return false;
    const uid = user().uid, sid = FB()?.sessionId;
    if (!playerOnline(uid)) {
      readyRoom = '';
      setOnlineStatus('Reconectando este aparelho ao Firebase…', 'loading');
      return false;
    }
    const serverReady = room?.clientReady?.[uid];
    const expected = expectedSession(uid);
    if (serverReady?.ready && (!expected || !serverReady.sessionId || String(serverReady.sessionId) === expected) && (!sid || !expected || sid === expected)) {
      readyRoom = roomCode;
      return true;
    }
    // Nunca confie apenas no cache local. O Firebase remove clientReady no
    // onDisconnect; após reconectar é obrigatório gravar o estado pronto de novo.
    readyRoom = '';
    setOnlineStatus('Verificando este aparelho…', 'loading');
    if (!await validate(selected)) return false;
    try {
      const ok = await FB()?.markFightReady?.(roomCode, true);
      if (ok) { readyRoom = roomCode; setOnlineStatus('Aparelho pronto. Aguardando o outro jogador…', 'ok'); }
      return Boolean(ok);
    } catch (e) {
      readyRoom = '';
      setOnlineStatus(e?.message || 'Falha ao marcar este aparelho como pronto.', 'error');
      return false;
    }
    })();
    try { return await readySyncPromise; }
    finally { readySyncPromise = null; }
  }

  function renderRoom() {
    const panel = $('arcadeRoomPanel');
    panel?.classList.toggle('hidden', !room);
    if (!room) return;
    const g = game();
    const sid=FB()?.sessionId, me=user()?.uid;
    const boundToOtherSession=Boolean(me&&sid&&((room.hostUid===me&&room.hostSessionId&&room.hostSessionId!==sid)||(room.guestUid===me&&room.guestSessionId&&room.guestSessionId!==sid)));
    if(boundToOtherSession){setOnlineStatus('Esta conta já ocupa esta sala em outro aparelho. Use outra conta no segundo dispositivo.', 'error');}
    $('arcadeRoomCode').textContent = room.code || roomCode;
    $('arcadeRoomGame').textContent = `${g?.icon || '🎮'} ${g?.title || selected} • ${isHost() ? 'HOST / PLAYER 1' : 'CONVIDADO / PLAYER 2'}`;
    $('arcadeRoomPlayers').innerHTML = Object.values(room.players || {}).map(p => {
      const online = playerOnline(p.uid), ready = playerReady(p.uid);
      const state = !online ? '🟡 reconectando ao Firebase' : ready ? '🎮 pronto' : '🔎 verificando aparelho';
      return `
      <div class="kof-player-row arcade-player-row-v2">
        <span>${p.uid === room.hostUid ? '👑' : '🥊'}</span>
        <b>${esc(p.name)}</b>
        <small>${online ? '🟢 online' : '🟡 offline'} • ${state}</small>
      </div>`;
    }).join('');

    const count = playerCount(), connected = connectedCount(), ready = readyCount();
    const status = $('arcadeRoomStatus');
    if (status) {
      if (count < 2) status.textContent = '⏳ 1/2 jogadores • compartilhe o código da sala';
      else if (connected < 2) status.textContent = `🟡 2/2 jogadores • ${connected}/2 online`;
      else if (ready < 2) status.textContent = `🔎 ${ready}/2 aparelhos prontos • sincronizando estado`;
      else status.textContent = '✅ 2/2 jogadores online e prontos para iniciar';
    }

    if (count < 2) setOnlineStatus('Sala criada. Compartilhe o código com seu rival.', 'ok');
    else if (connected < 2) setOnlineStatus('Rival encontrado. Reconectando presença no Firebase…', 'loading');
    else if (ready < 2) setOnlineStatus('Dois jogadores online. Sincronizando o estado de pronto…', 'loading');
    else setOnlineStatus(isHost() ? 'Tudo pronto. Clique em INICIAR ONLINE X1.' : 'Tudo pronto. Aguarde o host iniciar.', 'ok');

    const launch = $('arcadeLaunchButton');
    if (launch) {
      if (isHost()) {
        launch.disabled = launching || count < 2 || connected < 2 || ready < 2;
        launch.textContent = launching ? '⏳ INICIANDO…' : '🚀 INICIAR ONLINE X1';
      } else {
        launch.disabled = true;
        launch.textContent = ready >= 2 ? '✅ PRONTO • AGUARDE O HOST' : (connected < 2 ? '🟡 RECONECTANDO…' : '🔎 SINCRONIZANDO…');
      }
    }

    const claimDrop=$('arcadeClaimDisconnect');
    if(claimDrop){
      const opp=Object.keys(room.players||{}).find(uid=>uid!==me),p=room.players?.[opp]||{},offline=Boolean(opp&&!playerOnline(opp));
      const since=Number(p.disconnectedAt||p.lastSeen||0),elapsed=since?Math.max(0,(FB()?.serverNow?.()||Date.now())-since):0,eligible=room.status==='playing'&&offline&&elapsed>=45000;
      claimDrop.classList.toggle('hidden',!eligible);
      if(room.status==='playing'&&offline&&!eligible&&since){const left=Math.max(1,45-Math.floor(elapsed/1000));claimDrop.classList.remove('hidden');claimDrop.disabled=true;claimDrop.textContent=`⏳ RIVAL DESCONECTADO • ${left}s`;}
      else if(eligible){claimDrop.disabled=false;claimDrop.textContent='⚠️ SOLICITAR VITÓRIA POR QUEDA';}
      else {claimDrop.disabled=true;}
    }

    const launchAt = Number(room.launchAt || 0);
    if (sessionArmed && (room.launchState === 'starting' || room.status === 'playing') && launchAt && !launched && launchAt !== lastLaunchAt) {
      lastLaunchAt = launchAt;
      setTimeout(() => launchOnline(true, launchAt), 90);
    }
    renderResultActions();
    if (launched && room.status !== 'finished') {
      const ids = Object.keys(room.players || {}), votes = ids.map(uid => room.resultVotes?.[uid]).filter(Boolean);
      if (votes.length === 2 && new Set(votes).size > 1) setPlayStatus('⚠️ Os jogadores informaram resultados diferentes. Ajustem a confirmação para o mesmo vencedor.', 'error');
      else if (votes.length === 1) setPlayStatus('Um resultado foi enviado. Aguardando a confirmação do outro jogador…', 'info');
    }
    if (room.status === 'finished' && room.winnerUid) queueMicrotask(() => handleFinishedRoom());
    else ensureReady();
  }

  function watch(code) {
    if (unsub) { try { unsub(); } catch {} }
    unsub = FB()?.watchFightRoom?.(code, (r, e) => {
      if (e) {
        diag('room:error',{message:e?.message||String(e)});
        setOnlineStatus(e?.message || 'Falha ao sincronizar a sala.', 'error');
        toast('Sala Arcade', 'Falha ao sincronizar sala.', 'error');
        return;
      }
      room = r;
      diag('room:snapshot',{status:room?.status||'',launchState:room?.launchState||'',players:Object.keys(room?.players||{}).length,rtcRoomName:room?.rtcRoomName||''});
      if (!room) { leaveRoom(false); return; }
      const roomGame = String(room.arcadeGame || 'kf2k2mp2');
      if (roomGame !== selected) {
        setOnlineStatus('Este código pertence a outro jogo do Arcade.', 'error');
        toast('Sala incompatível', `Esta sala é de ${GAMES[roomGame]?.title || roomGame}.`, 'error');
        leaveRoom(false);
        return;
      }
      renderRoom();
    });
  }

  async function createRoom() {
    diag('create-room:start',{game:selected});
    const g = game();
    if (!g) return;
    if (!FB()?.ready?.() || !user()) {
      setOnlineStatus('Faça login para criar uma sala online.', 'error');
      toast('Arcade Online', 'Faça login antes de criar sala.', 'error');
      return;
    }
    const btn = $('arcadeCreateRoom');
    markBusy(btn, true, '⏳ CRIANDO…');
    setOnlineStatus(`Preparando sala de ${g.title}…`, 'loading');
    try {
      if (!await validate()) return;
      roomCode = await FB().createFightRoom({ arcadeGame:selected, ranked:true });
      diag('create-room:success',{code:roomCode,game:selected});
      try{localStorage.setItem('gameGuessLastArcadeRoom',roomCode);localStorage.setItem('gameGuessLastArcadeGame',selected);}catch{}
      sessionArmed = true; launched = false; launching = false; lastLaunchAt = 0; readyRoom = ''; readySyncPromise = null; processedFinishedRoom = '';
      watch(roomCode);
      setOnlineStatus(`Sala ${roomCode} criada. Compartilhe o código.`, 'ok');
      toast('Sala criada', `Código ${roomCode}`);
    } catch (e) {
      setOnlineStatus(e?.message || String(e), 'error');
      toast('Erro ao criar sala', e?.message || String(e), 'error');
    } finally { markBusy(btn, false); }
  }

  async function joinRoom() {
    diag('join-room:start',{game:selected});
    const g = game();
    if (!g) return;
    const code = String($('arcadeJoinCode')?.value || '').trim().toUpperCase();
    if (!/^[A-Z2-9]{6}$/.test(code)) {
      setOnlineStatus('Digite um código de sala válido com 6 caracteres.', 'error');
      return;
    }
    if (!FB()?.ready?.() || !user()) {
      setOnlineStatus('Faça login para entrar em uma sala online.', 'error');
      toast('Arcade Online', 'Faça login antes de entrar.', 'error');
      return;
    }
    const btn = $('arcadeJoinRoom');
    markBusy(btn, true, '⏳ ENTRANDO…');
    setOnlineStatus(`Entrando na sala ${code}…`, 'loading');
    try {
      if (!await validate()) return;
      roomCode = await FB().joinFightRoom(code, selected);
      diag('join-room:success',{code:roomCode,game:selected});
      sessionArmed = true; launched = false; launching = false; lastLaunchAt = 0; readyRoom = ''; readySyncPromise = null; processedFinishedRoom = '';
      watch(roomCode);
      setOnlineStatus(`Conectado à sala ${roomCode}. Validando aparelhos…`, 'ok');
      toast('Conectado', `Você entrou na sala ${roomCode}`);
    } catch (e) {
      setOnlineStatus(e?.message || String(e), 'error');
      toast('Não consegui entrar', e?.message || String(e), 'error');
    } finally { markBusy(btn, false); }
  }

  async function leaveRoom(goBack=true) {
    if (roomCode && room?.status === 'playing' && launched) {
      const ok = confirm('Sair agora contará como abandono e dará a vitória ao rival. Deseja sair?');
      if (!ok) return false;
      try { await FB()?.concedeFight?.(roomCode); } catch (e) { console.warn('Forfeit:', e); }
    } else if (roomCode && room?.status !== 'finished') await FB()?.leaveFightRoom?.(roomCode).catch(() => {});
    if (unsub) { try { unsub(); } catch {} unsub = null; }
    roomCode = ''; room = null; sessionArmed = false; launched = false; launching = false; lastLaunchAt = 0; readyRoom = ''; readySyncPromise = null; processedFinishedRoom = ''; resultSubmitting = false;
    $('arcadeRoomPanel')?.classList.add('hidden');
    $('arcadeMatchResultActions')?.classList.add('hidden');
    $('arcadeMatchResultActions')?.classList.remove('active');
    setOnlineStatus('Escolha como entrar na partida.', 'info');
    if (goBack) show('kofScreen');
  }

  async function requestLaunch() {
    if (!roomCode || !room) return setOnlineStatus('Crie ou entre em uma sala primeiro.', 'error');
    if (!isHost()) return setOnlineStatus('Somente o host pode iniciar a partida.', 'error');
    if (playerCount() < 2 || connectedCount() < 2 || readyCount() < 2) {
      setOnlineStatus('Aguarde os dois aparelhos ficarem online e prontos.', 'error');
      return;
    }
    launching = true; renderRoom();
    try {
      const result = await FB().requestFightLaunch(roomCode);
      if (result?.rtcRoomName) room = { ...(room || {}), rtcRoomName:String(result.rtcRoomName), launchAt:Number(result.launchAt || Date.now()), status:'playing', launchState:'starting' };
      if (!launched) await launchOnline(true, Number(result?.launchAt || Date.now()));
    } catch (e) {
      launching = false; renderRoom();
      setOnlineStatus(e?.message || String(e), 'error');
      toast('Não consegui iniciar', e?.message || String(e), 'error');
    }
  }

  async function launchOnline(fromRoom=false, launchAt=0) {
    diag('launch-online',{fromRoom:Boolean(fromRoom),launchAt:Number(launchAt||0),role:isHost()?'host':'guest',rtcRoomName:room?.rtcRoomName||''});
    if (!fromRoom || !sessionArmed || !roomCode || !room || launched) return;
    const g = game(); if (!g) return;
    launched = true; launching = false;
    $('arcadePlayTitle').textContent = `${g.icon} ${g.title.toUpperCase()}`;
    $('arcadePlayMode').textContent = `RANKED • SALA ${roomCode} • ${isHost() ? 'PLAYER 1 / HOST' : 'PLAYER 2 / CONVIDADO'}`;
    $('arcadePlayFrame').title = `${g.title} • Online X1`;
    $('arcadePlayFrame').src = playUrl('online', launchAt);
    setPlayStatus('Preparando confronto e conectando WebRTC…', 'loading');
    show('arcadePlayScreen');
    renderResultActions();
    try{await window.GameGuessCompetitiveUI?.showVS?.({room,game:selected,meUid:user()?.uid});}catch(e){console.warn('VS screen:',e);}
  }

  async function openOnline(key) {
    if (roomCode) await leaveRoom(false);
    selected = key;
    const g = game(); if (!g) return;
    $('arcadeOnlineIcon').textContent = g.icon;
    $('arcadeOnlineTitle').textContent = g.title;
    $('arcadeOnlineSubtitle').textContent = `${g.system} • ONLINE 1x1 RANQUEADO • um jogador por aparelho`;
    $('arcadeJoinCode').value = '';
    $('arcadeRoomPanel')?.classList.add('hidden');
    setOnlineStatus('Crie uma sala ou digite o código recebido do seu rival.', 'info');
    show('arcadeOnlineScreen');
  }

  async function openRoomCode(key, code) {
    if (roomCode && roomCode !== String(code || '').toUpperCase()) await leaveRoom(false);
    selected = String(key || '').toLowerCase();
    const g = game();
    const normalized = String(code || '').trim().toUpperCase();
    if (!g || !/^[A-Z2-9]{6}$/.test(normalized)) throw new Error('Confronto Arcade inválido.');
    if (!FB()?.ready?.() || !user()) throw new Error('Faça login para abrir o confronto.');
    $('arcadeOnlineIcon').textContent = g.icon;
    $('arcadeOnlineTitle').textContent = g.title;
    $('arcadeOnlineSubtitle').textContent = `${g.system} • TORNEIO ONLINE • série ranqueada`;
    $('arcadeJoinCode').value = normalized;
    $('arcadeRoomPanel')?.classList.add('hidden');
    setOnlineStatus(`Entrando no confronto ${normalized}…`, 'loading');
    show('arcadeOnlineScreen');
    if (!await validate(selected)) throw new Error('A ROM deste jogo não passou na validação.');
    roomCode = await FB().joinFightRoom(normalized, selected);
    sessionArmed = true; launched = false; launching = false; lastLaunchAt = 0; readyRoom = ''; readySyncPromise = null; processedFinishedRoom = '';
    watch(roomCode);
    setOnlineStatus(`Confronto ${roomCode} sincronizado. Aguarde os dois aparelhos ficarem prontos.`, 'ok');
    return roomCode;
  }

  function stopPlayer() {
    const frame = $('arcadePlayFrame');
    if (frame) {
      const oldSrc = frame.src;
      try { frame.contentWindow?.postMessage({ type:'arcade-replay-stop', meta:{ reason:'player-exit', fightRoomCode:roomCode || '' } }, location.origin); } catch {}
      setTimeout(() => { if (frame.src === oldSrc) frame.src = 'about:blank'; }, 1500);
    }
    $('arcadeMatchResultActions')?.classList.add('hidden');
    $('arcadeMatchResultActions')?.classList.remove('active');
    setPlayStatus('Parado.', 'info');
  }

  function openHub() {
    stopPlayer();
    $('arcadeRomMissingPanel')?.classList.add('hidden');
    show('kofScreen');
    renderRomIndicators();
    setHubStatus('Verificando as ROMs instaladas. Escolha 1 Player, 2 Players local ou Online X1.', 'ok');
  }

  async function copyRoom() {
    if (!roomCode) return;
    try {
      await navigator.clipboard?.writeText(roomCode);
      setOnlineStatus(`Código ${roomCode} copiado.`, 'ok');
      toast('Código copiado', roomCode);
    } catch {
      const ta = document.createElement('textarea'); ta.value = roomCode; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch {} ta.remove();
      setOnlineStatus(`Código da sala: ${roomCode}`, 'ok');
    }
  }

  function bind() {
    if (window.__GG_ARCADE_V2_BOUND__) return;
    window.__GG_ARCADE_V2_BOUND__ = true;

    $('homeKofButton')?.addEventListener('click', openHub);
    renderRomIndicators();
    $('kofBackButton')?.addEventListener('click', () => show('homeScreen'));

    // Delegação: os botões continuam funcionando mesmo se os cards forem re-renderizados.
    document.addEventListener('click', e => {
      const retry=e.target.closest?.('[data-rom-recheck]');if(retry){const key=retry.dataset.romRecheck;validate(key).then(ok=>{if(ok){$('arcadeRomMissingPanel')?.classList.add('hidden');renderRomIndicators();setHubStatus('ROM encontrada. Você já pode iniciar a partida.','ok');}});return;}
      const btn = e.target.closest?.('[data-arcade-game][data-arcade-mode]');
      if (!btn) return;
      e.preventDefault();
      const key = btn.dataset.arcadeGame;
      const mode = btn.dataset.arcadeMode;
      if (!GAMES[key]) return setHubStatus('Jogo não cadastrado.', 'error');
      if (mode === 'local1') launchLocal(key, 1, btn);
      else if (mode === 'local2') launchLocal(key, 2, btn);
      else if (mode === 'online') openOnline(key);
    });

    $('arcadeOnlineBack')?.addEventListener('click', () => leaveRoom(true));
    $('arcadeCreateRoom')?.addEventListener('click', createRoom);
    $('arcadeJoinRoom')?.addEventListener('click', joinRoom);
    $('arcadeJoinCode')?.addEventListener('keydown', e => { if (e.key === 'Enter') joinRoom(); });
    $('arcadeLeaveRoom')?.addEventListener('click', () => leaveRoom(false));
    $('arcadeLaunchButton')?.addEventListener('click', requestLaunch);
    $('arcadeCopyRoom')?.addEventListener('click', copyRoom);
    $('arcadeRoomDiagnostic')?.addEventListener('click', downloadDiagnostic);
    $('arcadeClaimDisconnect')?.addEventListener('click',async()=>{try{await FB()?.claimDisconnectWin?.(roomCode);toast('Vitória por queda','O rival ficou desconectado além do tempo de tolerância.','achievement');}catch(e){toast('Queda de conexão',e?.message||String(e),'error');}});
    $('arcadeReportWin')?.addEventListener('click', () => submitMyResult(true));
    $('arcadeReportLoss')?.addEventListener('click', () => submitMyResult(false));
    $('arcadePlayBack')?.addEventListener('click', () => {
      const tournamentCode = room?.tournamentCode || '';
      stopPlayer();
      if (tournamentCode && room?.status === 'finished' && window.GameGuessArcadeCompetitive?.openTournamentCode) window.GameGuessArcadeCompetitive.openTournamentCode(tournamentCode);
      else if (roomCode) show('arcadeOnlineScreen'); else show('kofScreen');
    });

    window.addEventListener('message', e => {
      if (e.origin !== location.origin) return;
      const d = e.data || {};
      if (d.type === 'arcade-player-error') {
        setPlayStatus(d.message || 'Falha ao iniciar.', 'error');
        toast('Arcade', d.message || 'Falha ao iniciar.', 'error');
      }
      if (d.type === 'arcade-player-ready') {
        setPlayStatus(d.online ? 'Jogo pronto • conectando PVP…' : 'Jogo pronto • COIN + START para jogar', 'ok');
        toast('Arcade pronto', d.message || 'Jogo carregado.');
      }
      if (d.type === 'arcade-netplay-status') {
        if (d.state === 'connected') {
          setPlayStatus('✅ PVP conectado • Player 1 x Player 2', 'ok');
          toast('PVP conectado', 'Player 1 e Player 2 estão conectados pelo WebRTC.');
        } else if (d.state === 'error') {
          setPlayStatus(d.message || 'Falha no Netplay.', 'error');
        }
      }
      if (d.type === 'arcade-replay-saved') {
        window.dispatchEvent(new CustomEvent('gameguess:arcade-replay-saved', { detail:d }));
      }
      if (d.type === 'arcade-replay-status' && d.state === 'error') {
        console.warn('Replay Arcade:', d.message || 'gravação indisponível');
      }
    });
  }

  window.GameGuessArcadeX1 = { open:openHub, openOnline, openRoomCode, launchLocal, games:GAMES, refreshRomStatuses:renderRomIndicators, getState:()=>({selected,roomCode,room,launched,isHost:isHost()}), claimDisconnectWin:()=>roomCode?FB()?.claimDisconnectWin?.(roomCode):Promise.reject(new Error('Sem sala ativa.')), diagnosticReport, downloadDiagnostic };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();
