# Game Guess V23.0.0 — Correção do Stop, Termo e experiência visual

## Stop / Adedonha

- O prazo da rodada usa o relógio sincronizado com o Firebase.
- O instante da submissão é capturado no início da ação, antes da leitura do registro da sala.
- O anfitrião relê o registro de respostas antes de finalizar a rodada.
- Respostas enviadas até o prazo são aceitas mesmo quando o callback chega depois.
- Respostas registradas após o prazo são descartadas.
- A rotina de finalização aguarda a pequena janela de propagação e não é chamada pela rotina genérica dos outros jogos.
- A finalização não soma pontos duas vezes.
- Regressões incluem Gabriel/G, duplicatas, timestamps anteriores/posteriores ao prazo e idempotência.
- Pontuação preservada: 10 pontos válida exclusiva, 5 válida repetida, 0 inválida/vazia.

## Termo

- O arquivo `termo.js` e sua interface de cinco casas foram preservados.
- O endpoint `/api/word` foi reforçado para rejeitar melhor nomes próprios, siglas, marcas, personagens, videogames e títulos de obras.
- JSON malformado é tratado sem erro de execução.

## Experiência visual

- Nova biblioteca com pesquisa, filtros Arcade/Desafios/Mesas, favoritos e jogos recentes.
- Cartões com identificação de categoria e estado de favorito.
- Ajustes visuais em tons escuros, verde-esmeralda e dourado discreto.
- Layout responsivo e compatível com `prefers-reduced-motion`.
- Busca rápida pela tecla `/` e atalho Alt+F para alternar favorito no cartão focado.

## Arquivos adicionados/alterados

- `index.html`
- `firebase.js`
- `table-games.js`
- `api-handlers/word.js`
- `experience-v23.css`
- `experience-v23.js`
- `tests/table-games-logic.cjs`
- `package.json` e `package-lock.json`
- `.github/workflows/v23-checks.yml`

Nenhum arquivo de regra do Firebase foi modificado. O módulo `termo.js` foi mantido sem alteração.
