'use strict';
// Validação da V15 (aprofundamento das 51 aulas rasas restantes) com os
// arquivos reais da main: node tests/academy-lessons-v15.cjs
// (também roda a partir da pasta de trabalho da rodada, com os arquivos da
// main em ../main/ e a V15 ao lado deste teste.)
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const read = f => {
  const candidates = [f, path.join(__dirname, f), path.join(__dirname, '..', f),
    path.join(__dirname, '..', 'main', f)];
  const found = candidates.find(p => fs.existsSync(p));
  assert.ok(found, 'arquivo encontrado: ' + f);
  return fs.readFileSync(found, 'utf8');
};

const ctx = { console, setTimeout, clearTimeout };
ctx.window = ctx;
ctx.globalThis = ctx;
ctx.CustomEvent = class { constructor(type, opts) { this.type = type; this.detail = opts && opts.detail; } };
ctx.document = {
  addEventListener() {}, dispatchEvent() {},
  getElementById() { return null; },
  createElement() { return { style: {}, classList: { add() {}, toggle() {} }, addEventListener() {}, setAttribute() {} }; },
  body: { appendChild() {} },
  querySelector() { return null; }, querySelectorAll() { return []; },
  documentElement: {}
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
  'academy-v8-content.js', 'academy-lessons-v12.js', 'academy-lessons-v13.js',
  'academy-lessons-v14.js']) {
  vm.runInContext(read(f), ctx, { filename: f });
}

const V12 = ctx.GameGuessAcademyLessonsV12;
const V13 = ctx.GameGuessAcademyLessonsV13;
const V14 = ctx.GameGuessAcademyLessonsV14;
assert.ok(V12 && V13 && V14, 'V12, V13 e V14 carregadas');
const wordsOf = l => [l.goal || '', l.example || '', l.trap || '', ...(l.summary || []),
  ...(l.sections || []).map(s => typeof s === 'string' ? s : ((s.title || '') + ' ' + (s.body || '')))]
  .join(' ').split(/\s+/).filter(Boolean).length;
const before = V12.all();
const snap = new Map(before.map(l => [l.id, {
  words: wordsOf(l), sections: (l.sections || []).length,
  summary: (l.summary || []).length, pedOrder: l.pedOrder,
  prereqs: JSON.stringify(l.prereqs || []), sources: JSON.stringify(l.sources || null),
  subject: l.subject
}]));
const trailsBefore = new Map([...V13.trails()].map(([s, ls]) => [s, ls.map(l => l.id)]));
const progressBefore = store.ggAcademyLessonsV13;
// Rasas restantes = não aprofundadas pela V14 e abaixo do patamar da V14.
const shallowBefore = before
  .filter(l => !V14.deepenedIds.includes(l.id) && wordsOf(l) < 360)
  .map(l => l.id);

vm.runInContext(read('academy-lessons-v15.js'), ctx, { filename: 'academy-lessons-v15.js' });
const V15 = ctx.GameGuessAcademyLessonsV15;
assert.ok(V15, 'V15 exposta');
assert.equal(V15.deepenedIds.length, 51, '51 aulas aprofundadas');
assert.deepEqual(new Set(V15.deepenedIds), new Set(shallowBefore),
  'V15 aprofunda exatamente as rasas restantes (sem repetir V14 nem esquecer nenhuma)');

// ids únicos, contagem preservada e nenhuma aula perdeu conteúdo
const after = V12.all();
assert.equal(after.length, before.length, 'contagem de aulas preservada (' + after.length + ')');
assert.equal(new Set(after.map(l => l.id)).size, after.length, 'ids únicos');
const byId = new Map(after.map(l => [l.id, l]));
after.forEach(l => {
  assert.ok(wordsOf(l) >= snap.get(l.id).words, l.id + ' não perdeu conteúdo');
  assert.equal(JSON.stringify(l.sources || null), snap.get(l.id).sources,
    l.id + ' fontes inalteradas (nenhuma fonte inventada)');
});

// ordem/pré-requisitos da V14 intactos (V15 não reordena trilhas)
assert.deepEqual(V15.order, V14.order, 'ORDER exposta é a da V14');
const orderedIds = Object.values(V15.order).flat();
assert.equal(orderedIds.length, after.length, 'ORDER cobre todas as aulas');
after.forEach(l => {
  assert.equal(l.pedOrder, snap.get(l.id).pedOrder, l.id + ' pedOrder inalterado');
  assert.equal(JSON.stringify(l.prereqs || []), snap.get(l.id).prereqs, l.id + ' prereqs inalterados');
  assert.deepEqual(V15.prereqsOf(l.id), l.prereqs || [], l.id + ' prereqsOf confere');
});
const trailsAfter = V13.trails();
trailsBefore.forEach((ids, subject) => {
  assert.deepEqual(trailsAfter.get(subject).map(l => l.id), ids, 'trilha inalterada: ' + subject);
});

// aprofundamento: +2 seções, +2 resumos, palavras e minutos realistas
V15.deepenedIds.forEach(id => {
  const l = byId.get(id);
  const s = snap.get(id);
  assert.ok(s.words < 360, id + ' era rasa antes (' + s.words + ' palavras)');
  assert.equal(l.sections.length, s.sections + 2, id + ' ganhou exatamente 2 seções');
  assert.equal(l.summary.length, s.summary + 2, id + ' ganhou 2 itens de resumo');
  assert.ok(wordsOf(l) >= s.words + 220, id + ' ganhou 220+ palavras (' + s.words + ' -> ' + wordsOf(l) + ')');
  assert.ok(wordsOf(l) >= 360, id + ' saiu do raso: ' + wordsOf(l) + ' palavras');
  assert.ok(l.minutes >= 10 && l.minutes <= 16, id + ' minutos realistas: ' + l.minutes);
  l.sections.slice(-2).forEach(sec => {
    assert.ok(sec.title && sec.title.startsWith('Aprofundamento'), id + ' seção nova titulada');
    assert.ok(sec.body && sec.body.split(/\s+/).length >= 80, id + ' seção nova substantiva');
  });
});
// nenhuma aula rasa restou no acervo inteiro
after.forEach(l => assert.ok(wordsOf(l) >= 360, l.id + ' não ficou rasa: ' + wordsOf(l)));

// progresso salvo intacto e status preservado na V13
assert.equal(store.ggAcademyLessonsV13, progressBefore, 'localStorage da V13 intocado pela V15');
assert.equal(V13.statusOf('pt-texto'), 'done', 'aula concluída continua concluída');

// idempotência: carregar de novo não duplica seções nem resumos
const sample = byId.get(V15.deepenedIds[0]);
const sectionsCount = sample.sections.length;
const summaryCount = sample.summary.length;
vm.runInContext(read('academy-lessons-v15.js'), ctx, { filename: 'academy-lessons-v15.js' });
assert.equal(sample.sections.length, sectionsCount, 'segunda carga não duplica seções');
assert.equal(sample.summary.length, summaryCount, 'segunda carga não duplica resumos');

const bySubject = {};
V15.deepenedIds.forEach(id => { const s = byId.get(id).subject; bySubject[s] = (bySubject[s] || 0) + 1; });
console.log('OK V15:', after.length, 'aulas,', V15.deepenedIds.length, 'aprofundadas,',
  'nenhuma rasa restante, ordem/progresso preservados');
console.log('Por matéria:', JSON.stringify(bySubject));
