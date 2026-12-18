(() => {
  'use strict';
  const VERSION = '1.0.0';
  const STORE = 'ggAcademyPE2027Batch30';
  const EXAMS = [
    {id:'pppe-seres-2022',name:'Polícia Penal PE — Policial Penal',year:2022,bank:'Cebraspe',prefix:'serespe2022-policialpenal-',expected:57,group:'Segurança',targets:['pppe'],note:'Última prova de Policial Penal PE; conteúdo e banca diretamente relevantes.'},
    {id:'pcpe-agente-2024',name:'PCPE — Agente de Polícia',year:2024,bank:'Cebraspe',prefix:'pcpe-agente-2024-',expected:52,group:'Segurança',targets:['pcpe-agente','pcpe-delegado'],note:'Caderno de Agente, com gabarito definitivo e questões anuladas excluídas.'},
    {id:'pcpe-escrivao-2024',name:'PCPE — Escrivão de Polícia',year:2024,bank:'Cebraspe',prefix:'pcpe-escrivao-2024-',expected:55,group:'Segurança',targets:['pcpe-agente','pcpe-delegado'],note:'Última prova Cebraspe de Escrivão da PCPE.'},
    {id:'pcpe-delegado-2024',name:'PCPE — Delegado de Polícia',year:2024,bank:'Cebraspe',prefix:'pcpe-delegado-2024-',expected:97,group:'Segurança',targets:['pcpe-delegado'],note:'Prova extensa com disciplinas jurídicas, legislação estadual, Medicina Legal e Criminologia.'},
    {id:'pmpe-soldado-2024',name:'PMPE — Soldado',year:2024,bank:'Instituto AOCP',prefix:'pmpe-soldado-2024-',expected:54,group:'Segurança',targets:['pmpe'],note:'Mesmo órgão e banca do concurso atual; seis anuladas foram excluídas.'},
    {id:'pmpe-oficial-2024',name:'PMPE — Oficial',year:2024,bank:'Instituto AOCP',prefix:'pmpe-oficial-2024-',expected:64,group:'Segurança',targets:['pmpe'],note:'Base complementar para conteúdo policial e prova AOCP.'},
    {id:'cbmpe-soldado-2024',name:'CBMPE — Soldado',year:2024,bank:'Instituto AOCP',prefix:'cbmpe-soldado-2024-',expected:34,group:'Segurança',targets:['cbmpe'],note:'Cobertura parcial: 34 itens transcritos e conferidos, não é apresentada como prova completa.'},
    {id:'cbmpe-oficial-2024',name:'CBMPE — Oficial',year:2024,bank:'Instituto AOCP',prefix:'cbmpe-oficial-2024-',expected:60,group:'Segurança',targets:['cbmpe'],note:'Prova de Oficial, mesma instituição e banca do certame de 2027.'},
    {id:'policia-cientifica-2016',name:'Polícia Científica PE — Auxiliar de Perito',year:2016,bank:'Cebraspe',prefix:'policia-cientifica-pe-2016-auxiliar-perito-',expected:57,group:'Segurança',targets:['pcpe-agente','pcpe-delegado'],note:'Referência de conteúdos de perícia, legislação e conhecimentos gerais; prova antiga.'},
    {id:'sespe-enfermeiro-2018',name:'SES-PE — Analista em Saúde / Enfermeiro',year:2018,bank:'Instituto AOCP',prefix:'sespe-analista-enf-2018-',expected:39,group:'Saúde',targets:['sespe'],note:'Base de estilo AOCP e conhecimentos de saúde; adaptar ao cargo do edital novo.'},
    {id:'sespe-tecnico-enfermagem-2018',name:'SES-PE — Técnico de Enfermagem',year:2018,bank:'Instituto AOCP',prefix:'sespe-tecenf-2018-',expected:39,group:'Saúde',targets:['sespe'],note:'Prova de nível técnico com gabarito definitivo e explicações próprias.'},
    {id:'ifpe-ti-2025',name:'IFPE — Analista de TI / Infraestrutura e Segurança',year:2025,bank:'FUNCERN',prefix:'ifpe2025-analista-ti-infra-',expected:49,group:'TI e Administrativo',targets:['crcpe-ti','crcpe-suporte','ufpe-outros'],note:'Conteúdo recente de infraestrutura, sistemas, redes e segurança.'},
    {id:'ifpe-administracao-2025',name:'IFPE — Assistente em Administração',year:2025,bank:'FUNCERN',prefix:'ifpe2025-assistente-adm-',expected:49,group:'TI e Administrativo',targets:['ufpe-assistente','crcpe-assistente','crcpe-administrativo','caruaru'],note:'Português, legislação, integridade e rotinas administrativas.'},
    {id:'ufpe-assistente-2023',name:'UFPE — Assistente em Administração',year:2023,bank:'FADE/UFPE',prefix:'ufpe2023-assistente-adm-',expected:57,group:'TI e Administrativo',targets:['ufpe-assistente','crcpe-assistente','crcpe-administrativo'],note:'Mesmo órgão e cargo do concurso UFPE com prova em janeiro de 2027.'},
    {id:'ufrpe-assistente-2024',name:'UFRPE — Assistente em Administração',year:2024,bank:'FADURPE',prefix:'ufrpe2024-assistente-administracao-',expected:59,group:'TI e Administrativo',targets:['ufpe-assistente','ufpe-outros','crcpe-assistente','crcpe-administrativo'],note:'Prova recente de universidade federal, legislação e conhecimentos específicos.'},
    {id:'ufape-assistente-2024',name:'UFAPE — Assistente em Administração',year:2024,bank:'Instituto Access',prefix:'ufape2024-assistente-administracao-',expected:55,group:'TI e Administrativo',targets:['ufpe-assistente','ufpe-outros','crcpe-assistente','crcpe-administrativo'],note:'Prova de universidade federal pernambucana; 55 itens conferidos.'},
    {id:'sefaz-assistente-2022',name:'SEFAZ-PE — Assistente de Apoio Administrativo',year:2022,bank:'IAUPE/UPENET',prefix:'sefaz-pe-2022-assistente-',expected:54,group:'Administrativo e Fiscal',targets:['crcpe-assistente','crcpe-administrativo','caruaru'],note:'Concurso estadual pernambucano, nível médio; 54 itens disponíveis.'},
    {id:'sefaz-analista-2022',name:'SEFAZ-PE — Analista de Apoio Administrativo',year:2022,bank:'IAUPE/UPENET',prefix:'sefaz-pe-2022-analista-',expected:54,group:'Administrativo e Fiscal',targets:['crcpe-administrativo','crcpe-ti'],note:'Nível superior; conteúdo administrativo e fiscal como base complementar.'},
    {id:'mppe-tecnico-2018',name:'MPPE — Técnico Ministerial / Área Administrativa',year:2018,bank:'FCC',prefix:'mppe2018-tecnico-',expected:50,group:'Jurídico e Tribunais',targets:['mppe'],note:'Última prova de Técnico Ministerial; banca atual do novo concurso é FGV, não FCC.'},
    {id:'mppe-analista-juridica-2018',name:'MPPE — Analista Ministerial / Área Jurídica',year:2018,bank:'FCC',prefix:'mppe-analista-juridica-2018-',expected:50,group:'Jurídico e Tribunais',targets:['mppe'],note:'Referência jurídica do próprio MPPE; banca do próximo certame foi escolhida como FGV.'},
    {id:'dpe-defensor-2025',name:'DPE-PE — Defensor Público',year:2025,bank:'FGV',prefix:'dpe-pe-defensor-2025-',expected:100,group:'Jurídico e Tribunais',targets:['mppe','pcpe-delegado'],note:'Conteúdo jurídico e estilo FGV; não equivale a prova de cargo técnico.'},
    {id:'tjpe-analista-2025',name:'TJPE — Analista Judiciário / Judiciária',year:2025,bank:'IBFC',prefix:'tjpe2025-analista-',expected:60,group:'Jurídico e Tribunais',targets:['mppe'],note:'Prova recente de tribunal pernambucano, com gabarito pós-recursos.'},
    {id:'trepe-tecnico-2024',name:'TRE-PE — Técnico Judiciário / Área Administrativa',year:2024,bank:'Cebraspe',prefix:'trepe2024-tecnico-adm-',expected:114,group:'Jurídico e Tribunais',targets:['mppe','caruaru','crcpe-administrativo'],note:'114 itens disponíveis de prova unificada; anulados excluídos e alteração definitiva aplicada.'},
    {id:'trt6-tecnico-2025',name:'TRT-6 — Técnico Judiciário / Área Administrativa',year:2025,bank:'FCC',prefix:'trt6-2025-tecnico-adm-',expected:60,group:'Jurídico e Tribunais',targets:['mppe','caruaru','crcpe-administrativo'],note:'Prova recente aplicada em Pernambuco, 60 questões com gabarito conferido.'},
    {id:'upe-assistente-2026',name:'UPE — Assistente Técnico em Gestão Universitária',year:2026,bank:'IAUPE/UPENET',prefix:'upe2026-assistente-adm-',expected:69,group:'Educação e Universidades',targets:['upe','caruaru','crcpe-assistente'],note:'Prova mais recente da UPE para área administrativa; uma anulada excluída.'},
    {id:'upe-assistente-2017',name:'UPE — Assistente Técnico em Gestão Universitária',year:2017,bank:'IAUPE/UPENET',prefix:'upe2017-assistente-adm-',expected:39,group:'Educação e Universidades',targets:['upe','caruaru'],note:'Referência histórica de conhecimentos específicos, Português e Raciocínio Lógico.'},
    {id:'camara-recife-assistente-2014',name:'Câmara do Recife — Assistente Administrativo Legislativo',year:2014,bank:'FGV',prefix:'camara-recife2014-assistente-administrativo-legislativo-',expected:52,group:'Administrativo e Fiscal',targets:['caruaru','crcpe-assistente','crcpe-administrativo'],note:'Prova de Câmara municipal; usar como base de rotinas administrativas, não como edital atual.'},
    {id:'alepe-agente-2014',name:'ALEPE — Agente Legislativo',year:2014,bank:'FCC',prefix:'alepe2014agente-',expected:47,group:'Administrativo e Fiscal',targets:['caruaru','crcpe-assistente','crcpe-administrativo'],note:'Último concurso de servidores da ALEPE; prova antiga, usada apenas como base.'},
    {id:'sme-recife-professor-2023',name:'SME Recife — Professor I',year:2023,bank:'Cebraspe',prefix:'sme-recife-prof1-2023-',expected:115,group:'Educação e Universidades',targets:['sme-recife'],note:'115 itens de prova anterior, com cinco anulados excluídos.'},
    {id:'seepe-portugues-2022',name:'SEE-PE — Professor de Língua Portuguesa',year:2022,bank:'Cebraspe',prefix:'seepe2022-prof-lp-',expected:110,group:'Educação e Universidades',targets:['sme-recife'],note:'110 itens reais; seis anulados e itens dependentes de imagem foram excluídos.'}
  ];
  const TARGETS = [
    {id:'ufpe-assistente',name:'UFPE — Assistente em Administração',date:'2027-01-17',dateLabel:'17/01/2027',status:'Edital publicado',kind:'confirmed',detail:'Concurso TAE da UFPE, Edital 12/2026. 114 vagas somando os cargos; prova de Assistente em Administração marcada para esta data.',registration:'Inscrições encerradas em 08/09/2026.',priority:1,subjects:['Língua Portuguesa','Matemática e Raciocínio Lógico','Informática','Legislação aplicada ao serviço público','Conhecimentos específicos de Administração'],focus:'Prioridade imediata: revise o edital 12/2026, faça questões da prova anterior da UFPE e complete com UFRPE, UFAPE e IFPE.'},
    {id:'ufpe-outros',name:'UFPE — Demais cargos TAE',date:'2027-01-24',dateLabel:'24/01/2027',status:'Edital publicado',kind:'confirmed',detail:'Demais cargos do concurso TAE com prova agendada para 24/01/2027, conforme cronograma da organizadora.',registration:'Inscrições encerradas em 08/09/2026.',priority:2,subjects:['Português','Conhecimentos específicos do cargo','Legislação do serviço público'],focus:'A trilha deve ser ajustada ao cargo inscrito: técnico, analista ou área de saúde/TI.'},
    {id:'pmpe',name:'PMPE — Soldado e Oficial',date:'2027-02-21',dateLabel:'21/02/2027',status:'Edital publicado',kind:'confirmed',detail:'1.320 vagas no total: 1.250 para Soldado e 70 para Oficial. Banca Instituto AOCP.',registration:'Inscrições encerradas em 23/11/2026.',priority:3,subjects:['Língua Portuguesa','História de Pernambuco','Raciocínio Lógico','Informática','Direito Constitucional','Direitos Humanos','Legislação específica','Redação'],focus:'Treinar AOCP pela prova PMPE 2024. Intercale redação e revisão de História de Pernambuco.'},
    {id:'cbmpe',name:'CBMPE — Soldado e Oficial',date:'2027-02-28',dateLabel:'28/02/2027',status:'Edital publicado',kind:'confirmed',detail:'570 vagas no total: 510 para Soldado e 60 para Oficial. Banca Instituto AOCP.',registration:'Inscrições encerradas em 23/11/2026.',priority:4,subjects:['Língua Portuguesa','Matemática e Raciocínio Lógico','Informática','Física','Química','Biologia','Direito Constitucional','Legislação militar'],focus:'Use as provas de Soldado e Oficial do CBMPE. O banco de Soldado tem cobertura parcial de 34 itens; o de Oficial tem 60.'},
    {id:'pcpe-agente',name:'PCPE — Agente e Escrivão',date:'2027-03-07',dateLabel:'07/03/2027',status:'Edital publicado',kind:'confirmed',detail:'Provas de Agente (1.200 vagas) e Escrivão (70 vagas), organizadas pelo Cebraspe.',registration:'Inscrições encerradas em 16/12/2026.',priority:5,subjects:['Língua Portuguesa','Informática','Raciocínio Lógico','Estatística','Direito Constitucional','Direito Administrativo','Direito Penal','Processo Penal','Legislação especial'],focus:'Faça baterias separadas de Agente e Escrivão. Priorize o padrão Cebraspe e revise alterações do gabarito definitivo.'},
    {id:'pcpe-delegado',name:'PCPE — Delegado',date:'2027-03-14',dateLabel:'14/03/2027',status:'Edital publicado',kind:'confirmed',detail:'45 vagas para Delegado. Prova organizada pelo Cebraspe.',registration:'Inscrições encerradas em 16/12/2026.',priority:6,subjects:['Direito Constitucional','Direito Administrativo','Direito Penal','Processo Penal','Legislação penal especial','Legislação estadual','Medicina Legal','Criminologia','Direito Civil e Tributário'],focus:'Use o caderno de Delegado 2024 como treino principal; complemente com questões jurídicas da DPE-PE/FGV.'},
    {id:'pppe',name:'Polícia Penal PE — Policial Penal',date:'2027-03-21',dateLabel:'21/03/2027',status:'Edital publicado',kind:'confirmed',detail:'700 vagas; organização Cebraspe. A prova tem data divulgada no cronograma do certame.',registration:'Inscrições até 04/01/2027; confira requisitos e condições no edital antes de pagar.',priority:7,subjects:['Língua Portuguesa','Direito Penal','Processo Penal','Direito Constitucional','Direito Administrativo','Execução Penal','Direitos Humanos','Informática'],focus:'A prova SERES-PE 2022 é o treino mais alinhado: faça o caderno inteiro e transforme erros de Execução Penal e Direito Penal em revisão.'},
    {id:'crcpe-assistente',name:'CRC-PE — Assistente Administrativo',date:'2027-04-04',dateLabel:'04/04/2027',status:'Inscrições abertas',kind:'confirmed',detail:'Edital 01/2026, Quadrix. Uma vaga imediata e cadastro de reserva; 360 vagas no conjunto do concurso.',registration:'Inscrições de 08/12/2026 a 19/01/2027; pagamento até 20/01/2027.',priority:8,subjects:['Língua Portuguesa','Raciocínio Lógico e Matemática','Informática','Ética no serviço público','Legislação da Administração Pública','Conhecimentos específicos de Assistente Administrativo','Prova discursiva'],focus:'Estudo específico do edital: 20 questões básicas, 10 complementares e 30 específicas, além de texto discursivo de 20 a 30 linhas. Treine administração, atendimento, arquivo, protocolo, comunicação e rotinas administrativas.'},
    {id:'crcpe-administrativo',name:'CRC-PE — Analista Administrativo / RH',date:'2027-04-04',dateLabel:'04/04/2027',status:'Inscrições abertas',kind:'confirmed',detail:'Edital 01/2026, Quadrix. Cargos de nível superior; quantidade de vagas imediatas e cadastro varia por cargo.',registration:'Inscrições de 08/12/2026 a 19/01/2027.',priority:9,subjects:['Língua Portuguesa','Raciocínio Lógico e Matemática','Noções de Informática','Ética e legislação pública','Administração','Gestão de pessoas','Prova discursiva'],focus:'Faça a parte comum do CRC-PE e reserve a maior parte das sessões para conhecimentos específicos do cargo efetivamente escolhido.'},
    {id:'crcpe-ti',name:'CRC-PE — Analista de TI / Suporte',date:'2027-04-04',dateLabel:'04/04/2027',status:'Inscrições abertas',kind:'confirmed',detail:'Edital 01/2026, Quadrix. Cargo de Analista de Suporte e Analista de Tecnologia da Informação; conferir requisitos acadêmicos de cada cargo.',registration:'Inscrições de 08/12/2026 a 19/01/2027.',priority:10,subjects:['Língua Portuguesa','Raciocínio Lógico e Matemática','Inglês','Ética e legislação pública','Redes TCP/IP','Windows e Linux','Segurança, backup e virtualização','Serviços de TI e desenvolvimento','Prova discursiva'],focus:'O programa é específico: sistemas operacionais, redes, protocolos, segurança, backup, ITSM e infraestrutura. Use a prova IFPE Analista de TI como base técnica, sem tratá-la como prova Quadrix.'},
    {id:'sespe',name:'SES-PE — Saúde',date:'',dateLabel:'Edital previsto até o fim do 1º trimestre de 2027',status:'Banca em definição',kind:'forecast',detail:'1.263 vagas autorizadas: 428 médicos, 283 analistas em saúde, 542 assistentes em saúde e 10 fiscais sanitários. A secretária da SAD indicou expectativa de edital até março de 2027.',registration:'Ainda sem edital, banca, inscrições ou data de prova confirmados.',priority:11,subjects:['Língua Portuguesa','Legislação do SUS','Conhecimentos específicos do cargo','Informática','Raciocínio Lógico'],focus:'Estude o núcleo comum e use SES-PE 2018 apenas como referência histórica. O conteúdo específico deve ser atualizado quando sair o novo edital.'},
    {id:'mppe',name:'MPPE — Servidores',date:'',dateLabel:'Sem data de prova publicada',status:'FGV escolhida; edital não publicado',kind:'forecast',detail:'O MPPE oficializou a escolha da FGV. Cargos, número de vagas, conteúdo e datas só serão conhecidos com o edital.',registration:'Acompanhar publicação da contratação e do edital.',priority:12,subjects:['Língua Portuguesa','Raciocínio Lógico','Informática','Direito Constitucional','Direito Administrativo','Legislação institucional','Conhecimentos específicos do cargo'],focus:'Use os cadernos MPPE 2018 para conteúdo do órgão, mas treine também questões FGV: a banca antiga foi FCC.'},
    {id:'caruaru',name:'Câmara Municipal de Caruaru',date:'',dateLabel:'Cronograma e edital ainda serão publicados',status:'Consulplan autorizada a iniciar os serviços',kind:'forecast',detail:'20 vagas efetivas: 14 de nível médio e seis de nível superior. Ordem de início dos serviços assinada em 14/12/2026.',registration:'Sem datas de inscrição ou prova confirmadas.',priority:13,subjects:['Língua Portuguesa','Raciocínio Lógico','Informática','Direito Administrativo','Administração pública','Conhecimentos específicos do cargo'],focus:'Use Câmara do Recife, ALEPE, UPE e SEFAZ como base administrativa provisória; troque os pesos assim que o edital for publicado.'},
    {id:'gcm-recife',name:'Guarda Civil Municipal do Recife',date:'',dateLabel:'Sem data de prova publicada',status:'Comissão oficial formada',kind:'forecast',detail:'A Prefeitura criou comissão para conduzir os preparativos do concurso de 400 vagas. Banca e edital ainda dependem das etapas administrativas.',registration:'Aguardar banca, edital e cronograma.',priority:14,subjects:['Língua Portuguesa','Raciocínio Lógico','Informática','Direito Constitucional','Direito Administrativo','Direitos Humanos','Legislação municipal'],focus:'Base policial provisória com PMPE e PCPE, mas não assumir banca nem programa até a publicação do edital.'},
    {id:'sme-recife',name:'Rede Municipal do Recife — Educação',date:'',dateLabel:'Planejamento para 2027; sem prova marcada',status:'Preparação preliminar',kind:'forecast',detail:'A Prefeitura sinalizou planejamento de concursos anuais para a educação a partir de 2027; não há edital, cargos ou cronograma detalhado publicado para esta seleção.',registration:'Acompanhar atos oficiais da Prefeitura e Secretaria de Educação.',priority:15,subjects:['Língua Portuguesa','Conhecimentos pedagógicos','Legislação educacional','Conhecimentos específicos da disciplina'],focus:'Use SME Recife 2023 e SEE-PE 2022 para construir base, mas não trate os conteúdos como edital futuro confirmado.'},
    {id:'upe',name:'UPE — Assistente Técnico, Analista Técnico e Médicos',date:'',dateLabel:'Sem data de prova publicada',status:'Comissão formada; banca a definir',kind:'forecast',detail:'Concurso autorizado e com comissão formada para 169 vagas: 21 Analistas Técnicos em Gestão Universitária, 31 Assistentes Técnicos em Gestão Universitária e 117 Médicos. A banca e o cronograma ainda não foram publicados.',registration:'Aguardar edital e definição da banca.',priority:16,subjects:['Língua Portuguesa','Raciocínio Lógico','Informática','Legislação do serviço público','Conhecimentos específicos do cargo'],focus:'Para Assistente, use UPE 2026 como principal referência e UPE 2017 como comparação histórica. Para Analista e Médico, será necessário completar com conteúdo específico após o edital.'}
  ];
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  function pool(){ return window.GameGuessAcademyQuestionsV9?.pool?.() || []; }
  function isPracticeable(q){
    return !!q && Number.isInteger(q.answer) && Array.isArray(q.options) && q.answer >= 0 && q.answer < q.options.length &&
      q.options.length >= 2 && String(q.explanation || '').trim().length > 0 &&
      q.answerStatus !== 'needs_resolution' && q.answerStatus !== 'needs_explanation' &&
      q.answerStatus !== 'annulled' && q.reviewStatus !== 'pending_review';
  }
  function catalog(sourcePool){
    const all = Array.isArray(sourcePool) ? sourcePool : pool();
    return EXAMS.map(exam => {
      const loaded = all.filter(q => String(q?.id || '').startsWith(exam.prefix));
      const ready = loaded.filter(isPracticeable);
      return {...exam, loadedCount:loaded.length, readyCount:ready.length, questions:loaded, readyQuestions:ready};
    });
  }
  function daysLeft(date){
    if(!date)return null;
    const now = new Date();
    const today = new Date(now.getFullYear(),now.getMonth(),now.getDate());
    const target = new Date(date+'T12:00:00');
    return Math.ceil((target-today)/86400000);
  }
  function readStats(){
    try{return JSON.parse(localStorage.getItem(STORE)||'{}')}catch{return {}}
  }
  function saveStats(stats){
    try{localStorage.setItem(STORE,JSON.stringify(stats))}catch{}
  }
  let targetFilter = 'all';
  let groupFilter = 'all';
  let searchTerm = '';
  let quiz = null;
  let selectedExam = 'pppe-seres-2022';
  let lastSummary = null;

  function targetCard(target){
    const d=daysLeft(target.date);
    const dLabel=d===null?'':(d<0?'Prova já realizada':(d===0?'É hoje':d+' dias restantes'));
    const kind=target.kind==='confirmed'?'confirmado':'previsão';
    const tags=target.kind==='confirmed'?'pe27-badge-confirmed':'pe27-badge-forecast';
    return '<article class="pe27b-target"><div class="pe27b-target-head"><div><span class="pe27b-kicker">'+esc(target.status)+'</span><h4>'+esc(target.name)+'</h4></div><span class="pe27b-badge '+tags+'">'+kind+'</span></div><p class="pe27b-date">'+esc(target.dateLabel)+'</p>'+(dLabel?'<p class="pe27b-count">'+esc(dLabel)+'</p>':'')+'<p>'+esc(target.detail)+'</p><p class="pe27b-registration">'+esc(target.registration)+'</p><details><summary>Matérias e foco recomendado</summary><p>'+target.subjects.map(esc).join(' • ')+'</p><p>'+esc(target.focus)+'</p></details><button class="pe27b-button" type="button" data-pe27b-target="'+esc(target.id)+'">Ver provas e treinar</button></article>';
  }
  function examCard(exam,stats){
    const state=stats[exam.id];
    const saved=state&&state.attempts?(' • '+state.attempts+' tentativas; melhor '+state.best+'%'):'';
    return '<article class="pe27b-exam"><div class="pe27b-exam-top"><div><span class="pe27b-kicker">'+esc(exam.group)+' • '+exam.year+' • '+esc(exam.bank)+'</span><h4>'+esc(exam.name)+'</h4></div><span class="pe27b-count-pill">'+exam.loadedCount+'/'+exam.expected+'</span></div><p>'+esc(exam.note)+'</p><p class="pe27b-exam-meta"><b>'+exam.readyCount+' questões liberadas para treino</b>'+esc(saved)+'</p><div class="pe27b-actions"><button class="pe27b-button" type="button" data-pe27b-start="'+esc(exam.id)+'" '+(exam.readyCount?'':'disabled')+'>Fazer prova completa</button><button class="pe27b-button secondary" type="button" data-pe27b-quick="'+esc(exam.id)+'" '+(exam.readyCount?'':'disabled')+'>Treino rápido (15)</button></div></article>';
  }
  function dashboard(){
    const data=catalog();
    const stats=readStats();
    const allLoaded=data.reduce((n,x)=>n+x.loadedCount,0);
    const allReady=data.reduce((n,x)=>n+x.readyCount,0);
    const search=norm(searchTerm);
    const filtered=data.filter(x=>(groupFilter==='all'||x.group===groupFilter) &&
      (targetFilter==='all'||x.targets.includes(targetFilter)) &&
      (!search||norm([x.name,x.bank,x.year,x.group,x.note].join(' ')).includes(search)));
    const dateTargets=TARGETS.filter(x=>x.date).slice().sort((a,b)=>a.date.localeCompare(b.date));
    const openTargets=TARGETS.filter(x=>!x.date);
    const selected=TARGETS.find(x=>x.id===targetFilter);
    const options=['all',...TARGETS.map(x=>x.id)].map(id=>'<option value="'+esc(id)+'" '+(id===targetFilter?'selected':'')+'>'+(id==='all'?'Todos os concursos':esc(TARGETS.find(x=>x.id===id)?.name||id))+'</option>').join('');
    return '<section class="pe27b"><header class="pe27b-hero"><div><span>ACADEMIA • PERNAMBUCO • PREPARAÇÃO 2027</span><h3>30 provas direcionadas aos concursos de 2027</h3><p>Treine os cadernos reais já carregados no banco, com questões anuladas excluídas e comentários após cada resposta. O foco muda conforme as datas e os editais publicados.</p></div><div class="pe27b-kpis"><article><b>30</b><small>provas selecionadas</small></article><article><b>'+allLoaded+'</b><small>questões encontradas nas 30 provas</small></article><article><b>'+allReady+'</b><small>questões aptas para treino</small></article></div></header><div class="pe27b-section"><div class="pe27b-section-title"><div><span class="pe27b-kicker">PRIORIDADE POR DATA</span><h3>Concursos mais próximos</h3></div></div><div class="pe27b-target-grid">'+dateTargets.map(targetCard).join('')+'</div></div><div class="pe27b-section"><div class="pe27b-section-title"><div><span class="pe27b-kicker">PRÓXIMOS EDITAIS</span><h3>Concursos em preparação</h3></div></div><div class="pe27b-target-grid">'+openTargets.map(targetCard).join('')+'</div></div><div class="pe27b-study"><span class="pe27b-kicker">ORDEM DE ESTUDO SUGERIDA</span><h3>O que estudar primeiro</h3><ol><li><b>UFPE:</b> revisão final para 17/01 e 24/01. Use os cadernos UFPE, UFRPE, UFAPE e IFPE.</li><li><b>CRC-PE:</b> decida inscrição até 19/01. Separe matérias básicas, conhecimentos específicos e redação de 20–30 linhas.</li><li><b>PMPE e CBMPE:</b> AOCP, Português, História de Pernambuco, raciocínio, informática e conteúdo militar específico.</li><li><b>PCPE e Polícia Penal:</b> Cebraspe, Direito Penal e Processual Penal, Constitucional, Administrativo e legislação de cada carreira.</li><li><b>SES-PE, MPPE e Caruaru:</b> manter núcleo comum até os novos editais definirem o conteúdo exato.</li></ol></div><div class="pe27b-section"><div class="pe27b-section-title"><div><span class="pe27b-kicker">BANCO DIRECIONADO</span><h3>As 30 provas desta rodada</h3><p>O contador mostra questões encontradas no banco e quantas estão válidas para treino. Prova com cobertura parcial permanece identificada como parcial.</p></div></div><div class="pe27b-toolbar"><label>Concurso-alvo<select id="pe27bTarget">'+options+'</select></label><label>Grupo<select id="pe27bGroup"><option value="all">Todos os grupos</option>'+['Segurança','Saúde','TI e Administrativo','Administrativo e Fiscal','Jurídico e Tribunais','Educação e Universidades'].map(x=>'<option value="'+esc(x)+'" '+(groupFilter===x?'selected':'')+'>'+esc(x)+'</option>').join('')+'</select></label><label>Buscar<input id="pe27bSearch" value="'+esc(searchTerm)+'" placeholder="Ex.: Policial Penal, UFPE, FGV"></label></div>'+(selected?'<p class="pe27b-filter-note">Exibindo provas relacionadas a <b>'+esc(selected.name)+'</b>. '+esc(selected.focus)+'</p>':'')+'<div class="pe27b-exam-grid">'+(filtered.map(x=>examCard(x,stats)).join('')||'<p>Nenhuma prova corresponde aos filtros.</p>')+'</div></div><p class="pe27b-footnote">Base da rodada: 30 cadernos reais já presentes no repositório e conectados ao treino. A quantidade disponível é dinâmica. Provas antigas, de outra banca ou de outro cargo são apoio de conteúdo, não substituem o edital 2027. Questões anuladas, sem gabarito ou sem explicação não entram no treino.</p></section>';
  }
  function quizView(){
    const q=quiz.queue[quiz.index];
    if(!q){
      const pct=quiz.queue.length?Math.round(quiz.hits/quiz.queue.length*100):0;
      const bySubject={};
      quiz.queue.forEach((item,i)=>{const s=item.subject||'Geral';bySubject[s]??={hits:0,total:0};bySubject[s].total++;if(quiz.answers[i]===item.answer)bySubject[s].hits++;});
      const stats=readStats(),old=stats[quiz.exam.id]||{attempts:0,best:0};
      if(!quiz.saved){stats[quiz.exam.id]={attempts:old.attempts+1,best:Math.max(old.best,pct),last:pct,updatedAt:new Date().toISOString()};saveStats(stats);quiz.saved=true;}
      return '<section class="pe27b"><article class="pe27b-result"><span class="pe27b-kicker">RESULTADO DO TREINO</span><h3>'+esc(quiz.exam.name)+'</h3><div class="pe27b-result-score">'+quiz.hits+'/'+quiz.queue.length+' <small>'+pct+'% de aproveitamento</small></div><p>'+ (pct>=80?'Ótimo desempenho. Mantenha revisão espaçada dos erros.':pct>=60?'Bom começo. Reforce os assuntos com menor acerto.':'Use o caderno de erros para retomar a teoria antes de repetir o simulado.')+'</p><div class="pe27b-subject-results">'+Object.entries(bySubject).map(([s,v])=>'<p><b>'+esc(s)+'</b><span>'+v.hits+'/'+v.total+' ('+Math.round(v.hits/v.total*100)+'%)</span></p>').join('')+'</div><button type="button" class="pe27b-button" id="pe27bBack">Voltar às 30 provas</button></article></section>';
    }
    const choices=q.options.map((option,i)=>{
      let cls='';
      if(quiz.picked!==null)cls=i===q.answer?'right':(i===quiz.picked?'wrong':'');
      return '<button type="button" class="pe27b-option '+cls+'" data-pe27b-option="'+i+'" '+(quiz.picked!==null?'disabled':'')+'><b>'+(q.options.length===2?(i===0?'Certo':'Errado'):String.fromCharCode(65+i))+'</b> '+esc(option)+'</button>';
    }).join('');
    return '<section class="pe27b"><article class="pe27b-question"><div class="pe27b-question-meta"><span>'+esc(quiz.exam.name)+'</span><span>Questão '+(quiz.index+1)+' de '+quiz.queue.length+'</span></div><div class="pe27b-progress"><i style="width:'+Math.round(quiz.index/quiz.queue.length*100)+'%"></i></div><small>'+esc(q.subject)+' • '+esc(q.topic)+' • '+esc(q.banca)+' • '+esc(q.year||q.ano||quiz.exam.year)+'</small><h3>'+esc(q.question)+'</h3><div class="pe27b-options">'+choices+'</div>'+(quiz.picked!==null?'<div class="pe27b-explanation"><b>'+(quiz.picked===q.answer?'Resposta correta':'Resposta incorreta')+' • Gabarito: '+(q.options.length===2?(q.answer===0?'Certo':'Errado'):String.fromCharCode(65+q.answer))+'</b><p>'+esc(q.explanation)+'</p>'+(q.optionExplanations?.length?'<details><summary>Entender as alternativas</summary><ul>'+q.optionExplanations.map((x,i)=>x?'<li><b>'+(q.options.length===2?(i===0?'Certo':'Errado'):String.fromCharCode(65+i))+':</b> '+esc(x)+'</li>':'').join('')+'</ul></details>':'')+(q.sourceUrl?'<a href="'+esc(q.sourceUrl)+'" target="_blank" rel="noopener">Consultar fonte do caderno ↗</a>':'')+'<button type="button" class="pe27b-button" id="pe27bNext">'+(quiz.index+1>=quiz.queue.length?'Ver resultado':'Próxima questão')+'</button></div>':'')+'<button type="button" class="pe27b-button secondary" id="pe27bQuit">Sair do treino</button></article></section>';
  }
  function render(){
    const root=$('gga3Content');if(!root)return;
    root.innerHTML=quiz?quizView():dashboard();
    bind();
  }
  function start(examId,quick){
    const exam=catalog().find(x=>x.id===examId);
    if(!exam||!exam.readyCount)return;
    let queue=[...exam.readyQuestions];
    if(quick)queue=queue.sort(()=>Math.random()-.5).slice(0,Math.min(15,queue.length));
    else queue.sort((a,b)=>{
      const an=Number(String(a.id).match(/(\d+)$/)?.[1]||0),bn=Number(String(b.id).match(/(\d+)$/)?.[1]||0);
      return an-bn;
    });
    selectedExam=examId;
    quiz={exam,queue,index:0,picked:null,hits:0,answers:[],saved:false};
    render();
  }
  function bind(){
    $('pe27bTarget')?.addEventListener('change',e=>{targetFilter=e.target.value;render()});
    $('pe27bGroup')?.addEventListener('change',e=>{groupFilter=e.target.value;render()});
    $('pe27bSearch')?.addEventListener('input',e=>{searchTerm=e.target.value;render();const input=$('pe27bSearch');input?.focus();input?.setSelectionRange(searchTerm.length,searchTerm.length)});
    document.querySelectorAll('[data-pe27b-target]').forEach(button=>button.addEventListener('click',()=>{
      targetFilter=button.dataset.pe27bTarget;groupFilter='all';searchTerm='';render();
      $('pe27bTarget')?.scrollIntoView?.({block:'center',behavior:'smooth'});
    }));
    document.querySelectorAll('[data-pe27b-start]').forEach(button=>button.addEventListener('click',()=>start(button.dataset.pe27bStart,false)));
    document.querySelectorAll('[data-pe27b-quick]').forEach(button=>button.addEventListener('click',()=>start(button.dataset.pe27bQuick,true)));
    document.querySelectorAll('[data-pe27b-option]').forEach(button=>button.addEventListener('click',()=>{
      if(!quiz||quiz.picked!==null)return;
      quiz.picked=Number(button.dataset.pe27bOption);
      quiz.answers[quiz.index]=quiz.picked;
      if(quiz.picked===quiz.queue[quiz.index].answer)quiz.hits++;
      render();
    }));
    $('pe27bNext')?.addEventListener('click',()=>{quiz.index++;quiz.picked=null;render()});
    $('pe27bQuit')?.addEventListener('click',()=>{quiz=null;render()});
    $('pe27bBack')?.addEventListener('click',()=>{quiz=null;render()});
  }
  function mount(){
    const nav=document.querySelector('#academyScreen #gga6Nav')||document.querySelector('#academyScreen .gga3-tabs');
    if(!nav||nav.querySelector('[data-pe27b-tab]'))return;
    const b=document.createElement('button');b.type='button';b.dataset.pe27bTab='batch30';
    b.innerHTML=nav.id==='gga6Nav'?'<span>📚</span> 30 provas 2027':'30 provas 2027';
    b.addEventListener('click',()=>{
      document.querySelectorAll('#academyScreen .gga3-tabs button,#academyScreen #gga6Nav button').forEach(x=>x.classList.toggle('active',x===b));
      quiz=null;render();
    });
    nav.appendChild(b);
  }
  function activateOtherTabs(event){
    if(event.target.closest('[data-gga6-tab],[data-gga9-tab],[data-pe27-tab],[data-gpep12-tab]'))quiz=null;
  }
  if(typeof document!=='undefined'){
    new MutationObserver(mount).observe(document.documentElement,{childList:true,subtree:true});
    document.addEventListener('DOMContentLoaded',mount);
    document.addEventListener('click',activateOtherTabs,true);
  }
  window.GameGuessAcademyPE2027Batch30={version:VERSION,exams:EXAMS,targets:TARGETS,catalog,practiceable:isPracticeable};
})();