# Game Guess V36.0.0

## Melhorias aplicadas

- Modo Clássico: erro IGDB persistente, retry e partida rápida offline com 36 jogos em ilustrações locais, limite de 12 falhas de imagem visível, pré-carregamento do próximo puzzle e navegação por teclado nas sugestões.
- Quiz: banco de perguntas em JSON próprio, histórico local/servidor para evitar repetição, teclas 1–4 e Enter, indicação visual ✓/✗, treino apenas com respostas erradas e sugestão de dificuldade na próxima partida.
- Termo: núcleo compartilhado `termo-core.js`; Termo X1 utiliza o mesmo dicionário, rejeita palavras inválidas, tem teclado virtual e físico e histórico de palavras recentes.
- Arcade: painel de ROM ausente com arquivo/pasta/guia, selo de estado por jogo e timeout explícito de 10 segundos para o carregamento do EmulatorJS. O controle virtual existente permanece com seu mapeamento salvo.
- Arena/Party: acesso com chamada para login, link de convite, armazenamento de sala para reconexão e ferramentas de desenho com desfazer, borracha, espessuras e touch-action.
- Paciência: salvar/continuar partida, recordes por compra de 1 ou 3 cartas, dica e navegação por teclado.
- Dominó: realce das peças válidas e resultados com peças remanescentes.
- Minijogos: Memória com 6/8/12 pares, recordes por nível, metas/ bônus diários e sequência; Mito ou Verdade sem repetição, explicação, placar por categoria e resultados compartilháveis; Conexão com pistas progressivas e pontuação 100/70/40.
- Ranking: cartões de estado vazio com ações para jogar ou entrar.
- Acessibilidade: uma região global `aria-live` para anúncios e foco visível.

## Itens que permanecem para uma etapa estrutural

- Blackjack continua sendo casual e sem apostas/fichas; dobrar e dividir não existem no motor atual. A tela informa isso com transparência. Não foram criadas apostas fictícias ou moedas locais que não sincronizam com a sala.
- Counter-Strike ainda não tem fonte confiável no projeto para quantidade de jogadores ao vivo/capacidade.
- Promoção automática do anfitrião da Party Room após 30 segundos exige protocolo de presença/lease no Firebase, não foi simulada no cliente.
- Filtros de ranking por período e por jogo, posição exata fora do Top 100, unificação total do catálogo, divisão de `table-games.js`, fusão das 15 folhas CSS e carregamento lazy dos módulos ficam para uma etapa dedicada com testes de ponta a ponta.
- O fallback offline usa ilustrações SVG locais dos jogos, não capas oficiais protegidas por direitos ou imagens reais IGDB.

## Preservação

A alteração deve ser integrada sobre a árvore atual de `main`, sem remover ou regravar nenhum binário em `roms/` ou `qsound.bin`.
