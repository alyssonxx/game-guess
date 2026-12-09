# Game Guess V22.0.1 — Correções Stop e salas

## Correções
- O Stop agora encerra a rodada quando o prazo expira, mesmo que ninguém envie respostas.
- O anfitrião consulta o estado mais recente do Firebase antes de processar o cronômetro, evitando finalizar com um snapshot desatualizado.
- Respostas enviadas após o prazo são recusadas.
- A apuração verifica a letra inicial e a categoria por dicionário local.
- Pontuação: 10 pontos para resposta válida exclusiva; 5 para resposta válida repetida; 0 para inválida ou vazia.
- O resultado mostra a validação e a pontuação de cada categoria.
- O dicionário é uma base inicial curada, não uma lista exaustiva de todos os nomes, cidades, marcas, filmes e profissões existentes.

## Isolamento de salas
- Ao entrar por código, o jogo real é lido do registro da sala no Firebase; a seleção anterior da tela não pode forçar outro jogo.
- O modo espectador também resolve o jogo pelo código.
- O tabuleiro antigo é apagado enquanto a nova sala aguarda início, impedindo que o Stop anterior continue visível dentro de uma mesa de Dominó.
- A criação limpa o estado local de uma sala anterior.
- A inicialização remove telas dinâmicas duplicadas, evitando IDs repetidos caso o módulo seja carregado novamente.

## Testes
- Sintaxe JavaScript validada.
- Suítes automatizadas V22 executadas: lógica de jogos, regras de salas, jogos clássicos, regras de cartas e GeoGuess.
- Testes específicos adicionados para validação semântica, duplicatas, pontuação 10/5/0 e timeout sem respostas.

## Observações
- Não houve alteração nas regras do Realtime Database; mantenha as regras V22.0.0 já publicadas.
- As salas ainda dependem do navegador do anfitrião para processar ações e timers.
- A validação por dicionário pode precisar de ampliação para termos regionais ou respostas pouco comuns.
