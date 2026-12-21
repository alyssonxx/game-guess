(() => {
  'use strict';
  // Banco SME Recife (SEDUC/Recife — PE) 2023 — Professor II, disciplina
  // Matemática (Cargo 9), Cebraspe, Edital nº 1 – SEDUC/Recife, de
  // 27/03/2023, aplicada em 11/06/2023. Itens de certo/errado de
  // Conhecimentos Específicos (itens 51–120). Os Conhecimentos Básicos
  // (CB1, itens 1–50, comuns a todos os cargos) já constam do banco do
  // Professor I (academy-bank-sme-recife-prof1-2023.js) e não são
  // duplicados aqui. 65 dos 70 itens específicos, conferidos com o
  // GABARITO OFICIAL DEFINITIVO da banca. Excluídos: itens 58 e 104
  // (anulados no gabarito definitivo) e itens 78, 79 e 80 (dependentes
  // das figuras do gradil de Olinda — transformações geométricas —, não
  // reproduzíveis fielmente em texto). Contextos com figura cujos dados
  // são reproduzíveis em texto (sequência de peças, blocos da ponte,
  // Rosa dos Ventos e mapa de distâncias) foram transcritos com os dados
  // da figura. Fórmulas em notação simples (x^2, sqrt). Explicações próprias.
  const questions = [
  {
    "id": "sme-recife-prof2-matematica-2023-051",
    "subject": "Matemática",
    "topic": "Divisibilidade — total e agrupamento",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 51) Julgue o item: Com relação aos conceitos de divisibilidade, máximo divisor comum e mínimo múltiplo comum. Considere que uma diretora deseje preparar brindes para a premiação de um evento escolar e que, para tanto, planeje comprar 416 balas de caramelo, 544 pirulitos e 288 chocolates. Nessa situação hipotética, ela conseguirá montar 39 saquinhos de lembranças, com 32 doces em cada um deles.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "O total de doces é 416 + 544 + 288 = 1.248, e 39 × 32 = 1.248. Logo, é possível montar os 39 saquinhos com 32 doces em cada um.",
    "optionExplanations": [
      "Certo: O total de doces é 416 + 544 + 288 = 1.248, e 39 × 32 = 1.248. Logo, é possível montar os 39 saquinhos com 32 doces em cada um.",
      "Errado: a afirmação não se sustenta — o total de doces é 416 + 544 + 288 = 1.248, e 39 × 32 = 1.248. Logo, é possível montar os 39 saquinhos com 32 doces em cada um."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-052",
    "subject": "Matemática",
    "topic": "MMC — encontros periódicos",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 52) Julgue o item: Com relação aos conceitos de divisibilidade, máximo divisor comum e mínimo múltiplo comum. Considere que dois ônibus saiam do mesmo ponto de partida e façam suas viagens de ida e volta, ao referido ponto de partida, em 35 minutos e 45 minutos, respectivamente. Nessa situação hipotética, caso os ônibus comecem a rodar às 6 h da manhã, eles se encontrarão novamente no ponto de partida às 11 h 15 min da manhã.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "O próximo encontro ocorre após mmc(35, 45) = 315 minutos = 5 h 15 min. Saindo às 6 h, eles se encontram novamente às 11 h 15 min.",
    "optionExplanations": [
      "Certo: O próximo encontro ocorre após mmc(35, 45) = 315 minutos = 5 h 15 min. Saindo às 6 h, eles se encontram novamente às 11 h 15 min.",
      "Errado: a afirmação não se sustenta — o próximo encontro ocorre após mmc(35, 45) = 315 minutos = 5 h 15 min. Saindo às 6 h, eles se encontram novamente às 11 h 15 min."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-053",
    "subject": "Matemática",
    "topic": "Divisibilidade por 11",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 53) Julgue o item: Com relação aos conceitos de divisibilidade, máximo divisor comum e mínimo múltiplo comum. O número 5267922 é múltiplo de 11.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "5267922 ÷ 11 = 478902, com resto zero (478902 × 11 = 5267922). Portanto, 5267922 é múltiplo de 11.",
    "optionExplanations": [
      "Certo: 5267922 ÷ 11 = 478902, com resto zero (478902 × 11 = 5267922). Portanto, 5267922 é múltiplo de 11.",
      "Errado: a afirmação não se sustenta — 5267922 ÷ 11 = 478902, com resto zero (478902 × 11 = 5267922). Portanto, 5267922 é múltiplo de 11."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-054",
    "subject": "Matemática",
    "topic": "Números primos",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 54) Julgue o item: Com relação aos conceitos de divisibilidade, máximo divisor comum e mínimo múltiplo comum. O número 2023 é primo.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "2023 = 7 × 289 = 7 × 17^2, ou seja, 2023 é divisível por 7 e por 17, logo não é primo.",
    "optionExplanations": [
      "Certo: não é o caso — 2023 = 7 × 289 = 7 × 17^2, ou seja, 2023 é divisível por 7 e por 17, logo não é primo.",
      "Errado: 2023 = 7 × 289 = 7 × 17^2, ou seja, 2023 é divisível por 7 e por 17, logo não é primo."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-055",
    "subject": "Matemática",
    "topic": "Grandezas e medidas — área",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 55) Julgue o item: Relativo a grandezas e medidas: a medida de área 13 dam^2 − 13 m^2 + 13 cm^2 é igual a 128700,13 dm^2.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Convertendo para m^2: 13 dam^2 = 1.300 m^2 e 13 cm^2 = 0,0013 m^2, logo a expressão vale 1.300 − 13 + 0,0013 = 1.287,0013 m^2 = 128.700,13 dm^2.",
    "optionExplanations": [
      "Certo: Convertendo para m^2: 13 dam^2 = 1.300 m^2 e 13 cm^2 = 0,0013 m^2, logo a expressão vale 1.300 − 13 + 0,0013 = 1.287,0013 m^2 = 128.700,13 dm^2.",
      "Errado: a afirmação não se sustenta — convertendo para m^2: 13 dam^2 = 1.300 m^2 e 13 cm^2 = 0,0013 m^2, logo a expressão vale 1.300 − 13 + 0,0013 = 1.287,0013 m^2 = 128.700,13 dm^2."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-056",
    "subject": "Matemática",
    "topic": "Grandezas e medidas — tempo e calendário",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 56) Julgue o item: Relativo a grandezas e medidas: se hoje fosse domingo, seria correto afirmar, então, que daqui a 101 dias seria uma terça-feira.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "101 = 14 × 7 + 3, ou seja, 101 dias correspondem a 14 semanas e 3 dias. Domingo + 3 dias = quarta-feira, e não terça-feira.",
    "optionExplanations": [
      "Certo: não é o caso — 101 = 14 × 7 + 3, ou seja, 101 dias correspondem a 14 semanas e 3 dias. Domingo + 3 dias = quarta-feira, e não terça-feira.",
      "Errado: 101 = 14 × 7 + 3, ou seja, 101 dias correspondem a 14 semanas e 3 dias. Domingo + 3 dias = quarta-feira, e não terça-feira."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-057",
    "subject": "Matemática",
    "topic": "Grandezas e medidas — capacidade",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 57) Julgue o item: Relativo a grandezas e medidas: se, em uma festa de despedida de ano de uma escola, tiver 12 garrafas de 1,5 L de refrigerante, então será possível encher 72 copos de 250 mL de refrigerante.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "12 × 1,5 L = 18 L = 18.000 mL, e 18.000 ÷ 250 = 72. Logo, é possível encher exatamente 72 copos de 250 mL.",
    "optionExplanations": [
      "Certo: 12 × 1,5 L = 18 L = 18.000 mL, e 18.000 ÷ 250 = 72. Logo, é possível encher exatamente 72 copos de 250 mL.",
      "Errado: a afirmação não se sustenta — 12 × 1,5 L = 18 L = 18.000 mL, e 18.000 ÷ 250 = 72. Logo, é possível encher exatamente 72 copos de 250 mL."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-059",
    "subject": "Matemática",
    "topic": "Operações com racionais — consumo e custo",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 59) Julgue o item: A respeito de problemas que envolvam operações elementares com números naturais, inteiros e racionais. Considere que Jussara tenha decidido passar férias em João Pessoa e, por isso, tenha tido de percorrer 140 km de carro de sua residência até a referida cidade. Considere, ainda, que, nesse percurso, o seu carro tenha consumido, em média, 16 km/L. Nessa situação hipotética, caso o preço do litro da gasolina seja R$ 4,90, então Jussara gastará R$ 85,75 com combustível no percurso de ida e de volta.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Ida e volta somam 280 km, que consomem 280 ÷ 16 = 17,5 L. O custo é 17,5 × R$ 4,90 = R$ 85,75.",
    "optionExplanations": [
      "Certo: Ida e volta somam 280 km, que consomem 280 ÷ 16 = 17,5 L. O custo é 17,5 × R$ 4,90 = R$ 85,75.",
      "Errado: a afirmação não se sustenta — ida e volta somam 280 km, que consomem 280 ÷ 16 = 17,5 L. O custo é 17,5 × R$ 4,90 = R$ 85,75."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-060",
    "subject": "Matemática",
    "topic": "Operações com racionais — frações",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 60) Julgue o item: A respeito de problemas que envolvam operações elementares com números naturais, inteiros e racionais. Se 3/4 kg de granola forem preparados e embalados em sacos que comportem 1/8 kg de granola, então serão necessárias 8 embalagens para armazenar a quantidade total de granola preparada.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "O número de embalagens é (3/4) ÷ (1/8) = (3/4) × 8 = 6, e não 8.",
    "optionExplanations": [
      "Certo: não é o caso — o número de embalagens é (3/4) ÷ (1/8) = (3/4) × 8 = 6, e não 8.",
      "Errado: O número de embalagens é (3/4) ÷ (1/8) = (3/4) × 8 = 6, e não 8."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-061",
    "subject": "Matemática",
    "topic": "Porcentagem — crescimento acumulado",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 61) Julgue o item: A respeito de problemas que envolvam operações elementares com números naturais, inteiros e racionais. Se a produção de carros de certa empresa tiver crescido 10% em cada um dos últimos três anos, então o crescimento acumulado durante esse período será de 30%.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Crescimentos percentuais sucessivos se compõem: 1,10^3 = 1,331, ou seja, crescimento acumulado de 33,1%, e não de 30%.",
    "optionExplanations": [
      "Certo: não é o caso — crescimentos percentuais sucessivos se compõem: 1,10^3 = 1,331, ou seja, crescimento acumulado de 33,1%, e não de 30%.",
      "Errado: Crescimentos percentuais sucessivos se compõem: 1,10^3 = 1,331, ou seja, crescimento acumulado de 33,1%, e não de 30%."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-062",
    "subject": "Matemática",
    "topic": "Contagem — algarismos",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 62) Julgue o item: A respeito de problemas que envolvam operações elementares com números naturais, inteiros e racionais. Caso os números de 1 a 68 sejam impressos de tal forma que cada algarismo seja impresso em uma folha, então o algarismo 5 será impresso 16 vezes.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "O algarismo 5 aparece nas unidades em 5, 15, 25, 35, 45, 55 e 65 (7 vezes) e nas dezenas nos números de 50 a 59 (10 vezes), totalizando 17 vezes, e não 16.",
    "optionExplanations": [
      "Certo: não é o caso — o algarismo 5 aparece nas unidades em 5, 15, 25, 35, 45, 55 e 65 (7 vezes) e nas dezenas nos números de 50 a 59 (10 vezes), totalizando 17 vezes, e não 16.",
      "Errado: O algarismo 5 aparece nas unidades em 5, 15, 25, 35, 45, 55 e 65 (7 vezes) e nas dezenas nos números de 50 a 59 (10 vezes), totalizando 17 vezes, e não 16."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-063",
    "subject": "Matemática",
    "topic": "Números decimais — potências",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 63) Julgue o item: No que se refere a operações com números decimais: a diferença entre 1,1^3 e 0,9^3 é 0,2^3.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "1,1^3 = 1,331 e 0,9^3 = 0,729, cuja diferença é 0,602. Já 0,2^3 = 0,008. Logo, a igualdade é falsa.",
    "optionExplanations": [
      "Certo: não é o caso — 1,1^3 = 1,331 e 0,9^3 = 0,729, cuja diferença é 0,602. Já 0,2^3 = 0,008. Logo, a igualdade é falsa.",
      "Errado: 1,1^3 = 1,331 e 0,9^3 = 0,729, cuja diferença é 0,602. Já 0,2^3 = 0,008. Logo, a igualdade é falsa."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-064",
    "subject": "Matemática",
    "topic": "Números decimais — fração e casas decimais",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 64) Julgue o item: No que se refere a operações com números decimais: a representação decimal do número 3530/125 tem 3 casas decimais.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "3530/125 = 28,24, que tem 2 casas decimais, e não 3.",
    "optionExplanations": [
      "Certo: não é o caso — 3530/125 = 28,24, que tem 2 casas decimais, e não 3.",
      "Errado: 3530/125 = 28,24, que tem 2 casas decimais, e não 3."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-065",
    "subject": "Matemática",
    "topic": "Radicais — raízes encaixadas",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 65) Julgue o item: No que se refere a operações com números decimais: o número raiz sétima de (raiz quinta de (raiz cúbica de 7)) pode ser reescrito na forma raiz de índice 105 de 7^71.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Raízes encaixadas multiplicam os índices: o número é 7^(1/(7×5×3)) = 7^(1/105), isto é, a raiz de índice 105 de 7, e não de 7^71.",
    "optionExplanations": [
      "Certo: não é o caso — raízes encaixadas multiplicam os índices: o número é 7^(1/(7×5×3)) = 7^(1/105), isto é, a raiz de índice 105 de 7, e não de 7^71.",
      "Errado: Raízes encaixadas multiplicam os índices: o número é 7^(1/(7×5×3)) = 7^(1/105), isto é, a raiz de índice 105 de 7, e não de 7^71."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-066",
    "subject": "Matemática",
    "topic": "Números decimais — produto e casas decimais",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 66) Julgue o item: No que se refere a operações com números decimais: o produto dos números 1,32 e 4,753 é um número com 5 casas decimais.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "1,32 × 4,753 = 6,27396, que tem 5 casas decimais (2 + 3 casas dos fatores, sem zero final a eliminar).",
    "optionExplanations": [
      "Certo: 1,32 × 4,753 = 6,27396, que tem 5 casas decimais (2 + 3 casas dos fatores, sem zero final a eliminar).",
      "Errado: a afirmação não se sustenta — 1,32 × 4,753 = 6,27396, que tem 5 casas decimais (2 + 3 casas dos fatores, sem zero final a eliminar)."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-067",
    "subject": "Matemática",
    "topic": "Números reais — expressão racional inteira",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 67) Julgue o item: Acerca dos números reais e das suas propriedades: se n ∈ Z, o número (n^3 + 1)/(n − 1) só será inteiro se n = 0 ou n = 2.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Dividindo os polinômios, (n^3 + 1)/(n − 1) = n^2 + n + 1 + 2/(n − 1). O resultado é inteiro quando n − 1 divide 2, isto é, n ∈ {−1, 0, 2, 3}; por exemplo, para n = 3 o valor é 28/2 = 14, inteiro. Logo, não é só para n = 0 ou n = 2.",
    "optionExplanations": [
      "Certo: não é o caso — dividindo os polinômios, (n^3 + 1)/(n − 1) = n^2 + n + 1 + 2/(n − 1). O resultado é inteiro quando n − 1 divide 2, isto é, n ∈ {−1, 0, 2, 3}; por exemplo, para n = 3 o valor é 28/2 = 14, inteiro. Logo, não é só para n = 0 ou n = 2.",
      "Errado: Dividindo os polinômios, (n^3 + 1)/(n − 1) = n^2 + n + 1 + 2/(n − 1). O resultado é inteiro quando n − 1 divide 2, isto é, n ∈ {−1, 0, 2, 3}; por exemplo, para n = 3 o valor é 28/2 = 14, inteiro. Logo, não é só para n = 0 ou n = 2."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-068",
    "subject": "Matemática",
    "topic": "Números reais — frações",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 68) Julgue o item: Acerca dos números reais e das suas propriedades: a fração 25/33 pode ser representada pela expressão 1/2 + 1/4 + 1/132.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "1/2 + 1/4 + 1/132 = (66 + 33 + 1)/132 = 100/132 = 25/33. A representação está correta.",
    "optionExplanations": [
      "Certo: 1/2 + 1/4 + 1/132 = (66 + 33 + 1)/132 = 100/132 = 25/33. A representação está correta.",
      "Errado: a afirmação não se sustenta — 1/2 + 1/4 + 1/132 = (66 + 33 + 1)/132 = 100/132 = 25/33. A representação está correta."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-069",
    "subject": "Matemática",
    "topic": "Logaritmos — definição",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 69) Julgue o item: Acerca dos números reais e das suas propriedades: o número (sqrt(5))^(log_{sqrt(5)} 4) é um número irracional.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Pela definição de logaritmo, a^(log_a b) = b; logo, (sqrt(5))^(log_{sqrt(5)} 4) = 4, que é racional (inteiro), e não irracional.",
    "optionExplanations": [
      "Certo: não é o caso — pela definição de logaritmo, a^(log_a b) = b; logo, (sqrt(5))^(log_{sqrt(5)} 4) = 4, que é racional (inteiro), e não irracional.",
      "Errado: Pela definição de logaritmo, a^(log_a b) = b; logo, (sqrt(5))^(log_{sqrt(5)} 4) = 4, que é racional (inteiro), e não irracional."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-070",
    "subject": "Matemática",
    "topic": "Radicais — racionalização",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 70) Julgue o item: Acerca dos números reais e das suas propriedades: o número 1/(sqrt(6) − sqrt(5)) é igual ao número sqrt(6) + sqrt(5).",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Multiplicando numerador e denominador pelo conjugado: 1/(sqrt(6) − sqrt(5)) = (sqrt(6) + sqrt(5))/(6 − 5) = sqrt(6) + sqrt(5).",
    "optionExplanations": [
      "Certo: Multiplicando numerador e denominador pelo conjugado: 1/(sqrt(6) − sqrt(5)) = (sqrt(6) + sqrt(5))/(6 − 5) = sqrt(6) + sqrt(5).",
      "Errado: a afirmação não se sustenta — multiplicando numerador e denominador pelo conjugado: 1/(sqrt(6) − sqrt(5)) = (sqrt(6) + sqrt(5))/(6 − 5) = sqrt(6) + sqrt(5)."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-071",
    "subject": "Matemática",
    "topic": "Conceito de número na educação infantil — classificação",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 71) Julgue o item: Situação hipotética sobre o conceito de número na educação infantil: o professor Júlio propôs uma atividade em que os alunos tiveram de agrupar os brinquedos espalhados em uma mesa de acordo com determinada característica. Nessa situação hipotética, o professor trabalhou o conceito de classificação.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Agrupar objetos segundo uma característica comum (cor, forma, tamanho etc.) é exatamente a operação de classificação, uma das noções que fundamentam a construção do conceito de número.",
    "optionExplanations": [
      "Certo: Agrupar objetos segundo uma característica comum (cor, forma, tamanho etc.) é exatamente a operação de classificação, uma das noções que fundamentam a construção do conceito de número.",
      "Errado: a afirmação não se sustenta — agrupar objetos segundo uma característica comum (cor, forma, tamanho etc.) é exatamente a operação de classificação, uma das noções que fundamentam a construção do conceito de número."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-072",
    "subject": "Matemática",
    "topic": "Conceito de número na educação infantil — inclusão de classes",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 72) Julgue o item: Situação hipotética sobre o conceito de número na educação infantil: Maria pediu aos seus alunos que pegassem uma jarra de água sobre a mesa e distribuíssem o conteúdo da jarra em vários copos plásticos. Em seguida, ela pediu que eles devolvessem o conteúdo dos copos para a referida jarra. Nessa situação hipotética, a professora trabalhou, nessa atividade, o conceito de inclusão de classes, já que a água foi distribuída em classes diferentes de compartimentos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Distribuir a água nos copos e devolvê-la à jarra trabalha a conservação da quantidade e a relação parte-todo, e não a inclusão de classes, que é compreender que uma subclasse está contida numa classe maior (por exemplo, que há mais flores do que rosas).",
    "optionExplanations": [
      "Certo: não é o caso — distribuir a água nos copos e devolvê-la à jarra trabalha a conservação da quantidade e a relação parte-todo, e não a inclusão de classes, que é compreender que uma subclasse está contida numa classe maior (por exemplo, que há mais flores do que rosas).",
      "Errado: Distribuir a água nos copos e devolvê-la à jarra trabalha a conservação da quantidade e a relação parte-todo, e não a inclusão de classes, que é compreender que uma subclasse está contida numa classe maior (por exemplo, que há mais flores do que rosas)."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-073",
    "subject": "Matemática",
    "topic": "Conceito de número na educação infantil — seriação",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 73) Julgue o item: Situação hipotética sobre o conceito de número na educação infantil: Ana, durante uma atividade, pediu aos alunos que colocassem algumas figuras em ordem crescente de tamanho. Nessa situação hipotética, ela trabalhou o conceito de conservação de grandezas.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Ordenar objetos por tamanho crescente é seriação (ordenação), e não conservação de grandezas, que é compreender que a quantidade se mantém apesar de mudanças de forma ou disposição.",
    "optionExplanations": [
      "Certo: não é o caso — ordenar objetos por tamanho crescente é seriação (ordenação), e não conservação de grandezas, que é compreender que a quantidade se mantém apesar de mudanças de forma ou disposição.",
      "Errado: Ordenar objetos por tamanho crescente é seriação (ordenação), e não conservação de grandezas, que é compreender que a quantidade se mantém apesar de mudanças de forma ou disposição."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-074",
    "subject": "Matemática",
    "topic": "Sequências — lei de formação",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 74) Julgue o item: Sequência infinita de figuras (F1, F2, F3, F4, F5, ...) formadas por peças quadradas Q1 (branca) e Q2 (cinza) e peças triangulares T1 (branca) e T2 (preta). Nas quatro primeiras figuras, as quantidades de peças são: F1 tem 1 quadrado (1 Q2) e 4 triângulos (2 T1 e 2 T2); F2 tem 3 quadrados (1 Q1 e 2 Q2) e 8 triângulos (4 T1 e 4 T2); F3 tem 5 quadrados (2 Q1 e 3 Q2) e 12 triângulos (6 T1 e 6 T2); F4 tem 7 quadrados (3 Q1 e 4 Q2) e 16 triângulos (8 T1 e 8 T2). As demais figuras obedecem à mesma lei de formação. A figura F223 dessa sequência tem menos de 460 peças do tipo quadrado.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "O número de quadrados segue 1, 3, 5, 7, ..., ou seja, F_n tem 2n − 1 quadrados. Para n = 223: 2 × 223 − 1 = 445, que é menos de 460.",
    "optionExplanations": [
      "Certo: O número de quadrados segue 1, 3, 5, 7, ..., ou seja, F_n tem 2n − 1 quadrados. Para n = 223: 2 × 223 − 1 = 445, que é menos de 460.",
      "Errado: a afirmação não se sustenta — o número de quadrados segue 1, 3, 5, 7, ..., ou seja, F_n tem 2n − 1 quadrados. Para n = 223: 2 × 223 − 1 = 445, que é menos de 460."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-075",
    "subject": "Matemática",
    "topic": "Sequências — lei de formação",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 75) Julgue o item: Sequência infinita de figuras (F1, F2, F3, F4, F5, ...) formadas por peças quadradas Q1 (branca) e Q2 (cinza) e peças triangulares T1 (branca) e T2 (preta). Nas quatro primeiras figuras, as quantidades de peças são: F1 tem 1 quadrado (1 Q2) e 4 triângulos (2 T1 e 2 T2); F2 tem 3 quadrados (1 Q1 e 2 Q2) e 8 triângulos (4 T1 e 4 T2); F3 tem 5 quadrados (2 Q1 e 3 Q2) e 12 triângulos (6 T1 e 6 T2); F4 tem 7 quadrados (3 Q1 e 4 Q2) e 16 triângulos (8 T1 e 8 T2). As demais figuras obedecem à mesma lei de formação. A figura F300 dessa sequência tem mais de 1.600 peças do tipo triângulo.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "O número de triângulos segue 4, 8, 12, 16, ..., ou seja, F_n tem 4n triângulos. Para n = 300: 4 × 300 = 1.200, que não é mais de 1.600.",
    "optionExplanations": [
      "Certo: não é o caso — o número de triângulos segue 4, 8, 12, 16, ..., ou seja, F_n tem 4n triângulos. Para n = 300: 4 × 300 = 1.200, que não é mais de 1.600.",
      "Errado: O número de triângulos segue 4, 8, 12, 16, ..., ou seja, F_n tem 4n triângulos. Para n = 300: 4 × 300 = 1.200, que não é mais de 1.600."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-076",
    "subject": "Matemática",
    "topic": "Sequências — soma de progressão aritmética",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Difícil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 76) Julgue o item: Sequência infinita de figuras (F1, F2, F3, F4, F5, ...) formadas por peças quadradas Q1 (branca) e Q2 (cinza) e peças triangulares T1 (branca) e T2 (preta). Nas quatro primeiras figuras, as quantidades de peças são: F1 tem 1 quadrado (1 Q2) e 4 triângulos (2 T1 e 2 T2); F2 tem 3 quadrados (1 Q1 e 2 Q2) e 8 triângulos (4 T1 e 4 T2); F3 tem 5 quadrados (2 Q1 e 3 Q2) e 12 triângulos (6 T1 e 6 T2); F4 tem 7 quadrados (3 Q1 e 4 Q2) e 16 triângulos (8 T1 e 8 T2). As demais figuras obedecem à mesma lei de formação. O número total de triângulos do tipo T2 que aparecem nas primeiras 40 figuras é inferior a 1.700.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Os triângulos T2 por figura são 2, 4, 6, 8, ..., ou seja, 2n em F_n. Nas primeiras 40 figuras: 2 × (1 + 2 + ... + 40) = 2 × 820 = 1.640, inferior a 1.700.",
    "optionExplanations": [
      "Certo: Os triângulos T2 por figura são 2, 4, 6, 8, ..., ou seja, 2n em F_n. Nas primeiras 40 figuras: 2 × (1 + 2 + ... + 40) = 2 × 820 = 1.640, inferior a 1.700.",
      "Errado: a afirmação não se sustenta — os triângulos T2 por figura são 2, 4, 6, 8, ..., ou seja, 2n em F_n. Nas primeiras 40 figuras: 2 × (1 + 2 + ... + 40) = 2 × 820 = 1.640, inferior a 1.700."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-077",
    "subject": "Matemática",
    "topic": "Sequências — soma de progressão aritmética",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Difícil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 77) Julgue o item: Sequência infinita de figuras (F1, F2, F3, F4, F5, ...) formadas por peças quadradas Q1 (branca) e Q2 (cinza) e peças triangulares T1 (branca) e T2 (preta). Nas quatro primeiras figuras, as quantidades de peças são: F1 tem 1 quadrado (1 Q2) e 4 triângulos (2 T1 e 2 T2); F2 tem 3 quadrados (1 Q1 e 2 Q2) e 8 triângulos (4 T1 e 4 T2); F3 tem 5 quadrados (2 Q1 e 3 Q2) e 12 triângulos (6 T1 e 6 T2); F4 tem 7 quadrados (3 Q1 e 4 Q2) e 16 triângulos (8 T1 e 8 T2). As demais figuras obedecem à mesma lei de formação. O número total de quadrados do tipo Q2 que aparecem nas primeiras 20 figuras dessa sequência é superior a 300.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Os quadrados Q2 por figura são 1, 2, 3, 4, ..., ou seja, n em F_n. Nas primeiras 20 figuras: 1 + 2 + ... + 20 = 210, que não é superior a 300.",
    "optionExplanations": [
      "Certo: não é o caso — os quadrados Q2 por figura são 1, 2, 3, 4, ..., ou seja, n em F_n. Nas primeiras 20 figuras: 1 + 2 + ... + 20 = 210, que não é superior a 300.",
      "Errado: Os quadrados Q2 por figura são 1, 2, 3, 4, ..., ou seja, n em F_n. Nas primeiras 20 figuras: 1 + 2 + ... + 20 = 210, que não é superior a 300."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-081",
    "subject": "Matemática",
    "topic": "Geometria espacial — área total do paralelepípedo",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 81) Julgue o item: Uma coluna de sustentação da ponte Maurício de Nassau, em Recife, é composta por dois sólidos sobrepostos: o bloco A é um prisma reto cuja base é um trapézio de bases 2 m e 1 m e altura 1 m, com comprimento de 16 m; o bloco B é um paralelepípedo retângulo de dimensões 16 m × 1 m × 7 m (comprimento × largura × altura). A área total do bloco B, contando suas seis faces, é superior a 290 m^2.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "A área total do paralelepípedo de dimensões 16 m × 1 m × 7 m é 2 × (16×7 + 16×1 + 7×1) = 2 × (112 + 16 + 7) = 270 m^2, que não é superior a 290 m^2.",
    "optionExplanations": [
      "Certo: não é o caso — a área total do paralelepípedo de dimensões 16 m × 1 m × 7 m é 2 × (16×7 + 16×1 + 7×1) = 2 × (112 + 16 + 7) = 270 m^2, que não é superior a 290 m^2.",
      "Errado: A área total do paralelepípedo de dimensões 16 m × 1 m × 7 m é 2 × (16×7 + 16×1 + 7×1) = 2 × (112 + 16 + 7) = 270 m^2, que não é superior a 290 m^2."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-082",
    "subject": "Matemática",
    "topic": "Geometria espacial — volume do prisma trapezoidal",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 82) Julgue o item: Uma coluna de sustentação da ponte Maurício de Nassau, em Recife, é composta por dois sólidos sobrepostos: o bloco A é um prisma reto cuja base é um trapézio de bases 2 m e 1 m e altura 1 m, com comprimento de 16 m; o bloco B é um paralelepípedo retângulo de dimensões 16 m × 1 m × 7 m (comprimento × largura × altura). O volume do bloco A é superior a 22 m^3.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "A base trapezoidal tem área (2 + 1)/2 × 1 = 1,5 m^2; multiplicando pelo comprimento de 16 m, o volume do bloco A é 1,5 × 16 = 24 m^3, superior a 22 m^3.",
    "optionExplanations": [
      "Certo: A base trapezoidal tem área (2 + 1)/2 × 1 = 1,5 m^2; multiplicando pelo comprimento de 16 m, o volume do bloco A é 1,5 × 16 = 24 m^3, superior a 22 m^3.",
      "Errado: a afirmação não se sustenta — a base trapezoidal tem área (2 + 1)/2 × 1 = 1,5 m^2; multiplicando pelo comprimento de 16 m, o volume do bloco A é 1,5 × 16 = 24 m^3, superior a 22 m^3."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-083",
    "subject": "Matemática",
    "topic": "Geometria espacial — volume do paralelepípedo",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 83) Julgue o item: Uma coluna de sustentação da ponte Maurício de Nassau, em Recife, é composta por dois sólidos sobrepostos: o bloco A é um prisma reto cuja base é um trapézio de bases 2 m e 1 m e altura 1 m, com comprimento de 16 m; o bloco B é um paralelepípedo retângulo de dimensões 16 m × 1 m × 7 m (comprimento × largura × altura). O volume do bloco B é inferior a 130 m^3.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "O volume do bloco B é 16 × 1 × 7 = 112 m^3, inferior a 130 m^3.",
    "optionExplanations": [
      "Certo: O volume do bloco B é 16 × 1 × 7 = 112 m^3, inferior a 130 m^3.",
      "Errado: a afirmação não se sustenta — o volume do bloco B é 16 × 1 × 7 = 112 m^3, inferior a 130 m^3."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-084",
    "subject": "Matemática",
    "topic": "Geometria plana — área do círculo",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 84) Julgue o item: Diagrama da Rosa dos Ventos da praça Barão do Rio Branco (Marco Zero), em Recife: oito círculos concêntricos C1, C2, ..., C8, de raios R1, R2, ..., R8, com R1 = 0,6 m, R2 = 2 m, R4 = 9 m e R8 = 20 m. Do centro saem oito eixos numerados (1 a 8, em ordem ao redor do círculo), que dividem a figura em oito regiões com as mesmas medidas. A área do círculo C2 é inferior a 14 m^2.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "A área de C2 é π × R2^2 = π × 2^2 = 4π ≈ 12,6 m^2, inferior a 14 m^2.",
    "optionExplanations": [
      "Certo: A área de C2 é π × R2^2 = π × 2^2 = 4π ≈ 12,6 m^2, inferior a 14 m^2.",
      "Errado: a afirmação não se sustenta — a área de C2 é π × R2^2 = π × 2^2 = 4π ≈ 12,6 m^2, inferior a 14 m^2."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-085",
    "subject": "Matemática",
    "topic": "Geometria plana — setor circular",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 85) Julgue o item: Diagrama da Rosa dos Ventos da praça Barão do Rio Branco (Marco Zero), em Recife: oito círculos concêntricos C1, C2, ..., C8, de raios R1, R2, ..., R8, com R1 = 0,6 m, R2 = 2 m, R4 = 9 m e R8 = 20 m. Do centro saem oito eixos numerados (1 a 8, em ordem ao redor do círculo), que dividem a figura em oito regiões com as mesmas medidas. A área entre os eixos 1 e 7 é superior a 310 m^2.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Os eixos 1 e 7 são perpendiculares (separados por dois dos oito setores iguais), delimitando um quarto do círculo maior, de raio 20 m: a área é (1/4) × π × 20^2 = 100π ≈ 314 m^2, superior a 310 m^2.",
    "optionExplanations": [
      "Certo: Os eixos 1 e 7 são perpendiculares (separados por dois dos oito setores iguais), delimitando um quarto do círculo maior, de raio 20 m: a área é (1/4) × π × 20^2 = 100π ≈ 314 m^2, superior a 310 m^2.",
      "Errado: a afirmação não se sustenta — os eixos 1 e 7 são perpendiculares (separados por dois dos oito setores iguais), delimitando um quarto do círculo maior, de raio 20 m: a área é (1/4) × π × 20^2 = 100π ≈ 314 m^2, superior a 310 m^2."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-086",
    "subject": "Matemática",
    "topic": "Geometria plana — coroa circular",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 86) Julgue o item: Diagrama da Rosa dos Ventos da praça Barão do Rio Branco (Marco Zero), em Recife: oito círculos concêntricos C1, C2, ..., C8, de raios R1, R2, ..., R8, com R1 = 0,6 m, R2 = 2 m, R4 = 9 m e R8 = 20 m. Do centro saem oito eixos numerados (1 a 8, em ordem ao redor do círculo), que dividem a figura em oito regiões com as mesmas medidas. Assumindo-se que a área entre os círculos C4 e C6 seja igual a 63π m^2, é correto concluir que o raio R6 do círculo C6 é inferior a 14 m.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "A área da coroa é π(R6^2 − R4^2) = π(R6^2 − 81) = 63π, logo R6^2 = 144 e R6 = 12 m, inferior a 14 m.",
    "optionExplanations": [
      "Certo: A área da coroa é π(R6^2 − R4^2) = π(R6^2 − 81) = 63π, logo R6^2 = 144 e R6 = 12 m, inferior a 14 m.",
      "Errado: a afirmação não se sustenta — a área da coroa é π(R6^2 − R4^2) = π(R6^2 − 81) = 63π, logo R6^2 = 144 e R6 = 12 m, inferior a 14 m."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-087",
    "subject": "Matemática",
    "topic": "Geometria plana — ângulos entre eixos",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 87) Julgue o item: Diagrama da Rosa dos Ventos da praça Barão do Rio Branco (Marco Zero), em Recife: oito círculos concêntricos C1, C2, ..., C8, de raios R1, R2, ..., R8, com R1 = 0,6 m, R2 = 2 m, R4 = 9 m e R8 = 20 m. Do centro saem oito eixos numerados (1 a 8, em ordem ao redor do círculo), que dividem a figura em oito regiões com as mesmas medidas. O ângulo entre as retas que passam pelos eixos 4 e 5 é superior a 47º.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Os oito eixos dividem o círculo em oito regiões iguais, logo o ângulo entre eixos consecutivos, como 4 e 5, é 360º/8 = 45º, que não é superior a 47º.",
    "optionExplanations": [
      "Certo: não é o caso — os oito eixos dividem o círculo em oito regiões iguais, logo o ângulo entre eixos consecutivos, como 4 e 5, é 360º/8 = 45º, que não é superior a 47º.",
      "Errado: Os oito eixos dividem o círculo em oito regiões iguais, logo o ângulo entre eixos consecutivos, como 4 e 5, é 360º/8 = 45º, que não é superior a 47º."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-088",
    "subject": "Matemática",
    "topic": "Trigonometria — tangente no triângulo retângulo",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 88) Julgue o item: Mapa de Pernambuco com distâncias em linha reta (aproximadas) a partir de Cabrobó: Petrolina a 150 km, Ouricuri a 100 km, Serra Talhada a 130 km e Arco Verde a 180 km. Petrolina, Cabrobó e Ouricuri são vértices de um triângulo retângulo com ângulo reto em Cabrobó e ângulo θ no vértice de Ouricuri; Cabrobó, Serra Talhada e Arco Verde são vértices de um triângulo retângulo com ângulo reto em Serra Talhada. A tangente do ângulo θ é superior a 1,7.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "No triângulo retângulo Petrolina–Cabrobó–Ouricuri, em relação ao ângulo θ em Ouricuri, o cateto oposto mede 150 km e o adjacente, 100 km; logo, tg θ = 150/100 = 1,5, que não é superior a 1,7.",
    "optionExplanations": [
      "Certo: não é o caso — no triângulo retângulo Petrolina–Cabrobó–Ouricuri, em relação ao ângulo θ em Ouricuri, o cateto oposto mede 150 km e o adjacente, 100 km; logo, tg θ = 150/100 = 1,5, que não é superior a 1,7.",
      "Errado: No triângulo retângulo Petrolina–Cabrobó–Ouricuri, em relação ao ângulo θ em Ouricuri, o cateto oposto mede 150 km e o adjacente, 100 km; logo, tg θ = 150/100 = 1,5, que não é superior a 1,7."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-089",
    "subject": "Matemática",
    "topic": "Teorema de Pitágoras",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 89) Julgue o item: Mapa de Pernambuco com distâncias em linha reta (aproximadas) a partir de Cabrobó: Petrolina a 150 km, Ouricuri a 100 km, Serra Talhada a 130 km e Arco Verde a 180 km. Petrolina, Cabrobó e Ouricuri são vértices de um triângulo retângulo com ângulo reto em Cabrobó e ângulo θ no vértice de Ouricuri; Cabrobó, Serra Talhada e Arco Verde são vértices de um triângulo retângulo com ângulo reto em Serra Talhada. A distância em linha reta da cidade de Petrolina à cidade de Ouricuri é superior a 170 km.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Petrolina–Ouricuri é a hipotenusa do triângulo de catetos 150 km e 100 km: sqrt(150^2 + 100^2) = sqrt(32.500) ≈ 180,3 km, superior a 170 km.",
    "optionExplanations": [
      "Certo: Petrolina–Ouricuri é a hipotenusa do triângulo de catetos 150 km e 100 km: sqrt(150^2 + 100^2) = sqrt(32.500) ≈ 180,3 km, superior a 170 km.",
      "Errado: a afirmação não se sustenta — petrolina–Ouricuri é a hipotenusa do triângulo de catetos 150 km e 100 km: sqrt(150^2 + 100^2) = sqrt(32.500) ≈ 180,3 km, superior a 170 km."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-090",
    "subject": "Matemática",
    "topic": "Teorema de Pitágoras",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 90) Julgue o item: Mapa de Pernambuco com distâncias em linha reta (aproximadas) a partir de Cabrobó: Petrolina a 150 km, Ouricuri a 100 km, Serra Talhada a 130 km e Arco Verde a 180 km. Petrolina, Cabrobó e Ouricuri são vértices de um triângulo retângulo com ângulo reto em Cabrobó e ângulo θ no vértice de Ouricuri; Cabrobó, Serra Talhada e Arco Verde são vértices de um triângulo retângulo com ângulo reto em Serra Talhada. A distância em linha reta da cidade de Serra Talhada à cidade de Arco Verde é inferior a 110 km.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "No triângulo retângulo Cabrobó–Serra Talhada–Arco Verde, a hipotenusa Cabrobó–Arco Verde mede 180 km e um cateto mede 130 km; o outro cateto é sqrt(180^2 − 130^2) = sqrt(15.500) ≈ 124,5 km, que não é inferior a 110 km.",
    "optionExplanations": [
      "Certo: não é o caso — no triângulo retângulo Cabrobó–Serra Talhada–Arco Verde, a hipotenusa Cabrobó–Arco Verde mede 180 km e um cateto mede 130 km; o outro cateto é sqrt(180^2 − 130^2) = sqrt(15.500) ≈ 124,5 km, que não é inferior a 110 km.",
      "Errado: No triângulo retângulo Cabrobó–Serra Talhada–Arco Verde, a hipotenusa Cabrobó–Arco Verde mede 180 km e um cateto mede 130 km; o outro cateto é sqrt(180^2 − 130^2) = sqrt(15.500) ≈ 124,5 km, que não é inferior a 110 km."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-091",
    "subject": "Matemática",
    "topic": "Equações — sistema linear",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 91) Julgue o item: Três blocos de carnaval de 2023 — o Gato Preto (Petrolina), o Solar (Caruaru) e o Bola da Vez (Garanhuns) — saíram simultaneamente na terça-feira de carnaval e, no total, 12 mil foliões seguiram os três blocos nesse dia. O número de foliões do Gato Preto foi o dobro do número de foliões do Bola da Vez, e o número de foliões do Solar foi igual à soma dos foliões do Gato Preto e do Bola da Vez. Nenhum folião seguiu dois blocos no mesmo dia. O número de foliões que seguiu o bloco Solar foi superior a 7 mil.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Chamando de x os foliões do Bola da Vez, o Gato Preto teve 2x e o Solar, 3x; como 6x = 12.000, x = 2.000 e o Solar teve 6.000 foliões, que não é superior a 7 mil.",
    "optionExplanations": [
      "Certo: não é o caso — chamando de x os foliões do Bola da Vez, o Gato Preto teve 2x e o Solar, 3x; como 6x = 12.000, x = 2.000 e o Solar teve 6.000 foliões, que não é superior a 7 mil.",
      "Errado: Chamando de x os foliões do Bola da Vez, o Gato Preto teve 2x e o Solar, 3x; como 6x = 12.000, x = 2.000 e o Solar teve 6.000 foliões, que não é superior a 7 mil."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-092",
    "subject": "Matemática",
    "topic": "Equações — sistema linear",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 92) Julgue o item: Três blocos de carnaval de 2023 — o Gato Preto (Petrolina), o Solar (Caruaru) e o Bola da Vez (Garanhuns) — saíram simultaneamente na terça-feira de carnaval e, no total, 12 mil foliões seguiram os três blocos nesse dia. O número de foliões do Gato Preto foi o dobro do número de foliões do Bola da Vez, e o número de foliões do Solar foi igual à soma dos foliões do Gato Preto e do Bola da Vez. Nenhum folião seguiu dois blocos no mesmo dia. O número de foliões que seguiu o bloco Gato Preto foi superior a 5 mil.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Com x foliões no Bola da Vez, 2x no Gato Preto e 3x no Solar, tem-se 6x = 12.000, x = 2.000 e o Gato Preto teve 4.000 foliões, que não é superior a 5 mil.",
    "optionExplanations": [
      "Certo: não é o caso — com x foliões no Bola da Vez, 2x no Gato Preto e 3x no Solar, tem-se 6x = 12.000, x = 2.000 e o Gato Preto teve 4.000 foliões, que não é superior a 5 mil.",
      "Errado: Com x foliões no Bola da Vez, 2x no Gato Preto e 3x no Solar, tem-se 6x = 12.000, x = 2.000 e o Gato Preto teve 4.000 foliões, que não é superior a 5 mil."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-093",
    "subject": "Matemática",
    "topic": "Equações — sistema linear",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 93) Julgue o item: Três blocos de carnaval de 2023 — o Gato Preto (Petrolina), o Solar (Caruaru) e o Bola da Vez (Garanhuns) — saíram simultaneamente na terça-feira de carnaval e, no total, 12 mil foliões seguiram os três blocos nesse dia. O número de foliões do Gato Preto foi o dobro do número de foliões do Bola da Vez, e o número de foliões do Solar foi igual à soma dos foliões do Gato Preto e do Bola da Vez. Nenhum folião seguiu dois blocos no mesmo dia. O número de foliões que seguiu o bloco Bola da Vez foi inferior a 3 mil.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Com x foliões no Bola da Vez, 2x no Gato Preto e 3x no Solar, tem-se 6x = 12.000, logo x = 2.000 foliões, inferior a 3 mil.",
    "optionExplanations": [
      "Certo: Com x foliões no Bola da Vez, 2x no Gato Preto e 3x no Solar, tem-se 6x = 12.000, logo x = 2.000 foliões, inferior a 3 mil.",
      "Errado: a afirmação não se sustenta — com x foliões no Bola da Vez, 2x no Gato Preto e 3x no Solar, tem-se 6x = 12.000, logo x = 2.000 foliões, inferior a 3 mil."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-094",
    "subject": "Matemática",
    "topic": "Funções — função afim",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 94) Julgue o item: Estudo comparativo entre projeção de receitas com turismo e investimentos em infraestrutura de uma cidade litorânea nos próximos 30 anos, modelado por R(t) = (-2t^2 + 56t - 54)/5 + 120 e I(t) = 7t + 36, em que R é a receita, I é o investimento (ambos em milhões de reais) e t é o tempo em anos (t = 0 é o início de 2023, t = 1 o início de 2024, e assim sucessivamente). O investimento a ser feito no início de 2034 é superior a 120 milhões de reais.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "O início de 2034 corresponde a t = 11; I(11) = 7 × 11 + 36 = 113 milhões de reais, que não é superior a 120 milhões.",
    "optionExplanations": [
      "Certo: não é o caso — o início de 2034 corresponde a t = 11; I(11) = 7 × 11 + 36 = 113 milhões de reais, que não é superior a 120 milhões.",
      "Errado: O início de 2034 corresponde a t = 11; I(11) = 7 × 11 + 36 = 113 milhões de reais, que não é superior a 120 milhões."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-095",
    "subject": "Matemática",
    "topic": "Funções — equação quadrática",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Difícil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 95) Julgue o item: Estudo comparativo entre projeção de receitas com turismo e investimentos em infraestrutura de uma cidade litorânea nos próximos 30 anos, modelado por R(t) = (-2t^2 + 56t - 54)/5 + 120 e I(t) = 7t + 36, em que R é a receita, I é o investimento (ambos em milhões de reais) e t é o tempo em anos (t = 0 é o início de 2023, t = 1 o início de 2024, e assim sucessivamente). O estudo em questão revela que o valor investido em infraestrutura será igual à receita obtida com turismo em algum momento durante o ano de 2042.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Igualando R(t) = I(t): (-2t^2 + 56t − 54)/5 + 120 = 7t + 36, o que leva a 2t^2 − 21t − 366 = 0, cuja raiz positiva é t ≈ 19,8. Como t = 19 é o início de 2042 e t = 20 o início de 2043, a igualdade ocorre durante o ano de 2042.",
    "optionExplanations": [
      "Certo: Igualando R(t) = I(t): (-2t^2 + 56t − 54)/5 + 120 = 7t + 36, o que leva a 2t^2 − 21t − 366 = 0, cuja raiz positiva é t ≈ 19,8. Como t = 19 é o início de 2042 e t = 20 o início de 2043, a igualdade ocorre durante o ano de 2042.",
      "Errado: a afirmação não se sustenta — igualando R(t) = I(t): (-2t^2 + 56t − 54)/5 + 120 = 7t + 36, o que leva a 2t^2 − 21t − 366 = 0, cuja raiz positiva é t ≈ 19,8. Como t = 19 é o início de 2042 e t = 20 o início de 2043, a igualdade ocorre durante o ano de 2042."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-096",
    "subject": "Matemática",
    "topic": "Funções — vértice da parábola",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 96) Julgue o item: Estudo comparativo entre projeção de receitas com turismo e investimentos em infraestrutura de uma cidade litorânea nos próximos 30 anos, modelado por R(t) = (-2t^2 + 56t - 54)/5 + 120 e I(t) = 7t + 36, em que R é a receita, I é o investimento (ambos em milhões de reais) e t é o tempo em anos (t = 0 é o início de 2023, t = 1 o início de 2024, e assim sucessivamente). De acordo com esse estudo, as projeções de receitas com turismo serão sempre inferiores a 200 milhões de reais.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "R(t) é uma parábola de concavidade para baixo com vértice em t = 14, onde R(14) = (−392 + 784 − 54)/5 + 120 = 187,6 milhões de reais, o valor máximo da receita, inferior a 200 milhões.",
    "optionExplanations": [
      "Certo: R(t) é uma parábola de concavidade para baixo com vértice em t = 14, onde R(14) = (−392 + 784 − 54)/5 + 120 = 187,6 milhões de reais, o valor máximo da receita, inferior a 200 milhões.",
      "Errado: a afirmação não se sustenta — r(t) é uma parábola de concavidade para baixo com vértice em t = 14, onde R(14) = (−392 + 784 − 54)/5 + 120 = 187,6 milhões de reais, o valor máximo da receita, inferior a 200 milhões."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-097",
    "subject": "Matemática",
    "topic": "Estatística — amplitude",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 97) Julgue o item: Em uma turma com 20 estudantes, 5 têm 9 anos de idade, 11 têm 10 anos, 3 têm 11 anos e 1 tem 12 anos. A amplitude total das idades dos estudantes da turma é igual a 20.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "A amplitude total é a diferença entre a maior e a menor idade: 12 − 9 = 3 anos, e não 20 (que é o número de estudantes).",
    "optionExplanations": [
      "Certo: não é o caso — a amplitude total é a diferença entre a maior e a menor idade: 12 − 9 = 3 anos, e não 20 (que é o número de estudantes).",
      "Errado: A amplitude total é a diferença entre a maior e a menor idade: 12 − 9 = 3 anos, e não 20 (que é o número de estudantes)."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-098",
    "subject": "Matemática",
    "topic": "Estatística — média",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 98) Julgue o item: Em uma turma com 20 estudantes, 5 têm 9 anos de idade, 11 têm 10 anos, 3 têm 11 anos e 1 tem 12 anos. A idade média dos estudantes da turma é igual a 10,5 anos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "A média é (5×9 + 11×10 + 3×11 + 1×12)/20 = (45 + 110 + 33 + 12)/20 = 200/20 = 10 anos, e não 10,5 anos.",
    "optionExplanations": [
      "Certo: não é o caso — a média é (5×9 + 11×10 + 3×11 + 1×12)/20 = (45 + 110 + 33 + 12)/20 = 200/20 = 10 anos, e não 10,5 anos.",
      "Errado: A média é (5×9 + 11×10 + 3×11 + 1×12)/20 = (45 + 110 + 33 + 12)/20 = 200/20 = 10 anos, e não 10,5 anos."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-099",
    "subject": "Matemática",
    "topic": "Estatística — mediana",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 99) Julgue o item: Em uma turma com 20 estudantes, 5 têm 9 anos de idade, 11 têm 10 anos, 3 têm 11 anos e 1 tem 12 anos. A mediana das idades dos estudantes da turma é igual a 10 anos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Com 20 estudantes, a mediana é a média das idades nas posições 10 e 11 da lista ordenada; como há 5 alunos de 9 anos e 11 de 10 anos, ambas as posições são de alunos de 10 anos, logo a mediana é 10 anos.",
    "optionExplanations": [
      "Certo: Com 20 estudantes, a mediana é a média das idades nas posições 10 e 11 da lista ordenada; como há 5 alunos de 9 anos e 11 de 10 anos, ambas as posições são de alunos de 10 anos, logo a mediana é 10 anos.",
      "Errado: a afirmação não se sustenta — com 20 estudantes, a mediana é a média das idades nas posições 10 e 11 da lista ordenada; como há 5 alunos de 9 anos e 11 de 10 anos, ambas as posições são de alunos de 10 anos, logo a mediana é 10 anos."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-100",
    "subject": "Matemática",
    "topic": "Estatística — média",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 100) Julgue o item: Em uma turma com 20 estudantes, 5 têm 9 anos de idade, 11 têm 10 anos, 3 têm 11 anos e 1 tem 12 anos. Se um novo estudante for adicionado à referida turma e se a idade média dos estudantes da turma não for alterada, então a idade desse novo estudante deverá ser superior a 12 anos de idade.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Para a média permanecer a mesma (10 anos), o novo estudante deve ter exatamente a idade média atual, 10 anos, que não é superior a 12 anos.",
    "optionExplanations": [
      "Certo: não é o caso — para a média permanecer a mesma (10 anos), o novo estudante deve ter exatamente a idade média atual, 10 anos, que não é superior a 12 anos.",
      "Errado: Para a média permanecer a mesma (10 anos), o novo estudante deve ter exatamente a idade média atual, 10 anos, que não é superior a 12 anos."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-101",
    "subject": "Matemática",
    "topic": "Estatística — moda",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 101) Julgue o item: Em uma turma com 20 estudantes, 5 têm 9 anos de idade, 11 têm 10 anos, 3 têm 11 anos e 1 tem 12 anos. A moda das idades dos estudantes da turma é igual a 12 anos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "A idade mais frequente é 10 anos (11 estudantes); 12 anos é a idade de apenas 1 estudante. Logo, a moda é 10 anos.",
    "optionExplanations": [
      "Certo: não é o caso — a idade mais frequente é 10 anos (11 estudantes); 12 anos é a idade de apenas 1 estudante. Logo, a moda é 10 anos.",
      "Errado: A idade mais frequente é 10 anos (11 estudantes); 12 anos é a idade de apenas 1 estudante. Logo, a moda é 10 anos."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-102",
    "subject": "Matemática",
    "topic": "Estatística — média com classes",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 102) Julgue o item: Alturas de alunos de uma sala com 20 estudantes (altura em metros e frequência absoluta simples): 1,31 a 1,40: 2 alunos; 1,41 a 1,50: 6 alunos; 1,51 a 1,60: 8 alunos; 1,61 a 1,70: 4 alunos. A média das alturas dos estudantes da turma é inferior a 1,5 metro.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Usando os pontos médios das classes (1,355; 1,455; 1,555; 1,655): a média é (2×1,355 + 6×1,455 + 8×1,555 + 4×1,655)/20 = 30,5/20 = 1,525 m, que não é inferior a 1,5 m.",
    "optionExplanations": [
      "Certo: não é o caso — usando os pontos médios das classes (1,355; 1,455; 1,555; 1,655): a média é (2×1,355 + 6×1,455 + 8×1,555 + 4×1,655)/20 = 30,5/20 = 1,525 m, que não é inferior a 1,5 m.",
      "Errado: Usando os pontos médios das classes (1,355; 1,455; 1,555; 1,655): a média é (2×1,355 + 6×1,455 + 8×1,555 + 4×1,655)/20 = 30,5/20 = 1,525 m, que não é inferior a 1,5 m."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-103",
    "subject": "Matemática",
    "topic": "Estatística — frequência relativa",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 103) Julgue o item: Alturas de alunos de uma sala com 20 estudantes (altura em metros e frequência absoluta simples): 1,31 a 1,40: 2 alunos; 1,41 a 1,50: 6 alunos; 1,51 a 1,60: 8 alunos; 1,61 a 1,70: 4 alunos. A frequência simples relativa da categoria com altura de 1,61 a 1,70 é menor que 0,3.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "A frequência relativa é 4/20 = 0,2, menor que 0,3.",
    "optionExplanations": [
      "Certo: A frequência relativa é 4/20 = 0,2, menor que 0,3.",
      "Errado: a afirmação não se sustenta — a frequência relativa é 4/20 = 0,2, menor que 0,3."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-105",
    "subject": "Matemática",
    "topic": "Proporcionalidade inversa",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 105) Julgue o item: Em uma turma, a nota final da prova de matemática do primeiro trimestre é diretamente proporcional à quantidade de horas estudadas pelo estudante e inversamente proporcional à quantidade de faltas do estudante. Se um estudante que faltou 5 aulas no trimestre tiver tirado nota 80, então um estudante que faltou 8 aulas no trimestre terá tirado uma nota superior a 60.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Mantidas as horas estudadas, a nota é inversamente proporcional às faltas: a nova nota é 80 × 5/8 = 50, que não é superior a 60.",
    "optionExplanations": [
      "Certo: não é o caso — mantidas as horas estudadas, a nota é inversamente proporcional às faltas: a nova nota é 80 × 5/8 = 50, que não é superior a 60.",
      "Errado: Mantidas as horas estudadas, a nota é inversamente proporcional às faltas: a nova nota é 80 × 5/8 = 50, que não é superior a 60."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-106",
    "subject": "Matemática",
    "topic": "Proporcionalidade direta",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 106) Julgue o item: Em uma turma, a nota final da prova de matemática do primeiro trimestre é diretamente proporcional à quantidade de horas estudadas pelo estudante e inversamente proporcional à quantidade de faltas do estudante. Se um estudante que estudou 100 horas semanais tiver tirado nota 90, então um estudante que estudou 80 horas semanais terá tirado uma nota superior a 70.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Mantidas as faltas, a nota é diretamente proporcional às horas estudadas: a nova nota é 90 × 80/100 = 72, superior a 70.",
    "optionExplanations": [
      "Certo: Mantidas as faltas, a nota é diretamente proporcional às horas estudadas: a nova nota é 90 × 80/100 = 72, superior a 70.",
      "Errado: a afirmação não se sustenta — mantidas as faltas, a nota é diretamente proporcional às horas estudadas: a nova nota é 90 × 80/100 = 72, superior a 70."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-107",
    "subject": "Matemática",
    "topic": "Matemática financeira — juros",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 107) Julgue o item: Uma pessoa fez dois empréstimos junto a duas instituições financeiras diferentes, A e B, iguais a R$ 5.000,00 e R$ 3.000,00, respectivamente, para pagamento futuro. Se a pessoa tiver pagado às instituições financeiras A e B, respectivamente, R$ 5.400,00 e R$ 3.400,00 em uma data futura, então os juros pagos às duas instituições terão sido exatamente iguais.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Os juros pagos a A foram 5.400 − 5.000 = R$ 400,00 e os pagos a B foram 3.400 − 3.000 = R$ 400,00, exatamente iguais.",
    "optionExplanations": [
      "Certo: Os juros pagos a A foram 5.400 − 5.000 = R$ 400,00 e os pagos a B foram 3.400 − 3.000 = R$ 400,00, exatamente iguais.",
      "Errado: a afirmação não se sustenta — os juros pagos a A foram 5.400 − 5.000 = R$ 400,00 e os pagos a B foram 3.400 − 3.000 = R$ 400,00, exatamente iguais."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-108",
    "subject": "Matemática",
    "topic": "Matemática financeira — juros compostos",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 108) Julgue o item: Uma pessoa fez dois empréstimos junto a duas instituições financeiras diferentes, A e B, iguais a R$ 5.000,00 e R$ 3.000,00, respectivamente, para pagamento futuro. Se o empréstimo de R$ 3.000,00 for pago um ano depois do empréstimo, a uma taxa de juros compostos igual a 0,4% ao mês, e considerando que (1,004)^6 = 1,024, então o valor a ser pago será superior a R$ 3.200,00.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Em 12 meses, o montante é 3.000 × (1,004)^12 = 3.000 × [(1,004)^6]^2 = 3.000 × 1,024^2 ≈ 3.000 × 1,0486 ≈ R$ 3.145,73, que não é superior a R$ 3.200,00.",
    "optionExplanations": [
      "Certo: não é o caso — em 12 meses, o montante é 3.000 × (1,004)^12 = 3.000 × [(1,004)^6]^2 = 3.000 × 1,024^2 ≈ 3.000 × 1,0486 ≈ R$ 3.145,73, que não é superior a R$ 3.200,00.",
      "Errado: Em 12 meses, o montante é 3.000 × (1,004)^12 = 3.000 × [(1,004)^6]^2 = 3.000 × 1,024^2 ≈ 3.000 × 1,0486 ≈ R$ 3.145,73, que não é superior a R$ 3.200,00."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-109",
    "subject": "Matemática",
    "topic": "Matemática financeira — juros simples",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 109) Julgue o item: Uma pessoa fez dois empréstimos junto a duas instituições financeiras diferentes, A e B, iguais a R$ 5.000,00 e R$ 3.000,00, respectivamente, para pagamento futuro. Caso o empréstimo de R$ 5.000,00 tiver sido pago um ano depois do empréstimo a uma taxa de juros simples igual a 0,4% ao mês, então o valor a ser pago será inferior a R$ 5.250,00.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "A juros simples, o montante em 12 meses é 5.000 × (1 + 0,004 × 12) = 5.000 × 1,048 = R$ 5.240,00, inferior a R$ 5.250,00.",
    "optionExplanations": [
      "Certo: A juros simples, o montante em 12 meses é 5.000 × (1 + 0,004 × 12) = 5.000 × 1,048 = R$ 5.240,00, inferior a R$ 5.250,00.",
      "Errado: a afirmação não se sustenta — a juros simples, o montante em 12 meses é 5.000 × (1 + 0,004 × 12) = 5.000 × 1,048 = R$ 5.240,00, inferior a R$ 5.250,00."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-110",
    "subject": "Matemática",
    "topic": "Matemática financeira — desconto comercial simples",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 110) Julgue o item: Considerando que uma nota promissória tenha valor nominal igual a R$ 4.200,00. Caso a nota citada seja paga 4 meses antes do vencimento, sendo efetuado sobre a mesma um desconto comercial simples igual a 10% ao mês, então o valor a ser pago será maior que R$ 2.800,00.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "No desconto comercial simples, o valor pago é 4.200 × (1 − 0,10 × 4) = 4.200 × 0,60 = R$ 2.520,00, que não é maior que R$ 2.800,00.",
    "optionExplanations": [
      "Certo: não é o caso — no desconto comercial simples, o valor pago é 4.200 × (1 − 0,10 × 4) = 4.200 × 0,60 = R$ 2.520,00, que não é maior que R$ 2.800,00.",
      "Errado: No desconto comercial simples, o valor pago é 4.200 × (1 − 0,10 × 4) = 4.200 × 0,60 = R$ 2.520,00, que não é maior que R$ 2.800,00."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-111",
    "subject": "Matemática",
    "topic": "Matemática financeira — desconto racional simples",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 111) Julgue o item: Considerando que uma nota promissória tenha valor nominal igual a R$ 4.200,00. Se a referida nota for paga 4 meses antes do vencimento, sendo efetuado nesta um desconto racional simples igual a 10% ao mês, então o valor a ser pago será menor que R$ 2.800,00.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "No desconto racional simples, o valor pago é 4.200/(1 + 0,10 × 4) = 4.200/1,4 = R$ 3.000,00, que não é menor que R$ 2.800,00.",
    "optionExplanations": [
      "Certo: não é o caso — no desconto racional simples, o valor pago é 4.200/(1 + 0,10 × 4) = 4.200/1,4 = R$ 3.000,00, que não é menor que R$ 2.800,00.",
      "Errado: No desconto racional simples, o valor pago é 4.200/(1 + 0,10 × 4) = 4.200/1,4 = R$ 3.000,00, que não é menor que R$ 2.800,00."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-112",
    "subject": "Matemática",
    "topic": "Porcentagem",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 112) Julgue o item: Um questionário aplicado em determinada escola revelou que 20% dos estudantes gostam de matemática. A mesma pesquisa mostrou que 32 é o número que corresponde a 5% da quantidade de estudantes que não gostam de matemática. Relativo a porcentagem: a quantidade total de estudantes na referida escola é superior a 500 estudantes.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Se 32 corresponde a 5% dos que não gostam de matemática, estes são 32/0,05 = 640 estudantes, que representam 80% do total; logo, o total é 640/0,80 = 800 estudantes, superior a 500.",
    "optionExplanations": [
      "Certo: Se 32 corresponde a 5% dos que não gostam de matemática, estes são 32/0,05 = 640 estudantes, que representam 80% do total; logo, o total é 640/0,80 = 800 estudantes, superior a 500.",
      "Errado: a afirmação não se sustenta — se 32 corresponde a 5% dos que não gostam de matemática, estes são 32/0,05 = 640 estudantes, que representam 80% do total; logo, o total é 640/0,80 = 800 estudantes, superior a 500."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-113",
    "subject": "Matemática",
    "topic": "Probabilidade — eventos independentes com reposição",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 113) Julgue o item: Em uma sala de aula há 30 estudantes: 20 moram na zona urbana e os outros 10 moram na zona rural. Considere-se que o professor dessa sala tenha escolhido um estudante, aleatoriamente, para responder uma pergunta no quadro e que, após responder a pergunta, o estudante tenha voltado ao seu assento. Se o professor repetir este processo mais uma vez, a probabilidade de que o primeiro estudante seja escolhido nas duas vezes será igual a 1/900.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Como o estudante volta ao assento, as escolhas são independentes: a probabilidade de um estudante específico ser escolhido nas duas vezes é (1/30) × (1/30) = 1/900.",
    "optionExplanations": [
      "Certo: Como o estudante volta ao assento, as escolhas são independentes: a probabilidade de um estudante específico ser escolhido nas duas vezes é (1/30) × (1/30) = 1/900.",
      "Errado: a afirmação não se sustenta — como o estudante volta ao assento, as escolhas são independentes: a probabilidade de um estudante específico ser escolhido nas duas vezes é (1/30) × (1/30) = 1/900."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-114",
    "subject": "Matemática",
    "topic": "Probabilidade — união de eventos",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 114) Julgue o item: Em uma sala de aula há 30 estudantes: 20 moram na zona urbana e os outros 10 moram na zona rural. Caso, em um conjunto com 30 estudantes, 12 estudantes gostem de matemática, 15 estudantes gostem de geografia e 7 estudantes gostem de matemática e geografia, então a probabilidade de um estudante selecionado ao acaso gostar de matemática ou de geografia será igual a 2/3.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Pelo princípio da inclusão-exclusão, gostam de matemática ou de geografia 12 + 15 − 7 = 20 estudantes; a probabilidade é 20/30 = 2/3.",
    "optionExplanations": [
      "Certo: Pelo princípio da inclusão-exclusão, gostam de matemática ou de geografia 12 + 15 − 7 = 20 estudantes; a probabilidade é 20/30 = 2/3.",
      "Errado: a afirmação não se sustenta — pelo princípio da inclusão-exclusão, gostam de matemática ou de geografia 12 + 15 − 7 = 20 estudantes; a probabilidade é 20/30 = 2/3."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-115",
    "subject": "Matemática",
    "topic": "Probabilidade — combinações",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 115) Julgue o item: Em uma sala de aula há 30 estudantes: 20 moram na zona urbana e os outros 10 moram na zona rural. Se dois estudantes forem aleatoriamente escolhidos nessa turma, então a probabilidade dos dois estudantes serem da zona urbana é menor que 1/2.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "A probabilidade é C(20,2)/C(30,2) = 190/435 = 38/87 ≈ 0,44, menor que 1/2.",
    "optionExplanations": [
      "Certo: A probabilidade é C(20,2)/C(30,2) = 190/435 = 38/87 ≈ 0,44, menor que 1/2.",
      "Errado: a afirmação não se sustenta — a probabilidade é C(20,2)/C(30,2) = 190/435 = 38/87 ≈ 0,44, menor que 1/2."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-116",
    "subject": "Matemática",
    "topic": "Probabilidade — evento complementar",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Difícil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 116) Julgue o item: Em uma sala de aula há 30 estudantes: 20 moram na zona urbana e os outros 10 moram na zona rural. Se dois estudantes forem aleatoriamente escolhidos nessa turma, então a probabilidade de pelo menos um deles ser da zona rural é inferior a 5/9.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "A probabilidade de nenhum ser da zona rural (ambos da zona urbana) é 38/87; logo, a de pelo menos um ser da zona rural é 1 − 38/87 = 49/87 ≈ 0,563, que é superior a 5/9 ≈ 0,556, e não inferior.",
    "optionExplanations": [
      "Certo: não é o caso — a probabilidade de nenhum ser da zona rural (ambos da zona urbana) é 38/87; logo, a de pelo menos um ser da zona rural é 1 − 38/87 = 49/87 ≈ 0,563, que é superior a 5/9 ≈ 0,556, e não inferior.",
      "Errado: A probabilidade de nenhum ser da zona rural (ambos da zona urbana) é 38/87; logo, a de pelo menos um ser da zona rural é 1 − 38/87 = 49/87 ≈ 0,563, que é superior a 5/9 ≈ 0,556, e não inferior."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-117",
    "subject": "Matemática",
    "topic": "História da matemática — números complexos",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 117) Julgue o item: O chamado último teorema de Fermat afirma que, dado um número natural n ≥ 3, então não existem números inteiros positivos x, y e z soluções da equação x^n + y^n = z^n. A partir dessas informações: os números complexos surgiram como solução para equações do segundo grau e durante muito tempo acreditou-se que eles fossem inúteis, até que foram utilizados, por exemplo, como ferramentas na engenharia, em estudos de circuitos elétricos de correntes alternadas.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Historicamente, os números complexos foram introduzidos no estudo de equações (com raízes quadradas de números negativos), foram por muito tempo vistos como sem utilidade prática e depois se tornaram ferramenta essencial, por exemplo, na análise de circuitos elétricos de corrente alternada.",
    "optionExplanations": [
      "Certo: Historicamente, os números complexos foram introduzidos no estudo de equações (com raízes quadradas de números negativos), foram por muito tempo vistos como sem utilidade prática e depois se tornaram ferramenta essencial, por exemplo, na análise de circuitos elétricos de corrente alternada.",
      "Errado: a afirmação não se sustenta — historicamente, os números complexos foram introduzidos no estudo de equações (com raízes quadradas de números negativos), foram por muito tempo vistos como sem utilidade prática e depois se tornaram ferramenta essencial, por exemplo, na análise de circuitos elétricos de corrente alternada."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-118",
    "subject": "Matemática",
    "topic": "Tecnologias da informação e comunicação no ensino",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 118) Julgue o item: A respeito do uso de tecnologias da informação e comunicação (TIC): as TIC facilitam o acesso a materiais de consulta por parte dos estudantes, por isso, o uso desse tipo de tecnologia no processo de avaliação deve ser desencorajado.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "Embora as TIC facilitem o acesso a materiais de consulta, isso não implica desencorajar seu uso na avaliação; ao contrário, elas podem ser incorporadas a processos avaliativos planejados para esse contexto.",
    "optionExplanations": [
      "Certo: não é o caso — embora as TIC facilitem o acesso a materiais de consulta, isso não implica desencorajar seu uso na avaliação; ao contrário, elas podem ser incorporadas a processos avaliativos planejados para esse contexto.",
      "Errado: Embora as TIC facilitem o acesso a materiais de consulta, isso não implica desencorajar seu uso na avaliação; ao contrário, elas podem ser incorporadas a processos avaliativos planejados para esse contexto."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-119",
    "subject": "Matemática",
    "topic": "Modelagem matemática",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 119) Julgue o item: No que se refere a letramento matemático e modelagem matemática: modelagem matemática é a criação e o desenvolvimento de uma explicação padrão, por meio de uma expressão ou equação, para se explicar e compreender situações-problema do mundo real.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 0,
    "explanation": "Modelar matematicamente é construir uma representação — em geral uma expressão ou equação — que explica e ajuda a compreender uma situação-problema do mundo real.",
    "optionExplanations": [
      "Certo: Modelar matematicamente é construir uma representação — em geral uma expressão ou equação — que explica e ajuda a compreender uma situação-problema do mundo real.",
      "Errado: a afirmação não se sustenta — modelar matematicamente é construir uma representação — em geral uma expressão ou equação — que explica e ajuda a compreender uma situação-problema do mundo real."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sme-recife-prof2-matematica-2023-120",
    "subject": "Matemática",
    "topic": "Letramento matemático",
    "banca": "Cebraspe",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(SME Recife 2023 — Professor II — Matemática, item 120) Julgue o item: No que se refere a letramento matemático e modelagem matemática: o principal objetivo do letramento matemático é estabelecer a socialização e o trabalho em grupo, pois, na coletividade, o estudante tem acesso a diferentes contextos.",
    "options": [
      "Certo",
      "Errado"
    ],
    "answer": 1,
    "explanation": "O letramento matemático tem como objetivo principal capacitar o estudante a formular, empregar e interpretar a matemática em diferentes contextos; a socialização e o trabalho em grupo podem favorecê-lo, mas não são seu objetivo principal.",
    "optionExplanations": [
      "Certo: não é o caso — o letramento matemático tem como objetivo principal capacitar o estudante a formular, empregar e interpretar a matemática em diferentes contextos; a socialização e o trabalho em grupo podem favorecê-lo, mas não são seu objetivo principal.",
      "Errado: O letramento matemático tem como objetivo principal capacitar o estudante a formular, empregar e interpretar a matemática em diferentes contextos; a socialização e o trabalho em grupo podem favorecê-lo, mas não são seu objetivo principal."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação do Município do Recife (SEDUC/SME Recife — PE)",
    "cargo": "Professor II — Disciplina: Matemática (Ensino Fundamental — Anos Finais)",
    "source": "Prova oficial SEDUC/Recife — Cebraspe (Edital nº 1 – SEDUC/Recife, de 27/03/2023, aplicada em 11/06/2023; Conhecimentos Específicos, Cargo 9: Professor II — Matemática, itens 51–120; gabarito oficial definitivo)",
    "sourceUrl": "https://cdn.cebraspe.org.br/concursos/SEDUC_RECIFE_23_PROFESSOR/arquivos/829_SEDUC_RECIFE_23_009_01.PDF",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  }
];
  window.GameGuessAcademyBankSmeRecifeProf2Matematica2023 = { questions };
  const v5 = window.GameGuessAcademyContentV5;
  if (v5 && Array.isArray(v5.questions)) v5.questions.push(...questions);
})();
