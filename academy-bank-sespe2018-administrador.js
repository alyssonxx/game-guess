// Banco SES-PE 2018 — Instituto AOCP, Concurso Público Edital
// nº 001/2018, Analista em Saúde — Administrador (Diarista),
// nível superior, Prova 1 (manhã), 21/10/2018. SÓ específicas
// q21-40: 20 de 20 importadas, sem anulada nem alteração nos
// pareceres oficiais da manhã. Gabarito pós-recursos q21-40:
// D A C B E A D B E C D B A C E A B C D E. Núcleo comum q1-20
// já em academy-bank-sespe-analista-enf-2018.js — não duplicado.
// Explicações próprias do Game Guess.
(() => {
  'use strict';
  const questions = [
  {
    "id": "sespe2018-administrador-021",
    "subject": "Matemática Financeira",
    "topic": "Razão e velocidade média",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Administração",
    "difficulty": "Fácil",
    "question": "(SES-PE 2018 — Analista em Saúde – Administrador (Diarista), Instituto AOCP, questão 21) Suponha que para você ir de sua casa até seu trabalho, você leve 15 minutos para percorrer a distância entre esses dois locais que é de 900 metros. Assinale a alternativa que apresenta a razão do deslocamento entre esses dois locais em quilômetros por hora (km/h).",
    "options": [
      "60 km/h.",
      "36 km/h.",
      "6,0 km/h.",
      "3,6 km/h.",
      "0,6 km/h."
    ],
    "answer": 3,
    "explanation": "900 m = 0,9 km em 15 min = 0,25 h; 0,9 ÷ 0,25 = 3,6 km/h.",
    "optionExplanations": [
      "Valor muito alto para 900 m em 15 min.",
      "Erro de casa decimal na conversão.",
      "Não corresponde à divisão 0,9/0,25.",
      "Correta: 3,6 km/h.",
      "É só a distância em km por 1,5, sem converter o tempo."
    ],
    "ano": 2018,
    "orgao": "Secretaria Estadual de Saúde de Pernambuco (SES-PE)",
    "cargo": "Analista em Saúde — Administrador (Diarista)",
    "source": "Prova oficial SES-PE — Instituto AOCP (Concurso Público Edital nº 001/2018, Analista em Saúde — Administrador (Diarista), nível superior, Prova 1, manhã, aplicada em 21/10/2018; gabarito pós-recursos/definitivo da manhã conferido questão a questão: específicas q21-40 D A C B E A D B E C D B A C E A B C D E, sem anulada nem alteração nos pareceres oficiais da manhã). Núcleo comum q1-20 já importado em academy-bank-sespe-analista-enf-2018.js. Caderno com gabarito pós-recursos ao fim: https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista Pareceres: https://arquivos-site.institutoaocp.org.br/publicacoes/sespe_pareceresmanha.pdf",
    "sourceUrl": "https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-administrador-022",
    "subject": "Matemática Financeira",
    "topic": "Juros simples — progressão aritmética",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Administração",
    "difficulty": "Fácil",
    "question": "(SES-PE 2018 — Analista em Saúde – Administrador (Diarista), Instituto AOCP, questão 22) Os juros simples são utilizados no regime de capitalização simples onde o montante cresce de forma constante ao longo do tempo. Assinale a alternativa que apresenta o conceito matemático que corresponde ao regime de capitalização simples.",
    "options": [
      "Progressão aritmética.",
      "Proporcionalidade.",
      "Potencialização.",
      "Temporalidade.",
      "Porcentagem."
    ],
    "answer": 0,
    "explanation": "Nos juros simples o acréscimo por período é constante, como os termos de uma progressão aritmética (PA).",
    "optionExplanations": [
      "Correta: crescimento linear/constante = PA.",
      "Genérico demais; não é o conceito cobrado.",
      "Potência corresponde aos juros compostos (PG).",
      "Não é conceito matemático do regime.",
      "Porcentagem é ferramenta de cálculo, não o regime."
    ],
    "ano": 2018,
    "orgao": "Secretaria Estadual de Saúde de Pernambuco (SES-PE)",
    "cargo": "Analista em Saúde — Administrador (Diarista)",
    "source": "Prova oficial SES-PE — Instituto AOCP (Concurso Público Edital nº 001/2018, Analista em Saúde — Administrador (Diarista), nível superior, Prova 1, manhã, aplicada em 21/10/2018; gabarito pós-recursos/definitivo da manhã conferido questão a questão: específicas q21-40 D A C B E A D B E C D B A C E A B C D E, sem anulada nem alteração nos pareceres oficiais da manhã). Núcleo comum q1-20 já importado em academy-bank-sespe-analista-enf-2018.js. Caderno com gabarito pós-recursos ao fim: https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista Pareceres: https://arquivos-site.institutoaocp.org.br/publicacoes/sespe_pareceresmanha.pdf",
    "sourceUrl": "https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-administrador-023",
    "subject": "Matemática Financeira",
    "topic": "Juros compostos — montante",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Administração",
    "difficulty": "Fácil",
    "question": "(SES-PE 2018 — Analista em Saúde – Administrador (Diarista), Instituto AOCP, questão 23) A fórmula geral de juros compostos para o cálculo do montante (M) é: M = C.(1+i)n. Se você aplicar a juros compostos um capital de R$ 2.000,00, a 5% ao mês, durante 2 meses, qual será o montante e o valor dos juros compostos ao final desses dois meses?",
    "options": [
      "R$ 2.200,00 e R$ 200,00.",
      "R$ 2.105,00 e R$ 105,00.",
      "R$ 2.205,00 e R$ 205,00.",
      "R$ 4.200,00 e R$ 200,00.",
      "R$ 2.100,00 e R$ 100,00."
    ],
    "answer": 2,
    "explanation": "M = 2.000 × 1,05² = 2.000 × 1,1025 = R$ 2.205,00; juros = 2.205 − 2.000 = R$ 205,00.",
    "optionExplanations": [
      "Isso seria juros simples de 10% no período.",
      "Cálculo incorreto da capitalização.",
      "Correta: montante 2.205 e juros 205.",
      "Dobra o capital sem fundamento.",
      "É só um mês de juros."
    ],
    "ano": 2018,
    "orgao": "Secretaria Estadual de Saúde de Pernambuco (SES-PE)",
    "cargo": "Analista em Saúde — Administrador (Diarista)",
    "source": "Prova oficial SES-PE — Instituto AOCP (Concurso Público Edital nº 001/2018, Analista em Saúde — Administrador (Diarista), nível superior, Prova 1, manhã, aplicada em 21/10/2018; gabarito pós-recursos/definitivo da manhã conferido questão a questão: específicas q21-40 D A C B E A D B E C D B A C E A B C D E, sem anulada nem alteração nos pareceres oficiais da manhã). Núcleo comum q1-20 já importado em academy-bank-sespe-analista-enf-2018.js. Caderno com gabarito pós-recursos ao fim: https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista Pareceres: https://arquivos-site.institutoaocp.org.br/publicacoes/sespe_pareceresmanha.pdf",
    "sourceUrl": "https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-administrador-024",
    "subject": "Matemática Financeira",
    "topic": "Séries de pagamentos — carência",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Administração",
    "difficulty": "Média",
    "question": "(SES-PE 2018 — Analista em Saúde – Administrador (Diarista), Instituto AOCP, questão 24) Com relação às séries de pagamentos das operações financeiras que envolvem pagamentos ou recebimentos parcelados, assinale a alternativa que apresenta as operações caracterizadas pela condição de vencimento da primeira parcela ocorrer em um período superior ao primeiro período subsequente ao da compra.",
    "options": [
      "Operações antecipadas com carência postecipada.",
      "Operações com carência postecipada.",
      "Operações antecipadas.",
      "Operações postecipadas.",
      "Operações sem carência."
    ],
    "answer": 1,
    "explanation": "Se a primeira parcela vence depois do primeiro período seguinte à compra, há carência; como os pagamentos são no fim dos períodos, é carência postecipada (diferida).",
    "optionExplanations": [
      "Antecipada pagaria no início; não combina com a carência descrita.",
      "Correta: operações com carência postecipada.",
      "Antecipada: primeira parcela no ato/início.",
      "Postecipada comum vence já no 1º período seguinte.",
      "Sem carência não adia a primeira parcela."
    ],
    "ano": 2018,
    "orgao": "Secretaria Estadual de Saúde de Pernambuco (SES-PE)",
    "cargo": "Analista em Saúde — Administrador (Diarista)",
    "source": "Prova oficial SES-PE — Instituto AOCP (Concurso Público Edital nº 001/2018, Analista em Saúde — Administrador (Diarista), nível superior, Prova 1, manhã, aplicada em 21/10/2018; gabarito pós-recursos/definitivo da manhã conferido questão a questão: específicas q21-40 D A C B E A D B E C D B A C E A B C D E, sem anulada nem alteração nos pareceres oficiais da manhã). Núcleo comum q1-20 já importado em academy-bank-sespe-analista-enf-2018.js. Caderno com gabarito pós-recursos ao fim: https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista Pareceres: https://arquivos-site.institutoaocp.org.br/publicacoes/sespe_pareceresmanha.pdf",
    "sourceUrl": "https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-administrador-025",
    "subject": "Matemática Financeira",
    "topic": "Sistema de Amortização Constante (SAC)",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Administração",
    "difficulty": "Média",
    "question": "(SES-PE 2018 — Analista em Saúde – Administrador (Diarista), Instituto AOCP, questão 25) Existem diversos mecanismos ou sistemas de amortização de dívidas reconhecidas internacionalmente. Assinale a alternativa que apresenta características do sistema de amortização constante.",
    "options": [
      "É considerado ideal na ausência de indexadores, com valor da amortização menor no início do contrato.",
      "É considerado adequado para contratos de prazo curto e que têm prestações fixas durante o contrato.",
      "É considerado um sistema de amortização com prazo remanescente no recálculo das parcelas do contrato.",
      "É considerado um sistema que força o crescimento da amortização e a rapidez do pagamento do contrato.",
      "É considerado um sistema linear, com valor da amortização maior e menos juros ao longo do contrato."
    ],
    "answer": 4,
    "explanation": "No SAC a amortização é constante (linear), as prestações decrescem e os juros caem ao longo do contrato — gabarito oficial E.",
    "optionExplanations": [
      "Amortização menor no início descreve outro sistema (Price).",
      "Prestação fixa é o sistema francês/Price.",
      "Não é a característica definidora do SAC.",
      "Crescimento da amortização é do Price, não do SAC.",
      "Correta pelo gabarito: sistema linear, juros decrescentes."
    ],
    "ano": 2018,
    "orgao": "Secretaria Estadual de Saúde de Pernambuco (SES-PE)",
    "cargo": "Analista em Saúde — Administrador (Diarista)",
    "source": "Prova oficial SES-PE — Instituto AOCP (Concurso Público Edital nº 001/2018, Analista em Saúde — Administrador (Diarista), nível superior, Prova 1, manhã, aplicada em 21/10/2018; gabarito pós-recursos/definitivo da manhã conferido questão a questão: específicas q21-40 D A C B E A D B E C D B A C E A B C D E, sem anulada nem alteração nos pareceres oficiais da manhã). Núcleo comum q1-20 já importado em academy-bank-sespe-analista-enf-2018.js. Caderno com gabarito pós-recursos ao fim: https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista Pareceres: https://arquivos-site.institutoaocp.org.br/publicacoes/sespe_pareceresmanha.pdf",
    "sourceUrl": "https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-administrador-026",
    "subject": "Administração Geral",
    "topic": "Fordismo — linha de montagem",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Administração",
    "difficulty": "Fácil",
    "question": "(SES-PE 2018 — Analista em Saúde – Administrador (Diarista), Instituto AOCP, questão 26) A Teoria da Administração tem, entre seus precursores, a figura de Henry Ford com o enfoque da linha de montagem para a produção em massa que considerava duas premissas, sendo elas:",
    "options": [
      "fabricação de peças padronizadas e intercambiáveis e trabalho especializado.",
      "racionalização e definição dos processos de trabalho e melhor desempenho das pessoas.",
      "redução de desperdícios e aumento de lucratividade para funcionários e dono da empresa.",
      "exercício de papéis, funções, responsabilidades e aplicação dos princípios de Administração.",
      "definição de objetivos e cobrança dos resultados alcançados pelas áreas da empresa."
    ],
    "answer": 0,
    "explanation": "Fordismo: peças padronizadas/intercambiáveis + trabalho especializado na linha de montagem, viabilizando a produção em massa.",
    "optionExplanations": [
      "Correta: padronização/intercambiabilidade e especialização.",
      "É linguagem da administração científica em geral.",
      "Redução de desperdício remete mais ao toyotismo/lean.",
      "Papéis/princípios remetem a Fayol.",
      "Objetivos/resultados remetem à APO."
    ],
    "ano": 2018,
    "orgao": "Secretaria Estadual de Saúde de Pernambuco (SES-PE)",
    "cargo": "Analista em Saúde — Administrador (Diarista)",
    "source": "Prova oficial SES-PE — Instituto AOCP (Concurso Público Edital nº 001/2018, Analista em Saúde — Administrador (Diarista), nível superior, Prova 1, manhã, aplicada em 21/10/2018; gabarito pós-recursos/definitivo da manhã conferido questão a questão: específicas q21-40 D A C B E A D B E C D B A C E A B C D E, sem anulada nem alteração nos pareceres oficiais da manhã). Núcleo comum q1-20 já importado em academy-bank-sespe-analista-enf-2018.js. Caderno com gabarito pós-recursos ao fim: https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista Pareceres: https://arquivos-site.institutoaocp.org.br/publicacoes/sespe_pareceresmanha.pdf",
    "sourceUrl": "https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-administrador-027",
    "subject": "Administração Geral",
    "topic": "Funções administrativas — PODC",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Administração",
    "difficulty": "Média",
    "question": "(SES-PE 2018 — Analista em Saúde – Administrador (Diarista), Instituto AOCP, questão 27) As funções da Administração são planejamento, organização, direção e controle. Assinale a alternativa que apresenta, nessa ordem, uma definição de cada uma dessas funções.",
    "options": [
      "Colocar e executar ações para concretizar os sistemas da empresa; estabelecer análises dos motivos de variações verificadas; definir as tarefas que cada pessoa deve executarem seu trabalho; e definir meios, modos e alternativas para alcançar os objetivos.",
      "Coordenar os processos de transformação de recursos materiais e humanos para o alcance dos objetivos; tomar decisões para fazer as coisas acontecerem; identificar a necessidade de alterar objetivos, estratégias e ações; e desenvolver procedimentos, políticas e táticas.",
      "Desenvolver a competência, a realização e o bem-estar das pessoas; comparar o planejado com o executado para medir a efetividade alcançada; criar objetivos a serem alcançados no futuro; e coordenar recursos materiais e humanos para montar uma estrutura organizacional.",
      "Desenvolvimento e aplicação de decisões e de ações operacionais; fazer a divisão do trabalho entre as pessoas; estabelecer mecanismos de treinamento, capacitação, motivação e comunicação; e analisar por quais motivos os objetivos planejados foram, ou não, alcançados.",
      "Estabelecer parâmetros quantitativos e qualitativos; solucionar problemas e tomar decisões para fazer as coisas acontecerem; definir estratégias para se alcançar os objetivos; e definir níveis de autoridade e de responsabilidade das pessoas para a realização do trabalho."
    ],
    "answer": 3,
    "explanation": "Na ordem PODC: planejar (decisões/ações), organizar (divisão do trabalho), dirigir (treinamento, motivação, comunicação) e controlar (analisar desvios do planejado).",
    "optionExplanations": [
      "Ordem das definições trocada.",
      "Ordem das definições trocada.",
      "Começa por pessoas/controle, fora da ordem.",
      "Correta: planejamento, organização, direção e controle nessa ordem.",
      "Definições fora da ordem pedida."
    ],
    "ano": 2018,
    "orgao": "Secretaria Estadual de Saúde de Pernambuco (SES-PE)",
    "cargo": "Analista em Saúde — Administrador (Diarista)",
    "source": "Prova oficial SES-PE — Instituto AOCP (Concurso Público Edital nº 001/2018, Analista em Saúde — Administrador (Diarista), nível superior, Prova 1, manhã, aplicada em 21/10/2018; gabarito pós-recursos/definitivo da manhã conferido questão a questão: específicas q21-40 D A C B E A D B E C D B A C E A B C D E, sem anulada nem alteração nos pareceres oficiais da manhã). Núcleo comum q1-20 já importado em academy-bank-sespe-analista-enf-2018.js. Caderno com gabarito pós-recursos ao fim: https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista Pareceres: https://arquivos-site.institutoaocp.org.br/publicacoes/sespe_pareceresmanha.pdf",
    "sourceUrl": "https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-administrador-028",
    "subject": "Administração Geral",
    "topic": "Custos da qualidade — avaliação",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Administração",
    "difficulty": "Fácil",
    "question": "(SES-PE 2018 — Analista em Saúde – Administrador (Diarista), Instituto AOCP, questão 28) Na administração da qualidade, existem os custos da qualidade e da não qualidade. Assinale a alternativa que apresenta o custo da qualidade definido como gastos com atividades para identificação de produtos ou serviços defeituosos antes da chegada ao cliente, externo ou interno.",
    "options": [
      "Custo de prevenção.",
      "Custo com avaliação.",
      "Custo com falhas externas.",
      "Custo com falhas internas.",
      "Custo com falhas internas e externas."
    ],
    "answer": 1,
    "explanation": "Inspecionar/testar para detectar defeito antes do cliente é custo de avaliação (appraisal). Prevenção evita o defeito; falhas são o custo do defeito já ocorrido.",
    "optionExplanations": [
      "Prevenção evita que o defeito ocorra.",
      "Correta: custo com avaliação.",
      "Falha externa é defeito que chegou ao cliente.",
      "Falha interna é o custo do defeito detectado internamente, não da inspeção.",
      "Mistura categorias de falha, não a de detecção."
    ],
    "ano": 2018,
    "orgao": "Secretaria Estadual de Saúde de Pernambuco (SES-PE)",
    "cargo": "Analista em Saúde — Administrador (Diarista)",
    "source": "Prova oficial SES-PE — Instituto AOCP (Concurso Público Edital nº 001/2018, Analista em Saúde — Administrador (Diarista), nível superior, Prova 1, manhã, aplicada em 21/10/2018; gabarito pós-recursos/definitivo da manhã conferido questão a questão: específicas q21-40 D A C B E A D B E C D B A C E A B C D E, sem anulada nem alteração nos pareceres oficiais da manhã). Núcleo comum q1-20 já importado em academy-bank-sespe-analista-enf-2018.js. Caderno com gabarito pós-recursos ao fim: https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista Pareceres: https://arquivos-site.institutoaocp.org.br/publicacoes/sespe_pareceresmanha.pdf",
    "sourceUrl": "https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-administrador-029",
    "subject": "Administração Geral",
    "topic": "Gestão da cadeia de suprimentos (SCM)",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Administração",
    "difficulty": "Média",
    "question": "(SES-PE 2018 — Analista em Saúde – Administrador (Diarista), Instituto AOCP, questão 29) Uma das mudanças mais significativas de paradigmas, a qual se constitui como fator essencial de competitividade do gerenciamento de cadeias de suprimento para o sucesso das organizações, é",
    "options": [
      "a competitividade entre variados sistemas de informações de diferentes empresas da mesma cadeia de suprimentos.",
      "o desenvolvimento de produtos de diferentes empresas que atuam dentro da mesma cadeia de suprimentos.",
      "a inovação de procedimentos estratégicos envolvendo diferentes empresas da mesma cadeia de suprimentos.",
      "a logística incluindo as atividades importantes para a disponibilização de bens e serviços na cadeia de suprimentos.",
      "a integração dos processos de negócios de diferentes empresas da mesma cadeia de suprimentos."
    ],
    "answer": 4,
    "explanation": "A mudança de paradigma do SCM é competir cadeia contra cadeia, integrando processos de negócios das empresas parceiras.",
    "optionExplanations": [
      "Competitividade interna entre sistemas não é o paradigma.",
      "Desenvolvimento isolado de produtos não integra a cadeia.",
      "Inovação genérica não é o fator essencial cobrado.",
      "Logística é parte, não a integração de processos.",
      "Correta: integração dos processos de negócios na cadeia."
    ],
    "ano": 2018,
    "orgao": "Secretaria Estadual de Saúde de Pernambuco (SES-PE)",
    "cargo": "Analista em Saúde — Administrador (Diarista)",
    "source": "Prova oficial SES-PE — Instituto AOCP (Concurso Público Edital nº 001/2018, Analista em Saúde — Administrador (Diarista), nível superior, Prova 1, manhã, aplicada em 21/10/2018; gabarito pós-recursos/definitivo da manhã conferido questão a questão: específicas q21-40 D A C B E A D B E C D B A C E A B C D E, sem anulada nem alteração nos pareceres oficiais da manhã). Núcleo comum q1-20 já importado em academy-bank-sespe-analista-enf-2018.js. Caderno com gabarito pós-recursos ao fim: https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista Pareceres: https://arquivos-site.institutoaocp.org.br/publicacoes/sespe_pareceresmanha.pdf",
    "sourceUrl": "https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-administrador-030",
    "subject": "Administração de Materiais",
    "topic": "Gestão de estoques — dimensionamento",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Administração",
    "difficulty": "Fácil",
    "question": "(SES-PE 2018 — Analista em Saúde – Administrador (Diarista), Instituto AOCP, questão 30) Assinale a alternativa que apresenta a atividade da gestão de estoques que é fundamentada na previsão de demanda.",
    "options": [
      "Reabastecimento just-in-time de estoques.",
      "Recebimento e identificação de material.",
      "Dimensionamento de estoques.",
      "Classificação dos estoques.",
      "Arranjo físico do depósito."
    ],
    "answer": 2,
    "explanation": "Dimensionar estoque (quanto manter, estoque mínimo/máximo, ponto de pedido) parte da previsão de demanda.",
    "optionExplanations": [
      "JIT busca estoque mínimo puxado pela demanda real.",
      "Recebimento é conferência/entrada do material.",
      "Correta: dimensionamento fundamentado na previsão.",
      "Classificação (ABC etc.) ordena por importância.",
      "Arranjo físico é layout do almoxarifado."
    ],
    "ano": 2018,
    "orgao": "Secretaria Estadual de Saúde de Pernambuco (SES-PE)",
    "cargo": "Analista em Saúde — Administrador (Diarista)",
    "source": "Prova oficial SES-PE — Instituto AOCP (Concurso Público Edital nº 001/2018, Analista em Saúde — Administrador (Diarista), nível superior, Prova 1, manhã, aplicada em 21/10/2018; gabarito pós-recursos/definitivo da manhã conferido questão a questão: específicas q21-40 D A C B E A D B E C D B A C E A B C D E, sem anulada nem alteração nos pareceres oficiais da manhã). Núcleo comum q1-20 já importado em academy-bank-sespe-analista-enf-2018.js. Caderno com gabarito pós-recursos ao fim: https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista Pareceres: https://arquivos-site.institutoaocp.org.br/publicacoes/sespe_pareceresmanha.pdf",
    "sourceUrl": "https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-administrador-031",
    "subject": "Administração Geral",
    "topic": "Gestão participativa — árvore de problemas",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Administração",
    "difficulty": "Média",
    "question": "(SES-PE 2018 — Analista em Saúde – Administrador (Diarista), Instituto AOCP, questão 31) Assinale a alternativa que apresenta a ferramenta de gestão participativa caracterizada por diagramas de causa e efeito.",
    "options": [
      "Matriz FOFA.",
      "Linha do tempo.",
      "Diagrama de Venn.",
      "Árvores de problemas.",
      "Mapeamento participativo."
    ],
    "answer": 3,
    "explanation": "A árvore de problemas organiza causas (raízes) e efeitos (galhos) de um problema central — diagrama de causa e efeito da gestão participativa/planejamento.",
    "optionExplanations": [
      "FOFA/SWOT cruza forças, fraquezas, oportunidades e ameaças.",
      "Linha do tempo ordena eventos cronologicamente.",
      "Venn mostra interseções entre conjuntos.",
      "Correta: causas e efeitos do problema.",
      "Mapeamento participativo levanta território/atores."
    ],
    "ano": 2018,
    "orgao": "Secretaria Estadual de Saúde de Pernambuco (SES-PE)",
    "cargo": "Analista em Saúde — Administrador (Diarista)",
    "source": "Prova oficial SES-PE — Instituto AOCP (Concurso Público Edital nº 001/2018, Analista em Saúde — Administrador (Diarista), nível superior, Prova 1, manhã, aplicada em 21/10/2018; gabarito pós-recursos/definitivo da manhã conferido questão a questão: específicas q21-40 D A C B E A D B E C D B A C E A B C D E, sem anulada nem alteração nos pareceres oficiais da manhã). Núcleo comum q1-20 já importado em academy-bank-sespe-analista-enf-2018.js. Caderno com gabarito pós-recursos ao fim: https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista Pareceres: https://arquivos-site.institutoaocp.org.br/publicacoes/sespe_pareceresmanha.pdf",
    "sourceUrl": "https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-administrador-032",
    "subject": "Administração Geral",
    "topic": "Gestão estratégica",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Administração",
    "difficulty": "Média",
    "question": "(SES-PE 2018 — Analista em Saúde – Administrador (Diarista), Instituto AOCP, questão 32) A gestão estratégica é uma das áreas do campo da gestão de maior destaque e relevância. A gestão estratégica é relevante",
    "options": [
      "porque representa a implementação prática das atividades de planejamento organizacional que permitem aos gestores reconhecer operações deficientes no cotidiano que necessitam de um encadeamento junto ao mercado de atuação.",
      "porque se constitui em um conjunto de ações gerenciais que permitem aos gestores de uma empresa mantê-la integrada ao seu meio envolvente e no curso correto de desenvolvimento, possibilitando atingir seus objetivos e sua missão.",
      "porque incorpora em seu desenvolvimento toda a estruturação e funcionamento operacional, permitindo que os gestores e colaboradores dialoguem e participem de todo processo administrativo da organização.",
      "porque é caracterizada pela presença de múltiplas dimensões associadas ao perfil dirigente e em consonância com as abordagens organizacionais mais adequadas ao crescimento da organização.",
      "por causa da estruturação organizacional ajustada às áreas funcionais e processos administrativos que permitem aos dirigentes a tomada de decisões isentas de riscos assumidos pela empresa."
    ],
    "answer": 1,
    "explanation": "Gestão estratégica mantém a organização integrada ao ambiente e no rumo do desenvolvimento, para atingir objetivos e missão.",
    "optionExplanations": [
      "Reduz a estratégia ao operacional/cotidiano.",
      "Correta: integração ao meio e rumo aos objetivos/missão.",
      "Foca estrutura operacional e participação, não estratégia.",
      "Descrição vaga do perfil dirigente.",
      "Decisão nunca é isenta de riscos."
    ],
    "ano": 2018,
    "orgao": "Secretaria Estadual de Saúde de Pernambuco (SES-PE)",
    "cargo": "Analista em Saúde — Administrador (Diarista)",
    "source": "Prova oficial SES-PE — Instituto AOCP (Concurso Público Edital nº 001/2018, Analista em Saúde — Administrador (Diarista), nível superior, Prova 1, manhã, aplicada em 21/10/2018; gabarito pós-recursos/definitivo da manhã conferido questão a questão: específicas q21-40 D A C B E A D B E C D B A C E A B C D E, sem anulada nem alteração nos pareceres oficiais da manhã). Núcleo comum q1-20 já importado em academy-bank-sespe-analista-enf-2018.js. Caderno com gabarito pós-recursos ao fim: https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista Pareceres: https://arquivos-site.institutoaocp.org.br/publicacoes/sespe_pareceresmanha.pdf",
    "sourceUrl": "https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-administrador-033",
    "subject": "Administração Geral",
    "topic": "Cultura organizacional — níveis de Schein",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Administração",
    "difficulty": "Fácil",
    "question": "(SES-PE 2018 — Analista em Saúde – Administrador (Diarista), Instituto AOCP, questão 33) Assinale a alternativa que apresenta as formas de apreensão da cultura organizacional.",
    "options": [
      "Artefatos visíveis, valores compartilhados e pressupostos básicos.",
      "Integração e credibilidade, produtividade e talentos, rotatividade e abstenção.",
      "Transitoriedade, avaliações de percepções e relações interpessoais e comunicação.",
      "Mudanças fáceis e rápidas, proximidade dos fatos observados e nível de satisfação.",
      "Necessidades e valores humanos, eficiência e produtividade dos fluxos de trabalho."
    ],
    "answer": 0,
    "explanation": "São os três níveis de Schein: artefatos visíveis, valores compartilhados (declarados) e pressupostos básicos (inconscientes).",
    "optionExplanations": [
      "Correta: níveis de Schein.",
      "Não são níveis de cultura.",
      "Não são níveis de cultura.",
      "Não são níveis de cultura.",
      "Não são níveis de cultura."
    ],
    "ano": 2018,
    "orgao": "Secretaria Estadual de Saúde de Pernambuco (SES-PE)",
    "cargo": "Analista em Saúde — Administrador (Diarista)",
    "source": "Prova oficial SES-PE — Instituto AOCP (Concurso Público Edital nº 001/2018, Analista em Saúde — Administrador (Diarista), nível superior, Prova 1, manhã, aplicada em 21/10/2018; gabarito pós-recursos/definitivo da manhã conferido questão a questão: específicas q21-40 D A C B E A D B E C D B A C E A B C D E, sem anulada nem alteração nos pareceres oficiais da manhã). Núcleo comum q1-20 já importado em academy-bank-sespe-analista-enf-2018.js. Caderno com gabarito pós-recursos ao fim: https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista Pareceres: https://arquivos-site.institutoaocp.org.br/publicacoes/sespe_pareceresmanha.pdf",
    "sourceUrl": "https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-administrador-034",
    "subject": "Administração Geral",
    "topic": "Liderança transformacional",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Administração",
    "difficulty": "Fácil",
    "question": "(SES-PE 2018 — Analista em Saúde – Administrador (Diarista), Instituto AOCP, questão 34) Considerando a liderança transacional e a liderança transformacional, assinale a alternativa que apresenta algumas das formas básicas de gerenciamento de comportamentos da liderança transformacional.",
    "options": [
      "Recompensa contingencial, gerenciamento ativo por exceção, gerenciamento passivo por exceção e laissez-faire.",
      "Consulta aos seus seguidores, monitoramento do desempenho, feedbacks negativos ou repreensões e foco nas interações.",
      "Carisma ou influência idealizada, motivação inspiracional, estimulação intelectual e consideração individualizada.",
      "Visão compartilhada de futuro, autoridade burocrática, busca da melhor performance dos indivíduos e transações.",
      "Credibilidade como parte fundamental e mediadora, os liderados são recompensados e o líder ganha força atendendo às expectativas dos seguidores."
    ],
    "answer": 2,
    "explanation": "Os '4 Is' transformacionais: influência idealizada (carisma), motivação inspiracional, estimulação intelectual e consideração individualizada.",
    "optionExplanations": [
      "Isso é liderança TRANSACIONAL (+ laissez-faire).",
      "Monitoramento/repreensão é transacional.",
      "Correta: os quatro componentes transformacionais.",
      "Autoridade burocrática/transações não são transformacionais.",
      "Recompensa ao liderado é troca transacional."
    ],
    "ano": 2018,
    "orgao": "Secretaria Estadual de Saúde de Pernambuco (SES-PE)",
    "cargo": "Analista em Saúde — Administrador (Diarista)",
    "source": "Prova oficial SES-PE — Instituto AOCP (Concurso Público Edital nº 001/2018, Analista em Saúde — Administrador (Diarista), nível superior, Prova 1, manhã, aplicada em 21/10/2018; gabarito pós-recursos/definitivo da manhã conferido questão a questão: específicas q21-40 D A C B E A D B E C D B A C E A B C D E, sem anulada nem alteração nos pareceres oficiais da manhã). Núcleo comum q1-20 já importado em academy-bank-sespe-analista-enf-2018.js. Caderno com gabarito pós-recursos ao fim: https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista Pareceres: https://arquivos-site.institutoaocp.org.br/publicacoes/sespe_pareceresmanha.pdf",
    "sourceUrl": "https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-administrador-035",
    "subject": "Administração Geral",
    "topic": "Diagnóstico de conflitos organizacionais",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Administração",
    "difficulty": "Difícil",
    "question": "(SES-PE 2018 — Analista em Saúde – Administrador (Diarista), Instituto AOCP, questão 35) Considerando os modelos estruturais e processuais de diagnóstico de conflitos nas organizações, que são complementares no entendimento do conflito, assinale a alternativa que apresenta os níveis de análise desses modelos.",
    "options": [
      "Análise pessoal do conflito, análise coletiva do conflito e análise conjuntural do conflito.",
      "Análise estratégica do conflito, análise tática do conflito e análise operacional do conflito.",
      "Análise focada do conflito, análise diferencial do conflito e análise global do conflito.",
      "Análise interna do conflito, análise externa do conflito e análise combinatória do conflito.",
      "Análise estrutural do conflito, análise dinâmica do conflito e análise diacrônica do conflito."
    ],
    "answer": 4,
    "explanation": "Pelo gabarito oficial, os níveis são estrutural (condições), dinâmico (processo/interação) e diacrônico (evolução no tempo).",
    "optionExplanations": [
      "Não é a tríade dos modelos citados.",
      "Níveis de planejamento, não de diagnóstico de conflito.",
      "Não é a tríade dos modelos citados.",
      "Não é a tríade dos modelos citados.",
      "Correta: estrutural, dinâmica e diacrônica."
    ],
    "ano": 2018,
    "orgao": "Secretaria Estadual de Saúde de Pernambuco (SES-PE)",
    "cargo": "Analista em Saúde — Administrador (Diarista)",
    "source": "Prova oficial SES-PE — Instituto AOCP (Concurso Público Edital nº 001/2018, Analista em Saúde — Administrador (Diarista), nível superior, Prova 1, manhã, aplicada em 21/10/2018; gabarito pós-recursos/definitivo da manhã conferido questão a questão: específicas q21-40 D A C B E A D B E C D B A C E A B C D E, sem anulada nem alteração nos pareceres oficiais da manhã). Núcleo comum q1-20 já importado em academy-bank-sespe-analista-enf-2018.js. Caderno com gabarito pós-recursos ao fim: https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista Pareceres: https://arquivos-site.institutoaocp.org.br/publicacoes/sespe_pareceresmanha.pdf",
    "sourceUrl": "https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-administrador-036",
    "subject": "Administração Pública",
    "topic": "Lei estadual nº 7.741/1978 (PE)",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Administração",
    "difficulty": "Difícil",
    "question": "(SES-PE 2018 — Analista em Saúde – Administrador (Diarista), Instituto AOCP, questão 36) Assinale a alternativa que apresenta as instituições que estão sujeitas às normas estabelecidas na Lei nº 7.741/1978.",
    "options": [
      "As entidades da administração indireta e as fundações originadas do patrimônio estadual ou que recebem transferências à conta do Orçamento do Estado.",
      "As entidades da administração direta e as instituições com participação do patrimônio estadual ou que são mantidas por recursos do Orçamento do Estado.",
      "As instituições sem fins lucrativos vinculadas à administração estadual e outras organizações não governamentais que venham a contar com recursos do tesouro estadual.",
      "As instituições de utilidade pública declaradas pela administração estadual e outras organizações privadas que prestem serviços à administração estadual.",
      "As instituições com ou sem fins lucrativos ligadas à administração estadual e as organizações não governamentais que tenham qualquer vínculo com o tesouro estadual."
    ],
    "answer": 0,
    "explanation": "Lei estadual nº 7.741/1978 (Código de Administração Financeira de PE): sujeita entidades da administração indireta e fundações originadas do patrimônio estadual ou que recebem transferências do Orçamento do Estado.",
    "optionExplanations": [
      "Correta: indireta + fundações do patrimônio/transferências estaduais.",
      "Troca indireta por direta.",
      "Amplia para ONGs em geral.",
      "Utilidade pública/prestadoras não é o âmbito da lei.",
      "'Qualquer vínculo' amplia além da lei."
    ],
    "ano": 2018,
    "orgao": "Secretaria Estadual de Saúde de Pernambuco (SES-PE)",
    "cargo": "Analista em Saúde — Administrador (Diarista)",
    "source": "Prova oficial SES-PE — Instituto AOCP (Concurso Público Edital nº 001/2018, Analista em Saúde — Administrador (Diarista), nível superior, Prova 1, manhã, aplicada em 21/10/2018; gabarito pós-recursos/definitivo da manhã conferido questão a questão: específicas q21-40 D A C B E A D B E C D B A C E A B C D E, sem anulada nem alteração nos pareceres oficiais da manhã). Núcleo comum q1-20 já importado em academy-bank-sespe-analista-enf-2018.js. Caderno com gabarito pós-recursos ao fim: https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista Pareceres: https://arquivos-site.institutoaocp.org.br/publicacoes/sespe_pareceresmanha.pdf",
    "sourceUrl": "https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-administrador-037",
    "subject": "Administração Pública",
    "topic": "Classificação da receita — fontes (PE)",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Administração",
    "difficulty": "Média",
    "question": "(SES-PE 2018 — Analista em Saúde – Administrador (Diarista), Instituto AOCP, questão 37) Com relação à classificação da receita, o Código de Administração Financeira do Estado de Pernambuco estabelece que a discriminação da receita, de forma a identificar especificamente a sua origem, será feita por",
    "options": [
      "aplicação.",
      "fontes.",
      "utilização.",
      "credor.",
      "setor."
    ],
    "answer": 1,
    "explanation": "Identificar a origem da receita é discriminá-la por fontes (fonte de recursos).",
    "optionExplanations": [
      "Aplicação é destino/uso, não origem.",
      "Correta: por fontes.",
      "Utilização é uso do recurso.",
      "Credor identifica quem tem a receber.",
      "Setor não identifica a origem."
    ],
    "ano": 2018,
    "orgao": "Secretaria Estadual de Saúde de Pernambuco (SES-PE)",
    "cargo": "Analista em Saúde — Administrador (Diarista)",
    "source": "Prova oficial SES-PE — Instituto AOCP (Concurso Público Edital nº 001/2018, Analista em Saúde — Administrador (Diarista), nível superior, Prova 1, manhã, aplicada em 21/10/2018; gabarito pós-recursos/definitivo da manhã conferido questão a questão: específicas q21-40 D A C B E A D B E C D B A C E A B C D E, sem anulada nem alteração nos pareceres oficiais da manhã). Núcleo comum q1-20 já importado em academy-bank-sespe-analista-enf-2018.js. Caderno com gabarito pós-recursos ao fim: https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista Pareceres: https://arquivos-site.institutoaocp.org.br/publicacoes/sespe_pareceresmanha.pdf",
    "sourceUrl": "https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-administrador-038",
    "subject": "Administração Pública",
    "topic": "Lei nº 4.320/1964 — princípios orçamentários",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Administração",
    "difficulty": "Fácil",
    "question": "(SES-PE 2018 — Analista em Saúde – Administrador (Diarista), Instituto AOCP, questão 38) Conforme preceitua a Lei Federal nº 4.320/1964,a Lei do Orçamento conterá a discriminação da receita e despesa de forma a evidenciar a política econômica financeira e o programa de trabalho do Governo, obedecidos os princípios de",
    "options": [
      "igualdade, simetria e legalidade.",
      "isonomia, liberdade e contraditório.",
      "unidade, universalidade e anualidade.",
      "celeridade, proporcionalidade e economia.",
      "impessoalidade, moralidade e publicidade."
    ],
    "answer": 2,
    "explanation": "Art. 2º da Lei nº 4.320/1964: princípios da unidade, universalidade e anualidade.",
    "optionExplanations": [
      "Não são os princípios do art. 2º.",
      "Não são princípios orçamentários da lei.",
      "Correta: unidade, universalidade e anualidade.",
      "Não são os princípios do art. 2º.",
      "São princípios da administração (art. 37 CF), não do orçamento na 4.320."
    ],
    "ano": 2018,
    "orgao": "Secretaria Estadual de Saúde de Pernambuco (SES-PE)",
    "cargo": "Analista em Saúde — Administrador (Diarista)",
    "source": "Prova oficial SES-PE — Instituto AOCP (Concurso Público Edital nº 001/2018, Analista em Saúde — Administrador (Diarista), nível superior, Prova 1, manhã, aplicada em 21/10/2018; gabarito pós-recursos/definitivo da manhã conferido questão a questão: específicas q21-40 D A C B E A D B E C D B A C E A B C D E, sem anulada nem alteração nos pareceres oficiais da manhã). Núcleo comum q1-20 já importado em academy-bank-sespe-analista-enf-2018.js. Caderno com gabarito pós-recursos ao fim: https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista Pareceres: https://arquivos-site.institutoaocp.org.br/publicacoes/sespe_pareceresmanha.pdf",
    "sourceUrl": "https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-administrador-039",
    "subject": "Administração Pública",
    "topic": "Lei nº 4.320/1964 — despesas de capital",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Administração",
    "difficulty": "Fácil",
    "question": "(SES-PE 2018 — Analista em Saúde – Administrador (Diarista), Instituto AOCP, questão 39) A Lei nº 4.320/1964 estabelece que as despesas serão classificadas nas categorias econômicas de despesas correntes e despesas de capital. Assinale a alternativa que apresenta somente algumas das despesas de capital.",
    "options": [
      "Encargos diversos, subvenções econômicas e juros da dívida pública.",
      "Pessoal civil, pessoal militar, subvenções sociais e pensionistas.",
      "Serviços de terceiros, contribuição de previdência social e inativos.",
      "Obras públicas, aquisição de imóveis e amortização da dívida pública.",
      "Serviços em regime de programação especial e serviços de terceiros."
    ],
    "answer": 3,
    "explanation": "Despesas de capital: investimentos (obras, imóveis), inversões financeiras e transferências de capital (amortização da dívida).",
    "optionExplanations": [
      "São despesas correntes (custeio/transferências correntes).",
      "São despesas correntes de pessoal/transferências.",
      "São despesas correntes.",
      "Correta: só despesas de capital.",
      "São despesas correntes de custeio."
    ],
    "ano": 2018,
    "orgao": "Secretaria Estadual de Saúde de Pernambuco (SES-PE)",
    "cargo": "Analista em Saúde — Administrador (Diarista)",
    "source": "Prova oficial SES-PE — Instituto AOCP (Concurso Público Edital nº 001/2018, Analista em Saúde — Administrador (Diarista), nível superior, Prova 1, manhã, aplicada em 21/10/2018; gabarito pós-recursos/definitivo da manhã conferido questão a questão: específicas q21-40 D A C B E A D B E C D B A C E A B C D E, sem anulada nem alteração nos pareceres oficiais da manhã). Núcleo comum q1-20 já importado em academy-bank-sespe-analista-enf-2018.js. Caderno com gabarito pós-recursos ao fim: https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista Pareceres: https://arquivos-site.institutoaocp.org.br/publicacoes/sespe_pareceresmanha.pdf",
    "sourceUrl": "https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-administrador-040",
    "subject": "Administração Pública",
    "topic": "Lei nº 4.320/1964 — quadro de capital trienal",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Administração",
    "difficulty": "Média",
    "question": "(SES-PE 2018 — Analista em Saúde – Administrador (Diarista), Instituto AOCP, questão 40) Na elaboração da proposta orçamentária, quanto às previsões plurienais, de acordo com a Lei nº 4.320/1964, as receitas e despesas de capital serão objeto de um Quadro de Recursos e de Aplicação de Capital, aprovado por decreto do Poder Executivo, abrangendo, no mínimo, o período de",
    "options": [
      "um quadriênio.",
      "um biênio.",
      "um decênio.",
      "um quinquênio.",
      "um triênio."
    ],
    "answer": 4,
    "explanation": "Art. 23 da Lei nº 4.320/1964: Quadro de Recursos e de Aplicação de Capital abrangendo, no mínimo, um triênio.",
    "optionExplanations": [
      "Prazo maior que o mínimo legal cobrado.",
      "Abaixo do mínimo legal.",
      "Prazo maior que o mínimo legal cobrado.",
      "Prazo maior que o mínimo legal cobrado.",
      "Correta: no mínimo um triênio."
    ],
    "ano": 2018,
    "orgao": "Secretaria Estadual de Saúde de Pernambuco (SES-PE)",
    "cargo": "Analista em Saúde — Administrador (Diarista)",
    "source": "Prova oficial SES-PE — Instituto AOCP (Concurso Público Edital nº 001/2018, Analista em Saúde — Administrador (Diarista), nível superior, Prova 1, manhã, aplicada em 21/10/2018; gabarito pós-recursos/definitivo da manhã conferido questão a questão: específicas q21-40 D A C B E A D B E C D B A C E A B C D E, sem anulada nem alteração nos pareceres oficiais da manhã). Núcleo comum q1-20 já importado em academy-bank-sespe-analista-enf-2018.js. Caderno com gabarito pós-recursos ao fim: https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista Pareceres: https://arquivos-site.institutoaocp.org.br/publicacoes/sespe_pareceresmanha.pdf",
    "sourceUrl": "https://www.passeidireto.com/arquivo/117620125/prova-secretaria-de-estado-da-saude-pernambuco-instituto-aocp-2018-para-analista",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  }
];
  window.GameGuessAcademyBankSespe2018Administrador = { questions };
  const v5 = window.GameGuessAcademyContentV5;
  if (v5 && Array.isArray(v5.questions)) v5.questions.push(...questions);
})();
