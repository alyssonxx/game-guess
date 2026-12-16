const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync('termo-core.js', 'utf8'), context);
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
assert.equal(outOfOrder.cursor, 0, 'após digitação fora de ordem, próxima casa vazia deve ser selecionada');
assert.deepEqual(Array.from(core.evaluate('termo','termo')), ['correct','correct','correct','correct','correct'], 'palavra idêntica deve marcar todas as letras como corretas');
assert.deepEqual(Array.from(core.evaluate('arara','carro')), ['present','present','absent','correct','absent']);
assert.ok(core.isValid('TERMO'));
const app = fs.readFileSync('termo.js','utf8');
assert.ok(app.includes('TERMO_CORE?.placeLetter?.(state.cells,state.cursor,l)'), 'UI deve usar o helper testado para posicionar letras');
assert.ok(app.includes('TERMO_CORE?.backspace?.(state.cells,state.cursor)'), 'UI deve usar o helper testado para apagar letras');
console.log('Termo V38: posicionamento, linha cheia, backspace, letras repetidas e marcação correta aprovados.');
