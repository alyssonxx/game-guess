(() => {
  'use strict';
  const VERSION='12.0.0';
  const $=id=>document.getElementById(id);
  const academy=()=>window.GameGuessAcademyV3;
  const curated=[
    {
      id:'petrolina-2019-camara-agente-administrativo',year:2019,examDate:'2019-06-02',noticeYear:2019,
      title:'Câmara Municipal de Petrolina — Agente Administrativo',orgao:'Câmara Municipal de Petrolina (PE)',
      cargo:'Agente Administrativo',level:'Médio',bank:'IDIB',examType:'Concurso público',
      questionCount:40,
      proofUrl:'https://www.eticaconcursos.com.br/provas/arquivos/prova/idib-2019-camara-de-petrolina-pe-agente-administrativo-prova.pdf',
      answerUrl:'https://www.eticaconcursos.com.br/provas/arquivos/gabarito/idib-2019-camara-de-petrolina-pe-agente-administrativo-gabarito.pdf',
      answerStatus:'official_final',
      answerKey:'CDBDAAADBBBXCXBXACBXACDCBBCDADAABCAACDBB',annulled:[12,14,16,20],
      note:'Gabarito definitivo publicado pela banca; questões 12, 14, 16 e 20 anuladas.',
      contentState:'pdf_reference_only'
    },
    {
      id:'petrolina-2019-assistente-administrativo',year:2019,examDate:'2019-02-03',noticeYear:2019,
      title:'Prefeitura de Petrolina — Assistente Administrativo',orgao:'Prefeitura Municipal de Petrolina (PE)',
      cargo:'Assistente Administrativo',level:'Médio',bank:'ADM&TEC',examType:'Seleção pública simplificada',
      questionCount:20,proofUrl:'https://www.eticaconcursos.com.br/provas/arquivos/prova/adm-tec-2019-prefeitura-de-petrolina-pe-assistente-administrativo-prova.pdf',
      answerUrl:'https://www.eticaconcursos.com.br/provas/arquivos/gabarito/adm-tec-2019-prefeitura-de-petrolina-pe-assistente-administrativo-gabarito.pdf',
      answerStatus:'official_final',answerKey:'CBAADDADCCBCBBADBDAC',annulled:[],
      note:'Gabarito definitivo após recursos, publicado em 08/02/2019. Caderno com 20 questões.',
      contentState:'pdf_reference_only'
    },
    {
      id:'petrolina-2021-pedagogo',year:2021,examDate:'2021-06-06',noticeYear:2021,
      title:'Prefeitura de Petrolina — Pedagogo',orgao:'Prefeitura Municipal de Petrolina (PE)',
      cargo:'Pedagogo',level:'Superior',bank:'AEVSF/FACAPE',examType:'Processo seletivo simplificado',
      questionCount:30,
      proofUrl:'https://www.eticaconcursos.com.br/provas/arquivos/prova/aevsf-facape-2021-prefeitura-de-petrolina-pe-pedagogo-prova.pdf',
      answerUrl:'https://www.eticaconcursos.com.br/provas/arquivos/gabarito/aevsf-facape-2021-prefeitura-de-petrolina-pe-pedagogo-gabarito.pdf',
      answerStatus:'official_final',answerKey:'XDCCEBCADXBDCEEBDAACDDCBABBCEA',annulled:[1,10],
      note:'Gabarito definitivo da FACAPE. Questões 2 e 10 anuladas.',
      contentState:'pdf_reference_only'
    },
    {
      id:'petrolina-2021-professor-anos-iniciais',year:2021,examDate:'2021-05-16',noticeYear:2021,
      title:'Prefeitura de Petrolina — Professor substituto, anos iniciais',orgao:'Prefeitura Municipal de Petrolina (PE)',
      cargo:'Professor do Ensino Fundamental — anos iniciais',level:'Superior',bank:'AEVSF/FACAPE',examType:'Processo seletivo simplificado',
      questionCount:30,
      proofUrl:'https://www.eticaconcursos.com.br/provas/arquivos/prova/aevsf-facape-2021-prefeitura-de-petrolina-pe-professor-substituto-ensino-fundamental-anos-iniciais-prova.pdf',
      answerUrl:'https://www.eticaconcursos.com.br/provas/arquivos/gabarito/aevsf-facape-2021-prefeitura-de-petrolina-pe-professor-substituto-ensino-fundamental-anos-iniciais-gabarito.pdf',
      answerStatus:'official_final',answerKey:'BDADADCXBCDEABBCDCEACCBBCEEDAB',annulled:[8],
      note:'Gabarito definitivo da FACAPE. Questão 8 anulada.',
      contentState:'pdf_reference_only'
    },
    {
      id:'petrolina-2021-professor-historia',year:2021,examDate:'2021-05-16',noticeYear:2021,
      title:'Prefeitura de Petrolina — Professor substituto, História',orgao:'Prefeitura Municipal de Petrolina (PE)',
      cargo:'Professor do Ensino Fundamental — anos finais, História',level:'Superior',bank:'AEVSF/FACAPE',examType:'Processo seletivo simplificado',
      questionCount:30,
      proofUrl:'https://www.eticaconcursos.com.br/provas/arquivos/prova/aevsf-facape-2021-prefeitura-de-petrolina-pe-professor-substituto-ensino-fundamental-anos-finais-historia-prova.pdf',
      answerUrl:'https://www.eticaconcursos.com.br/provas/arquivos/gabarito/aevsf-facape-2021-prefeitura-de-petrolina-pe-professor-substituto-ensino-fundamental-anos-finais-historia-gabarito.pdf',
      answerStatus:'official_final',answerKey:'EBBDCCDABEBEBCDEBCXEADDBAECDDE',annulled:[19],
      note:'Gabarito definitivo da FACAPE. Questão 19 anulada.',
      contentState:'pdf_reference_only'
    },
    {
      id:'cremepe-2021-agente-fiscal',year:2021,examDate:'2021-02-06',noticeYear:2020,
      title:'CREMEPE — Assistente Técnico, Agente Fiscal',orgao:'Conselho Regional de Medicina de Pernambuco (CREMEPE)',
      cargo:'Assistente Técnico — Agente Fiscal',level:'Médio',bank:'IDIB',examType:'Concurso público',
      questionCount:40,
      proofUrl:'https://www.eticaconcursos.com.br/provas/arquivos/prova/idib-2021-cremepe-assistente-tecnico-agente-fiscal-prova.pdf',
      answerUrl:'https://www.eticaconcursos.com.br/provas/arquivos/gabarito/idib-2021-cremepe-assistente-tecnico-agente-fiscal-gabarito.pdf',
      answerStatus:'official_final_retified',
      answerKey:'ACBDBDBABCBCAXBBACDXCBADBADCBCADACDBBDAC',
      annulled:[14,20],
      note:'Gabarito definitivo retificado do IDIB. Questões 14 e 20 anuladas.',
      contentState:'pdf_reference_only'
    },
    {
      id:'cro-pe-2021-auxiliar-administracao',year:2021,examDate:'2021-02-28',noticeYear:2020,
      title:'CRO-PE — Auxiliar de Administração',orgao:'Conselho Regional de Odontologia de Pernambuco (CRO-PE)',
      cargo:'Auxiliar de Administração',level:'Fundamental',bank:'IDIB',examType:'Concurso público',
      questionCount:50,
      proofUrl:'https://eticaconcursos.com.br/provas/arquivos/prova/idib-2021-cro-pe-auxiliar-de-administracao-prova.pdf',
      answerUrl:'https://eticaconcursos.com.br/provas/arquivos/gabarito/idib-2021-cro-pe-auxiliar-de-administracao-gabarito.pdf',
      answerStatus:'official_final',answerKey:'DABCDBACACDBAXBCCDBABDCABADCDBACBACDBACDCDBAADBCCA',
      annulled:[14],
      note:'Gabarito definitivo do IDIB. Questão 14 anulada.',
      contentState:'pdf_reference_only'
    }
  ];

  function makeResolutionOptions(item){
    if(item.checks.length===2){
      const specs=[
        {letter:'A',values:[true,true],label:'As duas afirmativas verdadeiras'},
        {letter:'B',values:[true,false],label:'I verdadeira e II falsa'},
        {letter:'C',values:[false,true],label:'I falsa e II verdadeira'},
        {letter:'D',values:[false,false],label:'As duas afirmativas falsas'}
      ];
      return specs.map(spec=>{
        const correct=spec.values.every((value,index)=>value===item.checks[index].correct);
        return spec.letter+': '+(correct?'Correta. ':'Incorreta. ')+spec.label+'. '+item.checks.map(x=>x.label+': '+(x.correct?'verdadeira':'falsa')+'. '+x.reason).join(' ');
      });
    }
    const count=item.checks.filter(x=>x.correct).length;
    const labels=['Nenhuma afirmativa correta','Apenas uma afirmativa correta','Apenas duas afirmativas corretas','Todas as afirmativas corretas'];
    return labels.map((label,index)=>String.fromCharCode(65+index)+': '+(index===count?'Correta. ':'Incorreta. ')+label+'. '+item.checks.map(x=>x.label+': '+(x.correct?'verdadeira':'falsa')+'. '+x.reason).join(' '));
  }
  const petrolina2019ResolutionItems=[
    {number:1,topic:'Gestão de projetos — PDCA e portfólio',answer:'C',checks:[
      {label:'I',correct:false,reason:'Identificar o problema, definir metas e planejar ações pertencem à etapa Plan (planejar), não à etapa Do (executar) do ciclo PDCA.'},
      {label:'II',correct:true,reason:'Um portfólio pode reunir projetos e programas sem relação direta entre si, gerenciados em conjunto para atingir objetivos estratégicos.'}]},
    {number:2,topic:'Ética no serviço público e administração por objetivos',answer:'B',checks:[
      {label:'I',correct:true,reason:'A atuação diligente exige atenção às ordens legais da chefia e cumprimento cuidadoso, evitando negligência.'},
      {label:'II',correct:false,reason:'A administração por objetivos desdobra metas e promove alinhamento entre níveis organizacionais; não impede a participação de diferentes níveis.'}]},
    {number:3,topic:'Excel — função SOMA e princípios administrativos',answer:'A',checks:[
      {label:'I',correct:true,reason:'A função SOMA aplicada ao intervalo A1:A2 adiciona os valores numéricos dessas células.'},
      {label:'II',correct:true,reason:'O artigo 37 da Constituição Federal submete a administração pública direta e indireta aos princípios da legalidade, impessoalidade, moralidade, publicidade e eficiência.'}]},
    {number:4,topic:'Gestão de projetos — caminho crítico e orçamento',answer:'A',checks:[
      {label:'I',correct:true,reason:'O caminho crítico é a sequência de maior duração na rede de atividades e determina a menor duração possível do projeto, dadas as dependências.'},
      {label:'II',correct:true,reason:'A estimativa orçamentária considera os custos dos pacotes de trabalho que compõem o escopo do projeto.'}]},
    {number:5,topic:'Gestão de projetos — cronograma e EAP',answer:'D',checks:[
      {label:'I',correct:false,reason:'O cronograma organiza atividades, marcos, entregas e datas para acompanhar prazos; sua finalidade é permitir controle, não elevar o risco de atrasos.'},
      {label:'II',correct:false,reason:'A estrutura analítica do projeto (EAP) decompõe hierarquicamente o escopo em entregas e pacotes de trabalho; não é uma representação dos recursos humanos.'}]},
    {number:6,topic:'Gestão da qualidade e Excel — texto em maiúsculas',answer:'D',checks:[
      {label:'I',correct:false,reason:'O controle da qualidade verifica resultados contra critérios, requisitos e padrões aplicáveis; a palavra “apenas” restringe indevidamente esses critérios às especificações do patrocinador.'},
      {label:'II',correct:false,reason:'MINÚSCULA converte texto para letras minúsculas. Para converter para maiúsculas, a função adequada é MAIÚSCULA.'}]},
    {number:7,topic:'Contabilidade básica e Excel — soma',answer:'A',checks:[
      {label:'I',correct:true,reason:'Na equação patrimonial, o patrimônio líquido corresponde à diferença entre ativo e passivo exigível.'},
      {label:'II',correct:true,reason:'A fórmula =A1+A2 realiza a adição dos valores das duas células.'}]},
    {number:8,topic:'Fluxogramas e Balanced Scorecard',answer:'D',checks:[
      {label:'I',correct:false,reason:'Fluxogramas representam etapas e decisões de processos por símbolos conectados por linhas ou setas; não são gráficos de dispersão.'},
      {label:'II',correct:false,reason:'O Balanced Scorecard traduz e acompanha a estratégia, alinhando objetivos, indicadores e iniciativas; não impede que os esforços sejam direcionados à missão e à visão.'}]},
    {number:9,topic:'Matemática — operações e comparação de valores',answer:'C',checks:[
      {label:'I',correct:true,reason:'751 + 99 + 147 = 997, valor superior a 907.'},
      {label:'II',correct:false,reason:'Dez garrafas de 0,5 litro totalizam 5 litros, não 12 litros.'},
      {label:'III',correct:true,reason:'212 × R$ 35 = R$ 7.420, valor superior a R$ 7.000.'}]},
    {number:10,topic:'Matemática — divisão, subtração e multiplicação',answer:'C',checks:[
      {label:'I',correct:true,reason:'612 ÷ 12 = 51, que é inferior a 64.'},
      {label:'II',correct:false,reason:'799 − 91 − 137 = 571, que não é superior a 597.'},
      {label:'III',correct:true,reason:'180 × R$ 30 = R$ 5.400, valor superior a R$ 5.000.'}]},
    {number:11,topic:'Matemática — expressões e operações',answer:'B',checks:[
      {label:'I',correct:false,reason:'A expressão resulta em 18, que não é superior a 22.'},
      {label:'II',correct:false,reason:'471 − 381 = 90, que não é superior a 98.'},
      {label:'III',correct:true,reason:'439 + 71 = 510, que é inferior a 535.'}]},
    {number:12,topic:'Matemática — adição, divisão e multiplicação',answer:'C',checks:[
      {label:'I',correct:false,reason:'712 + 107 + 177 = 996, que não é superior a 999.'},
      {label:'II',correct:true,reason:'35 alunos divididos em 7 grupos resultam em 5 alunos por grupo.'},
      {label:'III',correct:true,reason:'560 × R$ 9 = R$ 5.040, valor superior a R$ 5.000.'}]},
    {number:13,topic:'Matemática — subtração, divisão e sinais',answer:'B',checks:[
      {label:'I',correct:true,reason:'831 − 85 − 123 = 623, valor superior a 616.'},
      {label:'II',correct:false,reason:'589 ÷ 19 = 31, que não é inferior a 27.'},
      {label:'III',correct:false,reason:'−[−12 − (−5 + 3)] = −[−12 − (−2)] = 10, que não é superior a 12.'}]},
    {number:14,topic:'Matemática — divisão e proporcionalidade',answer:'B',checks:[
      {label:'I',correct:true,reason:'49 ÷ 7 = 7 alunos por grupo.'},
      {label:'II',correct:false,reason:'188 kg ÷ 4 escolas = 47 kg por escola, não 57 kg.'},
      {label:'III',correct:false,reason:'10 × 0,6 kg = 6 kg, não 8 kg.'}]},
    {number:15,topic:'Interpretação de texto — Educação de Jovens e Adultos',answer:'A',checks:[
      {label:'I',correct:true,reason:'O texto informa que a idade mínima para matrícula no Ensino Médio do CEJA é 18 anos.'},
      {label:'II',correct:true,reason:'O CEJA é uma modalidade de educação voltada a jovens e adultos, conforme a própria descrição do texto-base.'}]},
    {number:16,topic:'Interpretação de texto — identificação de informação',answer:'D',checks:[
      {label:'I',correct:false,reason:'O texto trata da abertura de matrículas no CEJA e não menciona campanha de conscientização sobre reciclagem.'},
      {label:'II',correct:false,reason:'O texto não anuncia Curso de Educadores Ambientais; informa vagas para Ensino Fundamental II e Ensino Médio no CEJA.'}]},
    {number:17,topic:'Interpretação de texto — vagas e requisito etário',answer:'B',checks:[
      {label:'I',correct:true,reason:'O texto informa vagas distribuídas nos turnos da manhã, tarde e noite.'},
      {label:'II',correct:false,reason:'A idade mínima indicada para o Ensino Fundamental II é 15 anos, não 18.'}]},
    {number:18,topic:'Interpretação de texto — inferência e finalidade',answer:'D',checks:[
      {label:'I',correct:false,reason:'O texto menciona vagas para Ensino Fundamental II e Ensino Médio; portanto, não se limita ao Ensino Médio.'},
      {label:'II',correct:false,reason:'O texto não apresenta curso de segurança no trânsito; essa finalidade não aparece no material-base.'}]},
    {number:19,topic:'Interpretação de texto — público-alvo e faixa etária',answer:'A',checks:[
      {label:'I',correct:true,reason:'As modalidades citadas atendem pessoas a partir de 15 anos, considerando o requisito do Ensino Fundamental II e o requisito superior do Ensino Médio.'},
      {label:'II',correct:true,reason:'O texto estabelece idade mínima de 15 anos para matrícula no Ensino Fundamental II.'}]},
    {number:20,topic:'Interpretação de texto — leitura de dados e inferência',answer:'C',checks:[
      {label:'I',correct:false,reason:'O texto informa 600 vagas no total, distribuídas em 200 por turno; não são mais de 600 vagas pela manhã.'},
      {label:'II',correct:true,reason:'O texto informa que o Ensino Médio do CEJA é destinado a pessoas com idade mínima de 18 anos, permitindo a matrícula de adultos.'}]}
  ].map(item=>({
    ...item,
    explanation:item.checks.map(check=>check.label+': '+(check.correct?'verdadeira. ':'falsa. ')+check.reason).join(' '),
    optionExplanations:makeResolutionOptions(item)
  }));
  const petrolina2019Assistant=curated.find(item=>item.id==='petrolina-2019-assistente-administrativo');
  if(petrolina2019Assistant){petrolina2019Assistant.resolutionItems=petrolina2019ResolutionItems;petrolina2019Assistant.resolutionSource='Comentários didáticos originais da Academia, elaborados a partir do caderno e conferidos com o gabarito definitivo publicado pela ADM&TEC.';}

  function normaliseKey(record){
    const key=String(record.answerKey||'').replace(/\s/g,'').toUpperCase();
    const count=Number(record.questionCount||0);
    if(!count||key.length!==count)return false;
    for(let i=0;i<key.length;i++)if(!/^[ABCDE X]$/.test(key[i]))return false;
    const x=[];for(let i=0;i<key.length;i++)if(key[i]==='X')x.push(i+1);
    return x.length===(record.annulled||[]).length&&x.every(n=>(record.annulled||[]).includes(n));
  }
  function extractLoadedExams(items){
    const groups=new Map();
    (Array.isArray(items)?items:[]).forEach(q=>{
      if(!q||q.origin!=='prova-anterior')return;
      const locationText=[q.orgao,q.contest,q.cargo,q.source,q.sourceUrl,q.bank].join(' ');
      const isPernambuco=/Pernambuco|(?:\(|\b)PE(?:\)|\b)|PCPE|PMPE|CBMPE|TJPE|TRE-?PE|TCE-?PE|MPPE|SEFAZ-?PE|SEE-?PE|SERES-?PE|COMPESA|COPERG[AÁ]S|IFPE|UFPE|UPE|UFRPE|UFAPE|Petrolina|Recife|Olinda|Jaboat[aã]o|Camaragibe|Caruaru|Salgueiro|Garanhuns|Goiana|Ipojuca|Surubim|Timba[uú]ba|Ouricuri|Araripina|Afogados|Bu[ií]que|Escada|Limoeiro|Belo Jardim|Paulista|Cabo de Santo Agostinho|Serra Talhada|Vit[oó]ria de Santo Ant[aã]o|Igarassu|Toritama/i.test(locationText);
      if(!isPernambuco)return;
      const year=Number(q.ano||q.year||String(q.source||'').match(/20\d{2}/)?.[0]||0);
      if(year<2016||year>2026)return;
      const org=String(q.orgao||q.contest||'Órgão não informado');
      const cargo=String(q.cargo||'Cargo não informado');
      const bank=String(q.banca||q.bank||'Banca não informada');
      const key=[year,org,cargo,bank].join('|');
      if(!groups.has(key))groups.set(key,{id:'loaded-'+groups.size,year,orgao:org,cargo,bank,level:q.level||'',questionIds:new Set(),sources:new Set(),answerStatuses:new Set(),annulled:0});
      const g=groups.get(key);g.questionIds.add(String(q.id));
      if(q.sourceUrl)g.sources.add(String(q.sourceUrl));
      if(q.answerStatus)g.answerStatuses.add(String(q.answerStatus));
      if(q.answerStatus==='annulled'||q.status==='annulled')g.annulled++;
    });
    return [...groups.values()].map(g=>({
      ...g,questionCount:g.questionIds.size,questionIds:[...g.questionIds],
      sources:[...g.sources],answerStatuses:[...g.answerStatuses],contentState:'questions_loaded'
    })).sort((a,b)=>a.year-b.year||a.orgao.localeCompare(b.orgao,'pt-BR')||a.cargo.localeCompare(b.cargo,'pt-BR'));
  }
  function summary(loaded,archived){
    const byYear={};for(let y=2016;y<=2026;y++)byYear[y]={year:y,loadedExams:0,loadedQuestions:0,referenceExams:0,referenceQuestions:0};
    (loaded||[]).forEach(x=>{if(byYear[x.year]){byYear[x.year].loadedExams++;byYear[x.year].loadedQuestions+=x.questionCount||0}});
    (archived||[]).forEach(x=>{if(byYear[x.year]){byYear[x.year].referenceExams++;byYear[x.year].referenceQuestions+=x.questionCount||0}});
    const loadedQuestions=(loaded||[]).reduce((n,x)=>n+Number(x.questionCount||0),0);
    const referencedQuestions=(archived||[]).reduce((n,x)=>n+Number(x.questionCount||0),0);
    return {byYear,loadedExams:(loaded||[]).length,loadedQuestions,referenceExams:(archived||[]).length,referencedQuestions};
  }
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const letters='ABCDE';
  function answerDisplay(record){
    const key=String(record.answerKey||'').replace(/\s/g,'').toUpperCase();
    return key.split('').map((letter,i)=>(i+1)+': '+(letter==='X'?'ANULADA':letter)).join(' · ');
  }
  function render(){
    const root=$('gga3Content');if(!root)return;
    const loaded=extractLoadedExams(academy()?.getQuestions?.()||[]);
    const all=[...loaded.map(x=>({...x,kind:'loaded'})),...curated.map(x=>({...x,kind:'reference'}))];
    const year=$('gpep12Year')?.value||'',term=String($('gpep12Search')?.value||'').toLowerCase().trim();
    const filtered=all.filter(x=>(!year||String(x.year)===year)&&(!term||[x.orgao,x.cargo,x.bank,x.title,x.examType].join(' ').toLowerCase().includes(term)));
    const stats=summary(loaded,curated);
    const years=Array.from({length:11},(_,i)=>2016+i);
    root.innerHTML='<section class="gpep12"><header class="gpep12-hero"><div><span>ARQUIVO DE PERNAMBUCO • 2016–2026</span><h2>Provas e gabaritos</h2><p>Acervo carregado no banco e provas catalogadas com links diretos para os cadernos e gabaritos publicados.</p></div><div class="gpep12-kpis"><article><b>'+stats.loadedExams+'</b><small>provas com questões no banco</small></article><article><b>'+stats.loadedQuestions+'</b><small>questões importadas</small></article><article><b>'+stats.referenceExams+'</b><small>provas com PDF/gabarito catalogados</small></article></div></header><div class="gpep12-toolbar"><label>Filtrar por ano<select id="gpep12Year"><option value="">Todos os anos</option>'+years.map(y=>'<option value="'+y+'" '+(year===String(y)?'selected':'')+'>'+y+'</option>').join('')+'</select></label><label>Buscar órgão, cargo ou banca<input id="gpep12Search" value="'+esc($('gpep12Search')?.value||'')+'" placeholder="Ex.: Petrolina, PCPE, Cebraspe"></label></div><div class="gpep12-year-grid">'+years.map(y=>'<article><b>'+y+'</b><span>'+stats.byYear[y].loadedQuestions+' questões no banco</span><small>'+stats.byYear[y].loadedExams+' provas importadas • '+stats.byYear[y].referenceExams+' referências</small></article>').join('')+'</div><div class="gpep12-list">'+filtered.map(x=>{
      const loadedRecord=x.kind==='loaded';
      const sources=loadedRecord?x.sources:[x.proofUrl];
      const annulled=loadedRecord?x.annulled:(x.annulled||[]).length;
      const status=loadedRecord?'Questões já importadas e disponíveis para os treinos':('PDF e gabarito catalogados • conteúdo original ainda não transcrito');
      const answerBlock=!loadedRecord&&x.answerKey?'<details class="gpep12-key"><summary>Consultar gabarito ('+x.questionCount+' questões • '+annulled+' anuladas)</summary><p>'+esc(answerDisplay(x))+'</p><small>'+esc(x.note)+'</small></details>':'';
      const resolutionBlock=!loadedRecord&&Array.isArray(x.resolutionItems)&&x.resolutionItems.length?'<details class="gpep12-resolution"><summary>Ver resoluções comentadas ('+x.resolutionItems.length+' questões)</summary><p class="gpep12-provenance">'+esc(x.resolutionSource||'Comentários didáticos próprios da Academia; gabarito identificado separadamente.')+'</p>'+x.resolutionItems.map(item=>'<article><small>QUESTÃO '+item.number+' • '+esc(item.topic)+'</small><p><b>Gabarito: '+esc(item.answer)+'</b></p><p>'+esc(item.explanation)+'</p><details><summary>Por que cada alternativa está certa ou errada?</summary><ul>'+item.optionExplanations.map(reason=>'<li>'+esc(reason)+'</li>').join('')+'</ul></details></article>').join('')+'</details>':'';
      return '<article class="gpep12-card"><div class="gpep12-card-head"><div><span class="gpep12-tag">'+(loadedRecord?'NO BANCO':'REFERÊNCIA EXTERNA')+'</span><h3>'+esc(x.title||x.orgao)+'</h3><p>'+esc(x.cargo)+' • '+esc(x.level||'Escolaridade não informada')+' • '+esc(x.bank)+' • '+x.year+'</p></div><strong>'+Number(x.questionCount||0)+'<small>questões</small></strong></div><p class="gpep12-status">'+status+'</p>'+(loadedRecord?x.sources.slice(0,3).map(url=>'<a target="_blank" rel="noopener" href="'+esc(url)+'">Abrir fonte do caderno ↗</a>').join(''):'<a target="_blank" rel="noopener" href="'+esc(x.proofUrl)+'">Abrir prova em PDF ↗</a> <a target="_blank" rel="noopener" href="'+esc(x.answerUrl)+'">Abrir gabarito ↗</a>')+answerBlock+resolutionBlock+(loadedRecord&&annulled?'<small>'+annulled+' questões anuladas identificadas nos metadados.</small>':'')+'</article>';
    }).join('')||'<p class="gpep12-empty">Nenhuma prova corresponde ao filtro.</p>'+'</div><p class="gpep12-note">A contagem “questões importadas” considera apenas questões já carregadas no banco da Academia. Provas catalogadas como referência externa não são somadas aos simulados; o PDF original continua sendo a fonte do enunciado. Questões anuladas aparecem como anuladas e não devem pontuar.</p></section>';
    $('gpep12Year')?.addEventListener('change',render);
    $('gpep12Search')?.addEventListener('input',()=>{const value=$('gpep12Search').value;render();const input=$('gpep12Search');input?.focus();input?.setSelectionRange(value.length,value.length)});
  }
  function activate(){
    const nav=document.querySelector('#academyScreen #gga6Nav')||document.querySelector('#academyScreen .gga3-tabs');
    if(!nav||nav.querySelector('[data-gpep12-tab]'))return;
    const b=document.createElement('button');b.type='button';b.dataset.gpep12Tab='archive';b.innerHTML=nav.id==='gga6Nav'?'<span>📚</span> Provas PE':'Provas PE';nav.appendChild(b);
  }
  function click(event){
    const target=event.target.closest('[data-gpep12-tab]');
    if(target){event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();document.querySelectorAll('#academyScreen .gga3-tabs button,#academyScreen #gga6Nav button').forEach(x=>x.classList.toggle('active',x===target));render();return}
    if(event.target.closest('[data-gga6-tab],[data-gga3-tab],[data-gga5-tab]'))document.querySelectorAll('[data-gpep12-tab]').forEach(x=>x.classList.remove('active'));
  }
  function boot(){
    activate();
    if(typeof MutationObserver!=='undefined'&&document.documentElement){
      const observer=new MutationObserver(activate);observer.observe(document.documentElement,{childList:true,subtree:true});
    }
    document.addEventListener('click',click,true);
    const api=academy();
    if(api&&typeof api.open==='function'&&!api.__peArchiveV12Patched){
      const original=api.open;
      api.open=function(...args){const result=original.apply(this,args);activate();return result};
      api.__peArchiveV12Patched=true;
    }
  }
  const api={version:VERSION,curated,extractLoadedExams,summary,normaliseKey,render};
  window.GameGuessAcademyPEArchiveV12=api;
  if(typeof document!=='undefined'){
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});
    else boot();
  }
})();