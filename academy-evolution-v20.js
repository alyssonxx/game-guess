(() => {
  'use strict';
  // Academia V20 — 📈 Evolução & Projeção (camada aditiva, mobile-first).
  //
  // Por que existe: a V14 mostra o retrato (%, últimos 7/30 dias, barras por
  // matéria) e a V18 monta o treino a partir do assunto fraco — mas nenhuma
  // mostra a TRAJETÓRIA: estou melhorando? em qual matéria? nesse ritmo,
  // onde chego no dia da prova? quantas questões/semana preciso para fechar
  // a lacuna até a meta? A V20 responde isso só lendo o que já existe:
  //   - histórico:  localStorage 'ggAcademyProgressV14' (answers + sims)
  //   - alvo/data:  localStorage 'ggAcademyStudyV11' (config) +
  //                 window.GameGuessAcademyStudyV11.targets()
  //   - ação:       window.GameGuessAcademyAdaptiveV18.startSession(10, foco)
  //                 e o interceptador de aulas [data-gga12-lesson] (V13)
  // Escrita própria só em 'ggAcademyEvolutionV20' ({ goalPct }). Sem V11/V14/
  // V18 ela degrada com avisos, nunca quebra as outras abas.
  const W = typeof window !== 'undefined' ? window : null;
  const $ = id => document.getElementById(id);
  const esc = v => String(v ?? '').replace(/[&<>\"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const KEY = 'ggAcademyEvolutionV20';
  const DAY = 864e5, WEEK = 7 * DAY;
  const GOALS = [60, 70, 75, 80];
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const ls = () => { try { return W?.localStorage || null; } catch { return null; } };

  // ---------- núcleo puro (testável em Node) ----------

  // Mesmo casamento matéria↔edital da V14/V18 (3 exato, 2 contém, 1 parcial).
  function subjectScore(qSubject, wanted) {
    const a = norm(qSubject), b = norm(wanted);
    if (!a || !b) return 0;
    if (a === b) return 3;
    const words = b.split(/[^a-z0-9]+/).filter(w => w.length > 3);
    if (words.length && words.every(w => a.includes(w))) return 2;
    if (words.some(w => a.includes(w))) return 1;
    return 0;
  }
  // Matéria do edital à qual a resposta pertence (melhor casamento >= 2;
  // parcial=1 é ambíguo demais — ex.: "Direito" casaria com tudo).
  function materiaOf(subject, materias) {
    let best = null, bestScore = 1;
    (materias || []).forEach(([name]) => {
      const s = subjectScore(subject, name);
      if (s > bestScore) { bestScore = s; best = name; }
    });
    return best;
  }

  // Série em janelas móveis de 7 dias terminando hoje (semana 0 = últimos
  // 7 dias). Janela sem resposta vira pct:null (buraco no gráfico, não 0%).
  function weeklySeries(answers, weeks = 12, now = Date.now()) {
    const out = [];
    for (let i = weeks - 1; i >= 0; i--) {
      const end = now - i * WEEK, start = end - WEEK;
      const inWin = (answers || []).filter(a => a && a.at > start && a.at <= end);
      const hits = inWin.filter(a => a.correct).length;
      out.push({ start, end, weeksAgo: i, total: inWin.length, hits,
        pct: inWin.length ? Math.round(hits / inWin.length * 100) : null });
    }
    return out;
  }

  // Tendência pp/semana: regressão linear ponderada pelo nº de questões,
  // só janelas com amostra mínima; < 3 janelas úteis = sem tendência (null).
  function trendSlope(series, minPerWeek = 5) {
    const pts = (series || []).filter(p => p.pct !== null && p.total >= minPerWeek)
      .map(p => ({ x: -p.weeksAgo, y: p.pct, w: p.total }));
    if (pts.length < 3) return null;
    const sw = pts.reduce((a, p) => a + p.w, 0);
    const mx = pts.reduce((a, p) => a + p.w * p.x, 0) / sw;
    const my = pts.reduce((a, p) => a + p.w * p.y, 0) / sw;
    const den = pts.reduce((a, p) => a + p.w * (p.x - mx) ** 2, 0);
    if (!den) return null;
    const slope = pts.reduce((a, p) => a + p.w * (p.x - mx) * (p.y - my), 0) / den;
    return { slope: Math.round(slope * 10) / 10, points: pts.length,
      n: pts.reduce((a, p) => a + p.w, 0) };
  }

  // Aproveitamento "atual": recência (meia-vida 21d) + encolhimento p/ 50%
  // com pseudo-amostra 4 — 3/3 ontem não vira "100% consolidado".
  function currentEstimate(answers, now = Date.now()) {
    let wN = 0, wHits = 0, n = 0, hits = 0;
    (answers || []).forEach(a => {
      if (!a) return;
      const w = Math.pow(0.5, Math.max(0, now - (a.at || now)) / (21 * DAY));
      wN += w; n++;
      if (a.correct) { wHits += w; hits++; }
    });
    if (!n) return { pct: null, n: 0, hits: 0, wN: 0 };
    return { pct: Math.round((wHits + 2) / (wN + 4) * 100), n, hits,
      wN: Math.round(wN * 10) / 10 };
  }

  // Projeção até a prova: inclinação limitada a ±3 pp/semana e com saturação (ganho desacelera perto do teto) E com saturação
  // (semanas efetivas = 6·(1−e^(−sem/6))): melhorar 3 pp/sem por 2 meses não
  // existe — o ganho desacelera perto do teto. Banda alarga com pouco dado.
  function projection(answers, examAt, now = Date.now()) {
    const cur = currentEstimate(answers, now);
    const series = weeklySeries(answers, 12, now);
    const trend = trendSlope(series);
    const weeksLeft = examAt ? Math.max(0, (examAt - now) / WEEK) : null;
    if (cur.pct === null || weeksLeft === null)
      return { current: cur, trend, weeksLeft, projected: null, band: null,
        confidence: 'sem-dados' };
    const slope = trend ? clamp(trend.slope, -3, 3) : 0;
    const effWeeks = 6 * (1 - Math.exp(-weeksLeft / 6));
    const projected = Math.round(clamp(cur.pct + slope * effWeeks, 0, 100));
    const band = Math.round(clamp(28 / Math.sqrt(Math.max(cur.wN, 1)) +
      Math.min(weeksLeft, 26) * 0.35, 4, 25));
    const confidence = !trend || cur.n < 40 ? 'baixa'
      : cur.n < 150 || trend.points < 5 ? 'média' : 'boa';
    return { current: cur, trend, weeksLeft: Math.round(weeksLeft * 10) / 10,
      slopeUsed: slope, projected, band, confidence };
  }

  // Ritmo: volume, dias ativos e sequência (streak conta hoje ou ontem
  // como último dia — não zera só porque ainda não estudou hoje).
  function pace(answers, now = Date.now()) {
    const list = (answers || []).filter(a => a && a.at);
    const since = d => list.filter(a => a.at > now - d * DAY).length;
    const dayKey = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
    const days = new Set(list.map(a => dayKey(a.at)));
    let streak = 0, cursor = dayKey(now);
    if (!days.has(cursor)) cursor -= DAY;
    while (days.has(cursor)) { streak++; cursor -= DAY; }
    return { total: list.length, last7: since(7), last28: since(28),
      perWeek28: Math.round(since(28) / 4), activeDays28:
        [...days].filter(d => d > now - 28 * DAY).length, streak };
  }

  // Meta semanal de questões (heurística transparente, não promessa):
  // base de manutenção 40/sem + esforço proporcional à lacuna até a meta
  // diluído nas semanas restantes. Sem data: horizonte de 12 semanas.
  function weeklyGoal(currentPct, goalPct, weeksLeft) {
    const gap = currentPct === null ? Math.max(0, goalPct - 50)
      : Math.max(0, goalPct - currentPct);
    const horizon = weeksLeft && weeksLeft > 0 ? Math.max(weeksLeft, 2) : 12;
    const perWeek = clamp(Math.round(40 + gap * 8 / Math.sqrt(horizon)), 40, 300);
    return { perWeek, gap, ppPerWeek: Math.round(gap / horizon * 10) / 10,
      horizon: Math.round(horizon * 10) / 10 };
  }

  // Plano de ataque: ganho esperado por matéria = fatia do edital × lacuna
  // até a meta. Matéria sem dado entra como "diagnosticar" (presume 55%:
  // risco oculto, mas sem passar na frente de fraqueza comprovada em matéria
  // pesada) e a dose sugerida dela é teto de diagnóstico, não de estudo.
  // Distribui a meta semanal entre as 3 primeiras (mín. 10 questões cada).
  function attackPlan(answers, materias, goalPct, goalPerWeek, now = Date.now()) {
    const mats = (materias || []).length ? materias : [];
    const weightSum = mats.reduce((a, [, w]) => a + (w || 1), 0) || 1;
    const rows = mats.map(([name, w]) => {
      const mine = (answers || []).filter(a => a && materiaOf(a.subject, mats) === name);
      const est = currentEstimate(mine, now);
      const trend = trendSlope(weeklySeries(mine, 12, now), 3);
      const share = (w || 1) / weightSum;
      const gap = est.pct === null ? Math.max(0, goalPct - 55)
        : Math.max(0, goalPct - est.pct);
      // assunto mais fraco da matéria (p/ o botão Treinar focar nele)
      const byTopic = new Map();
      mine.forEach(a => {
        const t = a.topic || 'Geral';
        if (!byTopic.has(t)) byTopic.set(t, { topic: t, n: 0, hits: 0, subject: a.subject });
        const r = byTopic.get(t); r.n++; if (a.correct) r.hits++;
      });
      const weakTopic = [...byTopic.values()].filter(t => t.n >= 3)
        .sort((a, b) => a.hits / a.n - b.hits / b.n || b.n - a.n)[0] || null;
      return { subject: name, weight: w || 1, share: Math.round(share * 100),
        est: est.pct, n: est.n, slope: trend ? trend.slope : null,
        gap: Math.round(gap), gain: Math.round(share * gap * 10) / 10,
        weakTopic, noData: est.pct === null };
    }).sort((a, b) => b.gain - a.gain || b.weight - a.weight);
    const top = rows.slice(0, 3);
    const gainSum = top.reduce((a, r) => a + r.gain, 0);
    top.forEach(r => {
      r.suggested = gainSum > 0
        ? Math.max(10, Math.round(goalPerWeek * r.gain / gainSum / 5) * 5)
        : Math.round(goalPerWeek / Math.max(top.length, 1));
      if (r.noData) r.suggested = Math.min(r.suggested, 20); // diagnosticar ≠ estudar
    });
    return { rows, top };
  }

  // Evolução dos simulados da V14 (store.sims: {at,label,hits,total,pct,net}).
  function simSeries(sims) {
    return (sims || []).filter(s => s && s.at && s.total)
      .slice().sort((a, b) => a.at - b.at)
      .map(s => ({ at: s.at, label: s.label || 'Simulado', pct: s.pct ??
        Math.round(s.hits / s.total * 100), hits: s.hits, total: s.total,
        net: s.net ?? null }));
  }

  // ---------- leitura das outras camadas ----------
  function progress() {
    try { return JSON.parse(ls()?.getItem('ggAcademyProgressV14') || '{}'); }
    catch { return {}; }
  }
  function studyCfg() {
    try { return JSON.parse(ls()?.getItem('ggAcademyStudyV11') || '{}')?.config || {}; }
    catch { return {}; }
  }
  function target() {
    const list = W?.GameGuessAcademyStudyV11?.targets?.() || [];
    return list.find(t => t.id === studyCfg().targetId) || list[0] || null;
  }
  function examAt(t) {
    const raw = studyCfg().examDate || t?.prova || '';
    if (!raw) return null;
    const d = new Date(raw + 'T12:00:00');
    return isNaN(d) ? null : d.getTime();
  }
  function loadOwn() {
    try {
      const s = JSON.parse(ls()?.getItem(KEY) || '{}');
      return { goalPct: GOALS.includes(s.goalPct) ? s.goalPct : 75 };
    } catch { return { goalPct: 75 }; }
  }
  function saveOwn(s) { try { ls()?.setItem(KEY, JSON.stringify(s)); } catch {} }

  // ---------- gráfico SVG (sem biblioteca, mobile-first) ----------
  // Linha do % semanal + meta tracejada + projeção pontilhada até a prova.
  function chartSvg(series, goalPct, proj) {
    const pts = series.filter(p => p.pct !== null);
    if (pts.length < 2) return '';
    const Wd = 640, H = 220, padL = 34, padR = 12, padT = 14, padB = 26;
    const future = proj?.projected !== null && proj?.weeksLeft > 0
      ? Math.min(proj.weeksLeft, 26) : 0;
    const xMin = -11, xMax = Math.max(0, future);
    const X = x => padL + (x - xMin) / (xMax - xMin) * (Wd - padL - padR);
    const Y = y => padT + (100 - y) / 100 * (H - padT - padB);
    const line = pts.map(p => `${X(-p.weeksAgo).toFixed(1)},${Y(p.pct).toFixed(1)}`).join(' ');
    const dots = pts.map(p =>
      `<circle cx="${X(-p.weeksAgo).toFixed(1)}" cy="${Y(p.pct).toFixed(1)}" r="4" class="gga20-dot"><title>${p.pct}% (${p.hits}/${p.total})</title></circle>`).join('');
    const grid = [0, 25, 50, 75, 100].map(y =>
      `<line x1="${padL}" x2="${Wd - padR}" y1="${Y(y)}" y2="${Y(y)}" class="gga20-grid"/>` +
      `<text x="${padL - 5}" y="${Y(y) + 4}" text-anchor="end" class="gga20-axis">${y}</text>`).join('');
    const goalLine = `<line x1="${padL}" x2="${Wd - padR}" y1="${Y(goalPct)}" y2="${Y(goalPct)}" class="gga20-goal"/>` +
      `<text x="${Wd - padR}" y="${Y(goalPct) - 5}" text-anchor="end" class="gga20-axis">meta ${goalPct}%</text>`;
    let projSvg = '';
    if (future > 0 && proj.current.pct !== null) {
      const x1 = X(0), x2 = X(future);
      projSvg = `<polygon points="${x1},${Y(clamp(proj.current.pct + proj.band, 0, 100))} ${x2},${Y(clamp(proj.projected + proj.band, 0, 100))} ${x2},${Y(clamp(proj.projected - proj.band, 0, 100))} ${x1},${Y(clamp(proj.current.pct - proj.band, 0, 100))}" class="gga20-band"/>` +
        `<line x1="${x1}" y1="${Y(proj.current.pct)}" x2="${x2}" y2="${Y(proj.projected)}" class="gga20-proj"/>` +
        `<circle cx="${x2}" cy="${Y(proj.projected)}" r="4.5" class="gga20-dot proj"><title>projeção ${proj.projected}% ±${proj.band}</title></circle>` +
        `<text x="${x2}" y="${H - 8}" text-anchor="end" class="gga20-axis">prova</text>`;
    }
    return `<svg class="gga20-chart" viewBox="0 0 ${Wd} ${H}" role="img" ` +
      `aria-label="Gráfico de evolução semanal do aproveitamento">${grid}${goalLine}${projSvg}` +
      `<polyline points="${line}" class="gga20-line"/>${dots}` +
      `<text x="${padL}" y="${H - 8}" class="gga20-axis">há 12 sem</text>` +
      `<text x="${X(0)}" y="${H - 8}" text-anchor="middle" class="gga20-axis">hoje</text></svg>`;
  }
  const slopeLabel = s => s === null ? 'sem tendência ainda'
    : `${s > 0 ? '↗ +' : s < 0 ? '↘ ' : '→ '}${String(s).replace('.', ',')} pp/sem`;

  // ---------- tela ----------
  function render(scroll) {
    const c = $('gga3Content'); if (!c) return;
    const p = progress(), t = target(), own = loadOwn();
    const answers = Array.isArray(p.answers) ? p.answers : [];
    const materias = t?.materias || [];
    const exam = examAt(t);
    const proj = projection(answers, exam);
    const pc = pace(answers);
    const goal = weeklyGoal(proj.current.pct, own.goalPct, proj.weeksLeft);
    const plan = attackPlan(answers, materias, own.goalPct, goal.perWeek);
    const sims = simSeries(p.sims);
    const series = weeklySeries(answers, 12);
    const daysLeft = exam ? Math.ceil((exam - Date.now()) / DAY) : null;
    const goalDone = Math.min(100, Math.round(pc.last7 / goal.perWeek * 100));

    const head = `<header class="gga20-head"><h3>📈 Evolução &amp; Projeção</h3>
      <p>${t ? `Alvo: <b>${esc(t.orgao)} — ${esc(t.cargo)}</b> (${esc(t.banca || 'banca a definir')})${daysLeft !== null ? ` • prova em <b>${daysLeft} dias</b>` : ' • sem data de prova no plano'}.`
        : 'Escolha um concurso na aba 📅 Estudar para ver projeção e plano por matéria do edital.'}
      A V14 mostra o retrato; aqui você vê a <b>trajetória</b> e onde ela chega.</p></header>`;

    if (!answers.length) {
      c.innerHTML = `<section class="gga20">${head}
        <p class="gga20-empty">Ainda não há respostas salvas neste aparelho, então não há
        evolução para desenhar. Faça um treino em <b>🎯 Adaptativo</b> ou <b>🧠 Questões</b>:
        cada resposta alimenta este gráfico automaticamente. Com ~40 respostas e 3 semanas
        de treino a projeção começa a fazer sentido.</p>
        <button type="button" class="gga20-cta" id="gga20GoAdaptive">🎯 Começar pelo diagnóstico adaptativo</button>
      </section>`;
      bind(c, own);
      if (scroll) c.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    const projHtml = proj.projected !== null
      ? `<article class="gga20-kpi main"><small>PROJEÇÃO P/ A PROVA</small>
           <b>${proj.projected}% <span>±${proj.band}</span></b>
           <span>hoje ~${proj.current.pct}% • ${slopeLabel(proj.trend?.slope ?? null)} • confiança ${proj.confidence}</span></article>`
      : `<article class="gga20-kpi main"><small>APROVEITAMENTO ATUAL</small>
           <b>${proj.current.pct ?? '—'}%</b>
           <span>${exam ? 'responda mais para projetar' : 'defina a data da prova no 📅 Estudar p/ projetar'}</span></article>`;

    c.innerHTML = `<section class="gga20">${head}
      <div class="gga20-kpis">
        ${projHtml}
        <article class="gga20-kpi"><small>TENDÊNCIA (12 SEM)</small>
          <b>${proj.trend ? slopeLabel(proj.trend.slope).replace(' pp/sem', '') : '—'}</b>
          <span>${proj.trend ? `pp/semana • ${proj.trend.points} semanas com amostra` : 'mín. 3 semanas c/ 5+ questões'}</span></article>
        <article class="gga20-kpi"><small>RITMO</small><b>${pc.perWeek28}<span>/sem</span></b>
          <span>${pc.last7} nos últimos 7 dias • ${pc.activeDays28} dias ativos/28 • 🔥 ${pc.streak} dia${pc.streak === 1 ? '' : 's'} seguidos</span></article>
      </div>

      <h4 class="gga20-h">Sua curva <small>(% de acerto por semana móvel)</small></h4>
      ${chartSvg(series, own.goalPct, proj) ||
        '<p class="gga20-empty">Gráfico aparece com respostas em pelo menos 2 semanas diferentes.</p>'}
      <div class="gga20-goals" role="group" aria-label="Meta de aproveitamento">
        <span>Meta:</span>${GOALS.map(g =>
          `<button type="button" class="gga20-chip${g === own.goalPct ? ' on' : ''}" data-gga20-goal="${g}">${g}%</button>`).join('')}
      </div>
      <p class="gga20-hint">Projeção = aproveitamento recente (recência de 21 dias) + tendência
      limitada a ±3 pp/semana e com saturação (ganho desacelera perto do teto). É <b>estimativa de treino, não nota de corte</b> nem garantia:
      questão de treino repetida infla o %; simulado inédito da banca é o termômetro real.</p>

      <h4 class="gga20-h">Meta da semana <small>(para fechar a lacuna até ${own.goalPct}%)</small></h4>
      <div class="gga20-week">
        <div class="gga20-week-top"><b>${pc.last7} / ${goal.perWeek} questões</b>
          <span>${goal.gap > 0 ? `faltam ${goal.gap} pp • +${String(goal.ppPerWeek).replace('.', ',')} pp/semana` : 'meta atingida — manutenção 🎉'}</span></div>
        <span class="gga20-bar"><i style="width:${goalDone}%"></i></span>
        <small>${goalDone}% da meta nos últimos 7 dias${pc.perWeek28 && pc.perWeek28 < goal.perWeek
          ? ` • seu ritmo atual (${pc.perWeek28}/sem) está abaixo — priorize constância, não maratona` : ''}</small>
      </div>

      <h4 class="gga20-h">⚔️ Plano de ataque da semana
        <small>(ganho = peso no edital × lacuna até a meta)</small></h4>
      ${plan.top.length ? plan.top.map((r, i) => `
        <div class="gga20-attack">
          <span class="gga20-rank">${i + 1}</span>
          <span class="gga20-attack-name"><b>${esc(r.subject)}</b>
            <small>${r.noData ? '⚠️ nunca respondida — diagnosticar já'
              : `${r.est}% atual (${r.n} questões) • ${slopeLabel(r.slope)}`} • ${r.share}% do edital</small></span>
          <b class="gga20-sugg">~${r.suggested} q</b>
          <span class="gga20-attack-btns">
            <button type="button" class="gga20-mini" data-gga20-train="${esc(r.subject)}|${esc(r.weakTopic?.topic || r.subject)}">Treinar 10</button>
            <button type="button" class="gga20-mini ghost" data-gga12-lesson="${esc(r.subject)}">📖 Aula</button>
          </span>
        </div>`).join('')
        : '<p class="gga20-empty">Sem matérias do edital: escolha o concurso-alvo na aba 📅 Estudar.</p>'}

      <h4 class="gga20-h">Por matéria do edital</h4>
      ${plan.rows.length ? plan.rows.map(r => `
        <div class="gga20-row"><span class="gga20-row-name">${esc(r.subject)}
          <small>${r.noData ? 'sem dados' : `${r.n} questões • ${slopeLabel(r.slope)}`}</small></span>
          <span class="gga20-bar sm"><i style="width:${r.est ?? 0}%"></i></span>
          <b>${r.est === null ? '—' : r.est + '%'}</b></div>`).join('')
        : '<p class="gga20-empty">—</p>'}

      <h4 class="gga20-h">Simulados <small>(termômetro mais fiel que treino)</small></h4>
      ${sims.length ? sims.slice(-6).map(s => `
        <div class="gga20-row"><span class="gga20-row-name">${esc(s.label)}
          <small>${new Date(s.at).toLocaleDateString('pt-BR')} • ${s.hits}/${s.total}${s.net !== null ? ` • líquida ${s.net}` : ''}</small></span>
          <span class="gga20-bar sm"><i style="width:${s.pct}%"></i></span><b>${s.pct}%</b></div>`).join('') +
        (sims.length >= 2 ? `<p class="gga20-hint">Do primeiro ao último: ${sims[0].pct}% → ${sims[sims.length - 1].pct}% (${sims.length} simulados).</p>` : '')
        : '<p class="gga20-empty">Nenhum simulado cronometrado ainda. Faça um na aba 📈 Desempenho — é ele que valida (ou desmente) a projeção acima.</p>'}
    </section>`;
    bind(c, own);
    if (scroll) c.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function bind(c, own) {
    c.querySelectorAll('[data-gga20-goal]').forEach(b => b.addEventListener('click', () => {
      saveOwn({ goalPct: Number(b.dataset.gga20Goal) }); render(false);
    }));
    c.querySelectorAll('[data-gga20-train]').forEach(b => b.addEventListener('click', () => {
      const [subject, topic] = b.dataset.gga20Train.split('|');
      const api = W?.GameGuessAcademyAdaptiveV18;
      if (api?.startSession) {
        document.querySelector('[data-gga18-tab]')?.classList.add('active');
        document.querySelector('[data-gga20-tab]')?.classList.remove('active');
        api.startSession(10, { subject, topic });
      } else alert('Abra a aba 🎯 Adaptativo para treinar esta matéria.');
    }));
    $('gga20GoAdaptive')?.addEventListener('click', () =>
      document.querySelector('[data-gga18-tab]')?.click());
  }

  // ---------- montagem da aba (padrão V13/V16/V17/V18) ----------
  function mount() {
    const nav = document.querySelector('#academyScreen #gga6Nav');
    if (!nav || document.querySelector('[data-gga20-tab]')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.gga20Tab = 'evolution';
    b.innerHTML = '<span>📈</span>Evolução';
    b.addEventListener('click', () => {
      document.querySelectorAll('#academyScreen .gga3-tabs button, [data-gga6-tab], [data-gga9-tab], [data-gga10-tab], [data-gga11-tab], [data-pe27-tab], [data-gga13-tab], [data-gga14-tab], [data-gga16-tab], [data-gga17-tab], [data-gga18-tab], [data-gga19-tab]')
        .forEach(x => x.classList.toggle('active', x === b));
      render(true);
    });
    const anchor = nav.querySelector('[data-gga18-tab]') || nav.querySelector('[data-gga14-tab]');
    if (anchor?.nextSibling) nav.insertBefore(b, anchor.nextSibling);
    else nav.appendChild(b);
  }

  const api = { render, KEY, GOALS,
    _test: { subjectScore, materiaOf, weeklySeries, trendSlope,
      currentEstimate, projection, pace, weeklyGoal, attackPlan, simSeries,
      chartSvg } };

  if (typeof document !== 'undefined') {
    document.addEventListener('click', e => {
      const btn = e.target.closest?.('#academyScreen #gga6Nav button, #academyScreen .gga3-tabs button');
      if (btn && !btn.dataset.gga20Tab)
        document.querySelector('[data-gga20-tab]')?.classList.remove('active');
    });
    if (typeof MutationObserver !== 'undefined' && document.documentElement)
      new MutationObserver(mount).observe(document.documentElement,
        { childList: true, subtree: true });
    document.addEventListener('DOMContentLoaded', mount);
    mount();
  }
  if (W) W.GameGuessAcademyEvolutionV20 = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
