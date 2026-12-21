(() => {
  'use strict';
  // Academia V9 — Banco de questões com filtros (matéria, assunto, banca, nível, curso/cargo)
  const $ = id => document.getElementById(id);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  // Taxonomia-semente (grafia preferida p/ questões novas). O filtro de bancas
  // NÃO usa esta lista: é gerado do pool real (bancaFacets), então banca nova
  // importada aparece sozinha, com contagem, sem editar código.
  const TAXONOMY = {
    bancas: ['Autoral Game Guess', 'Cebraspe', 'FGV', 'FCC', 'Vunesp', 'IBFC', 'Instituto AOCP', 'Quadrix', 'Consulplan', 'Fundatec', 'Outra'],
    niveis: ['Fundamental', 'Médio', 'Técnico', 'Superior'],
    cursos: ['Base geral', 'Administrativo', 'TI / Suporte', 'Policial', 'Fiscal', 'Tribunais', 'Saúde', 'Educação', 'Bancário', 'Jurídico'],
    dificuldades: ['Fácil', 'Média', 'Alta']
  };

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
        banca: String(q.banca || '').trim() || 'Autoral Game Guess',
        curso: q.curso || q.course || 'Base geral',
        cargo: q.cargo || '',
        orgao: q.orgao || '',
        ano: q.ano || q.year || null,
        question: q.question || '',
        options: Array.isArray(q.options) ? q.options : [],
        answer: Number(q.answer) || 0,
        explanation: q.explanation || '',
        source: q.source || '',
        sourceUrl: q.sourceUrl || ''
      });
    });
    return [...seen.values()];
  }

  const state = { filters: { subject: '', topic: '', banca: '', level: '', curso: '', difficulty: '', periodo: '', search: '' }, queue: [], index: 0, picked: null, hits: 0, done: 0 };

  // Taxonomia de bancas gerada do banco: só bancas presentes no pool, com
  // contagem, ordenadas por nº de questões (desempate alfabético pt-BR).
  // O value continua sendo a string exata da questão, então applyFilters e
  // state.filters.banca não mudam. Variantes de grafia (ex.: 'ADM&TEC' x
  // 'Instituto ADM&TEC') NÃO são fundidas aqui de propósito: fundir mudaria
  // o agrupamento do filtro; canonicalizar é decisão à parte, nos bancos.
  // `current` fora do pool entra com 0 p/ a seleção nunca ficar invisível.
  function bancaFacets(pool, current) {
    const counts = new Map();
    (Array.isArray(pool) ? pool : rawPool()).forEach(q => {
      const banca = String(q?.banca || '').trim() || 'Autoral Game Guess';
      counts.set(banca, (counts.get(banca) || 0) + 1);
    });
    if (current && !counts.has(current)) counts.set(current, 0);
    return [...counts.entries()]
      .map(([value, count]) => ({ value, count, label: `${value} (${count.toLocaleString('pt-BR')})` }))
      .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value, 'pt-BR'));
  }

  function facets(pool) {
    const uniq = key => [...new Set(pool.map(q => q[key]).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
    return { subjects: uniq('subject'), topics: uniq('topic'), bancas: bancaFacets(pool, state.filters.banca), levels: uniq('level'), cursos: uniq('curso'), difficulties: uniq('difficulty') };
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
      (!f.periodo || (f.periodo === 'recentes' ? Number(q.ano) >= 2023 : f.periodo === '2020' ? Number(q.ano) >= 2020 : Number(q.ano) > 0 && Number(q.ano) <= 2019)) &&
      (!term || norm(q.question + ' ' + q.subject + ' ' + q.topic).includes(term))
    );
  }

  // values: strings (demais filtros) ou {value,label} (bancas, com contagem).
  function selectHtml(id, label, values, current, allLabel = 'Todas') {
    return `<label class="gga9-field"><span>${label}</span><select id="${id}"><option value="">${esc(allLabel)}</option>` +
      values.map(v => {
        const value = typeof v === 'string' ? v : v.value;
        const text = typeof v === 'string' ? v : (v.label || v.value);
        return `<option value="${esc(value)}"${value === current ? ' selected' : ''}>${esc(text)}</option>`;
      }).join('') + '</select></label>';
  }

  function render() {
    const c = $('gga3Content'); if (!c) return;
    const pool = rawPool(), f = facets(pool), list = applyFilters(pool);
    const topics = state.filters.subject ? [...new Set(pool.filter(q => q.subject === state.filters.subject).map(q => q.topic))].sort() : f.topics;
    let html = `<section class="gga9">
      <header class="gga9-head"><h3>🧠 Banco de questões</h3><p>${list.length} de ${pool.length} questões com os filtros atuais.</p></header>
      <div class="gga9-filters">
        ${selectHtml('gga9Subject', 'Matéria', f.subjects, state.filters.subject)}
        ${selectHtml('gga9Topic', 'Assunto', topics, state.filters.topic)}
        ${selectHtml('gga9Banca', 'Banca', f.bancas, state.filters.banca, `Todas (${pool.length.toLocaleString('pt-BR')})`)}
        ${selectHtml('gga9Level', 'Nível', f.levels, state.filters.level)}
        ${selectHtml('gga9Curso', 'Curso / área', f.cursos, state.filters.curso)}
        ${selectHtml('gga9Difficulty', 'Dificuldade', f.difficulties, state.filters.difficulty)}
        <label class="gga9-field"><span>Período</span><select id="gga9Periodo"><option value="">Todas</option><option value="recentes"${state.filters.periodo==='recentes'?' selected':''}>🔥 Recentes (2023+)</option><option value="2020"${state.filters.periodo==='2020'?' selected':''}>2020 em diante</option><option value="antigas"${state.filters.periodo==='antigas'?' selected':''}>Até 2019</option></select></label>
        <label class="gga9-field gga9-search"><span>Buscar no enunciado</span><input id="gga9Search" type="search" value="${esc(state.filters.search)}" placeholder="Ex.: crase, DHCP, licitação"></label>
      </div>
      <div class="gga9-actions">
        <button type="button" class="gga9-btn primary" id="gga9Start" ${list.length ? '' : 'disabled'}>Treinar com ${Math.min(list.length, 10)} questões</button>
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
        ? `<div class="gga9-list">${list.slice(0, 20).map(q => `<article class="gga9-card"><small>${esc(q.subject)} • ${esc(q.topic)} • ${esc(q.banca)} • ${esc(q.level)}${q.ano ? ' • ' + q.ano : ''}${Number(q.ano) >= 2023 ? ' • 🔥 recente' : ''}</small><p>${esc(q.question)}</p></article>`).join('')}${list.length > 20 ? `<p class="gga9-more">Mostrando 20 de ${list.length}. Use os filtros ou inicie o treino.</p>` : ''}</div>`
        : '<p class="gga9-empty">Nenhuma questão com esses filtros ainda. Limpe um filtro ou aguarde novas questões dessa banca/curso.</p>';
    }
    const q = state.queue[state.index];
    if (!q) return `<div class="gga9-done"><h4>Treino concluído</h4><p>Você acertou ${state.hits} de ${state.done} questões.</p><button type="button" class="gga9-btn primary" id="gga9Again">Voltar aos filtros</button></div>`;
    const letters = ['A', 'B', 'C', 'D', 'E'];
    return `<article class="gga9-question">
      <small>Questão ${state.index + 1} de ${state.queue.length} • ${esc(q.subject)} • ${esc(q.topic)} • ${esc(q.banca)} • ${esc(q.level)} • ${esc(q.difficulty)}${q.ano ? ' • ' + q.ano : ''}${Number(q.ano) >= 2023 ? ' • 🔥 recente' : ''}</small>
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
    const map = { gga9Subject: 'subject', gga9Topic: 'topic', gga9Banca: 'banca', gga9Level: 'level', gga9Curso: 'curso', gga9Difficulty: 'difficulty', gga9Periodo: 'periodo' };
    Object.entries(map).forEach(([id, key]) => $(id)?.addEventListener('change', e => {
      state.filters[key] = e.target.value;
      if (key === 'subject') state.filters.topic = '';
      state.queue = []; state.index = 0; state.picked = null;
      render();
    }));
    $('gga9Search')?.addEventListener('input', e => { state.filters.search = e.target.value; state.queue = []; render(); const s = $('gga9Search'); s.focus(); s.setSelectionRange(s.value.length, s.value.length); });
    $('gga9Clear')?.addEventListener('click', () => { state.filters = { subject: '', topic: '', banca: '', level: '', curso: '', difficulty: '', periodo: '', search: '' }; state.queue = []; render(); });
    $('gga9Start')?.addEventListener('click', () => {
      state.queue = [...list].sort(() => Math.random() - 0.5).slice(0, 10);
      state.index = 0; state.picked = null; state.hits = 0; state.done = 0;
      render();
    });
    document.querySelectorAll('[data-gga9-opt]').forEach(b => b.addEventListener('click', () => {
      const q = state.queue[state.index];
      state.picked = Number(b.dataset.gga9Opt);
      state.done++; if (state.picked === q.answer) state.hits++;
      window.GameGuessAcademyProgressV14?.record(q, state.picked, 'questoes');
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
  window.GameGuessAcademyQuestionsV9 = { TAXONOMY, pool: rawPool, filter: applyFilters, render, bancas: bancaFacets };
})();
