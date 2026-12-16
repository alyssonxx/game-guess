# Game Guess V35 — Redesign unificado (Arcade Neon)

## O que mudou
- NOVO `redesign-v35.css`, carregado por último em `index.html`. Nenhum HTML, ID ou JavaScript foi alterado,
  então toda a lógica dos jogos continua igual.
- Tokens únicos de cor, tipografia e espaçamento (também remapeiam as variáveis antigas --v33/--v34/--cyan etc.).
- Contêiner único (1280px) em todas as telas. Antes várias telas ficavam coladas na borda esquerda.
- Topbar fixa com navegação ativa; no celular a navegação vira uma linha rolável.
- Home reorganizada: hero, estatísticas, atalhos, catálogo, Arcade Ranked, Arena, rodapé, com espaçamento consistente.
- Biblioteca: cartões sem sobreposição de ícone/selo, grade de modos corrigida.
- Setup, Quiz, Termo, Guess, Arcade (hub e online), Arena, Ranking, mesas, minijogos e modais com o mesmo sistema de botões, campos e painéis.
- Fonte Inter adicionada ao link do Google Fonts.

## Como reverter
Remova a linha `<link rel="stylesheet" href="/redesign-v35.css?v=35.0.0">` do `index.html`.

## Não alterado
As páginas em iframe (`arcade-player.html`, `kof-player.html`, `arcade-replay-player.html`) mantêm o estilo próprio.
