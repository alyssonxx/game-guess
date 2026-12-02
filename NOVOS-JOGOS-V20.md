# Game Guess V20.0.0 — Novos jogos, Party Room e progressão

## Fase 1 — Consolidar a experiência
- Novo bloco de destaque para o Desafio Global do Dia.
- Cartões diretos para os novos modos e para a Party Room.
- Atalhos de torneios e desafios competitivos mantidos ligados aos módulos existentes.
- GeoGuess e Avatar 3D foram retirados da navegação principal/telas de entrada desta atualização; os arquivos históricos permanecem no repositório para facilitar rollback.
- Corrigidos os rótulos dos núcleos de Marvel vs. Capcom e X-Men vs. Street Fighter para FBNeo.

## Fase 2 — Novos jogos
- **Adivinhe o Jogo:** 10 rodadas por partida, capas/screenshot da IGDB, pistas progressivas, pontuação, banco reserva local e modo Desafio do Dia determinístico por data UTC.
- **Desenho Relâmpago:** quadro de desenho responsivo com mouse e toque; em Party Room, o anfitrião desenha e os demais enviam palpites.
- **Termo X1:** modo de palavra de cinco letras com seis tentativas e feedback no estilo Wordle.
- Pontos dos novos modos são amistosos; não concedem RP do Arcade Ranked.

## Fase 3 — Experiência social
- **Party Room:** salas privadas com código para até 8 jogadores.
- Criação, entrada, presença por lista de jogadores, respostas sincronizadas e observação somente leitura.
- Jogos disponíveis na sala: Adivinhe o Jogo, Desenho Relâmpago e Termo X1 (corrida para acertar a palavra).
- O criador controla o início das rodadas; as respostas corretas encerram a rodada e concedem pontos casuais ao vencedor. O anfitrião precisa permanecer conectado durante a partida; a resposta secreta é restaurada na mesma sessão do navegador após uma atualização da página.
- A sala expira após 90 minutos; a rodada padrão tem 60 segundos.

## Fase 4 — Progressão e competição
- XP global adicional dos novos desafios, com níveis a cada 250 XP; vitórias na Party Room concedem +75 XP casual por rodada vencida.
- Estatísticas sincronizadas no perfil Firebase: partidas de Adivinhe o Jogo, vitórias, recorde diário, XP e estatísticas de Termo X1.
- Conquistas secretas para partida perfeita sem pistas e vitória de Termo em uma tentativa.
- Cartão de resultado em PNG compartilhável/salvável.
- Os torneios, ranking, temporadas e desafios Arcade existentes continuam sendo o sistema competitivo oficial.

## Configuração necessária
1. Publique o arquivo `database.rules.json` atualizado nas Realtime Database Rules do Firebase.
2. Mantenha as configurações Firebase já usadas pelo Game Guess.
3. Para capas e imagens dinâmicas, configure `IGDB_CLIENT_ID` e `IGDB_CLIENT_SECRET` no Vercel, como já exigido pelo restante do projeto. Sem essas chaves, Adivinhe o Jogo usa o banco reserva local.
4. Os usuários precisam entrar em suas contas para criar ou participar de Party Rooms. O modo de observação também requer login.

## Limitações conhecidas
- A Party Room é casual e não é protegida contra trapaça de cliente; por isso não altera RP, ranking oficial ou premiações de torneio.
- O Desafio Global do Dia entrega a mesma pergunta a todos por data UTC, mas o recorde mostrado é individual/sincronizado no perfil; ainda não existe uma tabela global diária validada no servidor.
- A integração de torneios é a infraestrutura Arcade existente (X1 de luta). Não foram criados torneios automáticos para os três minijogos.
- Nenhuma ROM comercial foi adicionada. Títulos como Metal Slug 3, Cadillacs and Dinosaurs e Final Fight exigem arquivos e direitos de distribuição próprios.
