const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const rules = JSON.parse(fs.readFileSync(path.join(__dirname, '../database.rules.json'), 'utf8')).rules;
const firebase = fs.readFileSync(path.join(__dirname, '../firebase.js'), 'utf8');
const ui = fs.readFileSync(path.join(__dirname, '../table-games.js'), 'utf8');
const index = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');

// Only a known six-character code opens a room; the room tree is not enumerable.
assert.equal(rules.tableRooms['.read'], undefined, 'tableRooms root must not expose private room codes');
assert.equal(rules.tableRooms.$code['.read'], 'auth != null', 'a room can be read by direct code after login');
assert.equal(rules.tableRoomPublic['.read'], 'auth != null', 'the separate public directory is queryable');
assert.match(firebase, /ref\(db,'tableRoomPublic'\)/, 'public room discovery must use its own directory');
assert.match(firebase, /ref\(db,`tableRoomPublic\/\$\{code\}`\)/, 'public directory entries must be maintained');

// Hands, hidden fleets and the host engine are separated from public room state.
assert.equal(rules.tableRoomSecrets.$code['.read'], "auth != null && root.child('tableRooms').child($code).child('hostUid').val() === auth.uid");
assert.equal(rules.tableRoomPrivate.$code.$uid['.read'], 'auth != null && auth.uid === $uid');
assert.match(rules.tableRoomInputs.$code.$uid['.read'], /auth.uid === \$uid/);
assert.match(rules.tableRoomInputs.$code.$uid['.read'], /hostUid/);
assert.match(rules.tableRoomInputs.$code.$uid['.write'], /auth.uid === \$uid/);
assert.doesNotMatch(rules.tableRooms.$code.actions.$uid.$actionId['.validate'], /place-fleet/, 'fleet payload must not be submitted in public actions');
assert.match(ui, /submitTableRoomInput\(roomCode,\{fleet:fleetDraft\}\)/, 'battleship fleets must use private per-player inputs');
assert.match(ui, /processBattleshipInputs/);

// The full set of V22 games remains registered in rules and room protocol.
const roomValidation = rules.tableRooms.$code['.validate'];
for (const game of ['blackjack','domino','domino-duos','domino-burrinho','truco','buraco','stop','gartic','battleship','checkers']) {
  assert.ok(roomValidation.includes(`=== '${game}'`), `${game} must be accepted by Firebase rules`);
}
assert.match(firebase, /tableRoomProtocolVersion:TABLE_ROOM_PROTOCOL_VERSION/);
assert.match(index, /firebase\.js\?v=39\.0\.0/);
assert.match(index, /table-games\.js\?v=22\.0\.0/);
assert.match(firebase, /function watchPublicTableRooms\(cb\).*tableRoomPublic/);

// The domino experience has pointer drag/drop and a no-drag click fallback.
assert.match(ui, /pointerdown/);
assert.match(ui, /pointermove/);
assert.match(ui, /pointerup/);
assert.match(ui, /SOLTAR À ESQUERDA/);
assert.doesNotMatch(ui, /draggable="true"/, 'native HTML drag is disabled to avoid duplicate pointer and drag actions');

console.log('PASS: regras V22 — diretório público separado, salas privadas sem enumeração, mãos/frotas privadas e jogos registrados.');
