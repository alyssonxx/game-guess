(() => {
  'use strict';
  // Banco Câmara de Afogados da Ingazeira (PE) 2022 — CONTEMAX
  // Consultoria, Concurso Público nº 001/2022 da Câmara Municipal de
  // Afogados da Ingazeira-PE, cargo Técnico Administrativo (nível
  // médio), prova objetiva de 40 questões de múltipla escolha (A-E)
  // aplicada em 15/05/2022: 10 Língua Portuguesa, 5 Raciocínio
  // Lógico, 5 Atualidades e 20 Conhecimentos Específicos (redação
  // oficial, arquivologia, direito administrativo, administração e
  // informática).
  // GABARITO: DEFINITIVO, Edital de Divulgação dos Gabaritos
  // Definitivos da Comissão Especial e da CONTEMAX, de 26/05/2022,
  // conferido questão a questão contra o caderno. Questões anuladas
  // no gabarito definitivo: 4, 14, 15, 22, 25 e 33 (excluídas).
  // Questão 6 também excluída: depende de palavra destacada nos
  // trechos citados, destaque não reproduzível com fidelidade a
  // partir do caderno público extraído. Entraram 33 questões.
  // Ressalvas de estudo registradas nas explicações das questões
  // 2, 19, 23 e 24 (formulações da banca) e na 29 (Lei nº
  // 8.666/1993, revogada pela Lei nº 14.133/2021).
  // Explicações próprias do Game Guess, fundamentadas no texto, na
  // norma e na doutrina aplicáveis.
  const questions =   [
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-001",
      "subject": "Língua Portuguesa",
      "topic": "Interpretação de texto — localização de informações",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Média",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 1) Textos-base (questões 1 a 6) — TEXTO 1: “O que é inteligência artificial? Saiba o que é inteligência artificial e como ela se manifesta na nossa rotina e qual é o futuro dessa tecnologia. A Inteligência Artificial, que você vai ver por aí sendo citada apenas como IA (ou AI, de artificial intelligence) é um avanço tecnológico que permite que sistemas simulem uma inteligência similar à humana — indo além da programação de ordens específicas para tomar decisões de forma autônoma, baseadas em padrões de enormes bancos de dados. Algo tão complicado é também um campo de estudo acadêmico — que não começou ontem. Há algumas décadas, se estuda o que se chamou de ‘agentes inteligentes’, que percebem seu ambiente, entendem como podem operar e qual a melhor forma. Credita-se ao professor John McCarthy o uso do termo pela primeira vez em 1956, em uma conferência de especialistas em Darmouth Colege, chamada ‘O Eros Eletrónico’, que definiu como ‘a ciência e a engenharia de produzir máquinas inteligentes’.” TEXTO 2: “Onde podemos encontrar inteligência artificial? A IA está por todos os lugares, no carro autônomo, no chão de fábrica e no sistema de atendimento dos hospitais. Mas também está na rede social, no seu celular, no antivírus, no buscador de internet. O Google, por exemplo, é um exemplo de empresa AI-first. Ou seja, todos os seus produtos têm processos de machine learning. No Google Fotos, é possível procurar por objetos e situações específicos, de ‘abraços’ a ‘cachorros’ e ‘cores’. Além disso, o Assistente está sempre sugerindo criar um GIF, montagem ou efeito. No Gmail, o e-mail da gigante de buscas, o machine learning ajudou a aprimorar o filtro de spam e, no Google Tradutor, a mudança para o sistema de tradução com máquinas neurais melhorou a qualidade do que era traduzido de forma significativa. Na busca, está o RankBrain, algoritmo que usa deep learning para melhorar o ranqueamento dos links. O reconhecimento de voz no Android também é ‘aprendizado de máquina’. No Facebook, a tecnologia ajuda a remover conteúdo impróprio antes mesmo de um post ser denunciado por um usuário. Um mix de inteligência artificial, machine learning e visão computacional permite remover conteúdos impróprios com mais rapidez, rastrear mais conteúdo e aumentar a capacidade da equipe de revisão formada por revisores humanos. Mas, nem tudo são flores: você deve estar se perguntando por que, no caso da rede social, isso ‘não funciona’. O Facebook aponta que a IA é muito promissora, mas ainda está longe de ser eficaz para todos os tipos de conteúdos impróprios, dado que o contexto é algo muito importante. Por isso, ainda temos pessoas revisando denúncias. Nesse caso, a tecnologia é usada para expandir a capacidade e acelerar o processo, mas ainda não substitui pessoas.” (tecnoblog.net) TEXTO 3: “Câmara dos Deputados aprova marco legal para a inteligência artificial. A Câmara dos Deputados aprovou nesta quarta-feira (29) o marco legal para o uso da inteligência artificial (IA) no Brasil. O texto segue para análise do Senado. O projeto define fundamentos e princípios para o desenvolvimento e a aplicação da inteligência artificial, incluindo diretrizes para o fomento e a atuação do poder público no tema. O texto estabelece como sistemas de inteligência artificial as representações tecnológicas oriundas do campo da informática e da ciência da computação. Caberá privativamente à União legislar e editar normas sobre a matéria. A matéria considera sistema de inteligência artificial o sistema baseado em processo computacional que, a partir de um conjunto de objetivos definidos por humanos, pode, por meio do processamento de dados e informações, aprender a perceber, interpretar e interagir com o ambiente externo, fazendo predições, recomendações, classificações ou decisões. Entre eles estão os sistemas de aprendizagem de máquina (machine learning), incluindo aprendizagem supervisionada, não supervisionada e por reforço. Segundo a relatora do projeto, deputada Luisa Canziani (PTB-PR), a proposta aprovada também delineia direitos dos usuários de tais sistemas, como a ciência da instituição que é responsável pelo sistema, o direito de acesso a informações claras e adequadas a respeito dos critérios e dos procedimentos utilizados pelo sistema. ‘Além disso, há o estabelecimento de alguns fundamentos para o uso da inteligência artificial no Brasil, tais como o desenvolvimento tecnológico e a inovação, a livre iniciativa, a livre concorrência e o respeito aos direitos humanos e aos valores democráticos. Também foram preceituados objetivos que visam, por exemplo, à promoção da pesquisa e do desenvolvimento de uma inteligência artificial ética e livre de preconceitos e da competitividade e do aumento da produtividade brasileiros’, explicou a deputada. De acordo com a relatora, o texto original é inspirado nos conceitos e diretrizes propostos na Recomendação sobre Inteligência Artificial da Organização dos Estados para o Desenvolvimento Econômico (OCDE). ‘O documento da OCDE é uma das principais referências internacionais sobre o assunto e já foi formalmente subscrito pelo Brasil, apesar do país não integrar ainda a OCDE. No entanto, por se tratar de um documento de uma organização internacional e apresentar natureza principiológica, seu texto é propositadamente mais aberto e vago’, argumentou.” (noomis.febraban.org.br) Leia as assertivas em relação ao TEXTO 1. I – É definida como inteligência artificial as representações tecnológicas provenientes do campo da informática e da ciência da computação. II – Inteligência artificial “é a ciência e a engenharia de produzir máquinas inteligentes”. III – É por meio da inteligência artificial que se remove conteúdo impróprio antes mesmo de um post ser denunciado por um usuário. IV – Há algumas décadas a inteligência artificial como hoje é conhecida era chamada de “agentes inteligentes”. É correto o que se afirma em:",
      "options": [
        "I, II e IV",
        "II e III",
        "II e IV",
        "III e IV",
        "I, II, III e IV"
      ],
      "answer": 2,
      "explanation": "No Texto 1 estão apenas II (definição atribuída a John McCarthy) e IV (os ‘agentes inteligentes’ estudados há décadas). A assertiva I reproduz a definição do projeto de marco legal, que está no Texto 3, e a III trata da moderação no Facebook, assunto do Texto 2; por isso não respondem ao comando, que pede o que consta do Texto 1.",
      "optionExplanations": [
        "Incorreta: inclui I, que é informação do Texto 3, não do Texto 1.",
        "Incorreta: inclui III, do Texto 2, e exclui IV, que está no Texto 1.",
        "Correta: II e IV são as informações presentes no Texto 1.",
        "Incorreta: inclui III, do Texto 2, e exclui II, presente no Texto 1.",
        "Incorreta: I e III vêm dos Textos 3 e 2, respectivamente."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-002",
      "subject": "Língua Portuguesa",
      "topic": "Interpretação de texto — verdadeiro ou falso",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Difícil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 2) Textos-base (questões 1 a 6) — TEXTO 1: “O que é inteligência artificial? Saiba o que é inteligência artificial e como ela se manifesta na nossa rotina e qual é o futuro dessa tecnologia. A Inteligência Artificial, que você vai ver por aí sendo citada apenas como IA (ou AI, de artificial intelligence) é um avanço tecnológico que permite que sistemas simulem uma inteligência similar à humana — indo além da programação de ordens específicas para tomar decisões de forma autônoma, baseadas em padrões de enormes bancos de dados. Algo tão complicado é também um campo de estudo acadêmico — que não começou ontem. Há algumas décadas, se estuda o que se chamou de ‘agentes inteligentes’, que percebem seu ambiente, entendem como podem operar e qual a melhor forma. Credita-se ao professor John McCarthy o uso do termo pela primeira vez em 1956, em uma conferência de especialistas em Darmouth Colege, chamada ‘O Eros Eletrónico’, que definiu como ‘a ciência e a engenharia de produzir máquinas inteligentes’.” TEXTO 2: “Onde podemos encontrar inteligência artificial? A IA está por todos os lugares, no carro autônomo, no chão de fábrica e no sistema de atendimento dos hospitais. Mas também está na rede social, no seu celular, no antivírus, no buscador de internet. O Google, por exemplo, é um exemplo de empresa AI-first. Ou seja, todos os seus produtos têm processos de machine learning. No Google Fotos, é possível procurar por objetos e situações específicos, de ‘abraços’ a ‘cachorros’ e ‘cores’. Além disso, o Assistente está sempre sugerindo criar um GIF, montagem ou efeito. No Gmail, o e-mail da gigante de buscas, o machine learning ajudou a aprimorar o filtro de spam e, no Google Tradutor, a mudança para o sistema de tradução com máquinas neurais melhorou a qualidade do que era traduzido de forma significativa. Na busca, está o RankBrain, algoritmo que usa deep learning para melhorar o ranqueamento dos links. O reconhecimento de voz no Android também é ‘aprendizado de máquina’. No Facebook, a tecnologia ajuda a remover conteúdo impróprio antes mesmo de um post ser denunciado por um usuário. Um mix de inteligência artificial, machine learning e visão computacional permite remover conteúdos impróprios com mais rapidez, rastrear mais conteúdo e aumentar a capacidade da equipe de revisão formada por revisores humanos. Mas, nem tudo são flores: você deve estar se perguntando por que, no caso da rede social, isso ‘não funciona’. O Facebook aponta que a IA é muito promissora, mas ainda está longe de ser eficaz para todos os tipos de conteúdos impróprios, dado que o contexto é algo muito importante. Por isso, ainda temos pessoas revisando denúncias. Nesse caso, a tecnologia é usada para expandir a capacidade e acelerar o processo, mas ainda não substitui pessoas.” (tecnoblog.net) TEXTO 3: “Câmara dos Deputados aprova marco legal para a inteligência artificial. A Câmara dos Deputados aprovou nesta quarta-feira (29) o marco legal para o uso da inteligência artificial (IA) no Brasil. O texto segue para análise do Senado. O projeto define fundamentos e princípios para o desenvolvimento e a aplicação da inteligência artificial, incluindo diretrizes para o fomento e a atuação do poder público no tema. O texto estabelece como sistemas de inteligência artificial as representações tecnológicas oriundas do campo da informática e da ciência da computação. Caberá privativamente à União legislar e editar normas sobre a matéria. A matéria considera sistema de inteligência artificial o sistema baseado em processo computacional que, a partir de um conjunto de objetivos definidos por humanos, pode, por meio do processamento de dados e informações, aprender a perceber, interpretar e interagir com o ambiente externo, fazendo predições, recomendações, classificações ou decisões. Entre eles estão os sistemas de aprendizagem de máquina (machine learning), incluindo aprendizagem supervisionada, não supervisionada e por reforço. Segundo a relatora do projeto, deputada Luisa Canziani (PTB-PR), a proposta aprovada também delineia direitos dos usuários de tais sistemas, como a ciência da instituição que é responsável pelo sistema, o direito de acesso a informações claras e adequadas a respeito dos critérios e dos procedimentos utilizados pelo sistema. ‘Além disso, há o estabelecimento de alguns fundamentos para o uso da inteligência artificial no Brasil, tais como o desenvolvimento tecnológico e a inovação, a livre iniciativa, a livre concorrência e o respeito aos direitos humanos e aos valores democráticos. Também foram preceituados objetivos que visam, por exemplo, à promoção da pesquisa e do desenvolvimento de uma inteligência artificial ética e livre de preconceitos e da competitividade e do aumento da produtividade brasileiros’, explicou a deputada. De acordo com a relatora, o texto original é inspirado nos conceitos e diretrizes propostos na Recomendação sobre Inteligência Artificial da Organização dos Estados para o Desenvolvimento Econômico (OCDE). ‘O documento da OCDE é uma das principais referências internacionais sobre o assunto e já foi formalmente subscrito pelo Brasil, apesar do país não integrar ainda a OCDE. No entanto, por se tratar de um documento de uma organização internacional e apresentar natureza principiológica, seu texto é propositadamente mais aberto e vago’, argumentou.” (noomis.febraban.org.br) Analise as frases acerca do TEXTO 2 e complete com V (verdadeiro) e F (falso): ( ) O algoritmo é usado para melhorar o ranqueamento dos links e o reconhecimento de voz. ( ) É a ciência da instituição responsável pelo sistema de efeitos e montagens como GIF. ( ) A inteligência artificial melhorou de forma significativa o sistema de tradução com máquinas neurais. ( ) Inteligência artificial é o sistema baseado em processo computacional que permite a simulação do cérebro humano. ( ) O marco legal para o uso da inteligência artificial começou a ser discutido no Brasil, desde 1956. ( ) A inteligência artificial está presente em todos os lugares, embora ainda não substitua pessoas. A sequência que responde corretamente o que diz o texto 2 é:",
      "options": [
        "V – V – F – F – V – V",
        "V – F – V – V – F – V",
        "F – V – V – F – V – F",
        "F – V – F – F – V – V",
        "V – F – V – F – F – V"
      ],
      "answer": 1,
      "explanation": "Gabarito definitivo: V–F–V–V–F–V. São verdadeiras a melhora do ranqueamento/tradução e a presença ampla da IA sem substituir pessoas; a banca também deu como verdadeira a quarta frase, por resumir a ideia de sistema computacional que simula inteligência similar à humana. São falsas a segunda, que mistura trechos dos Textos 2 e 3, e a quinta: 1956 é o ano do termo de McCarthy, não do início da discussão do marco legal no Brasil.",
      "optionExplanations": [
        "Incorreta: erra a segunda, a terceira e a quinta frases.",
        "Correta: é a sequência do gabarito definitivo.",
        "Incorreta: inverte a primeira e erra a segunda, a quinta e a sexta.",
        "Incorreta: erra a primeira, a segunda, a terceira e a quinta.",
        "Incorreta: difere do gabarito na quarta frase, dada como verdadeira pela banca."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-003",
      "subject": "Língua Portuguesa",
      "topic": "Interpretação de texto — sentido figurado",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Média",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 3) Textos-base (questões 1 a 6) — TEXTO 1: “O que é inteligência artificial? Saiba o que é inteligência artificial e como ela se manifesta na nossa rotina e qual é o futuro dessa tecnologia. A Inteligência Artificial, que você vai ver por aí sendo citada apenas como IA (ou AI, de artificial intelligence) é um avanço tecnológico que permite que sistemas simulem uma inteligência similar à humana — indo além da programação de ordens específicas para tomar decisões de forma autônoma, baseadas em padrões de enormes bancos de dados. Algo tão complicado é também um campo de estudo acadêmico — que não começou ontem. Há algumas décadas, se estuda o que se chamou de ‘agentes inteligentes’, que percebem seu ambiente, entendem como podem operar e qual a melhor forma. Credita-se ao professor John McCarthy o uso do termo pela primeira vez em 1956, em uma conferência de especialistas em Darmouth Colege, chamada ‘O Eros Eletrónico’, que definiu como ‘a ciência e a engenharia de produzir máquinas inteligentes’.” TEXTO 2: “Onde podemos encontrar inteligência artificial? A IA está por todos os lugares, no carro autônomo, no chão de fábrica e no sistema de atendimento dos hospitais. Mas também está na rede social, no seu celular, no antivírus, no buscador de internet. O Google, por exemplo, é um exemplo de empresa AI-first. Ou seja, todos os seus produtos têm processos de machine learning. No Google Fotos, é possível procurar por objetos e situações específicos, de ‘abraços’ a ‘cachorros’ e ‘cores’. Além disso, o Assistente está sempre sugerindo criar um GIF, montagem ou efeito. No Gmail, o e-mail da gigante de buscas, o machine learning ajudou a aprimorar o filtro de spam e, no Google Tradutor, a mudança para o sistema de tradução com máquinas neurais melhorou a qualidade do que era traduzido de forma significativa. Na busca, está o RankBrain, algoritmo que usa deep learning para melhorar o ranqueamento dos links. O reconhecimento de voz no Android também é ‘aprendizado de máquina’. No Facebook, a tecnologia ajuda a remover conteúdo impróprio antes mesmo de um post ser denunciado por um usuário. Um mix de inteligência artificial, machine learning e visão computacional permite remover conteúdos impróprios com mais rapidez, rastrear mais conteúdo e aumentar a capacidade da equipe de revisão formada por revisores humanos. Mas, nem tudo são flores: você deve estar se perguntando por que, no caso da rede social, isso ‘não funciona’. O Facebook aponta que a IA é muito promissora, mas ainda está longe de ser eficaz para todos os tipos de conteúdos impróprios, dado que o contexto é algo muito importante. Por isso, ainda temos pessoas revisando denúncias. Nesse caso, a tecnologia é usada para expandir a capacidade e acelerar o processo, mas ainda não substitui pessoas.” (tecnoblog.net) TEXTO 3: “Câmara dos Deputados aprova marco legal para a inteligência artificial. A Câmara dos Deputados aprovou nesta quarta-feira (29) o marco legal para o uso da inteligência artificial (IA) no Brasil. O texto segue para análise do Senado. O projeto define fundamentos e princípios para o desenvolvimento e a aplicação da inteligência artificial, incluindo diretrizes para o fomento e a atuação do poder público no tema. O texto estabelece como sistemas de inteligência artificial as representações tecnológicas oriundas do campo da informática e da ciência da computação. Caberá privativamente à União legislar e editar normas sobre a matéria. A matéria considera sistema de inteligência artificial o sistema baseado em processo computacional que, a partir de um conjunto de objetivos definidos por humanos, pode, por meio do processamento de dados e informações, aprender a perceber, interpretar e interagir com o ambiente externo, fazendo predições, recomendações, classificações ou decisões. Entre eles estão os sistemas de aprendizagem de máquina (machine learning), incluindo aprendizagem supervisionada, não supervisionada e por reforço. Segundo a relatora do projeto, deputada Luisa Canziani (PTB-PR), a proposta aprovada também delineia direitos dos usuários de tais sistemas, como a ciência da instituição que é responsável pelo sistema, o direito de acesso a informações claras e adequadas a respeito dos critérios e dos procedimentos utilizados pelo sistema. ‘Além disso, há o estabelecimento de alguns fundamentos para o uso da inteligência artificial no Brasil, tais como o desenvolvimento tecnológico e a inovação, a livre iniciativa, a livre concorrência e o respeito aos direitos humanos e aos valores democráticos. Também foram preceituados objetivos que visam, por exemplo, à promoção da pesquisa e do desenvolvimento de uma inteligência artificial ética e livre de preconceitos e da competitividade e do aumento da produtividade brasileiros’, explicou a deputada. De acordo com a relatora, o texto original é inspirado nos conceitos e diretrizes propostos na Recomendação sobre Inteligência Artificial da Organização dos Estados para o Desenvolvimento Econômico (OCDE). ‘O documento da OCDE é uma das principais referências internacionais sobre o assunto e já foi formalmente subscrito pelo Brasil, apesar do país não integrar ainda a OCDE. No entanto, por se tratar de um documento de uma organização internacional e apresentar natureza principiológica, seu texto é propositadamente mais aberto e vago’, argumentou.” (noomis.febraban.org.br) Na expressão “Mas, nem tudo são flores”, onde começa o último parágrafo do texto 2, pode-se inferir que essa frase tem o mesmo sentido que:",
      "options": [
        "Não há flores sem espinhos. Eles naturalmente a acompanham, com ou sem perfume.",
        "Por mais que a inteligência artificial busque perfeição, ainda vai precisar da revisão de pessoas.",
        "Nem todos os dias tem sol. Pode chover, neblinar e garoar, assim é a diversidade da vida.",
        "Não há tristeza que não passe, mesmo quando os projetos falham.",
        "Não há felicidade que dure para sempre na relação entre humanos e robôs."
      ],
      "answer": 1,
      "explanation": "O parágrafo seguinte explica o limite da IA na moderação: o contexto importa e ainda há pessoas revisando denúncias. Logo, ‘nem tudo são flores’ anuncia essa limitação prática, e não uma máxima genérica sobre espinhos, clima, tristeza ou felicidade.",
      "optionExplanations": [
        "Incorreta: é provérbio genérico, sem o sentido específico do parágrafo.",
        "Correta: resume a limitação da IA e a necessidade de revisão humana.",
        "Incorreta: fala de diversidade da vida, fora do contexto tecnológico.",
        "Incorreta: o texto não trata de tristeza passageira.",
        "Incorreta: o texto não fala de felicidade na relação com robôs."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-005",
      "subject": "Língua Portuguesa",
      "topic": "Interpretação de texto — inferência",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 5) Textos-base (questões 1 a 6) — TEXTO 1: “O que é inteligência artificial? Saiba o que é inteligência artificial e como ela se manifesta na nossa rotina e qual é o futuro dessa tecnologia. A Inteligência Artificial, que você vai ver por aí sendo citada apenas como IA (ou AI, de artificial intelligence) é um avanço tecnológico que permite que sistemas simulem uma inteligência similar à humana — indo além da programação de ordens específicas para tomar decisões de forma autônoma, baseadas em padrões de enormes bancos de dados. Algo tão complicado é também um campo de estudo acadêmico — que não começou ontem. Há algumas décadas, se estuda o que se chamou de ‘agentes inteligentes’, que percebem seu ambiente, entendem como podem operar e qual a melhor forma. Credita-se ao professor John McCarthy o uso do termo pela primeira vez em 1956, em uma conferência de especialistas em Darmouth Colege, chamada ‘O Eros Eletrónico’, que definiu como ‘a ciência e a engenharia de produzir máquinas inteligentes’.” TEXTO 2: “Onde podemos encontrar inteligência artificial? A IA está por todos os lugares, no carro autônomo, no chão de fábrica e no sistema de atendimento dos hospitais. Mas também está na rede social, no seu celular, no antivírus, no buscador de internet. O Google, por exemplo, é um exemplo de empresa AI-first. Ou seja, todos os seus produtos têm processos de machine learning. No Google Fotos, é possível procurar por objetos e situações específicos, de ‘abraços’ a ‘cachorros’ e ‘cores’. Além disso, o Assistente está sempre sugerindo criar um GIF, montagem ou efeito. No Gmail, o e-mail da gigante de buscas, o machine learning ajudou a aprimorar o filtro de spam e, no Google Tradutor, a mudança para o sistema de tradução com máquinas neurais melhorou a qualidade do que era traduzido de forma significativa. Na busca, está o RankBrain, algoritmo que usa deep learning para melhorar o ranqueamento dos links. O reconhecimento de voz no Android também é ‘aprendizado de máquina’. No Facebook, a tecnologia ajuda a remover conteúdo impróprio antes mesmo de um post ser denunciado por um usuário. Um mix de inteligência artificial, machine learning e visão computacional permite remover conteúdos impróprios com mais rapidez, rastrear mais conteúdo e aumentar a capacidade da equipe de revisão formada por revisores humanos. Mas, nem tudo são flores: você deve estar se perguntando por que, no caso da rede social, isso ‘não funciona’. O Facebook aponta que a IA é muito promissora, mas ainda está longe de ser eficaz para todos os tipos de conteúdos impróprios, dado que o contexto é algo muito importante. Por isso, ainda temos pessoas revisando denúncias. Nesse caso, a tecnologia é usada para expandir a capacidade e acelerar o processo, mas ainda não substitui pessoas.” (tecnoblog.net) TEXTO 3: “Câmara dos Deputados aprova marco legal para a inteligência artificial. A Câmara dos Deputados aprovou nesta quarta-feira (29) o marco legal para o uso da inteligência artificial (IA) no Brasil. O texto segue para análise do Senado. O projeto define fundamentos e princípios para o desenvolvimento e a aplicação da inteligência artificial, incluindo diretrizes para o fomento e a atuação do poder público no tema. O texto estabelece como sistemas de inteligência artificial as representações tecnológicas oriundas do campo da informática e da ciência da computação. Caberá privativamente à União legislar e editar normas sobre a matéria. A matéria considera sistema de inteligência artificial o sistema baseado em processo computacional que, a partir de um conjunto de objetivos definidos por humanos, pode, por meio do processamento de dados e informações, aprender a perceber, interpretar e interagir com o ambiente externo, fazendo predições, recomendações, classificações ou decisões. Entre eles estão os sistemas de aprendizagem de máquina (machine learning), incluindo aprendizagem supervisionada, não supervisionada e por reforço. Segundo a relatora do projeto, deputada Luisa Canziani (PTB-PR), a proposta aprovada também delineia direitos dos usuários de tais sistemas, como a ciência da instituição que é responsável pelo sistema, o direito de acesso a informações claras e adequadas a respeito dos critérios e dos procedimentos utilizados pelo sistema. ‘Além disso, há o estabelecimento de alguns fundamentos para o uso da inteligência artificial no Brasil, tais como o desenvolvimento tecnológico e a inovação, a livre iniciativa, a livre concorrência e o respeito aos direitos humanos e aos valores democráticos. Também foram preceituados objetivos que visam, por exemplo, à promoção da pesquisa e do desenvolvimento de uma inteligência artificial ética e livre de preconceitos e da competitividade e do aumento da produtividade brasileiros’, explicou a deputada. De acordo com a relatora, o texto original é inspirado nos conceitos e diretrizes propostos na Recomendação sobre Inteligência Artificial da Organização dos Estados para o Desenvolvimento Econômico (OCDE). ‘O documento da OCDE é uma das principais referências internacionais sobre o assunto e já foi formalmente subscrito pelo Brasil, apesar do país não integrar ainda a OCDE. No entanto, por se tratar de um documento de uma organização internacional e apresentar natureza principiológica, seu texto é propositadamente mais aberto e vago’, argumentou.” (noomis.febraban.org.br) De acordo com os Textos 1, 2 e 3, é possível que a Inteligência Artificial tome decisões de forma autônoma, reconheça a voz humana e seja capaz de perceber, interpretar e interagir com o ambiente externo. Diante do exposto o que justifica pessoas revisando denúncias?",
      "options": [
        "Precisa de revisão porque o Brasil não integra ainda a OCDE.",
        "Porque o marco legal ainda está em análise para aprovação do Senado.",
        "Porque o assistente está sempre sugerindo criar um GIF ou montagem, o que não é permitido pelas leis vigentes.",
        "Porque o contexto das informações é muito importante e a tecnologia é usada para expandir a capacidade de acelerar o processo, entretanto o conteúdo exposto em redes sociais é mais complexo, precisando de análise humana.",
        "Porque falta definir alguns fundamentos legais, defendidos durante a conferência de especialistas em Darmouth Colege."
      ],
      "answer": 3,
      "explanation": "O Texto 2 afirma expressamente que o contexto é muito importante, que a tecnologia acelera e amplia a revisão, mas ainda não substitui pessoas. OCDE, Senado, GIF e a conferência de 1956 são informações dos textos sem relação causal com a revisão de denúncias.",
      "optionExplanations": [
        "Incorreta: a não integração à OCDE não explica a revisão humana.",
        "Incorreta: a tramitação no Senado não é a justificativa dada.",
        "Incorreta: GIF e montagem são recursos do Assistente, sem proibição citada.",
        "Correta: reproduz a justificativa do Texto 2, o peso do contexto.",
        "Incorreta: a conferência de 1956 definiu o termo, não a revisão de denúncias."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-007",
      "subject": "Língua Portuguesa",
      "topic": "Figuras de linguagem — comparação",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 7) Texto: “Na barriga – Conversando com o neném que vai chegar. Quando você era só um amendoim crescendo dentro do meu útero, eu já tinha certeza de que você seria uma menina. Uma linda menininha. Aí você aumentou de tamanho, a barriga aumentou de tamanho... e eu também. Fiquei redonda, o nariz alargou (desfigurou seria mais apropriado, mas eu estou grávida, grávidas podem tudo, eu prefiro ‘alargou’ e não se fala mais nisso), a pele deu uma manchada, os pés estufaram – o que me levou a perder quase todos os meus sapatos – e as costas passaram a doer como se eu fosse uma estivadora.” (REBOUÇAS, Thalita. Fala sério, mãe! 2. ed. Rio de Janeiro: Rocco, 2012.) Quanto às figuras de linguagem, é correto afirmar que na frase “– e as costas passaram a doer como se eu fosse uma estivadora”, foi empregado o recurso expressivo denominado de:",
      "options": [
        "metonímia",
        "metáfora",
        "eufemismo",
        "comparação",
        "hipérbole"
      ],
      "answer": 3,
      "explanation": "A presença do conectivo comparativo ‘como se’ aproxima explicitamente a dor nas costas ao trabalho pesado da estivadora: é comparação (símile). Na metáfora essa aproximação seria implícita, sem conectivo; não há substituição por contiguidade (metonímia), suavização (eufemismo) nem exagero quantitativo (hipérbole) como recurso central.",
      "optionExplanations": [
        "Incorreta: não há troca de um termo por outro por contiguidade.",
        "Incorreta: a aproximação é explícita, com ‘como se’, logo não é metáfora.",
        "Incorreta: nada é suavizado na frase.",
        "Correta: ‘como se eu fosse’ marca a comparação.",
        "Incorreta: não há exagero deliberado como figura principal."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-008",
      "subject": "Língua Portuguesa",
      "topic": "Interpretação de texto — sentido contextual",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 8) No contexto do trecho “Quando você era só um amendoim crescendo dentro do meu útero, eu já tinha certeza de que você seria uma menina”, a palavra destacada em itálico (amendoim) significa que a filha:",
      "options": [
        "era menor do que outros bebês e por isso precisava de mais atenção.",
        "ainda era um feto muito pequeno, embora já fosse amada.",
        "estava se desenvolvendo no formato de uma leguminosa.",
        "já era um feto muito grande e precisava ser alimentado adequadamente.",
        "feto que necessita de terapia com hormônio do crescimento."
      ],
      "answer": 1,
      "explanation": "‘Amendoim’ é imagem afetiva para o tamanho diminuto do feto no início da gestação, em contraste com a certeza e o carinho da mãe. Não há comparação com outros bebês, formato de leguminosa, tamanho grande nem indicação médica no trecho.",
      "optionExplanations": [
        "Incorreta: não há comparação com outros bebês nem pedido de atenção.",
        "Correta: indica feto ainda muito pequeno, tratado com afeto.",
        "Incorreta: a imagem é de tamanho, não de formato vegetal.",
        "Incorreta: o sentido é justamente o de tamanho reduzido.",
        "Incorreta: não há qualquer referência a tratamento hormonal."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-009",
      "subject": "Língua Portuguesa",
      "topic": "Variação linguística regional",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 9) Leia o fragmento da música de Luiz Gonzaga, “Respeita Januário”: “Quando eu voltei lá no sertão / Eu quis mangar de Januário / Com meu fole prateado / Só de baixo, cento e vinte, botão preto bem juntinho / [...] / Eita com seiscentos milhões, mas já se viu! / Dispois que esse fi de Januário vortô do sul / Tem sido um arvoroço da peste lá pra banda do Novo Exu / Todo mundo vai ver o diabo do nego / Eu também fui, mas não gostei / O nego tá muito mudificado / Nem parece aquele mulequim que saiu daqui em 1930 / Era malero, bochudo, cabeça-de-papagaio, zambeta, fei pa peste! / Qual o quê! / O nêgo agora tá gordo que parece um major! / [...] / Luí respeita Januário / Luí, tu pode ser famoso, mas teu pai é mais tinhoso / Nem com ele ninguém vai, Luí / Respeita os oito baixo do teu pai!” Sobre a letra da música é correto afirmar que: I - A linguagem empregada no texto é formal e representa o discurso regional, da fala do cidadão sertanejo. II - A linguagem empregada no texto é informal. Faz parte da variedade linguística regional. III - A linguagem empregada no texto é verbal, pois utiliza o código (palavra escrita) como forma de expressão.",
      "options": [
        "Apenas a assertiva I está correta.",
        "Apenas a assertiva II está correta.",
        "Apenas a assertiva III está correta.",
        "Apenas as assertivas II e III estão corretas.",
        "Apenas as assertivas I e III estão corretas."
      ],
      "answer": 3,
      "explanation": "Formas como ‘dispois’, ‘vortô’, ‘tá’, ‘mulequim’ e ‘fei pa peste’ marcam informalidade e variedade regional sertaneja (II), e a letra escrita é linguagem verbal (III). A assertiva I erra ao chamar essa fala de formal.",
      "optionExplanations": [
        "Incorreta: I chama de formal uma fala marcada pela informalidade.",
        "Incorreta: II está certa, mas III também está.",
        "Incorreta: III está certa, mas II também está.",
        "Correta: informalidade regional e linguagem verbal escrita.",
        "Incorreta: inclui I, que classifica a linguagem como formal."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-010",
      "subject": "Língua Portuguesa",
      "topic": "Interpretação de poema",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 10) Leia o poema: “Receita de espantar a tristeza — Faça uma careta / e mande a tristeza / pra longe pro outro lado / do mar ou da lua / vá para o meio da rua / e plante bananeira / faça alguma besteira / depois estique os braços / apanhe a primeira estrela / e procure o melhor amigo / para um longo e apertado abraço.” (MURRAY, Roseana. Receitas de olhar. São Paulo: FTD, 1977.) Segundo o texto são ações que devem ser feitas para espantar a tristeza, EXCETO:",
      "options": [
        "esticar os braços, apanhar a décima estrela e plantar muitas laranjeiras.",
        "fazer uma careta e jogar a tristeza pro outro lado da lua.",
        "ir para o meio da rua e mandar a tristeza pro outro lado do mar.",
        "apanhar a primeira estrela, fazer alguma besteira, e mandar a tristeza pra longe.",
        "procurar o melhor amigo para um longo e apertado abraço."
      ],
      "answer": 0,
      "explanation": "O poema manda apanhar a primeira estrela e plantar bananeira (virar de cabeça para baixo), não apanhar a décima estrela nem plantar laranjeiras. As demais alternativas reproduzem ações do poema: careta, tristeza para o outro lado da lua/do mar, besteira e abraço no melhor amigo.",
      "optionExplanations": [
        "Correta: troca ‘primeira estrela’ por décima e ‘bananeira’ por laranjeiras.",
        "Incorreta: careta e tristeza para o outro lado da lua estão no poema.",
        "Incorreta: meio da rua e outro lado do mar estão no poema.",
        "Incorreta: primeira estrela, besteira e mandar a tristeza para longe estão no poema.",
        "Incorreta: o abraço no melhor amigo fecha o poema."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-011",
      "subject": "Raciocínio Lógico",
      "topic": "Porcentagem — comparação de descontos",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Média",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 11) No supermercado O Baratão está tendo um show de ofertas. Observe os cartazes: 1ª Opção — COMPRE da mesma marca 1 kg de arroz, 1 kg de feijão e 1 kg de carne E GANHE 7% de desconto no valor total da compra. 2ª Opção — COMPRE 1 kg de feijão da marca A, 1 kg de arroz da marca B e 1 kg de carne da marca C, E GANHE um desconto de 3% no quilo do arroz e 2% no quilo do feijão. Um cliente ficou em dúvida entre as duas opções. Sabendo que os valores de cada produto estão apresentados na tabela abaixo, a opção mais vantajosa para esse cliente é: ARROZ (kg): marca A R$ 4,30; marca B R$ 4,50; marca C R$ 5,00. FEIJÃO (kg): marca A R$ 5,20; marca B R$ 5,80; marca C R$ 5,18. CARNE (kg): marca A R$ 12,00; marca B R$ 12,00; marca C R$ 11,50.",
      "options": [
        "A 1ª opção é mais vantajosa pois independente da marca que ele escolher pagará um valor mais em conta do que a opção 2.",
        "A opção 1 é mais vantajosa se ele escolher comprar os produtos da marca A.",
        "A opção 2 é mais vantajosa pois o valor pago após a aplicação dos descontos fica inferior a qualquer marca que o cliente escolher se ele optar pela opção 1.",
        "A opção 2 é menos vantajosa porque o cliente terá apenas 5% de desconto.",
        "Tanto faz o cliente escolher a opção 1 ou a 2 pois não há distinção no valor total."
      ],
      "answer": 0,
      "explanation": "Opção 1 com 7% sobre o total: marca A (4,30+5,20+12,00)×0,93 = R$ 20,00; marca B (4,50+5,80+12,00)×0,93 = R$ 20,74; marca C (5,00+5,18+11,50)×0,93 = R$ 20,16. Opção 2: feijão A 5,20×0,98 + arroz B 4,50×0,97 + carne C 11,50 = R$ 20,96. Como até a marca mais cara da opção 1 fica abaixo de R$ 20,96, a 1ª opção vence qualquer que seja a marca.",
      "optionExplanations": [
        "Correta: as três marcas na opção 1 custam menos que a opção 2.",
        "Incorreta: a marca A é a mais barata, mas B e C também vencem a opção 2.",
        "Incorreta: a opção 2, R$ 20,96, é a mais cara de todas.",
        "Incorreta: os descontos incidem sobre itens diferentes, não somam 5% do total.",
        "Incorreta: os valores finais são diferentes."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-012",
      "subject": "Raciocínio Lógico",
      "topic": "Probabilidade sem reposição",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Média",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 12) Uma fábrica de parafusos produz 1200 parafusos a cada 6 horas e separa essa quantidade em 4 lotes. Em um dia houve uma pane nas instalações elétricas da fábrica ocasionando um defeito na espessura de 100 parafusos de um dos lotes. Retirando-se 2 parafusos sucessivamente ao acaso e sem reposição desse lote, a probabilidade aproximadamente de os parafusos apresentarem defeito é:",
      "options": [
        "8%",
        "11%",
        "15%",
        "18%",
        "21%"
      ],
      "answer": 1,
      "explanation": "Cada lote tem 1200÷4 = 300 parafusos, dos quais 100 defeituosos. Sem reposição: P = (100/300)×(99/299) ≈ 0,110, ou seja, aproximadamente 11%.",
      "optionExplanations": [
        "Incorreta: abaixo do valor calculado, cerca de 11%.",
        "Correta: (100/300)×(99/299) ≈ 11%.",
        "Incorreta: superestima a probabilidade conjunta.",
        "Incorreta: muito acima do cálculo sem reposição.",
        "Incorreta: corresponderia a outra proporção de defeituosos."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-013",
      "subject": "Raciocínio Lógico",
      "topic": "Frações e conjuntos",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 13) A Comic Con Experience (também conhecida apenas como CCXP) é um evento brasileiro de cultura pop nos moldes da San Diego Comic-Con. Em uma pesquisa feita na Comic Con com 150 pessoas sobre a preferência entre Marvel e DC, 62 pessoas preferem a Marvel e 2/5 das pessoas preferem DC. Sabendo que nenhuma das pessoas prefere as duas editoras, o número de pessoas que não prefere nem Marvel e nem DC é:",
      "options": [
        "18",
        "20",
        "22",
        "26",
        "28"
      ],
      "answer": 4,
      "explanation": "Preferem DC: 2/5 de 150 = 60 pessoas. Como ninguém prefere as duas, quem não prefere nenhuma é 150 − 62 − 60 = 28.",
      "optionExplanations": [
        "Incorreta: não corresponde a 150 − 62 − 60.",
        "Incorreta: não corresponde a 150 − 62 − 60.",
        "Incorreta: não corresponde a 150 − 62 − 60.",
        "Incorreta: fica duas pessoas abaixo do resultado.",
        "Correta: 150 − 62 − 60 = 28."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-016",
      "subject": "Atualidades",
      "topic": "Congresso Nacional — composição",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 16) As eleições gerais no Brasil em 2022 estão agendadas para o dia 2 de outubro, em primeiro turno, e 30 de outubro em segundo turno, onde houver. Nesses dias, serão eleitos o presidente, o vice-presidente e o Congresso Nacional. Atualmente, o Congresso Nacional é composto por:",
      "options": [
        "458 deputados e 80 senadores",
        "513 deputados e 81 senadores",
        "523 deputados e 85 senadores",
        "533 deputados e 90 senadores",
        "550 deputados e 85 senadores"
      ],
      "answer": 1,
      "explanation": "A Câmara dos Deputados tem 513 deputados federais e o Senado Federal tem 81 senadores, três por estado e pelo Distrito Federal (27 unidades × 3). Os demais números não correspondem à composição constitucional das duas Casas.",
      "optionExplanations": [
        "Incorreta: subestima deputados e senadores.",
        "Correta: 513 deputados e 81 senadores.",
        "Incorreta: ambos os números estão acima dos reais.",
        "Incorreta: ambos os números estão acima dos reais.",
        "Incorreta: ambos os números estão acima dos reais."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-017",
      "subject": "Atualidades",
      "topic": "Fernando de Noronha — natureza jurídica",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 17) “A protocolização de uma ação no STF por parte do Governo Federal pedindo a federalização do arquipélago de Fernando de Noronha e a reação ‘irônica’ do estado de Pernambuco, que há 34 anos ‘retomou’ o domínio da ilha, foram mais um capítulo de uma ideia antiga do presidente Jair Bolsonaro (PL), que cria atritos com o estado nordestino.” (UOL, 26/03/2022) Atualmente, o arquipélago Fernando de Noronha está enquadrado juridicamente como:",
      "options": [
        "Município do Estado de Pernambuco",
        "Distrito Estadual",
        "Território federal",
        "Bacia hidrográfica",
        "Reserva oceanográfica"
      ],
      "answer": 1,
      "explanation": "Desde a Constituição de 1988, Fernando de Noronha é distrito estadual de Pernambuco, administrado por administrador-geral nomeado pelo governador. Não é município, deixou de ser território federal com a redemocratização e as demais opções são categorias ambientais/hidrográficas, não a natureza jurídico-administrativa do arquipélago.",
      "optionExplanations": [
        "Incorreta: Noronha não é município, não tem prefeito nem câmara.",
        "Correta: é distrito estadual de Pernambuco.",
        "Incorreta: o antigo território federal foi extinto em 1988.",
        "Incorreta: bacia hidrográfica não é enquadramento administrativo.",
        "Incorreta: reserva ambiental não define sua natureza jurídica."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-018",
      "subject": "Atualidades",
      "topic": "Guerra da Ucrânia — Zelensky",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 18) A invasão da Ucrânia pela Rússia completou dois meses neste domingo (24). O exército de Vladimir Putin invadiu a Ucrânia em 24 de fevereiro e desde então Volodymyr Zelensky, presidente ucraniano, ganhou mais espaço na mídia e na diplomacia internacional. Antes de ser presidente da Ucrânia, qual era a profissão de Volodymyr Zelensky?",
      "options": [
        "Médico",
        "Diplomata",
        "Comediante",
        "Engenheiro",
        "Aviador"
      ],
      "answer": 2,
      "explanation": "Zelensky era ator e comediante, conhecido por interpretar um professor que vira presidente na série ‘Servo do Povo’, antes de se eleger presidente da Ucrânia em 2019. Não exerceu medicina, diplomacia, engenharia ou aviação.",
      "optionExplanations": [
        "Incorreta: Zelensky não era médico.",
        "Incorreta: não era diplomata de carreira.",
        "Correta: era comediante e ator de televisão.",
        "Incorreta: não era engenheiro.",
        "Incorreta: não era aviador."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-019",
      "subject": "Atualidades",
      "topic": "Academia Brasileira de Letras — novos membros",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Difícil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 19) Em 2021, a Academia Brasileira de Letras (ABL) ganhou cinco novos membros. A academia é composta de 40 integrantes. Neste ano, a ABL também elegeu um novo presidente. Assinale a alternativa que indica quem foram os dois últimos membros a tomarem posse na Academia Brasileira de Letras:",
      "options": [
        "Fernanda Montenegro e Eduardo Gianetti;",
        "Paulo Niemeyer Filho e José Paulo Cavalcanti;",
        "Eduardo Gianetti e Paulo Niemeyer Filho;",
        "Fernanda Montenegro e Gilberto Gil;",
        "Gilberto Gil e José Paulo Cavalcanti."
      ],
      "answer": 3,
      "explanation": "No ciclo de eleições de 2021 da ABL, os nomes consagrados por último foram Fernanda Montenegro e Gilberto Gil, eleitos em novembro de 2021 (com posses em 2022), ao lado de Eduardo Giannetti, Paulo Niemeyer Filho e José Paulo Cavalcanti, eleitos meses antes. Ressalva: a banca fala em ‘tomarem posse’, mas o marco de 2021 é o da eleição.",
      "optionExplanations": [
        "Incorreta: Giannetti foi eleito antes, em junho de 2021.",
        "Incorreta: Niemeyer Filho e Cavalcanti foram eleitos antes.",
        "Incorreta: ambos foram eleitos antes de novembro de 2021.",
        "Correta: Fernanda Montenegro e Gilberto Gil fecharam o ciclo de 2021.",
        "Incorreta: Cavalcanti foi eleito antes; falta Fernanda Montenegro."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-020",
      "subject": "Atualidades",
      "topic": "STF — indicação de ministro",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 20) O presidente Jair Bolsonaro, no mês de julho de 2021, indicou o ex-advogado-geral da União e ex-ministro da Justiça para compor a 11ª vaga de Ministro do Supremo Tribunal Federal. O Chefe do Poder Executivo afirmou que o novo ocupante da Suprema Corte seria um jurista “terrivelmente evangélico”. Assinale a alternativa que apresenta o nome deste jurista:",
      "options": [
        "Marco Aurélio Mello",
        "André Mendonça",
        "Kassio Nunes Marques",
        "Marcos Pontes",
        "José Levi Mello"
      ],
      "answer": 1,
      "explanation": "O indicado foi André Mendonça, ex-advogado-geral da União e ex-ministro da Justiça, aprovado pelo Senado e empossado no STF em dezembro de 2021, na vaga de Marco Aurélio Mello. Kassio Nunes Marques foi a indicação anterior; Marcos Pontes era ministro da Ciência e Tecnologia e José Levi Mello foi advogado-geral interino.",
      "optionExplanations": [
        "Incorreta: Marco Aurélio era o ministro que se aposentava e abriu a vaga.",
        "Correta: André Mendonça foi o indicado ‘terrivelmente evangélico’.",
        "Incorreta: Kassio Nunes Marques foi indicado em 2020, para outra vaga.",
        "Incorreta: Marcos Pontes não foi indicado ao STF.",
        "Incorreta: José Levi Mello não foi o indicado à vaga."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-021",
      "subject": "Redação Oficial",
      "topic": "Ata — registro de sessão solene",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 21) O artigo 11, §2º da Lei Orgânica Municipal de Afogados da Ingazeira estabelece: “Art. 11. A Câmara Municipal reunir-se-á anualmente, na sua sede ou local aprovado pela maioria absoluta dos seus membros, no período de 1 (um) de fevereiro a 17 (dezessete) de dezembro, em sessões ordinárias, extraordinárias ou solenes, conforme dispuser o seu Regimento Interno. § 2º No primeiro ano da Legislatura, a Câmara Municipal reunir-se-á, em sessão solene, sob a presidência do Vereador mais votado, no dia primeiro de janeiro, a partir das 13 horas, para a posse dos Vereadores, Prefeito, Vice-prefeito e eleição da mesa.” O documento que registra resumidamente e com clareza os atos relativos às formalidades contidas no §2º do art. 11 trata-se de:",
      "options": [
        "Ofício",
        "Memorando",
        "Ata",
        "Certidão",
        "Carta de posse"
      ],
      "answer": 2,
      "explanation": "A ata é o documento que registra, de forma resumida e fiel, os atos e deliberações de uma reunião ou sessão, como a sessão solene de posse e eleição da Mesa. Ofício e memorando comunicam, certidão atesta fato a pedido do interessado e ‘carta de posse’ não é o registro da sessão.",
      "optionExplanations": [
        "Incorreta: ofício comunica entre autoridades, não registra a sessão.",
        "Incorreta: memorando é comunicação interna, não registro de atos.",
        "Correta: a ata registra os atos da sessão solene de posse.",
        "Incorreta: certidão atesta fato, não narra a sessão.",
        "Incorreta: não é o documento de registro da sessão."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-023",
      "subject": "Redação Oficial",
      "topic": "Ofício — comunicação do prefeito às unidades",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Média",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 23) O art. 39 da Lei Orgânica Municipal de Afogados da Ingazeira estabelece: “O Poder Executivo é exercido pelo Prefeito, auxiliado pelos Secretários Municipais ou Diretores e pelos responsáveis pelos órgãos de administração direta e indireta.” No dia seguinte à posse, o prefeito de Afogados da Ingazeira emitiu documento interno a todas as unidades administrativas, com o objetivo de solicitar a todos que fossem adotadas medidas de contenção de gastos, notadamente no consumo de energia elétrica. Identifique qual o documento abaixo foi direcionado às autoridades internas e de mesmo nível:",
      "options": [
        "Memorando",
        "Ofício",
        "Circular",
        "Ordem de serviço",
        "Requerimento"
      ],
      "answer": 1,
      "explanation": "Gabarito definitivo: ofício, a comunicação oficial expedida pelo prefeito às autoridades e unidades da administração. Na prática da redação oficial, o memorando é comunicação interna entre unidades do mesmo órgão e a circular alcança vários destinatários com o mesmo texto; a banca, porém, classificou o expediente do chefe do Executivo como ofício. Ordem de serviço determina execução de tarefa e requerimento é pedido do interessado à autoridade.",
      "optionExplanations": [
        "Incorreta: memorando é comunicação interna rotineira, não foi o gabarito.",
        "Correta: ofício é o expediente oficial do prefeito às unidades.",
        "Incorreta: circular não foi a classificação adotada pela banca.",
        "Incorreta: ordem de serviço manda executar tarefa específica.",
        "Incorreta: requerimento é pedido dirigido à autoridade."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-024",
      "subject": "Redação Oficial",
      "topic": "Pronome de tratamento — prefeito",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Média",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 24) Em sessão ordinária, a Câmara de Afogados da Ingazeira aprovou por unanimidade projetos de lei de autoria do Poder Executivo, dispondo sobre criação de cargos na estrutura administrativa do Município. Em decorrência da aprovação, o Presidente da Câmara encaminhou expediente ao Prefeito comunicando a decisão do Poder Legislativo. Com base na redação oficial, qual o tratamento e vocativo endereçado ao Chefe do Poder Executivo?",
      "options": [
        "Excelência – Exmo. Sr. Prefeito",
        "Senhor – Ilmo. Sr. Prefeito",
        "Senhor Prefeito – Ilmo. Prefeito",
        "Vossa Excelência – V. Exa.",
        "Excelência – Exmo. Sr."
      ],
      "answer": 0,
      "explanation": "Gabarito definitivo: ‘Excelência – Exmo. Sr. Prefeito’. Prefeitos recebem tratamento de Vossa Excelência, abreviado Exmo. Sr. no endereçamento, e não ‘Ilmo.’ (ilustríssimo), reservado a particulares e autoridades sem esse tratamento. Ressalva de estudo: pelo Manual de Redação da Presidência, o vocativo usual é ‘Senhor Prefeito’, com tratamento ‘Vossa Excelência’ no corpo do texto.",
      "optionExplanations": [
        "Correta: é a forma do gabarito, com tratamento de Excelência ao prefeito.",
        "Incorreta: ‘Ilmo.’ não é o tratamento devido a prefeito.",
        "Incorreta: mistura vocativo com ‘Ilmo.’, inadequado ao cargo.",
        "Incorreta: repete o tratamento sem identificar o cargo no vocativo.",
        "Incorreta: omite o cargo, ‘Prefeito’, no endereçamento."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-026",
      "subject": "Redação Oficial",
      "topic": "Signatário — autoridade interina",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Média",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 26) Tendo por base as modernas regras de Redação Oficial, na identificação do signatário de documento oficial, depois do nome do cargo, é possível utilizar o termo:",
      "options": [
        "Interino",
        "Impedido",
        "Vacância",
        "Em licença",
        "Em férias."
      ],
      "answer": 0,
      "explanation": "Quem exerce temporariamente o cargo assina com o nome do cargo seguido de ‘interino’ (ex.: Secretário Municipal Interino), indicando a substituição. ‘Impedido’, ‘vacância’, ‘em licença’ e ‘em férias’ descrevem a situação do titular, não a qualidade de quem assina.",
      "optionExplanations": [
        "Correta: ‘interino’ identifica quem exerce o cargo temporariamente.",
        "Incorreta: impedimento é situação do titular, não do signatário.",
        "Incorreta: vacância indica cargo vago, não quem assina.",
        "Incorreta: licença é afastamento do titular.",
        "Incorreta: férias são afastamento do titular."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-027",
      "subject": "Arquivologia",
      "topic": "Características dos arquivos",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 27) A principal finalidade dos arquivos é servir à administração e possui como função principal tornar disponíveis as informações contidas no acervo documental, constituindo-se, com o decorrer do tempo, em base para o conhecimento da história. Sobre a arquivologia, assinale a alternativa correta:",
      "options": [
        "O arquivo conserva documentos para fins culturais;",
        "Os arquivos existem em numerosos exemplares;",
        "Os arquivos possuem classificação padronizada;",
        "Os arquivos são colecionados e adquiridos por meio de compra, doação ou permuta",
        "No arquivo os documentos existem em um único exemplar ou em limitado número de cópia."
      ],
      "answer": 4,
      "explanation": "Documentos de arquivo nascem da atividade do órgão e existem, em regra, em exemplar único ou em número limitado de cópias, ao contrário de livros de biblioteca, produzidos em tiragem. A finalidade primeira é administrativa (a cultural é derivada), a classificação segue o plano do órgão produtor e arquivos não são colecionados por compra ou doação como acervo museológico/bibliográfico.",
      "optionExplanations": [
        "Incorreta: a finalidade primária é administrativa, não cultural.",
        "Incorreta: documentos de arquivo não existem em numerosos exemplares.",
        "Incorreta: a classificação é a do órgão produtor, sem padrão único universal.",
        "Incorreta: isso descreve coleção de biblioteca/museu, não arquivo.",
        "Correta: exemplar único ou número limitado de cópias."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-028",
      "subject": "Direito Administrativo",
      "topic": "Atos administrativos — presunção de legitimidade",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 28) “Ato administrativo é a manifestação de vontade do Estado, por seus representantes, no exercício regular de suas funções, ou por qualquer pessoa que detenha, nas mãos, fração de poder reconhecido pelo Estado, que tem por finalidade imediata criar, reconhecer, modificar, resguardar ou extinguir situações jurídicas subjetivas, em matéria administrativa” (José Cretella Júnior). Neste sentido, os atos se pressupõem legítimos ou verdadeiros, desde sua edição, até prova em contrário e corresponde ao atributo:",
      "options": [
        "Autoexecutoriedade",
        "Presunção de legitimidade",
        "Impessoalidade",
        "eficiência",
        "imperatividade"
      ],
      "answer": 1,
      "explanation": "Presunção de legitimidade (e veracidade) é o atributo pelo qual o ato administrativo se presume conforme o direito e verdadeiro desde a edição, até prova em contrário, cabendo a quem impugna demonstrar o vício. Autoexecutoriedade é executar sem ordem judicial, imperatividade é impor-se a terceiros, e impessoalidade e eficiência são princípios do art. 37 da Constituição.",
      "optionExplanations": [
        "Incorreta: autoexecutoriedade é executar o ato sem intervenção judicial.",
        "Correta: presumir-se legítimo até prova em contrário é a presunção de legitimidade.",
        "Incorreta: impessoalidade é princípio constitucional, não esse atributo.",
        "Incorreta: eficiência é princípio constitucional, não esse atributo.",
        "Incorreta: imperatividade é a imposição do ato a terceiros."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-029",
      "subject": "Direito Administrativo",
      "topic": "Licitações — inexigibilidade para artista",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Média",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 29) “É fato que o carnaval une povos e valoriza tradições há gerações em Afogados da Ingazeira, conhecida como a terra dos tabaqueiros, no Sertão do Pajeú. Com a pandemia, não haverá festejos ou blocos nas ruas, somente silêncio nas avenidas.” Considerando o fim da pandemia, tem como certo o retorno das festividades nos próximos anos, deste modo, para contratar trios elétricos e artistas para as festividades vindouras, qual o procedimento licitatório que deverá ser adotado?",
      "options": [
        "Concorrência",
        "Pregão",
        "Tomada de preços",
        "Dispensa de licitação",
        "Inexigibilidade de licitação."
      ],
      "answer": 4,
      "explanation": "A contratação de artista consagrado pela crítica ou pela opinião pública, diretamente ou por empresário exclusivo, é hipótese clássica de inexigibilidade por inviabilidade de competição (art. 25, III, da Lei nº 8.666/1993, vigente à época; hoje art. 74, II, da Lei nº 14.133/2021). Concorrência, pregão e tomada de preços pressupõem competição possível, e dispensa é o rol taxativo de situações em que licitar é possível, mas afastado por lei.",
      "optionExplanations": [
        "Incorreta: concorrência pressupõe competição entre interessados.",
        "Incorreta: pregão é para bens e serviços comuns, não artista consagrado.",
        "Incorreta: tomada de preços também pressupõe competição.",
        "Incorreta: artista consagrado é inexigibilidade, não dispensa.",
        "Correta: inviabilidade de competição para artista consagrado."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-030",
      "subject": "Administração Geral",
      "topic": "Níveis organizacionais",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 30) As políticas organizacionais são normas/regras orientadoras do comportamento para o auxílio no alcance das metas e objetivos. Deste modo, assinale a alternativa correta sobre os níveis organizacionais da Administração.",
      "options": [
        "O nível estratégico é o nível mais alto da hierarquia, refere-se ao nível em que se tem uma visão sistêmica, global, geral e integrada da organização.",
        "O nível operacional é quem delineia as várias partes da organização, como os departamentos ou divisões no médio prazo.",
        "O nível institucional é focado para o curto prazo e está relacionado às atividades cotidianas da administração.",
        "As atividades do nível operacional e tático estão mais voltadas para a eficácia organizacional e as atividades do nível estratégico estão voltadas para a eficiência organizacional;",
        "O nível tático é quem define os cargos e tarefas de cada função na organização."
      ],
      "answer": 0,
      "explanation": "O nível estratégico/institucional, no topo, enxerga a organização como um todo e define rumos de longo prazo. O nível tático traduz as diretrizes em planos por departamento, no médio prazo, e o operacional executa tarefas e rotinas de curto prazo; por isso as demais alternativas trocam os papéis dos níveis.",
      "optionExplanations": [
        "Correta: estratégico é o topo, com visão global e integrada.",
        "Incorreta: delinear departamentos no médio prazo é papel do nível tático.",
        "Incorreta: o institucional é de longo prazo, não das rotinas diárias.",
        "Incorreta: inverte eficácia e eficiência entre os níveis.",
        "Incorreta: definir cargos e tarefas é desenho operacional, não do nível tático."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-031",
      "subject": "Informática",
      "topic": "Segurança — autenticação de dois fatores",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 31) Qual recurso utilizado para aumentar a proteção e evitar acessos indevidos em contas, onde houveram vazamento de dados ou perda de dispositivos?",
      "options": [
        "Proteção contra phishing",
        "Proteção contra malware e spam",
        "Alertas para Infra de TI",
        "Autenticação de dois fatores",
        "Proteção Avançada em Cibersegurança"
      ],
      "answer": 3,
      "explanation": "A autenticação de dois fatores exige, além da senha, um segundo elemento (código no celular, chave, biometria), de modo que o vazamento da senha ou a perda de um dispositivo não basta para invadir a conta. Antiphishing e antimalware atacam outros vetores e alertas apenas notificam.",
      "optionExplanations": [
        "Incorreta: antiphishing combate páginas e mensagens falsas.",
        "Incorreta: antimalware combate programas maliciosos e spam.",
        "Incorreta: alertas notificam, não bloqueiam o acesso indevido.",
        "Correta: o segundo fator protege mesmo com senha vazada.",
        "Incorreta: é rótulo genérico, não o recurso descrito."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-032",
      "subject": "Informática",
      "topic": "Zoom — videoconferência",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 32) No que concerne ao aplicativo Zoom, considere: I. É um serviço de videoconferência baseado em nuvem. II. É um aplicativo que permite realizar reuniões virtuais. III. Não há possibilidade de utilização em smartphones. IV. Não há sistema de segurança criptografado com proteção por senha. V. Só é permitido realização de chamadas individualizadas. É correto o que consta APENAS em:",
      "options": [
        "I e III",
        "III e IV",
        "II e III",
        "I e II",
        "II e V"
      ],
      "answer": 3,
      "explanation": "O Zoom é plataforma de videoconferência em nuvem para reuniões virtuais (I e II). É falso que não rode em smartphones, que não tenha criptografia e senha de reunião, e que só permita chamadas individuais: há aplicativos móveis, recursos de segurança e reuniões com muitos participantes.",
      "optionExplanations": [
        "Incorreta: III é falsa, há aplicativo para smartphones.",
        "Incorreta: III e IV são falsas.",
        "Incorreta: III é falsa e falta I, verdadeira.",
        "Correta: apenas I e II descrevem o Zoom.",
        "Incorreta: V é falsa, há reuniões com muitos participantes."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-034",
      "subject": "Informática",
      "topic": "LGPD — aviso de privacidade",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 34) Considerando a Lei Geral de Proteção de Dados Pessoais, qual a necessidade do aviso de privacidade ao acessar um site?",
      "options": [
        "Informar ao titular de forma clara com comunicação objetiva sobre quais dados pessoais são tratados.",
        "Evitar a transparência na comunicação entre o titular e agente de tratamento da informação",
        "Não atender exigências de órgãos e entidades públicas",
        "Informar login e senha do usuário",
        "Descumprimento do previsto no Art. 9º da LGPD"
      ],
      "answer": 0,
      "explanation": "Pelo princípio da transparência e pelo art. 9º da LGPD (Lei nº 13.709/2018), o titular tem direito a informações claras e acessíveis sobre o tratamento dos seus dados; o aviso de privacidade cumpre esse dever. Ele não serve para ocultar informações, descumprir exigências nem expor credenciais do usuário.",
      "optionExplanations": [
        "Correta: informa com clareza quais dados são tratados.",
        "Incorreta: a LGPD exige transparência, não o contrário.",
        "Incorreta: o aviso atende exigências legais, não as descumpre.",
        "Incorreta: login e senha nunca devem ser expostos.",
        "Incorreta: o aviso cumpre o art. 9º, não o descumpre."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-035",
      "subject": "Informática",
      "topic": "Hardware e software",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 35) Considerando que hardware é um termo técnico para definir a parte física de computadores, dentre os itens abaixo, o que não é um hardware:",
      "options": [
        "Placa de rede",
        "HD SSD",
        "HD SATA",
        "Microsoft Edge",
        "Processador"
      ],
      "answer": 3,
      "explanation": "Placa de rede, SSD, HD SATA e processador são componentes físicos. O Microsoft Edge é um navegador, ou seja, software, programa que roda sobre o hardware.",
      "optionExplanations": [
        "Incorreta: placa de rede é componente físico.",
        "Incorreta: SSD é dispositivo físico de armazenamento.",
        "Incorreta: HD SATA é dispositivo físico de armazenamento.",
        "Correta: Edge é navegador, software.",
        "Incorreta: processador é o componente físico central."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-036",
      "subject": "Informática",
      "topic": "Atalhos de teclado — localizar",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 36) Qual é a combinação de teclas que permite fazer buscas em navegadores como Opera, Chrome, Firefox e Edge com configuração padrão?",
      "options": [
        "Ctrl + ALT + F",
        "Ctrl + S",
        "Ctrl + F",
        "Ctrl + P",
        "Ctrl + 1"
      ],
      "answer": 2,
      "explanation": "Ctrl+F abre a busca de texto na página nos principais navegadores. Ctrl+S salva a página, Ctrl+P imprime e Ctrl+1 alterna para a primeira aba; Ctrl+Alt+F não é o atalho padrão de localizar.",
      "optionExplanations": [
        "Incorreta: não é o atalho padrão de busca na página.",
        "Incorreta: Ctrl+S salva a página.",
        "Correta: Ctrl+F localiza texto na página.",
        "Incorreta: Ctrl+P abre a impressão.",
        "Incorreta: Ctrl+1 vai para a primeira aba."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-037",
      "subject": "Informática",
      "topic": "Software — identificação",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 37) Considerando a definição de Software, qual item abaixo não representa um:",
      "options": [
        "Notepad",
        "Microsoft Excel",
        "HD SSD",
        "Winrar",
        "Adobe Photoshop"
      ],
      "answer": 2,
      "explanation": "Notepad, Excel, WinRAR e Photoshop são programas (software). HD SSD é dispositivo físico de armazenamento, portanto hardware.",
      "optionExplanations": [
        "Incorreta: Notepad é editor de texto, software.",
        "Incorreta: Excel é planilha eletrônica, software.",
        "Correta: SSD é hardware de armazenamento.",
        "Incorreta: WinRAR é compactador, software.",
        "Incorreta: Photoshop é editor de imagens, software."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-038",
      "subject": "Informática",
      "topic": "Redes sem fio — Wi-Fi",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 38) A tecnologia de comunicação que geralmente é transmitida através de frequências de rádio, infravermelhos e não faz uso de cabos é:",
      "options": [
        "Intranet",
        "Wireless Fidelity",
        "WiFi Média",
        "Extranet",
        "Internet"
      ],
      "answer": 1,
      "explanation": "Wireless Fidelity é o nome por extenso do Wi-Fi, tecnologia de rede local sem fio por radiofrequência. Intranet e extranet são redes privadas (interna e estendida a parceiros), internet é a rede mundial e ‘WiFi Média’ não é tecnologia existente.",
      "optionExplanations": [
        "Incorreta: intranet é rede privada interna, pode ser cabeada.",
        "Correta: Wireless Fidelity é o Wi-Fi, sem cabos.",
        "Incorreta: ‘WiFi Média’ não é tecnologia reconhecida.",
        "Incorreta: extranet é extensão da intranet a parceiros.",
        "Incorreta: internet é a rede mundial, não a tecnologia sem fio local."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-039",
      "subject": "Informática",
      "topic": "Software livre — suíte de escritório",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 39) Qual software equivalente ao Microsoft Office para ser utilizado em ambiente de software livre?",
      "options": [
        "BROffice",
        "Microsoft Office",
        "Google Forms",
        "Windows 10",
        "Adobe Creative Cloud"
      ],
      "answer": 0,
      "explanation": "O BrOffice (hoje LibreOffice) é a suíte de escritório livre equivalente ao Microsoft Office, com editor de texto, planilha e apresentações. O próprio Office e a Adobe Creative Cloud são proprietários, Google Forms é ferramenta de formulários e Windows 10 é sistema operacional.",
      "optionExplanations": [
        "Correta: BrOffice/LibreOffice é a suíte livre equivalente.",
        "Incorreta: é o próprio Office proprietário, não a alternativa livre.",
        "Incorreta: Forms cria formulários, não substitui a suíte.",
        "Incorreta: Windows 10 é sistema operacional proprietário.",
        "Incorreta: Creative Cloud é suíte proprietária de design."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "afogados-ingazeira2022-tecnico-administrativo-040",
      "subject": "Informática",
      "topic": "Google Docs — computação em nuvem",
      "banca": "CONTEMAX",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Média",
      "question": "(Câmara de Afogados da Ingazeira-PE 2022 — Técnico Administrativo, CONTEMAX, questão 40) Sobre o pacote de aplicativos do Google baseado em AJAX, podemos afirmar que: I. O Google Docs funciona de forma síncrona e assíncrona, on-line para acessar dados em nuvens e off-line através de aplicativos de extensão instaladas diretamente do Google. II. O Google Docs permite portabilidade de documentos, viabilizando a edição do mesmo documento por mais de um usuário. III. O Google Docs não pode ser utilizado de forma gratuita. IV. O Google Docs não é baseado em armazenamento em nuvem. V. O Google Docs permite compartilhamento de arquivos via link. É correto o que consta APENAS em:",
      "options": [
        "I, II e V",
        "I, III e IV",
        "I e II, IV e V",
        "II, III, IV e V",
        "IV e V"
      ],
      "answer": 0,
      "explanation": "O Google Docs é serviço em nuvem, gratuito na conta pessoal, com edição colaborativa simultânea ou assíncrona, acesso off-line por extensões/aplicativos e compartilhamento por link (I, II e V). São falsas III, porque há uso gratuito, e IV, porque o armazenamento é justamente em nuvem.",
      "optionExplanations": [
        "Correta: I, II e V descrevem o Google Docs.",
        "Incorreta: III e IV são falsas.",
        "Incorreta: inclui IV, falsa, pois o Docs é baseado em nuvem.",
        "Incorreta: inclui III e IV, ambas falsas.",
        "Incorreta: inclui IV, falsa, e omite I e II, verdadeiras."
      ],
      "ano": 2022,
      "orgao": "Câmara Municipal de Afogados da Ingazeira-PE",
      "cargo": "Técnico Administrativo",
      "source": "Prova oficial Câmara Municipal de Afogados da Ingazeira-PE — Concurso Público nº 001/2022, Técnico Administrativo (nível médio), aplicada em 15/05/2022; caderno público e gabarito definitivo da CONTEMAX Consultoria divulgado em 26/05/2022, com questões 4, 14, 15, 22, 25 e 33 anuladas",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/87559/contemax-2022-camara-de-afogados-da-ingazeira-pe-tecnico-administrativo-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    }
  ]
;
  window.GameGuessAcademyBankAfogadosIngazeira2022TecnicoAdministrativo = { questions };
  const v5 = window.GameGuessAcademyContentV5;
  if (v5 && Array.isArray(v5.questions)) v5.questions.push(...questions);
})();
