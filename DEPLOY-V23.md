# Game Guess V23 — Aplicação e publicação

## O que é este pacote

Este ZIP é um aplicador para Windows. Os arquivos completos da V23 já estão versionados na branch:

`release/game-guess-v23-stop-termo-visual`

Extraia o conteúdo deste ZIP **na pasta raiz do clone local do Game Guess**, onde ficam `.git`, `index.html`, `firebase.js` e `package.json`.

## Passo a passo

1. Faça backup da pasta do projeto.
2. Extraia todos os arquivos do ZIP na raiz do repositório.
3. Execute `APLICAR-V23.bat`.
4. O script verifica o Git, guarda alterações locais em um stash de segurança, troca para a branch V23, atualiza os arquivos, instala dependências e executa os testes.
5. Se os testes passarem, a cópia local estará pronta para publicar.

O script não altera as configurações do Firebase nem suas variáveis de ambiente da Vercel. As regras do Realtime Database não foram alteradas nesta versão.

## Deploy na Vercel

### Preview

Se o projeto estiver conectado à Vercel pelo GitHub, o push da branch V23 gera um Preview Deployment automaticamente. Abra o projeto na Vercel e confira o último Preview antes de publicar.

### Produção pela Vercel CLI

Se a pasta já estiver vinculada ao projeto da Vercel (pasta `.vercel` presente), abra PowerShell na raiz e execute:

```powershell
npx vercel@latest --prod
```

O aplicador também aceita a opção `-DeployProduction`, mas exige que você confirme digitando `PUBLICAR`.

### Produção pelo GitHub

Para publicar a versão de produção pela integração Git, abra um Pull Request da branch V23 para `main`, confira o Preview e os testes do GitHub Actions e faça o merge.

## Testes incluídos

O fluxo executa `npm test`, que roda as verificações já existentes dos jogos de mesa, salas, jogos clássicos, cartas e GeoGuess. A V23 acrescenta testes de regressão para:

- Gabriel na categoria Nome com a letra G.
- Respostas gravadas antes do prazo e recebidas pelo anfitrião depois do prazo.
- Respostas posteriores ao prazo, que não pontuam.
- 10 pontos para resposta válida exclusiva e 5 para resposta válida repetida.
- Finalização idempotente, sem somar pontos novamente.

## Observações

- O Stop continua usando o navegador do anfitrião como processador da sala. Esta correção resolve a corrida de leitura das respostas e o encerramento com respostas pendentes, mas não transforma a arquitetura em um cronômetro serverless. Se o anfitrião fechar o navegador ou perder conexão, a sala pode esperar a reconexão.
- O Termo mantém a mecânica original de cinco casas, teclado e tentativas. A atualização atua na validação do dicionário para rejeitar melhor nomes próprios, siglas, personagens e títulos de jogos.
- Nenhum teste foi feito contra sua instância Firebase de produção. Faça um teste com duas contas em navegadores diferentes antes de usar uma sala real.
