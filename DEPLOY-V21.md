# Game Guess V21.0.0 — publicação

## O que entrou nesta versão

- **Paciência (Klondike):** jogo solo com compra de cartas, descarte, quatro fundações, movimentos entre colunas, desfazer, cronômetro e novo jogo.
- **Blackjack Online:** salas privadas para 2 a 4 jogadores, dealer, cartas privadas por participante, ações em tempo real e pontuação casual. Não há apostas nem dinheiro real.
- **Dominó Online:** salas privadas para 2 a 4 jogadores, conjunto duplo-seis, mãos privadas, compra do monte, encaixe à esquerda/direita, passagem e encerramento por batida ou bloqueio.
- Correção na regra `fightRooms/$code/winnerUid`: salas KOF podem ser criadas com `winnerUid` vazio enquanto ainda não estão finalizadas.
- Novas regras segregadas em `cardRooms`, `cardRoomSecrets` e `cardRoomPrivate`. O conteúdo secreto do baralho/mãos não fica no nó público da sala.

Os modos de cartas são casuais e não enviam resultados ao Arcade Ranked. O navegador do anfitrião processa as ações; ele precisa permanecer conectado durante a partida. Se ele fechar a mesa pelo botão de saída, a sala é encerrada. Se perder a conexão ou fechar a aba sem sair, as jogadas dos demais ficam pausadas até o anfitrião voltar; se ele não retornar, será necessário criar outra sala. Não use este modo para competições ranqueadas ou prêmios de valor.

## Deploy no Vercel

1. Faça backup da versão publicada.
2. Substitua os arquivos do repositório pelos arquivos completos desta pasta.
3. Preserve as variáveis de ambiente existentes, especialmente `IGDB_CLIENT_ID` e `IGDB_CLIENT_SECRET`.
4. Faça commit e push para a branch ligada à Vercel.
5. Aguarde o deploy concluir e abra o site em uma janela anônima ou limpe o cache.

A estrutura continua usando o dispatcher único `api/[...path].js`; esta atualização não acrescenta novas Serverless Functions.

## Publicar as regras do Firebase — obrigatório

O arquivo atualizado é `database.rules.json`.

1. Abra o **Firebase Console** do mesmo projeto usado pelo Game Guess.
2. Entre em **Realtime Database → Rules** (não é a seção Storage Rules).
3. Abra o arquivo local `database.rules.json` desta V21.0.0.
4. Copie o JSON inteiro e substitua o conteúdo atual da aba Rules.
5. Clique em **Publish / Publicar**.
6. Confirme que as regras publicadas incluem os nós `cardRooms`, `cardRoomSecrets` e `cardRoomPrivate`.

A correção KOF é parte das regras de `fightRooms/$code/winnerUid`: uma sala nova pode iniciar com `winnerUid: ""` enquanto o estado não for `finished`. A validação anterior recusava esse valor vazio e impedia o `set()` inicial da sala. Se o arquivo novo não for publicado, o erro de permissão continuará na versão online mesmo que o código Vercel esteja atualizado.

## Testes estáticos incluídos

Antes do pacote, foram executados `node --check` nos arquivos JavaScript, os testes existentes de GeoGuess, `tests/card-room-rules.cjs` e `tests/classic-games-logic.cjs`; o JSON das regras também foi validado. Isso não substitui o teste de integração com o seu projeto Firebase.

## Teste recomendado após publicação

Use duas, três e quatro contas autenticadas em navegadores ou dispositivos diferentes:

- **KOF:** criar sala como HOST; confirmar que o código é gerado sem erro; entrar como GUEST; testar presença e início da luta.
- **Blackjack:** criar mesa, entrar com outra conta, iniciar, comprar/parar, concluir a rodada e iniciar outra.
- **Dominó:** criar mesa, entrar com outras contas; testar jogada para esquerda/direita, compra, passagem, batida e bloqueio.
- **Paciência:** novo jogo, comprar/recolocar cartas, mover sequências, enviar Ás/Rei às fundações e desfazer.
- **Regressão:** login, perfil, amigos, Party Room V20, rankings, torneios, KOF e jogos Arcade.

## Observação técnica sobre as mesas online

As salas usam o Realtime Database. Cada jogador só pode ler o próprio nó `cardRoomPrivate/$code/$uid`; o segredo usado pelo anfitrião fica em `cardRoomSecrets/$code`, acessível apenas ao anfitrião. O nó público `cardRooms/$code` contém presença/estado da mesa e as ações, não as mãos privadas. O navegador do anfitrião é responsável por validar e aplicar as jogadas; portanto, ele precisa permanecer online durante o jogo. As partidas não concedem RP.
