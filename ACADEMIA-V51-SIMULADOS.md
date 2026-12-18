# Academia V51 — Simulados completos e confiabilidade

A V51 parte da versão atual da branch principal e adiciona uma ferramenta de simulado completo para os quatro cargos UFPE/CRC-PE.

## Simulados por estrutura de edital
- UFPE Assistente em Administração: 20 Português, 5 Raciocínio Lógico, 10 Legislação Aplicada ao Servidor e 25 Específicos.
- CRC-PE Assistente Administrativo: 20 Básicos, 10 Complementares e 30 Específicos.
- CRC-PE Analista de Suporte: 20 Básicos (incluindo Inglês), 10 Complementares e 30 Específicos de TI.
- CRC-PE Analista de TI: 20 Básicos (incluindo Inglês), 10 Complementares e 30 Específicos de TI.

Nos dois cargos de TI, o construtor reserva ao menos uma questão de Inglês no bloco básico sempre que houver itens elegíveis no banco. Isso assegura cobertura do assunto sem inventar um percentual ou subquota não especificado no edital.

O construtor utiliza o banco carregado na Academia, elimina duplicatas, ignora questões pendentes de revisão e exige a quantidade exata em cada seção antes de habilitar a prova. Questões históricas de outros concursos são fontes de treino; cada item exibe a origem disponível. O simulado não é apresentado como caderno oficial de 2027.

## Uso e persistência
- 60 questões únicas por prova, mapa numerado, navegação livre, marcação para revisão e opção de alterar respostas.
- Tempo de treino configurável, sem alegar que a duração escolhida seja a duração oficial.
- Retomada de prova em andamento por meio dos dados de aprendizagem sincronizados pela Academia.
- Correção detalhada ao final, com resultado por questão, fonte e explicação.
- Erros e questões em branco enviados ao caderno de erros; histórico de até 20 provas completas guardado no progresso da Academia.

## Correção de confiabilidade
recordPracticeAttempt exige que a resposta seja um inteiro antes de compará-la com o gabarito. Isso impede que null seja convertido em zero e tratado como resposta A correta.

## Limites
A composição varia de acordo com o banco de questões carregado e com a classificação temática dos itens. O construtor bloqueia a prova completa caso falte quantidade em qualquer seção. As questões continuam identificadas pela fonte original; uma questão de concurso anterior não é rotulada como questão oficial do edital novo.
