(() => {
  'use strict';
  // Banco COMPESA-PE 2018 — FGV, concurso público da Companhia
  // Pernambucana de Saneamento (PE), cargo Assistente de Saneamento
  // e Gestão — Técnico Operacional (Habilitação em Mecânica)
  // (nível médio técnico), prova Tipo 1 – Branca aplicada em
  // 22/07/2018, 60 questões de múltipla escolha (A-E): 40 de
  // conhecimentos básicos comuns aos cargos de nível médio/técnico
  // e 20 Conhecimentos Específicos de Mecânica (41–60).
  // GABARITO: DEFINITIVO oficial da FGV (provas de 22/07/2018),
  // cargo Técnico Operacional (Habilitação em Mecânica), Tipo 1,
  // conferido questão a questão contra o caderno; questão 59
  // anulada.
  // O núcleo comum 1–40 é idêntico ao já importado em
  // compesa2018-tecnico-contabilidade e NÃO foi duplicado: este
  // lote traz só questões específicas. Excluídas a anulada 59, as
  // dependentes de figura 41, 48, 49 e 50, e a 51, cujo gabarito
  // (1,5 HP) contraria o cálculo de potência com rendimento de
  // 67% e folga de 50% (cerca de 3,0 HP).
  // Entraram 14 questões, com a numeração original nos ids.
  // Caderno (arquivo público):
  // https://arquivos.qconcursos.com/prova/arquivo_prova/58418/fgv-2018-compesa-assistente-de-saneamento-e-gestao-tecnico-operacional-habilitacao-em-mecanica-prova.pdf
  // Explicações próprias do Game Guess.
  const questions =   [
    {
      "id": "compesa2018-tecnico-operacional-mecanica-042",
      "subject": "Mecânica",
      "topic": "Motores de combustão interna — ciclo Otto",
      "banca": "FGV",
      "level": "Médio técnico",
      "curso": "Mecânica",
      "difficulty": "Fácil",
      "question": "(COMPESA-PE 2018 — Assistente de Saneamento e Gestão / Técnico Operacional (Habilitação em Mecânica), FGV, questão 42) Nos motores de combustão interna de quatro tempos mecânicos à gasolina, o único tempo que produz energia mecânica é o tempo relacionado à",
      "options": [
        "admissão.",
        "pressurização.",
        "compressão.",
        "combustão.",
        "escape."
      ],
      "answer": 3,
      "explanation": "Só na combustão/expansão os gases empurram o pistão e geram trabalho mecânico. Admissão apenas enche o cilindro, compressão consome trabalho do virabrequim, escape expulsa os gases e pressurização nem é um dos quatro tempos do ciclo.",
      "ano": 2018,
      "orgao": "COMPESA — Companhia Pernambucana de Saneamento (PE)",
      "cargo": "Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica)",
      "source": "Prova oficial COMPESA-PE 2018, Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica) (nível médio técnico), FGV, Tipo 1 – Branca, aplicada em 22/07/2018, 60 questões (40 de conhecimentos básicos comuns aos cargos de nível médio/técnico e 20 de Conhecimentos Específicos de Mecânica); gabarito DEFINITIVO oficial da FGV para o cargo/Tipo 1 (questão 59 anulada). Importadas apenas questões específicas (42, 43, 44, 45, 46, 47, 52, 53, 54, 55, 56, 57, 58 e 60): o núcleo comum 1–40 é idêntico ao já importado em compesa2018-tecnico-contabilidade e não foi duplicado. Excluídas a anulada 59, as dependentes de figura 41, 48, 49 e 50, e a 51, cujo gabarito (1,5 HP) contraria o cálculo de potência com rendimento de 67% e folga de 50% (cerca de 3,0 HP); entraram 14",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/58418/fgv-2018-compesa-assistente-de-saneamento-e-gestao-tecnico-operacional-habilitacao-em-mecanica-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "compesa2018-tecnico-operacional-mecanica-043",
      "subject": "Mecânica",
      "topic": "Motores Diesel — ciclo de quatro tempos",
      "banca": "FGV",
      "level": "Médio técnico",
      "curso": "Mecânica",
      "difficulty": "Médio",
      "question": "(COMPESA-PE 2018 — Assistente de Saneamento e Gestão / Técnico Operacional (Habilitação em Mecânica), FGV, questão 43) Sobre os motores do ciclo Diesel de quatro tempos, analise as afirmativas a seguir. I. O motor aspira e comprime apenas ar. II. Esse tipo de motor tem baixas taxas de compressão. III. Um motor do ciclo Diesel poderia também funcionar utilizando etanol. Está correto o que se afirma em",
      "options": [
        "I, somente.",
        "II, somente.",
        "III, somente.",
        "I e II, somente.",
        "I e III, somente."
      ],
      "answer": 0,
      "explanation": "No Diesel, aspira-se e comprime-se só ar, e o combustível é injetado no fim da compressão (I certa). A taxa de compressão é alta, não baixa (II errada), e o motor Diesel comum não funciona com etanol, cuja ignição por compressão é inviável nesse ciclo (III errada).",
      "ano": 2018,
      "orgao": "COMPESA — Companhia Pernambucana de Saneamento (PE)",
      "cargo": "Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica)",
      "source": "Prova oficial COMPESA-PE 2018, Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica) (nível médio técnico), FGV, Tipo 1 – Branca, aplicada em 22/07/2018, 60 questões (40 de conhecimentos básicos comuns aos cargos de nível médio/técnico e 20 de Conhecimentos Específicos de Mecânica); gabarito DEFINITIVO oficial da FGV para o cargo/Tipo 1 (questão 59 anulada). Importadas apenas questões específicas (42, 43, 44, 45, 46, 47, 52, 53, 54, 55, 56, 57, 58 e 60): o núcleo comum 1–40 é idêntico ao já importado em compesa2018-tecnico-contabilidade e não foi duplicado. Excluídas a anulada 59, as dependentes de figura 41, 48, 49 e 50, e a 51, cujo gabarito (1,5 HP) contraria o cálculo de potência com rendimento de 67% e folga de 50% (cerca de 3,0 HP); entraram 14",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/58418/fgv-2018-compesa-assistente-de-saneamento-e-gestao-tecnico-operacional-habilitacao-em-mecanica-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "compesa2018-tecnico-operacional-mecanica-044",
      "subject": "Mecânica",
      "topic": "Grupo motor-gerador — proteção e controle",
      "banca": "FGV",
      "level": "Médio técnico",
      "curso": "Mecânica",
      "difficulty": "Médio",
      "question": "(COMPESA-PE 2018 — Assistente de Saneamento e Gestão / Técnico Operacional (Habilitação em Mecânica), FGV, questão 44) Em um Grupo Motor Gerador (GMG), os componentes de supervisão e controle são responsáveis por mantê-lo funcionando automaticamente, sem a intervenção humana, garantindo, dessa forma, que uma deficiência no funcionamento do sistema não provoque avarias no motor. Em um GMG, o sistema de proteção, que impede acionar o motor de partida com o motor funcionando, é o",
      "options": [
        "sensor de sobrevelocidade.",
        "relé taquimétrico.",
        "sensor de frequência.",
        "sensor de tensão na rede.",
        "pressostato do óleo lubrificante."
      ],
      "answer": 1,
      "explanation": "O relé taquimétrico detecta a rotação do motor já em funcionamento e bloqueia nova atuação do motor de partida, evitando dano ao pinhão e à cremalheira. Sobrevelocidade, frequência e tensão protegem contra outras falhas, e o pressostato monitora a pressão do óleo.",
      "ano": 2018,
      "orgao": "COMPESA — Companhia Pernambucana de Saneamento (PE)",
      "cargo": "Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica)",
      "source": "Prova oficial COMPESA-PE 2018, Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica) (nível médio técnico), FGV, Tipo 1 – Branca, aplicada em 22/07/2018, 60 questões (40 de conhecimentos básicos comuns aos cargos de nível médio/técnico e 20 de Conhecimentos Específicos de Mecânica); gabarito DEFINITIVO oficial da FGV para o cargo/Tipo 1 (questão 59 anulada). Importadas apenas questões específicas (42, 43, 44, 45, 46, 47, 52, 53, 54, 55, 56, 57, 58 e 60): o núcleo comum 1–40 é idêntico ao já importado em compesa2018-tecnico-contabilidade e não foi duplicado. Excluídas a anulada 59, as dependentes de figura 41, 48, 49 e 50, e a 51, cujo gabarito (1,5 HP) contraria o cálculo de potência com rendimento de 67% e folga de 50% (cerca de 3,0 HP); entraram 14",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/58418/fgv-2018-compesa-assistente-de-saneamento-e-gestao-tecnico-operacional-habilitacao-em-mecanica-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "compesa2018-tecnico-operacional-mecanica-045",
      "subject": "Eletrotécnica",
      "topic": "Motor de indução — escorregamento",
      "banca": "FGV",
      "level": "Médio técnico",
      "curso": "Mecânica",
      "difficulty": "Médio",
      "question": "(COMPESA-PE 2018 — Assistente de Saneamento e Gestão / Técnico Operacional (Habilitação em Mecânica), FGV, questão 45) Um motor de indução de 12 polos e frequência de 60 Hz opera a uma velocidade síncrona (medida) de 540 rpm. O escorregamento desse motor vale",
      "options": [
        "5 %.",
        "10 %.",
        "20 %.",
        "40 %.",
        "50 %."
      ],
      "answer": 1,
      "explanation": "A velocidade síncrona é ns = 120·f/p = 120·60/12 = 600 rpm. O escorregamento é (600 − 540)/600 = 0,10, ou seja, 10%. Os demais percentuais não resultam dessa relação.",
      "ano": 2018,
      "orgao": "COMPESA — Companhia Pernambucana de Saneamento (PE)",
      "cargo": "Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica)",
      "source": "Prova oficial COMPESA-PE 2018, Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica) (nível médio técnico), FGV, Tipo 1 – Branca, aplicada em 22/07/2018, 60 questões (40 de conhecimentos básicos comuns aos cargos de nível médio/técnico e 20 de Conhecimentos Específicos de Mecânica); gabarito DEFINITIVO oficial da FGV para o cargo/Tipo 1 (questão 59 anulada). Importadas apenas questões específicas (42, 43, 44, 45, 46, 47, 52, 53, 54, 55, 56, 57, 58 e 60): o núcleo comum 1–40 é idêntico ao já importado em compesa2018-tecnico-contabilidade e não foi duplicado. Excluídas a anulada 59, as dependentes de figura 41, 48, 49 e 50, e a 51, cujo gabarito (1,5 HP) contraria o cálculo de potência com rendimento de 67% e folga de 50% (cerca de 3,0 HP); entraram 14",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/58418/fgv-2018-compesa-assistente-de-saneamento-e-gestao-tecnico-operacional-habilitacao-em-mecanica-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "compesa2018-tecnico-operacional-mecanica-046",
      "subject": "Eletrotécnica",
      "topic": "Fator de potência",
      "banca": "FGV",
      "level": "Médio técnico",
      "curso": "Mecânica",
      "difficulty": "Médio",
      "question": "(COMPESA-PE 2018 — Assistente de Saneamento e Gestão / Técnico Operacional (Habilitação em Mecânica), FGV, questão 46) Em uma instalação elétrica industrial, busca-se maximizar o fator de potência para uma melhor eficiência dessa instalação. As opções a seguir apresentam fatores associados à redução do fator de potência à exceção de uma. Assinale-a.",
      "options": [
        "Presença de fornos a arco na instalação.",
        "Presença de fornos de indução eletromagnética na instalação",
        "Uso de motores superdimensionados para as máquinas a eles acoplados.",
        "Operação de transformadores em carga leve.",
        "Uso de capacitores em paralelo com as cargas indutivas."
      ],
      "answer": 4,
      "explanation": "Capacitores em paralelo fornecem potência reativa capacitiva e corrigem (elevam) o fator de potência. Fornos a arco e de indução, motores superdimensionados e transformadores em carga leve consomem reativo indutivo e reduzem o fator de potência.",
      "ano": 2018,
      "orgao": "COMPESA — Companhia Pernambucana de Saneamento (PE)",
      "cargo": "Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica)",
      "source": "Prova oficial COMPESA-PE 2018, Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica) (nível médio técnico), FGV, Tipo 1 – Branca, aplicada em 22/07/2018, 60 questões (40 de conhecimentos básicos comuns aos cargos de nível médio/técnico e 20 de Conhecimentos Específicos de Mecânica); gabarito DEFINITIVO oficial da FGV para o cargo/Tipo 1 (questão 59 anulada). Importadas apenas questões específicas (42, 43, 44, 45, 46, 47, 52, 53, 54, 55, 56, 57, 58 e 60): o núcleo comum 1–40 é idêntico ao já importado em compesa2018-tecnico-contabilidade e não foi duplicado. Excluídas a anulada 59, as dependentes de figura 41, 48, 49 e 50, e a 51, cujo gabarito (1,5 HP) contraria o cálculo de potência com rendimento de 67% e folga de 50% (cerca de 3,0 HP); entraram 14",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/58418/fgv-2018-compesa-assistente-de-saneamento-e-gestao-tecnico-operacional-habilitacao-em-mecanica-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "compesa2018-tecnico-operacional-mecanica-047",
      "subject": "Hidráulica",
      "topic": "Escoamento em canal — equação de Bernoulli",
      "banca": "FGV",
      "level": "Médio técnico",
      "curso": "Mecânica",
      "difficulty": "Difícil",
      "question": "(COMPESA-PE 2018 — Assistente de Saneamento e Gestão / Técnico Operacional (Habilitação em Mecânica), FGV, questão 47) A água escoa em um canal de profundidade de 1,0 m a uma velocidade de 1,0 m/s até um ponto em que, devido a uma queda, a velocidade se eleva para 10,0 m/s e o canal passa a uma profundidade de 0,5 m. Considerando a aceleração da gravidade e o peso específico da água iguais a, respectivamente, 10,0 m/s² e 1000 kgf/m³, a diferença de cota entre os leitos das duas partes do canal vale",
      "options": [
        "3,95 m.",
        "4,15 m.",
        "4,45 m.",
        "5,15 m.",
        "5,45 m."
      ],
      "answer": 2,
      "explanation": "Por Bernoulli entre as superfícies: z1 + 1,0 + 1²/(2·10) = z2 + 0,5 + 10²/(2·10), ou seja, z1 + 1,05 = z2 + 5,50. Logo, z1 − z2 = 4,45 m. Os demais valores erram a soma das profundidades com as cargas cinéticas.",
      "ano": 2018,
      "orgao": "COMPESA — Companhia Pernambucana de Saneamento (PE)",
      "cargo": "Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica)",
      "source": "Prova oficial COMPESA-PE 2018, Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica) (nível médio técnico), FGV, Tipo 1 – Branca, aplicada em 22/07/2018, 60 questões (40 de conhecimentos básicos comuns aos cargos de nível médio/técnico e 20 de Conhecimentos Específicos de Mecânica); gabarito DEFINITIVO oficial da FGV para o cargo/Tipo 1 (questão 59 anulada). Importadas apenas questões específicas (42, 43, 44, 45, 46, 47, 52, 53, 54, 55, 56, 57, 58 e 60): o núcleo comum 1–40 é idêntico ao já importado em compesa2018-tecnico-contabilidade e não foi duplicado. Excluídas a anulada 59, as dependentes de figura 41, 48, 49 e 50, e a 51, cujo gabarito (1,5 HP) contraria o cálculo de potência com rendimento de 67% e folga de 50% (cerca de 3,0 HP); entraram 14",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/58418/fgv-2018-compesa-assistente-de-saneamento-e-gestao-tecnico-operacional-habilitacao-em-mecanica-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "compesa2018-tecnico-operacional-mecanica-052",
      "subject": "Hidráulica",
      "topic": "Bombas em série — leis de afinidade",
      "banca": "FGV",
      "level": "Médio técnico",
      "curso": "Mecânica",
      "difficulty": "Médio",
      "question": "(COMPESA-PE 2018 — Assistente de Saneamento e Gestão / Técnico Operacional (Habilitação em Mecânica), FGV, questão 52) Duas bombas iguais estão ligadas em série, operam com velocidade de 2000 rpm e tem altura manométrica de 40 m. Após um certo tempo de operação, a velocidade das bombas é diminuída para 1600 rpm. A altura manométrica total desse conjunto de bombas na nova condição passa a ser de",
      "options": [
        "25,6 m.",
        "32,0 m.",
        "51,2 m.",
        "64,0 m.",
        "80,0 m."
      ],
      "answer": 2,
      "explanation": "Em série, as alturas se somam: 40 + 40 = 80 m a 2000 rpm. Pela lei de afinidade, a altura varia com o quadrado da rotação: 80·(1600/2000)² = 80·0,64 = 51,2 m. Usar variação linear daria 64 m, e 25,6 m seria a altura de uma só bomba.",
      "ano": 2018,
      "orgao": "COMPESA — Companhia Pernambucana de Saneamento (PE)",
      "cargo": "Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica)",
      "source": "Prova oficial COMPESA-PE 2018, Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica) (nível médio técnico), FGV, Tipo 1 – Branca, aplicada em 22/07/2018, 60 questões (40 de conhecimentos básicos comuns aos cargos de nível médio/técnico e 20 de Conhecimentos Específicos de Mecânica); gabarito DEFINITIVO oficial da FGV para o cargo/Tipo 1 (questão 59 anulada). Importadas apenas questões específicas (42, 43, 44, 45, 46, 47, 52, 53, 54, 55, 56, 57, 58 e 60): o núcleo comum 1–40 é idêntico ao já importado em compesa2018-tecnico-contabilidade e não foi duplicado. Excluídas a anulada 59, as dependentes de figura 41, 48, 49 e 50, e a 51, cujo gabarito (1,5 HP) contraria o cálculo de potência com rendimento de 67% e folga de 50% (cerca de 3,0 HP); entraram 14",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/58418/fgv-2018-compesa-assistente-de-saneamento-e-gestao-tecnico-operacional-habilitacao-em-mecanica-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "compesa2018-tecnico-operacional-mecanica-053",
      "subject": "Hidráulica",
      "topic": "Cavitação — prevenção",
      "banca": "FGV",
      "level": "Médio técnico",
      "curso": "Mecânica",
      "difficulty": "Médio",
      "question": "(COMPESA-PE 2018 — Assistente de Saneamento e Gestão / Técnico Operacional (Habilitação em Mecânica), FGV, questão 53) Há diversas possíveis soluções para a prevenção do fenômeno de cavitação em instalações hidráulicas. Assinale a opção que apresenta uma dessas soluções.",
      "options": [
        "Diminuição do nível de líquido do tanque de sucção.",
        "Diminuição do diâmetro da tubulação.",
        "Resfriamento do líquido em transporte para aumentar sua viscosidade.",
        "Redução do número de cotovelos e filtros.",
        "Aumentar a altura da bomba."
      ],
      "answer": 3,
      "explanation": "Reduzir cotovelos e filtros diminui a perda de carga na sucção, eleva a pressão na entrada da bomba e afasta a cavitação. Baixar o nível do tanque, estreitar a tubulação ou elevar a bomba reduzem a pressão de sucção e agravam o fenômeno; resfriar para aumentar a viscosidade também piora as perdas.",
      "ano": 2018,
      "orgao": "COMPESA — Companhia Pernambucana de Saneamento (PE)",
      "cargo": "Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica)",
      "source": "Prova oficial COMPESA-PE 2018, Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica) (nível médio técnico), FGV, Tipo 1 – Branca, aplicada em 22/07/2018, 60 questões (40 de conhecimentos básicos comuns aos cargos de nível médio/técnico e 20 de Conhecimentos Específicos de Mecânica); gabarito DEFINITIVO oficial da FGV para o cargo/Tipo 1 (questão 59 anulada). Importadas apenas questões específicas (42, 43, 44, 45, 46, 47, 52, 53, 54, 55, 56, 57, 58 e 60): o núcleo comum 1–40 é idêntico ao já importado em compesa2018-tecnico-contabilidade e não foi duplicado. Excluídas a anulada 59, as dependentes de figura 41, 48, 49 e 50, e a 51, cujo gabarito (1,5 HP) contraria o cálculo de potência com rendimento de 67% e folga de 50% (cerca de 3,0 HP); entraram 14",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/58418/fgv-2018-compesa-assistente-de-saneamento-e-gestao-tecnico-operacional-habilitacao-em-mecanica-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "compesa2018-tecnico-operacional-mecanica-054",
      "subject": "Hidráulica",
      "topic": "Escorvamento de bombas",
      "banca": "FGV",
      "level": "Médio técnico",
      "curso": "Mecânica",
      "difficulty": "Médio",
      "question": "(COMPESA-PE 2018 — Assistente de Saneamento e Gestão / Técnico Operacional (Habilitação em Mecânica), FGV, questão 54) Sobre o processo de escorvamento de bombas, analise as afirmativas a seguir: I. As bombas submersas podem ser escorvadas automaticamente ao se abrir a torneira de expurgo superior, deixando escapar o ar. II. A escorva por ejetor pode ser aplicada em bombas submersas. III. Na escorva por válvula-de-pé, essa válvula deve ser posicionada no ponto mais baixo do tubo de descarga da bomba. Está correto o que se afirma em",
      "options": [
        "I, somente.",
        "II, somente.",
        "III, somente.",
        "I e II, somente.",
        "I e III, somente."
      ],
      "answer": 0,
      "explanation": "A bomba submersa, já afogada, escorva ao abrir o expurgo superior e liberar o ar (I certa). O ejetor é recurso para bombas não afogadas, não para submersas (II errada), e a válvula de pé fica no extremo inferior do tubo de sucção, não do de descarga (III errada).",
      "ano": 2018,
      "orgao": "COMPESA — Companhia Pernambucana de Saneamento (PE)",
      "cargo": "Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica)",
      "source": "Prova oficial COMPESA-PE 2018, Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica) (nível médio técnico), FGV, Tipo 1 – Branca, aplicada em 22/07/2018, 60 questões (40 de conhecimentos básicos comuns aos cargos de nível médio/técnico e 20 de Conhecimentos Específicos de Mecânica); gabarito DEFINITIVO oficial da FGV para o cargo/Tipo 1 (questão 59 anulada). Importadas apenas questões específicas (42, 43, 44, 45, 46, 47, 52, 53, 54, 55, 56, 57, 58 e 60): o núcleo comum 1–40 é idêntico ao já importado em compesa2018-tecnico-contabilidade e não foi duplicado. Excluídas a anulada 59, as dependentes de figura 41, 48, 49 e 50, e a 51, cujo gabarito (1,5 HP) contraria o cálculo de potência com rendimento de 67% e folga de 50% (cerca de 3,0 HP); entraram 14",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/58418/fgv-2018-compesa-assistente-de-saneamento-e-gestao-tecnico-operacional-habilitacao-em-mecanica-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "compesa2018-tecnico-operacional-mecanica-055",
      "subject": "Hidráulica",
      "topic": "Golpe de aríete",
      "banca": "FGV",
      "level": "Médio técnico",
      "curso": "Mecânica",
      "difficulty": "Médio",
      "question": "(COMPESA-PE 2018 — Assistente de Saneamento e Gestão / Técnico Operacional (Habilitação em Mecânica), FGV, questão 55) O golpe de aríete é um fenômeno transiente em instalações hidráulicas que pode danificar os componentes dessas instalações. Assinale a opção que apresenta uma medida capaz de minimizar a ocorrência desse fenômeno.",
      "options": [
        "Fechamento rápido de válvulas e registros.",
        "Uso de válvulas de Blondelet.",
        "Redução da espessura das paredes das canalizações.",
        "Remoção dos tubos piezométricos ao longo da tubulação.",
        "Remoção de válvulas de retenção."
      ],
      "answer": 1,
      "explanation": "As válvulas de Blondelet (de alívio) abrem diante da sobrepressão e dissipam a onda do golpe de aríete. Fechar válvulas rapidamente é justamente a causa típica do fenômeno, e reduzir parede, remover piezômetros ou válvulas de retenção não protege a instalação.",
      "ano": 2018,
      "orgao": "COMPESA — Companhia Pernambucana de Saneamento (PE)",
      "cargo": "Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica)",
      "source": "Prova oficial COMPESA-PE 2018, Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica) (nível médio técnico), FGV, Tipo 1 – Branca, aplicada em 22/07/2018, 60 questões (40 de conhecimentos básicos comuns aos cargos de nível médio/técnico e 20 de Conhecimentos Específicos de Mecânica); gabarito DEFINITIVO oficial da FGV para o cargo/Tipo 1 (questão 59 anulada). Importadas apenas questões específicas (42, 43, 44, 45, 46, 47, 52, 53, 54, 55, 56, 57, 58 e 60): o núcleo comum 1–40 é idêntico ao já importado em compesa2018-tecnico-contabilidade e não foi duplicado. Excluídas a anulada 59, as dependentes de figura 41, 48, 49 e 50, e a 51, cujo gabarito (1,5 HP) contraria o cálculo de potência com rendimento de 67% e folga de 50% (cerca de 3,0 HP); entraram 14",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/58418/fgv-2018-compesa-assistente-de-saneamento-e-gestao-tecnico-operacional-habilitacao-em-mecanica-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "compesa2018-tecnico-operacional-mecanica-056",
      "subject": "Mecânica",
      "topic": "Gaxetas — falhas e causas",
      "banca": "FGV",
      "level": "Médio técnico",
      "curso": "Mecânica",
      "difficulty": "Difícil",
      "question": "(COMPESA-PE 2018 — Assistente de Saneamento e Gestão / Técnico Operacional (Habilitação em Mecânica), FGV, questão 56) Relacione as falhas ou defeitos em gaxetas, listados a seguir, às suas respectivas causas. 1. Desgaste na superfície externa da gaxeta. 2 Um ou mais anéis faltando no grupo. 3. Excessivas reduções na seção da gaxeta situada embaixo do eixo. ( ) vazamento junto à parte superior do eixo. ( ) fundo de caixa de gaxeta muito gasto. ( ) anéis girando com o eixo ou soltos dentro da caixa. Assinale a opção que mostra a relação correta, segundo a ordem apresentada.",
      "options": [
        "1, 2 e 3.",
        "1, 3 e 2.",
        "2, 1 e 3.",
        "3, 1 e 2.",
        "3, 2 e 1."
      ],
      "answer": 4,
      "explanation": "A redução excessiva da seção sob o eixo abre caminho ao vazamento na parte superior (3); faltando anéis, o conjunto trabalha folgado e gasta o fundo da caixa (2); e o desgaste da superfície externa faz os anéis girarem com o eixo ou ficarem soltos (1). A sequência é 3, 2 e 1.",
      "ano": 2018,
      "orgao": "COMPESA — Companhia Pernambucana de Saneamento (PE)",
      "cargo": "Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica)",
      "source": "Prova oficial COMPESA-PE 2018, Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica) (nível médio técnico), FGV, Tipo 1 – Branca, aplicada em 22/07/2018, 60 questões (40 de conhecimentos básicos comuns aos cargos de nível médio/técnico e 20 de Conhecimentos Específicos de Mecânica); gabarito DEFINITIVO oficial da FGV para o cargo/Tipo 1 (questão 59 anulada). Importadas apenas questões específicas (42, 43, 44, 45, 46, 47, 52, 53, 54, 55, 56, 57, 58 e 60): o núcleo comum 1–40 é idêntico ao já importado em compesa2018-tecnico-contabilidade e não foi duplicado. Excluídas a anulada 59, as dependentes de figura 41, 48, 49 e 50, e a 51, cujo gabarito (1,5 HP) contraria o cálculo de potência com rendimento de 67% e folga de 50% (cerca de 3,0 HP); entraram 14",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/58418/fgv-2018-compesa-assistente-de-saneamento-e-gestao-tecnico-operacional-habilitacao-em-mecanica-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "compesa2018-tecnico-operacional-mecanica-057",
      "subject": "Materiais",
      "topic": "Aços-liga — elementos de liga",
      "banca": "FGV",
      "level": "Médio técnico",
      "curso": "Mecânica",
      "difficulty": "Médio",
      "question": "(COMPESA-PE 2018 — Assistente de Saneamento e Gestão / Técnico Operacional (Habilitação em Mecânica), FGV, questão 57) Com o objetivo de melhorar as características de um aço-carbono, é usual adicionar elementos para formar os chamados aços-liga. Dessa maneira, assinale a opção que apresenta elementos que são adicionados para, respectivamente, melhorar a resistência à corrosão dos aços e a temperabilidade de um aço.",
      "options": [
        "Cromo e níquel.",
        "Cromo e molibdênio.",
        "Níquel e cromo.",
        "Molibdênio e cromo.",
        "Níquel e molibdênio."
      ],
      "answer": 1,
      "explanation": "O cromo forma a camada passiva que dá resistência à corrosão (base dos aços inoxidáveis), e o molibdênio aumenta a temperabilidade, permitindo endurecer seções maiores. Níquel melhora tenacidade, mas não é o elemento clássico de nenhuma das duas funções pedidas na ordem dada.",
      "ano": 2018,
      "orgao": "COMPESA — Companhia Pernambucana de Saneamento (PE)",
      "cargo": "Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica)",
      "source": "Prova oficial COMPESA-PE 2018, Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica) (nível médio técnico), FGV, Tipo 1 – Branca, aplicada em 22/07/2018, 60 questões (40 de conhecimentos básicos comuns aos cargos de nível médio/técnico e 20 de Conhecimentos Específicos de Mecânica); gabarito DEFINITIVO oficial da FGV para o cargo/Tipo 1 (questão 59 anulada). Importadas apenas questões específicas (42, 43, 44, 45, 46, 47, 52, 53, 54, 55, 56, 57, 58 e 60): o núcleo comum 1–40 é idêntico ao já importado em compesa2018-tecnico-contabilidade e não foi duplicado. Excluídas a anulada 59, as dependentes de figura 41, 48, 49 e 50, e a 51, cujo gabarito (1,5 HP) contraria o cálculo de potência com rendimento de 67% e folga de 50% (cerca de 3,0 HP); entraram 14",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/58418/fgv-2018-compesa-assistente-de-saneamento-e-gestao-tecnico-operacional-habilitacao-em-mecanica-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "compesa2018-tecnico-operacional-mecanica-058",
      "subject": "Mecânica",
      "topic": "Mancais — lubrificação",
      "banca": "FGV",
      "level": "Médio técnico",
      "curso": "Mecânica",
      "difficulty": "Médio",
      "question": "(COMPESA-PE 2018 — Assistente de Saneamento e Gestão / Técnico Operacional (Habilitação em Mecânica), FGV, questão 58) Sobre a lubrificação de mancais, analise as afirmativas a seguir. I. Todos os mancais de rolamento admitem lubrificação com óleo. II. Os mancais de deslizamento só podem ser lubrificados com óleo. III. Em um mancal de rolamento, o nível de óleo dentro da caixa de rolamentos deve ser mantido alto. Está correto o que se afirma em",
      "options": [
        "I, somente.",
        "II, somente.",
        "III, somente.",
        "I e II, somente.",
        "I e III, somente."
      ],
      "answer": 0,
      "explanation": "Mancais de rolamento admitem lubrificação a óleo (I certa), embora também usem graxa. Mancais de deslizamento também podem usar graxa e outros lubrificantes, não só óleo (II errada), e o nível de óleo deve ficar baixo, em torno do centro do elemento rolante inferior, pois nível alto gera aquecimento e agitação (III errada).",
      "ano": 2018,
      "orgao": "COMPESA — Companhia Pernambucana de Saneamento (PE)",
      "cargo": "Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica)",
      "source": "Prova oficial COMPESA-PE 2018, Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica) (nível médio técnico), FGV, Tipo 1 – Branca, aplicada em 22/07/2018, 60 questões (40 de conhecimentos básicos comuns aos cargos de nível médio/técnico e 20 de Conhecimentos Específicos de Mecânica); gabarito DEFINITIVO oficial da FGV para o cargo/Tipo 1 (questão 59 anulada). Importadas apenas questões específicas (42, 43, 44, 45, 46, 47, 52, 53, 54, 55, 56, 57, 58 e 60): o núcleo comum 1–40 é idêntico ao já importado em compesa2018-tecnico-contabilidade e não foi duplicado. Excluídas a anulada 59, as dependentes de figura 41, 48, 49 e 50, e a 51, cujo gabarito (1,5 HP) contraria o cálculo de potência com rendimento de 67% e folga de 50% (cerca de 3,0 HP); entraram 14",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/58418/fgv-2018-compesa-assistente-de-saneamento-e-gestao-tecnico-operacional-habilitacao-em-mecanica-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "compesa2018-tecnico-operacional-mecanica-060",
      "subject": "Materiais",
      "topic": "Processos de fabricação — conformação",
      "banca": "FGV",
      "level": "Médio técnico",
      "curso": "Mecânica",
      "difficulty": "Fácil",
      "question": "(COMPESA-PE 2018 — Assistente de Saneamento e Gestão / Técnico Operacional (Habilitação em Mecânica), FGV, questão 60) Relacione os produtos metálicos listados a seguir, aos seus respectivos processos de fabricação. 1. Chapas metálicas. 2. Fios elétricos de cobre ou alumínio. 3. Tubos sem costura. ( ) trefilação. ( ) laminação. ( ) extrusão. Assinale a opção que mostra a relação correta, segundo a ordem apresentada.",
      "options": [
        "1, 2 e 3.",
        "1, 3 e 2.",
        "2, 1 e 3.",
        "2, 3 e 1.",
        "3, 2 e 1."
      ],
      "answer": 2,
      "explanation": "Fios são obtidos por trefilação, que reduz a seção ao passar o material por uma fieira (2); chapas, por laminação entre cilindros (1); e tubos sem costura, por extrusão (3). A sequência é 2, 1 e 3.",
      "ano": 2018,
      "orgao": "COMPESA — Companhia Pernambucana de Saneamento (PE)",
      "cargo": "Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica)",
      "source": "Prova oficial COMPESA-PE 2018, Assistente de Saneamento e Gestão — Técnico Operacional (Habilitação em Mecânica) (nível médio técnico), FGV, Tipo 1 – Branca, aplicada em 22/07/2018, 60 questões (40 de conhecimentos básicos comuns aos cargos de nível médio/técnico e 20 de Conhecimentos Específicos de Mecânica); gabarito DEFINITIVO oficial da FGV para o cargo/Tipo 1 (questão 59 anulada). Importadas apenas questões específicas (42, 43, 44, 45, 46, 47, 52, 53, 54, 55, 56, 57, 58 e 60): o núcleo comum 1–40 é idêntico ao já importado em compesa2018-tecnico-contabilidade e não foi duplicado. Excluídas a anulada 59, as dependentes de figura 41, 48, 49 e 50, e a 51, cujo gabarito (1,5 HP) contraria o cálculo de potência com rendimento de 67% e folga de 50% (cerca de 3,0 HP); entraram 14",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/58418/fgv-2018-compesa-assistente-de-saneamento-e-gestao-tecnico-operacional-habilitacao-em-mecanica-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    }
  ];
  window.GameGuessAcademyBankCompesa2018TecnicoOperacionalMecanica = { questions };
  const v5 = window.GameGuessAcademyContentV5;
  if (v5 && Array.isArray(v5.questions)) v5.questions.push(...questions);
})();
