# Segurança do Arcade — V49

## O que mudou

O navegador não é mais autoridade para RP, saldo de moedas, recompensas, desbloqueios, liquidações de partidas nem ranking público do Arcade.

O único caminho de escrita desses dados é `POST /api/arcade-authority`, atendido pelo dispatcher já existente `api/[...path].js`. O endpoint verifica o Firebase ID token no servidor, valida a partida finalizada, calcula o RP e aplica as recompensas com transações do Realtime Database Admin.

As regras do Realtime Database agora negam escrita do cliente em:

- `leaderboard/$uid` e `rankedSeasons/$seasonId/leaderboard/$uid`;
- `arcadeRankedPlayers`, `arcadeRankedMatches` e `arcadeRankedInbox`;
- `arcadeRewardProfiles` e `arcadeSeasonHistory`;
- `competitiveMatches` e `arcadeRankedLocks`.

Votos de resultado continuam sendo enviados pelos dois participantes. Desistência só pode ser registrada pelo jogador que desiste. Vitória por desconexão exige que o adversário esteja marcado como desconectado e que o prazo de 45 segundos tenha expirado.

A liquidação é idempotente: cada código de partida é aplicado uma única vez em cada perfil. Desafios diários/semanais e recompensas de colocação consultam o histórico canônico criado pelo servidor.

## Configuração obrigatória na Vercel

No mesmo projeto Firebase usado pelo site, configure estas variáveis de ambiente como **Environment Variables de servidor** (Production e Preview, conforme o ambiente que for testar):

- `FIREBASE_SERVICE_ACCOUNT_JSON`: JSON completo da conta de serviço Firebase Admin.
- `FIREBASE_DATABASE_URL`: URL do Realtime Database do projeto.

A conta de serviço precisa ter acesso de administrador ao Realtime Database. Nunca exponha o JSON em variáveis `NEXT_PUBLIC_*`, arquivos JavaScript do navegador, commits, ou arquivos públicos do site. Não coloque o JSON em `firebase-config.js`.

O endpoint também usa o pacote `firebase-admin` já declarado nas dependências.

## Publicação segura

1. Configure as variáveis no ambiente Preview da Vercel.
2. Publique o arquivo completo `database.rules.json` no Firebase Console → Realtime Database → Rules.
3. Faça deploy da branch V49 para um Preview, sem fazer merge na `main`.
4. Teste com duas contas em navegadores diferentes: vitória confirmada pelos dois jogadores, desistência, desconexão com menos de 45 segundos, desconexão após 45 segundos, compra, equipar item, recompensa de desafio e tentativa de alterar RP/moedas diretamente no SDK.
5. Só depois da aprovação no Preview, faça o merge e publique em produção.

**Atenção:** regras novas bloqueiam os antigos writes diretos do navegador. A versão nova do frontend e o backend V49 precisam ser implantados juntos. Não publique apenas as regras com o frontend antigo.

## Observação sobre os rankings legados

Os registros gerais de jogos cujo resultado ainda é calculado exclusivamente no navegador passam a ser somente leitura no ranking público. A pontuação histórica já existente é preservada, mas esses modos precisam de validação server-side específica antes de voltarem a enviar novos resultados confiáveis. O RP do Arcade e os rankings por jogo de luta são processados pelo servidor.
