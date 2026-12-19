// Banco Iguaracy (PE) 2024 — ADM&TEC (Instituto de
// Administração e Tecnologia), Concurso Público da
// Prefeitura Municipal de Iguaracy-PE, Edital nº 01/2024,
// cargo Agente de Limpeza (nível fundamental), prova
// objetiva aplicada em 15/12/2024, com 40 questões de
// múltipla escolha (A-D): 20 Conhecimentos Específicos
// (limpeza, EPIs, resíduos e coleta seletiva) e 20
// Conhecimentos Gerais (Língua Portuguesa sobre os textos
// "O Homem Trocado", de Luis Fernando Verissimo, e
// Consciência Negra/Lei nº 14.759/2023, e Matemática).
// Cargo ainda sem banco na main (conferido na lista de
// academy-bank-*.js antes da importação: 223 arquivos; o
// único banco de Iguaracy é o de Agente Administrativo
// 2024, nível médio, cujo núcleo de Conhecimentos Gerais
// é outro — 21 a 32 anuladas e matemática 33 a 40
// distinta —, sem duplicidade com este núcleo de nível
// fundamental, compartilhado apenas com cargos
// fundamentais do mesmo certame ainda não importados).
// GABARITO: OFICIAL DEFINITIVO da ADM&TEC (pós-recursos),
// conferido questão a questão contra o caderno oficial:
// 1A 2C 3B 4A 5D 6D 7C 8A 9D 10C 11B 12A 13D 14B 15A 16C
// 17D 18C 19B 20A 21B 22D 23B 24A 25B 26B 27C 28D 29A
// 30D 31B 32C 33A 34B 35D 36C 37A 38C 39D 40D.
// Nenhuma questão anulada neste cargo. EXCLUSÃO (1 de
// 40): questão 31 (classes dos pronomes em frase com
// palavras sublinhadas no caderno), dependente de
// sublinhado não reproduzível com fidelidade a partir do
// texto extraído. Entraram 39 questões, mantida a
// numeração original nos ids. Os textos-base das
// questões 21 a 25 e 26 a 29 foram transcritos no
// enunciado. Explicações próprias do Game Guess,
// fundamentadas nas normas de segurança do trabalho
// (EPIs), na Lei nº 12.305/2010, na Resolução CONAMA
// nº 275/2001, na Lei nº 14.759/2023, na gramática e na
// matemática elementar.
(() => {
  'use strict';
  const questions = [
  {
    "id": "iguaracy2024-agente-limpeza-001",
    "subject": "Limpeza e Conservação",
    "topic": "Equipamentos de Proteção Individual (EPIs)",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 1) Em relação ao uso de Equipamentos de Proteção Individual (EPIs) na limpeza escolar, é CORRETO afirmar:",
    "options": [
      "Luvas de látex devem ser usadas em todas as atividades de limpeza para evitar contato direto com produtos químicos.",
      "Máscaras descartáveis são necessárias apenas para manuseio de produtos de baixa toxicidade.",
      "Protetores auriculares são obrigatórios em ambientes silenciosos.",
      "O uso de óculos de proteção é dispensável na limpeza de banheiros."
    ],
    "answer": 0,
    "explanation": "Entre as alternativas, a correta é o uso de luvas como barreira contra o contato direto com produtos químicos e sujeira (o material da luva deve ser o adequado ao produto, conforme a ficha de segurança). Máscaras protegem justamente contra produtos tóxicos e poeiras; protetores auriculares servem para ambientes ruidosos; e óculos são recomendados em banheiros, pelo risco de respingos.",
    "optionExplanations": [
      "Correta: luvas evitam o contato direto com produtos químicos e contaminantes.",
      "Incorreta: máscaras são necessárias sobretudo com produtos tóxicos, poeiras e aerossóis.",
      "Incorreta: protetor auricular é para ambientes com ruído excessivo, não silenciosos.",
      "Incorreta: óculos de proteção são recomendados contra respingos na limpeza de banheiros."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-002",
    "subject": "Limpeza e Conservação",
    "topic": "Higienização de ambientes escolares",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 2) Analise as afirmativas abaixo sobre os procedimentos de higienização em ambiente escolar: I. O uso de desinfetantes é essencial para superfícies em contato direto com alunos. II. A ventilação do ambiente após o uso de produtos químicos é recomendada. III. Produtos abrasivos são ideais para limpeza de superfícies sensíveis como bancadas de madeira. IV. Higienizar frequentemente áreas comuns, como maçanetas, é uma prática de prevenção de doenças. Estão CORRETAS as afirmativas:",
    "options": [
      "I e II, apenas.",
      "II e III, apenas.",
      "I, II e IV, apenas.",
      "I, II, III e IV."
    ],
    "answer": 2,
    "explanation": "I, II e IV estão corretas: desinfecção de superfícies de contato, ventilação após produtos químicos e higienização de maçanetas previnem doenças. III é falsa: abrasivos danificam superfícies sensíveis como madeira.",
    "optionExplanations": [
      "Incorreta: exclui a IV, verdadeira.",
      "Incorreta: inclui a III, falsa, e exclui I e IV.",
      "Correta: I, II e IV são verdadeiras; III é falsa.",
      "Incorreta: inclui a III, falsa."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-003",
    "subject": "Limpeza e Conservação",
    "topic": "Produtos de limpeza ácidos",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 3) Em relação aos produtos de limpeza ácidos, como desincrustantes, assinale a alternativa CORRETA.",
    "options": [
      "São adequados para limpeza de vidros e janelas.",
      "Devem ser diluídos em água para evitar danos à superfície e à saúde do operador.",
      "São recomendados para superfícies de madeira sem restrições.",
      "Podem ser aplicados diretamente em qualquer superfície."
    ],
    "answer": 1,
    "explanation": "Desincrustantes ácidos são corrosivos: devem ser diluídos conforme o rótulo, com EPIs, para não danificar superfícies nem agredir o operador. Não servem para vidros nem madeira sem restrições e não podem ser aplicados em qualquer superfície.",
    "optionExplanations": [
      "Incorreta: ácidos podem manchar vidros e esquadrias; para vidros usa-se limpa-vidros.",
      "Correta: a diluição indicada no rótulo protege a superfície e o operador.",
      "Incorreta: ácidos danificam a madeira.",
      "Incorreta: há superfícies incompatíveis, como mármore e madeira."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-004",
    "subject": "Limpeza e Conservação",
    "topic": "Higiene e armazenamento de produtos",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 4) Leia as afirmativas abaixo e marque V para verdadeiro e F para falso. ( ) A higiene das mãos é fundamental para evitar a transmissão de doenças no ambiente escolar. ( ) O uso de desinfetantes deve ser evitado em locais com circulação de alunos devido à toxicidade. ( ) Produtos de limpeza devem sempre ser armazenados em recipientes adequados e identificados. ( ) Resíduos de produtos de limpeza podem ser descartados em qualquer local. Assinale a alternativa que contém a sequência CORRETA.",
    "options": [
      "V, F, V, F",
      "V, V, F, F",
      "F, F, V, V",
      "V, F, V, V"
    ],
    "answer": 0,
    "explanation": "Higiene das mãos (V) e armazenamento identificado (V) são práticas corretas. Desinfetantes devem ser usados, com ventilação e fora do horário de maior circulação quando indicado (F), e resíduos químicos têm descarte próprio, nunca em qualquer local (F).",
    "optionExplanations": [
      "Correta: V, F, V, F.",
      "Incorreta: a segunda é falsa e a terceira é verdadeira.",
      "Incorreta: a primeira é verdadeira e a quarta é falsa.",
      "Incorreta: a quarta é falsa."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-005",
    "subject": "Limpeza e Conservação",
    "topic": "Descarte de resíduos sólidos",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 5) Sobre o descarte de resíduos sólidos em ambientes escolares, assinale a alternativa INCORRETA.",
    "options": [
      "Resíduos orgânicos devem ser descartados em recipientes próprios para coleta seletiva.",
      "Resíduos de limpeza devem ser armazenados em recipientes fechados antes do descarte.",
      "Lixos com materiais recicláveis devem ser separados adequadamente.",
      "É permitido descartar produtos de limpeza em esgotos comuns sem tratamento prévio."
    ],
    "answer": 3,
    "explanation": "A alternativa incorreta é a D: produtos de limpeza e seus resíduos não podem ser despejados em esgotos comuns sem tratamento, pois contaminam a água e o solo. As demais descrevem práticas corretas de coleta seletiva e armazenamento.",
    "optionExplanations": [
      "Correta como prática: orgânicos vão para recipiente próprio (lixeira marrom).",
      "Correta como prática: recipientes fechados evitam vazamento e contaminação.",
      "Correta como prática: recicláveis devem ser separados.",
      "Incorreta (é a resposta): descarte em esgoto comum sem tratamento é proibido."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-006",
    "subject": "Limpeza e Conservação",
    "topic": "Limpeza de banheiros",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 6) Qual das seguintes práticas é recomendada para a limpeza de banheiros em ambiente escolar?",
    "options": [
      "Utilizar vassouras comuns para todas as superfícies.",
      "Priorizar o uso de produtos perfumados, independente de sua função desinfetante.",
      "Evitar o uso de luvas para facilitar a agilidade no trabalho.",
      "Higienizar os pontos de contato, como torneiras e maçanetas, com desinfetantes adequados."
    ],
    "answer": 3,
    "explanation": "Torneiras e maçanetas são pontos de contato frequente e devem ser desinfetados. Vassouras comuns espalham contaminantes, perfume não substitui desinfecção e luvas são EPI obrigatório.",
    "optionExplanations": [
      "Incorreta: cada superfície pede utensílio próprio; vassoura comum espalha sujeira e microrganismos.",
      "Incorreta: o essencial é a ação desinfetante, não o perfume.",
      "Incorreta: luvas protegem contra contaminantes e produtos químicos.",
      "Correta: desinfetar pontos de contato é a prática recomendada."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-007",
    "subject": "Limpeza e Conservação",
    "topic": "Coleta seletiva",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 7) A finalidade da coleta seletiva em instituições de ensino é:",
    "options": [
      "Melhorar o ambiente visual das salas de aula.",
      "Facilitar o descarte de todos os resíduos em um único recipiente.",
      "Separar materiais recicláveis e orgânicos, promovendo sustentabilidade.",
      "Garantir que todos os resíduos sejam incinerados no local."
    ],
    "answer": 2,
    "explanation": "Coleta seletiva é a separação dos resíduos por tipo (recicláveis, orgânicos, rejeitos) para reaproveitamento e menor impacto ambiental, conforme a Política Nacional de Resíduos Sólidos (Lei nº 12.305/2010).",
    "optionExplanations": [
      "Incorreta: efeito visual não é a finalidade.",
      "Incorreta: é o oposto — separar, não misturar em um recipiente.",
      "Correta: separar recicláveis e orgânicos promove sustentabilidade.",
      "Incorreta: incineração no local não é finalidade nem prática permitida em escola."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-008",
    "subject": "Limpeza e Conservação",
    "topic": "Organização do local de trabalho",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 8) Analise as afirmativas sobre a organização do local de trabalho para agentes de limpeza educacional: I. Os equipamentos devem ser armazenados em local próprio e seguro. II. Produtos químicos devem ser guardados próximos a alimentos para facilitar o acesso. III. A organização do ambiente contribui para a segurança e eficiência do trabalho. IV. Ferramentas de limpeza podem ser deixadas no chão para uso rápido. Estão CORRETAS as afirmativas:",
    "options": [
      "I e III, apenas.",
      "II e IV, apenas.",
      "I, III e IV, apenas.",
      "II e III, apenas."
    ],
    "answer": 0,
    "explanation": "I e III estão corretas. II é falsa e perigosa: químicos nunca ficam perto de alimentos. IV é falsa: ferramentas no chão causam acidentes e contaminação.",
    "optionExplanations": [
      "Correta: I e III são verdadeiras.",
      "Incorreta: II e IV são falsas.",
      "Incorreta: inclui a IV, falsa.",
      "Incorreta: inclui a II, falsa, e exclui a I."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-009",
    "subject": "Limpeza e Conservação",
    "topic": "Higienização de equipamentos eletrônicos",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 9) Sobre a higienização de equipamentos eletrônicos em ambientes escolares, assinale a alternativa CORRETA.",
    "options": [
      "O uso de água em abundância é adequado para a limpeza de teclados e computadores.",
      "Produtos abrasivos são recomendados para a remoção de sujeira nos monitores.",
      "O álcool deve ser aplicado diretamente na tela do monitor para limpeza eficaz.",
      "Equipamentos eletrônicos devem ser desconectados antes da limpeza."
    ],
    "answer": 3,
    "explanation": "Antes de limpar eletrônicos, deve-se desligá-los e desconectá-los da tomada para evitar choque e curto-circuito. Água em abundância, abrasivos e álcool direto na tela danificam os equipamentos.",
    "optionExplanations": [
      "Incorreta: água danifica circuitos.",
      "Incorreta: abrasivos riscam a tela.",
      "Incorreta: o produto vai no pano, nunca direto na tela.",
      "Correta: desconectar antes da limpeza é a regra de segurança."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-010",
    "subject": "Limpeza e Conservação",
    "topic": "EPIs na varrição",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 10) Durante a varrição de calçadas em uma área com grande fluxo de pedestres, o uso de Equipamentos de Proteção Individual (EPIs) é essencial. Qual EPI é recomendado para proteger o sistema respiratório de poeiras em suspensão?",
    "options": [
      "Luvas de borracha.",
      "Protetores auriculares.",
      "Máscara contra poeira.",
      "Óculos de segurança."
    ],
    "answer": 2,
    "explanation": "A máscara contra poeira (respirador) protege as vias respiratórias das partículas em suspensão na varrição. Luvas protegem as mãos, protetores auriculares os ouvidos e óculos os olhos.",
    "optionExplanations": [
      "Incorreta: protege as mãos.",
      "Incorreta: protege a audição.",
      "Correta: máscara/respirador protege o sistema respiratório.",
      "Incorreta: protege os olhos."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-011",
    "subject": "Limpeza e Conservação",
    "topic": "Resíduos de serviços de saúde",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Médio",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 11) Sobre o descarte de resíduos hospitalares encontrados em vias públicas, assinale a alternativa CORRETA.",
    "options": [
      "Devem ser coletados e descartados como resíduos comuns.",
      "Precisam ser coletados e destinados a locais próprios para resíduos hospitalares.",
      "Podem ser queimados em aterros sanitários.",
      "Devem ser triturados antes do descarte."
    ],
    "answer": 1,
    "explanation": "Resíduos de serviços de saúde têm coleta, transporte e destinação próprios (tratamento específico), pelo risco biológico e químico. Não vão para o lixo comum, não são queimados em aterro nem triturados pelo agente de limpeza.",
    "optionExplanations": [
      "Incorreta: lixo comum não recebe resíduo hospitalar.",
      "Correta: destinação própria para resíduos de serviços de saúde.",
      "Incorreta: queima em aterro é proibida.",
      "Incorreta: triturar expõe o trabalhador a perfurocortantes e patógenos."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-012",
    "subject": "Limpeza e Conservação",
    "topic": "Capinação e roçagem",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 12) Analise as afirmativas abaixo sobre os procedimentos de capinação e roçagem: I. A roçagem pode ser feita em qualquer local, independentemente da presença de pessoas. II. A capinação é indicada para remoção de vegetação em calçadas e áreas de concreto. III. Ferramentas de roçagem devem ser inspecionadas antes do uso. IV. O uso de botas de segurança é essencial para evitar acidentes com ferramentas de corte. Estão CORRETAS as afirmativas:",
    "options": [
      "II, III e IV, apenas.",
      "I e III, apenas.",
      "I, II e IV, apenas.",
      "II e III, apenas."
    ],
    "answer": 0,
    "explanation": "II, III e IV estão corretas. I é falsa: roçagem exige isolamento da área, pois projeta pedras e detritos que podem ferir pessoas próximas.",
    "optionExplanations": [
      "Correta: II, III e IV são verdadeiras.",
      "Incorreta: inclui a I, falsa, e exclui II e IV.",
      "Incorreta: inclui a I, falsa.",
      "Incorreta: exclui a IV, verdadeira."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-013",
    "subject": "Limpeza e Conservação",
    "topic": "Coleta seletiva — cores das lixeiras",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 13) A coleta seletiva é importante para o meio ambiente. Acerca do tema, o seguinte resíduo deve ser descartado na lixeira vermelha:",
    "options": [
      "Papelão.",
      "Metal.",
      "Vidro.",
      "Plástico."
    ],
    "answer": 3,
    "explanation": "No código de cores da coleta seletiva (Resolução CONAMA nº 275/2001): azul = papel/papelão, vermelho = plástico, verde = vidro, amarelo = metal e marrom = orgânicos.",
    "optionExplanations": [
      "Incorreta: papelão vai na lixeira azul.",
      "Incorreta: metal vai na lixeira amarela.",
      "Incorreta: vidro vai na lixeira verde.",
      "Correta: vermelho é a cor do plástico."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-014",
    "subject": "Limpeza e Conservação",
    "topic": "Limpeza de bocas-de-lobo e bueiros",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 14) Sobre o procedimento de limpeza de bocas-de-lobo ou bueiros, podemos afirmar:",
    "options": [
      "Deve ser feito apenas durante o período da noite.",
      "Exige o uso de máscaras e luvas para evitar contaminações.",
      "Não é necessário o uso de EPIs, pois o risco de contaminação é mínimo.",
      "A água pode ser jogada diretamente no bueiro após a limpeza."
    ],
    "answer": 1,
    "explanation": "Bueiros concentram esgoto, lixo e microrganismos: máscaras, luvas e demais EPIs são indispensáveis. Não há regra de só limpar à noite e o material retirado não deve ser empurrado de volta para a rede de drenagem.",
    "optionExplanations": [
      "Incorreta: o horário segue a programação do serviço, com sinalização da via.",
      "Correta: EPIs protegem contra a contaminação presente nos bueiros.",
      "Incorreta: o risco de contaminação é alto.",
      "Incorreta: o resíduo deve ser recolhido e destinado corretamente, não devolvido ao bueiro."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-015",
    "subject": "Limpeza e Conservação",
    "topic": "Resíduos sólidos e meio ambiente",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 15) Leia as afirmativas abaixo e marque V para verdadeiro e F para falso: ( ) A qualidade da água é um fator importante no controle de doenças. ( ) Resíduos de construção civil podem ser descartados em áreas de lixão sem restrições. ( ) Os resíduos sólidos urbanos precisam de coleta e descarte apropriados. ( ) A coleta seletiva contribui para a preservação ambiental. Assinale a alternativa que contém a sequência CORRETA.",
    "options": [
      "V, F, V, V",
      "F, V, F, F",
      "V, F, F, V",
      "F, V, V, V"
    ],
    "answer": 0,
    "explanation": "Água de qualidade previne doenças (V); entulho tem destinação própria e não pode ir para lixão sem restrições (F); resíduos urbanos exigem coleta e descarte apropriados (V); e a coleta seletiva preserva o ambiente (V).",
    "optionExplanations": [
      "Correta: V, F, V, V.",
      "Incorreta: inverte praticamente todas as afirmativas.",
      "Incorreta: a terceira é verdadeira.",
      "Incorreta: a primeira é verdadeira e a segunda é falsa."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-016",
    "subject": "Limpeza e Conservação",
    "topic": "Desinfecção de superfícies",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 16) Em uma escola, a limpeza e desinfecção das superfícies deve ser feita com produtos específicos. O produto comumente usado para desinfetar áreas de grande circulação de pessoas é o(a):",
    "options": [
      "Detergente neutro.",
      "Vinagre.",
      "Álcool 70%.",
      "Água oxigenada."
    ],
    "answer": 2,
    "explanation": "O álcool 70% é o desinfetante de uso comum para superfícies de contato em áreas de grande circulação. Detergente neutro limpa, mas não desinfeta; vinagre e água oxigenada não são os desinfetantes padronizados para esse fim.",
    "optionExplanations": [
      "Incorreta: detergente remove sujeira, sem ação desinfetante suficiente.",
      "Incorreta: vinagre não é desinfetante padronizado.",
      "Correta: álcool 70% é o desinfetante usual de superfícies.",
      "Incorreta: água oxigenada não é o produto comum para grandes superfícies."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-017",
    "subject": "Limpeza e Conservação",
    "topic": "Prevenção de doenças contagiosas",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 17) No que diz respeito a prevenção de doenças contagiosas no ambiente escolar, assinale a alternativa INCORRETA.",
    "options": [
      "Superfícies de contato frequente devem ser higienizadas regularmente.",
      "A ventilação do ambiente ajuda na redução de contaminantes.",
      "É importante seguir protocolos de limpeza específicos para prevenir a contaminação.",
      "O uso de EPIs pode ser dispensado na limpeza de banheiros."
    ],
    "answer": 3,
    "explanation": "A alternativa incorreta é a D: em banheiros, EPIs (luvas, máscara, óculos, botas) são indispensáveis pelo alto risco biológico e químico. As demais são medidas corretas de prevenção.",
    "optionExplanations": [
      "Correta como prática: higienização regular de superfícies de contato.",
      "Correta como prática: ventilação reduz contaminantes do ar.",
      "Correta como prática: protocolos de limpeza previnem contaminação.",
      "Incorreta (é a resposta): EPI nunca é dispensado em banheiros."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-018",
    "subject": "Limpeza e Conservação",
    "topic": "Atendimento ao público",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 18) Analise as afirmativas sobre o atendimento ao público em um cemitério e escolha a alternativa que contém a sequência CORRETA: I. Manter sempre uma postura respeitosa e discreta. II. Evitar fornecer informações sobre horários de sepultamento. III. Atender às necessidades dos visitantes, respeitando o ambiente. IV. Dispensar o uso de uniforme. Estão CORRETAS as afirmativas:",
    "options": [
      "I, II e IV, apenas.",
      "II, III e IV, apenas.",
      "I e III, apenas.",
      "II e IV, apenas."
    ],
    "answer": 2,
    "explanation": "I e III estão corretas: respeito, discrição e atendimento às necessidades dos visitantes. II é falsa: informar horários de sepultamento faz parte do atendimento. IV é falsa: o uniforme identifica o servidor e deve ser usado.",
    "optionExplanations": [
      "Incorreta: inclui II e IV, falsas.",
      "Incorreta: inclui II e IV, falsas, e exclui a I.",
      "Correta: I e III são verdadeiras.",
      "Incorreta: II e IV são falsas."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-019",
    "subject": "Limpeza e Conservação",
    "topic": "Remoção de entulhos",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 19) No processo de limpeza de uma área pública, a remoção de entulhos é importante para:",
    "options": [
      "Reduzir a necessidade de coleta seletiva.",
      "Evitar o acúmulo de resíduos perigosos e propensos a contaminações.",
      "Garantir que os resíduos sejam misturados aos resíduos sólidos comuns.",
      "Aumentar a carga dos aterros sanitários."
    ],
    "answer": 1,
    "explanation": "Remover entulhos evita acúmulo de resíduos que atraem vetores, contaminam o solo e a água e oferecem risco à população. Não reduz a coleta seletiva, não mistura resíduos e não deve aumentar a carga de aterros.",
    "optionExplanations": [
      "Incorreta: coleta seletiva continua necessária.",
      "Correta: evita acúmulo perigoso e contaminante.",
      "Incorreta: entulho tem destinação própria, sem mistura com lixo comum.",
      "Incorreta: a destinação correta reduz, e não aumenta, a carga de aterros."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-020",
    "subject": "Limpeza e Conservação",
    "topic": "Resíduos industriais",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Médio",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 20) Analise as afirmativas abaixo sobre resíduos industriais em áreas urbanas: I. Resíduos industriais são os principais poluidores do ambiente urbano. II. Seu descarte incorreto pode causar graves impactos à saúde pública. III. Resíduos industriais devem ser coletados com resíduos domésticos. IV. Devem ser tratados antes de serem descartados em aterros sanitários. Estão CORRETAS as afirmativas:",
    "options": [
      "II e IV, apenas.",
      "I e III, apenas.",
      "I, II e III, apenas.",
      "II, III e IV, apenas."
    ],
    "answer": 0,
    "explanation": "II e IV estão corretas: descarte incorreto de resíduo industrial afeta gravemente a saúde pública e o tratamento prévio é exigido antes da disposição final. I generaliza sem base (o gabarito a considera falsa) e III é falsa: resíduo industrial tem coleta própria, separada do doméstico.",
    "optionExplanations": [
      "Correta: II e IV são verdadeiras.",
      "Incorreta: I e III são falsas segundo o gabarito definitivo.",
      "Incorreta: inclui I e III, falsas.",
      "Incorreta: inclui a III, falsa."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-021",
    "subject": "Língua Portuguesa",
    "topic": "Interpretação de texto",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Médio",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 21) Texto — O Homem Trocado: “O homem acorda da anestesia e olha em volta. Ainda está na sala de recuperação. Há uma enfermeira do seu lado. Ele pergunta se foi tudo bem. – Tudo perfeito – diz a enfermeira, sorrindo. – Eu estava com medo desta operação… – Por quê? Não havia risco nenhum. – Comigo, sempre há risco. Minha vida tem sido uma série de enganos… E conta que os enganos começaram com seu nascimento. Houve uma troca de bebês no berçário e ele foi criado até os dez anos por um casal de orientais, que nunca entenderam o fato de terem um filho claro com olhos redondos. Descoberto o erro, ele fora viver com seus verdadeiros pais. Ou com sua verdadeira mãe, pois o pai abandonara a mulher depois que esta não soubera explicar o nascimento de um bebê chinês. – E o meu nome? Outro engano. – Seu nome não é Lírio? – Era para ser Lauro. Se enganaram no cartório e… Os enganos se sucediam. Na escola, vivia recebendo castigo pelo que não fazia. Fizera o vestibular com sucesso, mas não conseguira entrar na universidade. O computador se enganara, seu nome não apareceu na lista. – Há anos que a minha conta do telefone vem com cifras incríveis. No mês passado tive que pagar mais de R$ 3 mil. – O senhor não faz chamadas interurbanas? – Eu não tenho telefone! Conhecera sua mulher por engano. Ela o confundira com outro. Não foram felizes. – Por quê? – Ela me enganava. Fora preso por engano. Várias vezes. Recebia intimações para pagar dívidas que não fazia. Até tivera uma breve, louca alegria, quando ouvira o médico dizer: – O senhor está desenganado. Mas também fora um engano do médico. Não era tão grave assim. Uma simples apendicite. – Se você diz que a operação foi bem… A enfermeira parou de sorrir. – Apendicite? – perguntou, hesitante. – É. A operação era para tirar o apêndice. – Não era para trocar de sexo?” (VERISSIMO, Luis Fernando. Comédias para se Ler na Escola. Rio de Janeiro: Objetiva, 2001.) Qual é o tema central do texto?",
    "options": [
      "A importância da família.",
      "A busca pela identidade.",
      "Os perigos da medicina moderna.",
      "A importância da amizade."
    ],
    "answer": 1,
    "explanation": "O personagem acumula enganos que atingem nascimento, nome, escola, casamento e até a operação, o que põe em questão quem ele é — a busca (e a perda) da identidade. Família, medicina e amizade aparecem apenas como episódios dessa sequência.",
    "optionExplanations": [
      "Incorreta: a família é só um dos episódios de engano.",
      "Correta: os enganos sucessivos corroem a identidade do protagonista.",
      "Incorreta: a medicina é o cenário do desfecho, não o tema.",
      "Incorreta: amizade não é tratada no texto."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-022",
    "subject": "Língua Portuguesa",
    "topic": "Interpretação de texto",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 22) Texto — O Homem Trocado: “O homem acorda da anestesia e olha em volta. Ainda está na sala de recuperação. Há uma enfermeira do seu lado. Ele pergunta se foi tudo bem. – Tudo perfeito – diz a enfermeira, sorrindo. – Eu estava com medo desta operação… – Por quê? Não havia risco nenhum. – Comigo, sempre há risco. Minha vida tem sido uma série de enganos… E conta que os enganos começaram com seu nascimento. Houve uma troca de bebês no berçário e ele foi criado até os dez anos por um casal de orientais, que nunca entenderam o fato de terem um filho claro com olhos redondos. Descoberto o erro, ele fora viver com seus verdadeiros pais. Ou com sua verdadeira mãe, pois o pai abandonara a mulher depois que esta não soubera explicar o nascimento de um bebê chinês. – E o meu nome? Outro engano. – Seu nome não é Lírio? – Era para ser Lauro. Se enganaram no cartório e… Os enganos se sucediam. Na escola, vivia recebendo castigo pelo que não fazia. Fizera o vestibular com sucesso, mas não conseguira entrar na universidade. O computador se enganara, seu nome não apareceu na lista. – Há anos que a minha conta do telefone vem com cifras incríveis. No mês passado tive que pagar mais de R$ 3 mil. – O senhor não faz chamadas interurbanas? – Eu não tenho telefone! Conhecera sua mulher por engano. Ela o confundira com outro. Não foram felizes. – Por quê? – Ela me enganava. Fora preso por engano. Várias vezes. Recebia intimações para pagar dívidas que não fazia. Até tivera uma breve, louca alegria, quando ouvira o médico dizer: – O senhor está desenganado. Mas também fora um engano do médico. Não era tão grave assim. Uma simples apendicite. – Se você diz que a operação foi bem… A enfermeira parou de sorrir. – Apendicite? – perguntou, hesitante. – É. A operação era para tirar o apêndice. – Não era para trocar de sexo?” (VERISSIMO, Luis Fernando. Comédias para se Ler na Escola. Rio de Janeiro: Objetiva, 2001.) Qual é a principal característica do protagonista?",
    "options": [
      "Otimismo.",
      "Pessimismo.",
      "Indiferença.",
      "Vítima de uma série de enganos."
    ],
    "answer": 3,
    "explanation": "Do berçário à sala de recuperação, tudo na vida do personagem acontece por engano: ele é, como ele mesmo resume, vítima de uma série de enganos.",
    "optionExplanations": [
      "Incorreta: ele relata os fatos com resignação, não otimismo.",
      "Incorreta: o traço definidor é ser alvo de enganos, não o pessimismo.",
      "Incorreta: ele se preocupa, a ponto de temer a operação.",
      "Correta: a vida dele é uma série de enganos."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-023",
    "subject": "Língua Portuguesa",
    "topic": "Interpretação de texto",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Médio",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 23) Texto — O Homem Trocado: “O homem acorda da anestesia e olha em volta. Ainda está na sala de recuperação. Há uma enfermeira do seu lado. Ele pergunta se foi tudo bem. – Tudo perfeito – diz a enfermeira, sorrindo. – Eu estava com medo desta operação… – Por quê? Não havia risco nenhum. – Comigo, sempre há risco. Minha vida tem sido uma série de enganos… E conta que os enganos começaram com seu nascimento. Houve uma troca de bebês no berçário e ele foi criado até os dez anos por um casal de orientais, que nunca entenderam o fato de terem um filho claro com olhos redondos. Descoberto o erro, ele fora viver com seus verdadeiros pais. Ou com sua verdadeira mãe, pois o pai abandonara a mulher depois que esta não soubera explicar o nascimento de um bebê chinês. – E o meu nome? Outro engano. – Seu nome não é Lírio? – Era para ser Lauro. Se enganaram no cartório e… Os enganos se sucediam. Na escola, vivia recebendo castigo pelo que não fazia. Fizera o vestibular com sucesso, mas não conseguira entrar na universidade. O computador se enganara, seu nome não apareceu na lista. – Há anos que a minha conta do telefone vem com cifras incríveis. No mês passado tive que pagar mais de R$ 3 mil. – O senhor não faz chamadas interurbanas? – Eu não tenho telefone! Conhecera sua mulher por engano. Ela o confundira com outro. Não foram felizes. – Por quê? – Ela me enganava. Fora preso por engano. Várias vezes. Recebia intimações para pagar dívidas que não fazia. Até tivera uma breve, louca alegria, quando ouvira o médico dizer: – O senhor está desenganado. Mas também fora um engano do médico. Não era tão grave assim. Uma simples apendicite. – Se você diz que a operação foi bem… A enfermeira parou de sorrir. – Apendicite? – perguntou, hesitante. – É. A operação era para tirar o apêndice. – Não era para trocar de sexo?” (VERISSIMO, Luis Fernando. Comédias para se Ler na Escola. Rio de Janeiro: Objetiva, 2001.) Qual é o efeito da repetição de situações ardilosas na vida do personagem principal?",
    "options": [
      "Fortalece sua autoestima.",
      "Gera nele uma sensação de impotência.",
      "Torna-o mais resiliente.",
      "Aumenta sua fé na humanidade."
    ],
    "answer": 1,
    "explanation": "Como os enganos se repetem sem que ele possa evitá-los, o efeito é de impotência diante do destino — ele apenas constata que, com ele, sempre há risco.",
    "optionExplanations": [
      "Incorreta: os enganos abalam, e não fortalecem, a autoestima.",
      "Correta: a repetição gera sensação de impotência.",
      "Incorreta: não há superação; há resignação.",
      "Incorreta: a experiência não aumenta sua fé nas pessoas."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-024",
    "subject": "Língua Portuguesa",
    "topic": "Classes gramaticais",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 24) Texto — O Homem Trocado: “O homem acorda da anestesia e olha em volta. Ainda está na sala de recuperação. Há uma enfermeira do seu lado. Ele pergunta se foi tudo bem. – Tudo perfeito – diz a enfermeira, sorrindo. – Eu estava com medo desta operação… – Por quê? Não havia risco nenhum. – Comigo, sempre há risco. Minha vida tem sido uma série de enganos… E conta que os enganos começaram com seu nascimento. Houve uma troca de bebês no berçário e ele foi criado até os dez anos por um casal de orientais, que nunca entenderam o fato de terem um filho claro com olhos redondos. Descoberto o erro, ele fora viver com seus verdadeiros pais. Ou com sua verdadeira mãe, pois o pai abandonara a mulher depois que esta não soubera explicar o nascimento de um bebê chinês. – E o meu nome? Outro engano. – Seu nome não é Lírio? – Era para ser Lauro. Se enganaram no cartório e… Os enganos se sucediam. Na escola, vivia recebendo castigo pelo que não fazia. Fizera o vestibular com sucesso, mas não conseguira entrar na universidade. O computador se enganara, seu nome não apareceu na lista. – Há anos que a minha conta do telefone vem com cifras incríveis. No mês passado tive que pagar mais de R$ 3 mil. – O senhor não faz chamadas interurbanas? – Eu não tenho telefone! Conhecera sua mulher por engano. Ela o confundira com outro. Não foram felizes. – Por quê? – Ela me enganava. Fora preso por engano. Várias vezes. Recebia intimações para pagar dívidas que não fazia. Até tivera uma breve, louca alegria, quando ouvira o médico dizer: – O senhor está desenganado. Mas também fora um engano do médico. Não era tão grave assim. Uma simples apendicite. – Se você diz que a operação foi bem… A enfermeira parou de sorrir. – Apendicite? – perguntou, hesitante. – É. A operação era para tirar o apêndice. – Não era para trocar de sexo?” (VERISSIMO, Luis Fernando. Comédias para se Ler na Escola. Rio de Janeiro: Objetiva, 2001.) Qual a classe gramatical da palavra “claro” em: “um filho claro com olhos redondos”?",
    "options": [
      "Adjetivo",
      "Substantivo",
      "Advérbio",
      "Verbo"
    ],
    "answer": 0,
    "explanation": "“Claro” caracteriza o substantivo “filho”, indicando uma qualidade (a cor da pele); logo, é adjetivo.",
    "optionExplanations": [
      "Correta: qualifica o substantivo “filho”.",
      "Incorreta: não nomeia um ser.",
      "Incorreta: não modifica verbo, adjetivo ou outro advérbio.",
      "Incorreta: não expressa ação, estado ou fenômeno."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-025",
    "subject": "Língua Portuguesa",
    "topic": "Sintaxe — objeto direto",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Médio",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 25) Texto — O Homem Trocado: “O homem acorda da anestesia e olha em volta. Ainda está na sala de recuperação. Há uma enfermeira do seu lado. Ele pergunta se foi tudo bem. – Tudo perfeito – diz a enfermeira, sorrindo. – Eu estava com medo desta operação… – Por quê? Não havia risco nenhum. – Comigo, sempre há risco. Minha vida tem sido uma série de enganos… E conta que os enganos começaram com seu nascimento. Houve uma troca de bebês no berçário e ele foi criado até os dez anos por um casal de orientais, que nunca entenderam o fato de terem um filho claro com olhos redondos. Descoberto o erro, ele fora viver com seus verdadeiros pais. Ou com sua verdadeira mãe, pois o pai abandonara a mulher depois que esta não soubera explicar o nascimento de um bebê chinês. – E o meu nome? Outro engano. – Seu nome não é Lírio? – Era para ser Lauro. Se enganaram no cartório e… Os enganos se sucediam. Na escola, vivia recebendo castigo pelo que não fazia. Fizera o vestibular com sucesso, mas não conseguira entrar na universidade. O computador se enganara, seu nome não apareceu na lista. – Há anos que a minha conta do telefone vem com cifras incríveis. No mês passado tive que pagar mais de R$ 3 mil. – O senhor não faz chamadas interurbanas? – Eu não tenho telefone! Conhecera sua mulher por engano. Ela o confundira com outro. Não foram felizes. – Por quê? – Ela me enganava. Fora preso por engano. Várias vezes. Recebia intimações para pagar dívidas que não fazia. Até tivera uma breve, louca alegria, quando ouvira o médico dizer: – O senhor está desenganado. Mas também fora um engano do médico. Não era tão grave assim. Uma simples apendicite. – Se você diz que a operação foi bem… A enfermeira parou de sorrir. – Apendicite? – perguntou, hesitante. – É. A operação era para tirar o apêndice. – Não era para trocar de sexo?” (VERISSIMO, Luis Fernando. Comédias para se Ler na Escola. Rio de Janeiro: Objetiva, 2001.) Na frase: “Ela me enganava.”, o pronome “me” exerce a função de:",
    "options": [
      "Sujeito",
      "Objeto direto",
      "Objeto indireto",
      "Complemento nominal"
    ],
    "answer": 1,
    "explanation": "“Enganar” é verbo transitivo direto: quem engana, engana alguém. “Me” (= a mim, sem preposição) é o objeto direto; o sujeito é “Ela”.",
    "optionExplanations": [
      "Incorreta: o sujeito é “Ela”.",
      "Correta: “me” completa o verbo transitivo direto sem preposição.",
      "Incorreta: objeto indireto exige preposição.",
      "Incorreta: complemento nominal completa nome, não verbo."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-026",
    "subject": "Conhecimentos Gerais",
    "topic": "Consciência Negra e Lei nº 14.759/2023",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 26) Texto — Consciência Negra será feriado nacional pela 1ª vez neste ano; saiba o que muda: “Neste ano, pela primeira vez, o Dia Nacional de Zumbi e da Consciência Negra — celebrado anualmente em 20 de novembro — será feriado nacional. A lei 14.759/23, que declara a data feriado em todo o Brasil, foi sancionada pelo presidente Luiz Inácio Lula em dezembro de 2023. A data relembra a luta dos escravos e a morte de Zumbi, que comandou o Quilombo dos Palmares, e foi morto em 20 de novembro de 1695. Desde 2003, as escolas são obrigadas a incluir o ensino de história e cultura afro-brasileira na grade curricular. Em 2011, a então presidente Dilma Rousseff oficializou a data como Dia Nacional do Zumbi e da Consciência Negra. Até 2023, a data era feriado apenas nos estados de Alagoas, Amazonas, Amapá, Mato Grosso, Rio de Janeiro e São Paulo, e em cerca de 1.200 cidades. A partir de 2024, no dia da Consciência Negra, escolas, bancos, empresas e órgãos públicos fecham ou operam em horário parcial. Apenas os serviços essenciais funcionam 24 horas. Zumbi dos Palmares é considerado um dos grandes líderes da resistência negra da era colonial do Brasil. Ele é reconhecido como criador do Quilombo dos Palmares. O Dia da Consciência Negra começou a ser pensado em 1971, quando o Grupo Palmares promoveu um ato em Porto Alegre para valorizar a resistência negra. A partir daí, começaram a surgir manifestações em todo o país dando apoio à iniciativa e relembrando figuras negras históricas. A proposta ganhou fôlego em 1978, quando foi assumida pelo Movimento Negro Unificado (MNU). A partir de então, a data se tornou um marco da luta e combate ao racismo.” Qual a principal finalidade da lei 14.759/23?",
    "options": [
      "Aumentar o número de feriados no Brasil.",
      "Tornar o Dia da Consciência Negra um feriado nacional.",
      "Modificar a grade curricular das escolas.",
      "Mudar a data da comemoração do Dia da Consciência Negra."
    ],
    "answer": 1,
    "explanation": "A Lei nº 14.759/2023 declarou o 20 de novembro, Dia Nacional de Zumbi e da Consciência Negra, feriado nacional em todo o Brasil, como diz o texto.",
    "optionExplanations": [
      "Incorreta: aumentar feriados é consequência, não a finalidade declarada.",
      "Correta: tornar a data feriado nacional.",
      "Incorreta: a grade curricular é objeto de lei anterior (2003).",
      "Incorreta: a data continua 20 de novembro."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-027",
    "subject": "História",
    "topic": "Zumbi dos Palmares",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 27) Texto — Consciência Negra será feriado nacional pela 1ª vez neste ano; saiba o que muda: “Neste ano, pela primeira vez, o Dia Nacional de Zumbi e da Consciência Negra — celebrado anualmente em 20 de novembro — será feriado nacional. A lei 14.759/23, que declara a data feriado em todo o Brasil, foi sancionada pelo presidente Luiz Inácio Lula em dezembro de 2023. A data relembra a luta dos escravos e a morte de Zumbi, que comandou o Quilombo dos Palmares, e foi morto em 20 de novembro de 1695. Desde 2003, as escolas são obrigadas a incluir o ensino de história e cultura afro-brasileira na grade curricular. Em 2011, a então presidente Dilma Rousseff oficializou a data como Dia Nacional do Zumbi e da Consciência Negra. Até 2023, a data era feriado apenas nos estados de Alagoas, Amazonas, Amapá, Mato Grosso, Rio de Janeiro e São Paulo, e em cerca de 1.200 cidades. A partir de 2024, no dia da Consciência Negra, escolas, bancos, empresas e órgãos públicos fecham ou operam em horário parcial. Apenas os serviços essenciais funcionam 24 horas. Zumbi dos Palmares é considerado um dos grandes líderes da resistência negra da era colonial do Brasil. Ele é reconhecido como criador do Quilombo dos Palmares. O Dia da Consciência Negra começou a ser pensado em 1971, quando o Grupo Palmares promoveu um ato em Porto Alegre para valorizar a resistência negra. A partir daí, começaram a surgir manifestações em todo o país dando apoio à iniciativa e relembrando figuras negras históricas. A proposta ganhou fôlego em 1978, quando foi assumida pelo Movimento Negro Unificado (MNU). A partir de então, a data se tornou um marco da luta e combate ao racismo.” Quem foi Zumbi dos Palmares e qual sua importância histórica?",
    "options": [
      "Um líder religioso que fundou uma nova religião no Brasil.",
      "Um líder político que lutou pela independência do Brasil.",
      "Um líder quilombola que resistiu à escravidão.",
      "Um artista que retratou a vida dos escravizados em suas obras."
    ],
    "answer": 2,
    "explanation": "Zumbi comandou o Quilombo dos Palmares e é símbolo da resistência negra à escravidão no Brasil colonial; morreu em 20 de novembro de 1695, data hoje feriado nacional.",
    "optionExplanations": [
      "Incorreta: não fundou religião.",
      "Incorreta: a luta dele foi contra a escravidão, séculos antes da independência.",
      "Correta: líder quilombola e símbolo de resistência à escravidão.",
      "Incorreta: não era artista."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-028",
    "subject": "Conhecimentos Gerais",
    "topic": "História e cultura afro-brasileira nas escolas",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 28) Texto — Consciência Negra será feriado nacional pela 1ª vez neste ano; saiba o que muda: “Neste ano, pela primeira vez, o Dia Nacional de Zumbi e da Consciência Negra — celebrado anualmente em 20 de novembro — será feriado nacional. A lei 14.759/23, que declara a data feriado em todo o Brasil, foi sancionada pelo presidente Luiz Inácio Lula em dezembro de 2023. A data relembra a luta dos escravos e a morte de Zumbi, que comandou o Quilombo dos Palmares, e foi morto em 20 de novembro de 1695. Desde 2003, as escolas são obrigadas a incluir o ensino de história e cultura afro-brasileira na grade curricular. Em 2011, a então presidente Dilma Rousseff oficializou a data como Dia Nacional do Zumbi e da Consciência Negra. Até 2023, a data era feriado apenas nos estados de Alagoas, Amazonas, Amapá, Mato Grosso, Rio de Janeiro e São Paulo, e em cerca de 1.200 cidades. A partir de 2024, no dia da Consciência Negra, escolas, bancos, empresas e órgãos públicos fecham ou operam em horário parcial. Apenas os serviços essenciais funcionam 24 horas. Zumbi dos Palmares é considerado um dos grandes líderes da resistência negra da era colonial do Brasil. Ele é reconhecido como criador do Quilombo dos Palmares. O Dia da Consciência Negra começou a ser pensado em 1971, quando o Grupo Palmares promoveu um ato em Porto Alegre para valorizar a resistência negra. A partir daí, começaram a surgir manifestações em todo o país dando apoio à iniciativa e relembrando figuras negras históricas. A proposta ganhou fôlego em 1978, quando foi assumida pelo Movimento Negro Unificado (MNU). A partir de então, a data se tornou um marco da luta e combate ao racismo.” Qual o papel das escolas na celebração do Dia da Consciência Negra?",
    "options": [
      "As escolas não têm um papel específico nessa celebração.",
      "As escolas devem organizar festas e eventos para comemorar a data.",
      "As escolas devem incentivar os alunos a se vestirem de negro nesse dia.",
      "As escolas devem incluir o ensino de história e cultura afro-brasileira na grade curricular."
    ],
    "answer": 3,
    "explanation": "Desde 2003 (Lei nº 10.639/2003), as escolas são obrigadas a incluir história e cultura afro-brasileira no currículo, como registra o texto.",
    "optionExplanations": [
      "Incorreta: há obrigação legal específica.",
      "Incorreta: festas não são o papel definido em lei.",
      "Incorreta: fantasia não é medida educacional prevista.",
      "Correta: ensino de história e cultura afro-brasileira no currículo."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-029",
    "subject": "Língua Portuguesa",
    "topic": "Transitividade verbal",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Médio",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 29) Texto — Consciência Negra será feriado nacional pela 1ª vez neste ano; saiba o que muda: “Neste ano, pela primeira vez, o Dia Nacional de Zumbi e da Consciência Negra — celebrado anualmente em 20 de novembro — será feriado nacional. A lei 14.759/23, que declara a data feriado em todo o Brasil, foi sancionada pelo presidente Luiz Inácio Lula em dezembro de 2023. A data relembra a luta dos escravos e a morte de Zumbi, que comandou o Quilombo dos Palmares, e foi morto em 20 de novembro de 1695. Desde 2003, as escolas são obrigadas a incluir o ensino de história e cultura afro-brasileira na grade curricular. Em 2011, a então presidente Dilma Rousseff oficializou a data como Dia Nacional do Zumbi e da Consciência Negra. Até 2023, a data era feriado apenas nos estados de Alagoas, Amazonas, Amapá, Mato Grosso, Rio de Janeiro e São Paulo, e em cerca de 1.200 cidades. A partir de 2024, no dia da Consciência Negra, escolas, bancos, empresas e órgãos públicos fecham ou operam em horário parcial. Apenas os serviços essenciais funcionam 24 horas. Zumbi dos Palmares é considerado um dos grandes líderes da resistência negra da era colonial do Brasil. Ele é reconhecido como criador do Quilombo dos Palmares. O Dia da Consciência Negra começou a ser pensado em 1971, quando o Grupo Palmares promoveu um ato em Porto Alegre para valorizar a resistência negra. A partir daí, começaram a surgir manifestações em todo o país dando apoio à iniciativa e relembrando figuras negras históricas. A proposta ganhou fôlego em 1978, quando foi assumida pelo Movimento Negro Unificado (MNU). A partir de então, a data se tornou um marco da luta e combate ao racismo.” Na frase: “A data relembra a luta dos escravos...”, o verbo dessa frase é:",
    "options": [
      "Transitivo direto",
      "Transitivo indireto",
      "Intransitivo",
      "De ligação"
    ],
    "answer": 0,
    "explanation": "“Relembrar” pede complemento sem preposição — relembra o quê? “a luta dos escravos” —, logo é transitivo direto.",
    "optionExplanations": [
      "Correta: complemento direto, sem preposição.",
      "Incorreta: não há preposição regida pelo verbo.",
      "Incorreta: o verbo exige complemento.",
      "Incorreta: não liga sujeito a predicativo."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-030",
    "subject": "Língua Portuguesa",
    "topic": "Ortografia",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 30) Na frase: “O ______________ é o local onde se vende carne.”, a palavra que preenche a lacuna corretamente é:",
    "options": [
      "Açogue",
      "Assogue",
      "Asougue",
      "Açougue"
    ],
    "answer": 3,
    "explanation": "A grafia correta é “açougue”, com ç e gu antes de e para manter o som /g/.",
    "optionExplanations": [
      "Incorreta: falta o u após o g.",
      "Incorreta: grafia inexistente.",
      "Incorreta: grafia inexistente.",
      "Correta: “açougue”."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-032",
    "subject": "Língua Portuguesa",
    "topic": "Sujeito da oração",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Médio",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 32) Na oração: “Choveu demais em Pernambuco na semana passada”, o sujeito é:",
    "options": [
      "Simples",
      "Oculto",
      "Inexistente",
      "Indeterminado"
    ],
    "answer": 2,
    "explanation": "Verbos que indicam fenômenos da natureza, como “chover”, são impessoais: a oração não tem sujeito (sujeito inexistente) e o verbo fica na 3ª pessoa do singular.",
    "optionExplanations": [
      "Incorreta: não há núcleo do sujeito.",
      "Incorreta: sujeito oculto pode ser identificado pelo contexto, o que não ocorre aqui.",
      "Correta: oração sem sujeito, com verbo impessoal.",
      "Incorreta: sujeito indeterminado existe, mas não se identifica; aqui ele não existe."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-033",
    "subject": "Matemática",
    "topic": "Porcentagem",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Médio",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 33) Em uma fazenda existem dez cavalos e quarenta ovelhas. Durante a visita do veterinário, foram identificadas que 35% das ovelhas estão doentes, e 10% dos cavalos são sadios. Qual a quantidade de cavalos doentes?",
    "options": [
      "9",
      "1",
      "8",
      "10"
    ],
    "answer": 0,
    "explanation": "10% de 10 cavalos = 1 cavalo sadio. Logo, cavalos doentes = 10 − 1 = 9. (Os dados das ovelhas são distratores.)",
    "optionExplanations": [
      "Correta: 10 − 1 = 9 cavalos doentes.",
      "Incorreta: 1 é a quantidade de cavalos sadios.",
      "Incorreta: resultado de conta equivocada.",
      "Incorreta: nem todos os cavalos estão doentes."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-034",
    "subject": "Matemática",
    "topic": "Operações com decimais",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 34) Um reservatório tem capacidade de 500 litros, e está cheio com água, se o consumo é de 300,5 litros por dia. Qual o volume em litros, que ficou no reservatório no final do dia?",
    "options": [
      "200,5",
      "199,5",
      "195,5",
      "194,5"
    ],
    "answer": 1,
    "explanation": "500 − 300,5 = 199,5 litros restantes.",
    "optionExplanations": [
      "Incorreta: erro de subtração.",
      "Correta: 500 − 300,5 = 199,5.",
      "Incorreta: erro de subtração.",
      "Incorreta: erro de subtração."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-035",
    "subject": "Matemática",
    "topic": "Frações",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 35) A família de José e Alberto foram para um restaurante, e após a refeição, pediram a conta ao garçom, e o valor foi de R$ 360,00, decidiram repartir a conta, que ficou da seguinte forma: 2/3 ficou para José pagar. Qual o valor que José pagou em R$?",
    "options": [
      "R$ 120,00",
      "R$ 180,00",
      "R$ 210,00",
      "R$ 240,00"
    ],
    "answer": 3,
    "explanation": "2/3 de 360 = (360 ÷ 3) × 2 = 120 × 2 = R$ 240,00.",
    "optionExplanations": [
      "Incorreta: 120 é 1/3 da conta.",
      "Incorreta: 180 é metade da conta.",
      "Incorreta: não corresponde a 2/3 de 360.",
      "Correta: 2/3 × 360 = 240."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-036",
    "subject": "Matemática",
    "topic": "Sistema de equações",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Médio",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 36) Em uma fazenda o Sr. Manoel cria 55 animais, galinhas e porcos, geneticamente normais. Qual a quantidade de galinhas que tem na fazenda, se existem 180 pés?",
    "options": [
      "15",
      "35",
      "20",
      "25"
    ],
    "answer": 2,
    "explanation": "Seja g o número de galinhas e p o de porcos: g + p = 55 e 2g + 4p = 180. Da primeira, p = 55 − g; substituindo: 2g + 4(55 − g) = 180 → 220 − 2g = 180 → g = 20 galinhas (e 35 porcos).",
    "optionExplanations": [
      "Incorreta: não satisfaz o total de pés.",
      "Incorreta: 35 é o número de porcos.",
      "Correta: 20 galinhas e 35 porcos somam 55 animais e 180 pés.",
      "Incorreta: não satisfaz o total de pés."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-037",
    "subject": "Matemática",
    "topic": "Máximo divisor comum",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Médio",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 37) Roberto foi ao armazém de construção, comprar três tipos de arames (A, B e C) que medem 12 metros, 26 metros e 32 metros, respectivamente, e foram cortados em pedaços iguais do maior tamanho possível, sem deixar sobras. Determine o tamanho de cada pedaço obtido, em metros.",
    "options": [
      "2",
      "3",
      "1",
      "4"
    ],
    "answer": 0,
    "explanation": "O maior pedaço igual sem sobras é o MDC de 12, 26 e 32. Como 26 = 2 × 13, o único divisor comum maior que 1 é 2. MDC = 2 metros.",
    "optionExplanations": [
      "Correta: MDC(12, 26, 32) = 2.",
      "Incorreta: 26 não é divisível por 3.",
      "Incorreta: 1 divide, mas não é o maior.",
      "Incorreta: 26 não é divisível por 4."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-038",
    "subject": "Matemática",
    "topic": "Operações fundamentais",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 38) Roberto e José jogam sinuca, e cada um colocou duas bolas na caçapa, Roberto colocou as bolas azul e vermelha, e José colocou as bolas amarela e verde. Sabendo que a bola amarela vale 1 ponto, a bola azul vale 2 pontos, a bola verde vale 6 pontos e a bola vermelha vale 3 pontos. Qual o total de pontos que Roberto fez neste jogo?",
    "options": [
      "7",
      "3",
      "5",
      "9"
    ],
    "answer": 2,
    "explanation": "Roberto encaçapou a azul (2 pontos) e a vermelha (3 pontos): 2 + 3 = 5 pontos.",
    "optionExplanations": [
      "Incorreta: soma bolas que não são de Roberto.",
      "Incorreta: é só o valor da bola vermelha.",
      "Correta: 2 + 3 = 5 pontos.",
      "Incorreta: soma valores de José também."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-039",
    "subject": "Matemática",
    "topic": "Porcentagem — desconto",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 39) Mário foi em uma loja de eletrodoméstico e verificou o preço de um fogão, que era de R$ 1.200,00, a prazo, e se for pago à vista, tem um desconto de 15%. Mário decidiu comprar à vista. Qual o valor que Mário pagou pelo fogão em R$?",
    "options": [
      "R$ 1.140,00",
      "R$ 1.380,00",
      "R$ 1.280,00",
      "R$ 1.020,00"
    ],
    "answer": 3,
    "explanation": "Desconto de 15% sobre 1.200 = 0,15 × 1.200 = R$ 180,00. Valor pago: 1.200 − 180 = R$ 1.020,00.",
    "optionExplanations": [
      "Incorreta: corresponderia a desconto de 5%.",
      "Incorreta: é o preço com acréscimo de 15%, não desconto.",
      "Incorreta: valor maior que o preço a prazo.",
      "Correta: 1.200 × 0,85 = 1.020."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "iguaracy2024-agente-limpeza-040",
    "subject": "Matemática",
    "topic": "Divisão",
    "banca": "ADM&TEC",
    "level": "Fundamental",
    "curso": "Serviços Gerais",
    "difficulty": "Fácil",
    "question": "(Iguaracy-PE 2024 — Prefeitura, Agente de Limpeza, ADM&TEC, questão 40) Maria, João, José e Lívia foram para uma pizzaria e pediram uma pizza grande de mussarela, que veio cortada em dezesseis pedaços. Quantas fatias ficaram para cada?",
    "options": [
      "2",
      "3",
      "5",
      "4"
    ],
    "answer": 3,
    "explanation": "São 4 pessoas e 16 fatias: 16 ÷ 4 = 4 fatias para cada um.",
    "optionExplanations": [
      "Incorreta: 4 × 2 = 8, metade da pizza.",
      "Incorreta: 4 × 3 = 12, sobrariam 4 fatias.",
      "Incorreta: 4 × 5 = 20, mais que a pizza.",
      "Correta: 16 ÷ 4 = 4."
    ],
    "ano": 2024,
    "orgao": "Prefeitura de Iguaracy (PE)",
    "cargo": "Agente de Limpeza",
    "source": "Prova oficial Prefeitura de Iguaracy (PE)/ADM&TEC — Concurso Público, Edital nº 01/2024, cargo Agente de Limpeza (nível fundamental), prova aplicada em 15/12/2024; gabarito oficial definitivo (pós-recursos) conferido questão a questão contra o caderno oficial; exclusão documentada no cabeçalho do arquivo (questão 31, dependente de sublinhado); caderno oficial: https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf ; gabarito definitivo: https://arquivos.qconcursos.com/prova/arquivo_gabarito/124856/adm-tec-2024-prefeitura-de-iguaracy-pe-medico-gabarito.pdf",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/124842/adm-tec-2024-prefeitura-de-iguaracy-pe-agente-de-limpeza-educacional-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  }
];
  window.GameGuessAcademyBankIguaracy2024AgenteLimpeza = { questions };
  const v5 = window.GameGuessAcademyContentV5;
  if (v5 && Array.isArray(v5.questions)) v5.questions.push(...questions);
})();
