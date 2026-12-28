/* BlocoFogo Competitivo — servidor autoritativo 1x1 (fase 2) + Bomba 5x5 (fase 3).
 *
 * Node.js puro, SEM dependências externas: HTTP + WebSocket (RFC 6455)
 * implementados à mão sobre os módulos nativos http/net/crypto/fs/vm.
 *
 * Regras de armas/movimento vêm do módulo compartilhado
 * bfcomp-shared-v1.js (cópia idêntica à do cliente), carregado via fs+vm
 * para não precisar alterar o arquivo original (ele expõe BFCompShared
 * no global, sem module.exports). Para atualizar as tabelas, basta
 * substituir a cópia pela versão nova do compartilhado.
 *
 * Convenções de coordenadas (iguais às do cliente Three.js):
 *  - x: leste(+)/oeste(-), z: sul(+)/norte(-), y: altura (pés do jogador).
 *  - yaw=0 olha para -z; direção da mira:
 *      dir = (-sin(yaw)*cos(pitch), sin(pitch), -cos(yaw)*cos(pitch))
 *  - input.mx: -1 esquerda / +1 direita; input.mz: -1 trás / +1 frente
 *    (relativos à mira). pitch positivo = mirar para cima.
 */
'use strict';

const http = require('http');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

/* ------------------------------------------------------------------ */
/* Módulo compartilhado (tabelas e regras puras)                       */
/* ------------------------------------------------------------------ */
function loadShared() {
  const file = path.join(__dirname, 'bfcomp-shared-v1.js');
  const code = fs.readFileSync(file, 'utf8');
  const sandbox = { console };
  vm.runInNewContext(code, sandbox, { filename: 'bfcomp-shared-v1.js' });
  if (!sandbox.BFCompShared) throw new Error('BFCompShared não encontrado no módulo compartilhado');
  return sandbox.BFCompShared;
}
const Shared = loadShared();
const MOVE = Shared.MOVE;
const WEAPON_BY_ID = new Map(Shared.WEAPONS.map((w) => [w.id, w]));

/* ------------------------------------------------------------------ */
/* Configuração                                                        */
/* ------------------------------------------------------------------ */
const PORT = Number(process.env.PORT) || 8080;
const TICK_HZ = 64;
const SNAPSHOT_EVERY_TICKS = 2; // 64/2 = 32 Hz
const COUNTDOWN_MS = Number(process.env.BF_COUNTDOWN_MS) || 3000;
const ROUND_MS = Number(process.env.BF_ROUND_MS) || 100000;
const ROUND_END_MS = Number(process.env.BF_ROUND_END_MS) || 3000;
const ROUNDS_TO_WIN = Number(process.env.BF_ROUNDS_TO_WIN) || 5;
const RECONNECT_GRACE_MS = 2 * 60 * 1000; // vaga guardada por 2 min
const MAX_REWIND_MS = 200; // teto do lag compensation
const HISTORY_MS = 1000; // histórico de posições p/ lag compensation
const PLAYER_RADIUS = 0.35;
const PLAYER_HEIGHT = 1.8;
const CROUCH_HEIGHT = 1.3;
const MAX_HP = 100;
const MAX_PAYLOAD = 64 * 1024;
const BOMB_MAP = Shared.MAPS[0];
const BOMB_RULES = Shared.BOMB_RULES;
const BOMB_BUY_MS = Number(process.env.BF_BOMB_BUY_MS) || BOMB_RULES.compra * 1000;
const BOMB_ROUND_MS = Number(process.env.BF_BOMB_ROUND_MS) || BOMB_RULES.round * 1000;
const BOMB_FUSE_MS = Number(process.env.BF_BOMB_FUSE_MS) || BOMB_RULES.fusivel * 1000;
const BOMB_PLANT_MS = Number(process.env.BF_BOMB_PLANT_MS) || BOMB_RULES.plantar * 1000;
const BOMB_DEFUSE_MS = Number(process.env.BF_BOMB_DEFUSE_MS) || BOMB_RULES.desarmar * 1000;
const BOMB_ROUND_END_MS = Number(process.env.BF_BOMB_ROUND_END_MS) || BOMB_RULES.fimRound * 1000;
const WS_GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';

/* ------------------------------------------------------------------ */
/* Mapa de duelo original 36x24, simetria rotacional de 180°           */
/* (x,z) -> (-x,-z): nenhum lado tem vantagem de geometria.            */
/* boxes: {x,z} centro, {w,d} tamanho, h altura a partir do chão,     */
/* mat: 'concreto'/'metal' bloqueiam tiro; 'madeira' permite           */
/* penetração leve com perda de dano (fator arma.penetracao).          */
/* ------------------------------------------------------------------ */
function buildMap() {
  const half = [
    { x: -8, z: 5, w: 4, d: 1, h: 2.6, mat: 'concreto' },   // parede lateral
    { x: -8, z: -5, w: 4, d: 1, h: 2.6, mat: 'concreto' },
    { x: -12, z: 0, w: 1, d: 4, h: 0.9, mat: 'madeira' },   // cobertura baixa do spawn
    { x: -5, z: 8.5, w: 3, d: 1.5, h: 0.9, mat: 'madeira' },// caixas das rotas laterais
    { x: -5, z: -8.5, w: 3, d: 1.5, h: 0.9, mat: 'madeira' },
    { x: -14, z: 7, w: 2, d: 2, h: 2.2, mat: 'metal' },     // bloco alto perto do spawn
    { x: -14, z: -7, w: 2, d: 2, h: 2.2, mat: 'metal' },
    { x: -3.5, z: 0, w: 1.5, d: 1.5, h: 0.9, mat: 'madeira' } // caixa do meio (rota central)
  ];
  const boxes = [{ x: 0, z: 0, w: 2, d: 8, h: 3, mat: 'concreto' }]; // parede central
  for (const b of half) {
    boxes.push(b);
    boxes.push({ x: -b.x, z: -b.z, w: b.w, d: b.d, h: b.h, mat: b.mat });
  }
  return {
    bounds: [36, 24],
    boxes,
    spawns: [
      [-16, 0, -Math.PI / 2], // olhando para +x
      [16, 0, Math.PI / 2]    // olhando para -x
    ]
  };
}
const MAP = buildMap();
const HALF_X = MAP.bounds[0] / 2;
const HALF_Z = MAP.bounds[1] / 2;

/* ------------------------------------------------------------------ */
/* Utilidades                                                          */
/* ------------------------------------------------------------------ */
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
function sanitizeName(name) {
  const n = typeof name === 'string' ? name.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 24) : '';
  return n || 'Jogador';
}
function makeRoomCode(rooms) {
  const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // sem caracteres ambíguos
  for (;;) {
    let code = '';
    const bytes = crypto.randomBytes(6);
    for (let i = 0; i < 6; i++) code += alphabet[bytes[i] % alphabet.length];
    if (!rooms.has(code)) return code;
  }
}
function eyeHeight(player) {
  return player.crouched ? MOVE.alturaAgachado : MOVE.alturaOlho;
}
function eyePos(player, pos) {
  const p = pos || player;
  return { x: p.x, y: p.y + eyeHeight(player), z: p.z };
}

/* ------------------------------------------------------------------ */
/* Geometria: raio x caixa (AABB), raio x esfera, linha de visão       */
/* ------------------------------------------------------------------ */
// Retorna distância t de entrada do raio na caixa, ou Infinity.
function rayBox(origin, dir, box) {
  const min = { x: box.x - box.w / 2, y: 0, z: box.z - box.d / 2 };
  const max = { x: box.x + box.w / 2, y: box.h, z: box.z + box.d / 2 };
  let tMin = 0;
  let tMax = Infinity;
  for (const axis of ['x', 'y', 'z']) {
    const o = origin[axis];
    const d = dir[axis];
    if (Math.abs(d) < 1e-9) {
      if (o < min[axis] || o > max[axis]) return Infinity;
    } else {
      let t1 = (min[axis] - o) / d;
      let t2 = (max[axis] - o) / d;
      if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; }
      tMin = Math.max(tMin, t1);
      tMax = Math.min(tMax, t2);
      if (tMin > tMax) return Infinity;
    }
  }
  return tMin;
}
function raySphere(origin, dir, center, radius) {
  const ox = origin.x - center.x;
  const oy = origin.y - center.y;
  const oz = origin.z - center.z;
  const b = ox * dir.x + oy * dir.y + oz * dir.z;
  const c = ox * ox + oy * oy + oz * oz - radius * radius;
  const disc = b * b - c;
  if (disc < 0) return Infinity;
  const t = -b - Math.sqrt(disc);
  return t > 0 ? t : Infinity;
}
// Há linha de visão livre entre dois pontos? (qualquer caixa bloqueia,
// inclusive madeira — para anti-wallhack, cobertura é cobertura.)
function hasLineOfSight(a, b, boxes) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dz = b.z - a.z;
  const dist = Math.hypot(dx, dy, dz);
  if (dist < 1e-6) return true;
  const dir = { x: dx / dist, y: dy / dist, z: dz / dist };
  for (const box of boxes || MAP.boxes) {
    if (rayBox(a, dir, box) < dist - 0.05) return false;
  }
  return true;
}
// Esferas do corpo a partir da posição dos pés.
function bodySpheres(pos, crouched) {
  const s = crouched ? 0.78 : 1;
  return [
    { region: 'cabeca', center: { x: pos.x, y: pos.y + 1.52 * s, z: pos.z }, radius: 0.30 },
    { region: 'corpo', center: { x: pos.x, y: pos.y + 0.95 * s, z: pos.z }, radius: 0.45 },
    { region: 'perna', center: { x: pos.x, y: pos.y + 0.35 * s, z: pos.z }, radius: 0.38 }
  ];
}

/* ------------------------------------------------------------------ */
/* WebSocket (RFC 6455) à mão                                          */
/* ------------------------------------------------------------------ */
function encodeFrame(opcode, payload) {
  const len = payload.length;
  let header;
  if (len < 126) {
    header = Buffer.alloc(2);
    header[1] = len;
  } else if (len < 65536) {
    header = Buffer.alloc(4);
    header[1] = 126;
    header.writeUInt16BE(len, 2);
  } else {
    header = Buffer.alloc(10);
    header[1] = 127;
    header.writeBigUInt64BE(BigInt(len), 2);
  }
  header[0] = 0x80 | opcode; // FIN + opcode; servidor nunca mascara
  return Buffer.concat([header, payload]);
}

class WsConnection {
  constructor(socket, onMessage, onClose) {
    this.socket = socket;
    this.onMessage = onMessage;
    this.onClose = onClose;
    this.buffer = Buffer.alloc(0);
    this.fragments = [];
    this.fragmentOpcode = 0;
    this.closed = false;
    this.lastSeenAt = Date.now();
    this.rttMs = 0; // estimado pelos ping/pong do próprio WebSocket
    this.msgWindowStart = Date.now();
    this.msgCount = 0;
    socket.on('data', (chunk) => this.feed(chunk));
    socket.on('error', () => this.destroy());
    socket.on('close', () => this.finishClose());
    socket.setNoDelay(true);
  }
  feed(chunk) {
    this.buffer = this.buffer.length ? Buffer.concat([this.buffer, chunk]) : chunk;
    for (;;) {
      const frame = this.parseFrame();
      if (!frame) return;
      this.lastSeenAt = Date.now();
      this.handleFrame(frame);
      if (this.closed) return;
    }
  }
  // Extrai um frame completo do buffer; null se ainda incompleto.
  parseFrame() {
    const buf = this.buffer;
    if (buf.length < 2) return null;
    const fin = (buf[0] & 0x80) !== 0;
    const opcode = buf[0] & 0x0f;
    const masked = (buf[1] & 0x80) !== 0;
    let len = buf[1] & 0x7f;
    let offset = 2;
    if (len === 126) {
      if (buf.length < offset + 2) return null;
      len = buf.readUInt16BE(offset);
      offset += 2;
    } else if (len === 127) {
      if (buf.length < offset + 8) return null;
      const big = buf.readBigUInt64BE(offset);
      if (big > BigInt(MAX_PAYLOAD)) { this.close(1009); return null; }
      len = Number(big);
      offset += 8;
    }
    if (len > MAX_PAYLOAD) { this.close(1009); return null; }
    let maskKey = null;
    if (masked) {
      if (buf.length < offset + 4) return null;
      maskKey = buf.subarray(offset, offset + 4);
      offset += 4;
    }
    if (buf.length < offset + len) return null;
    let payload = buf.subarray(offset, offset + len);
    this.buffer = buf.subarray(offset + len);
    if (maskKey) {
      const unmasked = Buffer.alloc(len);
      for (let i = 0; i < len; i++) unmasked[i] = payload[i] ^ maskKey[i & 3];
      payload = unmasked;
    }
    return { fin, opcode, masked, payload };
  }
  handleFrame(frame) {
    const { fin, opcode, masked, payload } = frame;
    // RFC 6455: todo frame do cliente DEVE vir mascarado.
    if (!masked) { this.close(1002); return; }
    if (opcode === 0x8) { // close
      this.sendRaw(encodeFrame(0x8, payload.subarray(0, 2)));
      this.destroy();
      return;
    }
    if (opcode === 0x9) { // ping -> pong com o mesmo payload
      this.sendRaw(encodeFrame(0xa, payload));
      return;
    }
    if (opcode === 0xa) { // pong: mede o RTT para o lag compensation
      const sentAt = Number(payload.toString('utf8'));
      if (Number.isFinite(sentAt) && sentAt > 0) {
        const sample = Date.now() - sentAt;
        this.rttMs = this.rttMs ? this.rttMs * 0.7 + sample * 0.3 : sample;
      }
      return;
    }
    if (opcode === 0x1 || opcode === 0x2 || opcode === 0x0) {
      if (opcode !== 0x0) { this.fragments = [payload]; this.fragmentOpcode = opcode; }
      else this.fragments.push(payload);
      const total = this.fragments.reduce((n, f) => n + f.length, 0);
      if (total > MAX_PAYLOAD) { this.close(1009); return; }
      if (!fin) return;
      const full = Buffer.concat(this.fragments);
      this.fragments = [];
      if (this.fragmentOpcode !== 0x1) return; // só aceitamos texto/JSON
      // Limite simples de taxa: 240 mensagens/s por conexão.
      const now = Date.now();
      if (now - this.msgWindowStart >= 1000) { this.msgWindowStart = now; this.msgCount = 0; }
      if (++this.msgCount > 240) { this.close(1008); return; }
      this.onMessage(full.toString('utf8'));
      return;
    }
    this.close(1002); // opcode desconhecido
  }
  sendRaw(buf) {
    if (!this.closed && this.socket.writable) {
      try { this.socket.write(buf); } catch (e) { this.destroy(); }
    }
  }
  send(obj) {
    this.sendRaw(encodeFrame(0x1, Buffer.from(JSON.stringify(obj), 'utf8')));
  }
  ping() {
    this.sendRaw(encodeFrame(0x9, Buffer.from(String(Date.now()), 'utf8')));
  }
  close(code) {
    if (this.closed) return;
    const payload = Buffer.alloc(2);
    payload.writeUInt16BE(code || 1000, 0);
    this.sendRaw(encodeFrame(0x8, payload));
    this.destroy();
  }
  destroy() {
    try { this.socket.destroy(); } catch (e) { /* já fechado */ }
    this.finishClose();
  }
  finishClose() {
    if (this.closed) return;
    this.closed = true;
    this.onClose();
  }
}

/* ------------------------------------------------------------------ */
/* Estado do jogo: salas e jogadores                                   */
/* ------------------------------------------------------------------ */
const rooms = new Map(); // code -> room
let globalTick = 0;

function newPlayer(index, name) {
  const spawn = MAP.spawns[index] || [0, 24, 0]; // bomba: posição real vem no reset do round
  return {
    index,
    name,
    token: crypto.randomBytes(16).toString('hex'),
    conn: null,
    disconnectedAt: null,
    x: spawn[0], y: 0, z: spawn[1],
    vx: 0, vy: 0, vz: 0,
    yaw: spawn[2], pitch: 0,
    hp: MAX_HP, alive: true, crouched: false, grounded: true,
    weapon: 'classica',
    ammo: {}, // por arma: {pente, reserva}
    reloadingUntil: 0,
    switchUntil: 0,
    lastShotAt: 0,
    input: { seq: -1, mx: 0, mz: 0, yaw: spawn[2], pitch: 0, jump: false, crouch: false, slow: false, weapon: 'classica', at: 0 },
    history: [], // {t,x,y,z,crouched} p/ lag compensation (1 s)
    // Fase 3 (bomba): ignorados no duelo
    team: index === 0 ? 'atk' : 'def', money: BOMB_RULES.dinheiroInicial,
    shield: 0, primary: null, secondary: 'classica', hasBomb: false,
    kills: 0, deaths: 0, assists: 0, mvp: 0, roundMvp: 0,
    earnings: [], damagers: {}
  };
}
function resetAmmo(player) {
  player.ammo = {};
  for (const w of Shared.WEAPONS) player.ammo[w.id] = { pente: w.pente, reserva: w.reserva };
}
function resetForRound(room) {
  for (const p of room.players) {
    if (!p) continue;
    const spawn = MAP.spawns[p.index];
    p.x = spawn[0]; p.y = 0; p.z = spawn[1];
    p.vx = 0; p.vy = 0; p.vz = 0;
    p.yaw = spawn[2]; p.pitch = 0;
    p.hp = MAX_HP; p.alive = true; p.crouched = false; p.grounded = true;
    p.reloadingUntil = 0; p.switchUntil = 0; p.lastShotAt = 0;
    p.input.mx = 0; p.input.mz = 0; p.input.jump = false;
    p.input.yaw = spawn[2]; p.input.pitch = 0;
    p.history.length = 0;
    resetAmmo(p); // munição cheia a cada round
  }
}
function newRoom(code) {
  return {
    code,
    players: [null, null],
    phase: 'waiting', // waiting | countdown | live | roundEnd | matchEnd
    phaseEndsAt: 0,
    paused: false,
    pausedPhase: null,
    pausedRemainingMs: 0,
    started: false,
    score: [0, 0],
    createdAt: Date.now(),
    matchEndAt: 0
  };
}
function sendTo(player, obj) {
  if (player && player.conn && !player.conn.closed) player.conn.send(obj);
}
function broadcast(room, obj) {
  for (const p of room.players) sendTo(p, obj);
}
function bothConnected(room) {
  return room.players.every((p) => p && p.conn && !p.conn.closed);
}
function startCountdown(room, now) {
  resetForRound(room);
  room.phase = 'countdown';
  room.phaseEndsAt = now + COUNTDOWN_MS;
  room.started = true;
  room.paused = false;
}
function endRound(room, winner, now) {
  if (winner === 0 || winner === 1) room.score[winner]++;
  broadcast(room, { t: 'roundEnd', winner, score: room.score.slice() });
  if (room.score[0] >= ROUNDS_TO_WIN || room.score[1] >= ROUNDS_TO_WIN) {
    room.phase = 'matchEnd';
    room.matchEndAt = now;
    const matchWinner = room.score[0] > room.score[1] ? 0 : 1;
    broadcast(room, { t: 'matchEnd', winner: matchWinner, score: room.score.slice() });
  } else {
    room.phase = 'roundEnd';
    room.phaseEndsAt = now + ROUND_END_MS;
  }
}

/* ------------------------------------------------------------------ */
/* Simulação: movimento validado no servidor + colisão AABB            */
/* ------------------------------------------------------------------ */
function overlapsBox(player, box) {
  const height = player.crouched ? CROUCH_HEIGHT : PLAYER_HEIGHT;
  return (
    player.x + PLAYER_RADIUS > box.x - box.w / 2 &&
    player.x - PLAYER_RADIUS < box.x + box.w / 2 &&
    player.z + PLAYER_RADIUS > box.z - box.d / 2 &&
    player.z - PLAYER_RADIUS < box.z + box.d / 2 &&
    player.y < box.h &&
    player.y + height > 0
  );
}
function simulatePlayer(room, player, dt, now) {
  const boxes = room.mapBoxes || MAP.boxes;
  const halfX = (room.mapBounds ? room.mapBounds[0] : MAP.bounds[0]) / 2;
  const halfZ = (room.mapBounds ? room.mapBounds[1] : MAP.bounds[1]) / 2;
  const input = player.input;
  const fresh = now - input.at <= 300; // sem input recente = parado
  player.yaw = input.yaw;
  player.pitch = input.pitch;
  player.crouched = !!input.crouch;

  // Troca de arma pedida pelo input (validada na tabela compartilhada).
  if (input.weapon !== player.weapon && WEAPON_BY_ID.has(input.weapon) &&
      (room.mode !== 'bomb' || input.weapon === 'faca' ||
       player.primary === input.weapon || player.secondary === input.weapon)) {
    player.weapon = input.weapon;
    player.reloadingUntil = 0; // trocar cancela a recarga
    player.switchUntil = now + 250; // tempo de sacar a arma
  }
  const weapon = WEAPON_BY_ID.get(player.weapon);

  let mx = fresh ? clamp(input.mx, -1, 1) : 0;
  let mz = fresh ? clamp(input.mz, -1, 1) : 0;
  const mag = Math.hypot(mx, mz);
  if (mag > 1) { mx /= mag; mz /= mag; } // clamp anti speed-hack diagonal

  // Velocidade máxima pelas regras compartilhadas.
  const baseSpeed = player.crouched ? MOVE.agachado : input.slow ? MOVE.devagar : MOVE.andar;
  const speed = baseSpeed * (weapon.velocidade || 1);

  // Frente/direita no plano, a partir do yaw.
  const fx = -Math.sin(player.yaw);
  const fz = -Math.cos(player.yaw);
  const rx = Math.cos(player.yaw);
  const rz = -Math.sin(player.yaw);
  player.vx = (fx * mz + rx * mx) * speed;
  player.vz = (fz * mz + rz * mx) * speed;

  if (input.jump && player.grounded && fresh) {
    player.vy = MOVE.pulo;
    player.grounded = false;
  }
  player.vy -= MOVE.gravidade * dt;

  // Eixo X, depois Z (resolução separada desliza ao longo das paredes).
  player.x += player.vx * dt;
  for (const box of boxes) {
    if (!overlapsBox(player, box)) continue;
    if (player.vx > 0) player.x = box.x - box.w / 2 - PLAYER_RADIUS;
    else if (player.vx < 0) player.x = box.x + box.w / 2 + PLAYER_RADIUS;
    else player.x = player.x < box.x ? box.x - box.w / 2 - PLAYER_RADIUS : box.x + box.w / 2 + PLAYER_RADIUS;
  }
  player.z += player.vz * dt;
  for (const box of boxes) {
    if (!overlapsBox(player, box)) continue;
    if (player.vz > 0) player.z = box.z - box.d / 2 - PLAYER_RADIUS;
    else if (player.vz < 0) player.z = box.z + box.d / 2 + PLAYER_RADIUS;
    else player.z = player.z < box.z ? box.z - box.d / 2 - PLAYER_RADIUS : box.z + box.d / 2 + PLAYER_RADIUS;
  }
  player.x = clamp(player.x, -halfX + PLAYER_RADIUS, halfX - PLAYER_RADIUS);
  player.z = clamp(player.z, -halfZ + PLAYER_RADIUS, halfZ - PLAYER_RADIUS);

  // Eixo Y: chão e topo das caixas.
  const prevY = player.y;
  player.y += player.vy * dt;
  let floorY = 0;
  for (const box of boxes) {
    const insideXZ =
      player.x + PLAYER_RADIUS > box.x - box.w / 2 &&
      player.x - PLAYER_RADIUS < box.x + box.w / 2 &&
      player.z + PLAYER_RADIUS > box.z - box.d / 2 &&
      player.z - PLAYER_RADIUS < box.z + box.d / 2;
    if (insideXZ && prevY >= box.h - 0.001 && player.y <= box.h) floorY = Math.max(floorY, box.h);
  }
  if (player.y <= floorY) {
    player.y = floorY;
    player.vy = 0;
    player.grounded = true;
  } else {
    player.grounded = false;
  }
}

/* ------------------------------------------------------------------ */
/* Tiro hitscan autoritativo + lag compensation                        */
/* ------------------------------------------------------------------ */
function rewoundPosition(enemy, now, rttMs) {
  // Rebobina até metade do RTT estimado (o que o atirador via na tela),
  // limitado a 200 ms. Histórico guardado por 1 s.
  const rewind = Math.min(MAX_REWIND_MS, Math.max(0, (rttMs || 0) / 2));
  const target = now - rewind;
  const hist = enemy.history;
  if (!hist.length) return { x: enemy.x, y: enemy.y, z: enemy.z, crouched: enemy.crouched };
  if (target >= hist[hist.length - 1].t) {
    const last = hist[hist.length - 1];
    return { x: last.x, y: last.y, z: last.z, crouched: last.crouched };
  }
  for (let i = hist.length - 1; i > 0; i--) {
    if (hist[i - 1].t <= target && target <= hist[i].t) {
      const a = hist[i - 1];
      const b = hist[i];
      const f = b.t === a.t ? 0 : (target - a.t) / (b.t - a.t);
      return {
        x: a.x + (b.x - a.x) * f,
        y: a.y + (b.y - a.y) * f,
        z: a.z + (b.z - a.z) * f,
        crouched: b.crouched
      };
    }
  }
  const first = hist[0];
  return { x: first.x, y: first.y, z: first.z, crouched: first.crouched };
}

function resolveShot(room, shooter, weapon, yaw, pitch, now) {
  const enemy = room.players[1 - shooter.index];
  const origin = eyePos(shooter);
  const pellets = weapon.projeteis || 1;
  const speed = Math.hypot(shooter.vx, shooter.vz);
  const spreadRad = Shared.spread(weapon, speed, !shooter.grounded, shooter.crouched, false);
  const enemyPos = enemy && enemy.alive
    ? rewoundPosition(enemy, now, shooter.conn ? shooter.conn.rttMs : 0)
    : null;

  let totalDmg = 0;
  let hitRegion = null;
  let impact = null;

  for (let pellet = 0; pellet < pellets; pellet++) {
    // Espalhamento aleatório dentro do cone da arma (regra compartilhada).
    const offYaw = (Math.random() + Math.random() - 1) * spreadRad;
    const offPitch = (Math.random() + Math.random() - 1) * spreadRad;
    const y = yaw + offYaw;
    const p = clamp(pitch + offPitch, -1.45, 1.45);
    const dir = {
      x: -Math.sin(y) * Math.cos(p),
      y: Math.sin(p),
      z: -Math.cos(y) * Math.cos(p)
    };
    const maxRange = weapon.tipo === 'faca' ? 2.2 : 80;

    // Acerto no inimigo (esferas cabeça/corpo/pernas, posição rebobinada).
    let enemyT = Infinity;
    let region = null;
    if (enemyPos) {
      for (const sphere of bodySpheres(enemyPos, enemyPos.crouched)) {
        const t = raySphere(origin, dir, sphere.center, sphere.radius);
        if (t < enemyT) { enemyT = t; region = sphere.region; }
      }
    }

    // Caixas no caminho, em ordem de distância.
    const boxHits = [];
    for (const box of MAP.boxes) {
      const t = rayBox(origin, dir, box);
      if (t < maxRange) boxHits.push({ t, box });
    }
    boxHits.sort((a, b) => a.t - b.t);

    // Chão como impacto final.
    let groundT = Infinity;
    if (dir.y < -1e-6) groundT = -origin.y / dir.y;

    // Penetração leve: madeira deixa passar com fator arma.penetracao
    // por caixa atravessada; concreto/metal param a bala.
    let factor = 1;
    let blockedAt = Infinity;
    for (const hit of boxHits) {
      if (hit.t >= enemyT) break;
      if (hit.box.mat === 'madeira' && weapon.penetracao > 0) {
        factor *= weapon.penetracao;
      } else {
        blockedAt = hit.t;
        break;
      }
    }

    if (enemyT < maxRange && enemyT < blockedAt) {
      const dmg = Shared.damage(weapon, region, enemyT, factor);
      totalDmg += dmg;
      if (!hitRegion || region === 'cabeca') hitRegion = region;
      impact = {
        x: origin.x + dir.x * enemyT,
        y: origin.y + dir.y * enemyT,
        z: origin.z + dir.z * enemyT
      };
    } else if (!impact) {
      const t = Math.min(blockedAt, groundT, maxRange);
      impact = {
        x: origin.x + dir.x * t,
        y: Math.max(0, origin.y + dir.y * t),
        z: origin.z + dir.z * t
      };
    }
  }

  const hit = totalDmg > 0 && enemy && enemy.alive;
  if (hit) {
    enemy.hp = Math.max(0, enemy.hp - totalDmg);
    if (enemy.hp <= 0) enemy.alive = false;
  }
  broadcast(room, {
    t: 'shot',
    from: shooter.index,
    hit: !!hit,
    dmg: hit ? totalDmg : 0,
    region: hit ? hitRegion : null,
    x: round3(impact.x), y: round3(impact.y), z: round3(impact.z)
  });
  if (hit && !enemy.alive && room.phase === 'live') {
    endRound(room, shooter.index, now);
  }
}
function round3(v) { return Math.round(v * 1000) / 1000; }

function handleShoot(room, player, msg, now) {
  if ((room.phase !== 'live' && room.phase !== 'planted') || !player.alive) return;
  const weaponId = typeof msg.weapon === 'string' ? msg.weapon : player.weapon;
  const weapon = WEAPON_BY_ID.get(weaponId);
  if (!weapon || weaponId !== player.weapon) return; // só a arma na mão atira
  if (!isNum(msg.yaw) || !isNum(msg.pitch)) return;
  const pitch = clamp(msg.pitch, -1.45, 1.45);
  // Ângulo: o tiro precisa estar perto de para onde o jogador mirava
  // (flick rápido entre inputs é permitido; tiro pelas costas, não).
  let yawDiff = Math.abs(((msg.yaw - player.input.yaw) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI);
  if (yawDiff > 1.0 || Math.abs(pitch - player.input.pitch) > 1.0) return;
  // Cadência da tabela (tolerância de 10% para jitter de rede).
  const minInterval = (1000 / weapon.cadencia) * 0.9;
  if (now - player.lastShotAt < minInterval) return;
  if (now < player.switchUntil) return;
  if (player.reloadingUntil && now < player.reloadingUntil) return;
  const ammo = player.ammo[weaponId];
  if (weapon.pente > 0) {
    if (!ammo || ammo.pente <= 0) return; // sem munição no pente
    ammo.pente--;
  }
  if (room.mode === 'bomb' && weaponId !== 'faca' &&
      player.primary !== weaponId && player.secondary !== weaponId) return; // arma não comprada
  player.lastShotAt = now;
  if (room.mode === 'bomb') resolveShotBomb(room, player, weapon, msg.yaw, pitch, now);
  else resolveShot(room, player, weapon, msg.yaw, pitch, now);
}

function handleReload(room, player, now) {
  if ((room.phase !== 'live' && room.phase !== 'planted') || !player.alive) return;
  const weapon = WEAPON_BY_ID.get(player.weapon);
  if (!weapon || weapon.pente === 0 || weapon.recarga === 0) return;
  const ammo = player.ammo[player.weapon];
  if (!ammo || ammo.pente >= weapon.pente || ammo.reserva <= 0) return;
  if (player.reloadingUntil && now < player.reloadingUntil) return;
  player.reloadingUntil = now + weapon.recarga * 1000;
}
function finishReloadIfDue(player, now) {
  if (!player.reloadingUntil || now < player.reloadingUntil) return;
  player.reloadingUntil = 0;
  const weapon = WEAPON_BY_ID.get(player.weapon);
  const ammo = player.ammo[player.weapon];
  if (!weapon || !ammo) return;
  const take = Math.min(weapon.pente - ammo.pente, ammo.reserva);
  ammo.pente += take;
  ammo.reserva -= take;
}

/* ------------------------------------------------------------------ */
/* Fase 3: modo Bomba 5x5 (salas de até 10, economia, plant/defuse,  */
/* troca de lados). Mesma validação autoritativa do duelo, usando o   */
/* mapa/economia do módulo compartilhado.                             */
/* ------------------------------------------------------------------ */
function bombPlayers(room) { return room.players.filter(Boolean); }
function bombTeam(room, team) { return bombPlayers(room).filter((p) => p.team === team); }
function bombAlive(room, team) { return bombTeam(room, team).filter((p) => p.alive); }
function bombAddMoney(player, amount, motivo) {
  const before = player.money;
  player.money = Shared.capMoney(player.money + amount);
  if (motivo && amount > 0) player.earnings.push({ motivo, valor: player.money - before });
}
function slotOfWeapon(weapon) {
  return weapon.tipo === 'pistola' ? 'secondary' : weapon.tipo === 'faca' ? 'knife' : 'primary';
}
function bombBuy(room, player, itemId) {
  if (room.phase !== 'buy' || typeof itemId !== 'string') return false;
  const shield = Shared.SHIELDS.find((s) => s.id === itemId);
  if (shield) {
    if (player.shield >= shield.valor || player.money < shield.preco) return false;
    player.money -= shield.preco;
    player.shield = shield.valor;
    return true;
  }
  const weapon = WEAPON_BY_ID.get(itemId);
  if (!weapon || weapon.preco === 0 || player.money < weapon.preco) return false;
  const slot = slotOfWeapon(weapon);
  if (slot === 'knife' || player[slot] === itemId) return false;
  player.money -= weapon.preco;
  player[slot] = itemId;
  player.ammo[itemId] = { pente: weapon.pente, reserva: weapon.reserva };
  if (slot === 'primary') player.weapon = itemId;
  return true;
}
function bombDropWeapon(room, player, weaponId) {
  const id = weaponId || player.weapon;
  const weapon = WEAPON_BY_ID.get(id);
  if (!weapon || weapon.tipo === 'faca') return null;
  const slot = slotOfWeapon(weapon);
  if (player[slot] !== id) return null;
  player[slot] = slot === 'secondary' ? 'classica' : null;
  if (slot === 'secondary') player.ammo.classica = { pente: 12, reserva: 48 };
  if (player.weapon === id) player.weapon = player.primary || player.secondary;
  const drop = {
    id, ammo: player.ammo[id] || { pente: weapon.pente, reserva: weapon.reserva },
    x: round3(player.x - Math.sin(player.yaw) * 0.7),
    z: round3(player.z - Math.cos(player.yaw) * 0.7)
  };
  room.drops.push(drop);
  broadcast(room, { t: 'drop', from: player.index, weapon: id, x: drop.x, z: drop.z });
  return drop;
}
function bombSiteAt(x, z) {
  for (const key of ['A', 'B']) {
    const p = BOMB_MAP.sites[key].plantar;
    if (x >= p.x1 && x <= p.x2 && z >= p.z1 && z <= p.z2) return key;
  }
  return null;
}
function newBombRoom(code, target) {
  return {
    code, mode: 'bomb', players: new Array(10).fill(null),
    phase: 'waiting', phaseEndsAt: 0, started: false,
    score: [0, 0], scoreBomb: { atk: 0, def: 0 },
    lossStreak: { atk: 0, def: 0 }, round: 0,
    target: clamp(Math.round(target) || BOMB_RULES.alvoPadrao, 2, 13),
    halfDone: false, pendingHalf: false,
    bomb: { state: 'none', carrier: null, x: 0, z: 0, site: null, fuseEndsAt: 0,
      plantProgress: 0, defuseProgress: 0, actor: null, plantedThisRound: false },
    drops: [], mapBoxes: BOMB_MAP.boxes, mapBounds: BOMB_MAP.bounds,
    createdAt: Date.now(), matchEndAt: 0, paused: false
  };
}
function bombResetRound(room, now) {
  room.round++;
  room.drops = [];
  for (const team of ['atk', 'def']) {
    bombTeam(room, team).forEach((p, i) => {
      const spawn = BOMB_MAP.spawns[team][i % 5];
      p.x = spawn[0]; p.y = 0; p.z = spawn[1];
      p.vx = 0; p.vy = 0; p.vz = 0;
      p.yaw = spawn[2]; p.pitch = 0;
      p.hp = MAX_HP; p.alive = true; p.crouched = false; p.grounded = true;
      p.reloadingUntil = 0; p.switchUntil = 0; p.lastShotAt = 0;
      p.input.mx = 0; p.input.mz = 0; p.input.jump = false; p.input.interact = false;
      p.input.yaw = spawn[2]; p.input.pitch = 0;
      p.history.length = 0;
      p.earnings = []; p.damagers = {}; p.roundMvp = 0; p.hasBomb = false;
      p.weapon = p.primary || p.secondary;
      p.input.weapon = p.weapon;
      for (const id of [p.primary, p.secondary]) {
        if (id) p.ammo[id] = { pente: WEAPON_BY_ID.get(id).pente, reserva: WEAPON_BY_ID.get(id).reserva };
      }
    });
  }
  const atk = bombTeam(room, 'atk');
  const carrier = atk[Math.floor(Math.random() * atk.length)] || null;
  if (carrier) carrier.hasBomb = true;
  room.bomb = { state: 'carried', carrier: carrier ? carrier.index : null,
    x: carrier ? carrier.x : 0, z: carrier ? carrier.z : 0, site: null, fuseEndsAt: 0,
    plantProgress: 0, defuseProgress: 0, actor: null, plantedThisRound: false };
  room.phase = 'buy';
  room.phaseEndsAt = now + BOMB_BUY_MS;
  room.started = true;
  broadcast(room, { t: 'roundStart', round: room.round, phase: 'buy',
    score: { ...room.scoreBomb }, target: room.target });
}
function bombEndRound(room, winner, reason, now) {
  if (room.phase === 'roundEnd' || room.phase === 'matchEnd') return;
  const planted = room.bomb.plantedThisRound;
  room.scoreBomb[winner]++;
  for (const p of bombPlayers(room)) {
    if (p.team === winner) bombAddMoney(p, Shared.ECONOMY.vitoria, 'vitória');
    else {
      bombAddMoney(p, Shared.lossBonus(room.lossStreak[p.team] + 1), 'derrota');
      if (p.team === 'atk' && planted) {
        bombAddMoney(p, Shared.ECONOMY.plantarPerderEquipe, 'plantou e perdeu');
      }
    }
    if (!p.alive) { p.primary = null; p.shield = 0; p.secondary = 'classica'; p.weapon = 'classica'; }
  }
  room.lossStreak[winner] = 0;
  room.lossStreak[winner === 'atk' ? 'def' : 'atk']++;
  const mvp = bombPlayers(room).slice().sort((a, b) => b.roundMvp - a.roundMvp)[0];
  broadcast(room, {
    t: 'roundEnd', winner, reason, score: { ...room.scoreBomb },
    round: room.round, mvp: mvp ? mvp.index : null,
    earnings: bombPlayers(room).map((p) => ({ index: p.index, money: p.money, ganhos: p.earnings }))
  });
  if (room.scoreBomb.atk >= room.target || room.scoreBomb.def >= room.target) {
    room.phase = 'matchEnd';
    room.matchEndAt = now;
    const matchWinner = room.scoreBomb.atk > room.scoreBomb.def ? 'atk' : 'def';
    const matchMvp = bombPlayers(room).slice().sort((a, b) => b.mvp - a.mvp)[0];
    broadcast(room, { t: 'matchEnd', winner: matchWinner, score: { ...room.scoreBomb },
      mvp: matchMvp ? matchMvp.index : null });
  } else {
    room.phase = 'roundEnd';
    room.phaseEndsAt = now + BOMB_ROUND_END_MS;
    room.pendingHalf = !room.halfDone && room.round >= room.target - 1;
  }
}
function bombHalftime(room) {
  room.halfDone = true;
  for (const p of bombPlayers(room)) {
    p.team = p.team === 'atk' ? 'def' : 'atk';
    p.money = BOMB_RULES.dinheiroInicial;
    p.primary = null; p.secondary = 'classica'; p.shield = 0; p.weapon = 'classica';
  }
  room.lossStreak = { atk: 0, def: 0 };
  broadcast(room, { t: 'halftime', score: { ...room.scoreBomb } });
}
function bombCheckElimination(room, now) {
  if (room.phase !== 'live' && room.phase !== 'planted') return;
  if (bombAlive(room, 'def').length === 0) bombEndRound(room, 'atk', 'defensores eliminados', now);
  else if (bombAlive(room, 'atk').length === 0 && room.bomb.state !== 'planted') {
    bombEndRound(room, 'def', 'atacantes eliminados', now);
  }
}
function bombKill(room, victim, attacker, region, now) {
  victim.alive = false;
  victim.hp = 0;
  victim.deaths++;
  if (victim.primary) bombDropWeapon(room, victim, victim.primary);
  if (victim.hasBomb) {
    victim.hasBomb = false;
    room.bomb.state = 'dropped';
    room.bomb.carrier = null;
    room.bomb.x = round3(victim.x);
    room.bomb.z = round3(victim.z);
    broadcast(room, { t: 'bombDropped', x: room.bomb.x, z: room.bomb.z });
  }
  if (attacker && attacker !== victim) {
    attacker.kills++;
    attacker.roundMvp += 2;
    attacker.mvp += 2;
    bombAddMoney(attacker, Shared.ECONOMY.eliminacao, 'eliminação');
    for (const [nome, dmg] of Object.entries(victim.damagers)) {
      if (nome === attacker.name || dmg < 40) continue;
      const a = bombPlayers(room).find((p) => p.name === nome);
      if (a) { a.assists++; a.roundMvp += 1; a.mvp += 1; }
    }
  }
  broadcast(room, { t: 'kill', killer: attacker ? attacker.index : null,
    victim: victim.index, region: region || null,
    weapon: attacker ? attacker.weapon : null });
  bombCheckElimination(room, now);
}
function bombApplyDamage(room, victim, amount, attacker, region, now) {
  if (!victim.alive) return;
  const res = Shared.shieldAbsorb(amount, victim.shield);
  victim.shield = res.escudoRestante;
  victim.hp = Math.max(0, victim.hp - res.danoVida);
  if (attacker && attacker !== victim) {
    victim.damagers[attacker.name] = (victim.damagers[attacker.name] || 0) + amount;
  }
  if (victim.hp <= 0) bombKill(room, victim, attacker, region, now);
}
function resolveShotBomb(room, shooter, weapon, yaw, pitch, now) {
  const origin = eyePos(shooter);
  const pellets = weapon.projeteis || 1;
  const speed = Math.hypot(shooter.vx, shooter.vz);
  const spreadRad = Shared.spread(weapon, speed, !shooter.grounded, shooter.crouched, false);
  let totalDmg = 0, hitRegion = null, impact = null, hitPlayer = null;
  for (let pellet = 0; pellet < pellets; pellet++) {
    const y = yaw + (Math.random() + Math.random() - 1) * spreadRad;
    const p = clamp(pitch + (Math.random() + Math.random() - 1) * spreadRad, -1.45, 1.45);
    const dir = { x: -Math.sin(y) * Math.cos(p), y: Math.sin(p), z: -Math.cos(y) * Math.cos(p) };
    const maxRange = weapon.tipo === 'faca' ? 2.2 : 90;
    let enemyT = Infinity, region = null, enemy = null;
    for (const t of bombPlayers(room)) {
      if (!t.alive || t.team === shooter.team) continue;
      const pos = rewoundPosition(t, now, shooter.conn ? shooter.conn.rttMs : 0);
      for (const sphere of bodySpheres(pos, pos.crouched)) {
        const tt = raySphere(origin, dir, sphere.center, sphere.radius);
        if (tt < enemyT && tt < maxRange) { enemyT = tt; region = sphere.region; enemy = t; }
      }
    }
    const boxHits = [];
    for (const box of BOMB_MAP.boxes) {
      const t = rayBox(origin, dir, box);
      if (t < maxRange) boxHits.push({ t, box });
    }
    boxHits.sort((a, b) => a.t - b.t);
    let factor = 1, blockedAt = Infinity;
    for (const hit of boxHits) {
      if (hit.t >= enemyT) break;
      if (hit.box.mat === 'madeira' && weapon.penetracao > 0) factor *= weapon.penetracao;
      else { blockedAt = hit.t; break; }
    }
    if (enemy && enemyT < blockedAt) {
      const dmg = Shared.damage(weapon, region, enemyT, factor);
      totalDmg += dmg;
      hitPlayer = enemy;
      if (!hitRegion || region === 'cabeca') hitRegion = region;
      impact = { x: origin.x + dir.x * enemyT, y: origin.y + dir.y * enemyT, z: origin.z + dir.z * enemyT };
      bombApplyDamage(room, enemy, dmg, shooter, region, now);
    } else if (!impact) {
      const groundT = dir.y < -1e-6 ? -origin.y / dir.y : Infinity;
      const t = Math.min(blockedAt, groundT, maxRange);
      impact = { x: origin.x + dir.x * t, y: Math.max(0, origin.y + dir.y * t), z: origin.z + dir.z * t };
    }
  }
  broadcast(room, { t: 'shot', from: shooter.index, hit: totalDmg > 0,
    dmg: totalDmg, region: hitRegion, victim: hitPlayer ? hitPlayer.index : null,
    x: round3(impact.x), y: round3(impact.y), z: round3(impact.z) });
}
function bombExplode(room, now) {
  room.bomb.state = 'exploded';
  broadcast(room, { t: 'explosion', x: room.bomb.x, z: room.bomb.z, site: room.bomb.site });
  for (const p of bombPlayers(room)) {
    if (!p.alive) continue;
    const d = Math.hypot(p.x - room.bomb.x, p.z - room.bomb.z);
    if (d < BOMB_RULES.raioExplosao &&
        hasLineOfSight({ x: room.bomb.x, y: 1, z: room.bomb.z }, eyePos(p), BOMB_MAP.boxes)) {
      bombApplyDamage(room, p, Math.round(160 * (1 - d / BOMB_RULES.raioExplosao)) + 20, null, 'corpo', now);
    }
  }
  bombEndRound(room, 'atk', 'a bomba explodiu no ' + room.bomb.site, now);
}
function bombInteract(room, player, dt, now) {
  const bomb = room.bomb;
  if (!player.input.interact || Math.hypot(player.vx, player.vz) > 0.6) {
    if (bomb.actor === player.index) { bomb.plantProgress = 0; bomb.defuseProgress = 0; bomb.actor = null; }
    return;
  }
  if (player.team === 'atk' && player.hasBomb && bomb.state === 'carried') {
    const site = bombSiteAt(player.x, player.z);
    if (!site) return;
    bomb.actor = player.index;
    bomb.plantProgress += dt * 1000;
    if (bomb.plantProgress >= BOMB_PLANT_MS) {
      player.hasBomb = false;
      bomb.state = 'planted';
      bomb.site = site;
      bomb.x = round3(player.x);
      bomb.z = round3(player.z);
      bomb.fuseEndsAt = now + BOMB_FUSE_MS;
      bomb.plantedThisRound = true;
      bomb.plantProgress = 0;
      bomb.actor = null;
      room.phase = 'planted';
      room.phaseEndsAt = bomb.fuseEndsAt;
      bombAddMoney(player, Shared.ECONOMY.plantar, 'plantar');
      player.roundMvp += 3; player.mvp += 3;
      broadcast(room, { t: 'plant', by: player.index, site, x: bomb.x, z: bomb.z });
    }
  } else if (player.team === 'def' && bomb.state === 'planted' &&
             Math.hypot(player.x - bomb.x, player.z - bomb.z) <= 2.2) {
    bomb.actor = player.index;
    bomb.defuseProgress += dt * 1000;
    if (bomb.defuseProgress >= BOMB_DEFUSE_MS) {
      bomb.state = 'defused';
      bomb.defuseProgress = 0;
      bomb.actor = null;
      bombAddMoney(player, Shared.ECONOMY.desarmar, 'desarmar');
      player.roundMvp += 3; player.mvp += 3;
      broadcast(room, { t: 'defuse', by: player.index, site: bomb.site });
      bombEndRound(room, 'def', 'bomba desarmada', now);
    }
  }
}
function tickBombRoom(room, dt, now) {
  for (const p of bombPlayers(room)) {
    if (!p.conn && p.disconnectedAt && now - p.disconnectedAt >= RECONNECT_GRACE_MS) {
      room.players[p.index] = null;
    }
  }
  if (bombPlayers(room).length === 0) { rooms.delete(room.code); return; }
  if (room.phase === 'matchEnd' && now - room.matchEndAt > 60000) { rooms.delete(room.code); return; }
  if (room.phase === 'buy' && now >= room.phaseEndsAt) {
    room.phase = 'live';
    room.phaseEndsAt = now + BOMB_ROUND_MS;
    broadcast(room, { t: 'roundLive', round: room.round });
  } else if (room.phase === 'live' && now >= room.phaseEndsAt) {
    bombEndRound(room, 'def', 'tempo esgotado sem plantar', now);
  } else if (room.phase === 'planted' && now >= room.bomb.fuseEndsAt) {
    bombExplode(room, now);
  } else if (room.phase === 'roundEnd' && now >= room.phaseEndsAt) {
    if (room.pendingHalf) { room.pendingHalf = false; bombHalftime(room); }
    bombResetRound(room, now);
  }
  for (const p of bombPlayers(room)) {
    finishReloadIfDue(p, now);
    if ((room.phase === 'live' || room.phase === 'planted') && p.alive) {
      simulatePlayer(room, p, dt, now);
      bombInteract(room, p, dt, now);
      // Pegar bomba/arma do chão ao passar por cima
      if (room.bomb.state === 'dropped' && p.team === 'atk' &&
          Math.hypot(p.x - room.bomb.x, p.z - room.bomb.z) < 1.3) {
        p.hasBomb = true;
        room.bomb.state = 'carried';
        room.bomb.carrier = p.index;
        broadcast(room, { t: 'bombPickup', by: p.index });
      }
      for (const drop of room.drops.slice()) {
        const slot = slotOfWeapon(WEAPON_BY_ID.get(drop.id));
        if (Math.hypot(p.x - drop.x, p.z - drop.z) < 1.1 && !p[slot]) {
          p[slot] = drop.id;
          p.ammo[drop.id] = drop.ammo;
          p.weapon = drop.id;
          room.drops.splice(room.drops.indexOf(drop), 1);
          broadcast(room, { t: 'pickup', by: p.index, weapon: drop.id });
        }
      }
    }
    p.history.push({ t: now, x: p.x, y: p.y, z: p.z, crouched: p.crouched });
    while (p.history.length && now - p.history[0].t > HISTORY_MS + 200) p.history.shift();
  }
}
function bombSnapshotFor(room, player, now) {
  const ammo = player.ammo[player.weapon] || { pente: 0, reserva: 0 };
  const myEye = eyePos(player);
  const view = (p) => ({
    index: p.index, name: p.name, team: p.team,
    x: round3(p.x), y: round3(p.y), z: round3(p.z),
    yaw: round3(p.yaw), pitch: round3(p.pitch),
    hp: p.hp, shield: p.shield, alive: p.alive, weapon: p.weapon, hasBomb: p.hasBomb
  });
  const allies = [], enemies = [];
  for (const p of bombPlayers(room)) {
    if (p === player) continue;
    if (p.team === player.team) allies.push(view(p));
    else if (p.alive && (hasLineOfSight(myEye, eyePos(p), BOMB_MAP.boxes) ||
             hasLineOfSight(myEye, { x: p.x, y: p.y + 0.95, z: p.z }, BOMB_MAP.boxes))) {
      enemies.push(view(p)); // anti-wallhack: sem visão, sem posição
    }
  }
  const bomb = room.bomb;
  const bombVisible = bomb.state === 'planted' || player.team === 'atk' ||
    hasLineOfSight(myEye, { x: bomb.x, y: 0.5, z: bomb.z }, BOMB_MAP.boxes);
  const timed = ['buy', 'live', 'planted', 'roundEnd'].includes(room.phase);
  return {
    t: 'state', mode: 'bomb', tick: globalTick, phase: room.phase,
    timeLeft: timed ? Math.max(0, Math.round((room.phaseEndsAt - now) / 10) / 100) : 0,
    score: { ...room.scoreBomb }, round: room.round, target: room.target,
    you: {
      index: player.index, team: player.team,
      x: round3(player.x), y: round3(player.y), z: round3(player.z),
      yaw: round3(player.yaw), hp: player.hp, shield: player.shield,
      alive: player.alive, weapon: player.weapon, primary: player.primary,
      secondary: player.secondary, money: player.money, hasBomb: player.hasBomb,
      ammo: ammo.pente, reserve: ammo.reserva,
      reloading: !!(player.reloadingUntil && now < player.reloadingUntil),
      kills: player.kills, deaths: player.deaths, assists: player.assists
    },
    allies, enemies,
    bomb: {
      state: bomb.state, site: bomb.site,
      x: bombVisible ? bomb.x : null, z: bombVisible ? bomb.z : null,
      carrier: player.team === 'atk' ? bomb.carrier : null,
      plantProgress: bomb.actor === player.index ? bomb.plantProgress / BOMB_PLANT_MS : 0,
      defuseProgress: bomb.actor === player.index ? bomb.defuseProgress / BOMB_DEFUSE_MS : 0
    },
    drops: room.drops.filter((d) => player.team === 'atk' ||
      hasLineOfSight(myEye, { x: d.x, y: 0.4, z: d.z }, BOMB_MAP.boxes))
  };
}

/* ------------------------------------------------------------------ */
/* Tick da sala e snapshots (32 Hz, anti-wallhack por linha de visão)  */
/* ------------------------------------------------------------------ */
function tickRoom(room, dt, now) {
  if (room.mode === 'bomb') return tickBombRoom(room, dt, now);
  // Vagas reservadas que expiraram (2 min sem reconectar).
  for (const p of room.players) {
    if (!p || p.conn || !p.disconnectedAt) continue;
    if (now - p.disconnectedAt < RECONNECT_GRACE_MS) continue;
    const other = room.players[1 - p.index];
    if (room.started && room.phase !== 'matchEnd' && other && other.conn) {
      // Abandono: vitória por W.O. de quem ficou.
      room.phase = 'matchEnd';
      room.matchEndAt = now;
      broadcast(room, { t: 'matchEnd', winner: other.index, score: room.score.slice() });
    }
    room.players[p.index] = null;
  }
  if (room.players.every((p) => !p)) { rooms.delete(room.code); return; }
  if (room.phase === 'matchEnd' && now - room.matchEndAt > 60000) {
    rooms.delete(room.code);
    return;
  }

  // Transições de fase por tempo.
  if (room.phase === 'countdown' && now >= room.phaseEndsAt) {
    room.phase = 'live';
    room.phaseEndsAt = now + ROUND_MS;
  } else if (room.phase === 'live' && now >= room.phaseEndsAt) {
    const [a, b] = room.players;
    let winner = null; // tempo esgotado: decide quem tem mais HP; empate = ninguém pontua
    if (a && b) winner = a.hp === b.hp ? null : (a.hp > b.hp ? 0 : 1);
    else if (a || b) winner = a ? 0 : 1;
    endRound(room, winner, now);
  } else if (room.phase === 'roundEnd' && now >= room.phaseEndsAt) {
    if (bothConnected(room)) startCountdown(room, now);
    else { room.phase = 'waiting'; room.paused = true; room.pausedPhase = 'roundEnd'; room.pausedRemainingMs = 0; }
  }

  for (const p of room.players) {
    if (!p) continue;
    finishReloadIfDue(p, now);
    if (room.phase === 'live' && p.alive) simulatePlayer(room, p, dt, now);
    // Histórico p/ lag compensation (mantém 1 s + folga).
    p.history.push({ t: now, x: p.x, y: p.y, z: p.z, crouched: p.crouched });
    while (p.history.length && now - p.history[0].t > HISTORY_MS + 200) p.history.shift();
  }
}

function snapshotFor(room, player, now) {
  const enemy = room.players[1 - player.index];
  const ammo = player.ammo[player.weapon] || { pente: 0, reserva: 0 };
  let enemyView = null;
  if (enemy) {
    // Anti-wallhack: o inimigo só é enviado com linha de visão livre
    // (olho->olho ou olho->peito). Sem visão, enemy:null — o cliente
    // não recebe posição nenhuma para trapacear.
    const myEye = eyePos(player);
    const enemyEye = eyePos(enemy);
    const enemyChest = { x: enemy.x, y: enemy.y + 0.95, z: enemy.z };
    if (hasLineOfSight(myEye, enemyEye) || hasLineOfSight(myEye, enemyChest)) {
      enemyView = {
        x: round3(enemy.x), y: round3(enemy.y), z: round3(enemy.z),
        yaw: round3(enemy.yaw), pitch: round3(enemy.pitch),
        hp: enemy.hp, alive: enemy.alive, weapon: enemy.weapon
      };
    }
  }
  const timed = room.phase === 'countdown' || room.phase === 'live' || room.phase === 'roundEnd';
  return {
    t: 'state',
    tick: globalTick,
    phase: room.phase,
    timeLeft: timed ? Math.max(0, Math.round((room.phaseEndsAt - now) / 10) / 100) : 0,
    score: room.score.slice(),
    you: {
      x: round3(player.x), y: round3(player.y), z: round3(player.z),
      yaw: round3(player.yaw), hp: player.hp, alive: player.alive,
      weapon: player.weapon, ammo: ammo.pente, reserve: ammo.reserva,
      reloading: !!(player.reloadingUntil && now < player.reloadingUntil)
    },
    enemy: enemyView
  };
}
function sendSnapshots(now) {
  for (const room of rooms.values()) {
    for (const p of room.players) {
      if (p && p.conn && !p.conn.closed) {
        p.conn.send(room.mode === 'bomb' ? bombSnapshotFor(room, p, now) : snapshotFor(room, p, now));
      }
    }
  }
}

/* ------------------------------------------------------------------ */
/* Protocolo: mensagens do cliente                                     */
/* ------------------------------------------------------------------ */
function joinedPayload(room, player, type) {
  if (room.mode === 'bomb') {
    return {
      t: type, code: room.code, token: player.token, you: player.index,
      mode: 'bomb', team: player.team, target: room.target, map: BOMB_MAP
    };
  }
  return {
    t: type, // 'created' | 'joined'
    code: room.code,
    token: player.token,
    you: player.index,
    map: MAP
  };
}
function maybeStartOrResume(room, now) {
  if (!bothConnected(room)) return;
  if (room.paused) {
    // Retoma de onde pausou (desconexão no meio da partida).
    room.paused = false;
    if (room.pausedPhase === 'roundEnd' && room.pausedRemainingMs <= 0) {
      startCountdown(room, now);
    } else {
      room.phase = room.pausedPhase || 'live';
      room.phaseEndsAt = now + Math.max(0, room.pausedRemainingMs);
    }
    room.pausedPhase = null;
  } else if (!room.started && room.phase === 'waiting') {
    startCountdown(room, now);
  }
}

function handleMessage(session, text) {
  let msg;
  try { msg = JSON.parse(text); } catch (e) { return; }
  if (!msg || typeof msg.t !== 'string') return;
  const now = Date.now();
  const conn = session.conn;

  switch (msg.t) {
    case 'ping': {
      conn.send({ t: 'pong', ts: msg.ts });
      return;
    }
    case 'create': {
      if (session.room) { conn.send({ t: 'error', msg: 'Você já está numa sala.' }); return; }
      const code = makeRoomCode(rooms);
      if (msg.mode === 'bomb') {
        const room = newBombRoom(code, msg.target);
        const player = newPlayer(0, sanitizeName(msg.name));
        player.team = msg.team === 'def' ? 'def' : 'atk';
        resetAmmo(player);
        player.conn = conn;
        room.players[0] = player;
        rooms.set(code, room);
        session.room = room;
        session.player = player;
        conn.send(joinedPayload(room, player, 'created'));
        return;
      }
      const room = newRoom(code);
      const player = newPlayer(0, sanitizeName(msg.name));
      resetAmmo(player);
      player.conn = conn;
      room.players[0] = player;
      rooms.set(code, room);
      session.room = room;
      session.player = player;
      conn.send(joinedPayload(room, player, 'created'));
      return;
    }
    case 'join': {
      if (session.room) { conn.send({ t: 'error', msg: 'Você já está numa sala.' }); return; }
      const code = typeof msg.code === 'string' ? msg.code.trim().toUpperCase() : '';
      const room = rooms.get(code);
      if (!room) { conn.send({ t: 'error', msg: 'Sala não encontrada. Confira o código.' }); return; }
      if (room.mode === 'bomb') {
        const freeIndex = room.players.findIndex((p) => !p);
        if (freeIndex === -1) { conn.send({ t: 'error', msg: 'Sala cheia (10 jogadores).' }); return; }
        const atkCount = bombTeam(room, 'atk').length;
        const defCount = bombTeam(room, 'def').length;
        let team = atkCount <= defCount ? 'atk' : 'def';
        if ((msg.team === 'atk' || msg.team === 'def') &&
            bombTeam(room, msg.team).length < 5) team = msg.team;
        const player = newPlayer(freeIndex, sanitizeName(msg.name));
        player.team = team;
        resetAmmo(player);
        player.conn = conn;
        room.players[freeIndex] = player;
        session.room = room;
        session.player = player;
        conn.send(joinedPayload(room, player, 'joined'));
        broadcast(room, { t: 'playerJoined', index: freeIndex, name: player.name, team,
          players: bombPlayers(room).length });
        if (bombPlayers(room).length >= 10 && !room.started) bombResetRound(room, now);
        else if (room.started && room.phase === 'buy') {
          // entrou no meio da compra: nasce na base do time
          const spawn = BOMB_MAP.spawns[team][bombTeam(room, team).length - 1];
          player.x = spawn[0]; player.z = spawn[1]; player.yaw = spawn[2];
        }
        return;
      }
      const freeIndex = room.players.findIndex((p) => !p);
      if (freeIndex === -1) { conn.send({ t: 'error', msg: 'Sala cheia (ou vaga reservada para reconexão).' }); return; }
      const player = newPlayer(freeIndex, sanitizeName(msg.name));
      resetAmmo(player);
      player.conn = conn;
      room.players[freeIndex] = player;
      session.room = room;
      session.player = player;
      conn.send(joinedPayload(room, player, 'joined'));
      const other = room.players[1 - freeIndex];
      if (other) sendTo(other, { t: 'opponentJoined', name: player.name });
      maybeStartOrResume(room, now);
      return;
    }
    case 'reconnect': {
      if (session.room) { conn.send({ t: 'error', msg: 'Você já está numa sala.' }); return; }
      const code = typeof msg.code === 'string' ? msg.code.trim().toUpperCase() : '';
      const room = rooms.get(code);
      const player = room ? room.players.find((p) => p && typeof msg.token === 'string' && p.token === msg.token) : null;
      if (!room || !player) { conn.send({ t: 'error', msg: 'Reconexão inválida ou vaga expirada.' }); return; }
      if (player.conn && player.conn !== conn) player.conn.close(1000); // derruba a conexão antiga
      player.conn = conn;
      player.disconnectedAt = null;
      session.room = room;
      session.player = player;
      conn.send(joinedPayload(room, player, 'joined'));
      const other = room.players[1 - player.index];
      if (other) sendTo(other, { t: 'opponentJoined', name: player.name });
      maybeStartOrResume(room, now);
      return;
    }
    case 'input': {
      const player = session.player;
      if (!player) return;
      if (!isNum(msg.mx) || !isNum(msg.mz) || !isNum(msg.yaw) || !isNum(msg.pitch)) return;
      player.input = {
        seq: isNum(msg.seq) ? msg.seq : player.input.seq,
        mx: clamp(msg.mx, -1, 1),
        mz: clamp(msg.mz, -1, 1),
        yaw: msg.yaw,
        pitch: clamp(msg.pitch, -1.45, 1.45),
        jump: !!msg.jump,
        crouch: !!msg.crouch,
        slow: !!msg.slow,
        interact: !!msg.interact,
        weapon: typeof msg.weapon === 'string' && WEAPON_BY_ID.has(msg.weapon) ? msg.weapon : player.weapon,
        at: now
      };
      return;
    }
    case 'shoot': {
      if (session.room && session.player) handleShoot(session.room, session.player, msg, now);
      return;
    }
    case 'reload': {
      if (session.room && session.player) handleReload(session.room, session.player, now);
      return;
    }
    case 'start': { // bomba: criador inicia (mín. 1x1; completa = 5x5)
      const room = session.room;
      if (!room || room.mode !== 'bomb' || room.started) return;
      if (bombTeam(room, 'atk').length < 1 || bombTeam(room, 'def').length < 1) {
        conn.send({ t: 'error', msg: 'Precisa de pelo menos 1 atacante e 1 defensor.' });
        return;
      }
      bombResetRound(room, now);
      return;
    }
    case 'buy': {
      const room = session.room;
      const player = session.player;
      if (!room || room.mode !== 'bomb' || !player) return;
      const ok = bombBuy(room, player, msg.item);
      conn.send({ t: 'buyResult', ok, item: msg.item, money: player.money,
        shield: player.shield, primary: player.primary, secondary: player.secondary });
      return;
    }
    case 'drop': {
      const room = session.room;
      const player = session.player;
      if (!room || room.mode !== 'bomb' || !player || !player.alive) return;
      if (room.phase === 'buy' || room.phase === 'live' || room.phase === 'planted') {
        bombDropWeapon(room, player);
      }
      return;
    }
    default:
      conn.send({ t: 'error', msg: 'Mensagem desconhecida: ' + msg.t });
  }
}

function handleDisconnect(session) {
  const { room, player } = session;
  session.room = null;
  session.player = null;
  if (!room || !player) return;
  if (player.conn === session.conn) player.conn = null;
  player.disconnectedAt = Date.now();
  player.input.mx = 0;
  player.input.mz = 0;
  if (room.mode === 'bomb') {
    broadcast(room, { t: 'playerLeft', index: player.index, name: player.name });
    if ((room.phase === 'live' || room.phase === 'planted') && player.alive) {
      bombKill(room, player, null, null, Date.now());
    }
    return;
  }
  const other = room.players[1 - player.index];
  if (other && other.conn) sendTo(other, { t: 'opponentLeft' });
  // Pausa a partida enquanto um dos dois está fora (vaga guardada 2 min).
  if (room.phase === 'countdown' || room.phase === 'live' || room.phase === 'roundEnd') {
    room.paused = true;
    room.pausedPhase = room.phase;
    room.pausedRemainingMs = Math.max(0, room.phaseEndsAt - Date.now());
    room.phase = 'waiting';
  }
}

/* ------------------------------------------------------------------ */
/* HTTP + upgrade WebSocket                                            */
/* ------------------------------------------------------------------ */
const startedAt = Date.now();
const server = http.createServer((req, res) => {
  if (req.method === 'GET' && (req.url === '/health' || req.url.startsWith('/health?'))) {
    let players = 0;
    for (const room of rooms.values()) {
      for (const p of room.players) if (p && p.conn) players++;
    }
    const body = JSON.stringify({
      ok: true,
      service: 'blocofogo-competitivo',
      bombRooms: Array.from(rooms.values()).filter((r) => r.mode === 'bomb').length,
      version: Shared.version,
      uptimeSec: Math.floor((Date.now() - startedAt) / 1000),
      rooms: rooms.size,
      players,
      tick: globalTick
    });
    res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
    res.end(body);
    return;
  }
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('BlocoFogo Competitivo — duelo 1x1 + bomba 5x5. Health: GET /health\n');
    return;
  }
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ ok: false, error: 'not found' }));
});

server.on('upgrade', (req, socket) => {
  const key = req.headers['sec-websocket-key'];
  const upgrade = String(req.headers.upgrade || '').toLowerCase();
  if (upgrade !== 'websocket' || !key) {
    socket.write('HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n');
    socket.destroy();
    return;
  }
  const accept = crypto.createHash('sha1').update(key + WS_GUID).digest('base64');
  socket.write(
    'HTTP/1.1 101 Switching Protocols\r\n' +
    'Upgrade: websocket\r\n' +
    'Connection: Upgrade\r\n' +
    'Sec-WebSocket-Accept: ' + accept + '\r\n' +
    '\r\n'
  );
  const session = { conn: null, room: null, player: null };
  const conn = new WsConnection(
    socket,
    (text) => handleMessage(session, text),
    () => handleDisconnect(session)
  );
  session.conn = conn;
});

/* ------------------------------------------------------------------ */
/* Loop principal: tick 64 Hz com acumulador, snapshots 32 Hz          */
/* ------------------------------------------------------------------ */
const TICK_MS = 1000 / TICK_HZ;
let lastLoopAt = Date.now();
let accumulator = 0;
setInterval(() => {
  const now = Date.now();
  accumulator += now - lastLoopAt;
  lastLoopAt = now;
  if (accumulator > 250) accumulator = 250; // evita espiral após pausa longa
  while (accumulator >= TICK_MS) {
    accumulator -= TICK_MS;
    globalTick++;
    const tickNow = Date.now();
    for (const room of Array.from(rooms.values())) {
      tickRoom(room, TICK_MS / 1000, tickNow);
    }
    if (globalTick % SNAPSHOT_EVERY_TICKS === 0) sendSnapshots(tickNow);
  }
}, TICK_MS);

// Heartbeat: ping WebSocket a cada 2 s (mede RTT) e derruba conexão
// silenciosa há mais de 35 s.
setInterval(() => {
  const now = Date.now();
  for (const room of rooms.values()) {
    for (const p of room.players) {
      if (!p || !p.conn) continue;
      if (now - p.conn.lastSeenAt > 35000) p.conn.destroy();
      else p.conn.ping();
    }
  }
}, 2000);

server.listen(PORT, '0.0.0.0', () => {
  console.log('[blocofogo] ouvindo em 0.0.0.0:' + PORT + ' (1x1 + bomba 5x5, tick ' + TICK_HZ + ' Hz, snapshots 32 Hz)');
});
