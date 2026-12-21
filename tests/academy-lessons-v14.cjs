'use strict';
// Validação da V14 (aprofundamento + ordem pedagógica) com os arquivos reais
// da main: node tests/academy-lessons-v14.cjs
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const read = p => fs.readFileSync(p, 'utf8');

const ctx = { console, setTimeout, clearTimeout };
ctx.window = ctx;
ctx.globalThis = ctx;
ctx.CustomEvent = class { constructor(type, opts) { this.type = type; this.detail = opts && opts.detail; } };
ctx.document = {
  addEventListener() {}, dispatchEvent() {},
  getElementById() { return null; },
  createElement() { return { style: {}, classList: { add() {}, toggle() {} }, addEventListener() {}, setAttribute() {} }; },
  body: { appendChild() {} },
  querySelector() { return null; }, querySelectorAll() { return []; }
};
const store = { ggAcademyLessonsV13: JSON.stringify({ v: 1, lessons: { 'pt-texto': { status: 'done', completedAt: '2026-12-20T12:00:00.000Z', reviewStage: 0 } } }) };
ctx.localStorage = {
  getItem: k => (k in store ? store[k] : null),
  setItem: (k, v) => { store[k] = String(v); },
  removeItem: k => { delete store[k]; }
};
ctx.MutationObserver = class { observe() {} disconnect() {} };
ctx.navigator = {};
ctx.location = { href: 'http://localhost/' };
vm.createContext(ctx);

for (const f of ['academy-v5-content.js', 'academy-v6-focus-content.js', 'academy-v7-content.js',
  'academy-v8-content.js', 'academy-lessons-v12.js', 'academy-lessons-v13.js']) {
  vm.runInContext(read(f), ctx, { filename: f });
}

const V12 = ctx.GameGuessAcademyLessonsV12;
const V13 = ctx.GameGuessAcademyLessonsV13;
assert.ok(V12 && V13, 'V12 e V13 carregadas');
const before = V12.all();
const wordsOf = l => [l.goal || '', l.example || '', l.trap || '', ...(l.summary || []),
  ...(l.sections || []).map(s => typeof s === 'string' ? s : ((s.title || '') + ' ' + (s.body || '')))]
  .join(' ').split(/\s+/).filter(Boolean).length;
const wordsBefore = new Map(before.map(l => [l.id, wordsOf(l)]));
const progressBefore = store.ggAcademyLessonsV13;

vm.runInContext(read('academy-lessons-v14.js'), ctx, { filename: 'academy-lessons-v14.js' });
const V14 = ctx.GameGuessAcademyLessonsV14;
assert.ok(V14, 'V14 exposta');
assert.equal(V14.deepenedIds.length, 55, '55 aulas aprofundadas');

// ids únicos e contagem preservada
const after = V12.all();
assert.equal(after.length, before.length, 'contagem de aulas preservada (' + after.length + ')');
assert.equal(new Set(after.map(l => l.id)).size, after.length, 'ids únicos');

// ordem: mapa cobre todas as aulas, sem id repetido nem desconhecido
const orderedIds = Object.values(V14.order).flat();
assert.equal(orderedIds.length, after.length, 'ORDER cobre todas as aulas');
assert.equal(new Set(orderedIds).size, orderedIds.length, 'ORDER sem duplicados');
const byId = new Map(after.map(l => [l.id, l]));
orderedIds.forEach(id => assert.ok(byId.has(id), 'id do ORDER existe: ' + id));
Object.entries(V14.order).forEach(([subject, ids]) => {
  ids.forEach((id, i) => {
    const l = byId.get(id);
    assert.equal(l.subject, subject, id + ' está na matéria certa');
    assert.equal(l.pedOrder, i + 1, id + ' pedOrder sequencial');
    if (i > 0) assert.ok(l.prereqs.includes(ids[i - 1]), id + ' tem o anterior como pré-requisito');
  });
});

// pré-requisitos existem e não formam ciclo
after.forEach(l => (l.prereqs || []).forEach(p => assert.ok(byId.has(p), l.id + ' pré-requisito existe: ' + p)));
const state = new Map();
const visit = id => {
  assert.notEqual(state.get(id), 1, 'ciclo de pré-requisitos em ' + id);
  if (state.get(id) === 2) return;
  state.set(id, 1);
  (byId.get(id).prereqs || []).forEach(visit);
  state.set(id, 2);
};
after.forEach(l => visit(l.id));

// trilhas da V13 seguem a ordem pedagógica
const trails = V13.trails();
Object.entries(V14.order).forEach(([subject, ids]) => {
  assert.deepEqual(trails.get(subject).map(l => l.id), ids, 'trilha V13 ordenada: ' + subject);
});
assert.equal(V13.nextLessonForSubject('Direito Penal').id, 'academy-v8-lesson-05',
  'Aula do dia de Penal começa pelos fundamentos');
assert.equal(V13.lessonOfDay('Português').id, 'v7-pt-interpretacao',
  'Aula do dia de Português avança na trilha respeitando a concluída (pt-texto)');

// aprofundamento: cada aula ganhou seções, resumo e palavras; nenhuma perdeu conteúdo
V14.deepenedIds.forEach(id => {
  const l = byId.get(id);
  assert.ok(l.sections.length >= 5, id + ' tem 5+ seções (' + l.sections.length + ')');
  assert.ok(wordsOf(l) >= wordsBefore.get(id) + 220, id + ' ganhou 220+ palavras (' + wordsBefore.get(id) + ' -> ' + wordsOf(l) + ')');
  assert.ok(wordsOf(l) >= 360, id + ' saiu do raso: ' + wordsOf(l) + ' palavras');
  assert.ok(l.summary.length >= 5, id + ' resumo ampliado');
  assert.ok(l.minutes >= 10 && l.minutes <= 16, id + ' minutos realistas: ' + l.minutes);
});
after.forEach(l => assert.ok(wordsOf(l) >= wordsBefore.get(l.id), l.id + ' não perdeu conteúdo'));

// progresso salvo intacto e status preservado na V13
assert.equal(store.ggAcademyLessonsV13, progressBefore, 'localStorage da V13 intocado pela V14');
assert.equal(V13.statusOf('pt-texto'), 'done', 'aula concluída continua concluída após reordenar');

// idempotência: carregar de novo não duplica seções
const sectionsCount = byId.get('pt-texto').sections.length;
vm.runInContext(read('academy-lessons-v14.js'), ctx, { filename: 'academy-lessons-v14.js' });
assert.equal(byId.get('pt-texto').sections.length, sectionsCount, 'segunda carga não duplica seções');

console.log('OK V14:', after.length, 'aulas,', V14.deepenedIds.length, 'aprofundadas,',
  Object.keys(V14.order).length, 'trilhas ordenadas, progresso preservado');
