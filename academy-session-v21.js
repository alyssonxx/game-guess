/* Academia V21 — 🎯 Sessão do dia (sessão guiada única).
   Camada aditiva, mobile-first: junta num fluxo só o que hoje está espalhado
   em abas — 1) aquecimento (flashcards V16 + revisões de aula vencidas V13),
   2) aula do dia (V13), 3) questões da matéria do plano (V11+V9) ou foco
   adaptativo (diagnóstico V18), 4) revisão dos erros da sessão,
   5) resumo com tempo, Pomodoro opcional 25/5 e marcação no plano (V11).
   Só usa APIs/dados reais já publicados (conferidos no site em 21/12/2026):
   - window.GameGuessAcademyStudyV11 { targets, buildSchedule, suggestedHours, render }
     + localStorage ggAcademyStudyV11 { config, checks, stats } (leitura;
     marcação feita clicando nos checkboxes [data-gga11-check] que a própria
     V11 renderiza, para o store em memória dela não sobrescrever a marca)
   - window.GameGuessAcademyLessonsV13 { lessonOfDay, dueReviews, open,
     markDone, markReviewed, statusOf, estimateMinutes }
   - window.GameGuessAcademyFlashcardsV16 { buildDeck, buildQueue, grade,
     intervalLabel, KEY, _test.getStore } + GameGuessAcademyLessonsV12.all()
     (a nota é gravada no store vivo da V16 via _test.getStore e persistida
     em ggAcademyFlashcardsV16, mantendo memória e disco em sincronia)
   - window.GameGuessAcademyQuestionsV9.pool()
   - window.GameGuessAcademyProgressV14 { record, dueErrors, summarize }
     + localStorage ggAcademyProgressV14 (só leitura: ids já respondidos)
   - window.GameGuessAcademyAdaptiveV18 { _test.analyze } (opcional)
   Estado próprio (retomar a sessão do dia): ggAcademySessionV21.
   Sem qualquer camada, degrada com aviso na tela e segue com o que houver. */
(() => {
  'use strict';
  const W = typeof window !== 'undefined' ? window : null;
  if (W && W.GameGuessAcademySessionV21) return;

  const KEY = 'ggAcademySessionV21';
  const STUDY_KEY = 'ggAcademyStudyV11';
  const PROGRESS_KEY = 'ggAcademyProgressV14';
  const STEPS = [
    ['warmup', '🔥 Aquecimento'], ['lesson', '📖 Aula do dia'],
    ['questions', '✍️ Questões'], ['errors', '🧯 Erros'], ['summary', '🏁 Resumo']
  ];
  const $ = id => (typeof document !== 'undefined' ? document.getElementById(id) : null);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().trim();
  const ls = () => { try { return typeof localStorage !== 'undefined' ? localStorage : null; } catch { return null; } };
  const readJSON = (k, fb) => { try { const v = JSON.parse(ls()?.getItem(k) || 'null'); return v && typeof v === 'object' ? v : fb; } catch { return fb; } };
  const todayISO = (now = new Date()) => now.getFullYear() + '-' +
    String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');

  // ================= núcleo puro (testável sem DOM) =================
  // Casamento de matéria plano x banco (mesma ideia da V11: exato > contém).
  function subjectScore(qSubject, wanted) {
    const a = norm(qSubject), b = norm(wanted);
    if (!a || !b) return 0;
    if (a === b) return 3;
    const words = b.split(/[^a-z0-9]+/).filter(w => w.length > 3);
    if (words.length && words.every(w => a.includes(w))) return 2;
    if (words.some(w => a.includes(w)) || a.includes(b) || b.includes(a)) return 1;
    return 0;
  }
  const validQ = q => q && q.id && q.question && Array.isArray(q.options) &&
    q.options.length >= 2 && Number(q.answer) >= 0 && Number(q.answer) < q.options.length;

  // Fila de questões: erros vencidos do caderno primeiro (ids dados), depois
  // não vistas da matéria, depois vistas; embaralha dentro de cada faixa.
  function pickQuestions(pool, opts = {}) {
    const count = Math.max(1, Number(opts.count) || 15);
    const subjects = (opts.subjects || []).filter(Boolean);
    const seen = new Set((opts.seenIds || []).map(String));
    const dueIds = (opts.dueErrorIds || []).map(String);
    const rng = opts.rng || Math.random;
    const all = (pool || []).filter(validQ);
    const byId = new Map(all.map(q => [String(q.id), q]));
    const used = new Set(); const out = [];
    for (const id of dueIds) {
      const q = byId.get(id);
      if (q && !used.has(id) && out.length < count) { used.add(id); out.push(q); }
    }
    const scored = all.filter(q => !used.has(String(q.id))).map(q => ({
      q, s: subjects.length ? Math.max(...subjects.map(w => subjectScore(q.subject, w))) : 1,
      seen: seen.has(String(q.id)) ? 1 : 0, r: rng()
    })).filter(x => x.s > 0)
      .sort((a, b) => b.s - a.s || a.seen - b.seen || a.r - b.r);
    for (const x of scored) {
      if (out.length >= count) break;
      used.add(String(x.q.id)); out.push(x.q);
    }
    if (out.length < count) { // matéria sem questão bastante: completa do banco
      for (const q of all) {
        if (out.length >= count) break;
        if (!used.has(String(q.id))) { used.add(String(q.id)); out.push(q); }
      }
    }
    return out;
  }

  // Resumo a partir dos resultados [{qid,subject,topic,picked,answer,correct,retry}]
  // Erro "aberto" = última tentativa da questão foi errada.
  function summarize(results) {
    const list = Array.isArray(results) ? results : [];
    const first = list.filter(r => !r.retry);
    const hits = first.filter(r => r.correct).length;
    const lastByQ = new Map();
    list.forEach(r => lastByQ.set(String(r.qid), r));
    const openErrors = [...lastByQ.values()].filter(r => !r.correct);
    const bySubject = new Map();
    first.forEach(r => {
      const k = r.subject || 'Geral';
      if (!bySubject.has(k)) bySubject.set(k, { name: k, total: 0, hits: 0 });
      const s = bySubject.get(k); s.total++; if (r.correct) s.hits++;
    });
    return {
      total: first.length, hits,
      pct: first.length ? Math.round(hits / first.length * 100) : null,
      retries: list.filter(r => r.retry).length,
      openErrors,
      bySubject: [...bySubject.values()]
        .map(s => ({ ...s, pct: Math.round(s.hits / s.total * 100) }))
        .sort((a, b) => a.pct - b.pct || b.total - a.total)
    };
  }

  // Quais tarefas do checklist V11 a sessão pode marcar (só o que foi feito).
  // day: dia do buildSchedule V11; done: {cards,lesson,questions,errorsReviewed}
  function markKinds(day, done) {
    if (!day || day.rest) return [];
    const kinds = [];
    if (day.simulado && !day.main) {
      if (done.questions > 0) kinds.push('simulado');
      if (done.errorsReviewed) kinds.push('erros');
      return kinds;
    }
    if (done.lesson && Number(day.theoryMin) > 0) kinds.push('teoria');
    if (done.questions > 0) kinds.push('questoes');
    if (done.errorsReviewed) kinds.push('erros');
    return kinds;
  }

  // Pomodoro 25/5 puro: estado {phase:'focus'|'break', leftSec, running, cycles}
  function pomodoroNext(state, elapsedSec) {
    let { phase, leftSec, running, cycles } = state;
    if (!running) return { phase, leftSec, running, cycles, switched: false };
    leftSec -= Math.max(0, Number(elapsedSec) || 0);
    let switched = false;
    while (leftSec <= 0) {
      switched = true;
      if (phase === 'focus') { phase = 'break'; leftSec += 5 * 60; cycles++; }
      else { phase = 'focus'; leftSec += 25 * 60; }
    }
    return { phase, leftSec, running, cycles, switched };
  }
  const fmtClock = sec => {
    sec = Math.max(0, Math.round(Number(sec) || 0));
    const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
    return (h ? h + ':' : '') + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  };
  const stepIndex = id => Math.max(0, STEPS.findIndex(([s]) => s === id));

  // ================= estado da sessão =================
  let S = null; // sessão do dia (persistida)
  let ctx = null; // contexto montado a cada abertura (plano, aula, filas)
  let timer = null, lastTick = 0;

  function blankSession() {
    return { date: todayISO(), step: 'warmup', startedAt: Date.now(), elapsedSec: 0,
      cards: [], cardIndex: 0, flipped: false, cardsGraded: 0,
      lessonId: null, lessonDone: false, lessonSkipped: false,
      mode: 'plano', qIds: [], qIndex: 0, picked: null, results: [],
      errorsReviewed: false, marked: false,
      pomo: { on: false, phase: 'focus', leftSec: 25 * 60, running: false, cycles: 0 } };
  }
  function loadSession() {
    const saved = readJSON(KEY, null);
    if (saved && saved.date === todayISO() && Array.isArray(saved.results)) {
      return { ...blankSession(), ...saved, pomo: { ...blankSession().pomo, ...(saved.pomo || {}), running: false } };
    }
    return blankSession();
  }
  function saveSession() { try { ls()?.setItem(KEY, JSON.stringify(S)); } catch {} }

  // ================= contexto (camadas reais) =================
  function buildContext() {
    const warnings = [];
    const study = readJSON(STUDY_KEY, {});
    const v11 = W?.GameGuessAcademyStudyV11, v13 = W?.GameGuessAcademyLessonsV13,
      v16 = W?.GameGuessAcademyFlashcardsV16, v12 = W?.GameGuessAcademyLessonsV12,
      v9 = W?.GameGuessAcademyQuestionsV9, v14 = W?.GameGuessAcademyProgressV14,
      v18 = W?.GameGuessAcademyAdaptiveV18;
    let target = null, day = null, cfg = null;
    if (v11?.targets && v11?.buildSchedule) {
      const list = v11.targets() || [];
      target = list.find(t => t.id === study.config?.targetId) || list[0] || null;
      if (target) {
        const c = study.config || {};
        cfg = { targetId: target.id,
          examDate: c.targetId === target.id && c.examDate !== undefined ? c.examDate : (target.prova || ''),
          hours: c.hours || (v11.suggestedHours ? v11.suggestedHours(target, target.prova || '', c.level || 'revisando', c.daysPerWeek || 6) : 2),
          level: c.level || 'revisando', daysPerWeek: c.daysPerWeek || 6 };
        const sched = v11.buildSchedule(target, cfg);
        day = sched.days.find(d => d.date === todayISO()) || sched.days[0] || null;
      }
    } else warnings.push('Plano 📅 Estudar (V11) não carregou — sessão sem matéria do dia.');
    if (!study.config?.targetId) warnings.push('Você ainda não escolheu o concurso no 📅 Estudar; usando o primeiro da lista. Vale configurar lá.');

    const subject = day?.main || target?.materias?.[0]?.[0] || '';
    let lesson = null, dueLessonReviews = [];
    if (v13?.lessonOfDay && subject) { try { lesson = v13.lessonOfDay(subject); } catch {} }
    if (v13?.dueReviews) { try { dueLessonReviews = v13.dueReviews() || []; } catch {} }
    if (!v13) warnings.push('Aulas 📚 (V13) não carregaram — passo da aula vira leitura livre da matéria.');

    let deck = [], cardQueue = [];
    if (v16?.buildDeck && v16?.buildQueue && v12?.all) {
      try {
        deck = v16.buildDeck(v12.all() || []);
        const store = v16._test?.getStore?.() || readJSON(v16.KEY || 'ggAcademyFlashcardsV16', {});
        const weights = target?.materias ? new Map(target.materias) : null;
        cardQueue = v16.buildQueue(deck, store.cards || {},
          { today: todayISO(), limit: 8, weights, statusOf: id => v13?.statusOf?.(id) || 'unread' });
      } catch {}
    } else warnings.push('Flashcards 🃏 (V16) não carregaram — aquecimento só com revisões de aula.');

    const pool = v9?.pool ? (() => { try { return v9.pool() || []; } catch { return []; } })() : [];
    if (!pool.length) warnings.push('Banco de questões (V9) vazio/não carregou — passo de questões indisponível.');
    const progress = readJSON(PROGRESS_KEY, {});
    const seenIds = (progress.answers || []).map(a => a.qid);
    let dueErrors = [];
    if (v14?.dueErrors) { try { dueErrors = v14.dueErrors() || []; } catch {} }
    if (!v14) warnings.push('Progresso 📊 (V14) não carregou — respostas não entram no caderno de erros.');

    // foco adaptativo: assunto mais fraco pelo diagnóstico V18 (se houver)
    let weak = null;
    if (v18?._test?.analyze && (progress.answers || []).length >= 5) {
      try {
        const diag = v18._test.analyze(progress.answers, target?.materias || []);
        const top = (diag.topics || diag.byTopic || [])[0];
        if (top) weak = { subject: top.subject, topic: top.topic, pct: top.pct };
      } catch {}
    }
    return { warnings, target, cfg, day, subject, lesson, dueLessonReviews,
      deck, cardQueue, pool, seenIds, dueErrors, weak, v11, v13, v16, v14, v18 };
  }

  function ensureQueues() {
    if (!S.cards.length && ctx.cardQueue.length) S.cards = ctx.cardQueue.map(c => c.id);
    if (!S.lessonId && ctx.lesson) S.lessonId = ctx.lesson.id;
    if (!S.qIds.length && ctx.pool.length) rebuildQuestions();
  }
  function rebuildQuestions() {
    const day = ctx.day;
    const count = day?.simulado && !day?.main ? Math.min(30, day.questions || 30)
      : Math.min(20, Math.max(10, day?.questions || 15));
    const subjects = S.mode === 'adaptativo' && ctx.weak ? [ctx.weak.subject]
      : (day?.subjects?.length ? day.subjects : [ctx.subject].filter(Boolean));
    const qs = pickQuestions(ctx.pool, { count, subjects, seenIds: ctx.seenIds,
      dueErrorIds: ctx.dueErrors.slice(0, 3).map(e => e.qid) });
    S.qIds = qs.map(q => String(q.id)); S.qIndex = 0; S.picked = null;
  }
  const cardById = id => ctx.deck.find(c => c.id === id) || null;
  const questionById = id => ctx.pool.find(q => String(q.id) === String(id)) || null;

  // ================= telas =================
  function headerHtml() {
    const { target, day } = ctx;
    const title = day?.rest ? 'Hoje é folga no plano 😴'
      : day?.simulado && !day?.main ? 'Hoje é dia de simulado + revisão'
      : ctx.subject ? `Hoje: ${ctx.subject}${day?.second ? ' + ' + day.second : ''}` : 'Sessão guiada de hoje';
    const meta = [target ? `${target.orgao} — ${target.cargo}` : '',
      day?.questions ? `meta de ${day.questions} questões` : '',
      day?.theoryMin ? `${day.theoryMin} min de teoria` : ''].filter(Boolean).join(' • ');
    const chips = STEPS.map(([id, label], i) =>
      `<button type="button" class="gga21-chip${S.step === id ? ' on' : ''}${i < stepIndex(S.step) ? ' done' : ''}"
        data-gga21-step="${id}">${label}</button>`).join('');
    return `<header class="gga21-head"><h3>🎯 Sessão do dia</h3>
      <p><b>${esc(title)}</b>${meta ? `<br><span class="gga21-meta">${esc(meta)}</span>` : ''}</p>
      ${ctx.warnings.map(w => `<p class="gga21-warn">⚠️ ${esc(w)}</p>`).join('')}
      <div class="gga21-chips" role="tablist">${chips}</div>
      <div class="gga21-timer">
        <span>⏱️ <b id="gga21Elapsed">${fmtClock(S.elapsedSec)}</b> de sessão</span>
        <button type="button" class="gga21-mini" id="gga21PomoToggle">${S.pomo.on ? '🍅 Pomodoro ligado' : '🍅 Pomodoro 25/5'}</button>
        ${S.pomo.on ? `<span class="gga21-pomo">${S.pomo.phase === 'focus' ? '🎯 Foco' : '☕ Pausa'}
          <b id="gga21PomoClock">${fmtClock(S.pomo.leftSec)}</b> • ${S.pomo.cycles} ciclo(s)</span>
          <button type="button" class="gga21-mini" id="gga21PomoRun">${S.pomo.running ? '⏸️ Pausar' : '▶️ Iniciar'}</button>
          <button type="button" class="gga21-mini" id="gga21PomoReset">↺</button>` : ''}
      </div></header>`;
  }
  const navHtml = (prev, nextLabel) => `<div class="gga21-nav">
    ${prev ? `<button type="button" class="gga21-btn ghost" data-gga21-step="${prev}">← Voltar</button>` : '<span></span>'}
    ${nextLabel ? `<button type="button" class="gga21-btn primary" id="gga21Next">${nextLabel}</button>` : ''}</div>`;

  function warmupHtml() {
    const reviews = ctx.dueLessonReviews.slice(0, 5);
    const card = cardById(S.cards[S.cardIndex]);
    let cardHtml;
    if (!S.cards.length) cardHtml = `<p class="gga21-empty">Sem flashcards para agora (nada vencido e nenhum novo na fila). Pode seguir para a aula.</p>`;
    else if (!card) cardHtml = `<p class="gga21-ok">✅ Aquecimento feito: ${S.cardsGraded} cartão(ões) revisado(s).</p>`;
    else {
      const store = ctx.v16?._test?.getStore?.() || readJSON('ggAcademyFlashcardsV16', {});
      const state = store.cards?.[card.id];
      const grades = [['again', '😵 Esqueci'], ['hard', '😬 Difícil'], ['good', '🙂 Lembrei'], ['easy', '😎 Fácil']]
        .map(([g, l]) => `<button type="button" class="gga21-grade" data-gga21-grade="${g}">${l}
          <small>${esc(ctx.v16?.intervalLabel?.(state, g, todayISO()) || '')}</small></button>`).join('');
      cardHtml = `<p class="gga21-meta">Cartão ${S.cardIndex + 1} de ${S.cards.length} • ${esc(card.subject)} • ${esc(card.title || card.topic || '')}</p>
        <div class="gga21-card"><p>${esc(card.front)}</p>
        ${S.flipped ? `<hr><p class="gga21-back">${esc(card.back)}</p>` : ''}</div>
        ${S.flipped ? `<div class="gga21-grades">${grades}</div>`
          : `<button type="button" class="gga21-btn primary wide" id="gga21Flip">Virar cartão</button>`}`;
    }
    return `<section class="gga21-box"><h4>1) 🔥 Aquecimento</h4>
      ${ctx.dueErrors.length ? `<p class="gga21-warn">🧯 ${ctx.dueErrors.length} erro(s) do caderno vencido(s) — os primeiros entram nas questões de hoje.</p>` : ''}
      ${reviews.length ? `<p class="gga21-meta">🔁 Revisões de aula vencidas (${ctx.dueLessonReviews.length}):</p>
        ${reviews.map(({ lesson }) => `<div class="gga21-row"><span>${esc(lesson.subject)} — ${esc(lesson.title)}</span>
          <button type="button" class="gga21-mini" data-gga21-review="${esc(lesson.id)}">Revisar</button></div>`).join('')}` : ''}
      ${cardHtml}</section>${navHtml(null, 'Ir para a aula →')}`;
  }

  function lessonHtml() {
    const lesson = ctx.lesson;
    if (!lesson) return `<section class="gga21-box"><h4>2) 📖 Aula do dia</h4>
      <p class="gga21-empty">Nenhuma aula encontrada para ${esc(ctx.subject || 'a matéria de hoje')}.
      Use este bloco para ler seu material de ${esc(ctx.subject || 'hoje')} e siga para as questões.</p></section>
      ${navHtml('warmup', 'Ir para as questões →')}`;
    const status = ctx.v13?.statusOf?.(lesson.id) || 'unread';
    const mins = ctx.v13?.estimateMinutes?.(lesson);
    return `<section class="gga21-box"><h4>2) 📖 Aula do dia</h4>
      <p class="gga21-meta">${esc(lesson.subject)}${lesson.topic ? ' • ' + esc(lesson.topic) : ''}${mins ? ` • ~${mins} min` : ''}
        • ${status === 'done' ? 'já concluída (releitura/revisão)' : status === 'reading' ? 'em leitura' : 'não lida'}</p>
      <p class="gga21-lesson-title">${esc(lesson.title)}</p>
      ${lesson.goal ? `<p>${esc(lesson.goal)}</p>` : ''}
      <button type="button" class="gga21-btn primary wide" id="gga21OpenLesson">📖 Abrir a aula</button>
      <p class="gga21-meta">Leia no leitor que abre por cima; ao fechar, volte aqui e confirme:</p>
      <div class="gga21-nav">
        <button type="button" class="gga21-btn" id="gga21LessonSkip">Pular hoje</button>
        <button type="button" class="gga21-btn primary" id="gga21LessonDone">${S.lessonDone ? '✅ Aula registrada' : '✅ Li a aula'}</button>
      </div></section>${navHtml('warmup', 'Ir para as questões →')}`;
  }

  function questionsHtml() {
    const modeBar = `<div class="gga21-modes">
      <button type="button" class="gga21-chip${S.mode === 'plano' ? ' on' : ''}" data-gga21-mode="plano">📅 Matéria do plano</button>
      <button type="button" class="gga21-chip${S.mode === 'adaptativo' ? ' on' : ''}" data-gga21-mode="adaptativo"
        ${ctx.weak ? '' : 'disabled title="Precisa de respostas salvas para diagnosticar"'}>🎯 Adaptativo${ctx.weak ? ` (${esc(ctx.weak.subject)})` : ''}</button>
    </div>${S.mode === 'adaptativo' && ctx.weak ? `<p class="gga21-meta">Foco no assunto mais fraco do diagnóstico: ${esc(ctx.weak.subject)} • ${esc(ctx.weak.topic)}${ctx.weak.pct !== undefined ? ` (${ctx.weak.pct}% de acerto)` : ''}.</p>` : ''}`;
    if (!S.qIds.length) return `<section class="gga21-box"><h4>3) ✍️ Questões</h4>${modeBar}
      <p class="gga21-empty">Sem questões disponíveis agora (banco não carregou). Abra a aba Questões uma vez e volte.</p></section>
      ${navHtml('lesson', 'Ver erros →')}`;
    const q = questionById(S.qIds[S.qIndex]);
    if (!q) {
      const sum = summarize(S.results);
      return `<section class="gga21-box"><h4>3) ✍️ Questões</h4>${modeBar}
        <p class="gga21-ok">✅ Bateria concluída: ${sum.hits}/${sum.total} acertos (${sum.pct ?? 0}%).</p></section>
        ${navHtml('lesson', 'Revisar os erros →')}`;
    }
    const letters = 'ABCDE';
    const opts = q.options.map((o, i) => {
      let cls = 'gga21-opt';
      if (S.picked !== null) {
        if (i === Number(q.answer)) cls += ' right';
        else if (i === S.picked) cls += ' wrong';
      }
      return `<button type="button" class="${cls}" data-gga21-opt="${i}" ${S.picked !== null ? 'disabled' : ''}>
        <b>${letters[i] || i + 1})</b> ${esc(o)}</button>`;
    }).join('');
    return `<section class="gga21-box"><h4>3) ✍️ Questões</h4>${modeBar}
      <p class="gga21-meta">Questão ${S.qIndex + 1} de ${S.qIds.length} • ${esc(q.subject)} • ${esc(q.topic || '')}
        ${q.banca ? ' • ' + esc(q.banca) : ''}${q.ano ? ' ' + esc(q.ano) : ''}</p>
      <div class="gga21-bar"><i style="width:${Math.round(S.qIndex / S.qIds.length * 100)}%"></i></div>
      <p class="gga21-question">${esc(q.question)}</p><div class="gga21-opts">${opts}</div>
      ${S.picked !== null ? `<div class="gga21-feedback ${S.picked === Number(q.answer) ? 'ok' : 'bad'}">
        <b>${S.picked === Number(q.answer) ? '✅ Acertou!' : `❌ Gabarito: ${letters[Number(q.answer)] || ''}`}</b>
        ${q.explanation ? `<p>${esc(q.explanation)}</p>` : ''}</div>
        <button type="button" class="gga21-btn primary wide" id="gga21QNext">${S.qIndex + 1 >= S.qIds.length ? 'Terminar bateria' : 'Próxima questão →'}</button>` : ''}
      </section>${navHtml('lesson', null)}`;
  }

  function errorsHtml() {
    const sum = summarize(S.results);
    if (!sum.total) return `<section class="gga21-box"><h4>4) 🧯 Erros da sessão</h4>
      <p class="gga21-empty">Nenhuma questão respondida ainda nesta sessão.</p></section>
      ${navHtml('questions', 'Ir para o resumo →')}`;
    if (!sum.openErrors.length) return `<section class="gga21-box"><h4>4) 🧯 Erros da sessão</h4>
      <p class="gga21-ok">🎉 Nenhum erro aberto — ${sum.hits}/${sum.total} na primeira tentativa${sum.retries ? ` e você corrigiu o resto na refação` : ''}.</p></section>
      ${navHtml('questions', 'Ir para o resumo →')}`;
    const letters = 'ABCDE';
    const items = sum.openErrors.map(r => {
      const q = questionById(r.qid);
      return `<article class="gga21-error"><p class="gga21-meta">${esc(r.subject)} • ${esc(r.topic || '')}</p>
        <p>${esc(q?.question || r.question || '')}</p>
        <p>Você marcou <b>${letters[r.picked] || '?'}</b> • gabarito <b>${letters[r.answer] || '?'}</b>${q?.options?.[r.answer] ? `: ${esc(q.options[r.answer])}` : ''}</p>
        ${q?.explanation ? `<p class="gga21-meta">${esc(q.explanation)}</p>` : ''}
        ${ctx.lesson && subjectScore(r.subject, ctx.subject) ? `<button type="button" class="gga21-mini" data-gga21-lesson-subject="${esc(r.subject)}">📖 Aula dessa matéria</button>` : ''}
      </article>`;
    }).join('');
    return `<section class="gga21-box"><h4>4) 🧯 Erros da sessão (${sum.openErrors.length})</h4>
      <p class="gga21-meta">Leia o porquê de cada um — é aqui que o acerto de amanhã nasce. Eles já entraram no caderno de erros (📊) com revisão espaçada.</p>
      ${items}
      <div class="gga21-nav"><button type="button" class="gga21-btn" id="gga21Retry">🔁 Refazer as erradas</button>
      <button type="button" class="gga21-btn primary" id="gga21ErrorsOk">Entendi, seguir →</button></div></section>
      ${navHtml('questions', null)}`;
  }

  function summaryHtml() {
    const sum = summarize(S.results);
    const kinds = markKinds(ctx.day, { cards: S.cardsGraded, lesson: S.lessonDone,
      questions: sum.total, errorsReviewed: S.errorsReviewed || !sum.openErrors.length });
    const kindLabel = { teoria: 'Teoria', questoes: 'Questões', erros: 'Registrar erros', simulado: 'Simulado' };
    return `<section class="gga21-box"><h4>5) 🏁 Resumo da sessão</h4>
      <div class="gga21-kpis">
        <div><b>${fmtClock(S.elapsedSec)}</b><span>tempo de sessão</span></div>
        <div><b>${sum.total ? sum.hits + '/' + sum.total : '—'}</b><span>questões (${sum.pct ?? '—'}%)</span></div>
        <div><b>${S.cardsGraded}</b><span>flashcards</span></div>
        <div><b>${S.lessonDone ? '✅' : S.lessonSkipped ? '⏭️' : '—'}</b><span>aula do dia</span></div>
      </div>
      ${sum.bySubject.length ? `<p class="gga21-meta">Por matéria: ${sum.bySubject.map(s => `${esc(s.name)} ${s.hits}/${s.total} (${s.pct}%)`).join(' • ')}</p>` : ''}
      ${sum.openErrors.length ? `<p class="gga21-warn">🧯 ${sum.openErrors.length} erro(s) em aberto — voltam pelo caderno de erros nos próximos dias.</p>` : ''}
      ${S.pomo.cycles ? `<p class="gga21-meta">🍅 ${S.pomo.cycles} ciclo(s) de Pomodoro completos.</p>` : ''}
      ${kinds.length ? (S.marked
        ? `<p class="gga21-ok">✅ Plano de hoje marcado: ${kinds.map(k => kindLabel[k] || k).join(', ')}.</p>`
        : `<button type="button" class="gga21-btn primary wide" id="gga21Mark">✅ Marcar no plano de hoje (${kinds.map(k => kindLabel[k] || k).join(', ')})</button>`)
        : `<p class="gga21-meta">Nada para marcar no plano ainda (ou hoje é folga).</p>`}
      <div class="gga21-nav"><button type="button" class="gga21-btn ghost" id="gga21Restart">↺ Recomeçar sessão</button>
      <button type="button" class="gga21-btn" data-gga21-goto="gga11">📅 Ver meu plano</button></div>
      <p class="gga21-meta">A sessão fica salva neste aparelho: se fechar e voltar hoje, continua de onde parou.</p>
      </section>${navHtml('errors', null)}`;
  }

  function render() {
    const c = $('gga3Content'); if (!c) return;
    if (!S) S = loadSession();
    ctx = buildContext();
    ensureQueues(); saveSession();
    const body = { warmup: warmupHtml, lesson: lessonHtml, questions: questionsHtml,
      errors: errorsHtml, summary: summaryHtml }[S.step] || warmupHtml;
    c.innerHTML = `<section class="gga21">${headerHtml()}${body()}</section>`;
    bind(); startClock();
    c.scrollIntoView?.({ block: 'start' });
  }

  // ================= ações =================
  function goStep(step) { S.step = step; saveSession(); render(); }
  function gradeCard(g) {
    const card = cardById(S.cards[S.cardIndex]); if (!card || !ctx.v16?.grade) return;
    const live = ctx.v16._test?.getStore?.();
    const store = live || readJSON(ctx.v16.KEY || 'ggAcademyFlashcardsV16', { cards: {}, stats: {} });
    store.cards = store.cards || {}; store.stats = store.stats || {};
    store.cards[card.id] = ctx.v16.grade(store.cards[card.id], g, todayISO());
    store.stats.answered = (Number(store.stats.answered) || 0) + 1;
    if (g === 'good' || g === 'easy') store.stats.correct = (Number(store.stats.correct) || 0) + 1;
    try { ls()?.setItem(ctx.v16.KEY || 'ggAcademyFlashcardsV16', JSON.stringify(store)); } catch {}
    if (g === 'again') S.cards.push(card.id); // reentra no fim do aquecimento
    S.cardIndex++; S.flipped = false; S.cardsGraded++;
    saveSession(); render();
  }
  function answerQuestion(picked) {
    const q = questionById(S.qIds[S.qIndex]); if (!q || S.picked !== null) return;
    S.picked = picked;
    const correct = picked === Number(q.answer);
    S.results.push({ qid: String(q.id), subject: q.subject || 'Geral', topic: q.topic || '',
      picked, answer: Number(q.answer), correct, retry: !!S.retryMode, at: Date.now() });
    try { ctx.v14?.record?.(q, picked, 'sessao-v21'); } catch {}
    saveSession(); render();
  }
  // Marca o checklist clicando nos checkboxes que a própria V11 renderiza
  // (o store em memória dela grava; escrever direto no localStorage seria
  // sobrescrito no próximo save da V11). Sem V11, grava direto.
  function markPlan() {
    const sum = summarize(S.results);
    const kinds = markKinds(ctx.day, { cards: S.cardsGraded, lesson: S.lessonDone,
      questions: sum.total, errorsReviewed: S.errorsReviewed || !sum.openErrors.length });
    if (!kinds.length || !ctx.day) return;
    if (ctx.v11?.render) {
      ctx.v11.render();
      for (const kind of kinds) {
        const cb = document.querySelector(`[data-gga11-check="${ctx.day.date}|${kind}"]`);
        if (cb && !cb.checked) cb.click(); // handler da V11 salva e re-renderiza
      }
    } else {
      const study = readJSON(STUDY_KEY, {});
      study.checks = study.checks || {};
      kinds.forEach(k => { study.checks[`${study.config?.targetId || 'x'}|${ctx.day.date}|${k}`] = true; });
      try { ls()?.setItem(STUDY_KEY, JSON.stringify(study)); } catch {}
    }
    S.marked = true; saveSession(); render();
  }

  function bind() {
    document.querySelectorAll('[data-gga21-step]').forEach(b =>
      b.addEventListener('click', () => goStep(b.dataset.gga21Step)));
    $('gga21Next')?.addEventListener('click', () =>
      goStep(STEPS[Math.min(STEPS.length - 1, stepIndex(S.step) + 1)][0]));
    $('gga21Flip')?.addEventListener('click', () => { S.flipped = true; saveSession(); render(); });
    document.querySelectorAll('[data-gga21-grade]').forEach(b =>
      b.addEventListener('click', () => gradeCard(b.dataset.gga21Grade)));
    document.querySelectorAll('[data-gga21-review]').forEach(b =>
      b.addEventListener('click', () => {
        const item = ctx.dueLessonReviews.find(x => x.lesson.id === b.dataset.gga21Review);
        // abre em modo revisão; quem marca é o botão da própria V13 no leitor
        if (item && ctx.v13?.open) ctx.v13.open(item.lesson, { review: true });
      }));
    $('gga21OpenLesson')?.addEventListener('click', () => { if (ctx.lesson) ctx.v13?.open?.(ctx.lesson); });
    $('gga21LessonDone')?.addEventListener('click', () => {
      S.lessonDone = true; S.lessonSkipped = false;
      if (ctx.lesson && ctx.v13?.statusOf?.(ctx.lesson.id) !== 'done') ctx.v13?.markDone?.(ctx.lesson.id);
      saveSession(); render();
    });
    $('gga21LessonSkip')?.addEventListener('click', () => {
      S.lessonSkipped = true; saveSession(); goStep('questions');
    });
    document.querySelectorAll('[data-gga21-mode]').forEach(b =>
      b.addEventListener('click', () => {
        if (S.mode === b.dataset.gga21Mode) return;
        S.mode = b.dataset.gga21Mode; S.results = S.results.filter(r => r.retry);
        S.retryMode = false; rebuildQuestions(); saveSession(); render();
      }));
    document.querySelectorAll('[data-gga21-opt]').forEach(b =>
      b.addEventListener('click', () => answerQuestion(Number(b.dataset.gga21Opt))));
    $('gga21QNext')?.addEventListener('click', () => {
      S.qIndex++; S.picked = null;
      if (S.qIndex >= S.qIds.length) { S.retryMode = false; saveSession(); goStep('errors'); return; }
      saveSession(); render();
    });
    $('gga21Retry')?.addEventListener('click', () => {
      const sum = summarize(S.results);
      S.qIds = sum.openErrors.map(r => String(r.qid)); S.qIndex = 0; S.picked = null;
      S.retryMode = true; saveSession(); goStep('questions');
    });
    $('gga21ErrorsOk')?.addEventListener('click', () => {
      S.errorsReviewed = true; saveSession(); goStep('summary');
    });
    document.querySelectorAll('[data-gga21-lesson-subject]').forEach(b =>
      b.addEventListener('click', () => {
        const lesson = ctx.v13?.lessonOfDay?.(b.dataset.gga21LessonSubject);
        if (lesson) ctx.v13.open(lesson);
      }));
    $('gga21Mark')?.addEventListener('click', markPlan);
    $('gga21Restart')?.addEventListener('click', () => {
      S = blankSession(); saveSession(); render();
    });
    document.querySelectorAll('[data-gga21-goto]').forEach(b =>
      b.addEventListener('click', () =>
        document.querySelector(`[data-${b.dataset.gga21Goto}-tab]`)?.click()));
    $('gga21PomoToggle')?.addEventListener('click', () => {
      S.pomo.on = !S.pomo.on; if (!S.pomo.on) S.pomo.running = false;
      saveSession(); render();
    });
    $('gga21PomoRun')?.addEventListener('click', () => {
      S.pomo.running = !S.pomo.running; saveSession(); render();
    });
    $('gga21PomoReset')?.addEventListener('click', () => {
      S.pomo = { on: true, phase: 'focus', leftSec: 25 * 60, running: false, cycles: S.pomo.cycles };
      saveSession(); render();
    });
  }

  // ================= relógio / Pomodoro =================
  function beep() {
    try {
      navigator.vibrate?.(200);
      const AC = W?.AudioContext || W?.webkitAudioContext; if (!AC) return;
      const ac = new AC(), o = ac.createOscillator(), g = ac.createGain();
      o.connect(g); g.connect(ac.destination); o.frequency.value = 880;
      g.gain.value = 0.08; o.start(); o.stop(ac.currentTime + 0.35);
    } catch {}
  }
  function startClock() {
    if (timer || typeof document === 'undefined') return;
    lastTick = Date.now();
    timer = setInterval(() => {
      const now = Date.now(), dt = Math.round((now - lastTick) / 1000); lastTick = now;
      if (!S || dt <= 0 || document.hidden) return;
      if (!$('gga21Elapsed')) return; // fora da sessão: não conta
      S.elapsedSec += dt;
      if (S.pomo.on && S.pomo.running) {
        const next = pomodoroNext(S.pomo, dt);
        S.pomo = { ...S.pomo, ...next };
        if (next.switched) { beep(); saveSession(); render(); return; }
        const pc = $('gga21PomoClock'); if (pc) pc.textContent = fmtClock(S.pomo.leftSec);
      }
      const el = $('gga21Elapsed'); if (el) el.textContent = fmtClock(S.elapsedSec);
      if (S.elapsedSec % 15 === 0) saveSession();
    }, 1000);
  }

  // ================= montagem na navegação (padrão V20) =================
  function mount() {
    const nav = document.querySelector('#academyScreen #gga6Nav');
    if (!nav || document.querySelector('[data-gga21-tab]')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.gga21Tab = 'session';
    b.innerHTML = '<span>🎯</span>Sessão';
    b.addEventListener('click', () => {
      document.querySelectorAll('#academyScreen .gga3-tabs button, [data-gga6-tab], [data-gga9-tab], [data-gga10-tab], [data-gga11-tab], [data-pe27-tab], [data-gga13-tab], [data-gga14-tab], [data-gga16-tab], [data-gga17-tab], [data-gga18-tab], [data-gga19-tab], [data-gga20-tab]')
        .forEach(x => x.classList.toggle('active', x === b));
      render();
    });
    const anchor = nav.querySelector('[data-gga11-tab]');
    if (anchor) nav.insertBefore(b, anchor); else nav.appendChild(b);
  }
  const api = { render, KEY,
    _test: { subjectScore, pickQuestions, summarize, markKinds, pomodoroNext, fmtClock, todayISO } };
  if (typeof document !== 'undefined') {
    document.addEventListener('click', e => {
      const btn = e.target.closest?.('#academyScreen #gga6Nav button, #academyScreen .gga3-tabs button');
      if (btn && !btn.dataset.gga21Tab)
        document.querySelector('[data-gga21-tab]')?.classList.remove('active');
    });
    if (typeof MutationObserver !== 'undefined' && document.documentElement)
      new MutationObserver(mount).observe(document.documentElement, { childList: true, subtree: true });
    document.addEventListener('DOMContentLoaded', mount);
    mount();
  }
  if (W) W.GameGuessAcademySessionV21 = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
