(() => {
  'use strict';
  // Complemento CBMPE 2024 — Soldado (Instituto AOCP, Portaria Conjunta
  // SAD/SDS nº 84/2023, prova aplicada em 21/01/2024).
  // ATENÇÃO À NUMERAÇÃO: o banco atual (34 questões) usa o caderno Tipo 01.
  // As 2 questões abaixo foram transcritas de cópias públicas fiéis do
  // caderno Tipo 04 (mesma prova, ordem/alternativas embaralhadas entre
  // tipos), porque o visualizador oficial da AOCP (concurso 589) não expõe
  // o caderno/gabarito em texto acessível e a cópia pública do Tipo 01
  // (PDF do Gran) não tem texto extraível. Os ids usam o número do Tipo 04
  // (32 e 55), que coincide com slots faltantes do Tipo 01 apenas como
  // conjunto por disciplina (Física 31–35; Atualidades 51–55) — NÃO é o
  // número dessas questões no Tipo 01. Ao completar pelo Tipo 01, deduplicar
  // por conteúdo, não pelo id.
  // Gabarito conferido questão a questão em 2 fontes públicas concordantes:
  // (a) correção extraoficial do Estratégia Concursos sobre a prova Tipo 4
  //     (Q32 = B; Q55 = D);
  // (b) Q32: transcrição completa do Magna Concursos (alternativa B é a
  //     única fisicamente correta); Q55: Gran Questões Q3170254, cuja
  //     resposta registrada é o texto da alternativa D.
  // Nenhuma das duas foi objeto de recurso de anulação localizado nas
  // sugestões de recursos públicas (Gran/Estratégia); a anulada conhecida
  // da prova é a de História de Pernambuco (Tipo 01 nº 59).
  // Fontes:
  // https://concursos.estrategia.com/portal/gabarito-extraoficial-cbm-pe-soldado
  // https://www.magnaconcursos.com/questoes/concursos/cbm-pe-aocp-2024?numPage=10
  // https://questoes.grancursosonline.com.br/questoes-de-concursos/atualidades-e-conhecimentos-gerais-407341/3170254
  // Gabarito definitivo oficial (visualizador AOCP, concurso 589):
  // https://link.institutoaocp.org.br/visualizar-prova-gabarito-definitivo-public/index.jsp?concurso=589
  // Explicações próprias do Game Guess.
  const questions = [
    {
      "id": "cbmpe-soldado-2024-032",
      "subject": "Física",
      "topic": "Eletrostática — contato entre condutores e Lei de Coulomb",
      "banca": "Instituto AOCP",
      "level": "Médio",
      "curso": "Policial",
      "difficulty": "Média",
      "question": "(CBMPE 2024 — Soldado do Corpo de Bombeiros Militar, questão 32 do caderno Tipo 04) Três esferas condutoras idênticas, A, B e C, inicialmente neutras, estão dispostas, respectivamente, em uma linha reta. Eletriza-se a esfera A com uma carga de -6Q. Em seguida, é realizado o contato entre as esferas A e B, que, após alguns segundos, são separadas, retornando para suas posições iniciais. Após, encostam-se as esferas A e C, que também são separadas após alguns segundos, fazendo com que elas retornem a suas posições iniciais. Considerando o exposto, assinale a alternativa correta.",
      "options": [
        "As esferas A e C ficaram carregadas com cargas negativas, enquanto a esfera B ficou carregada com cargas positivas.",
        "A força elétrica, calculada a partir da Lei de Coulomb, que atua entre quaisquer duas esferas escolhidas, será de repulsão.",
        "A carga final da esfera B é de +3Q e da esfera C é de +1,5Q.",
        "Como a esfera A está negativamente carregada, os prótons da esfera B serão transferidos para a esfera A, para que o excesso de carga negativa seja anulado.",
        "Se, ao invés de esferas, fossem usadas pirâmides de bases triangulares, a carga também seria distribuída igualmente por toda a superfície das pirâmides."
      ],
      "answer": 1,
      "explanation": "No contato A–B, a carga -6Q divide-se igualmente entre esferas idênticas: A e B ficam com -3Q cada. No contato A–C, os -3Q de A dividem-se com C neutra: A e C ficam com -1,5Q cada. Logo, as três esferas terminam negativamente carregadas (B com -3Q; A e C com -1,5Q) e, tendo cargas de mesmo sinal, a força elétrica entre quaisquer duas é de repulsão, pela Lei de Coulomb.",
      "optionExplanations": [
        "Incorreta: B também fica negativa (-3Q), pois recebe metade da carga de A no primeiro contato.",
        "Correta: todas terminam com carga negativa, e cargas de mesmo sinal se repelem.",
        "Incorreta: os módulos estão certos, mas os sinais são negativos: B = -3Q e C = -1,5Q.",
        "Incorreta: em condutores sólidos quem se move são os elétrons, não os prótons; além disso, o excesso negativo é compartilhado, não anulado.",
        "Incorreta: em condutor não esférico a carga se distribui de forma não uniforme, concentrando-se nas regiões de maior curvatura (pontas e arestas)."
      ],
      "ano": 2024,
      "orgao": "CBMPE",
      "cargo": "Soldado do Corpo de Bombeiros Militar",
      "source": "Prova CBMPE 2024 — Soldado do Corpo de Bombeiros Militar de Pernambuco (Instituto AOCP, Portaria Conjunta SAD/SDS nº 84/2023, aplicada em 21/01/2024), caderno Tipo 04 questão 32, transcrição pública fiel (Magna Concursos) com gabarito conferido na correção extraoficial do Estratégia Concursos (Tipo 4, Q32 = B); numeração do Tipo 04, não do Tipo 01 do banco atual",
      "sourceUrl": "https://concursos.estrategia.com/portal/gabarito-extraoficial-cbm-pe-soldado",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "cbmpe-soldado-2024-055",
      "subject": "Atualidades",
      "topic": "Meio ambiente — mudanças climáticas e permafrost",
      "banca": "Instituto AOCP",
      "level": "Médio",
      "curso": "Policial",
      "difficulty": "Média",
      "question": "(CBMPE 2024 — Soldado do Corpo de Bombeiros Militar, questão 55 do caderno Tipo 04) Considere a notícia a seguir: Muitas são as consequências na alteração do padrão climático mundial. Nesse sentido, uma das preocupações atuais é que, com o derretimento do Ártico, haverá a liberação na atmosfera de gases do efeito estufa, como metano e carbono, à medida que o permafrost (terreno congelado) derrete. Uma outra preocupação dos cientistas diz respeito",
      "options": [
        "ao aumento dos buracos na camada de ozônio devido à liberação de clorofluorocarbonetos.",
        "ao surgimento de microrganismos geneticamente modificados devido à diferença da temperatura entre o permafrost e os demais ambientes terrestres.",
        "à hibridação entre microrganismos anteriormente congelados no permafrost e microespécies da flora e fauna atuais.",
        "à possível liberação de patógenos, até então presos no permafrost, com potencial de contaminar a espécie humana.",
        "ao potencial risco de microrganismos presos ao permafrost não sobreviverem às condições climáticas atuais."
      ],
      "answer": 3,
      "explanation": "Além da liberação de gases do efeito estufa, o degelo do permafrost preocupa os cientistas porque vírus e bactérias antigos, preservados no gelo por milhares de anos, podem voltar a ficar viáveis ao serem liberados, com potencial de infectar seres humanos e outros animais que não têm imunidade contra eles.",
      "optionExplanations": [
        "Incorreta: os buracos na camada de ozônio estão ligados aos CFCs de origem industrial, não ao degelo do permafrost.",
        "Incorreta: não há modificação genética envolvida; o risco é a reativação de microrganismos antigos tal como estavam preservados.",
        "Incorreta: a preocupação noticiada não é hibridação com espécies atuais, e sim a liberação de patógenos antigos.",
        "Correta: patógenos presos no permafrost podem ser liberados pelo degelo e contaminar a espécie humana.",
        "Incorreta: inverte a preocupação — o risco é justamente eles sobreviverem e voltarem a circular."
      ],
      "ano": 2024,
      "orgao": "CBMPE",
      "cargo": "Soldado do Corpo de Bombeiros Militar",
      "source": "Prova CBMPE 2024 — Soldado do Corpo de Bombeiros Militar de Pernambuco (Instituto AOCP, Portaria Conjunta SAD/SDS nº 84/2023, aplicada em 21/01/2024), caderno Tipo 04 questão 55, transcrição pública fiel (Gran Questões Q3170254, resposta registrada = alternativa D) com gabarito conferido na correção extraoficial do Estratégia Concursos (Tipo 4, Q55 = D); numeração do Tipo 04, não do Tipo 01 do banco atual",
      "sourceUrl": "https://questoes.grancursosonline.com.br/questoes-de-concursos/atualidades-e-conhecimentos-gerais-407341/3170254",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    }
  ];
  const v5 = window.GameGuessAcademyContentV5;
  if (v5 && Array.isArray(v5.questions)) v5.questions.push(...questions);
  window.GameGuessAcademyBankCbmpeSoldado2024Complemento = { questions };
})();
