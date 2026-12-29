const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
// Na frente de trabalho o dicionário fica em ../main; no repo, ao lado do teste.
const readFirst = (...names) => {
  for (const name of names) { try { return fs.readFileSync(name, 'utf8'); } catch {} }
  throw new Error(`arquivo não encontrado: ${names.join(', ')}`);
};
const here = name => path.join(__dirname, name);
const context = { window: {} };
vm.runInNewContext(readFirst(here('../termo-dictionary.js'), here('termo-dictionary.js'), here('../main/termo-dictionary.js')), context);
vm.runInNewContext(readFirst(here('../termo-core.js'), here('termo-core.js'), here('../main/termo-core.js')), context);
const core = context.window.GameGuessTermoCore;
assert.ok(core, 'núcleo do Termo deve inicializar');
let cells = ['', '', '', '', ''], cursor = 0;
for (const letter of 'TERMO') {
  const result = core.placeLetter(cells, cursor, letter);
  cells = result.cells; cursor = result.cursor;
}
assert.deepEqual(Array.from(cells), ['T','E','R','M','O'], 'as cinco letras devem ocupar uma casa cada');
assert.equal(cursor, -1, 'cursor deve indicar linha cheia, sem voltar a sobrescrever a última letra');
const unchanged = core.placeLetter(cells, cursor, 'X');
assert.deepEqual(Array.from(unchanged.cells), ['T','E','R','M','O'], 'tecla extra não pode sobrescrever a última letra');
let erased = core.backspace(cells, cursor);
assert.deepEqual(Array.from(erased.cells), ['T','E','R','M',''], 'backspace com linha cheia apaga a última casa');
assert.equal(erased.cursor, 4);
let outOfOrder = core.placeLetter(['','','','',''], 3, 'A');
assert.deepEqual(Array.from(outOfOrder.cells), ['','','','A','']);
assert.equal(outOfOrder.cursor, 4, 'após digitação fora de ordem, próxima casa vazia deve ser selecionada');
assert.deepEqual(Array.from(core.evaluate('termo','termo')), ['correct','correct','correct','correct','correct'], 'palavra idêntica deve marcar todas as letras como corretas');
assert.deepEqual(Array.from(core.evaluate('arara','carro')), ['present','present','absent','correct','absent']);
assert.ok(core.isValid('TERMO'));
assert.ok(core.guessWordCount() >= 6000, 'the offline guess dictionary must contain thousands of five-letter words');
assert.ok(core.isValid('AMIGO'), 'common five-letter words outside the solution list are valid guesses');
assert.ok(core.isValid('FESTA'), 'valid guesses are resolved locally without depending on the API');
assert.ok(core.isValid('CHAVE'), 'frequent vocabulary is accepted by the local dictionary');
assert.ok(!core.isValid('AAAAA'), 'nonwords remain rejected');
assert.deepEqual(Array.from(core.evaluate('amigo','festa')), ['present','absent','absent','absent','absent'], 'a shared letter in another position must be yellow');
assert.deepEqual(Array.from(core.evaluate('termo','termo')), ['correct','correct','correct','correct','correct'], 'the exact answer must be fully correct');
const app = readFirst(here('../termo.js'), here('termo.js'), here('../main/termo.js'));
assert.ok(app.includes('TERMO_CORE?.isValid?.(word)'), 'UI checks the expanded local guess dictionary before using the API fallback');
assert.ok(app.includes('statuses=evaluate(state.guesses[r],target)'), 'submitted guesses render position-aware green/yellow/gray feedback');
assert.ok(app.includes('TERMO_CORE?.placeLetter?.(state.cells,state.cursor,l)'), 'UI deve usar o helper testado para posicionar letras');
assert.ok(app.includes('TERMO_CORE?.backspace?.(state.cells,state.cursor)'), 'UI deve usar o helper testado para apagar letras');
const html=readFirst(here('../index.html'), here('index.html'), here('../main/index.html'));
assert.ok(html.indexOf('/termo-dictionary.js?v=1.0.0')<html.indexOf('/termo-core.js?v=38.0.0'), 'dictionary must load before the Termo core');
assert.ok(html.indexOf('/termo-core.js?v=38.0.0')<html.indexOf('/termo.js?v=38.0.0'), 'Termo core must load before the game UI');
console.log('Termo V39: 6k+ local guesses, feedback colors, win path, keyboard and script order passed.');
