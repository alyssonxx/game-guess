# Game Guess V24 — Aplicação e validação

## Preview

https://game-guess-git-release-game-guess-v2-d71e52-alyssonxxs-projects.vercel.app

## Aplicação local

Extraia este pacote na raiz de um clone Git existente do Game Guess, onde ficam .git, index.html e package.json.

1. Faça backup da pasta do projeto.
2. Extraia os arquivos do ZIP na raiz do clone, substituindo os arquivos existentes quando solicitado.
3. Execute APLICAR-V24.bat.
4. O script guarda modificações locais em git stash, baixa a branch release/game-guess-v24-redesign-quiz, instala dependências e executa os testes.
5. Se tudo passar, a cópia local ficará na branch V24.

O ZIP não contém a pasta .git; por isso, não extraia em uma pasta independente. Use o clone existente.

## O que mudou

- Identidade visual renovada em azul-marinho, violeta, ciano e verde-lima.
- Atalhos de início rápido e paleta de comandos com Ctrl+K / Cmd+K.
- Quiz com quatro níveis de dificuldade, incluindo Insano.
- Modos Clássico, Treino e Blitz.
- Barra de progresso/tempo, avanço manual, atalhos 1–4, revisão de respostas e histórico local.
- Treino não gera moedas nem entra no ranking.

## Validação

O GitHub Actions aprovou npm test e verificações de sintaxe JavaScript para a branch V24. O ZIP foi gerado pelo workflow e passou no teste de integridade.

A validação automática não substitui teste manual de partidas reais, especialmente salas Firebase. Recomendo testar Quiz e jogos principais no Preview antes de qualquer publicação.

## Produção

O instalador não publica em produção por padrão. Nenhuma publicação de produção ou merge para main foi feita para esta V24.

O parâmetro -DeployProduction só deve ser usado após a validação final e exige a confirmação literal PUBLICAR.
