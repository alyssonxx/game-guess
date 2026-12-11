# Game Guess V30.0.0

## Biblioteca e navegação
- Busca global nos jogos e modos, filtros por modalidade e favoritos salvos no navegador.
- Navegação e controles responsivos, com foco visível e respeito à preferência por movimento reduzido.
- O modo existente de adivinhar jogos continua usando IGDB; a interface passa a apresentar o nome "Imagem Misteriosa".

## Progressão
- Painel na Home com nível, XP, progresso e temporada atual.
- Missões diárias e semanais com barras de progresso e resgate de recompensas.
- O resgate valida o objetivo, evita repetição no mesmo período e credita moedas e XP.
- Histórico de resgates incluído na sincronização de perfil do Firebase.

## Novos jogos
- Memória Gamer: 6, 8 ou 10 pares, cronômetro, movimentos e conquista por partida perfeita.
- Mito ou Verdade?: dez afirmações, explicações, pontuação e bônus de sequência.
- Os modos atualizam XP, moedas, estatísticas e ranking já existentes.

## Compatibilidade e validação
- Mantém as telas e mecânicas dos jogos existentes; não altera o protocolo de salas multiplayer nem regras do Realtime Database.
- Favoritos ficam salvos localmente no navegador. Missões sincronizam pelo perfil do Firebase quando há login/configuração.
- A suíte de regressão e as checagens de sintaxe serão executadas no GitHub Actions. Testes manuais de partidas em múltiplos dispositivos continuam necessários após a publicação.
