(() => {
  'use strict';
  // Academia V19 — 💾 Backup do progresso: exportar, importar e mesclar.
  //
  // Por que existe: todas as camadas (Estudar V11, Aulas V13, Desempenho V14,
  // Cards V16, Reta Final V17, Adaptativo V18...) guardam o progresso só no
  // localStorage DESTE aparelho. Trocar de celular, limpar o navegador ou
  // abrir no computador apagava meses de estudo. A V19 resolve sem servidor:
  //   - exporta TODAS as chaves ggAcademy* num arquivo .json (baixar ou
  //     compartilhar pelo menu do celular) ou num código para copiar/colar;
  //   - importa com PRÉVIA comparando "neste aparelho x backup" antes de mexer;
  //   - MESCLA de forma inteligente (união: aula concluída continua concluída,
  //     respostas/erros/cards dos dois aparelhos se somam sem duplicar) ou
  //     substitui tudo, se o aluno preferir;
  //   - antes de aplicar qualquer importação, guarda um PONTO DE RESTAURAÇÃO
  //     automático (últimos 3) para desfazer;
  //   - lembra de fazer backup quando passam 14 dias com progresso novo.
  //
  // Camada ADITIVA: não altera nenhum arquivo existente. Só lê/escreve as
  // chaves ggAcademy* do localStorage e a própria chave ggAcademyBackupV19
  // (metadados + pontos de restauração; ela NÃO entra no backup exportado,
  // para não recursar nem inchar o arquivo).
  // Carregar DEPOIS das outras camadas da Academia (é a última): assim a
  // descoberta automática de chaves enxerga também camadas futuras (V18+).
  // Depois de importar, a página recarrega — as outras camadas guardam o
  // estado em memória e só relêem o localStorage ao carregar.

  if (typeof window !== 'undefined' && window.GameGuessAcademyBackupV19) return;

  const KEY = 'ggAcademyBackupV19';
  const DAY = 864e5;
  const REMIND_DAYS = 14;      // lembrar de exportar de novo
  const SNOOZE_DAYS = 7;       // "lembrar depois" no banner
  const MAX_SNAPSHOTS = 3;     // pontos de restauração guardados
  const MAX_FILE_BYTES = 8 * 1024 * 1024; // teto de segurança na importação
  const CODE_PREFIX = 'GG19.';
  // Chaves conhecidas (rótulo amigável p/ a prévia). A coleta é por padrão
  // /^ggAcademy/ — qualquer camada nova entra sozinha, mesmo sem rótulo aqui.
  const KNOWN = {
    ggAcademyStudyV11: '📅 Plano de estudo (Estudar)',
    ggAcademyLessonsV13: '📚 Aulas (progresso e revisões)',
    ggAcademyProgressV14: '📈 Desempenho, caderno de erros e simulados',
    ggAcademyFlashcardsV16: '🃏 Flashcards',
    ggAcademyFinalV17: '🚀 Reta final',
    ggAcademyPE2027Checklist: '🗓️ Checklist PE 2027',
    ggAcademyPlanV10: '🧭 Plano (versão antiga)'
  };

  const $ = id => document.getElementById(id);
  const esc = v => String(v ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
  const clone = v => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));

  // ---------- armazenamento próprio (metadados + restaurações) ----------
  function loadMeta() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || '{}');
      return isObj(s) ? s : {};
    } catch { return {}; }
  }
  let meta = loadMeta();
  meta.snapshots = Array.isArray(meta.snapshots) ? meta.snapshots : [];
  function saveMeta() {
    try { localStorage.setItem(KEY, JSON.stringify(meta)); return true; }
    catch { return false; }
  }

  // ---------- coleta / resumo ----------
  function isBackupKey(k) {
    return typeof k === 'string' && /^ggAcademy[A-Za-z0-9]*$/.test(k) && k !== KEY;
  }
  // Lê todas as chaves da Academia. Valor JSON vira objeto; valor que não é
  // JSON é embrulhado em {__raw} para voltar idêntico na importação.
  function collect(storage) {
    const ls = storage || localStorage;
    const data = {};
    for (let i = 0; i < ls.length; i++) {
      const k = ls.key(i);
      if (!isBackupKey(k)) continue;
      const raw = ls.getItem(k);
      if (raw === null || raw === '') continue;
      try { data[k] = JSON.parse(raw); } catch { data[k] = { __raw: raw }; }
    }
    return data;
  }
  function unwrap(v) { return isObj(v) && typeof v.__raw === 'string' && Object.keys(v).length === 1 ? v.__raw : v; }

  // Números que o aluno reconhece, por camada (para a prévia e o cabeçalho).
  function summarize(data) {
    const d = data || {};
    const lessons = isObj(d.ggAcademyLessonsV13?.lessons) ? Object.values(d.ggAcademyLessonsV13.lessons) : [];
    const prog = isObj(d.ggAcademyProgressV14) ? d.ggAcademyProgressV14 : {};
    const errors = isObj(prog.errors) ? Object.values(prog.errors) : [];
    const cards = isObj(d.ggAcademyFlashcardsV16?.cards) ? Object.values(d.ggAcademyFlashcardsV16.cards) : [];
    const checks = isObj(d.ggAcademyStudyV11?.checks) ? Object.values(d.ggAcademyStudyV11.checks).filter(Boolean).length : 0;
    return {
      keys: Object.keys(d).length,
      lessonsDone: lessons.filter(l => l?.status === 'done').length,
      lessonsReading: lessons.filter(l => l?.status === 'reading').length,
      answers: Array.isArray(prog.answers) ? prog.answers.length : 0,
      errorsOpen: errors.filter(e => e && !e.mastered).length,
      errorsMastered: errors.filter(e => e?.mastered).length,
      sims: (Array.isArray(prog.sims) ? prog.sims.length : 0) +
            (Array.isArray(d.ggAcademyFinalV17?.sims) ? d.ggAcademyFinalV17.sims.length : 0),
      cardsStudied: cards.length,
      cardsMastered: cards.filter(c => (Number(c?.box) || 0) >= 4).length,
      planChecks: checks
    };
  }
  function hasProgress(summary) {
    const s = summary || {};
    return (s.lessonsDone + s.lessonsReading + s.answers + s.cardsStudied + s.planChecks) > 0;
  }

  // ---------- envelope do backup ----------
  // Checksum simples (FNV-1a) só p/ detectar código colado cortado/corrompido.
  function checksum(text) {
    let h = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 0x01000193); }
    return (h >>> 0).toString(16).padStart(8, '0');
  }
  function buildEnvelope(data, now) {
    const clean = clone(data || {});
    return {
      app: 'game-guess-academia', kind: 'backup', version: 19,
      exportedAt: new Date(now || Date.now()).toISOString(),
      summary: summarize(clean),
      checksum: checksum(JSON.stringify(clean)),
      data: clean
    };
  }
  // Aceita o envelope V19 ou, por tolerância, um objeto cru {chave: valor}
  // só com chaves ggAcademy*. Qualquer outra coisa é recusada sem tocar nada.
  function parseBackup(text) {
    if (typeof text !== 'string' || !text.trim()) throw new Error('Nada para importar: cole o código ou escolha o arquivo do backup.');
    if (text.length > MAX_FILE_BYTES) throw new Error('Arquivo grande demais para ser um backup da Academia.');
    let obj;
    try { obj = JSON.parse(text.trim()); }
    catch { throw new Error('Não consegui ler isso como backup. Confira se copiou o código inteiro, sem cortar o começo nem o fim.'); }
    if (!isObj(obj)) throw new Error('Isso não parece um backup da Academia.');
    let data, exportedAt = null;
    if (obj.kind === 'backup' && isObj(obj.data)) {
      if (obj.app !== 'game-guess-academia') throw new Error('Esse arquivo é de outro aplicativo, não da Academia.');
      data = obj.data; exportedAt = obj.exportedAt || null;
      if (obj.checksum && obj.checksum !== checksum(JSON.stringify(data))) {
        throw new Error('O backup chegou incompleto ou corrompido (a conferência não bateu). Exporte de novo e tente outra vez — nada foi alterado.');
      }
    } else if (Object.keys(obj).length && Object.keys(obj).every(isBackupKey)) {
      data = obj;
    } else {
      throw new Error('Isso não parece um backup da Academia (nenhuma chave de progresso encontrada).');
    }
    const clean = {};
    Object.entries(data).forEach(([k, v]) => { if (isBackupKey(k)) clean[k] = v; });
    if (!Object.keys(clean).length) throw new Error('O backup está vazio: nenhuma camada de progresso dentro dele.');
    return { data: clean, exportedAt, summary: summarize(clean) };
  }

  // Código copiar/colar: JSON em base64url (UTF-8 seguro) com prefixo GG19.
  function encodeCode(envelope) {
    const bytes = new TextEncoder().encode(JSON.stringify(envelope));
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return CODE_PREFIX + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decodeCode(text) {
    const t = String(text || '').trim().replace(/\s+/g, '');
    if (!t.startsWith(CODE_PREFIX)) return null;
    const b64 = t.slice(CODE_PREFIX.length).replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(b64 + '='.repeat((4 - b64.length % 4) % 4));
    const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }
  function parseAny(text) {
    const t = String(text || '').trim();
    if (t.startsWith(CODE_PREFIX)) {
      let json;
      try { json = decodeCode(t); } catch { throw new Error('Código inválido ou cortado. Copie o código inteiro, do GG19. até o último caractere.'); }
      return parseBackup(json);
    }
    return parseBackup(t);
  }

  // ---------- mescla inteligente (união, nunca perde progresso) ----------
  function maxNum(a, b) { return Math.max(Number(a) || 0, Number(b) || 0); }
  function laterIso(a, b) { return String(a || '') >= String(b || '') ? (a || b || null) : b; }
  function unionBy(listA, listB, keyFn, cap) {
    const seen = new Map();
    [...(Array.isArray(listA) ? listA : []), ...(Array.isArray(listB) ? listB : [])]
      .forEach(item => { if (item && typeof item === 'object') seen.set(keyFn(item), item); });
    const out = [...seen.values()].sort((x, y) => (Number(x.at) || 0) - (Number(y.at) || 0));
    return cap ? out.slice(-cap) : out;
  }
  // Mescla genérica p/ camadas desconhecidas/futuras: objetos unem chave a
  // chave, listas unem sem duplicar, booleanos fazem OU, números ficam com o
  // maior e texto fica com o deste aparelho (se houver) — nunca apaga.
  function mergeGeneric(cur, inc) {
    if (cur === undefined) return clone(inc);
    if (inc === undefined) return clone(cur);
    if (Array.isArray(cur) && Array.isArray(inc)) {
      const seen = new Set(), out = [];
      [...cur, ...inc].forEach(v => {
        const k = JSON.stringify(v);
        if (!seen.has(k)) { seen.add(k); out.push(clone(v)); }
      });
      return out;
    }
    if (isObj(cur) && isObj(inc)) {
      const out = {};
      [...new Set([...Object.keys(cur), ...Object.keys(inc)])]
        .forEach(k => { out[k] = mergeGeneric(cur[k], inc[k]); });
      return out;
    }
    if (typeof cur === 'boolean' && typeof inc === 'boolean') return cur || inc;
    if (typeof cur === 'number' && typeof inc === 'number') return Math.max(cur, inc);
    return cur === null || cur === '' ? clone(inc) : clone(cur);
  }

  function mergeProgress(cur, inc) {
    const a = isObj(cur) ? cur : {}, b = isObj(inc) ? inc : {};
    const errors = {};
    [...new Set([...Object.keys(a.errors || {}), ...Object.keys(b.errors || {})])].forEach(id => {
      const x = a.errors?.[id], y = b.errors?.[id];
      if (!x || !y) { errors[id] = clone(x || y); return; }
      const newer = (Number(y.lastAt) || 0) > (Number(x.lastAt) || 0) ? y : x;
      const mastered = !!(x.mastered || y.mastered);
      errors[id] = { ...clone(newer), misses: maxNum(x.misses, y.misses),
        streak: maxNum(x.streak, y.streak), mastered,
        firstAt: Math.min(Number(x.firstAt) || Infinity, Number(y.firstAt) || Infinity),
        lastAt: maxNum(x.lastAt, y.lastAt), dueAt: mastered ? null : (newer.dueAt ?? null) };
    });
    return { v: 1,
      answers: unionBy(a.answers, b.answers, r => `${r.qid}|${r.at}|${r.picked}`, 3000),
      errors,
      sims: unionBy(a.sims, b.sims, s => `${s.at}|${s.label || s.targetId || ''}|${s.total}`, 60),
      activeSim: a.activeSim || clone(b.activeSim) || null };
  }
  function mergeLessons(cur, inc) {
    const a = isObj(cur) ? cur : {}, b = isObj(inc) ? inc : {};
    const lessons = {};
    [...new Set([...Object.keys(a.lessons || {}), ...Object.keys(b.lessons || {})])].forEach(id => {
      const x = a.lessons?.[id], y = b.lessons?.[id];
      if (!x || !y) { lessons[id] = clone(x || y); return; }
      const done = x.status === 'done' || y.status === 'done';
      const newer = String(y.updatedAt || '') > String(x.updatedAt || '') ? y : x;
      const quiz = !x.quiz ? y.quiz : !y.quiz ? x.quiz
        : (String(y.quiz.at || '') > String(x.quiz.at || '') ? y.quiz : x.quiz);
      lessons[id] = { ...clone(newer),
        status: done ? 'done' : 'reading',
        completedAt: done ? [x.completedAt, y.completedAt].filter(Boolean).sort()[0] || newer.completedAt || null : null,
        reviewStage: maxNum(x.reviewStage, y.reviewStage),
        lastReviewAt: laterIso(x.lastReviewAt, y.lastReviewAt),
        openedAt: [x.openedAt, y.openedAt].filter(Boolean).sort()[0] || null,
        updatedAt: laterIso(x.updatedAt, y.updatedAt),
        quiz: clone(quiz) || undefined,
        seenQuestions: [...new Set([...(x.seenQuestions || []), ...(y.seenQuestions || [])])] };
      if (!lessons[id].quiz) delete lessons[id].quiz;
    });
    const lastOf = s => s.lessons?.[s.lastLessonId]?.updatedAt || '';
    return { v: 1, lessons,
      lastLessonId: lastOf(b) > lastOf(a) ? (b.lastLessonId || a.lastLessonId || null)
                                          : (a.lastLessonId || b.lastLessonId || null) };
  }
  function mergeFlashcards(cur, inc) {
    const a = isObj(cur) ? cur : {}, b = isObj(inc) ? inc : {};
    const cards = {};
    [...new Set([...Object.keys(a.cards || {}), ...Object.keys(b.cards || {})])].forEach(id => {
      const x = a.cards?.[id], y = b.cards?.[id];
      if (!x || !y) { cards[id] = clone(x || y); return; }
      // Quem estudou o cartão mais vezes (reps) tem o estado mais atual.
      const winner = (Number(y.reps) || 0) > (Number(x.reps) || 0) ? y
        : (Number(x.reps) || 0) > (Number(y.reps) || 0) ? x
        : (String(y.last || '') > String(x.last || '') ? y : x);
      cards[id] = { ...clone(winner), reps: maxNum(x.reps, y.reps), lapses: maxNum(x.lapses, y.lapses) };
    });
    const sa = a.stats || {}, sb = b.stats || {};
    const streakFrom = String(sb.lastDay || '') > String(sa.lastDay || '') ? sb : sa;
    return { v: 1, cards, stats: {
      answered: maxNum(sa.answered, sb.answered), correct: maxNum(sa.correct, sb.correct),
      sessions: maxNum(sa.sessions, sb.sessions),
      streak: Number(streakFrom.streak) || 0, lastDay: streakFrom.lastDay || null } };
  }
  function mergeStudy(cur, inc) {
    const a = isObj(cur) ? cur : {}, b = isObj(inc) ? inc : {};
    return { ...mergeGeneric(a, b),
      // O concurso/horas DESTE aparelho mandam; sem config aqui, vem a do backup.
      config: isObj(a.config) && a.config.targetId ? clone(a.config) : clone(b.config || a.config || {}),
      checks: mergeGeneric(a.checks || {}, b.checks || {}) };
  }
  function mergeFinal(cur, inc) {
    const a = isObj(cur) ? cur : {}, b = isObj(inc) ? inc : {};
    return { manual: a.manual || clone(b.manual) || null,
      checklist: mergeGeneric(a.checklist || {}, b.checklist || {}),
      info: mergeGeneric(a.info || {}, b.info || {}),
      missions: mergeGeneric(a.missions || {}, b.missions || {}),
      sims: unionBy(a.sims, b.sims, s => `${s.at}|${s.targetId || ''}|${s.total}`, 60) };
  }
  const MERGERS = {
    ggAcademyProgressV14: mergeProgress,
    ggAcademyLessonsV13: mergeLessons,
    ggAcademyFlashcardsV16: mergeFlashcards,
    ggAcademyStudyV11: mergeStudy,
    ggAcademyFinalV17: mergeFinal
  };
  // mode: 'merge' (união) | 'replace' (backup manda; chaves que só existem
  // aqui são mantidas — substituir nunca apaga camada que o backup não tem).
  function combine(current, incoming, mode) {
    const out = {};
    [...new Set([...Object.keys(current || {}), ...Object.keys(incoming || {})])].forEach(k => {
      if (!isBackupKey(k)) return;
      const cur = current?.[k], inc = incoming?.[k];
      if (inc === undefined) { out[k] = clone(cur); return; }
      if (cur === undefined || mode === 'replace') { out[k] = clone(inc); return; }
      out[k] = (MERGERS[k] || mergeGeneric)(unwrap(cur), unwrap(inc));
    });
    return out;
  }
  function applyData(data, storage) {
    const ls = storage || localStorage;
    Object.entries(data || {}).forEach(([k, v]) => {
      if (!isBackupKey(k)) return;
      const raw = unwrap(v);
      ls.setItem(k, typeof raw === 'string' ? raw : JSON.stringify(raw));
    });
  }

  // ---------- pontos de restauração ----------
  function snapshot(label, now) {
    const data = collect();
    if (!Object.keys(data).length) return null;
    const snap = { at: new Date(now || Date.now()).toISOString(), label: label || 'Automático', data };
    meta.snapshots = [snap, ...meta.snapshots].slice(0, MAX_SNAPSHOTS);
    // Se estourar a cota do navegador, solta os mais antigos até caber.
    while (meta.snapshots.length && !saveMeta()) meta.snapshots.pop();
    return meta.snapshots.includes(snap) ? snap : null;
  }

  // ---------- lembrete de backup ----------
  function backupDue(now) {
    const at = now || Date.now();
    if (!hasProgress(summarize(collect()))) return false;
    if (meta.snoozeUntil && at < meta.snoozeUntil) return false;
    if (!meta.lastExportAt) return true;
    return at - meta.lastExportAt > REMIND_DAYS * DAY;
  }

  // ================= tela =================
  let pending = null; // backup lido aguardando confirmação {data, exportedAt, summary}
  let notice = '';    // mensagem de sucesso/erro no topo da tela

  function fmtDateTime(iso) {
    if (!iso) return 'data desconhecida';
    const d = new Date(iso);
    return isNaN(d) ? 'data desconhecida'
      : d.toLocaleDateString('pt-BR') + ' às ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }
  function fmtSize(bytes) {
    return bytes < 1024 ? bytes + ' B' : bytes < 1024 * 1024
      ? Math.round(bytes / 102.4) / 10 + ' KB' : Math.round(bytes / 104857.6) / 10 + ' MB';
  }
  const SUMMARY_ROWS = [
    ['lessonsDone', '📚 Aulas concluídas'], ['lessonsReading', '📖 Aulas em andamento'],
    ['answers', '✍️ Questões respondidas'], ['errorsOpen', '📕 Erros no caderno (abertos)'],
    ['errorsMastered', '🏆 Erros dominados'], ['sims', '⏱️ Simulados feitos'],
    ['cardsStudied', '🃏 Flashcards estudados'], ['cardsMastered', '⭐ Flashcards dominados'],
    ['planChecks', '✅ Tarefas do plano marcadas']
  ];
  function summaryTable(cur, inc) {
    const rows = SUMMARY_ROWS.filter(([k]) => (cur?.[k] || 0) + (inc?.[k] || 0) > 0)
      .map(([k, label]) => `<tr><td>${label}</td><td>${cur?.[k] || 0}</td>` +
        (inc ? `<td>${inc[k] || 0}</td>` : '') + '</tr>').join('');
    if (!rows) return '<p class="gga19-hint">Ainda não há progresso registrado neste aparelho.</p>';
    return `<table class="gga19-table"><thead><tr><th></th><th>Neste aparelho</th>` +
      (inc ? '<th>No backup</th>' : '') + `</tr></thead><tbody>${rows}</tbody></table>`;
  }

  function render() {
    const host = $('gga3Content');
    if (!host) return;
    const data = collect();
    const sum = summarize(data);
    const envelope = buildEnvelope(data);
    const fileBytes = new Blob([JSON.stringify(envelope)]).size;
    const lastExport = meta.lastExportAt
      ? `Último backup exportado: <b>${fmtDateTime(new Date(meta.lastExportAt).toISOString())}</b>.`
      : 'Você ainda não exportou nenhum backup deste aparelho.';
    const overdue = backupDue();

    host.innerHTML = `<section class="gga19">
      <header class="gga19-head"><h3>💾 Backup do meu progresso</h3>
      <p>Seu estudo (aulas, questões, erros, flashcards, plano e simulados) fica
      salvo <b>só neste aparelho</b>. Exporte um backup para trocar de celular,
      abrir no computador ou se recuperar se o navegador limpar os dados.</p></header>
      ${notice ? `<p class="gga19-notice" role="status">${notice}</p>` : ''}
      ${overdue ? `<p class="gga19-alert">⏰ Faz tempo que você não faz backup (ou nunca fez).
        Leva 10 segundos: toque em <b>Baixar arquivo</b> ou <b>Compartilhar</b> abaixo
        e guarde no seu Drive/WhatsApp/e-mail.</p>` : ''}

      <h4 class="gga19-h">O que tem neste aparelho</h4>
      ${summaryTable(sum)}
      <p class="gga19-hint">${lastExport} Arquivo do backup: ~${fmtSize(fileBytes)},
      com ${sum.keys} camada(s) de progresso.</p>

      <h4 class="gga19-h">📤 Exportar</h4>
      <div class="gga19-actions">
        <button type="button" class="gga19-btn primary" id="gga19Download">⬇️ Baixar arquivo</button>
        <button type="button" class="gga19-btn" id="gga19Share">📲 Compartilhar</button>
        <button type="button" class="gga19-btn" id="gga19Copy">📋 Copiar código</button>
      </div>
      <p class="gga19-hint">Guarde o arquivo onde você não perde (Google Drive, e-mail
      para você mesmo, conversa salva no WhatsApp). O código serve para colar em
      outro aparelho sem baixar arquivo.</p>

      <h4 class="gga19-h">📥 Importar de outro aparelho</h4>
      <div class="gga19-actions">
        <label class="gga19-btn" for="gga19File">📂 Escolher arquivo do backup</label>
        <input type="file" id="gga19File" accept=".json,application/json,text/plain" hidden>
      </div>
      <label class="gga19-field">…ou cole o código do backup
        <textarea id="gga19Paste" rows="3" placeholder="GG19.… (cole aqui o código inteiro)"></textarea>
      </label>
      <div class="gga19-actions">
        <button type="button" class="gga19-btn" id="gga19ReadPaste">🔎 Conferir código colado</button>
      </div>
      <div id="gga19Preview">${pending ? previewHtml(sum) : ''}</div>

      ${meta.snapshots.length ? `<h4 class="gga19-h">↩️ Pontos de restauração</h4>
      <p class="gga19-hint">Cópias automáticas de antes de cada importação, para desfazer se algo sair errado.</p>
      ${meta.snapshots.map((s, i) => `<div class="gga19-row">
        <span><b>${esc(s.label)}</b><small> • ${fmtDateTime(s.at)} • ${summarize(s.data).answers} questões, ${summarize(s.data).lessonsDone} aulas concluídas</small></span>
        <span class="gga19-row-actions">
          <button type="button" class="gga19-btn small" data-gga19-restore="${i}">Restaurar</button>
          <button type="button" class="gga19-btn small danger" data-gga19-delsnap="${i}">Apagar</button>
        </span></div>`).join('')}` : ''}

      <p class="gga19-hint">🔒 O backup é só seu: ele não sai do aparelho até você
      baixar/compartilhar, e não tem senha — guarde como guarda seus documentos.</p>
    </section>`;
    bind(envelope);
    updateBadge();
  }

  function previewHtml(curSum) {
    const merged = summarize(combine(collect(), pending.data, 'merge'));
    const layers = Object.keys(pending.data)
      .map(k => `<li>${esc(KNOWN[k] || ('🧩 ' + k.replace(/^ggAcademy/, '')))}</li>`).join('');
    return `<div class="gga19-preview">
      <h4 class="gga19-h">Backup de ${fmtDateTime(pending.exportedAt)} — confira antes de aplicar</h4>
      ${summaryTable(curSum, pending.summary)}
      <p class="gga19-hint">Camadas dentro do backup:</p><ul class="gga19-layers">${layers}</ul>
      <div class="gga19-actions">
        <button type="button" class="gga19-btn primary" id="gga19Merge">🔀 Mesclar (recomendado)</button>
        <button type="button" class="gga19-btn" id="gga19Replace">♻️ Substituir tudo</button>
        <button type="button" class="gga19-btn" id="gga19Cancel">Cancelar</button>
      </div>
      <p class="gga19-hint"><b>Mesclar</b> soma os dois aparelhos sem perder nada:
      ficaria com <b>${merged.lessonsDone} aulas concluídas, ${merged.answers} questões
      respondidas e ${merged.cardsStudied} flashcards</b>. <b>Substituir</b> faz este
      aparelho ficar igual ao backup. Nos dois casos, guardamos antes um ponto de
      restauração e a página recarrega no fim.</p>
    </div>`;
  }

  function markExported() {
    meta.lastExportAt = Date.now();
    meta.snoozeUntil = null;
    saveMeta(); updateBadge();
  }
  function fileName() {
    return 'game-guess-academia-backup-' + new Date().toISOString().slice(0, 10) + '.json';
  }
  function download(envelope) {
    const blob = new Blob([JSON.stringify(envelope, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = fileName();
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    markExported();
    notice = '✅ Backup baixado. Guarde o arquivo num lugar seguro (Drive, e-mail ou WhatsApp).';
    render();
  }
  async function share(envelope) {
    const file = new File([JSON.stringify(envelope, null, 2)], fileName(), { type: 'application/json' });
    try {
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: 'Backup da Academia — Game Guess' });
        markExported();
        notice = '✅ Backup compartilhado. Guarde onde você encontra depois.';
      } else if (navigator.share) {
        await navigator.share({ title: 'Backup da Academia — Game Guess', text: encodeCode(envelope) });
        markExported();
        notice = '✅ Código do backup compartilhado.';
      } else {
        notice = 'Este navegador não tem compartilhar aqui — use <b>Baixar arquivo</b> ou <b>Copiar código</b>.';
      }
    } catch (e) {
      if (e?.name !== 'AbortError') notice = '⚠️ Não consegui compartilhar agora. Use <b>Baixar arquivo</b>.';
    }
    render();
  }
  async function copyCode(envelope) {
    const code = encodeCode(envelope);
    try {
      await navigator.clipboard.writeText(code);
      markExported();
      notice = `✅ Código copiado (${fmtSize(code.length)}). Cole na aba 💾 Backup do outro aparelho.`;
    } catch {
      const ta = $('gga19Paste');
      if (ta) { ta.value = code; ta.select(); }
      notice = '⚠️ Não consegui copiar sozinho: o código está na caixa abaixo — selecione e copie na mão.';
    }
    render();
    const ta = $('gga19Paste');
    if (ta && notice.includes('na mão')) { ta.value = code; ta.select(); }
  }
  function readBackupText(text) {
    try {
      pending = parseAny(text);
      notice = '';
    } catch (e) {
      pending = null;
      notice = '⚠️ ' + esc(e.message || 'Não consegui ler esse backup.');
    }
    render();
    $('gga19Preview')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function applyPending(mode) {
    if (!pending) return;
    snapshot('Antes da importação de ' + fmtDateTime(pending.exportedAt));
    try {
      applyData(combine(collect(), pending.data, mode));
    } catch {
      notice = '⚠️ O navegador recusou gravar (armazenamento cheio?). Nada foi aplicado pela metade sem o ponto de restauração — tente liberar espaço e repetir.';
      render();
      return;
    }
    pending = null;
    notice = '✅ Backup aplicado! Recarregando para todas as abas enxergarem o progresso…';
    render();
    setTimeout(() => location.reload(), 900);
  }

  function bind(envelope) {
    $('gga19Download')?.addEventListener('click', () => download(envelope));
    $('gga19Share')?.addEventListener('click', () => share(envelope));
    $('gga19Copy')?.addEventListener('click', () => copyCode(envelope));
    $('gga19ReadPaste')?.addEventListener('click', () => readBackupText($('gga19Paste')?.value || ''));
    $('gga19File')?.addEventListener('change', async e => {
      const f = e.target.files?.[0];
      if (!f) return;
      if (f.size > MAX_FILE_BYTES) { notice = '⚠️ Arquivo grande demais para ser um backup da Academia.'; render(); return; }
      readBackupText(await f.text());
    });
    $('gga19Merge')?.addEventListener('click', () => applyPending('merge'));
    $('gga19Replace')?.addEventListener('click', () => {
      if (confirm('Substituir o progresso deste aparelho pelo do backup? Guardamos um ponto de restauração antes, dá para desfazer.')) applyPending('replace');
    });
    $('gga19Cancel')?.addEventListener('click', () => { pending = null; notice = ''; render(); });
    document.querySelectorAll('[data-gga19-restore]').forEach(b => b.addEventListener('click', () => {
      const snap = meta.snapshots[Number(b.dataset.gga19Restore)];
      if (!snap || !confirm('Restaurar o ponto de ' + fmtDateTime(snap.at) + '? O estado atual vira um novo ponto de restauração antes.')) return;
      snapshot('Antes de restaurar ' + fmtDateTime(snap.at));
      applyData(snap.data);
      notice = '✅ Ponto restaurado! Recarregando…';
      render();
      setTimeout(() => location.reload(), 900);
    }));
    document.querySelectorAll('[data-gga19-delsnap]').forEach(b => b.addEventListener('click', () => {
      meta.snapshots.splice(Number(b.dataset.gga19Delsnap), 1);
      saveMeta(); render();
    }));
  }

  // Banner discreto no topo da aba Estudar quando o backup está vencido
  // (mesmo padrão da V17: MutationObserver, sem tocar na V11).
  function maybeBanner() {
    const host = $('gga3Content');
    if (!host || host.querySelector('.gga19, .gga19-banner')) return;
    if (!host.querySelector('.gga11, [class*="gga11"]')) return; // só na aba Estudar
    if (!backupDue()) return;
    const div = document.createElement('div');
    div.className = 'gga19-banner';
    div.innerHTML = `<span>💾 <b>Faça backup do seu progresso</b> — ele só existe neste aparelho.</span>
      <span class="gga19-banner-actions">
        <button type="button" data-gga19-banner-go>Fazer agora</button>
        <button type="button" class="ghost" data-gga19-banner-snooze>Depois</button>
      </span>`;
    host.prepend(div);
    div.querySelector('[data-gga19-banner-go]').addEventListener('click', () =>
      document.querySelector('[data-gga19-tab]')?.click());
    div.querySelector('[data-gga19-banner-snooze]').addEventListener('click', () => {
      meta.snoozeUntil = Date.now() + SNOOZE_DAYS * DAY;
      saveMeta(); div.remove(); updateBadge();
    });
  }

  function updateBadge() {
    const b = document.querySelector('[data-gga19-tab]');
    if (!b) return;
    const html = `<span>💾</span>Backup${backupDue() ? ' <em class="gga19-badge">!</em>' : ''}`;
    // só reescreve se mudou: mount() roda a cada mutação do DOM e reescrever
    // igual disparava o MutationObserver em loop infinito (travava a Academia)
    if (b.innerHTML !== html) b.innerHTML = html;
  }
  function mount() {
    const nav = document.querySelector('#academyScreen #gga6Nav');
    if (nav && !document.querySelector('[data-gga19-tab]')) {
      const b = document.createElement('button');
      b.type = 'button'; b.dataset.gga19Tab = 'backup';
      b.addEventListener('click', () => {
        document.querySelectorAll('#academyScreen #gga6Nav button, #academyScreen .gga3-tabs button')
          .forEach(x => x.classList.toggle('active', x === b));
        notice = ''; render();
      });
      nav.appendChild(b);
    }
    updateBadge();
    maybeBanner();
  }
  if (typeof document !== 'undefined') {
    if (typeof MutationObserver !== 'undefined' && document.documentElement) {
      new MutationObserver(mount).observe(document.documentElement, { childList: true, subtree: true });
    }
    document.addEventListener('DOMContentLoaded', mount);
    // sair da aba Backup limpa o active (mesmo padrão das outras abas)
    document.addEventListener('click', e => {
      const btn = e.target.closest?.('#academyScreen #gga6Nav button, #academyScreen .gga3-tabs button');
      if (btn && !btn.dataset.gga19Tab) document.querySelector('[data-gga19-tab]')?.classList.remove('active');
    });
    mount();
  }

  window.GameGuessAcademyBackupV19 = {
    render, collect, summarize, buildEnvelope, parseAny, combine, applyData,
    encodeCode, decodeCode, backupDue,
    open: () => document.querySelector('[data-gga19-tab]')?.click(),
    _test: { KEY, KNOWN, isBackupKey, checksum, mergeGeneric, mergeProgress, mergeLessons,
      mergeFlashcards, mergeStudy, mergeFinal, parseBackup, hasProgress,
      getMeta: () => meta, setMeta: m => { meta = m; } }
  };
})();
