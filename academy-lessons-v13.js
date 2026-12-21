(() => {
  'use strict';
  // Academia V13 — Sistema de aulas: biblioteca navegável (📚 Aulas), progresso,
  // revisão espaçada (1/7/30 dias), quiz rápido ao fim da aula e Aula do dia
  // seguindo a trilha. Camada ADITIVA sobre a V12: não altera arquivos existentes.
  // Carregar DEPOIS de academy-lessons-v12.js, academy-study-v11.js e
  // academy-questions-v9.js (ver README-integracao.md).
  //
  // Como integra sem quebrar o existente:
  //  - injeta o botão 📚 Aulas em #gga6Nav (mesmo padrão V9/V11) e renderiza
  //    em #gga3Content;
  //  - intercepta (capture) os cliques em [data-gga12-lesson] — inclusive o
  //    botão "📖 Aula do dia" do plano Estudar (V11), cujo valor é o NOME DA
  //    MATÉRIA — e abre o leitor V13. Se o valor for uma matéria, abre a
  //    PRÓXIMA aula não concluída da trilha daquela matéria (não mais a aula
  //    "por data" da V12). Se for um id de aula, abre aquela aula;
  //  - envolve GameGuessAcademyLessonsV12.open para o leitor V13, mantendo o
  //    original acessível em GameGuessAcademyLessonsV13.openOriginalV12;
  //  - o quiz usa o pool real de GameGuessAcademyQuestionsV9.pool() e o botão
  //    "Treinar questões" continua disparando o evento 'gg-train-subject'
  //    que o plano Estudar (V11) já escuta.
  // Se a V12 não estiver carregada, a V13 não faz nada (sem erro no console
  // além de um aviso) e o site segue como antes.

  const KEY = 'ggAcademyLessonsV13';
  const REVIEW_DAYS = [1, 7, 30];
  const DAY = 864e5;
  const $ = id => document.getElementById(id);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

  // Mesmos apelidos de matéria da V12 (plano x nome da aula), + alguns do pool.
  const ALIAS = {
    'direito processual penal': 'processo penal',
    'legislacao do sus': 'saude publica e sus',
    'legislacao estadual': 'legislacao',
    'legislacao institucional': 'legislacao',
    'contabilidade': 'contabilidade geral e publica',
    'etica profissional': 'etica profissional e estatuto da oab',
    'direito do trabalho': 'direito do trabalho e processo do trabalho',
    'direito tributario': 'direito tributario e empresarial'
  };
  function subjectEq(a, b) {
    const x = norm(a), y = norm(b);
    if (!x || !y) return false;
    return x === y || ALIAS[x] === y || ALIAS[y] === x || x.includes(y) || y.includes(x);
  }

  // ---------- dados das aulas (V12) ----------
  const V12 = () => window.GameGuessAcademyLessonsV12 || null;
  function allLessons() { try { return V12()?.all() || []; } catch { return []; } }

  // Trilha: aulas agrupadas por matéria, na ordem em que a V12 as entrega
  // (aulas novas PE 2027 primeiro, depois o acervo V5–V8), numeradas 1..N.
  // A ordem é estável entre sessões enquanto o acervo não mudar; o progresso
  // é guardado por id da aula, então reordenar o acervo não apaga progresso.
  function trails(lessons) {
    const map = new Map();
    (lessons || allLessons()).forEach(l => {
      if (!l || !l.id) return;
      const subject = l.subject || 'Geral';
      if (!map.has(subject)) map.set(subject, []);
      map.get(subject).push(l);
    });
    map.forEach(list => list.forEach((l, i) => { l.__gga13Pos = i + 1; l.__gga13Total = list.length; }));
    return map;
  }
  function trailFor(subject, lessons) {
    const map = trails(lessons);
    // 1ª passada: nome exato (senão "Legislação Estadual" cairia na trilha de
    // "Legislação" pelo apelido). 2ª passada: apelido/substring do plano.
    for (const [name, list] of map) if (norm(name) === norm(subject)) return { subject: name, list };
    for (const [name, list] of map) if (subjectEq(name, subject)) return { subject: name, list };
    return { subject: subject || '', list: [] };
  }

  // Tempo de leitura: usa lesson.minutes quando existe; senão estima pelas
  // palavras do conteúdo (~180 palavras/min de leitura de estudo).
  function sectionText(s) { return typeof s === 'string' ? s : [s?.title, s?.body].filter(Boolean).join(' '); }
  function estimateMinutes(lesson) {
    if (Number(lesson?.minutes) > 0) return Math.round(Number(lesson.minutes));
    const words = [lesson?.goal, ...(lesson?.sections || []).map(sectionText), lesson?.example, lesson?.trap,
      ...(lesson?.summary || [])].join(' ').split(/\s+/).filter(Boolean).length;
    return Math.max(3, Math.round(words / 180));
  }

  // ---------- progresso (localStorage) ----------
  // { v:1, lastLessonId, lessons:{ [id]: { status:'reading'|'done',
  //   openedAt, updatedAt, completedAt, reviewStage:0..3, lastReviewAt,
  //   quiz:{hits,total,at}, seenQuestions:[ids] } } }
  // Sem registro = não lida. reviewStage = quantas revisões (1/7/30) já feitas.
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY) || '{}'); return s && typeof s === 'object' ? s : {}; }
    catch { return {}; }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch {} }
  let store = load();
  store.lessons = store.lessons && typeof store.lessons === 'object' ? store.lessons : {};

  function record(id) { return store.lessons[id] || null; }
  function statusOf(id) { const r = record(id); return r?.status === 'done' ? 'done' : r ? 'reading' : 'unread'; }
  const STATUS_LABEL = { unread: 'Não lida', reading: 'Lendo', done: 'Concluída' };

  function touch(id, patch) {
    const now = new Date().toISOString();
    store.lessons[id] = { ...(store.lessons[id] || {}), ...patch, updatedAt: now };
    store.lastLessonId = id;
    save();
    return store.lessons[id];
  }
  function markReading(id) {
    const r = record(id);
    if (r?.status === 'done') { touch(id, {}); return; } // reler não "desconclui"
    touch(id, { status: 'reading', openedAt: r?.openedAt || new Date().toISOString() });
  }
  function markDone(id) {
    const r = record(id);
    if (r?.status === 'done') return r;
    return touch(id, { status: 'done', completedAt: new Date().toISOString(), reviewStage: 0 });
  }
  function markUndone(id) { // desfazer conclusão (engano) limpa a agenda de revisão
    return touch(id, { status: 'reading', completedAt: null, reviewStage: 0, lastReviewAt: null });
  }

  // ---------- revisão espaçada 1/7/30 ----------
  // Vencimento da próxima revisão = conclusão + REVIEW_DAYS[reviewStage].
  // Revisão atrasada continua na lista (não some); ao marcar revisada, a
  // próxima conta a partir da CONCLUSÃO (não da revisão), como no plano V11.
  function nextReviewDue(rec) {
    if (!rec || rec.status !== 'done' || !rec.completedAt) return null;
    const stage = Number(rec.reviewStage) || 0;
    if (stage >= REVIEW_DAYS.length) return null; // graduada
    return new Date(new Date(rec.completedAt).getTime() + REVIEW_DAYS[stage] * DAY);
  }
  function dueReviews(now, lessons) {
    const ref = now ? new Date(now) : new Date();
    const byId = new Map((lessons || allLessons()).map(l => [l.id, l]));
    return Object.entries(store.lessons)
      .map(([id, rec]) => ({ lesson: byId.get(id), rec, due: nextReviewDue(rec) }))
      .filter(x => x.lesson && x.due && x.due <= ref)
      .sort((a, b) => a.due - b.due);
  }
  function markReviewed(id) {
    const r = record(id); if (!r || r.status !== 'done') return r;
    return touch(id, { reviewStage: Math.min(REVIEW_DAYS.length, (Number(r.reviewStage) || 0) + 1),
      lastReviewAt: new Date().toISOString() });
  }

  // ---------- próxima aula / Aula do dia ----------
  function nextInTrail(list) { return list.find(l => statusOf(l.id) !== 'done') || null; }
  function nextLessonForSubject(subject) {
    const { list } = trailFor(subject);
    return nextInTrail(list);
  }
  // Aula do dia (plano Estudar): próxima não concluída da trilha da matéria.
  // Trilha toda concluída -> revisão vencida mais antiga da matéria, senão a
  // primeira aula (releitura). Sem aula da matéria -> null (quem chamou decide).
  function lessonOfDay(subject) {
    const { list } = trailFor(subject);
    if (!list.length) return null;
    const next = nextInTrail(list);
    if (next) return next;
    const due = dueReviews().find(x => list.some(l => l.id === x.lesson.id));
    return due ? due.lesson : list[0];
  }
  function continueLesson() {
    const all = allLessons();
    const last = all.find(l => l.id === store.lastLessonId);
    if (last && statusOf(last.id) === 'reading') return last;
    const reading = all.filter(l => statusOf(l.id) === 'reading')
      .sort((a, b) => String(record(b.id)?.updatedAt || '').localeCompare(String(record(a.id)?.updatedAt || '')));
    return reading[0] || null;
  }
  function subjectProgress(list) {
    const done = list.filter(l => statusOf(l.id) === 'done').length;
    return { done, total: list.length, pct: list.length ? Math.round(done / list.length * 100) : 0 };
  }

  // ---------- concursos/cargos (filtro por cargo) ----------
  function targets() {
    const fromStudy = window.GameGuessAcademyStudyV11?.targets?.();
    if (Array.isArray(fromStudy) && fromStudy.length) return fromStudy;
    const pe = window.GameGuessAcademyPE2027?.CONCURSOS;
    return Array.isArray(pe) ? pe : [];
  }
  function lessonMatchesTarget(lesson, target) {
    return (target?.materias || []).some(([name]) => subjectEq(name, lesson.subject));
  }

  // ---------- quiz rápido (pool real de questões) ----------
  function questionPool() { try { return window.GameGuessAcademyQuestionsV9?.pool() || []; } catch { return []; } }
  const STOP = new Set(['para', 'como', 'sobre', 'entre', 'pela', 'pelo', 'das', 'dos', 'uma', 'que', 'com', 'sem', 'direito', 'geral']);
  function keywords(text) {
    return [...new Set(norm(text).split(/[^a-z0-9]+/).filter(w => w.length > 3 && !STOP.has(w)))];
  }
  // Pontua questões do pool para a aula: matéria de treino (trainSubject) ou
  // matéria da aula valem mais; assunto/título parecidos desempatam. Questões
  // já vistas no quiz desta aula vão para o fim da fila (rodízio entre visitas).
  function pickQuiz(lesson, pool, count) {
    const n = count || 5;
    const wanted = [lesson.trainSubject, lesson.subject].filter(Boolean);
    const keys = keywords(`${lesson.topic || ''} ${lesson.title || ''}`);
    const seen = new Set(record(lesson.id)?.seenQuestions || []);
    const scored = (pool || questionPool())
      .filter(q => q && q.question && Array.isArray(q.options) && q.options.length >= 2)
      .map(q => {
        let score = 0;
        if (wanted.some(w => norm(q.subject) === norm(w))) score += 50;
        else if (wanted.some(w => subjectEq(q.subject, w))) score += 30;
        const hay = norm(`${q.topic || ''} ${q.question || ''}`);
        keys.forEach(k => { if (hay.includes(k)) score += 4; });
        if (Number(q.ano) >= 2023) score += 2; // recentes primeiro, como no selo 🔥
        if (seen.has(q.id)) score -= 25;
        return { q, score };
      })
      .filter(x => x.score > 0)
      .sort((a, b) => b.score - a.score);
    // Embaralha só dentro da faixa boa (topo), para variar sem perder relevância.
    const top = scored.slice(0, Math.max(n * 4, 20)).map(x => x.q);
    for (let i = top.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [top[i], top[j]] = [top[j], top[i]]; }
    const picked = top.slice(0, n);
    if (picked.length < n) { // matéria sem questões suficientes: completa com o restante pontuado
      for (const { q } of scored) { if (picked.length >= n) break; if (!picked.includes(q)) picked.push(q); }
    }
    return picked;
  }

  // ---------- biblioteca 📚 Aulas ----------
  const filters = { search: '', subject: '', targetId: '', status: '' };
  function filteredLessons() {
    const term = norm(filters.search);
    const target = targets().find(t => t.id === filters.targetId);
    const dueIds = new Set(dueReviews().map(x => x.lesson.id));
    return allLessons().filter(l => {
      if (filters.subject && l.subject !== filters.subject) return false;
      if (target && !lessonMatchesTarget(l, target)) return false;
      if (filters.status === 'due' && !dueIds.has(l.id)) return false;
      if (filters.status && filters.status !== 'due' && statusOf(l.id) !== filters.status) return false;
      if (term && !norm(`${l.title} ${l.topic || ''} ${l.subject} ${l.goal || ''}`).includes(term)) return false;
      return true;
    });
  }

  function barHtml(pct) { return `<div class="gga13-bar" role="img" aria-label="${pct}% concluído"><i style="width:${pct}%"></i></div>`; }
  function lessonRowHtml(l) {
    const st = statusOf(l.id), rec = record(l.id), due = nextReviewDue(rec);
    const dueNow = due && due <= new Date();
    return `<button type="button" class="gga13-row" data-gga13-open="${esc(l.id)}">
      <span class="gga13-num" aria-hidden="true">${st === 'done' ? '✓' : l.__gga13Pos}</span>
      <span class="gga13-row-main">
        <b>Aula ${l.__gga13Pos} — ${esc(l.title)}</b>
        <small>${esc(l.topic || l.subject)} • ~${estimateMinutes(l)} min de leitura${l.level ? ' • ' + esc(l.level) : ''}</small>
        <small class="gga13-status st-${st}">${STATUS_LABEL[st]}${rec?.quiz ? ` • quiz ${rec.quiz.hits}/${rec.quiz.total}` : ''}${dueNow ? ' • 🔁 revisar hoje' : due ? ' • revisão em ' + due.toLocaleDateString('pt-BR') : ''}</small>
      </span><span class="gga13-chev" aria-hidden="true">›</span></button>`;
  }

  function render() {
    const c = $('gga3Content'); if (!c) return;
    const all = allLessons();
    const map = trails(all);
    const list = filteredLessons();
    const cont = continueLesson();
    const due = dueReviews();
    const overall = subjectProgress(all);
    const subjects = [...map.keys()].sort((a, b) => a.localeCompare(b, 'pt-BR'));
    const shown = new Map();
    list.forEach(l => { if (!shown.has(l.subject)) shown.set(l.subject, []); shown.get(l.subject).push(l); });

    c.innerHTML = `<section class="gga9 gga13">
      <header class="gga9-head"><h3>📚 Aulas</h3>
      <p>${all.length} aulas em ${map.size} matérias, em trilhas ordenadas (Aula 1, 2, 3…). Abra, conclua e revise em 1, 7 e 30 dias.</p></header>
      <div class="gga13-overall"><b>${overall.done}/${overall.total} concluídas (${overall.pct}%)</b>${barHtml(overall.pct)}</div>
      ${cont ? `<button type="button" class="gga13-continue" data-gga13-open="${esc(cont.id)}">▶ Continuar de onde parou — ${esc(cont.subject)} • Aula ${cont.__gga13Pos}: ${esc(cont.title)}</button>` : ''}
      ${due.length ? `<div class="gga13-due"><h4>🔁 Revisar hoje (${due.length})</h4>
        ${due.map(({ lesson: l, rec }) => `<button type="button" class="gga13-row" data-gga13-open="${esc(l.id)}" data-gga13-review="1">
          <span class="gga13-num" aria-hidden="true">🔁</span>
          <span class="gga13-row-main"><b>${esc(l.title)}</b>
          <small>${esc(l.subject)} • revisão de ${REVIEW_DAYS[Number(rec.reviewStage) || 0]} dia(s) • ~${estimateMinutes(l)} min</small></span>
          <span class="gga13-chev" aria-hidden="true">›</span></button>`).join('')}</div>` : ''}
      <div class="gga13-filters">
        <label class="gga9-field gga13-search"><span>Buscar aula</span>
          <input id="gga13Search" type="search" value="${esc(filters.search)}" placeholder="Ex.: crase, licitação, SUS"></label>
        <label class="gga9-field"><span>Matéria</span><select id="gga13Subject">
          <option value="">Todas</option>${subjects.map(s => `<option value="${esc(s)}"${s === filters.subject ? ' selected' : ''}>${esc(s)} (${map.get(s).length})</option>`).join('')}</select></label>
        <label class="gga9-field"><span>Concurso / cargo</span><select id="gga13Target">
          <option value="">Todos</option>${targets().map(t => `<option value="${esc(t.id)}"${t.id === filters.targetId ? ' selected' : ''}>${esc(t.orgao)} — ${esc(t.cargo)}</option>`).join('')}</select></label>
        <label class="gga9-field"><span>Progresso</span><select id="gga13Status">
          ${[['', 'Todas'], ['unread', 'Não lidas'], ['reading', 'Lendo'], ['done', 'Concluídas'], ['due', 'Revisar hoje']]
            .map(([v, label]) => `<option value="${v}"${v === filters.status ? ' selected' : ''}>${label}</option>`).join('')}</select></label>
      </div>
      <p class="gga13-count">${list.length} aula(s) com os filtros atuais.</p>
      ${list.length ? [...shown.entries()].map(([subject, items]) => {
        const p = subjectProgress(map.get(subject));
        return `<div class="gga13-subject">
          <header><h4>${esc(subject)}</h4><small>${p.done}/${p.total} concluídas • ${p.pct}%</small>${barHtml(p.pct)}</header>
          <div class="gga13-rows">${items.map(lessonRowHtml).join('')}</div></div>`;
      }).join('') : '<p class="gga9-empty">Nenhuma aula com esses filtros. Limpe a busca ou escolha outra matéria/cargo.</p>'}
    </section>`;
    bindLibrary();
  }

  function bindLibrary() {
    $('gga13Search')?.addEventListener('input', e => {
      filters.search = e.target.value; render();
      const s = $('gga13Search'); if (s) { s.focus(); s.setSelectionRange(s.value.length, s.value.length); }
    });
    $('gga13Subject')?.addEventListener('change', e => { filters.subject = e.target.value; render(); });
    $('gga13Target')?.addEventListener('change', e => { filters.targetId = e.target.value; render(); });
    $('gga13Status')?.addEventListener('change', e => { filters.status = e.target.value; render(); });
  }

  // ---------- leitor de aula + quiz ----------
  let quiz = null; // { lesson, queue, index, picked, hits }
  function sourcesHtml(lesson) {
    const items = (lesson.sources || []).map(s => Array.isArray(s) ? { label: s[0], url: s[1] } : s)
      .filter(s => s && s.url)
      .map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label || s.url)}</a></li>`).join('');
    return items ? `<h4>Fontes oficiais</h4><ul>${items}</ul>` : '';
  }
  function sectionsHtml(lesson) {
    return (lesson.sections || []).map(s => typeof s === 'string'
      ? `<p>${esc(s)}</p>`
      : `${s.title ? `<h4>${esc(s.title)}</h4>` : ''}<p>${esc(s.body || '')}</p>`).join('');
  }
  function quizHtml() {
    if (!quiz) return `<div class="gga13-quiz"><h4>⚡ Quiz rápido da aula</h4>
      <p>5 questões reais do banco, do mesmo assunto/matéria, com gabarito comentado.</p>
      <button type="button" class="gga13-btn primary" id="gga13QuizStart">Começar o quiz (5 questões)</button></div>`;
    const q = quiz.queue[quiz.index], letters = ['A', 'B', 'C', 'D', 'E'];
    if (!q) return `<div class="gga13-quiz"><h4>⚡ Quiz concluído: ${quiz.hits}/${quiz.queue.length} acertos</h4>
      <p>${quiz.hits >= 4 ? 'Mandou bem! Marque a aula como concluída para ela entrar na revisão espaçada (1/7/30 dias).'
        : 'Vale reler o resumo e a pegadinha acima e tentar o quiz de novo — as questões rodam a cada tentativa.'}</p>
      <button type="button" class="gga13-btn" id="gga13QuizStart">Refazer com outras questões</button></div>`;
    return `<div class="gga13-quiz"><h4>⚡ Quiz rápido — questão ${quiz.index + 1} de ${quiz.queue.length}</h4>
      <small>${esc(q.subject)} • ${esc(q.topic)} • ${esc(q.banca)}${q.ano ? ' • ' + esc(q.ano) : ''}${Number(q.ano) >= 2023 ? ' • 🔥 recente' : ''}</small>
      <p class="gga13-q">${esc(q.question)}</p>
      <div class="gga13-options">${q.options.map((o, i) => {
        let cls = ''; if (quiz.picked !== null) cls = i === q.answer ? ' right' : (i === quiz.picked ? ' wrong' : '');
        return `<button type="button" class="gga13-option${cls}" data-gga13-opt="${i}" ${quiz.picked !== null ? 'disabled' : ''}><b>${letters[i]}</b> ${esc(o)}</button>`;
      }).join('')}</div>
      ${quiz.picked !== null ? `<div class="gga9-explain"><b>${quiz.picked === q.answer ? '✅ Correto!' : '❌ Gabarito: ' + letters[q.answer] + '.'}</b>
        <p>${esc(q.explanation || 'Compare com o fundamento da alternativa correta e anote no caderno de erros.')}</p>
        ${q.sourceUrl ? `<a href="${esc(q.sourceUrl)}" target="_blank" rel="noopener">Fonte oficial</a>` : ''}</div>
      <button type="button" class="gga13-btn primary" id="gga13QuizNext">${quiz.index + 1 >= quiz.queue.length ? 'Ver resultado do quiz' : 'Próxima questão'}</button>` : ''}
    </div>`;
  }

  function open(lesson, opts) {
    if (!lesson) return false;
    trails(); // garante __gga13Pos/__gga13Total
    const review = !!(opts && opts.review);
    markReading(lesson.id);
    quiz = null;
    $('gga12Overlay')?.remove(); $('gga13Overlay')?.remove();
    const st = statusOf(lesson.id), rec = record(lesson.id), due = nextReviewDue(rec);
    const { list } = trailFor(lesson.subject);
    const pos = list.findIndex(l => l.id === lesson.id);
    const next = pos >= 0 ? (list[pos + 1] || null) : null;
    const sum = (lesson.summary || []).map(s => `<li>${esc(s)}</li>`).join('');
    const el = document.createElement('div');
    el.id = 'gga13Overlay';
    el.innerHTML = `<div class="gga12-box gga13-box" role="dialog" aria-modal="true" aria-label="Aula">
      <button type="button" class="gga12-close gga13-close" id="gga13Close">✕ Fechar</button>
      <small>📚 ${esc(lesson.subject)} • Aula ${lesson.__gga13Pos || ''} de ${lesson.__gga13Total || list.length} • ${esc(lesson.topic || '')} • ~${estimateMinutes(lesson)} min</small>
      <h3>${esc(lesson.title)}</h3>
      <p class="gga13-status st-${st}">${STATUS_LABEL[st]}${review ? ' • 🔁 revisão espaçada' : ''}${due && st === 'done' ? ' • próxima revisão em ' + due.toLocaleDateString('pt-BR') : ''}</p>
      ${lesson.goal ? `<p class="gga12-goal">🎯 ${esc(lesson.goal)}</p>` : ''}
      ${sectionsHtml(lesson)}
      ${lesson.example ? `<div class="gga12-ex"><b>Exemplo:</b> ${esc(lesson.example)}</div>` : ''}
      ${lesson.trap ? `<div class="gga12-trap"><b>⚠️ Pegadinha de prova:</b> ${esc(lesson.trap)}</div>` : ''}
      ${sum ? `<h4>Resumo pra revisar</h4><ul>${sum}</ul>` : ''}
      ${sourcesHtml(lesson)}
      <div id="gga13Quiz">${quizHtml()}</div>
      <div class="gga13-actions">
        ${st === 'done'
          ? `<button type="button" class="gga13-btn" id="gga13Undone">↩ Desmarcar conclusão</button>`
          : `<button type="button" class="gga13-btn primary" id="gga13Done">✓ Marcar aula como concluída</button>`}
        ${review && st === 'done' ? '<button type="button" class="gga13-btn primary" id="gga13Reviewed">🔁 Marcar revisão como feita</button>' : ''}
        ${next ? `<button type="button" class="gga13-btn" id="gga13NextLesson">Próxima aula da trilha: Aula ${next.__gga13Pos} ›</button>` : ''}
        <button type="button" class="gga12-train gga13-train" id="gga13Train">▶ Treinar questões de ${esc(lesson.trainSubject || lesson.subject)}</button>
      </div>
    </div>`;
    document.body.appendChild(el);
    el.scrollTop = 0;
    const close = () => { el.remove(); document.removeEventListener('keydown', onKey); if ($('gga13Search') || document.querySelector('.gga13')) render(); };
    const onKey = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    el.addEventListener('click', e => { if (e.target === el) close(); });
    $('gga13Close').addEventListener('click', close);
    $('gga13Close').focus?.();
    $('gga13Done')?.addEventListener('click', () => { markDone(lesson.id); open(lesson, opts); });
    $('gga13Undone')?.addEventListener('click', () => { markUndone(lesson.id); open(lesson, opts); });
    $('gga13Reviewed')?.addEventListener('click', () => { markReviewed(lesson.id); close(); });
    $('gga13NextLesson')?.addEventListener('click', () => open(next));
    $('gga13Train').addEventListener('click', () => {
      close();
      document.dispatchEvent(new CustomEvent('gg-train-subject', { detail: { subject: lesson.trainSubject || lesson.subject } }));
    });
    bindQuiz(lesson);
    return true;
  }
  function bindQuiz(lesson) {
    $('gga13QuizStart')?.addEventListener('click', () => {
      const queue = pickQuiz(lesson, null, 5);
      if (!queue.length) { $('gga13Quiz').innerHTML = '<div class="gga13-quiz"><h4>⚡ Quiz rápido</h4><p>Ainda não há questões no banco para esta matéria. Use “Treinar questões” abaixo ou a aba Questões.</p></div>'; return; }
      quiz = { lesson, queue, index: 0, picked: null, hits: 0 };
      $('gga13Quiz').innerHTML = quizHtml(); bindQuiz(lesson);
    });
    document.querySelectorAll('[data-gga13-opt]').forEach(b => b.addEventListener('click', () => {
      quiz.picked = Number(b.dataset.gga13Opt);
      if (quiz.picked === quiz.queue[quiz.index].answer) quiz.hits++;
      window.GameGuessAcademyProgressV14?.record(quiz.queue[quiz.index], quiz.picked, 'quiz-aula');
      $('gga13Quiz').innerHTML = quizHtml(); bindQuiz(lesson);
    }));
    $('gga13QuizNext')?.addEventListener('click', () => {
      quiz.index++; quiz.picked = null;
      if (quiz.index >= quiz.queue.length) { // salva resultado + rodízio de questões vistas
        const seen = [...new Set([...(record(lesson.id)?.seenQuestions || []), ...quiz.queue.map(q => q.id)])].slice(-60);
        touch(lesson.id, { quiz: { hits: quiz.hits, total: quiz.queue.length, at: new Date().toISOString() }, seenQuestions: seen });
      }
      $('gga13Quiz').innerHTML = quizHtml(); bindQuiz(lesson);
    });
  }

  // ---------- integração com V11/V12 ----------
  // Clique em [data-gga12-lesson]: valor = id da aula OU nome da matéria
  // (Aula do dia do plano). Capture + stopPropagation impede o leitor V12.
  document.addEventListener('click', e => {
    const own = e.target.closest?.('[data-gga13-open]');
    if (own) {
      const lesson = allLessons().find(l => l.id === own.dataset.gga13Open);
      if (lesson) { e.preventDefault(); open(lesson, { review: own.dataset.gga13Review === '1' }); }
      return;
    }
    const b = e.target.closest?.('[data-gga12-lesson]');
    if (!b || !V12()) return;
    const value = b.dataset.gga12Lesson;
    const lesson = allLessons().find(l => l.id === value) || lessonOfDay(value);
    if (!lesson) return; // sem aula da matéria: deixa a V12 tratar como antes
    e.preventDefault(); e.stopPropagation();
    open(lesson);
  }, true);

  document.addEventListener('click', e => {
    const btn = e.target.closest?.('#academyScreen #gga6Nav button, #academyScreen .gga3-tabs button');
    if (btn && !btn.dataset.gga13Tab) document.querySelector('[data-gga13-tab]')?.classList.remove('active');
  });

  let openOriginalV12 = null;
  function wrapV12Open() {
    const v12 = V12();
    if (!v12 || v12.__gga13Wrapped) return;
    openOriginalV12 = v12.open;
    v12.open = lesson => { if (!open(lesson)) openOriginalV12?.(lesson); };
    v12.__gga13Wrapped = true;
  }

  function mount() {
    wrapV12Open();
    const nav = document.querySelector('#academyScreen #gga6Nav');
    if (!nav || document.querySelector('[data-gga13-tab]')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.gga13Tab = 'lessons'; b.innerHTML = '<span>📚</span>Aulas';
    b.addEventListener('click', () => {
      document.querySelectorAll('#academyScreen .gga3-tabs button, [data-gga6-tab], [data-gga9-tab], [data-gga10-tab], [data-gga11-tab], [data-pe27-tab]')
        .forEach(x => x.classList.toggle('active', x === b));
      render();
    });
    const questionsBtn = nav.querySelector('[data-gga9-tab]');
    if (questionsBtn) nav.insertBefore(b, questionsBtn); else nav.appendChild(b);
  }
  if (typeof MutationObserver !== 'undefined' && document.documentElement) {
    new MutationObserver(mount).observe(document.documentElement, { childList: true, subtree: true });
  }
  document.addEventListener('DOMContentLoaded', mount);
  mount();

  window.GameGuessAcademyLessonsV13 = {
    render, open, lessonOfDay, nextLessonForSubject, continueLesson,
    trails, trailFor, estimateMinutes, statusOf, markReading, markDone, markUndone,
    dueReviews, markReviewed, nextReviewDue, pickQuiz, subjectProgress,
    get openOriginalV12() { return openOriginalV12; },
    _test: { subjectEq, keywords, REVIEW_DAYS, KEY, getStore: () => store }
  };
})();
