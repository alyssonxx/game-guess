// Banco Câmara de Olinda-PE 2024 — IGEDUC (Instituto IGEDUC),
// Concurso Público da Câmara Municipal de Olinda (PE), Edital
// nº 001/2024, cargo Analista Legislativo – Especialidade
// Jurídica (nível superior, 2 vagas), prova objetiva aplicada em
// 17/03/2024 (tarde): 100 itens de Verdadeiro/Falso, sendo 70 de
// Conhecimentos Específicos (1 a 70 — Direito Civil/LINDB,
// Constitucional, Administrativo e Financeiro) e 30 de
// Conhecimentos Gerais (71 a 100 — Língua Portuguesa, Raciocínio
// Lógico-Matemático e processo administrativo disciplinar/
// sindicâncias). Aqui V = Certo e F = Errado. A prova discursiva
// do cargo ficou fora. Órgão/cargo ainda sem banco na main
// (conferido na lista de academy-bank-*.js antes da importação;
// o banco olinda2024-tecnico-adm é da Prefeitura, outro certame).
// GABARITO: FINAL (pós-recursos) oficial do IGEDUC para os três
// cargos do certame, conferido questão a questão contra o
// caderno: FFFVVFVVVFFFFVVFVFVVFFFVFFVVFVFVVFVFFFVVFFVFVFFVVFVFVFFFVFVFFFFFFVVFFVFVVVVVFVFVFVVVFVFFFVFVVFVFVFFF
// (V/F na ordem das questões 1 a 100). Nenhuma questão anulada
// neste cargo — os 100 itens têm V ou F no gabarito final, e
// todos entraram. A natureza pós-recursos do documento foi
// confirmada cruzando o cargo de Técnico Legislativo do mesmo
// gabarito com o preliminar divulgado: as questões 73 e 96 do
// Técnico, que o preliminar marcava como Certo (V) e foram alvo
// de recurso, constam como F no documento final. Nenhuma questão
// depende de figura/gráfico. Explicações próprias do Game Guess.
// Ressalvas nas explicações (mantido o gabarito oficial): 10
// (suspensão de direitos políticos na improbidade é de até 14
// anos desde a Lei nº 14.230/2021), 13 e 46 (redação polêmica),
// 19/29 (item repetido na prova; negociação coletiva de
// estatutários), 26 (art. 193 da Lei nº 8.112/1990 revogado),
// 36 (licença-prêmio), 53 (eficácia dos direitos sociais) 72 ('intensamente'
// como advérbio de modo) e 16, 19, 22, 52 e 56 (gabarito da
// banca divergente da leitura jurídica mais comum — inclusive
// os itens idênticos 19 e 29 com gabaritos opostos, V e F).
(() => {
  'use strict';
  const questions = [
  {
    "id": "olinda2024-camara-analista-juridica-001",
    "subject": "Direito Civil",
    "topic": "LINDB — aplicação da lei no espaço",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 1) Julgue o item a seguir. De acordo com o Decreto-Lei nº 4.657/1942, as leis brasileiras aplicam-se imediatamente aos estrangeiros residentes no Brasil, independentemente do país de origem ou da natureza da permanência.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso no gabarito oficial: a LINDB (Decreto-Lei nº 4.657/1942) adota a territorialidade como regra (art. 7º e seguintes), mas a aplicação da lei brasileira ao estrangeiro residente não é absoluta nem independe da matéria — o estatuto pessoal (nome, capacidade, direitos de família) segue a lei do domicílio, e há hipóteses de lei estrangeira aplicável. A generalização 'independentemente' torna o item incorreto.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-002",
    "subject": "Direito Civil",
    "topic": "Atos ilícitos — excludentes de ilicitude",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 2) Julgue o item a seguir. Os atos praticados em legítima defesa ou no exercício regular de um direito nunca podem ser considerados atos ilícitos, mesmo quando excedem os limites do estritamente necessário para a remoção de um perigo iminente.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: o art. 188 do Código Civil exclui a ilicitude da legítima defesa e do exercício regular de direito, mas o excesso é ilícito — o parágrafo único do art. 188 e o art. 187 (abuso de direito) punem quem excede manifestamente os limites. 'Nunca' e 'mesmo quando excedem' invalidam o item.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-003",
    "subject": "Direito Civil",
    "topic": "Bens públicos — empresas estatais",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 3) Julgue o item a seguir. Todos os bens operados por empresas estatais, mesmo aqueles sob regime de direito privado, são automaticamente classificados como bens públicos pelo Código Civil, sem distinção entre suas funções ou natureza jurídica.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: bens públicos são os do domínio nacional pertencentes a pessoas jurídicas de direito público interno (art. 98 do CC). Bens de empresas estatais de direito privado (empresas públicas e sociedades de economia mista) são, em regra, bens privados, ainda que afetados a serviço público possam ter proteção especial. Não há classificação automática.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-004",
    "subject": "Direito Civil",
    "topic": "LINDB — desconhecimento da lei",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 4) Julgue o item a seguir. Segundo o Decreto-Lei nº 4.657/1942, ninguém pode se eximir de cumprir a lei sob a alegação de desconhecimento, reforçando o princípio de que é dever de todos conhecer as leis do país.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: é a literalidade do art. 3º da LINDB — 'Ninguém se escusa de cumprir a lei, alegando que não a conhece'.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-005",
    "subject": "Direito Administrativo",
    "topic": "Licitações — Lei nº 14.133/2021, âmbito",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 5) Julgue o item a seguir. A Lei Nº 14.133/2021 aplica-se a diversas modalidades de contratação pela Administração Pública, incluindo compra, locação, prestação de serviços, obras e serviços de engenharia, além de contratações de tecnologia da informação e comunicação.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: o art. 2º da Lei nº 14.133/2021 lista exatamente essas hipóteses de aplicação (alienação e concessão de direito real de uso, compra, locação, concessão e permissão de uso, prestação de serviços, obras e serviços de engenharia e de arquitetura, contratações de TIC).",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-006",
    "subject": "Direito Constitucional",
    "topic": "Direitos sociais — eficácia",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 6) Julgue o item a seguir. Os direitos sociais, apesar de previstos na Constituição Federal de 1988, não possuem força legal e dependem de legislação complementar para sua efetivação, podendo ser ignorados pelo Estado.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: os direitos sociais (art. 6º da CF) são direitos fundamentais, com força normativa; o art. 5º, § 1º, determina aplicação imediata das normas definidoras de direitos e garantias fundamentais. Mesmo os de eficácia limitada vinculam o Estado e não podem ser ignorados.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-007",
    "subject": "Direito Administrativo",
    "topic": "Discricionariedade administrativa",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 7) Julgue o item a seguir. Afirmar que a legislação pode prever todas as situações administrativas, tornando desnecessária a discricionariedade, ignora a complexidade da gestão pública. A discricionariedade é vital para adaptar as ações administrativas às variáveis circunstâncias.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: a lei não consegue prever todas as situações concretas; por isso confere ao administrador margem de escolha (conveniência e oportunidade) dentro dos limites legais — é o fundamento da discricionariedade.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-008",
    "subject": "Direito Constitucional",
    "topic": "Direitos sociais — art. 6º da CF",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 8) Julgue o item a seguir. No Brasil, a Constituição Federal de 1988 consolidou os direitos sociais como fundamentais, garantindo à população o acesso a serviços essenciais como saúde, educação, trabalho, moradia, lazer e transporte.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: o art. 6º da CF elenca educação, saúde, alimentação, trabalho, moradia, transporte, lazer, segurança, previdência social, proteção à maternidade e à infância e assistência aos desamparados como direitos sociais fundamentais.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-009",
    "subject": "Direito Administrativo",
    "topic": "Discricionariedade — limites e controle",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 9) Julgue o item a seguir. A noção de que a discricionariedade é um poder absoluto, isolando o administrador de qualquer controle, é falsa. Esse poder está sujeito a limites legais, princípios administrativos e supervisão judicial, garantindo a conformidade com o interesse público.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: discricionariedade não é arbitrariedade; o ato discricionário está sujeito à lei, aos princípios (legalidade, impessoalidade, moralidade, publicidade, eficiência, razoabilidade) e ao controle judicial de legalidade.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-010",
    "subject": "Direito Administrativo",
    "topic": "Improbidade administrativa — sanções",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Difícil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 10) Julgue o item a seguir. De acordo com a Lei nº 8.429, de 1992, os atos de improbidade administrativa que resultem em enriquecimento ilícito sujeitam o agente público à perda dos bens ou valores acrescidos ao seu patrimônio, ressarcimento integral do dano, perda da função pública, suspensão dos direitos políticos de oito a dez anos, multa civil e proibição de contratar com o Poder Público.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso no gabarito oficial — e desatualizado: após a Lei nº 14.230/2021, a suspensão dos direitos políticos por enriquecimento ilícito é de até 14 anos (art. 12, I, da Lei nº 8.429/1992), e não 'de oito a dez anos' (prazo da redação original). Mantido o gabarito da banca; para provas atuais, use o prazo de até 14 anos.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-011",
    "subject": "Direito Administrativo",
    "topic": "Improbidade administrativa — modalidades",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 11) Julgue o item a seguir. Segundo a Lei nº 8.429, de 1992, os atos de improbidade administrativa somente podem ser julgados se houver comprovação de enriquecimento ilícito do agente público, não sendo aplicáveis sanções em casos de dano ao erário ou violação aos princípios da administração pública sem enriquecimento próprio.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: a Lei nº 8.429/1992 prevê três modalidades autônomas — enriquecimento ilícito (art. 9º), prejuízo ao erário (art. 10) e violação aos princípios da administração (art. 11) —, todas sancionáveis independentemente de enriquecimento.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-012",
    "subject": "Direito Constitucional",
    "topic": "Direitos sociais — estrangeiros",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 12) Julgue o item a seguir. A garantia dos direitos sociais no Brasil, estabelecida pela Constituição de 1988, exclui os estrangeiros não residentes, aplicando-se apenas aos cidadãos brasileiros natos ou naturalizados.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: os direitos fundamentais alcançam brasileiros e estrangeiros residentes no país (art. 5º, caput, da CF), e direitos sociais como saúde e educação têm vocação universal; a Constituição não os restringe a natos ou naturalizados.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-013",
    "subject": "Direito Constitucional",
    "topic": "Direitos fundamentais — inviolabilidade do domicílio",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Difícil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 13) Julgue o item a seguir. Conforme determina o Art. 5º, inciso XI, da Constituição, a casa é considerada asilo inviolável do indivíduo, não podendo ser penetrada sem o consentimento do morador, exceto em situações específicas previstas por lei, como flagrante delito ou determinação judicial durante o dia.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso no gabarito oficial: o art. 5º, XI, da CF prevê exceções constitucionais taxativas — flagrante delito, desastre, prestação de socorro ou, durante o dia, determinação judicial. O item omite hipóteses e remete a 'situações previstas por lei', quando as exceções estão na própria Constituição; por isso a banca o julgou incorreto. Ressalva: a redação é polêmica, pois os exemplos citados estão corretos.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-014",
    "subject": "Direito Administrativo",
    "topic": "Licitações — Lei nº 14.133/2021, âmbito subjetivo",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 14) Julgue o item a seguir. A Lei Nº 14.133, de 1º de abril de 2021, estabelece normas gerais de licitação e contratos administrativos para Administrações Públicas diretas, autárquicas e fundacionais, incluindo os órgãos dos Poderes Legislativo e Judiciário, nos níveis federal, estadual, distrital e municipal, quando exercendo função administrativa.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: reproduz o art. 1º da Lei nº 14.133/2021, inclusive a abrangência aos órgãos do Legislativo e do Judiciário no exercício de função administrativa e aos fundos especiais e demais entidades controladas direta ou indiretamente pela Administração.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-015",
    "subject": "Direito Administrativo",
    "topic": "Licitações — recursos internacionais",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Difícil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 15) Julgue o item a seguir. Conforme a Lei Nº 14.133, de 2021, é permitido que licitações e contratações que envolvam recursos de empréstimos ou doações internacionais possam adotar condições específicas desses acordos, desde que não conflitem com os princípios constitucionais brasileiros.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: o art. 1º, § 3º, da Lei nº 14.133/2021 admite, nas licitações e contratações com recursos de empréstimo ou doação oriundos de agência oficial de cooperação estrangeira ou organismo financeiro multilateral, as condições do acordo internacional, desde que não conflitem com os princípios constitucionais em vigor.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-016",
    "subject": "Direito Financeiro",
    "topic": "LRF — regra de ouro",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 16) Julgue o item a seguir. Segundo a Lei de Responsabilidade Fiscal, é proibida a realização de operações de crédito por parte dos entes federativos que excedam o montante das despesas de capital, exceto quando destinadas ao refinanciamento da dívida mobiliária. Essa regra visa a garantir a sustentabilidade fiscal e evitar o aumento excessivo do endividamento público.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso no gabarito oficial: o item descreve a 'regra de ouro' (art. 167, III, da CF; art. 12, § 2º, da LRF), mas de forma incompleta — a exceção constitucional não é só o refinanciamento da dívida mobiliária, abrangendo também operações autorizadas mediante créditos suplementares ou especiais com finalidade precisa, aprovados pelo Poder Legislativo por maioria absoluta. Ressalva: no mérito, a regra descrita está correta; a banca puniu a omissão.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação (com ressalva)."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-017",
    "subject": "Direito Civil",
    "topic": "Bens públicos — bens dominicais",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 17) Julgue o item a seguir. O Código Civil define bens dominicais como aqueles que constituem o patrimônio das pessoas jurídicas de direito público, sem uma destinação pública definida, configurando uma categoria residual de bens públicos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: pelo art. 99, III, do CC, são dominicais os bens que constituem o patrimônio das pessoas jurídicas de direito público, como objeto de direito pessoal ou real de cada uma dessas entidades — categoria residual, sem destinação pública específica.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-018",
    "subject": "Direito Administrativo",
    "topic": "Processo administrativo — direito de petição",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 18) Julgue o item a seguir. Conforme a Lei nº 9.784/1999, o direito de petição aos órgãos públicos em defesa de direitos ou contra ilegalidade ou abuso de poder é exclusivo dos cidadãos brasileiros, não sendo extensivo a estrangeiros residentes no país.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: o direito de petição é garantia constitucional de todos (art. 5º, XXXIV, 'a', da CF), e a Lei nº 9.784/1999 assegura aos administrados, sem restringir a brasileiros, formular alegações e apresentar documentos (art. 3º). Estrangeiros residentes também o exercem.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-019",
    "subject": "Direito Administrativo",
    "topic": "Servidores — Lei nº 8.112/1990, negociação coletiva",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Difícil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 19) Julgue o item a seguir. A Lei nº 8.112/1990 permite a negociação coletiva e o ajuizamento de ações, individual e coletivamente, frente à Justiça do Trabalho por parte dos servidores públicos civis da União, autarquias e fundações públicas federais.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro no gabarito oficial — com ressalva importante: este item é idêntico ao da questão 29 da mesma prova, cujo gabarito oficial é Falso (F). Juridicamente, prevalece o entendimento da questão 29: a Lei nº 8.112/1990 não regula negociação coletiva de servidores estatutários (o art. 240 original foi vetado/revogado) e suas ações tramitam na Justiça Federal comum, não na Justiça do Trabalho (STF, ADI 3.395). Mantido aqui o gabarito oficial (V) apenas por fidelidade à banca; para estudar, considere o item incorreto.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação (com ressalva).",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-020",
    "subject": "Direito Constitucional",
    "topic": "Irretroatividade das leis",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 20) Julgue o item a seguir. O princípio da irretroatividade das leis protege direitos adquiridos, o ato jurídico perfeito e a coisa julgada, assegurando que os fatos jurídicos, uma vez concretizados sob uma determinada legislação, não sejam afetados por alterações normativas posteriores.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: art. 5º, XXXVI, da CF — 'a lei não prejudicará o direito adquirido, o ato jurídico perfeito e a coisa julgada'; no mesmo sentido, o art. 6º da LINDB.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-021",
    "subject": "Direito Constitucional",
    "topic": "Direitos sociais — moradia e transporte",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 21) Julgue o item a seguir. A Constituição Federal de 1988 prevê que o direito à moradia e ao transporte são secundários e dependentes da disponibilidade financeira do Estado, podendo ser postergados conforme as necessidades orçamentárias.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: moradia e transporte são direitos sociais fundamentais (art. 6º da CF, transporte incluído pela EC nº 90/2015). Limitações orçamentárias (reserva do possível) não os tornam 'secundários' nem autorizam postergação discricionária; o mínimo existencial é exigível.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-022",
    "subject": "Direito Constitucional",
    "topic": "Direitos sociais — evolução histórica",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 22) Julgue o item a seguir. A luta por direitos sociais no Brasil e no mundo foi intensificada pelas movimentações da classe trabalhadora, que, desde a Revolução Industrial, mobilizou-se por melhores condições de vida e trabalho, culminando na institucionalização desses direitos em diversos países, inclusive no Brasil, com a Constituição de 1988.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso no gabarito oficial: embora as lutas da classe trabalhadora após a Revolução Industrial tenham impulsionado os direitos sociais no mundo, no Brasil eles não 'culminaram' só com a CF de 1988 — já havia direitos sociais na CF de 1934 e na CLT de 1943. Ressalva: a afirmativa é historicamente defensável em linhas gerais; a banca a julgou incorreta, provavelmente pela ideia de institucionalização apenas em 1988.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação (com ressalva)."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-023",
    "subject": "Direito Administrativo",
    "topic": "Improbidade administrativa — sujeitos",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 23) Julgue o item a seguir. A Lei nº 8.429, de 1992, estipula que apenas os agentes públicos efetivos estão sujeitos às sanções por atos de improbidade administrativa, excluindo-se, portanto, os agentes políticos, servidores temporários e terceiros que beneficiem-se indiretamente dos atos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: a lei alcança qualquer agente público, servidor ou não (art. 2º), inclusive agentes políticos (com ressalvas de foro e de crimes de responsabilidade) e temporários, além de terceiros que induzam, concorram ou se beneficiem do ato (art. 3º).",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-024",
    "subject": "Direito Administrativo",
    "topic": "Discricionariedade administrativa",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 24) Julgue o item a seguir. A discricionariedade administrativa confere ao agente público a faculdade de escolher a melhor opção entre as possíveis, sempre visando ao interesse público e dentro dos limites estabelecidos pela lei.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: é a definição clássica — margem de liberdade conferida pela lei para escolher, entre opções juridicamente válidas, a mais conveniente e oportuna ao interesse público.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-025",
    "subject": "Direito Civil",
    "topic": "Fatos jurídicos — licitude",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 25) Julgue o item a seguir. A licitude de um fato jurídico é irrelevante para sua classificação, visto que o Direito não faz distinção entre fatos conforme sua conformidade com a norma, tratando da mesma forma atos lícitos e ilícitos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: a licitude é critério central de classificação — fatos jurídicos lícitos (atos jurídicos em sentido estrito e negócios jurídicos) e ilícitos (art. 186 e 187 do CC) têm regimes e consequências distintos, inclusive o dever de indenizar (art. 927).",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-026",
    "subject": "Direito Administrativo",
    "topic": "Servidores — aposentadoria e gratificação de função",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Difícil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 26) Julgue o item a seguir. De acordo com a Lei nº 8.112/1990, servidores públicos civis da União, autarquias e fundações públicas federais que tenham exercido funções de direção, chefia, assessoramento, assistência ou cargo em comissão por 5 anos consecutivos ou 10 anos interpolados, podem se aposentar com a gratificação da função ou remuneração do cargo em comissão de maior valor, desde que exercido por um período mínimo de 2 anos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso no gabarito oficial: essa incorporação (antigo art. 193 da Lei nº 8.112/1990) foi revogada pela Lei nº 9.527/1997, transformada em vantagem pessoal (quintos/décimos) para quem já a tinha adquirido; não é regra vigente de aposentadoria. Ressalva de atualidade: item baseado em dispositivo revogado.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-027",
    "subject": "Direito Civil",
    "topic": "Bens públicos — conceito",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 27) Julgue o item a seguir. Os bens públicos, conforme estabelecido pelo Código Civil nos artigos 98 e 99, incluem propriedades do domínio nacional pertencentes a entidades de direito público interno, diferenciando-os claramente de bens privados.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: art. 98 do CC — 'São públicos os bens do domínio nacional pertencentes às pessoas jurídicas de direito público interno; todos os outros são particulares, seja qual for a pessoa a que pertencerem'; o art. 99 classifica os públicos em uso comum, uso especial e dominicais.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-028",
    "subject": "Direito Administrativo",
    "topic": "Processo administrativo — princípios (Lei nº 9.784/1999)",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 28) Julgue o item a seguir. A Lei nº 9.784/1999 estabelece que os princípios da legalidade, finalidade, motivação, razoabilidade, proporcionalidade, moralidade, ampla defesa, contraditório, segurança jurídica, interesse público e eficiência devem ser observados pela Administração Pública Federal direta e indireta. Esses princípios visam a proteger os direitos dos administrados e garantir o cumprimento dos fins da Administração.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: reproduz o art. 2º, caput, da Lei nº 9.784/1999, que rege o processo administrativo no âmbito da Administração Pública Federal direta e indireta.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-029",
    "subject": "Direito Administrativo",
    "topic": "Servidores — Lei nº 8.112/1990, negociação coletiva",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Difícil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 29) Julgue o item a seguir. A Lei nº 8.112/1990 permite a negociação coletiva e o ajuizamento de ações, individual e coletivamente, frente à Justiça do Trabalho por parte dos servidores públicos civis da União, autarquias e fundações públicas federais.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso no gabarito oficial — item repetido na prova (idêntico à questão 19). A Lei nº 8.112/1990 não regula negociação coletiva de estatutários e suas ações tramitam na Justiça Federal comum, não na do Trabalho (STF, ADI 3.395).",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-030",
    "subject": "Direito Administrativo",
    "topic": "Controle judicial da discricionariedade",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 30) Julgue o item a seguir. É um equívoco acreditar que o Judiciário pode frequentemente revisar e alterar as decisões discricionárias da Administração Pública; na realidade, sua atuação é limitada a assegurar a legalidade e razoabilidade dos atos, sem adentrar o mérito administrativo.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: o controle judicial do ato discricionário alcança legalidade, motivos, finalidade e razoabilidade/proporcionalidade, mas não substitui o juízo de conveniência e oportunidade (mérito) do administrador.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-031",
    "subject": "Direito Civil",
    "topic": "Bens públicos — Código Civil de 2002",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 31) Julgue o item a seguir. A nova redação do Código Civil de 2002 trouxe uma definição revolucionária de bens públicos, eliminando completamente as bases estabelecidas pelo Código Civil de 1916 e introduzindo uma perspectiva inédita sobre sua classificação.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: o CC de 2002 manteve, em essência, o conceito e a classificação tripartite do CC de 1916 (uso comum do povo, uso especial e dominicais), apenas com ajustes de redação. Não houve ruptura 'revolucionária'.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-032",
    "subject": "Direito Constitucional",
    "topic": "Direitos fundamentais — art. 5º, caput",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 32) Julgue o item a seguir. O Art. 5º da Constituição Federal assegura que todos são iguais perante a lei, garantindo direitos fundamentais, como a vida, a liberdade, a igualdade, a segurança e a propriedade, enfatizando a inviolabilidade desses direitos tanto para brasileiros quanto para estrangeiros residentes no país.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: é o caput do art. 5º da CF — igualdade perante a lei e inviolabilidade dos direitos à vida, liberdade, igualdade, segurança e propriedade, para brasileiros e estrangeiros residentes no país.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-033",
    "subject": "Direito Administrativo",
    "topic": "Mérito administrativo e revogação",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 33) Julgue o item a seguir. O mérito administrativo, incluindo a possibilidade de revogação do ato administrativo, é parte integrante do exercício do poder discricionário, permitindo ajustes conforme a conveniência e oportunidade.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: o mérito (conveniência e oportunidade) é o núcleo da discricionariedade; a revogação de ato válido por razões de conveniência e oportunidade é expressão típica desse poder (Súmula 473 do STF).",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-034",
    "subject": "Direito Administrativo",
    "topic": "Servidores — custeio da aposentadoria (RPPS)",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 34) Julgue o item a seguir. Segundo a Lei nº 8.112/1990, o custeio total da aposentadoria dos servidores públicos federais é de responsabilidade dos próprios servidores, não havendo participação do Tesouro Nacional nesse processo.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: o RPPS é contributivo e solidário (art. 40 da CF), com contribuições do servidor, do ente federativo e de aposentados/pensionistas; a União participa do custeio, inclusive cobrindo insuficiências. Não é custeio exclusivo do servidor.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-035",
    "subject": "Direito Administrativo",
    "topic": "Discricionariedade — limites legais",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 35) Julgue o item a seguir. A margem de liberdade dada ao administrador público na discricionariedade não é ilimitada, sendo restrita pela lei, que estabelece os parâmetros para a sua atuação no interesse da coletividade.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: a discricionariedade é liberdade dentro da lei — competência, forma, finalidade e princípios delimitam a margem de escolha do administrador.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-036",
    "subject": "Direito Administrativo",
    "topic": "Servidores — licença-prêmio e pecúnia",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Difícil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 36) Julgue o item a seguir. A Lei nº 8.112/1990 assegura que os períodos de licença-prêmio já adquiridos e não gozados por servidores públicos civis da União, autarquias e fundações públicas federais, que vierem a falecer, serão automaticamente convertidos em pecúnia em favor de seus beneficiários da pensão.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso no gabarito oficial: a Lei nº 8.112/1990 não prevê essa conversão automática em pecúnia aos beneficiários (a licença-prêmio foi substituída pela licença para capacitação pela Lei nº 9.527/1997). Ressalva: a jurisprudência admite indenização de licenças-prêmio não gozadas em certas hipóteses (ex.: aposentadoria), mas não é o que a lei 'assegura' nos termos do item.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-037",
    "subject": "Direito Constitucional",
    "topic": "Direitos fundamentais — pena de morte",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 37) Julgue o item a seguir. O Art. 5º estabelece que a pena de morte é uma sanção aplicável em qualquer situação como forma de punição para crimes graves dentro do território nacional.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: o art. 5º, XLVII, 'a', da CF veda a pena de morte, salvo em caso de guerra declarada (art. 84, XIX). Não é aplicável 'em qualquer situação'.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-038",
    "subject": "Direito Constitucional",
    "topic": "Direitos fundamentais — liberdade de convicção",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 38) Julgue o item a seguir. Segundo o Art. 5º, é permitida a discriminação baseada em convicção política ou filosófica para a imposição de obrigações legais, permitindo ao Estado negar direitos fundamentais com base nessas convicções.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: o art. 5º, VIII, da CF dispõe o contrário — ninguém será privado de direitos por motivo de crença religiosa ou convicção filosófica ou política, salvo para eximir-se de obrigação legal a todos imposta e recusar-se a cumprir prestação alternativa fixada em lei.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-039",
    "subject": "Direito Financeiro",
    "topic": "LRF — transparência da gestão fiscal",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 39) Julgue o item a seguir. A Lei de Responsabilidade Fiscal (LRF) estabelece que a União, Estados, Distrito Federal e Municípios devem promover a transparência de suas gestões fiscais, incluindo a ampla divulgação, inclusive em meios eletrônicos de acesso público, de relatórios que detalham a execução orçamentária e a gestão fiscal de cada ente. Essa medida visa a assegurar o controle social e a fiscalização da aplicação dos recursos públicos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: arts. 48 e seguintes da LRF (transparência, controle e fiscalização), com ampla divulgação, inclusive em meios eletrônicos de acesso público, dos planos, orçamentos, LDO, prestações de contas, RREO e RGF.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-040",
    "subject": "Direito Civil",
    "topic": "Bens públicos — uso comum do povo",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 40) Julgue o item a seguir. De acordo com o Código Civil, bens de uso comum do povo, identificados como rios, mares, estradas, ruas e praças, são acessíveis por toda a população, garantindo livre uso e fruição por parte de todos os cidadãos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: art. 99, I, do CC — bens de uso comum do povo são os de livre utilização por todos, como rios, mares, estradas, ruas e praças; o uso pode ser gratuito ou retribuído, conforme a lei da entidade administradora (art. 103).",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-041",
    "subject": "Direito Civil",
    "topic": "Fatos jurídicos naturais",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 41) Julgue o item a seguir. Todo fato natural, como o nascimento, é considerado um fato jurídico, independentemente de gerar ou não efeitos no âmbito do Direito, pois sua mera ocorrência é suficiente para produzir consequências jurídicas.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: fato jurídico é o acontecimento a que o ordenamento atribui efeitos jurídicos. Fato natural sem relevância jurídica é mero fato da natureza; o nascimento é fato jurídico porque dele decorrem efeitos (personalidade, art. 2º do CC), não 'independentemente' de gerá-los.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-042",
    "subject": "Direito Civil",
    "topic": "Negócio jurídico — incapacidade relativa",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 42) Julgue o item a seguir. A incapacidade relativa de uma das partes automaticamente invalida o negócio jurídico, impedindo a sua realização, mesmo que haja consentimento dos co-interessados capazes.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: o negócio jurídico celebrado por relativamente incapaz sem assistência é anulável (art. 171, I, do CC), não automaticamente nulo/inválido; pode ser confirmado e produz efeitos até a anulação. Nulo é o negócio do absolutamente incapaz sem representação (art. 166, I).",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-043",
    "subject": "Direito Administrativo",
    "topic": "Discricionariedade x arbitrariedade",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 43) Julgue o item a seguir. A arbitrariedade, caracterizada pela ausência de fundamento legal na atuação administrativa, difere fundamentalmente da discricionariedade, que se baseia em uma margem de atuação legalmente estabelecida.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: discricionariedade é margem de escolha prevista em lei; arbitrariedade é atuação sem amparo legal, portanto ilegal.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-044",
    "subject": "Direito Civil",
    "topic": "Negócio jurídico — erro de cálculo",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 44) Julgue o item a seguir. O erro de cálculo em uma declaração de vontade vicia o negócio jurídico, tornando-o automaticamente nulo, conforme previsto no Código Civil.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: pelo art. 143 do CC, o erro de cálculo apenas autoriza a retificação da declaração de vontade; não vicia nem anula o negócio jurídico.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-045",
    "subject": "Direito Civil",
    "topic": "LINDB — integração da lei (analogia, costumes, princípios)",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 45) Julgue o item a seguir. O Decreto-Lei nº 4.657/1942 prevê que, na ausência de lei específica, o juiz deve decidir o caso com base na analogia, costumes e princípios gerais de direito, demonstrando a flexibilidade do sistema jurídico brasileiro em face da omissão legislativa.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: art. 4º da LINDB — 'Quando a lei for omissa, o juiz decidirá o caso de acordo com a analogia, os costumes e os princípios gerais de direito'.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-046",
    "subject": "Direito Civil",
    "topic": "Atos ilícitos — art. 186 do CC",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Difícil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 46) Julgue o item a seguir. Os atos ilícitos no Direito Civil são caracterizados pela existência de um dano, requerendo que haja uma violação de direitos com consequências negativas, seja por ação ou omissão, voluntária ou não, incluindo tanto aspectos subjetivos quanto objetivos na sua configuração.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso no gabarito oficial: embora o art. 186 do CC defina ato ilícito como ação ou omissão voluntária, negligência ou imprudência que viole direito e cause dano a outrem (ainda que exclusivamente moral), nem todo ilícito exige dano indenizável — há ilícitos sem dano (ex.: abuso de direito do art. 187 e atos ilícitos preventivos). A caracterização 'pela existência de um dano' é incompleta.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-047",
    "subject": "Direito Administrativo",
    "topic": "Processo administrativo — recusa de documentos",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 47) Julgue o item a seguir. A Lei nº 9.784/1999 permite que a Administração Pública recuse de maneira imotivada o recebimento de documentos dos administrados, como forma de garantir a celeridade e eficiência dos processos administrativos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: o art. 6º, parágrafo único, da Lei nº 9.784/1999 veda expressamente à Administração recusar, imotivadamente, o recebimento de documentos.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-048",
    "subject": "Direito Administrativo",
    "topic": "Vinculação administrativa",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 48) Julgue o item a seguir. Contrariamente à ideia de que a vinculação administrativa dá ampla liberdade semelhante à discricionariedade, ela de fato obriga o agente a seguir a lei rigidamente, eliminando qualquer margem para escolhas baseadas em conveniência ou oportunidade.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: no ato vinculado, a lei predetermina todos os elementos; preenchidos os pressupostos, o agente deve praticar o ato exatamente como previsto, sem margem de conveniência e oportunidade.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-049",
    "subject": "Direito Civil",
    "topic": "Bens públicos — classificação tripartite",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 49) Julgue o item a seguir. Segundo a classificação tripartite do Código Civil, os bens públicos se dividem em uso comum do povo, uso especial e dominicais, com base em sua destinação e função pública, oferecendo uma estrutura clara para sua administração.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: art. 99 do CC — I) uso comum do povo; II) uso especial; III) dominicais.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-050",
    "subject": "Direito Administrativo",
    "topic": "Licitações — forma eletrônica",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 50) Julgue o item a seguir. A nova Lei de Licitações, Lei Nº 14.133 de 2021, determina que todas as contratações públicas, independente de seu valor ou natureza, devem ser realizadas exclusivamente por meio de licitação eletrônica, sem exceções.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: a Lei nº 14.133/2021 prefere a forma eletrônica (art. 17, § 2º), mas admite a forma presencial motivada, além de contratações diretas (dispensa e inexigibilidade, arts. 74 e 75). Não há exclusividade sem exceções.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-051",
    "subject": "Direito Civil",
    "topic": "LINDB — vigência da lei",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 51) Julgue o item a seguir. A Lei de Introdução às Normas do Direito Brasileiro estabelece que a lei começa a vigorar em todo o país quarenta e cinco dias após sua publicação oficial, salvo disposição contrária explicitada no próprio texto legal.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: art. 1º, caput, da LINDB — salvo disposição contrária, a lei começa a vigorar em todo o país 45 dias depois de oficialmente publicada (vacatio legis).",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-052",
    "subject": "Direito Civil",
    "topic": "Negócio jurídico — escritura pública (art. 108 do CC)",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 52) Julgue o item a seguir. No direito brasileiro, a escritura pública é essencial à validade dos negócios jurídicos que visem à constituição, transferência, modificação ou renúncia de direitos reais sobre imóveis de valor superior a trinta vezes o maior salário mínimo vigente no país, conforme artigo 108 do Código Civil.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso no gabarito oficial — com ressalva: o item reproduz quase literalmente o art. 108 do Código Civil ('Não dispondo a lei em contrário, a escritura pública é essencial à validade dos negócios jurídicos que visem à constituição, transferência, modificação ou renúncia de direitos reais sobre imóveis de valor superior a trinta vezes o maior salário mínimo vigente no País'), pelo que o esperado seria Verdadeiro. Mantido o gabarito da banca; para provas futuras, siga o texto do art. 108.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação (com ressalva)."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-053",
    "subject": "Direito Constitucional",
    "topic": "Direitos sociais — aplicação imediata",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Difícil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 53) Julgue o item a seguir. Os direitos sociais, como a saúde e a educação, têm aplicação imediata conforme estabelecido pela Constituição Federal de 1988, sendo dever do Estado prover as condições necessárias para seu pleno exercício.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro no gabarito oficial: o art. 5º, § 1º, da CF manda aplicar imediatamente as normas definidoras de direitos e garantias fundamentais, categoria que inclui os direitos sociais. Ressalva doutrinária: muitos direitos sociais dependem de políticas públicas e têm eficácia programática, sem que isso autorize omissão estatal.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-054",
    "subject": "Direito Civil",
    "topic": "LINDB — vigência e revogação",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 54) Julgue o item a seguir. O Decreto-Lei nº 4.657/1942 determina que todas as leis têm vigência temporária e serão automaticamente revogadas após cinco anos de sua promulgação, exceto se renovadas pelo Congresso Nacional.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: a regra é a vigência por tempo indeterminado até que outra lei a modifique ou revogue (art. 2º da LINDB); só a lei temporária, com prazo nela previsto, cessa pelo decurso do prazo.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-055",
    "subject": "Direito Civil",
    "topic": "LINDB — territorialidade e extraterritorialidade",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 55) Julgue o item a seguir. Segundo o Decreto-Lei nº 4.657/1942, a lei brasileira aplica-se exclusivamente dentro do território nacional, não havendo previsão para sua aplicação no exterior, mesmo em casos envolvendo cidadãos brasileiros.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: a LINDB prevê hipóteses de extraterritorialidade e de aplicação da lei estrangeira (arts. 7º a 17), como o estatuto pessoal regido pela lei do domicílio e regras de Direito Internacional Privado. A territorialidade não é exclusiva.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-056",
    "subject": "Direito Administrativo",
    "topic": "Improbidade administrativa — terceiros",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 56) Julgue o item a seguir. A Lei de Improbidade Administrativa (Lei nº 8.429/1992) aplica-se a qualquer agente público, servidor ou não, e também a terceiros que, mesmo não sendo agentes públicos, induzam ou concorram para a prática do ato de improbidade ou dele se beneficiem direta ou indiretamente.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso no gabarito oficial — com ressalva: o item reproduz os arts. 2º e 3º da Lei nº 8.429/1992 (agente público, servidor ou não, e terceiro que induza ou concorra para o ato ou dele se beneficie direta ou indiretamente), pelo que o esperado seria Verdadeiro. Mantido o gabarito da banca; ressalva-se que, desde a Lei nº 14.230/2021, exige-se dolo para a improbidade e o terceiro responde nos termos do art. 3º.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação (com ressalva)."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-057",
    "subject": "Direito Administrativo",
    "topic": "Discricionariedade x vinculação",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 57) Julgue o item a seguir. A discricionariedade e a vinculação são conceitos opostos no Direito Administrativo, sendo o primeiro baseado na liberdade de escolha dentro da lei, e o segundo na obrigação de seguir estritamente o que a lei determina.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: são polos opostos quanto à margem de liberdade do agente — escolha dentro da lei (discricionariedade) versus obediência estrita à previsão legal (vinculação).",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-058",
    "subject": "Direito Civil",
    "topic": "Bens públicos — alienação de bens de uso comum",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 58) Julgue o item a seguir. Segundo o entendimento do Código Civil, bens de uso comum do povo, como praias e parques, podem ser alienados pela administração pública sem quaisquer restrições legais ou necessidade de preservação do acesso público.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: bens públicos de uso comum e de uso especial são inalienáveis enquanto conservarem essa qualificação (art. 100 do CC); só os dominicais podem ser alienados, observadas as exigências legais (art. 101).",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-059",
    "subject": "Direito Civil",
    "topic": "Representação — art. 118 do CC",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 59) Julgue o item a seguir. Um representante, para validar um negócio jurídico em nome do representado, deve provar sua qualidade e a extensão de seus poderes, sob pena de responsabilidade pelos atos que excederem esses poderes, como estipula o artigo 118 do Código Civil.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: art. 118 do CC — o representante é obrigado a provar às pessoas com quem tratar, em nome do representado, a sua qualidade e a extensão de seus poderes, sob pena de responder pelos atos que a estes excederem.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-060",
    "subject": "Direito Administrativo",
    "topic": "Licitações — obras e serviços de engenharia",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 60) Julgue o item a seguir. A Lei Nº 14.133, de 2021, exclui totalmente a necessidade de licitação para contratações de obras e serviços de engenharia, independentemente do valor ou da natureza do projeto.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: obras e serviços de engenharia estão sujeitos à Lei nº 14.133/2021 (art. 2º, V); há apenas hipóteses de dispensa por valor (art. 75, I) e outras exceções legais, não exclusão total.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-061",
    "subject": "Direito Civil",
    "topic": "Bens difusos e bens públicos",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Difícil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 61) Julgue o item a seguir. O Código Civil considera explicitamente bens difusos, como o meio ambiente, como parte da categoria de bens públicos, aplicando a eles todas as restrições e regulamentações típicas dessa classificação de propriedade.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: o CC não classifica bens difusos como bens públicos; o meio ambiente é bem de uso comum do povo por força do art. 225 da CF, categoria própria de bem difuso, distinta da classificação dos arts. 98 a 103 do CC.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-062",
    "subject": "Direito Financeiro",
    "topic": "LRF — operações de crédito e despesas correntes",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 62) Julgue o item a seguir. De acordo com a Lei de Responsabilidade Fiscal, é permitido aos entes federativos financiar despesas correntes, como salários de servidores e manutenção de serviços públicos, por meio de operações de crédito, facilitando assim a gestão de caixa e permitindo maior flexibilidade orçamentária.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: a regra de ouro (art. 167, III, da CF e art. 12, § 2º, da LRF) veda financiar despesas correntes com operações de crédito além do montante das despesas de capital, ressalvadas as exceções constitucionais.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-063",
    "subject": "Direito Administrativo",
    "topic": "Licitações — empresas estatais",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 63) Julgue o item a seguir. Segundo a Lei Nº 14.133/2021, as empresas públicas e sociedades de economia mista não estão sujeitas às normas de licitação e contratos estabelecidas pela lei, em nenhum caso.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: a Lei nº 14.133/2021 não se aplica às estatais regidas pela Lei nº 13.303/2016, salvo o disposto no seu art. 178 (crimes licitatórios) — art. 1º, § 1º. Portanto, não é verdade que não estejam sujeitas 'em nenhum caso'; e, fora dessa exceção, seguem o regime próprio da Lei das Estatais.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-064",
    "subject": "Direito Civil",
    "topic": "Bens públicos — entidades de direito privado",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 64) Julgue o item a seguir. De acordo com o Código Civil, os bens pertencentes a entidades de direito privado associadas ao Estado são todos considerados bens públicos, sujeitos ao mesmo regime jurídico dos bens de uso comum do povo e uso especial.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: bens de pessoas jurídicas de direito privado são particulares (art. 98 do CC), ainda que vinculadas ao Estado; podem ter proteção especial se afetados a serviço público, mas não se confundem automaticamente com bens públicos.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-065",
    "subject": "Direito Financeiro",
    "topic": "LRF — municípios de pequeno porte",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 65) Julgue o item a seguir. A Lei de Responsabilidade Fiscal permite que os Municípios com população inferior a 50 mil habitantes ignorem as regras de limitação de despesas com pessoal, dívida consolidada e operações de crédito, devido à dificuldade desses municípios em cumprir tais requisitos devido a sua menor capacidade administrativa e financeira.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: a LRF aplica-se a todos os entes; para municípios com menos de 50 mil habitantes há apenas prazos diferenciados de divulgação de relatórios (art. 63), não dispensa dos limites de pessoal, dívida e operações de crédito.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-066",
    "subject": "Direito Civil",
    "topic": "Negócio jurídico — requisitos de validade (art. 104 do CC)",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 66) Julgue o item a seguir. O negócio jurídico será considerado válido quando preencher os requisitos de agente capaz, objeto lícito, possível, determinado ou determinável, e forma prescrita ou não defesa em lei, conforme estabelece o artigo 104 do Código Civil.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: reproduz os três requisitos de validade do art. 104 do CC.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-067",
    "subject": "Direito Civil",
    "topic": "Fatos jurídicos — conceito",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 67) Julgue o item a seguir. Fatos jurídicos, conforme a doutrina, incluem tanto eventos naturais quanto ações humanas que, ao se alinharem com as normas jurídicas, resultam na criação, modificação ou extinção de direitos e deveres, destacando a relevância da interação entre o fato concreto e sua projeção no ordenamento jurídico.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: fato jurídico em sentido amplo abrange fatos naturais (fatos jurídicos stricto sensu) e ações humanas (atos jurídicos) a que a norma atribui efeitos de criar, modificar ou extinguir direitos.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-068",
    "subject": "Direito Civil",
    "topic": "Negócio jurídico — forma (art. 107 do CC)",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 68) Julgue o item a seguir. A declaração de vontade em um negócio jurídico sempre necessita de forma especial prescrita em lei para ser considerada válida, independente da natureza do negócio.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: a regra é a liberdade de forma — a validade da declaração de vontade não dependerá de forma especial, senão quando a lei expressamente a exigir (art. 107 do CC).",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-069",
    "subject": "Direito Administrativo",
    "topic": "Processo administrativo — instauração de ofício",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 69) Julgue o item a seguir. Segundo a Lei nº 9.784/1999, o processo administrativo no âmbito da Administração Pública Federal pode ser iniciado exclusivamente a pedido do interessado, não sendo admitida a iniciativa de ofício por parte dos órgãos administrativos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: o art. 5º da Lei nº 9.784/1999 dispõe que o processo administrativo pode iniciar-se de ofício ou a pedido do interessado.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-070",
    "subject": "Direito Civil",
    "topic": "Bens públicos — uso especial",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 70) Julgue o item a seguir. Os bens de uso especial, classificados pelo Código Civil, são aqueles destinados a serviços ou estabelecimentos da administração pública, como edifícios governamentais, marcando-os como patrimônio administrativo indisponível.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: art. 99, II, do CC — bens de uso especial são os destinados a serviço ou estabelecimento da administração federal, estadual, territorial ou municipal, inclusive os de suas autarquias; são inalienáveis enquanto afetados (art. 100).",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-071",
    "subject": "Língua Portuguesa",
    "topic": "Advérbios — afirmação",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 71) Julgue o item a seguir. O advérbio de afirmação se caracteriza por iniciar uma pergunta ou instigar a mesma, por exemplo: \"esse carro está sem placa\" ou \"hoje vai chover\".",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: advérbios de afirmação são 'sim', 'certamente', 'realmente' etc. Os exemplos dados são frases declarativas/interrogativas sem advérbio de afirmação; quem introduz pergunta são advérbios interrogativos (quando, onde, como, por que).",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-072",
    "subject": "Língua Portuguesa",
    "topic": "Advérbios — intensidade",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 72) Julgue o item a seguir. O advérbio de intensidade se caracteriza por indicar a intensidade de determinada ação verbal, incluindo sua qualidade. Ex.: \"intensamente\" e \"demasiadamente\".",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro no gabarito oficial: advérbios de intensidade exprimem grau/intensidade (muito, pouco, bastante, demasiadamente). Ressalva: 'intensamente' é, a rigor, advérbio de modo; a banca considerou o item correto pelo sentido geral.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-073",
    "subject": "Raciocínio Lógico-Matemático",
    "topic": "Probabilidade — dado",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 73) Julgue o item a seguir. Se um dado justo é lançado três vezes consecutivas e sai o número 6 em cada lançamento, a probabilidade de sair o número 6 no próximo lançamento é de 1/6.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: lançamentos de um dado justo são eventos independentes; resultados passados não alteram a probabilidade de 1/6 no próximo lançamento.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-074",
    "subject": "Raciocínio Lógico-Matemático",
    "topic": "Probabilidade condicional",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 74) Julgue o item a seguir. Se um casal tem dois filhos, e o mais velho é uma menina, a probabilidade de o mais novo também ser uma menina é de 1/2.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: dado que o mais velho é menina, restam duas possibilidades igualmente prováveis para o mais novo (menino ou menina); probabilidade de menina = 1/2.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-075",
    "subject": "Língua Portuguesa",
    "topic": "Vogal temática",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Difícil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 75) Julgue o item a seguir. Não apresentam vogal tematica palavras que terminam em vogal tônica. Ex: \"Piauí\" e \"Maracujá\".",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro no gabarito oficial: nas palavras terminadas em vogal tônica (oxítonas como Piauí e maracujá), a vogal final é tônica e integra o radical, não funcionando como vogal temática. Mantida a grafia 'tematica', sem acento, como no caderno.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-076",
    "subject": "Direito Administrativo",
    "topic": "PAD — procedimento sumário",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 76) Julgue o item a seguir. No procedimento sumário, em comparação com o ordinário, as etapas são mais simplificadas e rápidas, visando a uma resolução mais ágil das questões disciplinares.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: o procedimento sumário (ex.: arts. 133 a 140 da Lei nº 8.112/1990, para acumulação ilegal, abandono e inassiduidade) tem prazos e etapas abreviados em relação ao PAD ordinário.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-077",
    "subject": "Direito Administrativo",
    "topic": "Sindicância patrimonial",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 77) Julgue o item a seguir. A sindicância patrimonial é conduzida exclusivamente para investigar questões relacionadas à conduta ética dos servidores públicos, sem considerar aspectos relacionados ao uso e à gestão do patrimônio público ou privado sob sua responsabilidade.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: a sindicância patrimonial investiga justamente a evolução patrimonial do servidor e possíveis irregularidades no uso/gestão de patrimônio público ou privado sob sua responsabilidade (Lei nº 8.429/1992, art. 13; Decreto nº 5.483/2005).",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-078",
    "subject": "Raciocínio Lógico-Matemático",
    "topic": "Porcentagem",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 78) Julgue o item a seguir. Se uma cidade possui 20% de seu território composto por áreas verdes, e sua extensão territorial é de 100 km², então a área total de áreas verdes na cidade é de 20 km².",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: 20% de 100 km² = 0,20 × 100 = 20 km².",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-079",
    "subject": "Direito Administrativo",
    "topic": "Sindicância acusatória",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Difícil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 79) Julgue o item a seguir. A sindicância acusatória é um processo não formal em que são levantadas acusações específicas contra um servidor público ou funcionário de uma organização, geralmente após uma investigação preliminar.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso no gabarito oficial: a sindicância acusatória (punitiva) é formal, com acusação específica, contraditório e ampla defesa, podendo resultar em penalidades leves (advertência ou suspensão de até 30 dias, art. 145, II, da Lei nº 8.112/1990); não é 'processo não formal'.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-080",
    "subject": "Raciocínio Lógico-Matemático",
    "topic": "Proporcionalidade direta",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 80) Julgue o item a seguir. Na proporcionalidade direta, se dobrarmos o valor de uma grandeza, o valor correspondente na outra grandeza também será dobrado.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: em grandezas diretamente proporcionais, a razão entre elas é constante; dobrar uma dobra a outra.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-081",
    "subject": "Raciocínio Lógico-Matemático",
    "topic": "Juros compostos",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 81) Julgue o item a seguir. Se um empréstimo de R$ 5000 é feito a uma taxa de juros compostos de 8% ao mês, após 6 meses, o valor devido será de aproximadamente R$ 6.854,74.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: M = 5000 × (1,08)^6 ≈ 5000 × 1,5869 ≈ R$ 7.934,37, e não R$ 6.854,74.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-082",
    "subject": "Direito Administrativo",
    "topic": "Sindicância investigativa",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 82) Julgue o item a seguir. A sindicância investigativa, ao contrário da sindicância acusatória, tem como objetivo principal a coleta de informações e evidências de forma imparcial e sem a formalização de acusações específicas contra o servidor público ou funcionário investigado.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: a sindicância investigativa (preparatória) apura fatos sem acusado definido e sem contraditório, servindo para decidir pela instauração de PAD ou sindicância acusatória, ou pelo arquivamento.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-083",
    "subject": "Direito Administrativo",
    "topic": "Sindicância patrimonial",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 83) Julgue o item a seguir. A sindicância patrimonial é conduzida especificamente para verificar e investigar possíveis irregularidades relacionadas ao patrimônio público ou privado sob responsabilidade de servidores públicos ou funcionários de uma organização.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: é a finalidade da sindicância patrimonial — apurar sinais exteriores de riqueza e irregularidades patrimoniais do servidor.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-084",
    "subject": "Raciocínio Lógico-Matemático",
    "topic": "Porcentagem — aumento",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 84) Julgue o item a seguir. Se um restaurante aumenta os preços de seus pratos em 10%, e um prato custava inicialmente R$ 50, o novo preço será de R$ 55.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: 50 × 1,10 = 55.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-085",
    "subject": "Direito Administrativo",
    "topic": "Sindicância investigativa",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 85) Julgue o item a seguir. A sindicância investigativa é realizada exclusivamente para aplicar punições severas aos funcionários públicos, sem considerar a apuração justa dos fatos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: a sindicância investigativa não aplica punição alguma; apenas apura fatos. Penalidades exigem sindicância acusatória ou PAD, com contraditório e ampla defesa.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-086",
    "subject": "Língua Portuguesa",
    "topic": "Verbo — modo imperativo",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 86) Julgue o item a seguir. Quando o verbo está no modo imperativo, ele expressa ordem, conselho e pedido. Ex: \"Fala mais rápido, por favor\" e \"Espera um momento, estou lendo o livro\".",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: o imperativo expressa ordem, pedido, conselho, exortação; 'fala' e 'espera' estão no imperativo afirmativo.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-087",
    "subject": "Direito Administrativo",
    "topic": "PAD — fase de instauração",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 87) Julgue o item a seguir. No processo administrativo disciplinar a fase de instauração é dispensável, sendo possível iniciar diretamente a fase de julgamento sem a necessidade de formalização do processo.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: o PAD desenvolve-se em instauração, inquérito (instrução, defesa e relatório) e julgamento (art. 151 da Lei nº 8.112/1990); a instauração, por portaria, é indispensável.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-088",
    "subject": "Direito Administrativo",
    "topic": "Procedimento sumário — ampla defesa",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 88) Julgue o item a seguir. No procedimento sumário, os direitos de ampla defesa e contraditório são suprimidos em prol da celeridade do processo.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: mesmo no rito sumário são assegurados contraditório e ampla defesa (art. 5º, LV, da CF; arts. 133 a 140 da Lei nº 8.112/1990, com citação e prazo para defesa).",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-089",
    "subject": "Língua Portuguesa",
    "topic": "Adjetivos derivados",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 89) Julgue o item a seguir. Os adjetivos derivados possuem origem própria, sendo assim, não precisam de outras palavras para existir. Ex: \"Brasileiro\", \"Italiano\" e \"Suíço\".",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: adjetivos derivados formam-se a partir de outras palavras (brasileiro ← Brasil; italiano ← Itália; suíço ← Suíça). Quem tem origem própria são os adjetivos primitivos (ex.: bom, feliz, azul).",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-090",
    "subject": "Direito Administrativo",
    "topic": "PAD — fase de inquérito",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 90) Julgue o item a seguir. Durante a fase de inquérito, a autoridade responsável pela condução do processo deve assegurar a imparcialidade e a objetividade na coleta de provas e na análise dos fatos, evitando qualquer tipo de influência externa ou parcialidade que possa comprometer a integridade do procedimento.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: a comissão processante deve atuar com imparcialidade e objetividade na instrução do PAD, garantindo a integridade do procedimento e o devido processo legal.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-091",
    "subject": "Raciocínio Lógico-Matemático",
    "topic": "Probabilidade — baralho",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 91) Julgue o item a seguir. Se um baralho de 52 cartas é embaralhado, e uma carta é retirada aleatoriamente, a probabilidade de ser um valete de paus é de 1/13.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: há um único valete de paus em 52 cartas; a probabilidade é 1/52. Seria 1/13 a probabilidade de sair qualquer valete (4/52).",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-092",
    "subject": "Raciocínio Lógico-Matemático",
    "topic": "Porcentagem — desconto",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 92) Julgue o item a seguir. Se um produto custava R$ 80, e agora está com 20% de desconto, seu preço atual é de R$ 64.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: 80 × (1 − 0,20) = 80 × 0,80 = 64.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-093",
    "subject": "Língua Portuguesa",
    "topic": "Análise sintática",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 93) Julgue o item a seguir. A análise sintática estuda a função e a ligação presente em cada elemento pertencente ao período correspondente.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: a sintaxe estuda as relações e funções dos termos na oração e das orações no período; a análise sintática identifica essas funções (sujeito, predicado, complementos etc.).",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-094",
    "subject": "Raciocínio Lógico-Matemático",
    "topic": "Proporcionalidade inversa",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 94) Julgue o item a seguir. Na proporcionalidade inversa, se uma grandeza aumenta, a outra grandeza também aumentará na mesma proporção.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: na proporcionalidade inversa, se uma grandeza aumenta, a outra diminui na mesma proporção (produto constante).",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-095",
    "subject": "Língua Portuguesa",
    "topic": "Advérbios — negação",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 95) Julgue o item a seguir. O advérbio de negação tem como função principal negar algo, por exemplo: \"não quero isso\", e \"não vou fazer isso\".",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: 'não' é o advérbio de negação por excelência, como nos exemplos.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-096",
    "subject": "Língua Portuguesa",
    "topic": "Vozes verbais — voz ativa e passiva",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 96) Julgue o item a seguir. A voz ativa se caracteriza a partir de um sujeito, o qual sofre uma ação e se torna paciente. Ex: \"O quarto foi reformado pelo arquiteto\" e \"O bolo foi feito pela mãe\".",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: sujeito paciente é característica da voz passiva — exatamente os exemplos dados ('foi reformado', 'foi feito'). Na voz ativa, o sujeito pratica a ação (agente).",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-097",
    "subject": "Raciocínio Lógico-Matemático",
    "topic": "Juros compostos",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Média",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 97) Julgue o item a seguir. Se um investimento é feito a uma taxa de juros compostos de 5% ao ano, e o capital inicial é de R$ 1000, após 3 anos o montante acumulado será de aproximadamente R$ 1157,63.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Verdadeiro: M = 1000 × (1,05)^3 = 1000 × 1,157625 ≈ R$ 1.157,63.",
    "optionExplanations": [
      "Correta — Verdadeiro (V): conforme a explicação.",
      "Incorreta — o gabarito oficial é Verdadeiro (V); marcar a outra opção erra o item."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-098",
    "subject": "Direito Administrativo",
    "topic": "PAD — instauração, contraditório e ampla defesa",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Difícil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 98) Julgue o item a seguir. Durante a fase de instauração, a autoridade competente deve observar rigorosamente os princípios do contraditório e da ampla defesa, garantindo ao servidor público ou funcionário acusado o direito de se manifestar e apresentar sua versão dos fatos desde o início do processo.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso no gabarito oficial: a instauração é ato formal de abertura do PAD (portaria); contraditório e ampla defesa exercem-se na fase de inquérito, após a citação/indiciação do acusado. Não há manifestação do acusado 'desde o início' na instauração.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-099",
    "subject": "Língua Portuguesa",
    "topic": "Adjetivos pátrios",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 99) Julgue o item a seguir. Os adjetivos pátrios se caracterizam por estabelecer a origem ou a nacionalidade do substantivo. Ex: \"chão\" e \"concreto\".",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: a definição está correta, mas os exemplos não são adjetivos pátrios — 'chão' e 'concreto' são substantivos. Adjetivos pátrios: brasileiro, pernambucano, olindense.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "olinda2024-camara-analista-juridica-100",
    "subject": "Língua Portuguesa",
    "topic": "Pronomes interrogativos",
    "banca": "IGEDUC",
    "level": "Superior",
    "curso": "Jurídica / Legislativa",
    "difficulty": "Fácil",
    "question": "(Câmara de Olinda-PE 2024 — Analista Legislativo, Especialidade Jurídica, IGEDUC, questão 100) Julgue o item a seguir. Os pronomes interrogativos se caracterizam, por manter sua forma independente, do contexto, o qual está inserido. Ex: \"ele\", \"ela\", \"eles\", \"vós\".",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Falso: 'ele, ela, eles, vós' são pronomes pessoais do caso reto. Pronomes interrogativos são 'quem, que, qual, quanto' (e flexões), usados em perguntas diretas ou indiretas.",
    "optionExplanations": [
      "Incorreta — o gabarito oficial é Falso (F); marcar a outra opção erra o item.",
      "Correta — Falso (F): conforme a explicação."
    ],
    "ano": 2024,
    "orgao": "Câmara Municipal de Olinda-PE",
    "cargo": "Analista Legislativo – Especialidade Jurídica",
    "source": "Prova oficial da Câmara Municipal de Olinda-PE — Concurso Público, Edital nº 001/2024 (IGEDUC), Analista Legislativo – Especialidade Jurídica (nível superior), aplicada em 17/03/2024; itens de Verdadeiro/Falso (V = Certo, F = Errado), gabarito final pós-recursos, sem questões anuladas",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/105697/igeduc-2024-camara-de-olinda-pe-analista-legislativo-especialidade-juridica-gabarito.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  }
];
  window.GameGuessAcademyBankOlinda2024CamaraAnalistaJuridica = { questions };
  const v5 = window.GameGuessAcademyContentV5;
  if (v5 && Array.isArray(v5.questions)) v5.questions.push(...questions);
})();
