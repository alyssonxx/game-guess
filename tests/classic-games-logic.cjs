const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const source = fs.readFileSync(path.join(__dirname, '../classic-games.js'), 'utf8');
const marker = "  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();";
assert.ok(source.includes(marker), 'classic-games bootstrap marker should exist');
const instrumented = source.replace(marker, `
  window.__classicTests = { createDeck, canSolMoveToTableau, canSolMoveToFoundation, totalBJ, createDominoSet, dominoLegal, dominoPlace, applyBlackjackAction, applyDominoAction, playerPublicRows, renderSolitaire, setSol(value) { sol = value; } };
`);
const elements = new Map();
const sandbox = {
  window: {},
  document: { readyState: 'loading', addEventListener() {}, getElementById(id) { return elements.get(id) || null; } },
  console,
  Date,
  Math,
  Promise,
  setTimeout,
  clearTimeout,
  setInterval,
  clearInterval
};
vm.createContext(sandbox);
vm.runInContext(instrumented, sandbox);
const api = sandbox.window.__classicTests;

// Deck and Klondike movement rules.
const deck = api.createDeck();
assert.equal(deck.length, 52);
assert.equal(new Set(deck.map(card => card.id)).size, 52);
assert.equal(deck.every(card => card.faceUp === false), true);
const redSeven = { rank: '7', color: 'red', faceUp: true };
assert.equal(api.canSolMoveToTableau([redSeven], [{ rank: '8', color: 'black', faceUp: true }]), true);
assert.equal(api.canSolMoveToTableau([redSeven], [{ rank: '8', color: 'red', faceUp: true }]), false);
assert.equal(api.canSolMoveToTableau([{ rank: 'K', color: 'black' }], []), true);
assert.equal(api.canSolMoveToTableau([{ rank: 'Q', color: 'red' }], []), false);
api.setSol({ foundations: { '♠': [], '♥': [], '♦': [], '♣': [] } });
assert.equal(api.canSolMoveToFoundation({ rank: 'A', suit: '♠' }, '♠'), true);
assert.equal(api.canSolMoveToFoundation({ rank: '2', suit: '♠' }, '♠'), false);

// Render test: the old #ggSolBoard guard prevented every card from appearing.
for (const id of ['ggSolMoves','ggSolStock','ggSolWaste','ggSolFoundations','ggSolTableau','ggSolStatus','ggSolUndo']) {
  elements.set(id, { innerHTML: '', textContent: '', disabled: false });
}
api.setSol({
  stock: [{ id: '♠A', suit: '♠', rank: 'A', color: 'black', faceUp: false }],
  waste: [],
  foundations: { '♠': [], '♥': [], '♦': [], '♣': [] },
  tableau: [[{ id: '♥7', suit: '♥', rank: '7', color: 'red', faceUp: true }]]
});
api.renderSolitaire();
assert.match(elements.get('ggSolStock').innerHTML, /gg-card-back-pattern/);
assert.match(elements.get('ggSolTableau').innerHTML, /data-sol-card=\"♥7\"/);
assert.match(elements.get('ggSolTableau').innerHTML, /gg-card-pips/);
assert.match(elements.get('ggSolTableau').innerHTML, /♥/);

// Blackjack ace handling and turn/leave flow.
assert.equal(api.totalBJ([{ rank: 'A' }, { rank: '9' }]), 20);
assert.equal(api.totalBJ([{ rank: 'A' }, { rank: '9' }, { rank: 'A' }]), 21);
assert.equal(api.totalBJ([{ rank: 'K' }, { rank: 'Q' }, { rank: 'A' }]), 21);
const bjSecret = { hands: { a: { cards: [{ rank: 'K' }, { rank: '8' }], status: 'active' }, b: { cards: [{ rank: '5' }, { rank: '6' }], status: 'active' } }, deck: [], deckIndex: 0, dealerCards: [{ rank: '9' }, { rank: '7' }] };
const bjState = { phase: 'playing', currentUid: 'a', order: ['a', 'b'], message: '' };
const room = { players: { a: { uid: 'a', name: 'Ana', seat: 1, score: 0 }, b: { uid: 'b', name: 'Bia', seat: 2, score: 0 } } };
assert.equal(api.applyBlackjackAction(bjSecret, bjState, room, 'a', { type: 'stand' }), true);
assert.equal(bjState.currentUid, 'b');
assert.equal(api.applyBlackjackAction(bjSecret, bjState, room, 'a', { type: 'leave' }), true, 'a player who already stood can leave');
assert.equal(bjSecret.hands.a.left, true);

// Double-six set, endpoint placement and private-hand count summary.
const dominoSet = api.createDominoSet();
assert.equal(dominoSet.length, 28);
assert.equal(new Set(dominoSet.map(tile => tile.id)).size, 28);
const board = { chain: [], leftEnd: null, rightEnd: null };
assert.equal(api.dominoPlace({ id: '4-2', a: 4, b: 2 }, 'right', board), true);
assert.equal(board.leftEnd, 4);
assert.equal(board.rightEnd, 2);
assert.equal(api.dominoPlace({ id: '3-4', a: 3, b: 4 }, 'left', board), true);
assert.equal(board.leftEnd, 3);
assert.equal(api.dominoPlace({ id: '2-6', a: 2, b: 6 }, 'right', board), true);
assert.equal(board.rightEnd, 6);
const dominoRows = api.playerPublicRows(room, { hands: { a: { tiles: [{}, {}, {}] }, b: { tiles: [{}] } } }, 'domino');
assert.equal(dominoRows.a.handCount, 3);
assert.equal(dominoRows.b.handCount, 1);

console.log('PASS: Klondike, Blackjack (Ás/turno/saída) e Dominó (28 peças, encaixe e contagem de mãos).');
