/*
 * Game Guess Academia — SES-PE 2018 (Instituto AOCP)
 * Analista em Saúde — Biomédico (Diarista), Prova 1 (manhã).
 * Somente conhecimentos específicos q21–40 (20 questões).
 * Núcleo comum q1–20 já importado nos bancos SES-PE existentes — não duplicado.
 * Gabarito pós-recursos da manhã q21–40: E B C A D A C E B A C C C C D E D E B A.
 * Nenhuma questão específica anulada. Ressalva q23 (cálcio) registrada na explicação.
 */
(() => {
  'use strict';
  const questions = [
  {
    "id": "sespe2018-biomedico-021",
    "subject": "Biomedicina / Análises Clínicas",
    "topic": "Hematologia — leucemias",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Biomedicina",
    "difficulty": "Média",
    "question": "(SES-PE 2018, Instituto AOCP, Analista em Saúde — Biomédico, Prova 1 (manhã), questão 21) Paciente ambulatorial, 56 anos, sexo feminino, realizou hemograma. Dentre as patologias averiguáveis por esse exame estão anemias e leucemias, necessárias confirmações com exames mais específicos. Sobre as leucemias, assinale a alternativa INCORRETA.",
    "options": [
      "A leucemia linfoide crônica afeta células linfoides e se desenvolve vagarosamente. A maioria das pessoas diagnosticadas tem mais de 55 anos. Raramente afeta crianças.",
      "A leucemia mieloide crônica afeta células mieloides e se desenvolve vagarosamente, a princípio. Acomete principalmente adultos.",
      "A leucemia linfoide aguda afeta células linfoides e agrava-se rapidamente. É o tipo mais comum em crianças pequenas, mas também ocorre em adultos.",
      "A leucemia mieloide aguda afeta as células mieloides e avança rapidamente. Ocorre tanto em adultos como em crianças.",
      "A leucemia mieloide aguda afeta as células mieloides e também eritrócitos esferoides. Ocorre apenas em adultos."
    ],
    "answer": 4,
    "explanation": "A LMA é neoplasia de precursores mieloides, de evolução rápida, que ocorre em adultos e crianças; 'eritrócitos esferoides' não a define e não é exclusiva de adultos.",
    "optionExplanations": [
      "Correta, logo não é a incorreta.",
      "Correta, logo não é a incorreta.",
      "Correta, logo não é a incorreta.",
      "Correta, logo não é a incorreta.",
      "Correta (é a incorreta): LMA também ocorre em crianças."
    ],
    "ano": 2018,
    "orgao": "SES-PE",
    "cargo": "Analista em Saúde — Biomédico (Diarista)",
    "source": "SES-PE 2018 — Instituto AOCP — Analista em Saúde Biomédico (Diarista), Prova 1, manhã; gabarito pós-recursos (manhã). Somente conhecimentos específicos (q21–40); núcleo comum q1–20 já importado em outro banco SES-PE. Nenhuma específica anulada.",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/65891/instituto-aocp-2018-ses-pe-analista-em-saude-biomedico-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-biomedico-022",
    "subject": "Biomedicina / Análises Clínicas",
    "topic": "Microbiologia — urocultura",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Biomedicina",
    "difficulty": "Média",
    "question": "(SES-PE 2018, Instituto AOCP, Analista em Saúde — Biomédico, Prova 1 (manhã), questão 22) A urocultura é realizada para identificar infecção do trato urinário e, com antibiograma, indicar o antimicrobiano mais indicado. Sobre a urocultura, é correto afirmar que",
    "options": [
      "todas as bactérias causadoras de infecções do trato urinário são produtoras de nitrato, e o exame químico da urina por fita reagente deve ser utilizado como método de triagem para indicar ou não a urocultura.",
      "a ausência de parâmetros clássicos para a realização da urocultura, como número de leucócitos, não pode ser fator excludente da realização do exame, visto que pacientes neutropênicos e/ou imunocomprometidos nem sempre apresentam leucócitos nas amostras urinárias, mas podem apresentar infecção.",
      "as amostras de urina para urocultura, quando provenientes de micção espontânea, devem ser coletadas sem higiene prévia da região genital para diagnosticar possíveis infecções.",
      "as amostras de urocultura devem ser semeadas em meios de cultura líquidos para o isolamento de culturas puras.",
      "o meio de cultura mais indicado para a semeadura de amostras de urocultura é o Hektoen Enteric Agar."
    ],
    "answer": 1,
    "explanation": "Neutropênicos/imunocomprometidos podem ter ITU sem piúria; ausência de leucócitos não exclui a urocultura.",
    "optionExplanations": [
      "Errada: nem todo uropatógeno reduz nitrato (ex.: Enterococcus, Staphylococcus saprophyticus); fita não exclui cultura.",
      "Correta: piúria pode faltar em neutropênicos.",
      "Errada: coleta exige higiene prévia e jato médio.",
      "Errada: semeadura quantitativa em meios sólidos (ágar sangue/CLED/MacConkey).",
      "Errada: Hektoen é para enteropatógenos em fezes."
    ],
    "ano": 2018,
    "orgao": "SES-PE",
    "cargo": "Analista em Saúde — Biomédico (Diarista)",
    "source": "SES-PE 2018 — Instituto AOCP — Analista em Saúde Biomédico (Diarista), Prova 1, manhã; gabarito pós-recursos (manhã). Somente conhecimentos específicos (q21–40); núcleo comum q1–20 já importado em outro banco SES-PE. Nenhuma específica anulada.",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/65891/instituto-aocp-2018-ses-pe-analista-em-saude-biomedico-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-biomedico-023",
    "subject": "Biomedicina / Análises Clínicas",
    "topic": "Bioquímica — rabdomiólise",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Biomedicina",
    "difficulty": "Média",
    "question": "(SES-PE 2018, Instituto AOCP, Analista em Saúde — Biomédico, Prova 1 (manhã), questão 23) Paciente, 42 anos, sexo masculino, em emergência com mialgia aguda, dificuldade respiratória, dor lombar bilateral e anúria superior a 12 horas. Suspeita clínica de rabdomiólise. Assinale a alternativa que melhor caracteriza o perfil laboratorial desse paciente.",
    "options": [
      "CPK normal, creatinina sérica normal, potássio diminuído, mioglobina no sangue diminuída.",
      "Creatinina sérica e urinária diminuídas, CPK diminuído, cálcio diminuído e mioglobina no sangue diminuída.",
      "CPK aumentado, mioglobina na urina e no sangue aumentadas, potássio aumentado, creatinina urinária e sérica aumentada e cálcio aumentado.",
      "CPK diminuído, mioglobina na urina e no sangue diminuída, potássio diminuído, creatinina urinária e sérica normal e cálcio normal.",
      "Cálcio diminuído, potássio diminuído, mioglobina na urina não detectada, CPK normal e creatinina sérica diminuída."
    ],
    "answer": 2,
    "explanation": "Pelo gabarito, o perfil é CPK e mioglobina (sangue/urina) elevados, hipercalemia e creatinina elevada por lesão muscular e injúria renal. Ressalva: o cálcio costuma cair na fase inicial e subir na recuperação; a alternativa C é a única compatível no conjunto.",
    "optionExplanations": [
      "Errada: CPK/mioglobina sobem, não ficam normais/baixas.",
      "Errada: CPK e creatinina sobem.",
      "Correta pelo gabarito: conjunto de elevações típico, com a ressalva do cálcio.",
      "Errada: inverte as alterações.",
      "Errada: mioglobina é detectável e CPK está alto."
    ],
    "ano": 2018,
    "orgao": "SES-PE",
    "cargo": "Analista em Saúde — Biomédico (Diarista)",
    "source": "SES-PE 2018 — Instituto AOCP — Analista em Saúde Biomédico (Diarista), Prova 1, manhã; gabarito pós-recursos (manhã). Somente conhecimentos específicos (q21–40); núcleo comum q1–20 já importado em outro banco SES-PE. Nenhuma específica anulada.",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/65891/instituto-aocp-2018-ses-pe-analista-em-saude-biomedico-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-biomedico-024",
    "subject": "Biomedicina / Análises Clínicas",
    "topic": "Soluções — diluição",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Biomedicina",
    "difficulty": "Fácil",
    "question": "(SES-PE 2018, Instituto AOCP, Analista em Saúde — Biomédico, Prova 1 (manhã), questão 24) Um técnico solicitou ajuda para descobrir o volume de água que deve ser acrescentado a 300 mL de solução de HCl a 1,5 mol/L para torná-la uma solução a 0,3 mol/L. Qual é esse volume?",
    "options": [
      "1,2 L.",
      "120 mL.",
      "1500 mL.",
      "360 mL.",
      "1,5 L."
    ],
    "answer": 0,
    "explanation": "C1V1=C2V2: 1,5×0,300=0,3×V2, logo V2=1,5 L; água acrescentada = 1,5−0,3=1,2 L.",
    "optionExplanations": [
      "Correta: volume final 1,5 L menos 0,3 L iniciais.",
      "Errada: cálculo incorreto.",
      "Errada: 1,5 L é o volume final, não o acrescentado.",
      "Errada: cálculo incorreto.",
      "Errada: é o volume final da solução."
    ],
    "ano": 2018,
    "orgao": "SES-PE",
    "cargo": "Analista em Saúde — Biomédico (Diarista)",
    "source": "SES-PE 2018 — Instituto AOCP — Analista em Saúde Biomédico (Diarista), Prova 1, manhã; gabarito pós-recursos (manhã). Somente conhecimentos específicos (q21–40); núcleo comum q1–20 já importado em outro banco SES-PE. Nenhuma específica anulada.",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/65891/instituto-aocp-2018-ses-pe-analista-em-saude-biomedico-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-biomedico-025",
    "subject": "Biomedicina / Análises Clínicas",
    "topic": "Microscopia",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Biomedicina",
    "difficulty": "Fácil",
    "question": "(SES-PE 2018, Instituto AOCP, Analista em Saúde — Biomédico, Prova 1 (manhã), questão 25) O microscópio óptico é indispensável na rotina laboratorial. Sobre o microscópio, é correto afirmar que o aumento total da imagem observada é resultado da seguinte multiplicação:",
    "options": [
      "aumento do condensador × aumento da objetiva.",
      "aumento da ocular × aumento do condensador.",
      "aumento do prisma × aumento do condensador.",
      "aumento da objetiva × aumento da ocular.",
      "aumento do prisma × aumento da ocular."
    ],
    "answer": 3,
    "explanation": "Aumento total = aumento da objetiva × aumento da ocular; condensador concentra luz e prisma desvia o feixe, sem ampliar.",
    "optionExplanations": [
      "Errada: condensador não amplia.",
      "Errada: condensador não amplia.",
      "Errada: nenhum dos dois amplia.",
      "Correta: objetiva × ocular.",
      "Errada: prisma não amplia."
    ],
    "ano": 2018,
    "orgao": "SES-PE",
    "cargo": "Analista em Saúde — Biomédico (Diarista)",
    "source": "SES-PE 2018 — Instituto AOCP — Analista em Saúde Biomédico (Diarista), Prova 1, manhã; gabarito pós-recursos (manhã). Somente conhecimentos específicos (q21–40); núcleo comum q1–20 já importado em outro banco SES-PE. Nenhuma específica anulada.",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/65891/instituto-aocp-2018-ses-pe-analista-em-saude-biomedico-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-biomedico-026",
    "subject": "Biomedicina / Análises Clínicas",
    "topic": "Coleta — ordem dos tubos (CLSI, vidro)",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Biomedicina",
    "difficulty": "Difícil",
    "question": "(SES-PE 2018, Instituto AOCP, Analista em Saúde — Biomédico, Prova 1 (manhã), questão 26) Para a coleta de sangue, a CLSI preconiza uma sequência para evitar contaminação de aditivo de um tubo para o subsequente. Assinale a alternativa que apresenta a sequência correta de coleta em tubos de vidro.",
    "options": [
      "Frascos para hemocultura; tubos para soro vidro-siliconizados (tampa vermelha); tubos com citrato (tampa azul-claro); tubos para soro com ativador de coágulo com gel separador (tampa amarela); tubos com heparina com ou sem gel separador de plasma (tampa verde); tubos com EDTA (tampa roxa); tubos com fluoreto (tampa cinza).",
      "Tubos com citrato (tampa azul-claro); tubos para soro vidro-siliconizados (tampa vermelha); tubos com fluoreto (tampa cinza); tubos para soro com ativador de coágulo com gel separador (tampa amarela); tubos com heparina (tampa verde); tubos com EDTA (tampa roxa); frascos para hemocultura.",
      "Frascos para hemocultura; tubos com EDTA (tampa roxa); tubos com citrato (tampa azul-claro); tubos para soro com ativador de coágulo com gel separador (tampa amarela); tubos para soro vidro-siliconizados (tampa vermelha); tubos com heparina (tampa verde); tubos com fluoreto (tampa cinza).",
      "Frascos para hemocultura; tubos com citrato (tampa azul-claro); tubos para soro com ativador de coágulo, com ou sem gel separador (tampa vermelha ou amarela); tubos com heparina (tampa verde); tubos com EDTA (tampa roxa); tubos com fluoreto (tampa cinza).",
      "Frascos para hemocultura; tubos para soro com ativador de coágulo, com ou sem gel separador (tampa vermelha ou amarela); tubos com EDTA (tampa roxa); tubos com fluoreto (tampa cinza); tubos com citrato (tampa azul-claro); tubos com heparina (tampa verde)."
    ],
    "answer": 0,
    "explanation": "Na ordem CLSI para tubos de vidro: hemocultura, soro vidro-siliconizado (vermelha), citrato, soro com gel (amarela), heparina, EDTA e fluoreto. A alternativa D corresponde à ordem dos tubos plásticos.",
    "optionExplanations": [
      "Correta: ordem de vidro da CLSI.",
      "Errada: hemocultura deve ser primeira.",
      "Errada: EDTA não vem logo após hemocultura.",
      "Errada: é a ordem para tubos plásticos.",
      "Errada: citrato/heparina fora de posição."
    ],
    "ano": 2018,
    "orgao": "SES-PE",
    "cargo": "Analista em Saúde — Biomédico (Diarista)",
    "source": "SES-PE 2018 — Instituto AOCP — Analista em Saúde Biomédico (Diarista), Prova 1, manhã; gabarito pós-recursos (manhã). Somente conhecimentos específicos (q21–40); núcleo comum q1–20 já importado em outro banco SES-PE. Nenhuma específica anulada.",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/65891/instituto-aocp-2018-ses-pe-analista-em-saude-biomedico-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-biomedico-027",
    "subject": "Biomedicina / Análises Clínicas",
    "topic": "Microbiologia — hanseníase",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Biomedicina",
    "difficulty": "Fácil",
    "question": "(SES-PE 2018, Instituto AOCP, Analista em Saúde — Biomédico, Prova 1 (manhã), questão 27) O Mycobacterium leprae ou bacilo de Hansen é parasita intracelular obrigatório, bacilo levemente encurvado, Gram-positivo e fortemente álcool-ácido resistente quando submetido à coloração de",
    "options": [
      "Gram.",
      "Azul de Metileno.",
      "Ziehl-Neelsen.",
      "Violeta de Genciana.",
      "May-Grunwald."
    ],
    "answer": 2,
    "explanation": "Bacilos álcool-ácido resistentes são demonstrados pela coloração de Ziehl-Neelsen (fucsina fenicada, descoloração álcool-ácida e contraste).",
    "optionExplanations": [
      "Errada: Gram não demonstra álcool-ácido resistência.",
      "Errada: é corante de contraste/azul simples.",
      "Correta: Ziehl-Neelsen.",
      "Errada: violeta de genciana é corante do Gram.",
      "Errada: May-Grünwald é para esfregaços sanguíneos."
    ],
    "ano": 2018,
    "orgao": "SES-PE",
    "cargo": "Analista em Saúde — Biomédico (Diarista)",
    "source": "SES-PE 2018 — Instituto AOCP — Analista em Saúde Biomédico (Diarista), Prova 1, manhã; gabarito pós-recursos (manhã). Somente conhecimentos específicos (q21–40); núcleo comum q1–20 já importado em outro banco SES-PE. Nenhuma específica anulada.",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/65891/instituto-aocp-2018-ses-pe-analista-em-saude-biomedico-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-biomedico-028",
    "subject": "Biomedicina / Análises Clínicas",
    "topic": "Microbiologia — coloração de Gram",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Biomedicina",
    "difficulty": "Média",
    "question": "(SES-PE 2018, Instituto AOCP, Analista em Saúde — Biomédico, Prova 1 (manhã), questão 28) A coloração de Gram diferencia microrganismos pela composição química e integridade da parede celular em Gram-positivos e Gram-negativos. Qual alternativa apresenta a sequência correta do método de coloração de Gram?",
    "options": [
      "Cristal de violeta, álcool cetona, lugol, safranina.",
      "Cristal de violeta, lugol, álcool cetona, azul de cresil brilhante.",
      "Cristal de violeta, álcool cetona, lugol, fucsina.",
      "Cristal de violeta, lugol, azul de metileno, fucsina.",
      "Cristal de violeta, lugol, álcool cetona, fucsina/safranina."
    ],
    "answer": 4,
    "explanation": "Gram: cristal violeta (corante primário), lugol (mordente), álcool-cetona (descorante) e fucsina/safranina (contracorante).",
    "optionExplanations": [
      "Errada: descorante antes do mordente.",
      "Errada: contracorante errado.",
      "Errada: ordem mordente/descorante invertida.",
      "Errada: azul de metileno não é o descorante.",
      "Correta: violeta, lugol, álcool-cetona, fucsina/safranina."
    ],
    "ano": 2018,
    "orgao": "SES-PE",
    "cargo": "Analista em Saúde — Biomédico (Diarista)",
    "source": "SES-PE 2018 — Instituto AOCP — Analista em Saúde Biomédico (Diarista), Prova 1, manhã; gabarito pós-recursos (manhã). Somente conhecimentos específicos (q21–40); núcleo comum q1–20 já importado em outro banco SES-PE. Nenhuma específica anulada.",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/65891/instituto-aocp-2018-ses-pe-analista-em-saude-biomedico-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-biomedico-029",
    "subject": "Biomedicina / Análises Clínicas",
    "topic": "Hematologia — anemia megaloblástica",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Biomedicina",
    "difficulty": "Média",
    "question": "(SES-PE 2018, Instituto AOCP, Analista em Saúde — Biomédico, Prova 1 (manhã), questão 29) Anemias por deficiência de vitamina B12 ou ácido fólico são indispensáveis à produção de hemoglobina. Para o diagnóstico, dosagens séricas de ácido metilmalônico e homocisteína confirmam qual das seguintes anemias?",
    "options": [
      "Anemia hemolítica.",
      "Anemia megaloblástica.",
      "Anemia falciforme.",
      "Anemia ferropriva.",
      "Anemia de doença crônica."
    ],
    "answer": 1,
    "explanation": "Deficiência de B12/folato causa anemia megaloblástica; homocisteína sobe em ambas e ácido metilmalônico sobe na deficiência de B12.",
    "optionExplanations": [
      "Errada: hemolítica se avalia por LDH, bilirrubina, haptoglobina e reticulócitos.",
      "Correta: megaloblástica (B12/folato).",
      "Errada: falciforme é hemoglobinopatia genética.",
      "Errada: ferropriva é por deficiência de ferro.",
      "Errada: doença crônica envolve inflamação/hepcidina."
    ],
    "ano": 2018,
    "orgao": "SES-PE",
    "cargo": "Analista em Saúde — Biomédico (Diarista)",
    "source": "SES-PE 2018 — Instituto AOCP — Analista em Saúde Biomédico (Diarista), Prova 1, manhã; gabarito pós-recursos (manhã). Somente conhecimentos específicos (q21–40); núcleo comum q1–20 já importado em outro banco SES-PE. Nenhuma específica anulada.",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/65891/instituto-aocp-2018-ses-pe-analista-em-saude-biomedico-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-biomedico-030",
    "subject": "Biomedicina / Análises Clínicas",
    "topic": "Hemostasia — coagulograma",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Biomedicina",
    "difficulty": "Média",
    "question": "(SES-PE 2018, Instituto AOCP, Analista em Saúde — Biomédico, Prova 1 (manhã), questão 30) Paciente de 74 anos com fratura de fêmur será submetida a cirurgia de grandes proporções. O exame solicitado para avaliar a hemostasia é o coagulograma. Assinale a alternativa que apresenta os exames que fazem parte desse rol de análises.",
    "options": [
      "Tempo de protrombina, tempo de tromboplastina parcial ativada, tempo de coagulação, tempo de sangramento, contagem de plaquetas.",
      "Contagem de plaquetas, dosagem de hemoglobina ativada, tempo de tromboplastina, tempo de sangramento.",
      "Tempo de protrombina, tempo de tromboplastina parcial ativada, tempo de coagulação, tempo de sangramento, dosagem de hemoglobina, RDW.",
      "Tempo de protrombina, tempo de tromboplastina parcial ativada, tempo de coagulação, tempo de sangramento, contagem de hemácias, índice de anisocitose.",
      "Hematócrito, contagem de leucócitos, tempo de protrombina, tempo de tromboplastina parcial ativada, tempo de coagulação, tempo de sangramento."
    ],
    "answer": 0,
    "explanation": "Coagulograma clássico: TP, TTPA, tempo de coagulação, tempo de sangramento e contagem de plaquetas.",
    "optionExplanations": [
      "Correta: os cinco exames do coagulograma.",
      "Errada: 'hemoglobina ativada' não existe e falta TP/TC.",
      "Errada: hemoglobina e RDW são do hemograma.",
      "Errada: hemácias/anisocitose são do hemograma.",
      "Errada: hematócrito/leucócitos são do hemograma e falta plaquetas."
    ],
    "ano": 2018,
    "orgao": "SES-PE",
    "cargo": "Analista em Saúde — Biomédico (Diarista)",
    "source": "SES-PE 2018 — Instituto AOCP — Analista em Saúde Biomédico (Diarista), Prova 1, manhã; gabarito pós-recursos (manhã). Somente conhecimentos específicos (q21–40); núcleo comum q1–20 já importado em outro banco SES-PE. Nenhuma específica anulada.",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/65891/instituto-aocp-2018-ses-pe-analista-em-saude-biomedico-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-biomedico-031",
    "subject": "Biomedicina / Análises Clínicas",
    "topic": "Hemostasia — TAP e KPTT",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Biomedicina",
    "difficulty": "Fácil",
    "question": "(SES-PE 2018, Instituto AOCP, Analista em Saúde — Biomédico, Prova 1 (manhã), questão 31) Os testes de coagulação avaliam distúrbios hemorrágicos e hemostasia pré-operatória. Dentre os testes realizados, têm-se o TAP e o KPTT, que avaliam, respectivamente:",
    "options": [
      "via intrínseca da cascata de coagulação e via extrínseca da cascata de coagulação.",
      "via de maturação plaquetária e via extrínseca da cascata de coagulação.",
      "via extrínseca da cascata de coagulação e via intrínseca da cascata de coagulação.",
      "via intrínseca da cascata de coagulação e via de maturação plaquetária.",
      "via de maturação de plaquetas e via de resistência capilar."
    ],
    "answer": 2,
    "explanation": "TAP/TP avalia via extrínseca (fator VII) e comum; KPTT/TTPA avalia via intrínseca e comum.",
    "optionExplanations": [
      "Errada: ordem invertida.",
      "Errada: TAP não avalia maturação plaquetária.",
      "Correta: extrínseca e intrínseca, respectivamente.",
      "Errada: nenhum avalia maturação plaquetária.",
      "Errada: nenhum avalia maturação/resistência capilar."
    ],
    "ano": 2018,
    "orgao": "SES-PE",
    "cargo": "Analista em Saúde — Biomédico (Diarista)",
    "source": "SES-PE 2018 — Instituto AOCP — Analista em Saúde Biomédico (Diarista), Prova 1, manhã; gabarito pós-recursos (manhã). Somente conhecimentos específicos (q21–40); núcleo comum q1–20 já importado em outro banco SES-PE. Nenhuma específica anulada.",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/65891/instituto-aocp-2018-ses-pe-analista-em-saude-biomedico-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-biomedico-032",
    "subject": "Biomedicina / Análises Clínicas",
    "topic": "Esterilização",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Biomedicina",
    "difficulty": "Fácil",
    "question": "(SES-PE 2018, Instituto AOCP, Analista em Saúde — Biomédico, Prova 1 (manhã), questão 32) A esterilização promove inativação de microrganismos principalmente por desnaturação proteica, por métodos físicos, químicos ou físico-químicos (calor seco ou úmido, radiação ou filtração). Assinale a alternativa que NÃO corresponde ao método de esterilização por processo físico.",
    "options": [
      "Ebulição.",
      "Pasteurização.",
      "Glutaraldeído.",
      "Autoclavação.",
      "Tindalização."
    ],
    "answer": 2,
    "explanation": "Glutaraldeído é agente químico; ebulição, pasteurização, autoclavação e tindalização são processos físicos por calor.",
    "optionExplanations": [
      "É físico (calor úmido), logo não é a resposta.",
      "É físico (calor), logo não é a resposta.",
      "Correta: glutaraldeído é método químico.",
      "É físico (vapor sob pressão), logo não é a resposta.",
      "É físico (calor fracionado), logo não é a resposta."
    ],
    "ano": 2018,
    "orgao": "SES-PE",
    "cargo": "Analista em Saúde — Biomédico (Diarista)",
    "source": "SES-PE 2018 — Instituto AOCP — Analista em Saúde Biomédico (Diarista), Prova 1, manhã; gabarito pós-recursos (manhã). Somente conhecimentos específicos (q21–40); núcleo comum q1–20 já importado em outro banco SES-PE. Nenhuma específica anulada.",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/65891/instituto-aocp-2018-ses-pe-analista-em-saude-biomedico-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-biomedico-033",
    "subject": "Biomedicina / Análises Clínicas",
    "topic": "Hematologia — resistência globular",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Biomedicina",
    "difficulty": "Média",
    "question": "(SES-PE 2018, Instituto AOCP, Analista em Saúde — Biomédico, Prova 1 (manhã), questão 33) O teste de resistência osmótica em solução de NaCl a 0,36%, ou teste de resistência globular, é utilizado para detectar portadores de",
    "options": [
      "giardíase.",
      "tuberculose.",
      "talassemia beta.",
      "sífilis.",
      "hanseníase."
    ],
    "answer": 2,
    "explanation": "Hemácias microcíticas da talassemia beta (traço) resistem mais à hemólise em NaCl 0,36%; o teste é triagem de portadores.",
    "optionExplanations": [
      "Errada: giardíase é parasitose intestinal.",
      "Errada: tuberculose é diagnosticada por baciloscopia/cultura/NAAT.",
      "Correta: talassemia beta.",
      "Errada: sífilis é sorologia/treponêmicos.",
      "Errada: hanseníase é baciloscopia/biópsia."
    ],
    "ano": 2018,
    "orgao": "SES-PE",
    "cargo": "Analista em Saúde — Biomédico (Diarista)",
    "source": "SES-PE 2018 — Instituto AOCP — Analista em Saúde Biomédico (Diarista), Prova 1, manhã; gabarito pós-recursos (manhã). Somente conhecimentos específicos (q21–40); núcleo comum q1–20 já importado em outro banco SES-PE. Nenhuma específica anulada.",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/65891/instituto-aocp-2018-ses-pe-analista-em-saude-biomedico-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-biomedico-034",
    "subject": "Biomedicina / Análises Clínicas",
    "topic": "Microbiologia — diarreia aguda",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Biomedicina",
    "difficulty": "Média",
    "question": "(SES-PE 2018, Instituto AOCP, Analista em Saúde — Biomédico, Prova 1 (manhã), questão 34) Paciente de 28 anos com desidratação intensa por vômitos e diarreia há 3 dias. A diarreia aguda pode ser causada por uma série de agentes. São os principais agentes comumente associados às diarreias, EXCETO",
    "options": [
      "Shigella sp.",
      "Escherichia coli enterotoxigênica.",
      "Pseudomonas aeruginosa.",
      "Yersinia enterocolitica.",
      "Campylobacter sp."
    ],
    "answer": 2,
    "explanation": "Shigella, ETEC, Yersinia e Campylobacter são enteropatógenos diarreicos clássicos; Pseudomonas aeruginosa é oportunista, não causa comum de diarreia aguda.",
    "optionExplanations": [
      "É agente diarreico, logo não é a exceção.",
      "É agente diarreico, logo não é a exceção.",
      "Correta: Pseudomonas não é causa comum de diarreia.",
      "É agente diarreico, logo não é a exceção.",
      "É agente diarreico, logo não é a exceção."
    ],
    "ano": 2018,
    "orgao": "SES-PE",
    "cargo": "Analista em Saúde — Biomédico (Diarista)",
    "source": "SES-PE 2018 — Instituto AOCP — Analista em Saúde Biomédico (Diarista), Prova 1, manhã; gabarito pós-recursos (manhã). Somente conhecimentos específicos (q21–40); núcleo comum q1–20 já importado em outro banco SES-PE. Nenhuma específica anulada.",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/65891/instituto-aocp-2018-ses-pe-analista-em-saude-biomedico-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-biomedico-035",
    "subject": "Biomedicina / Análises Clínicas",
    "topic": "Microbiologia — antibiograma",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Biomedicina",
    "difficulty": "Média",
    "question": "(SES-PE 2018, Instituto AOCP, Analista em Saúde — Biomédico, Prova 1 (manhã), questão 35) O teste de sensibilidade aos antimicrobianos (TSA), ou antibiograma, verifica sensibilidade ou resistência de uma bactéria a uma droga para orientar a seleção do antibiótico. Em relação ao assunto, assinale a alternativa INCORRETA.",
    "options": [
      "A droga difunde-se radialmente através do ágar, resultando em gradiente com concentração decrescente a partir do disco.",
      "A técnica mais utilizada na rotina para a realização do antibiograma é a de disco-difusão.",
      "O TSA baseia-se na inibição do crescimento do microrganismo na superfície do ágar frente a discos de papel-filtro impregnados com concentração definida da droga.",
      "O diâmetro do halo formado é invariável, independente do tipo de droga utilizada e da sensibilidade ou resistência da bactéria frente à droga.",
      "A leitura é realizada considerando a presença de um halo de inibição ao redor do disco."
    ],
    "answer": 3,
    "explanation": "O diâmetro do halo varia com a droga, sua difusão e a sensibilidade da bactéria; é justamente essa medida que classifica S/I/R.",
    "optionExplanations": [
      "Correta, logo não é a incorreta.",
      "Correta, logo não é a incorreta.",
      "Correta, logo não é a incorreta.",
      "Correta (é a incorreta): halo varia e é interpretado por tabelas.",
      "Correta, logo não é a incorreta."
    ],
    "ano": 2018,
    "orgao": "SES-PE",
    "cargo": "Analista em Saúde — Biomédico (Diarista)",
    "source": "SES-PE 2018 — Instituto AOCP — Analista em Saúde Biomédico (Diarista), Prova 1, manhã; gabarito pós-recursos (manhã). Somente conhecimentos específicos (q21–40); núcleo comum q1–20 já importado em outro banco SES-PE. Nenhuma específica anulada.",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/65891/instituto-aocp-2018-ses-pe-analista-em-saude-biomedico-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-biomedico-036",
    "subject": "Biomedicina / Análises Clínicas",
    "topic": "Biossegurança — acidente com material biológico",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Biomedicina",
    "difficulty": "Média",
    "question": "(SES-PE 2018, Instituto AOCP, Analista em Saúde — Biomédico, Prova 1 (manhã), questão 36) Em relação a acidente com materiais biológicos altamente contaminantes, assinale a alternativa que corresponde à conduta mais adequada após o acidente.",
    "options": [
      "Lavar o local exposto com água hiperclorada, adicionando 5 gotas de HCl, para eliminar os germes nos casos de exposição percutânea ou cutânea.",
      "Usar solução de formaldeído 10%.",
      "Lavar o local com éter.",
      "Lavar o local com solução alcoólica e, posteriormente, com solução de formalina para parar o sangramento.",
      "Nas exposições de mucosas, deve-se lavar com água ou solução salina."
    ],
    "answer": 4,
    "explanation": "Exposição de mucosa: lavar abundantemente com água ou solução salina; pele com água e sabão. Substâncias cáusticas/irritantes são contraindicadas.",
    "optionExplanations": [
      "Errada: HCl/água hiperclorada lesiona tecido e é contraindicado.",
      "Errada: formaldeído é tóxico/irritante.",
      "Errada: éter não é conduta recomendada.",
      "Errada: formalina é contraindicada.",
      "Correta: água ou solução salina nas mucosas."
    ],
    "ano": 2018,
    "orgao": "SES-PE",
    "cargo": "Analista em Saúde — Biomédico (Diarista)",
    "source": "SES-PE 2018 — Instituto AOCP — Analista em Saúde Biomédico (Diarista), Prova 1, manhã; gabarito pós-recursos (manhã). Somente conhecimentos específicos (q21–40); núcleo comum q1–20 já importado em outro banco SES-PE. Nenhuma específica anulada.",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/65891/instituto-aocp-2018-ses-pe-analista-em-saude-biomedico-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-biomedico-037",
    "subject": "Biomedicina / Análises Clínicas",
    "topic": "Urinálise — urobilinogênio",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Biomedicina",
    "difficulty": "Média",
    "question": "(SES-PE 2018, Instituto AOCP, Analista em Saúde — Biomédico, Prova 1 (manhã), questão 37) Paciente de 51 anos realizou exame parcial de urina com positividade para urobilinogênio. Sobre o urobilinogênio, assinale a alternativa correta.",
    "options": [
      "É um produto da degradação da hemoglobina.",
      "É um produto da degradação da glicose.",
      "Está ligado à lesão de células cardíacas.",
      "É um produto da degradação da bilirrubina.",
      "Está ligado a lesões de células neuronais e sua presença na urina sugere possibilidade de AVCI."
    ],
    "answer": 3,
    "explanation": "Urobilinogênio deriva da bilirrubina conjugada metabolizada pela flora intestinal; parte é reabsorvida e excretada na urina.",
    "optionExplanations": [
      "Errada: indiretamente vem do heme, mas o produto imediato é da bilirrubina.",
      "Errada: sem relação com glicose.",
      "Errada: sem relação com lesão cardíaca.",
      "Correta: produto da degradação da bilirrubina.",
      "Errada: sem relação com lesão neuronal/AVCI."
    ],
    "ano": 2018,
    "orgao": "SES-PE",
    "cargo": "Analista em Saúde — Biomédico (Diarista)",
    "source": "SES-PE 2018 — Instituto AOCP — Analista em Saúde Biomédico (Diarista), Prova 1, manhã; gabarito pós-recursos (manhã). Somente conhecimentos específicos (q21–40); núcleo comum q1–20 já importado em outro banco SES-PE. Nenhuma específica anulada.",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/65891/instituto-aocp-2018-ses-pe-analista-em-saude-biomedico-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-biomedico-038",
    "subject": "Biomedicina / Análises Clínicas",
    "topic": "Imuno-hematologia — prova reversa",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Biomedicina",
    "difficulty": "Média",
    "question": "(SES-PE 2018, Instituto AOCP, Analista em Saúde — Biomédico, Prova 1 (manhã), questão 38) Gestante de 25 anos, tipo sanguíneo B negativo. Na conferência, o biomédico observou, nos tubos de tipagem sanguínea prova reversa, o seguinte resultado:",
    "options": [
      "Tubo Reversa A: positivo; Tubo Reversa B: positivo.",
      "Tubo Reversa A: negativo; Tubo Reversa B: positivo.",
      "Tubo Reversa A: negativo; Tubo Reversa B: positivo; Tubo Reversa O: positivo.",
      "Tubo Reversa A: positivo; Tubo Reversa B: positivo; Tubo Reversa O: negativo.",
      "Tubo Reversa A: positivo; Tubo Reversa B: negativo."
    ],
    "answer": 4,
    "explanation": "Grupo B tem anti-A no plasma: prova reversa aglutina hemácias A (positivo) e não aglutina hemácias B (negativo).",
    "optionExplanations": [
      "Errada: seria grupo O (anti-A e anti-B).",
      "Errada: seria grupo A (anti-B).",
      "Errada: reversa O positiva sugere anticorpo irregular, não o padrão B.",
      "Errada: padrão de grupo O.",
      "Correta: anti-A presente, anti-B ausente."
    ],
    "ano": 2018,
    "orgao": "SES-PE",
    "cargo": "Analista em Saúde — Biomédico (Diarista)",
    "source": "SES-PE 2018 — Instituto AOCP — Analista em Saúde Biomédico (Diarista), Prova 1, manhã; gabarito pós-recursos (manhã). Somente conhecimentos específicos (q21–40); núcleo comum q1–20 já importado em outro banco SES-PE. Nenhuma específica anulada.",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/65891/instituto-aocp-2018-ses-pe-analista-em-saude-biomedico-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-biomedico-039",
    "subject": "Biomedicina / Análises Clínicas",
    "topic": "Vidraria — precisão volumétrica",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Biomedicina",
    "difficulty": "Fácil",
    "question": "(SES-PE 2018, Instituto AOCP, Analista em Saúde — Biomédico, Prova 1 (manhã), questão 39) Para preparação de solução, o técnico precisava de recipiente muito preciso para aferição de volume exato. O biomédico indicou qual dos seguintes recipientes como o mais preciso?",
    "options": [
      "Béquer de 2000 mL.",
      "Balão volumétrico de 100 mL.",
      "Béquer de 100 mL.",
      "Proveta de 100 mL.",
      "Béquer de 1000 mL."
    ],
    "answer": 1,
    "explanation": "Balão volumétrico é vidraria de precisão calibrada para um volume exato; béquer é aproximado e proveta é intermediária.",
    "optionExplanations": [
      "Errada: béquer é pouco preciso.",
      "Correta: balão volumétrico.",
      "Errada: béquer é pouco preciso.",
      "Errada: proveta é menos precisa que balão volumétrico.",
      "Errada: béquer é pouco preciso."
    ],
    "ano": 2018,
    "orgao": "SES-PE",
    "cargo": "Analista em Saúde — Biomédico (Diarista)",
    "source": "SES-PE 2018 — Instituto AOCP — Analista em Saúde Biomédico (Diarista), Prova 1, manhã; gabarito pós-recursos (manhã). Somente conhecimentos específicos (q21–40); núcleo comum q1–20 já importado em outro banco SES-PE. Nenhuma específica anulada.",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/65891/instituto-aocp-2018-ses-pe-analista-em-saude-biomedico-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "sespe2018-biomedico-040",
    "subject": "Biomedicina / Análises Clínicas",
    "topic": "Microbiologia — prova da coagulase",
    "banca": "Instituto AOCP",
    "level": "Superior",
    "curso": "Biomedicina",
    "difficulty": "Fácil",
    "question": "(SES-PE 2018, Instituto AOCP, Analista em Saúde — Biomédico, Prova 1 (manhã), questão 40) Dentre as provas bioquímicas de identificação de microrganismos, uma das mais comuns é a prova da coagulase. Qual microrganismo apresenta resultado positivo para essa prova?",
    "options": [
      "Staphylococcus aureus.",
      "Staphylococcus epidermidis.",
      "Streptococcus pyogenes.",
      "Staphylococcus agalactiae.",
      "Streptococcus sinis."
    ],
    "answer": 0,
    "explanation": "Staphylococcus aureus é coagulase-positivo, diferenciando-se dos estafilococos coagulase-negativos como S. epidermidis. Grafias das alternativas conforme o caderno.",
    "optionExplanations": [
      "Correta: S. aureus é coagulase-positivo.",
      "Errada: S. epidermidis é coagulase-negativo.",
      "Errada: estreptococos não produzem coagulase.",
      "Errada: nome incorreto (Streptococcus agalactiae), coagulase-negativo.",
      "Errada: nome incorreto e sem coagulase."
    ],
    "ano": 2018,
    "orgao": "SES-PE",
    "cargo": "Analista em Saúde — Biomédico (Diarista)",
    "source": "SES-PE 2018 — Instituto AOCP — Analista em Saúde Biomédico (Diarista), Prova 1, manhã; gabarito pós-recursos (manhã). Somente conhecimentos específicos (q21–40); núcleo comum q1–20 já importado em outro banco SES-PE. Nenhuma específica anulada.",
    "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/65891/instituto-aocp-2018-ses-pe-analista-em-saude-biomedico-prova.pdf",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  }
];
  window.GameGuessAcademyBankSesPe2018Biomedico = { questions };
  const v5 = window.GameGuessAcademyContentV5;
  if (v5 && Array.isArray(v5.questions)) v5.questions.push(...questions);
})();
