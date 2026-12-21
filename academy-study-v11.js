(() => {
  'use strict';
  // Academia V11 — Estudar: plano dia a dia PE 2027 + OAB, revisão espaçada e treino do dia.
  // Mobile-first. Usa o pool de window.GameGuessAcademyQuestionsV9 e os concursos de
  // window.GameGuessAcademyPE2027 (com fallback embutido). Não altera Questões/Plano/PE 2027.
  const $ = id => document.getElementById(id);
  const esc = v => String(v ?? '').replace(/[&<>\"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const KEY = 'ggAcademyStudyV11';
  const LEVELS = {
    'comecando': { label: 'Começando do zero', factor: 12, desc: 'teoria guiada + questões comentadas' },
    'revisando': { label: 'Já estudei, estou revisando', factor: 8, desc: 'questões primeiro, teoria só no erro' },
    'avancado': { label: 'Avançado / pós-edital', factor: 5, desc: 'baterias da banca + simulados' }
  };
  const OAB = {
    id: 'oab1', orgao: 'OAB', cargo: 'Exame de Ordem — 1ª fase', banca: 'FGV', prova: '', status: 'Escolha a data da sua edição',
    materias: [['Ética Profissional',4],['Direito Constitucional',3],['Direito Civil e Processo Civil',4],['Direito Penal',3],
      ['Direito Administrativo',2],['Direito do Trabalho',2],['Direito Tributário',2],['Direitos Humanos',1]]
  };
  const FALLBACK = [
    { id:'pmpe27', orgao:'PMPE', cargo:'Soldado', banca:'Instituto AOCP', prova:'2027-02-21', status:'Edital publicado',
      materias:[['Português',3],['História de Pernambuco',2],['Raciocínio Lógico',2],['Informática',2],['Direito Constitucional',2],['Direitos Humanos',2],['Legislação',1]] },
    { id:'pcpe27', orgao:'PCPE', cargo:'Agente • Escrivão • Delegado', banca:'Cebraspe', prova:'2027-03-07', status:'Edital publicado',
      materias:[['Português',3],['Direito Penal',3],['Direito Processual Penal',3],['Direito Constitucional',2],['Direito Administrativo',2],['Informática',2],['Raciocínio Lógico',2]] },
    { id:'pppe27', orgao:'Polícia Penal PE', cargo:'Policial Penal', banca:'Cebraspe', prova:'2027-03-21', status:'Inscrições até 04/01/2027',
      materias:[['Português',3],['Direito Penal',3],['Execução Penal',3],['Direito Processual Penal',2],['Direito Constitucional',2],['Direito Administrativo',2],['Direitos Humanos',2]] }
  ];

  function targets() {
    const pe = window.GameGuessAcademyPE2027?.CONCURSOS;
    return [...(Array.isArray(pe) && pe.length ? pe : FALLBACK), OAB];
  }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; } }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} }
  let store = load();           // { config:{targetId,examDate,hours,level,daysPerWeek}, checks:{}, stats:{} }
  let quiz = null;              // { queue,index,picked,hits,answers,label,simulado }

  // ---------- datas ----------
  const DAY = 864e5;
  function parseDate(s) { return s ? new Date(s + 'T12:00:00') : null; }
  function iso(d) { return d.toISOString().slice(0, 10); }
  function today() { const d = new Date(); d.setHours(12, 0, 0, 0); return d; }
  function addDays(d, n) { return new Date(d.getTime() + n * DAY); }
  function fmt(d) { return d.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' }); }
  function daysUntil(examDate) {
    const e = parseDate(examDate); if (!e) return null;
    return Math.round((e - today()) / DAY);
  }

  // ---------- plano ----------
  function suggestedHours(target, examDate, level, daysPerWeek) {
    const days = daysUntil(examDate);
    const horizon = days === null || days <= 0 ? 90 : days; // sem data: horizonte de previsão de 90 dias
    const weight = target.materias.reduce((a, [, w]) => a + w, 0);
    const needHours = weight * (LEVELS[level]?.factor || 8);
    const studyDays = Math.max(1, Math.round(horizon * (daysPerWeek || 6) / 7));
    const raw = needHours / studyDays;
    return Math.min(6, Math.max(1, Math.round(raw * 2) / 2));
  }

  // Fila ponderada e intercalada: matéria de peso 3 aparece ~3x a de peso 1, sem repetir em sequência.
  function subjectQueue(materias) {
    const bag = materias.map(([name, w]) => ({ name, w, left: w }));
    const out = [];
    let remaining = bag.reduce((a, b) => a + b.w, 0);
    while (remaining > 0) {
      bag.sort((a, b) => (b.left / b.w) - (a.left / a.w));
      const pick = bag.find(b => b.left > 0 && b.name !== out[out.length - 1]) || bag.find(b => b.left > 0);
      pick.left--; remaining--; out.push(pick.name);
    }
    return out;
  }

  function phaseFor(ratio, daysLeft) {
    if (daysLeft !== null && daysLeft <= 3) return { id: 'vespera', label: 'Véspera: só revisão leve', theory: 0 };
    if (daysLeft !== null && daysLeft <= 14) return { id: 'reta', label: 'Reta final', theory: .15 };
    if (ratio < .45) return { id: 'base', label: 'Base teórica', theory: .55 };
    if (ratio < .78) return { id: 'questoes', label: 'Questões e aprofundamento', theory: .3 };
    return { id: 'reta', label: 'Reta final', theory: .15 };
  }

  // Gera o calendário completo (hoje -> véspera). Determinístico: mesmo config, mesmo plano.
  function buildSchedule(target, cfg) {
    const start = today();
    const exam = parseDate(cfg.examDate);
    const totalDays = exam ? Math.max(1, Math.round((exam - start) / DAY)) : 90;
    const queue = subjectQueue(target.materias);
    const hours = Number(cfg.hours) || 2;
    const daysPerWeek = Math.min(7, Math.max(3, Number(cfg.daysPerWeek) || 6));
    // dias de estudo: seg..sáb conforme a meta semanal; domingo = simulado/revisão (se 6-7 dias/sem)
    const restWeekday = daysPerWeek >= 7 ? -1 : (daysPerWeek === 6 ? 0 : 0); // domingo de descanso salvo 7x
    const extraRest = daysPerWeek <= 5 ? 6 : -1; // 5x ou menos: sábado também folga
    const days = [];
    let qi = 0, studyIndex = 0;
    const subjectByOffset = {};
    for (let i = 0; i < totalDays; i++) {
      const date = addDays(start, i);
      const wd = date.getDay();
      const daysLeft = totalDays - i;
      const phase = phaseFor(i / totalDays, exam ? daysLeft : null);
      const isSunday = wd === 0;
      const isRest = wd === restWeekday && daysPerWeek < 6 ? true : (wd === extraRest && daysPerWeek <= 5);
      if (isRest && !isSunday) { days.push({ date: iso(date), rest: true, phase }); continue; }
      if (isSunday && daysPerWeek < 7) {
        // domingo: simulado curto + revisão da semana (não conta como dia de teoria)
        days.push({ date: iso(date), simulado: true, phase, questions: Math.min(60, Math.max(20, Math.round(hours * 15))),
          subjects: [...new Set(days.slice(-6).flatMap(d => d.subjects || []))].slice(0, 4) });
        continue;
      }
      const main = queue[qi % queue.length];
      const second = queue[(qi + 1) % queue.length]; qi++; // main segue o peso; second é o reforço do dia
      subjectByOffset[i] = main;
      const questions = Math.max(10, Math.round(hours * 15 / 5) * 5); // ~15 questões/hora
      const reviews = [];
      [[1, 'Revisão de ontem (1 dia)'], [7, 'Revisão da semana passada (7 dias)'], [30, 'Revisão do mês passado (30 dias)']]
        .forEach(([back, label]) => { if (subjectByOffset[i - back]) reviews.push({ label, subject: subjectByOffset[i - back] }); });
      if (!reviews.length) reviews.push({ label: 'Revisão dos erros de ontem', subject: main });
      const theoryMin = Math.round(hours * 60 * phase.theory);
      days.push({ date: iso(date), phase, subjects: [main, second], main, second, questions, reviews,
        theoryMin, practiceMin: Math.max(0, Math.round(hours * 60) - theoryMin), index: studyIndex++,
        simulado: phase.id === 'reta' && wd === 3 }); // reta final: simulado extra na quarta
    }
    return { days, totalDays, examDate: cfg.examDate || '', predicted: !exam };
  }

  function currentTarget() {
    const list = targets();
    return list.find(t => t.id === store.config?.targetId) || list[0];
  }
  function currentCfg(target) {
    const c = store.config || {};
    return {
      targetId: target.id,
      examDate: c.targetId === target.id && c.examDate !== undefined ? c.examDate : (target.prova || ''),
      hours: c.hours || suggestedHours(target, target.prova || '', c.level || 'revisando', c.daysPerWeek || 6),
      level: c.level || 'revisando',
      daysPerWeek: c.daysPerWeek || 6
    };
  }

  // ---------- questões ----------
  function pool() { return window.GameGuessAcademyQuestionsV9?.pool() || []; }
  function subjectMatch(qSubject, wanted) {
    const a = norm(qSubject), b = norm(wanted);
    if (a === b) return 3;
    const key = b.split(/[^a-z0-9]+/).filter(w => w.length > 3);
    if (key.length && key.every(w => a.includes(w))) return 2;
    if (key.some(w => a.includes(w))) return 1;
    return 0;
  }
  function pickQuestions(subjects, banca, count) {
    const all = pool();
    const scored = all.map(q => {
      const s = Math.max(0, ...subjects.map(w => subjectMatch(q.subject, w)));
      const bancaHit = banca && banca !== 'a definir' && norm(q.banca).includes(norm(banca).replace('instituto ', ''));
      return { q, score: s * 10 + (bancaHit ? 5 : 0) };
    }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);
    let list = scored.slice(0, Math.max(count * 6, 60)).map(x => x.q);
    if (list.length < count) list = [...list, ...all.filter(q => !list.includes(q))];
    return [...list].sort(() => Math.random() - .5).slice(0, count);
  }

  // ---------- render ----------
  function taskId(date, kind) { return `${store.config?.targetId || 'x'}|${date}|${kind}`; }
  function isChecked(date, kind) { return !!store.checks?.[taskId(date, kind)]; }

  function formHtml(target, cfg) {
    const opts = targets().map(t =>
      `<option value="${esc(t.id)}"${t.id === target.id ? ' selected' : ''}>${esc(t.orgao)} — ${esc(t.cargo)}${t.prova ? ' • prova ' + parseDate(t.prova).toLocaleDateString('pt-BR') : ' • previsão'}</option>`).join('');
    const levelOpts = Object.entries(LEVELS).map(([v, l]) =>
      `<option value="${v}"${v === cfg.level ? ' selected' : ''}>${esc(l.label)}</option>`).join('');
    const sugg = suggestedHours(target, cfg.examDate, cfg.level, cfg.daysPerWeek);
    return `<form class="gga11-form" id="gga11Form">
      <label class="gga9-field gga11-wide"><span>Seu objetivo (PE 2027 ou OAB)</span><select id="gga11Target">${opts}</select></label>
      <label class="gga9-field"><span>Data da prova</span><input id="gga11Date" type="date" value="${esc(cfg.examDate)}"></label>
      <label class="gga9-field"><span>Seu nível hoje</span><select id="gga11Level">${levelOpts}</select></label>
      <label class="gga9-field"><span>Horas por dia</span><input id="gga11Hours" type="number" min="0.5" max="10" step="0.5" value="${esc(cfg.hours)}"></label>
      <label class="gga9-field"><span>Dias por semana</span><select id="gga11Days">${[3,4,5,6,7].map(n =>
        `<option value="${n}"${n === cfg.daysPerWeek ? ' selected' : ''}>${n}x por semana</option>`).join('')}</select></label>
      <p class="gga11-hint gga11-wide">💡 Sugestão para o seu prazo e nível: <b>${String(sugg).replace('.', ',')}h/dia</b>
        (${esc(LEVELS[cfg.level].desc)}). ${cfg.examDate ? '' : 'Sem data oficial, o plano usa um horizonte de <b>previsão de 90 dias</b> — ajuste quando o edital sair.'}</p>
      <button type="button" class="gga9-btn primary gga11-wide" id="gga11Save">Montar / atualizar meu plano</button>
    </form>`;
  }

  function dayTasks(day) {
    if (day.rest) return [['descanso', 'Descanso de verdade — cérebro também revisa dormindo 😴']];
    if (day.simulado && !day.main) return [
      ['simulado', `Simulado misto (${day.questions} questões, cronometrado)`],
      ['erros', 'Corrigir e anotar os erros por matéria'],
      ['revisao', 'Revisão leve dos assuntos da semana']];
    const tasks = [];
    if (day.theoryMin > 0) tasks.push(['teoria', `Teoria: ${day.main} (${day.theoryMin} min)`]);
    tasks.push(['questoes', `Questões: ${day.main} + ${day.second} — meta de ${day.questions}`]);
    day.reviews.forEach((r, i) => tasks.push(['rev' + i, `${r.label}: ${r.subject} (10 min)`]));
    if (day.simulado) tasks.push(['simulado', 'Simulado extra de reta final (30 questões)']);
    tasks.push(['erros', 'Registrar os erros de hoje (caderno de erros)']);
    return tasks;
  }

  function dayCardHtml(day, isToday) {
    const d = parseDate(day.date);
    const tasks = dayTasks(day);
    const done = tasks.filter(([k]) => isChecked(day.date, k)).length;
    const title = day.rest ? 'Folga' : (day.simulado && !day.main ? 'Simulado + revisão' : `${day.main} + ${day.second}`);
    return `<article class="gga11-day${isToday ? ' today' : ''}">
      <header><b>${isToday ? 'Hoje • ' : ''}${esc(fmt(d))}</b><span>${esc(day.phase.label)} • ${done}/${tasks.length}</span></header>
      <h5>${esc(title)}</h5>
      ${day.questions ? `<p class="gga11-meta">Meta: <b>${day.questions} questões</b>${day.theoryMin ? ` • ${day.theoryMin} min de teoria` : ''}${day.practiceMin ? ` • ${day.practiceMin} min de prática/revisão` : ''}</p>` : ''}
      <div class="gga11-tasks">${tasks.map(([k, label]) =>
        `<label class="gga11-task"><input type="checkbox" data-gga11-check="${esc(day.date)}|${esc(k)}" ${isChecked(day.date, k) ? 'checked' : ''}><span>${esc(label)}</span></label>`).join('')}
      </div>
      ${isToday && !day.rest && day.main ? `<button type="button" class="gga11-now" data-gga12-lesson="${esc(day.main)}">📖 Aula do dia — ${esc(day.main)} (ensina do zero, com dicas)</button>` : ''}
      ${isToday && !day.rest ? `<button type="button" class="gga11-now" id="gga11Now">▶ Estudar agora${day.main ? ' — ' + esc(day.main) : ' — simulado'}</button>` : ''}
    </article>`;
  }

  function render() {
    const c = $('gga3Content'); if (!c) return;
    if (quiz) { c.innerHTML = quizHtml(); bindQuiz(); return; }
    const target = currentTarget();
    const cfg = currentCfg(target);
    const sched = buildSchedule(target, cfg);
    const left = daysUntil(cfg.examDate);
    const todayIso = iso(today());
    const todayDay = sched.days.find(d => d.date === todayIso) || sched.days[0];
    const next7 = sched.days.slice(0, 7);
    const rest = sched.days.slice(7);
    // progresso: tarefas marcadas / tarefas até hoje+7 (visão honesta, sem inflar com o futuro)
    const windowDays = sched.days.slice(0, 14);
    const totalTasks = windowDays.reduce((a, d) => a + dayTasks(d).length, 0);
    const doneTasks = windowDays.reduce((a, d) => a + dayTasks(d).filter(([k]) => isChecked(d.date, k)).length, 0);
    const pct = totalTasks ? Math.round(doneTasks / totalTasks * 100) : 0;
    const weeks = [];
    for (let i = 0; i < rest.length; i += 7) weeks.push(rest.slice(i, i + 7));

    c.innerHTML = `<section class="gga9 gga11">
      <header class="gga9-head"><h3>📅 Estudar — seu plano dia a dia</h3>
      <p>Foco Pernambuco 2027 + OAB. Matéria por peso no edital, revisão espaçada (1/7/30 dias), simulado no domingo e reta final automática.</p></header>
      <div class="gga11-hero">
        <div><small>${esc(target.orgao)} • ${esc(target.cargo)} • Banca: ${esc(target.banca)}</small>
        <h4>${left === null ? 'Data a definir (previsão)' : left > 0 ? `Faltam ${left} dias para a prova` : left === 0 ? 'É hoje. Boa prova! 🍀' : 'Prova já passou — escolha o próximo objetivo'}</h4>
        <p>${cfg.examDate ? 'Prova em ' + parseDate(cfg.examDate).toLocaleDateString('pt-BR') : 'Sem data oficial ainda'} • ${String(cfg.hours).replace('.', ',')}h/dia • ${cfg.daysPerWeek}x/semana • ${esc(LEVELS[cfg.level].label)}</p></div>
        <div class="gga11-progress" role="img" aria-label="Progresso de 14 dias: ${pct}%"><b>${pct}%</b><small>das tarefas<br>dos próximos 14 dias</small>
        <div class="gga11-bar"><i style="width:${pct}%"></i></div></div>
      </div>
      ${formHtml(target, cfg)}
      <h4 class="gga11-h">Sua semana</h4>
      <div class="gga11-week">${next7.map(d => dayCardHtml(d, d.date === todayIso)).join('')}</div>
      <div class="gga9-actions">
        <button type="button" class="gga9-btn" id="gga11Sim">Simulado misto agora (30 questões)</button>
        <button type="button" class="gga9-btn" id="gga11Reset">Limpar marcações</button>
      </div>
      ${weeks.length ? `<details class="gga11-all"><summary>Ver o plano completo até a prova (${sched.days.length} dias)</summary>
        ${weeks.map((w, i) => `<h5 class="gga11-h">Semana ${i + 2} — ${esc(fmt(parseDate(w[0].date)))} a ${esc(fmt(parseDate(w[w.length - 1].date)))}</h5>
          <div class="gga11-week">${w.map(d => dayCardHtml(d, false)).join('')}</div>`).join('')}
      </details>` : ''}
      <p class="gga11-hint">Matérias e pesos: ${target.materias.map(([m, w]) => `${esc(m)} (${w})`).join(' • ')}.
      ${target.status ? 'Situação: ' + esc(target.status) + '.' : ''} Datas sem edital são <b>previsão</b>; confira sempre a banca/órgão.</p>
    </section>`;
    bind(target, cfg, todayDay);
  }

  function startQuiz(subjects, banca, count, label, simulado) {
    const queue = pickQuestions(subjects, banca, count);
    if (!queue.length) { alert('Ainda não há questões no banco para esse filtro. Tente a aba Questões.'); return; }
    quiz = { queue, index: 0, picked: null, hits: 0, answers: [], label, simulado: !!simulado };
    render();
    $('gga3Content')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function quizHtml() {
    const q = quiz.queue[quiz.index], letters = ['A','B','C','D','E'];
    if (!q) {
      const by = {};
      quiz.queue.forEach((item, i) => { by[item.subject] ??= [0, 0]; by[item.subject][1]++; if (quiz.answers[i] === item.answer) by[item.subject][0]++; });
      return `<section class="gga9 gga11"><article class="gga9-card">
        <h4>${esc(quiz.label)} — concluído: ${quiz.hits}/${quiz.queue.length} acertos</h4>
        ${Object.entries(by).map(([s, [h, t]]) => `<p>${esc(s)}: <b>${h}/${t}</b>${h / t < .6 ? ' — reforçar no plano' : ' ✅'}</p>`).join('')}
        <p class="gga11-hint">A tarefa de questões de hoje foi marcada no seu plano. Errou alguma? Ela volta na revisão de amanhã (1 dia), em 7 e em 30 dias.</p>
        <button type="button" class="gga11-now" id="gga11Back">Voltar ao meu plano</button></article></section>`;
    }
    return `<section class="gga9 gga11"><article class="gga9-question">
      <small>${esc(quiz.label)} • questão ${quiz.index + 1} de ${quiz.queue.length} • ${esc(q.subject)} • ${esc(q.topic)} • ${esc(q.banca)}${q.ano ? ' • ' + q.ano : ''}</small>
      <div class="gga11-bar"><i style="width:${Math.round(quiz.index / quiz.queue.length * 100)}%"></i></div>
      <h4>${esc(q.question)}</h4>
      <div class="gga9-options">${q.options.map((o, i) => {
        let cls = ''; if (quiz.picked !== null) cls = i === q.answer ? ' right' : (i === quiz.picked ? ' wrong' : '');
        return `<button type="button" class="gga9-option${cls}" data-gga11-opt="${i}" ${quiz.picked !== null ? 'disabled' : ''}><b>${letters[i]}</b> ${esc(o)}</button>`;
      }).join('')}</div>
      ${quiz.picked !== null ? `<div class="gga9-explain"><b>${quiz.picked === q.answer ? '✅ Correto!' : '❌ Gabarito: ' + letters[q.answer] + '.'}</b>
        <p>${esc(q.explanation || 'Compare com o fundamento da alternativa correta e anote no caderno de erros.')}</p>
        ${q.sourceUrl ? `<a href="${esc(q.sourceUrl)}" target="_blank" rel="noopener">Fonte oficial</a>` : ''}</div>
      <button type="button" class="gga11-now" id="gga11Next">${quiz.index + 1 >= quiz.queue.length ? 'Ver resultado' : 'Próxima questão'}</button>` : ''}
      <p><button type="button" class="gga9-btn" id="gga11Back">Voltar ao meu plano</button></p>
    </article></section>`;
  }

  function bindQuiz() {
    document.querySelectorAll('[data-gga11-opt]').forEach(b => b.addEventListener('click', () => {
      quiz.picked = Number(b.dataset.gga11Opt);
      quiz.answers[quiz.index] = quiz.picked;
      if (quiz.picked === quiz.queue[quiz.index].answer) quiz.hits++;
      window.GameGuessAcademyProgressV14?.record(quiz.queue[quiz.index], quiz.picked, quiz.simulado ? 'simulado-estudar' : 'estudar');
      render();
    }));
    $('gga11Next')?.addEventListener('click', () => {
      quiz.index++; quiz.picked = null;
      if (quiz.index >= quiz.queue.length) { // concluiu: marca a tarefa do dia
        store.checks = store.checks || {};
        store.checks[taskId(iso(today()), quiz.simulado ? 'simulado' : 'questoes')] = true;
        save(store);
      }
      render();
    });
    $('gga11Back')?.addEventListener('click', () => { quiz = null; render(); });
  }

  function bind(target, cfg, todayDay) {
    $('gga11Target')?.addEventListener('change', e => {
      const t = targets().find(x => x.id === e.target.value) || target;
      store.config = { ...cfg, targetId: t.id, examDate: t.prova || '',
        hours: suggestedHours(t, t.prova || '', cfg.level, cfg.daysPerWeek) };
      save(store); render();
    });
    const refreshHint = () => { // recalcula sugestão ao mexer em nível/data/dias, sem salvar ainda
      const t = targets().find(x => x.id === $('gga11Target').value) || target;
      store.config = { targetId: t.id, examDate: $('gga11Date').value, level: $('gga11Level').value,
        hours: Number($('gga11Hours').value) || cfg.hours, daysPerWeek: Number($('gga11Days').value) || 6 };
      save(store); render();
    };
    ['gga11Date', 'gga11Level', 'gga11Days'].forEach(id => $(id)?.addEventListener('change', refreshHint));
    $('gga11Save')?.addEventListener('click', () => {
      store.config = { targetId: $('gga11Target').value, examDate: $('gga11Date').value,
        level: $('gga11Level').value, hours: Number($('gga11Hours').value) || 2,
        daysPerWeek: Number($('gga11Days').value) || 6 };
      save(store);
      // mantém a aba Plano antiga em sincronia, sem quebrar quem já usa
      try { localStorage.setItem('ggAcademyPlanV10', JSON.stringify({
        type: target.id === 'oab1' ? 'OAB' : 'Concurso', name: `${target.orgao} — ${target.cargo}`,
        banca: target.banca, area: target.planArea || (target.id === 'oab1' ? 'OAB' : 'Base geral'),
        level: target.nivel || 'Médio', examDate: store.config.examDate, hours: store.config.hours })); } catch {}
      render();
    });
    document.querySelectorAll('[data-gga11-check]').forEach(cb => cb.addEventListener('change', () => {
      const [date, kind] = cb.dataset.gga11Check.split('|');
      store.checks = store.checks || {};
      store.checks[taskId(date, kind)] = cb.checked;
      save(store); render();
    }));
    $('gga11Now')?.addEventListener('click', () => {
      if (todayDay.simulado && !todayDay.main) {
        startQuiz(target.materias.map(([m]) => m), target.banca, Math.min(30, todayDay.questions || 30),
          `Simulado ${target.orgao}`, true);
      } else {
        startQuiz([todayDay.main, todayDay.second].filter(Boolean), target.banca,
          Math.min(20, todayDay.questions || 15), `Estudar agora — ${todayDay.main} (${target.banca})`, false);
      }
    });
    if (!window.__gga12TrainBound) { window.__gga12TrainBound = true;
      document.addEventListener('gg-train-subject', e => {
        const t = currentTarget();
        startQuiz([e.detail.subject], t.banca, 15, `Questões — ${e.detail.subject}`, false);
      }); }
    $('gga11Sim')?.addEventListener('click', () =>
      startQuiz(target.materias.map(([m]) => m), target.banca, 30, `Simulado misto ${target.orgao}`, true));
    $('gga11Reset')?.addEventListener('click', () => { store.checks = {}; save(store); render(); });
  }

  function openWithTarget(id) {
    const t = targets().find(x => x.id === id);
    if (t) {
      const cfg = currentCfg(t);
      store.config = { ...cfg, targetId: t.id, examDate: t.prova || cfg.examDate };
      save(store);
    }
    document.querySelector('[data-gga11-tab]')?.click();
  }

  function mount() {
    const nav = document.querySelector('#academyScreen #gga6Nav');
    if (!nav || document.querySelector('[data-gga11-tab]')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.gga11Tab = 'study'; b.innerHTML = '<span>📅</span>Estudar';
    b.addEventListener('click', () => {
      document.querySelectorAll('#academyScreen .gga3-tabs button, [data-gga6-tab], [data-gga9-tab], [data-gga10-tab], [data-pe27-tab]')
        .forEach(x => x.classList.toggle('active', x === b));
      quiz = null; render();
    });
    const questionsBtn = nav.querySelector('[data-gga9-tab]');
    if (questionsBtn) nav.insertBefore(b, questionsBtn); else nav.appendChild(b);
  }
  new MutationObserver(mount).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', mount);
  window.GameGuessAcademyStudyV11 = { render, buildSchedule, suggestedHours, subjectQueue, openWithTarget, targets };
})();
