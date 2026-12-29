# Game Guess V49.0.0 — Segurança competitiva e economia Arcade

Correção do encerramento e apuração do Stop, validação semântica por categoria, prevenção de respostas após o prazo, limpeza do tabuleiro ao entrar em uma nova sala e identificação automática do jogo pelo código.


Atualização V22 sobre a base V21.1.0. Mantém os jogos, o Arcade, o Quiz, o sistema competitivo existente e as integrações já presentes. A atualização amplia a área de mesas e desafios com novos jogos online, visual premium e uma infraestrutura compartilhada de salas.

## Jogos

- **Paciência (Klondike):** jogo individual com 52 cartas, monte, descarte, quatro fundações, sete colunas, desfazer, cronômetro, movimento automático para fundação e arrastar/soltar.
- **Blackjack:** mesa de cassino sem apostas, dealer e até quatro jogadores. As cartas de cada participante são distribuídas em caminho privado.
- **Dominó:** tradicional, Duplas (2 contra 2) e Burrinho/Pescaria (três peças iniciais por jogador). A mesa usa sequência em serpentina, zoom e arrastar/soltar para escolher a extremidade.
- **Truco Paulista:** quatro jogadores, duas duplas, manilhas, pedidos de truco e pontuação até 12.
- **Buraco Aberto:** partidas individuais com dois jogadores ou em duplas com quatro jogadores.
- **Stop / Adedonha:** de 2 a 8 jogadores, categorias configuráveis, respostas privadas, cronômetro e pontuação por resposta válida/duplicada.
- **Desenho & Adivinhação (Gartic-like):** de 2 a 8 jogadores, palavra privada para quem desenha, traços sincronizados e palpites.
- **Batalha Naval:** dois jogadores, tabuleiro 10×10, posicionamento manual ou automático e frotas armazenadas em caminho privado por jogador.
- **Damas Brasileiras:** dois jogadores, captura obrigatória, captura para trás com peças comuns e dama voadora.

## Infraestrutura de mesas

- Salas públicas e privadas por código.
- Diretório separado que lista somente metadados de salas públicas.
- Convite compartilhável por link/código.
- Chat, espectadores, histórico individual e restauração da sessão após atualização/recarregamento da página.
- Dados privados de mão/frota em caminhos por jogador.
- O dispatcher único `api/[...path].js` foi preservado; não foram adicionadas Serverless Functions.

## Instalação e publicação

Leia `DEPLOY-V22.md`. Esta versão altera as regras do Realtime Database: publique o arquivo completo `database.rules.json` em Firebase Console → Realtime Database → Rules. Não cole esse arquivo em Storage Rules.

## Testes locais

Execute `npm test`. O fluxo inclui verificações de sintaxe, testes de segurança do serviço Arcade, regressões da Academia, ranking, Termo, Stop, Quiz, jogos de mesa, salas, GeoGuess e responsividade. A suíte não substitui testes de partidas reais com duas contas no Firebase.

## Limitações conhecidas da primeira V22

- As salas são casuais. O navegador do anfitrião processa e publica a evolução da partida; isso não equivale a uma Cloud Function autoritativa e não oferece proteção completa contra um anfitrião malicioso. Não use RP, apostas ou dinheiro real nessas salas.
- O Buraco Aberto está implementado como modalidade casual inicial. Não contempla ainda todas as variações oficiais de pontuação, curingas, três vermelhos, canastras limpas/sujas e regras de torneio.
- Blackjack nesta versão usa comprar/parar, dealer e comparação de mãos; divisão, seguro, dobra e apostas não estão incluídos.
- Damas implementa captura obrigatória e dama voadora, mas ainda não tem prioridade de maior sequência de capturas nem adjudicação automática de empate por repetição.
- A conexão do anfitrião precisa permanecer ativa para processar turnos, temporizadores e entradas. A sessão é restaurada no mesmo navegador após uma reconexão.

## Histórico

- **V22.0.1:** correção do timer/apuração Stop, validação de categorias, pontuação 10/5/0, limpeza de tabuleiro entre salas e associação do código ao jogo real.
- **V22.0.0:** Premium Table Games, Truco Paulista, Buraco Aberto, Stop, desenho/adivinhação, Batalha Naval, Damas; Dominó tradicional/duplas/Burrinho; salas públicas/privadas, chat, histórico, espectadores, reconexão e privacidade de mãos/frotas; drag-and-drop de Paciência e Dominó.
- **V21.1.0:** mesas visuais para Paciência, Blackjack e Dominó; correção do renderizador de cartas de Paciência.
- **V21.0.0:** Paciência, Blackjack e Dominó; primeira infraestrutura de mesas; correção da criação de salas KOF.


## Segurança competitiva — V49

RP, vitórias/derrotas do Arcade, moedas, desbloqueios, loja e recompensas agora são calculados pelo endpoint autenticado `/api/arcade-authority`, atendido pelo dispatcher único `api/[...path].js`. O navegador não pode gravar diretamente os registros de ranking, liquidação, recompensas ou histórico competitivo canônico.

**Antes de publicar:** configure na Vercel as variáveis de servidor `FIREBASE_SERVICE_ACCOUNT_JSON` e `FIREBASE_DATABASE_URL` com a conta de serviço do mesmo projeto Firebase; publique o `database.rules.json` desta versão em Realtime Database → Rules. A conta de serviço nunca deve ser exposta em variáveis `NEXT_PUBLIC_*` nem enviada ao navegador. Veja [SECURITY-ARCADE.md](SECURITY-ARCADE.md).

O histórico geral legado de jogos que ainda calculam resultados no navegador permanece somente leitura no ranking público. Esses jogos precisam de validação server-side própria antes de voltar a atualizar pontuação pública com garantia de integridade.
