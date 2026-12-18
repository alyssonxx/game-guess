# Academia PE Archive V12 — catálogo de provas e gabaritos (2016–2026)

## O que foi adicionado

A aba **Provas PE** separa:
- provas cujo conteúdo e questões já estão efetivamente carregados no banco da Academia;
- provas catalogadas com link externo para o caderno e para o gabarito, sem afirmar que o texto integral está dentro do banco.

O painel agrupa dinamicamente questões com `origin: "prova-anterior"` por ano, órgão, cargo e banca, usando os dados já carregados em `GameGuessAcademyV3.getQuestions()`. O filtro de metadados restringe essa contagem a concursos e órgãos pernambucanos.

## Novos registros verificados

- Câmara Municipal de Petrolina 2019 — Agente Administrativo (IDIB): 40 questões; gabarito definitivo; anuladas 12, 14, 16 e 20.
- Prefeitura de Petrolina 2019 — Assistente Administrativo (ADM&TEC): 20 questões; gabarito definitivo após recursos.
- Prefeitura de Petrolina 2021 — Pedagogo (AEVSF/FACAPE): 30 questões; anuladas 1 e 10.
- Prefeitura de Petrolina 2021 — Professor substituto, anos iniciais (AEVSF/FACAPE): 30 questões; anulada 8.
- Prefeitura de Petrolina 2021 — Professor substituto, História (AEVSF/FACAPE): 30 questões; anulada 19.
- CREMEPE 2021 — Assistente Técnico, Agente Fiscal (IDIB): 40 questões; gabarito definitivo retificado; anuladas 14 e 20.
- CRO-PE 2021 — Auxiliar de Administração (IDIB): 50 questões; gabarito definitivo; anulada 14.

Os sete cadernos/catalog entries somam **240 questões referenciadas em PDFs**: 60 de 2019 e 180 de 2021. A prova de Assistente Administrativo de Petrolina (2019) também possui 20 resoluções próprias armazenadas, com análise das afirmações e justificativa das quatro alternativas em cada questão. O gabarito permanece identificado como definitivo da ADM&TEC; os comentários são conteúdo didático original da Academia, não comentários oficiais da banca. Os gabaritos estão armazenados como sequências estáticas com `X` para anuladas. O código não copia integralmente os cadernos de terceiros quando não há licença de reprodução confirmada; os links diretos abrem os documentos originais.

## Regra de pontuação

O marcador `X` no gabarito significa questão anulada. Ela não possui alternativa correta a ser marcada. Quando o caderno for convertido em questões da Academia, a questão anulada deve ser excluída da pontuação e da porcentagem da prova, em vez de contabilizada como erro ou acerto.

## Contagem

O número de “questões importadas” mostra somente questões cujo conteúdo já está carregado no banco. As 240 questões acima são referências externas a PDFs/gabaritos; **não são 240 enunciados já digitados no banco de treino** e não aumentam artificialmente o volume dos simulados.
