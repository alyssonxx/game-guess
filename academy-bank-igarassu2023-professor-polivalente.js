// Banco Igarassu (PE) 2023 — SUSTENTE (Instituto Brasileiro para
// o Desenvolvimento Sustentável), Seleção Pública Simplificada
// da Secretaria de Educação de Igarassu-PE, Edital nº 01/2022
// (Portaria nº 1688, de 07/12/2022), cargo Professor
// Polivalente — Ensino Fundamental Séries Iniciais (nível
// superior, licenciatura plena em Pedagogia; 257 vagas +
// cadastro de reserva), prova objetiva aplicada em
// 22/01/2023, com 50 questões de múltipla escolha (A-E):
// 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e
// 20 específicos de Professor Polivalente. Núcleo ainda sem
// banco na main (conferido na lista de academy-bank-*.js
// antes da importação: 220 arquivos; de Igarassu só havia
// Recepcionista 2019, certame diverso). Educação é área
// recorrente nos concursos de Pernambuco previstos para
// 2027. NÚCLEO COMUM: Língua Portuguesa (1 a 15) e
// Conhecimentos Pedagógicos (16 a 30) são compartilhados
// com os demais cargos de professor da mesma seleção
// (Português, Matemática, História, Geografia, Educação
// Física e Ciências) — não reimportar esse núcleo ao
// importar outro cargo do certame.
// GABARITO: OFICIAL DEFINITIVO da SUSTENTE (pós-recursos),
// conferido questão a questão contra o caderno oficial.
// Alterações do definitivo: questões 3 e 11 ANULADAS e
// questão 5 alterada de E para C.
// EXCLUSÕES (10 de 50): 3 e 11, anuladas no definitivo;
// 12, 13, 14 e 15, dependentes de charges (textos 2 e 3)
// não reproduzíveis em texto; 23, com segunda alternativa
// correta defensável (A, sobre gestão democrática/PPP, e
// B, gabarito, ambas fiéis à literatura de Veiga); 41,
// dependente de plano de aula externo apenas linkado no
// caderno; 44, dependente de ilustrações das fases da
// alfabetização; 48, dependente da imagem da atividade.
// Entraram 40 questões, mantida a numeração original nos
// ids. Explicações próprias do Game Guess, fundamentadas
// na LDB, no ECA, nas DCN, na BNCC e na literatura
// pedagógica aplicável.
(() => {
  'use strict';
  const questions = [
  {
    "id": "igarassu2023-professor-polivalente-001",
    "subject": "Língua Portuguesa",
    "topic": "Interpretação de texto",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 1) Texto 1 — “O TEMPO” (Rubem Alves): “Há duas formas de marcar o tempo. Uma delas foi inventada por homens que amam a precisão dos números, matemáticos, astrônomos, cientistas, técnicos. Para marcar o tempo de forma precisa, eles fabricaram ampulhetas, relógios, cronômetros, calendários. [...] A outra foi inventada por homens que sabem que a vida não pode ser medida com calendários e relógios. A vida só pode ser marcada com a vida. [...] Quando as folhas dos plátanos ficam amarelas sabemos que o outono chegou. Os ipês-rosas e amarelos anunciam o inverno. [...] A precisão dos números marca o tempo das máquinas e do dinheiro. O tempo do amor se marca com o corpo. [...] Heráclito foi um filósofo grego fascinado pelo tempo. [...] ‘Tempo é criança brincando, jogando; da criança o reinado’. [...] Heráclito, ao contrário, diz que o tempo é criança, início permanente, movimento circular, o fim que volta sempre ao início, fonte de juventude eterna, possibilidade de novos começos.” Identifique a única alternativa correta em relação à compreensão e à interpretação textual.",
    "options": [
      "Trata-se de um texto objetivo, advindo daí a quantidade maior de substantivos concretos.",
      "Percebe-se uma abordagem subentendida, de que o ser humano deve sair do seu “eu”, olhar o outro, comungar com a natureza, a beleza da vida.",
      "Nota-se que toda a humanidade vive presa ao tempo e isso é o que o torna sedento por continuar vivendo feliz.",
      "Passa despercebida a presença da natureza nas diversas situações da existência humana.",
      "Mostra o autor, em seu relato, a beleza de um texto altamente objetivo, sem interferência de metaplasmos."
    ],
    "answer": 1,
    "explanation": "O cronista contrapõe o tempo cronológico, medido por números, ao tempo vivido, marcado pela natureza, pelo amor e pelos ciclos da vida; daí a leitura de abertura ao outro e à natureza.",
    "optionExplanations": [
      "Incorreta: o texto é subjetivo e reflexivo, não objetivo.",
      "Correta: é a leitura que decorre do contraste entre tempo dos relógios e tempo da vida.",
      "Incorreta: o texto não afirma que toda a humanidade viva feliz presa ao tempo.",
      "Incorreta: a natureza (plátanos, ipês) é central no texto.",
      "Incorreta: não há objetividade predominante; há linguagem figurada e subjetiva."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-002",
    "subject": "Língua Portuguesa",
    "topic": "Gêneros textuais",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 2) Texto 1 — “O TEMPO” (Rubem Alves): “Há duas formas de marcar o tempo. Uma delas foi inventada por homens que amam a precisão dos números, matemáticos, astrônomos, cientistas, técnicos. Para marcar o tempo de forma precisa, eles fabricaram ampulhetas, relógios, cronômetros, calendários. [...] A outra foi inventada por homens que sabem que a vida não pode ser medida com calendários e relógios. A vida só pode ser marcada com a vida. [...] Quando as folhas dos plátanos ficam amarelas sabemos que o outono chegou. Os ipês-rosas e amarelos anunciam o inverno. [...] A precisão dos números marca o tempo das máquinas e do dinheiro. O tempo do amor se marca com o corpo. [...] Heráclito foi um filósofo grego fascinado pelo tempo. [...] ‘Tempo é criança brincando, jogando; da criança o reinado’. [...] Heráclito, ao contrário, diz que o tempo é criança, início permanente, movimento circular, o fim que volta sempre ao início, fonte de juventude eterna, possibilidade de novos começos.” O texto, em análise, é literário. Este tipo possui características diferentes de outros tipos não classificados como literários. Características dele se encontram nas assertivas: I. Trata-se de uma crônica, pertinente ao tipo narrativo. II. Emprega-se, em geral, um tipo de linguagem chamada conotativa. III. Pertence ao tipo dissertativo e vem, normalmente em periódicos. Está(ão) correta(s) apenas:",
    "options": [
      "I e II.",
      "II e III.",
      "I.",
      "I, II e III.",
      "I e III."
    ],
    "answer": 0,
    "explanation": "“O Tempo”, de Rubem Alves, é crônica de base narrativa/reflexiva e usa linguagem conotativa (tempo criança, tempo do amor); não é dissertação argumentativa típica.",
    "optionExplanations": [
      "Correta: I e II descrevem o texto.",
      "Incorreta: III classifica mal o gênero.",
      "Incorreta: falta II, também correta.",
      "Incorreta: III está errada.",
      "Incorreta: III está errada e II foi omitida."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-004",
    "subject": "Língua Portuguesa",
    "topic": "Sintaxe do período composto",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Difícil",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 4) “Qual a magia que informa os ipês, todos eles, em lugares muito diferentes, que é hora de perder as folhas e florescer? E sem misturar as cores. Primeiro os rosas, depois os amarelos e, finalmente, os brancos.” Em relação ao parágrafo em evidência, identifique a única alternativa correta quanto aos aspectos morfossintáticos.",
    "options": [
      "Existem apenas períodos compostos.",
      "São classificadas todas as orações como subordinadas.",
      "Percebem-se sinais de pontuação erroneamente colocados.",
      "Vê-se, no primeiro período oração subordinada e coordenada.",
      "Constitui falha dizer que existe pronome relativo, formador de subordinada adjetiva."
    ],
    "answer": 3,
    "explanation": "No primeiro período há subordinação (“que informa os ipês”, “que é hora...”) articulada a estruturas coordenadas; as demais alternativas generalizam ou negam fatos evidentes, como o pronome relativo “que”.",
    "optionExplanations": [
      "Incorreta: há períodos simples/fragmentos, como “Primeiro os rosas...”.",
      "Incorreta: nem todas as orações são subordinadas.",
      "Incorreta: a pontuação é expressiva, não errônea.",
      "Correta: coexistem subordinação e coordenação no período.",
      "Incorreta: “que” é pronome relativo e introduz subordinada adjetiva."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-005",
    "subject": "Língua Portuguesa",
    "topic": "Morfossintaxe",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Difícil",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 5) “Sugeri que algum compositor compusesse uma sinfonia ou uma brincadeira musical em três movimentos. Primeiro movimento, “Ipê-rosa”, andante tranquilo, em que os violoncelos cantam a paz e a segurança. Segundo movimento, “Ipê-amarelo”, rondo vivace, em que os metais, cores parecidas com a dos ipês, fazem soar a exuberância da vida. Terceiro movimento, “Ipê-branco”, moderato, em que o veludo dos oboés cantam a mansidão. Seria bom se nós, como os ipês, nos abríssemos para o amor no inverno.” Observe as assertivas a fim de assinalar a única alternativa correta. I. Quanto ao emprego de modos e tempos verbais, o autor utilizou modos e tempos diversos. II. Existe coesão com elementos subordinados e coordenados. III. Há elementos circunstanciais de finalidade, de comparação, de conformidade, de finalidade. IV. Nota-se uso de concordância inadequada no excerto. V. Existe numeral cardinal e ordinal além de pronomes pessoais, relativos e indefinido. Correta(s) está(ão) apenas a(s) assertiva(s):",
    "options": [
      "I, II, III e IV.",
      "I, II e V.",
      "I, II, III e V.",
      "II, III e IV.",
      "II, III e V."
    ],
    "answer": 2,
    "explanation": "Gabarito definitivo alterou a questão para C: há tempos/modos variados (sugeri, compusesse, cantam, seria), coesão por subordinação e coordenação, circunstâncias variadas e numerais (“três”, “primeiro/segundo/terceiro”) e pronomes (nós, em que, algum); não há concordância inadequada.",
    "optionExplanations": [
      "Incorreta: inclui IV, falsa.",
      "Incorreta: omite III, considerada correta pela banca.",
      "Correta: I, II, III e V, conforme o gabarito definitivo.",
      "Incorreta: inclui IV e omite I e V.",
      "Incorreta: omite I, correta."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-006",
    "subject": "Língua Portuguesa",
    "topic": "Regência e concordância",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 6) ”...em que os metais, cores parecidas com a dos ipês, fazem soar a exuberância da vida.” Sobre os termos em enfoque será correto afirmar que:",
    "options": [
      "A regência verbal se encontra incorreta.",
      "A concordância verbal foi empregada erroneamente.",
      "O verbo “soar” pede a preposição “a”, então este deveria estar com acento grave, indicativo de crase.",
      "A locução nominal “da vida” poderia ser substituída pelo adjetivo “vital” e não haveria mudança semântica nem sintática.",
      "Todos os substantivos são classificados como concretos."
    ],
    "answer": 3,
    "explanation": "“Da vida” é locução adjetiva equivalente ao adjetivo “vital” (exuberância vital), mantendo função de adjunto adnominal e sentido.",
    "optionExplanations": [
      "Incorreta: “fazer soar algo” está regido corretamente.",
      "Incorreta: “os metais fazem” concorda no plural.",
      "Incorreta: “soar” aqui é transitivo direto; sem crase.",
      "Correta: locução adjetiva pode virar adjetivo correspondente.",
      "Incorreta: “exuberância” e “vida”, no contexto, são abstratos."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-007",
    "subject": "Língua Portuguesa",
    "topic": "Colocação pronominal",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 7) “O tempo do amor se marca com o corpo”. O emprego de próclise se encontra correto, mas não consistiria em erro, caso fosse empregado ênclise. Em observância aos períodos abaixo, identifique a única alternativa em que houve idêntica ocorrência.",
    "options": [
      "O cidadão se ergueu e saiu, ao perceber que havia algo de estranho no ar.",
      "Nunca te ofenderemos, porque temos muito amor por você e por seus familiares.",
      "Quando o chamarem para trabalhar, agradece e segue em frente, confiante em Deus.",
      "Não se entristeça diante de algo que o magoou, permaneça com Fé, tudo passa.",
      "Amar-te-emos para sempre, porque você possui dons espirituais dignos desse amor."
    ],
    "answer": 0,
    "explanation": "Em “o cidadão se ergueu”, a próclise é facultativa, como em “se marca”: também caberia “ergueu-se”. Nas demais há palavra atrativa (nunca, quando, não) ou mesóclise de futuro.",
    "optionExplanations": [
      "Correta: próclise facultativa, ênclise também possível.",
      "Incorreta: “nunca” atrai o pronome; próclise obrigatória.",
      "Incorreta: “quando” atrai o pronome; próclise obrigatória.",
      "Incorreta: “não” atrai o pronome; próclise obrigatória.",
      "Incorreta: é mesóclise com futuro do presente, não próclise facultativa."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-008",
    "subject": "Língua Portuguesa",
    "topic": "Campo semântico",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 8) No parágrafo em análise (sinfonia em três movimentos: violoncelos, metais, oboés, andante, rondo, moderato, vivace), existem palavras pertinentes ao campo musical, marque a única alternativa na qual todas as palavras se relacionem ao citado campo.",
    "options": [
      "Violoncelo, paz, metais.",
      "Sinfonia, compositor, segurança.",
      "Rondo, andante, brincadeira.",
      "Movimento, exuberância, vida.",
      "Oboé, moderato, vivace."
    ],
    "answer": 4,
    "explanation": "Oboé é instrumento e moderato/vivace são andamentos musicais; nas outras há ao menos uma palavra estranha ao campo musical.",
    "optionExplanations": [
      "Incorreta: “paz” não é termo musical.",
      "Incorreta: “segurança” não é termo musical.",
      "Incorreta: “brincadeira” não é termo musical.",
      "Incorreta: “exuberância” e “vida” não são termos musicais.",
      "Correta: os três termos pertencem à música."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-009",
    "subject": "Língua Portuguesa",
    "topic": "Variação linguística",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 9) A Língua Portuguesa, por ser utilizada por muitos falantes, possui muitas variedades. Mesmo, em se tratando de nosso imenso País, existem variedades entre os Estados e até em cidades de um mesmo Estado. Assinale a alternativa em que haja exemplo de formas variantes.",
    "options": [
      "Sandeu, tolo.",
      "Bêbado, bêbedo.",
      "Segar, cegar.",
      "Esperto, experto.",
      "Vadear, vadiar."
    ],
    "answer": 1,
    "explanation": "“Bêbado” e “bêbedo” são formas variantes da mesma palavra; os demais pares são palavras distintas, com sentidos diferentes.",
    "optionExplanations": [
      "Incorreta: são palavras de sentidos diferentes.",
      "Correta: variantes formais do mesmo vocábulo.",
      "Incorreta: “segar” (cortar) e “cegar” (perder a visão) diferem.",
      "Incorreta: “esperto” e “experto” (perito) diferem.",
      "Incorreta: “vadear” (atravessar vau) e “vadiar” (ociosidade) diferem."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-010",
    "subject": "Língua Portuguesa",
    "topic": "Redação oficial",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 10) O conceito de Redação Oficial diverge de redações exigidas em concursos, porque estas quase sempre são dissertativas argumentativas. Assim, temos como características da Redação Oficial, apenas o que se encontra na alternativa:",
    "options": [
      "É um tipo de narrativa, cujas normas são emanadas diretamente do Governo, não podendo ser modificada.",
      "Um documento elaborado apenas por órgãos pertinentes ao Governo Federal e Estadual.",
      "É um tipo de redação, utilizada pelo poder público, em que há um conjunto de normas utilizadas, para redigir seus documentos.",
      "É o modo como são redigidos documentos por órgãos públicos em que constam atos não normativos, para emitir comunicações extras.",
      "Documentos, cuja finalidade principal é comunicar, com subjetividade, atos emanados pelos secretários do governo, apenas federal."
    ],
    "answer": 2,
    "explanation": "Redação oficial é a redação dos atos e comunicações do poder público, regida por normas próprias (Manual de Redação da Presidência), com impessoalidade, clareza e formalidade.",
    "optionExplanations": [
      "Incorreta: não é narrativa e as normas podem ser atualizadas.",
      "Incorreta: abrange também o âmbito municipal.",
      "Correta: define o uso pelo poder público sob normas próprias.",
      "Incorreta: abrange atos normativos e comunicações oficiais em geral.",
      "Incorreta: exige impessoalidade/objetividade, não subjetividade, e não é só federal."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-016",
    "subject": "Conhecimentos Pedagógicos",
    "topic": "Tendências pedagógicas",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 16) A pedagogia progressista tem-se manifestado em três tendências: a libertadora, mais conhecida como pedagogia de Paulo Freire; a libertária, que reúne os defensores da autogestão pedagógica; a crítico-social dos conteúdos que, diferentemente das anteriores, acentua a primazia dos conteúdos no seu confronto com as realidades sociais. Sobre o relacionamento professor-aluno na tendência Progressista Libertadora, assinale a alternativa CORRETA.",
    "options": [
      "A pedagogia institucional visa “em primeiro lugar, transformar a relação professor-aluno no sentido da não diretividade, isto é, considerar desde o início a ineficácia e a nocividade de todos os métodos à base de obrigações e ameaças”. Embora professor e aluno sejam desiguais e diferentes, nada impede que o professor se ponha a serviço do aluno, sem impor suas concepções e ideias, sem transformar o aluno em “objeto”. O professor é um orientador e um catalisador, ele se mistura ao grupo para uma reflexão em comum.",
      "Se o conhecimento resulta de trocas que se estabelecem na interação entre o meio (natural, social, cultural) e o sujeito, sendo o professor o mediador, então a relação pedagógica consiste no provimento das condições em que professores e alunos possam colaborar para fazer progredir essas trocas.",
      "São relações estruturadas e objetivas, com papéis bem definidos: o professor administra as condições de transmissão da matéria, conforme um sistema instrucional eficiente e efetivo em termos de resultados da aprendizagem; o aluno recebe, aprende e fixa as informações. O professor é apenas um elo entre a verdade científica e o aluno, cabendo-lhe empregar o sistema instrucional previsto.",
      "Essa tendência propõe uma educação centrada no aluno, visando formar sua personalidade através da vivência de experiências significativas que lhe permitam desenvolver características inerentes à sua natureza. O professor é um especialista em relações humanas, ao garantir o clima de relacionamento pessoal e autêntico. “Ausentar-se” é a melhor forma de respeito e aceitação plena do aluno. Toda intervenção é ameaçadora, inibidora da aprendizagem.",
      "No diálogo, como método básico, a relação é horizontal, onde educador e educandos se posicionam como sujeitos do ato de conhecimento. O critério de bom relacionamento é a “total identificação com o povo, sem o que a relação pedagógica perde consistência”. Trata-se de uma “não diretividade”, mas não no sentido do professor que se ausenta, mas que permanece vigilante para assegurar, ao grupo, um espaço humano para “dizer sua palavra” para se exprimir sem se neutralizar."
    ],
    "answer": 4,
    "explanation": "Na pedagogia libertadora de Freire, educador e educandos são sujeitos do conhecimento em relação horizontal e dialógica; o professor não se ausenta, mas assegura o espaço da palavra do grupo (Libâneo).",
    "optionExplanations": [
      "Incorreta: descreve a tendência libertária/pedagogia institucional.",
      "Incorreta: descreve a crítico-social dos conteúdos (mediação).",
      "Incorreta: descreve a tendência tecnicista.",
      "Incorreta: descreve a liberal renovadora não-diretiva.",
      "Correta: diálogo e horizontalidade são marcas da libertadora."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-017",
    "subject": "Legislação Educacional",
    "topic": "Diretrizes Curriculares Nacionais",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Difícil",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 17) Conforme previsto nas Diretrizes Curriculares Nacionais para a Educação Básica, o conceito de qualidade da educação é uma construção histórica que assume diferentes significados em tempos e espaços diversos e tem relação com os lugares de onde falam os sujeitos, os grupos sociais a que pertencem, os interesses e os valores envolvidos, os projetos de sociedade em jogo. Sendo assim, analise as afirmativas a seguir. I – Para os movimentos sociais que reivindicavam a qualidade da educação entre os anos 70 e 80, ela estava muito presa às condições básicas de funcionamento das escolas, porque seus participantes, muito escolarizados, tinham facilidade de perceber as nuanças dos projetos educativos que as instituições de ensino desenvolviam. II – Na década de 90, sob o argumento de que o Brasil investia muito na educação, porém gastava mal, prevaleceram preocupações com a eficácia e a eficiência das escolas, e a atenção voltou-se, predominantemente, para os resultados por elas obtidos quanto ao rendimento dos estudantes. III – A Organização das Nações Unidas para a Educação, a Ciência e a Cultura (UNESCO), ao entender que a qualidade da educação é também uma questão de direitos humanos advoga que, para além da eficácia e da eficiência, a educação de qualidade, como um direito fundamental, deve ser antes de tudo relevante, pertinente e equitativa. IV – A educação escolar, comprometida com a igualdade de acesso ao conhecimento a todos e especialmente empenhada em garantir esse acesso, aos grupos da população em desvantagem na sociedade, é uma educação com qualidade social e contribui para dirimir as desigualdades historicamente produzidas, assegurando, assim, o ingresso, a permanência e o sucesso de todos na escola, com a consequente redução da evasão, da retenção e das distorções de idade-ano/série. Estão CORRETAS as afirmativas:",
    "options": [
      "II, III e IV apenas.",
      "I, II e III apenas.",
      "I, III e IV apenas.",
      "III e IV apenas.",
      "I, II, III e IV."
    ],
    "answer": 0,
    "explanation": "Nas DCN (Parecer CNE/CEB nº 7/2010), II, III e IV reproduzem o texto; I inverte o dado histórico: os participantes dos movimentos eram pouco escolarizados, daí a ênfase nas condições básicas.",
    "optionExplanations": [
      "Correta: II, III e IV.",
      "Incorreta: I está errada e falta IV.",
      "Incorreta: I está errada.",
      "Incorreta: falta II, correta.",
      "Incorreta: I está errada."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-018",
    "subject": "Conhecimentos Pedagógicos",
    "topic": "Função social da escola",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 18) A sociedade tem avançado em vários aspectos, e mais do que nunca é imprescindível que a escola acompanhe essas evoluções, que ela esteja conectada a essas transformações, falando a mesma língua, favorecendo o acesso ao conhecimento. Sobre a função social da escola, assinale a alternativa CORRETA.",
    "options": [
      "A escola é uma instituição social com objetivo explícito: o desenvolvimento das potencialidades físicas, cognitivas e afetivas dos alunos, por meio da aprendizagem dos conteúdos (conhecimentos, habilidades, procedimentos, atitudes e valores) que, aliás, deve acontecer de maneira descontextualizada, desenvolvendo nos discentes a capacidade de se tornarem cidadãos participativos na sociedade em que vivem.",
      "A escola deve oferecer situações que favoreçam o aprendizado, onde haja sede em aprender e também razão, entendimento da importância desse aprendizado no futuro do aluno. Se ele compreender que, muito mais importante do que possuir bens materiais, é ter uma fonte de segurança que garanta seu espaço no mercado competitivo, ele buscará conhecer e aprender sempre menos.",
      "À escola, foi delegada a função de formação das novas gerações em termos de acesso à cultura socialmente valorizada, de formação do cidadão e de constituição do sujeito social.",
      "O fato de a escola ser um elemento de grande importância na formação das comunidades torna o desenvolvimento das atribuições do gestor um componente crucial, é necessário que possua tendência tradicional, com visão de empreendimento, para que a escola esteja acompanhando as inovações.",
      "Se a escola, como instituição social, se limita ao acesso à cultura/conhecimento socialmente valorizado, é preciso que, dentro de condições historicamente determinadas, ela procure dar conta tanto do acesso à cultura como de se constituir em espaço de convivência social que desfavoreça e não estimule a formação da cidadania."
    ],
    "answer": 2,
    "explanation": "A função social da escola é formar as novas gerações pelo acesso à cultura socialmente valorizada, à cidadania e à constituição do sujeito social; as demais trazem negações (“descontextualizada”, “aprender sempre menos”, “desfavoreça a cidadania”).",
    "optionExplanations": [
      "Incorreta: a aprendizagem deve ser contextualizada.",
      "Incorreta: compreender a importância do estudo leva a aprender mais, não menos.",
      "Correta: sintetiza a função social da escola.",
      "Incorreta: não se exige gestor de “tendência tradicional”.",
      "Incorreta: a escola deve estimular, não desfavorecer, a cidadania."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-019",
    "subject": "Conhecimentos Pedagógicos",
    "topic": "Educação inclusiva",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 19) A organização de políticas públicas de acesso e qualidade do processo educacional deve avançar com a implementação da educação inclusiva e respeito à diversidade em todas as escolas. A inclusão significa a transformação do sistema educacional, de forma a organizar os recursos necessários para alcançar os objetivos e as metas para uma educação de qualidade para todos. Compreendida enquanto movimento de transformação, a inclusão é um processo e se fundamenta em:",
    "options": [
      "relacionamento livre de preconceito e discriminação, em ambiente acessível para que realmente todos participem das atividades escolares, com um currículo fechado e inflexível.",
      "presença do aluno na escola enquanto sujeito de direito, junto aos demais colegas da sua faixa etária e na sua comunidade.",
      "construção de conhecimentos, que significa o aluno estar na escola, participando, aprendendo, porém sem necessariamente se desenvolver.",
      "preparação para identificar sem eliminar as barreiras que impedem o acesso dos alunos ao conhecimento.",
      "efetivação de mudanças que iniciam na construção do projeto político pedagógico e na gestão para a participação, fatores secundários para a consolidação da proposta da educação inclusiva."
    ],
    "answer": 1,
    "explanation": "Inclusão fundamenta-se no aluno como sujeito de direito, aprendendo com os pares da mesma faixa etária em sua comunidade, com currículo flexível e eliminação de barreiras.",
    "optionExplanations": [
      "Incorreta: currículo inclusivo é flexível, não fechado.",
      "Correta: presença como sujeito de direito junto aos pares.",
      "Incorreta: participar implica também desenvolver-se.",
      "Incorreta: é preciso eliminar barreiras, não só identificá-las.",
      "Incorreta: PPP e gestão participativa são centrais, não secundários."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-020",
    "subject": "Conhecimentos Pedagógicos",
    "topic": "Incentivo à aprendizagem",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 20) Um professor que manifesta apatia e indiferença pelo assunto que expõe a seus alunos, dificilmente conseguirá que eles se interessem por esse conteúdo. Por outro lado, um professor que gosta do que faz e demonstra seu entusiasmo e interesse pelo que ensina, tende a ter mais facilidade para incentivar seus alunos a aprender aquele conteúdo e a se interessar por ele. Nesse sentido, analise os procedimentos, a seguir, sobre o processo de incentivo da aprendizagem e marque V para verdadeiro e F para falso. ( ) Fazer a articulação e a correlação do que está sendo ensinado e aprendido com o real. Assim, ao introduzir um novo conteúdo ou iniciar uma unidade didática, comece pelos fatos e situações reais relacionados ao ambiente imediato (físico ou social) e próximos da experiência e da realidade vivencial do aluno. ( ) Apresentar os novos conteúdos, partindo de uma questão problematizadora ou situação problema, para a qual os alunos devem encontrar, individualmente ou em grupos, uma explicação ou solução. ( ) Usar procedimentos ativos de ensino-aprendizagem, de faixa etária e nível de desenvolvimento superiores dos alunos. Isto quer dizer que, para incentivar a aprendizagem, convém propor, aos alunos, atividades desafiadoras, que estimulem sua participação e acionem e mobilizem seus esquemas operativos de cognição (sejam eles sensório-motores, simbólicos ou operatórios). ( ) Incentive o aluno a se autossuperar, através de atividades de grande dificuldade. Proponha as tarefas e prepare os alunos para realizá-las, sem proporcionar-lhes as condições necessárias para assegurar o seu êxito imediato. A sequência CORRETA é:",
    "options": [
      "V – V – F – F.",
      "V – V – F – V.",
      "F – V – F – V.",
      "F – V – V – F.",
      "F – F – V – V."
    ],
    "answer": 0,
    "explanation": "Articular com o real e partir de situação-problema incentivam (V, V); procedimentos devem ser adequados ao nível dos alunos, não superiores (F), e o desafio deve vir com condições de êxito (F).",
    "optionExplanations": [
      "Correta: V, V, F, F.",
      "Incorreta: o último item é falso.",
      "Incorreta: o primeiro é verdadeiro e o último, falso.",
      "Incorreta: o primeiro é verdadeiro e o terceiro, falso.",
      "Incorreta: inverte os itens."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-021",
    "subject": "Conhecimentos Pedagógicos",
    "topic": "Pedagogia de projetos",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 21) O ato de elaborar projeto pode ser compreendido como o ato de sonhar, de projetar o futuro; essa possibilidade de sonhar e projetar só se torna possível a partir da autonomia desenvolvida e/ou assumida pelo sujeito que está elaborando o projeto. Sobre a pedagogia de projetos, é INCORRETO afirmar que:",
    "options": [
      "a pedagogia de projetos tem uma perspectiva de trabalho voltada para um princípio ativo e integrador, objetivando aproximar a escola o máximo possível da realidade e da vida do aluno.",
      "o projeto gera situações de aprendizagem, ao mesmo tempo reais e diversificadas, e isso favorece a construção da autonomia e da autodisciplina por meio de situações criadas em sala de aula para reflexão, discussão, tomada de decisão, observância de combinados e críticas em torno do trabalho em andamento.",
      "as etapas do desenvolvimento do projeto devem ser compreendidas como parte de um processo contínuo, onde os alunos e o professor são sujeitos susceptíveis a mudanças e à recontextualizações, de acordo com as demandas que surgem durante o desenvolvimento do projeto, por isso essas etapas não podem ser estanques, seguindo rigidamente o passo a passo.",
      "o projeto consiste em uma atitude não intencional, um plano de trabalho, um conjunto de tarefas que se desenvolvem a partir do envolvimento individual e social do aluno nas atividades propostas (empreendidas) por alunos e professores.",
      "o projeto traz, em si, uma proposta de intervenção pedagógica que ressignifica o modelo tradicional/tecnicista de aprender, considerando as necessidades de aprendizagem que surgem no processo de tentativa de solução das situações problemáticas."
    ],
    "answer": 3,
    "explanation": "Projeto é ação intencional, planejada e orientada a objetivos; chamá-lo de “atitude não intencional” é o erro pedido.",
    "optionExplanations": [
      "Incorreta (é verdadeira): princípio ativo e integrador.",
      "Incorreta (é verdadeira): gera autonomia e autodisciplina.",
      "Incorreta (é verdadeira): etapas flexíveis e contínuas.",
      "Correta: é a afirmação incorreta — projeto é intencional.",
      "Incorreta (é verdadeira): ressignifica o modelo tradicional/tecnicista."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-022",
    "subject": "Conhecimentos Pedagógicos",
    "topic": "Tecnologias na educação",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 22) As Novas Tecnologias da Comunicação e Informação (TICs), surgiram no contexto da Terceira Revolução Industrial e Revolução Informacional e, potencializadas na década de 1990. As TICs podem ser pensadas como um conjunto de recursos tecnológicos, utilizados de forma integrada e ampla. Sobre o seu uso na educação, analise as afirmativas a seguir. I – O aluno contemporâneo é aquele que convive, em sua maioria, em lares com os meios de comunicação que estão constantemente em avanço. Por essa razão, é necessário que novos paradigmas educacionais sejam discutidos e repensados, para que a escola possa acompanhar a visão de mundo complexa e sistêmica que a modernidade inaugurou. II – As tecnologias educacionais, hoje, disponíveis permitem a troca de conhecimentos em rede, onde a autoria nunca está aberta e disponível a todos. Apesar disso, permitem o fazer criativo, a invenção e a exposição de pensamentos, sem medo de errar e dispostos ao diálogo. III – Quando o assunto é tecnologia, o professor deve recriar suas práticas, refletir sobre o potencial comunicacional e pedagógico do ambiente virtual de aprendizagem baseado nos conceitos de interatividade e afetividade. IV – O conhecimento é algo relacionado à construção social, histórica e cultural do ser humano e, trazendo à tona, a facilidade de acessos tecnológicos que crianças e jovens atualmente dispõem para o uso pessoal ou coletivo, observa-se, nessa relação, uma oportunidade de um ganho favorável de resultados de maior sucesso nas práticas dos processos educacionais, tal observação é dirigida tanto no que diz respeito a cursos presenciais quanto de ambientes virtuais. Estão CORRETAS as afirmativas:",
    "options": [
      "I, II, III e IV.",
      "I, II e III somente.",
      "II, III e IV somente.",
      "I, II e IV somente.",
      "I, III e IV somente."
    ],
    "answer": 4,
    "explanation": "I, III e IV estão corretas; II erra ao dizer que a autoria em rede “nunca” está aberta a todos — a cultura digital é justamente de autoria compartilhada.",
    "optionExplanations": [
      "Incorreta: II está errada.",
      "Incorreta: II errada e falta IV.",
      "Incorreta: II errada e falta I.",
      "Incorreta: II errada e falta III.",
      "Correta: I, III e IV."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-024",
    "subject": "Legislação Educacional",
    "topic": "BNCC",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 24) A Base Nacional Comum Curricular - BNCC indica que as decisões pedagógicas devem estar orientadas para o desenvolvimento de competências. Nesse sentido, analise as afirmativas a seguir e marque V para verdadeiro e F para falso. ( ) A BNCC afirma, de maneira explícita, o seu compromisso com a educação integral. ( ) A Educação Básica deve visar à formação e ao desenvolvimento humano global, o que implica compreender a complexidade e a linearidade desse desenvolvimento, alimentando as visões reducionistas que privilegiam ou a dimensão intelectual (cognitiva) ou a dimensão afetiva. ( ) A Educação Básica deve assumir uma visão plural, singular e integral da criança, do adolescente, do jovem e do adulto – considerando-os como sujeitos de aprendizagem – e promover uma educação voltada ao seu acolhimento, reconhecimento e desenvolvimento pleno, nas suas singularidades e diversidades. ( ) A escola, como espaço de aprendizagem e de democracia inclusiva, deve se fortalecer na prática coercitiva de discriminação, não preconceito e respeito às diferenças e diversidades. A sequência CORRETA é:",
    "options": [
      "V – V – F – F.",
      "F – V – F – V.",
      "V – F – V – F.",
      "V – F – F – V.",
      "F – V – V – F."
    ],
    "answer": 2,
    "explanation": "BNCC: compromisso com educação integral (V); desenvolvimento é complexo e não linear, rompendo visões reducionistas (F); visão plural/singular/integral do sujeito (V); escola deve combater discriminação e preconceito, não praticá-los (F).",
    "optionExplanations": [
      "Incorreta: segundo item é falso e terceiro, verdadeiro.",
      "Incorreta: inverte os itens.",
      "Correta: V, F, V, F.",
      "Incorreta: terceiro é verdadeiro e quarto, falso.",
      "Incorreta: primeiro é verdadeiro."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-025",
    "subject": "Legislação Educacional",
    "topic": "LDB — currículo",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 25) De acordo com a Lei de Diretrizes e Bases da Educação Nacional (LDB 9.394/96), os currículos da educação infantil, do ensino fundamental e do ensino médio devem ter base nacional comum, a ser complementada, em cada sistema de ensino e em cada estabelecimento escolar, por uma parte diversificada, exigida pelas características regionais e locais da sociedade, da cultura, da economia e dos educandos. Sendo assim, assinale a alternativa CORRETA.",
    "options": [
      "Os currículos da educação infantil, do ensino fundamental e do ensino médio devem abranger, obrigatoriamente, o estudo da língua portuguesa e da matemática, o conhecimento do mundo físico e natural e da realidade social e política, exclusivamente no Brasil.",
      "O ensino da arte, excluindo suas expressões regionais, constituirá componente curricular obrigatório da educação básica.",
      "A educação física, integrada à proposta pedagógica da escola, é componente curricular obrigatório da educação básica, sendo sua prática obrigatória ao aluno que cumpra jornada de trabalho igual ou superior a seis horas.",
      "O ensino da História do Brasil levará em conta as contribuições das diferentes culturas e etnias para a formação do povo brasileiro, especialmente das matrizes indígena, africana e europeia.",
      "No currículo do ensino fundamental, a partir do primeiro ano, será ofertada a língua inglesa."
    ],
    "answer": 3,
    "explanation": "É o art. 26, §4º, da LDB. Erros: realidade social/política “especialmente do Brasil” (não exclusivamente); arte inclui expressões regionais; educação física é facultativa para jornada de trabalho ≥6h; inglês é ofertado a partir do 6º ano.",
    "optionExplanations": [
      "Incorreta: a lei diz “especialmente do Brasil”, não exclusivamente.",
      "Incorreta: arte inclui suas expressões regionais (art. 26, §2º).",
      "Incorreta: para jornada ≥6h a prática é facultativa (art. 26, §3º).",
      "Correta: art. 26, §4º, da LDB.",
      "Incorreta: língua inglesa a partir do 6º ano (art. 26, §5º)."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-026",
    "subject": "Legislação Educacional",
    "topic": "BNCC e currículo",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 26) A Base Nacional Comum Curricular - BNCC e os currículos se identificam na comunhão de princípios e valores que orientam a Lei de Diretrizes e Bases da Educação Nacional e as Diretrizes Curriculares Nacionais. Tendo em vista essa comunhão de princípios e valores, pode-se afirmar que:",
    "options": [
      "o conjunto de decisões que caracterizam o currículo em ação referem-se, entre outras ações, a selecionar, produzir, aplicar e avaliar recursos didáticos e tecnológicos para apoiar o processo de ensinar e de aprender.",
      "a BNCC e os currículos reconhecem que a educação tem um compromisso com a formação e com o desenvolvimento humano global, em suas dimensões intelectual, física e afetiva apenas.",
      "a BNCC e currículos têm papéis complementares para assegurar as aprendizagens essenciais definidas para cada etapa da Educação Básica, uma vez que tais aprendizagens não se materializam mediante o conjunto de decisões que caracterizam o currículo em ação.",
      "o conjunto de decisões que caracterizam o currículo em ação vão adequar as proposições da BNCC à realidade local, considerando a autonomia dos sistemas ou das redes de ensino e das instituições escolares, sem necessariamente considerar o contexto e as características dos alunos.",
      "o conjunto de decisões que caracterizam o currículo em ação referem-se, entre outras ações, a conceber e a pôr em prática, situações e procedimentos para motivar, porém sem engajar os alunos, nas aprendizagens."
    ],
    "answer": 0,
    "explanation": "Texto da BNCC: currículo em ação inclui selecionar/produzir/aplicar/avaliar recursos didáticos e tecnológicos; as demais negam dimensões do desenvolvimento, a materialização das aprendizagens, o contexto dos alunos ou o engajamento.",
    "optionExplanations": [
      "Correta: reproduz a BNCC sobre o currículo em ação.",
      "Incorreta: dimensões vão além de intelectual, física e afetiva.",
      "Incorreta: as aprendizagens se materializam no currículo em ação.",
      "Incorreta: deve considerar contexto e características dos alunos.",
      "Incorreta: deve motivar e engajar os alunos."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-027",
    "subject": "Legislação Educacional",
    "topic": "LDB — rendimento escolar",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 27) Conforme previsto na Lei de Diretrizes e Bases da Educação Nacional (LDB 9.394/96), a educação básica, nos níveis fundamental e médio, deve ser organizada de acordo com algumas regras comuns. Dentre elas, a verificação do rendimento escolar observará os seguintes critérios, EXCETO:",
    "options": [
      "possibilidade de aceleração de estudos para alunos com atraso escolar.",
      "possibilidade de avanço nos cursos e nas séries mediante verificação do aprendizado.",
      "aproveitamento de estudos concluídos com êxito.",
      "obrigatoriedade de estudos de recuperação, de preferência paralelos ao período letivo, para os casos de baixo rendimento escolar, a serem disciplinados pelas instituições de ensino em seus regimentos.",
      "avaliação contínua e cumulativa do desempenho do aluno, com prevalência dos aspectos quantitativos sobre os qualitativos e dos resultados ao longo do período sobre os de eventuais provas finais."
    ],
    "answer": 4,
    "explanation": "Art. 24, V, da LDB: prevalecem os aspectos qualitativos sobre os quantitativos; a alternativa inverte a regra, por isso é a exceção.",
    "optionExplanations": [
      "Incorreta (é critério): art. 24, V, b.",
      "Incorreta (é critério): art. 24, V, c.",
      "Incorreta (é critério): art. 24, V, d.",
      "Incorreta (é critério): art. 24, V, e.",
      "Correta: inverte qualitativos/quantitativos do art. 24, V, a."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-028",
    "subject": "Legislação Educacional",
    "topic": "ECA — prioridade absoluta",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 28) Conforme previsto no Estatuto da Criança e do Adolescente (Lei n° 8.069/90), é dever da família, da comunidade, da sociedade em geral e do poder público assegurar, com absoluta prioridade, a efetivação dos direitos referentes à vida, à saúde, à alimentação, à educação, ao esporte, ao lazer, à profissionalização, à cultura, à dignidade, ao respeito, à liberdade e à convivência familiar e comunitária. A garantia de prioridade compreende:",
    "options": [
      "receber proteção e socorro em determinadas circunstâncias.",
      "formulação e execução das políticas sociais públicas de forma secundária.",
      "precedência de atendimento nos serviços públicos ou de relevância pública.",
      "destinação privilegiada de recursos públicos nas áreas relacionadas com a educação e não proteção à infância e à juventude.",
      "primazia de receber negligência, discriminação, exploração, violência, crueldade e opressão."
    ],
    "answer": 2,
    "explanation": "Art. 4º, parágrafo único, do ECA: primazia de proteção/socorro em quaisquer circunstâncias, precedência de atendimento, preferência na formulação/execução de políticas e destinação privilegiada de recursos à infância e juventude.",
    "optionExplanations": [
      "Incorreta: é em quaisquer circunstâncias, não determinadas.",
      "Incorreta: há preferência, não tratamento secundário.",
      "Correta: art. 4º, parágrafo único, b.",
      "Incorreta: recursos privilegiados também à proteção da infância e juventude.",
      "Incorreta: primazia é de proteção contra negligência e violência."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-029",
    "subject": "Conhecimentos Pedagógicos",
    "topic": "Tendências pedagógicas",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 29) Leia o trecho a seguir. Sabe-se que a prática escolar está sujeita às condicionantes de ordem sociopolítica que implicam diferentes concepções de homem e de sociedade e, consequentemente, diferentes pressupostos sobre o papel da escola e da aprendizagem; tendo em vista que o modo como os professores realizam o seu trabalho na escola tem a ver com esses pressupostos teóricos, explícita ou implicitamente. (Secretaria da Educação do Ceará) Sobre o papel da escola dentro da tendência Liberal Renovadora Progressivista, pode-se afirmar que:",
    "options": [
      "a atuação da escola consiste na preparação intelectual e moral dos alunos para assumir sua posição na sociedade. O compromisso da escola é com a cultura; os problemas sociais pertencem à sociedade. O caminho cultural em direção ao saber é o mesmo para todos os alunos, desde que se esforcem.",
      "a finalidade da escola é adequar as necessidades individuais ao meio social e, para isso, ela deve se organizar de forma a retratar, o quanto possível, a vida. À escola, cabe suprir as experiências que permitam ao aluno, educar-se, num processo ativo de construção e de reconstrução do objeto, numa interação entre estruturas cognitivas do indivíduo e estruturas do ambiente.",
      "acentua-se, nesta tendência, o papel da escola na formação de atitudes, razão pela qual deve estar mais preocupada com os problemas psicológicos do que com os pedagógicos ou sociais. Todo esforço está em estabelecer um clima favorável a uma mudança dentro do indivíduo, isto é, a uma adequação pessoal às solicitações do ambiente.",
      "em um sistema social harmônico, orgânico e funcional, a escola funciona como modeladora do comportamento humano, através de técnicas específicas. À educação escolar, compete organizar o processo de aquisição de habilidades, atitudes e conhecimentos específicos, úteis e necessários para que os indivíduos se integrem na máquina do sistema social global.",
      "sua marca é a atuação “não formal”. Entretanto, professores e educadores engajados no ensino escolar vêm adotando pressupostos dessa pedagogia. Assim, quando se fala na educação em geral, diz-se que ela é uma atividade em que professores e alunos, mediatizados pela realidade que apreendem e da qual extraem o conteúdo de aprendizagem, atingem um nível de consciência dessa mesma realidade, a fim de nela atuarem, num sentido de transformação social."
    ],
    "answer": 1,
    "explanation": "Renovadora progressivista (escola nova): escola retrata a vida, adequa necessidades individuais ao meio social e promove construção ativa do conhecimento (Libâneo).",
    "optionExplanations": [
      "Incorreta: é a tendência tradicional.",
      "Correta: é a renovadora progressivista.",
      "Incorreta: é a renovadora não-diretiva.",
      "Incorreta: é a tecnicista.",
      "Incorreta: é a progressista libertadora."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-030",
    "subject": "Legislação Educacional",
    "topic": "ECA — convivência familiar",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Difícil",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 30) No Estatuto da Criança e do Adolescente está posto que é direito da criança e do adolescente ser criado e educado no seio de sua família e, excepcionalmente, em família substituta, assegurada a convivência familiar e comunitária, em ambiente que garanta seu desenvolvimento integral. Nesse sentido, pode-se afirmar que:",
    "options": [
      "toda criança ou adolescente que estiver inserido em programa de acolhimento familiar ou institucional terá sua situação reavaliada, no máximo, a cada 6 (seis) meses, devendo a autoridade judiciária competente, com base em relatório elaborado por equipe interprofissional ou multidisciplinar, decidir de forma fundamentada pela possibilidade de reintegração familiar ou pela colocação em família substituta.",
      "a permanência da criança e do adolescente em programa de acolhimento institucional não se prolongará por mais de 2 (dois) anos, salvo comprovada necessidade que atenda ao seu superior interesse, devidamente fundamentada pela autoridade judiciária.",
      "a manutenção ou reintegração de criança ou adolescente à sua família terá preferência em relação a qualquer outra providência, caso em que será esta, incluída em programas de orientação e de auxílio apenas, nos termos da legislação vigente.",
      "será garantida a convivência da criança e do adolescente com a mãe ou o pai, privado de liberdade, por meio de visitas periódicas promovidas pelo responsável ou, nas hipóteses de acolhimento institucional, pela entidade responsável, independentemente de autorização judicial.",
      "não será garantida a convivência integral da criança com a mãe adolescente que estiver em acolhimento institucional."
    ],
    "answer": 3,
    "explanation": "Art. 19, §4º, do ECA garante visitas periódicas à mãe/pai privado de liberdade independentemente de autorização judicial. Prazos corretos: reavaliação a cada 3 meses e acolhimento de até 18 meses; mãe adolescente tem convivência integral garantida.",
    "optionExplanations": [
      "Incorreta: reavaliação é a cada 3 meses (art. 19, §1º).",
      "Incorreta: limite é de 18 meses (art. 19, §2º).",
      "Incorreta: família é incluída em programas de orientação e auxílio, sem o “apenas” restritivo do enunciado.",
      "Correta: art. 19, §4º, do ECA.",
      "Incorreta: a convivência integral é garantida (art. 19, §5º)."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-031",
    "subject": "Legislação Educacional",
    "topic": "Diretrizes Curriculares Nacionais",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 31) Segundo as Diretrizes Curriculares Nacionais Gerais para a Educação Básica, a escola de qualidade efetiva-se não apenas pela participação de todos os sujeitos, mas também, mediante aquisição e utilização adequada dos objetos e espaços e atendimento a requisitos, tais como: I - foco no projeto político-pedagógico, no gosto pela aprendizagem, e na avaliação das aprendizagens como instrumento de contínua progressão dos estudantes. II - inter-relação entre organização do currículo, do trabalho pedagógico e da jornada de trabalho do professor, tendo como foco a aprendizagem do estudante. III - preparação dos profissionais da educação, gestores, professores, especialistas, técnicos, monitores e outros. IV - valorização dos profissionais da educação, com programa de formação continuada, critérios de acesso, permanência, remuneração compatível com a jornada de trabalho definida no projeto político-pedagógico. Estão corretos os requisitos contidos em:",
    "options": [
      "I, apenas.",
      "III, apenas.",
      "I, II e III somente.",
      "II, III e IV somente.",
      "I, II, III e IV."
    ],
    "answer": 4,
    "explanation": "Os quatro itens reproduzem requisitos da escola de qualidade nas DCN Gerais (Resolução CNE/CEB nº 4/2010, art. 9º).",
    "optionExplanations": [
      "Incorreta: os demais também estão corretos.",
      "Incorreta: os demais também estão corretos.",
      "Incorreta: falta IV, correto.",
      "Incorreta: falta I, correto.",
      "Correta: I, II, III e IV."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-032",
    "subject": "Legislação Educacional",
    "topic": "Diretrizes Curriculares Nacionais",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 32) No tocante à organização da matriz curricular da Educação Básica, as Diretrizes Curriculares Nacionais Gerais, apontam a necessidade de observar o seguinte critério:",
    "options": [
      "interdisciplinaridade e contextualização devem ser constantes em todo o currículo, propiciando a interlocução entre os diferentes campos do conhecimento e a transversalidade do conhecimento de diferentes disciplinas, bem como o estudo e o desenvolvimento de projetos referidos a temas concretos da realidade dos estudantes.",
      "destinação da totalidade da carga horária a programas e projetos interdisciplinares eletivos criados pela escola, previstos no projeto pedagógico, de modo que os sujeitos do Ensino Fundamental e Médio possam escolher aqueles com que se identifiquem e que lhes permitam melhor lidar com o conhecimento e a experiência.",
      "oferta de atendimento educacional especializado, substitutivo, à formação dos estudantes público-alvo da Educação Especial, previsto no projeto político-pedagógico da escola. Ou seja, somente poderão frequentar unidades escolares específicas para essa clientela.",
      "organização dos tempos (carga horária) em forma de eixos, módulos ou projetos no que se refere à base nacional comum, sendo que a definição de tais eixos, módulos ou projetos deve resultar da imposição dos atores sociais das diferentes instâncias educativas.",
      "entendimento de que, na proposta curricular, as características dos jovens e adultos trabalhadores das turmas do período noturno não devem ser consideradas como subsídios importantes para garantir o acesso ao Ensino Fundamental e ao Ensino Médio."
    ],
    "answer": 0,
    "explanation": "DCN Gerais: interdisciplinaridade e contextualização constantes no currículo; AEE é complementar/suplementar (não substitutivo), parte diversificada é parcela da carga horária e características dos alunos devem ser consideradas.",
    "optionExplanations": [
      "Correta: critério das DCN Gerais.",
      "Incorreta: projetos eletivos ocupam parte, não a totalidade da carga horária.",
      "Incorreta: AEE não é substitutivo nem segrega em unidades específicas.",
      "Incorreta: definição é participativa, não imposta.",
      "Incorreta: características dos trabalhadores devem ser consideradas."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-033",
    "subject": "Legislação Educacional",
    "topic": "LDB — liberdade de crença",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 33) Margareti, aluna regularmente matriculada no Ensino Médio noturno, é adventista e precisou faltar à aula na sexta-feira, data em que haveria prova de Biologia. Segundo o artigo 7º-A da Lei de Diretrizes e Bases, lhe é assegurado, o direito de:",
    "options": [
      "prova de compensação, no final do ano letivo, caso ela não tenha conseguido média suficiente para aprovação nas demais disciplinas.",
      "prova de reposição, conforme o caso, mediante prévio e motivado requerimento, a ser realizada em data alternativa, no turno de estudo dela ou em outro horário, agendado com sua anuência expressa.",
      "prova substitutiva, mediante requerimento do responsável e autorização do professor, a ser agendada conforme disponibilidade da escola.",
      "prova de reposição, ao final do semestre letivo, mediante requerimento do responsável e autorização do professor.",
      "dispensa da prova, obtendo média necessária à aprovação na referida disciplina, independente da realização da avaliação."
    ],
    "answer": 1,
    "explanation": "Art. 7º-A da LDB: aluno que faltar por preceito religioso tem direito a prestação alternativa, como prova de reposição em data alternativa mediante requerimento prévio e motivado, com anuência expressa.",
    "optionExplanations": [
      "Incorreta: não é compensação condicionada à média final.",
      "Correta: reproduz o art. 7º-A da LDB.",
      "Incorreta: a lei exige requerimento prévio e motivado do aluno e anuência expressa.",
      "Incorreta: não é ao final do semestre nem depende de autorização do professor.",
      "Incorreta: não há dispensa com média automática."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-034",
    "subject": "Legislação Educacional",
    "topic": "LDB — incumbências da escola",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 34) Ao final do primeiro bimestre letivo, D. Ana Maria, diretora de escola, solicitou à coordenação pedagógica, após a Reunião do Conselho de Classe, a relação nominal dos alunos faltosos, pois sua incumbência, conforme a Lei de Diretrizes e Bases é:",
    "options": [
      "notificar à Diretoria Regional de Ensino do Município, a relação dos alunos que apresentem quantidade de faltas acima de 30% (trinta por cento) do percentual permitido em lei.",
      "notificar ao Conselho Tutelar do Município, a relação dos alunos que apresentem qualquer quantidade de faltas.",
      "notificar ao Conselho Tutelar do Município, a relação dos alunos que apresentem quantidade de faltas acima de 30% (trinta por cento) do percentual permitido em lei.",
      "notificar ao Ministério Público, a relação dos alunos que apresentem quantidade de faltas acima de 50% (cinquenta por cento) do percentual permitido em lei.",
      "notificar aos pais/responsáveis os alunos, que apresentem quantidade de faltas acima de 80% (oitenta por cento) do percentual permitido em lei."
    ],
    "answer": 2,
    "explanation": "Art. 12, VIII, da LDB: estabelecimentos devem notificar ao Conselho Tutelar a relação dos alunos com faltas acima de 30% do percentual permitido em lei.",
    "optionExplanations": [
      "Incorreta: o órgão é o Conselho Tutelar.",
      "Incorreta: o marco é acima de 30% do percentual permitido.",
      "Correta: art. 12, VIII, da LDB.",
      "Incorreta: não é Ministério Público nem 50%.",
      "Incorreta: não é o marco legal de 80%."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-035",
    "subject": "Conhecimentos Pedagógicos",
    "topic": "Educação em direitos humanos",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 35) Uma educação voltada à busca pela efetivação da cidadania plena, para a construção de conhecimentos, o desenvolvimento de valores, atitudes e comportamentos, além da defesa socioambiental e da justiça social, e, que contribua para a criação de uma cultura universal dos direitos humanos, exercício do respeito, tolerância, promoção e valorização das diversidades, da solidariedade entre povos e nações, ademais da garantia de acesso à participação efetiva em uma sociedade livre, é uma concepção proposta pelo documento:",
    "options": [
      "Estatuto da Criança e do Adolescente.",
      "Diretrizes Curriculares Nacionais para a Educação Básica.",
      "Referencial Curricular Nacional para a Educação Infantil.",
      "Plano Nacional de Educação em Direitos Humanos.",
      "Lei de Diretrizes e Bases da Educação Nacional."
    ],
    "answer": 3,
    "explanation": "A concepção descrita é a do Plano Nacional de Educação em Direitos Humanos (PNEDH), voltado à cultura universal dos direitos humanos, cidadania plena e justiça social.",
    "optionExplanations": [
      "Incorreta: o ECA trata de direitos da criança e do adolescente.",
      "Incorreta: as DCN tratam da organização da Educação Básica.",
      "Incorreta: o RCNEI trata da Educação Infantil.",
      "Correta: é a concepção do PNEDH.",
      "Incorreta: a LDB é a lei geral da educação, sem essa formulação."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-036",
    "subject": "Legislação Educacional",
    "topic": "ECA — direito ao respeito",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 36) Ao postarem seus trabalhos ou atividades nas redes sociais como Instagram, Facebook, TikTok e afins como meio de comunicação com as famílias ou marketing, as instituições e os professores devem estar atentos às recomendações sobre esse tipo de exposição, contidas no artigo 17, do Estatuto da Criança e do Adolescente que consiste na:",
    "options": [
      "orientação da criança e do adolescente sobre o risco e a segurança online advindos de possível cyberbullying, perseguição, fraudes e riscos de divulgação de informação pessoal.",
      "inviolabilidade da integridade física, psíquica e moral da criança e do adolescente, abrangendo a preservação da imagem, da identidade, da autonomia, dos valores, ideias e crenças, dos espaços e objetos pessoais.",
      "manutenção de uma linha de comunicação aberta com as crianças sobre as experiências na rede, para que elas se sintam confortáveis em dizer se são vítimas de algum tipo de abuso online.",
      "elevação da abrangência da comunicação social, proporcionada pelas redes sociais, com a democratização da publicidade das informações, padronizando a potencialidade do alcance das ideias.",
      "preocupação com o aluno que, ao ser divulgado, pode ganhar, inesperadamente, grande repercussão e virar “memes” ou “virais”, sendo elaborado, às vezes, de forma proposital para dar popularidade ao assunto em questão."
    ],
    "answer": 1,
    "explanation": "Art. 17 do ECA: direito ao respeito é a inviolabilidade da integridade física, psíquica e moral, incluída a preservação da imagem — base para o cuidado com exposição em redes sociais.",
    "optionExplanations": [
      "Incorreta: é recomendação de segurança online, não o texto do art. 17.",
      "Correta: reproduz o art. 17 do ECA.",
      "Incorreta: é recomendação prática, não o dispositivo legal.",
      "Incorreta: não consta do ECA.",
      "Incorreta: não é a definição legal do direito ao respeito."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-037",
    "subject": "Conhecimentos Pedagógicos",
    "topic": "Tendências pedagógicas",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 37) A prática escolar requer uma constante reflexão sobre o papel da escola e da aprendizagem com implicações na forma como os professores realizam seu trabalho. Com o conhecimento das tendências pedagógicas e de seus pressupostos de aprendizagem, o docente pode avaliar os fundamentos teóricos usados e ter maior clareza em suas práticas cotidianas. Faça a associação das colunas, levando em consideração a tendência pedagógica e a metodologia do professor: I - Tradicional. II - Tecnicista. III - Libertadora. IV - Crítico Social dos Conteúdos. A - Dialogicidade: trabalho em grupo de discussão e conscientização. B - Participativo e fundamentado no saber universal: vínculo teoria e prática. C - Preparação do conteúdo, apresentação, associação, generalização e aplicação em exercícios e atividades. D - Método científico de Spencer: abordagem sistêmica. Uso de instrução programada, planejamento, recursos audiovisuais etc. A relação correta está contida em:",
    "options": [
      "I-A, II-D, III-C e IV-B.",
      "I-B, II-D, III-C e IV-A.",
      "I-C, II-D, III-A e IV-B.",
      "I-D, II-A, III-C e IV-B.",
      "I-A, II-B, III-C e IV-D."
    ],
    "answer": 2,
    "explanation": "Tradicional = passos herbartianos (preparação, apresentação, associação, generalização, aplicação); tecnicista = instrução programada/sistêmica; libertadora = dialogicidade; crítico-social = saber universal com vínculo teoria-prática.",
    "optionExplanations": [
      "Incorreta: troca tradicional e libertadora.",
      "Incorreta: troca tradicional, libertadora e crítico-social.",
      "Correta: I-C, II-D, III-A, IV-B.",
      "Incorreta: troca tradicional, tecnicista e libertadora.",
      "Incorreta: só acerta nenhuma associação completa."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-038",
    "subject": "Conhecimentos Pedagógicos",
    "topic": "Alfabetização e letramento",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 38) Separar alfabetização e letramento é um equívoco porque, no quadro das atuais concepções psicológicas, linguísticas e psicolinguísticas de leitura e escrita, a entrada da criança (e também do adulto analfabeto) no mundo da escrita ocorre simultaneamente por esses dois processos: pela aquisição do sistema convencional de escrita – a alfabetização – e pelo desenvolvimento de habilidades de uso desse sistema em atividades de leitura e escrita, nas práticas sociais que envolvem a língua escrita – o letramento. Portanto, pode-se dizer que alfabetização e letramento são:",
    "options": [
      "formas de encontrar prazer em diferentes atos de ler, considerando que é só na escola que se lê. Diante desse fato, pode-se afirmar que as crianças trazem diferentes bagagens de letramento, ofertadas no ambiente familiar e social, antes de ingressarem no âmbito escolar, sendo, portanto, umas diferentes das outras, quando iniciam seu processo de alfabetização.",
      "ações de leitura de variados gêneros do discurso como práticas de letramento para instrumentalizar o aprendiz, subtraindo dele seus conhecimentos prévios e valorosos para o processo de alfabetização.",
      "atividades substituíveis, sendo, muitas vezes, colocada a alfabetização como pré-requisito para o letramento. É necessário realizar o desvelamento dos dois termos, lembrando que alfabetização é o ato de se tornar “alfabetizado” enquanto letramentos traduz como “condição de ser alfabetizado”.",
      "processos interdependentes e indissociáveis: a alfabetização desenvolve-se no contexto de e por meio de práticas sociais de leitura e de escrita, isto é, através de atividades de letramento, e este, por sua vez, só se pode desenvolver no contexto da e por meio da aprendizagem das relações fonema–grafema, isto é, em dependência da alfabetização.",
      "operações insuficientes para alcançar níveis de alfabetização funcional, etapas em que as pessoas leem e escrevem e, no entanto, não são capazes de fazer uso desse conhecimento numa esfera social, resultando isso apenas como codificação e decodificação."
    ],
    "answer": 3,
    "explanation": "Para Magda Soares, alfabetização e letramento são processos interdependentes e indissociáveis, que devem ocorrer simultaneamente (alfaletrar).",
    "optionExplanations": [
      "Incorreta: ler não ocorre só na escola e a definição está incompleta.",
      "Incorreta: não se subtraem conhecimentos prévios do aprendiz.",
      "Incorreta: não são substituíveis nem um é pré-requisito isolado do outro.",
      "Correta: interdependência e indissociabilidade dos dois processos.",
      "Incorreta: reduz os processos a codificação/decodificação insuficiente."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-039",
    "subject": "Conhecimentos Pedagógicos",
    "topic": "Projeto político-pedagógico",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Difícil",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 39) Para que a construção do projeto político-pedagógico da escola pública seja possível é necessário propiciar situações que permitam à comunidade escolar, aprender a pensar e a realizar o fazer pedagógico de forma coerente. Para sua elaboração, alguns princípios são norteadores, e um deles é a:",
    "options": [
      "Qualidade. A escola de qualidade tem obrigação de evitar, de todas as maneiras possíveis, a repetência e a evasão. Tem que garantir a meta qualitativa do desempenho satisfatório de todos. Qualidade para todos, portanto, vai além da meta quantitativa de acesso global, no sentido de que as crianças, em idade escolar, entrem na escola. É preciso garantir a permanência das que nela ingressarem. Em síntese, qualidade implica consciência crítica e capacidade de ação, saber e mudar.",
      "Igualdade de condições. A escola, no Brasil, tem igualdade no ponto de partida de todos os alunos e deve buscar a garantia no ponto de chegada pela sua mediação. Igualdade de oportunidades requer, portanto, mais que a expansão quantitativa de ofertas, requer redução do atendimento com simultânea manutenção de qualidade.",
      "Gestão democrática. A gestão coletiva implica o repensar da estrutura de poder da escola, tendo em vista sua socialização. Há necessidade da manutenção da centralidade do poder do individualismo e do autoritarismo do diretor, que mantém a exploração, a opressão, a dependência de órgãos intermediários que elaboram políticas educacionais das quais a escola é mera executora.",
      "Liberdade. A escola tem autonomia financeira e liberdade para elaborar seu projeto independentemente do vínculo com seu sistema de ensino, visto que elas se constroem na vivência coletiva, interpessoal. A liberdade na escola deve ser pensada na relação entre administradores, professores, funcionários e alunos que aí assumem sua parte de responsabilidade na construção do projeto político-pedagógico e na relação destes com o contexto social mais amplo.",
      "Valorização do magistério. A formação continuada não é fundamental aos profissionais que trabalham na escola, uma vez que não possibilita a progressão funcional baseada na titulação, na qualificação e na competência dos profissionais, bem como não propicia o desenvolvimento profissional dos professores articulado com as escolas."
    ],
    "answer": 0,
    "explanation": "Princípio da qualidade (Veiga): garantir acesso, permanência e desempenho satisfatório de todos, com consciência crítica. As demais invertem os princípios (desigualdade no ponto de partida, gestão democrática sem autoritarismo, autonomia vinculada ao sistema, formação continuada fundamental).",
    "optionExplanations": [
      "Correta: princípio da qualidade para todos.",
      "Incorreta: não há igualdade no ponto de partida e não se reduz atendimento.",
      "Incorreta: gestão democrática rompe com centralidade/autoritarismo.",
      "Incorreta: autonomia não é independência do sistema de ensino.",
      "Incorreta: formação continuada é fundamental e possibilita progressão."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-040",
    "subject": "Conhecimentos Pedagógicos",
    "topic": "Desenvolvimento da linguagem oral",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 40) Sobre o desenvolvimento da linguagem oral, pode-se afirmar que:",
    "options": [
      "o processo exclui a verbalização e a negociação de sentidos estabelecidos entre pessoas que buscam comunicar-se. Ao falar com os bebês, os adultos, principalmente, tendem a utilizar uma linguagem simples, breve e repetitiva, que dificulta o desenvolvimento da linguagem e da comunicação.",
      "as brincadeiras e interações que se estabelecem entre os bebês e os adultos afastam vocalizações rítmicas, escondendo o papel comunicativo, expressivo e social que a fala desempenha desde cedo.",
      "a criança não aprende a verbalizar por meio da apropriação da fala do outro. Aprender a falar consiste apenas em memorizar sons e palavras. A aprendizagem da fala pelas crianças se dá de forma desarticulada com a reflexão, o pensamento, a explicitação de seus atos, sentimentos, sensações e desejos.",
      "nos diálogos com adultos e com outras crianças, nas situações cotidianas e no faz-de-conta, as crianças imitam expressões que ouvem, experimentando possibilidades de manutenção dos diálogos, negociando sentidos para serem ouvidas, compreendidas e obterem respostas.",
      "a construção é linear e ocorre em um processo de etapas únicas com a fala do outro, seja ela do pai, da mãe, do professor, dos amigos ou aquelas ouvidas na televisão, no rádio etc. As crianças vão tentando descobrir as irregularidades que constituem a fala."
    ],
    "answer": 3,
    "explanation": "A linguagem oral desenvolve-se na interação: diálogos, brincadeira e faz-de-conta, com imitação, experimentação e negociação de sentidos (RCNEI).",
    "optionExplanations": [
      "Incorreta: o processo inclui verbalização e negociação de sentidos.",
      "Incorreta: brincadeiras e interações promovem vocalizações e comunicação.",
      "Incorreta: aprende-se também pela apropriação da fala do outro, articulada ao pensamento.",
      "Correta: interação dialógica e negociação de sentidos.",
      "Incorreta: a construção não é linear nem de etapas únicas."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-042",
    "subject": "Conhecimentos Pedagógicos",
    "topic": "Ambiente alfabetizador",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 42) O termo “ambiente alfabetizador” pode ser confundido com a imagem de uma sala com paredes cobertas de textos expostos e, até com etiquetas nomeando móveis e objetos, como se essa prática fosse uma forma eficiente de expor as crianças à escrita. Isso posto, como “ambiente alfabetizador”, pode entender-se, então: I - A exposição das crianças às práticas de leitura e escrita com função real de expressão e de comunicação. II - A utilização da escrita no cotidiano das crianças e a oportunidade para que elas presenciem e participem de diversos atos de leitura e de escrita, construindo ideias sobre como se lê e como se escreve. III - Trazer os diversos textos utilizados nas práticas sociais para dentro da instituição, ampliando o acesso ao mundo letrado e cumprindo um papel importante na busca da igualdade de oportunidades. Estão corretas as afirmações contidas em:",
    "options": [
      "I, apenas.",
      "II, apenas.",
      "I e II.",
      "II e III.",
      "I, II e III."
    ],
    "answer": 4,
    "explanation": "Ambiente alfabetizador (RCNEI) é o conjunto das três condições: práticas reais de leitura/escrita, uso cotidiano com participação das crianças e presença dos textos das práticas sociais.",
    "optionExplanations": [
      "Incorreta: II e III também estão corretas.",
      "Incorreta: I e III também estão corretas.",
      "Incorreta: falta III, correta.",
      "Incorreta: falta I, correta.",
      "Correta: I, II e III."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-043",
    "subject": "Conhecimentos Pedagógicos",
    "topic": "Métodos de alfabetização",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 43) O conhecimento dos métodos e técnicas de alfabetização é necessário a todos os que se propõem a realizar tal tarefa. Mesmo que o método, em si, não garanta a aprendizagem, é fundamental compreender seus princípios e aplicações como ferramentas indispensáveis ao trabalho pedagógico. Os métodos de alfabetização podem ser classificados quanto aos momentos cruciais em que aconteceram, historicamente. Assim, podem-se nomeá-los, respectivamente, na seguinte ordem cronológica de acontecimentos:",
    "options": [
      "1º método sintético, 2º método analítico, 3º métodos mistos ou ecléticos (analítico-sintético ou vice-versa), 4º método construtivista, a desmetodização da alfabetização e método interacionista.",
      "1º métodos mistos ou ecléticos (analítico-sintético ou vice-versa), 2º método sintético, 3º método analítico, 4º método construtivista, a desmetodização da alfabetização e método interacionista.",
      "1º método analítico, 2º método construtivista, a desmetodização da alfabetização e método interacionista, 3º métodos mistos ou ecléticos (analítico-sintético ou vice-versa) e 4º método sintético.",
      "1º método construtivista, a desmetodização da alfabetização e método interacionista, 2º métodos mistos ou ecléticos (analítico-sintético ou vice-versa), 3º método sintético e 4º método analítico.",
      "1º método analítico, 2º métodos mistos ou ecléticos (analítico-sintético ou vice-versa), 3º método construtivista, a desmetodização da alfabetização e método interacionista e 4º método sintético."
    ],
    "answer": 0,
    "explanation": "Na periodização de Mortatti: primeiro os métodos sintéticos, depois os analíticos, em seguida os mistos/ecléticos e, por fim, construtivismo, desmetodização e interacionismo.",
    "optionExplanations": [
      "Correta: ordem cronológica de Mortatti.",
      "Incorreta: mistos vêm depois de sintéticos e analíticos.",
      "Incorreta: sintético é o primeiro momento.",
      "Incorreta: construtivismo é o momento mais recente.",
      "Incorreta: sintético precede o analítico."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-045",
    "subject": "Conhecimentos Pedagógicos",
    "topic": "Brincar e aprendizagem",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 45) Brincar, segundo o dicionário Aurélio (2003), é “divertir-se, recrear-se, entreter-se, distrair-se, folgar”, também pode ser “entreter-se com jogos infantis”. O ato de brincar possibilita o processo de aprendizagem da criança, pois facilita a construção da reflexão, da autonomia e da criatividade, estabelecendo, desta forma, uma relação estreita entre jogo e aprendizagem. Nesse sentido, pode-se dizer que, através do brincar, a criança pode:",
    "options": [
      "comunicar-se consigo mesma e com o mundo, ou seja, o desenvolvimento acontece através de trocas recíprocas que se estabelecem durante toda sua vida. Também pode desenvolver capacidades importantes como a atenção, a memória, a imitação, a imaginação, e, ainda, desenvolver áreas da personalidade como afetividade, motricidade, inteligência, sociabilidade e criatividade.",
      "ter uma maneira de expressão e de apropriação do mundo das relações, das atividades e dos papéis dos adultos. E, essa capacidade para imaginar, fazer planos, apropriar-se de novos conhecimentos vai interferir, negativamente, na expressão de seus sentimentos, conhecimentos, significados e atitudes.",
      "transformar e produzir novos significados. Nas situações em que a criança é estimulada, é possível observar que ela mantém a relação de subordinação ao objeto, não acrescentando um novo significado, o que expressa seu caráter inativo, impedindo seu próprio desenvolvimento.",
      "participar de brincadeiras e jogos que vão surgindo gradativamente desde os mais funcionais até os de regras. Estes são elementos elaborados que proporcionarão experiências, impossibilitando a conquista e a formação da sua identidade.",
      "aprender a desrespeitar regras, a diminuir o seu relacionamento social e a desrespeitar a si mesma e ao outro. Por meio da ludicidade, a criança começa a expressar-se com maior dificuldade e a discordar de opiniões, exercendo sua liderança autoritária."
    ],
    "answer": 0,
    "explanation": "Brincar desenvolve atenção, memória, imitação, imaginação e áreas da personalidade (afetividade, motricidade, inteligência, sociabilidade, criatividade), conforme o RCNEI.",
    "optionExplanations": [
      "Correta: descreve os ganhos do brincar.",
      "Incorreta: a interferência é positiva, não negativa.",
      "Incorreta: a criança ressignifica o objeto, não fica subordinada/inativa.",
      "Incorreta: jogos possibilitam, não impossibilitam, a identidade.",
      "Incorreta: brincar ensina regras e convivência, não desrespeito."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-046",
    "subject": "Conhecimentos Pedagógicos",
    "topic": "Tipos de avaliação",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Fácil",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 46) A necessidade de avaliar é uma constante no cotidiano escolar e seu objetivo maior é a melhoria de todo o processo educativo. Conhecer os tipos de avaliação e o quanto eles influenciam na ação pedagógica é papel fundamental do docente. Leia abaixo, as funções de três tipos de avaliação: I - Fundamenta-se em duas vertentes: a classificação, que determina a que nível de conhecimento o estudante atingiu até à etapa final de seus estudos com as suas notas e, a aprovação, que o determina apto ou não a seguir em frente no seu nível de aproveitamento. II - Tem a função de informar, estudante e professor, sobre os resultados que estão atingindo durante o progresso das atividades, além de apontar, localizar, discriminar deficiências e insuficiências, para eliminá-las e proporcionar o feedback de ação. III - Propõe uma ação de sondagem da situação e do desenvolvimento da aprendizagem, o que pode contribuir na verificação do que o aluno aprendeu e como aprendeu em toda a sua trajetória escolar, possibilitando conhecer a realidade do processo de ensino-aprendizagem através do conhecimento prévio de cada estudante, suas habilidades ou saberes já adquiridos. Relacione as afirmações aos tipos de avaliação respectivamente:",
    "options": [
      "I- Formativa, II- Comparativa e III- Diagnóstica.",
      "I- Diagnóstica, II- Formativa e III- Comparativa.",
      "I- Somativa, II- Formativa e III- Diagnóstica.",
      "I- Somativa, II- Comparativa e III- Diagnóstica.",
      "I- Formativa, II- Classificatória e III- Comparativa."
    ],
    "answer": 2,
    "explanation": "I classifica/aprova ao final: somativa. II acompanha e dá feedback durante o processo: formativa. III sonda conhecimentos prévios: diagnóstica.",
    "optionExplanations": [
      "Incorreta: I é somativa, não formativa.",
      "Incorreta: I é somativa e III é diagnóstica.",
      "Correta: somativa, formativa e diagnóstica.",
      "Incorreta: II é formativa, não comparativa.",
      "Incorreta: troca as três funções."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-047",
    "subject": "Conhecimentos Pedagógicos",
    "topic": "Função social da escola",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 47) A diretora e a coordenadora da Escola Novo Horizonte, situada numa cidade de porte médio no interior de um estado da região central do país, estão convictas de que seu estabelecimento de ensino não é uma ilha em relação à vida social fora de seus portões e mesmo fora de sua cidade, de seu estado e do Brasil. Conversam sempre entre si e com alguns professores sobre a necessidade de se dedicarem à verdadeira função da escola que é:",
    "options": [
      "socializar as crianças e jovens, exclusivamente, e por isso, não pode ser substituída pelo ensino individualizado, longe do convívio com outras crianças, jovens e adultos.",
      "empreender uma educação que ofereça respostas às demandas sociais, proporcionando uma educação que forme o aluno para o mundo do trabalho, exclusivamente, independentemente de sua classe social.",
      "garantir unicamente a aprendizagem de conhecimento técnico, sendo necessário que a escola propicie o domínio dos conteúdos sem o que, dificilmente, o aluno terá condições de progredir no mundo do trabalho.",
      "formar cidadãos capazes de se posicionar consciente e criticamente diante das situações-problemas vividas, promover o acesso ao conhecimento culturalmente construído pela humanidade, promovendo o desenvolvimento desses alunos como profissionais capazes e pessoas realizadas.",
      "fornecer recursos que garantam conhecimentos necessários à formação de um indivíduo que saiba quais são seus direitos numa sociedade injusta como a atual, independentemente da realização de seus deveres."
    ],
    "answer": 3,
    "explanation": "A função da escola é formar cidadãos críticos, com acesso ao conhecimento culturalmente construído e desenvolvimento pessoal e profissional — não se reduz a socialização, trabalho ou técnica.",
    "optionExplanations": [
      "Incorreta: “exclusivamente” reduz a função da escola.",
      "Incorreta: formar só para o trabalho é reducionista.",
      "Incorreta: “unicamente” conhecimento técnico é reducionista.",
      "Correta: cidadania crítica e acesso ao conhecimento.",
      "Incorreta: direitos caminham com deveres."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-049",
    "subject": "Conhecimentos Pedagógicos",
    "topic": "Correntes pedagógicas contemporâneas",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Difícil",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 49) É fundamental, a todos os profissionais que trabalham com Educação, o conhecimento das teorias educacionais, as clássicas e as contemporâneas, para se situar teórica e praticamente. Uma das correntes contemporâneas está associada a uma pedagogia a serviço da formação para o sistema produtivo. Metodologicamente, caracteriza-se pela introdução de técnicas mais refinadas de transmissão de conhecimentos, incluindo os computadores e as mídias. Uma derivação dessa concepção é o currículo por competências, na perspectiva economicista, em que a organização curricular resulta de objetivos assentados em habilidades e destrezas a serem dominadas pelos alunos no percurso de formação. A essa corrente, dá-se o nome de:",
    "options": [
      "Neocognivista.",
      "Racional-tecnológica.",
      "Sociocrítica.",
      "Holística.",
      "Pós-moderna."
    ],
    "answer": 1,
    "explanation": "Na classificação de Libâneo, a corrente racional-tecnológica serve ao sistema produtivo, usa tecnologias/mídias e deriva no currículo por competências de perspectiva economicista.",
    "optionExplanations": [
      "Incorreta: neocognitivista foca processos cognitivos de aprendizagem.",
      "Correta: corrente racional-tecnológica.",
      "Incorreta: sociocrítica busca transformação social.",
      "Incorreta: holística integra dimensões do ser humano.",
      "Incorreta: pós-moderna questiona metanarrativas e certezas."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  },
  {
    "id": "igarassu2023-professor-polivalente-050",
    "subject": "Conhecimentos Pedagógicos",
    "topic": "Literatura infantil brasileira",
    "banca": "SUSTENTE",
    "level": "Superior",
    "curso": "Educação",
    "difficulty": "Média",
    "question": "(Igarassu-PE 2023 — Secretaria de Educação, Professor Polivalente, SUSTENTE, questão 50) O ano de 1894 pode ser lembrado como o marco inicial da produção brasileira de livros para crianças. Nessa época, as obras eram apenas adaptações que ficaram conhecidas pela inserção dos contos europeus no Brasil. O autor publica traduções dos contos de Perrault, dos irmãos Grimm e de Andersen, em obras como Contos da carochinha, Histórias da avozinha, Histórias da baratinha, dirigidas para o público infantil que trazem a novidade de não ser, necessariamente, vinculada ao contexto escolar. É considerado por muitos o primeiro projeto voltado para o segmento desenvolvido no país com uma prática editorial moderna. Seu autor é:",
    "options": [
      "Olavo Bilac.",
      "Monteiro Lobato.",
      "Alberto Figueiredo Pimentel.",
      "Ziraldo.",
      "Viriato Correia."
    ],
    "answer": 2,
    "explanation": "Alberto Figueiredo Pimentel publicou, a partir de 1894, Contos da Carochinha e coletâneas de contos europeus adaptados, marco editorial da literatura infantil brasileira.",
    "optionExplanations": [
      "Incorreta: Bilac escreveu para crianças, mas não essas coletâneas de 1894.",
      "Incorreta: Lobato é posterior (século XX, Sítio do Picapau Amarelo).",
      "Correta: Figueiredo Pimentel, autor dos Contos da Carochinha.",
      "Incorreta: Ziraldo é autor contemporâneo (O Menino Maluquinho).",
      "Incorreta: Viriato Correia é posterior, autor de Cazuza (1938)."
    ],
    "ano": 2023,
    "orgao": "Secretaria de Educação de Igarassu (PE)",
    "cargo": "Professor Polivalente",
    "source": "Prova oficial Secretaria de Educação de Igarassu (PE)/SUSTENTE — Seleção Pública Simplificada, Edital nº 01/2022 (Portaria nº 1688, de 07/12/2022), cargo Professor Polivalente — Ensino Fundamental Séries Iniciais (nível superior, licenciatura plena em Pedagogia; 257 vagas + cadastro de reserva), prova objetiva aplicada em 22/01/2023, 50 questões de múltipla escolha (A-E): 15 Língua Portuguesa, 15 Conhecimentos Pedagógicos e 20 específicos de Professor Polivalente; gabarito OFICIAL DEFINITIVO da SUSTENTE (pós-recursos), conferido questão a questão contra o caderno: questões 3 e 11 anuladas e questão 5 alterada de E para C; exclusões adicionais documentadas no cabeçalho do arquivo (12 a 15, 23, 41, 44 e 48); caderno (cópia pública): https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo ; gabarito definitivo: https://sustente.org.br/download/verDocumento?documento.id=1194",
    "sourceUrl": "https://www.aprovaconcursos.com.br/questoes-de-concurso/prova/be4dfe1d-f9ea-4013-9b93-6267440d99f8/arquivo",
    "license": "Prova pública oficial",
    "origin": "prova-anterior"
  }
];
  window.GameGuessAcademyBankIgarassu2023ProfessorPolivalente = { questions };
  const v5 = window.GameGuessAcademyContentV5;
  if (v5 && Array.isArray(v5.questions)) v5.questions.push(...questions);
})();
