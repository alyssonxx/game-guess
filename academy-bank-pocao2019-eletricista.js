(() => {
  'use strict';
  // Banco Poção (PE) 2019 — Prefeitura de Poção-PE, Edital
  // nº 01/2018 (Instituto ADM&TEC), cargo Eletricista (nível
  // médio), prova objetiva aplicada em 17/03/2019: 30 questões
  // de múltipla escolha (A-D), 20 de Conhecimentos Específicos
  // (Eletricidade e segurança ocupacional q1-20) + 10 de
  // Conhecimentos Gerais (Matemática q21-25 e interpretação do
  // texto "Etanol" q26-30, texto-base incorporado a cada
  // questão). Município novo no banco (233 arquivos
  // academy-bank-*.js conferidos na main). GABARITO: FINAL
  // oficial após recursos do Instituto ADM&TEC ("Gabarito final
  // das provas objetivas após recursos, aplicadas em
  // 17/03/2019", seção MÉDIO, Eletricista), conferido questão a
  // questão contra o caderno (v.680/2019, v.Audit. B1F99172C):
  // 1C 2B 3B 4D 5A 6B 7D 8B 9A 10B 11A 12B 13B 14C 15A 16B 17A
  // 18C 19A 20D 21C 22A 23D 24D 25A 26B 27C 28C 29B 30C;
  // nenhuma questão anulada no cargo e nenhuma exclusão —
  // entraram as 30 questões, nenhuma dependente de figura.
  // NÚCLEO COMUM (não duplicar em lotes futuros do mesmo
  // edital): as Conhecimentos Gerais q21-30 são idênticas nos
  // demais cargos de nível médio do certame (Motorista e
  // Operador de Máquinas Pesadas têm o mesmo gabarito nessa
  // parte); fundamental e superior têm gerais próprias.
  // Explicações próprias do Game Guess, fundamentadas nos
  // conceitos de eletricidade, segurança ocupacional,
  // matemática e no texto-base aplicáveis.
  const questions = [
    {
        "id": "pocao2019-eletricista-001",
        "subject": "Eletricidade",
        "topic": "Indutores e condutores",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 1) Leia as afirmativas a seguir: I. O indutor é um dispositivo mecânico capaz de armazenar energia criada em um campo magnético formado por uma corrente não alternada. II. Os condutores são os elementos que permitem que as cargas circulem facilmente num circuito elétrico. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 2,
        "explanation": "A I é falsa: o indutor é componente elétrico (bobina) que armazena energia em campo magnético quando percorrido por corrente, sem a caracterização mecânica e restrita da afirmativa. A II é verdadeira: condutores oferecem baixa resistência à circulação das cargas.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: o indutor é componente elétrico (bobina) que armazena energia em campo magnético quando percorrido por corrente, sem a caracterização mecânica e restrita da afirmativa. A II é verdadeira: condutores oferecem baixa resistência à circulação das cargas.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: o indutor é componente elétrico (bobina) que armazena energia em campo magnético quando percorrido por corrente, sem a caracterização mecânica e restrita da afirmativa. A II é verdadeira: condutores oferecem baixa resistência à circulação das cargas.",
            "Correta. A I é falsa: o indutor é componente elétrico (bobina) que armazena energia em campo magnético quando percorrido por corrente, sem a caracterização mecânica e restrita da afirmativa. A II é verdadeira: condutores oferecem baixa resistência à circulação das cargas.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: o indutor é componente elétrico (bobina) que armazena energia em campo magnético quando percorrido por corrente, sem a caracterização mecânica e restrita da afirmativa. A II é verdadeira: condutores oferecem baixa resistência à circulação das cargas."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-002",
        "subject": "Eletricidade",
        "topic": "Resistores e corrente elétrica",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 2) Leia as afirmativas a seguir: I. Os resistores, ou resistências, são componentes do circuito elétrico que podem limitar a passagem da corrente elétrica através do controle da voltagem. II. Mesmo sem a corrente elétrica, qualquer aparelho elétrico pode funcionar. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "A I é verdadeira: resistores limitam a corrente e provocam queda de tensão no trecho. A II é falsa: aparelho elétrico depende de corrente (alimentação elétrica) para funcionar.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: resistores limitam a corrente e provocam queda de tensão no trecho. A II é falsa: aparelho elétrico depende de corrente (alimentação elétrica) para funcionar.",
            "Correta. A I é verdadeira: resistores limitam a corrente e provocam queda de tensão no trecho. A II é falsa: aparelho elétrico depende de corrente (alimentação elétrica) para funcionar.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: resistores limitam a corrente e provocam queda de tensão no trecho. A II é falsa: aparelho elétrico depende de corrente (alimentação elétrica) para funcionar.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: resistores limitam a corrente e provocam queda de tensão no trecho. A II é falsa: aparelho elétrico depende de corrente (alimentação elétrica) para funcionar."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-003",
        "subject": "Segurança do Trabalho",
        "topic": "Ambiente seguro; capacitores",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 3) Leia as afirmativas a seguir: I. Um ambiente seguro é sinônimo de maior produtividade, pois o servidor exposto a riscos ocupacionais tende a ter o seu rendimento prejudicado. II. Os capacitores devem ter o formato plano, exclusivamente. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "A I é verdadeira: exposição a riscos prejudica saúde e rendimento. A II é falsa: capacitores têm formatos variados (cilíndricos, cerâmicos, eletrolíticos etc.), não exclusivamente planos.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: exposição a riscos prejudica saúde e rendimento. A II é falsa: capacitores têm formatos variados (cilíndricos, cerâmicos, eletrolíticos etc.), não exclusivamente planos.",
            "Correta. A I é verdadeira: exposição a riscos prejudica saúde e rendimento. A II é falsa: capacitores têm formatos variados (cilíndricos, cerâmicos, eletrolíticos etc.), não exclusivamente planos.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: exposição a riscos prejudica saúde e rendimento. A II é falsa: capacitores têm formatos variados (cilíndricos, cerâmicos, eletrolíticos etc.), não exclusivamente planos.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: exposição a riscos prejudica saúde e rendimento. A II é falsa: capacitores têm formatos variados (cilíndricos, cerâmicos, eletrolíticos etc.), não exclusivamente planos."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-004",
        "subject": "Segurança do Trabalho",
        "topic": "Prevenção de riscos; corrente elétrica",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 4) Leia as afirmativas a seguir: I. A partir das ações de prevenção de riscos e de iniciativas à saúde, o perigo de doenças ocupacionais é potencializado. II. A corrente elétrica é caracterizada como o fluxo desordenado de cargas elétricas. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 3,
        "explanation": "As duas são falsas: prevenção reduz, e não potencializa, doenças ocupacionais; e corrente elétrica é fluxo ordenado/orientado de cargas, não desordenado.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas: prevenção reduz, e não potencializa, doenças ocupacionais; e corrente elétrica é fluxo ordenado/orientado de cargas, não desordenado.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas: prevenção reduz, e não potencializa, doenças ocupacionais; e corrente elétrica é fluxo ordenado/orientado de cargas, não desordenado.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas: prevenção reduz, e não potencializa, doenças ocupacionais; e corrente elétrica é fluxo ordenado/orientado de cargas, não desordenado.",
            "Correta. As duas são falsas: prevenção reduz, e não potencializa, doenças ocupacionais; e corrente elétrica é fluxo ordenado/orientado de cargas, não desordenado."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-005",
        "subject": "Eletricidade",
        "topic": "Interruptores simples e paralelo",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 5) Leia as afirmativas a seguir: I. O interruptor paralelo é indicado para ambientes que precisam de acionamento das luminárias em pontos distintos. II. O interruptor simples é indicado para ambientes pequenos e com apenas uma porta de acesso. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 0,
        "explanation": "As duas são verdadeiras: o paralelo (three-way) comanda a mesma lâmpada de pontos diferentes; o simples comanda de um único ponto, típico de ambientes pequenos com uma porta.",
        "optionExplanations": [
            "Correta. As duas são verdadeiras: o paralelo (three-way) comanda a mesma lâmpada de pontos diferentes; o simples comanda de um único ponto, típico de ambientes pequenos com uma porta.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: o paralelo (three-way) comanda a mesma lâmpada de pontos diferentes; o simples comanda de um único ponto, típico de ambientes pequenos com uma porta.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: o paralelo (three-way) comanda a mesma lâmpada de pontos diferentes; o simples comanda de um único ponto, típico de ambientes pequenos com uma porta.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: o paralelo (three-way) comanda a mesma lâmpada de pontos diferentes; o simples comanda de um único ponto, típico de ambientes pequenos com uma porta."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-006",
        "subject": "Eletricidade",
        "topic": "Circuito em paralelo; indutores",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 6) Leia as afirmativas a seguir: I. O circuito elétrico em paralelo é aquele em que existe uma associação na qual a corrente elétrica se divide ao longo do circuito. II. Os indutores são, geralmente, construídos como uma bobina de um material condutor, como a borracha. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "A I é verdadeira: em paralelo a corrente se divide entre os ramos. A II é falsa: a bobina é de material condutor como cobre; borracha é isolante.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: em paralelo a corrente se divide entre os ramos. A II é falsa: a bobina é de material condutor como cobre; borracha é isolante.",
            "Correta. A I é verdadeira: em paralelo a corrente se divide entre os ramos. A II é falsa: a bobina é de material condutor como cobre; borracha é isolante.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: em paralelo a corrente se divide entre os ramos. A II é falsa: a bobina é de material condutor como cobre; borracha é isolante.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: em paralelo a corrente se divide entre os ramos. A II é falsa: a bobina é de material condutor como cobre; borracha é isolante."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-007",
        "subject": "Eletricidade",
        "topic": "Capacitância; segurança ocupacional",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 7) Leia as afirmativas a seguir: I. A capacitância é a propriedade que os capacitores têm de não armazenar cargas elétricas na forma de campo eletrostático. II. Investir na segurança e saúde ocupacional é uma forma de promover situações que podem colocar em risco a saúde dos servidores. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 3,
        "explanation": "As duas são falsas: capacitância é justamente a capacidade de armazenar carga/campo eletrostático; e investir em segurança e saúde ocupacional previne riscos, não os promove.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas: capacitância é justamente a capacidade de armazenar carga/campo eletrostático; e investir em segurança e saúde ocupacional previne riscos, não os promove.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas: capacitância é justamente a capacidade de armazenar carga/campo eletrostático; e investir em segurança e saúde ocupacional previne riscos, não os promove.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas: capacitância é justamente a capacidade de armazenar carga/campo eletrostático; e investir em segurança e saúde ocupacional previne riscos, não os promove.",
            "Correta. As duas são falsas: capacitância é justamente a capacidade de armazenar carga/campo eletrostático; e investir em segurança e saúde ocupacional previne riscos, não os promove."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-008",
        "subject": "Eletricidade",
        "topic": "Interruptor duplo; segurança ocupacional",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 8) Leia as afirmativas a seguir: I. O interruptor duplo é indicado para ambientes que podem ter a iluminação separada, por exemplo, uma sala de aula. II. Os esforços de saúde e segurança ocupacionais são sempre responsáveis pelos acidentes de trabalho em uma instituição. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "A I é verdadeira: o interruptor duplo comanda separadamente lâmpadas ou conjuntos. A II é falsa: esforços de prevenção reduzem acidentes, não são responsáveis por eles.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: o interruptor duplo comanda separadamente lâmpadas ou conjuntos. A II é falsa: esforços de prevenção reduzem acidentes, não são responsáveis por eles.",
            "Correta. A I é verdadeira: o interruptor duplo comanda separadamente lâmpadas ou conjuntos. A II é falsa: esforços de prevenção reduzem acidentes, não são responsáveis por eles.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: o interruptor duplo comanda separadamente lâmpadas ou conjuntos. A II é falsa: esforços de prevenção reduzem acidentes, não são responsáveis por eles.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: o interruptor duplo comanda separadamente lâmpadas ou conjuntos. A II é falsa: esforços de prevenção reduzem acidentes, não são responsáveis por eles."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-009",
        "subject": "Eletricidade",
        "topic": "Circuito elétrico",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 9) Leia as afirmativas a seguir: I. O circuito elétrico é formado por vários elementos que se ligam e, assim, tornam possível a passagem da corrente elétrica. II. O circuito elétrico começa e termina no mesmo ponto. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 0,
        "explanation": "As duas são verdadeiras: o circuito liga fonte, condutores e carga formando caminho fechado, que retorna ao ponto de partida.",
        "optionExplanations": [
            "Correta. As duas são verdadeiras: o circuito liga fonte, condutores e carga formando caminho fechado, que retorna ao ponto de partida.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: o circuito liga fonte, condutores e carga formando caminho fechado, que retorna ao ponto de partida.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: o circuito liga fonte, condutores e carga formando caminho fechado, que retorna ao ponto de partida.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: o circuito liga fonte, condutores e carga formando caminho fechado, que retorna ao ponto de partida."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-010",
        "subject": "Eletricidade",
        "topic": "Tensão elétrica; segurança ocupacional",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 10) Leia as afirmativas a seguir: I. A tensão elétrica é caracterizada como uma diferença entre o potencial elétrico de dois pontos. II. Os esforços de segurança e saúde ocupacional prejudicam a construção de um ambiente de trabalho mais saudável. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "A I é verdadeira: tensão é a diferença de potencial entre dois pontos. A II é falsa: esforços de segurança e saúde ocupacional favorecem ambiente mais saudável.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: tensão é a diferença de potencial entre dois pontos. A II é falsa: esforços de segurança e saúde ocupacional favorecem ambiente mais saudável.",
            "Correta. A I é verdadeira: tensão é a diferença de potencial entre dois pontos. A II é falsa: esforços de segurança e saúde ocupacional favorecem ambiente mais saudável.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: tensão é a diferença de potencial entre dois pontos. A II é falsa: esforços de segurança e saúde ocupacional favorecem ambiente mais saudável.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: tensão é a diferença de potencial entre dois pontos. A II é falsa: esforços de segurança e saúde ocupacional favorecem ambiente mais saudável."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-011",
        "subject": "Eletricidade",
        "topic": "Geradores e indutores",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 11) Leia as afirmativas a seguir: I. Os geradores são dispositivos que prolongam a diferença de potencial entre dois corpos. II. Os indutores são os dispositivos que armazenam a energia elétrica. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 0,
        "explanation": "As duas são verdadeiras no sentido da prova: geradores mantêm a diferença de potencial que alimenta o circuito e indutores armazenam energia (no campo magnético).",
        "optionExplanations": [
            "Correta. As duas são verdadeiras no sentido da prova: geradores mantêm a diferença de potencial que alimenta o circuito e indutores armazenam energia (no campo magnético).",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras no sentido da prova: geradores mantêm a diferença de potencial que alimenta o circuito e indutores armazenam energia (no campo magnético).",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras no sentido da prova: geradores mantêm a diferença de potencial que alimenta o circuito e indutores armazenam energia (no campo magnético).",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras no sentido da prova: geradores mantêm a diferença de potencial que alimenta o circuito e indutores armazenam energia (no campo magnético)."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-012",
        "subject": "Eletricidade",
        "topic": "Interruptor duplo; resistores",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 12) Leia as afirmativas a seguir: I. No interruptor duplo, cada comando é utilizado para comandar uma lâmpada ou conjunto de lâmpadas. II. Os resistores não podem transformar energia elétrica em calor. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "A I é verdadeira: cada tecla do interruptor duplo comanda um circuito de iluminação. A II é falsa: resistores convertem energia elétrica em calor pelo efeito Joule.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: cada tecla do interruptor duplo comanda um circuito de iluminação. A II é falsa: resistores convertem energia elétrica em calor pelo efeito Joule.",
            "Correta. A I é verdadeira: cada tecla do interruptor duplo comanda um circuito de iluminação. A II é falsa: resistores convertem energia elétrica em calor pelo efeito Joule.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: cada tecla do interruptor duplo comanda um circuito de iluminação. A II é falsa: resistores convertem energia elétrica em calor pelo efeito Joule.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: cada tecla do interruptor duplo comanda um circuito de iluminação. A II é falsa: resistores convertem energia elétrica em calor pelo efeito Joule."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-013",
        "subject": "Eletricidade",
        "topic": "Tensão elétrica; ambiente seguro",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 13) Leia as afirmativas a seguir: I. A tensão elétrica é a força necessária para movimentar os elétrons, criando uma corrente elétrica. II. Um ambiente seguro traz vantagens para a instituição, já que tolhe a produtividade na organização. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "A I é verdadeira: a diferença de potencial impulsiona os elétrons. A II é falsa: ambiente seguro favorece, e não tolhe, a produtividade.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: a diferença de potencial impulsiona os elétrons. A II é falsa: ambiente seguro favorece, e não tolhe, a produtividade.",
            "Correta. A I é verdadeira: a diferença de potencial impulsiona os elétrons. A II é falsa: ambiente seguro favorece, e não tolhe, a produtividade.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: a diferença de potencial impulsiona os elétrons. A II é falsa: ambiente seguro favorece, e não tolhe, a produtividade.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: a diferença de potencial impulsiona os elétrons. A II é falsa: ambiente seguro favorece, e não tolhe, a produtividade."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-014",
        "subject": "Eletricidade",
        "topic": "Resistores; circuito simples",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 14) Leia as afirmativas a seguir: I. Os resistores não possibilitam alterar a diferença de potencial em determinada parte do circuito elétrico. II. O circuito elétrico simples é aquele que percorre apenas um caminho. O exemplo mais comum é uma bateria. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 2,
        "explanation": "A I é falsa: resistores provocam queda de tensão, alterando a diferença de potencial no trecho. A II é a marcada: circuito simples/ em série oferece um único caminho para a corrente.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: resistores provocam queda de tensão, alterando a diferença de potencial no trecho. A II é a marcada: circuito simples/ em série oferece um único caminho para a corrente.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: resistores provocam queda de tensão, alterando a diferença de potencial no trecho. A II é a marcada: circuito simples/ em série oferece um único caminho para a corrente.",
            "Correta. A I é falsa: resistores provocam queda de tensão, alterando a diferença de potencial no trecho. A II é a marcada: circuito simples/ em série oferece um único caminho para a corrente.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: resistores provocam queda de tensão, alterando a diferença de potencial no trecho. A II é a marcada: circuito simples/ em série oferece um único caminho para a corrente."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-015",
        "subject": "Eletricidade",
        "topic": "Potência elétrica; ambiente seguro",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 15) Leia as afirmativas a seguir: I. O watt (W) é a unidade de potência no sistema internacional de medidas. II. Um ambiente seguro traz vantagens para servidores e para a instituição, já que reduz chances de multas e afastamentos. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 0,
        "explanation": "As duas são verdadeiras: watt é a unidade SI de potência e ambiente seguro reduz afastamentos e penalidades.",
        "optionExplanations": [
            "Correta. As duas são verdadeiras: watt é a unidade SI de potência e ambiente seguro reduz afastamentos e penalidades.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: watt é a unidade SI de potência e ambiente seguro reduz afastamentos e penalidades.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: watt é a unidade SI de potência e ambiente seguro reduz afastamentos e penalidades.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: watt é a unidade SI de potência e ambiente seguro reduz afastamentos e penalidades."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-016",
        "subject": "Eletricidade",
        "topic": "Circuito fechado; ambiente saudável",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 16) Leia as afirmativas a seguir: I. O circuito elétrico é um circuito fechado. II. Um ambiente seguro e saudável torna o dia a dia menos agradável e prejudica as relações interpessoais. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "A I é verdadeira: para haver corrente o caminho deve estar fechado. A II é falsa: ambiente seguro e saudável melhora o dia a dia e as relações.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: para haver corrente o caminho deve estar fechado. A II é falsa: ambiente seguro e saudável melhora o dia a dia e as relações.",
            "Correta. A I é verdadeira: para haver corrente o caminho deve estar fechado. A II é falsa: ambiente seguro e saudável melhora o dia a dia e as relações.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: para haver corrente o caminho deve estar fechado. A II é falsa: ambiente seguro e saudável melhora o dia a dia e as relações.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: para haver corrente o caminho deve estar fechado. A II é falsa: ambiente seguro e saudável melhora o dia a dia e as relações."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-017",
        "subject": "Eletricidade",
        "topic": "Interruptor simples; capacitores",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 17) Leia as afirmativas a seguir: I. O interruptor simples inclui uma lâmpada comandada por um interruptor. II. Os capacitores, ou condensadores, são componentes elétricos que armazenam as cargas elétricas. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 0,
        "explanation": "As duas são verdadeiras: no comando simples uma lâmpada (ou conjunto) é acionada por um interruptor e capacitores armazenam carga elétrica.",
        "optionExplanations": [
            "Correta. As duas são verdadeiras: no comando simples uma lâmpada (ou conjunto) é acionada por um interruptor e capacitores armazenam carga elétrica.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: no comando simples uma lâmpada (ou conjunto) é acionada por um interruptor e capacitores armazenam carga elétrica.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: no comando simples uma lâmpada (ou conjunto) é acionada por um interruptor e capacitores armazenam carga elétrica.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: no comando simples uma lâmpada (ou conjunto) é acionada por um interruptor e capacitores armazenam carga elétrica."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-018",
        "subject": "Eletricidade",
        "topic": "Associação de resistores; circuito em série",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 18) Leia as afirmativas a seguir: I. As diferentes formas de se organizar as posições dos resistores em um circuito elétrico são chamadas de disjunções. II. O circuito elétrico em série é aquele em que existe uma associação. A partir dessa associação, os componentes ligam-se entre si na mesma sequência e na mesma direção. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 2,
        "explanation": "A I é falsa: são associações (série, paralelo, mista), não disjunções. A II é verdadeira: em série os componentes ficam no mesmo caminho, em sequência.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: são associações (série, paralelo, mista), não disjunções. A II é verdadeira: em série os componentes ficam no mesmo caminho, em sequência.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: são associações (série, paralelo, mista), não disjunções. A II é verdadeira: em série os componentes ficam no mesmo caminho, em sequência.",
            "Correta. A I é falsa: são associações (série, paralelo, mista), não disjunções. A II é verdadeira: em série os componentes ficam no mesmo caminho, em sequência.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: são associações (série, paralelo, mista), não disjunções. A II é verdadeira: em série os componentes ficam no mesmo caminho, em sequência."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-019",
        "subject": "Eletricidade",
        "topic": "Resistores; potência elétrica",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 19) Leia as afirmativas a seguir: I. Os resistores, ou resistências, são componentes do circuito elétrico que podem converter a energia elétrica em energia térmica. II. A potência elétrica é a velocidade com que o equipamento converte a energia elétrica em trabalho. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 0,
        "explanation": "As duas são verdadeiras: resistores dissipam energia como calor (efeito Joule) e potência é a taxa de conversão de energia elétrica em trabalho.",
        "optionExplanations": [
            "Correta. As duas são verdadeiras: resistores dissipam energia como calor (efeito Joule) e potência é a taxa de conversão de energia elétrica em trabalho.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: resistores dissipam energia como calor (efeito Joule) e potência é a taxa de conversão de energia elétrica em trabalho.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: resistores dissipam energia como calor (efeito Joule) e potência é a taxa de conversão de energia elétrica em trabalho.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: resistores dissipam energia como calor (efeito Joule) e potência é a taxa de conversão de energia elétrica em trabalho."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-020",
        "subject": "Eletricidade",
        "topic": "Corrente e resistência elétrica",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 20) Leia as afirmativas a seguir: I. A corrente elétrica é caracterizada como a capacidade de um corpo se opor à passagem da corrente elétrica ou gerar calor. II. As diferentes formas de se organizar as posições dos resistores em um circuito elétrico não afetam os valores de resistência elétrica. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 3,
        "explanation": "As duas são falsas: a I descreve resistência elétrica, não corrente; e a forma de associação (série/paralelo) altera a resistência equivalente.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas: a I descreve resistência elétrica, não corrente; e a forma de associação (série/paralelo) altera a resistência equivalente.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas: a I descreve resistência elétrica, não corrente; e a forma de associação (série/paralelo) altera a resistência equivalente.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas: a I descreve resistência elétrica, não corrente; e a forma de associação (série/paralelo) altera a resistência equivalente.",
            "Correta. As duas são falsas: a I descreve resistência elétrica, não corrente; e a forma de associação (série/paralelo) altera a resistência equivalente."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-021",
        "subject": "Matemática",
        "topic": "Multiplicação e subtração",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 21) Leia as afirmativas a seguir: I. Se Joana comprou 37 sacos de arroz, pesando 7 kg cada saco. Nessa compra, ela adquiriu 263 kg desse alimento. II. O resultado da subtração 449-271 é igual a 178. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 2,
        "explanation": "A I é falsa: 37 × 7 = 259 kg, não 263 kg. A II é verdadeira: 449 − 271 = 178.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: 37 × 7 = 259 kg, não 263 kg. A II é verdadeira: 449 − 271 = 178.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: 37 × 7 = 259 kg, não 263 kg. A II é verdadeira: 449 − 271 = 178.",
            "Correta. A I é falsa: 37 × 7 = 259 kg, não 263 kg. A II é verdadeira: 449 − 271 = 178.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: 37 × 7 = 259 kg, não 263 kg. A II é verdadeira: 449 − 271 = 178."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-022",
        "subject": "Matemática",
        "topic": "Subtração e comparação",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 22) Leia as afirmativas a seguir: I. O resultado da subtração 377-153 é maior que 221. II. O resultado da subtração 315-73 é menor que 253. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 0,
        "explanation": "As duas são verdadeiras: 377 − 153 = 224, maior que 221; 315 − 73 = 242, menor que 253.",
        "optionExplanations": [
            "Correta. As duas são verdadeiras: 377 − 153 = 224, maior que 221; 315 − 73 = 242, menor que 253.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: 377 − 153 = 224, maior que 221; 315 − 73 = 242, menor que 253.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: 377 − 153 = 224, maior que 221; 315 − 73 = 242, menor que 253.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: 377 − 153 = 224, maior que 221; 315 − 73 = 242, menor que 253."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-023",
        "subject": "Matemática",
        "topic": "Multiplicação",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 23) Leia as afirmativas a seguir: I. Se Ana comprou 12 sacos de feijão, pesando 1 kg cada saco. Nessa compra, ela adquiriu 15 kg desse alimento. II. Se Bia comprou 18 sacos de milho, pesando 3 kg cada saco. Nessa compra, ela adquiriu 61 kg desse alimento. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 3,
        "explanation": "As duas são falsas: 12 × 1 = 12 kg, não 15 kg; 18 × 3 = 54 kg, não 61 kg.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas: 12 × 1 = 12 kg, não 15 kg; 18 × 3 = 54 kg, não 61 kg.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas: 12 × 1 = 12 kg, não 15 kg; 18 × 3 = 54 kg, não 61 kg.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas: 12 × 1 = 12 kg, não 15 kg; 18 × 3 = 54 kg, não 61 kg.",
            "Correta. As duas são falsas: 12 × 1 = 12 kg, não 15 kg; 18 × 3 = 54 kg, não 61 kg."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-024",
        "subject": "Matemática",
        "topic": "Multiplicação",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 24) Leia as afirmativas a seguir: I. Se Elis comprou 59 sacos de soja, pesando 9 kg cada saco. Nessa compra, ela adquiriu 527 kg desse alimento. II. Se Maria comprou 21 sacos de aveia, pesando 5 kg cada saco. Nessa compra, ela adquiriu 98 kg desse alimento. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 3,
        "explanation": "As duas são falsas: 59 × 9 = 531 kg, não 527 kg; 21 × 5 = 105 kg, não 98 kg.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas: 59 × 9 = 531 kg, não 527 kg; 21 × 5 = 105 kg, não 98 kg.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas: 59 × 9 = 531 kg, não 527 kg; 21 × 5 = 105 kg, não 98 kg.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas: 59 × 9 = 531 kg, não 527 kg; 21 × 5 = 105 kg, não 98 kg.",
            "Correta. As duas são falsas: 59 × 9 = 531 kg, não 527 kg; 21 × 5 = 105 kg, não 98 kg."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-025",
        "subject": "Matemática",
        "topic": "Adição e comparação",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 25) Leia as afirmativas a seguir: I. O resultado da soma 93+47 é menor que 150. II. O resultado da soma 97+67 é menor que 172. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 0,
        "explanation": "As duas são verdadeiras: 93 + 47 = 140, menor que 150; 97 + 67 = 164, menor que 172.",
        "optionExplanations": [
            "Correta. As duas são verdadeiras: 93 + 47 = 140, menor que 150; 97 + 67 = 164, menor que 172.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: 93 + 47 = 140, menor que 150; 97 + 67 = 164, menor que 172.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: 93 + 47 = 140, menor que 150; 97 + 67 = 164, menor que 172.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: 93 + 47 = 140, menor que 150; 97 + 67 = 164, menor que 172."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-026",
        "subject": "Língua Portuguesa",
        "topic": "Interpretação de texto; classes de palavras",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 26) Texto-base 'Etanol': As vendas de etanol hidratado no mercado brasileiro por usinas do Centro-Sul, principal região canavieira do país, cresceram 25,3% em dezembro na comparação anual, para 1,79 bilhão de litros, recorde para o mês. O dado sinaliza forte competitividade do biocombustível em relação à gasolina. Fonte: g1.globo.com (com adaptações). Com base no texto 'Etanol', leia as afirmativas a seguir: I. O texto traz informações sobre o crescimento das vendas de etanol hidratado. II. O vocábulo \"recorde\" é um artigo indefinido. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "A I é verdadeira: o texto informa o crescimento de 25,3% das vendas. A II é falsa: 'recorde' não é artigo indefinido (artigos indefinidos são um, uma, uns, umas).",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: o texto informa o crescimento de 25,3% das vendas. A II é falsa: 'recorde' não é artigo indefinido (artigos indefinidos são um, uma, uns, umas).",
            "Correta. A I é verdadeira: o texto informa o crescimento de 25,3% das vendas. A II é falsa: 'recorde' não é artigo indefinido (artigos indefinidos são um, uma, uns, umas).",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: o texto informa o crescimento de 25,3% das vendas. A II é falsa: 'recorde' não é artigo indefinido (artigos indefinidos são um, uma, uns, umas).",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: o texto informa o crescimento de 25,3% das vendas. A II é falsa: 'recorde' não é artigo indefinido (artigos indefinidos são um, uma, uns, umas)."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-027",
        "subject": "Língua Portuguesa",
        "topic": "Classes de palavras",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 27) Texto-base 'Etanol': As vendas de etanol hidratado no mercado brasileiro por usinas do Centro-Sul, principal região canavieira do país, cresceram 25,3% em dezembro na comparação anual, para 1,79 bilhão de litros, recorde para o mês. O dado sinaliza forte competitividade do biocombustível em relação à gasolina. Fonte: g1.globo.com (com adaptações). Com base no texto 'Etanol', leia as afirmativas a seguir: I. O vocábulo \"mês\" é um verbo. II. O vocábulo \"cresceram\" é um verbo. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 2,
        "explanation": "A I é falsa: 'mês' é substantivo. A II é verdadeira: 'cresceram' é forma do verbo crescer.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: 'mês' é substantivo. A II é verdadeira: 'cresceram' é forma do verbo crescer.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: 'mês' é substantivo. A II é verdadeira: 'cresceram' é forma do verbo crescer.",
            "Correta. A I é falsa: 'mês' é substantivo. A II é verdadeira: 'cresceram' é forma do verbo crescer.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: 'mês' é substantivo. A II é verdadeira: 'cresceram' é forma do verbo crescer."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-028",
        "subject": "Língua Portuguesa",
        "topic": "Interpretação de texto; substantivo",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 28) Texto-base 'Etanol': As vendas de etanol hidratado no mercado brasileiro por usinas do Centro-Sul, principal região canavieira do país, cresceram 25,3% em dezembro na comparação anual, para 1,79 bilhão de litros, recorde para o mês. O dado sinaliza forte competitividade do biocombustível em relação à gasolina. Fonte: g1.globo.com (com adaptações). Com base no texto 'Etanol', leia as afirmativas a seguir: I. De acordo com o autor, as ações governamentais prejudicaram as vendas de etanol hidratado na região Centro-Sul do Brasil. II. O vocábulo \"etanol\" é um substantivo. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 2,
        "explanation": "A I é falsa: o texto não atribui prejuízo a ações governamentais; relata crescimento das vendas. A II é verdadeira: 'etanol' é substantivo.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: o texto não atribui prejuízo a ações governamentais; relata crescimento das vendas. A II é verdadeira: 'etanol' é substantivo.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: o texto não atribui prejuízo a ações governamentais; relata crescimento das vendas. A II é verdadeira: 'etanol' é substantivo.",
            "Correta. A I é falsa: o texto não atribui prejuízo a ações governamentais; relata crescimento das vendas. A II é verdadeira: 'etanol' é substantivo.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: o texto não atribui prejuízo a ações governamentais; relata crescimento das vendas. A II é verdadeira: 'etanol' é substantivo."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-029",
        "subject": "Língua Portuguesa",
        "topic": "Interpretação e gênero textual",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 29) Texto-base 'Etanol': As vendas de etanol hidratado no mercado brasileiro por usinas do Centro-Sul, principal região canavieira do país, cresceram 25,3% em dezembro na comparação anual, para 1,79 bilhão de litros, recorde para o mês. O dado sinaliza forte competitividade do biocombustível em relação à gasolina. Fonte: g1.globo.com (com adaptações). Com base no texto 'Etanol', leia as afirmativas a seguir: I. O texto traz informações sobre as vendas de etanol hidratado no mercado brasileiro por usinas do Centro-Sul. II. O texto pode ser classificado como uma poesia, pois aborda a temática do amor. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "A I é verdadeira: é o assunto central da notícia. A II é falsa: é texto jornalístico/informativo, não poesia sobre amor.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: é o assunto central da notícia. A II é falsa: é texto jornalístico/informativo, não poesia sobre amor.",
            "Correta. A I é verdadeira: é o assunto central da notícia. A II é falsa: é texto jornalístico/informativo, não poesia sobre amor.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: é o assunto central da notícia. A II é falsa: é texto jornalístico/informativo, não poesia sobre amor.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: é o assunto central da notícia. A II é falsa: é texto jornalístico/informativo, não poesia sobre amor."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "pocao2019-eletricista-030",
        "subject": "Língua Portuguesa",
        "topic": "Interpretação e gênero textual",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Eletricidade",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Poção-PE 2019 — Eletricista, Instituto ADM&TEC, questão 30) Texto-base 'Etanol': As vendas de etanol hidratado no mercado brasileiro por usinas do Centro-Sul, principal região canavieira do país, cresceram 25,3% em dezembro na comparação anual, para 1,79 bilhão de litros, recorde para o mês. O dado sinaliza forte competitividade do biocombustível em relação à gasolina. Fonte: g1.globo.com (com adaptações). Com base no texto 'Etanol', leia as afirmativas a seguir: I. A crônica em questão aborda temas atuais relacionados à intolerância religiosa. II. O texto traz um dado que sinaliza uma forte competitividade do etanol hidratado em relação à gasolina. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 2,
        "explanation": "A I é falsa: não é crônica sobre intolerância religiosa. A II é verdadeira: o texto afirma que o dado sinaliza forte competitividade em relação à gasolina.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: não é crônica sobre intolerância religiosa. A II é verdadeira: o texto afirma que o dado sinaliza forte competitividade em relação à gasolina.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: não é crônica sobre intolerância religiosa. A II é verdadeira: o texto afirma que o dado sinaliza forte competitividade em relação à gasolina.",
            "Correta. A I é falsa: não é crônica sobre intolerância religiosa. A II é verdadeira: o texto afirma que o dado sinaliza forte competitividade em relação à gasolina.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: não é crônica sobre intolerância religiosa. A II é verdadeira: o texto afirma que o dado sinaliza forte competitividade em relação à gasolina."
        ],
        "ano": 2019,
        "orgao": "Prefeitura de Poção-PE",
        "cargo": "Eletricista",
        "source": "Prova oficial Prefeitura de Poção-PE 2019 — Eletricista (Instituto ADM&TEC, Edital nº 01/2018, aplicada em 17/03/2019), gabarito final oficial após recursos, sem questões anuladas no cargo",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/62726/adm-tec-2019-prefeitura-de-pocao-pe-eletricista-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    }
];
  window.GameGuessAcademyBankPocao2019Eletricista = { questions };
  const v5 = window.GameGuessAcademyContentV5;
  if (v5 && Array.isArray(v5.questions)) v5.questions.push(...questions);
})();
