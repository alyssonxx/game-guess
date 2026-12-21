(() => {
  'use strict';
  /* Academia V22 — 🗺️ Mapa do Edital (edital verticalizado interativo).
     Camada ADITIVA, mobile-first: não altera nenhum arquivo existente e só
     escreve na própria chave (ggAcademyEditalV22). Carregar DEPOIS de
     academy-session-v21.js (última camada da Academia):
       <link rel="stylesheet" href="/academy-edital-v22.css?v=22.0.0">
       <script src="/academy-edital-v22.js?v=22.0.0" defer></script>

     O que ela responde e nenhuma camada anterior respondia:
       "Quanto do edital do MEU concurso eu já cobri, matéria a matéria,
        e onde atacar agora?" — cruzando, por matéria e ponderado pelo peso
        no edital: aulas concluídas (V13) + questões distintas respondidas
        do banco (V9 x histórico V14) + aproveitamento (V14), com os tópicos
        reais que aparecem nas questões da matéria (verticalização) e os
        erros abertos do caderno (V14).
     Não duplica: PE 2027 tem checklist manual binário (sem progresso real);
     Desempenho V14 mostra acerto sem peso do edital nem cobertura de aulas;
     Aulas V13 mostra trilha sem cruzar com o concurso; Estudar V11 distribui
     o plano sem medir o que já foi coberto.

     Integrações (só leitura / APIs já publicadas, conferidas em 21/12/2026):
       - concursos/pesos: GameGuessAcademyStudyV11.targets() (PE 2027 + OAB)
         e ggAcademyStudyV11.config.targetId/examDate (concurso-alvo atual);
       - aulas: GameGuessAcademyLessonsV12.all() {id,subject,topic,title}
         + GameGuessAcademyLessonsV13.statusOf(id) ('done'|'reading'|'unread');
       - questões: GameGuessAcademyQuestionsV9.pool() {id,subject,topic,...};
       - histórico: ggAcademyProgressV14 {answers:[{qid,subject,topic,correct,at}],
         errors:{qid:{subject,mastered,dueAt}}} (só leitura);
       - checklist manual: ggAcademyPE2027Checklist (só leitura, selo ✓);
       - ações: botão de aula usa [data-gga12-lesson="<matéria>"] (a V13
         intercepta e abre a próxima aula da trilha); treinar dispara o
         evento 'gg-train-subject' que a V11 já escuta (15 questões).
     Sem alguma camada, degrada com aviso na tela e segue com o que houver. */

  const W = typeof window !== 'undefined' ? window : null;
  if (W && W.GameGuessAcademyEditalV22) return;

  const KEY = 'ggAcademyEditalV22';
  const STUDY_KEY = 'ggAcademyStudyV11';
  const PROGRESS_KEY = 'ggAcademyProgressV14';
  const CHECK_KEY = 'ggAcademyPE2027Checklist';
  const DAY = 864e5;
  // Meta de questões distintas por matéria para "cobertura de questões" = 100%.
  // Se o banco tiver menos que isso na matéria, a meta é o tamanho do banco.
  const QUESTION_GOAL = 50;
  // Pesos dos componentes do % coberto (renormalizados quando o recurso não
  // existe no banco — ex.: matéria sem aula; dado ausente por não ter
  // estudado conta 0, não é renormalizado, para não inflar o número).
  const PARTS = { lessons: 0.40, questions: 0.35, accuracy: 0.25 };

  const $ = id => (typeof document !== 'undefined' ? document.getElementById(id) : null);
  const esc = v => String(v ?? '').replace(/[&<>\"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const _normCache = new Map();
  const norm = v => {
    const s = String(v || '');
    if (!_normCache.has(s)) _normCache.set(s, s.normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').toLowerCase().trim());
    return _normCache.get(s);
  };
  const ls = () => { try { return typeof localStorage !== 'undefined' ? localStorage : null; } catch { return null; } };
  const readJSON = (k, fb) => { try { const v = JSON.parse(ls()?.getItem(k) || 'null'); return v && typeof v === 'object' ? v : fb; } catch { return fb; } };
  const todayISO = (now = new Date()) => now.getFullYear() + '-' +
    String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  const pct = x => x === null || x === undefined ? null : Math.round(x * 100);

  // Mesmos apelidos de matéria da V13 (edital x nome da aula/questão).
  const ALIAS = {
    'direito processual penal': 'processo penal',
    'legislacao do sus': 'saude publica e sus',
    'legislacao estadual': 'legislacao',
    'legislacao institucional': 'legislacao',
    'contabilidade': 'contabilidade geral e publica',
    'etica profissional': 'etica profissional e estatuto da oab',
    'direito do trabalho': 'direito do trabalho e processo do trabalho',
    'direito tributario': 'direito tributario e empresarial',
    'direito civil e processo civil': 'direito civil',
    'historia de pernambuco': 'historia de pe',
    'conhecimentos especificos': 'conhecimentos especificos'
  };
  const canon = v => { const n = norm(v); return ALIAS[n] || n; };

  // ================= núcleo puro (testável sem DOM) =================
  // Casamento matéria do edital x matéria da aula/questão (padrão V11/V18/V21:
  // exato/apelido > todas as palavras > alguma palavra).
  function subjectScore(itemSubject, wanted) {
    const a = canon(itemSubject), b = canon(wanted);
    if (!a || !b) return 0;
    if (a === b) return 3;
    const words = b.split(/[^a-z0-9]+/).filter(w => w.length > 3);
    if (words.length && words.every(w => a.includes(w))) return 2;
    if (words.some(w => a.includes(w)) || a.includes(b) || b.includes(a)) return 1;
    return 0;
  }

  // Cada aula/questão/resposta entra em UMA matéria só: a de maior score
  // (desempate pela matéria de nome mais longo = mais específica, ex.:
  // "Legislação de Trânsito" ganha de "Legislação"). Evita dupla contagem.
  function assignIndex(itemSubject, materias) {
    let best = -1, bestScore = 0, bestLen = -1;
    (materias || []).forEach(([name], i) => {
      const s = subjectScore(itemSubject, name);
      if (s > bestScore || (s === bestScore && s > 0 && norm(name).length > bestLen)) {
        best = i; bestScore = s; bestLen = norm(name).length;
      }
    });
    return bestScore > 0 ? best : -1;
  }

  function statusOf(coverage, accuracyPct, attempts) {
    if (coverage >= 0.85 && accuracyPct !== null && accuracyPct >= 75 && attempts >= 10)
      return { id: 'dominado', label: '🏆 Dominado' };
    if (coverage >= 0.60) return { id: 'avancado', label: '🟢 Avançado' };
    if (coverage >= 0.25) return { id: 'andamento', label: '🟡 Em andamento' };
    if (coverage > 0.02) return { id: 'inicio', label: '🟠 Começando' };
    return { id: 'zero', label: '⚪ Não iniciado' };
  }

  /* Monta o mapa de um concurso.
     target: {id,orgao,cargo,banca,prova,materias:[[nome,peso],...]}
     data: { lessons:[{id,subject,topic}], lessonStatus:{id:'done'|...} ou
             função statusOf(id), pool:[{id,subject,topic}],
             answers:[{qid,subject,topic,correct,at}],
             openErrors:[{subject}], manualChecks:{materia:true} } */
  function buildMap(target, data = {}) {
    const materias = (target?.materias || []).filter(m => m && m[0]);
    const rows = materias.map(([name, weight]) => ({
      name, weight: Number(weight) || 1,
      lessonsTotal: 0, lessonsDone: 0, lessonsReading: 0,
      poolTotal: 0, answeredDistinct: 0, attempts: 0, hits: 0,
      openErrors: 0, manual: !!(data.manualChecks && data.manualChecks[name]),
      topics: new Map(), _answeredIds: new Set()
    }));
    const statusFn = typeof data.lessonStatus === 'function'
      ? data.lessonStatus
      : id => (data.lessonStatus || {})[id] || 'unread';

    (data.lessons || []).forEach(l => {
      if (!l || !l.id) return;
      const i = assignIndex(l.subject, materias);
      if (i < 0) return;
      const r = rows[i]; r.lessonsTotal++;
      const st = statusFn(l.id);
      if (st === 'done') r.lessonsDone++;
      else if (st === 'reading') r.lessonsReading++;
    });

    const poolById = new Map();
    (data.pool || []).forEach(q => {
      if (!q || !q.id) return;
      const i = assignIndex(q.subject, materias);
      if (i < 0) return;
      poolById.set(String(q.id), i);
      const r = rows[i]; r.poolTotal++;
      const topic = q.topic || 'Geral';
      if (!r.topics.has(topic)) r.topics.set(topic,
        { topic, pool: 0, answeredDistinct: 0, attempts: 0, hits: 0, _ids: new Set() });
      r.topics.get(topic).pool++;
    });

    (data.answers || []).forEach(a => {
      if (!a) return;
      // A questão respondida manda (id no pool); senão, casa pela matéria.
      let i = poolById.has(String(a.qid)) ? poolById.get(String(a.qid))
        : assignIndex(a.subject, materias);
      if (i < 0) return;
      const r = rows[i];
      r.attempts++; if (a.correct) r.hits++;
      if (a.qid !== undefined && !r._answeredIds.has(String(a.qid))) {
        r._answeredIds.add(String(a.qid)); r.answeredDistinct++;
      }
      const topic = a.topic || 'Geral';
      if (!r.topics.has(topic)) r.topics.set(topic,
        { topic, pool: 0, answeredDistinct: 0, attempts: 0, hits: 0, _ids: new Set() });
      const t = r.topics.get(topic);
      t.attempts++; if (a.correct) t.hits++;
      if (a.qid !== undefined && !t._ids.has(String(a.qid))) {
        t._ids.add(String(a.qid)); t.answeredDistinct++;
      }
    });

    (data.openErrors || []).forEach(e => {
      const i = assignIndex(e?.subject, materias);
      if (i >= 0) rows[i].openErrors++;
    });

    rows.forEach(r => {
      r.lessonPct = r.lessonsTotal ? r.lessonsDone / r.lessonsTotal : null;
      r.questionGoal = r.poolTotal ? Math.min(QUESTION_GOAL, r.poolTotal) : 0;
      r.questionPct = r.poolTotal
        ? Math.min(1, r.answeredDistinct / r.questionGoal) : null;
      r.accuracyPct = r.attempts ? Math.round(r.hits / r.attempts * 100) : null;
      // Aproveitamento com encolhimento (2/4): 1 acerto em 1 não vira 100%.
      // Sem nenhuma resposta, o componente é 0 (matéria intocada não marca 50%).
      const accShrunk = r.attempts ? (r.hits + 2) / (r.attempts + 4) : 0;
      let num = PARTS.accuracy * accShrunk, den = PARTS.accuracy;
      if (r.lessonPct !== null) { num += PARTS.lessons * r.lessonPct; den += PARTS.lessons; }
      if (r.questionPct !== null) { num += PARTS.questions * r.questionPct; den += PARTS.questions; }
      r.coverage = den ? num / den : 0;
      r.coveragePct = pct(r.coverage);
      r.status = statusOf(r.coverage, r.accuracyPct, r.attempts);
      // Prioridade de ataque: peso no edital x lacuna (erro aberto empurra).
      r.gap = r.weight * (1 - r.coverage) + Math.min(0.5, r.openErrors * 0.05);
      r.topics = [...r.topics.values()]
        .map(({ _ids, ...t }) => ({ ...t,
          accuracyPct: t.attempts ? Math.round(t.hits / t.attempts * 100) : null }))
        .sort((a, b) => b.pool - a.pool || b.attempts - a.attempts);
      delete r._answeredIds;
    });

    const totalWeight = rows.reduce((a, r) => a + r.weight, 0) || 1;
    const overall = rows.reduce((a, r) => a + r.weight * r.coverage, 0) / totalWeight;
    const attack = [...rows].sort((a, b) => b.gap - a.gap).slice(0, 3);
    return {
      target, rows, overall, overallPct: pct(overall), attack,
      totals: {
        lessonsDone: rows.reduce((a, r) => a + r.lessonsDone, 0),
        lessonsTotal: rows.reduce((a, r) => a + r.lessonsTotal, 0),
        answeredDistinct: rows.reduce((a, r) => a + r.answeredDistinct, 0),
        attempts: rows.reduce((a, r) => a + r.attempts, 0),
        hits: rows.reduce((a, r) => a + r.hits, 0),
        openErrors: rows.reduce((a, r) => a + r.openErrors, 0)
      }
    };
  }

  // Ritmo necessário até a prova: pontos de cobertura por semana.
  function pace(overallPct, examDate, now = new Date()) {
    if (!examDate || overallPct === null) return null;
    const days = Math.ceil((new Date(examDate + 'T12:00:00') - now) / DAY);
    if (!Number.isFinite(days)) return null;
    if (days <= 0) return { days, perWeek: null, label: 'Prova hoje ou já passou — só revisão leve.' };
    const weeks = Math.max(1, days / 7);
    const perWeek = Math.round((100 - overallPct) / weeks * 10) / 10;
    return { days, perWeek,
      label: `${days} dia(s) até a prova • para fechar o edital, avance ~${String(perWeek).replace('.', ',')} ponto(s) de cobertura por semana.` };
  }

  // Snapshot diário (1/dia/concurso) e variação vs. ~7 dias atrás.
  function upsertSnapshot(store, targetId, overallPct, date = todayISO()) {
    const s = store && typeof store === 'object' ? store : {};
    s.snapshots = s.snapshots && typeof s.snapshots === 'object' ? s.snapshots : {};
    const list = Array.isArray(s.snapshots[targetId]) ? s.snapshots[targetId] : [];
    const i = list.findIndex(x => x.date === date);
    if (i >= 0) list[i] = { date, overallPct };
    else list.push({ date, overallPct });
    s.snapshots[targetId] = list.sort((a, b) => a.date.localeCompare(b.date)).slice(-90);
    return s;
  }
  function delta7d(store, targetId, overallPct, now = new Date()) {
    const list = store?.snapshots?.[targetId] || [];
    const cutoff = todayISO(new Date(now.getTime() - 7 * DAY));
    const past = [...list].reverse().find(x => x.date <= cutoff);
    return past ? overallPct - past.overallPct : null;
  }

  // ================= coleta das camadas reais =================
  function collect() {
    const warnings = [];
    const v11 = W?.GameGuessAcademyStudyV11;
    const targets = (() => { try { return v11?.targets?.() || []; } catch { return []; } })();
    if (!targets.length) warnings.push('Lista de concursos (Estudar V11 / PE 2027) não carregou.');
    const study = readJSON(STUDY_KEY, {});
    const lessons = (() => { try { return W?.GameGuessAcademyLessonsV12?.all?.() || []; } catch { return []; } })();
    if (!lessons.length) warnings.push('Aulas (V12/V13) não carregaram — cobertura só por questões.');
    const v13 = W?.GameGuessAcademyLessonsV13;
    const pool = (() => { try { return W?.GameGuessAcademyQuestionsV9?.pool?.() || []; } catch { return []; } })();
    if (!pool.length) warnings.push('Banco de questões (V9) não carregou — abra a aba Questões uma vez e volte.');
    const progress = readJSON(PROGRESS_KEY, {});
    const answers = Array.isArray(progress.answers) ? progress.answers : [];
    const openErrors = Object.values(progress.errors || {}).filter(e => e && !e.mastered);
    const checks = readJSON(CHECK_KEY, {});
    return { warnings, targets, study, lessons, v13, pool, answers, openErrors, checks };
  }

  function mapFor(ctx, target) {
    return buildMap(target, {
      lessons: ctx.lessons,
      lessonStatus: ctx.v13?.statusOf ? id => { try { return ctx.v13.statusOf(id); } catch { return 'unread'; } } : {},
      pool: ctx.pool, answers: ctx.answers, openErrors: ctx.openErrors,
      manualChecks: ctx.checks[target.id] || {}
    });
  }

  // ================= UI =================
  let sortMode = 'edital'; // 'edital' | 'lacuna'
  const bar = (valuePct, cls = '') =>
    `<div class="gga22-bar ${cls}" role="progressbar" aria-valuenow="${valuePct ?? 0}" aria-valuemin="0" aria-valuemax="100"><i style="width:${valuePct ?? 0}%"></i></div>`;

  function rowHtml(r) {
    const topics = r.topics.slice(0, 8).map(t => `<li>
        <span>${esc(t.topic)}</span>
        <small>${t.pool} no banco • ${t.answeredDistinct} respondida(s)${t.accuracyPct !== null ? ` • ${t.accuracyPct}% de acerto` : ''}</small>
      </li>`).join('');
    return `<article class="gga22-row">
      <div class="gga22-row-head">
        <div><h4>${esc(r.name)} ${r.manual ? '<span class="gga22-manual" title="Marcado no checklist PE 2027">✓ checklist</span>' : ''}</h4>
        <p class="gga22-meta">Peso ${r.weight} no edital • ${r.status.label}${r.openErrors ? ` • 🧯 ${r.openErrors} erro(s) aberto(s)` : ''}</p></div>
        <strong class="gga22-pct">${r.coveragePct}%</strong>
      </div>
      ${bar(r.coveragePct)}
      <div class="gga22-parts">
        <span>📖 Aulas: ${r.lessonsTotal ? `${r.lessonsDone}/${r.lessonsTotal} (${pct(r.lessonPct)}%)${r.lessonsReading ? ` • ${r.lessonsReading} lendo` : ''}` : 'sem aula no banco'}</span>
        <span>✍️ Questões: ${r.poolTotal ? `${r.answeredDistinct} distinta(s) de ${r.poolTotal} no banco (meta ${r.questionGoal})` : 'sem questão no banco'}</span>
        <span>🎯 Acerto: ${r.accuracyPct !== null ? `${r.accuracyPct}% em ${r.attempts} resposta(s)${r.attempts < 5 ? ' (amostra pequena)' : ''}` : 'ainda sem respostas'}</span>
      </div>
      ${topics ? `<details class="gga22-topics"><summary>Assuntos que mais caem (${r.topics.length})</summary><ul>${topics}</ul></details>` : ''}
      <div class="gga22-actions">
        ${r.lessonsTotal && r.lessonsDone < r.lessonsTotal
          ? `<button type="button" class="gga22-btn" data-gga12-lesson="${esc(r.name)}" data-gga22-lesson="${esc(r.name)}">📖 Próxima aula</button>` : ''}
        ${r.poolTotal
          ? `<button type="button" class="gga22-btn primary" data-gga22-train="${esc(r.name)}">✍️ Treinar 15</button>` : ''}
      </div>
    </article>`;
  }

  function render() {
    const c = $('gga3Content'); if (!c) return;
    const ctx = collect();
    if (!ctx.targets.length) {
      c.innerHTML = `<section class="gga22"><h3>🗺️ Mapa do Edital</h3>
        ${ctx.warnings.map(w => `<p class="gga22-warn">⚠️ ${esc(w)}</p>`).join('')}
        <p class="gga22-meta">Abra a aba 📅 Estudar uma vez e volte aqui.</p></section>`;
      return;
    }
    const own = readJSON(KEY, {});
    const wantedId = own.targetId || ctx.study.config?.targetId;
    const target = ctx.targets.find(t => t.id === wantedId) || ctx.targets[0];
    const map = mapFor(ctx, target);

    // snapshot do dia (só na própria chave)
    const store = upsertSnapshot(own, target.id, map.overallPct);
    store.targetId = target.id;
    try { ls()?.setItem(KEY, JSON.stringify(store)); } catch {}
    const delta = delta7d(store, target.id, map.overallPct);
    const examDate = target.id === ctx.study.config?.targetId && ctx.study.config?.examDate
      ? ctx.study.config.examDate : target.prova;
    const paceInfo = pace(map.overallPct, examDate);
    const rows = sortMode === 'lacuna'
      ? [...map.rows].sort((a, b) => b.gap - a.gap) : map.rows;
    const t = map.totals;

    c.innerHTML = `<section class="gga22">
      <header class="gga22-head"><h3>🗺️ Mapa do Edital</h3>
        <p>Quanto do edital você já cobriu, matéria a matéria — aulas concluídas,
        questões distintas respondidas e aproveitamento, ponderados pelo peso de cada matéria.</p>
        ${ctx.warnings.map(w => `<p class="gga22-warn">⚠️ ${esc(w)}</p>`).join('')}
        <label class="gga22-label" for="gga22Target">Concurso</label>
        <select id="gga22Target" class="gga22-select">
          ${ctx.targets.map(x => `<option value="${esc(x.id)}"${x.id === target.id ? ' selected' : ''}>${esc(x.orgao)} — ${esc(x.cargo)}</option>`).join('')}
        </select>
        <p class="gga22-meta">${esc(target.banca || '')}${target.status ? ` • ${esc(target.status)}` : ''}</p>
      </header>

      <div class="gga22-hero">
        <div class="gga22-hero-num"><strong>${map.overallPct}%</strong><span>do edital coberto</span>
        ${delta !== null ? `<small>${delta > 0 ? `▲ +${delta}` : delta < 0 ? `▼ ${delta}` : '= 0'} ponto(s) em 7 dias</small>` : ''}</div>
        <div class="gga22-hero-side">${bar(map.overallPct, 'big')}
          <p class="gga22-meta">📖 ${t.lessonsDone}/${t.lessonsTotal} aulas • ✍️ ${t.answeredDistinct} questões distintas
          ${t.attempts ? `• 🎯 ${Math.round(t.hits / t.attempts * 100)}% de acerto em ${t.attempts}` : ''}
          ${t.openErrors ? `• 🧯 ${t.openErrors} erro(s) aberto(s)` : ''}</p>
          ${paceInfo ? `<p class="gga22-meta">⏳ ${esc(paceInfo.label)}</p>` : ''}
        </div>
      </div>

      ${map.attack.length && map.overallPct < 100 ? `<div class="gga22-attack">
        <h4>⚔️ Ataque agora (maior peso × maior lacuna)</h4>
        ${map.attack.map(r => `<div class="gga22-attack-row">
          <span><b>${esc(r.name)}</b> — ${r.coveragePct}% coberto, peso ${r.weight}</span>
          ${r.poolTotal ? `<button type="button" class="gga22-mini" data-gga22-train="${esc(r.name)}">✍️ Treinar</button>`
            : r.lessonsTotal ? `<button type="button" class="gga22-mini" data-gga12-lesson="${esc(r.name)}" data-gga22-lesson="${esc(r.name)}">📖 Aula</button>` : ''}
        </div>`).join('')}
      </div>` : ''}

      <div class="gga22-sort" role="group" aria-label="Ordenar matérias">
        <button type="button" class="gga22-chip${sortMode === 'edital' ? ' on' : ''}" data-gga22-sort="edital">Ordem do edital</button>
        <button type="button" class="gga22-chip${sortMode === 'lacuna' ? ' on' : ''}" data-gga22-sort="lacuna">Maior lacuna primeiro</button>
      </div>
      ${rows.map(rowHtml).join('')}
      <p class="gga22-meta gga22-foot">Como é calculado: 40% aulas concluídas da matéria + 35% questões
      distintas respondidas (meta de ${QUESTION_GOAL} por matéria, ou o que houver no banco) + 25% aproveitamento
      (com ajuste para amostras pequenas). Matéria sem aula ou sem questão no banco tem o peso redistribuído —
      não estudar, não: conta zero. O progresso fica neste aparelho.</p>
    </section>`;
    bind(ctx);
    c.scrollIntoView?.({ block: 'start' });
  }

  function bind(ctx) {
    $('gga22Target')?.addEventListener('change', e => {
      const own = readJSON(KEY, {}); own.targetId = e.target.value;
      try { ls()?.setItem(KEY, JSON.stringify(own)); } catch {}
      render();
    });
    document.querySelectorAll('[data-gga22-sort]').forEach(b =>
      b.addEventListener('click', () => { sortMode = b.dataset.gga22Sort; render(); }));
    document.querySelectorAll('[data-gga22-train]').forEach(b =>
      b.addEventListener('click', () => {
        const subject = b.dataset.gga22Train;
        // A V11 só registra o listener de 'gg-train-subject' ao renderizar:
        // abre a aba Estudar primeiro (garante o listener) e então dispara.
        document.querySelector('[data-gga11-tab]')?.click();
        setTimeout(() => document.dispatchEvent(
          new CustomEvent('gg-train-subject', { detail: { subject } })), 60);
      }));
    // Aula: com a V13 presente, ela intercepta [data-gga12-lesson] (capture)
    // e abre a próxima da trilha — não fazemos nada. Sem V13, fallback V12.
    if (!ctx.v13) document.querySelectorAll('[data-gga22-lesson]').forEach(b =>
      b.addEventListener('click', () => {
        const v12 = W?.GameGuessAcademyLessonsV12;
        const lesson = v12?.lessonOfDay?.(b.dataset.gga22Lesson);
        if (lesson && v12.open) v12.open(lesson);
      }));
  }

  // ================= montagem na navegação (padrão V20/V21) =================
  function mount() {
    const nav = document.querySelector('#academyScreen #gga6Nav');
    if (!nav || document.querySelector('[data-gga22-tab]')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.gga22Tab = 'edital';
    b.innerHTML = '<span>🗺️</span>Edital';
    b.addEventListener('click', () => {
      document.querySelectorAll('#academyScreen .gga3-tabs button, [data-gga6-tab], [data-gga9-tab], [data-gga10-tab], [data-gga11-tab], [data-pe27-tab], [data-gga13-tab], [data-gga14-tab], [data-gga16-tab], [data-gga17-tab], [data-gga18-tab], [data-gga19-tab], [data-gga20-tab], [data-gga21-tab], [data-gga22-tab]')
        .forEach(x => x.classList.toggle('active', x === b));
      render();
    });
    const anchor = nav.querySelector('[data-gga21-tab]') || nav.querySelector('[data-gga11-tab]');
    if (anchor && anchor.nextSibling) nav.insertBefore(b, anchor.nextSibling);
    else if (anchor) nav.appendChild(b);
    else nav.appendChild(b);
  }

  const api = { render, KEY,
    _test: { subjectScore, assignIndex, buildMap, pace, upsertSnapshot, delta7d, statusOf, QUESTION_GOAL, PARTS } };
  if (typeof document !== 'undefined') {
    document.addEventListener('click', e => {
      const btn = e.target.closest?.('#academyScreen #gga6Nav button, #academyScreen .gga3-tabs button');
      if (btn && !btn.dataset.gga22Tab)
        document.querySelector('[data-gga22-tab]')?.classList.remove('active');
    });
    if (typeof MutationObserver !== 'undefined' && document.documentElement)
      new MutationObserver(mount).observe(document.documentElement, { childList: true, subtree: true });
    document.addEventListener('DOMContentLoaded', mount);
    mount();
  }
  if (W) W.GameGuessAcademyEditalV22 = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
