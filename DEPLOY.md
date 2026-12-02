# Deploy Game Guess V20.0.0 — Vercel Hobby

## Estrutura

O projeto continua usando um dispatcher único em `api/[...path].js`. Os handlers individuais ficam em `api-handlers/`, fora da pasta de roteamento de funções da Vercel. Esta atualização não cria novas Serverless Functions, preservando a estrutura usada para evitar o limite de funções do plano Hobby.

## Publicação

1. Faça backup da versão publicada.
2. Substitua os arquivos do repositório pela pasta completa desta versão.
3. Preserve as variáveis de ambiente existentes na Vercel, especialmente `IGDB_CLIENT_ID` e `IGDB_CLIENT_SECRET`.
4. Faça commit e push para a branch ligada ao deploy de produção.
5. Confirme o deploy e abra a página inicial em uma janela anônima para evitar cache antigo.

## Firebase Realtime Database

1. Abra o Firebase Console do projeto usado pelo Game Guess.
2. Entre em Realtime Database → Rules.
3. Publique o conteúdo do arquivo `database.rules.json` desta versão.
4. Confirme que o login e o perfil continuam funcionando.
5. Teste criação de Party Room, entrada por código, envio de palpite, desenho, observação e saída de participante.

A Party Room exige usuário autenticado e usa salas casuais de até 8 pessoas. O anfitrião deve permanecer conectado durante as rodadas. Não conceder RP a esses resultados: não são partidas competitivas validadas no servidor.

## IGDB

O modo Adivinhe o Jogo consulta o endpoint existente `/api/igdb`. Com as variáveis IGDB configuradas, utiliza imagens e dados de jogos; sem elas, usa um banco reserva local.

## Verificações após publicar

- Página inicial e navegação mobile.
- Adivinhe o Jogo (carregamento das imagens, respostas e resultado).
- Desenho Relâmpago (mouse e toque).
- Termo X1.
- Party Room com duas contas reais em dispositivos/navegadores diferentes.
- Ranking, torneios e jogos Arcade já existentes.

Nenhuma ROM comercial nova foi incluída nesta atualização. A inclusão de títulos como Metal Slug 3, Cadillacs and Dinosaurs ou Final Fight depende de arquivos e direitos de distribuição próprios.
