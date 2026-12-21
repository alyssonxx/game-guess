// Teste local da V18 (node academy-adaptive-v18.test.cjs). Sem DOM: exercita
// o núcleo puro exportado em _test. No repo, vai para tests/ como os demais.
const assert = require('node:assert');
const api = require('../academy-adaptive-v18.js');
const { analyze, buildSession, calibration, collectBackup, validateBackup, applyBackup } = api._test;

// RNG determinístico
let seed = 42;
const rng = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };

const target = { id: 'pmpe27', orgao: 'PMPE', cargo: 'Soldado', banca: 'Instituto AOCP',
  materias: [['Português', 3], ['História de Pernambuco', 2], ['Informática', 2], ['Direito Constitucional', 2]] };
const pool = [];
const subjects = [['Português', 'Crase'], ['Português', 'Concordância'], ['Informática', 'Redes'],
  ['Direito Constitucional', 'Direitos fundamentais'], ['História de Pernambuco', 'Colonização']];
subjects.forEach(([subject, topic], si) => {
  for (let i = 0; i < 30; i++) pool.push({ id: `q${si}-${i}`, subject, topic,
    banca: i % 2 ? 'Instituto AOCP' : 'FGV', ano: 2020 + (i % 6),
    question: `Questão ${si}-${i}?`, options: ['a', 'b', 'c', 'd', 'e'], answer: i % 5, explanation: 'porque sim' });
});

// histórico: Crase fraca (2/10), Redes forte (9/10), resto médio
const now = Date.now();
const answers = [];
const push = (subject, topic, n, hits) => {
  for (let i = 0; i < n; i++) answers.push({ qid: `old-${subject}-${topic}-${i}`, subject, topic,
    correct: i < hits, at: now - i * 864e5 });
};
push('Português', 'Crase', 10, 2); push('Informática', 'Redes', 10, 9);
push('Direito Constitucional', 'Direitos fundamentais', 10, 6);

const diag = analyze(answers, target.materias, now);
assert.strictEqual(diag.topics[0].topic, 'Crase', 'assunto mais fraco deve liderar');
assert.ok(diag.topics[0].priority > diag.topics[diag.topics.length - 1].priority);
console.log('diagnóstico ok:', diag.topics.map(t => `${t.topic} est=${t.est}% pri=${t.priority}`).join(' | '));

// sessão adaptativa de 20 com 3 erros vencidos
const errors = { 'q0-1': { qid: 'q0-1', mastered: false, misses: 2, dueAt: now - 1000 },
  'q2-3': { qid: 'q2-3', mastered: false, misses: 1, dueAt: now - 1000 },
  'q9-9': { qid: 'q9-9', mastered: false, misses: 5, dueAt: now - 1000 } }; // fora do pool: ignorado
const s = buildSession(pool, answers, errors, target, 20, { rng, now });
assert.strictEqual(s.length, 20);
assert.strictEqual(new Set(s.map(x => x.q.id)).size, 20, 'sem questão repetida');
const byBucket = b => s.filter(x => x.bucket === b);
assert.ok(byBucket('fraco').length >= 6, 'balde fraco presente: ' + byBucket('fraco').length);
assert.ok(byBucket('fraco').some(x => x.q.topic === 'Crase'), 'fraco mira no assunto fraco');
assert.strictEqual(byBucket('erro').length, 2, 'erros vencidos do pool entram');
assert.ok(s[0].bucket !== s[1].bucket, 'intercalado, não em bloco');
console.log('sessão ok:', Object.fromEntries(['fraco','erro','manter','banca'].map(b => [b, byBucket(b).length])));

// cold start: diagnóstico distribuído, sem histórico
const cold = buildSession(pool, [], {}, target, 20, { rng, now });
assert.strictEqual(cold.length, 20);
assert.ok(cold.every(x => x.bucket === 'diag'));
assert.ok(new Set(cold.map(x => x.q.subject)).size >= 3, 'diagnóstico cobre matérias do alvo');
console.log('cold start ok:', [...new Set(cold.map(x => x.q.subject))].join(', '));

// foco num assunto + questão nova preferida (id já respondido não entra primeiro)
const seenAnswers = pool.filter(q => q.topic === 'Crase').slice(0, 28)
  .map(q => ({ qid: q.id, subject: q.subject, topic: q.topic, correct: false, at: now }));
const focus = buildSession(pool, seenAnswers, {}, target, 10,
  { rng, now, focusTopic: { subject: 'Português', topic: 'Crase' } });
assert.strictEqual(focus.length, 10);
assert.ok(focus.slice(0, 2).every(x => !seenAnswers.some(a => a.qid === x.q.id)),
  'questões novas do assunto vêm primeiro');
console.log('foco ok:', focus.map(x => x.q.id).join(','));

// calibração
const cal = calibration([
  { confidence: 'seguro', correct: true }, { confidence: 'seguro', correct: false, reason: 'desatencao' },
  { confidence: 'chutei', correct: false, reason: 'conteudo' }, { confidence: 'chutei', correct: true }]);
assert.strictEqual(cal.byConf.find(x => x.id === 'seguro').pct, 50);
assert.strictEqual(cal.byReason[0].n, 1);
console.log('calibração ok');

// backup: só chaves ggAcademy*, validação e restauração
const fake = { _d: { ggAcademyProgressV14: '{"a":1}', ggAcademyStudyV11: '{}', outraCoisa: 'x' },
  get length() { return Object.keys(this._d).length; },
  key(i) { return Object.keys(this._d)[i]; },
  getItem(k) { return this._d[k] ?? null; }, setItem(k, v) { this._d[k] = v; } };
const bk = collectBackup(fake);
assert.deepStrictEqual(Object.keys(bk.data).sort(), ['ggAcademyProgressV14', 'ggAcademyStudyV11']);
assert.strictEqual(validateBackup(bk).ok, true);
assert.strictEqual(validateBackup({ app: 'x', data: {} }).ok, false);
assert.strictEqual(validateBackup({ app: 'game-guess-academia', data: { evil: '1' } }).ok, false);
const dest = { _d: {}, get length() { return 0; }, key: () => null,
  getItem: () => null, setItem(k, v) { this._d[k] = v; } };
assert.strictEqual(applyBackup(dest, bk).ok, true);
assert.strictEqual(dest._d.ggAcademyProgressV14, '{"a":1}');
console.log('backup ok');

console.log('\nTODOS OS TESTES PASSARAM');
