(() => {
  'use strict';
  // Academia V14 — Desempenho, caderno de erros e simulado cronometrado estilo banca.
  // Aditivo: não altera Questões/Plano/PE 2027/Estudar/Aulas. Os treinos existentes
  // chamam window.GameGuessAcademyProgressV14.record(questao, marcada, origem) a cada
  // resposta (hook de 1 linha); antes desta versão as respostas NÃO eram salvas, então
  // o desempenho começa do zero e a tela diz isso honestamente.
  // Persistência: localStorage 'ggAcademyProgressV14' (neste aparelho).
  const $ = id => document.getElementById(id);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const KEY = 'ggAcademyProgressV14';
  const DAY = 864e5;
  const REVIEW_DAYS = [1, 3, 7, 15, 30]; // revisão espaçada do caderno de erros
  const MAX_ANSWERS = 3000;

  // Formato típico por banca (confira sempre o edital do seu concurso).
  const BANCAS = {
    'Instituto AOCP': { label: 'Instituto AOCP', questions: 60, minutes: 240, format: 'multipla', note: '60 questões de múltipla escolha (5 alternativas), 4h — formato típico PMPE/CBMPE.' },
    'Cebraspe': { label: 'Cebraspe (Certo/Errado)', questions: 120, minutes: 300, format: 'certo-errado', penalty: 1, note: '120 itens Certo/Errado, 5h. Cada erro anula um acerto; em branco não pontua nem penaliza.' },
    'FGV': { label: 'FGV', questions: 80, minutes: 300, format: 'multipla', note: '80 questões de múltipla escolha, 5h — formato da 1ª fase da OAB e típico da FGV.' },
    'IAUPE': { label: 'IAUPE', questions: 50, minutes: 240, format: 'multipla', note: '50 questões de múltipla escolha, 4h — formato típico dos concursos UPE/IAUPE.' },
    'Outra': { label: 'Outra banca / genérico', questions: 50, minutes: 240, format: 'multipla', note: '50 questões, 4h. Ajuste pelo edital quando a banca for definida.' }
  };
  function bancaPreset(banca) {
    const b = norm(banca);
    if (b.includes('aocp')) return BANCAS['Instituto AOCP'];
    if (b.includes('cebraspe') || b.includes('cespe')) return BANCAS.Cebraspe;
    if (b.includes('fgv')) return BANCAS.FGV;
    if (b.includes('iaupe') || b.includes('upe')) return BANCAS.IAUPE;
    return BANCAS.Outra;
  }

  // ---------- armazenamento ----------
  function blank() { return { v: 1, answers: [], errors: {}, sims: [], activeSim: null }; }
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!s || typeof s !== 'object') return blank();
      return { v: 1, answers: Array.isArray(s.answers) ? s.answers : [],
        errors: s.errors && typeof s.errors === 'object' ? s.errors : {},
        sims: Array.isArray(s.sims) ? s.sims : [],
        activeSim: s.activeSim && typeof s.activeSim === 'object' ? s.activeSim : null };
    } catch { return blank(); }
  }
  let store = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch {} updateBadge(); }

  // ---------- registro de respostas (hook dos treinos + simulado/caderno) ----------
  // q: questão do pool V9 {id,subject,topic,banca,ano,question,options,answer,explanation,sourceUrl}
  function record(q, picked, source) {
    if (!q || !q.id || picked === null || picked === undefined) return null;
    const correct = Number(picked) === Number(q.answer);
    const at = Date.now();
    store.answers.push({ qid: String(q.id), subject: q.subject || 'Geral', topic: q.topic || 'Geral',
      banca: q.banca || '', ano: q.ano || null, picked: Number(picked), answer: Number(q.answer),
      correct, source: source || 'treino', at });
    if (store.answers.length > MAX_ANSWERS) store.answers = store.answers.slice(-MAX_ANSWERS);
    const id = String(q.id);
    const err = store.errors[id];
    if (!correct) {
      store.errors[id] = { qid: id, subject: q.subject || 'Geral', topic: q.topic || 'Geral',
        banca: q.banca || '', ano: q.ano || null, question: String(q.question || '').slice(0, 600),
        misses: (err?.misses || 0) + 1, streak: 0, mastered: false,
        firstAt: err?.firstAt || at, lastAt: at, lastPicked: Number(picked), dueAt: at + REVIEW_DAYS[0] * DAY };
    } else if (err && !err.mastered) {
      err.streak = (err.streak || 0) + 1;
      err.lastAt = at;
      if (err.streak >= 3) { err.mastered = true; err.dueAt = null; }
      else err.dueAt = at + REVIEW_DAYS[Math.min(err.streak, REVIEW_DAYS.length - 1)] * DAY;
    }
    save();
    return correct;
  }

  function dueErrors(now = Date.now()) {
    return Object.values(store.errors).filter(e => !e.mastered && e.dueAt && e.dueAt <= now)
      .sort((a, b) => a.dueAt - b.dueAt);
  }
  function openErrors() {
    return Object.values(store.errors).filter(e => !e.mastered)
      .sort((a, b) => (a.dueAt || Infinity) - (b.dueAt || Infinity));
  }

  // ---------- desempenho ----------
  function summarize(answers) {
    const by = (keyFn) => {
      const m = new Map();
      answers.forEach(a => {
        const k = keyFn(a) || 'Geral';
        if (!m.has(k)) m.set(k, { name: k, total: 0, hits: 0 });
        const r = m.get(k); r.total++; if (a.correct) r.hits++;
      });
      return [...m.values()].map(r => ({ ...r, pct: r.total ? Math.round(r.hits / r.total * 100) : 0 }));
    };
    const total = answers.length, hits = answers.filter(a => a.correct).length;
    const since = d => answers.filter(a => a.at >= Date.now() - d * DAY);
    const pctOf = list => list.length ? Math.round(list.filter(a => a.correct).length / list.length * 100) : null;
    return {
      total, hits, pct: total ? Math.round(hits / total * 100) : null,
      last7: { total: since(7).length, pct: pctOf(since(7)) },
      last30: { total: since(30).length, pct: pctOf(since(30)) },
      bySubject: by(a => a.subject).sort((a, b) => a.pct - b.pct || b.total - a.total),
      byTopic: by(a => `${a.subject} • ${a.topic}`).filter(r => r.total >= 3)
        .sort((a, b) => a.pct - b.pct || b.total - a.total),
      byBanca: by(a => a.banca || 'Sem banca').sort((a, b) => b.total - a.total),
      bySource: by(a => a.source).sort((a, b) => b.total - a.total)
    };
  }

  // ---------- pool / seleção do simulado ----------
  function pool() { return window.GameGuessAcademyQuestionsV9?.pool() || []; }
  function poolById() { const m = new Map(); pool().forEach(q => m.set(String(q.id), q)); return m; }
  function subjectScore(qSubject, wanted) {
    const a = norm(qSubject), b = norm(wanted);
    if (a === b) return 3;
    const words = b.split(/[^a-z0-9]+/).filter(w => w.length > 3);
    if (words.length && words.every(w => a.includes(w))) return 2;
    if (words.some(w => a.includes(w))) return 1;
    return 0;
  }
  const shuffle = list => [...list].sort(() => Math.random() - .5);

  // Monta a prova: distribui pelas matérias conforme o peso, prefere a banca do
  // concurso e questões recentes (2023+), respeita o formato (C/E x múltipla).
  function buildExam(target, count) {
    const preset = bancaPreset(target?.banca);
    const all = pool().filter(q => Array.isArray(q.options) && q.options.length >= 2 && q.question);
    const formatOk = q => preset.format === 'certo-errado' ? q.options.length === 2 : q.options.length >= 4;
    const bancaHit = q => norm(q.banca).includes(norm(preset.label).replace('instituto ', '').split(' ')[0]);
    const materias = (target?.materias?.length ? target.materias : [['Geral', 1]]);
    const weightSum = materias.reduce((a, [, w]) => a + (w || 1), 0);
    const used = new Set(), queue = [];
    const ranked = subject => all
      .map(q => ({ q, s: subjectScore(q.subject, subject) }))
      .filter(x => x.s > 0 && !used.has(String(x.q.id)))
      .sort((a, b) => (b.s - a.s) ||
        (Number(formatOk(b.q)) - Number(formatOk(a.q))) ||
        (Number(bancaHit(b.q)) - Number(bancaHit(a.q))) ||
        (Number(Number(b.q.ano) >= 2023) - Number(Number(a.q.ano) >= 2023)) ||
        (Math.random() - .5))
      .map(x => x.q);
    materias.forEach(([subject, w]) => {
      const quota = Math.max(1, Math.round(count * (w || 1) / weightSum));
      ranked(subject).slice(0, quota).forEach(q => { used.add(String(q.id)); queue.push(q); });
    });
    // completa com o melhor restante (formato certo primeiro) até o tamanho pedido
    if (queue.length < count) {
      const rest = shuffle(all.filter(q => !used.has(String(q.id))))
        .sort((a, b) => Number(formatOk(b)) - Number(formatOk(a)) || Number(bancaHit(b)) - Number(bancaHit(a)));
      for (const q of rest) { if (queue.length >= count) break; used.add(String(q.id)); queue.push(q); }
    }
    const final = shuffle(queue.slice(0, count));
    return { queue: final, preset,
      formatCount: final.filter(formatOk).length,
      bancaCount: final.filter(bancaHit).length };
  }

  function scoreExam(sim) {
    const bySubject = {};
    let hits = 0, wrong = 0, blankCount = 0;
    sim.queue.forEach((q, i) => {
      const picked = sim.answers[i];
      bySubject[q.subject] ??= { subject: q.subject, total: 0, hits: 0, wrong: 0, blank: 0 };
      const r = bySubject[q.subject]; r.total++;
      if (picked === null || picked === undefined) { blankCount++; r.blank++; }
      else if (Number(picked) === Number(q.answer)) { hits++; r.hits++; }
      else { wrong++; r.wrong++; }
    });
    const penalty = sim.preset?.penalty || 0;
    return { total: sim.queue.length, hits, wrong, blank: blankCount,
      net: hits - wrong * penalty, penalty,
      pct: sim.queue.length ? Math.round(hits / sim.queue.length * 100) : 0,
      bySubject: Object.values(bySubject).sort((a, b) => (a.hits / a.total) - (b.hits / b.total)) };
  }

  // ---------- estado da tela ----------
  let view = 'desempenho'; // desempenho | erros | simulado
  let errorFilter = 'vencidas'; // vencidas | abertas | dominadas
  let review = null; // { queue, index, picked, hits, label }
  let sim = null;    // { target, preset, queue, answers, marked, index, endsAt, startedAt, minutes, result }
  let timerId = null;

  function targets() {
    const fromStudy = window.GameGuessAcademyStudyV11?.targets?.();
    if (Array.isArray(fromStudy) && fromStudy.length) return fromStudy;
    const pe = window.GameGuessAcademyPE2027?.CONCURSOS || [];
    return [...pe, { id: 'oab1', orgao: 'OAB', cargo: 'Exame de Ordem — 1ª fase', banca: 'FGV',
      materias: [['Ética Profissional', 4], ['Direito Constitucional', 3], ['Direito Civil e Processo Civil', 4],
        ['Direito Penal', 3], ['Direito Administrativo', 2], ['Direito do Trabalho', 2]] }];
  }
  function currentTargetId() {
    try { return JSON.parse(localStorage.getItem('ggAcademyStudyV11') || '{}')?.config?.targetId || ''; }
    catch { return ''; }
  }

  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
  function bar(pct) {
    const color = pct >= 70 ? '#2a9f67' : pct >= 50 ? '#e0a63c' : '#c14b5a';
    return `<span class="gga14-bar"><i style="width:${pct}%;background:${color}"></i></span>`;
  }
  function statRows(rows, emptyMsg) {
    if (!rows.length) return `<p class="gga14-empty">${esc(emptyMsg)}</p>`;
    return rows.map(r => `<div class="gga14-row"><span class="gga14-row-name">${esc(r.name)}</span>
      ${bar(r.pct)}<b>${r.pct}%</b><small>${r.hits}/${r.total}</small></div>`).join('');
  }

  function desempenhoHtml() {
    const s = summarize(store.answers);
    const due = dueErrors().length, open = openErrors().length;
    const mastered = Object.values(store.errors).filter(e => e.mastered).length;
    if (!s.total) {
      return `<section class="gga9 gga14">
        <header class="gga9-head"><h3>📈 Desempenho</h3>
        <p>Ainda não há respostas salvas neste aparelho. Os treinos antigos não gravavam as respostas,
        então o acompanhamento <b>começa agora</b>: cada questão que você responder em Questões, Estudar,
        PE 2027, Plano, quiz das Aulas, caderno de erros ou simulado entra aqui automaticamente.</p></header>
        <div class="gga14-cards">
          <button type="button" class="gga14-card" data-gga14-go="simulado"><b>⏱️ Simulado cronometrado</b>
          <span>Prova no formato da banca do seu concurso (AOCP, Cebraspe C/E, FGV, IAUPE).</span></button>
          <button type="button" class="gga14-card" data-gga14-go="erros"><b>📕 Caderno de erros</b>
          <span>Questões erradas voltam em revisão espaçada (1/3/7/15/30 dias) até você dominar.</span></button>
        </div>
        <p class="gga14-hint">Comece por um treino na aba Questões ou Estudar e volte aqui para ver
        seu aproveitamento por matéria e assunto.</p></section>`;
    }
    const weak = s.bySubject.find(r => r.total >= 5) || s.bySubject[0];
    const sims = [...store.sims].slice(-5).reverse();
    return `<section class="gga9 gga14">
      <header class="gga9-head"><h3>📈 Desempenho</h3>
      <p>Respostas salvas neste aparelho a partir dos seus treinos, quizzes e simulados.</p></header>
      <div class="gga14-kpis">
        <article><small>QUESTÕES RESPONDIDAS</small><b>${s.total}</b><span>${s.hits} acertos • ${s.pct}%</span></article>
        <article><small>ÚLTIMOS 7 DIAS</small><b>${s.last7.pct === null ? '—' : s.last7.pct + '%'}</b><span>${s.last7.total} questões</span></article>
        <article><small>ÚLTIMOS 30 DIAS</small><b>${s.last30.pct === null ? '—' : s.last30.pct + '%'}</b><span>${s.last30.total} questões</span></article>
        <article><small>CADERNO DE ERROS</small><b>${due}</b><span>para revisar hoje • ${open} abertas • ${mastered} dominadas</span></article>
      </div>
      ${weak ? `<p class="gga14-alert">🎯 Prioridade de reforço: <b>${esc(weak.name)}</b> (${weak.pct}% em ${weak.total} questões).
        ${due ? `<button type="button" class="gga14-link" data-gga14-go="erros">Revisar os ${due} erros de hoje →</button>` : ''}</p>` : ''}
      <h4 class="gga14-h">Por matéria <small>(da mais fraca para a mais forte)</small></h4>
      ${statRows(s.bySubject, 'Sem dados por matéria ainda.')}
      <h4 class="gga14-h">Assuntos mais fracos <small>(mínimo de 3 questões)</small></h4>
      ${statRows(s.byTopic.slice(0, 10), 'Responda mais questões para o recorte por assunto aparecer (mínimo de 3 por assunto).')}
      <h4 class="gga14-h">Por banca</h4>
      ${statRows(s.byBanca, 'Sem dados por banca ainda.')}
      <h4 class="gga14-h">Simulados recentes</h4>
      ${sims.length ? sims.map(x => `<div class="gga14-row"><span class="gga14-row-name">${esc(x.label)}<small> • ${new Date(x.at).toLocaleDateString('pt-BR')}</small></span>
        ${bar(x.pct)}<b>${x.pct}%</b><small>${x.hits}/${x.total}${x.penalty ? ` • líquida ${x.net}` : ''}</small></div>`).join('')
        : '<p class="gga14-empty">Nenhum simulado cronometrado ainda. <button type="button" class="gga14-link" data-gga14-go="simulado">Fazer o primeiro →</button></p>'}
      <div class="gga9-actions">
        <button type="button" class="gga9-btn primary" data-gga14-go="simulado">⏱️ Novo simulado</button>
        <button type="button" class="gga9-btn" data-gga14-go="erros">📕 Caderno de erros (${open})</button>
      </div>
    </section>`;
  }

  // ---------- caderno de erros ----------
  function errorList() {
    const all = Object.values(store.errors);
    if (errorFilter === 'dominadas') return all.filter(e => e.mastered).sort((a, b) => b.lastAt - a.lastAt);
    if (errorFilter === 'abertas') return openErrors();
    return dueErrors();
  }
  function dueLabel(e) {
    if (e.mastered) return '✅ dominada';
    if (!e.dueAt) return 'sem revisão agendada';
    const d = Math.ceil((e.dueAt - Date.now()) / DAY);
    return d <= 0 ? '🔁 revisar hoje' : `revisão em ${d} dia${d > 1 ? 's' : ''}`;
  }
  function errosHtml() {
    if (review) return reviewHtml();
    const list = errorList();
    const counts = { vencidas: dueErrors().length, abertas: openErrors().length,
      dominadas: Object.values(store.errors).filter(e => e.mastered).length };
    return `<section class="gga9 gga14">
      <header class="gga9-head"><h3>📕 Caderno de erros</h3>
      <p>Toda questão errada entra aqui e volta em revisão espaçada (1/3/7/15/30 dias).
      Acertar 3 vezes seguidas — ou marcar como dominada — tira a questão da fila.</p></header>
      <div class="gga14-tabs" role="tablist">
        ${[['vencidas', `Revisar hoje (${counts.vencidas})`], ['abertas', `Abertas (${counts.abertas})`], ['dominadas', `Dominadas (${counts.dominadas})`]]
          .map(([id, label]) => `<button type="button" class="${errorFilter === id ? 'active' : ''}" data-gga14-efilter="${id}">${label}</button>`).join('')}
      </div>
      ${errorFilter !== 'dominadas' && list.length ? `<button type="button" class="gga11-now" id="gga14ReviewStart">
        ▶ Refazer ${errorFilter === 'vencidas' ? 'os erros de hoje' : 'todas as abertas'} (${Math.min(list.length, 20)} questões)</button>` : ''}
      ${list.length ? `<div class="gga14-errors">${list.slice(0, 50).map(e => `
        <article class="gga9-card">
          <small>${esc(e.subject)} • ${esc(e.topic)}${e.banca ? ' • ' + esc(e.banca) : ''}${e.ano ? ' • ' + e.ano : ''}
          • errou ${e.misses}x${e.streak ? ` • ${e.streak} acerto(s) seguidos` : ''} • ${dueLabel(e)}</small>
          <p>${esc(e.question)}${e.question.length >= 600 ? '…' : ''}</p>
          <div class="gga9-actions">
            ${e.mastered
              ? `<button type="button" class="gga9-btn" data-gga14-reopen="${esc(e.qid)}">Reabrir</button>`
              : `<button type="button" class="gga9-btn" data-gga14-master="${esc(e.qid)}">✅ Marcar como dominada</button>`}
            <button type="button" class="gga9-btn" data-gga14-remove="${esc(e.qid)}">Remover</button>
          </div>
        </article>`).join('')}</div>
        ${list.length > 50 ? `<p class="gga14-hint">Mostrando 50 de ${list.length}.</p>` : ''}`
      : `<p class="gga14-empty">${errorFilter === 'vencidas'
          ? (counts.abertas ? 'Nada vencido hoje. 🎉 As próximas revisões aparecem aqui no dia certo — ou refaça as abertas na aba ao lado.'
            : 'Caderno vazio por enquanto: erre uma questão em qualquer treino e ela aparece aqui para revisão espaçada.')
          : errorFilter === 'dominadas' ? 'Nenhuma questão dominada ainda. Acerte 3 vezes seguidas na revisão para dominar.'
          : 'Nenhum erro aberto. Continue treinando!'}</p>`}
    </section>`;
  }

  function startReview() {
    const byId = poolById();
    const queue = errorList().map(e => byId.get(e.qid)).filter(Boolean).slice(0, 20);
    if (!queue.length) { alert('Essas questões não estão mais no banco carregado.'); return; }
    review = { queue, index: 0, picked: null, hits: 0 };
    render();
  }
  function reviewHtml() {
    const q = review.queue[review.index];
    if (!q) return `<section class="gga9 gga14"><article class="gga9-card">
      <h4>📕 Revisão concluída: ${review.hits}/${review.queue.length} acertos</h4>
      <p>Quem você acertou avança na revisão espaçada (3 acertos seguidos = dominada);
      quem errou volta amanhã.</p>
      <button type="button" class="gga11-now" id="gga14ReviewBack">Voltar ao caderno</button></article></section>`;
    return `<section class="gga9 gga14"><article class="gga9-question">
      <small>Revisão de erros • questão ${review.index + 1} de ${review.queue.length} • ${esc(q.subject)} • ${esc(q.topic)} • ${esc(q.banca)}${q.ano ? ' • ' + q.ano : ''}</small>
      <div class="gga11-bar"><i style="width:${Math.round(review.index / review.queue.length * 100)}%"></i></div>
      <h4>${esc(q.question)}</h4>
      <div class="gga9-options">${q.options.map((o, i) => {
        let cls = '';
        if (review.picked !== null) cls = i === q.answer ? ' right' : (i === review.picked ? ' wrong' : '');
        return `<button type="button" class="gga9-option${cls}" data-gga14-ropt="${i}" ${review.picked !== null ? 'disabled' : ''}><b>${letters[i]}</b> ${esc(o)}</button>`;
      }).join('')}</div>
      ${review.picked !== null ? `<div class="gga9-explain"><b>${review.picked === q.answer ? '✅ Correto!' : '❌ Gabarito: ' + letters[q.answer] + '.'}</b>
        <p>${esc(q.explanation || 'Compare com o fundamento da alternativa correta.')}</p>
        ${q.sourceUrl ? `<a href="${esc(q.sourceUrl)}" target="_blank" rel="noopener">Fonte oficial</a>` : ''}</div>
      <button type="button" class="gga11-now" id="gga14ReviewNext">${review.index + 1 >= review.queue.length ? 'Ver resultado' : 'Próxima questão'}</button>` : ''}
      <p><button type="button" class="gga9-btn" id="gga14ReviewBack">Sair da revisão</button></p>
    </article></section>`;
  }

  // ---------- simulado cronometrado ----------
  function fmtClock(ms) {
    const s = Math.max(0, Math.round(ms / 1000));
    const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
    return (h ? h + ':' : '') + String(m).padStart(2, '0') + ':' + String(sec).padStart(2, '0');
  }
  function simuladoSetupHtml() {
    const list = targets();
    const current = currentTargetId();
    const saved = store.activeSim;
    return `<section class="gga9 gga14">
      <header class="gga9-head"><h3>⏱️ Simulado cronometrado</h3>
      <p>Prova no formato típico da banca do concurso escolhido, com matérias pelo peso do edital,
      preferência por questões da banca e recentes (2023+). O resultado entra no desempenho e os erros vão para o caderno.</p></header>
      ${saved ? `<article class="gga9-card gga14-resume"><h4>Simulado em andamento</h4>
        <p>${esc(saved.label)} • ${saved.answers.filter(a => a !== null && a !== undefined).length}/${saved.queueIds.length} respondidas
        • termina às ${new Date(saved.endsAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</p>
        <div class="gga9-actions"><button type="button" class="gga9-btn primary" id="gga14SimResume">Retomar</button>
        <button type="button" class="gga9-btn" id="gga14SimDiscard">Descartar</button></div></article>` : ''}
      <form class="gga11-form" id="gga14SimForm">
        <label class="gga9-field gga11-wide"><span>Concurso</span>
          <select id="gga14SimTarget">${list.map(t => `<option value="${esc(t.id)}"${t.id === current ? ' selected' : ''}>
            ${esc(t.orgao)} — ${esc(t.cargo)} • Banca: ${esc(t.banca || 'a definir')}</option>`).join('')}</select></label>
        <label class="gga9-field"><span>Tamanho</span>
          <select id="gga14SimSize">
            <option value="full">Completo (formato da banca)</option>
            <option value="40">Médio — 40 questões</option>
            <option value="20">Rápido — 20 questões</option>
          </select></label>
        <label class="gga9-field"><span>Banca (formato)</span>
          <select id="gga14SimBanca">${Object.keys(BANCAS).map(b => `<option value="${esc(b)}">${esc(BANCAS[b].label)}</option>`).join('')}</select></label>
        <p class="gga14-hint gga11-wide" id="gga14SimNote"></p>
        <button type="button" class="gga11-now gga11-wide" id="gga14SimStart">▶ Começar simulado</button>
      </form>
      <p class="gga14-hint">Sem correção durante a prova, como no dia: você pode navegar, marcar para rever
      ${''}e deixar em branco. O cronômetro continua se você sair da aba — e a prova fica salva neste aparelho para retomar.</p>
    </section>`;
  }

  function simNote() {
    const t = targets().find(x => x.id === $('gga14SimTarget')?.value);
    const preset = BANCAS[$('gga14SimBanca')?.value] || bancaPreset(t?.banca);
    const size = $('gga14SimSize')?.value;
    const count = size === 'full' ? preset.questions : Number(size);
    const minutes = Math.round(preset.minutes * count / preset.questions);
    const note = $('gga14SimNote');
    if (note) note.innerHTML = `<b>${count} questões em ${fmtClock(minutes * 60000)}</b> • ${esc(preset.note)}
      Matérias: ${esc((t?.materias || []).map(([m, w]) => `${m} (peso ${w})`).join(' • '))}.`;
    return { target: t, preset, count, minutes };
  }

  function startSim() {
    const { target, preset, count, minutes } = simNote();
    if (!target) return;
    const built = buildExam({ ...target, banca: preset.label }, count);
    if (!built.queue.length) { alert('Ainda não há questões no banco para montar esse simulado.'); return; }
    sim = { label: `Simulado ${target.orgao} (${preset.label})`, targetId: target.id,
      preset, queue: built.queue, answers: Array(built.queue.length).fill(null),
      marked: {}, index: 0, startedAt: Date.now(), endsAt: Date.now() + minutes * 60000,
      minutes, result: null, formatCount: built.formatCount, bancaCount: built.bancaCount };
    persistSim(); render(); startTimer();
  }
  function persistSim() {
    if (!sim || sim.result) { store.activeSim = null; }
    else store.activeSim = { label: sim.label, targetId: sim.targetId, preset: sim.preset,
      queueIds: sim.queue.map(q => String(q.id)), answers: sim.answers, marked: sim.marked,
      index: sim.index, startedAt: sim.startedAt, endsAt: sim.endsAt, minutes: sim.minutes,
      formatCount: sim.formatCount, bancaCount: sim.bancaCount };
    save();
  }
  function resumeSim() {
    const saved = store.activeSim; if (!saved) return;
    const byId = poolById();
    const queue = saved.queueIds.map(id => byId.get(id)).filter(Boolean);
    if (!queue.length) { store.activeSim = null; save(); render(); return; }
    sim = { ...saved, queue, result: null };
    if (Date.now() >= sim.endsAt) { finishSim(true); return; }
    render(); startTimer();
  }
  function startTimer() {
    stopTimer();
    timerId = setInterval(() => {
      const el = $('gga14Clock');
      if (!sim || sim.result) { stopTimer(); return; }
      const left = sim.endsAt - Date.now();
      if (el) { el.textContent = '⏱️ ' + fmtClock(left); el.classList.toggle('urgent', left < 5 * 60000); }
      if (left <= 0) { stopTimer(); finishSim(true); }
    }, 500);
  }
  function stopTimer() { if (timerId) clearInterval(timerId); timerId = null; }

  function finishSim(timeUp) {
    if (!sim || sim.result) return;
    stopTimer();
    sim.result = { ...scoreExam(sim), timeUp: !!timeUp,
      seconds: Math.round((Math.min(Date.now(), sim.endsAt) - sim.startedAt) / 1000) };
    sim.queue.forEach((q, i) => { if (sim.answers[i] !== null && sim.answers[i] !== undefined) record(q, sim.answers[i], 'simulado'); });
    store.sims.push({ at: Date.now(), label: sim.label, total: sim.result.total, hits: sim.result.hits,
      wrong: sim.result.wrong, blank: sim.result.blank, net: sim.result.net,
      penalty: sim.result.penalty, pct: sim.result.pct, seconds: sim.result.seconds });
    store.sims = store.sims.slice(-50);
    store.activeSim = null; save();
    render();
  }

  function simuladoHtml() {
    if (!sim) return simuladoSetupHtml();
    if (sim.result) {
      const r = sim.result;
      return `<section class="gga9 gga14"><article class="gga9-card">
        <h4>${esc(sim.label)} — ${r.timeUp ? 'tempo esgotado! ' : ''}resultado</h4>
        <div class="gga14-kpis">
          <article><small>ACERTOS</small><b>${r.hits}/${r.total}</b><span>${r.pct}% da prova</span></article>
          <article><small>ERROS / EM BRANCO</small><b>${r.wrong} / ${r.blank}</b><span>${r.penalty ? `nota líquida Cebraspe: ${r.net}` : 'sem penalidade'}</span></article>
          <article><small>TEMPO USADO</small><b>${fmtClock(r.seconds * 1000)}</b><span>de ${fmtClock(sim.minutes * 60000)}</span></article>
        </div>
        <h4 class="gga14-h">Resultado por matéria</h4>
        ${r.bySubject.map(x => `<div class="gga14-row"><span class="gga14-row-name">${esc(x.subject)}</span>
          ${bar(Math.round(x.hits / x.total * 100))}<b>${x.hits}/${x.total}</b>
          <small>${x.wrong} erro(s)${x.blank ? ` • ${x.blank} em branco` : ''}</small></div>`).join('')}
        <p class="gga14-hint">As respostas entraram no seu desempenho e os erros foram para o caderno
        (revisão amanhã). ${r.blank ? 'Questões em branco não contam como erro no caderno.' : ''}</p>
        <div class="gga9-actions">
          <button type="button" class="gga9-btn primary" data-gga14-go="erros">📕 Revisar erros</button>
          <button type="button" class="gga9-btn" data-gga14-go="desempenho">📈 Ver desempenho</button>
          <button type="button" class="gga9-btn" id="gga14SimAgain">Novo simulado</button>
        </div></article></section>`;
    }
    const q = sim.queue[sim.index];
    const answered = sim.answers.filter(a => a !== null && a !== undefined).length;
    return `<section class="gga9 gga14">
      <div class="gga14-simhead">
        <b>${esc(sim.label)}</b>
        <span id="gga14Clock" class="${sim.endsAt - Date.now() < 5 * 60000 ? 'urgent' : ''}">⏱️ ${fmtClock(sim.endsAt - Date.now())}</span>
        <span>${answered}/${sim.queue.length} respondidas</span>
      </div>
      ${sim.formatCount < sim.queue.length ? `<p class="gga14-hint">⚠️ O banco ainda não tem ${sim.queue.length} questões no formato exato desta banca:
        ${sim.formatCount} estão no formato e o restante completa a prova com questões das matérias do edital.</p>` : ''}
      <details class="gga14-map"><summary>Mapa da prova (${answered}/${sim.queue.length})</summary>
        <div class="gga14-mapgrid">${sim.queue.map((_, i) => `<button type="button"
          class="${i === sim.index ? 'current' : ''}${sim.answers[i] !== null && sim.answers[i] !== undefined ? ' done' : ''}${sim.marked[i] ? ' marked' : ''}"
          data-gga14-goto="${i}">${i + 1}</button>`).join('')}</div>
        <small>Verde: respondida • Amarelo: marcada para rever</small></details>
      <article class="gga9-question">
        <small>Questão ${sim.index + 1} de ${sim.queue.length} • ${esc(q.subject)} • ${esc(q.topic)} • ${esc(q.banca)}${q.ano ? ' • ' + q.ano : ''}${Number(q.ano) >= 2023 ? ' • 🔥 recente' : ''}</small>
        <h4>${esc(q.question)}</h4>
        <div class="gga9-options">${q.options.map((o, i) => `<button type="button"
          class="gga9-option${sim.answers[sim.index] === i ? ' picked' : ''}" data-gga14-sopt="${i}">
          <b>${letters[i]}</b> ${esc(o)}</button>`).join('')}</div>
        <div class="gga14-simnav">
          <button type="button" class="gga9-btn" id="gga14SimPrev" ${!sim.index ? 'disabled' : ''}>← Anterior</button>
          <button type="button" class="gga9-btn" id="gga14SimMark">${sim.marked[sim.index] ? '★ Marcada' : '☆ Marcar p/ rever'}</button>
          ${sim.answers[sim.index] !== null && sim.answers[sim.index] !== undefined
            ? '<button type="button" class="gga9-btn" id="gga14SimClear">Deixar em branco</button>' : ''}
          <button type="button" class="gga9-btn" id="gga14SimNext" ${sim.index >= sim.queue.length - 1 ? 'disabled' : ''}>Próxima →</button>
        </div>
        <button type="button" class="gga11-now" id="gga14SimFinish">Finalizar e corrigir (${answered}/${sim.queue.length})</button>
        <p><button type="button" class="gga9-btn" id="gga14SimLeave">Sair (a prova fica salva para retomar)</button></p>
      </article></section>`;
  }

  // ---------- render / navegação ----------
  function render() {
    const c = $('gga3Content'); if (!c) return;
    const sub = `<div class="gga14-tabs gga14-subnav" role="tablist">
      ${[['desempenho', '📈 Desempenho'], ['erros', `📕 Erros${dueErrors().length ? ' (' + dueErrors().length + ')' : ''}`], ['simulado', '⏱️ Simulado']]
        .map(([id, label]) => `<button type="button" class="${view === id ? 'active' : ''}" data-gga14-view="${id}">${label}</button>`).join('')}
    </div>`;
    c.innerHTML = sub + (view === 'erros' ? errosHtml() : view === 'simulado' ? simuladoHtml() : desempenhoHtml());
    bind();
    if (view === 'simulado' && sim && !sim.result) startTimer(); else stopTimer();
  }

  function bind() {
    document.querySelectorAll('[data-gga14-view]').forEach(b => b.addEventListener('click', () => {
      view = b.dataset.gga14View; if (view !== 'erros') review = null; render();
    }));
    document.querySelectorAll('[data-gga14-go]').forEach(b => b.addEventListener('click', () => {
      view = b.dataset.gga14Go; if (view === 'simulado' && sim?.result) sim = null; render();
      $('gga3Content')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
    document.querySelectorAll('[data-gga14-efilter]').forEach(b => b.addEventListener('click', () => {
      errorFilter = b.dataset.gga14Efilter; render();
    }));
    $('gga14ReviewStart')?.addEventListener('click', startReview);
    document.querySelectorAll('[data-gga14-ropt]').forEach(b => b.addEventListener('click', () => {
      review.picked = Number(b.dataset.gga14Ropt);
      const q = review.queue[review.index];
      if (record(q, review.picked, 'caderno-de-erros')) review.hits++;
      render();
    }));
    $('gga14ReviewNext')?.addEventListener('click', () => { review.index++; review.picked = null; render(); });
    $('gga14ReviewBack')?.addEventListener('click', () => { review = null; render(); });
    document.querySelectorAll('[data-gga14-master]').forEach(b => b.addEventListener('click', () => {
      const e = store.errors[b.dataset.gga14Master];
      if (e) { e.mastered = true; e.dueAt = null; save(); render(); }
    }));
    document.querySelectorAll('[data-gga14-reopen]').forEach(b => b.addEventListener('click', () => {
      const e = store.errors[b.dataset.gga14Reopen];
      if (e) { e.mastered = false; e.streak = 0; e.dueAt = Date.now(); save(); errorFilter = 'vencidas'; render(); }
    }));
    document.querySelectorAll('[data-gga14-remove]').forEach(b => b.addEventListener('click', () => {
      delete store.errors[b.dataset.gga14Remove]; save(); render();
    }));
    // simulado: configuração
    const syncBanca = () => {
      const t = targets().find(x => x.id === $('gga14SimTarget')?.value);
      const preset = bancaPreset(t?.banca);
      const sel = $('gga14SimBanca');
      if (sel) sel.value = Object.keys(BANCAS).find(k => BANCAS[k] === preset) || 'Outra';
      simNote();
    };
    $('gga14SimTarget')?.addEventListener('change', syncBanca);
    $('gga14SimBanca')?.addEventListener('change', simNote);
    $('gga14SimSize')?.addEventListener('change', simNote);
    if ($('gga14SimTarget')) syncBanca();
    $('gga14SimStart')?.addEventListener('click', startSim);
    $('gga14SimResume')?.addEventListener('click', resumeSim);
    $('gga14SimDiscard')?.addEventListener('click', () => { store.activeSim = null; save(); render(); });
    $('gga14SimAgain')?.addEventListener('click', () => { sim = null; render(); });
    // simulado: prova
    document.querySelectorAll('[data-gga14-sopt]').forEach(b => b.addEventListener('click', () => {
      sim.answers[sim.index] = Number(b.dataset.gga14Sopt); persistSim(); render();
    }));
    document.querySelectorAll('[data-gga14-goto]').forEach(b => b.addEventListener('click', () => {
      sim.index = Number(b.dataset.gga14Goto); persistSim(); render();
    }));
    $('gga14SimPrev')?.addEventListener('click', () => { sim.index--; persistSim(); render(); });
    $('gga14SimNext')?.addEventListener('click', () => { sim.index++; persistSim(); render(); });
    $('gga14SimMark')?.addEventListener('click', () => {
      sim.marked[sim.index] = !sim.marked[sim.index]; persistSim(); render();
    });
    $('gga14SimClear')?.addEventListener('click', () => { sim.answers[sim.index] = null; persistSim(); render(); });
    $('gga14SimLeave')?.addEventListener('click', () => { persistSim(); sim = null; render(); });
    $('gga14SimFinish')?.addEventListener('click', () => {
      const blankCount = sim.answers.filter(a => a === null || a === undefined).length;
      if (blankCount && !confirm(`Ainda há ${blankCount} questão(ões) em branco. Finalizar mesmo assim?`)) return;
      finishSim(false);
    });
  }

  function updateBadge() {
    const b = document.querySelector('[data-gga14-tab]');
    if (!b) return;
    const due = dueErrors().length;
    const html = `<span>📈</span>Desempenho${due ? ` <em class="gga14-badge">${due}</em>` : ''}`;
    // só reescreve se mudou: mount() roda a cada mutação do DOM e reescrever
    // igual disparava o MutationObserver em loop infinito (travava a Academia)
    if (b.innerHTML !== html) b.innerHTML = html;
  }

  function mount() {
    const nav = document.querySelector('#academyScreen #gga6Nav');
    if (!nav || document.querySelector('[data-gga14-tab]')) { updateBadge(); return; }
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.gga14Tab = 'progress';
    b.addEventListener('click', () => {
      document.querySelectorAll('#academyScreen .gga3-tabs button, [data-gga6-tab], [data-gga9-tab], [data-gga10-tab], [data-gga11-tab], [data-pe27-tab], [data-gga13-tab]')
        .forEach(x => x.classList.toggle('active', x === b));
      review = null; render();
    });
    nav.appendChild(b);
    updateBadge();
  }
  if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined' && document.documentElement) {
    new MutationObserver(mount).observe(document.documentElement, { childList: true, subtree: true });
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', mount);
    // sair da aba Desempenho limpa o active (mesmo padrão das outras abas)
    document.addEventListener('click', e => {
      const btn = e.target.closest?.('#academyScreen #gga6Nav button, #academyScreen .gga3-tabs button');
      if (btn && !btn.dataset.gga14Tab) document.querySelector('[data-gga14-tab]')?.classList.remove('active');
    });
  }

  window.GameGuessAcademyProgressV14 = {
    record, render, summarize, dueErrors, openErrors, bancaPreset, BANCAS,
    open: (v) => { if (v) view = v; document.querySelector('[data-gga14-tab]')?.click(); },
    _test: { KEY, REVIEW_DAYS, buildExam, scoreExam, getStore: () => store,
      reset: () => { store = blank(); sim = null; review = null; save(); } }
  };
})();
