# Publicação — Game Guess V22.0.0

## 1. Substituir o projeto

1. Faça backup do repositório atual e da configuração de produção.
2. Extraia o ZIP `Game-Guess-V22.0.0-Premium-Table-Games.zip`.
3. Substitua os arquivos do projeto pelos arquivos da V22, preservando seus valores reais de configuração Firebase e outras chaves privadas. Não envie `.env` nem credenciais ao GitHub.
4. Confirme que `index.html`, `firebase.js`, `classic-games.js`, `classic-games.css`, `table-games.js`, `table-games.css` e `database.rules.json` estão na raiz esperada.

## 2. Atualizar o Firebase (etapa obrigatória)

A V22 altera as regras do Realtime Database. A cópia completa das regras está em `database.rules.json` e também em `database.rules.V22.0.0.json`.

1. Abra o Firebase Console do projeto usado pelo Game Guess.
2. Entre em **Realtime Database → Rules**.
3. Salve uma cópia das regras atuais como backup.
4. Abra `database.rules.json` no VS Code, copie o arquivo inteiro e substitua o conteúdo atual da aba Rules.
5. Clique em **Publish**.

**Importante:** publique em **Realtime Database → Rules**, não em Storage Rules. O arquivo contém a árvore completa das regras existentes do projeto, incluindo KOF, Arcade, jogos de cartas, GeoGuess e as novas mesas. Não cole apenas o trecho `tableRooms` e não apague o restante das regras.

A regra V22 remove a leitura de enumeração em `tableRooms` e cria `tableRoomPublic` como diretório separado para as salas públicas. Salas privadas continuam acessíveis pelo código de convite. As mãos e frotas são gravadas em `tableRoomPrivate` / `tableRoomInputs`, com leitura limitada ao jogador correspondente e ao anfitrião quando necessário.

## 3. Testar e publicar na Vercel

No projeto local, execute:

```bash
npm test
node --check app.js
node --check firebase.js
node --check classic-games.js
node --check table-games.js
python -m json.tool database.rules.json > /dev/null
```

Depois faça commit e push para a branch ligada à Vercel. O projeto mantém o dispatcher único `api/[...path].js`; a V22 não adiciona novas Serverless Functions.

Após o deploy, abra o site em janela anônima ou faça hard refresh (Ctrl+F5) para evitar arquivos JS/CSS em cache.

## 4. Roteiro de teste manual

Use contas diferentes em navegadores/perfis separados:

- Criar uma mesa privada e entrar com código.
- Criar uma mesa pública e conferir se aparece no diretório; confirmar que salas privadas não aparecem nessa lista.
- Enviar mensagens no chat e acompanhar como espectador.
- Atualizar a página durante uma partida e conferir a restauração da sessão.
- **Dominó tradicional:** testar ponta esquerda/direita por arrastar, seleção + botão alternativo e sequência longa com curvas.
- **Dominó Duplas:** quatro contas, parceiros nos assentos 1 e 3 contra 2 e 4; conferir placar da dupla.
- **Burrinho/Pescaria:** quatro contas (ou duas), três peças iniciais, compra unitária quando não houver jogada e passagem somente com monte vazio.
- **Truco:** quatro contas, duas duplas, manilha, aceitar/correr/aumentar e placar até 12.
- **Buraco:** duas contas individual e quatro contas em duplas.
- **Stop:** duas ou mais contas, enviar respostas e conferir validação de letra/duplicatas.
- **Desenho & Adivinhação:** conferir que somente o desenhista recebe a palavra, enquanto os demais veem o desenho e podem palpitar.
- **Batalha Naval:** duas contas, posicionar frotas, confirmar privacidade e jogar tiros.
- **Damas:** duas contas, testar movimento, captura obrigatória e múltiplas capturas.
- **Blackjack:** duas ou mais contas, cartas privadas, dealer, comprar/parar e dealer natural.
- **Paciência:** conferir compra, reciclagem, arrastar cartas para colunas/fundações, seleção por clique e desfazer.

## 5. Limitações que precisam ser consideradas

- O anfitrião permanece como processador da partida em seu navegador. Se ele fechar o navegador ou perder conexão por tempo prolongado, os turnos e temporizadores podem parar até a sessão ser restaurada. Não é uma arquitetura antitrapaça de servidor.
- Salas V21 antigas usam o protocolo anterior. A V22 não as converte automaticamente; crie novas salas após publicar a atualização.
- Buraco é uma modalidade casual inicial e precisa de validação com jogadores que usem as regras locais antes de ser divulgado como versão oficial de torneio.
- As salas são casuais, sem RP e sem dinheiro/apostas.
