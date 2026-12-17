(() => {
  'use strict';
  // Banco OAB 43º Exame (1ª fase, FGV, aplicada em 27/04/2025) — 78 questões reais da prova
  // oficial (caderno tipo 1), gabarito definitivo confirmado no documento oficial da OAB
  // (https://s.oab.org.br/arquivos/2025/05/2d003602-840e-4ef2-9a4a-004144a35268.pdf).
  // Questões 1 e 74 anuladas no gabarito definitivo foram excluídas (80 - 2 = 78).
  // As 23 questões pré-existentes mantêm os ids oab43-001 a oab43-023 (questões 2, 3, 4, 5, 8,
  // 12, 14, 15, 18, 23, 31, 34, 39, 40, 42, 43, 44, 48, 50, 63, 67, 77 e 78 da prova); as 55
  // restantes foram extraídas do caderno oficial tipo 1
  // (https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf) e receberam
  // ids sequenciais oab43-024 a oab43-078, na ordem da numeração da prova — os ids numéricos
  // puros já estavam ocupados pelas questões pré-existentes. O número da questão no caderno
  // consta no início de cada enunciado. Explicações próprias do Game Guess.
  const questions =   [
    {
      "id": "oab43-001",
      "subject": "Ética Profissional",
      "topic": "Processo disciplinar",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 2) Paulo Afrânio foi representado ao Tribunal de Ética e Disciplina do Conselho Seccional do Estado Alfa pela prática da infração disciplinar de violar, sem justa causa, sigilo profissional. Com o recebimento da representação, o Presidente designou relator, a quem competiu instruir o processo e oferecer parecer preliminar submetido ao Tribunal de Ética e Disciplina. Por se tratar de infração leve, o relator dispensou as etapas de defesa prévia e razões finais, garantindo ao representado apenas a defesa oral. Ao final, o relator ofereceu parecer preliminar no sentido da aplicação da pena de censura, submetido ao Tribunal de Ética e Disciplina que, acolhendo a proposta, aplicou a referida sanção ao advogado Paulo Afrânio. Sobre o processo disciplinar no âmbito da OAB, assinale a afirmativa correta.",
      "options": [
        "O procedimento adotado pelo relator foi correto, porque a legislação prevê que a defesa oral, por ser mais ampla e contundente, substitui a etapa de defesa prévia e a apresentação de razões finais.",
        "Nos casos de parecer preliminar do relator recomendando a aplicação de pena de censura, o Presidente do Conselho Seccional pode, desde logo, diante da baixa gravidade da pena aplicada, homologar o parecer, aplicando essa sanção.",
        "A condução do processo disciplinar pelo relator foi ilegal, porque a gravidade da infração ou da sanção aplicada não autorizam que sejam reduzidas as oportunidades de defesa do representado ou que se atropelem etapas do processo disciplinar.",
        "Não houve violação da ampla defesa do advogado, porque o reconhecimento de nulidades processuais está sujeito à constatação de efetivo prejuízo e, como no caso foi aplicada apenas pena de censura, não ocorreu dano suficiente a ponto de que se reconhecesse a ilegalidade do procedimento."
      ],
      "answer": 2,
      "explanation": "No processo disciplinar é assegurado amplo direito de defesa (art. 73 do Estatuto da OAB), com defesa prévia, instrução e razões finais (arts. 58 e 59 do Código de Ética e Disciplina). A menor gravidade da infração ou da pena não autoriza suprimir etapas do rito.",
      "optionExplanations": [
        "A defesa oral não substitui a defesa prévia nem as razões finais previstas no rito.",
        "Não há homologação sumária pelo Presidente que dispense o rito disciplinar.",
        "",
        "A supressão de etapas de defesa viola a ampla defesa, independentemente da pena aplicada."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-002",
      "subject": "Ética Profissional",
      "topic": "Sociedade unipessoal de advocacia",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 3) João Pedro, destacado aluno do último semestre do curso de Direito, logrou êxito no Exame da Ordem dos Advogados do Brasil, sendo então convidado a integrar, assim que formado, uma renomada sociedade de advogados da sua cidade. Apesar de ter ficado honrado com o convite, João Pedro está em dúvida, pois em seus estudos para o Exame da OAB verificou ser possível constituir sociedade unipessoal de advocacia, opção que lhe pareceu mais atrativa. Considerando o enunciado, assinale a afirmativa correta.",
      "options": [
        "A sociedade unipessoal de advocacia de João Pedro poderá ter como sede, filial ou local de trabalho, um espaço de uso individual ou compartilhado com outros escritórios de advocacia ou empresas, desde que respeitadas as hipóteses de sigilo previstas na legislação.",
        "João Pedro poderá integrar a sociedade de advogados e, simultaneamente, constituir uma sociedade unipessoal de advocacia, ambas com sede ou filial na mesma área territorial do respectivo Conselho Seccional.",
        "João Pedro poderá escolher livremente a denominação da sociedade unipessoal de advocacia que vier a constituir, desde que complemente com a expressão “Sociedade Individual de Advocacia”.",
        "A sociedade unipessoal de advocacia de João Pedro adquirirá personalidade jurídica com o registro aprovado dos seus atos constitutivos no Conselho Federal da OAB."
      ],
      "answer": 0,
      "explanation": "O art. 15, § 12, do Estatuto da OAB permite que a sociedade de advogados e a sociedade unipessoal tenham sede, filial ou local de trabalho em espaço individual ou compartilhado, respeitado o sigilo profissional.",
      "optionExplanations": [
        "",
        "É vedado integrar mais de uma sociedade com sede ou filial na mesma área do Conselho Seccional (art. 15, § 8º).",
        "O nome deve conter o nome do titular seguido da expressão Sociedade Individual de Advocacia (art. 16).",
        "O registro é no Conselho Seccional da base territorial da sede, não no Conselho Federal (art. 15, § 3º)."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-003",
      "subject": "Ética Profissional",
      "topic": "Honorários e bloqueio de bens do cliente",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 4) Roberto, advogado criminalista, foi contratado para promover a defesa de Juvenal, gestor público acusado da prática de corrupção passiva, peculato e “lavagem” ou ocultação de valores. No decorrer do processo criminal, foi decretado, pelo Juízo, o bloqueio universal do patrimônio de Juvenal, visando ao ressarcimento do suposto dano causado ao erário, o que inviabilizou o adimplemento dos honorários contratuais devidos a Roberto e o reembolso de gastos com a defesa. Sobre essa hipótese, assinale a afirmativa correta.",
      "options": [
        "Roberto terá direito à liberação de até 20% dos bens bloqueados para fins de recebimento de honorários e o reembolso de gastos com a defesa.",
        "Roberto deverá solicitar, nos próprios autos da ação penal, a liberação de até 20% dos bens bloqueados, exclusivamente para o reembolso de gastos com a defesa.",
        "Em virtude da supremacia do interesse público, Roberto não fará jus à liberação de qualquer valor tornado indisponível, até que sobrevenha eventual decisão promovendo o desbloqueio do patrimônio de Juvenal.",
        "Em virtude do caráter alimentar dos honorários advocatícios, caso apresente o respectivo contrato nos autos, Roberto fará jus à liberação dos bens bloqueados até a completa satisfação da verba contratada, ainda que isso implique o esvaziamento do bloqueio judicial."
      ],
      "answer": 0,
      "explanation": "O art. 24-A do Estatuto da OAB garante, no bloqueio universal do patrimônio do cliente, a liberação de até 20% dos bens bloqueados para honorários e reembolso de gastos com a defesa.",
      "optionExplanations": [
        "",
        "A liberação abrange honorários e gastos, não só gastos.",
        "A lei prevê expressamente a liberação parcial, sem aguardar o desbloqueio total.",
        "O limite legal é de até 20%, não a satisfação integral da verba."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-004",
      "subject": "Ética Profissional",
      "topic": "Impedimentos e incompatibilidades",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 5) Pedro, advogado regularmente inscrito na OAB, foi eleito Deputado Federal e deseja continuar exercendo a advocacia, patrocinando causas contra a Caixa Econômica Federal. Ele também cogita a possibilidade de concorrer ao cargo de Presidente da Câmara dos Deputados. Com base nas disposições do Estatuto da OAB, assinale a afirmativa correta sobre a possibilidade de Pedro continuar advogando.",
      "options": [
        "Caso Pedro seja eleito Presidente da Câmara dos Deputados, ele ficará impedido de atuar em causas contra a Caixa Econômica Federal, mas poderá advogar em causas particulares.",
        "Pedro, na condição de Deputado Federal, poderá advogar contra a Caixa Econômica Federal, desde que seja em causa própria, tendo em vista que o impedimento se aplica apenas a causas de terceiros.",
        "Como Deputado Federal, Pedro está impedido de exercer a advocacia contra a Caixa Econômica Federal, mas pode atuar em causas que não envolvam entes públicos ou concessionárias de serviço público.",
        "Pedro, como Deputado Federal, estará em situação de incompatibilidade total com o exercício da advocacia e não poderá atuar como advogado em nenhuma causa, mesmo em processos particulares."
      ],
      "answer": 2,
      "explanation": "Membros do Poder Legislativo são impedidos de advogar contra ou a favor de pessoas jurídicas de direito público, empresas públicas, sociedades de economia mista, fundações públicas, entidades paraestatais e concessionárias ou permissionárias de serviço público (art. 30, II, do Estatuto da OAB). A Caixa Econômica Federal é empresa pública federal; o impedimento é parcial, não incompatibilidade total.",
      "optionExplanations": [
        "Membro da Mesa do Legislativo tem incompatibilidade total, mesmo em causa própria (art. 28, I).",
        "O impedimento alcança a advocacia contra a empresa pública, sem exceção para causa própria.",
        "",
        "Deputado Federal sofre impedimento parcial, não incompatibilidade total."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-024",
      "subject": "Ética Profissional",
      "topic": "Atividades privativas da advocacia — habeas corpus",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 6) Afonso, condenado por tráfico de drogas, cumpre pena dividindo cela com Rodrigo, preso preventivamente há mais de dois anos, sem que a instrução do processo por roubo a que responde tenha sido concluída. Indignado com a situação de Rodrigo, Afonso, que não tem formação jurídica, mas sempre foi habilidoso com a escrita, decide redigir um pedido de habeas corpus em folha de caderno, à mão, em favor de seu companheiro de cela. Considerando o disposto no Estatuto da Ordem dos Advogados do Brasil (EOAB), assinale a afirmativa correta.",
      "options": [
        "A impetração de habeas corpus é atividade privativa de advogado regularmente inscrito na OAB, não podendo ser realizada por um leigo, ainda que em defesa de direitos fundamentais.",
        "Afonso poderá redigir e impetrar o habeas corpus em favor de Rodrigo, pois a impetração desse remédio constitucional não está incluída entre as atividades privativas da advocacia.",
        "Afonso somente poderia impetrar o habeas corpus se comprovasse que não havia advogado disponível para atuar no caso de Rodrigo.",
        "A impetração de habeas corpus é vedada para leigos quando se trata de crimes graves, como roubo, exigindo obrigatoriamente a atuação de advogado."
      ],
      "answer": 1,
      "explanation": "O art. 1º, § 1º, do Estatuto da OAB exclui a impetração de habeas corpus das atividades privativas da advocacia; qualquer pessoa pode impetrá-lo, em favor próprio ou de terceiro (art. 654 do CPP).",
      "optionExplanations": [
        "Errada: o habeas corpus é exceção expressa à privatividade da advocacia.",
        "Correta: art. 1º, § 1º, do Estatuto da OAB.",
        "Errada: não se exige comprovação de indisponibilidade de advogado.",
        "Errada: a gravidade do crime não veda a impetração por leigo."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-025",
      "subject": "Ética Profissional",
      "topic": "Prerrogativas do advogado — comunicação com o preso",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 7) Aurélio, advogado regularmente inscrito na OAB, recebeu uma ligação urgente da família de Adalberto, seu amigo de infância, informando que este havia sido preso em flagrante, acusado da prática de homicídio. Preocupado com a situação, Aurélio dirigiu-se à Delegacia de Polícia para conversar com Adalberto e prestar-lhe assistência jurídica. No entanto, o Delegado Moisés negou o pedido de Aurélio para se comunicar pessoal e reservadamente com Adalberto, justificando a negativa pela gravidade do crime e pela ausência de procuração formal outorgada ao advogado. Sobre a hipótese narrada, com base no Estatuto da OAB, assinale a afirmativa correta.",
      "options": [
        "A negativa do Delegado foi legítima, uma vez que, em razão da gravidade do crime de homicídio, é admissível limitar a comunicação do advogado com o preso.",
        "A comunicação de Aurélio com Adalberto só poderia ocorrer mediante a apresentação de procuração assinada, conforme exigido para a assistência jurídica em casos graves.",
        "A atuação de Aurélio é ilegal, pois a advocacia em favor de amigos próximos caracteriza conflito ético-profissional que inviabiliza a assistência jurídica.",
        "A negativa do Delegado foi ilegal, pois Aurélio tem direito de comunicar-se pessoal e reservadamente com Adalberto, mesmo sem procuração, conforme previsto no Estatuto da OAB."
      ],
      "answer": 3,
      "explanation": "É direito do advogado comunicar-se pessoal e reservadamente com seus clientes, mesmo sem procuração, quando estes se acharem presos, detidos ou recolhidos (art. 7º, III, do Estatuto da OAB). A gravidade do crime não afasta a prerrogativa.",
      "optionExplanations": [
        "Errada: a gravidade do delito não autoriza limitar a prerrogativa.",
        "Errada: a comunicação com o preso dispensa procuração.",
        "Errada: amizade com o cliente não gera conflito impeditivo.",
        "Correta: art. 7º, III, do Estatuto da OAB."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-005",
      "subject": "Ética Profissional",
      "topic": "Infrações e sanções disciplinares",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 8) Antônio, advogado experiente e com extensa carteira de clientes, decidiu fazer uso de instrumentos de inteligência artificial generativa para auxiliá-lo na elaboração de peças processuais. Apesar da revisão posterior, com assessoramento de seu estagiário, dos textos produzidos pela nova tecnologia, determinado Magistrado notifica-o para prestar esclarecimentos acerca de recurso interposto de forma manifestamente incabível. Ao ler a peça, Antônio identifica que foram citadas doutrina e jurisprudência de forma deturpada, em situação que poderia confundir o adversário ou iludir o Juiz da causa. Sobre esse contexto, de acordo com o Estatuto da Ordem dos Advogados do Brasil, assinale a afirmativa correta.",
      "options": [
        "Por não ter agido de forma dolosa, Antônio não poderá sofrer qualquer sanção disciplinar, uma vez que o advogado não é responsável pelos atos praticados com culpa.",
        "Em razão da gravidade da situação, após o devido processo disciplinar, Antônio poderá ser apenado com a suspensão do exercício da advocacia por período que poderá variar de 30 dias a 12 meses.",
        "A Antônio poderá ser aplicada a pena de censura, a qual pode ser convertida em advertência, em ofício reservado, sem registro nos seus assentamentos, quando estiver presente circunstância atenuante.",
        "Caso se trate de situação reincidente, Antônio poderá ser apenado com a sanção de exclusão, devendo ser cancelada sua inscrição na Ordem dos Advogados do Brasil."
      ],
      "answer": 2,
      "explanation": "Deturpar citação doutrinária ou julgado para confundir o adversário ou iludir o juiz é infração disciplinar (art. 34, XIV, do Estatuto da OAB), punida com censura (art. 36, I), conversível em advertência reservada havendo atenuante (art. 36, parágrafo único). O uso de IA não afasta a responsabilidade do advogado pela peça que assina.",
      "optionExplanations": [
        "O advogado responde também por culpa; a ausência de dolo não exclui a sanção.",
        "A infração do art. 34, XIV, é punida com censura, não suspensão.",
        "",
        "Exclusão exige hipóteses próprias do art. 38, não mera reincidência nessa infração."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-026",
      "subject": "Filosofia do Direito",
      "topic": "Positivismo jurídico — Escola da Exegese",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 9) Entre as diferentes correntes do positivismo jurídico, a Escola da Exegese destacou-se, sobretudo, por seus estudos em torno do Código de Napoleão. O jusfilósofo Miguel Reale, em seu livro Filosofia do Direito, afirma que, segundo essa escola, a evolução do Direito somente poderia se operar por meio do processo legislativo. Assinale a opção que, de acordo com Reale no livro em referência, apresenta a tese fundamental da Escola da Exegese.",
      "options": [
        "É a exegese da constituição que pode oferecer aos juristas a compreensão do ideal de justiça, que vincula e limita a liberdade de conformação legislativa da autoridade política.",
        "O Direito, por excelência, é revelado pelas leis, que são normas gerais escritas e emanadas pelo Estado, constitutivas de direito e instauradoras de faculdades e obrigações.",
        "A lei é o instrumento que revela os valores e princípios que são logicamente anteriores e eticamente superiores ao Estado e que conformam e estruturam o direito positivo.",
        "A interpretação da lei é a atividade essencial do jurista, que deve realizá-la buscando a vontade da lei em si, seus fins sociais e as exigências do bem comum, de modo a assegurar a própria evolução do direito."
      ],
      "answer": 1,
      "explanation": "Para a Escola da Exegese, na leitura de Miguel Reale, o Direito se identifica com a lei escrita emanada do Estado: normas gerais constitutivas de direitos e obrigações, cabendo ao jurista apenas interpretá-la, sem criar direito fora do processo legislativo.",
      "optionExplanations": [
        "Errada: não é a exegese constitucional voltada ao ideal de justiça a tese da escola.",
        "Correta: o Direito é revelado pelas leis estatais escritas.",
        "Errada: valores anteriores e superiores ao Estado remetem ao jusnaturalismo, oposto ao positivismo exegético.",
        "Errada: buscar fins sociais e bem comum é concepção posterior, estranha ao formalismo exegético."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-027",
      "subject": "Filosofia do Direito",
      "topic": "Kant — dignidade da pessoa humana",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 10) Segundo Kant, em seu livro Fundamentação da Metafísica dos Costumes, cada indivíduo, como ser moral, possui uma dignidade que lhe é própria. Assinale a afirmativa que, segundo Kant, no livro em referência, mostra como a dignidade deve ser entendida.",
      "options": [
        "Como o conjunto dos direitos fundamentais que devem ser assegurados pelo Estado e que permitem a cada indivíduo o exercício de sua plena cidadania.",
        "Como o valor moral da humanidade que, por isso mesmo, deve ser sempre posto em cálculo ou confronto com qualquer coisa que possua um preço, a fim de se verificar o que deve prevalecer.",
        "Como o valor do trabalho livre de uma pessoa no processo de transformação da natureza em bens de consumo úteis à existência e ao desenvolvimento econômico e moral da sociedade.",
        "Como aquilo que não possui um preço – valor relativo –, mas um valor íntimo, ou seja, uma condição graças à qual algo deve ser considerado um fim em si mesmo."
      ],
      "answer": 3,
      "explanation": "Em Kant, o que tem preço pode ser substituído por equivalente; o que está acima de todo preço, sem equivalente, tem dignidade. A pessoa, como ser racional, é fim em si mesma, dotada de valor íntimo absoluto.",
      "optionExplanations": [
        "Errada: Kant não define dignidade como catálogo estatal de direitos fundamentais.",
        "Errada: dignidade não entra em cálculo ou confronto com o que tem preço.",
        "Errada: não se confunde com o valor do trabalho livre.",
        "Correta: valor íntimo, sem preço, de quem é fim em si mesmo."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-028",
      "subject": "Direito Constitucional",
      "topic": "Ação popular — legitimidade",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 11) O Presidente da República, por ter alegadamente atuado com o intuito de beneficiar pessoas de seu círculo de amizades pessoais, é acusado de influir diretamente no resultado de uma grande licitação, cujo procedimento ocorreu em órgão do Ministério X. Enzo, francês nato e naturalizado brasileiro, com candidatura deferida para disputar a eleição para vereador no Município em que reside, resolve consultá-lo(a), como advogado(a), para saber se ele poderia ajuizar uma ação constitucional para anular a referida licitação e para preservar a intangibilidade do patrimônio público, bem como a integridade do princípio da moralidade administrativa. Analisando a narrativa à luz do sistema jurídico-constitucional, assinale a afirmativa que apresenta, corretamente, a solução para o caso em tela.",
      "options": [
        "Enzo, por ser francês nato, não tem legitimidade ativa para ajuizar ação constitucional com o objetivo almejado, mas pode impetrar um mandado de segurança perante o Superior Tribunal de Justiça para sustar a eficácia do ato.",
        "Enzo, na qualidade de cidadão brasileiro, pode ajuizar uma ação popular perante o Supremo Tribunal Federal.",
        "Enzo, no exercício de direito fundamental, pode ajuizar uma ação civil pública com o objetivo de proteger o interesse difuso de uma Administração Pública proba.",
        "Enzo, por ser naturalizado brasileiro e ostentar a qualidade de cidadão, pode ajuizar uma ação popular perante o Juízo competente de primeiro grau."
      ],
      "answer": 3,
      "explanation": "Qualquer cidadão é parte legítima para propor ação popular que vise anular ato lesivo ao patrimônio público ou à moralidade administrativa (art. 5º, LXXIII, da CF). O brasileiro naturalizado em gozo dos direitos políticos é cidadão; a ação tramita, em regra, no juízo de primeiro grau competente, sem foro no STF para ato do Presidente nessa via.",
      "optionExplanations": [
        "Errada: o naturalizado cidadão tem legitimidade para a ação popular.",
        "Errada: não há competência originária do STF para a ação popular no caso.",
        "Errada: a ação civil pública não é legitimada ao cidadão individualmente.",
        "Correta: cidadão naturalizado, ação popular no primeiro grau."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-006",
      "subject": "Direito Constitucional",
      "topic": "Precatórios alimentares",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 12) João, pessoa com deficiência, beneficiária de pensão alimentícia devida pelo Estado Beta, ingressou com ação judicial para receber valores atrasados. Após desfecho favorável a João, o Poder Judiciário determinou que o pagamento dos débitos alimentares em precatórios seja efetuado, de acordo com a ordem cronológica de apresentação, sem estabelecer qualquer prioridade para João. Com base na situação descrita e no sistema jurídico-constitucional brasileiro, assinale a opção que apresenta, corretamente, o esclarecimento que você, como advogado(a), daria a João.",
      "options": [
        "João, por ser pessoa com deficiência, tem preferência no recebimento de precatórios referentes a débitos alimentares, independentemente do montante dos valores devidos.",
        "As pessoas com deficiência, como João, tal como outras classes de pessoas, têm preferência no recebimento de precatórios referentes a débitos alimentares, observados os balizamentos estabelecidos pela ordem jurídica.",
        "A pessoa com deficiência tem preferência absoluta, em relação a qualquer outro credor, no recebimento de precatórios e dívidas de pequeno valor, somente em casos de débitos alimentares de até cinco salários mínimos.",
        "A preferência no recebimento de precatórios não se aplica a débitos alimentares, mesmo que se trate de pessoa com deficiência, considerando que todos os credores têm a mesma necessidade vital."
      ],
      "answer": 1,
      "explanation": "O art. 100, § 2º, da CF assegura pagamento preferencial dos débitos alimentares a idosos, pessoas com deficiência e portadores de doença grave, até o limite de três vezes o valor das obrigações de pequeno valor, observada a ordem jurídica.",
      "optionExplanations": [
        "A preferência tem limite de valor constitucional, não é ilimitada.",
        "",
        "O limite é de três vezes a obrigação de pequeno valor, e não há preferência absoluta sobre todos os credores.",
        "A CF prevê expressamente a preferência para débitos alimentares dessas classes."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-029",
      "subject": "Direito Constitucional",
      "topic": "Ordem econômica — redução das desigualdades regionais",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 13) Em razão de fenômenos climáticos que vêm ocorrendo de forma reiterada nos últimos anos, os Estados de determinada região do país vêm sofrendo grandes perdas econômicas, o que acentua o desequilíbrio socioeconômico em relação às demais regiões do país. Por haver no plano federal o entendimento de serem necessárias medidas que incentivem as atividades econômicas da região prejudicada, surgiu a proposta para que bancos estatais concedessem juros favorecidos para financiar atividades consideradas prioritárias para a região. A essa proposta se opôs o Governador do Estado Beta, que, entendendo haver inconstitucionalidade nela, solicitou aconselhamento jurídico ao seu corpo de advogados. Sobre a hipótese, segundo a perspectiva jurídico-constitucional brasileira, assinale a opção que apresenta, corretamente, a orientação recebida.",
      "options": [
        "O governador do Estado Beta está correto, em razão da violação ao princípio da igualdade de tratamento entre as regiões de um Estado Federal.",
        "A medida encontra respaldo constitucional por ser o combate às desigualdades regionais um objetivo fundamental da República.",
        "A proposta de bancos estatais oferecerem juros favorecidos afronta a ordem constitucional, mesmo que seja lícito combater as desigualdades regionais.",
        "O combate às desigualdades regionais não configura tema de índole constitucional, sendo seu enfrentamento delineado pela via legal, conforme a opção política do legislador."
      ],
      "answer": 1,
      "explanation": "Garantir o desenvolvimento nacional e reduzir as desigualdades sociais e regionais são objetivos fundamentais da República (art. 3º, II e III, da CF), e a redução das desigualdades regionais é princípio da ordem econômica (art. 170, VII). Juros favorecidos para região prejudicada concretizam esse mandamento, sem violar a igualdade federativa, que admite tratamento diferenciado para compensar desequilíbrios.",
      "optionExplanations": [
        "Errada: a igualdade entre entes federados não impede políticas regionais compensatórias.",
        "Correta: arts. 3º, III, e 170, VII, da CF.",
        "Errada: o instrumento é compatível com o objetivo constitucional.",
        "Errada: o tema tem expressa previsão constitucional."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-007",
      "subject": "Direito Constitucional",
      "topic": "Convocação de Ministro de Estado",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 14) A Comissão Parlamentar Permanente da Câmara dos Deputados convocou um Ministro de Estado para prestar esclarecimentos sobre um episódio ocorrido em sua pasta. O Ministro consultou você, na condição de profissional designado(a) para prestar assessoria jurídica à pasta, se ele deveria mesmo ir, já que não se tratava de uma Comissão Parlamentar de Inquérito (CPI), que possuiria poderes de investigação próprios das autoridades judiciais. Com base na situação descrita e no sistema jurídico-constitucional brasileiro de 1988, assinale a afirmativa correta.",
      "options": [
        "O Ministro de Estado deve comparecer, mesmo não se tratando de uma convocação realizada por CPI, pois a Comissão Parlamentar Permanente da Câmara dos Deputados tem, de acordo com a CRFB/88, competência para convocá-lo.",
        "A CRFB/88 estabelece que o Ministro de Estado, como autoridade do Poder Executivo Federal, não pode ser convocado para prestar esclarecimentos à Comissão Parlamentar Permanente, sob pena de afronta ao princípio da separação dos Poderes.",
        "Assiste razão ao Ministro de Estado, porque, para prestar esclarecimentos a respeito de episódio ocorrido em sua pasta, ele só pode ser convocado por CPI, que possui poderes próprios das autoridades judiciais, incluindo o de tomar depoimentos de autoridades.",
        "Como o Ministro de Estado goza das mesmas imunidades do Presidente da República, já que atua por delegação desse último agente, não pode ser convocado por Comissão Parlamentar Permanente para prestar esclarecimentos sobre episódio ocorrido em sua pasta."
      ],
      "answer": 0,
      "explanation": "O art. 50 da CF autoriza a Câmara, o Senado e suas comissões a convocar Ministro de Estado para prestar informações sobre assunto previamente determinado, sob pena de crime de responsabilidade a ausência sem justificação adequada. Não é necessária CPI.",
      "optionExplanations": [
        "",
        "A convocação é instrumento de controle legislativo previsto na CF, sem afronta à separação de Poderes.",
        "Comissões permanentes também podem convocar, pelo art. 50 da CF.",
        "Ministro não goza das imunidades do Presidente da República."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-008",
      "subject": "Direito Constitucional",
      "topic": "Inviolabilidade do domicílio",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 15) Durante um violento temporal, em que as chuvas torrenciais poderiam levar ao desabamento de uma casa, os bombeiros militares ingressaram em um domicílio, sem o consentimento do morador, à noite, para socorrer as pessoas que estavam no imóvel. Posteriormente, o morador propôs ação indenizatória por danos morais em face do ente federativo ao qual os bombeiros militares estavam vinculados, argumentando que o referido ingresso fora ilícito. Sobre a hipótese narrada, com base no sistema constitucional brasileiro, assinale a afirmativa correta.",
      "options": [
        "A medida adotada pelos bombeiros militares, a despeito da boa intenção deles, foi incorreta, pois o domicílio é inviolável, o que pressupõe a autorização do morador para que pudessem ingressar no local e prestar socorro.",
        "A ação indenizatória não prosperará, pois os bombeiros militares, diante do desastre iminente, não precisam de consentimento do morador do imóvel para prestar socorro.",
        "A despeito do direito à inviolabilidade do domicílio não ser absoluto, o consentimento do morador somente pode ser dispensado por determinação judicial, logo a ação dos bombeiros foi ilícita.",
        "Houve desproporcionalidade na atuação dos agentes, o que permite a condenação do ente federativo na ação indenizatória, visto que a prestação de socorro, sem consentimento do morador, só pode ocorrer durante o dia."
      ],
      "answer": 1,
      "explanation": "O art. 5º, XI, da CF permite o ingresso no domicílio sem consentimento em caso de flagrante delito, desastre ou para prestar socorro, a qualquer hora. O ingresso dos bombeiros foi lícito.",
      "optionExplanations": [
        "Desastre e socorro dispensam consentimento do morador.",
        "",
        "Determinação judicial é exigida para busca, durante o dia; socorro dispensa ordem judicial.",
        "Socorro e desastre autorizam ingresso também à noite."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-030",
      "subject": "Direito Constitucional",
      "topic": "Controle de constitucionalidade — decreto autônomo",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 16) O Presidente da República emitiu decreto autônomo, disciplinando a organização e o funcionamento da Administração Federal. O Senador da República Joelson Cruz, Presidente do Partido Político Beta, entende que esse decreto viola a Constituição da República, além de contrariar o interesse público. Por essa razão, pretende que o seu Partido ajuíze uma ação, pela via do controle concentrado de constitucionalidade, contra o ato presidencial. Todavia, por não ter formação jurídica, procura os advogados do Partido Político Beta, a fim de que lhe instruam sobre a melhor maneira de concretizar o seu intento. Diante disso, considerando o que estabelece o sistema jurídico-constitucional brasileiro, os advogados informaram, corretamente, que o decreto autônomo",
      "options": [
        "deve ser atacado com o ajuizamento de ação popular, por se tratar de ato do Poder Executivo e em razão dos objetivos desejados pelo Senador Joelson Cruz.",
        "não se submete ao controle concentrado de constitucionalidade, pois esse tipo de diploma não possui natureza normativa, apresentando natureza mandamental.",
        "pode ser objeto de ação direta de inconstitucionalidade, por ser um diploma normativo que busca seu fundamento de validade diretamente na Constituição da República.",
        "só pode ser objeto de apreciação por meio de arguição de descumprimento de preceito fundamental, pois esse é o instrumento adequado para impugnar atos administrativos do Poder Executivo."
      ],
      "answer": 2,
      "explanation": "O decreto autônomo do art. 84, VI, da CF retira seu fundamento de validade diretamente da Constituição, sem intermediação legal; por isso, se contrariar a Constituição, cabe ADI (art. 102, I, a), e partido político com representação no Congresso é legitimado (art. 103, VIII).",
      "optionExplanations": [
        "Errada: ação popular não é a via do controle concentrado pretendido.",
        "Errada: o decreto autônomo tem natureza normativa primária.",
        "Correta: fundamento direto na Constituição autoriza a ADI.",
        "Errada: havendo ADI cabível, não é caso de ADPF subsidiária."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-031",
      "subject": "Direitos Humanos",
      "topic": "Sistema global de proteção — Convenção sobre Genocídio",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 17) Na condição de advogado(a), você é procurado(a) por uma Organização não Governamental que atua na defesa e proteção dos Direitos Humanos de grupos minoritários no Brasil. A entidade solicita esclarecimentos quanto aos mecanismos de que dispõe para levar ao conhecimento das instâncias competentes, no âmbito do sistema global de proteção dos Direitos Humanos, uma situação que entende violar a Convenção para a Prevenção e a Repressão do Crime de Genocídio, com o objetivo de responsabilizar o Estado brasileiro. Nesse contexto, você deve esclarecer que, para a obtenção da finalidade pretendida, dentre os mecanismos existentes em nível global, as Organizações não Governamentais podem submeter o caso em questão diretamente à apreciação",
      "options": [
        "da Corte Internacional de Justiça.",
        "do Tribunal Penal Internacional.",
        "do Conselho de Direitos Humanos das Nações Unidas.",
        "do Alto Comissariado das Nações Unidas para os Direitos Humanos."
      ],
      "answer": 2,
      "explanation": "No sistema global, ONGs podem apresentar comunicações e informações ao Conselho de Direitos Humanos da ONU (procedimento de reclamações e procedimentos especiais). A Corte Internacional de Justiça só é acessível a Estados, e o Tribunal Penal Internacional julga pessoas, não Estados.",
      "optionExplanations": [
        "Errada: só Estados podem litigar perante a Corte Internacional de Justiça.",
        "Errada: o TPI exerce jurisdição sobre pessoas naturais, não sobre o Estado brasileiro.",
        "Correta: o Conselho de Direitos Humanos recebe comunicações de ONGs.",
        "Errada: o Alto Comissariado não é instância de apreciação de casos submetidos por ONGs."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-009",
      "subject": "Direitos Humanos",
      "topic": "Direito à educação e sistema interamericano",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 18) Na condição de advogado(a), você foi procurado por um grupo de mães de crianças entre 6 e 10 anos que tentaram, sem sucesso, matricular seus filhos na rede básica de ensino. Elas alegam que já envidaram todos os esforços no âmbito administrativo, sendo-lhes sempre apresentada a justificativa da inexistência de vagas. Considerando a situação hipotética em questão, assinale a afirmativa correta.",
      "options": [
        "Caso seja demonstrada a inércia do Estado em prover o efetivo acesso ao ensino de primeiro grau, comprovando-se ainda que a situação foi devidamente submetida ao crivo do Poder Judiciário local, esgostados todos os recursos cabíveis, frustada a obtenção de tutela eficaz, o caso poderá ser submetido diretamente pelas vítimas à análise da Comissão Interamericana de Direitos Humanos.",
        "De acordo com a interpretação fixada pelo Supremo Tribunal Federal em relação ao direito à educação, em razão do seu desenvolvimento progressivo, não se pode configurá-lo como típico direito subjetivo, cujo efetiva implementação possa ser determinada por decisão judicial.",
        "Apesar de o direito à educação, em razão da sua natureza social, estar previsto no Protocolo Adicional de São Salvador, no âmbito do Sistema Regional Americano de Proteção dos Direitos Humanos foram previstos meios próprios para sua proteção, não sendo possível a utilização do sistema de petições individuais regulado pela Convenção Americana sobre Direitos Humanos.",
        "Em razão de o Brasil não ter ratificado o Protocolo Adicional de São Salvador, o caso em questão não poderá ser submetido aos órgãos integrantes do Sistema Regional Americano de Proteção dos Direitos Humanos."
      ],
      "answer": 0,
      "explanation": "Esgotados os recursos internos sem tutela eficaz, as vítimas podem peticionar diretamente à Comissão Interamericana de Direitos Humanos (art. 44 da Convenção Americana). O STF reconhece a educação básica como direito subjetivo exigível judicialmente, e o Brasil ratificou o Protocolo de São Salvador.",
      "optionExplanations": [
        "",
        "O STF trata o acesso à educação básica como direito subjetivo de eficácia plena.",
        "A via da petição individual à Comissão é cabível após o esgotamento interno.",
        "O Brasil ratificou o Protocolo Adicional de São Salvador."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-032",
      "subject": "Direito Eleitoral",
      "topic": "Investigação judicial eleitoral — competência",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 19) Maria estava concorrendo ao cargo de Governadora do Estado Alfa. No decorrer da campanha, obteve prova documental e testemunhal de que Joana, sua adversária direta na disputa, praticara abuso do poder econômico. Por essa razão, solicitou a você, como advogado(a), que a representasse à Justiça Eleitoral para a abertura de investigação judicial eleitoral. Assinale a opção que indica, corretamente, a quem deve ser encaminhada a petição.",
      "options": [
        "A um dos Juízes Eleitorais em atuação no Estado Alfa.",
        "Ao Presidente do Tribunal Regional Eleitoral, que deve apreciar os fatos.",
        "À livre distribuição do Tribunal Regional Eleitoral, que deve apreciar os fatos.",
        "Ao Corregedor Regional do Tribunal Regional Eleitoral, que deve apreciar os fatos."
      ],
      "answer": 3,
      "explanation": "Nas eleições estaduais, a investigação judicial eleitoral por abuso de poder (art. 22 da LC nº 64/1990) é da competência do Corregedor Regional Eleitoral, a quem a petição deve ser dirigida.",
      "optionExplanations": [
        "Errada: eleição para Governador não é da competência do juiz eleitoral de primeiro grau.",
        "Errada: a competência é do Corregedor Regional, não do Presidente do TRE.",
        "Errada: não há livre distribuição; a lei atribui a competência ao Corregedor.",
        "Correta: art. 22 da LC nº 64/1990."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-033",
      "subject": "Direito Eleitoral",
      "topic": "Captação ilícita de sufrágio",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 20) No curso da campanha eleitoral, João, candidato ao cargo de Prefeito Municipal, doou três sacos de cimento a Pedro, sob o compromisso de que este nele votaria. Ao tomar conhecimento dos fatos, Ana, candidata ao mesmo cargo, procurou você, como advogado(a), e solicitou que fosse ajuizada a ação cabível, de modo que o registro ou o diploma de João fosse cassado. Assinale a opção que indica, corretamente, a ação cabível no caso.",
      "options": [
        "Ação de impugnação do registro, que pode ser ajuizada até a data da eleição.",
        "Recurso contra a expedição de diploma, que pode ser ajuizada até três dias após a diplomação.",
        "Ação penal por ato de corrupção eleitoral, que pode ser ajuizada até fluir o prazo prescricional.",
        "Representação por captação ilícita de sufrágio, que pode ser ajuizada até a data da diplomação."
      ],
      "answer": 3,
      "explanation": "Doar bem em troca de voto configura captação ilícita de sufrágio (art. 41-A da Lei nº 9.504/1997), punível com multa e cassação do registro ou do diploma, mediante representação ajuizável até a data da diplomação.",
      "optionExplanations": [
        "Errada: a impugnação ao registro trata de inelegibilidade e tem prazo próprio, anterior à eleição.",
        "Errada: o recurso contra a expedição de diploma tem hipóteses taxativas e não é a via do art. 41-A.",
        "Errada: a ação penal não cassa registro ou diploma, como pretendido.",
        "Correta: representação do art. 41-A da Lei das Eleições, até a diplomação."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-034",
      "subject": "Direito Internacional",
      "topic": "Jurisdição nacional — dano à imagem no Brasil",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 21) Uma artista brasileira, que protagoniza filmes nos Estados Unidos, foi filmada em uma casa de festas no Brasil em estado de embriaguez e o vídeo foi postado por um portal de notícias americano. O vídeo “viralizou” e teve grande repercussão no Brasil. Com receio de prejudicar sua carreira com a exposição negativa de sua imagem, ela decidiu ajuizar uma ação no Brasil contra o portal de notícias, que tem sua sede nos Estados Unidos. Nesse cenário, com base nos limites da jurisdição nacional estabelecidos no Código de Processo Civil, assinale a afirmativa correta.",
      "options": [
        "A autoridade judiciária brasileira não é competente para julgar a ação, porque o réu é pessoa jurídica estrangeira.",
        "A autoridade judiciária brasileira é competente para julgar a ação, porque a autora tem nacionalidade brasileira.",
        "A autoridade judiciária brasileira tem competência para processar e julgar a ação, porque os danos à imagem ocorreram no Brasil.",
        "A autoridade brasileira deve remeter o caso, por carta rogatória, à justiça norte-americana, tendo em vista que o portal de notícias é sediado nos Estados Unidos."
      ],
      "answer": 2,
      "explanation": "Compete à autoridade judiciária brasileira processar e julgar ações em que o fundamento seja fato ocorrido ou ato praticado no Brasil (art. 21, III, do CPC); o dano à imagem se consumou no Brasil, onde o vídeo repercutiu, ainda que o réu seja estrangeiro.",
      "optionExplanations": [
        "Errada: ser o réu estrangeiro não afasta a jurisdição brasileira nas hipóteses do art. 21 do CPC.",
        "Errada: a nacionalidade da autora, por si só, não é o fundamento da competência.",
        "Correta: fato e dano ocorridos no Brasil (art. 21, III, do CPC).",
        "Errada: carta rogatória é instrumento de cooperação, não de remessa da causa ao exterior."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-035",
      "subject": "Direito Internacional",
      "topic": "Cooperação jurídica internacional — Convenção da Haia sobre Provas",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 22) A cooperação jurídica internacional é uma modalidade formal de solicitar a outro país uma medida judicial, investigativa ou administrativa para um caso concreto. Esforçando-se para facilitar a cooperação jurídica nos casos de litígios e disputas internacionais, o Brasil aderiu à Convenção da Haia sobre a Obtenção de Provas no Estrangeiro em Matéria Civil ou Comercial (Convenção da Haia sobre Provas), promulgada pelo Decreto nº 9.039, de 27 de abril de 2017. Sobre a obtenção de provas no exterior, assinale a afirmativa correta.",
      "options": [
        "A tramitação do pedido de cooperação jurídica internacional para a obtenção de prova no exterior apenas poderá ser feita com base em acordo internacional vigente entre o Brasil e o Estado Requerido.",
        "A Convenção da Haia sobre a Obtenção de Provas no Estrangeiro em matéria civil e comercial prevê que a autoridade judicial deve aplicar integralmente a legislação do Estado Requerente no que diz respeito às formalidades a serem seguidas na obtenção da prova.",
        "O cumprimento da Carta Rogatória em que se requer à autoridade competente de um Estado Contratante a obtenção de provas só poderá ser recusado quando, no Estado Requerido, o cumprimento não estiver no âmbito das atribuições do Poder Judiciário ou quando o Estado Requerido considerá-lo prejudicial à sua soberania ou segurança.",
        "Cada Estado Contratante designará uma Autoridade Central para receber as Cartas Rogatórias procedentes de autoridade judiciária de outro Estado Contratante e de transmiti-las à autoridade competente para cumprimento. A organização dessa Autoridade Central deve ser a mesma em todos os Estados signatários da Convenção da Haia sobre Provas, sem a possibilidade de cada um legislar sobre essa organização."
      ],
      "answer": 2,
      "explanation": "O art. 12 da Convenção da Haia sobre Provas só admite recusa de cumprimento da carta rogatória quando a execução não estiver nas atribuições do Judiciário do Estado requerido ou for prejudicial à sua soberania ou segurança.",
      "optionExplanations": [
        "Errada: a cooperação também pode se dar por reciprocidade, sem tratado (art. 26 do CPC).",
        "Errada: em regra aplicam-se as formalidades do Estado requerido, salvo pedido de método especial compatível.",
        "Correta: hipóteses taxativas de recusa do art. 12 da Convenção.",
        "Errada: cada Estado organiza sua Autoridade Central conforme seu direito interno."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-010",
      "subject": "Direito Financeiro",
      "topic": "Lei de Responsabilidade Fiscal — despesa com pessoal",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 23) O Estado Beta, no último ano, ultrassou o limite de despesa total de pessoal, que, segundo a Lei de Responsabilidade Fiscal (LRF), é de, no máximo, 60% da Receita Corrente Líquida (RCL). Por falta de gestão responsável, apesar de os demais Poderes e órgãos autônomos terem se enquadrado dentro dos respectivos percentuais fixados como limites individuais, o Poder Executivo Estadual ainda não conseguiu alcançar a redução determinada pela própria LRF, dentro do prazo por ela estipulado, para atender ao percentual máximo de 49% da RCL, fixado como limite individual de despesas com pessoal para o Poder Executivo Estadual. Diante desse cenário, à luz da Lei de Responsabilidade Fiscal, o Poder Executivo estadual não poderá",
      "options": [
        "realizar qualquer operação de crédito, apenas.",
        "receber transferências voluntárias (exceto nas áreas de educação, saúde e assistência social), mas poderá obter garantia de outro ente, bem como poderá contratar operações de crédito.",
        "obter garantia de outro ente, nem contratar operações de crédito, ressalvadas as que visem à redução das despesas com pessoal, mas poderá receber transferências voluntárias em quaisquer áreas.",
        "receber transferências voluntárias (exceto nas áreas de educação, saúde e assistência social), nem obter garantia de outro ente, nem contratar operações de crédito, ressalvadas as destinadas ao pagamento da dívida mobiliária e as que visem à redução das despesas com pessoal."
      ],
      "answer": 3,
      "explanation": "Não alcançada a redução no prazo, o art. 23, § 3º, da LRF veda ao ente receber transferências voluntárias (exceto educação, saúde e assistência social), obter garantia e contratar operações de crédito, ressalvadas as destinadas ao pagamento da dívida mobiliária e à redução das despesas com pessoal.",
      "optionExplanations": [
        "As vedações são mais amplas que só operações de crédito.",
        "Garantia e crédito também ficam vedados.",
        "Transferências voluntárias também ficam vedadas, fora as exceções legais.",
        ""
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-036",
      "subject": "Direito Financeiro",
      "topic": "Lei Orçamentária Anual — orçamentos que a compõem",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 24) O projeto da Lei Orçamentária Anual (LOA) de determinado ente federativo, encaminhado ao Poder Legislativo pelo Poder Executivo, prevê apenas o orçamento fiscal do referido ente. Na mensagem de encaminhamento do projeto de LOA, está esclarecido que o orçamento de investimentos das empresas em que o ente, direta ou indiretamente, detenha a maioria do capital social com direito a voto, bem como o orçamento da seguridade social do ente, será encaminhado individualmente por meio de outros projetos. Diante desse cenário, sobre esse procedimento assinale a afirmativa correta.",
      "options": [
        "Viola a regra constitucional de que o orçamento da seguridade social deve integrar a Lei de Diretrizes Orçamentárias.",
        "Não atende à regra constitucional de que a LOA compreenderá também o orçamento de investimentos e o orçamento da seguridade social.",
        "Está correto, pois apenas o orçamento fiscal compõe a LOA, devendo o orçamento de investimento e o orçamento da seguridade social serem previstos em leis próprias para cada um desses tipos de orçamentos.",
        "É inadequado em relação ao orçamento de investimentos, que deveria compor a LOA, mas é admitido em relação ao orçamento da seguridade social, que pode ser previsto em outra lei, desde que seu valor global esteja previsto na LOA."
      ],
      "answer": 1,
      "explanation": "A lei orçamentária anual compreende o orçamento fiscal, o orçamento de investimento das empresas estatais controladas e o orçamento da seguridade social (art. 165, § 5º, da CF); não podem ser remetidos em projetos separados.",
      "optionExplanations": [
        "Errada: o orçamento da seguridade social integra a LOA, não a LDO.",
        "Correta: art. 165, § 5º, I a III, da CF.",
        "Errada: os três orçamentos compõem uma única LOA.",
        "Errada: também o orçamento da seguridade social deve integrar a LOA."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-037",
      "subject": "Direito Tributário",
      "topic": "Fiscalização tributária — lei nova e fatos pretéritos",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 25) João da Silva, profissional liberal, foi notificado pela Administração Tributária Federal, em 20 de janeiro de 2023, para prestar esclarecimentos sobre possíveis rendimentos não declarados recebidos no ano de 2019. Tais rendimentos foram identificados por meio de movimentação financeira de sua conta bancária, a partir da Lei Complementar Federal nº XXX/2022, publicada em 15 de dezembro de 2022, que alterou os critérios de fiscalização, ampliando os poderes de investigação do Fisco Federal, permitindo a este acesso aos dados financeiros bancários dos contribuintes (apenas créditos e débitos) para fins de fiscalização, lançamento tributário e cobrança de Imposto sobre a Renda. Irresignado com a notificação relativa aos fatos ocorridos vários anos atrás, João consulta seu(sua) advogado(a), que emite um sucinto parecer e uma orientação jurídica. Diante desse cenário e de acordo com o Código Tributário Nacional (CTN), assinale a afirmativa correta.",
      "options": [
        "A notificação é inconstitucional por violar o princípio da irretroatividade tributária, uma vez que a referida nova lei só poderia produzir efeitos a partir da sua publicação.",
        "Por não ter respeitado a anterioridade nonagesimal, que imporia a vigência e eficácia daquela nova lei somente a partir do meio do mês de março de 2023, a notificação é indevida.",
        "A notificação é regular e atende às regras constitucionais e às do CTN, devendo João da Silva prestar os esclarecimentos quanto aos rendimentos recebidos e, se for o caso, recolher o imposto devido com os acréscimos devidos.",
        "Não poderá ocorrer lançamento tributário fundado em dados obtidos a partir de fiscalização com base na Lei Complementar nº XXX/2022, já que ela instituiu novos critérios de apuração ou processos de fiscalização depois da ocorrência do fato gerador da obrigação."
      ],
      "answer": 2,
      "explanation": "Lei que institui novos critérios de apuração ou processos de fiscalização aplica-se imediatamente, inclusive a fatos pretéritos, por ser norma procedimental (art. 144, § 1º, do CTN); não há violação à irretroatividade nem à anterioridade, que protegem a instituição/majoração do tributo, não os meios de fiscalização.",
      "optionExplanations": [
        "Errada: a irretroatividade não impede norma fiscalizatória nova sobre fatos passados.",
        "Errada: anterioridade nonagesimal não se aplica a norma de fiscalização.",
        "Correta: art. 144, § 1º, do CTN.",
        "Errada: é exatamente o contrário: o § 1º do art. 144 autoriza a aplicação imediata."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-038",
      "subject": "Direito Tributário",
      "topic": "IPTU — locatário e sujeição passiva",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 26) Um contrato de locação residencial traz cláusula expressa de que ao locatário caberá o encargo de pagar diretamente, para o Município ou a rede bancária, o IPTU incidente sobre o imóvel locado, enquanto durar o contrato de locação, devendo remeter, posteriormente, o comprovante de pagamento ao locador. Sobre a posição do locatário, à luz do Código Tributário Nacional, assinale a afirmativa correta.",
      "options": [
        "O locatário pode ser considerado contribuinte de direito quanto a este IPTU.",
        "Em caso de inadimplemento deste IPTU, o locatário não poderá ser executado pelo Município.",
        "Quanto a este IPTU, o locatário tem responsabilidade tributária por substituição ao locador.",
        "O locatário é responsável tributário por sucessão do locador quanto a este IPTU."
      ],
      "answer": 1,
      "explanation": "Contribuinte do IPTU é o proprietário, titular do domínio útil ou possuidor com animus domini (art. 34 do CTN). Cláusula contratual que transfere o encargo ao locatário vale entre as partes, mas não pode ser oposta ao Fisco (art. 123 do CTN); logo, o Município não pode executar o locatário.",
      "optionExplanations": [
        "Errada: locatário é mero detentor, não contribuinte do IPTU.",
        "Correta: arts. 34 e 123 do CTN; a convenção particular não altera a sujeição passiva perante o Fisco.",
        "Errada: não há substituição tributária do locatário prevista em lei.",
        "Errada: não há sucessão tributária nessa hipótese."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-039",
      "subject": "Direito Tributário",
      "topic": "Contribuição para iluminação pública e segurança",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 27) Visando à melhoria do serviço de iluminação pública e da segurança no Município Alfa, foi publicada lei municipal, em 20/02/2024, instituindo uma contribuição cuja arrecadação estaria vinculada ao custeio, à expansão e à melhoria do serviço de iluminação pública e de sistemas de monitoramento para a segurança e a preservação de logradouros públicos. Acerca desta lei, assinale a afirmativa correta.",
      "options": [
        "A contribuição poderia ser instituída e vinculada a todas essas finalidades, por expressa previsão constitucional.",
        "É inconstitucional a tentativa de custear a iluminação pública por espécie tributária distinta de impostos.",
        "A implantação de sistemas de monitoramento para a segurança e a preservação de logradouros públicos somente poderia ser custeada com recursos advindos de taxas, e não de uma contribuição.",
        "A implantação de sistemas de monitoramento para a segurança e a preservação de logradouros públicos somente poderia ser custeada com recursos advindos de impostos, e não de uma contribuição."
      ],
      "answer": 0,
      "explanation": "O art. 149-A da CF, com a redação da EC nº 132/2023, autoriza os Municípios a instituir contribuição para o custeio, expansão e melhoria do serviço de iluminação pública e de sistemas de monitoramento para segurança e preservação de logradouros públicos.",
      "optionExplanations": [
        "Correta: previsão expressa do art. 149-A da CF.",
        "Errada: a própria Constituição prevê a contribuição para iluminação pública.",
        "Errada: a CF admite expressamente a contribuição para monitoramento.",
        "Errada: idem; não é custeio exclusivo por impostos."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-040",
      "subject": "Direito Tributário",
      "topic": "Parcelamento de contribuições previdenciárias — limite constitucional",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 28) Nova lei federal ordinária, pretendendo oferecer uma oportunidade para que os empregadores possam quitar suas dívidas de contribuição previdenciária patronal, criou um programa de parcelamento de dívidas desse tributo em até 90 (noventa) meses. Diante desse cenário, assinale a afirmativa correta.",
      "options": [
        "A nova lei, por não ser complementar, não poderia prever o parcelamento dessas dívidas de contribuições de seguridade social.",
        "O número máximo de meses de tal parcelamento extrapola o permitido pela Constituição Federal/88.",
        "O parcelamento das contribuições de seguridade social, por determinação da Constituição Federal/88, precisa ser acompanhado do pagamento de uma parcela inicial que represente 20% do valor total da dívida.",
        "A Constituição Federal, dada a relevância da seguridade social, veda a concessão de qualquer tipo de parcelamento de dívidas de contribuição previdenciária patronal."
      ],
      "answer": 1,
      "explanation": "O art. 195, § 11, da CF veda a concessão de parcelamento das contribuições sociais do art. 195, I, a, e II por prazo superior a 60 meses; 90 meses extrapola o teto constitucional. Parcelamento é matéria de lei ordinária (moratória, art. 152 do CTN).",
      "optionExplanations": [
        "Errada: parcelamento não exige lei complementar.",
        "Correta: teto de 60 meses do art. 195, § 11, da CF.",
        "Errada: a CF não impõe parcela inicial de 20%.",
        "Errada: o parcelamento é admitido, apenas limitado a 60 meses."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-041",
      "subject": "Direito Tributário",
      "topic": "Cobrança do crédito tributário — execução fiscal",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 29) A sociedade empresária prestadora de serviços ABC Ltda., sediada no Município Alfa, deixou de declarar ao Fisco Municipal vários serviços que prestou no território desse município. Em razão disso, um agente fiscal do ISS municipal lavrou auto de infração com multa e encargos em face da referida sociedade empresária, por não ter prestado as declarações no prazo e na forma da legislação tributária. Notificada do auto de infração para o pagamento, a sociedade empresária nem pagou nem impugnou o lançamento. Em razão do não pagamento, a Procuradoria do Município ingressou com uma ação de cobrança pelo rito comum contra a sociedade ABC Ltda., fundamentada no Código de Processo Civil. Sobre a ação de cobrança ajuizada pela Procuradoria do Município, assinale a afirmativa correta.",
      "options": [
        "A via judicial adequada para a cobrança seria a ação de execução fiscal, e não uma ação de cobrança regida pelo Código de Processo Civil.",
        "O prazo prescricional do Fisco Municipal para a constituição do crédito tributário era de cinco anos, contados do primeiro dia do exercício seguinte àquele em que o lançamento poderia ter sido efetuado.",
        "O prazo decadencial do Fisco Municipal para a constituição do crédito tributário era de cinco anos contados da data do fato gerador da obrigação tributária.",
        "A modalidade de lançamento efetivamente utilizada pelo agente fiscal do ISS foi o lançamento por declaração."
      ],
      "answer": 0,
      "explanation": "Constituído definitivamente o crédito tributário e não pago, inscreve-se em dívida ativa e cobra-se por execução fiscal (Lei nº 6.830/1980), não por ação de cobrança comum. A constituição se sujeita a prazo decadencial, e o lançamento de ofício é a modalidade quando o contribuinte não declara.",
      "optionExplanations": [
        "Correta: crédito tributário definitivamente constituído se cobra por execução fiscal.",
        "Errada: o prazo para constituir o crédito é decadencial, não prescricional.",
        "Errada: em regra conta-se do primeiro dia do exercício seguinte (art. 173, I, do CTN), ressalvada a hipótese do art. 150, § 4º.",
        "Errada: sem declaração do contribuinte, o lançamento é de ofício (art. 149 do CTN)."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-042",
      "subject": "Direito Administrativo",
      "topic": "Acumulação ilegal de cargos — processo disciplinar",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 30) Tertuliano vem acumulando ilicitamente dois cargos públicos em autarquias federais diferentes. Ao detectar tal situação, após os devidos trâmites, a autoridade competente notificou o servidor para que ele optasse pelo cargo em que pretendia permanecer. Em decorrência da omissão de Tertuliano em realizar a aludida escolha, foi publicada a portaria atinente à instauração do processo administrativo disciplinar por acumulação ilegal de cargos. Tertuliano procurou você, como advogado(a), para saber das peculiaridades do andamento desse procedimento. Diante dessa situação hipotética, assinale a afirmativa que indica, corretamente, sua orientação.",
      "options": [
        "A análise do caso deverá ser feita por uma comissão processante, composta de três servidores estáveis, cujo presidente deverá ser ocupante de cargo superior ou de mesmo nível de Tertuliano.",
        "A comissão processante, caracterizada a acumulação ilegal e provada a má-fé de Tertuliano, deverá indicar o cargo que estará sujeito à pena de demissão.",
        "A notificação para que Tertuliano realize a opção por um dos cargos vai contra a lei, pois ele deve ser demitido de ambos os cargos ilicitamente acumulados, após o devido processo administrativo.",
        "A opção de Tertuliano por um dos cargos até o último dia do prazo para defesa configura sua boa-fé, hipótese que se converterá, automaticamente, em pedido de exoneração do outro cargo."
      ],
      "answer": 3,
      "explanation": "No rito sumário de acumulação ilegal (art. 133 da Lei nº 8.112/1990), a opção por um dos cargos até o último dia do prazo para defesa caracteriza boa-fé e se converte automaticamente em pedido de exoneração do outro. A comissão do rito sumário é composta por dois servidores estáveis.",
      "optionExplanations": [
        "Errada: no rito sumário a comissão é de dois servidores estáveis (art. 133, § 2º).",
        "Errada: provada a má-fé, a demissão recai sobre ambos os cargos (art. 133, § 6º).",
        "Errada: a lei prevê justamente a notificação para opção.",
        "Correta: art. 133, § 5º, da Lei nº 8.112/1990."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-011",
      "subject": "Direito Administrativo",
      "topic": "Concessão de serviços públicos — intervenção",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 31) O Estado Beta, após os devidos trâmites, promoveu a concessão de serviços de sua competência para a sociedade empresária Servicaos. Em decorrência do descumprimento de algumas cláusulas contratuais que estão impactando a qualidade da atividade delegada, o poder concedente editou um decreto, contendo a designação do interventor, o prazo da intervenção e os objetivos e limites da medida, a fim de assegurar a adequação na prestação do serviço, bem como o fiel cumprimento das normas contratuais, regulamentares e legais pertinentes. Em razão disso, a sociedade empresária Servicaos procura você, na condição de advogado(a), a fim de obter esclarecimentos acerca da validade e dos desdobramentos da medida adotada. Assinale a opção que apresenta o esclarecimento correto a ser prestado.",
      "options": [
        "A medida é nula, pois não poderia se materializar por meio de decreto, na medida em que o Poder Concedente deveria ter editado uma lei autorizativa para tal finalidade.",
        "Após o devido processo administrativo, a constatação de inexecução do contrato deve ensejar sua extinção, constituindo causa justificadora da encampação, que independe do interesse público.",
        "O Poder Concedente, declarada a intervenção, deverá, no prazo de 30 dias, instaurar procedimento administrativo para comprovar as causas determinantes da medida e apurar as responsabilidades, assegurado o direito de ampla defesa.",
        "A administração do serviço, cessada a intervenção e caso não seja extinta a concessão, será devolvida à concessionária, independentemente da prestação de contas do interventor, na medida em que este não responde pelos atos por ele praticados na vigência da medida."
      ],
      "answer": 2,
      "explanation": "A intervenção na concessão é declarada por decreto do poder concedente (art. 32 da Lei nº 8.987/1995), que deve instaurar em 30 dias procedimento administrativo para comprovar as causas e apurar responsabilidades, com ampla defesa (art. 33).",
      "optionExplanations": [
        "A intervenção se materializa por decreto, sem lei autorizativa específica.",
        "Inexecução pode ensejar caducidade; encampação é retomada por interesse público, com lei autorizativa.",
        "",
        "O interventor presta contas e responde pelos atos da gestão (art. 34)."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-043",
      "subject": "Direito Administrativo",
      "topic": "Tombamento — efeitos da notificação",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 32) Com o intuito de promover o tombamento de dois imóveis vizinhos de inequívoco valor histórico e cultural, o Instituto do Patrimônio Histórico Nacional (Iphan), autarquia federal, no exercício de suas atribuições, promoveu a notificação dos respectivos proprietários: o Município Alfa e a senhora Maria Silva. Maria Silva acredita que terá graves prejuízos financeiros com a materialização do tombamento de ambos os imóveis, razão pela qual, logo após a notificação, procurou você, como advogado(a), para dirimir dúvidas acerca da matéria. À luz do disposto no Decreto-Lei nº 25/1937, assinale a opção que apresenta, corretamente, o esclarecimento que você deu a Maria Silva.",
      "options": [
        "Com a notificação, considera-se que ocorreu o tombamento provisório do imóvel de Maria.",
        "A conclusão do tombamento do imóvel do Município Alfa não gera qualquer efeito sobre o imóvel de Maria.",
        "Caso Maria realize tempestivamente a impugnação relacionada ao imóvel de sua propriedade, não será cabível o tombamento compulsório.",
        "Não é possível o tombamento do imóvel vizinho à propriedade de Maria, por se tratar de bem público que integra o patrimônio do Município Alfa."
      ],
      "answer": 0,
      "explanation": "Para os efeitos do Decreto-Lei nº 25/1937, o tombamento provisório se equipara ao definitivo, e o processo se inicia com a notificação do proprietário (arts. 9º e 10); bens públicos também podem ser tombados, e o tombamento do vizinho impõe restrições de vizinhança (art. 18).",
      "optionExplanations": [
        "Correta: notificação instaura o tombamento provisório (art. 10).",
        "Errada: o tombamento do imóvel vizinho restringe obras que impeçam ou reduzam a visibilidade (art. 18).",
        "Errada: impugnado, o processo segue e pode culminar em tombamento compulsório.",
        "Errada: bens públicos podem ser tombados (art. 5º)."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-044",
      "subject": "Direito Administrativo",
      "topic": "Improbidade administrativa — exigência de dolo",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 33) Januário, ex-prefeito do Município Imaginário, teve conhecimento de um inquérito civil que tem por objeto avaliar condutas praticadas no exercício de seu mandato que se enquadram como atos de improbidade e que causaram prejuízo ao erário. Em razão disso, ele procurou você, na qualidade de advogada(o), para definir uma estratégia de defesa, destacando que tem provas de que atuou de forma culposa. Considerando o fato de a conduta ter sido culposa, à luz do disposto na Lei nº 8.429/1992, com a redação conferida pela Lei nº 14.230/2021, assinale a opção que apresenta, corretamente, a orientação jurídica prestada.",
      "options": [
        "O fato é determinante para a estratégia de defesa, na medida em que os atos de improbidade não mais podem ser caracterizados na modalidade culposa.",
        "O fato é importante para a estratégia de defesa, para fins de redução da pena, pois os atos de improbidade que ocasionam prejuízo ao erário admitem a modalidade culposa.",
        "O fato é desinfluente para a respectiva estratégia de defesa, em um primeiro momento, pois os atos de improbidade admitem tanto a modalidade culposa quanto a dolosa.",
        "O fato não tem muita relevância para a estratégia de defesa, na medida em que a responsabilização por improbidade administrativa é objetiva."
      ],
      "answer": 0,
      "explanation": "Após a Lei nº 14.230/2021, só há improbidade com dolo específico: considera-se ato de improbidade a conduta dolosa tipificada nos arts. 9º, 10 e 11 (art. 1º, §§ 1º e 2º, da Lei nº 8.429/1992). A modalidade culposa foi abolida.",
      "optionExplanations": [
        "Correta: improbidade exige dolo; culpa não mais configura o ato.",
        "Errada: não subsiste improbidade culposa nem como atenuante típica.",
        "Errada: a culpa é decisiva justamente por afastar a tipificação.",
        "Errada: a responsabilização é subjetiva e dolosa."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-012",
      "subject": "Direito Administrativo",
      "topic": "Responsabilidade civil do Estado e ação de regresso",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 34) Rodrigo agrediu fisicamente seu desafeto Afonso, quando estava no exercício de suas atribuições como servidor público do Estado Alfa, em decorrência de uma desavença entre eles, no momento em que realizava atendimento ao público. Em razão dos danos sofridos, Afonso ajuizou ação de responsabilidade civil em face do mencionado ente federativo. Depois do trânsito em julgado da sentença condenatória ao pagamento da quantia indenizatória de R$ 20.000 (vinte mil reais), o Estado Alfa ajuizou ação de regresso em desfavor de Rodrigo, com vistas a obter o ressarcimento do erário. O então agente público foi citado na última segunda-feira, motivo pelo qual ele procurou você, como advogado(a), para a realização da sua defesa no respectivo processo. Assinale a opção que indica, corretamente, a orientação jurídica que você prestou e que deve constar da contestação na ação de regresso em que Rodrigo é o demandado.",
      "options": [
        "A responsabilidade civil do Estado é objetiva, com base na teoria do risco integral, enquanto a de Rodrigo, apesar de objetiva, com base na teoria do risco administrativo, admite a discussão acerca do elemento subjetivo.",
        "A responsabilidade civil é objetiva, com base na teoria do risco administrativo, tanto para Rodrigo quanto para o Estado Alfa, motivo pelo qual a peça de defesa deve se restringir a indicar eventuais causas excludentes do nexo de causalidade.",
        "A responsabilidade civil é subjetiva na situação de Rodrigo, sendo necessária a demonstração de dolo ou culpa na ação de regresso em questão, a qual foi ajuizada em decorrência da condenação do Estado fundada em sua responsabilização objetiva, com base na teoria do risco administrativo.",
        "A responsabilidade civil é subjetiva tanto para Rodrigo quanto para o Estado, com base na teoria do risco administrativo, admitindo, contudo, a discussão do elemento subjetivo em ambas as hipóteses, que é imprescindível para fins de romper o nexo de causalidade."
      ],
      "answer": 2,
      "explanation": "Pelo art. 37, § 6º, da CF, o Estado responde objetivamente (risco administrativo) pelos danos de seus agentes, assegurado o regresso contra o responsável em caso de dolo ou culpa — a responsabilidade do agente, no regresso, é subjetiva.",
      "optionExplanations": [
        "A teoria adotada é a do risco administrativo, e a do agente é subjetiva.",
        "A responsabilidade do agente no regresso exige dolo ou culpa.",
        "",
        "A do Estado é objetiva, sem discussão de culpa."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-045",
      "subject": "Direito Ambiental",
      "topic": "Litigância climática — fundamentos",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 35) Diante das numerosas tragédias climáticas registradas, ganhou força nas recentes discussões jurídicas a pauta relacionada à designada litigância climática, por meio da qual o Judiciário é instado a se manifestar para impor medidas com vistas a reduzir efeitos deletérios sobre o clima, especialmente por meio de ações civis públicas ajuizadas pelo Ministério Público. A associação Puravida, que atua na área ambiental, tem especial interesse na aludida matéria, de modo que procurou você, como advogado(a), para esclarecer dúvidas acerca do respectivo arcabouço jurídico. Com relação à atuação jurisdicional da litigância climática, assinale a afirmativa que apresenta, corretamente, seu esclarecimento.",
      "options": [
        "Inexiste qualquer amparo no ordenamento jurídico, diante da primazia do princípio da livre iniciativa e do desenvolvimento econômico do país.",
        "Tem assento, exclusivamente, em normas infraconstitucionais, notadamente na lei que institui a Política Nacional sobre a Mudança do Clima (PNMC).",
        "A temática dispõe de previsão em normas nacionais e internacionais que versam sobre o tema, mas não há fundamento constitucional que lhe confira amparo.",
        "Decorre das normas previstas na CRFB/88 para a proteção do meio ambiente ecologicamente equilibrado e de normas internacionais, além das editadas internamente para tal fim, como a Política Nacional sobre a Mudança do Clima (PNMC)."
      ],
      "answer": 3,
      "explanation": "A litigância climática se ampara no direito ao meio ambiente ecologicamente equilibrado (art. 225 da CF), em compromissos internacionais assumidos pelo Brasil e em leis internas como a Política Nacional sobre a Mudança do Clima (Lei nº 12.187/2009).",
      "optionExplanations": [
        "Errada: livre iniciativa não elimina a proteção ambiental constitucional.",
        "Errada: há fundamento constitucional e internacional, não só infraconstitucional.",
        "Errada: o art. 225 da CF é fundamento direto.",
        "Correta: CF, normas internacionais e PNMC."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-046",
      "subject": "Direito Ambiental",
      "topic": "Licenciamento ambiental — competência supletiva",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 36) A sociedade empresária XYZ, recentemente constituída, exercerá atividade econômica potencialmente causadora de degradação ambiental, tornando-se necessário o licenciamento ambiental. Os sócios da entidade verificaram, contudo, que o Município Alfa, responsável pelo licenciamento ambiental no caso concreto, não dispõe de órgão ambiental capacitado ou de conselho do meio ambiente. Logo, a entidade contratou os serviços de um(a) advogado(a) para orientá-la sobre como proceder na sequência. O patrono constatou, então, que o Estado Beta, cuja capital está no Município Alfa, e a União possuem órgãos ambientais capacitados. Nesse cenário, considerando as disposições da Lei Complementar nº 140/2011, que versa sobre a competência ambiental dos entes federativos, assinale a afirmativa correta.",
      "options": [
        "Na ausência de órgão ambiental capacitado ou conselho do meio ambiente no Município Alfa, a ação administrativa de licenciamento ocorrerá perante a União.",
        "Inexistindo órgão ambiental capacitado ou conselho do meio ambiente no Município Alfa, a ação administrativa de licenciamento ocorrerá perante o Estado Beta.",
        "Até que o Município Alfa crie um órgão ambiental capacitado ou um conselho do meio ambiente, a sociedade empresária XYZ não poderá exercer, regularmente, as suas atividades, por ausência de licenciamento ambiental.",
        "Como não há órgão ambiental capacitado ou conselho do meio ambiente no Município Alfa, a sociedade empresária XYZ terá direito ao licenciamento ambiental tácito, podendo exercer suas atividades de forma regular."
      ],
      "answer": 1,
      "explanation": "Inexistindo órgão ambiental capacitado ou conselho de meio ambiente no Município, as ações administrativas são desempenhadas pelo Estado até a criação daqueles (art. 15, II, da LC nº 140/2011) — competência supletiva estadual.",
      "optionExplanations": [
        "Errada: a supletiva, nesse caso, é do Estado, não da União.",
        "Correta: art. 15, II, da LC nº 140/2011.",
        "Errada: o Estado supre a ausência municipal; a atividade não fica inviabilizada.",
        "Errada: não existe licenciamento tácito por ausência de órgão municipal."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-047",
      "subject": "Direito Civil",
      "topic": "Prescrição — pretensão indenizatória e sucessão",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 37) Mário conduzia imprudentemente seu veículo quando perdeu o controle do automóvel e colidiu contra uma banca de jornais situada na calçada. João, que estava parado ao lado da banca, foi atingido e faleceu na hora do acidente. Mário permaneceu internado por cerca de dois meses antes de também falecer em decorrência dos ferimentos sofridos. Sobre as implicações do caso acima, segundo o ordenamento jurídico brasileiro, assinale a afirmativa correta.",
      "options": [
        "Eventuais herdeiros de João terão o prazo decadencial de quatro anos para pleitear indenização em face do espólio de Mário.",
        "A prescrição iniciada em face de Mário continua a correr contra seu sucessor.",
        "O prazo prescricional, diante da inexistência de previsão legal específica, é de dez anos.",
        "A prescrição intercorrente, se ajuizada ação indenizatória pelos eventuais herdeiros de João, não observará o mesmo prazo de prescrição da pretensão, possuindo prazo fixo de cinco anos."
      ],
      "answer": 1,
      "explanation": "A pretensão de reparação civil prescreve em três anos (art. 206, § 3º, V, do CC), e a prescrição iniciada contra uma pessoa continua a correr contra o seu sucessor (art. 196 do CC); a prescrição intercorrente observa o mesmo prazo da pretensão (art. 206-A do CC).",
      "optionExplanations": [
        "Errada: o prazo é prescricional de três anos, não decadencial de quatro.",
        "Correta: art. 196 do Código Civil.",
        "Errada: há previsão específica de três anos para reparação civil.",
        "Errada: a prescrição intercorrente tem o mesmo prazo da pretensão (art. 206-A)."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-048",
      "subject": "Direito Civil",
      "topic": "Cláusula penal moratória",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 38) Cláudia comprou um apartamento e contratou o arquiteto Lúcio para elaborar o projeto de redecoração. Pelo contrato celebrado, Lúcio deverá entregar o projeto a Cláudia no prazo de 30 dias, contados da assinatura do instrumento. Em caso de mora, Lúcio fica obrigado a pagar multa diária a Cláudia. Considerando essa hipótese, assinale a afirmativa correta.",
      "options": [
        "Caso haja atraso na entrega do projeto, Cláudia poderá exigir a multa de Lúcio, independentemente de alegar prejuízo da mora.",
        "A obrigação de pagar multa por dia de atraso afigura-se inválida, pois configura ônus manifestamente excessivo em detrimento do devedor.",
        "Havendo mora, caso Cláudia cobre a verba estipulada, não poderá exigir de Lúcio o cumprimento da obrigação principal, isto é, a entrega do projeto de redecoração.",
        "A obrigação de pagar a multa em caso de mora tem natureza jurídica de astreintes e não pode ser reduzida equitativamente pelo Juiz caso se revele manifestamente excessiva."
      ],
      "answer": 0,
      "explanation": "A multa diária por mora é cláusula penal moratória: para exigi-la não é necessário alegar prejuízo (art. 416 do CC), e ela se cumula com a exigência da obrigação principal (art. 411 do CC). O juiz pode reduzi-la equitativamente se manifestamente excessiva (art. 413).",
      "optionExplanations": [
        "Correta: art. 416 do Código Civil dispensa a alegação de prejuízo.",
        "Errada: a cláusula penal moratória é válida; o excesso enseja redução judicial, não invalidade.",
        "Errada: a pena moratória é cumulável com o cumprimento da obrigação principal.",
        "Errada: não são astreintes e cabe redução equitativa (art. 413)."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-013",
      "subject": "Direito Civil",
      "topic": "LGPD — âmbito de aplicação",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 39) André, pessoa física, faz a coleta de dados pessoais de seus conhecidos e os arquiva em seus cadernos pessoais. A coleta é feita para fins exclusivamente particulares e não econômicos. Sobre a aplicação da Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018) ao caso narrado, assinale a afirmativa correta.",
      "options": [
        "Não é aplicável, porque se trata de pessoa natural e a referida lei somente se aplica às pessoas jurídicas, de direito público ou privado.",
        "Não é aplicável, porque o tratamento de dados pessoais, na hipótese em questão, é realizado por pessoa física com finalidade exclusivamente particular e não econômica.",
        "Não é aplicável, porque o tratamento de dados pessoais, na hipótese em questão, é realizado em meio físico e não digital.",
        "É aplicável, porque, mesmo sendo realizada por pessoa natural, em meio físico e sem finalidade lucrativa, a lei define “tratamento” de modo amplo."
      ],
      "answer": 1,
      "explanation": "O art. 4º, I, da LGPD exclui do seu âmbito o tratamento de dados pessoais realizado por pessoa natural para fins exclusivamente particulares e não econômicos.",
      "optionExplanations": [
        "A LGPD também alcança pessoas naturais, fora as hipóteses de exclusão.",
        "",
        "A lei se aplica a dados em meio físico ou digital (art. 1º).",
        "A hipótese é justamente a de exclusão do art. 4º, I."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-014",
      "subject": "Direito Civil",
      "topic": "Sucessão do companheiro",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 40) Paulo e Glória mantiveram união estável por 22 anos, sem que nunca tivessem celebrado pacto de convivência. Ao longo da relação, amealharam, por esforço comum, patrimônio de R$ 1.600.000 (um milhão e seiscentos mil reais). Paulo faleceu, não deixando filhos nem pais, apenas seus quatro avós e dois irmãos. Diante dos fatos hipotéticos narrados, sobre a sucessão de Paulo, assinale a afirmativa correta.",
      "options": [
        "Glória terá direito à meação, R$ 800.000 (oitocentos mil reais), mais metade do valor da herança, ou seja, R$ 400.000 (quatrocentos mil reais). O valor restante, de R$ 400.000 (quatrocentos mil reais), será dividido igualmente entre os avós de Paulo.",
        "Glória terá direito à meação, no valor de R$ 800.000 (oitocentos mil reais), ao direito real de habitação, mas não concorrerá com os ascendentes de Paulo.",
        "Glória terá direito ao valor total dos bens, já que o cônjuge afasta da sucessão os ascendentes do falecido.",
        "Glória terá direito à meação, no valor de R$ 800.000 (oitocentos mil reais), e o valor da herança será dividido em três partes iguais, recebendo Glória e os dois irmãos de Paulo, o correspondente a 1/3 (um terço) cada um."
      ],
      "answer": 0,
      "explanation": "Sem pacto, vigora a comunhão parcial na união estável: Glória tem meação de R$ 800 mil. A herança (outros R$ 800 mil) é dividida entre a companheira, que concorre com ascendentes (art. 1.829, I, do CC, equiparada ao cônjuge), e os avós; concorrendo com ascendentes de segundo grau, o cônjuge/companheiro recebe metade da herança (art. 1.837). Irmãos não concorrem havendo ascendentes.",
      "optionExplanations": [
        "",
        "A companheira concorre com os ascendentes na herança.",
        "Cônjuge/companheiro só afasta colaterais, não ascendentes.",
        "Havendo ascendentes, os irmãos (colaterais) não herdam."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-049",
      "subject": "Direito Civil",
      "topic": "Responsabilidade civil — objeto caído de prédio",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 41) No edifício em que reside Carolina, há, nas janelas das salas de todos os apartamentos, jardineiras com pequenas plantas. Trata-se de elemento original do projeto arquitetônico. Na sua jardineira, Carolina colocou alguns vasos de plantas. Certo dia, caiu um vaso da jardineira de Carolina sobre o carro de Thiago, que estava estacionado na rua, e causou um pequeno amassado. Sobre o caso narrado, assinale a afirmativa correta.",
      "options": [
        "Carolina somente responde pelo prejuízo de Thiago, se este provar dolo por parte dela.",
        "Carolina somente responde pelo prejuízo de Thiago, se este provar dolo ou culpa por parte dela.",
        "Carolina responde pelo prejuízo de Thiago, independentemente de prova de dolo ou culpa por parte dela.",
        "Por se tratar de elemento original da construção, Carolina não tem responsabilidade pelo que cair da jardineira."
      ],
      "answer": 2,
      "explanation": "Aquele que habitar prédio, ou parte dele, responde pelo dano proveniente das coisas que dele caírem ou forem lançadas em lugar indevido (art. 938 do CC): responsabilidade objetiva do habitante, independentemente de dolo ou culpa.",
      "optionExplanations": [
        "Errada: não se exige prova de dolo.",
        "Errada: não se exige prova de culpa; a responsabilidade é objetiva.",
        "Correta: art. 938 do Código Civil.",
        "Errada: ser elemento original do projeto não afasta a responsabilidade do habitante."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-015",
      "subject": "Direito Civil",
      "topic": "Usucapião especial urbana",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 42) Fabiano e Vitória, casados pelo regime de comunhão parcial de bens, são possuidores de boa-fé de um imóvel residencial localizado no município de Quebrangulo, AL, com área de 160 m2 (cento e sessenta metros quadrados). O proprietário do imóvel é Graciliano, que se mudou para Maceió, no início do ano de 2011, nunca mais retornando à cidade. Destaca-se que Graciliano havia hipotecado o bem dias antes de sua mudança para a capital. No dia de ontem, o casal procurou você, como advogado(a), com o propósito da verificar uma possível usucapião, visto que residem no bem desde 2018. Com base no sistema jurídico brasileiro, assinale a opção que apresenta, corretamente, sua orientação.",
      "options": [
        "A usucapião é forma de aquisição derivada, de modo que permanecem os ônus reais que gravavam o imóvel antes de sua declaração, não podendo ser oposta em caso de hipoteca.",
        "O casal, Fabiano e Vitória, poderá adquirir o domínio do imóvel por usucapião especial urbana, desde que demonstre a posse sem oposição, a utilização para sua moradia ou de sua família e que não seja proprietário de outro imóvel urbano ou rural.",
        "Em eventual falecimento do casal, os herdeiros não têm legitimidade na propositura da ação de usucapião, visto que o Código Civil impede o acréscimo da posse a dos seus antecessores, ainda que sejam contínuas e pacíficas.",
        "O sistema jurídico brasileiro inibe que um casal casado por regime da comunhão adquira um bem por usucapião, mesmo para fins de moradia, pois nesse regime devem ser partilhados apenas os bens adquiridos a título oneroso."
      ],
      "answer": 1,
      "explanation": "A usucapião especial urbana (art. 183 da CF e art. 1.240 do CC) exige posse mansa e pacífica por 5 anos, área de até 250 m², uso para moradia própria ou da família e não ser proprietário de outro imóvel. Posse desde 2018 e área de 160 m² atendem aos requisitos temporais e de área.",
      "optionExplanations": [
        "A usucapião é aquisição originária, que extingue ônus reais anteriores como a hipoteca.",
        "",
        "O herdeiro pode somar a posse do antecessor (accessio possessionis, art. 1.207 do CC).",
        "O regime de bens não impede a aquisição por usucapião."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-016",
      "subject": "Estatuto da Criança e do Adolescente",
      "topic": "Medidas de proteção e Conselho Tutelar",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 43) Herminda, de 50 anos, é tia materna de Júlia, de 16 anos. Após verificar que Júlia teve notas baixas no colégio, Herminda decidiu ir à porta da escola e, com o intuito de correção, ridicularizou e humilhou a adolescente na frente de seus colegas, dizendo que Júlia era desleixada, que nunca conseguiria acesso à universidade, sendo uma vergonha para a família. Os pais de Júlia tomaram conhecimento do fato e ficaram revoltados. Decidiram, então, procurar você, como advogado(a), para que indicasse a orientação jurídica adequada para sancionar o ato praticado por Herminda. Nesse caso, de acordo com o ECA, assinale a afirmativa que apresenta, corretamente, sua orientação.",
      "options": [
        "Herminda pode ser encaminhada a cursos ou programas de orientação, sendo que a aplicação dessa medida só pode ser feita pela autoridade judiciária.",
        "Herminda, em virtude de tal ato, pode receber sanções, como a advertência, a ser aplicada pelo Conselho Tutelar, sem prejuízo de outras providências legais.",
        "Herminda pode sofrer sanções, entre elas, a advertência. Para a aplicação da medida, é preciso representação do Ministério Público e decisão da autoridade judiciária.",
        "Herminda não tinha o direito de humilhar e ridicularizar Júlia, mesmo para fins corretivos, o que caberia aos pais por serem detentores do poder familiar, mas o ECA não prevê qualquer possibilidade de sanção à tia materna."
      ],
      "answer": 1,
      "explanation": "O ECA veda tratamento cruel ou degradante com finalidade corretiva (art. 18-A) e prevê medidas aos pais ou responsável, como a advertência (art. 129, I), aplicáveis pelo Conselho Tutelar (art. 136, II), sem prejuízo de outras providências.",
      "optionExplanations": [
        "Medidas do art. 129, I a VII, podem ser aplicadas pelo Conselho Tutelar.",
        "",
        "Advertência do art. 129 pode ser aplicada pelo Conselho Tutelar, sem representação do MP.",
        "O ECA prevê sanções para o tratamento degradante, inclusive a quem exerce função de cuidado."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-017",
      "subject": "Estatuto da Criança e do Adolescente",
      "topic": "Adoção conjunta",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 44) Carlos e Mário possuem união estável homoafetiva há mais de 15 anos. Ambos trabalham como médicos em prestigiado hospital e contam com vida estável e harmônica. O casal, em comum acordo, deseja adotar uma criança, e lhe fornecer todos os direitos que uma pessoa deve ter, tais como educação, saúde e lazer. Para concretizar esse sonho, Carlos e Mário procuram você, como advogado(a), para que lhes preste a assessoria jurídica adequada envolvendo o processo de adoção. Diante desse contexto, assinale a afirmativa correta.",
      "options": [
        "Carlos e Mário não poderão realizar a adoção conjunta, sendo-lhes assegurado, entretanto, que adotem individualmente.",
        "Carlos e Mário podem adotar. Entretanto, não terão preferência na lista de adotantes, pois um casal com relacionamento heteroafetivo terá prioridade.",
        "Carlos e Mário podem adotar, mas precisam definir previamente sobre a guarda da criança e eventual regime de visitas para a hipótese eventual de término da união.",
        "Carlos e Mário podem realizar a adoção conjunta, pois, de acordo com o ECA, é indispensável que sejam casados civilmente ou mantenham união estável, comprovada a estabilidade da família."
      ],
      "answer": 3,
      "explanation": "Para adoção conjunta, o art. 42, § 2º, do ECA exige que os adotantes sejam casados civilmente ou mantenham união estável, comprovada a estabilidade da família — requisito atendido pelo casal, sem distinção quanto à orientação sexual.",
      "optionExplanations": [
        "A adoção conjunta é possível para quem mantém união estável estável.",
        "Não há preferência legal de casais heteroafetivos na lista de adotantes.",
        "Não se exige definição prévia de guarda/visitas para eventual término da união.",
        ""
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-050",
      "subject": "Direito do Consumidor",
      "topic": "Dever de informação — rotulagem de produto",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 45) A sociedade empresária Fábrica de Alimentos Épsilon Ltda. alterou a embalagem de seu principal biscoito, destinado ao público infantil. O produto foi comercializado com redução de peso sem a devida ostensividade da informação no rótulo do produto, sem diminuição proporcional no preço e inexistência de indicação acerca da quantidade de açúcar e de lactose. Uma associação de defesa do consumidor procurou você, como advogada(o), a respeito da conduta da sociedade empresária. A respeito do dever de informação previsto no Código de Defesa do Consumidor, assinale a afirmativa correta.",
      "options": [
        "A informação acerca da redução quantitativa e dos ingredientes deve estar visível, sendo disponibilizada em mensagem clara e precisa.",
        "A falta e a deficiência material ou formal de informação só violam as normas de proteção do consumidor quando causam danos materiais ao consumidor.",
        "As informações a respeito da quantidade, da composição e do preço dos produtos podem constar em língua portuguesa ou estrangeira, desde que seja de fácil compreensão do consumidor.",
        "Caso o produto tenha na embalagem menção ao site da empresa, as informações a respeito da pesagem e dos ingredientes não precisam constar na embalagem, desde que estejam no endereço eletrônico."
      ],
      "answer": 0,
      "explanation": "A oferta e apresentação de produtos devem assegurar informações corretas, claras, precisas e ostensivas sobre quantidade, composição e preço, em língua portuguesa (art. 31 do CDC). Redução quantitativa sem destaque viola o dever de informação, independentemente de dano material.",
      "optionExplanations": [
        "Correta: art. 31 do CDC exige informação clara, precisa e ostensiva.",
        "Errada: a violação ao dever de informação independe de dano material.",
        "Errada: as informações devem ser em língua portuguesa.",
        "Errada: menção a site não dispensa as informações na embalagem."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-051",
      "subject": "Direito do Consumidor",
      "topic": "Direito de arrependimento — compra fora do estabelecimento",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 46) Ângela Silva, com o propósito de celebrar os seus 20 anos de formada, adquiriu um pacote de viagens, na loja virtual de uma conhecida sociedade empresária de turismo. Ocorre que, seis dias após a aquisição, foi surpreendida por seus filhos com pacote de viagens semelhante. Em razão disso, contactou, imediatamente, a sociedade empresária, por meio dos canais de comunicação disponibilizados no sítio eletrônico, informando a sua desistência pela aquisição do serviço, pleiteando, portanto, o cancelamento da contratação. Após quatro dias da efetiva comunicação, Ângela recebeu resposta da agência de turismo, informando que o cancelamento era possível, porém seria cobrada uma taxa de 10% do valor total do pacote, pois, conforme a política da sociedade empresária, a desistência gratuita deve ser informada em até cinco dias da contratação. Diante do fato, você, consultado(a) como advogado(a), ofereceu, corretamente, a seguinte orientação.",
      "options": [
        "A sociedade empresária não pode reter o percentual informado, pois Ângela tem justo e legítimo motivo para o cancelamento.",
        "A sociedade empresária pode reter o percentual informado, desde que comprove que teve custos operacionais com o serviço cancelado.",
        "A sociedade empresária pode reter o percentual informado, pois Ângela não exerceu o seu direito de arrependimento no prazo assegurado pelo CDC.",
        "A sociedade empresária não pode reter o percentual informado, pois Ângela desistiu da aquisição do serviço e informou dentro do prazo estabelecido pelo CDC."
      ],
      "answer": 3,
      "explanation": "Nas contratações fora do estabelecimento comercial, inclusive pela internet, o consumidor pode desistir no prazo de 7 dias a contar da assinatura ou do recebimento, com devolução integral dos valores (art. 49 do CDC). Ângela comunicou no sexto dia; a resposta tardia da empresa não prejudica o exercício tempestivo, e política interna de 5 dias não prevalece sobre a lei.",
      "optionExplanations": [
        "Errada: o arrependimento não exige justo motivo.",
        "Errada: exercido o arrependimento no prazo, a devolução é integral, sem retenção por custos.",
        "Errada: a comunicação ocorreu dentro dos 7 dias do art. 49 do CDC.",
        "Correta: desistência tempestiva, sem taxa de cancelamento."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-052",
      "subject": "Direito Empresarial",
      "topic": "Nome empresarial da companhia",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 47) Bento de Abreu e Bernardino de Campos são os únicos sócios e fundadores da sociedade empresária Abreu & Campos Ltda. Os sócios deliberaram a transformação da sociedade de limitada para companhia e lhe pediram orientação sobre o nome empresarial. Considerando algumas das regras para a formação do nome empresarial do tipo que a sociedade adotará, assinale a afirmativa correta.",
      "options": [
        "A companhia adotará denominação, na qual poderá constar o(s) nome(s) do(s) fundador(es), sendo facultada a designação do objeto social.",
        "A companhia adotará firma, sendo formada por nome de fantasia a partir da escolha dos sócios, seguido obrigatoriamente pela designação do objeto social.",
        "A companhia adotará denominação, formada apenas pelo nome dos sócios, seguida facultativamente pela expressão Sociedade Anônima ou Companhia, indicadas unicamente ao final.",
        "A companhia poderá adotar firma ou denominação, devendo ser mantido o nome antigo Abreu & Campos, substituindo-se o aditivo Ltda. pelo aditivo Companhia ou Cia."
      ],
      "answer": 0,
      "explanation": "A sociedade anônima opera sob denominação, na qual pode figurar o nome do fundador, acionista ou pessoa que tenha concorrido para o êxito da empresa, facultada a designação do objeto social, sempre acompanhada de 'companhia' ou 'sociedade anônima' (art. 3º da Lei nº 6.404/1976; art. 1.160 do CC).",
      "optionExplanations": [
        "Correta: denominação com nome de fundador e objeto facultativo.",
        "Errada: companhia não adota firma.",
        "Errada: a expressão 'sociedade anônima'/'companhia' é obrigatória, e 'companhia' pode vir no início.",
        "Errada: não há opção por firma nem manutenção obrigatória do nome anterior."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-018",
      "subject": "Direito Empresarial",
      "topic": "Sociedade em comum",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 48) Lucélia, Marília e Natividade constituíram uma sociedade empresária sem levar o documento escrito de constituição a qualquer registro. Ficou estabelecido verbalmente entre as sócias que os atos sociais seriam praticados por Marília, no interesse comum. Inadimplida uma obrigação social, o credor, ciente da existência da sociedade, demandou a sociedade e todas as sócias, responsabilizando-as solidariamente e sem benefício de ordem pela obrigação assumida por Marília. Considerados tais fatos, assinale a afirmativa correta.",
      "options": [
        "O credor não poderia demandar a sociedade em razão da ausência de personalidade jurídica, sendo, contudo, possível exigir de todas as sócias, solidariamente e sem benefício de ordem, a obrigação assumida por Marília.",
        "O credor agiu corretamente ao demandar a sociedade, ainda que diante da ausência de personalidade jurídica; contudo, mesmo havendo solidariedade entre as sócias, Lucélia e Natividade possuem benefício de ordem.",
        "O credor está autorizado a demandar a sociedade, diante da ausência de personalidade jurídica, como também poderá responsabilizar as sócias Lucélia e Natividade, solidariamente e sem benefício de ordem, pela obrigação assumida por Marília.",
        "O credor está totalmente equivocado, pois a sociedade não poderia ser demandada, em razão da ausência de personalidade jurídica, e deve ser respeitado o benefício de ordem das sócias Lucélia e Natividade, que não contrataram pela sociedade."
      ],
      "answer": 1,
      "explanation": "Sem registro, há sociedade em comum (arts. 986 a 990 do CC): os sócios respondem solidária e ilimitadamente, excluído o benefício de ordem apenas de quem contratou pela sociedade (art. 990). Lucélia e Natividade, que não contrataram, têm benefício de ordem; a sociedade pode ser demandada.",
      "optionExplanations": [
        "A sociedade em comum pode ser demandada, mesmo sem personalidade jurídica.",
        "",
        "Quem não contratou pela sociedade conserva o benefício de ordem.",
        "A sociedade em comum pode figurar no polo passivo."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-053",
      "subject": "Direito Empresarial",
      "topic": "Dissolução da sociedade — vencimento do prazo",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 49) Uma sociedade simples que adotou um dos tipos societários previstos no Código Civil, com sede em Guarapari/ES, foi constituída por prazo determinado, até 31 de dezembro de 2023. Sobre a situação da sociedade empresária a partir de 1º de janeiro de 2024, assinale a afirmativa correta.",
      "options": [
        "Ela continuará em atividade normalmente até que algum sócio ou credor requeira sua dissolução judicial nos 30 (trinta) dias seguintes após o término do prazo de duração.",
        "Os administradores devem providenciar imediatamente a investidura do liquidante, mantendo os negócios sociais por até 180 dias (cento e oitenta dias); findo esse prazo, a continuidade da atividade implica na responsabilidade ilimitada e solidária deles.",
        "A dissolução judicial da sociedade pode ser requerida por qualquer sócio, devido ao exaurimento do fim social, cabendo ao Juiz a nomeação do liquidante.",
        "A sociedade reputa-se dissolvida em razão do vencimento do prazo de duração, salvo se, sem oposição de sócio, não entrar a sociedade em liquidação, caso em que se prorrogará por tempo indeterminado."
      ],
      "answer": 3,
      "explanation": "Dissolve-se a sociedade pelo vencimento do prazo de duração, salvo se, vencido este e sem oposição de sócio, não entrar a sociedade em liquidação, hipótese em que se prorroga por tempo indeterminado (art. 1.033, I, do CC).",
      "optionExplanations": [
        "Errada: não há esse prazo de 30 dias para requerimento como condição da dissolução.",
        "Errada: não existe a regra dos 180 dias descrita.",
        "Errada: o vencimento do prazo é causa de dissolução de pleno direito, não judicial por exaurimento do fim.",
        "Correta: art. 1.033, I, do Código Civil."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-019",
      "subject": "Direito Empresarial",
      "topic": "Alienação fiduciária de veículos",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 50) Itarana Avícola e Abatedouro S.A. celebrou contrato de alienação fiduciária de veículos automotores com o Banco Alegre S.A. O valor financiado deveria ser pago em 60 (sessenta) prestações mensais, mas, após o vencimento da 14ª (décima quarta) prestação, a fiduciante cessou o pagamento. Sobre a hipótese, assinale a opção que indica a providência assegurada por lei ao fiduciário.",
      "options": [
        "Vender os bens alienados a terceiros, independentemente de leilão, hasta pública, avaliação prévia ou qualquer outra medida judicial ou extrajudicial, após a comprovação prévia da mora do fiduciante, salvo disposição expressa em contrário prevista no contrato.",
        "Requerer, independentemente de comprovação da mora, contra o fiduciante, a busca e apreensão dos bens alienados fiduciariamente, a qual será concedida liminarmente, podendo ser apreciada em plantão judiciário.",
        "Ajuizar ação de execução para a entrega de coisa certa, pleiteando nos mesmos autos a busca e apreensão, que será deferida liminarmente, salvo na hipótese de ter sido requerida recuperação judicial pelo fiduciante.",
        "Promover, alternativamente ao pedido de busca e apreensão dos bens, independentemente de comprovação da mora, a consolidação da propriedade perante o competente cartório de registro de títulos e documentos, desde que haja previsão expressa no contrato em cláusula em destaque."
      ],
      "answer": 0,
      "explanation": "O art. 2º do Decreto-Lei nº 911/1969 autoriza o credor fiduciário, comprovada a mora, a vender o bem a terceiros independentemente de leilão, hasta pública ou avaliação prévia, salvo disposição contratual contrária.",
      "optionExplanations": [
        "",
        "A busca e apreensão exige comprovação da mora.",
        "A via própria é a busca e apreensão do DL 911/1969, não execução para entrega de coisa certa.",
        "A consolidação extrajudicial também pressupõe mora comprovada."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-054",
      "subject": "Direito Processual Civil",
      "topic": "Litisconsórcio facultativo — limitação judicial",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 51) Rodrigo e Thaís, após o início do namoro, assistiam a um show em uma arena lotada, com cerca de dez mil pessoas, promovido pela Alegria Produções Artísticas. Em um determinado momento, eles perceberam que o teto montado especialmente para o evento estava desabando e, em consequência, duas mil pessoas ficaram feridas, entre elas, Rodrigo e Thaís. Após a negativa da Alegria Produções Artísticas em reparar os danos causados, Rodrigo e Thaís convenceram todas as pessoas feridas no show a proporem ação, em conjunto, em face da produtora. Sobre o caso concreto, assinale a afirmativa correta.",
      "options": [
        "Duas ou mais pessoas não podem litigar no mesmo processo, haja vista que a ação judicial deverá ser proposta de forma individualizada.",
        "Duas ou mais pessoas podem litigar no mesmo processo, em conjunto, mas apenas no polo ativo, ficando vedado o litisconsórcio passivo.",
        "O Juiz poderá limitar o litisconsórcio facultativo quanto ao número de litigantes na fase de conhecimento, quando este comprometer a rápida solução do litígio ou dificultar a defesa ou o cumprimento de sentença.",
        "O Juiz não poderá limitar o litisconsórcio facultativo, por ausência de previsão legal, sendo direito de todos os envolvidos no acidente propor a ação em conjunto."
      ],
      "answer": 2,
      "explanation": "O litisconsórcio facultativo é admitido quando houver comunhão de direitos ou obrigações ou conexão pelo objeto/causa de pedir (art. 113 do CPC), mas o juiz pode limitá-lo quanto ao número de litigantes na fase de conhecimento, na liquidação ou na execução, se comprometer a rápida solução ou dificultar a defesa ou o cumprimento (art. 113, § 1º).",
      "optionExplanations": [
        "Errada: o litisconsórcio é expressamente admitido.",
        "Errada: existe litisconsórcio ativo, passivo e misto.",
        "Correta: art. 113, § 1º, do CPC.",
        "Errada: há previsão legal expressa de limitação."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-055",
      "subject": "Direito Processual Civil",
      "topic": "Juizados Especiais Cíveis — revelia",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 52) Você, como advogado(a), foi procurado(a) por Joana e por Regina, cada uma pretendendo propor ação reparatória perante os Juizados Especiais Cíveis. Joana deseja ajuizar ação para cobrar o equivalente a 100 salários mínimos, ao passo que Regina pretende cobrar o correspondente a 30 salários mínimos. Sobre as ações pretendidas por Joana e Regina, assinale a afirmativa correta.",
      "options": [
        "Regina poderá propor ação sem advogado, pois nas causas de até 30 salários mínimos não é obrigatória a assistência de advogado.",
        "Em nenhuma hipótese Joana poderá ingressar no Juizado Especial Cível, pois este não tem competência para processar causas cujo valor exceda a 40 salários mínimos, independentemente da matéria.",
        "Para o deferimento da gratuidade de justiça, Joana e Regina deverão comprovar ter renda inferior a 10 salários mínimos.",
        "Se nas ações propostas por Joana e Regina, o demandado não comparecer à sessão de conciliação ou à audiência de instrução e julgamento, reputar-se-ão verdadeiros os fatos alegados no pedido inicial, salvo se o contrário resultar da convicção motivada do Juiz."
      ],
      "answer": 3,
      "explanation": "Não comparecendo o demandado à sessão de conciliação ou à audiência de instrução e julgamento, reputam-se verdadeiros os fatos alegados no pedido inicial, salvo se o contrário resultar da convicção do juiz (art. 20 da Lei nº 9.099/1995). Assistência de advogado é facultativa só até 20 salários mínimos, e há causas de competência do Juizado independentemente do valor.",
      "optionExplanations": [
        "Errada: sem advogado apenas até 20 salários mínimos (art. 9º).",
        "Errada: algumas causas são da competência do Juizado independentemente do valor (art. 3º, II e III).",
        "Errada: não há esse teto legal de renda para a gratuidade.",
        "Correta: art. 20 da Lei nº 9.099/1995."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-056",
      "subject": "Direito Processual Civil",
      "topic": "Remessa necessária",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 53) Maria ajuizou ação em face da União, com pedido de condenação desta à entrega de remédios, por ser portadora de grave doença cardíaca. Após o regular processamento, o Juízo da Vara Federal competente proferiu sentença de procedência condenando a União a entregar o medicamento solicitado. A Fazenda Pública foi vencida e, na hipótese, foi aplicado pelo Juiz o instituto da remessa necessária, com o envio do processo ao Tribunal Regional Federal, embora a União não tenha apelado da sentença. Acerca da remessa necessária, segundo o ordenamento jurídico brasileiro, assinale a afirmativa correta.",
      "options": [
        "Aplica-se a remessa necessária quando a sentença estiver fundada em entendimento firmado em incidente de assunção de competência.",
        "Aplica-se a remessa necessária quando a condenação ou o proveito econômico obtido na causa for de valor certo e líquido inferior a mil salários mínimos para a União.",
        "Não se aplica a remessa necessária aos casos de competência de Juizados Especiais da Fazenda Pública, mas pode ser aplicada às sentenças de ações ajuizadas em Varas Federais.",
        "Como a União não interpôs o recurso de apelação no prazo legal, o Juiz não poderá ordenar a remessa do processo para o reexame necessário no Tribunal, independentemente do valor dos remédios."
      ],
      "answer": 2,
      "explanation": "Não haverá remessa necessária nas causas dos Juizados Especiais da Fazenda Pública (art. 11 da Lei nº 12.153/2009; art. 13 da Lei nº 10.259/2001), mas ela pode incidir em sentença de Vara Federal contra a União, observados os limites do art. 496 do CPC. Sentença fundada em IAC e condenação inferior a 1.000 salários mínimos contra a União são hipóteses de dispensa.",
      "optionExplanations": [
        "Errada: fundamento em IAC dispensa a remessa (art. 496, § 4º, III).",
        "Errada: abaixo de 1.000 salários mínimos para a União, a remessa é dispensada (art. 496, § 3º, I).",
        "Correta: vedada nos Juizados da Fazenda, possível na Vara Federal.",
        "Errada: a remessa independe de apelação da Fazenda."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-057",
      "subject": "Direito Processual Civil",
      "topic": "Cumprimento provisório — alimentos",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 54) Henrique propôs ação condenatória de alimentos em face de Juliano, seu pai. A sentença julgou procedente o pedido, condenando o réu ao pagamento de R$ 5.000 (cinco mil reais) por mês. Inconformado, Juliano interpôs recurso de apelação, buscando a reforma da sentença. Após a intimação para apresentação de contrarrazões, você, como advogado(a) contratado por Henrique, deseja requerer o cumprimento provisório da sentença, com o intuito de, desde logo, receber os alimentos vincendos. Tomando o caso acima como premissa, assinale a afirmativa correta.",
      "options": [
        "Você poderá requerer o cumprimento provisório de sentença, com dispensa de caução para a execução da decisão.",
        "Eventual reforma parcial da sentença, em razão do recurso de apelação, levará à perda de eficácia total do cumprimento, em razão de sua provisoriedade.",
        "Não incidirão multa e honorários no cumprimento provisório de sentença, pois o executado, em razão da pendência do recurso, não é obrigado a cumprir a decisão até o seu trânsito em julgado.",
        "Iniciado o cumprimento provisório de sentença, caso Juliano deposite o valor exequendo para se exonerar da multa, seu recurso de apelação não será conhecido ante a preclusão lógica do direito de recorrer."
      ],
      "answer": 0,
      "explanation": "A sentença que condena a pagar alimentos produz efeitos desde logo (art. 1.012, § 1º, II, do CPC) e seu cumprimento provisório dispensa caução quando o crédito é de natureza alimentar e o exequente demonstrar situação de necessidade (art. 521, I). Multa e honorários incidem no cumprimento provisório (art. 520, § 2º), e o depósito para exonerar-se deles não importa renúncia ao recurso (art. 520, § 3º).",
      "optionExplanations": [
        "Correta: arts. 1.012, § 1º, II, e 521, I, do CPC.",
        "Errada: a reforma parcial só atinge a parte reformada.",
        "Errada: multa e honorários são devidos também no cumprimento provisório.",
        "Errada: o depósito não configura preclusão lógica nem renúncia ao recurso."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-058",
      "subject": "Direito Processual Civil",
      "topic": "Liquidação de sentença na pendência de recurso",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 55) Anacleto ajuizou ação de indenização contra a sociedade empresária de telefonia Alô, tendo sido proferida sentença de procedência do pedido, com a condenação da ré ao pagamento de indenização por danos morais e materiais, mas sem especificação dos valores. A sociedade Alô interpôs recurso de apelação, ainda pendente de julgamento, mas Anacleto deseja desde logo obter a definição do montante correspondente aos danos sofridos. Acerca da situação apresentada, assinale a afirmativa correta.",
      "options": [
        "A liquidação da sentença antes do trânsito em julgado só é cabível caso o autor ofereça caução.",
        "É possível a liquidação de sentença mesmo antes do trânsito em julgado, independentemente dos efeitos em que foi recebido o recurso de apelação.",
        "Anacleto poderá promover a liquidação de sentença antes do trânsito em julgado, caso a apelação tenha sido recebida unicamente no efeito devolutivo.",
        "Anacleto não poderá promover a liquidação de sentença antes do trânsito em julgado, uma vez que a decisão ainda pode ser modificada quando do julgamento de recurso de apelação."
      ],
      "answer": 1,
      "explanation": "A liquidação poderá ser requerida na pendência de recurso, processando-se em autos apartados no juízo de origem (art. 512 do CPC), independentemente dos efeitos em que o recurso foi recebido e sem exigência de caução.",
      "optionExplanations": [
        "Errada: a liquidação não exige caução.",
        "Correta: art. 512 do CPC.",
        "Errada: não depende de a apelação ter só efeito devolutivo.",
        "Errada: a pendência de recurso não impede a liquidação."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-059",
      "subject": "Direito Processual Civil",
      "topic": "Convenção de arbitragem — renúncia",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 56) João e Marina celebraram contrato de arrendamento com previsão de cláusula compromissória arbitral, na qual estipularam que qualquer disputa de natureza patrimonial decorrente do contrato seria submetida à arbitragem. Após desentendimentos acerca do cumprimento de uma das obrigações previstas em contrato, Marina resolveu ajuizar ação judicial contra João, na qual busca indenização pelos prejuízos que alega ter sofrido. Uma vez citado, João não apresentou contestação. Durante a fase instrutória, ao examinar o contrato celebrado entre as partes, o Magistrado do caso visualizou a existência de cláusula compromissória celebrada entre as partes. Considerando o caso narrado, assinale a afirmativa correta.",
      "options": [
        "Caso João instaure procedimento arbitral contra Marina no curso da ação judicial ajuizada por ela, ambos terão seu caso julgado exclusivamente pelo Tribunal Arbitral.",
        "As partes terão seu caso julgado pela jurisdição estatal, tendo em vista que João não alegou convenção de arbitragem como preliminar de contestação, circunstância que representa renúncia à jurisdição arbitral.",
        "João deve arguir a existência de cláusula compromissória quando apresentar manifestação requerendo a produção de provas, por se tratar do momento apropriado para apontar a existência de cláusula compromissória no contrato celebrado entre as partes.",
        "João não precisa se manifestar nos autos acerca da existência de cláusula compromissória no contrato, pois cabe ao Magistrado conhecer de ofício a existência de tal cláusula e extinguir a ação sem resolução do mérito, uma vez que não tem competência para julgar o caso."
      ],
      "answer": 1,
      "explanation": "A ausência de alegação da convenção de arbitragem na forma do art. 337 do CPC implica aceitação da jurisdição estatal e renúncia ao juízo arbitral (art. 337, § 6º). O juiz não pode conhecer da convenção de ofício (art. 337, § 5º).",
      "optionExplanations": [
        "Errada: operada a renúncia, a causa segue na jurisdição estatal.",
        "Correta: art. 337, § 6º, do CPC.",
        "Errada: o momento é a preliminar de contestação.",
        "Errada: é vedado ao juiz conhecer de ofício da convenção de arbitragem."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-060",
      "subject": "Direito Penal",
      "topic": "Dano qualificado contra patrimônio público",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 57) Um grupo realizava uma manifestação social pacífica contra o aumento da tarifa de ônibus. A atividade era acompanhada por grande contingente de policiais militares. Rodrigo, um dos manifestantes, de forma exaltada, arremessou uma pedra em uma viatura da Polícia Militar estacionada na localidade, quebrando dolosamente o vidro do para-brisa dianteiro. A partir das informações acima trazidas, assinale a opção que indica o crime cometido por Rodrigo.",
      "options": [
        "Terrorismo.",
        "Dano simples.",
        "Dano qualificado.",
        "Ilícito civil, pois a conduta descrita não configura crime."
      ],
      "answer": 2,
      "explanation": "Destruir, inutilizar ou deteriorar coisa alheia é dano (art. 163 do CP); se o dano é cometido contra o patrimônio da União, de Estado, do Distrito Federal, de Município ou de autarquia, fundação pública, empresa pública, sociedade de economia mista ou empresa concessionária de serviços públicos, é dano qualificado (art. 163, parágrafo único, III). A viatura da Polícia Militar é patrimônio estadual.",
      "optionExplanations": [
        "Errada: não se enquadram os elementos do terrorismo (Lei nº 13.260/2016).",
        "Errada: o bem atingido é patrimônio público, o que qualifica o dano.",
        "Correta: art. 163, parágrafo único, III, do CP.",
        "Errada: a conduta é crime, além de ilícito civil."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-061",
      "subject": "Direito Penal",
      "topic": "Substituição da pena privativa de liberdade",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 58) Oliver, que já fora condenado por crime culposo anteriormente e que terminara de cumprir sua pena há dois anos, cometeu o crime de lesão corporal de natureza grave, previsto no Art. 129, § 1º, do CP, cuja pena cominada é de um a cinco anos de reclusão. Ele foi condenado à pena de um ano e oito meses de reclusão, tendo sua condenação sido proferida três anos após o término do cumprimento da pena pelo crime culposo anterior. Tomando por base o delito praticado e a pena aplicada, sobre a possibilidade de Oliver ter sua pena privativa de liberdade substituída por duas penas restritivas de direitos, assinale a afirmativa correta.",
      "options": [
        "A reincidência só impediria a substituição se o crime anterior também fosse doloso.",
        "A reincidência em crime culposo não impede a substituição e tampouco há óbice pelo fato de o crime ser cometido com violência à pessoa.",
        "Uma vez que Oliver é reincidente, a substituição é vedada, sendo indiferente o fato de o crime anterior ser culposo ou mesmo o fato de o novo crime ter sido cometido com violência à pessoa.",
        "Apesar de a reincidência em crime culposo não obstar a substituição, o fato de o crime ter sido cometido com violência à pessoa impede a substituição pela pena restritiva de direitos."
      ],
      "answer": 3,
      "explanation": "A substituição exige, nos crimes dolosos, pena não superior a quatro anos e que o crime não tenha sido cometido com violência ou grave ameaça à pessoa (art. 44, I, do CP). A lesão corporal grave envolve violência, o que veda a substituição, embora a reincidência em crime culposo, por si, não a impeça (art. 44, § 3º, admite até reincidente não específico).",
      "optionExplanations": [
        "Errada: o óbice decisivo é a violência à pessoa, não a natureza da reincidência.",
        "Errada: há óbice pela violência à pessoa.",
        "Errada: a reincidência em culposo não veda por si só; veda a violência do novo crime.",
        "Correta: art. 44, I, do CP."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-062",
      "subject": "Direito Penal",
      "topic": "Extraterritorialidade — personalidade ativa",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 59) Rodrigo, brasileiro, obteve bolsa de estudos para intercâmbio de seis meses em uma universidade nos Estados Unidos. Nesse período, Rodrigo começou a namorar Mary, uma jovem estadunidense. Após uma crise de ciúmes, Rodrigo matou Mary, por estrangulamento, no apartamento em que morava na Flórida. O feminicídio constitui infração penal nos Estados Unidos. No dia seguinte aos fatos, Rodrigo retornou ao Brasil. Como advogado da família da vítima, esclareça a viabilidade de aplicação da Lei Penal brasileira a Rodrigo, identificando o princípio penal correspondente.",
      "options": [
        "O princípio da bandeira ou do pavilhão admite a responsabilidade penal de Rodrigo pelo fato ocorrido no estrangeiro.",
        "O princípio da personalidade passiva impede a responsabilidade penal de Rodrigo, pois a vítima era estadunidense.",
        "O princípio da personalidade ativa enseja a hipótese de extraterritorialidade condicionada, autorizando a aplicação da Lei Penal brasileira a Rodrigo.",
        "O princípio da defesa ou da proteção impede a aplicação da Lei brasileira a fatos ocorridos no exterior, especialmente quando o autor do fato for brasileiro nato."
      ],
      "answer": 2,
      "explanation": "Crime cometido por brasileiro no estrangeiro sujeita-se à lei brasileira por extraterritorialidade condicionada, pelo princípio da personalidade ativa (art. 7º, II, b, do CP), presentes as condições do art. 7º, § 2º: agente no Brasil, fato punível também no país onde praticado, crime extraditável, sem absolvição/cumprimento de pena no exterior e sem perdão.",
      "optionExplanations": [
        "Errada: bandeira/pavilhão diz respeito a embarcações e aeronaves brasileiras.",
        "Errada: a nacionalidade da vítima não impede a incidência pela personalidade ativa.",
        "Correta: art. 7º, II, b, do CP.",
        "Errada: defesa/proteção é hipótese de extraterritorialidade incondicionada para bens jurídicos brasileiros específicos."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-063",
      "subject": "Direito Penal",
      "topic": "Erro de tipo essencial",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 60) João mora em Ipanema e, há dois anos, faz aula de futevôlei na praia do Leblon, três vezes por semana. João sempre realiza tal trajeto em sua bicicleta elétrica, da marca Bike legal, cor preta com banco de couro marrom. No mês passado, ao final do treino, João pegou uma bicicleta elétrica idêntica à sua e voltou para casa. Dias depois, João foi intimado a comparecer à Delegacia de Polícia para prestar declarações sobre um possível crime de furto, uma vez que o circuito de câmeras permitiu identificar que João havia levado a bicicleta de uma moça de nome Fernanda. No caso narrado, é correto afirmar que João agiu diante de",
      "options": [
        "erro de tipo essencial.",
        "erro de tipo acidental.",
        "estado de necessidade.",
        "erro de proibição direto."
      ],
      "answer": 0,
      "explanation": "João ignorava elemento constitutivo do tipo do furto — que a coisa era alheia —, pois acreditava pegar a própria bicicleta idêntica. É erro de tipo essencial, que exclui o dolo (art. 20 do CP); sem previsão de furto culposo, o fato é atípico.",
      "optionExplanations": [
        "Correta: desconhecimento de elementar 'coisa alheia' exclui o dolo.",
        "Errada: erro acidental recai sobre circunstâncias irrelevantes para a tipicidade.",
        "Errada: não há perigo atual a bem jurídico próprio ou alheio.",
        "Errada: ele não desconhecia a ilicitude de furtar, mas a elementar do tipo."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-064",
      "subject": "Direito Penal",
      "topic": "Cooperação dolosamente distinta",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 61) Ateneu e Moisés combinaram a prática conjunta de um crime de furto. Moisés, exímio motorista, aguardou na rua com o carro já ligado e Ateneu, especialista em abertura de cofres, ingressou na residência de um famoso jogador de futebol que atuava no exterior. Ambos pensavam que a casa estava vazia, mas ao ingressar no imóvel, Ateneu se deparou com Izabel, empregada doméstica que trabalhava no local, tendo, então, sacado a arma de fogo que portava, sem a ciência de Moisés, e matado Izabel com um tiro na testa. Ateneu levou consigo joias e dinheiro. Ao tomar ciência da morte de Izabel, Moisés não quis ficar com nada. Diante de tal situação hipotética, assinale a afirmativa correta.",
      "options": [
        "Moisés não praticou fato criminalmente punível.",
        "Ambos praticaram, em coautoria, os delitos de homicídio e roubo.",
        "Ateneu praticou o delito de furto qualificado pelo resultado morte.",
        "Moisés deve ser responsabilizado mediante aplicação da pena relativa ao crime de furto."
      ],
      "answer": 3,
      "explanation": "Se algum dos concorrentes quis participar de crime menos grave, ser-lhe-á aplicada a pena deste (art. 29, § 2º, do CP): Moisés responde pelo furto ajustado, enquanto Ateneu responde pelo latrocínio que praticou ao matar para subtrair.",
      "optionExplanations": [
        "Errada: Moisés participou do furto ajustado, fato punível.",
        "Errada: Moisés não aderiu ao homicídio/roubo; há cooperação dolosamente distinta.",
        "Errada: Ateneu praticou latrocínio, não furto qualificado pelo resultado.",
        "Correta: art. 29, § 2º, do CP."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-065",
      "subject": "Direito Penal",
      "topic": "Concausas e homicídio consumado",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 62) Após ter seu pedido de aumento salarial negado, Sara, empregada doméstica, adicionou, com intenção de matar, veneno na feijoada que preparou para Raquel, sua patroa. Raquel sentiu-se mal, sendo socorrida por terceiros e levada ao hospital, onde contraiu uma infecção. Ela veio a falecer dois meses após ser internada, pois a infecção fora agravada pela ingestão de veneno. Sobre tal situação hipotética, assinale a opção que indica, corretamente, o delito praticado por Sara.",
      "options": [
        "Homicídio doloso tentado.",
        "Homicídio culposo tentado.",
        "Homicídio doloso consumado.",
        "Lesão corporal seguida de morte."
      ],
      "answer": 2,
      "explanation": "A infecção hospitalar foi agravada pelo veneno, ou seja, a causa superveniente não produziu por si só o resultado, concorrendo com a conduta de Sara; mantém-se o nexo causal e o homicídio doloso está consumado (art. 13, caput e § 1º, do CP, a contrario sensu).",
      "optionExplanations": [
        "Errada: o resultado morte se consumou com nexo causal preservado.",
        "Errada: não existe tentativa de crime culposo, e houve dolo de matar.",
        "Correta: concausa relativamente independente que não produziu sozinha o resultado.",
        "Errada: houve intenção de matar, não apenas de lesionar."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-020",
      "subject": "Direito Processual Penal",
      "topic": "Execução penal — falta grave e regressão",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 63) Gabriela se dirigiu a uma agência da Caixa Econômica Federal, empresa pública federal, a fim de tentar sacar benefício assistencial pago pela União a pessoas em situação de vulnerabilidade financeira, munida de documentos falsos, em nome de terceira pessoa. Gabriela foi presa em flagrante, sendo constatado que ela estava cumprindo pena em regime aberto domiciliar por condenação relativa a outro fato. Em relação à execução penal, assinale a afirmativa que define as consequências do evento narrado.",
      "options": [
        "A responsabilização de Gabriela depende de representação da vítima, por se tratar de delito de estelionato.",
        "Ao tomar conhecimento do novo crime, o Juiz da execução pode reconhecer a falta grave e determinar a regressão de regime sem necessidade de contraditório.",
        "Em razão da prática de crime, em tese, no curso da execução, Gabriela perdeu em definitivo o direito de obter livramento condicional pela condenação em execução.",
        "A prática de novo crime cometido por Gabriela configura, em tese, falta disciplinar de natureza grave, autorizando, de forma fundamentada, a regressão de regime per saltum."
      ],
      "answer": 3,
      "explanation": "A prática de fato definido como crime doloso é falta grave (art. 52 da LEP) e autoriza a regressão de regime, inclusive per saltum (art. 118, I, da LEP), de forma fundamentada e assegurado o contraditório.",
      "optionExplanations": [
        "Estelionato contra ente público é de ação penal pública incondicionada.",
        "O reconhecimento de falta grave exige procedimento com contraditório e ampla defesa.",
        "A falta grave interrompe o prazo para livramento, sem perda definitiva do direito.",
        ""
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-066",
      "subject": "Direito Processual Penal",
      "topic": "Extinção da punibilidade — alegação a qualquer tempo",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 64) Marcos foi denunciado como incurso nas penas do delito de furto simples, que consiste em um a quatro anos de reclusão. Ao apresentar resposta à acusação, a defesa se resguardou o direito de se manifestar sobre o mérito em momento oportuno. Entretanto, antes da audiência de instrução e do julgamento, você foi nomeado(a), em substituição ao advogado anterior, e percebeu que, à época da citação, já havia sido concluída a prescrição da pretensão punitiva. Assinale a opção que apresenta, corretamente, sua conduta para o caso.",
      "options": [
        "Somente pela via do habeas corpus perante o Tribunal será possível alegar, pela primeira vez, a tese de extinção da punibilidade.",
        "Não há que se falar em preclusão, porque o requerimento de extinção da punibilidade pode ser formulado a qualquer tempo.",
        "Há preclusão temporal para alegar a matéria, porque a alegação de extinção da punibilidade somente pode ser feita por ocasião da resposta à acusação.",
        "Aguardar o momento das alegações finais para postular a extinção da punibilidade, sendo certo que a viabilidade de debater o tema depende do reconhecimento de deficiência da defesa anteriormente constituída."
      ],
      "answer": 1,
      "explanation": "Julgada extinta a punibilidade, o juiz deve declará-lo de ofício ou a requerimento das partes, em qualquer fase do processo (art. 61 do CPP). Matéria de ordem pública, não preclui por não ter sido alegada na resposta à acusação.",
      "optionExplanations": [
        "Errada: pode ser requerida ao próprio juízo da causa, a qualquer tempo.",
        "Correta: art. 61 do CPP.",
        "Errada: não há preclusão para extinção da punibilidade.",
        "Errada: não é preciso aguardar alegações finais nem demonstrar deficiência da defesa anterior."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-067",
      "subject": "Direito Processual Penal",
      "topic": "Apelação contra decisão do Tribunal do Júri",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 65) Fábio foi submetido a julgamento pelo Tribunal do Júri e, ao final, condenado a uma pena de 15 anos de reclusão, em regime inicial fechado. Você, como advogado(a) de Fábio, interpôs tempestivo e cabível recurso. Assinale a opção que indica o recurso correto interposto e/ou suas características.",
      "options": [
        "O recurso cabível é de apelação e o efeito devolutivo é restrito aos fundamentos de interposição.",
        "A alegação de decisão manifestamente contrária à prova dos autos só pode ser repetida por, no máximo, três vezes.",
        "O recurso cabível é o recurso em sentido estrito e tem efeito regressivo que pode ser exercido pelos próprios jurados.",
        "O recurso cabível tem ampla devolutividade, podendo o Tribunal rever todos os aspectos da sentença penal condenatória, inclusive as teses atinentes à materialidade e à autoria."
      ],
      "answer": 0,
      "explanation": "Das decisões do Tribunal do Júri cabe apelação nas hipóteses taxativas do art. 593, III, do CPP, e o efeito devolutivo fica restrito aos fundamentos da interposição (Súmula 713 do STF). A decisão manifestamente contrária à prova só pode ser alegada uma vez por cada parte (art. 593, § 3º).",
      "optionExplanations": [
        "Correta: apelação com devolutividade restrita aos fundamentos invocados.",
        "Errada: o limite é de uma vez por cada parte, não três.",
        "Errada: o recurso é apelação, sem efeito regressivo perante jurados.",
        "Errada: a soberania dos veredictos impede ampla revisão de materialidade e autoria."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-068",
      "subject": "Direito Processual Penal",
      "topic": "Crime de racismo — ação penal pública incondicionada",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 66) Leda se candidatou a uma vaga de emprego na sociedade empresária X. Ao se apresentar, a sócia-administradora Vera afirmou que “pessoas de cor de pele escura não são compatíveis com o perfil da vaga”, impedindo, assim, que Leda prosseguisse no processo seletivo. Indignada, Leda procura você, como advogado(a), a fim de defender seus interesses. Atuando na seara criminal em defesa dos interesses de Leda, você pode",
      "options": [
        "propor acordo de não persecução penal à sociedade empresária X.",
        "ajuizar queixa-crime em face de Vera pelo delito de ação penal privada em tese ocorrido.",
        "promover, diretamente, a ação penal privada subsidiária da pública, de competência da Justiça Federal.",
        "comunicar o fato à autoridade policial e/ou ao Ministério Público, por se tratar de fato sujeito à ação penal pública incondicionada."
      ],
      "answer": 3,
      "explanation": "Impedir acesso a emprego por discriminação racial é crime de racismo (art. 4º da Lei nº 7.716/1989), de ação penal pública incondicionada; cabe comunicar o fato à autoridade policial e/ou ao Ministério Público para investigação e denúncia.",
      "optionExplanations": [
        "Errada: ANPP é proposto pelo Ministério Público ao investigado pessoa física, não pela vítima à empresa.",
        "Errada: não é delito de ação penal privada.",
        "Errada: ação privada subsidiária só cabe após inércia do MP no prazo legal, e não é caso de competência federal automática.",
        "Correta: racismo é de ação pública incondicionada."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-021",
      "subject": "Direito Processual Penal",
      "topic": "Violência doméstica — ANPP e ação penal",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 67) Bernardo agrediu Carolina, sua ex-companheira, causando-lhe lesões corporais leves, em razão de a vítima ser mulher. O delito em questão é apenado com reclusão de dois a cinco anos. Na qualidade de advogado(a) de Carolina, cabe notar que,",
      "options": [
        "apesar do término do relacionamento, as disposições da Lei de Violência Doméstica e Familiar contra a Mulher são aplicáveis; ademais, não é cabível o Acordo de Não Persecução Penal, não havendo medida processual consensual em favor de Bernardo.",
        "devido ao término do relacionamento, as disposições da Lei de Violência Doméstica e Familiar contra a Mulher não são aplicáveis, mas Bernardo não pode se beneficiar de sursis processual ante a quantidade de pena abstratamente cominada ao delito.",
        "apesar do término do relacionamento, as disposições da Lei de Violência Doméstica e Familiar contra a Mulher são aplicáveis, de forma a se admitir a retratação da representação de Carolina, antes do recebimento da denúncia, em audiência especialmente designada para tal fim.",
        "devido ao término do relacionamento, as disposições da Lei de Violência Doméstica e Familiar contra a Mulher não são aplicáveis, de modo que Bernardo pode se beneficiar de sursis processual."
      ],
      "answer": 0,
      "explanation": "A Lei nº 11.340/2006 aplica-se mesmo após o término da relação (art. 5º, III). O ANPP é vedado em crimes praticados contra a mulher por razões da condição de sexo feminino, no âmbito doméstico e familiar (art. 28-A, § 2º, IV, do CPP), e a lesão corporal nesse contexto é de ação pública incondicionada (Súmula 542 do STJ), sem retratação.",
      "optionExplanations": [
        "",
        "O fim do relacionamento não afasta a Lei Maria da Penha.",
        "Lesão corporal em violência doméstica é ação pública incondicionada, sem retratação.",
        "A Lei Maria da Penha se aplica a ex-companheiros."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-069",
      "subject": "Direito Processual Penal",
      "topic": "Testemunha proibida de depor — sigilo profissional",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 68) Em uma audiência, o Ministério Público indicou como testemunha a psiquiatra do réu. Após a qualificação da testemunha, você, na condição de advogado(a) do réu, deve",
      "options": [
        "solicitar exceção de suspeição da testemunha, em razão de sua profissão.",
        "oferecer contradita, alegando ser a testemunha proibida de depor por ter conhecimento dos fatos em razão de sua profissão.",
        "oferecer exceção de litispendência, já que a testemunha tem conhecimento dos fatos em razão de sua profissão.",
        "aguardar para alegar a nulidade apenas em eventual recurso extraordinário, momento previsto na legislação como o único adequado para esse tipo de arguição."
      ],
      "answer": 1,
      "explanation": "São proibidas de depor as pessoas que, em razão de função, ministério, ofício ou profissão, devam guardar segredo, salvo se desobrigadas pela parte interessada e quiserem dar o testemunho (art. 207 do CPP). A impugnação se faz por contradita, arguida antes do depoimento (art. 214 do CPP).",
      "optionExplanations": [
        "Errada: não é suspeição, mas proibição de depor por sigilo profissional.",
        "Correta: contradita fundada no art. 207 do CPP.",
        "Errada: litispendência não se aplica a testemunha.",
        "Errada: a arguição deve ser imediata, sob pena de preclusão."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-070",
      "subject": "Direito Previdenciário",
      "topic": "Acidente de trajeto — benefício por incapacidade temporária",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 69) Maria, empregada doméstica desde julho de 1990, no deslocamento para seu local de trabalho, sofreu um acidente em virtude de uma queda na saída do ônibus. Maria não sabe se deve procurar o sistema previdenciário desde já e se tem direito a algum benefício. Por isso, procurou você, como advogado(a). Assinale a opção que apresenta, corretamente, sua orientação.",
      "options": [
        "O direito ao benefício não é reconhecido, pois os empregados domésticos não são cobertos pela Previdência Social brasileira.",
        "Sobre o afastamento do trabalho, sendo superior a 15 dias consecutivos, haverá direito ao benefício previdenciário por incapacidade temporária.",
        "O benefício previdenciário deve ser requerido de imediato pelo sítio eletrônico do Instituto Nacional do Seguro Social (INSS) ou por central telefônica.",
        "Sobre o afastamento do trabalho, se a incapacidade for inferior a 30 dias de afastamento, não haverá qualquer direito subjetivo a benefício previdenciário."
      ],
      "answer": 1,
      "explanation": "A empregada doméstica é segurada obrigatória do RGPS e o acidente no percurso residência–trabalho equipara-se a acidente de trabalho (art. 21, IV, d, da Lei nº 8.213/1991). Havendo incapacidade temporária superior a 15 dias consecutivos, é devido o benefício por incapacidade temporária, dispensada a carência por se tratar de acidente (art. 26, II).",
      "optionExplanations": [
        "Errada: empregado doméstico é segurado obrigatório da Previdência.",
        "Correta: incapacidade superior a 15 dias gera direito ao benefício.",
        "Errada: o requerimento imediato, sem incapacidade superior ao período inicial, não é a orientação correta do caso.",
        "Errada: o marco legal é de 15 dias, não de 30."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-071",
      "subject": "Direito Previdenciário",
      "topic": "Auxílio-reclusão",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 70) Lucas, segurado obrigatório do Regime Geral de Previdência Social (RGPS), cometeu um crime e foi recolhido à prisão em regime fechado, em 1º/1/2023, tendo contribuído previamente por 24 meses. Sobre a hipótese narrada, assinale a afirmativa correta.",
      "options": [
        "O auxílio-reclusão é destinado ao segurado que foi preso, para que ele não fique desamparado.",
        "Os dependentes de Lucas fazem jus ao auxílio-reclusão, mesmo que o segurado preso não seja de baixa renda.",
        "A cônjuge de Lucas não poderá acumular o auxílio por incapacidade temporária que hoje recebe com o auxílio-reclusão decorrente da prisão do marido, devendo optar pelo mais favorável.",
        "O exercício de atividade remunerada do segurado recluso, em cumprimento de pena em regime fechado, não acarreta a perda do direito ao recebimento do auxílio-reclusão para seus dependentes."
      ],
      "answer": 3,
      "explanation": "O auxílio-reclusão é devido aos dependentes do segurado de baixa renda recolhido à prisão em regime fechado, cumprida a carência de 24 contribuições mensais (art. 80 da Lei nº 8.213/1991). O exercício de atividade remunerada pelo recluso em regime fechado não acarreta a perda do direito dos dependentes.",
      "optionExplanations": [
        "Errada: o benefício é dos dependentes, não do segurado preso.",
        "Errada: exige-se que o segurado seja de baixa renda.",
        "Errada: benefícios de titulares distintos não se confundem nessa vedação de acumulação.",
        "Correta: atividade remunerada do recluso em regime fechado não extingue o direito dos dependentes."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-072",
      "subject": "Direito do Trabalho",
      "topic": "Sócio retirante — fraude na alteração societária",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 71) Rogéria, sócia de uma sociedade empresária especializada em festas infantis, saiu fraudulentamente da empresa em 2018, transferindo formalmente suas cotas sociais a um dos empregados da sociedade empresária que não tinha condições econômicas ou solvabilidade. Rogéria, mesmo após sua saída, permaneceu com uma procuração da sociedade empresária para movimentar as contas bancárias e fazia uso regular delas com transferências para sua conta, pagamentos de empregados, fornecedores e outros compromissos. Em 2022, um dos empregados ajuizou uma reclamação trabalhista que terminou em acordo no valor de R$ 30.000 (trinta mil reais), que não foram pagos na data acertada. Não havendo condições de executar a sociedade empresária, você, como advogado(a) do exequente, requereu o incidente de desconsideração da personalidade jurídica, incluindo os sócios atuais e Rogéria. Sobre a ação interposta, considerando o que dispõe a CLT, assinale a afirmativa correta.",
      "options": [
        "Rogéria não poderá ser alcançada, porque desligou-se formalmente da sociedade empresária há mais de dois anos.",
        "A ex-sócia, em razão da fraude perpetrada, terá responsabilidade subsidiária em relação aos sócios atuais.",
        "Rogéria terá responsabilidade solidária para com os demais sócios, em virtude da fraude na alteração societária.",
        "Não existe responsabilidade dos sócios atuais, porque eles não agiram com fraude e, assim, Rogéria também não pode ser responsabilizada."
      ],
      "answer": 2,
      "explanation": "Comprovada fraude na alteração societária decorrente da modificação do contrato, o sócio retirante responde solidariamente com os demais (art. 10-A, § 2º, da CLT), afastado o limite temporal de dois anos da regra geral do caput.",
      "optionExplanations": [
        "Errada: a fraude afasta o limite de dois anos do sócio retirante.",
        "Errada: na fraude, a responsabilidade é solidária, não subsidiária em relação aos sócios atuais.",
        "Correta: art. 10-A, § 2º, da CLT.",
        "Errada: sócios atuais e retirante fraudulenta respondem, esta solidariamente."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-073",
      "subject": "Direito do Trabalho",
      "topic": "Anotação da CTPS — prazo e irrenunciabilidade",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 72) Sérgio foi contratado, em 2022, por uma indústria mecânica para receber um salário mensal de R$ 3.000 (três mil reais). Ele pediu para não ter a CTPS assinada, porque estava recebendo o seguro-desemprego do emprego anterior. Também não queria ter contracheque formal para que a ex-esposa não soubesse do novo emprego, uma vez que estava devendo a pensão alimentícia e não queria que houvesse desconto judicial. A sociedade empresária cedeu aos seus argumentos e não assinou sua carteira profissional. Sobre a decisão da sociedade empresária, considerando o que dispõe a CLT, assinale a afirmativa correta.",
      "options": [
        "Ela não precisa assinar a CTPS, desde que isso esteja previsto em norma coletiva.",
        "Ela agiu incorretamente, porque deveria anotar o contrato de trabalho na CTPS no prazo de cinco dias úteis.",
        "Ela está equivocada, pois a anotação da CTPS é direito irrenunciável e deve ser feita em 15 (quinze) dias corridos.",
        "Ela agiu corretamente, porque essa era a vontade livre manifestada pelo empregado e, atualmente, o negociado suplanta o legislado."
      ],
      "answer": 1,
      "explanation": "O empregador tem o prazo de cinco dias úteis para anotar na CTPS a admissão, a remuneração e as condições especiais do contrato (art. 29 da CLT). É norma de ordem pública: a vontade do empregado, ainda mais para fraudar seguro-desemprego e pensão alimentícia, não autoriza a omissão, nem norma coletiva pode suprimi-la.",
      "optionExplanations": [
        "Errada: norma coletiva não pode afastar a anotação da CTPS.",
        "Correta: prazo de cinco dias úteis do art. 29 da CLT.",
        "Errada: o prazo é de cinco dias úteis, não 15 dias corridos.",
        "Errada: direitos trabalhistas básicos são irrenunciáveis e o negociado não prevalece nesse ponto."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-074",
      "subject": "Direito do Trabalho",
      "topic": "Plano de demissão voluntária — quitação",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 73) As irmãs Margarida, Hortência e Rosa aderiram ao plano de demissão voluntária (PDV) oferecido pelos seus respectivos empregadores. No caso de Margarida, a previsão do PDV encontrava-se em acordo coletivo de trabalho; no caso de Hortência, estava previsto em convenção coletiva de trabalho; e, no caso de Rosa, em norma interna definida pelo empregador. Feitas as extinções dos contratos em 2024, sem ressalvas, as irmãs pretendem ajuizar reclamação trabalhista postulando direitos supostamente lesados ao longo do pacto laboral. Considerando a situação apresentada e os termos da CLT, assinale a afirmativa correta.",
      "options": [
        "Margarida e Hortência deram quitação plena e irrevogável dos direitos decorrentes da relação empregatícia, não podendo postular diferenças.",
        "As três irmãs poderão ajuizar ação trabalhista com chance de sucesso, porque não houve homologação do PDV no sindicato de classe das empregadas.",
        "A quitação geral somente ocorrerá no caso de Hortência, porque foi elaborada em convenção coletiva de trabalho.",
        "Nenhuma das irmãs poderá ajuizar ação, porque elas se submeteram às regras do PDV e não fizeram constar ressalva."
      ],
      "answer": 0,
      "explanation": "Os planos de demissão voluntária ou incentivada, previstos em convenção coletiva ou acordo coletivo de trabalho, ensejam quitação plena e irrevogável dos direitos decorrentes da relação empregatícia, salvo disposição em contrário estipulada entre as partes (art. 477-B da CLT). O PDV de Rosa, mero regulamento interno, não produz esse efeito.",
      "optionExplanations": [
        "Correta: acordo e convenção coletiva geram quitação plena (art. 477-B).",
        "Errada: a quitação do PDV coletivo não depende de homologação sindical individual.",
        "Errada: o acordo coletivo também gera quitação, não só a convenção.",
        "Errada: Rosa, cujo PDV era norma interna, não deu quitação plena."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-075",
      "subject": "Direito do Trabalho",
      "topic": "Negociado sobre o legislado — banco de horas e intervalo",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 75) Determinada sociedade empresária firmou acordo coletivo com o sindicato dos empregados dispondo sobre banco de horas e compensação de horas extras, assim como sobre redução de intervalo. A jornada inicial de oito horas diárias, de segunda a sexta-feira, e quatro horas no sábado, perfazendo um total de 44 horas foi alterada. Pelo acordo coletivo, foi estabelecido que os empregados trabalhariam 30 minutos a mais no final do dia de segunda a quinta-feira e teriam apenas 30 minutos de intervalo, o que aumentaria o total trabalhado para nove horas diárias. Na sexta-feira o trabalho seria normal, com oito horas de jornada e intervalo de uma hora, e não haveria mais trabalho aos sábados. As horas extras excedentes seriam compensadas em até três meses com folgas ou redução da jornada diária de acordo com o banco de horas. Alguns empregados ajuizaram reclamação trabalhista questionando a alteração, alegando prejuízo por trabalharem mais, com a redução do intervalo e uma maior jornada, afirmando que isso contrariava a CLT e a CRFB. Sobre a hipótese apresentada, assinale a afirmativa correta.",
      "options": [
        "O acordo coletivo é válido, exceto quanto ao banco de horas.",
        "O acordo coletivo é inválido com relação ao acréscimo de jornada, pois o limite diário constitucional é de oito horas.",
        "O acordo coletivo é inválido apenas com relação à redução do intervalo, pois, para a jornada de oito horas, o intervalo mínimo é de uma hora.",
        "Em todas as hipóteses, não há violação à CLT ou à CRFB, pois admite-se a prevalência do negociado sobre o legislado, respeitados os limites mínimos previstos na Constituição."
      ],
      "answer": 3,
      "explanation": "A convenção e o acordo coletivo têm prevalência sobre a lei para dispor sobre banco de horas anual e intervalo intrajornada, respeitado o limite mínimo de 30 minutos para jornadas superiores a seis horas (art. 611-A, II e III, da CLT). A compensação do sábado ao longo da semana e o banco de horas em três meses estão dentro dos limites constitucionais de jornada e compensação (art. 7º, XIII, da CF).",
      "optionExplanations": [
        "Errada: o banco de horas por acordo coletivo é válido.",
        "Errada: a Constituição admite compensação de horários mediante acordo ou convenção coletiva.",
        "Errada: o intervalo pode ser reduzido a 30 minutos por norma coletiva.",
        "Correta: prevalência do negociado nos temas do art. 611-A da CLT."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-076",
      "subject": "Direito Processual do Trabalho",
      "topic": "Terceirização — responsabilidade subsidiária e rito",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 76) Você, como advogado(a), foi procurado(a) por Orlando, ex-funcionário da sociedade empresária Limpeza Total Ltda., a qual prestava serviços para uma autarquia pública federal, aduzindo que foi dispensado sem receber as verbas rescisórias. Você deseja propor uma reclamação trabalhista em face da ex-empregadora, mas tem conhecimento de que esta não possui lastro financeiro algum, apesar do valor da causa da ação, que monta o equivalente a 30 salários mínimos. Orlando, como trabalhava no Departamento de Recursos Humanos, forneceu dados e provas de que a tomadora dos serviços nunca fiscalizou o contrato, nem conferiu o adimplemento de quaisquer dos direitos trabalhistas dos empregados terceirizados. Na melhor defesa de seu cliente, assinale a afirmativa que apresenta, corretamente, o que você deverá propor.",
      "options": [
        "Uma ação apenas em face da ex-empregadora, pois não cabe responsabilidade subsidiária da autarquia pública federal.",
        "Uma ação exclusivamente em face da tomadora dos serviços, pelo rito sumaríssimo, pois já tem conhecimento do inadimplemento da ex-empregadora.",
        "Uma reclamação trabalhista em face da ex-empregadora e da tomadora dos serviços, que responderá subsidiariamente, sendo certo que a ação correrá pelo rito ordinário.",
        "Uma reclamação trabalhista em face da ex-empregadora e da tomadora dos serviços, que responderá subsidiariamente, sendo certo que a ação correrá pelo rito sumaríssimo."
      ],
      "answer": 2,
      "explanation": "O ente público tomador responde subsidiariamente se evidenciada sua conduta culposa no cumprimento das obrigações da Lei de Licitações, especialmente na fiscalização do contrato (Súmula 331, V, do TST). Devem figurar no polo passivo prestadora e tomadora; e o procedimento sumaríssimo não se aplica às demandas em que é parte a Administração Pública direta, autárquica e fundacional (art. 852-A, parágrafo único, da CLT), logo o rito é o ordinário.",
      "optionExplanations": [
        "Errada: cabe responsabilidade subsidiária do ente público culposo na fiscalização.",
        "Errada: a prestadora deve integrar o polo passivo e o rito não é sumaríssimo.",
        "Correta: ambas no polo passivo, subsidiariedade da autarquia e rito ordinário.",
        "Errada: contra autarquia pública não cabe rito sumaríssimo."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-022",
      "subject": "Direito Processual do Trabalho",
      "topic": "Perempção trabalhista",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 77) José Luiz ajuizou reclamação trabalhista em face de Lojas Internacionais Ltda., pleiteando verbas resilitórias e horas extras. No dia da audiência, apesar de regularmente notificado, José Luiz injustificadamente não compareceu. Seu advogado, presente, requereu a dispensa de custas pela gratuidade de justiça, o que foi deferido pelo Juiz, com a concordância do réu e do respectivo advogado, também presentes na audiência. Ação idêntica foi ajuizada um mês após o fato, e, de novo, José Luiz injustificadamente não compareceu, sendo que, dessa vez, uma hora após a audiência, ele compareceu à sala de audiência e disse ao Juiz e ao secretário da audiência que dormira demais, perdendo a hora, e, por isso, atrasou-se e não chegou no horário. Foi juntada certidão do fato ao processo, no qual, novamente, foi acolhido o seu requerimento de gratuidade de justiça. As duas ações anteriormente ajuizadas foram extintas sem resolução do mérito. Agora, você foi procurado por José Luiz para, como advogado(a), ajuizar outra ação idêntica. Sobre as consequências das ausências de José Luiz para o ajuizamento de outra demanda, assinale a afirmativa correta.",
      "options": [
        "Ocorrerá a confissão do autor.",
        "Não há penalidade, já que José Luiz, em ambas as situações, foi dispensado do pagamento das custas.",
        "José Luiz incorrerá na pena da perempção, perdendo, pelo prazo de seis meses, o direito de reclamar perante a Justiça do Trabalho.",
        "José Luiz poderá reclamar imediatamente, mas, independentemente, da prescrição parcial quinquenal, será descontado do prazo da sua reclamação o período de seis meses."
      ],
      "answer": 2,
      "explanation": "O art. 732 da CLT impõe a perempção: quem der causa a dois arquivamentos seguidos por não comparecer à audiência perde, por seis meses, o direito de reclamar perante a Justiça do Trabalho. A gratuidade de justiça dispensa custas, mas não afasta a perempção.",
      "optionExplanations": [
        "Ausência do reclamante gera arquivamento, não confissão.",
        "A dispensa de custas não elimina a pena de perempção do art. 732 da CLT.",
        "",
        "A consequência é a perda temporária do direito de reclamar, não desconto do prazo prescricional."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-023",
      "subject": "Direito Processual do Trabalho",
      "topic": "Ônus da prova — horas extras e 13º salário",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 78) Você, na qualidade de advogado(a) de Pedro, ajuizou reclamação trabalhista em face da indústria de calçados Guanabara. Pedro trabalhou para a sociedade empresária ré, entre os anos de 2018 e 2022, e afirma que não recebeu o 13º salário de 2021 e que trabalhava cerca de 10 horas por dia. Você ajuizou reclamação trabalhista, pretendendo o pagamento do 13º salário de 2021 e as horas extras. A ex-empregadora apresentou defesa, aduzindo que pagou o 13º salário, que, conforme cartões de ponto juntados, Pedro não realizava horas extras e sua jornada estava prevista em norma coletiva da categoria. Na qualidade de advogado(a) de Pedro, você impugnou os cartões de ponto argumentando que não refletiam o real horário laborado, sendo certo que os documentos mostram horários variados de início e fim da jornada. Acerca do ônus da prova que incumbirá ao seu cliente, de acordo com a CLT, e o entendimento jurisprudencial consolidado do TST, assinale a afirmativa correta.",
      "options": [
        "O ônus da prova do pagamento do 13º salário caberá à ré e, o das horas extras, ao autor.",
        "A ré deverá provar o pagamento do 13º salário, assim como a inexistência das horas extras, uma vez que os controles de ponto foram impugnados.",
        "Em razão da variação de horários registrada nos cartões de ponto, o ônus da prova recairá sobre a ré para as horas extras, bem como para o 13º salário, já que o pagamento é fato extintivo da obrigação.",
        "Dada a variação de horários, há presunção absoluta da validade da jornada indicada nos cartões de ponto, tendo a ré se desincumbido do ônus. Cabe à ré a prova do pagamento do 13º salário, por ser fato extintivo da obrigação."
      ],
      "answer": 0,
      "explanation": "O pagamento é fato extintivo, cujo ônus é da ré (art. 818 da CLT). Quanto às horas extras, cartões de ponto com horários variados são presumidamente válidos (Súmula 338 do TST); a simples impugnação não inverte o ônus, cabendo ao autor provar a jornada extraordinária.",
      "optionExplanations": [
        "",
        "Impugnação genérica não inverte o ônus quando os cartões têm horários variados.",
        "Horários variados conferem presunção de validade aos cartões, mantendo o ônus do autor.",
        "A presunção de validade é relativa, não absoluta."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV",
      "sourceUrl": "https://www.sijur.com.br/provas-anteriores-oab/43-exame/",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-077",
      "subject": "Direito Processual do Trabalho",
      "topic": "Prova testemunhal — protestos e nulidades",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 79) Em sede de reclamação trabalhista, você é advogado(a) da parte autora, um ex-empregado de uma sociedade empresária. No curso da instrução, após ser ouvida uma testemunha da ré, o advogado da parte contrária requereu a oitiva da segunda testemunha, que estava sentada dentro da sala de audiência, tendo presenciado o curso da instrução até aquele momento. Apesar da sua manifestação em sentido contrário, o Juiz deferiu a produção da prova, prosseguindo com a instrução, sendo certo que permitiu que o advogado da parte ré interrogasse diretamente a testemunha, o que causava o risco de indução de respostas. A fim de assegurar o bom curso da instrução probatória, assinale a afirmativa que apresenta a ação que você, corretamente, assumiu na defesa do interesse de seu cliente.",
      "options": [
        "Interpor reclamação correicional imediatamente, o que acarretará na suspensão da audiência.",
        "Interpor agravo de instrumento contra a decisão de prosseguimento na instrução, acarretando a suspensão do processo.",
        "Lavrar protesto quanto à presença da testemunha na sala de audiência durante a instrução, mas não há irregularidade quanto à forma de inquirição.",
        "Consignar protestos pela contaminação do depoimento da segunda testemunha da ré, bem como pela inquirição direta da testemunha, na primeira oportunidade de se manifestar em audiência."
      ],
      "answer": 3,
      "explanation": "As testemunhas devem permanecer incomunicáveis e fora da sala até serem chamadas (art. 824 da CLT), e a inquirição é feita pelo juiz, podendo as partes reinquirir por seu intermédio (art. 820 da CLT). Decisões interlocutórias no processo do trabalho não são recorríveis de imediato (art. 893, § 1º, da CLT; Súmula 214 do TST); cabe consignar protestos na primeira oportunidade para arguir a nulidade, sob pena de preclusão (art. 795 da CLT).",
      "optionExplanations": [
        "Errada: reclamação correicional não suspende a audiência nem é a via adequada ao caso.",
        "Errada: agravo de instrumento trabalhista só cabe contra despacho que denega seguimento a recurso, sem efeito suspensivo automático.",
        "Errada: a inquirição direta pela parte também é irregular; o interrogatório é do juiz.",
        "Correta: protestos tempestivos contra ambas as irregularidades."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "oab43-078",
      "subject": "Direito Processual do Trabalho",
      "topic": "Execução contra a Fazenda Pública — embargos",
      "banca": "FGV",
      "level": "Superior",
      "curso": "OAB",
      "difficulty": "Alta",
      "question": "(OAB 43º Exame, questão 80) Em execução que tramita perante a 120ª Vara do Trabalho de Salvador, o executado é um ente público condenado de forma subsidiária em virtude de uma terceirização na qual foi comprovado que não houve fiscalização adequada. Contudo, o valor homologado pelo Juízo não obteve a concordância do executado, que entende estar majorado em relação à coisa julgada formada. Considerando a dinâmica da execução prevista na norma de regência, assinale a afirmativa correta.",
      "options": [
        "É desnecessária a garantia do Juízo e o ente público terá 30 (trinta) dias para embargar.",
        "Caberá ao ente público garantir o Juízo e ajuizar embargos à execução no prazo de oito dias.",
        "É desnecessária a garantia do Juízo e o ente público terá oito dias para embargar.",
        "Caberá ao ente público garantir o Juízo e ajuizar embargos à execução no prazo de 16 dias."
      ],
      "answer": 0,
      "explanation": "Na execução contra a Fazenda Pública, não se exige garantia do juízo para embargar, e o prazo para embargos à execução é de 30 dias (art. 1º-B da Lei nº 9.494/1997, que deu nova redação ao art. 884 da CLT). O prazo de oito dias é o do embargos do executado comum, após garantia ou penhora.",
      "optionExplanations": [
        "Correta: sem garantia prévia e prazo de 30 dias para a Fazenda Pública.",
        "Errada: oito dias e garantia são a regra do executado privado.",
        "Errada: o prazo da Fazenda é de 30 dias.",
        "Errada: não há prazo de 16 dias nem exigência de garantia para o ente público."
      ],
      "ano": 2025,
      "orgao": "OAB",
      "cargo": "Exame de Ordem 43",
      "source": "Prova oficial OAB 43º Exame — FGV (caderno tipo 1)",
      "sourceUrl": "https://s.oab.org.br/arquivos/2025/04/145104f9-1301-453d-9079-3d5af4f8e60a.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    }
  ];
  window.GameGuessAcademyBankOAB43 = { questions };
  const v5 = window.GameGuessAcademyContentV5;
  if (v5 && Array.isArray(v5.questions)) v5.questions.push(...questions);
})();
