# Game Guess V22.0.0 — Premium Table Games

## Dominó

- **Tradicional:** 2–4 jogadores, jogo individual.
- **Duplas:** 4 jogadores; assentos 1 e 3 formam a dupla A, assentos 2 e 4 formam a dupla B; meta inicial de 50 pontos.
- **Burrinho/Pescaria:** 2–4 jogadores, exatamente três peças iniciais por pessoa; quem não pode jogar compra uma peça de cada vez; com o monte vazio, passa se não tiver jogada.
- Tabuleiro em feltro premium, sequência serpentina que alterna orientação horizontal/vertical, zoom, arrastar/soltar, seleção e botões de encaixe como alternativa.

## Novos jogos

- **Truco Paulista:** quatro jogadores em duplas; manilha determinada pela vira; pedir truco/6/9/12; partida até 12 tentos.
- **Buraco Aberto:** dois jogadores individuais ou quatro em duplas; compra, descarte, jogos e canastras em versão casual simplificada.
- **Stop / Adedonha:** 2–8 jogadores; letra aleatória, até 12 categorias, envio privado e pontuação de 10 por resposta única válida, 5 por duplicada e zero para inválida/vazia.
- **Desenho & Adivinhação:** 2–8 jogadores; desenhista recebe uma palavra privada, traços sincronizados, palpites e pontos por velocidade.
- **Batalha Naval:** dois jogadores, tabuleiro 10×10, frotas de 5/4/3/3/2 casas, posicionamento manual ou aleatório; a frota é enviada por entrada privada de jogador, não pelo log público de ações.
- **Damas Brasileiras:** dois jogadores, tabuleiro 8×8, captura obrigatória, captura para trás com peças comuns e dama voadora.

## Melhorias nos jogos existentes

- **Paciência:** Klondike com 52 cartas físicas, quatro fundações, sete colunas, cronômetro, contador de movimentos, desfazer, auto-movimento para fundação, animações e arrastar/soltar; clique + seleção continua disponível.
- **Blackjack:** mesa de cassino com dealer e áreas por jogador; cartas privadas; mãos naturais de 21 são tratadas como paradas; dealer com 21 natural encerra a rodada imediatamente.
- **Dominó:** novo suporte a variações, mão de jogador, organização dinâmica e arrastar por mouse/toque.

## Infraestrutura compartilhada

- Salas públicas e privadas por código; somente salas públicas entram em `tableRoomPublic`.
- Chat, convites, espectadores e histórico por jogador.
- Restauração da sala via `sessionStorage` no mesmo navegador.
- Cartas, respostas do Stop e frotas da Batalha Naval em caminhos privados de usuário.
- Salas privadas não são listadas no diretório público; o acesso é pelo código de convite.
- Nenhuma nova Serverless Function foi criada.

## Observações importantes

- O motor de salas é host-authoritative no navegador: o anfitrião distribui cartas, processa ações e atualiza o estado. Isso não oferece proteção completa contra manipulação pelo próprio anfitrião. Uma versão competitiva futura deve mover a lógica crítica para Cloud Functions/servidor.
- O Buraco é deliberadamente uma implementação casual inicial, não um árbitro completo de todas as regras oficiais/regionais (incluindo pontuação integral, três vermelhos, variantes de curinga e desempates).
- Blackjack não implementa apostas, divisão, seguro ou dobra.
- Damas ainda não aplica prioridade da maior sequência de captura e não adjudica empate por repetição.
- As salas não concedem RP e não permitem apostas ou dinheiro real.
