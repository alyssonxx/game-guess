/* Teste de integração do servidor BlocoFogo 1x1.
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
      res.on('end', () => {
        try { resolve(JSON.parse(body)); } catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}

async function main() {
  console.log('[test] subindo servidor na porta ' + PORT + '...');
  const server = spawn(process.execPath, [path.join(__dirname, 'server.js')], {
    env: Object.assign({}, process.env, {
      PORT: String(PORT),
      BF_COUNTDOWN_MS: '400', // acelera o teste; padrão de produção é 3000
      BF_ROUND_END_MS: '400'
    }),
    stdio: ['ignore', 'pipe', 'pipe']
  });
  server.stdout.on('data', (d) => process.stdout.write('[server] ' + d));
  server.stderr.on('data', (d) => process.stderr.write('[server!] ' + d));

  const clients = [];
  const inputTimers = [];
  try {
    // 1) Health
    let health = null;
    for (let i = 0; i < 50 && !health; i++) {
      try { health = await getHealth(); } catch (e) { await sleep(100); }
    }
    assert(health && health.ok === true, 'GET /health -> {ok:true}');

    // 2) Criar sala
    const a1 = new RawWsClient(PORT);
    clients.push(a1);
    await a1.connect();
    a1.send({ t: 'create', name: 'Alice' });
    const created = await a1.waitFor((m) => m.t === 'created', 5000, 'created');
    assert(/^[A-Z0-9]{6}$/.test(created.code), 'código de sala com 6 caracteres: ' + created.code);
    assert(created.you === 0 && typeof created.token === 'string' && created.token.length >= 16,
      'criador é o jogador 0 e recebe token');
    assert(JSON.stringify(created.map.bounds) === '[36,24]' &&
      Array.isArray(created.map.boxes) && created.map.boxes.length > 5 &&
      created.map.spawns.length === 2,
      'mapa 36x24 com caixas e 2 spawns');

    // 3) Reconexão com token (desconecta e volta na mesma vaga)
    a1.close();
    await sleep(300);
    const a = new RawWsClient(PORT);
    clients.push(a);
    await a.connect();
    a.send({ t: 'reconnect', code: created.code, token: created.token });
    const rejoined = await a.waitFor((m) => m.t === 'joined', 5000, 'joined (reconnect)');
    assert(rejoined.you === 0, 'reconexão devolve a vaga do jogador 0');

    // 4) Segundo jogador: código errado dá erro, código certo entra
    const b = new RawWsClient(PORT);
    clients.push(b);
    await b.connect();
    b.send({ t: 'join', code: 'XXXXXX', name: 'Bob' });
    const err = await b.waitFor((m) => m.t === 'error', 5000, 'error código errado');
    assert(typeof err.msg === 'string', 'código errado -> error: "' + err.msg + '"');
    b.send({ t: 'join', code: created.code, name: 'Bob' });
    const joined = await b.waitFor((m) => m.t === 'joined', 5000, 'joined');
    assert(joined.you === 1, 'segundo jogador entra como jogador 1');
    const opp = await a.waitFor((m) => m.t === 'opponentJoined', 5000, 'opponentJoined');
    assert(opp.name === 'Bob', 'criador é avisado: opponentJoined (Bob)');

    // 5) Ping/pong da aplicação
    const ts = Date.now();
    a.send({ t: 'ping', ts });
    const pong = await a.waitFor((m) => m.t === 'pong' && m.ts === ts, 5000, 'pong');
    assert(pong.ts === ts, 'ping -> pong com o mesmo ts');

    // 6) Sem linha de visão, o inimigo NÃO é enviado (anti-wallhack):
    //    spawns opostos com a parede central no meio.
    const hidden = await a.waitFor(
      (m) => m.t === 'state' && (m.phase === 'countdown' || m.phase === 'live'),
      5000, 'state inicial'
    );
    assert(hidden.enemy === null, 'enemy:null sem linha de visão (parede central)');
    assert(hidden.you.hp === 100 && hidden.you.alive === true, 'state traz you com hp 100');
    assert(Array.isArray(hidden.score) && hidden.score.length === 2, 'state traz score [a,b]');

    // 7) Espera o round começar e move os dois para a rota lateral (z alto),
    //    onde há linha de visão entre eles.
    await a.waitFor((m) => m.t === 'state' && m.phase === 'live', 8000, 'phase live');
    let seq = 0;
    const sendInputs = (client, mx, yaw) => {
      const timer = setInterval(() => {
        client.send({
          t: 'input', seq: ++seq, mx, mz: 0, yaw, pitch: 0,
          jump: false, crouch: false, slow: false, weapon: 'classica'
        });
      }, 33);
      inputTimers.push(timer);
      return timer;
    };
    // A olha para +x (yaw -PI/2); direita dele é +z. B olha para -x; esquerda é +z.
    const timerA = sendInputs(a, 1, -Math.PI / 2);
    const timerB = sendInputs(b, -1, Math.PI / 2);

    const deadline = Date.now() + 8000;
    let stateA = null;
    let stateB = null;
    for (;;) {
      stateA = a.latestState();
      stateB = b.latestState();
      if (stateA && stateB && stateA.you.z > 9 && stateB.you.z > 9 &&
          Math.abs(stateA.you.z - stateB.you.z) < 0.6) break;
      if (Date.now() > deadline) throw new Error('timeout movendo para a rota lateral');
      await sleep(50);
    }
    clearInterval(timerA);
    clearInterval(timerB);
    assert(stateA.you.z > 9, 'movimento validado no servidor: A saiu de z=0 para z=' + stateA.you.z);

    // Para os dois e espera assentar; agora deve haver linha de visão.
    const stopA = sendInputs(a, 0, -Math.PI / 2);
    const stopB = sendInputs(b, 0, Math.PI / 2);
    await sleep(400);
    stateA = a.latestState();
    assert(stateA.enemy !== null, 'enemy aparece quando há linha de visão');
    assert(stateA.enemy.hp === 100, 'enemy traz hp/weapon/alive');

    // 8) A mira na cabeça de B (yaw/pitch calculados do state) e atira.
    const dx = stateA.enemy.x - stateA.you.x;
    const dz = stateA.enemy.z - stateA.you.z;
    const dist = Math.hypot(dx, dz);
    const yaw = Math.atan2(-dx, -dz);
    const pitch = Math.atan2((stateA.enemy.y + 1.52) - (stateA.you.y + 1.62), dist);
    clearInterval(stopA);
    const aimA = setInterval(() => {
      a.send({
        t: 'input', seq: ++seq, mx: 0, mz: 0, yaw, pitch,
        jump: false, crouch: false, slow: false, weapon: 'classica'
      });
    }, 33);
    inputTimers.push(aimA);
    await sleep(200); // servidor registra a mira antes do tiro

    a.send({ t: 'shoot', weapon: 'classica', yaw, pitch });
    const shot1 = await a.waitFor((m) => m.t === 'shot' && m.from === 0, 5000, 'shot 1');
    assert(shot1.hit === true && shot1.dmg > 0, 'tiro acerta: dmg=' + shot1.dmg);
    assert(shot1.region === 'cabeca', 'acerto na cabeça (region=cabeca)');
    const afterShot = await a.waitFor(
      (m) => m.t === 'state' && m.you.ammo === 11, 5000, 'state com ammo 11'
    );
    assert(afterShot.you.ammo === 11, 'munição descontada no servidor (12 -> 11)');

    // Segundo tiro de cabeça elimina (2 x ~77 de dano > 100 hp).
    await sleep(300); // respeita a cadência da Clássica
    a.send({ t: 'shoot', weapon: 'classica', yaw, pitch });
    const roundEnd = await a.waitFor((m) => m.t === 'roundEnd', 5000, 'roundEnd');
    assert(roundEnd.winner === 0, 'roundEnd com winner=0 (eliminação)');
    assert(JSON.stringify(roundEnd.score) === '[1,0]', 'placar atualizado: [1,0]');
    const roundEndB = await b.waitFor((m) => m.t === 'roundEnd', 5000, 'roundEnd no B');
    assert(roundEndB.winner === 0, 'os dois clientes recebem o roundEnd');

    clearInterval(stopB);
    clearInterval(aimA);
    console.log('\n[test] PASSOU: health, create, reconnect, join, ping, ' +
      'anti-wallhack (enemy null), movimento, linha de visão, tiro na cabeça, ' +
      'munição e placar verificados.');
  } finally {
    for (const t of inputTimers) clearInterval(t);
    for (const c of clients) c.close();
    server.kill('SIGTERM');
  }
}

main().then(
  () => process.exit(0),
  (err) => {
    console.error('\n[test] ' + err.message);
    process.exit(1);
  }
);
