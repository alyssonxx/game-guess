# Notas da versão — Game Guess V21.1.0

### Paciência
- Corrigido o ID de inicialização do renderizador: `ggSolBoard` foi trocado pela verificação dos elementos existentes, em especial `ggSolTableau`.
- As cartas agora são desenhadas com naipes e valores visíveis, figuras para J/Q/K, verso estampado e realce de seleção.
- Pilhas do tabuleiro calculam a altura conforme cartas abertas/fechadas para evitar sobreposição incorreta.
- A mesa recebeu feltro verde e acabamento de madeira.

### Blackjack
- Novo visual de mesa oval de cassino, sem apostas ou dinheiro real.
- Dealer, assentos, cartas, placar individual e controles em áreas distintas.
- Versos e faces das cartas receberam acabamento visual de cartas físicas.

### Dominó
- Novo tabuleiro de feltro com acabamento em madeira.
- Peças com pontos desenhados em padrão de dominó, não números de texto.
- Suporte de peças do jogador e assentos de mesa.
- Sequência central com rolagem horizontal para mesas longas.

### Compatibilidade
- Mantidos os motores dos jogos, os caminhos de Firebase e as regras de privacidade da V21.0.0.
- Atualizados os parâmetros de cache dos arquivos CSS e JS dos jogos para `21.1.0`.
- Mantido o dispatcher único da Vercel.
