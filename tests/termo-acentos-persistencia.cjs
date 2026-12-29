// Acentos/cedilha + persistência da partida do Termo.
// Roda com `node tests__termo-acentos-persistencia.cjs` tanto na frente de
// trabalho (dicionário em ../main) quanto na raiz do repo (arquivos ao lado).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const here = name => path.join(__dirname, name);
const readFirst = (...names) => {
  for (const name of names) { try { return fs.readFileSync(name, 'utf8'); } catch {} }
  throw new Error(`arquivo não encontrado: ${names.join(', ')}`);
};
const dictionarySrc = readFirst(here('../termo-dictionary.js'), here('termo-dictionary.js'), here('../main/termo-dictionary.js'));
const coreSrc = readFirst(here('../termo-core.js'), here('termo-core.js'), here('../main/termo-core.js'));
const appSrc = readFirst(here('../termo.js'), here('termo.js'), here('../main/termo.js'));

function makeStorage() {
  const map = new Map();
  return {
    getItem: k => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: k => map.delete(k),
    _map: map
  };
}

function loadCore(storage) {
  const context = { window: {}, localStorage: storage };
  vm.runInNewContext(dictionarySrc, context);
  vm.runInNewContext(coreSrc, context);
  return context.window.GameGuessTermoCore;
}

// ---------- núcleo: acento/cedilha ----------
const core = loadCore(makeStorage());
for (const word of ['PRACA', 'PRAÇA', 'praça', 'OTIMO', 'ÓTIMO', 'ótimo', 'AVIAO', 'AVIÃO', 'SAÚDE', 'saude']) {
  assert.ok(core.isValid(word), `${word} deve ser palpite válido`);
}
assert.ok(!core.isValid('AAAAA'), 'não-palavra continua recusada');
assert.equal(core.displayForm('praca'), 'praça');
assert.equal(core.displayForm('PRAÇA'), 'praça');
assert.equal(core.displayForm('otimo'), 'ótimo');
assert.equal(core.displayForm('aviao'), 'avião');
assert.equal(core.displayForm('termo'), 'termo', 'sem forma acentuada conhecida, exibe normalizada');
for (const [plain, accented] of Object.entries(core.DISPLAY_FORMS)) {
  assert.equal(core.norm(accented), plain, `forma de exibição ${accented} deve normalizar para ${plain}`);
  assert.ok(core.isValid(plain), `${plain} (${accented}) deve estar no dicionário/soluções`);
}
assert.deepEqual(Array.from(core.evaluate('praça', 'praca')), Array(5).fill('correct'));
assert.deepEqual(Array.from(core.evaluate('OTIMO', 'ótimo')), Array(5).fill('correct'));
let placed = core.placeLetter(['', '', '', '', ''], 3, 'Ç');
assert.deepEqual(Array.from(placed.cells), ['', '', '', 'Ç', ''], 'Ç é aceito e preservado na casa');
placed = core.placeLetter(placed.cells, 0, 'Ó');
assert.equal(placed.cells[0], 'Ó', 'vogal acentuada é aceita e preservada na casa');
assert.equal(core.placeLetter(['', '', '', '', ''], 0, '1').cells.join(''), '', 'não-letra continua recusada');

// ---------- núcleo: persistência por modo ----------
const storage = makeStorage();
const store = core.createRoundStore(storage);
assert.equal(store.load('single'), null);
assert.equal(store.loadLastMode(), null);
assert.ok(store.save({
  mode: 'single', targets: ['termo'], guesses: ['praca'],
  cells: ['Ó', '', '', '', ''], cursor: 1, sessionScore: 120
}));
// "Recarregar": nova instância do store sobre o mesmo storage.
const reloaded = loadCore(storage).createRoundStore(storage);
const restored = reloaded.load('single');
assert.deepEqual(Array.from(restored.targets), ['termo']);
assert.deepEqual(Array.from(restored.guesses), ['praca']);
assert.deepEqual(Array.from(restored.cells), ['Ó', '', '', '', ''], 'linha em edição com acento restaura');
assert.equal(restored.cursor, 1);
assert.equal(restored.sessionScore, 120);
assert.equal(reloaded.loadLastMode(), 'single');
// Outro modo não apaga o primeiro.
assert.ok(reloaded.save({ mode: 'duet', targets: ['termo', 'festa'], guesses: [], cells: ['T', 'E', '', '', ''], cursor: 2, sessionScore: 120 }));
assert.ok(reloaded.load('single'), 'trocar de modo preserva a partida anterior');
assert.deepEqual(Array.from(reloaded.load('duet').cells), ['T', 'E', '', '', '']);
assert.equal(reloaded.loadLastMode(), 'duet');
// Terminar limpa só aquele modo e mantém a pontuação da sessão.
reloaded.clear('single', 340);
assert.equal(reloaded.load('single'), null);
assert.equal(reloaded.load('duet').sessionScore, 340);
// solvedAt é recalculado, não confiado do storage.
assert.ok(reloaded.save({ mode: 'single', targets: ['termo'], guesses: ['termo'], cells: [], cursor: 0, solvedAt: [null] }));
assert.deepEqual(Array.from(reloaded.load('single').solvedAt), [0]);
// Storage corrompido / inválido / que lança: sem partida, sem exceção.
storage.setItem(core.ROUND_KEY, '{quebrado');
assert.equal(reloaded.load('single'), null);
assert.equal(reloaded.loadLastMode(), null);
assert.equal(reloaded.save({ mode: 'single', targets: ['xxxxx'], guesses: [], cells: [], cursor: 0 }), false, 'alvo fora das soluções não salva');
assert.equal(reloaded.save({ mode: 'single', targets: ['termo'], guesses: ['aaaa'], cells: [], cursor: 0 }), false, 'palpite malformado não salva');
assert.ok(reloaded.save({ mode: 'single', targets: ['termo'], guesses: ['zzzzz'], cells: [], cursor: 0 }), 'palpite validado só pela API também persiste');
const throwing = core.createRoundStore({ getItem() { throw new Error('privado'); }, setItem() { throw new Error('cota'); } });
assert.equal(throwing.load('single'), null);
assert.doesNotThrow(() => throwing.save({ mode: 'single', targets: ['termo'], guesses: [], cells: [], cursor: 0 }));
assert.doesNotThrow(() => core.createRoundStore(null).clear('single', 0));

// ---------- UI: digitar PRAÇA, enviar, recarregar, trocar de modo ----------
function makeElement(id = '') {
  const el = {
    id, children: [], dataset: {}, value: '', textContent: '', className: '',
    onclick: null, _innerHTML: '', _listeners: {},
    style: { setProperty() {} },
    classList: {
      _set: new Set(),
      add(...cs) { cs.forEach(c => this._set.add(c)); },
      remove(...cs) { cs.forEach(c => this._set.delete(c)); },
      toggle(c, force) { const on = force === undefined ? !this._set.has(c) : Boolean(force); on ? this._set.add(c) : this._set.delete(c); return on; },
      contains(c) { return this._set.has(c) || el.className.split(/\s+/).includes(c); }
    },
    appendChild(child) { el.children.push(child); return child; },
    setAttribute() {},
    addEventListener(type, fn) { (el._listeners[type] ??= []).push(fn); },
    focus() {}, blur() {}
  };
  Object.defineProperty(el, 'innerHTML', {
    get() { return el._innerHTML; },
    set(v) { el._innerHTML = v; if (v === '') el.children = []; }
  });
  return el;
}

function loadApp(sharedStorage) {
  const els = new Map();
  const modeButtons = ['single', 'duet', 'quartet'].map(mode => {
    const b = makeElement(); b.dataset.termoMode = mode; return b;
  });
  const windowListeners = {};
  const timers = [];
  const document = {
    readyState: 'complete', activeElement: null,
    body: makeElement('body'), documentElement: makeElement('html'),
    getElementById(id) { if (!els.has(id)) els.set(id, makeElement(id)); return els.get(id); },
    createElement() { return makeElement(); },
    querySelectorAll(sel) { return sel.includes('data-termo-mode') ? modeButtons : []; },
    addEventListener() {}
  };
  document.getElementById('termoScreen').className = 'screen termo-screen active';
  const context = {
    document, localStorage: sharedStorage,
    navigator: { maxTouchPoints: 0, clipboard: { writeText: async () => {} } },
    setTimeout: fn => { timers.push(fn); return timers.length; },
    requestAnimationFrame: () => 0,
    fetch: async () => { throw new Error('API não deve ser chamada para palavra do dicionário local'); },
    Math: Object.assign(Object.create(Math), { random: () => 0.42 })
  };
  context.window = context;
  context.window.localStorage = sharedStorage;
  context.window.matchMedia = () => ({ matches: false });
  context.window.addEventListener = (type, fn) => { (windowListeners[type] ??= []).push(fn); };
  context.window.GameGuessCore = { showScreen() {}, toast() {}, playSound() {}, syncProfile() {}, spawnConfetti() {} };
  vm.runInNewContext(dictionarySrc, context);
  vm.runInNewContext(coreSrc, context);
  vm.runInNewContext(appSrc, context);
  const collect = el => [el.textContent, el._innerHTML, ...el.children.map(collect)].filter(Boolean).join('|');
  return {
    els, modeButtons,
    open: () => context.window.GameGuessTermo.open(),
    key: k => (windowListeners.keydown || []).forEach(fn => fn({ key: k, preventDefault() {} })),
    boardsText: () => collect(document.getElementById('termoBoards')),
    keyboardText: () => collect(document.getElementById('termoKeyboard')),
    clickKey(label) {
      const find = el => el.textContent === label && el.onclick ? el : el.children.map(find).find(Boolean);
      const btn = find(document.getElementById('termoKeyboard'));
      assert.ok(btn, `tecla ${label} deve existir no teclado virtual`);
      btn.onclick();
    },
    savedRound: mode => JSON.parse(sharedStorage.getItem(core.ROUND_KEY)).rounds[mode],
    runTimers: () => { while (timers.length) timers.shift()(); }
  };
}

const flush = async () => { for (let i = 0; i < 4; i++) await new Promise(r => setImmediate(r)); };

(async () => {
  const uiStorage = makeStorage();
  const app1 = loadApp(uiStorage);
  app1.open();
  assert.ok(app1.keyboardText().includes('Ç'), 'teclado virtual tem Ç');
  app1.clickKey('Ç');
  assert.equal(app1.savedRound('single').cells[0], 'Ç', 'tecla Ç digita e persiste');
  app1.key('Backspace');
  for (const k of 'PRAÇA') app1.key(k);
  assert.deepEqual(app1.savedRound('single').cells, ['P', 'R', 'A', 'Ç', 'A']);
  app1.key('Enter');
  await flush();
  assert.deepEqual(app1.savedRound('single').guesses, ['praca'], 'PRAÇA é aceito e guardado normalizado');
  assert.ok(app1.boardsText().includes('P|R|A|Ç|A'), 'linha enviada exibe PRAÇA com cedilha');

  // Recarregar a página: nova instância, mesmo localStorage.
  const app2 = loadApp(uiStorage);
  app2.open();
  assert.ok(app2.boardsText().includes('P|R|A|Ç|A'), 'recarregar restaura os palpites');
  assert.ok(app2.els.get('termoMessage').textContent.includes('Partida restaurada'));
  for (const k of 'ÓTIMO') app2.key(k);
  assert.deepEqual(app2.savedRound('single').cells, ['Ó', 'T', 'I', 'M', 'O']);

  // Trocar de modo preserva os dois lados.
  app2.modeButtons[1].onclick(); // dueto
  assert.ok(app2.els.get('termoBoards').className.includes('mode-duet'));
  for (const k of 'TE') app2.key(k);
  app2.modeButtons[0].onclick(); // volta ao single
  assert.deepEqual(app2.savedRound('single').cells, ['Ó', 'T', 'I', 'M', 'O'], 'single preservado após ida e volta');
  assert.ok(app2.boardsText().includes('Ó|T|I|M|O'));
  app2.modeButtons[1].onclick();
  assert.deepEqual(app2.savedRound('duet').cells, ['T', 'E', '', '', ''], 'dueto preservado após ida e volta');

  // Trocar de modo durante a animação final não encerra a rodada errada;
  // voltar ao modo conclui a rodada guardada uma única vez.
  app2.modeButtons[0].onclick();
  app2.els.get('termoClearButton').onclick();
  const target = app2.savedRound('single').targets[0];
  for (const k of target.toUpperCase()) app2.key(k);
  app2.key('Enter');
  await flush();
  app2.modeButtons[1].onclick(); // sai antes do fim da animação
  app2.runTimers();
  assert.ok(app2.savedRound('duet'), 'timer da rodada antiga não apaga o dueto');
  assert.ok(app2.savedRound('single'), 'rodada vencedora fica guardada');
  app2.modeButtons[0].onclick(); // volta: conclui e limpa
  assert.equal(app2.savedRound('single'), undefined);
  assert.ok(app2.els.get('termoMessage').textContent.includes('concluído'));

  // Menores: plural de tentativas e erro que limpa ao apagar.
  assert.ok(appSrc.includes("tentativa${cfg.attempts-state.guesses.length===1?'':'s'}"), '“1 tentativa” no singular');
  assert.ok(appSrc.includes('clearStaleError'), 'apagar/digitar limpa a mensagem de erro antiga');

  console.log('Termo acentos/persistência: validação, exibição, teclado Ç, recarregar e troca de modo passaram.');
})().catch(err => { console.error(err); process.exit(1); });
