# Deploy V49 — Game Guess

Esta versão inclui uma função de backend nova dentro de `api-handlers/`, mas mantém o dispatcher único `api/[...path].js`. Não há uma nova Serverless Function no diretório `api/`.

## Pré-requisitos

Na Vercel, configure no ambiente de Preview e no de Production:

- `FIREBASE_SERVICE_ACCOUNT_JSON`: conteúdo JSON completo da chave de uma conta de serviço Firebase Admin.
- `FIREBASE_DATABASE_URL`: URL do Realtime Database do mesmo projeto Firebase.

A conta de serviço deve ter permissão administrativa para ler e gravar os nós competitivos. Guarde os valores somente como Environment Variables de servidor. Nunca use prefixo `NEXT_PUBLIC_`, nunca coloque a chave em `firebase-config.js` e nunca faça commit dela.

## Preview recomendado

1. Use um projeto Firebase de teste separado da base de produção.
2. Cadastre as duas variáveis acima no ambiente Preview, apontando para esse projeto de teste.
3. Publique as regras V49 do `database.rules.json` no Realtime Database de teste.
4. Faça deploy da branch `fix/security-audit-2026-12-29` para Preview.
5. Execute `npm test` no CI e valide a interface com duas contas distintas.

Cenários mínimos:

- Uma partida confirmada pelos dois participantes deve aplicar RP uma vez para cada jogador.
- Repetir a chamada de liquidação não pode duplicar RP, moedas nem XP do passe.
- Um único voto ou dois votos divergentes não podem finalizar a partida.
- Uma desistência só pode ser gravada pelo jogador que desistiu.
- A vitória por desconexão deve ser recusada antes de 45 segundos e aceita depois do prazo, quando a presença do adversário está marcada como desconectada.
- Compra, equipar cosmético, desafio, torneio e recompensa de temporada devem alterar o perfil pelo backend.
- Tentativas de gravar diretamente RP, saldo, recompensas e ranking pelo SDK do navegador devem receber `PERMISSION_DENIED`.

## Produção

1. Faça backup dos dados e das regras atuais do Realtime Database.
2. Cadastre e valide as variáveis de ambiente de Production na Vercel.
3. Faça merge da branch V49 e aguarde o deploy do frontend e do endpoint no mesmo commit.
4. Publique o arquivo completo `database.rules.json` V49 em Firebase Console → Realtime Database → Rules.
5. Faça smoke test com duas contas reais de teste antes de reabrir a competição.

Não publique somente as regras sem o backend e o frontend V49: as versões antigas do navegador gravavam diretamente os nós que agora são protegidos.

## Limite conhecido

Os placares gerais de jogos cujo resultado ainda é calculado apenas no navegador foram colocados em modo somente leitura para impedir falsificação direta. A pontuação histórica existente é preservada. É necessário implementar validação server-side individual nesses modos antes de reativar a gravação de novos resultados gerais.
