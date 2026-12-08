# Deploy Game Guess V21.0.0 — Vercel Hobby

Use este guia como atalho para a documentação completa da atualização.

1. Faça backup da versão publicada.
2. Substitua o conteúdo do repositório pelo projeto V21.0.0.
3. Preserve as variáveis de ambiente existentes na Vercel, especialmente `IGDB_CLIENT_ID` e `IGDB_CLIENT_SECRET`.
4. Publique o código no branch conectado à Vercel e aguarde o deploy.
5. No Firebase Console do mesmo projeto, abra **Realtime Database → Rules**, publique o arquivo `database.rules.json` incluído nesta versão e clique em **Publish**. A publicação das regras é necessária para corrigir a criação de salas KOF e habilitar as mesas de Blackjack e Dominó.

A estrutura continua usando apenas o dispatcher `api/[...path].js`; não foram adicionadas novas Serverless Functions.

Consulte [`DEPLOY-V21.md`](DEPLOY-V21.md) para os passos detalhados, testes e limitações das mesas online.
