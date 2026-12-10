const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../table-games.js'), 'utf8');

assert.match(source, /let processing=false,stopProcessing=false/, 'Stop must have a dedicated lock separate from generic action processing.');
assert.match(source, /async function processStopInputs\(data\)\{\s*if\(stopProcessing\|\|/, 'Stop submissions and timeout processing must not be blocked by the generic action lock.');
assert.match(source, /if\(reachedEnd&&st\.phase==='playing'\)finishStop\(sec,st,fresh\)/, 'Host must finalize Stop after the timer and settlement window.');
assert.match(source, /if\(imported\.changed\|\|reachedEnd\)\{[\s\S]*?updateTableRoom\(roomCode,st,\{status:st\.phase==='finished'\?'finished':'playing'\}\)/, 'Host must persist the finished Stop state even when nobody submitted.');
assert.match(source, /function renderCountdown\(\)[\s\S]*?left===0&&isHost\(room\)&&!stopProcessing\)processStopInputs\(\{\}\)/, 'Zero countdown must explicitly trigger the host finalizer.');
assert.match(source, /if\(fresh\.game==='stop'\)\{if\(stopProcessing\)return;[\s\S]*?await processStopInputs\(inputs\|\|\{\}\);return;\}/, 'Stop finalization must be serialized and not fall through into the generic timer path.');
assert.match(source, /if\(value\.game==='stop'\)\{if\(!inputUnsub\)inputUnsub=FB\(\)\.watchTableRoomInputs\(code,data=>processStopInputs\(data\)\);\}else\{processActions\(value\)/, 'Stop must not occupy the generic processActions lock.');
console.log('Stop V26 auto-finalization: OK');
