(() => {
  'use strict';
  // Banco OAB 46º Exame (1ª fase, FGV, aplicada em 03/05/2026) — 80 questões reais
  // da prova oficial (caderno Tipo 1 – Branca), gabarito oficial definitivo de
  // 20/05/2026 conferido no documento oficial da OAB
  // (https://s.oab.org.br/arquivos/2026/05/0662d6ed-01a3-4ee5-905f-a6704d72992b.pdf).
  // Nenhuma questão foi anulada no gabarito definitivo (Tipo 1 sem marca de
  // anulação) e nenhuma depende de figura não reproduzível; ids preservam o
  // número original da questão no caderno.
  // Caderno oficial: https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf
  // Explicações próprias do Game Guess.
  const questions =   [
    {
      "id": "oab46-001",
      "subject": "Ética Profissional",
      "topic": "Direitos da advogada gestante",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 1) Paloma, advogada gestante, compareceu ao Fórum da Comarca de Itaporanga, PB, para participar de uma audiência. Ao tentar estacionar no local, foi impedida de acessar a garagem sob a justificativa de que não havia vagas reservadas para gestantes. Além disso, foi obrigada a passar por um detector de metais, mesmo tendo informado de sua condição de gestante. Indignada, Paloma buscou esclarecer os seus direitos. Sobre a hipótese narrada, com base no Estatuto da OAB, assinale a afirmativa correta.",
      "options": [
        "Paloma, por ser advogada gestante, tem o direito de não ser submetida a detectores de metais, mas o estacionamento exclusivo só é garantido em Tribunais e Fóruns Federais, não nos Fóruns Estaduais.",
        "Os direitos de Paloma, como o de não ser submetida aos detectores de metais e à reserva de vagas, são aplicáveis apenas em Tribunais Superiores, e não se estendem a Fóruns de Comarcas Estaduais.",
        "Paloma, por ser advogada gestante, tem o direito de entrar em Fóruns e Tribunais sem ser submetida a detectores de metais e tem direito à reserva de vagas nas garagens dos Fóruns dos Tribunais.",
        "Paloma tem o direito de entrada no Fórum sem ser submetida a detectores de metais, mas o direito à reserva de vagas em garagens para gestantes é uma mera liberalidade do Tribunal e não é garantido por lei."
      ],
      "answer": 2,
      "explanation": "O art. 7º-A, I, do Estatuto da Advocacia (Lei 8.906/1994) assegura à advogada gestante entrar em fóruns e tribunais sem ser submetida a detectores de metais e aparelhos de raio X e ter reserva de vaga nas garagens dos fóruns dos tribunais, sem restrição à Justiça Federal ou aos tribunais superiores.",
      "optionExplanations": [
        "Errada: a reserva de vagas não se limita a tribunais e fóruns federais.",
        "Errada: os direitos valem em fóruns e tribunais em geral, inclusive comarcas estaduais.",
        "Correta: reproduz os direitos do art. 7º-A, I, do Estatuto da Advocacia.",
        "Errada: a reserva de vagas é direito legal, não mera liberalidade do tribunal."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-002",
      "subject": "Ética Profissional",
      "topic": "Incompatibilidade do Procurador-Geral",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 2) Danilo, procurador de carreira, foi nomeado Procurador-Geral de sua instituição. Antes de assumir a Procuradoria-Geral do Estado, ele patrocinava várias causas trabalhistas contra empresas privadas e causas tributárias. Agora, Danilo está em dúvida se poderá continuar advogando nessas ações. Sobre a hipótese apresentada, com base nas disposições do Estatuto da OAB sobre incompatibilidades e impedimentos, assinale a afirmativa correta.",
      "options": [
        "Danilo está impedido de atuar em causas trabalhistas e tributárias contra a Fazenda Pública que o remunera, mas pode continuar patrocinando as causas contra empresas privadas.",
        "Danilo poderá continuar patrocinando suas causas trabalhistas e tributárias, pois o cargo de Procurador-Geral do Estado não gera incompatibilidade ou impedimento para advogar em questões privadas.",
        "Danilo poderá continuar patrocinando as causas tributárias, mas não as trabalhistas, pois apenas as causas tributárias contra a Fazenda Pública estão abrangidas pelo impedimento previsto no Estatuto da OAB.",
        "Danilo não poderá continuar patrocinando suas causas trabalhistas e tributárias, pois o cargo de Procurador-Geral do Estado obsta o exercício da advocacia desvinculado da função que exerce, durante o período da investidura."
      ],
      "answer": 3,
      "explanation": "Pelo art. 29 do Estatuto da Advocacia, os Procuradores-Gerais e dirigentes de órgãos jurídicos da Administração Pública são exclusivamente legitimados para a advocacia vinculada à função exercida, durante a investidura. Danilo, portanto, não pode manter causas privadas trabalhistas ou tributárias.",
      "optionExplanations": [
        "Errada: não é mero impedimento contra a Fazenda; a advocacia fica restrita à função.",
        "Errada: o cargo de Procurador-Geral obsta a advocacia privada desvinculada da função.",
        "Errada: a restrição alcança todas as causas privadas, trabalhistas e tributárias.",
        "Correta: durante a investidura, só a advocacia vinculada à função é permitida (art. 29)."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-003",
      "subject": "Ética Profissional",
      "topic": "Estágio profissional após a graduação",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 3) Alfredo é graduado em Direito pela Universidade Beta, mas não foi aprovado no Exame da Ordem dos Advogados do Brasil (OAB). Durante a graduação, Alfredo não teve a oportunidade de estagiar em um escritório de advocacia. Recentemente, após já estar formado, surgiu a oportunidade de estagiar em um escritório credenciado pelo Conselho Seccional da OAB. Ele deseja saber se pode participar do estágio profissional de advocacia mesmo após a conclusão de seu curso e se seria possível inscrever-se no quadro de estagiários da OAB. Sobre a hipótese, com base no disposto no Art. 9º do Estatuto da Advocacia e da OAB, assinale a afirmativa correta.",
      "options": [
        "Alfredo não pode participar de estágio de advocacia, pois o estágio só é permitido para estudantes de Direito que ainda estejam cursando os últimos anos do curso jurídico.",
        "Alfredo pode se inscrever no quadro de estagiários da OAB, mas somente se concluir o estágio profissional em uma instituição de ensino superior, e não em escritório credenciado pelo Conselho Seccional da OAB.",
        "Alfredo pode participar do estágio profissional de advocacia e inscrever-se como estagiário da OAB, mesmo após a conclusão do curso, desde que o estágio seja realizado em escritório credenciado pela OAB.",
        "Alfredo pode participar do estágio profissional, mas não poderá inscrever-se no quadro de estagiários da OAB, pois já concluiu a graduação em Direito e apenas alunos ainda cursando o ensino jurídico podem obter essa inscrição."
      ],
      "answer": 2,
      "explanation": "O art. 9º, § 4º, do Estatuto da Advocacia admite o estágio profissional de advocacia também ao bacharel em Direito que queira se inscrever na Ordem, e o § 1º prevê sua realização em escritório de advocacia credenciado pelo Conselho Seccional, com inscrição no quadro de estagiários.",
      "optionExplanations": [
        "Errada: o estágio não é exclusivo de quem ainda cursa a graduação.",
        "Errada: o estágio pode ser cumprido em escritório credenciado pela OAB.",
        "Correta: bacharel pode estagiar e se inscrever como estagiário, em escritório credenciado.",
        "Errada: a conclusão do curso não impede a inscrição no quadro de estagiários."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-004",
      "subject": "Ética Profissional",
      "topic": "Sócios e clientes com interesses opostos",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 4) Os advogados Eduardo e Diogo são sócios de uma sociedade profissional de advogados, cujos atos constitutivos foram devidamente registrados e aprovados pelo Conselho Seccional da OAB na base territorial em que está localizada a sua sede. No entanto, Eduardo foi contratado por Afonso para representá-lo em uma ação de alimentos movida por sua esposa Dalila, e Diogo foi contratado por Dalila para representá-la na mesma ação. Os advogados desejam saber se podem continuar com essas representações, tendo em vista que são sócios da mesma sociedade de advogados. Sobre o caso narrado, com base no Art. 15 do Estatuto da Advocacia e da OAB, assinale a afirmativa correta.",
      "options": [
        "Eduardo e Diogo não podem representar, em juízo, clientes com interesses opostos, por serem sócios da mesma sociedade de advogados.",
        "Eduardo e Diogo podem representar Afonso e Dalila em juízo, desde que firmem compromisso por escrito de que não haverá conflito de interesse entre os dois advogados.",
        "Eduardo e Diogo podem continuar com as respectivas representações de Afonso e Dalila, desde que informem previamente ao Juiz que ambos fazem parte da mesma sociedade.",
        "Eduardo e Diogo podem continuar com as representações, desde que cada um atue de forma independente dentro da sociedade de advogados, contando com corpo auxiliar próprio."
      ],
      "answer": 0,
      "explanation": "O art. 15, § 6º, do Estatuto da Advocacia veda que advogados sócios da mesma sociedade profissional representem, em juízo, clientes com interesses opostos. Eduardo e Diogo, sócios, não podem atuar por Afonso e Dalila na mesma ação de alimentos.",
      "optionExplanations": [
        "Correta: sócios da mesma sociedade não representam clientes com interesses opostos.",
        "Errada: compromisso escrito entre os sócios não afasta a vedação legal.",
        "Errada: informar o juiz não torna lícita a representação de interesses opostos.",
        "Errada: atuação independente dentro da sociedade não elimina a proibição."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-005",
      "subject": "Ética Profissional",
      "topic": "Sanção disciplinar e circunstâncias atenuantes",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 5) Mateus, advogado regularmente inscrito na OAB, contratou Marcos, profissional da área de vendas, para abordar pessoas nas imediações da agência do Instituto Nacional do Seguro Social da sua cidade, visando à captação de causas previdenciárias. Foi acertado que Marcos teria participação nos honorários advocatícios das causas que conseguisse agenciar. Constatados os fatos, e após o devido processo administrativo disciplinar, o Tribunal de Ética e Disciplina do Conselho Seccional competente aplicou a pena de censura a Mateus. Considerando o enunciado e o Estatuto da Advocacia e da OAB, assinale a afirmativa correta.",
      "options": [
        "Havendo circunstâncias atenuantes, será possível substituir a sanção de censura pela aplicação isolada de multa.",
        "Transitada em julgado a decisão, a sanção aplicada a Mateus deverá constar dos seus assentamentos, dando-se ampla publicidade nos meios oficiais.",
        "A gravidade da conduta infracional de Mateus não permite a conversão da pena de censura em advertência, ainda que verificada a ausência de punição disciplinar anterior.",
        "A circunstância de Mateus exercer de modo assíduo e proficiente mandato em cargo ou qualquer órgão da OAB, caso comprovada, deverá ser considerada pelo Tribunal na aplicação da sanção disciplinar."
      ],
      "answer": 3,
      "explanation": "Captar causas por agenciador com participação nos honorários é infração disciplinar (art. 34, III e IV, do Estatuto). Na aplicação da sanção, o art. 40, III, manda considerar como atenuante o exercício assíduo e proficiente de mandato ou cargo em órgão da OAB. A censura pode ser convertida em advertência se ausente punição anterior (art. 36, parágrafo único), e a multa não substitui isoladamente a censura.",
      "optionExplanations": [
        "Errada: a multa é cumulativa, não substitui isoladamente a censura (art. 39).",
        "Errada: a censura não recebe ampla publicidade; só a exclusão é publicada (art. 35, parágrafo único).",
        "Errada: sem punição anterior, a censura pode ser convertida em advertência.",
        "Correta: mandato assíduo e proficiente em órgão da OAB é atenuante (art. 40, III)."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-006",
      "subject": "Ética Profissional",
      "topic": "Honorários de êxito e bens bloqueados",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 6) Abelardo é contratado para representar o milionário Everardo em uma causa cível de importante vulto. Ficou combinado que, em caso de êxito, Abelardo fará jus a uma joia de elevadíssimo valor, a título de honorários. Sucede que, depois de ganhar a causa, Everardo sofreu revés na justiça criminal, quando uma decisão judicial determinou o bloqueio de todo o seu patrimônio pela suspeita de crimes financeiros. Nesse caso, à luz do Estatuto da Ordem dos Advogados do Brasil e do Código de Ética e Disciplina, assinale a afirmativa correta.",
      "options": [
        "Abelardo poderá requerer ao Juiz Criminal o desbloqueio de até 20% dos bens de Everardo para o pagamento de seus honorários e dos demais custos com a defesa.",
        "Abelardo poderá, diante do bloqueio, participar dos bens particulares de Everardo, de forma excepcional, considerada a impossibilidade de pagamento por outro meio, ainda que tal forma de pagamento não tenha sido pactuada.",
        "A cláusula de honorários de êxito ou quota litis não é vedada, mas deve necessariamente ser expressa em pecúnia, de modo que, prevendo-se a entrega de uma joia, constata-se a nulidade que determina que Abelardo só fará jus aos honorários de sucumbência, se houver.",
        "A cláusula de honorários de êxito ou quota litis é vedada, de sorte que será necessário proceder ao arbitramento dos honorários de Abelardo, em remuneração compatível com o trabalho e o valor econômico da questão, observado obrigatoriamente o disposto no Art. 85 do Código de Processo Civil."
      ],
      "answer": 0,
      "explanation": "A cláusula de honorários de êxito (quota litis) é admitida pelo Código de Ética e Disciplina, e os honorários têm natureza alimentar. Diante do bloqueio judicial do patrimônio do cliente, o advogado pode requerer ao juízo criminal o desbloqueio de parcela dos bens — até 20% — para pagamento dos honorários e dos custos da defesa, conforme o art. 50, § 2º, do Código de Ética e Disciplina.",
      "optionExplanations": [
        "Correta: cabe requerer o desbloqueio de até 20% dos bens para honorários e custos da defesa.",
        "Errada: o advogado não participa diretamente dos bens particulares do cliente sem pactuação.",
        "Errada: a quota litis não é nula por prever bem em pagamento, nem restam só sucumbenciais.",
        "Errada: honorários de êxito não são vedados; não cabe arbitramento automático pelo art. 85 do CPC."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-007",
      "subject": "Ética Profissional",
      "topic": "Divulgação da advocacia com outra atividade",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 7) Frederico, advogado, após alcançar grande sucesso na advocacia, decidiu se dedicar também à construção civil, passando a atuar simultaneamente nas duas áreas. Diante da afinidade temática entre o Direito Imobiliário e o setor de construção civil, Frederico teve a ideia de unir ambas as atividades em um único escritório, oferecendo aos clientes consultoria jurídica e serviços de incorporação imobiliária. Para divulgar o seu novo empreendimento, contratou um escritório de marketing, que produziu uma campanha publicitária conjunta, ressaltando seus trabalhos como advogado e como empreendedor da construção civil. Sobre o fato narrado, com base no Estatuto da OAB, assinale a afirmativa correta.",
      "options": [
        "É possível a divulgação conjunta, desde que respeitados o decoro e a dignidade da advocacia, cabendo ao Tribunal de Ética e Disciplina da OAB avaliar a adequação da publicidade.",
        "É permitida a divulgação conjunta apenas quando a outra atividade também for regulamentada por entidade de classe, hipótese em que a OAB poderá celebrar o convênio para a publicidade cruzada.",
        "É vedada a divulgação conjunta de advocacia com outra atividade, ainda que exercida pela mesma pessoa e que haja afinidade entre os ramos, como ocorre entre a advocacia imobiliária e a construção civil.",
        "Em regra, não é possível divulgar a advocacia em conjunto com outra atividade, mas nesse caso seria permitido, pois as atividades são exercidas por uma mesma pessoa e possuem afinidade temática, inexistindo conflito ético."
      ],
      "answer": 2,
      "explanation": "O art. 1º, § 3º, do Estatuto da Advocacia veda a divulgação de advocacia em conjunto com outra atividade. A proibição vale ainda que as atividades sejam exercidas pela mesma pessoa e tenham afinidade temática, como advocacia imobiliária e construção civil.",
      "optionExplanations": [
        "Errada: decoro e dignidade não autorizam a divulgação conjunta vedada por lei.",
        "Errada: não há exceção para atividade regulamentada nem convênio de publicidade cruzada.",
        "Correta: é vedada a divulgação conjunta, mesmo com afinidade entre os ramos.",
        "Errada: mesma pessoa e afinidade temática não criam exceção à vedação."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-008",
      "subject": "Ética Profissional",
      "topic": "Colaboração premiada contra cliente",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 8) O advogado Toledo atua na defesa de Tício, investigado por crimes de corrupção e lavagem de dinheiro. Durante as investigações, o próprio Toledo passou a ser investigado por suposta participação em atos ilícitos praticados por seu cliente. Em troca de benefícios penais, o Ministério Público ofereceu a possibilidade de firmar acordo de colaboração premiada ao advogado, desde que ele fornecesse informações sobre Tício e outros envolvidos. Com base no Estatuto da OAB, assinale a afirmativa correta.",
      "options": [
        "O advogado pode colaborar contra seu cliente se a colaboração resultar apenas em redução de pena, sendo vedada a extinção total da punibilidade em razão de delação premiada.",
        "O advogado não pode celebrar colaboração premiada contra o cliente atual, mas poderá fazê-lo em relação a um ex-cliente, desde que não mais exista vínculo profissional formal entre ambos.",
        "O advogado poderá firmar colaboração premiada em face de seu cliente, desde que o acordo seja autorizado judicialmente, hipótese em que ficará isento de punição administrativa perante o Tribunal de Ética e Disciplina.",
        "O advogado não pode efetuar colaboração premiada contra quem seja ou tenha sido seu cliente, e a inobservância dessa regra poderá acarretar processo disciplinar com aplicação de uma sanção de exclusão dos quadros da OAB, sem prejuízo da responsabilização penal."
      ],
      "answer": 3,
      "explanation": "O art. 7º, § 6º-I, do Estatuto da Advocacia (incluído pela Lei 14.365/2022) veda ao advogado efetuar colaboração premiada contra quem seja ou tenha sido seu cliente. A inobservância pode acarretar processo disciplinar com sanção de exclusão, sem prejuízo da responsabilização penal.",
      "optionExplanations": [
        "Errada: a vedação não depende de a colaboração gerar só redução de pena.",
        "Errada: a proibição alcança também ex-cliente, não só o cliente atual.",
        "Errada: autorização judicial do acordo não isenta o advogado de punição disciplinar.",
        "Correta: vedada a colaboração contra cliente ou ex-cliente, sob pena de exclusão."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-009",
      "subject": "Filosofia do Direito",
      "topic": "Questões zetéticas e dogmáticas em Ferraz Junior",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 9) Leia os fragmentos a seguir. Sócrates estava sentado à porta de sua casa. Nesse momento, passa um homem correndo e atrás dele vem um grupo de soldados. Um dos soldados então grita: agarre esse sujeito, ele é um ladrão! Ao que responde Sócrates: que você entende por ‘ladrão’? (...) Questões zetéticas têm uma função especulativa explícita e são infinitas. Questões dogmáticas têm uma função diretiva explícita e são finitas. Nas primeiras, o problema tematizado é configurado como um ser (que é algo?). Nas segundas, a situação nelas captada configura-se como um dever-ser (como deve-ser algo?). Por isso, o enfoque zetético visa saber o que é uma coisa. Já o enfoque dogmático preocupa-se em possibilitar uma decisão e orientar ação. (FERRAZ JUNIOR, Tercio Sampaio. Introdução ao Estudo do direito: técnica, decisão, dominação.) De acordo com a terminologia utilizada pelo Professor Tercio Sampaio Ferraz Junior, assinale a afirmativa correta.",
      "options": [
        "O enfoque dado por Sócrates pode ser considerado dogmático, pois coloca em dúvida o próprio conceito de ladrão utilizado pelo soldado.",
        "A acentuação da dúvida e do aspecto ontológico da conduta de Sócrates denotam uma característica típica das questões zetéticas.",
        "A utilização dos conceitos de roubo e furto previstos no Código Penal para descaracterizar a imputação de um homem correndo como sendo um ladrão é tipicamente zetética.",
        "O enfoque zetético deve ceder espaço para a função dogmática, pois o Direito no mundo atual exige decisões técnicas, tornando contraproducente especulações ontológicas."
      ],
      "answer": 1,
      "explanation": "Para Tercio Sampaio Ferraz Junior, questões zetéticas são especulativas e infinitas, voltadas a saber o que algo é; questões dogmáticas são diretivas e finitas, orientadas à decisão. Ao perguntar o que o soldado entende por 'ladrão', Sócrates acentua a dúvida e o aspecto ontológico, enfoque tipicamente zetético.",
      "optionExplanations": [
        "Errada: colocar em dúvida o conceito é enfoque zetético, não dogmático.",
        "Correta: dúvida e ontologia caracterizam as questões zetéticas.",
        "Errada: usar conceitos legais para decidir a imputação é enfoque dogmático.",
        "Errada: o enfoque zetético não deve simplesmente ceder ao dogmático."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-010",
      "subject": "Filosofia do Direito",
      "topic": "Analogia e direito de greve dos servidores",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 10) Em decisão histórica, o Supremo Tribunal Federal (STF) aplicou a lei de greve do setor privado, Lei nº 7.783/1989, aos servidores públicos, pois, apesar de existir previsão constitucional expressa desse direito ao setor público, não havia lei que a regulamentasse, impedindo o seu exercício. Ao verificar a ausência da norma e das razões de semelhança para aplicar o normativo já existente, assinale a opção que melhor explica a técnica utilizada pelo STF para justificar o seu julgamento.",
      "options": [
        "Costumes.",
        "Equidade.",
        "Analogia.",
        "Princípios Gerais de Direito."
      ],
      "answer": 2,
      "explanation": "Sem lei regulamentadora do direito de greve dos servidores públicos (art. 37, VII, da CF), o STF, nos mandados de injunção 670, 708 e 712, aplicou por analogia a Lei 7.783/1989, da greve no setor privado, diante da lacuna e da semelhança de razões — técnica prevista no art. 4º da LINDB.",
      "optionExplanations": [
        "Errada: não se aplicou costume, mas norma de caso semelhante.",
        "Errada: equidade é julgamento por critérios de justiça do caso, não a técnica usada.",
        "Correta: aplicou-se por analogia a lei de greve do setor privado.",
        "Errada: princípios gerais são fonte subsidiária distinta da analogia empregada."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-011",
      "subject": "Direito Constitucional",
      "topic": "Habeas data e capacidade postulatória",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 11) Maria descobriu que seu nome constava, erroneamente, em registros públicos estaduais como devedora de impostos, mesmo sem nada dever ao Fisco. Muito correta, procurou imediatamente a Secretaria de Estado da Fazenda do Estado Alfa, solicitando que fosse corrigida a informação. Porém, apesar das reiteradas solicitações, o órgão não realizou a retificação. Em razão disso, seu amigo Pedro sugeriu a impetração de um habeas data, o que seria feito diretamente por Maria, sem a presença de um(a) advogado(a). Insegura, Maria procurou você, como advogado(a), para saber se este seria o caminho adequado para a retificação desejada. Segundo o sistema jurídico-constitucional brasileiro, assinale a opção que apresenta, corretamente, a orientação a ser dada.",
      "options": [
        "A questão deve ser solucionada pela via do mandado de segurança, único remédio capaz de propiciar a retificação de dados, como no caso de Maria.",
        "O objetivo almejado por Maria deve ser atingido pela via de processo judicial sigiloso, não sendo o remédio sugerido hábil para solucionar o problema ventilado.",
        "Maria pode utilizar esse específico remédio constitucional, embora sua impetração vá depender da contratação de advogado(a), que possua capacidade postulatória.",
        "O remédio constitucional em questão não é o instrumento adequado para o caso, pois é direcionado a situações em que se queira ter acesso a informações de sua própria pessoa."
      ],
      "answer": 2,
      "explanation": "O habeas data (art. 5º, LXXII, da CF) serve para conhecer e retificar informações pessoais constantes de registros de entidades governamentais ou de caráter público. Como ação judicial, sua impetração exige advogado com capacidade postulatória; Maria não pode impetrá-lo sozinha.",
      "optionExplanations": [
        "Errada: o remédio próprio para retificar dados pessoais é o habeas data, não o mandado de segurança.",
        "Errada: o habeas data é hábil para a retificação pretendida.",
        "Correta: cabe habeas data, mas impetrado por advogado.",
        "Errada: o habeas data também serve à retificação, não só ao acesso às informações."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-012",
      "subject": "Direito Constitucional",
      "topic": "Participação nos resultados da exploração de petróleo",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 12) Carlos é prefeito do Município Beta, localizado no Estado Alfa. Ele tomou conhecimento da descoberta de uma nova reserva de petróleo em Alfa (reserva Mantuã), situada no território de Beta. Interessado em saber se os resultados da exploração de petróleo e gás natural poderiam gerar recursos para Beta, Carlos consultou você, como Procurador(a)-Geral do Município, para esclarecer sua dúvida. Sobre a hipótese narrada, segundo o sistema constitucional brasileiro, assinale a opção que apresenta, corretamente, o esclarecimento dado.",
      "options": [
        "Somente Beta, região que efetivamente abriga a reserva Mantuã, poderá se beneficiar dos resultados econômicos diretos da exploração.",
        "O Estado Alfa, o Município Beta e a União, nos termos da lei, serão beneficiados pelos resultados econômicos diretos obtidos da exploração.",
        "Apenas a União, a quem pertencem os recursos minerais no país, inclusive os do subsolo, poderá se beneficiar dos resultados econômicos diretos da exploração.",
        "Somente Alfa e Beta, os entes que suportarão diretamente os reveses que a exploração de petróleo ocasiona, poderão se beneficiar dos resultados econômicos diretos da exploração."
      ],
      "answer": 1,
      "explanation": "O art. 20, § 1º, da CF assegura à União, aos Estados, ao Distrito Federal e aos Municípios participação no resultado da exploração de petróleo ou gás natural, de recursos hídricos para geração de energia elétrica e de outros recursos minerais no respectivo território, ou compensação financeira por essa exploração, nos termos da lei.",
      "optionExplanations": [
        "Errada: o benefício não é exclusivo do Município que abriga a reserva.",
        "Correta: União, Estado e Município participam dos resultados, nos termos da lei.",
        "Errada: embora os recursos sejam da União, há participação dos demais entes.",
        "Errada: a União também é beneficiada, não só Estado e Município."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-013",
      "subject": "Direito Constitucional",
      "topic": "Efeito vinculante e atividade legislativa",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 13) O Estado Delta publicou lei que criou novos critérios para a concessão de benefícios fiscais no âmbito estadual. Esse diploma normativo, no entanto, foi declarado inconstitucional pelo Supremo Tribunal Federal (STF), em sede de Ação Direta de Inconstitucionalidade (ADI). Apesar disso, meses depois, a Assembleia Legislativa de Delta aprovou a Lei X/2025 com conteúdo idêntico ao da lei anteriormente declarada inconstitucional. O Governador do Estado Delta, inconformado, solicitou que o Procurador-Geral do Estado analisasse a conformidade constitucional da Lei X/2025. Assinale a opção que, do ponto de vista jurídico-constitucional, apresenta a solução correta para o tema.",
      "options": [
        "O Governador do Estado deve ingressar com uma reclamação perante o STF, pois a Lei X/2025 afrontou o efeito vinculante da decisão anterior.",
        "O efeito vinculante da decisão anterior do STF não alcança a atividade legislativa típica, não havendo óbice a que seja proposta uma nova ADI tendo a Lei X/2025 como objeto.",
        "A Lei X/2025 não pode ser objeto de nova ADI, pois o efeito vinculante da decisão do STF na ADI anterior impede que qualquer legitimado questione a norma de mesmo conteúdo.",
        "Pode ser ajuizada uma nova ADI, tendo a Lei X/2025 como objeto, porque o Poder Legislativo está vinculado à decisão anterior do STF, mesmo em relação à sua função típica de legislar."
      ],
      "answer": 1,
      "explanation": "O efeito vinculante das decisões do STF em controle concentrado (art. 102, § 2º, da CF) não alcança o Poder Legislativo no exercício de sua função típica de legislar, sob pena de fossilização da Constituição. Editada lei de conteúdo idêntico ao de norma declarada inconstitucional, cabe nova ADI contra o novo diploma, não reclamação.",
      "optionExplanations": [
        "Errada: não cabe reclamação, pois o Legislativo não está vinculado ao legislar.",
        "Correta: o efeito vinculante não atinge a função legislativa típica; cabe nova ADI.",
        "Errada: a nova lei pode, sim, ser objeto de nova ADI.",
        "Errada: nova ADI cabe justamente porque o Legislativo não estava vinculado."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-014",
      "subject": "Direito Constitucional",
      "topic": "Intervenção estadual por falta de prestação de contas",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 14) A Câmara Municipal de Alfa constatou que o Prefeito Municipal não prestou as contas anuais de governo, afetas à administração municipal, dentro do prazo estabelecido na legislação, o que se estendeu por três exercícios. Após reiteradas notificações, a omissão permaneceu, impedindo a fiscalização do uso dos recursos públicos. Diante dessa situação, o Governador do Estado Beta decidiu decretar intervenção estadual no Município para garantir a prestação de contas. No entanto, a medida gerou debate entre os agentes políticos locais, que questionaram a sua legalidade e consultaram você, como advogado(a), a esse respeito. Sobre a hipótese narrada, considerando a ordem constitucional vigente, assinale a opção que apresenta, corretamente, a orientação jurídica prestada.",
      "options": [
        "A Câmara Municipal de Alfa, ao constatar a omissão na prestação de contas, deve requerer diretamente ao Supremo Tribunal Federal que determine a intervenção estadual.",
        "A intervenção estadual, no caso, somente poderia ser decretada se houvesse uma determinação judicial reconhecendo a omissão como grave o suficiente para justificar a medida extrema.",
        "A intervenção estadual depende de autorização prévia do Poder Legislativo estadual, pois qualquer limitação à autonomia municipal exige controle político pelos representantes do povo.",
        "O Governador pode decretar a intervenção sem a necessidade de autorização legislativa ou judicial prévia, pois a situação apresentada no problema constitui hipótese expressa de intervenção estadual."
      ],
      "answer": 3,
      "explanation": "O art. 35, II, da CF autoriza o Estado a intervir no Município quando não forem prestadas contas devidas, na forma da lei. Nessa hipótese expressa, o Governador decreta a intervenção sem autorização legislativa ou judicial prévia; o decreto é submetido depois à apreciação da Assembleia Legislativa (art. 36, § 1º).",
      "optionExplanations": [
        "Errada: não é a Câmara Municipal que requer intervenção ao STF nesse caso.",
        "Errada: a hipótese do art. 35, II, não exige determinação judicial prévia.",
        "Errada: não há autorização legislativa prévia; o controle é posterior.",
        "Correta: falta de prestação de contas é hipótese expressa de intervenção estadual."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-015",
      "subject": "Direito Constitucional",
      "topic": "Decisão do Tribunal de Contas como título executivo",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 15) O Tribunal de Contas do Estado Ômega, ao analisar as contas de um gestor público, constatou a existência de irregularidades graves na aplicação de verbas destinadas à educação, gerando prejuízo ao erário. Após garantir o contraditório e a ampla defesa, o Tribunal proferiu decisão definitiva determinando o ressarcimento dos valores desviados. No entanto, o gestor público entendia que não deveria cumprir a decisão, pois, a seu ver, seria necessário o ajuizamento de uma ação judicial para validar a obrigação de pagamento. Por essa razão, consultou você, como advogado(a). Sobre a hipótese, com base no sistema constitucional brasileiro, assinale a afirmativa que apresenta a orientação jurídica correta.",
      "options": [
        "A obrigação de ressarcimento ao erário dependeria da confirmação por parte da Assembleia Legislativa de Ômega, pois os Tribunais de Contas são órgãos subordinados ao Poder Legislativo.",
        "A decisão do Tribunal de Contas não pode ser executada diretamente pela Fazenda Pública, pois, para que haja exigibilidade do crédito, é imprescindível o ajuizamento de ação judicial declaratória.",
        "A decisão do Tribunal de Contas tem eficácia de título executivo extrajudicial, sem necessidade de homologação pelo Poder Judiciário, e pode ser cobrada pela Fazenda Pública por meio de execução fiscal.",
        "A obrigação de ressarcimento ao erário somente pode ser imposta por decisão do Poder Judiciário, pois os Tribunais de Contas não possuem competência para reconhecer a responsabilidade financeira de gestores públicos."
      ],
      "answer": 2,
      "explanation": "Pelo art. 71, § 3º, da CF, as decisões do Tribunal de Contas de que resulte imputação de débito ou multa têm eficácia de título executivo. Não dependem de homologação judicial nem de confirmação legislativa, podendo ser cobradas pela Fazenda Pública em execução fiscal.",
      "optionExplanations": [
        "Errada: Tribunais de Contas não são subordinados ao Legislativo e sua decisão não precisa de confirmação.",
        "Errada: não é necessária ação declaratória prévia para executar o débito.",
        "Correta: a decisão tem eficácia de título executivo extrajudicial (art. 71, § 3º, da CF).",
        "Errada: o Tribunal de Contas tem competência para imputar débito ao gestor."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-016",
      "subject": "Direito Constitucional",
      "topic": "Iniciativa para fixar subsídio de Prefeito",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 16) Ao final de seu segundo mandato consecutivo, o Prefeito do Município Delta, João Carlos, encaminhou à Câmara de Vereadores um projeto de lei de sua própria iniciativa, propondo a majoração dos subsídios dos próximos Prefeito e Vice-Prefeito para a legislatura seguinte. O projeto foi devidamente aprovado pela maioria dos vereadores de Delta e sancionado por João Carlos, antes do término de seu mandato. Um legitimado à deflagração do controle concentrado de constitucionalidade consultou você, como advogado(a), em relação à compatibilidade do respectivo diploma normativo com a Constituição da República. Sobre o caso concreto apresentado, assinale a afirmativa correta.",
      "options": [
        "A lei municipal aprovada atende aos pressupostos constitucionais da ordem jurídica brasileira, que exige a forma de lei municipal para a fixação do subsídio do Prefeito.",
        "A lei municipal aprovada atende aos pressupostos da ordem jurídica brasileira, desde que as regras estabelecidas para o tema observem o que dispõe a Lei Orgânica do Município.",
        "Não sendo João Carlos beneficiário da majoração dos subsídios, o processo legislativo aprovado pela Câmara Municipal de Delta converge com o que determina o sistema jurídico brasileiro.",
        "A lei aprovada pela Câmara Municipal de Delta não atende ao regime constitucional vigente, pois a matéria em questão exige projeto de iniciativa da Câmara Municipal, não do Chefe do Poder Executivo."
      ],
      "answer": 3,
      "explanation": "O art. 29, V, da CF atribui à Câmara Municipal a fixação do subsídio do Prefeito e do Vice-Prefeito, por lei de sua iniciativa, observados os limites constitucionais. Projeto de iniciativa do próprio Prefeito padece de vício formal de iniciativa, ainda que valha para a legislatura seguinte.",
      "optionExplanations": [
        "Errada: a forma de lei não basta; a iniciativa é da Câmara Municipal.",
        "Errada: a Lei Orgânica não pode deslocar a iniciativa prevista na CF.",
        "Errada: não ser beneficiário não sana o vício de iniciativa.",
        "Correta: a matéria exige projeto de iniciativa da Câmara Municipal."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-017",
      "subject": "Direitos Humanos",
      "topic": "Terras indígenas e marco temporal",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 17) Na condição de advogado(a), você é procurado(a) por membros de uma comunidade indígena que estão sofrendo reiteradas ofensas aos seus direitos originários sobre as terras que tradicionalmente ocupam, sofrendo renitente esbulho, em conflito possessório que se arrasta desde antes da promulgação da Constituição Federal de 1988. Nesse contexto, de acordo com o entendimento da Corte Interamericana de Direitos Humanos (Corte IDH) e do Supremo Tribunal Federal (STF), assinale a opção que apresenta, corretamente, a sua orientação.",
      "options": [
        "Diante da natureza jurídica despersonalizada da comunidade indígena, reconhece-se a possibilidade de quaisquer de seus integrantes pleitear individualmente, em substituição à coletividade respectiva, o provimento de tutela jurisdicional adequada à proteção dos seus direitos originários violados.",
        "Em razão da situação narrada protrair-se no tempo, estendendo-se o conflito possessório a período anterior à edição da nova ordem constitucional, não há, no caso, óbice de ordem técnico-jurídica que inviabiliza o reconhecimento da tradicionalidade da ocupação indígena, nos termos da jurisprudência mais recente do STF.",
        "Tanto a Corte IDH quanto o STF reconhecem a possibilidade de a comunidade indígena, por livre disposição, anuir à solução conciliatória em que se estabeleça a alienação das terras indígenas, desde que o produto da venda seja destinado exclusivamente à comunidade, assegurada a sua capacidade de autodeterminação sobre a sua disposição.",
        "Diante das peculiaridades culturais e de organização inerentes aos povos originários, para melhor proteção dos seus direitos, é obrigatório que a sua representação em juízo seja realizada por órgão governamental especialmente instituído para atuar na defesa de seus interesses, como ocorre no contexto brasileiro com a Fundação Nacional do Índio (Funai)."
      ],
      "answer": 1,
      "explanation": "No julgamento do RE 1.017.365 (Tema 1.031), o STF afastou a tese do marco temporal: a tradicionalidade da ocupação indígena não exige presença física em 5/10/1988 quando há renitente esbulho e conflito possessório persistente desde antes da CF. Os direitos originários sobre as terras tradicionalmente ocupadas são imprescritíveis e inalienáveis (art. 231 da CF).",
      "optionExplanations": [
        "Errada: a comunidade indígena tem legitimidade coletiva própria; não cabe substituição individual.",
        "Correta: renitente esbulho anterior à CF não inviabiliza o reconhecimento da tradicionalidade.",
        "Errada: terras indígenas são inalienáveis; não podem ser vendidas por conciliação.",
        "Errada: a representação judicial não é obrigatoriamente da Funai; as comunidades são partes legítimas (art. 232 da CF)."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-018",
      "subject": "Direitos Humanos",
      "topic": "Status dos tratados de direitos humanos anteriores à EC 45/2004",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 18) Após a edição da Emenda Constitucional nº 45/2004, com a inserção do § 3º no Art. 5º da Constituição Federal de 1988, muito se discutiu acerca do status normativo que deveria ser atribuído aos Tratados e Convenções Internacionais sobre Direitos Humanos já incorporados ao ordenamento jurídico brasileiro em data anterior ao advento da reforma constitucional referida. Acerca do tema, e de acordo com a atual jurisprudência do Supremo Tribunal Federal (STF), assinale a opção correta.",
      "options": [
        "Diante da impossibilidade de adoção do rito constitucionalmente exigido para a aprovação de emendas constitucionais, os Tratados e as Convenções Internacionais sobre Direitos Humanos incorporados ao ordenamento jurídico nacional antes da EC nº 45/2004 possuem status de lei ordinária.",
        "Diante da ausência de previsão constitucional expressa em relação à matéria, em razão dos compromissos assumidos pelo Estado brasileiro no plano internacional, os Tratados e as Convenções Internacionais sobre Direitos Humanos incorporados ao ordenamento jurídico nacional antes da EC nº 45/2004 possuem status de norma supraconstitucional.",
        "Em razão da cláusula aberta contida no Art. 5º, § 2º, da Constituição Federal de 1988, ao admitir expressamente a existência de outros direitos fundamentais para além daqueles expressamente elencados no texto constitucional, os Tratados e as Convenções Internacionais sobre Direitos Humanos incorporados ao ordenamento jurídico nacional antes da EC nº 45/2004 possuem status de norma constitucional.",
        "Em razão da necessidade de interpretação do texto constitiucional, notadamente as previsões insertas nos parágrafos do art. 5º da Constituição Federal de 1988, à luz do Art. 7º, § 7º, da Convenção Americana de Direitos Humanos (Pacto de São José da Costa Rica), os Tratados e as Convenções Internacionais sobre Direitos Humanos incorporados ao ordenamento jurídico nacional antes da edição da EC nº 45/2004 possuem status supralegal."
      ],
      "answer": 3,
      "explanation": "Segundo o STF (RE 466.343), os tratados internacionais de direitos humanos incorporados antes da EC 45/2004, sem o rito do art. 5º, § 3º, da CF, têm status supralegal: estão acima da lei ordinária e abaixo da Constituição. Só os aprovados pelo rito qualificado equivalem a emenda constitucional.",
      "optionExplanations": [
        "Errada: o STF não lhes atribui status de mera lei ordinária.",
        "Errada: não há status supraconstitucional para esses tratados.",
        "Errada: sem o rito do § 3º, não têm status constitucional.",
        "Correta: tratados anteriores à EC 45/2004 têm status supralegal."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-019",
      "subject": "Direito Eleitoral",
      "topic": "Domicílio eleitoral como condição de elegibilidade",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 19) Maria pretendia concorrer ao cargo eletivo de senadora. Embora tivesse nascido no Estado Alfa e passasse a maior parte do seu tempo nesse Estado, possuía propriedades nos Estados Beta e Gama, para onde se deslocava com regularidade em razão de sua atividade profissional, ali permanecendo por longos períodos. Para saber em qual desses Estados poderia concorrer ao cargo eletivo de senadora, Maria o(a) consultou como advogado(a). Sobre a hipótese apresentada, assinale a afirmativa correta.",
      "options": [
        "Maria somente pode concorrer no Estado em que tenha domicílio eleitoral, o qual deve ser estabelecido até seis meses antes da eleição.",
        "Na medida em que o domicílio eleitoral é uma condição de elegibilidade regida pelo princípio da unicidade, Maria deve defini-lo no momento do registro.",
        "Em razão do caráter nacional do cargo eletivo de senadora, Maria pode concorrer em qualquer dos Estados, ainda que não tenha domicílio eleitoral no Estado escolhido.",
        "Como o domicílio eleitoral não é uma ficção, sendo regido pela realidade, Maria somente pode concorrer no Estado Alfa, no qual passa a maior parte do tempo, ainda que tenha declinado domicílio diverso à Justiça Eleitoral."
      ],
      "answer": 0,
      "explanation": "O domicílio eleitoral na circunscrição é condição de elegibilidade (art. 14, § 3º, IV, da CF) e deve estar estabelecido pelo menos seis meses antes da eleição (art. 9º da Lei 9.504/1997). Maria só pode concorrer a senadora no Estado do seu domicílio eleitoral.",
      "optionExplanations": [
        "Correta: exige-se domicílio eleitoral estabelecido até seis meses antes da eleição.",
        "Errada: o domicílio eleitoral não se define apenas no momento do registro.",
        "Errada: mesmo cargo de âmbito estadual exige domicílio eleitoral na circunscrição.",
        "Errada: vale o domicílio eleitoral declarado e comprovado, não apenas onde passa mais tempo."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-020",
      "subject": "Direito Eleitoral",
      "topic": "Captação ilícita de recursos de campanha",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 20) Logo após a diplomação de Maria, candidata eleita para o cargo de Prefeita do Município Delta, Ana, candidata derrotada, procurou você, como advogado(a), com provas de que Maria recebera doação estimável em dinheiro, por meio da publicidade realizada, em seu benefício, pela organização da sociedade civil de interesse público Gama. Ana o(a) questionou em relação à juridicidade da conduta de Maria. Quanto à orientação a ser dada, assinale a afirmativa correta.",
      "options": [
        "Trata-se de captação ilícita de recursos, e a medida a ser ajuizada deve observar o procedimento da ação de investigação judicial eleitoral.",
        "Como não houve repasse de recursos financeiros, o fato de Maria ter sido beneficiada pela publicidade realizada por Gama não configura ilícito eleitoral.",
        "Ocorreu a preclusão de qualquer medida passível de ser adotada em relação à situação descrita, o que torna desinfluente a análise de sua licitude ou não.",
        "Como somente são admitidas doações expressas em moeda, a conduta é ilícita, o que acarreta a incidência da pena cominada, sendo possível a aplicação da sanção de multa a Gama e a Maria."
      ],
      "answer": 0,
      "explanation": "Doação estimável em dinheiro de pessoa jurídica — incluída organização da sociedade civil de interesse público — é vedada desde a reforma eleitoral de 2015 (art. 24 da Lei 9.504/1997, com a proibição confirmada pelo STF na ADI 4.650). Configura captação ilícita de recursos (art. 30-A da Lei das Eleições), apurada pelo procedimento da ação de investigação judicial eleitoral, mesmo após a diplomação.",
      "optionExplanations": [
        "Correta: é captação ilícita de recursos, apurada pelo rito da AIJE.",
        "Errada: doação estimável em dinheiro também é ilícito eleitoral.",
        "Errada: não há preclusão; a ação do art. 30-A pode ser proposta após a diplomação.",
        "Errada: doações estimáveis existem, mas as de pessoa jurídica são vedadas."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-021",
      "subject": "Direito Internacional",
      "topic": "Homologação de ato notarial estrangeiro e bens no Brasil",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 21) Um cidadão brasileiro, domiciliado na Espanha, faleceu deixando um testamento particular que dispõe sobre bens situados tanto no exterior quanto no Brasil. Após a sua morte, os herdeiros promoveram, de comum acordo, perante autoridade notarial estrangeira competente, procedimento consensual de confirmação do testamento particular e partilha do patrimônio, incluindo os bens localizados no Brasil. Posteriormente, requereram ao Superior Tribunal de Justiça (STJ) a homologação do ato notarial estrangeiro, alegando a inexistência de litígio entre os herdeiros e a plena validade do procedimento conforme a legislação do país de origem. Sobre o caso apresentado, à luz do sistema jurídico brasileiro, assinale a afirmativa correta.",
      "options": [
        "A homologação será possível apenas se o ato estrangeiro for convertido em decisão judicial no país de origem, pois somente decisões judiciais estrangeiras são passíveis de homologação pelo STJ.",
        "O ato notarial poderá ser homologado pelo STJ desde que todos os herdeiros sejam capazes e tenham manifestado consentimento expresso quanto à confirmação do testamento e à partilha dos bens, inclusive os situados no Brasil.",
        "A homologação deverá ser deferida parcialmente, produzindo efeitos automáticos sobre os bens situados no Brasil, em respeito ao princípio da autonomia da vontade dos herdeiros e ao reconhecimento internacional dos atos notariais.",
        "O ato notarial estrangeiro não poderá ser homologado na parte relativa aos bens situados no Brasil, pois a confirmação de testamento particular e a partilha desses bens se inserem na competência jurisdicional exclusiva da autoridade judiciária brasileira."
      ],
      "answer": 3,
      "explanation": "A confirmação de testamento particular e a partilha de bens situados no Brasil inserem-se na competência jurisdicional exclusiva da autoridade judiciária brasileira (art. 23, II e III, do CPC). Por isso, o ato notarial estrangeiro não pode ser homologado pelo STJ na parte relativa aos bens localizados no Brasil, ainda que consensual.",
      "optionExplanations": [
        "Errada: atos não judiciais estrangeiros podem ser homologados em tese; o óbice é a competência exclusiva.",
        "Errada: capacidade e consentimento dos herdeiros não afastam a competência exclusiva brasileira.",
        "Errada: não há efeitos automáticos sobre bens no Brasil por autonomia da vontade.",
        "Correta: bens situados no Brasil estão sob competência jurisdicional exclusiva brasileira."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-022",
      "subject": "Direito Internacional",
      "topic": "Lei aplicável ao regime de bens (LINDB)",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 22) François, cidadão francês, residente e domiciliado na Holanda, e Maria, cidadã brasileira, residente e domiciliada na França, são casados. Conheceram-se na Alemanha, onde concluíram o doutorado em Direito Internacional na Universidade de Frankfurt. Os nubentes eram domiciliados na Alemanha na ocasião do casamento e tiveram em Frankfurt o seu primeiro domicílio conjugal. Posteriormente, mudaram-se para países diferentes por razões profissionais. Após alguns meses, resolveram não dar continuidade ao casamento. Maria pretende ajuizar ação de divórcio no Brasil porque está prestes a retornar ao seu país de origem. Sobre a hipótese, assinale a opção que indica a lei que será aplicada ao regime de bens de acordo com a legislação brasileira, em especial a Lei de Introdução às Normas do Direito Brasileiro.",
      "options": [
        "Francesa.",
        "Brasileira.",
        "Alemã.",
        "Holandesa."
      ],
      "answer": 2,
      "explanation": "Pelo art. 7º, § 4º, da LINDB, o regime de bens, legal ou convencional, obedece à lei do país em que tiverem os nubentes domicílio e, se este for diverso, à lei do primeiro domicílio conjugal. Como ambos eram domiciliados na Alemanha e lá tiveram o primeiro domicílio conjugal, aplica-se a lei alemã.",
      "optionExplanations": [
        "Errada: a nacionalidade francesa de François não define o regime de bens.",
        "Errada: a lei brasileira não rege o regime de bens do casamento celebrado no exterior.",
        "Correta: domicílio comum e primeiro domicílio conjugal na Alemanha atraem a lei alemã.",
        "Errada: o domicílio atual de François na Holanda é irrelevante para o regime de bens."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-023",
      "subject": "Direito Financeiro",
      "topic": "Empréstimo a ente público para despesas de pessoal",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 23) O Município Alfa estava enfrentando dificuldades para pagar em dia a remuneração de seus servidores públicos municipais. Em razão disso, resolveu requerer à instituição financeira federal BNDES um empréstimo, a fim de pagar as remunerações em atraso. O Município ofereceu, em garantia do empréstimo, terrenos de sua propriedade, cujo valor de mercado inclusive suplantava o montante a ser emprestado. Diante desse cenário, assinale a afirmativa correta.",
      "options": [
        "É proibido ao BNDES realizar empréstimo para o pagamento de despesas com pessoal.",
        "Como houve oferta de garantia em valor superior ao do empréstimo, este deverá ser realizado pelo BNDES.",
        "É facultado ao BNDES realizar o empréstimo, mas apenas se reputar que as garantias oferecidas são de liquidez satisfatória.",
        "Somente uma instituição financeira controlada pelo Estado em que se localiza o Município Alfa poderia realizar tal empréstimo."
      ],
      "answer": 0,
      "explanation": "O art. 35 da Lei de Responsabilidade Fiscal (LC 101/2000) veda a realização de operação de crédito entre entes da Federação, inclusive por intermédio de instituição financeira controlada, e o § 1º equipara a operação proibida o empréstimo de instituição financeira estatal a ente federado para pagamento de despesas com pessoal. O BNDES, empresa pública federal, não pode emprestar ao Município para pagar remunerações atrasadas, ainda que haja garantia.",
      "optionExplanations": [
        "Correta: é proibido ao BNDES emprestar para pagamento de despesas com pessoal.",
        "Errada: garantia superior ao valor do empréstimo não autoriza a operação vedada.",
        "Errada: não há faculdade do BNDES; a vedação é expressa na LRF.",
        "Errada: instituição controlada pelo Estado também está alcançada pela vedação."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-024",
      "subject": "Direito Financeiro",
      "topic": "Conteúdo da LOA e investimentos plurianuais",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 24) Em determinado ano, na elaboração do projeto de Lei Orçamentária Anual (LOA) da União, o Poder Executivo resolveu inserir as previsões de despesas para os exercícios seguintes, com a especificação dos investimentos plurianuais e daqueles em andamento. Sobre esse projeto de LOA, à luz das regras constitucionais de elaboração das leis orçamentárias, assinale a afirmativa correta.",
      "options": [
        "Veiculou indevidamente investimentos plurianuais e aqueles em andamento, os quais somente poderiam constar do Plano Plurianual (PPA).",
        "Inseriu, equivocadamente, os investimentos plurianuais em seu conteúdo, pois deveriam estar previstos na Lei de Diretrizes Orçamentárias (LDO).",
        "Adequa-se às disposições constitucionais que permitem tais inserções dos investimentos plurianuais e daqueles em andamento.",
        "Poderia conter, apenas, os investimentos já em andamento, uma vez que os investimentos plurianuais somente poderiam constar do Plano Plurianual (PPA)."
      ],
      "answer": 2,
      "explanation": "O art. 165, § 5º, da CF admite que a Lei Orçamentária Anual compreenda o orçamento de investimento e as despesas dos exercícios seguintes, e o § 1º reserva ao PPA as diretrizes, objetivos e metas da Administração, incluídas as despesas de capital para programas de duração continuada. A previsão na LOA de investimentos plurianuais e em andamento, com especificação, é compatível com o texto constitucional, que veda apenas iniciar investimento cuja execução ultrapasse um exercício sem prévia inclusão no PPA ou lei autorizativa (art. 167, § 1º).",
      "optionExplanations": [
        "Errada: investimentos plurianuais podem ser especificados na LOA.",
        "Errada: não é a LDO o instrumento dessas previsões de investimento.",
        "Correta: a inserção na LOA é admitida pela Constituição.",
        "Errada: a LOA pode conter também os investimentos plurianuais, não só os em andamento."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-025",
      "subject": "Direito Tributário",
      "topic": "Nova contribuição de seguridade social: lei complementar e anterioridade",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 25) Com necessidade de ampliar os gastos na área da seguridade social, a União criou uma nova contribuição de seguridade social, por meio da Lei Ordinária nº XXX/2024, publicada em 1º de setembro de 2024, cuja cobrança se iniciou em 1º de novembro de 2024. Diante desse cenário, assinale a afirmativa correta.",
      "options": [
        "A Lei Ordinária nº XXX/2024 é inconstitucional por violar tanto a reserva de lei complementar como os princípios da anterioridade tributária anual e nonagesimal.",
        "Embora não viole o princípio da anterioridade tributária anual, a Lei Ordinária nº XXX/2024 é inconstitucional por violar tanto a reserva de lei complementar como o princípio da anterioridade tributária nonagesimal.",
        "Não há qualquer inconstitucionalidade na Lei Ordinária nº XXX/2024, uma vez que as novas contribuições de seguridade social são instituídas por meio de lei ordinária e constituem exceção aos princípios da anterioridade tributária anual e nonagesimal.",
        "As novas contribuições de seguridade social constituem exceção aos princípios da anterioridade tributária anual e nonagesimal, de modo que a única inconstitucionalidade formal presente na Lei Ordinária nº XXX/2024 é a de violar a reserva de lei complementar."
      ],
      "answer": 1,
      "explanation": "Contribuição de seguridade social nova, criada com base no art. 195, § 4º, da CF, exige lei complementar. Quanto à anterioridade, o art. 195, § 6º, impõe apenas a nonagesimal (90 dias), excepcionando a anual. Lei ordinária publicada em 1º/09/2024 e cobrada a partir de 1º/11/2024 viola a reserva de lei complementar e a anterioridade nonagesimal, mas não a anual.",
      "optionExplanations": [
        "Errada: não há violação da anterioridade anual, da qual a contribuição é exceção.",
        "Correta: viola a reserva de lei complementar e a anterioridade nonagesimal.",
        "Errada: há inconstitucionalidades formais, e a nonagesimal se aplica.",
        "Errada: a anterioridade nonagesimal também foi violada, não só a reserva de lei complementar."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-026",
      "subject": "Direito Tributário",
      "topic": "Prescrição intercorrente na execução fiscal",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 26) Mateus devia um valor elevado ao Fisco Federal, em dívidas de certo tributo federal devidamente lançadas e inscritas em Dívida Ativa da União ainda não prescritas, o que levou a Procuradoria da Fazenda Nacional (PFN), em fevereiro de 2020, a ajuizar execução fiscal contra ele. Mateus não foi localizado para ser citado nem foram encontrados bens sobre os quais poderia recair a penhora, tendo sido a PFN cientificada desses fatos, em abril de 2020. Assim, foi requerida e realizada a citação de Mateus por edital, ainda em abril de 2020. Em julho de 2025, sem que a situação se alterasse, o Magistrado, ouvida previamente a Fazenda Nacional, decretou a ocorrência da prescrição de tais créditos tributários. Diante desse cenário, assinale a afirmativa correta.",
      "options": [
        "Ocorreu a prescrição direta de tais créditos, pois foi alcançado o prazo prescricional quinquenal previsto no Código Tributário Nacional.",
        "A ausência de citação pessoal de Mateus impede o curso da prescrição, de modo que esta, nesse caso, não poderia ter se consumado.",
        "A prescrição intercorrente prevista no Código Tributário Nacional, ocorrida na pendência do processo de execução fiscal, fulminou tais créditos tributários.",
        "A prescrição intercorrente prevista na Lei de Execuções Fiscais ainda não havia sido atingida, pois não se computou na contagem geral do prazo o período de 1 ano de suspensão do curso da execução."
      ],
      "answer": 3,
      "explanation": "Na execução fiscal, não localizado o devedor ou bens penhoráveis, suspende-se o processo por 1 ano (art. 40 da Lei 6.830/1980); findo esse prazo sem manifestação, inicia-se a prescrição intercorrente de 5 anos. Citação por edital em abril/2020, sem bens, não faz correr de imediato o quinquênio: somado o ano de suspensão, em julho/2025 o prazo ainda não se completara.",
      "optionExplanations": [
        "Errada: não é prescrição direta do CTN, mas intercorrente da execução fiscal.",
        "Errada: a prescrição intercorrente pode correr mesmo sem citação pessoal, após a suspensão.",
        "Errada: a prescrição intercorrente é da Lei de Execuções Fiscais, e ainda não se consumara.",
        "Correta: falta computar o ano de suspensão do art. 40 da Lei 6.830/1980."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-027",
      "subject": "Direito Tributário",
      "topic": "IR sobre indenização por dano moral e ação anulatória",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 27) João da Silva recebeu vultosa importância da sociedade empresária em que trabalhava, a título de indenização por danos morais, por ter sido exposto meses antes, em público, diante de seus colegas, a uma situação vexatória. No momento do pagamento do valor da indenização, a sociedade empresária reteve na fonte o Imposto sobre a Renda que entendeu devido, recolhendo-o em DARF no mesmo ato. João, inconformado com a retenção, impugnou administrativamente a cobrança, mas a decisão de primeira instância administrativa denegou a restituição do imposto. João então consultou você, como advogado(a), pretendendo reaver o imposto que entende ser indevido. Diante desse cenário, assinale a afirmativa correta.",
      "options": [
        "Foi correta a retenção do Imposto de Renda sobre aquela verba indenizatória, por se tratar de fato ocorrido em relação de emprego, equiparando-a a verba salarial.",
        "Caso queira promover ação anulatória contra a decisão administrativa que denegou a restituição do Imposto sobre a Renda, João terá um prazo máximo de dois anos para fazê-lo.",
        "João somente poderá requerer judicialmente a restituição do valor de Imposto sobre a Renda retido indevidamente, por ter natureza indenizatória, após esgotar a via administrativa tributária em todas as instâncias.",
        "Tendo sido negado em primeira instância administrativa o seu pedido de restituição do Imposto sobre a Renda que entende indevidamente retido, João somente poderá recorrer à segunda instância administrativa após realizar depósito prévio."
      ],
      "answer": 1,
      "explanation": "Indenização por dano moral não é acréscimo patrimonial e não sofre Imposto de Renda (Súmula 498 do STJ). Negada a restituição na via administrativa, João pode ajuizar ação anulatória da decisão administrativa no prazo de 2 anos (art. 169 do CTN), sem precisar esgotar as instâncias administrativas nem fazer depósito prévio para recorrer.",
      "optionExplanations": [
        "Errada: indenização por dano moral não é verba salarial nem fato gerador do IR.",
        "Correta: a ação anulatória tem prazo de dois anos (art. 169 do CTN).",
        "Errada: não é preciso esgotar a via administrativa para ir ao Judiciário.",
        "Errada: recurso administrativo não exige depósito prévio (Súmula Vinculante 21)."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-028",
      "subject": "Direito Tributário",
      "topic": "Cide-Combustíveis e alteração de alíquota por decreto",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 28) A lei federal que instituiu a Contribuição de Intervenção no Domínio Econômico incidente sobre a importação e a comercialização de petróleo e seus derivados (Cide Combustíveis) fixou a alíquota do álcool etílico combustível em R$ 37,20/m³ para a comercialização no mercado interno. Contudo, o governo federal, querendo estimular o uso do álcool etílico combustível, pelo Decreto do Presidente da República nº XXX, de 1º de agosto de 2024, reduziu esta alíquota para R$ 20,50/m³. Mudada a política governamental sobre a matéria, pelo Decreto nº YYY, datado de 1º de fevereiro de 2025, tal alíquota foi restabelecida em R$ 37,20/m³, com efeitos a serem produzidos a partir de 3 de junho de 2025. Diante desse cenário, assinale a afirmativa correta.",
      "options": [
        "A produção de efeitos do Decreto nº YYY a partir de 3 de junho de 2025 viola o princípio da anterioridade tributária anual.",
        "A redução da alíquota para R$ 20,50/m³ por decreto é inconstitucional, ainda que seja mais benéfica ao sujeito passivo tributário.",
        "A redução da alíquota para R$ 20,50/m³ e seu restabelecimento para R$ 37,20/m³ podem ser feitas por decreto.",
        "O restabelecimento de tal alíquota da Cide Combustíveis para o patamar de R$ 37,20/m³ por decreto viola o princípio da legalidade tributária."
      ],
      "answer": 2,
      "explanation": "O art. 177, § 4º, I, b, da CF autoriza reduzir e restabelecer, por ato do Poder Executivo, as alíquotas da Cide-Combustíveis, sem incidência da anterioridade anual e com observância da nonagesimal. Redução em agosto/2024 e restabelecimento em fevereiro/2025, com efeitos a partir de junho/2025 (mais de 90 dias), são constitucionais.",
      "optionExplanations": [
        "Errada: a Cide-Combustíveis é exceção à anterioridade anual.",
        "Errada: a redução por decreto é expressamente autorizada pela CF.",
        "Correta: redução e restabelecimento da alíquota podem ser feitos por decreto.",
        "Errada: não há violação da legalidade, pois a CF autoriza o decreto."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-029",
      "subject": "Direito Tributário",
      "topic": "Taxa de polícia e prazo de pagamento por decreto",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 29) O Município Alfa, por lei ordinária municipal, criou a Taxa de Fiscalização de Cemitérios, relativa ao custeio das atividades de fiscalização das instalações e atividades das concessionárias de cemitérios em território municipal, tendo tais concessionárias como contribuintes. A lei criadora estabeleceu que a data de pagamento dessa taxa seria fixada em decreto do Prefeito Municipal. O Decreto Municipal XX/2023 fixou a data de pagamento em 15 dias após o recebimento da notificação para pagamento. Diante desse cenário, assinale a afirmativa correta.",
      "options": [
        "Somente lei municipal, e não mero decreto, poderia fixar o prazo de pagamento da referida taxa.",
        "O Decreto Municipal XX/2023 não poderia fixar a data de pagamento dessa taxa em 15 dias, por contrariar o prazo de 30 dias previsto no Código Tributário Nacional (CTN).",
        "Como a fiscalização de cemitérios configura uma taxa de polícia, e não uma taxa de serviço público específico e divisível, tal taxa não poderia ser instituída pelo Município Alfa.",
        "Ainda que não houvesse previsão na lei instituidora do tributo de que seria um decreto a fixar a data de pagamento dessa taxa, o Decreto Municipal XX/2023 seria ato normativo apto a fazê-lo."
      ],
      "answer": 3,
      "explanation": "A fiscalização de cemitérios é exercício do poder de polícia, fato gerador legítimo de taxa (art. 145, II, da CF e art. 77 do CTN), instituível pelo Município. O prazo de pagamento não é elemento essencial do tributo reservado à lei (art. 97 do CTN), podendo ser fixado por decreto, mesmo sem previsão expressa na lei instituidora.",
      "optionExplanations": [
        "Errada: prazo de pagamento pode ser fixado por decreto, não exige lei.",
        "Errada: o CTN não impõe prazo geral de 30 dias para pagamento de taxa.",
        "Errada: taxa de polícia pode, sim, ser instituída pelo Município.",
        "Correta: decreto é ato apto a fixar a data de pagamento da taxa."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-030",
      "subject": "Direito Administrativo",
      "topic": "Recurso na licitação e fase única de apreciação",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 30) A sociedade empresária Begônia deseja participar de um procedimento licitatório, na modalidade concorrência, para a contratação de uma obra, que adotará a sequência adotada como regra na Lei nº 14.133/2021, mas está com receio de ser prejudicada no julgamento das propostas, que antecede à fase de habilitação. Em razão disso, a sociedade empresária consultou você, como advogado(a), a fim de esclarecer a possibilidade de apresentar um recurso administrativo, o momento correto para fazê-lo e os efeitos dele decorrentes, caso tal receio venha a ser concretizado. Sobre essa situação hipotética, assinale a opção que indica, corretamente, o esclarecimento que você prestou.",
      "options": [
        "Não há a possibilidade de se apresentar um recurso administrativo contra o julgamento das propostas, diante da vedação expressa na aludida norma.",
        "Apenas depois da habilitação é que caberá a apresentação de um recurso administrativo contra o julgamento das propostas, de modo que é necessário aguardar o prosseguimento do certame para a manifestação da intenção de recorrer no momento oportuno.",
        "O pedido de reconsideração em relação ao julgamento das propostas deve ser prontamente apresentado ao fim da respectiva fase e possui efeito suspensivo, de modo que a licitação só seguirá para a fase de habilitação após a apreciação das irresignações apresentadas.",
        "A intenção de recorrer do julgamento das propostas deve ser imediatamente manifestada, mas o prazo para a apresentação das razões recursais será iniciado na data da intimação ou da lavratura da ata de habilitação ou inabilitação, pois sua apreciação dar-se-á em fase única."
      ],
      "answer": 3,
      "explanation": "Na Lei 14.133/2021, a intenção de recorrer deve ser manifestada imediatamente após o ato, mas, quanto ao julgamento das propostas e à habilitação, o prazo para as razões recursais só se inicia na intimação ou lavratura da ata de habilitação ou inabilitação, com apreciação em fase única (art. 165, § 1º, I e II).",
      "optionExplanations": [
        "Errada: cabe recurso contra o julgamento das propostas.",
        "Errada: a intenção de recorrer deve ser manifestada de imediato, não após a habilitação.",
        "Errada: não há pedido de reconsideração com efeito suspensivo nessa fase.",
        "Correta: intenção imediata e razões após a ata de habilitação, em fase única."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-031",
      "subject": "Direito Administrativo",
      "topic": "Desapropriação: foro e limites da contestação",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 31) O Estado Alfa, cuja capital é o Município Beta, mediante decreto do Governador, em observância às formalidades legais, declarou de utilidade pública uma grande área localizada no Município Sigma, sede de Comarca, a qual abarca o imóvel pertencente ao particular João. Em razão do grande apego emocional com a localidade, onde vive há 25 anos, João recusou todas as propostas oferecidas pelo Poder Público e tentou impedir que as autoridades administrativas estaduais ingressassem no terreno do seu imóvel para a realização de levantamentos. Por isso, o Estado Alfa pretende ingressar, em juízo, com uma ação visando à desapropriação do bem. Preocupado, João contratou você, como advogado(a), para defendê-lo na futura demanda judicial. Nesse cenário, considerando as disposições do Decreto-Lei nº 3.365/1941, que versa sobre as desapropriações por utilidade pública, assinale a afirmativa correta.",
      "options": [
        "A ação judicial deverá ser proposta pelo expropriante no foro da situação do bem imóvel, ou seja, na Comarca do Município Sigma.",
        "As autoridades administrativas do Estado Alfa poderão ingressar nas áreas compreendidas pela declaração de utilidade pública após a autorização judicial específica, ouvido o expropriado João.",
        "O Estado Alfa poderá se imitir provisoriamente na posse do imóvel de João, desde que, declarada a situação de urgência, deposite, em juízo, o valor que o expropriado João entender justo a título de indenização.",
        "Incumbirá ao expropriado João, em sede de contestação, expor todas as razões de fato e de direito com que impugna o pedido do expropriante, especificando as provas que pretende produzir para demonstrar que inexiste utilidade pública na desapropriação almejada pelo Estado Alfa."
      ],
      "answer": 0,
      "explanation": "Pelo Decreto-Lei 3.365/1941, a ação de desapropriação é proposta no foro da situação do bem (art. 11). A contestação só pode versar sobre vício do processo judicial ou impugnação do preço (art. 20), não sobre a utilidade pública declarada; as autoridades podem penetrar nos prédios compreendidos na declaração para levantamentos (art. 7º), e a imissão provisória exige depósito do valor arbitrado judicialmente, não o pretendido pelo expropriado.",
      "optionExplanations": [
        "Correta: o foro é o da situação do imóvel, na Comarca de Sigma.",
        "Errada: a entrada para levantamentos não depende de autorização judicial específica.",
        "Errada: o depósito é do valor arbitrado pelo juiz, não o que o expropriado entender justo.",
        "Errada: a contestação não discute a existência de utilidade pública (art. 20)."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-032",
      "subject": "Direito Administrativo",
      "topic": "Reuniões deliberativas das agências reguladoras",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 32) A sociedade empresária Alfa tomou conhecimento de que o Conselho Diretor da Agência Reguladora Beta realizou reunião deliberativa, na semana anterior, tendo por objeto discussões sobre documentos classificados como sigilosos, bem como sobre matérias de natureza administrativa. Considerando que a data da referida reunião não foi previamente divulgada no sítio da agência reguladora na internet, tampouco foi gravada em meio eletrônico, os sócios da entidade privada procuraram você para, na qualidade de advogado (a), prestar a devida consultoria jurídica. Nesse cenário, à luz da Lei no 13.848/2019, que dispõe sobre a gestão, a organização, o processo decisório e o controle social das agências reguladoras, assinale a opção que apresenta, corretamente, a orientação jurídica prestada.",
      "options": [
        "A reunião deliberativa do Conselho Diretor da Agência Reguladora Beta deverá ser anulada, na medida em que não houve a sua gravação em meio eletrônico.",
        "Inexiste irregularidade na reunião deliberativa do Conselho Diretor da Agência Reguladora Beta, já que foram discutidos documentos classificados como sigilosos, bem como matérias de natureza administrativa.",
        "Muito embora a gravação, em meio eletrônico, da reunião deliberativa do Conselho Diretor da Agência Reguladora Beta não fosse obrigatória, era necessário a prévia divulgação da sua data no sítio da referida autarquia na internet.",
        "Para que a reunião deliberativa do Conselho Diretor da Agência Reguladora Beta seja anulada, a sociedade empresária Alfa deverá demonstrar prejuízo em razão da ausência de divulgação prévia desta no sítio da referida autarquia na internet."
      ],
      "answer": 1,
      "explanation": "A Lei 13.848/2019 exige publicidade das reuniões deliberativas do Conselho Diretor das agências reguladoras, com divulgação prévia e gravação em meio eletrônico, mas excepciona as matérias de natureza administrativa e os documentos sigilosos (art. 8º). Discutidos apenas documentos sigilosos e matérias administrativas, não há irregularidade na falta de divulgação prévia e de gravação.",
      "optionExplanations": [
        "Errada: a gravação não é obrigatória para matérias sigilosas e administrativas.",
        "Correta: documentos sigilosos e matérias administrativas excepcionam a publicidade.",
        "Errada: também a divulgação prévia é excepcionada nessas matérias.",
        "Errada: não havendo irregularidade, não se discute anulação por prejuízo."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-033",
      "subject": "Direito Administrativo",
      "topic": "Recurso na ação de improbidade administrativa",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 33) O Ministério Público ingressou, em Juízo, com ação de improbidade administrativa em face de João, agente público no Município Alfa, sob o fundamento de que ele teria, em outubro de 2025, frustrado, em ofensa à imparcialidade, o caráter concorrencial de procedimento licitatório. Citado, o servidor público ofereceu contestação, por meio da sua atuação, na qualidade de advogado(a). Contudo, as preliminares suscitadas pelo réu, na contestação, foram rejeitadas. Em assim sendo, João procurou você, na condição de advogado(a), para tomar conhecimento das próximas etapas procedimentais. Nesse cenário, considerando as disposições da Lei nº 8.429/1992 (Lei de Improbidade Administrativa), assinale a afirmativa correta.",
      "options": [
        "A apelação é o recurso cabível para questionar a decisão judicial que rejeitou as questões preliminares suscitadas na contestação.",
        "A defesa de João poderá interpor agravo de instrumento em detrimento da decisão judicial que rejeitou as questões preliminares suscitadas em sede de contestação.",
        "Muito embora não seja cabível recurso em face da decisão judicial que rejeitou as questões preliminares suscitadas por João na contestação, nada impede que a defesa formule pedido de reconsideração.",
        "Por não ter ingressado no mérito da relação processual, a decisão judicial que rejeitou as questões preliminares suscitadas na contestação não é passível de impugnação via recurso ou pedido de reconsideração."
      ],
      "answer": 1,
      "explanation": "O art. 17, § 21, da Lei 8.429/1992 (incluído pela Lei 14.230/2021) prevê agravo de instrumento contra a decisão que rejeita as questões preliminares suscitadas pelo réu na contestação da ação de improbidade administrativa.",
      "optionExplanations": [
        "Errada: apelação cabe da sentença, não dessa decisão interlocutória.",
        "Correta: cabe agravo de instrumento (art. 17, § 21, da Lei 8.429/1992).",
        "Errada: há recurso expressamente previsto, não só pedido de reconsideração.",
        "Errada: a decisão é impugnável por agravo de instrumento."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-034",
      "subject": "Direito Administrativo",
      "topic": "Delegação de competência e decisão de recursos",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 34) As autoridades competentes de determinado órgão federal, diante do grande acúmulo de trabalho, fizeram editar um ato formal delegando parcela de sua competência para outro órgão que a ele não é hierarquicamente subordinado, mediante a especificação das matérias e dos poderes transferidos, os limites da atuação do delegado, a duração e os objetivos da delegação e o recurso cabível. Ao tomar conhecimento de tal fato, Gyslaine ficou muito preocupada quanto à possibilidade de o órgão delegado vir a decidir determinado recurso administrativo que estava tramitando perante o órgão delegante, razão pela qual buscou a sua assessoria jurídica a fim de esclarecer as peculiaridades e os limites da delegação de competência, à luz do disposto na Lei nº 9.784/1999. Assinale a opção que apresenta a informação correta que você, na qualidade de advogado(a), prestou.",
      "options": [
        "A competência relativa à decisão de recursos administrativos não pode ser objeto de delegação.",
        "O ato de delegação é irrevogável, razão pela qual o desfazimento da delegação deve ser objeto de avocação.",
        "A competência, inexistindo impedimento legal, apenas poderia ser delegada para o órgão hierarquicamente subordinado.",
        "As decisões adotadas por delegação devem mencionar explicitamente essa qualidade e considerar-se-ão editadas pela autoridade delegante, que detém a competência originária."
      ],
      "answer": 0,
      "explanation": "A Lei 9.784/1999 permite delegar competência a órgão hierarquicamente subordinado ou não, salvo impedimento legal (art. 12), mas o art. 13, II, veda delegar a decisão de recursos administrativos. A delegação é revogável a qualquer tempo (art. 14, § 2º).",
      "optionExplanations": [
        "Correta: decidir recurso administrativo não pode ser objeto de delegação.",
        "Errada: o ato de delegação é revogável pela autoridade delegante.",
        "Errada: a delegação pode ser a órgão não subordinado hierarquicamente.",
        "Errada: as decisões por delegação consideram-se editadas pela autoridade delegada (art. 14, § 3º)."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-035",
      "subject": "Direito Ambiental",
      "topic": "Cobrança pelo uso da água e usuário-pagador",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 35) A sociedade empresária Alfa está em processo de licenciamento ambiental de atividade de tingimento de tecidos e fabricação de roupas, e pretende obter outorga pelo Poder Público do direito do uso de recursos hídricos, consistente em extração de água de aquífero subterrâneo existente no local, como insumo do processo produtivo. Nesse contexto, o empreendedor tomou conhecimento de que será cobrado um valor pelo recurso natural consumido. Inconformado com a cobrança, pois ainda terá grande gasto financeiro com as obras para a extração de água do aquífero, a sociedade empresária procurou a advogada Marcela, especialista em Direito Ambiental, para esclarecer as dúvidas dele acerca da viabilidade de tal exigência. Sobre a cobrança pelo uso da água, à luz dos princípios do Direito Ambiental, assinale a opção que apresenta, corretamente, o esclarecimento dado por Marcela.",
      "options": [
        "O empreendedor não deve pagar pelo uso da água, exceto se houver efetivo dano ambiental, com base no princípio de direito ambiental da prevenção.",
        "A cobrança antecipada por danos ambientais a serem causados por poluidores é pertinente, com base no princípio de direito ambiental do desenvolvimento sustentável.",
        "O empreendedor deve pagar uma contribuição financeira à coletividade, que sofre as consequências do uso privado da água, com base no princípio de direito ambiental do usuário-pagador.",
        "A cobrança pelo uso da água não é pertinente, salvo se houver efetivo dano ambiental com a necessária prova pericial que demonstre o nexo causal, com base no princípio de direito ambiental da precaução."
      ],
      "answer": 2,
      "explanation": "A cobrança pelo uso de recursos hídricos, prevista na Lei 9.433/1997, concretiza o princípio do usuário-pagador: quem usa privativamente um bem de uso comum do povo paga uma contraparticipação à coletividade, independentemente de dano ambiental. Não se confunde com o poluidor-pagador, ligado à reparação de danos.",
      "optionExplanations": [
        "Errada: o pagamento não depende de dano ambiental efetivo.",
        "Errada: não é cobrança antecipada por danos, mas pelo uso do recurso.",
        "Correta: fundamenta-se no princípio do usuário-pagador.",
        "Errada: a cobrança é pertinente sem prova de dano ou nexo causal."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-036",
      "subject": "Direito Ambiental",
      "topic": "Área de Proteção Ambiental e propriedade privada",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 36) O Prefeito do Município Ômega, após os trâmites pertinentes, fez editar um decreto que delimitou uma Área de Proteção Ambiental (APA), unidade de conservação de uso sustentável, em decorrência de sua grande extensão e do grau de ocupação humana, diante de atributos abióticos, bióticos, estéticos ou culturais especialmente importantes para a qualidade de vida e o bem-estar das populações humanas. Dessa maneira busca proteger a diversidade biológica, disciplinar o processo de ocupação e assegurar a sustentabilidade do uso dos recursos naturais. A propriedade privada de Adélia Figueiredo está situada dentro da mencionada unidade de conservação. Preocupada, ela procura você, como advogado, para receber orientação sobre a validade do mencionado decreto e a extensão de seus efeitos, à luz do disposto na Lei nº 9.985/2000. Acerca dessa situação hipotética, assinale a afirmativa correta.",
      "options": [
        "As condições para a pesquisa e a visitação do público, observadas as exigências e restrições legais, devem ser estabelecidas por Adélia.",
        "O Prefeito não poderia ter editado um decreto para a finalidade descrita, pois a Unidade de Conservação Ambiental só pode ser criada por lei.",
        "A propriedade de Adélia deve ser desapropriada de acordo com o que dispõe a lei, porque está localizada em uma Unidade de Conservação de domínio público.",
        "A Unidade de Conservação pertence, na realidade, ao grupo das unidades de proteção integral, o que permite o uso dos recursos naturais pelos proprietários privados."
      ],
      "answer": 0,
      "explanation": "A APA é unidade de conservação de uso sustentável (art. 15 da Lei 9.985/2000), constituída por terras públicas ou privadas e criada por ato do Poder Público, inclusive decreto. Na propriedade privada inserida na APA, cabe ao proprietário estabelecer as condições para pesquisa e visitação do público, observadas as exigências e restrições legais (art. 15, § 4º).",
      "optionExplanations": [
        "Correta: o proprietário estabelece as condições de pesquisa e visitação na sua área.",
        "Errada: unidade de conservação pode ser criada por decreto do Poder Público.",
        "Errada: a APA admite propriedade privada; não impõe desapropriação.",
        "Errada: a APA é de uso sustentável, não de proteção integral."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-037",
      "subject": "Direito Civil",
      "topic": "Emancipação pelo casamento",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 37) Joaquim Cardoso e Celina de Holanda são pais das gêmeas Clarice e Maria, que têm 17 anos de idade. No ano passado, Clarice, com a devida autorização dos pais, casou-se com Ariano. Maria, no mês de março deste ano, iniciou o curso de Medicina em uma universidade federal. O casal procurou você, como advogado(a) especializado(a) em Direito Civil, para ser orientado sobre a situação jurídica das filhas. A respeito da capacidade civil das filhas de Joaquim e Celina, assinale a afirmativa correta.",
      "options": [
        "Como Clarice é casada, ela é civilmente capaz.",
        "Maria do Carmo, pela matrícula no ensino superior, é civilmente capaz.",
        "Todas as filhas são relativamente incapazes, pois são maiores de 16 e menores de 18 anos.",
        "Todas as filhas são absolutamente incapazes, pois são menores de 18 anos, sujeitando-se à autoridade parental."
      ],
      "answer": 0,
      "explanation": "A incapacidade dos menores cessa, entre outras hipóteses, pelo casamento (art. 5º, parágrafo único, II, do CC), que emancipa Clarice, de 17 anos. A matrícula em curso superior não emancipa Maria, que permanece relativamente incapaz (art. 4º, I, do CC).",
      "optionExplanations": [
        "Correta: o casamento emancipa Clarice, tornando-a civilmente capaz.",
        "Errada: matrícula no ensino superior não gera emancipação.",
        "Errada: Clarice, casada, já não é relativamente incapaz.",
        "Errada: aos 17 anos, a incapacidade seria relativa, não absoluta."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-038",
      "subject": "Direito Civil",
      "topic": "Separação obrigatória de bens",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 38) Joaquim, de 71 anos de idade, é viúvo de Marta há cerca de quatro anos, e não finalizou a partilha de bens deixados por sua falecida esposa, porque há um litígio entre o filho comum do ex-casal e a filha do primeiro casamento de Marta. Na semana passada, Joaquim procurou você, como advogado(a), para ser orientado juridicamente acerca da união que pretende estabelecer com Joana, tendo em vista que a partilha anterior não será realizada antes do novo matrimônio. A respeito do regime de bens que deveria adotar na nova união, assinale a opção que apresenta, corretamente, a sua orientação.",
      "options": [
        "Separação convencional de bens, ante a idade de Joaquim.",
        "Qualquer regime de bens, por força da autonomia que é assegurada a Joaquim.",
        "Comunhão parcial de bens, de forma a resguardar os bens ainda não partilhados.",
        "Separação obrigatória de bens, para evitar a confusão patrimonial entre os vínculos conjugais."
      ],
      "answer": 3,
      "explanation": "É obrigatório o regime da separação de bens no casamento de pessoa maior de 70 anos e de quem o contrair com inobservância das causas suspensivas, como o viúvo com filho do cônjuge falecido enquanto não fizer inventário e partilha (arts. 1.641, I e II, e 1.523, I, do CC). Joaquim, com 71 anos e partilha pendente, está sujeito à separação obrigatória.",
      "optionExplanations": [
        "Errada: não é separação convencional, mas obrigatória por lei.",
        "Errada: a autonomia é afastada nas hipóteses do art. 1.641 do CC.",
        "Errada: comunhão parcial não é o regime imposto ao caso.",
        "Correta: incide a separação obrigatória de bens."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-039",
      "subject": "Direito Civil",
      "topic": "Legitimidade do Ministério Público para exclusão por indignidade",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 39) Após uma intensa discussão motivada por questões financeiras, Lucas desferiu golpes fatais em seus pais, resultando na morte de ambos, que deixaram uma herança significativa. Mateus, seu irmão mais novo, ainda menor de idade, está sob a tutela de seu tio Ricardo, que se recusa a promover a exclusão de Lucas da sucessão por indignidade. Considerando que Mateus, por ser menor, não tem capacidade legal para agir diretamente, surgem dúvidas sobre quem tem legitimidade para requerer judicialmente a exclusão de Lucas da herança e quais são os procedimentos adequados para isso. Diante da situação hipotética narrada e com base na legislação vigente, assinale a afirmativa correta.",
      "options": [
        "Apenas Mateus, ao atingir a maioridade, terá o direito de pedir judicialmente a exclusão de Lucas da sucessão, pois ele é o herdeiro direto prejudicado.",
        "O Ministério Público tem legitimidade para requerer a exclusão de Lucas por indignidade, protegendo os direitos de Mateus, menor e incapaz de agir por conta própria.",
        "Apenas Ricardo, na qualidade de tutor de Mateus, pode requerer judicialmente a exclusão de Lucas da sucessão, e a recusa de Ricardo impede que qualquer outra pessoa o faça.",
        "Lucas só poderá ser excluído da sucessão se Ricardo, na qualidade de tutor, concordar, independentemente da legitimidade de outro herdeiro ou do Ministério Público para a propositura da ação."
      ],
      "answer": 1,
      "explanation": "Quem atentou contra a vida dos pais é indigno de suceder (art. 1.814, I, do CC). A exclusão é declarada por sentença em ação própria, e o art. 1.815, parágrafo único, do CC (Lei 14.661/2023) confere legitimidade ao Ministério Público para demandá-la, protegendo inclusive o herdeiro menor Mateus.",
      "optionExplanations": [
        "Errada: não é preciso aguardar a maioridade de Mateus.",
        "Correta: o Ministério Público tem legitimidade para pedir a exclusão por indignidade.",
        "Errada: a recusa do tutor não impede a ação do Ministério Público.",
        "Errada: a exclusão não depende da concordância de Ricardo."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-040",
      "subject": "Direito Civil",
      "topic": "Forma da compra e venda de imóvel e conversão",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 40) Lorena resolveu alienar um imóvel avaliado em R$ 2.000.000,00 para Marta. Para tanto, elas elaboraram uma minuta de contrato de compra e venda, especificando as partes, o bem, o preço e a forma de pagamento. Considerando a urgência da vendedora, que iria se mudar para o exterior, essa minuta foi impressa na casa de Marta e assinada pelas partes e pelas testemunhas Natália e Oscar. Sobre a situação hipotética narrada, assinale a afirmativa correta.",
      "options": [
        "O contrato de compra e venda é válido, uma vez que, na presença de duas testemunhas, o instrumento particular poderia ser utilizado.",
        "O contrato de compra e venda é nulo, por desobediência de sua forma, mas poderá ser convertido em promessa de compra e venda.",
        "O contrato de compra e venda é anulável, por vício de sua forma, decaindo as partes do direito de promover a anulação no prazo de dois anos de sua celebração.",
        "O contrato de compra e venda é anulável por vício de forma. A lei permite, entretanto, a sua convalidação caso haja o reconhecimento das firmas de todos os envolvidos no Ofício de Notas."
      ],
      "answer": 1,
      "explanation": "A compra e venda de imóvel de valor superior a 30 salários mínimos exige escritura pública (art. 108 do CC). Celebrada por instrumento particular, é nula por vício de forma (art. 166, IV, do CC), mas pode ser convertida em promessa de compra e venda, se presentes os requisitos de validade desta (art. 170 do CC).",
      "optionExplanations": [
        "Errada: testemunhas não suprem a escritura pública exigida.",
        "Correta: nula por vício de forma, pode ser convertida em promessa de compra e venda.",
        "Errada: o vício de forma gera nulidade, não anulabilidade com decadência de dois anos.",
        "Errada: reconhecimento de firmas não convalida a falta de escritura pública."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-041",
      "subject": "Direito Civil",
      "topic": "Preempção sem cláusula registrada",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 41) Eduardo vendeu um imóvel urbano a Clara, estipulando em contrato particular que, caso futuramente ela decidisse vendê-lo, Clara deveria notificá-lo previamente, conferindo-lhe o direito de adquirir o bem nas mesmas condições ofertadas a terceiros. Passados doze meses da compra, Clara recebeu proposta de venda pelo mesmo valor pago e, sem notificar Eduardo, vendeu o imóvel para Flávio. Eduardo, ao saber do negócio já concluído, procurou Flávio para discutir o direito de preferência, mas este afirmou não ter sido informado sobre qualquer cláusula contratual anterior. Eduardo ajuizou ação para haver o imóvel para si, mediante o pagamento do mesmo valor da proposta aceita por Clara. Com base nas disposições legais sobre o direito de preempção, assinale a afirmativa correta.",
      "options": [
        "Eduardo não pode exigir o imóvel para si, mas poderá pleitear perdas e danos contra Clara, caso comprove que foi privado de exercer seu direito de preferência.",
        "Eduardo poderá reaver o imóvel se provar que notificou Flávio, por escrito, antes da conclusão do negócio, mesmo que Clara tenha omitido a existência da preferência.",
        "Eduardo perdeu o direito à preempção, pois este não pode ser exercido se o novo comprador não tinha ciência da cláusula de preferência existente no contrato anterior.",
        "Eduardo pode exigir o imóvel para si, mediante depósito do valor ajustado com o terceiro, desde que o faça no prazo de até 180 dias da alienação, conforme admite o Código Civil."
      ],
      "answer": 0,
      "explanation": "Na preempção convencional (arts. 513 a 520 do CC), o direito de preferência só é oponível ao terceiro adquirente se a cláusula constar do registro imobiliário ou se o terceiro dela tiver ciência. Sem registro e sem ciência de Flávio, Eduardo não pode haver o imóvel para si, restando-lhe pleitear perdas e danos contra Clara, que descumpriu a obrigação de notificá-lo.",
      "optionExplanations": [
        "Correta: sem registro nem ciência do terceiro, restam perdas e danos contra Clara.",
        "Errada: notificação posterior de Eduardo a Flávio não cria a preferência contra ele.",
        "Errada: Eduardo não perdeu o direito contra Clara; só não pode exercê-lo contra Flávio.",
        "Errada: o prazo de 180 dias não supre a falta de registro ou de ciência do terceiro."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-042",
      "subject": "Direito Civil",
      "topic": "Extinção do mandato pela interdição",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 42) Sara, em 24 de outubro de 2023, outorgou a Vítor, seu filho, uma procuração por instrumento público para vender seu imóvel até 24 de outubro de 2026. No momento da outorga, Sara gozava de boa saúde mental. A partir de 2024, Sara passou a sofrer um acelerado processo de demência, vindo a perder as suas habilidades cognitivas básicas no início de 2025. Sara foi interditada e Roberto, seu marido, tornou-se o seu curador. Em 24 de setembro de 2025, Raul se interessou em comprar o imóvel de Sara, e Vítor se apresentou como procurador da mãe. Na qualidade de advogado de Raul, assinale a opção que apresenta a sua orientação jurídica para o caso.",
      "options": [
        "Não recomendaria a aquisição do imóvel, figurando Vítor como representante de Sara, pois há possíveis interesses conflitantes entre eles.",
        "Não recomendaria a aquisição do imóvel, figurando Vítor como representante de Sara, pois, diante da interdição, o contrato de mandato é extinto.",
        "Recomendaria a aquisição do imóvel, figurando Vítor como representante de Sara, pois, apesar da incapacidade superveniente, o contrato de mandato é eficaz até o término do prazo, quando este for determinado.",
        "Recomendaria a aquisição do imóvel, figurando Vítor como representante de Sara, pois, tendo a procuração sido outorgada por instrumento público, e estando Sara com boa saúde mental no momento da outorga, o mandato é válido e eficaz."
      ],
      "answer": 1,
      "explanation": "O mandato se extingue pela interdição de uma das partes (art. 682, II, do CC). Interditada Sara, ainda que a procuração pública tivesse prazo até 2026 e fosse válida na outorga, Vítor já não pode vender o imóvel como seu representante; a alienação dependeria do curador, com autorização judicial.",
      "optionExplanations": [
        "Errada: o problema não é conflito de interesses, mas a extinção do mandato.",
        "Correta: a interdição extingue o contrato de mandato.",
        "Errada: prazo determinado não mantém o mandato após a interdição.",
        "Errada: instrumento público e saúde mental na outorga não preservam o mandato extinto."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-043",
      "subject": "Estatuto da Criança e do Adolescente",
      "topic": "Internação de adolescente e ato infracional sem violência",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 43) Enzo, de 16 anos de idade, ingressou em um grande supermercado e subtraiu diversas peças de picanha, que totalizaram mais de R$ 2.000,00 (dois mil reais). Um segurança, percebendo a atitude suspeita de Enzo, o apreendeu no estacionamento. Enzo confessou a autoria. O Ministério Público representou contra o adolescente pela prática de ato infracional análogo ao crime de furto (Art. 155, caput, do CP). Durante a instrução processual, ficou constatado que essa foi a primeira passagem de Enzo pela Vara da Infância e Juventude. A família de Enzo procurou você, como advogado(a), para saber qual medida poderá ser aplicada ao caso. Com base na expressa disposição do Estatuto da Criança e do Adolescente (ECA), assinale a afirmativa que apresenta, corretamente, a medida que você indicou.",
      "options": [
        "Não poderá ser aplicada a medida socioeducativa de advertência, tendo em vista a primariedade e a pouca lesividade do ato.",
        "Ele deve receber a medida socioeducativa de internação, já que isso o afastará do meio criminoso e permitirá sua ressocialização.",
        "A medida cabível é a semiliberdade, já que ele deve receber uma medida socioeducativa, mas não a ponto de mantê-lo totalmente privado de liberdade.",
        "Não cabe a aplicação da medida socioeducativa de internação, porque o ato não foi cometido mediante grave ameaça ou violência à pessoa e não há reiteração em infrações graves."
      ],
      "answer": 3,
      "explanation": "A internação só pode ser aplicada quando o ato infracional é cometido mediante grave ameaça ou violência à pessoa, por reiteração em infrações graves ou por descumprimento reiterado de medida anterior (art. 122 do ECA). Furto praticado por primário não autoriza internação nem semiliberdade como resposta automática; cabem medidas em meio aberto, inclusive advertência.",
      "optionExplanations": [
        "Errada: a advertência pode ser aplicada, considerada a primariedade.",
        "Errada: internação não cabe para furto sem violência de primário.",
        "Errada: semiliberdade não é a medida cabível automaticamente no caso.",
        "Correta: sem grave ameaça, violência ou reiteração, não cabe internação."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-044",
      "subject": "Estatuto da Criança e do Adolescente",
      "topic": "Trabalho noturno do adolescente",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 44) Matheus, 17 anos, insiste em passar longos períodos na rua, deixando de lado os deveres escolares e, também, os compromissos familiares. A rebeldia de Matheus é atribuída à ausência do pai, que abandonou a família logo após o seu nascimento e de quem nunca mais ele teve notícia. Carolina, preocupada com a situação do filho, busca a inserção de Matheus no mercado formal de trabalho e encontra a oportunidade em um grande supermercado da região. O estabelecimento necessita de uma pessoa para carregar as caixas de produtos e abastecer o mercado durante a madrugada, especificamente entre meia-noite e quatro horas da manhã. Entretanto, por ainda não ter atingido a maioridade, Carolina possui dúvidas sobre a possibilidade de Matheus trabalhar. Por isso, procura você, como advogado(a), para ter sua orientação jurídica. Sobre a hipótese apresentada, assinale a afirmativa que, corretamente, apresenta a sua orientação.",
      "options": [
        "Matheus, por estar no final da adolescência, pode trabalhar sem restrições.",
        "Matheus não pode ingressar no mercado formal de trabalho, por ainda não ter completado 18 anos.",
        "Matheus não pode trabalhar no cargo oferecido, já que o ECA veda o trabalho noturno entre as 22h de um dia e as 5h do dia seguinte.",
        "Por ter 17 anos, Matheus pode trabalhar no mercado durante a madrugada, desde que a atividade não prejudique a sua frequência às aulas."
      ],
      "answer": 2,
      "explanation": "O ECA veda o trabalho noturno ao adolescente, realizado entre as 22 horas de um dia e as 5 horas do dia seguinte (art. 67, I), além de proibir trabalho perigoso, insalubre ou penoso. Matheus, de 17 anos, pode trabalhar formalmente, mas não no turno da meia-noite às 4 horas.",
      "optionExplanations": [
        "Errada: menor de 18 anos sofre restrições legais ao trabalho.",
        "Errada: aos 17 anos, o trabalho formal é permitido, com restrições.",
        "Correta: o ECA veda trabalho noturno entre 22h e 5h.",
        "Errada: frequência escolar não autoriza trabalho noturno vedado."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-045",
      "subject": "Direito do Consumidor",
      "topic": "Superendividamento e ausência do credor à audiência",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 45) Mário, passando por dificuldades financeiras, solicitou, em juízo, a instauração de processo de repactuação de dívidas, que é deferido juntamente com a designação de audiência conciliatória. Na data fixada, a maior parte dos credores compareceu, com exceção do Banco XYZ S.A., que preferiu não se submeter à conciliação por superendividamento, por entender ser infrutífero o procedimento. A respeito da ausência do Banco XYZ S.A. à audiência, assinale a afirmativa correta.",
      "options": [
        "Acarreta o vencimento antecipado da dívida de Mário.",
        "Interrompe os encargos da mora incidentes em seu crédito.",
        "Permite-lhe ajuizar individualmente ação de cobrança do crédito.",
        "Importa na submissão ao plano de repactuação de dívidas nas mesmas condições que os credores presentes."
      ],
      "answer": 1,
      "explanation": "No processo de repactuação de dívidas do consumidor superendividado, o não comparecimento injustificado do credor à audiência de conciliação acarreta a suspensão da exigibilidade do débito e a interrupção dos encargos da mora (art. 104-A, § 2º, do CDC).",
      "optionExplanations": [
        "Errada: a ausência do credor não acarreta vencimento antecipado da dívida.",
        "Correta: interrompem-se os encargos da mora do crédito do credor ausente.",
        "Errada: a ausência não autoriza cobrança individual imediata do crédito.",
        "Errada: o credor ausente não se submete automaticamente ao plano dos presentes."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-046",
      "subject": "Direito do Consumidor",
      "topic": "Débito automático do pagamento mínimo do cartão",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 46) Maria Victoria, em maio de 2023, decidiu aceitar a oferta do cartão de crédito Black, oferecido pelo Banco Y, do qual já era correntista há cerca de três anos. Contudo, em agosto de 2023, deixou de pagar a fatura de julho, no valor de R$ 5.300,00 (cinco mil e trezentos reais). Em razão disso, passado o vencimento, o Banco Y debitou automaticamente da conta-corrente dela o valor de R$ 300,00 (trezentos reais), referente ao denominado “pagamento mínimo” da fatura do cartão de crédito. Sobre a hipótese apresentada, assinale a afirmativa correta.",
      "options": [
        "Nas hipóteses em que não há previsão contratual para tanto, é possível ao banco debitar automaticamente o valor integral da fatura do cartão de crédito da conta-corrente do consumidor, quando ultrapassados 60 dias do inadimplemento e notificado o consumidor do débito após 30 dias da data do seu vencimento.",
        "Independentemente de serem contratos distintos, pelo fato de existir uma única relação jurídica entre o consumidor e o banco, pode o banco debitar o valor mínimo da fatura do cartão de crédito automaticamente da conta-corrente do consumidor em caso de inadimplemento.",
        "Havendo saldo em conta, mesmo não havendo previsão contratual para tanto, é possível ao banco debitar automaticamente o valor integral da fatura do cartão de crédito da conta-corrente do consumidor, quando ultrapassados 30 dias do inadimplemento e notificado o consumidor do débito.",
        "Tratando-se de contratos distintos, de cartão de crédito e de conta-corrente, o banco somente pode fazer o débito na conta-corrente do valor mínimo da fatura se essa possibilidade estiver prevista de forma expressa, clara e destacada no contrato celebrado com a instituição financeira."
      ],
      "answer": 3,
      "explanation": "Cartão de crédito e conta-corrente são contratos distintos. Segundo o STJ, o banco só pode debitar automaticamente da conta-corrente o pagamento mínimo da fatura se essa possibilidade estiver prevista de forma expressa, clara e destacada no contrato; sem previsão, o débito é abusivo.",
      "optionExplanations": [
        "Errada: sem previsão contratual, não cabe débito automático nem após 60 dias.",
        "Errada: serem contratos distintos impede o débito sem previsão expressa.",
        "Errada: saldo em conta e notificação não substituem a previsão contratual.",
        "Correta: o débito exige previsão expressa, clara e destacada no contrato."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-047",
      "subject": "Direito Empresarial",
      "topic": "Prescrição da nota promissória e protesto cambial",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 47) Mercado Barra Velha Ltda. emitiu nota promissória no valor de R$ 19.800,00 (dezenove mil e oitocentos reais), com vencimento no dia 19 de dezembro de 2021. Não houve pagamento na data do vencimento e o credor somente levou o título a protesto no dia 2 de dezembro de 2023, sendo o protesto lavrado dois dias após. Sobre o caso, com base na legislação de regência da nota promissória e das condições para sua cobrança em face do emitente, assinale a afirmativa correta.",
      "options": [
        "O credor ainda poderá promover a execução da nota promissória em face do emitente em razão da interrupção da prescrição pelo protesto cambial.",
        "O credor poderá promover a execução da nota promissória em face do emitente, considerando-se que ainda não expirou o prazo de cinco anos para a propositura da ação cambial.",
        "O credor não pode promover a execução da nota promissória, em razão do protesto para a cobrança do emitente ser facultativo e do decurso do prazo de três anos da data do vencimento.",
        "O título deveria ter sido apresentado até o primeiro dia útil após o vencimento, acarretando a perda do direito de ação em caso de inobservância dessa regra, embora o protesto seja facultativo para a cobrança."
      ],
      "answer": 0,
      "explanation": "A ação cambial contra o emitente da nota promissória prescreve em 3 anos do vencimento (art. 70 da Lei Uniforme de Genebra), mas o protesto cambial interrompe a prescrição (art. 202, III, do CC). Vencido o título em 19/12/2021 e protestado em dezembro/2023, antes do triênio, o credor ainda pode promover a execução contra o emitente.",
      "optionExplanations": [
        "Correta: o protesto cambial interrompeu a prescrição da ação cambial.",
        "Errada: o prazo da ação cambial é de três anos, não de cinco.",
        "Errada: o protesto, embora facultativo contra o emitente, interrompe a prescrição.",
        "Errada: apresentação no primeiro dia útil não é condição da ação contra o emitente."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-048",
      "subject": "Direito Empresarial",
      "topic": "Depósito elisivo no pedido de falência",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 48) A padaria Jacaré dos Homens Ltda. teve sua falência requerida em razão da impontualidade no pagamento de duplicata de prestação de serviço, no valor de R$ 62.000,00 (sessenta e dois mil reais), aceita e devidamente protestada para este fim. A devedora procurou você, como advogado(a), informando que pretende depositar o valor cobrado. Acerca deste depósito, assinale a afirmativa correta.",
      "options": [
        "Deverá ser realizado em dinheiro, no prazo de quinze dias, contado da citação da devedora.",
        "Compreenderá o valor total do crédito, acrescido de correção monetária, juros e honorários advocatícios.",
        "Suspenderá o processo pelo prazo de trinta dias ou até que seja apreciado o mérito da cobrança, o que ocorrer por último.",
        "Poderá ser realizado em dinheiro ou mediante prestação de caução real ou fidejussória no prazo de cinco dias, contado da citação."
      ],
      "answer": 1,
      "explanation": "Requerida a falência por impontualidade (art. 94, I, da Lei 11.101/2005), o devedor pode, no prazo da contestação, depositar o valor correspondente ao total do crédito, acrescido de correção monetária, juros e honorários advocatícios, para elidir a falência (art. 98, parágrafo único).",
      "optionExplanations": [
        "Errada: o prazo é o da contestação, de 10 dias, não de quinze.",
        "Correta: o depósito compreende crédito, correção, juros e honorários.",
        "Errada: o depósito elide a falência; não suspende o processo por trinta dias.",
        "Errada: o depósito elisivo é em dinheiro e no prazo da contestação, não em cinco dias com caução."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-049",
      "subject": "Direito Empresarial",
      "topic": "Marca e título de estabelecimento de terceiro",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 49) A sociedade empresária Pinheiros & Filhos Ltda., constituída em 2017 e com sede em Pancas, ES, pretende registrar como marca o sinal distintivo nominativo Pancadão, a ser utilizado nos produtos alimentícios que ela fornece a mercados, supermercados e armazéns na região de Pancas, ES, e Resplendor, MG. Na mesma cidade de Pancas, ES, há um estabelecimento explorado pelo empresário individual Domingos Guandu, cujo título é Bar e Mercearia Pancadão, constituído em 2000 e usado desde então, que revende os produtos alimentícios fornecidos por Pinheiros & Filhos Ltda. Considerados estes dados, a respeito do registro de marca, assinale a afirmativa correta.",
      "options": [
        "Não há impedimento do registro de Pancadão como marca, pois o uso do mesmo sinal distintivo para título de estabelecimento de terceiro, ainda que anterior, é incapaz de retirar a originalidade da marca.",
        "Não há impedimento do registro de Pancadão como marca, haja vista que o sinal distintivo é novo e só há proteção para o título de estabelecimento no âmbito da propriedade industrial com o registro no INPI.",
        "Pancadão não poderá ser registrado como marca por ser a reprodução de sinal distintivo característico de título de estabelecimento de terceiro, quando suscetível de causar confusão ou associação entre a marca e o título de estabelecimento.",
        "Pancadão não poderá ser registrado como marca em razão da prioridade de uso do título de estabelecimento Pancadão pelo empresário Domingos Guandu, em âmbito nacional, decorrente da inscrição do empresário na Junta Comercial."
      ],
      "answer": 2,
      "explanation": "O art. 124, XXIII, da Lei 9.279/1996 veda o registro como marca da reprodução ou imitação de sinal distintivo característico de título de estabelecimento de terceiro, quando suscetível de causar confusão ou associação. 'Pancadão', usado desde 2000 como título de estabelecimento na mesma cidade e ramo, impede o registro pretendido.",
      "optionExplanations": [
        "Errada: título de estabelecimento anterior pode, sim, impedir o registro da marca.",
        "Errada: a proteção do título de estabelecimento não depende de registro no INPI.",
        "Correta: reprodução de título de estabelecimento de terceiro, com risco de confusão, é irregistrável.",
        "Errada: a proteção não decorre de prioridade nacional pela inscrição na Junta Comercial."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-050",
      "subject": "Direito Empresarial",
      "topic": "Conceito de empresário",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 50) Em relação aos elementos caracterizadores do empresário, assinale a afirmativa correta.",
      "options": [
        "O empresário caracteriza-se pelo exercício profissional de atos de comércio, dentre os quais não se inclui a prestação de serviços.",
        "O exercício de profissão intelectual, de natureza artística, literária ou científica em nenhuma hipótese poderá servir para caracterizar o empresário.",
        "O empresário caracteriza-se pelo exercício profissional de atividade econômica organizada para produção ou circulação de bens ou de serviços.",
        "A inscrição do empresário na Junta Comercial e o exercício de atividade econômica em caráter habitual são os dois requisitos para sua caracterização."
      ],
      "answer": 2,
      "explanation": "Empresário é quem exerce profissionalmente atividade econômica organizada para a produção ou a circulação de bens ou de serviços (art. 966 do CC). A profissão intelectual só caracteriza empresário se seu exercício constituir elemento de empresa (art. 966, parágrafo único), e a inscrição na Junta é declaratória, não requisito de caracterização.",
      "optionExplanations": [
        "Errada: o conceito atual inclui a prestação de serviços e não se limita a atos de comércio.",
        "Errada: profissão intelectual pode caracterizar empresário se for elemento de empresa.",
        "Correta: reproduz o conceito do art. 966 do Código Civil.",
        "Errada: inscrição na Junta Comercial não é requisito para ser empresário."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-051",
      "subject": "Direito Processual Civil",
      "topic": "Liquidação de sentença pendente de apelação",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 51) Machado de Assis ajuizou ação indenizatória em face de Quincas Borba, pugnando pela condenação do réu ao pagamento de indenização por danos morais e materiais, resultantes do inadimplemento de contrato de prestação de serviços. O Juiz condenou o réu ao pagamento de indenização por danos morais no montante de R$ 5.000,00 (cinco mil reais) e danos materiais, a serem apurados em sede de liquidação de sentença, diante da necessidade de comprovação dos prejuízos que vêm sendo experimentados pelo autor, desde a ocorrência do ilícito. Quincas Borba contratou você, como advogado(a), para interpor recurso de apelação, buscando a reforma integral da sentença. Tomando o caso acima como premissa, assinale a opção que, corretamente, apresenta sua orientação.",
      "options": [
        "Enquanto não houver o julgamento do recurso de apelação, não será possível realizar a liquidação de sentença no capítulo referente aos danos materiais.",
        "Apesar de Quincas Borba ter ofertado apelação, Machado de Assis poderá requerer desde logo a liquidação do capítulo dos danos materiais em autos apartados.",
        "A liquidação de sentença somente poderá ser promovida por requerimento de Machado de Assis, pois o réu não detém legitimidade para requerer a liquidação de sentença.",
        "Quincas Borba, em liquidação de sentença, poderá rediscutir a obrigação de pagamento dos danos materiais, sendo lícito ao Juiz modificar a sentença anteriormente proferida."
      ],
      "answer": 1,
      "explanation": "É lícito promover a liquidação da sentença na pendência de recurso, em autos apartados, cabendo ao liquidante instruir o pedido com cópias das peças processuais pertinentes (art. 512 do CPC). Machado de Assis pode liquidar desde logo o capítulo dos danos materiais, embora haja apelação de Quincas Borba.",
      "optionExplanations": [
        "Errada: a apelação pendente não impede a liquidação em autos apartados.",
        "Correta: a liquidação pode ser requerida desde logo, em autos apartados.",
        "Errada: o devedor também tem legitimidade para requerer a liquidação.",
        "Errada: na liquidação é vedado rediscutir a lide ou modificar a sentença (art. 509, § 4º, do CPC)."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-052",
      "subject": "Direito Processual Civil",
      "topic": "Cumprimento de sentença e depósito do devedor",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 52) Por conta de danos sofridos em um acidente de trânsito, Juciara ajuizou ação em face de Carla, pleiteando a sua condenação ao pagamento de indenização. Julgado procedente o pedido, a Ré foi condenada ao pagamento de R$ 20.000,00 (vinte mil reais) a título de indenização por danos morais e materiais. Transitada em julgado a sentença, Carla imediatamente peticiona no referido processo, antes de qualquer depósito, oferecendo o pagamento de R$ 15.000,00 (quinze mil reais), com o devido depósito de tal quantia, e pleiteando o reconhecimento do cumprimento de sua obrigação. Sobre tal fato, assinale a afirmativa correta.",
      "options": [
        "Concluindo o Juiz pela insuficiência do depósito, incidirão a multa e os honorários advocatícios de 10% sobre o valor total devido.",
        "Juciara deverá ser intimada do depósito e, caso impugne o valor, somente poderá levantar o montante total após o Juiz decidir sobre a suficiência do depósito.",
        "Caso Juciara não se oponha ao valor ofertado, ainda que inferior à condenação, será reconhecida como satisfeita a obrigação, com a consequente extinção do processo.",
        "O cumprimento de sentença depende da expressa manifestação de vontade da parte autora, de modo que Carla não poderia realizar o depósito dos valores devidos antes de intimada para tanto."
      ],
      "answer": 2,
      "explanation": "No cumprimento de sentença, o devedor pode comparecer e oferecer em pagamento o valor que entender devido, com depósito (art. 526 do CPC). Se o credor não impugnar o valor ofertado, ainda que inferior à condenação, reconhece-se satisfeita a obrigação, com extinção do processo; impugnado e reconhecida a insuficiência, multa e honorários incidem sobre a diferença.",
      "optionExplanations": [
        "Errada: multa e honorários incidem sobre a diferença, não sobre o total devido.",
        "Errada: o credor pode levantar desde logo a parte incontroversa depositada.",
        "Correta: sem oposição do credor, a obrigação é reconhecida como satisfeita.",
        "Errada: o devedor pode depositar espontaneamente, sem aguardar intimação."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-053",
      "subject": "Direito Processual Civil",
      "topic": "Recurso contra decisão de Turma Recursal",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 53) Paula ajuizou ação indenizatória por atraso de voo contra a companhia aérea Big Ben perante certo Juizado Especial Cível. Em sentença, o Magistrado condenou a companhia aérea ao pagamento de determinada quantia em dinheiro. Interposto recurso inominado pela companhia aérea, a Turma Recursal competente proveu o recurso. No entanto, em sua decisão, cometeu graves erros de aplicação de normas infraconstitucionais federais e normas constitucionais. A decisão colegiada, por outro lado, não incorreu em omissão, contradição, obscuridade ou erro material, e a matéria constitucional está devidamente pré-questionada. Diante desse cenário, assinale a afirmativa correta.",
      "options": [
        "Não há recurso cabível contra a decisão proferida pela Turma Recursal.",
        "Paula deve opor embargos de declaração a fim de sanar os erros de interpretação de norma cometidos pela Turma Recursal.",
        "Paula deve interpor recurso extraordinário contra a decisão da Turma Recursal, tendo em vista que a decisão incorreu em erros de aplicação de normas constitucionais.",
        "Paula deve interpor recurso especial e recurso extraordinário simultaneamente, tendo em vista que o primeiro é cabível quando há violação à norma infraconstitucional federal, enquanto o segundo é cabível quando há violação à norma constitucional."
      ],
      "answer": 2,
      "explanation": "Contra decisão de Turma Recursal de Juizado Especial Cível cabe recurso extraordinário, se houver violação à Constituição e prequestionamento (Súmula 640 do STF), mas não recurso especial (Súmula 203 do STJ). Sem omissão, contradição, obscuridade ou erro material, não cabem embargos de declaração para rediscutir o mérito.",
      "optionExplanations": [
        "Errada: cabe recurso extraordinário contra decisão de Turma Recursal.",
        "Errada: embargos de declaração não servem para corrigir erro de interpretação.",
        "Correta: cabe recurso extraordinário por violação a normas constitucionais.",
        "Errada: recurso especial não cabe contra decisão de Turma Recursal."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-054",
      "subject": "Direito Processual Civil",
      "topic": "Apelação adesiva e contrarrazões",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 54) Aziz ajuizou ação de procedimento comum contra Betina, na qual requer sua condenação ao pagamento de R$ 10.000,00 (dez mil reais) por danos morais, após ter se sentido humilhado por Betina, que o xingou na frente de colegas de trabalho durante certa reunião profissional. Em primeiro grau, o Magistrado proferiu sentença que julgou parcialmente procedente o pedido de Aziz, condenando Betina ao pagamento de R$ 6.000,00 (seis mil reais). Aberto o prazo de 15 dias úteis para a interposição de recurso contra a sentença, apenas Aziz interpôs apelação, tendo requerido a reforma da decisão para que Betina fosse condenada a pagar o valor integral de R$ 10.000,00 (dez mil reais). Após a interposição do recurso de apelação por Aziz, o Magistrado abriu o prazo para que Betina apresentasse contrarrazões no prazo legal. Diante desse cenário, assinale a afirmativa correta.",
      "options": [
        "Betina poderá apresentar contrarrazões ao recurso unicamente no prazo de 15 dias corridos.",
        "Betina poderá apresentar contrarrazões ao recurso no prazo de 15 dias úteis e, nos 15 dias úteis subsequentes, poderá interpor apelação adesiva.",
        "Betina poderá apresentar, no prazo concedido, contrarrazões ao recurso e interpor apelação adesiva; caso o recurso de apelação de Aziz seja inadmitido, o recurso de Betina também o será.",
        "Betina poderá apresentar apenas contrarrazões ao recurso, não sendo possível a interposição de recurso adesivo no caso concreto, tendo em vista que o recurso adesivo não é admissível em apelação."
      ],
      "answer": 2,
      "explanation": "Interposta apelação por uma parte, a outra pode, no prazo das contrarrazões (15 dias úteis), interpor apelação adesiva (art. 997, §§ 1º e 2º, do CPC). Se o recurso principal for inadmitido ou houver desistência, o recurso adesivo não será conhecido.",
      "optionExplanations": [
        "Errada: o prazo é de 15 dias úteis, não corridos.",
        "Errada: contrarrazões e apelação adesiva são apresentadas no mesmo prazo.",
        "Correta: adesiva no prazo das contrarrazões e subordinada ao recurso principal.",
        "Errada: recurso adesivo é admissível em apelação."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-055",
      "subject": "Direito Processual Civil",
      "topic": "Ação de exigir contas: manifestação do autor",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 55) João propõe ação de exigência das contas contra o seu sócio, Vinícius, para verificar a regularidade da administração dos bens da pessoa jurídica Discos de Vinil Ltda, da qual ambos são sócios. Vinícius contesta o pedido, sustentando que já havia prestado as contas extrajudicialmente, bem como efetuado a juntada da prestação de contas em conjunto com a contestação. Nesse caso, continuando o procedimento, o Juiz deverá",
      "options": [
        "intimar João para se manifestar no prazo de 15 dias.",
        "julgar antecipadamente o mérito, impondo a Vinícius o dever de prestar as contas.",
        "extinguir o processo sem resolução do mérito, ante a falta de interesse de agir de João.",
        "designar, necessariamente, uma audiência de instrução e julgamento para colher o depoimento pessoal das partes, a fim de deslindar a controvérsia."
      ],
      "answer": 0,
      "explanation": "Na ação de exigir contas, prestadas as contas pelo réu na contestação, o juiz intimará o autor para se manifestar no prazo de 15 dias, seguindo-se, se necessário, a fase de apuração do saldo (art. 550, § 2º, do CPC).",
      "optionExplanations": [
        "Correta: o autor é intimado a se manifestar em 15 dias sobre as contas prestadas.",
        "Errada: prestadas as contas, não cabe julgamento impondo dever de prestá-las.",
        "Errada: a prestação extrajudicial alegada não extingue o processo sem exame das contas.",
        "Errada: audiência de instrução não é necessariamente designada nessa etapa."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-056",
      "subject": "Direito Processual Civil",
      "topic": "Abandono da ação civil pública",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 56) A Associação de Defesa dos Usuários de Smartphone (ADUS) ajuizou ação civil pública em face do fabricante X, requerendo a sua condenação para a retirada do aparelho Y do mercado, em razão de vícios em seu processo construtivo. Após a oferta de contestação pelo réu, no curso da fase instrutória, houve abandono imotivado da causa pela Associação. Sobre o caso narrado, assinale a afirmativa correta.",
      "options": [
        "É vedado ao Poder Público se habilitar como litisconsorte na causa.",
        "O Ministério Público poderá assumir a titularidade da ação, assim como outra associação legitimada.",
        "A ação deverá ser extinta sem resolução do mérito, fundado em abandono da causa, independentemente de requerimento do réu.",
        "A associação, para propor a ação civil pública, deve necessariamente ter sido constituída há pelo menos um ano, vedada a dispensa de tal requisito por decisão judicial."
      ],
      "answer": 1,
      "explanation": "Em caso de desistência infundada ou abandono da ação civil pública por associação legitimada, o Ministério Público ou outro legitimado assumirá a titularidade ativa (art. 5º, § 3º, da Lei 7.347/1985). O Poder Público pode habilitar-se como litisconsorte, e o requisito de constituição há mais de um ano pode ser dispensado pelo juiz diante do interesse social (art. 5º, § 4º).",
      "optionExplanations": [
        "Errada: o Poder Público pode habilitar-se como litisconsorte na ação civil pública.",
        "Correta: Ministério Público ou outra associação legitimada assume a titularidade.",
        "Errada: o abandono não extingue a ação; outro legitimado a assume.",
        "Errada: o requisito de um ano de constituição pode ser dispensado judicialmente."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-057",
      "subject": "Direito Penal",
      "topic": "Tentativa de estupro de cônjuge",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 57) Daniel chegou em casa embriagado e exigiu que sua esposa, Bianca, praticasse com ele conjunção carnal. Diante da recusa de Bianca, Daniel passou a empregar a coação física contra a sua esposa, porém, os gritos de Bianca foram ouvidos por vizinhos, que lograram entrar no imóvel e imobilizar Daniel, antes que consumasse o ato. Daniel foi denunciado pelo delito de estupro, mas, alguns meses após os fatos, e antes do recebimento da denúncia, Daniel e Bianca reataram o casamento. A você, na qualidade de advogado(a) de defesa de Daniel, cabe alegar",
      "options": [
        "a retratação tácita da representação da ofendida.",
        "a causa de diminuição de pena em razão da tentativa.",
        "a excludente de ilicitude ante o exercício regular de um direito.",
        "o perdão tácito em razão da manutenção da sociedade conjugal."
      ],
      "answer": 1,
      "explanation": "Estupro é crime de ação penal pública incondicionada (art. 225 do CP), mesmo praticado contra cônjuge, sem retratação da representação ou perdão do ofendido que extinga a punibilidade, e o casamento não gera excludente de ilicitude. Impedida a consumação por terceiros, resta a tentativa, com causa de diminuição de pena (art. 14, parágrafo único, do CP).",
      "optionExplanations": [
        "Errada: a ação é pública incondicionada; não há representação a retratar.",
        "Correta: cabe a diminuição de pena pela tentativa.",
        "Errada: não há exercício regular de direito em constranger a cônjuge ao ato sexual.",
        "Errada: perdão tácito e manutenção do casamento não extinguem a punibilidade."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-058",
      "subject": "Direito Penal",
      "topic": "Desistência voluntária",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 58) Hermenegildo e Ataulfo são amigos desde a infância, mas, devido a divergências políticas, tornaram-se inimigos. Na véspera da eleição para Presidente do Sindicato da classe a qual pertencem, eles se encontraram em um botequim da cidade de Sucupira e o primeiro sacou sua pistola, que estava carregada com 17 munições, e disparou uma vez, com a intenção de matar, na direção de Ataulfo, atingindo-o no joelho. No clima tenso que surgiu depois do ato, Ataulfo lembrou a Hermegildo que ambos formaram o ataque do time de futebol que se sagrou campeão juvenil na escola primária. Hermenegildo, emocionado com a lembrança do ex-amigo, abandonou a arma de fogo no chão e foi embora. Ataulfo sobreviveu sem sequelas. Diante da situação hipotética narrada, assinale a afirmativa correta.",
      "options": [
        "Houve arrependimento voluntário, e Hermenegildo deve responder pelo crime que desejou consumar.",
        "Houve crime impossível, pois a conduta de Hermenegildo mostrou-se absolutamente ineficaz.",
        "Houve tentativa imperfeita, pois a hesitação de Hermenegildo impediu o resultado mais gravoso.",
        "Houve desistência voluntária, e Hermenegildo deve responder pelos atos já praticados."
      ],
      "answer": 3,
      "explanation": "Quem, voluntariamente, desiste de prosseguir na execução do crime só responde pelos atos já praticados (art. 15 do CP). Hermenegildo, podendo continuar a atirar com a arma municiada, abandonou-a por emoção: houve desistência voluntária, respondendo pela lesão corporal causada, não por tentativa de homicídio.",
      "optionExplanations": [
        "Errada: arrependimento eficaz pressupõe impedir o resultado após esgotar a execução; aqui ele desistiu de prosseguir.",
        "Errada: o meio era eficaz e o crime, possível; houve disparo com lesão.",
        "Errada: não é tentativa imperfeita, pois a interrupção foi voluntária.",
        "Correta: desistência voluntária; responde pelos atos já praticados."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-059",
      "subject": "Direito Penal",
      "topic": "Participação no homicídio",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 59) Leandro e Leonardo planejaram matar Sérgio e, para tanto, resolveram simular um assalto durante o qual aqueles efetuariam disparos com armas de fogo na direção deste. Leandro e Leonardo foram conduzidos ao local em dois carros pilotados, respectivamente, por José e Luciano, que estavam cientes do plano, mas se recusaram a pegar nas armas de fogo. Sérgio faleceu em razão dos ferimentos. Diante da situação hipotética, assinale a opção correta.",
      "options": [
        "José e Luciano são partícipes do crime de homicídio doloso consumado praticado por Leandro e Leonardo.",
        "José e Luciano praticaram tentativa de roubo, enquanto Leandro e Leonardo praticaram o crime de homicídio.",
        "José e Luciano são autores colaterais do crime de roubo, enquanto Leandro e Leonardo são autores mediatos do crime de homicídio.",
        "José e Luciano não integram o concurso de agentes, pois somente Leandro e Leonardo detinham o domínio final da empreitada criminosa."
      ],
      "answer": 0,
      "explanation": "José e Luciano, cientes do plano homicida, conduziram os executores ao local, contribuindo dolosamente para o crime sem praticar o núcleo do tipo: são partícipes do homicídio doloso consumado (art. 29 do CP). O domínio do fato distingue autores de partícipes, mas não exclui a participação de quem auxilia ciente do plano.",
      "optionExplanations": [
        "Correta: auxílio consciente ao plano homicida configura participação.",
        "Errada: não houve roubo tentado; o assalto era simulado para matar.",
        "Errada: não são autores colaterais nem os executores são autores mediatos.",
        "Errada: falta de domínio final do fato não exclui o concurso como partícipes."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-060",
      "subject": "Direito Penal",
      "topic": "Homicídio com dolo eventual",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 60) Paulo, ao sair irritado da partida em que o seu clube de futebol havia perdido de goleada para o maior rival, sacou sua arma de fogo e, mesmo não desejando diretamente matar alguém, mas assumindo o risco de fazê-lo, disparou diversas vezes na direção de uma estação de trem, pois tinha ciência de que ela estava lotada e servia como ponto de encontro para a torcida do clube rival. Um dos disparos acabou atingindo fatalmente um padre, que se deslocava em direção à igreja para oficiar a missa. Sobre o crime praticado por Paulo, assinale a afirmativa correta.",
      "options": [
        "Homicídio, mediante dolo eventual.",
        "Homicídio culposo, pois sua intenção não era causar a morte.",
        "Tentativa de homicídio, pois sua intenção não era causar a morte.",
        "Homicídio mediante preterdolo, pois o padre não estava entre os alvos de Paulo."
      ],
      "answer": 0,
      "explanation": "Age com dolo eventual quem, sem desejar diretamente o resultado, assume o risco de produzi-lo (art. 18, I, do CP). Paulo disparou várias vezes em direção a estação lotada, assumindo o risco de matar: responde por homicídio doloso consumado, ainda que a vítima fosse um padre que passava pelo local.",
      "optionExplanations": [
        "Correta: assumir o risco de matar caracteriza dolo eventual.",
        "Errada: não é culpa, pois ele previu e aceitou o risco do resultado.",
        "Errada: o resultado morte ocorreu; não é mera tentativa.",
        "Errada: preterdolo exige dolo no antecedente e culpa no resultado, o que não ocorreu."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-061",
      "subject": "Direito Penal",
      "topic": "Remição da pena pelo estudo a distância",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 61) Josué foi condenado, por sentença transitada em julgado, pela prática do crime de tráfico de drogas, a cumprir a pena de 9 anos de reclusão e 900 dias-multa. Durante a execução da pena, entre as opções de trabalho e estudo que lhe foram ofertadas, Josué optou por aderir aos cursos profissionalizantes a distância, com o objetivo de reduzir o tempo de encarceramento. Diante de tal situação hipotética, assinale a afirmativa correta.",
      "options": [
        "Josué tem direito à remição na razão de um dia de pena para cada dia de estudo.",
        "O tempo de ensino a distância pode ser computado para fins de remição da pena.",
        "Em caso de falta grave, o Juiz poderá revogar a integralidade do tempo remido do ato praticado.",
        "A detração por trabalho na prisão é mais vantajosa do que a remição do tempo de pena pelo estudo."
      ],
      "answer": 1,
      "explanation": "O condenado pode remir parte do tempo de execução pelo estudo, inclusive em cursos profissionalizantes a distância, desde que certificados pelas autoridades educacionais competentes (art. 126, § 2º, da LEP). A razão é de 1 dia de pena para cada 12 horas de frequência escolar, e a falta grave permite revogar até 1/3 do tempo remido, não a integralidade.",
      "optionExplanations": [
        "Errada: a razão é de um dia para cada 12 horas de estudo, não dia a dia.",
        "Correta: o ensino a distância pode ser computado para remição.",
        "Errada: a revogação por falta grave é de até um terço do tempo remido.",
        "Errada: trabalho na prisão gera remição, não detração, e a comparação não procede."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-062",
      "subject": "Direito Penal",
      "topic": "Tráfico de drogas como tipo misto alternativo",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 62) Pedro costumava consumir maconha. Vislumbrando a perspectiva de lucro, passou a plantá-la e a fabricar artesanalmente cigarros de maconha, mantendo-os parcialmente em depósito e vendendo o restante da produção por meio de aplicativo de mensagens telefônicas. Devido ao aumento da divulgação do serviço prestado, Pedro foi investigado e preso quando possuía, em casa, 500 gramas de maconha, sendo acusado da prática do crime de tráfico de drogas por cinco vezes, haja vista que importou sementes, plantou-as, fabricou cigarros e os manteve em depósito, além de vender parte da produção. Você, como advogado(a), foi constituído(a) por Pedro para atuar no curso da Ação Penal. Sobre o caso narrado, assinale a opção que indica, corretamente, a orientação jurídica que você prestou.",
      "options": [
        "Pedro praticou apenas o crime de porte de drogas para o consumo pessoal, pois a droga foi produzida e apreendida no interior de sua casa.",
        "Pedro praticou o crime de tráfico de drogas por cinco vezes, sob continuidade delitiva, razão pela qual faz jus à mitigação da pena total.",
        "Pedro praticou crime único de tráfico de drogas, pois o tipo penal aplicável ao caso é misto, o que atrai a incidência do princípio da alternatividade.",
        "Pedro praticou o crime de tráfico de drogas por cinco vezes, sob concurso formal, razão pela qual faz jus à mitigação da pena total."
      ],
      "answer": 2,
      "explanation": "O art. 33 da Lei 11.343/2006 é tipo misto alternativo: praticar vários de seus verbos — importar sementes, plantar, fabricar, ter em depósito e vender — no mesmo contexto configura crime único de tráfico, pelo princípio da alternatividade, e não cinco crimes em concurso ou continuidade.",
      "optionExplanations": [
        "Errada: produzir e vender droga é tráfico, não porte para consumo pessoal.",
        "Errada: não há cinco crimes em continuidade delitiva.",
        "Correta: tipo misto alternativo atrai crime único de tráfico.",
        "Errada: não há cinco crimes em concurso formal."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-063",
      "subject": "Direito Processual Penal",
      "topic": "Colaboração premiada e recebimento da denúncia",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 63) Marivaldo foi denunciado por organização criminosa e peculato. A denúncia foi lastreada, exclusivamente, no depoimento de Sérgio, corréu, que celebrou acordo de colaboração premiada com o Ministério Público. Assim, recebida a denúncia, foram citados ambos os réus, sendo que a citação de Marivaldo ocorreu no dia 10/05, e a de Sérgio, no dia 20/05 do corrente ano. De acordo com o caso narrado, na qualidade de advogado(a) de Marivaldo, assinale a opção que apresenta a conduta adequada a ser adotada.",
      "options": [
        "O prazo de apresentação da resposta à acusação é de dez dias a contar da citação do último corréu, tratando-se de prazo comum às partes.",
        "O prazo de apresentação da resposta à acusação é de dez dias a contar da citação de Marivaldo, podendo ser encerrado antes do prazo de Sérgio.",
        "Deve ser alegada a violação ao contraditório, pois o corréu delatado deve participar das tratativas de celebração do acordo de colaboração premiada.",
        "Deve ser alegada a ausência de justa causa para o recebimento da denúncia, pois a palavra do colaborador, sem provas de corroboração, é insuficiente para o recebimento da denúncia."
      ],
      "answer": 3,
      "explanation": "Nenhuma medida cautelar real ou pessoal, recebimento de denúncia ou queixa-crime ou sentença condenatória pode ser proferida com fundamento apenas nas declarações do colaborador (art. 4º, § 16, da Lei 12.850/2013). Denúncia lastreada exclusivamente na palavra do corréu colaborador, sem provas de corroboração, carece de justa causa para ser recebida.",
      "optionExplanations": [
        "Errada: o prazo da resposta à acusação não é comum aos corréus.",
        "Errada: discutir apenas o prazo não ataca a falta de justa causa da denúncia.",
        "Errada: o delatado não participa das tratativas do acordo de colaboração.",
        "Correta: palavra do colaborador, sem corroboração, não basta para receber a denúncia."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-064",
      "subject": "Direito Processual Penal",
      "topic": "Correlação entre acusação e sentença e mutatio libelli",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 64) Vanessa foi denunciada pelo crime de furto por ter subtraído um celular. Na audiência, a prova testemunhal apontou que Vanessa utilizou de grave ameaça, consistente em apontar um revólver para a vítima, como meio de obtenção do celular. A vítima não compareceu à audiência de reconhecimento de pessoas. O Juiz, usando a prova testemunhal, sem qualquer aditamento da denúncia por parte do Ministério Público, condenou Vanessa pelo crime de roubo. Sobre a hipótese, assinale a opção que apresenta, corretamente, o que a defesa deve alegar na apelação.",
      "options": [
        "A violação ao princípio do ne bis in idem.",
        "A violação ao princípio da correlação entre acusação e sentença.",
        "A impossibilidade de a prova testemunhal servir para condenar a ré, inclusive pelo furto.",
        "A nulidade do processo, porque a condenação dependeria necessariamente do reconhecimento pessoal feito pela vítima."
      ],
      "answer": 1,
      "explanation": "Surgindo na instrução prova de elementar não contida na denúncia — grave ameaça com revólver, que transforma furto em roubo —, é indispensável o aditamento da acusação (mutatio libelli, art. 384 do CPP). Condenar por roubo sem aditamento viola o princípio da correlação entre acusação e sentença.",
      "optionExplanations": [
        "Errada: não se trata de dupla punição pelo mesmo fato (ne bis in idem).",
        "Correta: houve violação à correlação entre acusação e sentença.",
        "Errada: prova testemunhal pode fundamentar condenação, inclusive por furto.",
        "Errada: reconhecimento pessoal pela vítima não é indispensável à condenação."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-065",
      "subject": "Direito Processual Penal",
      "topic": "Acesso do advogado ao inquérito policial",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 65) Anderson está sendo investigado pela prática do crime de extorsão mediante sequestro. Depois da quebra dos sigilos bancários e fiscal, a polícia efetuou o indiciamento de Anderson, sendo certo que não existia mais nenhuma diligência pendente. A defesa de Anderson requereu o acesso aos autos da investigação, que foi negado pelo Delegado de Polícia, com o argumento da inquisitividade e sigilo do inquérito policial. O Juiz também negou o acesso afirmando que o inquérito é sigiloso e possuía extratos bancários e fiscais. Assinale a opção que indica, corretamente, o argumento que você, na condição de advogado(a), deve usar no recurso para garantir o acesso ao inquérito.",
      "options": [
        "O princípio de in dubio pro reo.",
        "O direito absoluto de acessar o inquérito, em qualquer hipótese, como consectário da ampla defesa.",
        "O princípio da publicidade, que deve ser aplicado tanto na fase de investigação quanto na fase processual.",
        "É direito do advogado regularmente constituído ter acesso às diligências já documentadas, somado ao fato de não existir nenhuma diligência pendente."
      ],
      "answer": 3,
      "explanation": "É direito do advogado ter acesso aos autos de investigação já documentados, ressalvadas as diligências em andamento cuja divulgação possa comprometer a eficácia das investigações (art. 7º, XIV, do Estatuto da Advocacia e Súmula Vinculante 14). Encerradas as diligências e feito o indiciamento, o sigilo do inquérito e a existência de extratos bancários e fiscais não justificam negar o acesso ao defensor constituído.",
      "optionExplanations": [
        "Errada: in dubio pro reo não é o fundamento do acesso aos autos.",
        "Errada: o acesso não é absoluto; diligências em andamento podem ser ressalvadas.",
        "Errada: o inquérito é sigiloso; o fundamento é o direito de defesa do investigado.",
        "Correta: acesso às diligências documentadas, sem nenhuma pendente."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-066",
      "subject": "Direito Processual Penal",
      "topic": "Decadência e autonomia do direito de queixa",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 66) Nicola injuriou Robson e Carlos, servidores públicos federais, por fatos relacionados a times de futebol, mas sem caráter racial na injúria. Robson ofereceu queixa-crime, ao passo que Carlos deixou passar o prazo de decadência. O Juiz extinguiu a punibilidade, sob o argumento de que a decadência do direito de um dos envolvidos provocava a extinção de punibilidade em relação a todos. Assinale a opção que apresenta o recurso que você, na condição de advogado(a) de Robson, deve apresentar.",
      "options": [
        "O princípio da eventualidade demonstra o equívoco da decisão do Juiz.",
        "O direito de queixa é autônomo para cada vítima, o que torna impossível, juridicamente, a extensão da decadência nesse caso.",
        "A decadência não extingue a punibilidade, sendo apenas uma causa de diminuição a ser levada em consideração na dosimetria da pena.",
        "A propositura de queixa por parte de Robson interrompeu o prazo de decadência para Carlos, uma vez que não há que se falar em extinção de punibilidade."
      ],
      "answer": 1,
      "explanation": "Nos crimes de ação penal privada, o direito de queixa é autônomo para cada vítima: a decadência do direito de um ofendido não se estende ao outro que ofereceu queixa tempestivamente. A indivisibilidade da ação penal privada (art. 48 do CPP) diz respeito aos autores do fato, não às vítimas.",
      "optionExplanations": [
        "Errada: princípio da eventualidade não é o fundamento da impugnação.",
        "Correta: o direito de queixa é autônomo para cada vítima.",
        "Errada: decadência extingue a punibilidade (art. 107, IV, do CP), não apenas reduz a pena.",
        "Errada: a queixa de Robson não interrompe o prazo decadencial de Carlos."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-067",
      "subject": "Direito Processual Penal",
      "topic": "Recurso contra rejeição de queixa no Juizado Especial Criminal",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 67) Leandro oferece queixa-crime no Juizado Especial Criminal. O Juiz rejeita a queixa sustentando a existência de decadência. Na condição de advogado(a) de Leandro, assinale a opção que indica, corretamente, o recurso que deve ser interposto contra a decisão que rejeitou a queixa.",
      "options": [
        "Apelação.",
        "Recurso inominado.",
        "Carta testemunhável.",
        "Recurso em sentido estrito."
      ],
      "answer": 0,
      "explanation": "Da sentença e das decisões do Juizado Especial Criminal que rejeitam a denúncia ou a queixa cabe apelação, no prazo de 10 dias, para a Turma Recursal (art. 82 da Lei 9.099/1995). Recurso em sentido estrito e carta testemunhável são do procedimento comum, e recurso inominado é o do Juizado Especial Cível.",
      "optionExplanations": [
        "Correta: cabe apelação contra a rejeição da queixa no JECrim.",
        "Errada: recurso inominado é próprio dos Juizados Especiais Cíveis.",
        "Errada: carta testemunhável não é o recurso contra essa decisão no JECrim.",
        "Errada: recurso em sentido estrito não se aplica ao rito da Lei 9.099/1995 nesse caso."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-068",
      "subject": "Direito Processual Penal",
      "topic": "Simulacro de arma de fogo e contrabando",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 68) Débora, primária e sem antecedentes, foi presa em flagrante no Aeroporto Internacional de Guarulhos, quando desembarcava no Brasil, em voo vindo do exterior, com um artefato que simulava uma arma de fogo de uso proibido na bagagem, ou seja, um simulacro que pode facilmente ser confundido com uma arma de fogo real. O simulacro é produto de importação proibida no Brasil. Débora foi enquadrada no delito de tráfico internacional de armas, previsto no Art. 18 do Estatuto do Desarmamento, cuja pena cominada é de 8 a 16 anos de reclusão, com a causa de aumento de metade (Art. 19 do Estatuto). A Polícia Federal lavrou o auto de prisão em flagrante e Débora foi submetida à audiência de custódia perante o Juiz Federal de Guarulhos. Como advogado(a) de Débora, assinale a afirmativa que contém as teses defensivas corretas.",
      "options": [
        "A atipicidade do fato, ante o crime impossível e, ainda que assim não fosse, há incompetência absoluta da Justiça Federal.",
        "A desclassificação para contrabando (pena de 2 a 5 anos) e o cabimento de liberdade provisória, com ou sem medidas cautelares diversas da prisão.",
        "Como Débora é mulher e não tem antecedentes criminais, e o fato não foi cometido mediante violência ou grave ameaça, é cabível a substituição da prisão preventiva por domiciliar.",
        "O fato foi meramente tentado, de forma que a pena mínima cominada com a redução máxima pela tentativa é igual a 4 anos, tornando cabível o acordo de não persecução penal."
      ],
      "answer": 1,
      "explanation": "Simulacro de arma de fogo não é arma, de modo que sua importação proibida não configura tráfico internacional de armas (art. 18 da Lei 10.826/2003), mas contrabando, importação de mercadoria proibida (art. 334-A do CP, pena de 2 a 5 anos). Desclassificado o fato, é cabível liberdade provisória, com ou sem medidas cautelares diversas da prisão.",
      "optionExplanations": [
        "Errada: não é crime impossível nem há incompetência da Justiça Federal, pois o contrabando é federal.",
        "Correta: desclassificação para contrabando e cabimento de liberdade provisória.",
        "Errada: a tese central é a desclassificação, não a prisão domiciliar substitutiva.",
        "Errada: o fato foi consumado com o desembarque, e ANPP não é a tese cabível."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-069",
      "subject": "Direito Previdenciário",
      "topic": "Aposentadoria por idade no RGPS",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 69) Antônio José, segurado obrigatório do Regime Geral de Previdência Social, completou 65 anos de idade, após 30 anos ininterruptos de atividade remunerada como segurado empregado. Diante disso, procurou você, como advogado(a), para ser orientado sobre sua aposentadoria. Assinale a opção que apresenta, corretamente, a sua orientação.",
      "options": [
        "Antônio não possui carência para fins de aposentadoria.",
        "Antônio já possui idade e carência para fins de aposentadoria.",
        "Antônio somente poderia, no caso narrado, se aposentar após 35 anos de contribuição.",
        "Antônio não possui idade mínima, na forma fixada pela Constituição da República de 1988."
      ],
      "answer": 1,
      "explanation": "Após a EC 103/2019, a aposentadoria programada do RGPS exige 65 anos de idade para o homem e 20 anos de contribuição, além da carência de 180 contribuições mensais. Antônio José, com 65 anos e 30 anos de atividade como empregado, já reúne idade, tempo de contribuição e carência.",
      "optionExplanations": [
        "Errada: 30 anos de contribuição superam a carência de 180 meses.",
        "Correta: já possui idade e carência para se aposentar.",
        "Errada: não se exigem 35 anos de contribuição na aposentadoria por idade.",
        "Errada: aos 65 anos, atingiu a idade mínima constitucional para o homem."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-070",
      "subject": "Direito Previdenciário",
      "topic": "Auxílio por incapacidade temporária acidentário e carência",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 70) Manuela Dias, empregada doméstica, procurou você, como advogado(a), para receber orientação jurídica para uma demanda relacionada a acidente de trabalho, que ocorreu durante os seus afazeres diários na residência da empregadora doméstica, que gerou incapacidade temporária. Assinale a opção que indica a orientação correta.",
      "options": [
        "Manuela poderá usufruir de benefício previdenciário por incapacidade temporária, ainda que possua menos de 12 contribuições mensais.",
        "O acidente de trabalho somente será reconhecido como tal caso haja incapacidade mínima de seis meses para o trabalho, avaliada por perícia médica.",
        "A conexão da incapacidade com o trabalho poderá ser aferida pelo INSS, mas nunca com a aplicação do Nexo Técnico Epidemiológico Previdenciário – NTEP.",
        "A incapacidade de Manuela, na situação narrada, nunca poderia ser decorrente de doenças, pois o acidente de trabalho é sempre súbito, imediato e instantâneo."
      ],
      "answer": 0,
      "explanation": "O benefício por incapacidade temporária decorrente de acidente de trabalho independe de carência (art. 26, II, da Lei 8.213/1991), inclusive para a empregada doméstica, segurada obrigatória do RGPS. Manuela pode usufruí-lo ainda que tenha menos de 12 contribuições mensais, comprovada a incapacidade e o nexo com o trabalho.",
      "optionExplanations": [
        "Correta: benefício acidentário dispensa o período de carência.",
        "Errada: não se exige incapacidade mínima de seis meses para reconhecer o acidente.",
        "Errada: o NTEP pode ser aplicado para aferir o nexo, inclusive em favor da doméstica.",
        "Errada: doença ocupacional também pode caracterizar acidente de trabalho."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-071",
      "subject": "Direito do Trabalho",
      "topic": "Equiparação salarial e empregado readaptado",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 71) Paulo foi contratado pela sociedade empresária Novos Horizontes para exercer a função de técnico em informática. João trabalha no mesmo setor e, por força de readaptação, exerce a mesma função de Paulo há seis meses. Luciana foi contratada um ano depois de Paulo, e ambos exercem a mesma função, não havendo diferença no trabalho realizado pelos três empregados. A sociedade empresária não tinha pessoal organizado em quadro de carreira, e o trabalho era distribuído entre os três indistintamente. Contudo, João recebia R$ 600,00 (seiscentos reais) a mais que Paulo, que, por sua vez recebia R$ 500,00 (quinhentos reais) a mais de salário que Luciana. Diante disso, você, como advogado(a), foi consultado(a) por Luciana acerca da diferença salarial. Assinale a opção que apresenta a resposta correta dada ao questionamento.",
      "options": [
        "A diferença salarial não se justifica em nenhuma das hipóteses, cabendo a equiparação ao salário de maior valor.",
        "Paulo pode ganhar mais que Luciana pelo fato de ser homem, mas, em relação a João, a diferença salarial é injustificável.",
        "Paulo pode ganhar mais que Luciana em razão do tempo na função, que é a razão de Luciana não fazer jus ao mesmo salário que João.",
        "A diferença salarial de Luciana em relação a Paulo não se justifica, pelo que os dois deveriam receber o mesmo salário, mas no caso de João, por ser readaptado, a diferença salarial é cabível."
      ],
      "answer": 3,
      "explanation": "A equiparação salarial exige mesma função, trabalho de igual valor, mesmo empregador e estabelecimento, sem diferença de tempo na função superior a 2 anos nem de tempo de serviço superior a 4 anos (art. 461 da CLT). Luciana, contratada um ano depois de Paulo na mesma função, faz jus ao mesmo salário; já o empregado readaptado não pode servir de paradigma para fins de equiparação (art. 461, § 4º), justificando-se a diferença de João.",
      "optionExplanations": [
        "Errada: a diferença de João, readaptado, é justificável.",
        "Errada: sexo não justifica diferença salarial, vedada pela CF e pela CLT.",
        "Errada: um ano de diferença na função não impede a equiparação de Luciana.",
        "Correta: Luciana equipara-se a Paulo; João, readaptado, não é paradigma."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-072",
      "subject": "Direito do Trabalho",
      "topic": "Trabalho do menor e aprendizagem",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 72) Uma Organização não Governamental está realizando uma série de parcerias com entidades privadas visando à inserção e ao aprendizado de menores no mercado de trabalho, a fim de estimular o primeiro emprego, bem como evitar os riscos de envolvimento com a criminalidade. Diante disso, consultou você, na qualidade de advogado(a), a respeito do trabalho do menor como empregado. Assinale a opção que apresenta, corretamente, a sua orientação sobre o caso.",
      "options": [
        "É permitido ao menor de 18 e maior de 16 anos, o trabalho em bilheterias em cinemas e teatros, das 22 às 24 horas, a fim de não gerar prejuízo à frequência escolar.",
        "É permitido ao maior de 16 anos e menor de 18 anos, o trabalho como frentista em postos de gasolina.",
        "É permitido ao menor o trabalho em quiosques da orla das praias destinados à venda de comidas de todo o gênero e bebidas alcoólicas e não alcoólicas.",
        "É permitido ao menor, a partir de 14 anos, trabalhar na condição de aprendiz."
      ],
      "answer": 3,
      "explanation": "É proibido qualquer trabalho a menores de 16 anos, salvo na condição de aprendiz, a partir dos 14 anos (art. 7º, XXXIII, da CF e art. 403 da CLT). Ao menor de 18 anos vedam-se trabalho noturno, perigoso, insalubre e em locais prejudiciais, como postos de gasolina e venda de bebidas alcoólicas.",
      "optionExplanations": [
        "Errada: trabalho noturno das 22h às 24h é vedado ao menor de 18 anos.",
        "Errada: frentista é atividade perigosa, vedada ao menor.",
        "Errada: venda de bebidas alcoólicas é local prejudicial ao menor.",
        "Correta: a partir dos 14 anos, é permitido o trabalho como aprendiz."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-073",
      "subject": "Direito do Trabalho",
      "topic": "Norma coletiva, intervalo intrajornada e adicional noturno",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 73) Pedro trabalha numa sociedade empresária desde 2022. Na norma coletiva da categoria de Pedro há uma cláusula que fixa o intervalo intrajornada de 20 minutos para a jornada superior a seis horas diárias e, outra cláusula, prevendo que a remuneração do trabalho noturno será igual à do diurno. Considerando o que foi estipulado na norma coletiva, de acordo com a CLT, assinale a afirmativa correta.",
      "options": [
        "Ambas as cláusulas da norma coletiva são inválidas.",
        "Somente a cláusula relativa ao trabalho noturno é válida.",
        "Somente a cláusula relativa ao intervalo intrajornada é válida.",
        "Ambas as cláusulas são válidas, porque relativas a direitos passíveis de negociação."
      ],
      "answer": 0,
      "explanation": "A negociação coletiva pode reduzir o intervalo intrajornada apenas até o mínimo de 30 minutos para jornadas superiores a 6 horas (art. 611-A, III, da CLT); cláusula de 20 minutos é inválida. Já a remuneração do trabalho noturno superior à do diurno é direito constitucional e consta do rol de direitos indisponíveis do art. 611-B da CLT, de modo que cláusula que a iguala também é inválida.",
      "optionExplanations": [
        "Correta: ambas as cláusulas são inválidas.",
        "Errada: a cláusula do trabalho noturno também é inválida.",
        "Errada: intervalo de 20 minutos está abaixo do mínimo legal de 30.",
        "Errada: são direitos que não admitem supressão ou redução por norma coletiva."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-074",
      "subject": "Direito do Trabalho",
      "topic": "Parcelas que não integram a remuneração",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 74) A sociedade empresária Distribuidora de Bebidas Bom Paladar Ltda. pretende instituir uma política de incentivo aos seus empregados. Para tanto, deseja dar benefícios compreendidos em melhorias da condição de trabalho, com o fornecimento de uniformes novos, mais leves e confortáveis, computadores portáteis, transporte coletivo de ida e volta para o trabalho em ônibus da sociedade empresária, além de incentivo à educação, com pagamento de mensalidades e bolsa-livros para todos os empregados. Você foi procurado(a), como advogado(a), para responder à consulta da sociedade empresária acerca da integração dos valores à remuneração dos empregados. Diante disso, observado o texto da CLT, assinale a afirmativa que, corretamente, apresenta a sua resposta.",
      "options": [
        "Todos os benefícios concedidos não integrarão a remuneração dos empregados.",
        "Apenas a concessão de uniformes novos não integrará a remuneração dos empregados.",
        "Apenas o benefício de incentivo à educação não integrará a remuneração dos empregados.",
        "Apenas o fornecimento de transporte não integrará a remuneração dos empregados, por ser tempo à disposição do empregador."
      ],
      "answer": 0,
      "explanation": "Não integram a remuneração do empregado, nem se incorporam ao contrato, entre outras parcelas do art. 457, § 2º, da CLT: uniformes e vestimentas de trabalho, equipamentos como computadores portáteis fornecidos para o trabalho, transporte coletivo fornecido pelo empregador e incentivo à educação, como mensalidades e bolsa-livros. Todos os benefícios descritos ficam fora da remuneração.",
      "optionExplanations": [
        "Correta: nenhum dos benefícios integra a remuneração.",
        "Errada: não só os uniformes ficam fora da remuneração.",
        "Errada: transporte e equipamentos também não integram a remuneração.",
        "Errada: o transporte fornecido também não integra, e não é tempo à disposição."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-075",
      "subject": "Direito do Trabalho",
      "topic": "Dispensa discriminatória e Lei 9.029/1995",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 75) Jonas trabalhava em uma sociedade empresária desde 2021. Com a nova chefia, que assumiu em janeiro de 2025, Jonas passou a ser explícita e sistematicamente discriminado pelo chefe em razão de sua orientação sexual, já que mantinha uma relação homoafetiva que era de conhecimento geral. Jonas foi dispensado, sem justa causa, em março de 2025. Em razão disso, Jonas o(a) procurou, na condição de advogado(a), para conhecer dos seus direitos. Assinale a opção que, considerando os fatos narrados e a norma de regência, apresenta, corretamente, sua orientação jurídica para o caso.",
      "options": [
        "Nada há a fazer, porque é direito do empregador efetuar a dispensa sem justa causa.",
        "O direito que assiste a Jonas é ser reintegrado, com ressarcimento integral de todo o período de afastamento.",
        "Jonas poderá optar entre a reintegração ou a percepção, em dobro, da remuneração do período de afastamento.",
        "Caberá apenas o pagamento, de forma simples, do período compreendido entre a dispensa e o ajuizamento da ação."
      ],
      "answer": 2,
      "explanation": "A dispensa por motivo discriminatório, como a orientação sexual, é vedada pela Lei 9.029/1995. Rompida a relação de trabalho por ato discriminatório, o empregado pode optar entre a reintegração com ressarcimento integral do período de afastamento e a percepção, em dobro, da remuneração do período de afastamento (art. 4º).",
      "optionExplanations": [
        "Errada: dispensa discriminatória não é exercício regular do poder de dispensar.",
        "Errada: a reintegração é uma das opções, não a única consequência.",
        "Correta: Jonas pode optar entre reintegração e remuneração em dobro do afastamento.",
        "Errada: a indenização substitutiva é em dobro, não simples."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-076",
      "subject": "Direito Processual do Trabalho",
      "topic": "Compensação de aviso prévio pago indevidamente",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 76) Jorge Lucas trabalhou por um ano na sociedade empresária Alfa Beta Gama Ltda. Insatisfeito por trabalhar várias horas extras diárias sem recebê-las, apesar de consignar corretamente a sobrejornada nos controles de ponto, Jorge Lucas pediu demissão. Na rescisão do contrato de trabalho, por um equívoco do Departamento de Pessoal, foi pago um valor equivalente ao aviso prévio. Dias depois, Jorge Lucas ajuizou reclamação trabalhista pleiteando horas extras. A sociedade empresária contratou você, como advogado(a), para defendê-la. Acerca do que poderá ser alegado sobre o equívoco do pagamento a mais de aviso prévio, à luz do entendimento consolidado na jurisprudência do Tribunal Superior do Trabalho (TST), assinale a afirmativa correta.",
      "options": [
        "Tendo sido pago o valor do aviso prévio espontaneamente pela sociedade empresária, está preclusa qualquer argumentação a esse respeito.",
        "Deverá ser alegada a dedução dos valores pagos a título de aviso prévio da condenação ao pagamento dos valores relativos às horas extras.",
        "Deverá ser alegada a compensação do valor pago a título do aviso prévio com eventual condenação em horas extras, o que deverá ser feito em sede de contestação.",
        "Deverá ser alegada a quitação do valor pago a título do aviso prévio com eventual condenação em horas extras, o que poderá ser feito em qualquer momento processual na instância ordinária."
      ],
      "answer": 2,
      "explanation": "A compensação, na Justiça do Trabalho, só é possível entre dívidas de natureza trabalhista e deve ser alegada na contestação (Súmula 18 do TST e art. 767 da CLT). O valor do aviso prévio pago por equívoco a quem pediu demissão pode ser compensado com eventual condenação em horas extras, se alegado em contestação.",
      "optionExplanations": [
        "Errada: o pagamento espontâneo não preclui a alegação de compensação.",
        "Errada: o instituto cabível é a compensação, não mera dedução automática.",
        "Correta: compensação alegada em sede de contestação.",
        "Errada: compensação deve ser alegada na contestação, não a qualquer momento."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-077",
      "subject": "Direito Processual do Trabalho",
      "topic": "Ônus da prova: vale-transporte e FGTS",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 77) Em determinada reclamação trabalhista que tramita perante a 60ª Vara do Trabalho de Maringá, PR, o autor requereu o pagamento do vale-transporte, que jamais fora pago, e as diferenças do FGTS, afirmando que, em parte do contrato, ele não foi depositado pelo ex-empregador na conta vinculada. Em defesa, a sociedade empresária sustentou que o empregado não necessitava de vale-transporte, porque ele residia próximo à sede da sociedade empresária em que exercia as suas atividades, deslocando-se a pé para ir ao serviço e voltar, e que recolheu de forma escorreita o FGTS. Sobre o ônus da prova, considerando os fatos narrados e o entendimento consolidado do Tribunal Superior do Trabalho (TST), assinale a afirmativa correta.",
      "options": [
        "Tanto em relação ao vale-transporte quanto ao FGTS, o ônus da prova caberá ao empregado.",
        "Em relação ao vale-transporte caberá à sociedade empresária; quanto ao FGTS, ao trabalhador.",
        "Em relação ao vale-transporte, caberá ao trabalhador; quanto ao FGTS, à sociedade empresária.",
        "Tanto em relação ao vale-transporte quanto ao FGTS, o ônus da prova caberá à sociedade empresária."
      ],
      "answer": 3,
      "explanation": "Pela Súmula 460 do TST, é do empregador o ônus de comprovar que o empregado não satisfaz os requisitos indispensáveis para a obtenção do vale-transporte ou não pretende fazer uso do benefício. E, pela Súmula 461 do TST, também é do empregador o ônus de provar o recolhimento correto dos depósitos do FGTS, pelo princípio da aptidão para a prova. Logo, em ambos os pedidos o ônus cabe à sociedade empresária.",
      "optionExplanations": [
        "Errada: em nenhum dos dois pedidos o ônus é do empregado.",
        "Errada: quanto ao FGTS, o ônus também é da empresa, não do trabalhador.",
        "Errada: quanto ao vale-transporte, o ônus é da empresa (Súmula 460 do TST).",
        "Correta: vale-transporte e FGTS, ônus da sociedade empresária."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-078",
      "subject": "Direito Processual do Trabalho",
      "topic": "Recurso adesivo e intempestividade do principal",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 78) Em determinada reclamação trabalhista que tramita perante a 58ª Vara do Trabalho de Cuiabá, MT, o pedido formulado foi julgado procedente em parte. A sociedade empresária reclamada recorreu ordinariamente e o reclamante, de forma adesiva. Distribuídos os apelos pelo Tribunal Regional, o Relator verificou que o recurso ordinário da reclamada se encontrava intempestivo, já que interposto no 16º dia contado da publicação da sentença. Considerando esses fatos e a norma de regência, assinale a afirmativa correta.",
      "options": [
        "Os dois recursos não serão conhecidos.",
        "O recurso ordinário não será conhecido, e o recurso adesivo será apreciado.",
        "O recurso adesivo não será conhecido, salvo se o reclamante recorrente tiver feito o preparo na forma da lei.",
        "Equivocado o Relator, pois, havendo recurso adesivo, o prazo é contado em dobro, pelo que o recurso ordinário é tempestivo e será conhecido."
      ],
      "answer": 0,
      "explanation": "O recurso adesivo é subordinado ao recurso principal: se este for inadmitido, inclusive por intempestividade, o adesivo também não será conhecido (art. 997, § 2º, do CPC). Interposto o recurso ordinário no 16º dia, fora do prazo de 8 dias da CLT, nenhum dos dois recursos será conhecido.",
      "optionExplanations": [
        "Correta: intempestivo o principal, o adesivo também não é conhecido.",
        "Errada: o adesivo não é apreciado se o principal não for conhecido.",
        "Errada: preparo regular não salva o recurso adesivo subordinado.",
        "Errada: recurso adesivo não dobra o prazo do recurso principal."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-079",
      "subject": "Direito Processual do Trabalho",
      "topic": "Custas no acordo trabalhista sem convenção",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 79) Daniele, assistida pelo seu sindicato de classe, ajuizou reclamação trabalhista contra o seu ex-empregador. Na audiência, as partes chegaram a um acordo de R$ 200.000,00 (duzentos mil reais), mas o Juiz indeferiu a concessão de gratuidade de justiça à autora, porque a situação financeira dela era, comprovadamente, muito confortável. O Juiz fixou as custas em R$ 4.000,00 (quatro mil reais). Considerando esses fatos e o previsto na CLT, uma vez que nada foi convencionado no acordo, assinale a opção que indica quem pagará as custas.",
      "options": [
        "O reclamado, pois as custas sempre serão pagas pelo réu.",
        "O sindicato de classe deverá pagar as custas, integralmente.",
        "Daniele, pois além da sua situação financeira, fez um acordo de vultoso valor.",
        "Se de outra forma não for convencionado, o pagamento das custas caberá em partes iguais aos litigantes."
      ],
      "answer": 3,
      "explanation": "No processo do trabalho, havendo acordo e nada sendo convencionado sobre as custas, o pagamento caberá em partes iguais aos litigantes (art. 789, § 3º, da CLT), ainda que a autora não goze de gratuidade de justiça.",
      "optionExplanations": [
        "Errada: as custas não são sempre do reclamado, sobretudo em acordo.",
        "Errada: o sindicato assistente não paga integralmente as custas.",
        "Errada: a situação financeira de Daniele não lhe impõe todas as custas do acordo.",
        "Correta: sem convenção, custas em partes iguais aos litigantes."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab46-080",
      "subject": "Direito Processual do Trabalho",
      "topic": "Horário dos atos processuais trabalhistas",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 46º Exame, questão 80) Jonas, executado na Justiça do Trabalho, reclamou com você, na condição de advogado(a), porque um Oficial de Justiça chegou à residência dele, em uma quinta-feira, dia útil, às 5h30, com ordem judicial para penhorar o seu imóvel, sendo certo que o mandado de penhora não continha nenhuma previsão de excepcionalidade. A revolta do executado reside no horário de chegada do Oficial de Justiça à sua residência, o que o obrigou a acordar muito cedo, o mesmo valendo para sua esposa. Sobre os fatos apresentados, considerando o previsto na CLT, assinale a afirmativa correta.",
      "options": [
        "O procedimento é regular porque a lei não prevê horário para a prática dos atos processuais.",
        "O Oficial de Justiça está equivocado, porque somente poderia realizar o ato processual a partir das 6 horas.",
        "O procedimento é irregular, porque a lei prevê que os atos processuais podem ser feitos a partir das 7 horas.",
        "Se os atos podem ser realizados até mesmo no domingo, mesmo sem a autorização do Juiz, com igual razão pode ser feito durante a semana, às 5h30."
      ],
      "answer": 1,
      "explanation": "Os atos processuais na Justiça do Trabalho realizam-se em dias úteis, das 6 às 20 horas (art. 770 da CLT), e a penhora pode ser feita em domingo ou feriado mediante autorização expressa do juiz (art. 770, parágrafo único). Chegar às 5h30, sem previsão de excepcionalidade no mandado, é irregular: o ato só poderia ocorrer a partir das 6 horas.",
      "optionExplanations": [
        "Errada: a CLT prevê horário para os atos processuais.",
        "Correta: o ato só poderia ser realizado a partir das 6 horas.",
        "Errada: o horário inicial é 6 horas, não 7, na Justiça do Trabalho.",
        "Errada: ato em domingo exige autorização expressa do juiz."
      ],
      "ano": 2026,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 46",
      "source": "Prova oficial do 46º Exame de Ordem Unificado (OAB/FGV), 1ª fase objetiva, caderno Tipo 1 – Branca, aplicada em 03/05/2026; gabarito oficial definitivo publicado em 20/05/2026 (nenhuma questão anulada)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    }
  ]
  ;
  window.GameGuessAcademyBankOab46 = { questions };
  const v5 = window.GameGuessAcademyContentV5;
  if (v5 && Array.isArray(v5.questions)) v5.questions.push(...questions);
})();
