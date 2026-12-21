(() => {
  'use strict';
  // Academia V18 — 🎯 Treino Adaptativo (fecha o ciclo do Desempenho V14).
  // Camada ADITIVA: não altera nenhum arquivo existente e só escreve na
  // própria chave (ggAcademyAdaptiveV18) — exceto o backup/restauração,
  // que só roda por ação explícita do usuário. Carregar DEPOIS de
  // academy-final-v17.js (última camada da Academia):
  //   <link rel="stylesheet" href="/academy-adaptive-v18.css?v=18.0.0">
  //   <script src="/academy-adaptive-v18.js?v=18.0.0" defer></script>
  //
  // Por que não duplica o que já existe:
  //  - a V14 (Desempenho) MOSTRA matéria/assunto fraco, caderno de erros e
  //    simulado por banca, mas nada transforma o diagnóstico em treino: aqui
  //    a sessão é gerada do histórico (assunto fraco x peso no concurso-alvo
  //    x recência), com questões NOVAS do mesmo assunto (não só repetir a
  //    errada, que é o papel do caderno de erros);
  //  - a V11 (Estudar) distribui o plano pelo peso da matéria, sem olhar o
  //    aproveitamento real; a V17 (Reta Final) só vale nos últimos 30 dias;
  //    flashcards V16 são recordação de resumo, não questão de prova;
  //  - confiança (chutei/inseguro/seguro) e motivo do erro (conteúdo,
  //    desatenção, interpretação, tempo) não existiam em nenhuma camada:
  //    é o que separa "não sabia" de "sabia e escorregou";
  //  - todo o progresso vive só no localStorage deste aparelho: o backup
  //    exporta/importa as chaves ggAcademy* em JSON (troca de celular).
  //
  // Integrações (só leitura / APIs já existentes):
  //  - histórico: ggAcademyProgressV14 (answers/errors) + record() da V14 a
  //    cada resposta daqui, então Desempenho/caderno enxergam este treino;
  //  - questões: window.GameGuessAcademyQuestionsV9.pool();
  //  - concurso-alvo/pesos/banca: ggAcademyStudyV11.config +
  //    GameGuessAcademyStudyV11.targets() (mesmo padrão da V17);
  //  - "aula do assunto": [data-gga12-lesson="<matéria>"], que a V13 já
  //    intercepta. Sem V9/V11/V14 a camada degrada com avisos, sem quebrar.

  const W = typeof window !== 'undefined' ? window : null;
  if (W && W.GameGuessAcademyAdaptiveV18) return;

  const KEY = 'ggAcademyAdaptiveV18';
  const DAY = 864e5;
  const COLD_START = 20;      // abaixo disso a sessão é diagnóstico
  const MAX_LOG = 2000;
  const $ = id => (typeof document !== 'undefined' ? document.getElementById(id) : null);
  const esc = v => String(v ?? '').replace(/[&<>\"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', "'": '&#39;' }[c]));
  const norm = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const ls = () => { try { return typeof localStorage !== 'undefined' ? localStorage : null; } catch { return null; } };

  const CONFIDENCE = [
    ['chutei', '🎲 Chutei'], ['inseguro', '🤔 Inseguro'], ['seguro', '😎 Seguro']
  ];
  const REASONS = [
    ['conteudo', '📚 Não sabia o conteúdo'], ['desatencao', '👀 Desatenção'],
    ['interpretacao', '🧩 Interpretação'], ['tempo', '⏱️ Pressa/tempo']
  ];
  const BUCKETS = {
    fraco:   { label: 'Assunto fraco',   icon: '🎯', share: 0.40 },
    erro:    { label: 'Erro vencido',    icon: '📕', share: 0.25 },
    manter:  { label: 'Manutenção',      icon: '🔁', share: 0.20 },
    banca:   { label: 'Banca recente',   icon: '🔥', share: 0.15 },
    diag:    { label: 'Diagnóstico',     icon: '🧭', share: 1 }
  };

  // ---------- núcleo puro (testável em Node) ----------

  // Peso da matéria no concurso-alvo (0.5 neutro se não estiver no edital).
  function subjectWeight(subject, materias) {
    if (!Array.isArray(materias) || !materias.length) return 1;
    const max = Math.max(...materias.map(([, w]) => w || 1));
    let best = 0;
    materias.forEach(([name, w]) => {
      const s = subjectScore(subject, name);
      if (s > 0) best = Math.max(best, (w || 1) / max * (s === 3 ? 1 : 0.7));
    });
    return best || 0.35; // fora do edital: entra pouco, não some
  }
  function subjectScore(qSubject, wanted) {
    const a = norm(qSubject), b = norm(wanted);
    if (!a || !b) return 0;
    if (a === b) return 3;
    const words = b.split(/[^a-z0-9]+/).filter(w => w.length > 3);
    if (words.length && words.every(w => a.includes(w))) return 2;
    if (words.some(w => a.includes(w))) return 1;
    return 0;
  }

  // Diagnóstico por assunto: aproveitamento com recência (meia-vida 30d) e
  // encolhimento bayesiano (2/4) para assunto com 1 questão não virar
  // "0% = prioridade máxima". priority = fraqueza x confiança x peso.
  function analyze(answers, materias, now = Date.now()) {
    const map = new Map();
    (answers || []).forEach(a => {
      if (!a || !a.subject) return;
      const k = norm(a.subject) + '|' + norm(a.topic || 'Geral');
      if (!map.has(k)) map.set(k, { subject: a.subject, topic: a.topic || 'Geral', n: 0, hits: 0, wN: 0, wHits: 0, lastAt: 0 });
      const r = map.get(k);
      const w = Math.pow(0.5, Math.max(0, now - (a.at || now)) / (30 * DAY));
      r.n++; r.wN += w;
      if (a.correct) { r.hits++; r.wHits += w; }
      r.lastAt = Math.max(r.lastAt, a.at || 0);
    });
    const topics = [...map.values()].map(r => {
      const est = (r.wHits + 2) / (r.wN + 4);           // 0..1 encolhido
      const confidence = r.n / (r.n + 3);               // pouca amostra = pouca certeza
      const weight = subjectWeight(r.subject, materias);
      return { ...r, pct: r.n ? Math.round(r.hits / r.n * 100) : 0,
        est: Math.round(est * 100), weight,
        priority: Math.round((1 - est) * confidence * (0.4 + weight) * 1000) / 1000 };
    }).sort((a, b) => b.priority - a.priority || b.n - a.n);
    const bySubject = new Map();
    topics.forEach(t => {
      if (!bySubject.has(t.subject)) bySubject.set(t.subject, { subject: t.subject, n: 0, hits: 0, priority: 0 });
      const s = bySubject.get(t.subject);
      s.n += t.n; s.hits += t.hits; s.priority = Math.max(s.priority, t.priority);
    });
    return { total: (answers || []).length, topics,
      subjects: [...bySubject.values()].map(s => ({ ...s, pct: s.n ? Math.round(s.hits / s.n * 100) : 0 }))
        .sort((a, b) => b.priority - a.priority) };
  }

  const validQ = q => q && q.id && q.question && Array.isArray(q.options) && q.options.length >= 2;
  function rank(pool, { subject, topic, banca, seen, rng }) {
    const bancaKey = norm(banca).replace('instituto ', '').split(' ')[0];
    return pool.filter(validQ).map(q => {
      let s = rng();
      if (subject) s += subjectScore(q.subject, subject) * 10;
      if (topic && norm(q.topic) === norm(topic)) s += 40;
      else if (topic && subjectScore(q.topic, topic)) s += 12;
      if (bancaKey && norm(q.banca).includes(bancaKey)) s += 6;
      if (Number(q.ano) >= 2023) s += 3;
      if (seen && seen.has(String(q.id))) s -= 100; // questão nova primeiro
      return { q, s };
    }).sort((a, b) => b.s - a.s).map(x => x.q);
  }

  // Monta a sessão. Retorna [{q, bucket}] intercalado, sem repetir questão.
  // focusTopic: treino focado num assunto (botão "treinar este assunto").
  function buildSession(pool, answers, errors, target, size, opts = {}) {
    const rng = opts.rng || Math.random;
    const now = opts.now || Date.now();
    const materias = target?.materias || [];
    const seen = new Set((answers || []).map(a => String(a.qid)));
    const used = new Set();
    const take = (list, n, bucket, out) => {
      for (const q of list) {
        if (out.length >= n) break;
        if (used.has(String(q.id))) continue;
        used.add(String(q.id)); out.push({ q, bucket });
      }
    };
    const buckets = { fraco: [], erro: [], manter: [], banca: [], diag: [] };
    const all = (pool || []).filter(validQ);
    const byId = new Map(all.map(q => [String(q.id), q]));

    if (opts.focusTopic) {
      const { subject, topic } = opts.focusTopic;
      take(rank(all, { subject, topic, banca: target?.banca, seen, rng }), size, 'fraco', buckets.fraco);
      // completa com a mesma matéria se o assunto não tiver questão nova bastante
      if (buckets.fraco.length < size)
        take(rank(all, { subject, banca: target?.banca, seen, rng }), size, 'fraco', buckets.fraco);
    } else if ((answers || []).length < COLD_START) {
      // diagnóstico: distribui pelas matérias do alvo conforme o peso
      const mats = materias.length ? materias : [['Português', 1], ['Raciocínio Lógico', 1], ['Informática', 1], ['Direito Constitucional', 1]];
      const sum = mats.reduce((a, [, w]) => a + (w || 1), 0);
      mats.forEach(([subject, w]) => {
        const quota = Math.max(1, Math.round(size * (w || 1) / sum));
        take(rank(all, { subject, banca: target?.banca, seen, rng }), quota, 'diag', buckets.diag);
      });
      if (buckets.diag.length < size)
        take(rank(all, { banca: target?.banca, seen, rng }), size, 'diag', buckets.diag);
    } else {
      const diag = analyze(answers, materias, now);
      const quota = b => Math.max(0, Math.round(size * BUCKETS[b].share));
      // 🎯 assuntos fracos: questões novas do assunto (rodízio entre os top)
      const weak = diag.topics.filter(t => t.n >= 2).slice(0, 6);
      let guard = 0;
      while (buckets.fraco.length < quota('fraco') && weak.length && guard++ < 60) {
        const t = weak[buckets.fraco.length % weak.length];
        const before = buckets.fraco.length;
        take(rank(all, { subject: t.subject, topic: t.topic, banca: target?.banca, seen, rng }),
          before + 1, 'fraco', buckets.fraco);
        if (buckets.fraco.length === before) weak.splice(weak.indexOf(t), 1);
      }
      // 📕 erros vencidos do caderno (a própria questão errada)
      const due = Object.values(errors || {})
        .filter(e => e && !e.mastered && e.dueAt && e.dueAt <= now && byId.has(String(e.qid)))
        .sort((a, b) => (b.misses || 0) - (a.misses || 0) || a.dueAt - b.dueAt)
        .map(e => byId.get(String(e.qid)));
      take(due, quota('erro'), 'erro', buckets.erro);
      // 🔁 manutenção: matérias do alvo, questão nova, sem repetir assunto fraco
      const mats = materias.length ? materias.map(([s]) => s) : diag.subjects.map(s => s.subject);
      let mi = 0; guard = 0;
      while (buckets.manter.length < quota('manter') && mats.length && guard++ < 60) {
        const subject = mats[mi++ % mats.length];
        const before = buckets.manter.length;
        take(rank(all, { subject, banca: target?.banca, seen, rng }), before + 1, 'manter', buckets.manter);
        if (buckets.manter.length === before && mi > mats.length * 3) break;
      }
      // 🔥 banca recente: recentes da banca do alvo (qualquer matéria do edital)
      const bancaKey = norm(target?.banca).replace('instituto ', '').split(' ')[0];
      const recent = all.filter(q => Number(q.ano) >= 2023 &&
        (!bancaKey || norm(q.banca).includes(bancaKey)) &&
        (!materias.length || materias.some(([s]) => subjectScore(q.subject, s) > 0)));
      take(rank(recent, { banca: target?.banca, seen, rng }), quota('banca'), 'banca', buckets.banca);
      // sobra de cota (ex.: sem erro vencido) vai para assunto fraco/manutenção
      if (buckets.fraco.length + buckets.erro.length + buckets.manter.length + buckets.banca.length < size) {
        const fill = weak.length
          ? rank(all, { subject: weak[0].subject, topic: weak[0].topic, banca: target?.banca, seen, rng })
          : rank(all, { banca: target?.banca, seen, rng });
        take(fill, size - (buckets.erro.length + buckets.manter.length + buckets.banca.length), 'fraco', buckets.fraco);
      }
    }
    // intercala os baldes (não faz 8 do mesmo assunto seguidas)
    const order = ['fraco', 'erro', 'manter', 'banca', 'diag'];
    const out = [];
    let added = true;
    while (out.length < size && added) {
      added = false;
      for (const b of order) {
        if (buckets[b].length && out.length < size) { out.push(buckets[b].shift()); added = true; }
      }
    }
    return out.slice(0, size);
  }

  // Calibração: acerto por nível de confiança + motivos de erro (log da V18).
  function calibration(log) {
    const byConf = CONFIDENCE.map(([id, label]) => {
      const rows = (log || []).filter(r => r.confidence === id);
      const hits = rows.filter(r => r.correct).length;
      return { id, label, n: rows.length, hits, pct: rows.length ? Math.round(hits / rows.length * 100) : null };
    });
    const byReason = REASONS.map(([id, label]) => ({
      id, label, n: (log || []).filter(r => !r.correct && r.reason === id).length
    })).sort((a, b) => b.n - a.n);
    return { byConf, byReason, tagged: (log || []).filter(r => r.confidence || r.reason).length };
  }

  // ---------- backup do progresso (chaves ggAcademy*) ----------
  const BACKUP_RE = /^ggAcademy[A-Za-z0-9]*$/;
  function collectBackup(storage) {
    const data = {};
    for (let i = 0; i < storage.length; i++) {
      const k = storage.key(i);
      if (k && BACKUP_RE.test(k)) data[k] = storage.getItem(k);
    }
    return { app: 'game-guess-academia', v: 1, exportedAt: new Date().toISOString(), data };
  }
  function validateBackup(obj) {
    if (!obj || obj.app !== 'game-guess-academia' || !obj.data || typeof obj.data !== 'object')
      return { ok: false, error: 'Arquivo não é um backup da Academia.' };
    const keys = Object.keys(obj.data);
    if (!keys.length) return { ok: false, error: 'Backup vazio.' };
    if (keys.some(k => !BACKUP_RE.test(k) || typeof obj.data[k] !== 'string'))
      return { ok: false, error: 'Backup contém chaves inválidas.' };
    if (JSON.stringify(obj).length > 8 * 1024 * 1024)
      return { ok: false, error: 'Backup grande demais.' };
    return { ok: true, keys };
  }
  function applyBackup(storage, obj) {
    const v = validateBackup(obj);
    if (!v.ok) return v;
    v.keys.forEach(k => storage.setItem(k, obj.data[k]));
    return { ok: true, keys: v.keys };
  }

  // ---------- armazenamento próprio ----------
  function blank() { return { v: 1, log: [], favorites: {}, sessions: [], active: null }; }
  function load() {
    try {
      const s = JSON.parse(ls()?.getItem(KEY) || 'null');
      if (!s || typeof s !== 'object') return blank();
      return { v: 1, log: Array.isArray(s.log) ? s.log : [],
        favorites: s.favorites && typeof s.favorites === 'object' ? s.favorites : {},
        sessions: Array.isArray(s.sessions) ? s.sessions : [],
        active: s.active && typeof s.active === 'object' ? s.active : null };
    } catch { return blank(); }
  }
  let store = load();
  function save() { try { ls()?.setItem(KEY, JSON.stringify(store)); } catch {} }

  // ---------- leitura das outras camadas ----------
  function progress() {
    try { return JSON.parse(ls()?.getItem('ggAcademyProgressV14') || '{}'); } catch { return {}; }
  }
  function pool() { return W?.GameGuessAcademyQuestionsV9?.pool?.() || []; }
  function target() {
    let cfg = {};
    try { cfg = JSON.parse(ls()?.getItem('ggAcademyStudyV11') || '{}')?.config || {}; } catch {}
    const list = W?.GameGuessAcademyStudyV11?.targets?.() || [];
    return list.find(t => t.id === cfg.targetId) || list[0] || null;
  }
  function recordAnswer(q, picked) {
    try { W?.GameGuessAcademyProgressV14?.record?.(q, picked, 'adaptativo-v18'); } catch {}
  }

  // ---------- sessão ----------
  let quiz = null; // {id, queue:[{q,bucket}], index, picked, results:[], startedAt, qStartedAt, label}
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
  const bar = pct => `<span class="gga18-bar"><i style="width:${Math.max(0, Math.min(100, pct))}%"></i></span>`;

  function persistActive() {
    store.active = quiz && quiz.index < quiz.queue.length ? {
      id: quiz.id, label: quiz.label, index: quiz.index,
      queue: quiz.queue.map(x => ({ qid: String(x.q.id), bucket: x.bucket })),
      results: quiz.results
    } : null;
    save();
  }
  function resumeActive() {
    const a = store.active;
    if (!a?.queue?.length) return false;
    const byId = new Map(pool().map(q => [String(q.id), q]));
    const queue = a.queue.map(x => ({ q: byId.get(x.qid), bucket: x.bucket })).filter(x => validQ(x.q));
    if (!queue.length || a.index >= queue.length) { store.active = null; save(); return false; }
    quiz = { id: a.id, label: a.label, queue, index: Math.min(a.index, queue.length - 1),
      picked: null, results: a.results || [], startedAt: Date.now(), qStartedAt: Date.now() };
    renderQuiz(true);
    return true;
  }
  function startSession(size, focusTopic) {
    const p = progress();
    const queue = buildSession(pool(), p.answers || [], p.errors || {}, target(), size, { focusTopic });
    if (!queue.length) { renderHome(true, 'Sem questões disponíveis no banco agora. Abra a aba Questões uma vez e volte.'); return; }
    quiz = { id: 's' + Date.now(), label: focusTopic ? `${focusTopic.subject} • ${focusTopic.topic}` : 'Sessão adaptativa',
      queue, index: 0, picked: null, results: [], startedAt: Date.now(), qStartedAt: Date.now() };
    persistActive();
    renderQuiz(true);
  }
  function finishSession() {
    const hits = quiz.results.filter(r => r.correct).length;
    store.sessions.push({ id: quiz.id, label: quiz.label, at: Date.now(),
      total: quiz.results.length, hits, ms: Date.now() - quiz.startedAt });
    store.sessions = store.sessions.slice(-50);
    store.active = null; save();
    renderResult();
  }

  // ---------- telas ----------
  function renderHome(scroll, notice) {
    const c = $('gga3Content'); if (!c) return;
    const p = progress(), t = target();
    const diag = analyze(p.answers || [], t?.materias || []);
    const due = Object.values(p.errors || {}).filter(e => e && !e.mastered && e.dueAt && e.dueAt <= Date.now()).length;
    const cal = calibration(store.log);
    const favs = Object.values(store.favorites);
    const cold = diag.total < COLD_START;
    const weak = diag.topics.filter(x => x.n >= 2).slice(0, 5);
    c.innerHTML = `<section class="gga18">
      <header class="gga18-head"><h3>🎯 Treino Adaptativo</h3>
      <p>${cold
        ? `Você tem <b>${diag.total}</b> respostas salvas. A primeira sessão é um <b>diagnóstico</b> pelas matérias${t ? ` do <b>${esc(t.orgao)} — ${esc(t.cargo)}</b>` : ' base'}; depois o treino passa a mirar nos seus assuntos fracos.`
        : `Sessão montada do seu histórico${t ? ` para <b>${esc(t.orgao)} — ${esc(t.cargo)}</b> (${esc(t.banca || '')})` : ''}: assunto fraco com questão nova, erro vencido, manutenção e banca recente — intercalados.`}</p></header>
      ${notice ? `<p class="gga18-alert">${esc(notice)}</p>` : ''}
      ${store.active ? `<button type="button" class="gga18-cta" id="gga18Resume">▶ Continuar sessão (${store.active.index + 1}/${store.active.queue.length})</button>` : ''}
      <div class="gga18-sizes">
        ${[10, 20, 30].map(n => `<button type="button" class="gga18-size${n === 20 ? ' main' : ''}" data-gga18-size="${n}">
          <b>${n} questões</b><small>${cold ? 'diagnóstico' : '≈ ' + Math.round(n * 2.5) + ' min'}</small></button>`).join('')}
      </div>
      ${!cold ? `<p class="gga18-hint">Mistura da sessão de 20: 🎯 8 de assunto fraco (questão nova) • 📕 5 erros vencidos${due ? ` (você tem ${due} hoje)` : ' (sem erro vencido, viram assunto fraco)'} • 🔁 4 de manutenção • 🔥 3 recentes da banca.</p>` : ''}
      <h4 class="gga18-h">Assuntos que mais pedem reforço</h4>
      ${weak.length ? weak.map(x => `<div class="gga18-row">
          <span class="gga18-row-name"><b>${esc(x.subject)}</b> • ${esc(x.topic)}<small> ${x.hits}/${x.n} • peso ${x.weight >= .7 ? 'alto' : x.weight >= .4 ? 'médio' : 'baixo'} no edital</small></span>
          ${bar(x.est)}<b>${x.est}%</b>
          <button type="button" class="gga18-mini" data-gga18-focus="${esc(x.subject)}|${esc(x.topic)}">Treinar</button>
          <button type="button" class="gga18-mini ghost" data-gga12-lesson="${esc(x.subject)}">📖 Aula</button>
        </div>`).join('')
        : '<p class="gga18-empty">Ainda sem amostra por assunto (mínimo de 2 respostas no mesmo assunto). Faça o diagnóstico acima.</p>'}
      <h4 class="gga18-h">Sua calibração <small>(confiança x acerto, neste treino)</small></h4>
      ${cal.tagged ? cal.byConf.map(x => `<div class="gga18-row"><span class="gga18-row-name">${x.label}</span>
          ${bar(x.pct ?? 0)}<b>${x.pct === null ? '—' : x.pct + '%'}</b><small>${x.hits}/${x.n}</small></div>`).join('') +
        (cal.byReason[0]?.n ? `<p class="gga18-hint">Motivo de erro mais marcado: <b>${cal.byReason[0].label}</b> (${cal.byReason[0].n}x)${cal.byReason[0].id === 'desatencao' || cal.byReason[0].id === 'tempo' ? ' — isso se resolve com ritmo e releitura do enunciado, não com mais teoria.' : ' — vale abrir a aula do assunto antes da próxima sessão.'}</p>` : '')
        : '<p class="gga18-empty">Ao responder aqui você marca se chutou, estava inseguro ou seguro. Com algumas sessões dá para ver se o problema é conteúdo ou confiança.</p>'}
      <h4 class="gga18-h">⭐ Favoritas e anotações <small>(${favs.length})</small></h4>
      ${favs.length ? favs.slice(-8).reverse().map(f => `<div class="gga18-fav"><b>${esc(f.subject)} • ${esc(f.topic)}</b>
          <p>${esc(String(f.question || '').slice(0, 220))}</p>${f.note ? `<small>📝 ${esc(f.note)}</small>` : ''}</div>`).join('')
        : '<p class="gga18-empty">Toque em ⭐ durante o treino para guardar a questão e anotar o macete com suas palavras.</p>'}
      <h4 class="gga18-h">💾 Backup do progresso</h4>
      <p class="gga18-hint">Aulas, erros, flashcards, plano e desempenho vivem só neste aparelho. Exporte antes de trocar de celular ou limpar o navegador.</p>
      <div class="gga18-actions">
        <button type="button" class="gga18-btn" id="gga18Export">⬇ Exportar backup (.json)</button>
        <label class="gga18-btn file">⬆ Importar backup<input type="file" id="gga18Import" accept="application/json,.json" hidden></label>
      </div>
      <p class="gga18-hint" id="gga18BackupMsg" role="status"></p>
    </section>`;
    if (scroll) c.scrollIntoView({ behavior: 'smooth', block: 'start' });
    c.querySelectorAll('[data-gga18-size]').forEach(b =>
      b.addEventListener('click', () => startSession(Number(b.dataset.gga18Size))));
    c.querySelectorAll('[data-gga18-focus]').forEach(b =>
      b.addEventListener('click', () => {
        const [subject, topic] = b.dataset.gga18Focus.split('|');
        startSession(10, { subject, topic });
      }));
    $('gga18Resume')?.addEventListener('click', () => { if (!resumeActive()) renderHome(false); });
    $('gga18Export')?.addEventListener('click', exportBackup);
    $('gga18Import')?.addEventListener('change', importBackup);
  }

  function exportBackup() {
    const storage = ls(); if (!storage) return;
    const blob = new Blob([JSON.stringify(collectBackup(storage), null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'academia-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    const m = $('gga18BackupMsg'); if (m) m.textContent = 'Backup exportado. Guarde o arquivo fora do celular (Drive, e-mail para você mesmo).';
  }
  function importBackup(ev) {
    const file = ev.target.files?.[0]; const m = $('gga18BackupMsg');
    if (!file || !ls()) return;
    file.text().then(txt => {
      let obj; try { obj = JSON.parse(txt); } catch { if (m) m.textContent = 'Arquivo inválido (não é JSON).'; return; }
      const v = validateBackup(obj);
      if (!v.ok) { if (m) m.textContent = v.error; return; }
      if (!confirm(`Restaurar backup de ${String(obj.exportedAt || '').slice(0, 10)}? Isso substitui o progresso atual deste aparelho (${v.keys.length} áreas).`)) return;
      exportBackup(); // rede de segurança: baixa o estado atual antes de substituir
      const r = applyBackup(ls(), obj);
      store = load();
      renderHome(false, r.ok ? 'Backup restaurado. Recarregue a página para todas as abas relerem o progresso.' : r.error);
    }).catch(() => { if (m) m.textContent = 'Não consegui ler o arquivo.'; });
  }

  function renderQuiz(scroll) {
    const c = $('gga3Content'); if (!c || !quiz) return;
    const { q, bucket } = quiz.queue[quiz.index];
    const picked = quiz.picked;
    const fav = store.favorites[String(q.id)];
    const last = store.log[store.log.length - 1];
    const tagged = picked !== null && last && last.qid === String(q.id) && last.sessionId === quiz.id ? last : null;
    c.innerHTML = `<section class="gga18">
      <div class="gga18-progress"><span style="width:${Math.round(quiz.index / quiz.queue.length * 100)}%"></span></div>
      <p class="gga18-meta"><b>${quiz.index + 1}/${quiz.queue.length}</b> • ${esc(quiz.label)}
        <span class="gga18-tag">${BUCKETS[bucket]?.icon || ''} ${BUCKETS[bucket]?.label || ''}</span></p>
      <p class="gga18-meta sub">${esc(q.subject)} • ${esc(q.topic)}${q.banca ? ' • ' + esc(q.banca) : ''}${q.ano ? ' • ' + esc(q.ano) : ''}</p>
      <div class="gga18-question">${esc(q.question)}</div>
      <div class="gga18-options">${q.options.map((o, i) => {
        let cls = '';
        if (picked !== null) cls = i === Number(q.answer) ? ' right' : (i === picked ? ' wrong' : ' dim');
        return `<button type="button" class="gga18-option${cls}" data-gga18-opt="${i}" ${picked !== null ? 'disabled' : ''}><b>${letters[i]}</b> ${esc(o)}</button>`;
      }).join('')}</div>
      ${picked !== null ? `
        <p class="gga18-verdict ${picked === Number(q.answer) ? 'ok' : 'no'}">${picked === Number(q.answer) ? '✅ Acertou' : '❌ Errou — gabarito ' + letters[Number(q.answer)]}</p>
        ${q.explanation ? `<div class="gga18-explain">${esc(q.explanation)}</div>` : ''}
        <p class="gga18-hint">Como você respondeu?</p>
        <div class="gga18-chips">${CONFIDENCE.map(([id, label]) =>
          `<button type="button" class="gga18-chip${tagged?.confidence === id ? ' on' : ''}" data-gga18-conf="${id}">${label}</button>`).join('')}</div>
        ${picked !== Number(q.answer) ? `<p class="gga18-hint">Por que errou?</p>
        <div class="gga18-chips">${REASONS.map(([id, label]) =>
          `<button type="button" class="gga18-chip${tagged?.reason === id ? ' on' : ''}" data-gga18-reason="${id}">${label}</button>`).join('')}</div>` : ''}
        <div class="gga18-actions">
          <button type="button" class="gga18-btn" id="gga18Fav">${fav ? '⭐ Favoritada' : '☆ Favoritar'}</button>
          <button type="button" class="gga18-btn" data-gga12-lesson="${esc(q.subject)}">📖 Aula do assunto</button>
        </div>
        ${fav ? `<textarea class="gga18-note" id="gga18Note" rows="2" placeholder="Anote o macete com suas palavras...">${esc(fav.note || '')}</textarea>` : ''}
        <button type="button" class="gga18-cta" id="gga18Next">${quiz.index + 1 >= quiz.queue.length ? 'Ver resultado' : 'Próxima →'}</button>`
      : `<button type="button" class="gga18-btn ghost" id="gga18Quit">Pausar e voltar (a sessão fica salva)</button>`}
    </section>`;
    if (scroll) c.scrollIntoView({ behavior: 'smooth', block: 'start' });
    c.querySelectorAll('[data-gga18-opt]').forEach(b => b.addEventListener('click', () => {
      if (quiz.picked !== null) return;
      quiz.picked = Number(b.dataset.gga18Opt);
      const correct = quiz.picked === Number(q.answer);
      recordAnswer(q, quiz.picked);
      const entry = { qid: String(q.id), subject: q.subject, topic: q.topic, bucket,
        correct, confidence: null, reason: null, sessionId: quiz.id,
        ms: Date.now() - quiz.qStartedAt, at: Date.now() };
      quiz.results.push(entry);
      store.log.push(entry); store.log = store.log.slice(-MAX_LOG);
      persistActive(); save();
      renderQuiz(false);
    }));
    const tag = (field, value) => {
      const e = store.log[store.log.length - 1];
      if (e && e.sessionId === quiz.id) { e[field] = value; save(); }
      const r = quiz.results[quiz.results.length - 1];
      if (r) r[field] = value;
      renderQuiz(false);
    };
    c.querySelectorAll('[data-gga18-conf]').forEach(b =>
      b.addEventListener('click', () => tag('confidence', b.dataset.gga18Conf)));
    c.querySelectorAll('[data-gga18-reason]').forEach(b =>
      b.addEventListener('click', () => tag('reason', b.dataset.gga18Reason)));
    $('gga18Fav')?.addEventListener('click', () => {
      const id = String(q.id);
      if (store.favorites[id]) delete store.favorites[id];
      else store.favorites[id] = { qid: id, subject: q.subject, topic: q.topic, question: q.question, note: '', at: Date.now() };
      save(); renderQuiz(false);
    });
    $('gga18Note')?.addEventListener('change', e => {
      const f = store.favorites[String(q.id)];
      if (f) { f.note = e.target.value.slice(0, 500); save(); }
    });
    $('gga18Quit')?.addEventListener('click', () => { persistActive(); quiz = null; renderHome(true); });
    $('gga18Next')?.addEventListener('click', () => {
      quiz.index++; quiz.picked = null; quiz.qStartedAt = Date.now();
      if (quiz.index >= quiz.queue.length) finishSession();
      else { persistActive(); renderQuiz(true); }
    });
  }

  function renderResult() {
    const c = $('gga3Content'); if (!c || !quiz) return;
    const total = quiz.results.length;
    const hits = quiz.results.filter(r => r.correct).length;
    const avgSec = total ? Math.round(quiz.results.reduce((a, r) => a + (r.ms || 0), 0) / total / 1000) : 0;
    const p = progress();
    const diag = analyze(p.answers || [], target()?.materias || []);
    const next = diag.topics.find(x => x.n >= 2);
    const byBucket = Object.keys(BUCKETS).map(b => {
      const rows = quiz.results.filter(r => r.bucket === b);
      return rows.length ? { ...BUCKETS[b], n: rows.length, hits: rows.filter(r => r.correct).length } : null;
    }).filter(Boolean);
    c.innerHTML = `<section class="gga18">
      <header class="gga18-head"><h3>${hits / Math.max(1, total) >= .7 ? '🏆' : hits / Math.max(1, total) >= .5 ? '💪' : '🌱'} ${hits}/${total} — ${total ? Math.round(hits / total * 100) : 0}%</h3>
      <p>${esc(quiz.label)} • tempo médio de <b>${avgSec}s</b> por questão. As respostas já entraram no Desempenho e no caderno de erros.</p></header>
      ${byBucket.map(b => `<div class="gga18-row"><span class="gga18-row-name">${b.icon} ${b.label}</span>
        ${bar(Math.round(b.hits / b.n * 100))}<b>${Math.round(b.hits / b.n * 100)}%</b><small>${b.hits}/${b.n}</small></div>`).join('')}
      ${next ? `<p class="gga18-alert">Próximo reforço sugerido: <b>${esc(next.subject)} • ${esc(next.topic)}</b> (${next.est}% estimado).
        <button type="button" class="gga18-mini" data-gga18-focus="${esc(next.subject)}|${esc(next.topic)}">Treinar 10</button>
        <button type="button" class="gga18-mini ghost" data-gga12-lesson="${esc(next.subject)}">📖 Aula</button></p>` : ''}
      <div class="gga18-actions">
        <button type="button" class="gga18-btn main" id="gga18Again">🎯 Nova sessão</button>
        <button type="button" class="gga18-btn" id="gga18GoProgress">📈 Desempenho</button>
        <button type="button" class="gga18-btn" id="gga18Home">Voltar</button>
      </div></section>`;
    c.scrollIntoView({ behavior: 'smooth', block: 'start' });
    c.querySelectorAll('[data-gga18-focus]').forEach(b => b.addEventListener('click', () => {
      const [subject, topic] = b.dataset.gga18Focus.split('|');
      startSession(10, { subject, topic });
    }));
    $('gga18Again')?.addEventListener('click', () => startSession(20));
    $('gga18GoProgress')?.addEventListener('click', () =>
      document.querySelector('[data-gga14-tab]')?.click());
    $('gga18Home')?.addEventListener('click', () => { quiz = null; renderHome(true); });
  }

  // ---------- montagem na navegação (padrão V13/V16/V17) ----------
  function mount() {
    const nav = document.querySelector('#academyScreen #gga6Nav');
    if (!nav || document.querySelector('[data-gga18-tab]')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.gga18Tab = 'adaptive';
    b.innerHTML = '<span>🎯</span>Adaptativo';
    b.addEventListener('click', () => {
      document.querySelectorAll('#academyScreen .gga3-tabs button, [data-gga6-tab], [data-gga9-tab], [data-gga10-tab], [data-gga11-tab], [data-pe27-tab], [data-gga13-tab], [data-gga14-tab], [data-gga16-tab], [data-gga17-tab]')
        .forEach(x => x.classList.toggle('active', x === b));
      if (quiz && quiz.index < quiz.queue.length) renderQuiz(true); else renderHome(true);
    });
    const anchor = nav.querySelector('[data-gga14-tab]') || nav.querySelector('[data-gga17-tab]');
    if (anchor?.nextSibling) nav.insertBefore(b, anchor.nextSibling);
    else if (anchor) nav.appendChild(b);
    else nav.appendChild(b);
  }

  const api = { render: renderHome, startSession, KEY, COLD_START, BUCKETS,
    _test: { analyze, buildSession, calibration, subjectWeight, subjectScore,
      collectBackup, validateBackup, applyBackup, BACKUP_RE,
      getStore: () => store, reset: () => { store = blank(); quiz = null; save(); } } };

  if (typeof document !== 'undefined') {
    document.addEventListener('click', e => {
      const btn = e.target.closest?.('#academyScreen #gga6Nav button, #academyScreen .gga3-tabs button');
      if (btn && !btn.dataset.gga18Tab)
        document.querySelector('[data-gga18-tab]')?.classList.remove('active');
    });
    if (typeof MutationObserver !== 'undefined' && document.documentElement)
      new MutationObserver(mount).observe(document.documentElement, { childList: true, subtree: true });
    document.addEventListener('DOMContentLoaded', mount);
    mount();
  }
  if (W) W.GameGuessAcademyAdaptiveV18 = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
