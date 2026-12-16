# Game Guess V37.0.0 — Academia V4 e rankings por modalidade

## Academia
- Caderno de erros persistente no navegador, com revisão espaçada: duas revisões corretas consecutivas retiram a questão do caderno.
- Histórico de simulados com possibilidade de retomar erros de uma tentativa.
- Seleção de questões que prioriza itens ainda não usados nos três simulados anteriores, sem repetição dentro da prova.
- Filtros adicionais por banca e concurso no gerador e pesquisa no acervo.
- Exportação e restauração de backup JSON com questões importadas, histórico, erros, objetivo e disponibilidade de estudo.
- Plano de estudos passa a considerar o tempo diário e a taxa de acerto por disciplina.
- Corrigida a paginação do catálogo aberto, que apontava para IDs inexistentes.

## Ranking
- Filtros locais para Game Guess, Termo, Arena, KOF e GeoGuess, além de geral, melhor score e sequência.
- Pódio segue o critério selecionado; o listener dos filtros não é duplicado a cada atualização em tempo real.

## Limites transparentes
- O catálogo continua trazendo metadados de concursos do Radar Concursos; não contém questões oficiais nem cobre todos os concursos.
- Questões e progresso da Academia continuam no navegador. O backup permite transportar os dados, mas não cria sincronização entre dispositivos.
- O ranking por modalidade reordena os 100 perfis carregados pelo Firebase; não declara posição global fora desse conjunto.
- O plano sugere um ciclo com base nos simulados; não interpreta automaticamente PDFs nem garante conteúdo atualizado do edital.

## Preservação
- Nenhum arquivo, diretório ou binário em `roms/` ou `qsound.bin` é alterado nesta atualização.
