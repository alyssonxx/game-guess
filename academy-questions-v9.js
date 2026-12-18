(() => {
  'use strict';
  // Academia V9 — Banco de questões com filtros (matéria, assunto, banca, nível, curso/cargo)
  const $ = id => document.getElementById(id);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  // Taxonomia oficial. Questões novas devem usar estes valores.
  const TAXONOMY = {
    bancas: ['Autoral Game Guess', 'Cebraspe', 'FGV', 'FCC', 'Vunesp', 'IBFC', 'Instituto AOCP', 'Quadrix', 'Consulplan', 'Fundatec', 'Outra'],
    niveis: ['Fundamental', 'Médio', 'Técnico', 'Superior'],
    cursos: ['Base geral', 'Administrativo', 'TI / Suporte', 'Policial', 'Fiscal', 'Tribunais', 'Saúde', 'Educação', 'Bancário', 'Jurídico'],
    dificuldades: ['Fácil', 'Média', 'Alta']
  };

  function answerIndex(q) {
    if (!q || q.answer === null || q.answer === undefined || q.answer === '') return null;
    if (Number.isInteger(q.answer)) return q.answer >= 0 && q.answer < (q.options || []).length ? q.answer : null;
    const value = String(q.answer).trim().toUpperCase();
    if (/^[A-F]$/.test(value)) { const index=value.charCodeAt(0)-65; return index < (q.options||[]).length ? index : null; }
    const n=Number(value); return Number.isInteger(n)&&n>=0&&n<(q.options||[]).length?n:null;
  }
  function practiceable(q) {
    return answerIndex(q)!==null && q.reviewStatus!=='pending_review' && q.answerStatus!=='needs_resolution' && q.answerStatus!=='needs_explanation' && q.answerStatus!=='annulled' && String(q.explanation||'').trim().length>0;
  }

  function rawPool() {
    const pools = [
      window.GameGuessAcademyContentV5?.questions,
      window.GameGuessAcademyFocusV6?.questions,
      window.GameGuessAcademyV7Content?.questions,
      window.GameGuessAcademyV8Content?.questions
    ];
    const seen = new Map();
    pools.flatMap(p => Array.isArray(p) ? p : []).forEach(q => {
      if (!q || !q.id || seen.has(q.id)) return;
      seen.set(q.id, {
        id: String(q.id),
        subject: q.subject || 'Geral',
        topic: q.topic || 'Geral',
        level: q.level || 'Médio',
        difficulty: q.difficulty || 'Média',
        banca: q.banca || 'Autoral Game Guess',
        curso: q.curso || q.course || 'Base geral',
        cargo: q.cargo || '',
        orgao: q.orgao || '',
        ano: q.ano || q.year || null,
        question: q.question || '',
        options: Array.isArray(q.options) ? q.options : [],
        answer: answerIndex(q),
        answerStatus: q.answerStatus || (q.answer===null||q.answer===undefined?'needs_resolution':'provided_unverified'),
        optionExplanations: Array.isArray(q.optionExplanations) ? q.optionExplanations : [],
        reviewStatus: q.reviewStatus || '',
        origin: q.origin || '',
        contest: q.contest || '',
        year: q.year || q.ano || null,
        bank: q.bank || '',
        explanation: q.explanation || '',
        source: q.source || '',
        sourceUrl: q.sourceUrl || ''
      });
    });
    return [...seen.values()];
  }

  const state = { filters: { subject: '', topic: '', banca: '', level: '', curso: '', difficulty: '', search: '' }, queue: [], index: 0, picked: null, hits: 0, done: 0 };

  function facets(pool) {
    const uniq = key => [...new Set(pool.map(q => q[key]).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
    return { subjects: uniq('subject'), topics: uniq('topic'), bancas: uniq('banca'), levels: uniq('level'), cursos: uniq('curso'), difficulties: uniq('difficulty') };
  }

  function applyFilters(pool) {
    const f = state.filters, term = norm(f.search);
    return pool.filter(q =>
      (!f.subject || q.subject === f.subject) &&
      (!f.topic || q.topic === f.topic) &&
      (!f.banca || q.banca === f.banca) &&
      (!f.level || q.level === f.level) &&
      (!f.curso || q.curso === f.curso) &&
      (!f.difficulty || q.difficulty === f.difficulty) &&
      (!term || norm(q.question + ' ' + q.subject + ' ' + q.topic).includes(term))
    );
  }

  function selectHtml(id, label, values, current) {
    return `<label class="gga9-field"><span>${label}</span><select id="${id}"><option value="">Todas</option>` +
      values.map(v => `<option value="${esc(v)}"${v === current ? ' selected' : ''}>${esc(v)}</option>`).join('') + '</select></label>';
  }

  function render() {
    const c = $('gga3Content'); if (!c) return;
    const pool = rawPool(), f = facets(pool), list = applyFilters(pool);
    const practiceList = list.filter(practiceable);
    const pendingCount = list.length - practiceList.length;
    const topics = state.filters.subject ? [...new Set(pool.filter(q => q.subject === state.filters.subject).map(q => q.topic))].sort() : f.topics;
    let html = `<section class="gga9">
      <header class="gga9-head"><h3>🧠 Banco de questões</h3><p>${list.length} de ${pool.length} questões com os filtros atuais. ${practiceList.length} prontas para treino; ${pendingCount} aguardam gabarito, explicação ou revisão.</p></header>
      <div class="gga9-filters">
        ${selectHtml('gga9Subject', 'Matéria', f.subjects, state.filters.subject)}
        ${selectHtml('gga9Topic', 'Assunto', topics, state.filters.topic)}
        ${selectHtml('gga9Banca', 'Banca', f.bancas, state.filters.banca)}
        ${selectHtml('gga9Level', 'Nível', f.levels, state.filters.level)}
        ${selectHtml('gga9Curso', 'Curso / área', f.cursos, state.filters.curso)}
        ${selectHtml('gga9Difficulty', 'Dificuldade', f.difficulties, state.filters.difficulty)}
        <label class="gga9-field gga9-search"><span>Buscar no enunciado</span><input id="gga9Search" type="search" value="${esc(state.filters.search)}" placeholder="Ex.: crase, DHCP, licitação"></label>
      </div>
      <div class="gga9-actions">
        <button type="button" class="gga9-btn primary" id="gga9Start" ${practiceList.length ? '' : 'disabled'}>Treinar com ${Math.min(practiceList.length, 10)} questões</button>
        <button type="button" class="gga9-btn" id="gga9Clear">Limpar filtros</button>
        <span class="gga9-score">${state.done ? `Sessão: ${state.hits}/${state.done} acertos` : ''}</span>
      </div>
      <div id="gga9Stage">${stageHtml(list)}</div>
    </section>`;
    c.innerHTML = html;
    bind(list);
  }

  function stageHtml(list) {
    if (!state.queue.length) {
      return list.length
        ? `<div class="gga9-list">${list.slice(0, 20).map(q => `<article class="gga9-card"><small>${esc(q.subject)} • ${esc(q.topic)} • ${esc(q.banca)} • ${esc(q.level)}${q.ano ? ' • ' + q.ano : ''}</small><p>${esc(q.question)}</p>${practiceable(q)?'':'<b class="gga9-pending-key">Gabarito / explicação pendente — não entra nos simulados</b>'}</article>`).join('')}${list.length > 20 ? `<p class="gga9-more">Mostrando 20 de ${list.length}. Use os filtros ou inicie o treino.</p>` : ''}</div>`
        : '<p class="gga9-empty">Nenhuma questão com esses filtros ainda. Limpe um filtro ou aguarde novas questões dessa banca/curso.</p>';
    }
    const q = state.queue[state.index];
    if (!q) return `<div class="gga9-done"><h4>Treino concluído</h4><p>Você acertou ${state.hits} de ${state.done} questões.</p><button type="button" class="gga9-btn primary" id="gga9Again">Voltar aos filtros</button></div>`;
    const letters = ['A', 'B', 'C', 'D', 'E'];
    return `<article class="gga9-question">
      <small>Questão ${state.index + 1} de ${state.queue.length} • ${esc(q.subject)} • ${esc(q.topic)} • ${esc(q.banca)} • ${esc(q.level)} • ${esc(q.difficulty)}</small>
      <h4>${esc(q.question)}</h4>
      <div class="gga9-options">${q.options.map((o, i) => {
        let cls = '';
        if (state.picked !== null) cls = i === q.answer ? ' right' : (i === state.picked ? ' wrong' : '');
        return `<button type="button" class="gga9-option${cls}" data-gga9-opt="${i}" ${state.picked !== null ? 'disabled' : ''}><b>${letters[i]}</b> ${esc(o)}</button>`;
      }).join('')}</div>
      ${state.picked !== null ? `<div class="gga9-explain"><b>${state.picked === q.answer ? '✅ Correto!' : '❌ Não foi dessa vez.'}</b><p>${esc(q.explanation)}</p>${q.sourceUrl ? `<a href="${esc(q.sourceUrl)}" target="_blank" rel="noopener">Fonte oficial</a>` : ''}</div>
      <button type="button" class="gga9-btn primary" id="gga9Next">${state.index + 1 >= state.queue.length ? 'Ver resultado' : 'Próxima questão'}</button>` : ''}
    </article>`;
  }

  function bind(list) {
    const map = { gga9Subject: 'subject', gga9Topic: 'topic', gga9Banca: 'banca', gga9Level: 'level', gga9Curso: 'curso', gga9Difficulty: 'difficulty' };
    Object.entries(map).forEach(([id, key]) => $(id)?.addEventListener('change', e => {
      state.filters[key] = e.target.value;
      if (key === 'subject') state.filters.topic = '';
      state.queue = []; state.index = 0; state.picked = null;
      render();
    }));
    $('gga9Search')?.addEventListener('input', e => { state.filters.search = e.target.value; state.queue = []; render(); const s = $('gga9Search'); s.focus(); s.setSelectionRange(s.value.length, s.value.length); });
    $('gga9Clear')?.addEventListener('click', () => { state.filters = { subject: '', topic: '', banca: '', level: '', curso: '', difficulty: '', search: '' }; state.queue = []; render(); });
    $('gga9Start')?.addEventListener('click', () => {
      state.queue = [...list.filter(practiceable)].sort(() => Math.random() - 0.5).slice(0, 10);
      state.index = 0; state.picked = null; state.hits = 0; state.done = 0;
      render();
    });
    document.querySelectorAll('[data-gga9-opt]').forEach(b => b.addEventListener('click', () => {
      const q = state.queue[state.index];
      state.picked = Number(b.dataset.gga9Opt);
      state.done++; if (state.picked === q.answer) state.hits++;
      render();
    }));
    $('gga9Next')?.addEventListener('click', () => { state.index++; state.picked = null; render(); });
    $('gga9Again')?.addEventListener('click', () => { state.queue = []; state.index = 0; render(); });
  }

  function mount() {
    const nav = document.querySelector('#academyScreen #gga6Nav') || document.querySelector('#academyScreen .gga3-tabs');
    if (!nav || document.querySelector('[data-gga9-tab]')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.gga9Tab = 'questions';
    b.innerHTML = nav.id === 'gga6Nav' ? '<span>🧠</span>Questões' : 'Questões';
    b.addEventListener('click', () => {
      document.querySelectorAll('#academyScreen .gga3-tabs button, [data-gga6-tab]').forEach(x => x.classList.toggle('active', x === b));
      render();
    });
    nav.appendChild(b);
  }

  new MutationObserver(mount).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', mount);
  window.GameGuessAcademyQuestionsV9 = { TAXONOMY, pool: rawPool, filter: applyFilters, render };
})();
