(() => {
  'use strict';
  /* Academia V23 — 🧭 Radar de Concursos (prontidão comparada + viabilidade).
     Camada ADITIVA, mobile-first: não altera nenhum arquivo existente e só
     escreve na própria chave (ggAcademyRadarV23: horas simuladas + ordenação).
     Carregar DEPOIS de academy-edital-v22.js (última camada da Academia):
       <link rel="stylesheet" href="/academy-radar-v23.css?v=23.0.0">
       <script src="/academy-radar-v23.js?v=23.0.0" defer></script>

     A lacuna que ela fecha (auditoria da main em 21/12/2026):
       Estudar V11, Evolução V20, Reta Final V17 e Mapa do Edital V22 olham
       para UM concurso por vez (o alvo escolhido). Nenhuma responde:
       "entre os 11 concursos de PE 2027 + OAB, em qual estou mais pronto,
        qual cabe nas horas que eu realmente tenho até a prova, e qual
        matéria levanta vários editais ao mesmo tempo (matéria-coringa)?"
     O Radar calcula a cobertura de TODOS os concursos de uma vez reusando
     o motor da V22 (GameGuessAcademyEditalV22._test.buildMap — mesmo número
     do Mapa do Edital, sem fórmula paralela), estima o esforço restante em
     horas e cruza com o prazo e com as horas/dia do plano (V11), com um
     simulador "e se eu estudar Xh/dia?" que não toca na config da V11.

     Integrações (só leitura / APIs já publicadas, conferidas na main):
       - concursos/pesos/prazos: GameGuessAcademyStudyV11.targets();
         config atual (targetId/examDate/hours/daysPerWeek) lida de
         ggAcademyStudyV11 (só leitura);
       - cobertura por concurso: V22._test.buildMap(target, dados) com os
         mesmos dados que a V22 coleta (aulas V12.all + status V13.statusOf,
         pool V9.pool, histórico ggAcademyProgressV14, checklist PE 2027);
       - ações: treinar dispara 'gg-train-subject' (V11 escuta, 15 questões);
         aula usa [data-gga12-lesson="<matéria>"] (V13 intercepta);
         "usar como alvo" chama GameGuessAcademyStudyV11.openWithTarget(id)
         — ÚNICA escrita fora da própria chave, e só por clique explícito,
         pois é exatamente a troca de alvo que a própria V11 oferece.
     Sem a V22, degrada com aviso (não inventa uma segunda fórmula de
     cobertura que divergiria do Mapa do Edital). */

  const W = typeof window !== 'undefined' ? window : null;
  if (W && W.GameGuessAcademyRadarV23) return;

  const KEY = 'ggAcademyRadarV23';
  const STUDY_KEY = 'ggAcademyStudyV11';
  const PROGRESS_KEY = 'ggAcademyProgressV14';
  const CHECK_KEY = 'ggAcademyPE2027Checklist';
  const DAY = 864e5;
  // Premissas do esforço restante (mostradas na tela, ajustáveis aqui):
  const LESSON_HOURS = 0.25;   // ~15 min por aula restante (aulas enxutas V13)
  const QUESTIONS_PER_HOUR = 15; // mesmo ritmo do plano V11 (~15 questões/h)
  const QUESTION_GOAL = 50;    // mesma meta de questões distintas da V22
  // Horas totais estimadas por ponto de peso do edital, por nível — mesma
  // premissa do suggestedHours da V11, para o Radar não prometer um ritmo
  // diferente do plano. Esforço restante = total x (1 - cobertura).
  const LEVEL_FACTORS = { comecando: 12, revisando: 8, avancado: 5 };

  const $ = id => (typeof document !== 'undefined' ? document.getElementById(id) : null);
  const esc = v => String(v ?? '').replace(/[&<>\"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().trim();
  const ls = () => { try { return typeof localStorage !== 'undefined' ? localStorage : null; } catch { return null; } };
  const readJSON = (k, fb) => { try { const v = JSON.parse(ls()?.getItem(k) || 'null'); return v && typeof v === 'object' ? v : fb; } catch { return fb; } };
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const round1 = v => Math.round(v * 10) / 10;
  const fmtH = v => v === null || v === undefined ? '—'
    : String(round1(v)).replace('.', ',') + 'h';

  // ================= núcleo puro (testável sem DOM) =================
  // Esforço restante de UMA matéria a partir da linha do mapa V22.
  function effortForRow(row) {
    const lessonsLeft = Math.max(0, (row.lessonsTotal || 0) - (row.lessonsDone || 0));
    const goal = row.questionGoal !== undefined && row.questionGoal !== null
      ? row.questionGoal : Math.min(QUESTION_GOAL, row.poolTotal || 0);
    const questionsLeft = Math.max(0, goal - (row.answeredDistinct || 0));
    return {
      lessonsLeft, questionsLeft,
      hours: lessonsLeft * LESSON_HOURS + questionsLeft / QUESTIONS_PER_HOUR
    };
  }

  // Veredito de viabilidade: esforço restante x horas disponíveis até a prova.
  function verdictFor(effortHours, availableHours, daysLeft) {
    if (daysLeft === null || daysLeft === undefined)
      return { id: 'sem-data', label: '🗓️ Sem data oficial', ratio: null };
    if (daysLeft <= 0)
      return { id: 'passou', label: '⌛ Prova hoje ou já passou', ratio: null };
    if (effortHours <= 0.5)
      return { id: 'fechado', label: '🏆 Edital praticamente fechado', ratio: 0 };
    if (!availableHours || availableHours <= 0)
      return { id: 'inviavel', label: '🔴 Não cabe no prazo', ratio: Infinity };
    const ratio = effortHours / availableHours;
    if (ratio <= 0.6) return { id: 'folgado', label: '🟢 Cabe com folga', ratio };
    if (ratio <= 1) return { id: 'viavel', label: '🟢 Viável no seu ritmo', ratio };
    if (ratio <= 1.5) return { id: 'apertado', label: '🟡 Apertado — precisa acelerar', ratio };
    return { id: 'inviavel', label: '🔴 Não cabe nesse ritmo', ratio };
  }

  /* Um concurso no Radar.
     target: {id,orgao,cargo,banca,prova,materias} (V11.targets)
     map: retorno de V22 buildMap ({overallPct, rows, attack, totals})
     opts: {now, hoursPerDay, daysPerWeek, examDate} — examDate sobrescreve
     target.prova (data que o usuário definiu no Estudar para o alvo atual). */
  function entryFor(target, map, opts = {}) {
    const now = opts.now ? new Date(opts.now) : new Date();
    const hoursPerDay = clamp(Number(opts.hoursPerDay) || 2, 0.5, 10);
    const daysPerWeek = clamp(Number(opts.daysPerWeek) || 6, 1, 7);
    const examDate = opts.examDate || target?.prova || '';
    let daysLeft = null;
    if (examDate) {
      const d = Math.ceil((new Date(examDate + 'T12:00:00') - now) / DAY);
      daysLeft = Number.isFinite(d) ? d : null;
    }
    const rows = map?.rows || [];
    const effort = rows.reduce((acc, r) => {
      const e = effortForRow(r);
      acc.lessonsLeft += e.lessonsLeft;
      acc.questionsLeft += e.questionsLeft;
      return acc;
    }, { lessonsLeft: 0, questionsLeft: 0 });
    const totalWeight = rows.reduce((a, r) => a + (r.weight || 1), 0);
    const factor = LEVEL_FACTORS[opts.level] || LEVEL_FACTORS.revisando;
    const coverage = map?.overall !== undefined && map?.overall !== null
      ? clamp(map.overall, 0, 1) : clamp((map?.overallPct || 0) / 100, 0, 1);
    effort.hours = totalWeight * factor * (1 - coverage);
    const studyDays = daysLeft !== null && daysLeft > 0
      ? Math.max(1, Math.round(daysLeft * daysPerWeek / 7)) : null;
    const availableHours = studyDays !== null ? studyDays * hoursPerDay : null;
    const verdict = verdictFor(effort.hours, availableHours, daysLeft);
    const neededPerDay = studyDays !== null && effort.hours > 0.5
      ? round1(effort.hours / studyDays) : (effort.hours <= 0.5 ? 0 : null);
    const t = map?.totals || {};
    return {
      id: target?.id, orgao: target?.orgao || '', cargo: target?.cargo || '',
      banca: target?.banca || '', status: target?.status || '',
      examDate: examDate || null, daysLeft,
      coveragePct: map?.overallPct ?? 0,
      accuracyPct: t.attempts ? Math.round(t.hits / t.attempts * 100) : null,
      attempts: t.attempts || 0, openErrors: t.openErrors || 0,
      lessonsDone: t.lessonsDone || 0, lessonsTotal: t.lessonsTotal || 0,
      effortHours: round1(effort.hours),
      lessonsLeft: effort.lessonsLeft, questionsLeft: effort.questionsLeft,
      availableHours: availableHours !== null ? round1(availableHours) : null,
      neededPerDay, verdict,
      attack: (map?.attack || []).map(r => ({
        name: r.name, weight: r.weight, coveragePct: r.coveragePct,
        poolTotal: r.poolTotal || 0, lessonsTotal: r.lessonsTotal || 0,
        lessonsDone: r.lessonsDone || 0
      })),
      rows
    };
  }

  // Recalcula só a viabilidade com outras horas/dia (simulador), sem
  // refazer os mapas — é o que o slider chama, barato no celular.
  function withHours(entry, hoursPerDay, daysPerWeek) {
    const h = clamp(Number(hoursPerDay) || 2, 0.5, 10);
    const dpw = clamp(Number(daysPerWeek) || 6, 1, 7);
    const studyDays = entry.daysLeft !== null && entry.daysLeft > 0
      ? Math.max(1, Math.round(entry.daysLeft * dpw / 7)) : null;
    const availableHours = studyDays !== null ? round1(studyDays * h) : null;
    return { ...entry, availableHours,
      verdict: verdictFor(entry.effortHours, availableHours, entry.daysLeft) };
  }

  const SORTS = {
    prontidao: { label: 'Mais pronto primeiro',
      cmp: (a, b) => b.coveragePct - a.coveragePct || a.effortHours - b.effortHours },
    viabilidade: { label: 'Mais viável primeiro',
      cmp: (a, b) => {
        const ra = a.verdict.ratio, rb = b.verdict.ratio;
        if (ra === null && rb === null) return b.coveragePct - a.coveragePct;
        if (ra === null) return 1;
        if (rb === null) return -1;
        return ra - rb || b.coveragePct - a.coveragePct;
      } },
    prazo: { label: 'Prova mais perto',
      cmp: (a, b) => {
        if (a.daysLeft === null && b.daysLeft === null) return b.coveragePct - a.coveragePct;
        if (a.daysLeft === null) return 1;
        if (b.daysLeft === null) return -1;
        return a.daysLeft - b.daysLeft;
      } }
  };
  function rankEntries(entries, mode) {
    const sort = SORTS[mode] || SORTS.prontidao;
    return [...(entries || [])].sort(sort.cmp);
  }

  /* Matérias-coringa: a mesma matéria aparece em vários editais; estudar
     ela levanta todos de uma vez. Pontuação = soma de peso × lacuna nos
     concursos em que ela aparece (lacuna = 1 − cobertura da matéria). */
  function synergy(entries, limit = 5) {
    const bySubject = new Map();
    (entries || []).forEach(e => {
      (e.rows || []).forEach(r => {
        const key = norm(r.name);
        if (!key) return;
        if (!bySubject.has(key)) bySubject.set(key, {
          name: r.name, concursos: [], score: 0,
          poolTotal: 0, lessonsTotal: 0, lessonsDone: 0, _covW: 0, _w: 0
        });
        const s = bySubject.get(key);
        s.concursos.push(e.orgao || e.id);
        s.score += (r.weight || 1) * (1 - (r.coverage ?? (r.coveragePct || 0) / 100));
        s.poolTotal = Math.max(s.poolTotal, r.poolTotal || 0);
        s.lessonsTotal = Math.max(s.lessonsTotal, r.lessonsTotal || 0);
        s.lessonsDone = Math.max(s.lessonsDone, r.lessonsDone || 0);
        s._covW += (r.weight || 1) * (r.coveragePct || 0);
        s._w += (r.weight || 1);
      });
    });
    return [...bySubject.values()]
      .map(s => ({ name: s.name, concursos: s.concursos,
        count: s.concursos.length, score: round1(s.score),
        avgCoveragePct: s._w ? Math.round(s._covW / s._w) : 0,
        poolTotal: s.poolTotal, lessonsTotal: s.lessonsTotal,
        lessonsDone: s.lessonsDone }))
      .filter(s => s.count >= 2 && s.score > 0)
      .sort((a, b) => b.score - a.score || b.count - a.count)
      .slice(0, limit);
  }

  // Resumo acionável do topo: melhor aposta viável + mais perto de fechar.
  function headline(entries) {
    const list = entries || [];
    if (!list.length) return null;
    const feasible = list.filter(e =>
      ['folgado', 'viavel', 'fechado'].includes(e.verdict.id));
    const bestBet = feasible.length
      ? [...feasible].sort((a, b) => b.coveragePct - a.coveragePct)[0] : null;
    const closest = [...list].sort((a, b) =>
      b.coveragePct - a.coveragePct || a.effortHours - b.effortHours)[0];
    const urgent = list.filter(e => e.daysLeft !== null && e.daysLeft > 0)
      .sort((a, b) => a.daysLeft - b.daysLeft)[0] || null;
    return { bestBet, closest, urgent };
  }

  // ================= coleta das camadas reais =================
  function collect() {
    const warnings = [];
    const v11 = W?.GameGuessAcademyStudyV11;
    const targets = (() => { try { return v11?.targets?.() || []; } catch { return []; } })();
    if (!targets.length) warnings.push('Lista de concursos (Estudar V11 / PE 2027) não carregou.');
    const buildMap = W?.GameGuessAcademyEditalV22?._test?.buildMap;
    if (!buildMap) warnings.push('Mapa do Edital (V22) não carregou — o Radar usa o mesmo motor de cobertura dele e não inventa outro número.');
    const study = readJSON(STUDY_KEY, {});
    const lessons = (() => { try { return W?.GameGuessAcademyLessonsV12?.all?.() || []; } catch { return []; } })();
    const v13 = W?.GameGuessAcademyLessonsV13;
    const pool = (() => { try { return W?.GameGuessAcademyQuestionsV9?.pool?.() || []; } catch { return []; } })();
    if (!pool.length) warnings.push('Banco de questões (V9) não carregou — abra a aba Questões uma vez e volte.');
    const progress = readJSON(PROGRESS_KEY, {});
    return {
      warnings, targets, buildMap, study, lessons, v13, pool,
      answers: Array.isArray(progress.answers) ? progress.answers : [],
      openErrors: Object.values(progress.errors || {}).filter(e => e && !e.mastered),
      checks: readJSON(CHECK_KEY, {})
    };
  }

  // Mapas de todos os concursos: calculado 1x ao abrir a aba (pool grande);
  // o slider de horas só recalcula viabilidade sobre o resultado guardado.
  let cache = null; // {entries, synergy, currentTargetId, daysPerWeek}
  function compute(ctx, hoursPerDay) {
    const cfg = ctx.study.config || {};
    const daysPerWeek = clamp(Number(cfg.daysPerWeek) || 6, 1, 7);
    const entries = ctx.targets.map(target => {
      const map = ctx.buildMap(target, {
        lessons: ctx.lessons,
        lessonStatus: ctx.v13?.statusOf
          ? id => { try { return ctx.v13.statusOf(id); } catch { return 'unread'; } } : {},
        pool: ctx.pool, answers: ctx.answers, openErrors: ctx.openErrors,
        manualChecks: ctx.checks[target.id] || {}
      });
      return entryFor(target, map, {
        hoursPerDay, daysPerWeek, level: cfg.level,
        examDate: target.id === cfg.targetId && cfg.examDate ? cfg.examDate : target.prova
      });
    });
    return { entries, synergy: synergy(entries),
      currentTargetId: cfg.targetId || null, daysPerWeek };
  }

  // ================= UI =================
  const bar = pctValue =>
    `<div class="gga23-bar" role="progressbar" aria-valuenow="${pctValue ?? 0}" aria-valuemin="0" aria-valuemax="100"><i style="width:${clamp(pctValue ?? 0, 0, 100)}%"></i></div>`;
  const fmtDate = iso => {
    if (!iso) return '';
    const d = new Date(iso + 'T12:00:00');
    return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('pt-BR');
  };

  function ownState() {
    const own = readJSON(KEY, {});
    return {
      hours: own.hours !== undefined ? clamp(Number(own.hours) || 2, 0.5, 6) : null,
      sort: SORTS[own.sort] ? own.sort : 'viabilidade'
    };
  }
  function saveOwn(patch) {
    const own = { ...readJSON(KEY, {}), ...patch };
    try { ls()?.setItem(KEY, JSON.stringify(own)); } catch {}
  }

  function cardHtml(e, isCurrent) {
    const a = e.attack[0];
    const prazo = e.daysLeft === null
      ? 'sem data oficial ainda'
      : e.daysLeft <= 0 ? `prova em ${fmtDate(e.examDate)} (hoje ou já passou)`
      : `prova em ${fmtDate(e.examDate)} • faltam ${e.daysLeft} dia(s)`;
    return `<article class="gga23-card${isCurrent ? ' current' : ''}">
      <div class="gga23-card-head">
        <div><h4>${esc(e.orgao)}${isCurrent ? ' <span class="gga23-tag">seu alvo atual</span>' : ''}</h4>
        <p class="gga23-meta">${esc(e.cargo)}${e.banca ? ` • ${esc(e.banca)}` : ''}</p></div>
        <strong class="gga23-pct">${e.coveragePct}%</strong>
      </div>
      ${bar(e.coveragePct)}
      <p class="gga23-verdict v-${esc(e.verdict.id)}">${esc(e.verdict.label)}</p>
      <p class="gga23-meta">⏳ ${esc(prazo)}<br>
      🧮 Faltam ~${fmtH(e.effortHours)} de estudo para fechar o edital (${e.lessonsLeft} aula(s) e ${e.questionsLeft} questão(ões) distinta(s) até a meta mínima do Mapa)
      ${e.availableHours !== null ? ` • você tem ~${fmtH(e.availableHours)} até lá nesse ritmo` : ''}
      ${e.neededPerDay !== null && e.daysLeft > 0 ? `<br>📐 Para fechar: ~${fmtH(e.neededPerDay)}/dia de estudo` : ''}
      ${e.attempts ? `<br>🎯 ${e.accuracyPct}% de acerto em ${e.attempts} resposta(s)${e.openErrors ? ` • 🧯 ${e.openErrors} erro(s) aberto(s)` : ''}` : '<br>🎯 Ainda sem respostas registradas nas matérias deste edital'}</p>
      ${a ? `<p class="gga23-attack">⚔️ Ataque primeiro: <b>${esc(a.name)}</b> (${a.coveragePct}% coberto, peso ${a.weight})</p>` : ''}
      <div class="gga23-actions">
        ${a && a.poolTotal ? `<button type="button" class="gga23-btn primary" data-gga23-train="${esc(a.name)}">✍️ Treinar ${esc(a.name)}</button>` : ''}
        ${a && a.lessonsTotal && a.lessonsDone < a.lessonsTotal ? `<button type="button" class="gga23-btn" data-gga12-lesson="${esc(a.name)}">📖 Aula</button>` : ''}
        ${!isCurrent ? `<button type="button" class="gga23-btn" data-gga23-target="${esc(e.id)}">🎯 Usar como alvo</button>` : ''}
        <button type="button" class="gga23-btn" data-gga23-edital="1">🗺️ Mapa do Edital</button>
      </div>
    </article>`;
  }

  function render() {
    const c = $('gga3Content'); if (!c) return;
    const ctx = collect();
    if (!ctx.targets.length || !ctx.buildMap) {
      c.innerHTML = `<section class="gga23"><h3>🧭 Radar de Concursos</h3>
        ${ctx.warnings.map(w => `<p class="gga23-warn">⚠️ ${esc(w)}</p>`).join('')}
        <p class="gga23-meta">Abra a aba 📅 Estudar uma vez e volte aqui.</p></section>`;
      return;
    }
    const own = ownState();
    const cfgHours = clamp(Number(ctx.study.config?.hours) || 2, 0.5, 6);
    const hours = own.hours !== null ? own.hours : cfgHours;
    if (!cache) cache = compute(ctx, hours);
    const entries = cache.entries.map(e => withHours(e, hours, cache.daysPerWeek));
    const ranked = rankEntries(entries, own.sort);
    const head = headline(entries);
    const coringas = cache.synergy;

    c.innerHTML = `<section class="gga23">
      <header class="gga23-head"><h3>🧭 Radar de Concursos</h3>
        <p>Todos os concursos de PE 2027 + OAB lado a lado: quanto do edital
        você já cobriu em cada um, quanto esforço falta em horas e se isso
        cabe até a prova no seu ritmo. Cobertura calculada pelo mesmo motor
        do 🗺️ Mapa do Edital.</p>
        ${ctx.warnings.map(w => `<p class="gga23-warn">⚠️ ${esc(w)}</p>`).join('')}
      </header>

      ${head ? `<div class="gga23-hero">
        ${head.bestBet ? `<p>🏅 <b>Melhor aposta viável:</b> ${esc(head.bestBet.orgao)} — ${head.bestBet.coveragePct}% coberto e ${esc(head.bestBet.verdict.label.replace(/^\S+\s/, '').toLowerCase())}.</p>`
          : `<p>🏅 Nenhum concurso com data cabe folgado nesse ritmo — aumente as horas no simulador ou foque no mais próximo de fechar.</p>`}
        <p>🎯 <b>Mais perto de fechar:</b> ${esc(head.closest.orgao)} (${head.closest.coveragePct}%, faltam ~${fmtH(head.closest.effortHours)}).
        ${head.urgent ? `<br>⏰ <b>Prova mais perto:</b> ${esc(head.urgent.orgao)} em ${head.urgent.daysLeft} dia(s) — ${head.urgent.coveragePct}% coberto.` : ''}</p>
      </div>` : ''}

      <div class="gga23-sim">
        <label for="gga23Hours">🕐 Simulador: <b id="gga23HoursLabel">${fmtH(hours)}/dia</b>
          <span class="gga23-meta">(${cache.daysPerWeek}x/semana, como no seu plano; simular aqui não muda o plano)</span></label>
        <input id="gga23Hours" type="range" min="0.5" max="6" step="0.5" value="${hours}"
          aria-label="Horas de estudo por dia para simular">
      </div>

      ${coringas.length ? `<div class="gga23-coringa">
        <h4>🃏 Matérias-coringa (levantam vários editais de uma vez)</h4>
        ${coringas.map(s => `<div class="gga23-coringa-row">
          <span><b>${esc(s.name)}</b> — aparece em ${s.count} concursos
            (${s.concursos.map(esc).join(', ')}), cobertura média ${s.avgCoveragePct}%</span>
          <span class="gga23-coringa-btns">
            ${s.poolTotal ? `<button type="button" class="gga23-mini" data-gga23-train="${esc(s.name)}">✍️ Treinar</button>` : ''}
            ${s.lessonsTotal && s.lessonsDone < s.lessonsTotal ? `<button type="button" class="gga23-mini" data-gga12-lesson="${esc(s.name)}">📖 Aula</button>` : ''}
          </span>
        </div>`).join('')}
      </div>` : ''}

      <div class="gga23-sort" role="group" aria-label="Ordenar concursos">
        ${Object.entries(SORTS).map(([id, s]) =>
          `<button type="button" class="gga23-chip${own.sort === id ? ' on' : ''}" data-gga23-sort="${id}">${esc(s.label)}</button>`).join('')}
      </div>
      ${ranked.map(e => cardHtml(e, e.id === cache.currentTargetId)).join('')}
      <p class="gga23-meta gga23-foot">Como é calculado: cobertura = Mapa do Edital (V22).
      Esforço restante ≈ horas totais do edital (peso somado × fator do seu nível no
      plano, como no 📅 Estudar) × lacuna de cobertura — estimativa de ordem de
      grandeza, não promessa: matéria difícil e revisão de erros pedem mais. Concursos
      sem data oficial não têm veredito de viabilidade. O progresso fica neste aparelho.</p>
    </section>`;
    bind();
    c.scrollIntoView?.({ block: 'start' });
  }

  function bind() {
    $('gga23Hours')?.addEventListener('input', e => {
      const hours = clamp(Number(e.target.value) || 2, 0.5, 6);
      const label = $('gga23HoursLabel');
      if (label) label.textContent = fmtH(hours) + '/dia';
      saveOwn({ hours });
      // Re-render leve: viabilidade recalculada do cache, sem refazer mapas.
      clearTimeout(bind._t);
      bind._t = setTimeout(render, 180);
    });
    document.querySelectorAll('[data-gga23-sort]').forEach(b =>
      b.addEventListener('click', () => { saveOwn({ sort: b.dataset.gga23Sort }); render(); }));
    document.querySelectorAll('[data-gga23-train]').forEach(b =>
      b.addEventListener('click', () => {
        // A V11 só registra o listener de 'gg-train-subject' ao renderizar:
        // abre a aba Estudar primeiro (garante o listener) e então dispara.
        document.querySelector('[data-gga11-tab]')?.click();
        setTimeout(() => document.dispatchEvent(
          new CustomEvent('gg-train-subject', { detail: { subject: b.dataset.gga23Train } })), 60);
      }));
    document.querySelectorAll('[data-gga23-target]').forEach(b =>
      b.addEventListener('click', () => {
        // Troca explícita de alvo pela API da própria V11 (recalcula o plano).
        cache = null;
        W?.GameGuessAcademyStudyV11?.openWithTarget?.(b.dataset.gga23Target);
      }));
    document.querySelectorAll('[data-gga23-edital]').forEach(b =>
      b.addEventListener('click', () =>
        document.querySelector('[data-gga22-tab]')?.click()));
    // Aula: a V13 intercepta [data-gga12-lesson] (capture) — nada a fazer.
  }

  // ================= montagem na navegação (padrão V20–V22) =================
  function mount() {
    const nav = document.querySelector('#academyScreen #gga6Nav');
    if (!nav || document.querySelector('[data-gga23-tab]')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.gga23Tab = 'radar';
    b.innerHTML = '<span>🧭</span>Radar';
    b.addEventListener('click', () => {
      document.querySelectorAll('#academyScreen .gga3-tabs button, [data-gga6-tab], [data-gga9-tab], [data-gga10-tab], [data-gga11-tab], [data-pe27-tab], [data-gga13-tab], [data-gga14-tab], [data-gga16-tab], [data-gga17-tab], [data-gga18-tab], [data-gga19-tab], [data-gga20-tab], [data-gga21-tab], [data-gga22-tab], [data-gga23-tab]')
        .forEach(x => x.classList.toggle('active', x === b));
      cache = null; // progresso pode ter mudado desde a última visita
      render();
    });
    const anchor = nav.querySelector('[data-gga22-tab]') || nav.querySelector('[data-gga11-tab]');
    if (anchor && anchor.nextSibling) nav.insertBefore(b, anchor.nextSibling);
    else if (anchor) nav.appendChild(b);
    else nav.appendChild(b);
  }

  const api = { render, KEY,
    _test: { effortForRow, verdictFor, entryFor, withHours, rankEntries,
      synergy, headline, SORTS, LESSON_HOURS, QUESTIONS_PER_HOUR } };
  if (typeof document !== 'undefined') {
    document.addEventListener('click', e => {
      const btn = e.target.closest?.('#academyScreen #gga6Nav button, #academyScreen .gga3-tabs button');
      if (btn && !btn.dataset.gga23Tab)
        document.querySelector('[data-gga23-tab]')?.classList.remove('active');
    });
    if (typeof MutationObserver !== 'undefined' && document.documentElement)
      new MutationObserver(mount).observe(document.documentElement, { childList: true, subtree: true });
    document.addEventListener('DOMContentLoaded', mount);
    mount();
  }
  if (W) W.GameGuessAcademyRadarV23 = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
