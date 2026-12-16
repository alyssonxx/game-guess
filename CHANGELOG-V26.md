# Game Guess V26.0.0

## Biblioteca e jogos
- A biblioteca recebe **Quem sou eu?** e **Conexão**.
- “Adivinhe o Jogo” passa a se chamar **Imagem Misteriosa**, mantendo o modo existente de capas e pistas.
- Os recursos anteriores de Quiz, Arcade, biblioteca, favoritos, histórico, atalhos e salas multiplayer são preservados.

## Minijogos
- **Quem sou eu?**: 10 rodadas, pistas progressivas, duas tentativas e pontuação reduzida conforme a quantidade de dicas.
- **Conexão**: dez desafios de quatro palavras, quatro categorias possíveis, explicações e bônus por sequência.
- Resultados conectados a XP, moedas, ranking e três conquistas da lista oficial.

## Interface
- Camada de estilos comum para Home, cards e desafios.
- Ajustes para desktop, tablets e celulares, com botões e campos adaptáveis.
- Melhor destaque de foco por teclado e respeito a `prefers-reduced-motion`.

## Limites
- Os dois minijogos novos são individuais e locais. As salas multiplayer anteriores permanecem intactas.
- Imagens de “Imagem Misteriosa” dependem do serviço externo usado pelo modo anterior, que já dispõe de pistas alternativas.
- Nenhuma regra ou credencial do Firebase foi alterada.
