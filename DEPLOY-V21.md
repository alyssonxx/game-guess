# Game Guess V21.1.0 — atualização visual das mesas

## O que mudou

- **Paciência:** corrigido o bloqueio que impedia o desenho das cartas. O JavaScript procurava `#ggSolBoard`, elemento que não existe; agora renderiza usando os elementos reais `#ggSolStock`, `#ggSolWaste`, `#ggSolFoundations` e `#ggSolTableau`.
- Cartas de Paciência redesenhadas com face branca, naipes, valores, cartas de figuras, verso trabalhado, seleção e pilhas com espaçamento correto.
- Mesa de Paciência com feltro verde, moldura de madeira, áreas identificadas para monte, descarte, fundações e colunas.
- **Blackjack:** mesa oval de feltro, moldura, dealer, assentos com identificação dos jogadores, cartas com verso e face, área da mão do usuário e painel de ações.
- **Dominó:** mesa de feltro com moldura de madeira, suporte de peças, assentos, sequência central e peças de marfim com pontos (em vez de números simples).
- Ajustes responsivos para desktop e celular.
- Cache-busting dos arquivos `classic-games.css` e `classic-games.js` para `v=21.1.0`.

## O que permanece igual

- Regras de Klondike, Blackjack e Dominó preservadas.
- Salas online para até quatro jogadores continuam usando Firebase Realtime Database.
- Dados privados de cartas e peças continuam em seus nós privados; não houve alteração nas regras de acesso do Firebase nesta atualização visual.
- A correção de criação de salas KOF e as regras publicadas na V21.0.0 não foram modificadas.
- O dispatcher único `api/[...path].js` permanece sem novas Serverless Functions.

## Como publicar

1. Faça backup da versão atual.
2. Substitua os arquivos do repositório pelo conteúdo completo deste ZIP.
3. Faça commit e push para a branch conectada à Vercel.
4. Aguarde o deploy e teste em janela anônima ou limpe o cache do navegador.

### Firebase

Esta V21.1.0 altera somente a apresentação e o renderizador dos jogos. O arquivo `database.rules.json` foi mantido igual ao da V21.0.0. **Não é necessário republicar as regras se as regras V21.0.0 já foram publicadas no Realtime Database.** Se você ainda não publicou as regras V21.0.0, publique o arquivo `database.rules.json` incluído no projeto.

## Testes executados

- `node --check classic-games.js`
- `node --check app.js`
- `node tests/classic-games-logic.cjs` — inclui teste de renderização do monte e das cartas abertas de Paciência.
- `node tests/card-room-rules.cjs`
- Validação JSON de `database.rules.json`.
- Parse CSS de `classic-games.css` com `tinycss2`.

Esses testes verificam sintaxe, regras de jogo e geração de HTML; não substituem teste visual em todos os navegadores nem uma partida multiplayer real com duas a quatro contas conectadas.

## Teste manual recomendado

- **Paciência:** abrir o jogo, confirmar que as 28 cartas iniciais aparecem no tabuleiro, comprar cartas, reciclar o descarte, mover sequências e desfazer.
- **Blackjack:** criar mesa com duas contas, iniciar rodada, confirmar as cartas privadas e testar comprar/parar.
- **Dominó:** criar mesa com duas a quatro contas, confirmar que as peças aparecem com pontos, selecionar peça, encaixar nas pontas e testar compra/passagem.
- Conferir a interface em desktop e celular.
