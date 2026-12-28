# BlocoFogo Competitivo — Servidor (fases 2 e 3)

Servidor autoritativo do duelo 1x1 e do modo **Bomba 5x5**: salas por código,
movimento e tiro validados no servidor, anti-wallhack por linha de visão e
lag compensation. No site, o Bomba 5x5 joga contra bots; o multiplayer real
deste servidor entra quando o deploy acontecer.

**Node.js puro, zero dependências externas** — HTTP e WebSocket (RFC 6455)
implementados à mão sobre os módulos nativos. Não precisa de `npm install`.

## Arquivos

| Arquivo | O que é |
|---|---|
| `server.js` | O servidor inteiro (HTTP, WebSocket, simulação, salas) |
| `bfcomp-shared-v1.js` | Cópia idêntica do módulo compartilhado do cliente (tabelas de armas, `MOVE`, `spread`, `damage`), carregada via `fs` + `vm`. Para atualizar as regras, substitua a cópia pela versão nova. |
| `test.js` | Teste de integração do duelo com 2 clientes WebSocket crus (sem libs) |
| `test-bomb.js` | Teste do modo Bomba com 4 clientes simulados (2x2): compra/economia, plant, defuse, tiro, explosão, troca de lados |
| `Dockerfile` | Imagem mínima `node:20-alpine` |
| `package.json` | Scripts `start`/`test`, sem dependências |

## Rodar localmente

```bash
node server.js          # ou: npm start
# [blocofogo-1x1] ouvindo em 0.0.0.0:8080
curl http://localhost:8080/health
# {"ok":true,"service":"blocofogo-1x1",...}
```

## Testar

```bash
node test.js            # duelo 1x1 (npm test)
node test-bomb.js       # bomba 5x5 (npm run test:bomb)
```

Sobe o servidor numa porta livre (com countdown acelerado via variáveis de
ambiente), conecta dois clientes WebSocket crus e verifica: health, criação
de sala, reconexão por token, entrada por código, ping/pong, `enemy: null`
sem linha de visão, movimento validado, tiro na cabeça, munição e placar.
Saída `0` = passou.

## Modo Bomba 5x5 (fase 3)

Mesmo processo/porta do duelo; a sala nasce com `mode: "bomb"`:

- `{t:"create", mode:"bomb", target:13, name}` — `target` = rounds p/ vencer
  (13 padrão; 5 = versão curta). Criador entra de atacante (ou `team:"def"`).
- `{t:"join", code, name, team?}` — até 10 jogadores, times balanceados
  (5 atacantes / 5 defensores). Com 10, a partida começa sozinha; antes
  disso, o criador manda `{t:"start"}` (mínimo 1x1, útil p/ testar).
- Fases: `buy` (20 s, jogadores parados) → `live` (100 s) → `planted`
  (fusível 35 s) → `roundEnd` (6 s) → próxima compra; troca de lados após
  `target-1` rounds (economia zera em $800); `matchEnd` ao atingir o alvo.
- `{t:"buy", item}` — arma da tabela compartilhada ou `escudo-leve` ($400/25)
  / `escudo-pesado` ($1000/50), validado por saldo e fase. Resposta
  `{t:"buyResult", ok, money, shield, primary, secondary}`.
- `{t:"input", ..., interact:true}` parado planta (4 s, dentro do local
  A/B, com a bomba) ou desarma (7 s, perto da bomba plantada).
- `{t:"drop"}` dropa a arma da mão p/ aliado (pegar = passar por cima, slot
  livre); bomba caída idem p/ atacantes. `{t:"shoot"/"reload"}` iguais ao
  duelo, com posse da arma validada (só atira com o que comprou).
- Economia (módulo compartilhado): vitória $3000, derrota $1900→$2400→$2900,
  eliminação $200, plantar $300 (+$800 p/ equipe se plantar e perder),
  desarmar $300, teto $9000. Quem morre perde arma/escudo; quem sobrevive
  mantém. Resumo de ganhos por jogador no evento `roundEnd`.
- Snapshot `state` com `mode:"bomb"`: `you` (dinheiro/escudo/armas/bomba),
  `allies` sempre, `enemies` **só com linha de visão** (anti-wallhack),
  `bomb` (estado/local; posição exata p/ atacantes ou com visão), `drops`,
  placar/round/alvo. Eventos: `roundStart`, `roundLive`, `plant`, `defuse`,
  `explosion`, `kill`, `shot`, `drop`, `pickup`, `bombDropped`, `bombPickup`,
  `halftime`, `roundEnd`, `matchEnd`, `playerJoined`, `playerLeft`.
- Mapa Porto de Blocos e regras vêm de `bfcomp-shared-v1.js` (`MAPS`,
  `BOMB_RULES`, `ECONOMY`) — o mesmo arquivo do cliente contra bots.
- Tempos ajustáveis p/ teste via ambiente: `BF_BOMB_BUY_MS`,
  `BF_BOMB_ROUND_MS`, `BF_BOMB_FUSE_MS`, `BF_BOMB_PLANT_MS`,
  `BF_BOMB_DEFUSE_MS`, `BF_BOMB_ROUND_END_MS` (padrões = regras do jogo).
- Desconexão no meio do round: o jogador cai (dropa bomba/arma), a vaga fica
  reservada por 2 min p/ reconexão por token; a partida não pausa.

## Deploy gratuito no Northflank

O Northflank tem um plano gratuito (sandbox) suficiente para este servidor,
que é um único processo Node leve. Confira as condições atuais do plano na
hora de criar a conta — limites de planos gratuitos mudam.

1. Crie a conta em <https://northflank.com> e um **Project** novo
   (ex.: `blocofogo`).
2. Dentro do projeto, **Create service → Combined service** (build + deploy).
3. **Source:** conecte o repositório Git que contém esta pasta
   (`bfcomp-fase2/server`) ou use a opção de deploy a partir de Dockerfile.
   - Se o repositório for o do site, aponte o **Dockerfile path** /
     contexto de build para `bfcomp-fase2/server/Dockerfile`.
4. **Build:** método *Dockerfile* (o `Dockerfile` desta pasta já está pronto;
   não há etapa de `npm install`).
5. **Porta:** exponha a porta **8080** como porta pública HTTP. O servidor lê
   `process.env.PORT` (padrão 8080) e escuta em `0.0.0.0`, então se a
   plataforma injetar outra porta via `PORT`, funciona igual.
6. **Health check:** caminho `GET /health` (responde `{"ok":true,...}`).
7. **Recursos:** o menor tamanho disponível basta (1 instância; **não**
   escale para várias réplicas — as salas vivem na memória do processo).
8. Faça o deploy e pegue a URL pública do serviço. O cliente conecta em
   `wss://<sua-url-do-servico>/` (o Northflank termina o TLS e repassa o
   upgrade WebSocket para o container).

Observações do plano gratuito: pode haver limite de horas/recursos e a
instância pode ser reiniciada pela plataforma; como o estado é em memória,
um reinício derruba as salas abertas (os jogadores criam outra sala). Para
jogar com amigos, isso é aceitável; para algo sério, uma VPS pequena ou o
plano pago resolvem.

Alternativa rápida sem conta nova: qualquer host que rode um container ou um
processo Node com WebSocket serve (Fly.io, Railway, Render, VPS) — o único
requisito é manter o processo sempre ligado e expor a porta.

## Variáveis de ambiente

| Variável | Padrão | Uso |
|---|---|---|
| `PORT` | `8080` | Porta HTTP/WebSocket |
| `BF_COUNTDOWN_MS` | `3000` | Countdown antes de cada round |
| `BF_ROUND_MS` | `100000` | Duração do round (100 s) |
| `BF_ROUND_END_MS` | `3000` | Pausa entre rounds |
| `BF_ROUNDS_TO_WIN` | `5` | Rounds para vencer a partida |

As `BF_*` existem principalmente para o teste rodar rápido; em produção,
deixe os padrões.

## Protocolo (JSON sobre WebSocket)

Convenções: `yaw=0` olha para `-z`; direção da mira
`(-sin(yaw)·cos(pitch), sin(pitch), -cos(yaw)·cos(pitch))`; `pitch` positivo
= mirar para cima; `mx`/`mz` em `-1..1` relativos à mira (`mz=1` frente,
`mx=1` direita). Posição do jogador = pés; olho a `MOVE.alturaOlho` (1,62 m).

### Cliente → servidor

```jsonc
{"t":"create","name":"Alice"}
{"t":"join","code":"ABC123","name":"Bob"}
{"t":"reconnect","code":"ABC123","token":"<token recebido>"}
{"t":"input","seq":42,"mx":0,"mz":1,"yaw":-1.57,"pitch":0,
 "jump":false,"crouch":false,"slow":false,"weapon":"classica"}  // ~30 Hz
{"t":"shoot","weapon":"classica","yaw":-1.57,"pitch":0}
{"t":"reload"}
{"t":"ping","ts":1735400000000}
```

### Servidor → cliente

```jsonc
{"t":"created"|"joined","code":"ABC123","token":"...","you":0,
 "map":{"bounds":[36,24],
        "boxes":[{"x":0,"z":0,"w":2,"d":8,"h":3,"mat":"concreto"}],
        "spawns":[[-16,0,-1.57],[16,0,1.57]]}}
{"t":"state","tick":1234,"phase":"waiting|countdown|live|roundEnd|matchEnd",
 "timeLeft":87.5,"score":[2,1],
 "you":{"x":0,"y":0,"z":0,"yaw":0,"hp":100,"alive":true,
        "weapon":"classica","ammo":11,"reserve":48,"reloading":false},
 "enemy":null}   // ou {x,y,z,yaw,pitch,hp,alive,weapon} — só com linha de visão
{"t":"shot","from":0,"hit":true,"dmg":77,"region":"cabeca","x":16,"y":1.5,"z":9}
{"t":"roundEnd","winner":0,"score":[1,0]}     // winner null = empate no tempo
{"t":"matchEnd","winner":0,"score":[5,2]}
{"t":"opponentJoined","name":"Bob"}
{"t":"opponentLeft"}
{"t":"pong","ts":1735400000000}
{"t":"error","msg":"Sala não encontrada. Confira o código."}
```

## Como o servidor valida (anti-trapaça)

- **Movimento simulado no servidor** a 64 Hz a partir dos inputs: vetor
  clampado, velocidade por `MOVE` (andar/devagar/agachado) × velocidade da
  arma, colisão AABB com caixas e limites, pulo/gravidade de `MOVE`.
  Input velho (>300 ms) = jogador parado.
- **Anti-wallhack:** o snapshot (32 Hz) só inclui `enemy` se houver linha de
  visão livre (raio olho→olho ou olho→peito contra as caixas). Sem visão,
  `enemy: null` — o cliente não recebe a posição.
- **Tiro hitscan no servidor:** cadência, munição/recarga e arma na mão
  validadas na tabela compartilhada; ângulo do tiro precisa estar perto da
  mira reportada; espalhamento por `BFCompShared.spread` conforme
  velocidade/ar/agachado; dano por `BFCompShared.damage` (região, distância,
  penetração). Esferas cabeça/corpo/pernas; penetração leve em caixas de
  `madeira` com fator `arma.penetracao` por caixa; concreto/metal bloqueiam.
- **Lag compensation:** histórico de posições de 1 s; o tiro rebobina o
  inimigo por metade do RTT estimado (medido pelos ping/pong do WebSocket),
  limitado a 200 ms.
- **Reconexão:** token por jogador; a vaga fica guardada por 2 min, a
  partida pausa (`phase:"waiting"`) e retoma de onde parou. Depois de
  2 min, quem ficou vence por W.O.
- Limites de protocolo: frames do cliente precisam vir mascarados
  (RFC 6455), payload máximo de 64 KB, até 240 mensagens/s por conexão,
  conexão silenciosa por 35 s é derrubada.

## Partida

Countdown de 3 s quando os dois entram → rounds de 100 s (eliminação ou
tempo; no tempo, vence quem tem mais HP, empate não pontua) → respawn e
munição cheia a cada round → primeiro a 5 rounds vence. A arma é a do
`input.weapon`, validada na tabela (trocar cancela recarga e tem 250 ms de
tempo de saque).

## Limites conhecidos

- Estado em memória, processo único: sem persistência, sem escala
  horizontal, reinício derruba as salas.
- Sem contas/elo/matchmaking (fases seguintes da arquitetura).
- Sem economia/loja: qualquer arma da tabela pode ser escolhida pelo input.
- Predição/interpolação são responsabilidade do cliente; o servidor manda
  snapshots completos a 32 Hz (sem delta-compressão nesta fase).
- O RTT é estimado pelos ping/pong do WebSocket a cada 2 s; a interpolação
  do cliente (ex.: 100 ms) não entra na conta do rewind.
