'use strict';
// Validação da V16 (flashcards): lógica pura + baralho real das aulas.
// Uso: node tests__academy-flashcards-v16.cjs
// A parte "real" procura academy-v5-content.js etc. em: $GG_MAIN_DIR, '.',
// '..' (layout do repo, teste em tests/) e na rodada local 20261221b.
// Se não achar, roda só a lógica sintética e avisa.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

function makeCtx() {
  const ctx = { console, setTimeout, clearTimeout };
  ctx.window = ctx; ctx.globalThis = ctx;
  ctx.CustomEvent = class { constructor(type, opts) { this.type = type; this.detail = opts && opts.detail; } };
  ctx.document = {
    addEventListener() {}, dispatchEvent() {}, documentElement: {},
    getElementById() { return null; },
    createElement() { return { style: {}, dataset: {}, classList: { add() {}, toggle() {}, remove() {} }, addEventListener() {}, setAttribute() {} }; },
    body: { appendChild() {} },
    querySelector() { return null; }, querySelectorAll() { return []; }
  };
  const store = {};
  ctx.localStorage = {
    getItem: k => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); },
    removeItem: k => { delete store[k]; }
  };
  ctx.MutationObserver = class { observe() {} disconnect() {} };
  ctx.navigator = {}; ctx.location = { href: 'http://localhost/' };
  ctx.__store = store;
  vm.createContext(ctx);
  return ctx;
}
const run = (ctx, file) => vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, { filename: file });
const here = __dirname;

// ---------- 1) lógica sintética ----------
{
  const ctx = makeCtx();
  ctx.GameGuessAcademyLessonsV12 = {
    all: () => ([
      { id: 'a1', subject: 'Português', title: 'Crase', topic: 'Crase', pedOrder: 2,
        cards: [['Quando há crase?', 'Antes de palavra feminina definida.']],
        summary: ['Macete: troque por "ao"; se couber, é crase.', 'Crase: fusão de preposição a + artigo a.',
                  'Crase: fusão de preposição a + artigo a.'], // duplicado proposital
        trap: 'Pegadinha: crase antes de verbo no infinitivo não existe.' },
      { id: 'a2', subject: 'Direito Penal', title: 'Crimes', topic: 'Homicídio', pedOrder: 1,
        summary: ['Homicídio simples: pena de 6 a 20 anos.'], trap: '',
        sections: ['Teoria longa. Macete: simples 6 a 20, qualificado 12 a 30. Pegadinha depois.'] }
    ])
  };
  run(ctx, path.join(here, 'academy-flashcards-v16.js'));
  const V16 = ctx.GameGuessAcademyFlashcardsV16;
  assert.ok(V16, 'V16 exposta');
  run(ctx, path.join(here, 'academy-flashcards-v16.js')); // idempotente
  assert.equal(ctx.GameGuessAcademyFlashcardsV16, V16, 'carregar 2x não substitui');

  const deck = V16.buildDeck(ctx.GameGuessAcademyLessonsV12.all());
  const kinds = deck.reduce((a, c) => ((a[c.kind] = (a[c.kind] || 0) + 1), a), {});
  assert.deepEqual(kinds, { autor: 1, macete: 2, resumo: 2, pegadinha: 1 },
    'baralho sintético: autor+macete(resumo+seção)+resumo(dedupe)+pegadinha = ' + JSON.stringify(kinds));
  assert.equal(new Set(deck.map(c => c.id)).size, deck.length, 'ids únicos');
  const macete = deck.find(c => c.kind === 'macete');
  assert.match(macete.front, /macete de “Crase”/);
  assert.doesNotMatch(macete.back, /^Macete:/, 'verso do macete sem prefixo repetido');
  const resumo = deck.find(c => c.id === 'a1#resumo1');
  assert.match(resumo.front, /^📌 Crase: o que você lembra\?$/, 'pista pelo conceito antes dos dois-pontos');

  // SRS (Leitner): progressão e queda
  const T = '2026-12-21';
  let s = V16.grade(null, 'good', T);
  assert.deepEqual([s.box, s.due, s.reps], [1, '2026-12-22', 1], 'novo+bom -> caixa1/amanhã');
  s = V16.grade(s, 'good', '2026-12-22');
  assert.deepEqual([s.box, s.due], [2, '2026-12-25'], 'bom de novo -> caixa2/+3d');
  s = V16.grade(s, 'easy', '2026-12-25');
  assert.deepEqual([s.box, s.due], [4, '2027-01-09'], 'fácil -> +2 caixas/+15d');
  s = V16.grade(s, 'hard', '2027-01-09');
  assert.deepEqual([s.box, s.due], [4, '2027-01-24'], 'difícil -> fica na caixa');
  s = V16.grade(s, 'again', '2027-01-24');
  assert.deepEqual([s.box, s.due, s.lapses], [0, '2027-01-24', 1], 'errei -> caixa0/hoje');
  let top = { box: 6, due: T, reps: 9, lapses: 0 };
  assert.equal(V16.grade(top, 'easy', T).box, 6, 'teto na última caixa (60d)');
  assert.equal(V16.intervalLabel(null, 'again', T), 'hoje de novo');
  assert.equal(V16.intervalLabel(null, 'good', T), 'amanhã');

  // Fila: vencido primeiro; novo de aula concluída antes do não lido;
  // peso do concurso desempata; filtros e limite respeitados.
  const cardsStore = {
    'a2#resumo0': { box: 1, due: '2026-12-20', reps: 1, lapses: 2 }, // vencido ontem
    'a1#autor0': { box: 5, due: '2027-02-01', reps: 5, lapses: 0 }   // futuro: fora
  };
  const q = V16.buildQueue(deck, cardsStore, {
    today: T, limit: 4,
    statusOf: id => (id === 'a1' ? 'done' : 'unread'),
    weights: new Map([['Português', 3]])
  });
  assert.equal(q.queue[0].id, 'a2#resumo0', 'vencido abre a sessão');
  assert.ok(!q.queue.some(c => c.id === 'a1#autor0'), 'cartão futuro não entra');
  assert.equal(q.dueTotal, 1); assert.equal(q.freshTotal, 4); assert.equal(q.queue.length, 4);
  assert.ok(q.queue.slice(1).every(c => c.lessonId === 'a1'), 'novos só da aula concluída (a2 já vencido)');
  const qFilter = V16.buildQueue(deck, {}, { today: T, limit: 2, kind: 'pegadinha' });
  assert.equal(JSON.stringify(qFilter.queue.map(c => c.kind)), '["pegadinha"]', 'filtro por tipo');
  const qTarget = V16.buildQueue(deck, {}, {
    today: T, limit: 10, onlyTarget: true, weights: new Map([['Direito Penal', 3]])
  });
  assert.ok(qTarget.queue.length && qTarget.queue.every(c => c.subject === 'Direito Penal'),
    'filtro meu-concurso');
  const stats = V16.deckStats(deck, cardsStore, T);
  assert.equal(JSON.stringify(stats), JSON.stringify({ total: 6, due: 1, fresh: 4, learning: 1, mastered: 1 }), 'stats do baralho');
  assert.deepEqual(Object.keys(ctx.__store), [], 'carga não escreve em localStorage nenhum');
  console.log('✓ lógica sintética (baralho, SRS, fila, filtros, stats)');
}

// ---------- 2) baralho real (V5–V8 + V12 + V13 + V14 [+ V15 se houver]) ----------
const candidates = [process.env.GG_MAIN_DIR, '.', '..',
  path.join(here, '..', '..', 'game-guess-round-20261221b', 'main')].filter(Boolean);
const mainDir = candidates.find(d => fs.existsSync(path.join(d, 'academy-lessons-v12.js')));
if (!mainDir) {
  console.log('! arquivos reais não encontrados — pulando baralho real (defina GG_MAIN_DIR)');
} else {
  const ctx = makeCtx();
  for (const f of ['academy-v5-content.js', 'academy-v6-focus-content.js', 'academy-v7-content.js',
    'academy-v8-content.js', 'academy-lessons-v12.js', 'academy-lessons-v13.js', 'academy-lessons-v14.js']) {
    run(ctx, path.join(mainDir, f));
  }
  const v15 = [path.join(mainDir, 'academy-lessons-v15.js'),
    path.join(here, '..', '..', 'game-guess-round-20261221b', 'frente-aulas', 'academy-lessons-v15.js')]
    .find(p => fs.existsSync(p));
  if (v15) run(ctx, v15);
  run(ctx, path.join(here, 'academy-flashcards-v16.js'));
  const V16 = ctx.GameGuessAcademyFlashcardsV16;
  const lessons = ctx.GameGuessAcademyLessonsV12.all();
  const deck = V16.buildDeck(lessons);
  const kinds = deck.reduce((a, c) => ((a[c.kind] = (a[c.kind] || 0) + 1), a), {});
  const perLesson = deck.reduce((a, c) => ((a[c.lessonId] = (a[c.lessonId] || 0) + 1), a), {});
  assert.equal(new Set(deck.map(c => c.id)).size, deck.length, 'ids reais únicos');
  assert.ok(deck.every(c => c.front.length >= 5 && c.back.length >= 8), 'frente/verso não vazios');
  assert.equal(Object.keys(perLesson).length, lessons.length, 'toda aula gera ao menos 1 cartão');
  assert.ok(Math.max(...Object.values(perLesson)) <= 9, 'teto por aula (2 autorais+5 resumo+1 macete+1 pegadinha)');
  assert.ok(kinds.macete >= 100, 'macetes (resumo+seções): ' + kinds.macete);
  assert.ok(kinds.autor >= 200, 'cartões autorais aproveitados: ' + kinds.autor);
  assert.ok(kinds.pegadinha >= 150, 'pegadinhas: ' + kinds.pegadinha);
  const q = V16.buildQueue(deck, {}, { today: '2026-12-21', limit: 20, statusOf: () => 'unread' });
  assert.equal(q.queue.length, 20, 'sessão padrão de 20');
  assert.equal(q.freshTotal, deck.length, 'sem progresso, tudo é novo');
  console.log(`✓ baralho real: ${lessons.length} aulas -> ${deck.length} cartões ` +
    JSON.stringify(kinds) + (v15 ? ' (com V15)' : ' (sem V15)'));
}

// ---------- 3) smoke de interface com DOM mínimo ----------
{
  const ctx = makeCtx();
  const els = {};
  const mkEl = id => (els[id] = els[id] || {
    id, innerHTML: '', dataset: {}, style: {}, value: '', checked: false,
    classList: { add() {}, toggle() {}, remove() {} },
    _click: null, addEventListener(ev, fn) { if (ev === 'click') this._click = fn; },
    scrollIntoView() {}, querySelectorAll() { return gradeBtns; }
  });
  const gradeBtns = ['again', 'hard', 'good', 'easy'].map(g => {
    const b = mkEl('grade-' + g); b.dataset = { gga16Grade: g }; return b;
  });
  ctx.document.getElementById = id => mkEl(id);
  ctx.document.querySelector = () => null; // sem nav: mount vira no-op
  ctx.GameGuessAcademyLessonsV12 = { all: () => ([
    { id: 'a1', subject: 'Português', title: 'Crase', topic: 'Crase', pedOrder: 1,
      cards: [['Quando há crase?', 'Antes de palavra feminina definida.']],
      summary: ['Crase: fusão de preposição a + artigo a.'],
      trap: 'Pegadinha: crase antes de verbo no infinitivo não existe.' }
  ]) };
  run(ctx, path.join(here, 'academy-flashcards-v16.js'));
  const V16 = ctx.GameGuessAcademyFlashcardsV16;
  V16.render();
  assert.match(els.gga3Content.innerHTML, /Flashcards/, 'home renderiza');
  assert.match(els.gga3Content.innerHTML, /Começar — 3 cartões/, 'prévia da sessão');
  els.gga16Start._click(); // inicia sessão
  assert.match(els.gga3Content.innerHTML, /Cartão 1 de 3/, 'primeiro cartão');
  assert.doesNotMatch(els.gga3Content.innerHTML, /gga16-grades/, 'sem nota antes de virar');
  els.gga16Card._click(); // vira
  assert.match(els.gga3Content.innerHTML, /gga16-grades/, 'notas após virar');
  gradeBtns[0]._click(); // Errei -> reentra no fim (3+1)
  assert.match(els.gga3Content.innerHTML, /Cartão 2 de 4/, 'errei reenfileira na sessão');
  for (let i = 0; i < 3; i++) { els.gga16Card._click(); gradeBtns[2]._click(); } // Bom x3
  assert.match(els.gga3Content.innerHTML, /Sessão|Nova sessão/, 'tela de fim da sessão');
  const saved = JSON.parse(ctx.__store.ggAcademyFlashcardsV16);
  assert.equal(Object.keys(saved.cards).length, 3, 'progresso salvo por cartão');
  assert.equal(saved.stats.answered, 4, '4 respostas registradas');
  assert.equal(saved.stats.streak, 1, 'sequência do dia iniciada');
  assert.deepEqual(Object.keys(ctx.__store), ['ggAcademyFlashcardsV16'],
    'só escreve na própria chave');
  console.log('✓ smoke de interface (home -> sessão -> virar -> nota -> fim)');
}
console.log('OK final — academy-flashcards-v16');
