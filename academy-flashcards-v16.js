(() => {
  'use strict';
  // Academia V16 — Flashcards com repetição espaçada por cartão (🃏 Cards).
  // Camada ADITIVA sobre V12/V13/V14/V15 + Estudar V11: não altera nenhum
  // arquivo existente, não escreve nas chaves das outras camadas e some sem
  // erro se a V12 não estiver carregada. Carregar DEPOIS de
  // academy-lessons-v15.js (ou da última camada de aulas presente):
  //   <link rel="stylesheet" href="/academy-flashcards-v16.css?v=16.0.0">
  //   <script src="/academy-flashcards-v16.js?v=16.0.0" defer></script>
  //
  // Por que não duplica o que já existe:
  //  - a revisão 1/7/30 da V13 é da AULA inteira (reler a aula); aqui a
  //    repetição é POR CARTÃO, com nota (Errei/Difícil/Bom/Fácil) decidindo o
  //    próximo intervalo (caixas de Leitner 0/1/3/7/15/30/60 dias);
  //  - o quiz da V13 e o treino da V11 são questões de prova; aqui é
  //    recordação ativa de resumo/macete/pegadinha em sessões curtas de
  //    celular (10/20/40 cartões), o que nenhuma camada fazia;
  //  - 106 aulas já traziam `cards: [[pergunta, resposta], ...]` autorais no
  //    acervo V5–V8 e nenhuma camada os usava: eles viram a frente ⭐ do
  //    baralho. As demais aulas entram com cartões gerados do `summary`
  //    (itens "Macete:" viram cartão de macete) e do `trap` (pegadinha).
  //
  // Integrações (só leitura / eventos já existentes):
  //  - botão 🃏 Cards em #academyScreen #gga6Nav, render em #gga3Content
  //    (mesmo padrão V9/V11/V13);
  //  - prioridade de cartões novos usa GameGuessAcademyLessonsV13.statusOf
  //    (aula concluída primeiro) sem tocar em ggAcademyLessonsV13;
  //  - filtro "meu concurso" lê config.targetId de ggAcademyStudyV11 e os
  //    pesos de GameGuessAcademyStudyV11.targets();
  //  - "Abrir aula" usa [data-gga12-lesson="<id>"], que a V13 intercepta e
  //    abre no leitor dela; "Treinar questões" dispara 'gg-train-subject',
  //    que o Estudar V11 já escuta.
  // Progresso próprio em ggAcademyFlashcardsV16 (ids estáveis por aula+tipo,
  // então aprofundar/reordenar aulas não apaga o histórico dos cartões).

  if (window.GameGuessAcademyFlashcardsV16) return;
  const V12 = () => window.GameGuessAcademyLessonsV12 || null;
  if (!V12() || typeof V12().all !== 'function') return;

  const KEY = 'ggAcademyFlashcardsV16';
  const DAY = 864e5;
  // Caixas de Leitner: índice = caixa, valor = dias até a próxima revisão.
  const BOX_DAYS = [0, 1, 3, 7, 15, 30, 60];
  const MAX_SUMMARY_PER_LESSON = 5;
  const $ = id => document.getElementById(id);
  const esc = v => String(v ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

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

  // ---------- datas (dia local, formato ISO curto) ----------
  function todayISO(now) {
    const d = now ? new Date(now) : new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function addDaysISO(iso, n) {
    const d = new Date(iso + 'T12:00:00');
    return todayISO(d.getTime() + n * DAY);
  }

  // ---------- geração do baralho a partir das aulas ----------
  const KIND = {
    autor:     { icon: '⭐', label: 'Cartão da aula' },
    resumo:    { icon: '📌', label: 'Resumo' },
    macete:    { icon: '🧠', label: 'Macete' },
    pegadinha: { icon: '⚠️', label: 'Pegadinha da banca' }
  };

  function summaryFront(item, lesson, index, total) {
    const topic = lesson.topic || lesson.title || lesson.subject || 'aula';
    if (/^\s*macete\b/i.test(item)) return `🧠 Qual é o macete de “${topic}”?`;
    // Muitos itens de resumo são "Conceito: explicação" — o conceito vira a
    // pista da frente e a explicação completa fica no verso.
    const cut = item.indexOf(':');
    if (cut >= 3 && cut <= 55 && !item.slice(0, cut).includes('.')) {
      return `📌 ${item.slice(0, cut).trim()}: o que você lembra?`;
    }
    return `📌 ${topic} — ponto ${index + 1} de ${total} do resumo: o que não pode esquecer?`;
  }

  function buildDeck(lessons) {
    const deck = [];
    (lessons || []).forEach(lesson => {
      if (!lesson || !lesson.id) return;
      const seenBacks = new Set();
      const push = (kind, suffix, front, back) => {
        const cleanBack = String(back || '').trim();
        const cleanFront = String(front || '').trim();
        if (!cleanFront || cleanBack.length < 8) return;
        const key = norm(cleanBack);
        if (seenBacks.has(key)) return;
        seenBacks.add(key);
        deck.push({
          id: `${lesson.id}#${suffix}`,
          lessonId: lesson.id,
          subject: lesson.subject || 'Geral',
          trainSubject: lesson.trainSubject || lesson.subject || 'Geral',
          title: lesson.title || '',
          topic: lesson.topic || lesson.title || '',
          pedOrder: Number(lesson.pedOrder) || 999,
          kind, front: cleanFront, back: cleanBack
        });
      };
      // 1) cartões autorais já existentes no acervo (pergunta/resposta)
      (Array.isArray(lesson.cards) ? lesson.cards : []).forEach((pair, i) => {
        if (Array.isArray(pair) && pair.length >= 2) push('autor', 'autor' + i, pair[0], pair[1]);
      });
      // 2) resumo (macetes ganham frente própria)
      const summary = (Array.isArray(lesson.summary) ? lesson.summary : [])
        .map(s => String(s || '').trim()).filter(Boolean).slice(0, MAX_SUMMARY_PER_LESSON);
      summary.forEach((item, i) => {
        const isMacete = /^\s*macete\b/i.test(item);
        push(isMacete ? 'macete' : 'resumo', 'resumo' + i,
          summaryFront(item, lesson, i, summary.length),
          isMacete ? item.replace(/^\s*macete\s*:\s*/i, '') : item);
      });
      // 2b) macete embutido nas seções (a maioria das aulas PE 2027 tem um
      // "Macete: ..." no texto e não no resumo): extrai a frase do macete.
      if (!deck.some(c => c.lessonId === lesson.id && c.kind === 'macete')) {
        const sections = (Array.isArray(lesson.sections) ? lesson.sections : [])
          .map(s => typeof s === 'string' ? s : ((s?.title || '') + '. ' + (s?.body || '')));
        for (const sec of sections) {
          const m = sec.match(/Macete[^.!?]{10,220}[.!?]/);
          if (m) {
            const topic = lesson.topic || lesson.title || lesson.subject;
            push('macete', 'macete', `🧠 Qual é o macete de “${topic}”?`,
              m[0].replace(/^Macete[^:]{0,30}:\s*/i, '').trim());
            break;
          }
        }
      }
      // 3) pegadinha da banca
      if (lesson.trap) {
        const topic = lesson.topic || lesson.title || lesson.subject;
        push('pegadinha', 'pegadinha',
          `⚠️ Pegadinha da banca em “${topic}”: onde ela tenta te derrubar?`,
          String(lesson.trap).trim().slice(0, 600));
      }
    });
    return deck;
  }

  let deckCache = null;
  function deck() {
    if (!deckCache) {
      try { deckCache = buildDeck(V12().all() || []); } catch { deckCache = []; }
    }
    return deckCache;
  }

  // ---------- progresso (localStorage próprio) ----------
  // { v:1, cards:{ [id]: { box, due, reps, lapses, last } },
  //   stats:{ answered, correct, sessions, lastDay, streak } }
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY) || '{}'); return s && typeof s === 'object' ? s : {}; }
    catch { return {}; }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch {} }
  let store = load();
  store.cards = store.cards && typeof store.cards === 'object' ? store.cards : {};
  store.stats = store.stats && typeof store.stats === 'object' ? store.stats : {};
  store.stats.answered = Number(store.stats.answered) || 0;
  store.stats.correct = Number(store.stats.correct) || 0;
  store.stats.sessions = Number(store.stats.sessions) || 0;
  store.stats.streak = Number(store.stats.streak) || 0;

  // Nota -> novo estado do cartão (função pura, testável sem DOM).
  // again: volta p/ caixa 0 e vence hoje (reentra no fim da sessão);
  // hard: fica na caixa (mín. 1); good: sobe 1 caixa; easy: sobe 2.
  function grade(state, g, today) {
    const prev = state && typeof state === 'object' ? state : null;
    const box = prev ? Math.min(BOX_DAYS.length - 1, Math.max(0, Number(prev.box) || 0)) : 0;
    let nextBox;
    if (g === 'again') nextBox = 0;
    else if (g === 'hard') nextBox = Math.max(1, box);
    else if (g === 'easy') nextBox = Math.min(BOX_DAYS.length - 1, box + 2);
    else nextBox = Math.min(BOX_DAYS.length - 1, box + 1); // good (padrão)
    return {
      box: nextBox,
      due: addDaysISO(today, BOX_DAYS[nextBox]),
      reps: (Number(prev?.reps) || 0) + 1,
      lapses: (Number(prev?.lapses) || 0) + (g === 'again' ? 1 : 0),
      last: today
    };
  }
  function intervalLabel(state, g, today) {
    const days = BOX_DAYS[grade(state, g, today).box];
    return days === 0 ? 'hoje de novo' : days === 1 ? 'amanhã' : `em ${days} dias`;
  }

  function deckStats(cards, cardsStore, today) {
    const stats = { total: cards.length, due: 0, fresh: 0, learning: 0, mastered: 0 };
    cards.forEach(c => {
      const s = cardsStore[c.id];
      if (!s) { stats.fresh++; return; }
      if (s.due && s.due <= today) stats.due++;
      if ((Number(s.box) || 0) >= 4) stats.mastered++; else stats.learning++;
    });
    return stats;
  }

  // ---------- fila da sessão ----------
  // Vencidos primeiro (mais atrasado e mais esquecido antes); depois novos,
  // priorizando aula já concluída/lendo (V13), matéria do concurso-alvo por
  // peso e ordem pedagógica da trilha (V14). Determinístico p/ o mesmo dia.
  function buildQueue(cards, cardsStore, opts) {
    const o = opts || {};
    const today = o.today || todayISO();
    const limit = Math.max(1, Number(o.limit) || 20);
    const statusOf = typeof o.statusOf === 'function' ? o.statusOf : () => 'unread';
    const weights = o.weights || null; // Map nome-da-matéria -> peso, ou null
    const weightOf = subject => {
      if (!weights) return 0;
      for (const [name, w] of weights) if (subjectEq(name, subject)) return w;
      return 0;
    };
    const filtered = cards.filter(c =>
      (!o.subject || c.subject === o.subject) &&
      (!o.kind || c.kind === o.kind) &&
      (!o.onlyTarget || weightOf(c.subject) > 0));
    const due = [], fresh = [];
    filtered.forEach(c => {
      const s = cardsStore[c.id];
      if (!s) fresh.push(c);
      else if (s.due && s.due <= today) due.push(c);
    });
    due.sort((a, b) => {
      const sa = cardsStore[a.id], sb = cardsStore[b.id];
      return String(sa.due).localeCompare(String(sb.due)) ||
        (Number(sb.lapses) || 0) - (Number(sa.lapses) || 0) ||
        a.id.localeCompare(b.id);
    });
    const statusRank = c => ({ done: 0, reading: 1 }[statusOf(c.lessonId)] ?? 2);
    fresh.sort((a, b) =>
      statusRank(a) - statusRank(b) ||
      weightOf(b.subject) - weightOf(a.subject) ||
      a.subject.localeCompare(b.subject) ||
      a.pedOrder - b.pedOrder ||
      a.id.localeCompare(b.id));
    return { queue: [...due, ...fresh].slice(0, limit), dueTotal: due.length, freshTotal: fresh.length };
  }

  // ---------- concurso-alvo (leitura do Estudar V11) ----------
  function targetWeights() {
    try {
      const cfg = JSON.parse(localStorage.getItem('ggAcademyStudyV11') || '{}')?.config || {};
      const targets = window.GameGuessAcademyStudyV11?.targets?.() || [];
      const target = targets.find(t => t.id === cfg.targetId);
      if (!target) return null;
      return { target, weights: new Map((target.materias || []).map(([name, w]) => [name, Number(w) || 1])) };
    } catch { return null; }
  }
  function lessonStatus(id) {
    try { return window.GameGuessAcademyLessonsV13?.statusOf?.(id) || 'unread'; }
    catch { return 'unread'; }
  }

  // ---------- interface ----------
  let session = null; // { queue, index, flipped, answered, correct, requeued:Map }
  const filters = { subject: '', kind: '', onlyTarget: false, limit: 20 };

  function subjects() {
    return [...new Set(deck().map(c => c.subject))].sort((a, b) => a.localeCompare(b));
  }

  function renderHome() {
    const c = $('gga3Content'); if (!c) return;
    session = null;
    const today = todayISO();
    const all = deck();
    const stats = deckStats(all, store.cards, today);
    const tw = targetWeights();
    const preview = buildQueue(all, store.cards, {
      today, limit: filters.limit, subject: filters.subject, kind: filters.kind,
      onlyTarget: filters.onlyTarget && !!tw, weights: tw?.weights || null, statusOf: lessonStatus
    });
    c.innerHTML = `
    <div class="gga16">
      <div class="gga16-hero">
        <h3>🃏 Flashcards</h3>
        <p>Recordação ativa dos resumos, macetes e pegadinhas das ${new Set(all.map(x => x.lessonId)).size} aulas.
        Você responde de cabeça, vira o cartão e dá a nota — o próximo intervalo se ajusta sozinho.</p>
        <div class="gga16-stats">
          <span><b>${stats.due}</b> vencidos hoje</span>
          <span><b>${stats.fresh}</b> novos</span>
          <span><b>${stats.mastered}</b> dominados</span>
          <span><b>${store.stats.streak}🔥</b> dias seguidos</span>
        </div>
      </div>
      <div class="gga16-filters">
        <label>Matéria
          <select id="gga16Subject">
            <option value="">Todas (${all.length} cartões)</option>
            ${subjects().map(s => `<option value="${esc(s)}" ${filters.subject === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}
          </select>
        </label>
        <label>Tipo
          <select id="gga16Kind">
            <option value="">Todos</option>
            ${Object.entries(KIND).map(([k, v]) => `<option value="${k}" ${filters.kind === k ? 'selected' : ''}>${v.icon} ${v.label}</option>`).join('')}
          </select>
        </label>
        <label>Sessão
          <select id="gga16Limit">
            ${[10, 20, 40].map(n => `<option value="${n}" ${filters.limit === n ? 'selected' : ''}>${n} cartões</option>`).join('')}
          </select>
        </label>
        ${tw ? `<label class="gga16-check"><input type="checkbox" id="gga16Target" ${filters.onlyTarget ? 'checked' : ''}>
          Só matérias do meu concurso (${esc(tw.target.orgao || tw.target.id)})</label>` : ''}
      </div>
      <button type="button" class="gga16-start" id="gga16Start" ${preview.queue.length ? '' : 'disabled'}>
        ${preview.queue.length
          ? `▶ Começar — ${preview.queue.length} cartões (${Math.min(preview.dueTotal, preview.queue.length)} vencidos + ${Math.max(0, preview.queue.length - preview.dueTotal)} novos)`
          : 'Nada vencido nem novo com esses filtros 🎉'}
      </button>
      <p class="gga16-hint">Dica: sessão curta todo dia rende mais que maratona. Errou? O cartão volta
      no fim da sessão e amanhã; acertou fácil algumas vezes, ele espaça até 60 dias.
      Atalhos no teclado: espaço vira o cartão, 1–4 dão a nota.</p>
    </div>`;
    $('gga16Subject')?.addEventListener('change', e => { filters.subject = e.target.value; renderHome(); });
    $('gga16Kind')?.addEventListener('change', e => { filters.kind = e.target.value; renderHome(); });
    $('gga16Limit')?.addEventListener('change', e => { filters.limit = Number(e.target.value) || 20; renderHome(); });
    $('gga16Target')?.addEventListener('change', e => { filters.onlyTarget = !!e.target.checked; renderHome(); });
    $('gga16Start')?.addEventListener('click', () => startSession(preview.queue));
    c.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
  }

  function startSession(queue) {
    if (!queue.length) return;
    session = { queue: queue.slice(), index: 0, flipped: false, answered: 0, correct: 0, requeued: new Map() };
    store.stats.sessions++;
    renderCard();
  }

  function renderCard() {
    const c = $('gga3Content'); if (!c || !session) return;
    const card = session.queue[session.index];
    if (!card) return renderDone();
    const today = todayISO();
    const state = store.cards[card.id] || null;
    const total = session.queue.length;
    const pct = Math.round(session.index / total * 100);
    const kind = KIND[card.kind] || KIND.resumo;
    c.innerHTML = `
    <div class="gga16">
      <div class="gga16-progress"><div style="width:${pct}%"></div></div>
      <p class="gga16-count">Cartão ${session.index + 1} de ${total} • ${session.correct} acertos</p>
      <article class="gga16-card ${session.flipped ? 'is-flipped' : ''}" id="gga16Card" tabindex="0"
        role="button" aria-label="${session.flipped ? 'Verso do cartão' : 'Frente do cartão. Toque para virar.'}">
        <header><span class="gga16-badge">${kind.icon} ${kind.label}</span>
          <span class="gga16-subject">${esc(card.subject)}${card.topic ? ' • ' + esc(card.topic) : ''}</span></header>
        <p class="gga16-front">${esc(card.front)}</p>
        ${session.flipped
          ? `<div class="gga16-back"><p>${esc(card.back)}</p>
             <p class="gga16-lesson">${esc(card.title)}</p></div>`
          : '<p class="gga16-flip">Toque no cartão (ou espaço) para virar 👆</p>'}
      </article>
      ${session.flipped ? `
      <div class="gga16-grades" role="group" aria-label="Como foi?">
        ${[['again', '😖 Errei'], ['hard', '😬 Difícil'], ['good', '🙂 Bom'], ['easy', '😎 Fácil']]
          .map(([g, label]) => `<button type="button" class="gga16-grade gga16-${g}" data-gga16-grade="${g}">
            ${label}<small>${intervalLabel(state, g, today)}</small></button>`).join('')}
      </div>
      <div class="gga16-actions">
        <button type="button" data-gga12-lesson="${esc(card.lessonId)}">📖 Abrir a aula</button>
        <button type="button" id="gga16Train">🎯 Treinar questões de ${esc(card.trainSubject)}</button>
      </div>` : ''}
      <button type="button" class="gga16-quit" id="gga16Quit">Encerrar sessão</button>
    </div>`;
    $('gga16Card')?.addEventListener('click', () => { if (!session.flipped) { session.flipped = true; renderCard(); } });
    c.querySelectorAll('[data-gga16-grade]').forEach(b =>
      b.addEventListener('click', () => answer(b.dataset.gga16Grade)));
    $('gga16Train')?.addEventListener('click', () => {
      document.dispatchEvent(new CustomEvent('gg-train-subject', { detail: { subject: card.trainSubject } }));
    });
    $('gga16Quit')?.addEventListener('click', renderHome);
  }

  function answer(g) {
    if (!session || !session.flipped) return;
    const card = session.queue[session.index];
    if (!card) return;
    const today = todayISO();
    store.cards[card.id] = grade(store.cards[card.id], g, today);
    session.answered++;
    if (g === 'good' || g === 'easy') session.correct++;
    store.stats.answered++;
    if (g === 'good' || g === 'easy') store.stats.correct++;
    if (store.stats.lastDay !== today) {
      store.stats.streak = store.stats.lastDay === addDaysISO(today, -1) ? store.stats.streak + 1 : 1;
      store.stats.lastDay = today;
    }
    save();
    // Errou: reentra no fim da sessão (no máx. 2 vezes, p/ não travar).
    const times = session.requeued.get(card.id) || 0;
    if (g === 'again' && times < 2) {
      session.requeued.set(card.id, times + 1);
      session.queue.push(card);
    }
    session.index++;
    session.flipped = false;
    renderCard();
  }

  function renderDone() {
    const c = $('gga3Content'); if (!c) return;
    const stats = deckStats(deck(), store.cards, todayISO());
    const pct = session.answered ? Math.round(session.correct / session.answered * 100) : 0;
    c.innerHTML = `
    <div class="gga16">
      <div class="gga16-hero">
        <h3>${pct >= 80 ? '🏆 Sessão dominada!' : pct >= 50 ? '💪 Boa sessão!' : '🌱 Sessão feita — é assim que fixa'}</h3>
        <p>${session.correct} de ${session.answered} cartões no Bom/Fácil (${pct}%).
        Restam <b>${stats.due}</b> vencidos hoje e <b>${stats.fresh}</b> novos no baralho;
        <b>${stats.mastered}</b> já estão dominados. Sequência: ${store.stats.streak}🔥</p>
      </div>
      <button type="button" class="gga16-start" id="gga16Again">↻ Nova sessão</button>
      <button type="button" class="gga16-quit" id="gga16Home">Voltar aos filtros</button>
    </div>`;
    $('gga16Again')?.addEventListener('click', renderHome);
    $('gga16Home')?.addEventListener('click', renderHome);
    session = null;
  }

  // Teclado: espaço vira; 1–4 dão a nota (só com sessão ativa e cartão virado).
  document.addEventListener('keydown', e => {
    if (!session || !$('gga16Card')) return;
    if (e.code === 'Space' && !session.flipped) { e.preventDefault(); session.flipped = true; renderCard(); }
    else if (session.flipped && ['1', '2', '3', '4'].includes(e.key)) {
      answer(['again', 'hard', 'good', 'easy'][Number(e.key) - 1]);
    }
  });

  // Outra aba clicada -> tira o "active" da aba Cards (mesmo padrão da V13).
  document.addEventListener('click', e => {
    const btn = e.target.closest?.('#academyScreen #gga6Nav button, #academyScreen .gga3-tabs button');
    if (btn && !btn.dataset.gga16Tab) document.querySelector('[data-gga16-tab]')?.classList.remove('active');
  });

  function mount() {
    const nav = document.querySelector('#academyScreen #gga6Nav');
    if (!nav || document.querySelector('[data-gga16-tab]')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.gga16Tab = 'flashcards'; b.innerHTML = '<span>🃏</span>Cards';
    b.addEventListener('click', () => {
      document.querySelectorAll('#academyScreen .gga3-tabs button, [data-gga6-tab], [data-gga9-tab], [data-gga10-tab], [data-gga11-tab], [data-gga13-tab], [data-pe27-tab]')
        .forEach(x => x.classList.toggle('active', x === b));
      renderHome();
    });
    const lessonsBtn = nav.querySelector('[data-gga13-tab]');
    const questionsBtn = nav.querySelector('[data-gga9-tab]');
    if (lessonsBtn?.nextSibling) nav.insertBefore(b, lessonsBtn.nextSibling);
    else if (questionsBtn) nav.insertBefore(b, questionsBtn);
    else nav.appendChild(b);
  }
  if (typeof MutationObserver !== 'undefined' && document.documentElement) {
    new MutationObserver(mount).observe(document.documentElement, { childList: true, subtree: true });
  }
  document.addEventListener('DOMContentLoaded', mount);
  mount();

  window.GameGuessAcademyFlashcardsV16 = {
    render: renderHome, buildDeck, buildQueue, grade, deckStats, intervalLabel,
    BOX_DAYS, KEY,
    _test: { summaryFront, subjectEq, todayISO, addDaysISO, getStore: () => store, deck }
  };
})();
