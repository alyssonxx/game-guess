(() => {
  'use strict';
  // Banco CIM/PAJEÚ (PE) 2025 — Instituto ADM&TEC, Consórcio de
  // Integração dos Municípios do Pajeú (PE), cargo Assistente
  // Administrativo, nível médio, prova objetiva de 30 questões de
  // múltipla escolha (A-D) aplicada em 09/02/2025: 15 Conhecimentos
  // Específicos (administração, contabilidade, LRF, LAI, Lei
  // nº 14.133/2021 e informática) + 15 Conhecimentos Gerais (língua
  // portuguesa, com texto de Euclides da Cunha, e matemática).
  // GABARITO: DEFINITIVO oficial do Instituto ADM&TEC, conferido
  // questão a questão contra o caderno; a questão 22 foi ANULADA no
  // gabarito definitivo (a alternativa A trazia "transmutações
  // complexas" em vez de "completas") e ficou fora — entraram 29
  // das 30 questões. Nenhuma questão depende de figura, charge ou
  // tabela-imagem. Explicações próprias do Game Guess, fundamentadas
  // no texto, na norma e no cálculo aplicáveis.
  const questions =   [
      {
          "id": "cimpajeu2025-assistente-administrativo-001",
          "subject": "Administração",
          "topic": "Administração por Objetivos (APO)",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Fácil",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 1) Sobre a Administração por Objetivos (APO), assinale a alternativa CORRETA:",
          "options": [
              "A APO busca reduzir custos operacionais, priorizando exclusivamente a análise financeira das organizações.",
              "Um dos princípios da APO é a centralização das decisões nas mãos de um único gestor, eliminando a autonomia das equipes.",
              "A APO é fundamentada no alinhamento dos objetivos individuais aos objetivos organizacionais, promovendo engajamento.",
              "A flexibilidade das metas na APO é inexistente, pois os objetivos são imutáveis ao longo do processo."
          ],
          "answer": 2,
          "explanation": "Na APO, gestores e subordinados definem metas em conjunto e alinham os objetivos individuais aos da organização, com acompanhamento e avaliação de resultados — é esse alinhamento que gera engajamento e responsabilidade.",
          "optionExplanations": [
              "Reduzir custos pode ser uma meta, mas a APO não se limita à análise financeira.",
              "A APO é participativa: metas são negociadas, não centralizadas num único gestor.",
              "Correta: alinhamento entre objetivos individuais e organizacionais é o fundamento da APO.",
              "As metas são revistas no ciclo de avaliação; não são imutáveis."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-002",
          "subject": "Administração",
          "topic": "Ciclo PDCA",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Fácil",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 2) Acerca do Ciclo PDCA e seu uso no gerenciamento da qualidade, pode-se afirmar:",
          "options": [
              "O ciclo PDCA é composto por três etapas: planejar, executar e corrigir.",
              "A etapa “Plan” do PDCA envolve a implementação das soluções planejadas no ciclo anterior.",
              "Na etapa “Check”, os dados obtidos na execução são analisados para verificar conformidade com o planejado.",
              "A etapa “Do” do ciclo PDCA é dedicada à correção dos problemas identificados."
          ],
          "answer": 2,
          "explanation": "O PDCA tem quatro etapas: Plan (planejar), Do (executar), Check (verificar) e Act (agir/corrigir). No Check, comparam-se os resultados obtidos com o que foi planejado.",
          "optionExplanations": [
              "São quatro etapas, não três: falta o Check/Act na descrição.",
              "Implementar é o Do; o Plan é o planejamento.",
              "Correta: Check é a verificação dos resultados frente ao planejado.",
              "Corrigir é o Act; o Do é a execução do plano."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-003",
          "subject": "Contabilidade",
          "topic": "Balanço Patrimonial",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Média",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 3) No que diz respeito ao Balanço Patrimonial, analise as afirmativas a seguir: I. O ativo compreende os bens e direitos da entidade, enquanto o passivo engloba as obrigações. II. O patrimônio líquido é calculado pela diferença entre os ativos e os passivos de uma entidade. III. O balanço patrimonial é composto apenas por ativos circulantes e passivos circulantes. IV. O saldo do passivo circulante nunca pode ser superior ao do ativo circulante. Estão CORRETAS:",
          "options": [
              "I e II, apenas.",
              "II e III, apenas.",
              "III e IV, apenas.",
              "I, II e IV, apenas."
          ],
          "answer": 0,
          "explanation": "Ativo = bens e direitos; passivo = obrigações com terceiros; patrimônio líquido = ativo − passivo (equação patrimonial). Logo, I e II estão certas.",
          "optionExplanations": [
              "Correta: I e II traduzem a estrutura e a equação patrimonial.",
              "III é falsa: há também ativo e passivo não circulantes.",
              "III e IV são falsas: existem grupos não circulantes e o passivo circulante pode superar o ativo circulante (capital de giro líquido negativo).",
              "IV é falsa: nada impede passivo circulante maior que o ativo circulante."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-004",
          "subject": "Administração",
          "topic": "Benchmarking",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Fácil",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 4) A respeito do Benchmarking e sua aplicação nas organizações, assinale a alternativa CORRETA:",
          "options": [
              "Benchmarking é o processo de comparação interna de resultados entre os departamentos de uma empresa.",
              "O benchmarking é utilizado para copiar diretamente as práticas da concorrência.",
              "O benchmarking busca identificar as melhores práticas do mercado e adaptá-las ao contexto organizacional.",
              "O benchmarking é restrito à área financeira das organizações."
          ],
          "answer": 2,
          "explanation": "Benchmarking é o processo sistemático de comparar produtos, serviços e práticas com referenciais de excelência para aprender e adaptar as melhores práticas à realidade da própria organização.",
          "optionExplanations": [
              "Pode ser interno, mas não se resume à comparação entre departamentos.",
              "Não é cópia direta: as práticas são adaptadas ao contexto da organização.",
              "Correta: identificar melhores práticas e adaptá-las é a essência do benchmarking.",
              "Aplica-se a qualquer área: qualidade, processos, atendimento, tecnologia etc."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-005",
          "subject": "Finanças Públicas",
          "topic": "Lei de Responsabilidade Fiscal (LC nº 101/2000)",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Fácil",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 5) Em consonância com a Lei Complementar nº 101, de 4 de maio de 2000 (Lei de Responsabilidade Fiscal), é CORRETO afirmar:",
          "options": [
              "A Lei estabelece normas para a boa gestão de empresas privadas que atuam no mercado financeiro.",
              "A Lei de Responsabilidade Fiscal aplica-se apenas à União, não contemplando estados e municípios.",
              "A transparência na gestão fiscal é um dos pilares fundamentais da Lei de Responsabilidade Fiscal.",
              "A Lei permite que estados ultrapassem os limites de endividamento em situações de emergência fiscal sem aprovação prévia."
          ],
          "answer": 2,
          "explanation": "A LRF estabelece normas de finanças públicas para todos os entes federados, assentadas em planejamento, controle, limites e transparência da gestão fiscal (relatórios, audiências públicas, divulgação).",
          "optionExplanations": [
              "A LRF regula a gestão fiscal pública, não empresas privadas.",
              "Aplica-se à União, estados, Distrito Federal e municípios (art. 1º, §2º).",
              "Correta: a transparência é pilar expresso da LRF.",
              "Os limites de endividamento não podem ser ultrapassados livremente; há regras e sanções."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-006",
          "subject": "Administração",
          "topic": "Gerenciamento de riscos em projetos",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Média",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 6) A respeito do gerenciamento de riscos em projetos, assinale a alternativa CORRETA:",
          "options": [
              "O gerenciamento de riscos deve ser iniciado apenas na fase de execução do projeto.",
              "Riscos positivos, também chamados de oportunidades, não são considerados em planos de gerenciamento.",
              "A identificação de riscos deve incluir stakeholders, mas pode dispensar a equipe técnica do projeto.",
              "A matriz de probabilidade e impacto é uma ferramenta utilizada para priorizar riscos."
          ],
          "answer": 3,
          "explanation": "Na análise qualitativa, cada risco é classificado pela probabilidade de ocorrer e pelo impacto, e a matriz probabilidade × impacto ordena as prioridades de resposta.",
          "optionExplanations": [
              "Riscos são gerenciados desde o planejamento, ao longo de todo o projeto.",
              "Oportunidades (riscos positivos) também são identificadas e exploradas.",
              "A equipe técnica é fonte essencial na identificação de riscos.",
              "Correta: a matriz probabilidade e impacto prioriza os riscos."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-007",
          "subject": "Administração",
          "topic": "Método 5W2H",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Média",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 7) De acordo com o método 5W2H, utilizado no planejamento e na solução de problemas organizacionais, podemos afirmar:",
          "options": [
              "Ele dispensa a definição de “Por quê” (Why), priorizando apenas as ações práticas.",
              "O 5W2H é composto por cinco perguntas principais e duas secundárias para organização de tarefas.",
              "A questão “Como” (How) está relacionada ao custo da ação planejada.",
              "A aplicação do 5W2H restringe-se à área industrial."
          ],
          "answer": 1,
          "explanation": "O 5W2H estrutura um plano de ação com sete perguntas: cinco iniciadas por W (What, Why, Where, When, Who) e duas por H (How, How much).",
          "optionExplanations": [
              "O Why (por quê) é uma das cinco perguntas W e é indispensável.",
              "Correta: são cinco perguntas W e duas H que organizam a tarefa.",
              "Custo é o How much (quanto custa); How é como será feito.",
              "É usado em qualquer área: administração, saúde, educação, serviços etc."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-008",
          "subject": "Administração",
          "topic": "Gerenciamento de projetos",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Fácil",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 8) Na gestão de projetos, o planejamento adequado é essencial para garantir o sucesso e o alcance dos objetivos definidos. Qual das alternativas abaixo descreve uma prática CORRETA no gerenciamento de projetos?",
          "options": [
              "Ignorar a identificação de riscos, focando apenas nas atividades já previstas no cronograma.",
              "Realizar reuniões de alinhamento apenas ao final do projeto, para avaliar os resultados obtidos.",
              "Desenvolver o Termo de Abertura do Projeto (TAP) para documentar os objetivos, entregas e principais stakeholders.",
              "Delegar toda a responsabilidade pela execução do projeto a um único membro da equipe, para evitar conflitos."
          ],
          "answer": 2,
          "explanation": "O Termo de Abertura (Project Charter) autoriza formalmente o projeto e registra objetivos, entregas, premissas, restrições e principais partes interessadas.",
          "optionExplanations": [
              "Ignorar riscos compromete prazo, custo e escopo.",
              "O alinhamento é contínuo, não só no encerramento.",
              "Correta: o TAP documenta objetivos, entregas e stakeholders.",
              "A execução é distribuída conforme responsabilidades definidas."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-009",
          "subject": "Administração",
          "topic": "Gerenciamento da rotina",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Média",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 9) O gerenciamento da rotina do dia a dia é uma prática fundamental para manter a eficiência operacional e garantir a continuidade dos processos organizacionais. Com base nas melhores práticas de gestão, assinale a alternativa CORRETA:",
          "options": [
              "O gerenciamento da rotina foca exclusivamente no cumprimento de tarefas operacionais, sem atenção à análise de melhorias.",
              "A padronização dos processos, associada ao monitoramento contínuo de indicadores de desempenho, é essencial para identificar oportunidades de melhoria.",
              "A análise de desvios em processos é aplicável apenas em níveis estratégicos e não deve ser considerada na rotina operacional.",
              "A implementação do gerenciamento da rotina elimina a necessidade de revisões e ajustes ao longo do tempo."
          ],
          "answer": 1,
          "explanation": "Gerenciar a rotina é padronizar o trabalho, acompanhar indicadores, analisar desvios e melhorar continuamente (lógica do PDCA aplicada ao dia a dia).",
          "optionExplanations": [
              "A melhoria contínua faz parte do gerenciamento da rotina.",
              "Correta: padronização + indicadores permitem detectar e corrigir desvios.",
              "Desvios são analisados justamente no nível operacional.",
              "Padrões são revisados sempre que há melhoria ou mudança."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-010",
          "subject": "Direito Administrativo",
          "topic": "Lei de Acesso à Informação (Lei nº 12.527/2011)",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Média",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 10) Em consonância com a Lei de Acesso à Informação (Lei nº 12.527/2011), marque a alternativa CORRETA:",
          "options": [
              "Essa legislação regulamenta o acesso a dados apenas em âmbito federal, sem impacto para estados e municípios.",
              "Qualquer cidadão pode solicitar informações públicas, independentemente de justificativa.",
              "Informações consideradas ultrassecretas possuem prazo máximo de sigilo de 10 anos.",
              "O órgão público possui até 60 dias para responder a uma solicitação de informação."
          ],
          "answer": 1,
          "explanation": "Pela LAI, qualquer interessado pode pedir informação pública sem precisar justificar o pedido (art. 10, §3º: vedadas exigências que inviabilizem a solicitação).",
          "optionExplanations": [
              "A LAI alcança União, estados, Distrito Federal e municípios.",
              "Correta: não se exige justificativa para o pedido de acesso.",
              "Ultrassecreta: sigilo de até 25 anos, renovável uma vez (art. 24).",
              "O prazo é de até 20 dias, prorrogável por mais 10 mediante justificativa (art. 11)."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-011",
          "subject": "Direito Administrativo",
          "topic": "Licitações e contratos (Lei nº 14.133/2021)",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Média",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 11) Pode-se afirmar em consonância com a Lei de Licitações e Contratos (Lei nº 14.133/2021):",
          "options": [
              "A modalidade de licitação “Pregão” é exclusiva para contratações de obras e serviços de engenharia.",
              "Essa Lei substitui integralmente a Lei nº 8.666/1993, eliminando qualquer remissão a dispositivos anteriores.",
              "A inexigibilidade de licitação ocorre em situações de inviabilidade de competição.",
              "As contratações diretas dispensam a necessidade de justificativa técnica e econômica."
          ],
          "answer": 2,
          "explanation": "A inexigibilidade (art. 74 da Lei nº 14.133/2021) ocorre quando a competição é inviável, como no fornecedor exclusivo ou no serviço técnico especializado de natureza predominantemente intelectual com profissional de notória especialização.",
          "optionExplanations": [
              "Pregão é para bens e serviços comuns; obras usam concorrência ou diálogo competitivo.",
              "A lei nova revogou a 8.666/1993 após o período de transição, mas há remissões e regras de transição — não é uma eliminação absoluta de qualquer remissão.",
              "Correta: inviabilidade de competição é o pressuposto da inexigibilidade.",
              "Contratação direta exige processo formal com justificativas (art. 72)."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-012",
          "subject": "Administração",
          "topic": "Gestão de processos",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Fácil",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 12) Podemos afirmar a respeito da gestão de processos:",
          "options": [
              "Processos devem ser gerenciados de forma independente, sem considerar sua integração.",
              "Indicadores de desempenho são irrelevantes para o gerenciamento de processos.",
              "A documentação dos processos é necessária apenas para auditorias.",
              "A modelagem de processos é uma etapa essencial para compreender e otimizar fluxos de trabalho."
          ],
          "answer": 3,
          "explanation": "Modelar (mapear) o processo — entradas, atividades, responsáveis, saídas — permite enxergar gargalos e redesenhar o fluxo para ganhar eficiência.",
          "optionExplanations": [
              "Processos se integram e formam cadeias de valor; a visão é sistêmica.",
              "Indicadores medem desempenho e orientam a melhoria.",
              "Documentar padroniza, treina e preserva o conhecimento, não só atende auditoria.",
              "Correta: a modelagem é etapa essencial para entender e otimizar o fluxo."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-013",
          "subject": "Administração",
          "topic": "Balanced Scorecard (BSC)",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Média",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 13) No que diz respeito ao Balanced Scorecard (BSC), ferramenta estratégica de gestão, assinale a alternativa CORRETA:",
          "options": [
              "O BSC foca exclusivamente em métricas financeiras para avaliar o desempenho organizacional.",
              "A perspectiva de processos internos analisa exclusivamente os custos operacionais da organização.",
              "A implementação do BSC dispensa o alinhamento entre os objetivos estratégicos e as metas individuais.",
              "A perspectiva de aprendizado e crescimento avalia fatores relacionados à inovação e capacitação dos colaboradores."
          ],
          "answer": 3,
          "explanation": "O BSC traduz a estratégia em quatro perspectivas: financeira, clientes, processos internos e aprendizado e crescimento — esta última trata de pessoas, capacitação, sistemas e inovação.",
          "optionExplanations": [
              "O BSC justamente supera o foco só financeiro, equilibrando quatro perspectivas.",
              "Processos internos tratam de qualidade, tempo e produtividade dos processos críticos, não só custos.",
              "O BSC busca desdobrar a estratégia até as metas das equipes e indivíduos.",
              "Correta: aprendizado e crescimento envolve capacitação e inovação."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-014",
          "subject": "Informática",
          "topic": "Microsoft Word — recursos avançados",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Fácil",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 14) No Microsoft Word, existem ferramentas avançadas que permitem automatizar processos, criar documentos complexos e personalizar layouts. Com base nesses recursos, assinale a alternativa correta sobre funcionalidades avançadas do Word:",
          "options": [
              "É possível aplicar a ferramenta “Controle de Alterações” para monitorar edições feitas por diferentes usuários e aceitar ou rejeitar alterações específicas.",
              "O recurso “Sumário Automático” só pode ser gerado manualmente, adicionando links para cada título do documento.",
              "A criação de “Mala Direta” exige que os dados sejam inseridos manualmente no documento principal, sem a integração com fontes externas, como planilhas do Excel.",
              "O “Estilo” de um documento só pode ser modificado no momento em que o documento é criado, sendo impossível alterar os estilos após o documento estar finalizado."
          ],
          "answer": 0,
          "explanation": "O Controle de Alterações registra inserções, exclusões e formatações de cada revisor, permitindo aceitar ou rejeitar cada mudança individualmente.",
          "optionExplanations": [
              "Correta: é exatamente a função do Controle de Alterações.",
              "O sumário automático é gerado a partir dos estilos de título e pode ser atualizado.",
              "A mala direta integra fontes externas, como planilhas do Excel e bancos de dados.",
              "Estilos podem ser criados e modificados a qualquer tempo."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-015",
          "subject": "Informática",
          "topic": "Navegadores web",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Fácil",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 15) Os navegadores Google Chrome, Internet Explorer e Mozilla Firefox possuem recursos importantes para navegação e segurança. Com base em suas funcionalidades, assinale a alternativa CORRETA:",
          "options": [
              "Apenas o Google Chrome possui um modo de navegação privada que impede o armazenamento de cookies e histórico.",
              "O Mozilla Firefox permite o uso de extensões e complementos para personalizar a navegação, assim como o Google Chrome.",
              "O Internet Explorer não possui suporte para abas, sendo necessário abrir uma nova janela para cada página acessada.",
              "O Mozilla Firefox não oferece suporte para sincronização de dados entre dispositivos, enquanto o Google Chrome possui essa funcionalidade."
          ],
          "answer": 1,
          "explanation": "Chrome e Firefox possuem lojas de extensões/complementos que adicionam funcionalidades ao navegador.",
          "optionExplanations": [
              "Firefox (navegação privativa) e outros navegadores também têm modo privado.",
              "O Internet Explorer tinha navegação por abas desde a versão 7.",
              "O Firefox sincroniza favoritos, histórico e senhas via conta Firefox Sync.",
              "Correta: ambos suportam extensões e complementos."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-016",
          "subject": "Língua Portuguesa",
          "topic": "Interpretação de texto",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Fácil",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 16) Texto base (questões 16 a 22) — \"O sertanejo é, antes de tudo, um forte. [...] A sua aparência, entretanto, ao primeiro lance de vista, revela o contrário. Falta-lhe a plástica impecável, o desempeno, a estrutura corretíssima das organizações atléticas. É desgracioso, desengonçado, torto. Hércules-Quasímodo reflete no aspecto a fealdade típica dos fracos. O andar sem firmeza, sem aprumo, quase gingante e sinuoso, aparenta a translação de membros desarticulados. Agrava-o a postura normalmente abatida, num manifestar de displicência que lhe dá um caráter de humildade deprimente. [...] Entretanto, toda esta aparência de cansaço ilude. Nada é mais surpreendedor do que vê-la desaparecer de improviso. Naquela organização combalida operam-se, em segundos, transmutações completas. Basta o aparecimento de qualquer incidente exigindo-lhe o desencadear das energias adormidas. O homem transfigura-se. Empertiga-se, estadeando novos relevos, novas linhas na estatura e no gesto; e a cabeça firma-se-lhe, alta, sobre os ombros possantes, aclarada pelo olhar desassombrado e forte [...].\" (Euclides da Cunha. Os sertões: campanha de Canudos. Rio de Janeiro: Francisco Alves, 1995, pp. 129-130.) Qual a principal característica física atribuída ao sertanejo no início da descrição?",
          "options": [
              "Beleza estonteante e força descomunal.",
              "Fraqueza aparente e postura curvada.",
              "Inteligência aguçada e astúcia.",
              "Arrogância e orgulho excessivo."
          ],
          "answer": 1,
          "explanation": "No início, o sertanejo é descrito como desgracioso, desengonçado, de andar sem firmeza e postura abatida — aparência de fraqueza, apesar de ser, no fundo, um forte.",
          "optionExplanations": [
              "O texto nega a plástica impecável e a beleza atlética.",
              "Correta: fraqueza aparente e postura curvada resumem a descrição inicial.",
              "A descrição inicial é física, não intelectual.",
              "Ele tem caráter de humildade, não de arrogância."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-017",
          "subject": "Língua Portuguesa",
          "topic": "Interpretação de texto",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Fácil",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 17) Texto base (questões 16 a 22) — \"O sertanejo é, antes de tudo, um forte. [...] A sua aparência, entretanto, ao primeiro lance de vista, revela o contrário. Falta-lhe a plástica impecável, o desempeno, a estrutura corretíssima das organizações atléticas. É desgracioso, desengonçado, torto. Hércules-Quasímodo reflete no aspecto a fealdade típica dos fracos. O andar sem firmeza, sem aprumo, quase gingante e sinuoso, aparenta a translação de membros desarticulados. Agrava-o a postura normalmente abatida, num manifestar de displicência que lhe dá um caráter de humildade deprimente. [...] Entretanto, toda esta aparência de cansaço ilude. Nada é mais surpreendedor do que vê-la desaparecer de improviso. Naquela organização combalida operam-se, em segundos, transmutações completas. Basta o aparecimento de qualquer incidente exigindo-lhe o desencadear das energias adormidas. O homem transfigura-se. Empertiga-se, estadeando novos relevos, novas linhas na estatura e no gesto; e a cabeça firma-se-lhe, alta, sobre os ombros possantes, aclarada pelo olhar desassombrado e forte [...].\" (Euclides da Cunha. Os sertões: campanha de Canudos. Rio de Janeiro: Francisco Alves, 1995, pp. 129-130.) Qual é a transformação que o sertanejo experimenta diante de uma situação de perigo?",
          "options": [
              "Demonstra medo e hesitação.",
              "Mantém-se apático e indiferente.",
              "Torna-se violento e agressivo.",
              "Revela uma força interior surpreendente."
          ],
          "answer": 3,
          "explanation": "Diante do incidente, a aparência de cansaço desaparece de improviso: o homem se transfigura e desencadeia as energias adormidas.",
          "optionExplanations": [
              "Não há medo: há reação imediata e firme.",
              "Ele sai da apatia aparente e se empertiga.",
              "A força revelada não é descrita como violência ou agressividade.",
              "Correta: revela a força interior que a aparência escondia."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-018",
          "subject": "Língua Portuguesa",
          "topic": "Interpretação de texto — figuras de linguagem",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Média",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 18) Texto base (questões 16 a 22) — \"O sertanejo é, antes de tudo, um forte. [...] A sua aparência, entretanto, ao primeiro lance de vista, revela o contrário. Falta-lhe a plástica impecável, o desempeno, a estrutura corretíssima das organizações atléticas. É desgracioso, desengonçado, torto. Hércules-Quasímodo reflete no aspecto a fealdade típica dos fracos. O andar sem firmeza, sem aprumo, quase gingante e sinuoso, aparenta a translação de membros desarticulados. Agrava-o a postura normalmente abatida, num manifestar de displicência que lhe dá um caráter de humildade deprimente. [...] Entretanto, toda esta aparência de cansaço ilude. Nada é mais surpreendedor do que vê-la desaparecer de improviso. Naquela organização combalida operam-se, em segundos, transmutações completas. Basta o aparecimento de qualquer incidente exigindo-lhe o desencadear das energias adormidas. O homem transfigura-se. Empertiga-se, estadeando novos relevos, novas linhas na estatura e no gesto; e a cabeça firma-se-lhe, alta, sobre os ombros possantes, aclarada pelo olhar desassombrado e forte [...].\" (Euclides da Cunha. Os sertões: campanha de Canudos. Rio de Janeiro: Francisco Alves, 1995, pp. 129-130.) O que a comparação “Hércules-Quasímodo” sugere sobre o sertanejo?",
          "options": [
              "Que ele é um deus invencível.",
              "Que ele possui uma beleza única.",
              "Que ele reúne qualidades físicas opostas.",
              "Que ele é uma figura trágica e solitária."
          ],
          "answer": 2,
          "explanation": "Hércules remete à força; Quasímodo, à deformidade. A justaposição resume o contraste do sertanejo: forte por dentro, feio e desengonçado por fora.",
          "optionExplanations": [
              "Hércules é referência de força, não de divindade invencível do sertanejo.",
              "O texto fala em fealdade típica dos fracos, não em beleza.",
              "Correta: força e deformidade coexistem na mesma figura.",
              "O foco da comparação é o contraste físico, não tragédia ou solidão."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-019",
          "subject": "Língua Portuguesa",
          "topic": "Interpretação de texto — intenção do autor",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Média",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 19) Texto base (questões 16 a 22) — \"O sertanejo é, antes de tudo, um forte. [...] A sua aparência, entretanto, ao primeiro lance de vista, revela o contrário. Falta-lhe a plástica impecável, o desempeno, a estrutura corretíssima das organizações atléticas. É desgracioso, desengonçado, torto. Hércules-Quasímodo reflete no aspecto a fealdade típica dos fracos. O andar sem firmeza, sem aprumo, quase gingante e sinuoso, aparenta a translação de membros desarticulados. Agrava-o a postura normalmente abatida, num manifestar de displicência que lhe dá um caráter de humildade deprimente. [...] Entretanto, toda esta aparência de cansaço ilude. Nada é mais surpreendedor do que vê-la desaparecer de improviso. Naquela organização combalida operam-se, em segundos, transmutações completas. Basta o aparecimento de qualquer incidente exigindo-lhe o desencadear das energias adormidas. O homem transfigura-se. Empertiga-se, estadeando novos relevos, novas linhas na estatura e no gesto; e a cabeça firma-se-lhe, alta, sobre os ombros possantes, aclarada pelo olhar desassombrado e forte [...].\" (Euclides da Cunha. Os sertões: campanha de Canudos. Rio de Janeiro: Francisco Alves, 1995, pp. 129-130.) Qual a intenção do autor ao descrever o sertanejo de forma tão contrastante?",
          "options": [
              "Criar um estereótipo negativo do sertanejo.",
              "Mostrar a complexidade e a força interior do sertanejo.",
              "Ridicularizar a figura do sertanejo.",
              "Idealizar o sertanejo como um herói perfeito."
          ],
          "answer": 1,
          "explanation": "Euclides contrasta aparência e essência para mostrar que, sob o aspecto combalido, há resistência e força — uma leitura complexa, não depreciativa nem idealizada.",
          "optionExplanations": [
              "A descrição inicial é só a aparência; o texto a desfaz em seguida.",
              "Correta: o contraste revela complexidade e força interior.",
              "Não há zombaria: há admiração pela transfiguração.",
              "Ele não é perfeito: é desengonçado e de aparência fraca."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-020",
          "subject": "Língua Portuguesa",
          "topic": "Pronomes — referência",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Fácil",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 20) Texto base (questões 16 a 22) — \"O sertanejo é, antes de tudo, um forte. [...] A sua aparência, entretanto, ao primeiro lance de vista, revela o contrário. Falta-lhe a plástica impecável, o desempeno, a estrutura corretíssima das organizações atléticas. É desgracioso, desengonçado, torto. Hércules-Quasímodo reflete no aspecto a fealdade típica dos fracos. O andar sem firmeza, sem aprumo, quase gingante e sinuoso, aparenta a translação de membros desarticulados. Agrava-o a postura normalmente abatida, num manifestar de displicência que lhe dá um caráter de humildade deprimente. [...] Entretanto, toda esta aparência de cansaço ilude. Nada é mais surpreendedor do que vê-la desaparecer de improviso. Naquela organização combalida operam-se, em segundos, transmutações completas. Basta o aparecimento de qualquer incidente exigindo-lhe o desencadear das energias adormidas. O homem transfigura-se. Empertiga-se, estadeando novos relevos, novas linhas na estatura e no gesto; e a cabeça firma-se-lhe, alta, sobre os ombros possantes, aclarada pelo olhar desassombrado e forte [...].\" (Euclides da Cunha. Os sertões: campanha de Canudos. Rio de Janeiro: Francisco Alves, 1995, pp. 129-130.) Na frase “Falta-lhe a plástica impecável...”, a que se refere o pronome “lhe”?",
          "options": [
              "Ao sertanejo.",
              "À aparência.",
              "À plástica impecável.",
              "Ao contrário."
          ],
          "answer": 0,
          "explanation": "“Falta-lhe” = falta a ele, isto é, ao sertanejo, sujeito da descrição, falta a plástica impecável.",
          "optionExplanations": [
              "Correta: o pronome retoma o sertanejo.",
              "A aparência é o que revela o contrário; não é a quem falta a plástica.",
              "A plástica é o que falta, não a quem falta.",
              "“Contrário” não é referente do pronome."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-021",
          "subject": "Língua Portuguesa",
          "topic": "Conjunções — valor semântico",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Fácil",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 21) Texto base (questões 16 a 22) — \"O sertanejo é, antes de tudo, um forte. [...] A sua aparência, entretanto, ao primeiro lance de vista, revela o contrário. Falta-lhe a plástica impecável, o desempeno, a estrutura corretíssima das organizações atléticas. É desgracioso, desengonçado, torto. Hércules-Quasímodo reflete no aspecto a fealdade típica dos fracos. O andar sem firmeza, sem aprumo, quase gingante e sinuoso, aparenta a translação de membros desarticulados. Agrava-o a postura normalmente abatida, num manifestar de displicência que lhe dá um caráter de humildade deprimente. [...] Entretanto, toda esta aparência de cansaço ilude. Nada é mais surpreendedor do que vê-la desaparecer de improviso. Naquela organização combalida operam-se, em segundos, transmutações completas. Basta o aparecimento de qualquer incidente exigindo-lhe o desencadear das energias adormidas. O homem transfigura-se. Empertiga-se, estadeando novos relevos, novas linhas na estatura e no gesto; e a cabeça firma-se-lhe, alta, sobre os ombros possantes, aclarada pelo olhar desassombrado e forte [...].\" (Euclides da Cunha. Os sertões: campanha de Canudos. Rio de Janeiro: Francisco Alves, 1995, pp. 129-130.) No trecho: “...que lhe dá um caráter de humildade deprimente. [...] Entretanto, toda esta aparência de cansaço ilude.”, a palavra “entretanto” introduz uma ideia de:",
          "options": [
              "Adição.",
              "Oposição.",
              "Conclusão.",
              "Explicação."
          ],
          "answer": 1,
          "explanation": "“Entretanto” é conjunção adversativa: opõe a aparência de cansaço à realidade da força do sertanejo.",
          "optionExplanations": [
              "Adição seria expressa por “e”, “além disso”.",
              "Correta: “entretanto” marca oposição/contraste.",
              "Conclusão seria “logo”, “portanto”.",
              "Explicação seria “pois”, “porque”."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-023",
          "subject": "Língua Portuguesa",
          "topic": "Ortografia",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Fácil",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 23) Em qual das alternativas abaixo a palavra foi escrita corretamente, conforme as regras da gramática da língua portuguesa:",
          "options": [
              "Mussarela.",
              "Muçarela.",
              "Excessão.",
              "Excesão."
          ],
          "answer": 1,
          "explanation": "A grafia oficial é “muçarela” (com ç) e “exceção” (com cç). As demais formas não existem na ortografia vigente.",
          "optionExplanations": [
              "O correto é “muçarela”, com ç.",
              "Correta: “muçarela” é a grafia oficial.",
              "O correto é “exceção”, com cç.",
              "Falta o c: o correto é “exceção”."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-024",
          "subject": "Língua Portuguesa",
          "topic": "Coesão — referência",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Fácil",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 24) Observe o período seguinte: “Albércia e Mônica são policiais super competentes no que fazem. A primeira é mãe de duas meninas; a segunda, de apenas uma.”. A que se refere o termo “a segunda”?",
          "options": [
              "mãe de duas meninas.",
              "mãe de uma.",
              "Albércia",
              "Mônica"
          ],
          "answer": 3,
          "explanation": "Na ordem de apresentação, Albércia é a primeira e Mônica, a segunda; “a segunda” retoma Mônica.",
          "optionExplanations": [
              "Mãe de duas meninas é Albércia, a primeira.",
              "“Mãe de uma” é o predicado atribuído à segunda, não o referente do termo.",
              "Albércia é “a primeira”.",
              "Correta: “a segunda” refere-se a Mônica."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-025",
          "subject": "Língua Portuguesa",
          "topic": "Crase",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Média",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 25) A alternativa que preenche corretamente e respectivamente as lacunas das frases abaixo é: Ele chegou ___ festa atrasado. Referiu-se ___ aluna mais dedicada. Voltei ___ casa muito cansada. Assisti ___ peça teatral. Estou disposta ___ ajudar.",
          "options": [
              "a; a; à; a; à.",
              "a; à; a; à; à",
              "à; à; a; à; a.",
              "à; a; à; a; a."
          ],
          "answer": 2,
          "explanation": "Há crase em “chegou à festa”, “referiu-se à aluna” e “assisti à peça” (preposição a + artigo a). Não há em “voltei a casa” (casa sem artigo, sentido de lar) nem antes de verbo, “disposta a ajudar”.",
          "optionExplanations": [
              "Inverte os casos: falta crase na 1ª, 2ª e 4ª e sobra na 3ª e 5ª.",
              "Erra a 1ª (é “à festa”) e a 5ª (antes de verbo não há crase).",
              "Correta: à; à; a; à; a.",
              "Erra a 2ª, a 3ª e a 4ª lacunas."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-026",
          "subject": "Matemática",
          "topic": "Múltiplos e MMC",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Fácil",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 26) Um número é múltiplo de 8 e também de 12. Qual é o menor número positivo que atende a essas condições?",
          "options": [
              "16",
              "24",
              "36",
              "48"
          ],
          "answer": 1,
          "explanation": "O menor múltiplo comum positivo é o MMC(8,12). 8 = 2³ e 12 = 2²·3, logo MMC = 2³·3 = 24.",
          "optionExplanations": [
              "16 é múltiplo de 8, mas não de 12.",
              "Correta: 24 é múltiplo de 8 e de 12, e é o menor positivo.",
              "36 é múltiplo de 12, mas não de 8.",
              "48 é múltiplo comum, mas não é o menor."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-027",
          "subject": "Matemática",
          "topic": "Frações e números decimais",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Fácil",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 27) Uma barra de chocolate foi dividida em 8 partes iguais. Maria comeu 3 partes, e Ana comeu mais 2 partes. Quantas partes da barra ainda não foram consumidas? Expresse a quantidade restante como uma fração e, em seguida, como um número decimal.",
          "options": [
              "1/8 ; 0,125",
              "2/8 ; 0,25",
              "3/8 ; 0,375",
              "4/8 ; 0,5"
          ],
          "answer": 2,
          "explanation": "Foram consumidas 3 + 2 = 5 partes de 8; restam 8 − 5 = 3 partes, ou seja, 3/8 = 0,375.",
          "optionExplanations": [
              "1/8 seria o resto se tivessem comido 7 partes.",
              "2/8 seria o resto se tivessem comido 6 partes.",
              "Correta: restam 3/8, que equivale a 0,375.",
              "4/8 seria o resto se tivessem comido apenas 4 partes."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-028",
          "subject": "Matemática",
          "topic": "Juros simples",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Fácil",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 28) Pedro aplicou R$ 1.200,00 em um investimento que rende 2% de juros simples ao mês. Qual será o total acumulado após 5 meses?",
          "options": [
              "R$ 1.220,00",
              "R$ 1.290,00",
              "R$ 1.320,00",
              "R$ 1.350,00"
          ],
          "answer": 2,
          "explanation": "Juros simples: J = C·i·t = 1.200 × 0,02 × 5 = R$ 120,00. Montante = 1.200 + 120 = R$ 1.320,00.",
          "optionExplanations": [
              "R$ 1.220,00 corresponderia a menos de um mês de juros.",
              "R$ 1.290,00 não resulta de 2% ao mês por 5 meses sobre R$ 1.200,00.",
              "Correta: R$ 1.200,00 + R$ 120,00 de juros = R$ 1.320,00.",
              "R$ 1.350,00 exigiria juros de R$ 150,00, acima do calculado."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-029",
          "subject": "Matemática",
          "topic": "Áreas — retângulo e círculo",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Média",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 29) Uma praça tem o formato de um retângulo com 20 metros de comprimento e 15 metros de largura. No centro da praça, há um canteiro circular com raio de 5 metros. Considerando a área ocupada pelo canteiro, qual é a área livre da praça?",
          "options": [
              "221,5 m²",
              "250 m²",
              "275 m²",
              "300 m²"
          ],
          "answer": 0,
          "explanation": "Área da praça: 20 × 15 = 300 m². Área do canteiro: π·r² = 3,14 × 25 = 78,5 m². Área livre: 300 − 78,5 = 221,5 m².",
          "optionExplanations": [
              "Correta: 300 − 78,5 = 221,5 m².",
              "250 m² descontaria 50 m², e não a área do círculo.",
              "275 m² descontaria apenas 25 m² (r², sem multiplicar por π).",
              "300 m² é a área total, sem descontar o canteiro."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      },
      {
          "id": "cimpajeu2025-assistente-administrativo-030",
          "subject": "Matemática",
          "topic": "Média aritmética",
          "banca": "ADM&TEC",
          "level": "Médio",
          "curso": "Administrativo",
          "difficulty": "Fácil",
          "question": "(CIM/PAJEÚ-PE 2025 — Assistente Administrativo, ADM&TEC, questão 30) Em uma sala de aula, os alunos obtiveram as seguintes notas em uma prova: 7, 8, 9, 6 e 6. Qual foi a média das notas?",
          "options": [
              "6,8",
              "7,2",
              "7,5",
              "8,0"
          ],
          "answer": 1,
          "explanation": "Soma das notas: 7 + 8 + 9 + 6 + 6 = 36. Média = 36 ÷ 5 = 7,2.",
          "optionExplanations": [
              "6,8 corresponderia a soma 34.",
              "Correta: 36 ÷ 5 = 7,2.",
              "7,5 corresponderia a soma 37,5.",
              "8,0 corresponderia a soma 40."
          ],
          "ano": 2025,
          "orgao": "CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú)",
          "cargo": "Assistente Administrativo",
          "source": "Prova oficial CIM/PAJEÚ-PE (Consórcio de Integração dos Municípios do Pajeú) — Concurso Público, Assistente Administrativo, nível médio, aplicada em 09/02/2025; caderno público e gabarito definitivo oficial do Instituto ADM&TEC, com a questão 22 anulada",
          "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/127389/adm-tec-2025-cimpajeu-pe-assistente-administrativo-prova.pdf",
          "license": "Prova pública oficial",
          "origin": "prova-anterior"
      }
  ];
  window.GameGuessAcademyBankCimpajeu2025AssistenteAdministrativo = { questions };
  const v5 = window.GameGuessAcademyContentV5;
  if (v5 && Array.isArray(v5.questions)) v5.questions.push(...questions);
})();
