const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const rules = JSON.parse(fs.readFileSync(path.join(root, 'database.rules.json'), 'utf8')).rules;
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const firebase = fs.readFileSync(path.join(root, 'firebase.js'), 'utf8');
const games = fs.readFileSync(path.join(root, 'classic-games.js'), 'utf8');

const fightWinner = rules.fightRooms['$code'].winnerUid['.validate'];
assert.match(fightWinner, /newData\.val\(\) === ''/);
assert.match(fightWinner, /newData\.parent\(\)\.child\('status'\)\.val\(\) !== 'finished'/);

const rooms = rules.cardRooms['$code'];
assert.match(rooms['.validate'], /'blackjack'/);
assert.match(rooms['.validate'], /'domino'/);
assert.match(rooms['.validate'], /maxPlayers.*=== 4/);
assert.match(rooms.players['$uid']['.write'], /auth\.uid === \$uid/);
assert.match(rooms.actions['$uid']['$actionId']['.write'], /status/);

const secretRules = rules.cardRoomSecrets['$code'];
assert.match(secretRules['.read'], /hostUid.*auth\.uid/);
assert.match(secretRules['.write'], /hostUid.*auth\.uid/);
const privateRules = rules.cardRoomPrivate['$code']['$uid'];
assert.match(privateRules['.read'], /auth\.uid === \$uid/);
assert.match(privateRules['.write'], /hostUid.*auth\.uid/);

assert.match(firebase, /async function createCardRoom/);
assert.match(firebase, /async function joinCardRoom/);
assert.match(firebase, /watchCardRoomPrivate/);
assert.match(firebase, /O Firebase recusou a criação da mesa/);
assert.match(games, /Paciência/);
assert.match(games, /Blackjack Online/);
assert.match(games, /Dominó Online/);
assert.match(games, /function beginBlackjack/);
assert.match(games, /function beginDomino/);
assert.match(index, /classic-games\.js\?v=22\.0\.0/);
assert.match(index, /table-games\\.js\\?v=23\\.0\\.0/);
assert.match(games, /const stockEl=\$\('ggSolStock'\).*tableauEl=\$\('ggSolTableau'\)/);
assert.doesNotMatch(games, /!\$\('ggSolBoard'\)/);
assert.match(games, /function dominoHalfHTML/);
assert.match(games, /gg-bj-table-shell/);

console.log('PASS: regras KOF para winnerUid vazio, salas blackjack/domino, limite de quatro jogadores, privacidade das mãos/baralho e inclusão dos três jogos.');
