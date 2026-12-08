# Game Guess V21.0.0

Atualização V21.0.0 sobre a base V20.0.0 com três jogos clássicos: **Paciência (Klondike)**, **Blackjack Online** e **Dominó Online**. Blackjack e Dominó usam mesas privadas no Firebase Realtime Database para até quatro jogadores; Paciência é solo.

Também corrige a regra de `winnerUid` em `fightRooms`, que impedia a criação inicial de salas KOF quando o campo começava vazio. Para ativar as correções de KOF e as mesas online, publique o `database.rules.json` desta versão em **Realtime Database → Rules**.

Leia `DEPLOY-V21.md` antes de publicar. O Arcade Ranked, os torneios e os jogos existentes foram preservados. Os novos jogos de cartas são casuais e não concedem RP.

## Histórico

- **V21.0.0:** Paciência, Blackjack e Dominó; salas online de cartas para até 4 pessoas; regras privadas para mãos/baralho; correção da criação de salas KOF.
- **V20.0.0:** hub de novos jogos, Party Room, progressão geral e cartões compartilháveis.
