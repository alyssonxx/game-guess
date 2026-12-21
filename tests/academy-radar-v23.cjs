// Teste local da V23 (node tests/academy-radar-v23.cjs). Sem DOM: exercita
// o núcleo puro exportado em _test, com mapas no formato da V22 (buildMap).
const assert = require('node:assert');
const api = require('../academy-radar-v23.js');
const { effortForRow, verdictFor, entryFor, withHours, rankEntries,
  synergy, headline } = api._test;

const NOW = new Date('2026-12-21T12:00:00');

// --- esforço por matéria: 4 aulas restantes (1h) + 30 questões (2h) = 3h
const row = { name: 'Português', weight: 3, coverage: 0.5, coveragePct: 50,
  lessonsTotal: 10, lessonsDone: 6, poolTotal: 200, questionGoal: 50,
  answeredDistinct: 20, attempts: 25, hits: 15, openErrors: 2 };
const eff = effortForRow(row);
assert.strictEqual(eff.lessonsLeft, 4);
assert.strictEqual(eff.questionsLeft, 30);
assert.strictEqual(eff.hours, 3);
// sem questionGoal: meta = min(50, pool)
assert.strictEqual(effortForRow({ lessonsTotal: 0, lessonsDone: 0,
  poolTotal: 20, answeredDistinct: 20 }).questionsLeft, 0);
// matéria fechada não gera esforço negativo
assert.strictEqual(effortForRow({ lessonsTotal: 5, lessonsDone: 9,
  poolTotal: 10, questionGoal: 10, answeredDistinct: 30 }).hours, 0);
console.log('esforço ok');

// --- vereditos
assert.strictEqual(verdictFor(10, null, null).id, 'sem-data');
assert.strictEqual(verdictFor(10, 100, 0).id, 'passou');
assert.strictEqual(verdictFor(0.2, 10, 30).id, 'fechado');
assert.strictEqual(verdictFor(30, 100, 60).id, 'folgado');
assert.strictEqual(verdictFor(90, 100, 60).id, 'viavel');
assert.strictEqual(verdictFor(130, 100, 60).id, 'apertado');
assert.strictEqual(verdictFor(200, 100, 60).id, 'inviavel');
console.log('vereditos ok');

// --- entrada completa: prova em 60 dias, 2h/dia, 6x/semana
const mkMap = (overallPct, rows) => ({ overallPct, rows,
  attack: [...rows].sort((a, b) => b.weight * (1 - b.coverage) -
    a.weight * (1 - a.coverage)),
  totals: { lessonsDone: rows.reduce((a, r) => a + r.lessonsDone, 0),
    lessonsTotal: rows.reduce((a, r) => a + r.lessonsTotal, 0),
    attempts: 25, hits: 15, openErrors: 2 } });
const pmpe = { id: 'pmpe27', orgao: 'PMPE', cargo: 'Soldado',
  banca: 'Instituto AOCP', prova: '2027-02-19',
  materias: [['Português', 3], ['Informática', 2]] };
const info = { name: 'Informática', weight: 2, coverage: 0.9, coveragePct: 90,
  lessonsTotal: 8, lessonsDone: 8, poolTotal: 100, questionGoal: 50,
  answeredDistinct: 50 };
const e1 = entryFor(pmpe, mkMap(66, [row, info]),
  { now: NOW, hoursPerDay: 2, daysPerWeek: 6 });
assert.strictEqual(e1.daysLeft, 60);
assert.strictEqual(e1.effortHours, 13.6); // peso 5 x 8h x (1-0,66)
assert.strictEqual(e1.availableHours, 102); // round(60*6/7)=51 dias × 2h
assert.strictEqual(e1.verdict.id, 'folgado');
assert.strictEqual(e1.neededPerDay, 0.3);
assert.strictEqual(e1.attack[0].name, 'Português');
assert.strictEqual(e1.accuracyPct, 60);

// sem data: sem veredito de viabilidade, mas esforço calculado
const sespe = { id: 'sespe27', orgao: 'SES-PE', cargo: 'Analista', prova: '',
  materias: [['Português', 2]] };
const e2 = entryFor(sespe, mkMap(20, [{ ...row, weight: 2 }]),
  { now: NOW, hoursPerDay: 2, daysPerWeek: 6 });
assert.strictEqual(e2.daysLeft, null);
assert.strictEqual(e2.verdict.id, 'sem-data');
assert.strictEqual(e2.availableHours, null);

// data do usuário (examDate) sobrescreve a do concurso
const e2b = entryFor(sespe, mkMap(20, [row]),
  { now: NOW, hoursPerDay: 2, daysPerWeek: 6, examDate: '2027-03-01' });
assert.ok(e2b.daysLeft > 60 && e2b.verdict.id !== 'sem-data');
console.log('entradas ok:', e1.orgao, e1.verdict.id, '|', e2.orgao, e2.verdict.id);

// --- simulador: menos horas piora o veredito sem refazer o mapa
const pesado = entryFor(pmpe, mkMap(10, [{ ...row, lessonsTotal: 40,
  lessonsDone: 0, answeredDistinct: 0 }]),
  { now: NOW, hoursPerDay: 2, daysPerWeek: 6 });
assert.strictEqual(pesado.effortHours, 21.6); // peso 3 x 8h x (1-0,10)
const apertado = withHours({ ...pesado, effortHours: 150 }, 2, 6);
assert.strictEqual(apertado.verdict.id, 'apertado'); // 150/102 ≈ 1,47
const folgado = withHours({ ...pesado, effortHours: 150 }, 6, 6);
assert.strictEqual(folgado.verdict.id, 'folgado'); // 150/306 ≈ 0,49
console.log('simulador ok');

// --- ordenações
const entries = [e2, e1, { ...e1, id: 'x', orgao: 'X', coveragePct: 90,
  effortHours: 1, daysLeft: 10, verdict: verdictFor(1, 20, 10) }];
assert.strictEqual(rankEntries(entries, 'prontidao')[0].orgao, 'X');
assert.strictEqual(rankEntries(entries, 'prazo')[0].orgao, 'X');
assert.strictEqual(rankEntries(entries, 'prazo').at(-1).orgao, 'SES-PE',
  'sem data vai para o fim no critério prazo');
assert.strictEqual(rankEntries(entries, 'viabilidade').at(-1).orgao, 'SES-PE',
  'sem data vai para o fim no critério viabilidade');
assert.strictEqual(rankEntries(entries, 'modo-invalido')[0].orgao, 'X',
  'modo inválido cai para prontidão');
console.log('ordenação ok');

// --- matérias-coringa: Português em 2 concursos lidera; matéria única fora
const cor = synergy([e1, e2]);
assert.strictEqual(cor[0].name, 'Português');
assert.strictEqual(cor[0].count, 2);
assert.ok(!cor.some(s => s.name === 'Informática'),
  'matéria de um concurso só não é coringa');
assert.ok(cor[0].score > 0);
console.log('coringas ok:', cor.map(s => `${s.name} x${s.count}`).join(' | '));

// --- headline
const head = headline([e1, e2]);
assert.strictEqual(head.bestBet.orgao, 'PMPE');
assert.strictEqual(head.closest.orgao, 'PMPE');
assert.strictEqual(head.urgent.orgao, 'PMPE');
assert.strictEqual(headline([]), null);
console.log('headline ok');

console.log('academy-radar-v23: todos os testes passaram');
