# Academia PE Archive V12 — catálogo de provas e gabaritos (2016–2026)

## O que foi adicionado

A aba **Provas PE** separa:
- provas cujo conteúdo e questões já estão efetivamente carregados no banco da Academia;
- provas catalogadas com link externo para o caderno e para o gabarito, sem afirmar que o texto integral está no banco.

O painel agrupa dinamicamente questões com `origin: "prova-anterior"` por ano, órgão, cargo e banca, usando os dados já carregados em `GameGuessAcademyV3.getQuestions()`.

## Novos registros verificados

- Petrolina 2019 — Assistente Administrativo (ADM&TEC): 20 questões; gabarito definitivo após recursos.
- Petrolina 2021 — Pedagogo (AEVSF/FACAPE): 30 questões; anuladas 2 e 10.
- Petrolina 2021 — Professor substituto, anos iniciais (AEVSF/FACAPE): 30 questões; anulada 8.
- Petrolina 2021 — Professor substituto, História (AEVSF/FACAPE): 30 questões; anulada 19.
- CREMEPE 2021 — Assistente Técnico, Agente Fiscal (IDIB): 40 questões; gabarito definitivo retificado; anuladas 14 e 20.
- CRO-PE 2021 — Auxiliar de Administração (IDIB): 50 questões; gabarito definitivo; anulada 14.

Os gabaritos foram armazenados como arrays estáticos no catálogo, preservando os marcadores de anulação. O código não copia integralmente os cadernos de terceiros quando não há licença de reprodução confirmada; os links diretos abrem os documentos originais.

## Regra de pontuação

O marcador `X` no gabarito significa questão anulada. Ela não deve ser contabilizada como erro nem como acerto; a pontuação do simulado precisa excluí-la do denominador, conforme regras do exame.

## Contagem

O número de “questões importadas” mostra somente questões cujo conteúdo já está no banco. Os seis registros novos somam 200 questões referenciadas em PDFs, não 200 itens já disponíveis para responder dentro dos simulados.
