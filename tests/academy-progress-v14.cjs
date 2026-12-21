// Testes lógicos da Academia V14 (desempenho, caderno de erros, simulado).
// Uso: node tests/academy-progress-v14.cjs
const fs = require('fs');
const vm = require('vm');
const assert = require('assert');

const storage = new Map();
const poolQuestions = [];
for (let i = 0; i < 80; i++) {
  poolQuestions.push({ id: 'ce-' + i, subject: i % 2 ? 'Direito Penal' : 'Português', topic: 'Tema ' + (i % 5),
    banca: 'Cebraspe', ano: 2024, question: 'Item C/E ' + i, options: ['Certo', 'Errado'], answer: i % 2, explanation: 'exp' });
}
for (let i = 0; i < 80; i++) {
  poolQuestions.push({ id: 'mc-' + i, subject: i % 2 ? 'Informática' : 'Português', topic: 'Tema ' + (i % 5),
    banca: 'Instituto AOCP', ano: 2023, question: 'Questão ' + i,
    options: ['a', 'b', 'c', 'd', 'e'], answer: 1, explanation: 'exp' });
}

const sandbox = {
  console, setInterval, clearInterval, confirm: () => true, alert: () => {},
  localStorage: {
    getItem: k => (storage.has(k) ? storage.get(k) : null),
    setItem: (k, v) => storage.set(k, String(v)),
    removeItem: k => storage.delete(k)
  },
  document: {
    documentElement: null,
    addEventListener: () => {},
    querySelector: () => null,
    querySelectorAll: () => [],
    getElementById: () => null
  },
  MutationObserver: class { observe() {} }
};
sandbox.window = sandbox;
sandbox.window.GameGuessAcademyQuestionsV9 = { pool: () => poolQuestions };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(__dirname + '/../academy-progress-v14.js', 'utf8'), sandbox);

const V14 = sandbox.window.GameGuessAcademyProgressV14;
assert.ok(V14, 'módulo exposto');
V14._test.reset();

// record: erro entra no caderno com revisão em 1 dia; acerto avança; 3 seguidos dominam
const q = poolQuestions.find(x => x.id === 'mc-0'); // answer 1
assert.strictEqual(V14.record(q, 0, 'questoes'), false);
let store = V14._test.getStore();
assert.strictEqual(store.answers.length, 1);
assert.strictEqual(store.errors['mc-0'].misses, 1);
assert.ok(Math.abs(store.errors['mc-0'].dueAt - (Date.now() + 864e5)) < 5000, 'revisão em 1 dia');
assert.strictEqual(V14.dueErrors().length, 0, 'ainda não venceu');
assert.strictEqual(V14.dueErrors(Date.now() + 2 * 864e5).length, 1, 'vence em 2 dias');
V14.record(q, 1, 'caderno-de-erros');
V14.record(q, 1, 'caderno-de-erros');
assert.strictEqual(V14._test.getStore().errors['mc-0'].mastered, false);
V14.record(q, 1, 'caderno-de-erros');
assert.strictEqual(V14._test.getStore().errors['mc-0'].mastered, true, '3 acertos seguidos dominam');
assert.strictEqual(V14.record(q, null, 'simulado'), null, 'em branco não registra');

// persistência compatível: relê do localStorage
const saved = JSON.parse(storage.get(V14._test.KEY));
assert.strictEqual(saved.answers.length, 4);

// desempenho por matéria/assunto/banca
const s = V14.summarize(V14._test.getStore().answers);
assert.strictEqual(s.total, 4);
assert.strictEqual(s.hits, 3);
assert.strictEqual(s.pct, 75);
assert.strictEqual(s.bySubject[0].name, 'Português');
assert.strictEqual(s.byBanca[0].name, 'Instituto AOCP');

// presets de banca
assert.strictEqual(V14.bancaPreset('Instituto AOCP').questions, 60);
assert.strictEqual(V14.bancaPreset('Cebraspe').format, 'certo-errado');
assert.strictEqual(V14.bancaPreset('FGV').questions, 80);
assert.strictEqual(V14.bancaPreset('IAUPE').questions, 50);
assert.strictEqual(V14.bancaPreset('a definir').questions, 50);

// montagem do simulado Cebraspe: só itens C/E, tamanho pedido
const examCE = V14._test.buildExam(
  { banca: 'Cebraspe', materias: [['Português', 3], ['Direito Penal', 3]] }, 40);
assert.strictEqual(examCE.queue.length, 40);
assert.strictEqual(examCE.formatCount, 40, 'todos C/E');
assert.ok(examCE.queue.every(x => x.options.length === 2));

// montagem AOCP: múltipla escolha, sem repetir questão
const examMC = V14._test.buildExam(
  { banca: 'Instituto AOCP', materias: [['Português', 3], ['Informática', 2]] }, 30);
assert.strictEqual(examMC.queue.length, 30);
assert.strictEqual(new Set(examMC.queue.map(x => x.id)).size, 30, 'sem repetição');
assert.strictEqual(examMC.formatCount, 30);

// correção com penalidade Cebraspe e resultado por matéria
const sim = { preset: V14.bancaPreset('Cebraspe'), queue: examCE.queue.slice(0, 10),
  answers: examCE.queue.slice(0, 10).map((x, i) => i < 6 ? x.answer : i < 9 ? 1 - x.answer : null) };
const r = V14._test.scoreExam(sim);
assert.strictEqual(r.hits, 6);
assert.strictEqual(r.wrong, 3);
assert.strictEqual(r.blank, 1);
assert.strictEqual(r.net, 3, 'líquida = acertos - erros');
assert.ok(r.bySubject.length >= 1 && r.bySubject.every(x => x.total > 0));

console.log('academy-progress-v14: todos os testes passaram');
