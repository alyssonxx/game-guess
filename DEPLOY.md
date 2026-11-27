# Deploy Game Guess — V19.11.2

## Vercel Hobby

O projeto usa um único Serverless Function em `api/[...path].js`. Os handlers individuais ficam em `api-handlers/`, fora da pasta monitorada pelo roteador de funções da Vercel. Os endereços existentes continuam iguais, por exemplo `/api/quiz`, `/api/igdb`, `/api/kof-config` e `/api/asset`.

1. Mantenha a raiz do projeto como Root Directory na Vercel.
2. Preserve as variáveis de ambiente já configuradas no projeto (IGDB e outras integrações habilitadas).
3. Faça commit e push da pasta completa.
4. Na Vercel, aguarde o deploy de produção e valide `/api/cs16-config` (deve responder JSON) e os fluxos do site.

## Jogos Arcade

Samurai Shodown V Special, Marvel vs. Capcom e X-Men vs. Street Fighter iniciam o carregamento do EmulatorJS automaticamente ao abrir o player. KOF e Neo Bomberman mantêm o fluxo próprio já existente. A ROM e os dados do EmulatorJS são carregados no navegador; não é necessário aumentar o plano da Vercel para isso.
