(() => {
  'use strict';
  // Academia V10 — Plano de estudo (concurso/OAB), simulado misto e explicação ampla do erro
  const $ = id => document.getElementById(id);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const KEY = 'ggAcademyPlanV10';
  const AREAS = {
    'Base geral': [['Português',3],['Raciocínio Lógico',2],['Informática',2],['Direito Constitucional',2],['Direito Administrativo',2],['Matemática',1]],
    'Administrativo': [['Português',3],['Direito Administrativo',3],['Direito Constitucional',2],['Informática',2],['Raciocínio Lógico',2],['Administração Pública',2]],
    'TI / Suporte': [['Redes e Suporte de TI',4],['Informática',3],['Português',2],['Raciocínio Lógico',2],['Direito Administrativo',1]],
    'Policial': [['Português',3],['Direito Constitucional',3],['Direito Penal',3],['Direito Processual Penal',2],['Informática',2],['Raciocínio Lógico',2]],
    'Fiscal': [['Direito Tributário',4],['Português',2],['Contabilidade',3],['Direito Constitucional',2],['Direito Administrativo',2],['Raciocínio Lógico',2]],
    'Tribunais': [['Português',3],['Direito Constitucional',3],['Direito Administrativo',3],['Direito Civil e Processo Civil',2],['Informática',2]],
    'Saúde': [['Português',2],['Legislação',3],['Conhecimentos específicos',4],['Informática',1],['Raciocínio Lógico',1]],
    'Educação': [['Português',3],['Legislação',3],['Conhecimentos pedagógicos',4],['Informática',1]],
    'Bancário': [['Português',3],['Matemática',3],['Conhecimentos Bancários',4],['Informática',2],['Inglês',1]],
    'Jurídico': [['Direito Constitucional',3],['Direito Administrativo',3],['Direito Civil e Processo Civil',3],['Direito Penal',2],['Português',2]],
    'OAB': [['Ética Profissional',4],['Direito Constitucional',3],['Direito Civil e Processo Civil',4],['Direito Penal',3],['Direito Administrativo',2],['Direito do Trabalho',2],['Direito Tributário',2]]
  };
  const BANCAS = ['Cebraspe','FGV','FCC','Vunesp','IBFC','Instituto AOCP','Quadrix','Consulplan','Fundatec','Outra / não sei'];
  let plan = null; try { plan = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch {}
  let sim = null;

  function pool() { return window.GameGuessAcademyQuestionsV9?.pool() || []; }
  function daysLeft(p) { if (!p?.examDate) return null; return Math.max(0, Math.ceil((new Date(p.examDate + 'T12:00:00') - new Date()) / 864e5)); }

  function buildPlan(p) {
    const subjects = AREAS[p.area] || AREAS['Base geral'];
    const days = daysLeft(p) ?? 60;
    const weeks = Math.max(1, Math.ceil(days / 7));
    const totalWeight = subjects.reduce((a, [, w]) => a + w, 0);
    const perWeek = subjects.map(([name, w]) => ({ name, sessions: Math.max(1, Math.round(w / totalWeight * 12)) }));
    const phases = [
      { name: 'Base teórica', share: .45, desc: 'Aulas por assunto + questões comentadas da banca, sem cronômetro.' },
      { name: 'Questões e revisão', share: .35, desc: 'Baterias mistas por matéria, revisão dos erros e flashcards dos assuntos fracos.' },
      { name: 'Simulados', share: .20, desc: 'Simulados completos no formato da banca, com tempo cronometrado e análise por matéria.' }
    ];
    let acc = 0;
    phases.forEach(ph => { ph.weeks = Math.max(1, Math.round(weeks * ph.share)); ph.from = acc + 1; acc += ph.weeks; ph.to = Math.min(weeks, acc); });
    return { days, weeks, perWeek, phases };
  }

  function formHtml() {
    const p = plan || {};
    const opt = (list, cur) => list.map(v => `<option${v === cur ? ' selected' : ''}>${esc(v)}</option>`).join('');
    return `<section class="gga9"><header class="gga9-head"><h3>🎯 Meu plano de estudo</h3>
      <p>Informe seu objetivo e montamos plano de aulas, questões e simulados até o dia da prova — concurso ou OAB.</p></header>
      <form id="gga10Form" class="gga9-filters">
        <label class="gga9-field"><span>Tipo</span><select id="gga10Type"><option${p.type==='Concurso'?' selected':''}>Concurso</option><option${p.type==='OAB'?' selected':''}>OAB</option></select></label>
        <label class="gga9-field"><span>Nome do concurso / exame</span><input id="gga10Name" value="${esc(p.name||'')}" placeholder="Ex.: TJPE Técnico, OAB 46"></label>
        <label class="gga9-field"><span>Banca</span><select id="gga10Banca">${opt(BANCAS, p.banca)}</select></label>
        <label class="gga9-field"><span>Área</span><select id="gga10Area">${opt(Object.keys(AREAS), p.area)}</select></label>
        <label class="gga9-field"><span>Nível</span><select id="gga10Level">${opt(['Fundamental','Médio','Técnico','Superior'], p.level)}</select></label>
        <label class="gga9-field"><span>Data da prova</span><input id="gga10Date" type="date" value="${esc(p.examDate||'')}"></label>
        <label class="gga9-field"><span>Horas por dia</span><input id="gga10Hours" type="number" min="1" max="12" value="${esc(p.hours||2)}"></label>
      </form>
      <div class="gga9-actions"><button type="button" class="gga9-btn primary" id="gga10Save">Montar meu plano</button>
      ${plan ? '<button type="button" class="gga9-btn" id="gga10Sim">Simulado misto do meu plano</button>' : ''}</div>
      <div id="gga10Stage">${plan ? planHtml() : ''}</div></section>`;
  }

  function planHtml() {
    const b = buildPlan(plan);
    return `<article class="gga9-card"><h4>${esc(plan.name || plan.type)} • ${esc(plan.banca)} • ${esc(plan.area)} • ${esc(plan.level)}</h4>
      <p><b>${b.days} dias</b> até a prova (${b.weeks} semanas), ${esc(plan.hours)}h/dia ≈ ${b.days * Number(plan.hours || 2)}h totais de estudo.</p>
      <h5>Fases</h5>${b.phases.map(ph => `<p><b>Semanas ${ph.from}–${ph.to} — ${ph.name}:</b> ${ph.desc}</p>`).join('')}
      <h5>Distribuição semanal por matéria</h5>
      ${b.perWeek.map(s => `<p>${esc(s.name)}: <b>${s.sessions} sessões/semana</b> <button type="button" class="gga9-btn" data-gga10-study="${esc(s.name)}">Estudar questões</button></p>`).join('')}
      <p>Meta de questões: <b>${Math.min(2000, Math.max(200, b.days * 20))}</b> até a prova (20/dia), priorizando provas anteriores da banca ${esc(plan.banca)}.</p></article>`;
  }

  function explainHtml(q, picked) {
    const letters = ['A','B','C','D','E'];
    const right = picked === q.answer;
    const others = q.options.map((o, i) => i === q.answer ? '' :
      `<li><b>${letters[i]}) ${esc(o)}</b> — ${esc(q.optionExplanations?.[i] || 'Não atende ao comando da questão; compare com o fundamento da alternativa correta.')}</li>`).join('');
    return `<div class="gga9-explain"><b>${right ? '✅ Correto!' : '❌ Você marcou ' + letters[picked] + ', o gabarito é ' + letters[q.answer] + '.'}</b>
      <p><b>Por que a correta é ${letters[q.answer]}:</b> ${esc(q.explanation || 'Veja o fundamento na fonte oficial.')}</p>
      ${right ? '' : `<p><b>Onde estava a pegadinha:</b> a alternativa marcada parece plausível, mas troca o conceito, o prazo, o órgão competente ou a exceção prevista na norma. Em prova da banca ${esc(q.banca)}, leia o comando até o fim e sublinhe negações ("exceto", "não", "em regra").</p>`}
      <p><b>Por que as outras estão erradas:</b></p><ul>${others}</ul>
      <p><b>Para revisar:</b> ${esc(q.subject)} → ${esc(q.topic)}. Refaça 10 questões desse assunto antes de avançar.</p>
      ${q.sourceUrl ? `<a href="${esc(q.sourceUrl)}" target="_blank" rel="noopener">Fonte oficial</a>` : ''}</div>`;
  }

  function simHtml() {
    if (!sim) return '';
    const q = sim.queue[sim.index];
    if (!q) {
      const bySubject = {};
      sim.queue.forEach((item, i) => { bySubject[item.subject] ??= [0,0]; bySubject[item.subject][1]++; if (sim.answers[i] === item.answer) bySubject[item.subject][0]++; });
      return `<article class="gga9-card"><h4>Resultado do simulado: ${sim.hits}/${sim.queue.length}</h4>
        ${Object.entries(bySubject).map(([s,[h,t]]) => `<p>${esc(s)}: <b>${h}/${t}</b>${h/t < .6 ? ' — reforçar esta matéria no plano' : ''}</p>`).join('')}
        <button type="button" class="gga9-btn primary" id="gga10Back">Voltar ao plano</button></article>`;
    }
    const letters = ['A','B','C','D','E'];
    return `<article class="gga9-question"><small>Simulado • questão ${sim.index+1} de ${sim.queue.length} • ${esc(q.subject)} • ${esc(q.topic)} • ${esc(q.banca)}${q.ano ? ' • ' + q.ano : ''}</small>
      <h4>${esc(q.question)}</h4><div class="gga9-options">${q.options.map((o,i) => {
        let cls=''; if (sim.picked !== null) cls = i===q.answer?' right':(i===sim.picked?' wrong':'');
        return `<button type="button" class="gga9-option${cls}" data-gga10-opt="${i}" ${sim.picked!==null?'disabled':''}><b>${letters[i]}</b> ${esc(o)}</button>`;
      }).join('')}</div>
      ${sim.picked !== null ? explainHtml(q, sim.picked) + `<button type="button" class="gga9-btn primary" id="gga10Next">${sim.index+1>=sim.queue.length?'Ver resultado':'Próxima questão'}</button>` : ''}
      </article>`;
  }

  function render() {
    const c = $('gga3Content'); if (!c) return;
    c.innerHTML = formHtml();
    if (sim) $('gga10Stage').innerHTML = simHtml();
    bind();
  }

  function startSim(subject) {
    let list = pool().filter(q=>q&&q.answer!==null&&q.answer!==undefined&&Number.isInteger(Number(q.answer))&&Number(q.answer)>=0&&Number(q.answer)<(q.options||[]).length&&String(q.explanation||'').trim()&&q.reviewStatus!=='pending_review'&&q.answerStatus!=='needs_resolution'&&q.answerStatus!=='needs_explanation'&&q.answerStatus!=='annulled');
    if (subject) list = list.filter(q => q.subject === subject);
    else if (plan) {
      const subjects = (AREAS[plan.area] || []).map(([n]) => n);
      const byBanca = list.filter(q => q.banca === plan.banca);
      list = list.filter(q => subjects.includes(q.subject) || q.banca === plan.banca);
      if (byBanca.length >= 5) list = [...byBanca, ...list.filter(q => !byBanca.includes(q))];
    }
    sim = { queue: [...list].sort(() => Math.random() - .5).slice(0, subject ? 10 : 20), index: 0, picked: null, hits: 0, answers: [] };
    render();
  }

  function bind() {
    $('gga10Save')?.addEventListener('click', () => {
      plan = { type: $('gga10Type').value, name: $('gga10Name').value.trim(), banca: $('gga10Banca').value,
        area: $('gga10Type').value === 'OAB' ? 'OAB' : $('gga10Area').value, level: $('gga10Level').value,
        examDate: $('gga10Date').value, hours: Number($('gga10Hours').value) || 2 };
      localStorage.setItem(KEY, JSON.stringify(plan)); sim = null; render();
    });
    $('gga10Sim')?.addEventListener('click', () => startSim());
    document.querySelectorAll('[data-gga10-study]').forEach(b => b.addEventListener('click', () => startSim(b.dataset.gga10Study)));
    document.querySelectorAll('[data-gga10-opt]').forEach(b => b.addEventListener('click', () => {
      sim.picked = Number(b.dataset.gga10Opt); sim.answers[sim.index] = sim.picked;
      if (sim.picked === sim.queue[sim.index].answer) sim.hits++;
      render();
    }));
    $('gga10Next')?.addEventListener('click', () => { sim.index++; sim.picked = null; render(); });
    $('gga10Back')?.addEventListener('click', () => { sim = null; render(); });
  }

  function mount() {
    const nav = document.querySelector('#academyScreen #gga6Nav');
    if (!nav || document.querySelector('[data-gga10-tab]')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.gga10Tab = 'plan'; b.innerHTML = '<span>🎯</span>Plano';
    b.addEventListener('click', () => {
      document.querySelectorAll('#academyScreen .gga3-tabs button, [data-gga6-tab], [data-gga9-tab]').forEach(x => x.classList.toggle('active', x === b));
      render();
    });
    nav.appendChild(b);
  }
  new MutationObserver(mount).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', mount);
  window.GameGuessAcademyPlanV10 = { render, buildPlan };
})();
