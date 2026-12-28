/* Teste de integração do modo Bomba 5x5 (fase 3): clientes simulados.
 * Sobe o server.js numa porta livre, conecta 2 clientes WebSocket crus
 * (handshake e framing implementados aqui com net/crypto, sem libs),
 * cria sala, reconecta, entra com código, move, atira e verifica
 * state/ping/placar e que o inimigo some sem linha de visão.
 * Uso: node test.js   (exit 0 = passou)
 */
'use strict';

const { spawn } = require('child_process');
const http = require('http');
const net = require('net');
const crypto = require('crypto');
const path = require('path');

const PORT = 18000 + Math.floor(Math.random() * 2000);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function assert(cond, label) {
  if (!cond) throw new Error('FALHOU: ' + label);
  console.log('  ok - ' + label);
}

/* ---------------- Cliente WebSocket mínimo (RFC 6455) ---------------- */
class RawWsClient {
  constructor(port) {
    this.port = port;
    this.buffer = Buffer.alloc(0);
    this.messages = [];
    this.waiters = [];
    this.handshaked = false;
  }
  connect() {
    return new Promise((resolve, reject) => {
      const key = crypto.randomBytes(16).toString('base64');
      this.socket = net.connect(this.port, '127.0.0.1', () => {
        this.socket.write(
          'GET / HTTP/1.1\r\n' +
          'Host: 127.0.0.1:' + this.port + '\r\n' +
          'Upgrade: websocket\r\n' +
          'Connection: Upgrade\r\n' +
          'Sec-WebSocket-Key: ' + key + '\r\n' +
          'Sec-WebSocket-Version: 13\r\n\r\n'
        );
      });
      this.socket.on('data', (chunk) => {
        this.buffer = Buffer.concat([this.buffer, chunk]);
        if (!this.handshaked) {
          const idx = this.buffer.indexOf('\r\n\r\n');
          if (idx === -1) return;
          const head = this.buffer.subarray(0, idx).toString('utf8');
          if (!head.includes('101')) return reject(new Error('handshake recusado: ' + head));
          this.handshaked = true;
          this.buffer = this.buffer.subarray(idx + 4);
          resolve();
        }
        this.parseFrames();
      });
      this.socket.on('error', reject);
    });
  }
  parseFrames() {
    for (;;) {
      const buf = this.buffer;
      if (buf.length < 2) return;
      const opcode = buf[0] & 0x0f;
      let len = buf[1] & 0x7f;
      let offset = 2;
      if (len === 126) {
        if (buf.length < offset + 2) return;
        len = buf.readUInt16BE(offset);
        offset += 2;
      } else if (len === 127) {
        if (buf.length < offset + 8) return;
        len = Number(buf.readBigUInt64BE(offset));
        offset += 8;
      }
      if (buf.length < offset + len) return;
      const payload = buf.subarray(offset, offset + len);
      this.buffer = buf.subarray(offset + len);
      if (opcode === 0x9) { this.sendFrame(0xa, payload); continue; } // ping -> pong
      if (opcode !== 0x1) continue;
      let msg;
      try { msg = JSON.parse(payload.toString('utf8')); } catch (e) { continue; }
      this.messages.push(msg);
      this.waiters = this.waiters.filter((w) => !w(msg));
    }
  }
  sendFrame(opcode, payload) {
    // Cliente DEVE mascarar (RFC 6455).
    const mask = crypto.randomBytes(4);
    const len = payload.length;
    let header;
    if (len < 126) {
      header = Buffer.alloc(2);
      header[1] = 0x80 | len;
    } else if (len < 65536) {
      header = Buffer.alloc(4);
      header[1] = 0x80 | 126;
      header.writeUInt16BE(len, 2);
    } else {
      header = Buffer.alloc(10);
      header[1] = 0x80 | 127;
      header.writeBigUInt64BE(BigInt(len), 2);
    }
    header[0] = 0x80 | opcode;
    const masked = Buffer.alloc(len);
    for (let i = 0; i < len; i++) masked[i] = payload[i] ^ mask[i & 3];
    this.socket.write(Buffer.concat([header, mask, masked]));
  }
  send(obj) {
    this.sendFrame(0x1, Buffer.from(JSON.stringify(obj), 'utf8'));
  }
  // Espera a próxima mensagem (já recebida ou futura) que casa o predicado.
  waitFor(predicate, timeoutMs, label) {
    const existing = this.messages.find(predicate);
    if (existing) return Promise.resolve(existing);
    return new Promise((resolve, reject) => {
      const timer = setTimeout(
        () => reject(new Error('timeout esperando: ' + label)),
        timeoutMs || 8000
      );
      this.waiters.push((msg) => {
        if (predicate(msg)) {
          clearTimeout(timer);
          resolve(msg);
          return true;
        }
        return false;
      });
    });
  }
  latestState() {
    for (let i = this.messages.length - 1; i >= 0; i--) {
      if (this.messages[i].t === 'state') return this.messages[i];
    }
    return null;
  }
  close() {
    try { this.sendFrame(0x8, Buffer.alloc(0)); } catch (e) { /* ok */ }
    try { this.socket.destroy(); } catch (e) { /* ok */ }
  }
}
function getHealth() {
  return new Promise((resolve, reject) => {
    http.get('http://127.0.0.1:' + PORT + '/health', (res) => {
      let body = '';
      res.on('data', (c) => { body += c; });
      res.on('end', () => { try { resolve(JSON.parse(body)); } catch (e) { reject(e); } });
    }).on('error', reject);
  });
}
// Dirige um cliente por waypoints usando a posição autoritativa do snapshot.
async function steer(client, waypoints, timeoutMs) {
  const deadline = Date.now() + (timeoutMs || 30000);
  for (const [wx, wz] of waypoints) {
    for (;;) {
      const st = client.latestState();
      if (!st) { await sleep(60); continue; }
      const dx = wx - st.you.x, dz = wz - st.you.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 0.9) break;
      if (Date.now() > deadline) throw new Error('steer timeout p/ ' + wx + ',' + wz +
        ' em ' + st.you.x + ',' + st.you.z);
      client.send({ t: 'input', mx: 0, mz: 1, yaw: Math.atan2(-dx, -dz), pitch: 0,
        weapon: st.you.weapon });
      await sleep(80);
    }
  }
  const st = client.latestState();
  client.send({ t: 'input', mx: 0, mz: 0, yaw: st.you.yaw, pitch: 0, weapon: st.you.weapon });
}
async function holdInteract(client, ms) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    const st = client.latestState();
    client.send({ t: 'input', mx: 0, mz: 0, yaw: st.you.yaw, pitch: 0,
      weapon: st.you.weapon, interact: true });
    await sleep(80);
  }
}
async function waitPhase(client, phase, timeoutMs) {
  const deadline = Date.now() + (timeoutMs || 15000);
  for (;;) {
    const st = client.latestState();
    if (st && st.phase === phase) return st;
    if (Date.now() > deadline) throw new Error('fase ' + phase + ' não chegou (atual: ' +
      (st && st.phase) + ')');
    await sleep(80);
  }
}

async function main() {
  console.log('[test-bomb] subindo servidor na porta ' + PORT + '...');
  const server = spawn(process.execPath, [path.join(__dirname, 'server.js')], {
    env: Object.assign({}, process.env, {
      PORT: String(PORT),
      BF_BOMB_BUY_MS: '2500', BF_BOMB_PLANT_MS: '700', BF_BOMB_DEFUSE_MS: '700',
      BF_BOMB_FUSE_MS: '9000', BF_BOMB_ROUND_END_MS: '800', BF_BOMB_ROUND_MS: '90000'
    }),
    stdio: ['ignore', 'pipe', 'pipe']
  });
  server.stdout.on('data', (d) => process.stdout.write('[server] ' + d));
  server.stderr.on('data', (d) => process.stderr.write('[server!] ' + d));
  const clients = [];
  try {
    let health = null;
    for (let i = 0; i < 50 && !health; i++) {
      try { health = await getHealth(); } catch (e) { await sleep(100); }
    }
    assert(health && health.ok === true, 'GET /health ok');

    // Sala bomba 2x2 simulada (produção: até 5x5, auto-start com 10)
    const mk = async () => { const c = new RawWsClient(PORT); clients.push(c); await c.connect(); return c; };
    const a1 = await mk();
    a1.send({ t: 'create', mode: 'bomb', target: 3, name: 'Atk1' });
    const created = await a1.waitFor((m) => m.t === 'created', 5000, 'created bomba');
    assert(created.mode === 'bomb' && created.team === 'atk' && created.target === 3,
      'sala bomba criada (atk, primeiro a 3)');
    assert(created.map.id === 'porto-de-blocos' && created.map.sites.A && created.map.sites.B,
      'mapa Porto de Blocos com locais A/B');
    const d1 = await mk(); d1.send({ t: 'join', code: created.code, name: 'Def1' });
    const j1 = await d1.waitFor((m) => m.t === 'joined', 5000, 'joined d1');
    const a2 = await mk(); a2.send({ t: 'join', code: created.code, name: 'Atk2' });
    const j2 = await a2.waitFor((m) => m.t === 'joined', 5000, 'joined a2');
    const d2 = await mk(); d2.send({ t: 'join', code: created.code, name: 'Def2' });
    const j3 = await d2.waitFor((m) => m.t === 'joined', 5000, 'joined d2');
    assert(j1.team === 'def' && j2.team === 'atk' && j3.team === 'def',
      'times balanceados na entrada (atk/def/atk/def)');
    const atks = [a1, a2], defs = [d1, d2];

    a1.send({ t: 'start' });
    await waitPhase(a1, 'buy');
    assert(true, 'round 1: fase de compra');

    // Economia/compra validada no servidor
    a1.send({ t: 'buy', item: 'escudo-leve' });
    const buy1 = await a1.waitFor((m) => m.t === 'buyResult' && m.item === 'escudo-leve', 5000, 'buyResult escudo');
    assert(buy1.ok && buy1.money === 400 && buy1.shield === 25, 'escudo leve $400/25 comprado, saldo $400');
    a1.send({ t: 'buy', item: 'martelo' });
    const buy2 = await a1.waitFor((m) => m.t === 'buyResult' && m.item === 'martelo', 5000, 'buyResult martelo');
    assert(!buy2.ok && buy2.money === 400, 'compra sem saldo recusada pelo servidor');
    d1.send({ t: 'buy', item: 'vespa' });
    const buy3 = await d1.waitFor((m) => m.t === 'buyResult' && m.item === 'vespa', 5000, 'buyResult vespa');
    assert(buy3.ok && buy3.secondary === 'vespa', 'Vespa comprada como secundária');

    await waitPhase(a1, 'live', 6000);
    assert(true, 'compra acabou -> round valendo');
    // Anti-wallhack: inimigos longe/sem visão não vêm no snapshot
    const stA = a1.latestState();
    assert(stA.enemies.length === 0 && stA.allies.length === 1,
      'snapshot: aliado visível, inimigos ocultos sem linha de visão');
    const carrier = atks.find((c) => c.latestState().you.hasBomb) ||
      atks.find((c) => c.latestState().allies.some((a) => a.hasBomb));
    assert(!!carrier, 'um atacante carrega a bomba');

    // Portador vai ao local A e planta; defensor já se posiciona no conector
    await Promise.all([
      steer(carrier, [[-25, 10], [-25, 2], [-29, -6], [-30, -14]], 40000),
      steer(d1, [[-2, -21], [3.5, -18], [3, -12], [-9, -12], [-16, -11]], 40000)
    ]);
    await holdInteract(carrier, 1400);
    const plant = await carrier.waitFor((m) => m.t === 'plant', 5000, 'evento plant');
    assert(plant.site === 'A', 'bomba plantada no A (evento do servidor)');
    await waitPhase(d1, 'planted', 5000);
    const stDef = d1.latestState();
    assert(stDef.bomb.state === 'planted' && stDef.bomb.site === 'A',
      'defensor recebe estado plantado + local');

    // Defensor retoma e desarma
    await steer(d1, [[-24, -11.5], [plant.x, plant.z]], 20000);
    await holdInteract(d1, 1400);
    const defuse = await d1.waitFor((m) => m.t === 'defuse', 5000, 'evento defuse');
    assert(defuse.site === 'A', 'bomba desarmada (evento do servidor)');
    const end1 = await a1.waitFor((m) => m.t === 'roundEnd' && m.round === 1, 5000, 'roundEnd 1');
    assert(end1.winner === 'def' && end1.score.def === 1, 'round 1 dos defensores (desarme)');
    const earn = Object.fromEntries(end1.earnings.map((e) => [e.index, e]));
    const carrierIdx = carrier.latestState().you.index;
    const ganhosCarrier = earn[carrierIdx].ganhos.map((g) => g.motivo + ':' + g.valor).join(',');
    assert(ganhosCarrier.includes('plantar:300') && ganhosCarrier.includes('plantou e perdeu:800') &&
      ganhosCarrier.includes('derrota:1900'),
      'economia do portador: plantar 300 + plantou-e-perdeu 800 + derrota 1900 (' + ganhosCarrier + ')');
    const defIdx = d1.latestState().you.index;
    const ganhosDef = earn[defIdx].ganhos.map((g) => g.motivo + ':' + g.valor).join(',');
    assert(ganhosDef.includes('desarmar:300') && ganhosDef.includes('vitória:3000'),
      'economia do desarmador: desarmar 300 + vitória 3000 (' + ganhosDef + ')');

    // Round 2: tiro validado no meio + plant e explosão
    await waitPhase(a1, 'buy', 8000);
    await waitPhase(a1, 'live', 8000);
    assert(true, 'round 2 valendo');
    const shooter = atks[0], victim = defs[1];
    await Promise.all([
      steer(shooter, [[3, 12], [3, 6], [0, 6]], 30000),
      steer(victim, [[3, -13], [0, -6], [0, -2]], 30000)
    ]);
    const hpBefore = victim.latestState().you.hp;
    let hit = false;
    for (let i = 0; i < 12 && !hit; i++) {
      const st = shooter.latestState();
      const vp = victim.latestState().you;
      const aimYaw = Math.atan2(-(vp.x - st.you.x), -(vp.z - st.you.z));
      const aimPitch = Math.atan2(0.95 - 1.62, Math.hypot(vp.x - st.you.x, vp.z - st.you.z));
      shooter.send({ t: 'input', mx: 0, mz: 0, yaw: aimYaw, pitch: aimPitch, weapon: st.you.weapon });
      await sleep(60);
      shooter.send({ t: 'shoot', weapon: st.you.weapon, yaw: aimYaw, pitch: aimPitch });
      await sleep(220);
      hit = victim.latestState().you.hp < hpBefore;
    }
    assert(hit, 'tiro no meio acertou (HP do defensor caiu de ' + hpBefore +
      ' p/ ' + victim.latestState().you.hp + ')');
    const carrier2 = atks.find((c) => c.latestState().you.hasBomb) || atks[1];
    await steer(carrier2, [[-25, 10], [-25, 2], [-29, -6], [-30, -14]], 45000);
    await holdInteract(carrier2, 1400);
    await carrier2.waitFor((m) => m.t === 'plant', 5000, 'plant round 2');
    const boom = await a1.waitFor((m) => m.t === 'explosion', 20000, 'explosão');
    assert(boom.site === 'A', 'bomba explodiu no A após o fusível');
    const end2 = await a1.waitFor((m) => m.t === 'roundEnd' && m.round === 2, 5000, 'roundEnd 2');
    assert(end2.winner === 'atk' && end2.score.atk === 1 && end2.score.def === 1,
      'round 2 dos atacantes (explosão), placar 1x1');

    // Round 3 = metade de "primeiro a 3": troca de lados + economia zerada
    await waitPhase(a1, 'buy', 10000);
    const stHalf = a1.latestState();
    assert(stHalf.round === 3 && stHalf.you.team === 'def' && stHalf.you.money === 800,
      'troca de lados na metade: criador virou defensor, $800');
    const halfMsg = a1.messages.find((m) => m.t === 'halftime');
    assert(!!halfMsg, 'evento halftime recebido');

    console.log('[test-bomb] TODOS OS TESTES PASSARAM');
  } finally {
    for (const c of clients) c.close();
    server.kill();
  }
}
main().then(() => process.exit(0)).catch((e) => { console.error(e); process.exit(1); });
