(() => {
  'use strict';

  const VERSION = '11.0.0';
  const $ = id => document.getElementById(id);
  const api = () => window.GameGuessAcademyV3;
  const STORE = 'roadmap';
  const DEFAULT_SUBJECTS = {
    'Base geral': [['Português', 20], ['Raciocínio Lógico', 15], ['Informática', 15], ['Direito Constitucional', 15], ['Direito Administrativo', 15], ['Matemática', 10], ['Atualidades', 10]],
    'Administrativo': [['Português', 20], ['Direito Administrativo', 25], ['Direito Constitucional', 15], ['Informática', 15], ['Raciocínio Lógico', 10], ['Administração Pública', 15]],
    'TI / Suporte': [['Redes e Suporte de TI', 25], ['Informática', 20], ['Redes e Infraestrutura', 20], ['Windows Server e Active Directory', 15], ['Segurança e Backup', 10], ['Português', 10]],
    'Policial': [['Português', 15], ['Direito Penal', 20], ['Direito Processual Penal', 15], ['Direito Constitucional', 15], ['Direito Administrativo', 10], ['Legislação', 15], ['Raciocínio Lógico', 10]],
    'Fiscal': [['Direito Tributário', 25], ['Contabilidade', 25], ['Português', 15], ['Direito Constitucional', 10], ['Direito Administrativo', 10], ['Auditoria', 10], ['Raciocínio Lógico', 5]],
    'Tribunais': [['Português', 20], ['Direito Constitucional', 20], ['Direito Administrativo', 20], ['Direito Civil e Processo Civil', 15], ['Informática', 10], ['Legislação', 15]],
    'Saúde': [['Conhecimentos específicos', 35], ['Legislação do SUS', 20], ['Português', 15], ['Saúde Pública e SUS', 15], ['Informática', 5], ['Raciocínio Lógico', 10]],
    'Educação': [['Conhecimentos pedagógicos', 30], ['Português', 20], ['Legislação', 20], ['Conhecimentos específicos', 20], ['Informática', 10]],
    'Bancário': [['Conhecimentos Bancários', 30], ['Português', 20], ['Matemática', 20], ['Informática', 15], ['Raciocínio Lógico', 10], ['Inglês', 5]],
    'Jurídico': [['Direito Constitucional', 20], ['Direito Administrativo', 20], ['Direito Civil e Processo Civil', 20], ['Direito Penal', 15], ['Processo Penal', 10], ['Português', 15]],
    'OAB': [['Ética Profissional e Estatuto da OAB', 15], ['Direito Constitucional', 10], ['Direito Civil e Processo Civil', 15], ['Direito Penal', 10], ['Processo Penal', 10], ['Direito do Trabalho e Processo do Trabalho', 10], ['Direito Tributário e Empresarial', 10], ['Direito Administrativo', 10], ['Direito do Consumidor', 5], ['Direito Ambiental', 5]]
  };
  const AREAS = Object.keys(DEFAULT_SUBJECTS);
  const BANKS = ['Cebraspe', 'FGV', 'FCC', 'Vunesp', 'IBFC', 'Instituto AOCP', 'Quadrix', 'Consulplan', 'Fundatec', 'Cesgranrio', 'Outra / não sei'];
  const DAY_NAMES = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
  const PE_TERMS = /pernambuco|(?:^|\W)pe(?:\W|$)|pcpe|pmpe|cbmpe|tjpe|trepe|tce-pe|tcepe|mppe|sefaz-pe|sefazpe|see-pe|seepe|seres-pe|serespe|sds\/pe|sds-pe|compesa|coperg[aá]s|ifpe|ufpe|upe|ufrpe|ufape|hem[oó]pe|recife|olinda|jaboat[aã]o|camaragibe|petrolina|caruaru|salgueiro|garanhuns|goiana|ipojuca|surubim|timba[uú]ba|ouricuri|araripina|afogados|brej[aã]o|grav[aá]t[aá]|escada|limoeiro|belo jardim|paulista|cabo de santo agostinho|santa cruz/i;

  let plan = null;
  let completions = {};
  let weekOffset = 0;
  let selectedDate = localDate(new Date());
  let view = 'roadmap';
  let practice = null;
  let activePractice = null;
  let theory = null;
  let editOpen = false;

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  function norm(value) {
    return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  }
  function localDate(date) {
    const d = date instanceof Date ? date : new Date(date);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function parseDate(value) {
    const parts = String(value || '').split('-').map(Number);
    if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) return null;
    const d = new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0, 0);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  function plusDays(date, amount) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12);
    d.setDate(d.getDate() + amount);
    return d;
  }
  function daysUntil(dateString, now) {
    const target = parseDate(dateString);
    const today = parseDate(localDate(now || new Date()));
    if (!target || !today) return null;
    return Math.round((target.getTime() - today.getTime()) / 86400000);
  }
  function normaliseAnswer(q) {
    if (!q || q.answer === null || q.answer === undefined || q.answer === '') return null;
    if (Number.isInteger(q.answer)) return q.answer >= 0 && q.answer < (q.options || []).length ? q.answer : null;
    const raw = String(q.answer).trim().toUpperCase();
    if (/^[A-F]$/.test(raw)) {
      const index = raw.charCodeAt(0) - 65;
      return index < (q.options || []).length ? index : null;
    }
    const n = Number(raw);
    return Number.isInteger(n) && n >= 0 && n < (q.options || []).length ? n : null;
  }
  function isReadyQuestion(q) {
    if (!q || !q.id || !String(q.question || '').trim() || !Array.isArray(q.options) || q.options.length < 2) return false;
    if (normaliseAnswer(q) === null) return false;
    if (q.status === 'annulled' || q.answerStatus === 'annulled' || q.answerStatus === 'needs_resolution' || q.answerStatus === 'needs_explanation' || q.reviewStatus === 'pending_review' || q.reviewStatus === 'pending_resolution') return false;
    if (!String(q.explanation || '').trim()) return false;
    return true;
  }
  function profileDefaults(area) {
    const profileMap = {'OAB':'oab', 'TI / Suporte':'ti', 'Saúde':'health', 'Fiscal':'accounting'};
    const profile = window.GameGuessAcademyV8Content && window.GameGuessAcademyV8Content.profiles
      ? window.GameGuessAcademyV8Content.profiles[profileMap[area] || 'general'] : null;
    if (profile && Array.isArray(profile.subjects) && profile.subjects.length) {
      return profile.subjects.map(x => [x.name, Number(x.weight) || 1]);
    }
    return (DEFAULT_SUBJECTS[area] || DEFAULT_SUBJECTS['Base geral']).map(x => x.slice());
  }
  function parseSubjects(text, area) {
    const lines = String(text || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean);
    const values = lines.map(line => {
      const parts = line.split('|');
      return {name: parts[0].trim(), weight: Math.max(1, Math.min(100, Number(parts[1]) || 1))};
    }).filter(x => x.name);
    const source = values.length ? values : profileDefaults(area).map(x => ({name:x[0], weight:x[1]}));
    const total = source.reduce((sum, x) => sum + x.weight, 0) || 1;
    return source.map(x => ({name:x.name, weight:Math.round(x.weight / total * 100)}));
  }
  function getLearning() {
    return api() && api().getLearningData ? api().getLearningData() || {} : {};
  }
  function getQuestions() {
    const list = api() && api().getQuestions ? api().getQuestions() : [];
    return Array.isArray(list) ? list : [];
  }
  function getLessons() {
    const packs = [
      window.GameGuessAcademyContentV5,
      window.GameGuessAcademyFocusV6,
      window.GameGuessAcademyV7Content,
      window.GameGuessAcademyV8Content
    ];
    const seen = new Map();
    packs.forEach(pack => (pack && Array.isArray(pack.lessons) ? pack.lessons : []).forEach(item => {
      if (item && item.id && !seen.has(String(item.id))) seen.set(String(item.id), item);
    }));
    return Array.from(seen.values());
  }
  function getAttempts() {
    return api() && api().getSyncPayload ? (api().getSyncPayload().attempts || []) : [];
  }
  function getMistakes() {
    return api() && api().getSyncPayload ? (api().getSyncPayload().mistakes || []) : [];
  }
  function load() {
    const learning = getLearning();
    const saved = learning[STORE] || {};
    const focus = learning.focusContest || {};
    plan = saved.plan || (focus.name ? {
      name: focus.name, contest: focus.name, role: focus.role || '', area: focus.area || focus.profileId || 'Base geral',
      level: focus.level || 'Médio', bank: focus.bank || '', examDate: focus.examDate || '',
      dailyMinutes: Number(focus.dailyMinutes || (api()?.getSyncPayload?.()?.settings?.dailyMinutes) || 90),
      studyDays: focus.studyDays || [1,2,3,4,5,6],
      subjects: Array.isArray(focus.subjects) ? focus.subjects : profileDefaults('Base geral').map(x => ({name:x[0],weight:x[1]})),
      noticeUrl: focus.noticeUrl || ''
    } : null);
    completions = saved.completions && typeof saved.completions === 'object' ? saved.completions : {};
    activePractice = saved.activePractice && Array.isArray(saved.activePractice.queue) ? saved.activePractice : null;
    practice = null;
  }
  function save() {
    const learning = getLearning();
    const focus = plan ? {
      id: 'roadmap-' + norm(plan.name).replace(/[^a-z0-9]+/g, '-'),
      profileId: 'custom',
      name: plan.name,
      contest: plan.contest,
      role: plan.role,
      area: plan.area,
      level: plan.level,
      bank: plan.bank,
      examDate: plan.examDate,
      dailyMinutes: plan.dailyMinutes,
      studyDays: plan.studyDays,
      subjects: plan.subjects,
      noticeUrl: plan.noticeUrl,
      updatedAt: Date.now()
    } : learning.focusContest;
    const practiceSnapshot = practice ? {task:practice.task,queue:practice.queue,index:practice.index,selected:practice.selected,hits:practice.hits,answers:practice.answers||{},date:practice.date} : activePractice;
    const roadmap = {version:VERSION, plan:plan, completions:completions, activePractice:practiceSnapshot, updatedAt:Date.now()};
    if (api() && api().setSettings) api().setSettings({dailyMinutes:plan ? plan.dailyMinutes : 90});
    if (api() && api().setLearningData) api().setLearningData({...learning, [STORE]:roadmap, focusContest:focus});
  }
  function performance() {
    const map = {};
    getAttempts().forEach(attempt => Object.entries(attempt.breakdown || {}).forEach(([subject, value]) => {
      map[subject] = map[subject] || {correct:0,total:0};
      map[subject].correct += Number(value.correct || 0);
      map[subject].total += Number(value.total || 0);
    }));
    const errors = {};
    getMistakes().forEach(item => {
      const subject = item.question && item.question.subject || 'Outras';
      errors[subject] = (errors[subject] || 0) + Number(item.attempts || 1);
    });
    return {map:map, errors:errors};
  }
  function prioritySubjects(target, stats, dayNumber) {
    const subjects = Array.isArray(target.subjects) ? target.subjects : [];
    const ranked = subjects.map(item => {
      const row = stats.map[item.name] || {correct:0,total:0};
      const accuracy = row.total ? row.correct / row.total : 0.5;
      const errorCount = stats.errors[item.name] || 0;
      return {...item, accuracy:accuracy, errorCount:errorCount, score:(Number(item.weight) || 1) * (1.25 - accuracy) + Math.min(20,errorCount) * 0.35};
    }).sort((a,b) => b.score - a.score || b.weight - a.weight);
    if (!ranked.length) return [];
    const first = dayNumber % ranked.length;
    return ranked.slice(first).concat(ranked.slice(0,first));
  }
  function phaseFor(daysLeft) {
    if (daysLeft === null) return {name:'Planejamento inicial', label:'Defina a data da prova'};
    if (daysLeft > 45) return {name:'Base e aprendizagem', label:'Construção da base'};
    if (daysLeft > 14) return {name:'Fixação e questões', label:'Consolidação'};
    if (daysLeft >= 0) return {name:'Reta final', label:'Revisão estratégica'};
    return {name:'Data ultrapassada', label:'Atualize a data da prova'};
  }
  function buildDay(target, dateValue, context) {
    const date = dateValue instanceof Date ? dateValue : parseDate(dateValue);
    if (!date || !target) return null;
    const key = localDate(date);
    const remaining = daysUntil(target.examDate, date);
    const days = (target.studyDays && target.studyDays.length ? target.studyDays : [1,2,3,4,5,6]).map(Number);
    const weekday = date.getDay() === 0 ? 7 : date.getDay();
    const phase = phaseFor(remaining);
    const minutes = Math.max(20, Math.min(600, Number(target.dailyMinutes) || 90));
    if (remaining !== null && remaining < 0) return {date:key, weekday:weekday, phase:phase, rest:true, pastExam:true, tasks:[]};
    if (remaining === 0) return {date:key, weekday:weekday, phase:phase, rest:true, examDay:true, tasks:[]};
    if (!days.includes(weekday)) return {date:key, weekday:weekday, phase:phase, rest:true, tasks:[]};
    const stats = context && context.performance ? context.performance : performance();
    const ordered = prioritySubjects(target, stats, Math.floor((date.getTime()/86400000) % 100000));
    const primary = ordered[0] || {name:'Conhecimentos gerais'};
    const secondary = ordered[1] || primary;
    const maxDay = days.length ? Math.max.apply(null, days) : 6;
    const weeklyMock = weekday === maxDay && remaining !== 0 && remaining !== null;
    const tasks = [];
    const allocateMinutes = (total, portions) => {
      const values = portions.map(weight => Math.floor(total * weight));
      let remainder = total - values.reduce((sum, value) => sum + value, 0);
      for (let i = 0; remainder > 0; i = (i + 1) % values.length, remainder--) values[i]++;
      return values;
    };
    function add(kind, title, subject, mins, description, count) {
      tasks.push({id:norm(target.name||target.contest||'target').replace(/[^a-z0-9]+/g,'-') + ':' + key + ':' + kind + ':' + norm(subject).replace(/[^a-z0-9]+/g,'-'), kind:kind, title:title, subject:subject, minutes:Math.max(1,mins), description:description, count:count || 0});
    }
    if (weeklyMock) {
      const [mockMinutes, correctionMinutes, revisionMinutes] = allocateMinutes(minutes, [0.55,0.25,0.20]);
      add('mock', 'Simulado semanal no estilo ' + (target.bank || 'da banca'), 'Todas as matérias', mockMinutes, 'Prova mista com questões do concurso-alvo e das disciplinas do edital.', Math.max(5, Math.min(40, Math.round(mockMinutes / 4))));
      add('review', 'Correção comentada do simulado', 'Todas as matérias', correctionMinutes, 'Entenda cada resposta, registre os assuntos fracos e retome as questões erradas.', 0);
      add('revision', 'Revisão dos pontos críticos', primary.name, revisionMinutes, 'Revise fórmulas, legislação, conceitos e flashcards dos temas com menor aproveitamento.', 0);
    } else {
      const portions = remaining !== null && remaining <= 14 ? [0.25,0.10,0.40,0.25] : remaining !== null && remaining <= 45 ? [0.15,0.20,0.50,0.15] : [0.15,0.30,0.40,0.15];
      const [reviewMinutes, theoryMinutes, practiceMinutes, flashMinutes] = allocateMinutes(minutes, portions);
      add('review', 'Revisão espaçada do caderno de erros', primary.name, reviewMinutes, 'Revisar erros anteriores e reforçar os fundamentos que ainda não foram consolidados.', 0);
      add('theory', 'Aula e resumo dirigido', primary.name, theoryMinutes, 'Estude a teoria do assunto prioritário e confira exemplos comentados.', 0);
      add('practice', 'Questões comentadas', secondary.name, practiceMinutes, 'Resolva questões reais ou identificadas como autorais, sempre com gabarito e explicação cadastrados.', Math.max(1, Math.min(25, Math.round(practiceMinutes / 3))));
      add('flash', 'Flashcards e recuperação ativa', secondary.name, flashMinutes, 'Recupere conceitos sem consultar o material e revise os cartões vencidos.', 0);
    }
    return {date:key, weekday:weekday, phase:phase, remaining:remaining, rest:false, weeklyMock:weeklyMock, tasks:tasks};
  }
  function mondayOf(date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12);
    const day = d.getDay() || 7;
    d.setDate(d.getDate() - day + 1);
    return d;
  }
  function buildWeek(target, offset, context) {
    const base = mondayOf(new Date());
    const start = plusDays(base, Number(offset || 0) * 7);
    const days = [];
    for (let i=0;i<7;i++) days.push(buildDay(target, plusDays(start,i), context));
    return days;
  }
  function isPEQuestion(q) {
    const value = [q.orgao,q.contest,q.cargo,q.source,q.sourceUrl,q.bank].join(' ');
    return PE_TERMS.test(value);
  }
  function peStats() {
    const q = getQuestions().filter(q => q && q.origin === 'prova-anterior' && isPEQuestion(q));
    const byYear = {};
    q.forEach(item => {
      const year = Number(item.ano || item.year || String(item.source || '').match(/20\d{2}/)?.[0]);
      if (year >= 2016 && year <= 2026) byYear[year] = (byYear[year] || 0) + 1;
    });
    const contests = Array.from(new Set(q.map(x => x.orgao || x.contest || '').filter(Boolean))).sort((a,b)=>a.localeCompare(b,'pt-BR'));
    return {total:q.length, byYear:byYear, contests:contests};
  }
  function formHtml() {
    const p = plan || {};
    const area = p.area || 'Base geral';
    const selectedDays = p.studyDays || [1,2,3,4,5,6];
    const subs = p.subjects && p.subjects.length ? p.subjects.map(x=>x.name + ' | ' + x.weight).join('\n') : profileDefaults(area).map(x=>x[0]+' | '+x[1]).join('\n');
    const option = (values, current) => values.map(v=>'<option value="'+esc(v)+'" '+(v===current?'selected':'')+'>'+esc(v)+'</option>').join('');
    return '<section class="ggr11-form"><div class="ggr11-section-head"><span class="ggr11-kicker">OBJETIVO E EDITAL</span><h3>'+(plan?'Configurar seu objetivo':'Monte seu plano individual')+'</h3><p>Informe o concurso, o cargo e a data da prova. A grade será recalculada conforme o tempo disponível e seu desempenho.</p></div>' +
      '<div class="ggr11-form-grid">' +
      '<label>Concurso / órgão<input id="ggr11Name" value="'+esc(p.name||p.contest||'')+'" placeholder="Ex.: Polícia Penal de Pernambuco" required></label>' +
      '<label>Cargo pretendido<input id="ggr11Role" value="'+esc(p.role||'')+'" placeholder="Ex.: Policial Penal"></label>' +
      '<label>Área<select id="ggr11Area">'+option(AREAS,area)+'</select></label>' +
      '<label>Nível<select id="ggr11Level">'+option(['Fundamental','Médio','Técnico','Superior'],p.level||'Médio')+'</select></label>' +
      '<label>Banca organizadora<select id="ggr11Bank">'+option(BANKS,p.bank||'Outra / não sei')+'</select></label>' +
      '<label>Data da prova<input id="ggr11Date" type="date" value="'+esc(p.examDate||'')+'" required></label>' +
      '<label>Tempo disponível por dia<select id="ggr11Minutes">'+option(['30','45','60','90','120','180','240','300','360'],String(p.dailyMinutes||90))+'</select></label>' +
      '<label>Link do edital (opcional)<input id="ggr11Notice" type="url" value="'+esc(p.noticeUrl||'')+'" placeholder="https://..."></label></div>' +
      '<div class="ggr11-subjects"><label>Matérias e pesos (uma por linha: matéria | peso)<textarea id="ggr11Subjects" rows="7">'+esc(subs)+'</textarea></label><small>Os pesos distribuem o tempo do plano. Você pode editar a lista para seguir exatamente o conteúdo programático do edital.</small></div>' +
      '<div class="ggr11-days"><b>Dias disponíveis para estudar</b><div>'+DAY_NAMES.map((d,i)=>'<label><input type="checkbox" data-ggr11-day="'+(i+1)+'" '+(selectedDays.includes(i+1)?'checked':'')+'> '+d+'</label>').join('')+'</div></div>' +
      '<div class="ggr11-actions"><button type="button" class="ggr11-primary" data-ggr11-save>Salvar e montar calendário</button>'+(plan?'<button type="button" data-ggr11-cancel>Cancelar</button>':'')+'</div><p id="ggr11FormMsg" role="status"></p></section>';
  }
  function formatDate(value) {
    const d = parseDate(value);
    return d ? d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric'}) : value;
  }
  function taskActionLabel(kind) {
    return ({theory:'Abrir aula',practice:'Começar questões',mock:'Iniciar simulado',review:'Revisar erros',revision:'Revisar conteúdo',flash:'Abrir flashcards'})[kind] || 'Iniciar';
  }
  function dayCard(day) {
    if (!day) return '';
    const current = day.date === selectedDate;
    const done = day.tasks.filter(t=>completions[t.id]).length;
    const label = day.examDay ? 'Dia da prova' : day.pastExam ? 'Encerrado' : day.rest ? 'Descanso' : done+'/'+day.tasks.length+' tarefas';
    return '<button type="button" class="ggr11-day '+(current?'selected ':'')+(day.rest?'rest':'')+'" data-ggr11-date="'+day.date+'"><small>'+DAY_NAMES[day.weekday-1]+'</small><b>'+day.date.slice(8,10)+'</b><span>'+label+'</span></button>';
  }
  function taskHtml(task) {
    const done = Boolean(completions[task.id]);
    return '<article class="ggr11-task '+(done?'done':'')+'"><div class="ggr11-task-top"><span>'+esc(task.kind.toUpperCase())+'</span><b>'+task.minutes+' min</b></div><h4>'+esc(task.title)+'</h4><p><b>'+esc(task.subject)+'</b> — '+esc(task.description)+'</p>'+(task.count?'<small>Meta: '+task.count+' questões</small>':'')+'<div class="ggr11-task-actions"><button type="button" data-ggr11-action="'+esc(task.id)+'">'+taskActionLabel(task.kind)+'</button><button type="button" data-ggr11-done="'+esc(task.id)+'">'+(done?'Desmarcar conclusão':'Marcar concluída')+'</button></div></article>';
  }
  function overviewHtml() {
    const learning = getLearning();
    const stats = peStats();
    const daysLeft = plan ? daysUntil(plan.examDate) : null;
    const p = performance();
    const answered = Object.values(p.map).reduce((n,x)=>n+x.total,0);
    const correct = Object.values(p.map).reduce((n,x)=>n+x.correct,0);
    const week = plan ? buildWeek(plan,weekOffset,{performance:p}) : [];
    const day = week.find(x=>x && x.date===selectedDate) || buildDay(plan,selectedDate,{performance:p});
    const yearHtml = Array.from({length:11},(_,i)=>2016+i).map(year=>'<div class="ggr11-year"><b>'+year+'</b><span>'+(stats.byYear[year]||0)+' questões</span></div>').join('');
    const tasksHtml = day && !day.rest ? day.tasks.map(taskHtmlItem=>taskHtml(taskHtmlItem)).join('') : '<div class="ggr11-rest">'+(day && day.pastExam?'A data da prova já passou. Atualize o objetivo para continuar.':day && day.examDay?'Hoje é o dia da prova. Priorize descanso e organização.':'Dia reservado para descanso. Retome no próximo dia programado.')+'</div>';
    const planHeader = '<section class="ggr11-hero"><div><span class="ggr11-kicker">PREPARAÇÃO PERSONALIZADA</span><h2>'+esc(plan.name||plan.contest)+'</h2><p>'+esc(plan.role||'Cargo não informado')+' • '+esc(plan.area)+' • '+esc(plan.level)+' • '+esc(plan.bank||'Banca não informada')+'</p><strong>'+(daysLeft===null?'Data da prova não informada':daysLeft<0?'Prova em '+Math.abs(daysLeft)+' dias atrás':daysLeft===0?'A prova é hoje':daysLeft+' dias até a prova')+'</strong><small>Fase atual: '+esc(phaseFor(daysLeft).name)+' • '+Number(plan.dailyMinutes)+' minutos por dia</small></div><button type="button" data-ggr11-edit>Editar objetivo</button></section>';
    const weekHtml = '<section class="ggr11-calendar"><div class="ggr11-calendar-head"><div><span class="ggr11-kicker">CALENDÁRIO DE ESTUDO</span><h3>Plano diário</h3><p>Semana de '+formatDate(week[0]?.date)+' a '+formatDate(week[6]?.date)+'</p></div><div><button type="button" data-ggr11-week="-1" aria-label="Semana anterior">‹</button><button type="button" data-ggr11-week="1" aria-label="Próxima semana">›</button></div></div><div class="ggr11-week">'+week.map(dayCard).join('')+'</div><label class="ggr11-jump">Ir para uma data<input id="ggr11Jump" type="date" value="'+esc(selectedDate)+'"></label></section>';
    const dayHtml = '<section class="ggr11-day-plan"><div class="ggr11-day-head"><div><span class="ggr11-kicker">ROTINA DO DIA</span><h3>'+formatDate(selectedDate)+'</h3><p>'+esc(day?.phase?.label||'')+'</p></div><span class="ggr11-progress">'+(day?day.tasks.filter(t=>completions[t.id]).length:0)+'/'+(day?day.tasks.length:0)+' concluídas</span></div><div class="ggr11-task-grid">'+tasksHtml+'</div></section>';
    const statsHtml = '<section class="ggr11-stats"><article><small>QUESTÕES RESPONDIDAS</small><b>'+answered+'</b></article><article><small>APROVEITAMENTO</small><b>'+(answered?Math.round(correct/answered*100):0)+'%</b></article><article><small>QUESTÕES PE NO ACERVO</small><b>'+stats.total+'</b></article><article><small>DIAS ATÉ A PROVA</small><b>'+Math.max(0,daysLeft===null?0:daysLeft+1)+'</b></article></section>';
    const resumeHtml = activePractice ? '<section class="ggr11-resume"><b>Sessão interrompida</b><p>'+esc(activePractice.task?.title||'Treino de questões')+' • questão '+(Number(activePractice.index||0)+1)+' de '+activePractice.queue.length+'. Sua seleção e a ordem das alternativas foram preservadas.</p><div class="ggr11-task-actions"><button type="button" data-ggr11-resume>Retomar sessão</button><button type="button" data-ggr11-discard>Descartar sessão</button></div></section>' : '';
    const bankHtml = '<details class="ggr11-bank"><summary>Acervo de provas de Pernambuco • 2016–2026</summary><p>Questões já cadastradas no banco, identificadas como provas anteriores e vinculadas a órgãos, bancas ou municípios pernambucanos. A contagem reflete somente o conteúdo presente neste projeto.</p><div class="ggr11-years">'+yearHtml+'</div><small>'+stats.contests.length+' órgãos / concursos identificados. Questões sem resposta ou explicação cadastrada não entram nos treinos.</small></details>';
    const editHtml = editOpen ? formHtml() : '';
    return planHeader + statsHtml + resumeHtml + weekHtml + dayHtml + bankHtml + editHtml + (learning.roadmap?.updatedAt?'<p class="ggr11-saved">Plano salvo e vinculado à sua conta quando a sincronização Firebase está ativa.</p>':'');
  }
  function taskHtmlItem(task) {
    return taskHtml(task);
  }
  function lessonsFor(subject) {
    return getLessons().filter(item => norm(item.subject) === norm(subject));
  }
  function relatedQuestions(subject) {
    return getQuestions().filter(q => isReadyQuestion(q) && norm(q.subject) === norm(subject)).slice(0,5);
  }
  function renderTheory() {
    const c = $('gga3Content');
    if (!c || !theory) return;
    if (theory.lesson) {
      const l = theory.lesson;
      c.innerHTML = '<section class="ggr11-study"><button type="button" data-ggr11-back>← Voltar ao cronograma</button><span class="ggr11-kicker">AULA DO BANCO DE ESTUDOS</span><h2>'+esc(l.title)+'</h2><p><b>'+esc(l.subject)+' • '+esc(l.level)+'</b></p><p>'+esc(l.goal||'')+'</p>'+((l.sections||[]).map((s,i)=>'<article><span>PARTE '+(i+1)+'</span><h3>'+esc(s.title)+'</h3><p>'+esc(s.body)+'</p></article>').join(''))+(l.example?'<article><h3>Exemplo comentado</h3><p>'+esc(l.example)+'</p></article>':'')+(l.trap?'<article><h3>Atenção na prova</h3><p>'+esc(l.trap)+'</p></article>':'')+'<button type="button" class="ggr11-primary" data-ggr11-back>Concluir leitura e voltar</button></section>';
      return;
    }
    c.innerHTML = '<section class="ggr11-study"><button type="button" data-ggr11-back>← Voltar ao cronograma</button><span class="ggr11-kicker">REVISÃO DIRIGIDA</span><h2>'+esc(theory.subject)+'</h2><p>Não há uma aula específica cadastrada para esta matéria. Abaixo estão explicações já armazenadas em questões do banco; elas servem como revisão orientada, sem inventar conteúdo.</p>'+(theory.items.length?theory.items.map(q=>'<article><small>'+esc(q.topic||q.subject)+' • '+esc(q.source||q.bank||'Banco Game Guess')+'</small><h3>'+esc(q.question)+'</h3><p>'+esc(q.explanation||'Explicação ainda não cadastrada.')+'</p>'+(q.sourceUrl?'<a href="'+esc(q.sourceUrl)+'" target="_blank" rel="noopener">Consultar fonte ↗</a>':'')+'</article>').join(''):'<p>Ainda não há questões comentadas disponíveis para este assunto. O tópico permanece no cronograma, mas precisa de material validado.</p>')+'</section>';
  }
  function startTheory(task) {
    const lesson = lessonsFor(task.subject)[0];
    if (lesson) {
      const nav = document.querySelector('[data-gga6-tab="learn"]');
      if (nav) {
        nav.click();
        setTimeout(() => {
          const button = Array.from(document.querySelectorAll('[data-gga5-open]')).find(x => x.dataset.gga5Open === String(lesson.id));
          if (button) button.click();
        }, 80);
        return;
      }
      theory = {subject:task.subject, lesson:lesson, items:[]};
    } else {
      theory = {subject:task.subject, lesson:null, items:relatedQuestions(task.subject)};
    }
    view = 'theory';
    renderTheory();
  }
  function validQuestionsFor(task) {
    const targetSubjects = task.kind === 'mock' ? (plan.subjects||[]).map(x=>x.name) : [task.subject];
    let pool = getQuestions().filter(q => isReadyQuestion(q) && q.reviewStatus !== 'pending_review' && q.status !== 'annulled');
    if (task.kind !== 'mock') pool = pool.filter(q => norm(q.subject) === norm(task.subject) || norm(api()?.resolveFocusSubject?.(q) || '') === norm(task.subject));
    else if (targetSubjects.length) pool = pool.filter(q => targetSubjects.some(s => norm(s) === norm(q.subject) || norm(s) === norm(api()?.resolveFocusSubject?.(q) || '')));
    if (plan.bank && plan.bank !== 'Outra / não sei') {
      const sameBank = pool.filter(q => norm(q.banca || q.bank) === norm(plan.bank));
      if (sameBank.length >= Math.min(5, task.count || 5)) pool = sameBank;
    }
    return pool;
  }
  function persistActivePractice() {
    if (!practice) return;
    activePractice = {task:practice.task,queue:practice.queue,index:practice.index,selected:practice.selected,hits:practice.hits,answers:practice.answers||{},date:practice.date};
    save();
  }
  function startPractice(task) {
    const pool = validQuestionsFor(task);
    if (!pool.length) {
      const c = $('gga3Content');
      if (c) c.insertAdjacentHTML('beforeend','<p class="ggr11-warning">Não há questões comentadas e com gabarito válido para esta matéria. Não será atribuída uma alternativa automaticamente. O conteúdo precisa ser revisado e cadastrado antes de entrar no simulado.</p>');
      return;
    }
    const count = Math.min(pool.length, task.count || (task.kind === 'mock' ? 20 : 10));
    const queue = pool.slice().sort(()=>Math.random()-.5).slice(0,count).map(q => {
      const normalized = {...q, answer:normaliseAnswer(q)};
      return api()?.randomizeQuestion?.(normalized) || normalized;
    });
    practice = {task:task, queue:queue, index:0, selected:null, hits:0, answers:{}, date:selectedDate};
    view = 'practice';
    persistActivePractice();
    renderPractice();
  }
  function explanationFor(q, index) {
    const detail = Array.isArray(q.optionExplanations) ? q.optionExplanations[index] : '';
    if (detail) return detail;
    if (index === normaliseAnswer(q)) return q.explanation || 'Alternativa indicada pelo gabarito cadastrado.';
    return 'A justificativa individual desta alternativa ainda não foi cadastrada. A referência segura disponível é a explicação da alternativa correta: ' + (q.explanation || 'consulte a fonte original e a revisão da questão.');
  }
  function answerProvenance(q) {
    if (q.answerStatus === 'official_final') return 'Gabarito oficial definitivo';
    if (q.answerStatus === 'official_provisional') return 'Gabarito oficial provisório';
    if (q.answerStatus === 'ai_solved') return 'Resolução proposta pelo modelo — não é gabarito oficial';
    if (q.answerStatus === 'annulled') return 'Questão anulada';
    if (q.answerStatus === 'needs_resolution') return 'Aguardando resolução';
    if (q.answerStatus === 'provided_unverified') return 'Resposta cadastrada; origem a conferir';
    if (q.origin === 'prova-anterior' && /gabarito oficial definitivo|gabarito definitivo|pós-recursos|após recursos/i.test(String(q.source || ''))) return 'Gabarito definitivo indicado na fonte cadastrada';
    return 'Resposta cadastrada no banco; confira o documento de origem';
  }
  function renderPractice() {
    const c = $('gga3Content');
    if (!c || !practice) return;
    const q = practice.queue[practice.index];
    if (!q) {
      const total = practice.queue.length;
      const hits = practice.hits;
      api()?.recordPracticeSession?.(practice.queue,practice.answers||{},{mode:practice.task?.kind==='mock'?'Simulado do cronograma':'Prática do cronograma',contest:plan?.name||plan?.contest||'',lessonId:'roadmap-'+(plan?.name||'concurso')});
      if (practice.task && practice.task.id) completions[practice.task.id] = true;
      activePractice = null;
      practice = null;
      save();
      view = 'roadmap';
      c.innerHTML = '<section class="ggr11-study"><span class="ggr11-kicker">SESSÃO FINALIZADA</span><h2>'+hits+' de '+total+' acertos</h2><p>'+Math.round(hits/Math.max(1,total)*100)+'% de aproveitamento. As respostas foram registradas no histórico e os erros foram enviados ao caderno de erros.</p><button type="button" class="ggr11-primary" data-ggr11-back>Voltar ao cronograma</button></section>';
      return;
    }
    const answer = normaliseAnswer(q);
    const isAnswered = practice.selected !== null;
    const letters = ['A','B','C','D','E','F'];
    const selected = practice.selected;
    const right = selected === answer;
    const feedback = isAnswered ? '<section class="ggr11-feedback '+(right?'right':'wrong')+'"><b>'+(right?'Resposta correta':'Resposta incorreta')+'</b><p><b>Gabarito: '+letters[answer]+'.</b> '+esc(q.explanation || 'A explicação ainda não foi cadastrada para esta questão.')+'</p>'+(right?'':'<p><b>Seu erro:</b> você marcou '+letters[selected]+'. '+esc(explanationFor(q,selected))+'</p>')+'<details open><summary>Entenda todas as alternativas</summary><ul>'+q.options.map((option,i)=>'<li><b>'+letters[i]+'. '+esc(option)+'</b><br>'+esc(explanationFor(q,i))+'</li>').join('')+'</ul></details><small>Tipo de gabarito: '+esc(answerProvenance(q))+'</small></section>' : '';
    c.innerHTML = '<section class="ggr11-study"><div class="ggr11-practice-head"><button type="button" data-ggr11-back>← Sair da sessão</button><span>'+esc(practice.task.title)+'</span><b>Questão '+(practice.index+1)+' de '+practice.queue.length+'</b></div><article class="ggr11-practice-question"><small>'+esc(q.orgao||q.contest||q.bank||q.banca||'Banco Game Guess')+' • '+esc(q.cargo||q.level||'')+' • '+esc(q.ano||q.year||'')+' • '+esc(q.subject)+' / '+esc(q.topic||'')+'</small><h2>'+esc(q.question)+'</h2><div class="ggr11-options">'+q.options.map((option,i)=>'<button type="button" data-ggr11-answer="'+i+'" class="'+(isAnswered?(i===answer?'right':i===selected?'wrong':''):'')+'" '+(isAnswered?'disabled':'')+'><b>'+letters[i]+'.</b> '+esc(option)+'</button>').join('')+'</div>'+feedback+'<div class="ggr11-task-actions">'+(isAnswered?'<button type="button" class="ggr11-primary" data-ggr11-next>'+(practice.index===practice.queue.length-1?'Finalizar sessão':'Próxima questão')+'</button>':'<small>Escolha uma alternativa para receber a correção comentada.</small>')+'</div>'+(q.sourceUrl?'<a href="'+esc(q.sourceUrl)+'" target="_blank" rel="noopener">Fonte da questão ↗</a>':'')+'</article></section>';
  }
  function render() {
    const c = $('gga3Content');
    if (!c) return;
    if (view === 'practice') return renderPractice();
    if (view === 'theory') return renderTheory();
    if (!plan) {
      c.innerHTML = '<section class="ggr11-hero"><div><span class="ggr11-kicker">GAME GUESS • ACADEMIA</span><h2>Seu estudo, organizado até o dia da prova.</h2><p>Um plano individual com aulas, questões, revisões e simulados, ajustado ao seu ritmo.</p></div></section>' + formHtml();
      return;
    }
    c.innerHTML = overviewHtml();
  }
  function setNavActive(active) {
    document.querySelectorAll('#academyScreen .gga3-tabs button, #academyScreen #gga6Nav button').forEach(button=>button.classList.remove('active'));
    const own = document.querySelector('[data-ggr11-tab]');
    if (own) own.classList.toggle('active',Boolean(active));
  }
  function goTab() {
    view='roadmap';
    practice=null;
    theory=null;
    setNavActive(true);
    selectedDate = selectedDate || localDate(new Date());
    render();
  }
  function saveForm() {
    const msg = $('ggr11FormMsg');
    const name = String($('ggr11Name')?.value||'').trim();
    const date = $('ggr11Date')?.value || '';
    const dateObj = parseDate(date);
    const days = Array.from(document.querySelectorAll('[data-ggr11-day]:checked')).map(x=>Number(x.dataset.ggr11Day));
    if (!name) { if(msg)msg.textContent='Informe o concurso ou órgão.'; return; }
    if (!dateObj) { if(msg)msg.textContent='Informe uma data válida para a prova.'; return; }
    if (!days.length) { if(msg)msg.textContent='Selecione pelo menos um dia de estudo.'; return; }
    const area = $('ggr11Area').value;
    const subjects = parseSubjects($('ggr11Subjects').value,area);
    plan = {
      name:name, contest:name, role:String($('ggr11Role')?.value||'').trim(),
      area:area, level:$('ggr11Level').value, bank:$('ggr11Bank').value,
      examDate:date, dailyMinutes:Number($('ggr11Minutes').value)||90,
      studyDays:days, subjects:subjects, noticeUrl:String($('ggr11Notice')?.value||'').trim(),
      updatedAt:Date.now()
    };
    weekOffset = 0;
    selectedDate = localDate(new Date());
    editOpen = false;
    save();
    render();
  }
  function markDone(taskId) {
    if (completions[taskId]) delete completions[taskId];
    else completions[taskId] = true;
    save();
    render();
  }
  function getSelectedDay() {
    const week = buildWeek(plan,weekOffset,{performance:performance()});
    return week.find(x=>x && x.date===selectedDate) || buildDay(plan,selectedDate,{performance:performance()});
  }
  function handleClick(event) {
    const tab = event.target.closest('[data-ggr11-tab]');
    if (tab) { event.preventDefault(); event.stopPropagation(); event.stopImmediatePropagation(); goTab(); return; }
    const saveButton = event.target.closest('[data-ggr11-save]');
    if (saveButton) { event.preventDefault(); event.stopPropagation(); event.stopImmediatePropagation(); saveForm(); return; }
    if (event.target.closest('[data-ggr11-edit]')) { editOpen=true; render(); return; }
    if (event.target.closest('[data-ggr11-cancel]')) { editOpen=false; render(); return; }
    if (event.target.closest('[data-ggr11-back]')) { if(practice)persistActivePractice(); view='roadmap'; practice=null; theory=null; render(); setNavActive(true); return; }
    if (event.target.closest('[data-ggr11-resume]') && activePractice) { practice={task:activePractice.task,queue:activePractice.queue,index:Number(activePractice.index||0),selected:activePractice.selected===undefined?null:activePractice.selected,hits:Number(activePractice.hits||0),answers:activePractice.answers||{},date:activePractice.date||selectedDate}; view='practice'; renderPractice(); return; }
    if (event.target.closest('[data-ggr11-discard]')) { activePractice=null; practice=null; save(); render(); return; }
    const weekButton = event.target.closest('[data-ggr11-week]');
    if (weekButton) {
      weekOffset += Number(weekButton.dataset.ggr11Week)||0;
      const monday = plusDays(mondayOf(new Date()),weekOffset*7);
      selectedDate = localDate(monday);
      render(); return;
    }
    const dateButton = event.target.closest('[data-ggr11-date]');
    if (dateButton) { selectedDate=dateButton.dataset.ggr11Date; render(); return; }
    const done = event.target.closest('[data-ggr11-done]');
    if (done) { markDone(done.dataset.ggr11Done); return; }
    const action = event.target.closest('[data-ggr11-action]');
    if (action) {
      const day=getSelectedDay(), task=day?.tasks.find(x=>x.id===action.dataset.ggr11Action);
      if (!task) return;
      if (task.kind==='theory') { startTheory(task); return; }
      if (task.kind==='practice'||task.kind==='mock') { startPractice(task); return; }
      if (task.kind==='flash') { const button=document.querySelector('[data-gga6-tab="flash"]'); if(button)button.click(); else if(api()?.show)api().show('bank'); return; }
      if (task.kind==='review') { if(api()?.show)api().show('errors'); else {view='theory';theory={subject:task.subject,lesson:null,items:relatedQuestions(task.subject)};render()} return; }
      if (task.kind==='revision') { startTheory(task); return; }
    }
    if (event.target.closest('[data-ggr11-next]') && practice) {
      if (practice.index < practice.queue.length-1) { practice.index++; practice.selected=null; persistActivePractice(); renderPractice(); }
      else { practice.index++; persistActivePractice(); renderPractice(); }
      return;
    }
    const answer = event.target.closest('[data-ggr11-answer]');
    if (answer && practice && practice.selected===null) {
      const q=practice.queue[practice.index], selected=Number(answer.dataset.ggr11Answer), right=selected===normaliseAnswer(q);
      practice.selected=selected;
      practice.answers=practice.answers||{};practice.answers[q.id]=selected;
      if (right) practice.hits++;
      persistActivePractice();
      renderPractice();
    }
  }
  function handleChange(event) {
    if (event.target.id==='ggr11Jump') {
      selectedDate=event.target.value || localDate(new Date());
      const currentMonday=mondayOf(new Date()), targetMonday=mondayOf(parseDate(selectedDate)||new Date());
      weekOffset=Math.round((targetMonday-currentMonday)/86400000/7);
      render(); return;
    }
    if (event.target.id==='ggr11Area') {
      const textarea=$('ggr11Subjects');
      if (textarea && (!textarea.value.trim() || textarea.dataset.autofill==='1')) {
        textarea.value=profileDefaults(event.target.value).map(x=>x[0]+' | '+x[1]).join('\n');
        textarea.dataset.autofill='1';
      }
      return;
    }
    if (event.target.matches('[data-ggr11-day]')) return;
    if (event.target.matches('[data-gga6-tab],[data-gga3-tab],[data-gga5-tab]')) setNavActive(false);
  }
  function mount() {
    const nav = document.querySelector('#academyScreen #gga6Nav') || document.querySelector('#academyScreen .gga3-tabs');
    if (!nav || document.querySelector('[data-ggr11-tab]')) return;
    const button=document.createElement('button');
    button.type='button';
    button.dataset.ggr11Tab='roadmap';
    button.innerHTML='<span>🗓️</span> Cronograma';
    nav.appendChild(button);
    const mainNav = document.querySelector('#academyScreen #gga6Nav');
    if (mainNav && !mainNav.__ggr11Observer) {
      mainNav.__ggr11Observer = true;
      new MutationObserver(() => {
        if (mainNav.querySelector('[data-gga6-tab].active')) {
          const own = mainNav.querySelector('[data-ggr11-tab]');
          if (own) own.classList.remove('active');
        }
      }).observe(mainNav,{subtree:true,attributes:true,attributeFilter:['class']});
    }
  }
  function boot() {
    load();
    mount();
    if (!window.__ggRoadmapV11Events) {
      window.__ggRoadmapV11Events=true;
      document.addEventListener('click',handleClick,true);
      document.addEventListener('change',handleChange,true);
      const observer=new MutationObserver(mount);
      observer.observe(document.documentElement,{childList:true,subtree:true});
      window.addEventListener('gameguess:authchange',()=>{load();if(view==='roadmap'&&document.querySelector('#academyScreen.active'))render()});
    }
    const academy=api();
    if (academy && typeof academy.open==='function' && !academy.__roadmapV11Patched) {
      const original=academy.open;
      academy.open=function(...args) {
        const result=original.apply(this,args);
        load(); mount();
        return result;
      };
      academy.__roadmapV11Patched=true;
    }
  }
  window.GameGuessAcademyRoadmapV11 = {
    version:VERSION,
    buildDay:buildDay,
    buildWeek:buildWeek,
    phaseFor:phaseFor,
    normaliseAnswer:normaliseAnswer,
    isReadyQuestion:isReadyQuestion,
    peStats:peStats,
    getPlan:()=>plan?JSON.parse(JSON.stringify(plan)):null,
    render:render
  };
  if (typeof document !== 'undefined') {
    if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot,{once:true});
    else boot();
  }
})();