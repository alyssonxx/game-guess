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
      answerStatus:'official_final',answerKey:'XDCCEBCADXBDCEEBDAACDDCBABBCEA',annulled:[2,10],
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
      const isPernambuco=/Pernambuco|(?:\\(|\\b)PE(?:\\)|\\b)|PCPE|PMPE|CBMPE|TJPE|TRE-?PE|TCE-?PE|MPPE|SEFAZ-?PE|SEE-?PE|SERES-?PE|COMPESA|COPERG[AÁ]S|IFPE|UFPE|UPE|UFRPE|UFAPE|Petrolina|Recife|Olinda|Jaboat[aã]o|Camaragibe|Caruaru|Salgueiro|Garanhuns|Goiana|Ipojuca|Surubim|Timba[uú]ba|Ouricuri|Araripina|Afogados|Bu[ií]que|Escada|Limoeiro|Belo Jardim|Paulista|Cabo de Santo Agostinho|Serra Talhada|Vit[oó]ria de Santo Ant[aã]o|Igarassu|Toritama/i.test(locationText);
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
      return '<article class="gpep12-card"><div class="gpep12-card-head"><div><span class="gpep12-tag">'+(loadedRecord?'NO BANCO':'REFERÊNCIA EXTERNA')+'</span><h3>'+esc(x.title||x.orgao)+'</h3><p>'+esc(x.cargo)+' • '+esc(x.level||'Escolaridade não informada')+' • '+esc(x.bank)+' • '+x.year+'</p></div><strong>'+Number(x.questionCount||0)+'<small>questões</small></strong></div><p class="gpep12-status">'+status+'</p>'+(loadedRecord?x.sources.slice(0,3).map(url=>'<a target="_blank" rel="noopener" href="'+esc(url)+'">Abrir fonte do caderno ↗</a>').join(''):'<a target="_blank" rel="noopener" href="'+esc(x.proofUrl)+'">Abrir prova em PDF ↗</a> <a target="_blank" rel="noopener" href="'+esc(x.answerUrl)+'">Abrir gabarito ↗</a>')+answerBlock+(loadedRecord&&annulled?'<small>'+annulled+' questões anuladas identificadas nos metadados.</small>':'')+'</article>';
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