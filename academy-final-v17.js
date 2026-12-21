(() => {
  'use strict';
  // Academia V17 — 🚀 Reta Final / Modo Véspera (últimos 30 dias).
  // Camada ADITIVA: não altera nenhum arquivo existente e só escreve na
  // própria chave (ggAcademyFinalV17). Carregar DEPOIS de
  // academy-flashcards-v16.js (última camada da Academia):
  //   <link rel="stylesheet" href="/academy-final-v17.css?v=17.0.0">
  //   <script src="/academy-final-v17.js?v=17.0.0" defer></script>
  //
  // Como se integra (só leitura / APIs já existentes):
  //  - concurso-alvo, data da prova e pesos vêm do plano da aba 📅 Estudar
  //    (ggAcademyStudyV11.config + GameGuessAcademyStudyV11.targets());
  //  - questões vêm do pool window.GameGuessAcademyQuestionsV9.pool()
  //    ({id,subject,topic,banca,ano,question,options,answer,explanation});
  //    🔥 recentes = ano >= 2023 (mesmo critério do filtro da aba Questões);
  //  - cada resposta é registrada via
  //    GameGuessAcademyProgressV14.record(q, marcada, origem), então
  //    Desempenho/caderno de erros enxergam o treino daqui; a revisão de
  //    erros lê dueErrors()/openErrors() da V14;
  //  - flashcards vencidos: contagem lida de ggAcademyFlashcardsV16 e o
  //    botão abre a aba 🃏 Cards existente (não duplica o motor da V16);
  //  - "aula do assunto" usa [data-gga12-lesson="<matéria>"], que a V13 já
  //    intercepta (mesmo padrão do botão "Aula do dia" da V11);
  //  - um banner compacto é injetado no topo da aba Estudar (observando o
  //    DOM, sem tocar na V11) com a contagem e o atalho para cá.
  //
  // Ativação: automática quando faltam <= 30 dias para a prova do plano;
  // antes disso (ou sem data oficial) o botão "Ativar reta final (teste)"
  // liga o modo manual, que simula um D-30 sem mudar a data real do plano.
  // Sem V9/V11/V14/V16 a camada degrada com avisos, sem quebrar a página.

  if (typeof window !== 'undefined' && window.GameGuessAcademyFinalV17) return;

  const KEY = 'ggAcademyFinalV17';
  const DAY = 864e5;
  const WINDOW_DAYS = 30; // janela da reta final
  const $ = id => (typeof document !== 'undefined' ? document.getElementById(id) : null);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

  // ---------- datas (dia local) ----------
  function todayISO(now) {
    const d = now ? new Date(now) : new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function addDaysISO(iso, n) {
    const d = new Date(iso + 'T12:00:00');
    return todayISO(d.getTime() + n * DAY);
  }
  // Dias de hoje até a prova (0 = hoje, negativo = já passou, null = sem data).
  function daysUntilISO(examISO, today) {
    if (!examISO) return null;
    const e = new Date(examISO + 'T12:00:00');
    const t = new Date((today || todayISO()) + 'T12:00:00');
    if (isNaN(e) || isNaN(t)) return null;
    return Math.round((e - t) / DAY);
  }
  function fmtDate(iso) {
    if (!iso) return '';
    const d = new Date(iso + 'T12:00:00');
    return isNaN(d) ? iso : d.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' });
  }
  function fmtDateLong(iso) {
    if (!iso) return '';
    const d = new Date(iso + 'T12:00:00');
    return isNaN(d) ? iso : d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
  }

  // ---------- fases da reta final (função pura) ----------
  function phaseFor(daysLeft) {
    if (daysLeft === null || daysLeft === undefined) return { id: 'sem-data', label: 'Sem data oficial', emoji: '🗓️', theory: 0.2, hint: 'Defina a data na aba Estudar ou ative o modo teste.' };
    if (daysLeft < 0) return { id: 'passou', label: 'Prova já passou', emoji: '🏁', theory: 0, hint: 'Escolha o próximo objetivo na aba Estudar.' };
    if (daysLeft === 0) return { id: 'dia', label: 'É hoje — dia da prova', emoji: '🍀', theory: 0, hint: 'Nada de matéria nova. Checklist, documento na mão e boa prova!' };
    if (daysLeft === 1) return { id: 'vespera', label: 'Véspera', emoji: '🌙', theory: 0, hint: 'Só revisão leve, separar tudo e dormir cedo.' };
    if (daysLeft <= 3) return { id: 'desacelera', label: 'Desaceleração', emoji: '🧘', theory: 0.05, hint: 'Erros + flashcards vencidos + macetes. Sem maratona.' };
    if (daysLeft <= 7) return { id: 'semana', label: 'Semana da prova', emoji: '⚡', theory: 0.1, hint: 'Simulado curto, revisão dos pesos altos e sono regulado.' };
    if (daysLeft <= 14) return { id: 'intensivo', label: 'Intensivo', emoji: '🔥', theory: 0.15, hint: 'Simulado dia sim, dia não; treino só de recentes + banca.' };
    if (daysLeft <= WINDOW_DAYS) return { id: 'reta', label: 'Reta final', emoji: '🚀', theory: 0.2, hint: 'Fechar os assuntos de maior peso e simular a cada 3 dias.' };
    return { id: 'antes', label: 'Ainda fora da janela', emoji: '📅', theory: 0.35, hint: `A reta final liga sozinha faltando ${WINDOW_DAYS} dias.` };
  }

  // Simulado cronometrado: a cada 3 dias (D-30..D-15), dia sim/dia não
  // (D-14..D-8), dois na semana da prova (D-6 e D-4), um mini no D-3.
  function isSimDay(offset) {
    if (offset >= 15) return offset % 3 === 0;
    if (offset >= 8) return offset % 2 === 0;
    if (offset >= 4) return offset === 6 || offset === 4;
    return offset === 3;
  }
  function simSize(offset) {
    if (offset >= 15) return 40;
    if (offset >= 8) return 40;
    if (offset >= 4) return 30;
    return 20; // mini-simulado do D-3
  }

  // Fila ponderada intercalada (mesma ideia da V11): peso 3 aparece ~3x o peso 1.
  function subjectQueue(materias) {
    const bag = (materias || []).map(([name, w]) => ({ name, w: Number(w) || 1, left: Number(w) || 1 }));
    const out = [];
    let remaining = bag.reduce((a, b) => a + b.w, 0);
    while (remaining > 0) {
      bag.sort((a, b) => (b.left / b.w) - (a.left / a.w));
      const pick = bag.find(b => b.left > 0 && b.name !== out[out.length - 1]) || bag.find(b => b.left > 0);
      if (!pick) break;
      pick.left--; remaining--; out.push(pick.name);
    }
    return out.length ? out : ['Revisão geral'];
  }

  function topSubjects(materias, n) {
    return [...(materias || [])]
      .map(([name, w]) => ({ name, weight: Number(w) || 1 }))
      .sort((a, b) => b.weight - a.weight || a.name.localeCompare(b.name, 'pt-BR'))
      .slice(0, n || 3);
  }

  // Agenda determinística D-N .. D-0 a partir de hoje (função pura).
  // daysLeft já é o valor EFETIVO (real ou 30 no modo teste).
  function agendaFor(target, daysLeft, today) {
    const t = today || todayISO();
    if (daysLeft === null || daysLeft === undefined || daysLeft < 0) return [];
    const start = Math.min(daysLeft, WINDOW_DAYS);
    const queue = subjectQueue(target?.materias);
    const days = [];
    let qi = 0;
    for (let offset = start; offset >= 0; offset--) {
      const date = addDaysISO(t, start - offset);
      const phase = phaseFor(offset);
      const sim = offset > 0 && isSimDay(offset);
      let focus = [];
      if (offset >= 2) { focus = [queue[qi % queue.length], queue[(qi + 1) % queue.length]].filter((v, i, a) => a.indexOf(v) === i); qi += 2; }
      else if (offset === 1) focus = topSubjects(target?.materias, 2).map(s => s.name);
      const tasks = [];
      if (offset === 0) {
        tasks.push(['checklist', 'Conferir o checklist do dia (documento, caneta, local)']);
        tasks.push(['chegar', 'Chegar com 1h de antecedência — portão não espera']);
        tasks.push(['prova', 'Fazer a prova com calma: fácil primeiro, difícil por último']);
      } else if (offset === 1) {
        tasks.push(['leve', 'Revisão leve: macetes e pegadinhas dos assuntos de maior peso (máx. 1h)']);
        tasks.push(['cards', 'Zerar os flashcards vencidos']);
        tasks.push(['separar', 'Separar documento, canetas e roupa; conferir local e rota']);
        tasks.push(['sono', 'Dormir cedo — nada de virar a noite estudando']);
      } else {
        if (sim) tasks.push(['simulado', `Simulado cronometrado (${simSize(offset)} questões, formato da banca)`]);
        tasks.push(['foco', `Revisão de peso alto: ${focus.join(' + ')}`]);
        tasks.push(['recentes', 'Treino 🔥 recentes + banca do concurso (20 questões)']);
        tasks.push(['erros', 'Revisar erros vencidos do caderno']);
        tasks.push(['cards', 'Flashcards vencidos do dia']);
        if (offset <= 7) tasks.push(['checklist', 'Adiantar o checklist de véspera (documentos/local/horário)']);
      }
      days.push({ offset, date, phase: phase.id, phaseLabel: phase.label, focus, simulado: sim, simQuestions: sim ? simSize(offset) : 0, tasks });
    }
    return days;
  }

  // ---------- checklist de véspera (conteúdo fixo, estado salvo) ----------
  const CHECKLIST = [
    ['documentos', '🪪 Documentos e material', [
      ['doc-original', 'Documento oficial com foto (original): RG, CNH ou carteira profissional'],
      ['cartao', 'Cartão de confirmação / comprovante de inscrição impresso ou salvo no celular'],
      ['caneta', '2 canetas esferográficas pretas de corpo transparente (confira o edital)'],
      ['agua-lanche', 'Garrafa de água transparente e lanche leve, se o edital permitir'],
      ['sem-eletronico', 'Celular desligado e guardado conforme o edital (nada de relógio inteligente)']
    ]],
    ['local', '📍 Local, rota e horário', [
      ['local-conferido', 'Local de prova conferido no cartão de confirmação (endereço e sala)'],
      ['rota', 'Rota testada/planejada: transporte, tempo de deslocamento e plano B'],
      ['portoes', 'Horário de abertura e fechamento dos portões anotado'],
      ['chegada', 'Plano de chegar 1h antes do fechamento dos portões'],
      ['saida', 'Horário de sair de casa definido (com margem para imprevisto)']
    ]],
    ['corpo', '😴 Corpo e cabeça', [
      ['sono', 'Sono regulado nos 3 dias anteriores (acordar no horário da prova)'],
      ['refeicao', 'Refeição leve antes da prova; nada de testar comida nova na véspera'],
      ['roupa', 'Roupa confortável separada (sala pode ter ar-condicionado forte)'],
      ['alarme', 'Alarme programado + um reserva']
    ]],
    ['vespera', '🌙 Na véspera', [
      ['tudo-separado', 'Tudo separado num lugar só: documento, canetas, água, lanche'],
      ['sem-materia-nova', 'Nada de matéria nova — só macetes, pegadinhas e erros antigos'],
      ['cards-zerados', 'Flashcards vencidos zerados e caderno de erros revisado'],
      ['desligar', 'Desligar dos estudos no fim da tarde e relaxar']
    ]]
  ];
  function checklistTotal() { return CHECKLIST.reduce((a, [, , items]) => a + items.length, 0); }

  // ---------- seleção de questões (função pura, rng injetável) ----------
  function subjectMatch(qSubject, wanted) {
    const a = norm(qSubject), b = norm(wanted);
    if (!a || !b) return 0;
    if (a === b) return 3;
    const words = b.split(/[^a-z0-9]+/).filter(w => w.length > 3);
    if (words.length && words.every(w => a.includes(w))) return 2;
    if (words.some(w => a.includes(w))) return 1;
    return 0;
  }
  function bancaMatch(qBanca, banca) {
    const b = norm(banca).replace(/^instituto\s+/, '');
    if (!b || b === 'a definir') return false;
    return norm(qBanca).includes(b.split(' ')[0]);
  }
  const isRecent = q => Number(q?.ano) >= 2023;
  const usable = q => q && q.id && q.question && Array.isArray(q.options) && q.options.length >= 2;

  // mode: 'top' (maior peso) | 'recentes-banca' (🔥 + banca) | 'simulado'
  // (distribuído por peso) | 'erros' (ids do caderno, na ordem recebida).
  // Retorna { queue, tier, available }: tier diz o quanto precisou relaxar
  // o filtro (0 = filtro cheio) para a tela ser honesta sobre o treino.
  function pickQuestions(pool, opts) {
    const o = opts || {};
    const count = Math.max(1, Number(o.count) || 20);
    const rng = typeof o.rng === 'function' ? o.rng : Math.random;
    const all = (pool || []).filter(usable);
    const weights = new Map((o.materias || []).map(([name, w]) => [name, Number(w) || 1]));
    const weightOf = q => {
      let best = 0;
      for (const [name, w] of weights) if (subjectMatch(q.subject, name) >= 2) best = Math.max(best, w);
      return best;
    };
    const shuffle = list => [...list].sort(() => rng() - 0.5);

    if (o.mode === 'erros') {
      const byId = new Map(all.map(q => [String(q.id), q]));
      const queue = (o.errorIds || []).map(id => byId.get(String(id))).filter(Boolean).slice(0, count);
      return { queue, tier: 0, available: queue.length };
    }

    if (o.mode === 'recentes-banca') {
      const tiers = [
        q => isRecent(q) && bancaMatch(q.banca, o.banca) && weightOf(q) > 0,
        q => isRecent(q) && bancaMatch(q.banca, o.banca),
        q => bancaMatch(q.banca, o.banca) && weightOf(q) > 0,
        q => isRecent(q) && weightOf(q) > 0,
        q => weightOf(q) > 0,
        () => true
      ];
      // Cumulativo: pega tudo do nível mais estrito e só suplementa com os
      // níveis seguintes até completar — nunca descarta questão boa do
      // filtro cheio para encher a sessão com questão fora do recorte.
      const queue = [];
      const used = new Set();
      let tierUsed = 0;
      for (let tier = 0; tier < tiers.length && queue.length < count; tier++) {
        const list = shuffle(all.filter(q => !used.has(q.id) && tiers[tier](q)))
          .sort((a, b) => weightOf(b) - weightOf(a)); // peso alto primeiro
        if (list.length) tierUsed = tier;
        list.slice(0, count - queue.length).forEach(q => { used.add(q.id); queue.push(q); });
      }
      return { queue, tier: tierUsed, available: all.filter(tiers[0]).length };
    }

    if (o.mode === 'simulado') {
      // vagas por matéria proporcionais ao peso; dentro da matéria prefere
      // banca do concurso e 🔥 recentes.
      const totalWeight = [...weights.values()].reduce((a, b) => a + b, 0) || 1;
      const used = new Set();
      const queue = [];
      const score = q => (bancaMatch(q.banca, o.banca) ? 2 : 0) + (isRecent(q) ? 1 : 0);
      for (const [name, w] of weights) {
        const slots = Math.max(1, Math.round(count * w / totalWeight));
        const candidates = shuffle(all.filter(q => !used.has(q.id) && subjectMatch(q.subject, name) >= 2))
          .sort((a, b) => score(b) - score(a));
        candidates.slice(0, slots).forEach(q => { used.add(q.id); queue.push(q); });
      }
      if (queue.length < count) {
        shuffle(all.filter(q => !used.has(q.id) && weightOf(q) > 0))
          .sort((a, b) => score(b) - score(a))
          .slice(0, count - queue.length)
          .forEach(q => { used.add(q.id); queue.push(q); });
      }
      if (queue.length < count) {
        shuffle(all.filter(q => !used.has(q.id))).slice(0, count - queue.length)
          .forEach(q => queue.push(q));
      }
      return { queue: shuffle(queue).slice(0, count), tier: queue.length >= count ? 0 : 1, available: queue.length };
    }

    // 'top' (padrão): assuntos de maior peso, bônus p/ banca e recentes.
    const scored = all.map(q => ({
      q,
      score: weightOf(q) * 10 + (bancaMatch(q.banca, o.banca) ? 3 : 0) + (isRecent(q) ? 2 : 0)
    })).filter(x => x.score > 0).sort((a, b) => b.score - a.score);
    const head = shuffle(scored.slice(0, Math.max(count * 4, 60)).map(x => x.q));
    const queue = head.slice(0, count);
    if (queue.length < count) {
      const seen = new Set(queue.map(q => q.id));
      shuffle(all.filter(q => !seen.has(q.id))).slice(0, count - queue.length).forEach(q => queue.push(q));
    }
    return { queue, tier: scored.length >= count ? 0 : 1, available: scored.length };
  }

  // Estado efetivo da reta final (função pura).
  // manual liga o modo teste: simula D-30 sem mexer na data real.
  function effectiveState(daysLeft, manual) {
    const auto = daysLeft !== null && daysLeft !== undefined && daysLeft >= 0 && daysLeft <= WINDOW_DAYS;
    const active = auto || !!manual;
    const effectiveDays = auto ? daysLeft : (manual ? WINDOW_DAYS : daysLeft);
    return { active, auto, manual: !!manual && !auto, daysLeft, effectiveDays, phase: phaseFor(effectiveDays) };
  }

  // ---------- armazenamento próprio ----------
  // { v:1, manual:{targetId,at}|null, checklist:{[targetId]:{[item]:true}},
  //   info:{[targetId]:{local,horarioProva,horarioSair}},
  //   missions:{[targetId|date|kind]:true}, sims:[{at,targetId,total,hits,minutes}] }
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || '{}');
      return s && typeof s === 'object' ? s : {};
    } catch { return {}; }
  }
  let store = load();
  store.checklist = store.checklist && typeof store.checklist === 'object' ? store.checklist : {};
  store.info = store.info && typeof store.info === 'object' ? store.info : {};
  store.missions = store.missions && typeof store.missions === 'object' ? store.missions : {};
  store.sims = Array.isArray(store.sims) ? store.sims : [];
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch {} }

  // ---------- leitura do plano / integrações ----------
  function planConfig() {
    try { return JSON.parse(localStorage.getItem('ggAcademyStudyV11') || '{}')?.config || {}; }
    catch { return {}; }
  }
  function targets() {
    try {
      const fromStudy = window.GameGuessAcademyStudyV11?.targets?.();
      if (Array.isArray(fromStudy) && fromStudy.length) return fromStudy;
    } catch {}
    try {
      const pe = window.GameGuessAcademyPE2027?.CONCURSOS;
      if (Array.isArray(pe) && pe.length) return pe;
    } catch {}
    return [];
  }
  function currentTarget() {
    const cfg = planConfig();
    const list = targets();
    const target = list.find(t => t.id === cfg.targetId) || list[0] || null;
    const examDate = (cfg.targetId && target && cfg.targetId === target.id && cfg.examDate !== undefined)
      ? cfg.examDate : (target?.prova || '');
    return { target, examDate, cfg };
  }
  function pool() {
    try { return window.GameGuessAcademyQuestionsV9?.pool() || []; } catch { return []; }
  }
  function dueFlashcards(today) {
    try {
      const s = JSON.parse(localStorage.getItem('ggAcademyFlashcardsV16') || '{}');
      const cards = s?.cards && typeof s.cards === 'object' ? Object.values(s.cards) : [];
      return cards.filter(c => c && c.due && c.due <= (today || todayISO())).length;
    } catch { return 0; }
  }
  function errorLists() {
    try {
      const v14 = window.GameGuessAcademyProgressV14;
      if (v14) return { due: v14.dueErrors?.() || [], open: v14.openErrors?.() || [] };
    } catch {}
    try {
      const s = JSON.parse(localStorage.getItem('ggAcademyProgressV14') || '{}');
      const open = Object.values(s?.errors || {}).filter(e => e && !e.mastered);
      return { due: open.filter(e => e.dueAt && e.dueAt <= Date.now()), open };
    } catch { return { due: [], open: [] }; }
  }
  function bancaMinutesPerQuestion(banca) {
    try {
      const preset = window.GameGuessAcademyProgressV14?.bancaPreset?.(banca);
      if (preset?.questions && preset?.minutes) return preset.minutes / preset.questions;
    } catch {}
    return 3; // ~3 min/questão, ritmo típico de prova
  }
  function recordAnswer(q, picked, source) {
    try { window.GameGuessAcademyProgressV14?.record(q, picked, source); } catch {}
  }

  function state() {
    const { target, examDate, cfg } = currentTarget();
    const daysLeft = daysUntilISO(examDate);
    const manual = !!(store.manual && (!store.manual.targetId || !target || store.manual.targetId === target.id));
    return { target, examDate, cfg, ...effectiveState(daysLeft, manual) };
  }

  // ---------- interface ----------
  let quiz = null; // {mode,label,queue,index,picked,answers,hits,deadline,timer,finished,tier}
  let view = 'home'; // 'home' | 'checklist'

  function stopTimer() { if (quiz?.timer) { clearInterval(quiz.timer); quiz.timer = null; } }

  function countdownHtml(st) {
    const { target, examDate, effectiveDays, phase } = st;
    const pct = effectiveDays === null ? 0 : Math.max(0, Math.min(100, Math.round((WINDOW_DAYS - effectiveDays) / WINDOW_DAYS * 100)));
    const big = effectiveDays === null ? '—' : effectiveDays;
    const unit = effectiveDays === 0 ? 'é hoje!' : effectiveDays === 1 ? 'dia para a prova' : 'dias para a prova';
    return `<div class="gga17-count gga17-${phase.id}">
      <div class="gga17-count-num"><b>${big}</b><small>${unit}</small></div>
      <div class="gga17-count-info">
        <p class="gga17-phase">${phase.emoji} ${esc(phase.label)}${st.manual ? ' <span class="gga17-tag">modo teste</span>' : ''}</p>
        <p>${esc(target?.orgao || 'Seu concurso')} • ${esc(target?.cargo || '')} • Banca: ${esc(target?.banca || 'a definir')}</p>
        <p>${examDate ? 'Prova em ' + esc(fmtDateLong(examDate)) : 'Sem data oficial ainda — a contagem real começa quando você definir a data na aba Estudar.'}
        ${st.manual && st.daysLeft !== null && st.daysLeft > WINDOW_DAYS ? `<br>Na real faltam <b>${st.daysLeft} dias</b>; o modo teste simula o D-${WINDOW_DAYS}.` : ''}</p>
        <p class="gga17-hint">${esc(phase.hint)}</p>
        <div class="gga17-bar" role="img" aria-label="Progresso da reta final: ${pct}%"><i style="width:${pct}%"></i></div>
      </div>
    </div>`;
  }

  function missionKey(targetId, date, kind) { return `${targetId || 'x'}|${date}|${kind}`; }

  function agendaDayHtml(day, target, isToday) {
    const done = day.tasks.filter(([k]) => store.missions[missionKey(target?.id, day.date, k)]).length;
    return `<article class="gga17-day${isToday ? ' today' : ''}">
      <header><b>${isToday ? 'Hoje • ' : ''}D-${day.offset} • ${esc(fmtDate(day.date))}</b>
      <span>${esc(day.phaseLabel)} • ${done}/${day.tasks.length}</span></header>
      ${day.focus.length ? `<p class="gga17-focus">Foco: <b>${esc(day.focus.join(' + '))}</b>${day.simulado ? ` • ⏱️ simulado de ${day.simQuestions}` : ''}</p>` : ''}
      <div class="gga17-tasks">${day.tasks.map(([k, label]) =>
        `<label class="gga17-task"><input type="checkbox" data-gga17-mission="${esc(day.date)}|${esc(k)}" ${store.missions[missionKey(target?.id, day.date, k)] ? 'checked' : ''}><span>${esc(label)}</span></label>`).join('')}
      </div>
    </article>`;
  }

  function checklistHtml(st) {
    const targetId = st.target?.id || 'x';
    const checks = store.checklist[targetId] || {};
    const info = store.info[targetId] || {};
    const done = CHECKLIST.reduce((a, [, , items]) => a + items.filter(([id]) => checks[id]).length, 0);
    const total = checklistTotal();
    const pct = Math.round(done / total * 100);
    return `<section class="gga17">
      <header class="gga17-head"><h3>🎒 Checklist de véspera</h3>
      <p>${esc(st.target?.orgao || '')} — ${done}/${total} prontos (${pct}%). Marque conforme for separando; fica salvo neste aparelho.</p>
      <div class="gga17-bar"><i style="width:${pct}%"></i></div></header>
      <form class="gga17-info">
        <label>Local da prova (endereço/sala)<input id="gga17Local" type="text" placeholder="Ex.: Escola X, Av. Y, sala 12" value="${esc(info.local || '')}"></label>
        <label>Horário da prova / fechamento dos portões<input id="gga17Horario" type="text" placeholder="Ex.: portões fecham 13h" value="${esc(info.horarioProva || '')}"></label>
        <label>Sair de casa às<input id="gga17Sair" type="time" value="${esc(info.horarioSair || '')}"></label>
      </form>
      ${CHECKLIST.map(([, title, items]) => `<h4 class="gga17-h">${esc(title)}</h4>
        <div class="gga17-tasks">${items.map(([id, label]) =>
          `<label class="gga17-task"><input type="checkbox" data-gga17-check="${esc(id)}" ${checks[id] ? 'checked' : ''}><span>${esc(label)}</span></label>`).join('')}
        </div>`).join('')}
      <p class="gga17-hint">Confira sempre o edital e o cartão de confirmação da sua banca — documento aceito, caneta e itens permitidos variam.</p>
      <button type="button" class="gga17-btn" id="gga17BackHome">← Voltar à reta final</button>
    </section>`;
  }

  function renderHome(scroll) {
    const c = $('gga3Content'); if (!c) return;
    stopTimer(); quiz = null; view = 'home';
    const st = state();
    const { target } = st;

    if (!target) {
      c.innerHTML = `<section class="gga17"><div class="gga17-hero"><h3>🚀 Reta Final</h3>
        <p>Escolha primeiro seu concurso e a data da prova na aba 📅 Estudar — a reta final usa esse plano.</p>
        <button type="button" class="gga17-cta" id="gga17GoStudy">Abrir aba Estudar</button></div></section>`;
      $('gga17GoStudy')?.addEventListener('click', () => document.querySelector('[data-gga11-tab]')?.click());
      return;
    }

    if (!st.active) {
      c.innerHTML = `<section class="gga17">
        <div class="gga17-hero"><h3>🚀 Reta Final / Modo Véspera</h3>
        <p>${st.daysLeft === null
          ? `Seu objetivo (${esc(target.orgao)}) ainda não tem data oficial. Quando a data entrar no plano, a reta final liga sozinha faltando ${WINDOW_DAYS} dias.`
          : st.daysLeft < 0
            ? 'A data do plano já passou. Escolha o próximo objetivo na aba Estudar.'
            : `Faltam <b>${st.daysLeft} dias</b> para a prova de ${esc(target.orgao)}. A reta final liga sozinha faltando <b>${WINDOW_DAYS} dias</b>: revisão dos assuntos de maior peso, simulados cronometrados frequentes, treino só 🔥 recentes + banca, erros e flashcards vencidos, e o checklist de véspera.`}
        </p>
        <button type="button" class="gga17-cta" id="gga17Activate">▶ Ativar reta final agora (modo teste)</button>
        <p class="gga17-hint">O modo teste simula um D-${WINDOW_DAYS} para você conhecer a tela; ele não muda a data nem o plano da aba Estudar.</p>
        </div></section>`;
      $('gga17Activate')?.addEventListener('click', () => {
        store.manual = { targetId: target.id, at: Date.now() }; save(); renderHome(); updateBadge();
      });
      return;
    }

    const today = todayISO();
    const agenda = agendaFor(target, st.effectiveDays, today);
    const todayDay = agenda[0];
    const next7 = agenda.slice(0, 7);
    const rest = agenda.slice(7);
    const tops = topSubjects(target.materias, 4);
    const errors = errorLists();
    const dueCards = dueFlashcards(today);
    const simCount = todayDay?.simQuestions || simSize(st.effectiveDays);
    const simMinutes = Math.round(simCount * bancaMinutesPerQuestion(target.banca));
    const checks = store.checklist[target.id] || {};
    const checkDone = CHECKLIST.reduce((a, [, , items]) => a + items.filter(([id]) => checks[id]).length, 0);
    const mySims = store.sims.filter(s => s.targetId === target.id).slice(-5).reverse();

    c.innerHTML = `<section class="gga17">
      <header class="gga17-head"><h3>🚀 Reta Final</h3></header>
      ${countdownHtml(st)}

      <h4 class="gga17-h">🎯 Missão de hoje (D-${todayDay.offset})</h4>
      ${agendaDayHtml(todayDay, target, true)}

      <h4 class="gga17-h">⚔️ Treinos da reta final</h4>
      <div class="gga17-grid">
        <button type="button" class="gga17-card" id="gga17Top">
          <b>🏆 Assuntos de maior peso</b>
          <small>${tops.map(t => `${esc(t.name)} (${t.weight})`).join(' • ')}</small>
          <span>20 questões com explicação</span></button>
        <button type="button" class="gga17-card" id="gga17Recent">
          <b>🔥 Recentes + banca</b>
          <small>Só questões de 2023+ da banca ${esc(target.banca || 'do concurso')} nas suas matérias</small>
          <span>20 questões com explicação</span></button>
        <button type="button" class="gga17-card" id="gga17Sim">
          <b>⏱️ Simulado cronometrado</b>
          <small>${simCount} questões por peso • ${simMinutes} min • sem gabarito até o fim${norm(target.banca).includes('cebraspe') ? ' • erro anula acerto (Cebraspe)' : ''}</small>
          <span>Formato de prova</span></button>
        <button type="button" class="gga17-card" id="gga17Errors" ${errors.open.length ? '' : 'disabled'}>
          <b>📕 Revisão de erros</b>
          <small>${errors.open.length ? `${errors.due.length} vencidos • ${errors.open.length} abertos no caderno` : 'Nenhum erro aberto — treine para alimentar o caderno'}</small>
          <span>${errors.open.length ? 'Refazer agora' : 'Em dia 🎉'}</span></button>
        <button type="button" class="gga17-card" id="gga17Cards">
          <b>🃏 Flashcards vencidos</b>
          <small>${dueCards ? `${dueCards} cartões vencidos hoje` : 'Nenhum cartão vencido hoje'}</small>
          <span>Abrir aba Cards</span></button>
        <button type="button" class="gga17-card" id="gga17Checklist">
          <b>🎒 Checklist de véspera</b>
          <small>Documentos, local, horário e sono — ${checkDone}/${checklistTotal()} prontos</small>
          <span>${st.effectiveDays <= 7 ? 'Prioridade da semana' : 'Adiantar agora'}</span></button>
      </div>

      <h4 class="gga17-h">📖 Aulas dos assuntos de maior peso</h4>
      <div class="gga17-lessons">${tops.map(t =>
        `<button type="button" class="gga17-btn" data-gga12-lesson="${esc(t.name)}">📖 ${esc(t.name)} <small>peso ${t.weight}</small></button>`).join('')}
      </div>

      ${mySims.length ? `<h4 class="gga17-h">📈 Seus simulados da reta final</h4>
        <div class="gga17-sims">${mySims.map(s =>
          `<p>${new Date(s.at).toLocaleDateString('pt-BR')} — <b>${s.hits}/${s.total}</b> (${Math.round(s.hits / s.total * 100)}%) em ${s.minutes} min</p>`).join('')}</div>` : ''}

      <h4 class="gga17-h">🗓️ Próximos dias</h4>
      <div class="gga17-week">${next7.slice(1).map(d => agendaDayHtml(d, target, false)).join('') || '<p class="gga17-hint">É hoje. Boa prova! 🍀</p>'}</div>
      ${rest.length ? `<details class="gga17-all"><summary>Ver a reta final completa (${agenda.length} dias até a prova)</summary>
        <div class="gga17-week">${rest.map(d => agendaDayHtml(d, target, false)).join('')}</div></details>` : ''}

      ${st.manual ? `<p class="gga17-hint">Você está no <b>modo teste</b>. <button type="button" class="gga17-link" id="gga17Deactivate">Desativar e voltar a esperar o D-${WINDOW_DAYS} real</button></p>` : ''}
    </section>`;

    bindHome(st, simCount, errors);
    if (scroll === true) c.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
  }

  function bindHome(st, simCount, errors) {
    const { target } = st;
    document.querySelectorAll('[data-gga17-mission]').forEach(cb => cb.addEventListener('change', () => {
      const [date, kind] = cb.dataset.gga17Mission.split('|');
      store.missions[missionKey(target.id, date, kind)] = cb.checked;
      save(); renderHome();
    }));
    $('gga17Top')?.addEventListener('click', () =>
      startQuiz('top', `🏆 Maior peso — ${target.orgao}`, 20));
    $('gga17Recent')?.addEventListener('click', () =>
      startQuiz('recentes-banca', `🔥 Recentes + ${target.banca}`, 20));
    $('gga17Sim')?.addEventListener('click', () =>
      startQuiz('simulado', `⏱️ Simulado ${target.orgao} (${target.banca})`, simCount));
    $('gga17Errors')?.addEventListener('click', () => {
      const ids = [...errors.due, ...errors.open.filter(e => !errors.due.includes(e))].map(e => e.qid);
      startQuiz('erros', '📕 Revisão de erros', Math.min(20, ids.length), ids);
    });
    $('gga17Cards')?.addEventListener('click', () => {
      const tab = document.querySelector('[data-gga16-tab]');
      if (tab) tab.click();
      else alert('A aba 🃏 Cards não está carregada nesta versão do site.');
    });
    $('gga17Checklist')?.addEventListener('click', () => renderChecklist(true));
    $('gga17Deactivate')?.addEventListener('click', () => {
      store.manual = null; save(); renderHome(); updateBadge();
    });
  }

  function renderChecklist(scroll) {
    const c = $('gga3Content'); if (!c) return;
    stopTimer(); quiz = null; view = 'checklist';
    const st = state();
    c.innerHTML = checklistHtml(st);
    const targetId = st.target?.id || 'x';
    const saveInfo = () => {
      store.info[targetId] = {
        local: $('gga17Local')?.value || '',
        horarioProva: $('gga17Horario')?.value || '',
        horarioSair: $('gga17Sair')?.value || ''
      };
      save();
    };
    ['gga17Local', 'gga17Horario', 'gga17Sair'].forEach(id => $(id)?.addEventListener('change', saveInfo));
    document.querySelectorAll('[data-gga17-check]').forEach(cb => cb.addEventListener('change', () => {
      store.checklist[targetId] = store.checklist[targetId] || {};
      store.checklist[targetId][cb.dataset.gga17Check] = cb.checked;
      save(); renderChecklist();
    }));
    $('gga17BackHome')?.addEventListener('click', () => renderHome(true));
    if (scroll === true) c.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
  }

  // ---------- quiz (treino com explicação / simulado cronometrado) ----------
  function startQuiz(mode, label, count, errorIds) {
    const st = state();
    const { queue, tier } = pickQuestions(pool(), {
      mode, count, banca: st.target?.banca, materias: st.target?.materias, errorIds
    });
    if (!queue.length) {
      alert('Ainda não há questões no banco para esse treino. Tente a aba Questões.');
      return;
    }
    const minutes = Math.round(queue.length * bancaMinutesPerQuestion(st.target?.banca));
    quiz = {
      mode, label, queue, tier, index: 0, picked: null,
      answers: new Array(queue.length).fill(null), hits: 0,
      simulado: mode === 'simulado', finished: false,
      minutes, deadline: mode === 'simulado' ? Date.now() + minutes * 60000 : null,
      startedAt: Date.now(), timer: null
    };
    renderQuiz();
    if (quiz.simulado) {
      quiz.timer = setInterval(() => {
        const el = $('gga17Timer');
        if (!el || !quiz || quiz.finished) { stopTimer(); return; }
        const left = quiz.deadline - Date.now();
        if (left <= 0) { finishSimulado(true); return; }
        el.textContent = fmtClock(left);
        el.classList.toggle('urgent', left < 5 * 60000);
      }, 500);
    }
    $('gga3Content')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function fmtClock(ms) {
    const s = Math.max(0, Math.ceil(ms / 1000));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }

  function tierNote() {
    if (!quiz || quiz.mode !== 'recentes-banca' || !quiz.tier) return '';
    const notes = [
      '', 'Poucas questões 🔥 da sua banca nas suas matérias — ampliei para 🔥 da banca em geral.',
      'Poucas 🔥 da sua banca — incluí questões da banca de anos anteriores.',
      'Poucas questões da sua banca — incluí 🔥 recentes das suas matérias.',
      'Banco curto nesse recorte — treino pelas suas matérias.',
      'Banco curto nesse recorte — treino geral.'
    ];
    return `<p class="gga17-hint">ℹ️ ${esc(notes[quiz.tier] || '')}</p>`;
  }

  function renderQuiz() {
    const c = $('gga3Content'); if (!c || !quiz) return;
    if (quiz.finished) { c.innerHTML = resultHtml(); bindResult(); return; }
    const q = quiz.queue[quiz.index];
    if (!q) { finishQuiz(); return; }
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const pct = Math.round(quiz.index / quiz.queue.length * 100);
    const picked = quiz.simulado ? quiz.answers[quiz.index] : quiz.picked;
    c.innerHTML = `<section class="gga17">
      <article class="gga17-question">
        <header class="gga17-qhead">
          <small>${esc(quiz.label)} • questão ${quiz.index + 1} de ${quiz.queue.length} • ${esc(q.subject)} • ${esc(q.topic)} • ${esc(q.banca)}${q.ano ? ' • ' + esc(q.ano) + (isRecent(q) ? ' 🔥' : '') : ''}</small>
          ${quiz.simulado ? `<b class="gga17-timer" id="gga17Timer">${fmtClock(quiz.deadline - Date.now())}</b>` : ''}
        </header>
        <div class="gga17-bar"><i style="width:${pct}%"></i></div>
        ${tierNote()}
        <h4>${esc(q.question)}</h4>
        <div class="gga17-options">${q.options.map((o, i) => {
          let cls = '';
          if (!quiz.simulado && quiz.picked !== null) cls = i === q.answer ? ' right' : (i === quiz.picked ? ' wrong' : '');
          else if (quiz.simulado && picked === i) cls = ' picked';
          return `<button type="button" class="gga17-option${cls}" data-gga17-opt="${i}" ${!quiz.simulado && quiz.picked !== null ? 'disabled' : ''}><b>${letters[i]}</b> ${esc(o)}</button>`;
        }).join('')}</div>
        ${!quiz.simulado && quiz.picked !== null ? `<div class="gga17-explain">
          <b>${quiz.picked === q.answer ? '✅ Correto!' : '❌ Gabarito: ' + letters[q.answer] + '.'}</b>
          <p>${esc(q.explanation || 'Compare com o fundamento da alternativa correta e anote no caderno de erros.')}</p>
          ${q.sourceUrl ? `<a href="${esc(q.sourceUrl)}" target="_blank" rel="noopener">Fonte oficial</a>` : ''}
        </div>
        <button type="button" class="gga17-cta" id="gga17Next">${quiz.index + 1 >= quiz.queue.length ? 'Ver resultado' : 'Próxima questão'}</button>` : ''}
        ${quiz.simulado ? `<div class="gga17-sim-actions">
          <button type="button" class="gga17-btn" id="gga17Skip">Deixar em branco e avançar</button>
          <button type="button" class="gga17-cta" id="gga17Next">${quiz.index + 1 >= quiz.queue.length ? 'Finalizar simulado' : 'Próxima questão'}</button>
        </div>
        <p class="gga17-hint">${quiz.answers.filter(a => a !== null).length}/${quiz.queue.length} respondidas. Sem gabarito até o fim — igual à prova.</p>` : ''}
        <p><button type="button" class="gga17-link" id="gga17Quit">← Voltar à reta final</button></p>
      </article>
    </section>`;
    bindQuiz();
  }

  function bindQuiz() {
    document.querySelectorAll('[data-gga17-opt]').forEach(b => b.addEventListener('click', () => {
      const i = Number(b.dataset.gga17Opt);
      if (quiz.simulado) { quiz.answers[quiz.index] = i; renderQuiz(); return; }
      if (quiz.picked !== null) return;
      quiz.picked = i;
      quiz.answers[quiz.index] = i;
      if (i === quiz.queue[quiz.index].answer) quiz.hits++;
      recordAnswer(quiz.queue[quiz.index], i, 'reta-final-v17');
      renderQuiz();
    }));
    $('gga17Next')?.addEventListener('click', () => {
      if (quiz.simulado && quiz.index + 1 >= quiz.queue.length) { finishSimulado(false); return; }
      quiz.index++; quiz.picked = null;
      if (quiz.index >= quiz.queue.length) finishQuiz();
      else renderQuiz();
    });
    $('gga17Skip')?.addEventListener('click', () => {
      quiz.answers[quiz.index] = null;
      if (quiz.index + 1 >= quiz.queue.length) finishSimulado(false);
      else { quiz.index++; renderQuiz(); }
    });
    $('gga17Quit')?.addEventListener('click', () => {
      if (quiz.simulado && !quiz.finished && !confirm('Sair do simulado sem finalizar? As respostas não serão registradas.')) return;
      renderHome();
    });
  }

  function finishQuiz() {
    quiz.finished = true;
    renderQuiz();
  }
  function finishSimulado(timeUp) {
    if (!quiz || quiz.finished) return;
    const blank = quiz.answers.filter(a => a === null).length;
    if (!timeUp && blank && !confirm(`Ainda há ${blank} questão(ões) em branco. Finalizar mesmo assim?`)) return;
    stopTimer();
    quiz.hits = 0;
    quiz.queue.forEach((q, i) => {
      if (quiz.answers[i] === null) return;
      if (quiz.answers[i] === q.answer) quiz.hits++;
      recordAnswer(q, quiz.answers[i], 'simulado-reta-final-v17');
    });
    const st = state();
    const usedMin = Math.max(1, Math.round((Date.now() - quiz.startedAt) / 60000));
    store.sims.push({ at: Date.now(), targetId: st.target?.id || 'x', total: quiz.queue.length, hits: quiz.hits, minutes: usedMin });
    store.sims = store.sims.slice(-30);
    // marca a missão de simulado de hoje, se existir
    const today = todayISO();
    store.missions[missionKey(st.target?.id, today, 'simulado')] = true;
    save();
    quiz.finished = true;
    quiz.timeUp = !!timeUp;
    renderQuiz();
  }

  function resultHtml() {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const total = quiz.queue.length;
    const pct = total ? Math.round(quiz.hits / total * 100) : 0;
    const by = {};
    quiz.queue.forEach((q, i) => {
      by[q.subject] ??= [0, 0];
      by[q.subject][1]++;
      if (quiz.answers[i] === q.answer) by[q.subject][0]++;
    });
    const wrong = quiz.queue.map((q, i) => ({ q, picked: quiz.answers[i] })).filter(x => x.picked !== x.q.answer);
    const st = state();
    const cebraspe = norm(st.target?.banca).includes('cebraspe');
    const net = quiz.hits - wrong.filter(x => x.picked !== null).length;
    return `<section class="gga17"><article class="gga17-question">
      <h4>${pct >= 80 ? '🏆' : pct >= 60 ? '💪' : '🌱'} ${esc(quiz.label)} — ${quiz.hits}/${total} acertos (${pct}%)</h4>
      ${quiz.timeUp ? '<p class="gga17-hint">⏰ O tempo acabou e o simulado foi finalizado automaticamente.</p>' : ''}
      ${quiz.simulado && cebraspe ? `<p>Nota líquida Cebraspe (acerto − erro, branco neutro): <b>${net}</b>.</p>` : ''}
      ${Object.entries(by).sort((a, b) => (a[1][0] / a[1][1]) - (b[1][0] / b[1][1]))
        .map(([s, [h, t]]) => `<p>${esc(s)}: <b>${h}/${t}</b>${h / t < 0.6 ? ' — reforçar amanhã na revisão de peso alto' : ' ✅'}</p>`).join('')}
      <p class="gga17-hint">Os erros entraram no caderno (aba Desempenho) e voltam na revisão espaçada. ${wrong.length ? 'Revise o gabarito comentado abaixo.' : 'Sem erros — nível de aprovação! 🎉'}</p>
      ${wrong.length ? `<details class="gga17-all" open><summary>Gabarito comentado dos erros (${wrong.length})</summary>
        ${wrong.map(({ q, picked }) => `<div class="gga17-review">
          <small>${esc(q.subject)} • ${esc(q.topic)} • ${esc(q.banca)}${q.ano ? ' • ' + esc(q.ano) : ''}</small>
          <p><b>${esc(q.question)}</b></p>
          <p>Você marcou: <b>${picked === null ? 'em branco' : letters[picked] + ') ' + esc(q.options[picked] || '')}</b><br>
          Gabarito: <b>${letters[q.answer]}) ${esc(q.options[q.answer] || '')}</b></p>
          <p>${esc(q.explanation || '')}</p>
        </div>`).join('')}</details>` : ''}
      <div class="gga17-sim-actions">
        ${wrong.length ? '<button type="button" class="gga17-btn" id="gga17RedoWrong">📕 Refazer só os erros</button>' : ''}
        <button type="button" class="gga17-cta" id="gga17Back">Voltar à reta final</button>
      </div>
    </article></section>`;
  }
  function bindResult() {
    $('gga17Back')?.addEventListener('click', renderHome);
    $('gga17RedoWrong')?.addEventListener('click', () => {
      const ids = quiz.queue.filter((q, i) => quiz.answers[i] !== q.answer).map(q => q.id);
      startQuiz('erros', '📕 Refazendo os erros', ids.length, ids);
    });
  }

  // ---------- banner na aba Estudar + aba própria ----------
  function bannerHtml(st) {
    if (!st.target) return '';
    if (st.active) {
      return `<div class="gga17-banner" id="gga17Banner">
        <span>${st.phase.emoji} <b>Reta final ativa</b> — faltam <b>${st.effectiveDays} ${st.effectiveDays === 1 ? 'dia' : 'dias'}</b> (${esc(st.phase.label.toLowerCase())})${st.manual ? ' • modo teste' : ''}</span>
        <button type="button" id="gga17BannerGo">Abrir 🚀</button></div>`;
    }
    if (st.daysLeft !== null && st.daysLeft > WINDOW_DAYS) {
      return `<div class="gga17-banner soft" id="gga17Banner">
        <span>🚀 Reta final liga faltando ${WINDOW_DAYS} dias (faltam ${st.daysLeft}).</span>
        <button type="button" id="gga17BannerGo">Testar agora</button></div>`;
    }
    return '';
  }
  function injectBanner() {
    const section = document.querySelector('#gga3Content .gga11');
    if (!section || section.querySelector('#gga17Banner')) return;
    const html = bannerHtml(state());
    if (!html) return;
    section.insertAdjacentHTML('afterbegin', html);
    $('gga17BannerGo')?.addEventListener('click', () => document.querySelector('[data-gga17-tab]')?.click());
  }

  function updateBadge() {
    const b = document.querySelector('[data-gga17-tab]');
    if (!b) return;
    const st = state();
    const html = `<span>🚀</span>Reta final${st.active && st.effectiveDays !== null ? ` <em class="gga17-badge">${st.effectiveDays}d</em>` : ''}`;
    // só reescreve se mudou: mount() roda a cada mutação do DOM e reescrever
    // igual dispararia o MutationObserver em loop
    if (b.innerHTML !== html) b.innerHTML = html;
  }

  function mount() {
    injectBanner();
    const nav = document.querySelector('#academyScreen #gga6Nav');
    if (!nav || document.querySelector('[data-gga17-tab]')) { updateBadge(); return; }
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.gga17Tab = 'final';
    b.addEventListener('click', () => {
      document.querySelectorAll('#academyScreen .gga3-tabs button, [data-gga6-tab], [data-gga9-tab], [data-gga10-tab], [data-gga11-tab], [data-pe27-tab], [data-gga13-tab], [data-gga14-tab], [data-gga16-tab]')
        .forEach(x => x.classList.toggle('active', x === b));
      renderHome(true);
    });
    // logo depois da aba Estudar (é a continuação natural do plano)
    const studyBtn = nav.querySelector('[data-gga11-tab]');
    if (studyBtn?.nextSibling) nav.insertBefore(b, studyBtn.nextSibling);
    else if (studyBtn) nav.appendChild(b);
    else {
      const questionsBtn = nav.querySelector('[data-gga9-tab]');
      if (questionsBtn) nav.insertBefore(b, questionsBtn); else nav.appendChild(b);
    }
    updateBadge();
  }

  const api = {
    render: renderHome, renderChecklist, state, KEY, WINDOW_DAYS, CHECKLIST,
    _test: {
      phaseFor, agendaFor, pickQuestions, effectiveState, isSimDay, simSize,
      subjectMatch, bancaMatch, isRecent, topSubjects, subjectQueue,
      daysUntilISO, addDaysISO, todayISO, checklistTotal, bannerHtml,
      getStore: () => store, reset: () => { store = { checklist: {}, info: {}, missions: {}, sims: [] }; save(); }
    }
  };

  if (typeof document !== 'undefined') {
    // sair da aba Reta final limpa o active e para o cronômetro
    document.addEventListener('click', e => {
      const btn = e.target.closest?.('#academyScreen #gga6Nav button, #academyScreen .gga3-tabs button');
      if (btn && !btn.dataset.gga17Tab) {
        document.querySelector('[data-gga17-tab]')?.classList.remove('active');
        stopTimer();
      }
    });
    if (typeof MutationObserver !== 'undefined' && document.documentElement) {
      new MutationObserver(mount).observe(document.documentElement, { childList: true, subtree: true });
    }
    document.addEventListener('DOMContentLoaded', mount);
    mount();
  }
  if (typeof window !== 'undefined') window.GameGuessAcademyFinalV17 = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
