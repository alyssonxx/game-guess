const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'table-games.js'), 'utf8');
const firebase = fs.readFileSync(path.join(root, 'firebase.js'), 'utf8');
const rules = JSON.parse(fs.readFileSync(path.join(root, 'database.rules.json'), 'utf8'));

assert.match(source, /let processing=false,stopProcessing=false,stopFinalizing=false/, 'Stop must have its own finalization lock.');
assert.match(source, /async function ensureStopFinalized\(\)[\s\S]*?importStopInputs\(secret,state,fresh,inputs\|\|\{\}\)[\s\S]*?finishStop\(secret,state,fresh\)[\s\S]*?finalizeStopTableRoom\(roomCode,state\)/, 'Any active participant must be able to calculate and save expired Stop results.');
assert.match(source, /function renderCountdown\(\)[\s\S]*?room\.game==='stop'&&left===0&&room\.status==='playing'&&!stopFinalizing\)ensureStopFinalized\(\)/, 'The zero countdown must trigger finalization without requiring host status.');
assert.match(source, /if\(isHost\(value\)&&value\.status==='playing'&&value\.game!=='stop'\)/, 'Stop must not rely on the host-only input listener.');
assert.match(source, /async function hostPulse\(\)[\s\S]*?if\(fresh\.game==='stop'\)\{await ensureStopFinalized\(\);return;\}/, 'The host pulse must use the same all-player finalizer.');

assert.match(firebase, /async function finalizeStopTableRoom\(code,state\)/, 'Firebase must expose a dedicated participant finalization method.');
assert.match(firebase, /finalizeStopTableRoom, watchTableRoomInputs/, 'Firebase finalizer must be exported to the game UI.');

const room = rules.rules.tableRooms['$code'];
assert.ok(room.state?.['.write']?.includes("newData.child('phase').val() === 'finished'"), 'Participants may only write a finished Stop state.');
assert.ok(room.status?.['.write']?.includes("newData.val() === 'finished'"), 'Participants may only switch a timed-out Stop room to finished.');
assert.ok(room.state['.write'].includes('now >=') && room.status['.write'].includes('now >='), 'Both finalization writes must be blocked until the server deadline plus grace period.');
const inputsRead = rules.rules.tableRoomInputs['$code']['.read'];
assert.ok(inputsRead.includes("game').val() === 'stop'") && inputsRead.includes('now >='), 'All players may read Stop inputs only after the deadline and grace period.');

console.log('Stop V27 any-player finalization: OK');
