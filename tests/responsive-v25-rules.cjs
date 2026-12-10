const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'responsive-v25.css'), 'utf8');
const legacy = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');

assert.ok(html.includes('/responsive-v25.css?v=25.0.0'), 'A folha V25 deve ser carregada por último.');
assert.ok(css.includes('.quiz-options,.duel-quiz-options') && css.includes('grid-template-columns:repeat(2,minmax(0,1fr))!important'), 'Quiz deve manter alternativas em duas colunas.');
assert.ok(css.includes('.termo-boards.mode-duet,.termo-boards.mode-quartet') && css.includes('scroll-snap-type:none!important'), 'Dueto/Quarteto devem continuar em grade, sem carrossel.');
assert.ok(css.includes('.guess-box,.gg-answer-row') && css.includes('grid-template-columns:minmax(0,1fr) auto auto!important'), 'Resposta deve manter entrada e botões na mesma linha.');
assert.ok(css.includes('.gg-sol-table-surface,.gg-tg-domino-playmat') && css.includes('overflow-x:auto!important'), 'Mesas largas devem ter rolagem interna.');
assert.ok(legacy.includes('native-keyboard-open .termo-keyboard'), 'O teclado nativo do Termo precisa continuar preservado.');
console.log('V25 responsive rules: OK');
