(() => {
  'use strict';
  // Academia — camada de qualidade v1 (aditiva, reversível).
  // Carregar DEPOIS de todos os academy-bank-*.js e ANTES de academy-questions-v9.js
  // (a UI v5 lê as questões em runtime, então também enxerga o ajuste).
  // Não altera enunciado, options nem gabarito de nenhuma questão.
  // Auditoria de origem: frente-qualidade 21/12/2026 (17.985 questões carregadas;
  // 17.400 em GameGuessAcademyContentV5 + 585 nos contents v6/v7/v8).
  const arrays = [];
  for (const k of Object.keys(window)) {
    const v = window[k];
    if (v && typeof v === 'object' && Array.isArray(v.questions)) arrays.push(v);
  }
  if (!arrays.length) return;

  // 1) Bancas com grafias variantes da mesma organizadora -> forma canônica.
  //    Reagrupa 886 questões no filtro por banca (contagens da auditoria).
  const BANCA_CANONICA = {
    'Instituto ADM&TEC': 'ADM&TEC',        // 275
    'UPENET/IAUPE': 'IAUPE',               // 246
    'IAUPE/UPENET': 'IAUPE',               // 188
    'FUNDATEC': 'Fundatec',                // 57
    'Instituto SUSTENTE': 'Sustente',       // 42
    'SUSTENTE': 'Sustente',                // 40
    'Instituto IGEDUC': 'IGEDUC',          // 38
  };

  const vistas = new Set(); // mesma questão pode estar em mais de um array
  let bancasNormalizadas = 0;
  let autoraisRotuladas = 0;
  for (const holder of arrays) {
    for (const q of holder.questions) {
      if (!q || vistas.has(q)) continue;
      vistas.add(q);
      if (BANCA_CANONICA[q.banca]) { q.banca = BANCA_CANONICA[q.banca]; bancasNormalizadas++; }
      // 2) Autorais v5-v8 (611) sem banca: rotular em vez de deixar o filtro vazio.
      //    ano/orgao/cargo NÃO são inventados; seguem vazios de propósito.
      if (!q.banca && (q.origin === 'autoral' || String(q.id || '').startsWith('academy'))) {
        q.banca = 'Autoral Game Guess'; autoraisRotuladas++;
      }
    }
  }

  // 3) Guarda estrutural preventiva: remove só questão impossível de responder
  //    (sem id, options < 2, answer fora das options). Na auditoria de 21/12/2026
  //    isso remove 0 questões; serve para importações futuras não quebrarem a UI.
  let removidas = 0;
  for (const holder of arrays) {
    const antes = holder.questions.length;
    holder.questions = holder.questions.filter(q => q && q.id && Array.isArray(q.options)
      && q.options.length >= 2 && Number.isInteger(q.answer)
      && q.answer >= 0 && q.answer < q.options.length);
    removidas += antes - holder.questions.length;
  }

  window.GameGuessAcademyQualityFixV1 = { bancasNormalizadas, autoraisRotuladas, removidas };
})();
