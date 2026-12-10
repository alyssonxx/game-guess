const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const source = fs.readFileSync(path.join(__dirname, '../table-games.js'), 'utf8');
const sandbox = {
  window: {},
  document: { readyState: 'loading', addEventListener() {}, getElementById() { return null; } },
  console, Date, Math, Promise, Set, Map, Object, Array, Number, String, RegExp, JSON,
  setInterval, clearInterval, setTimeout, clearTimeout
};
vm.createContext(sandbox);
vm.runInContext(source, sandbox);
const engine = sandbox.window.GameGuessTableGameEngine;
assert.ok(engine, 'table-game engine must be exposed');

function makeRoom(game, count, settings = {}, state = {}) {
  const players = {};
  for (let i = 1; i <= count; i++) players[`p${i}`] = { uid: `p${i}`, name: `Jogador ${i}`, seat: i, score: 0 };
  return { code: 'ABC234', game, hostUid: 'p1', status: 'waiting', maxPlayers: count, players, settings, state };
}

// Blackjack: hidden hands remain private and Ace total is correct.
assert.equal(engine.bjTotal([{ rank: 'A' }, { rank: '9' }]), 20);
assert.equal(engine.bjTotal([{ rank: 'A' }, { rank: '9' }, { rank: 'A' }]), 21);
const bjRoom = makeRoom('blackjack', 2);
const bj = engine.startGame('blackjack', bjRoom);
assert.equal(bj.secret.game, 'blackjack');
assert.equal(bj.privates.p1.cards.length, 2);
assert.equal(bj.privates.p2.cards.length, 2);
assert.equal(engine.privateFor('blackjack', bj.secret, 'p1').cards.length, 2);

// Domino family: double-six has 28 tiles, opener is on board, and Pescaria begins with 3 dealt.
assert.equal(engine.dominoSet().length, 28);
const domino = engine.startGame('domino', makeRoom('domino', 4));
assert.equal(domino.state.chain.length, 1);
assert.ok(domino.state.turnUid);
assert.equal(domino.state.currentUid, undefined);
const burrinhoRoom = makeRoom('domino-burrinho', 4);
const burrinho = engine.startGame('domino-burrinho', burrinhoRoom);
assert.equal(burrinho.state.chain.length, 0, 'Pescaria opens with an empty board');
assert.equal(Object.values(burrinho.privates).filter(p => p.tiles.length === 3).length, 4, 'all players receive exactly three initial tiles');
const burrinhoOpener = burrinho.state.turnUid;
assert.equal(engine.applyAction('domino-burrinho', burrinho.secret, burrinho.state, burrinhoRoom, burrinhoOpener, { type: 'play', payload: { tileId: burrinho.privates[burrinhoOpener].tiles[0].id, side: 'right' } }), true);
assert.equal(burrinho.state.chain.length, 1);
assert.equal(burrinho.privates[burrinhoOpener].tiles.length, 2);
const duos = engine.startGame('domino-duos', makeRoom('domino-duos', 4));
assert.equal(duos.state.teamSeats.p1, 'A');
assert.equal(duos.state.teamSeats.p3, 'A');
assert.equal(duos.state.chain.length, 1);

// Truco: four hands of three and dealer rotates between hands.
const trucoRoom = makeRoom('truco', 4, {}, { round: 2, scores: { A: 3, B: 2 } });
const truco = engine.startGame('truco', trucoRoom);
assert.equal(truco.state.round, 3);
assert.deepEqual(Object.values(truco.privates).map(p => p.cards.length), [3, 3, 3, 3]);
assert.equal(truco.state.scores.A, 3);

// Buraco Aberto: 11 cards per player, two dead piles, and meld validation.
const buraco = engine.startGame('buraco', makeRoom('buraco', 4, { teamMode: 'duos' }));
assert.deepEqual(Object.values(buraco.privates).map(p => p.cards.length), [11, 11, 11, 11]);
assert.equal(buraco.secret.dead.length, 2);
assert.equal(engine.validMeld([{ rank: '4', suit: '♠' }, { rank: '5', suit: '♠' }, { rank: '6', suit: '♠' }]), true);
assert.equal(engine.validMeld([{ rank: '4', suit: '♠' }, { rank: '5', suit: '♥' }, { rank: '6', suit: '♠' }]), false);

// Stop: 12 standard categories available, private answers, and duplicate-aware scoring.
const stop = engine.startGame('stop', makeRoom('stop', 2, { duration: 60, categories: ['Nome', 'Animal', 'Cidade', 'País'] }));
assert.equal(stop.state.categories.length, 4);
assert.ok(stop.privates.p1.answers);
// Stop: semantic validation, first-letter check, duplicate scoring and timeout finalization.
const stopCheck = engine.validateStopAnswer;
assert.equal(stopCheck('Animal', 'Ganso', 'G').valid, true);
assert.equal(stopCheck('Animal', 'Ganço', 'G').valid, false, 'typo/unknown animal must not score');
assert.equal(stopCheck('País', 'Grécia', 'G').valid, true);
assert.equal(stopCheck('Profissão', 'Goleiro', 'G').valid, true);
assert.equal(stopCheck('Nome', 'Gabriel', 'G').valid, true, 'Gabriel must be accepted as a valid name with G');
assert.equal(stopCheck('Filme', 'Grécia antiga', 'G').valid, false, 'answer must belong to the category');
const scoringRoom = makeRoom('stop', 2, {}, { scores: {} });
const scoringState = { phase: 'playing', letter: 'G', categories: ['Animal','País','Profissão'], scores: {}, submitted: {} };
const scoringSecret = { submissions: {
  p1: { Animal: 'Ganso', País: 'Grécia', Profissão: 'Goleiro' },
  p2: { Animal: 'Ganso', País: 'Gabão', Profissão: 'Goleiro' }
} };
engine.finishStop(scoringSecret, scoringState, scoringRoom);
assert.equal(scoringState.results.p1.score, 20, 'duplicate animal/profession are 5 each and unique country is 10');
assert.equal(scoringState.results.p2.score, 20);
assert.equal(scoringState.results.p1.detail.Animal.points, 5);
assert.equal(scoringState.results.p1.detail.País.points, 10);
// Stop: import timestamped answers before finalizing after the submission window.
const importRoom = makeRoom('stop', 2);
const importGame = engine.startGame('stop', importRoom);
const importState = importGame.state;
const importSecret = importGame.secret;
importState.categories = ['Nome'];
importState.letter = 'G';
importState.deadlineAt = Date.now() - 1000;
const importResult = engine.importStopInputs(importSecret, importState, importRoom, {
  p1: { round: importState.round, at: importState.deadlineAt - 100, data: { answers: { Nome: 'Gabriel' } } },
  p2: { round: importState.round, at: importState.deadlineAt + engine.STOP_SUBMISSION_SETTLE_MS + 100, data: { answers: { Nome: 'Gandalf' } } }
});
assert.equal(importResult.changed, true);
assert.equal(importSecret.submissions.p1.Nome, 'Gabriel');
assert.equal(importSecret.submissions.p2, undefined, 'answers posted after the deadline must not count');
engine.tick('stop', importSecret, importState, importRoom, importState.deadlineAt + engine.STOP_SUBMISSION_SETTLE_MS + 1);
assert.equal(importState.phase, 'finished');
assert.equal(importState.results.p1.score, 10, 'valid exclusive Gabriel answer receives 10 points');
assert.equal(importState.results.p2.score, 0);
const firstFinalScore = importState.scores.p1;
engine.finishStop(importSecret, importState, importRoom);
assert.equal(importState.scores.p1, firstFinalScore, 'finalizing twice must not duplicate points');

// Identical valid answers receive 5 points each, even if the callback arrives after expiry.
const duplicateRoom = makeRoom('stop', 2);
const duplicateGame = engine.startGame('stop', duplicateRoom);
duplicateGame.state.categories = ['Nome'];
duplicateGame.state.letter = 'G';
duplicateGame.state.deadlineAt = Date.now() - 1000;
engine.importStopInputs(duplicateGame.secret, duplicateGame.state, duplicateRoom, {
  p1: { round: duplicateGame.state.round, at: duplicateGame.state.deadlineAt - 200, data: { answers: { Nome: 'Gabriel' } } },
  p2: { round: duplicateGame.state.round, at: duplicateGame.state.deadlineAt - 100, data: { answers: { Nome: 'Gabriel' } } }
});
assert.equal(duplicateGame.state.phase, 'finished');
assert.equal(duplicateGame.state.results.p1.detail.Nome.points, 5);
assert.equal(duplicateGame.state.results.p2.detail.Nome.points, 5);

const timeoutState = { phase: 'playing', deadlineAt: Date.now() - engine.STOP_SUBMISSION_SETTLE_MS - 1000, letter: 'G', categories: ['Animal'], scores: {} };
engine.tick('stop', { submissions: {} }, timeoutState, makeRoom('stop', 2));
assert.equal(timeoutState.phase, 'finished', 'Stop must finish when timer expires even with zero submissions after the settlement window');

// Gartic: only the drawer receives the secret word.
const gartic = engine.startGame('gartic', makeRoom('gartic', 3, { duration: 80 }));
const drawer = gartic.state.drawerUid;
assert.ok(gartic.privates[drawer].word);
for (const uid of ['p1', 'p2', 'p3']) if (uid !== drawer) assert.equal(gartic.privates[uid].word, '');

// Battleship: 10x10 private fleet setup is validated before the first shot.
const battleRoom = makeRoom('battleship', 2);
const battle = engine.startGame('battleship', battleRoom);
assert.equal(battle.state.phase, 'setup');
assert.equal(battle.privates.p1.fleet.length, 10);
assert.ok(engine.validateFleet(engine.randomFleet()));
assert.equal(engine.validateFleet(Array.from({ length: 10 }, () => Array(10).fill(''))), false);
const fleet1 = engine.randomFleet(), fleet2 = engine.randomFleet();
assert.equal(engine.applyAction('battleship', battle.secret, battle.state, battleRoom, 'p1', { type: 'place-fleet', payload: { fleet: fleet1 } }), true);
assert.equal(battle.state.phase, 'setup');
assert.equal(engine.applyAction('battleship', battle.secret, battle.state, battleRoom, 'p2', { type: 'place-fleet', payload: { fleet: fleet2 } }), true);
assert.equal(battle.state.phase, 'playing');
assert.equal(battle.state.turnUid, 'p1');
assert.notDeepEqual(battle.secret.boards.p1, battle.secret.boards.p2);

// Brazilian checkers: 12 pieces per side, forward moves and mandatory captures including backwards captures.
const check = engine.startGame('checkers', makeRoom('checkers', 2));
assert.equal(check.state.board.flat().filter(x => x === 'r').length, 12);
assert.equal(check.state.board.flat().filter(x => x === 'b').length, 12);
assert.ok(engine.checkMoves(check.state.board, 'r').length > 0);
const custom = Array.from({ length: 8 }, () => Array(8).fill(''));
custom[3][3] = 'r'; custom[4][4] = 'b';
const backwards = engine.checkMoves(custom, 'r');
assert.ok(backwards.some(m => m.capture && m.to[0] === 5 && m.to[1] === 5));

console.log('PASS: mesas V22 — Blackjack, Dominó (tradicional/duplas/Burrinho), Truco, Buraco, Stop, Gartic, Batalha Naval e Damas.');

// UI regression: lobby history target must exist in dynamically-built markup.
assert.match(source, /id=\"ggTGHistory\"/);
assert.match(source, /if\(room\.status==='waiting'\)\{el\.innerHTML=.*gg-tg-waiting/s, 'waiting room must clear previous game board');
assert.match(source, /target=await FB\(\)\.getTableRoom\(code\).*activeGame=target\.game/s, 'joining by code must resolve the actual game from the room');
