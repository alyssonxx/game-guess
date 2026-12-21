(() => {
  'use strict';
  // Academia — PE 2027: concursos de Pernambuco previstos/confirmados para 2027
  // Dados conferidos em 21/12/2026. Matérias marcadas "base: último edital" são previsão.
  const $ = id => document.getElementById(id);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const CHECK_KEY = 'ggAcademyPE2027Checklist';

  const CONCURSOS = [
    // Segurança
    { id:'pmpe27', area:'Segurança', orgao:'PMPE', cargo:'Soldado', vagas:'1.250', nivel:'Médio', banca:'Instituto AOCP', prova:'2027-02-21', status:'Edital publicado, inscrições encerradas em 23/11/2026', planArea:'Policial',
      materias:[['Português',3],['História de Pernambuco',2],['Raciocínio Lógico',2],['Informática',2],['Direito Constitucional',2],['Direitos Humanos',2],['Legislação',1]], base:'edital' },
    { id:'cbmpe27', area:'Segurança', orgao:'CBMPE', cargo:'Soldado Bombeiro Militar', vagas:'510', nivel:'Médio', banca:'Instituto AOCP', prova:'2027-02-28', status:'Edital publicado', planArea:'Policial',
      materias:[['Português',3],['História de Pernambuco',2],['Raciocínio Lógico',2],['Informática',2],['Direito Constitucional',2],['Direitos Humanos',2],['Legislação',1]], base:'edital' },
    { id:'pcpe27', area:'Segurança', orgao:'PCPE', cargo:'Agente (1.200) • Escrivão (70) • Delegado (45)', vagas:'1.315', nivel:'Superior', banca:'Cebraspe', prova:'2027-03-07', provaLabel:'07/03 (agente/escrivão) e 14/03/2027 (delegado)', status:'Edital publicado, inscrições encerradas em 16/12/2026', planArea:'Policial',
      materias:[['Português',3],['Direito Penal',3],['Direito Processual Penal',3],['Direito Constitucional',2],['Direito Administrativo',2],['Informática',2],['Raciocínio Lógico',2],['Contabilidade',1],['Legislação Estadual',1]], base:'edital' },
    { id:'pppe27', area:'Segurança', orgao:'Polícia Penal PE', cargo:'Policial Penal', vagas:'700', nivel:'Superior', banca:'Cebraspe', prova:'2027-03-21', status:'Inscrições até 04/01/2027', planArea:'Policial',
      materias:[['Português',3],['Direito Penal',3],['Direito Processual Penal',2],['Direito Constitucional',2],['Direito Administrativo',2],['Execução Penal',3],['Direitos Humanos',2],['Informática',1]], base:'edital' },
    { id:'gmrecife27', area:'Segurança', orgao:'Guarda Municipal do Recife', cargo:'Agente de Segurança Municipal', vagas:'400', nivel:'Médio', banca:'Instituto AOCP', prova:'', status:'Banca definida (AOCP), edital previsto para o início de 2027 — previsão', planArea:'Policial',
      materias:[['Português',3],['Raciocínio Lógico',2],['Informática',2],['Legislação',3],['Direito Constitucional',2],['Direitos Humanos',2]], base:'último edital' },
    // Saúde
    { id:'sespe27', area:'Saúde', orgao:'SES-PE', cargo:'Médico plantonista • Analista • Assistente', vagas:'1.263', nivel:'Médio/Superior', banca:'a definir', prova:'', status:'Autorizado (1.263 no DOE; ampliação anunciada a confirmar), comissão formada, sem banca/data — previsão', planArea:'Saúde',
      materias:[['Português',2],['Legislação do SUS',3],['Conhecimentos específicos',4],['Informática',1],['Raciocínio Lógico',1]], base:'último edital' },
    // Tribunais/Justiça
    { id:'mppe27', area:'Tribunais/Justiça', orgao:'MPPE', cargo:'Técnico (12) e Analista Ministerial (7) + cadastro de reserva', vagas:'19 previstas', nivel:'Médio/Superior', banca:'FGV', prova:'', status:'Banca definida (FGV, contratação autorizada em 04/12/2026), edital sem data — previsão', planArea:'Tribunais',
      materias:[['Português',3],['Direito Constitucional',3],['Direito Administrativo',3],['Direito Civil e Processo Civil',2],['Informática',2],['Legislação Institucional',2]], base:'último edital' },
    { id:'tjpe27', area:'Tribunais/Justiça', orgao:'TJPE', cargo:'Técnico e Analista Judiciário', vagas:'a definir', nivel:'Médio/Superior', banca:'a definir', prova:'', status:'Solicitado, sem banca/data — previsão', planArea:'Tribunais',
      materias:[['Português',3],['Direito Constitucional',3],['Direito Administrativo',3],['Direito Civil e Processo Civil',2],['Informática',2],['Legislação',2]], base:'último edital' },
    { id:'trf527', area:'Tribunais/Justiça', orgao:'TRF5 (sede Recife)', cargo:'Técnico e Analista Judiciário', vagas:'a definir', nivel:'Médio/Superior', banca:'a definir', prova:'', status:'Previsto, sem banca/data — previsão', planArea:'Tribunais',
      materias:[['Português',3],['Direito Constitucional',3],['Direito Administrativo',3],['Direito Civil e Processo Civil',2],['Informática',2]], base:'último edital' },
    // Educação
    { id:'upe27', area:'Educação', orgao:'UPE', cargo:'Técnico-administrativo e docentes', vagas:'169', nivel:'Médio/Superior', banca:'a definir', prova:'', status:'Autorizado, comissão formada, sem banca/data — previsão', planArea:'Educação',
      materias:[['Português',3],['Legislação',3],['Conhecimentos específicos',4],['Informática',2],['Raciocínio Lógico',1]], base:'último edital' },
    // Administrativo
    { id:'detranpe27', area:'Administrativo', orgao:'Detran-PE', cargo:'Assistente e Analista de Trânsito', vagas:'a definir', nivel:'Médio/Superior', banca:'a definir', prova:'', status:'Sem previsão oficial de concurso (pleiteando recomposição) — previsão', planArea:'Administrativo',
      materias:[['Português',3],['Legislação de Trânsito',4],['Direito Administrativo',2],['Informática',2],['Raciocínio Lógico',2]], base:'último edital' }
  ];
  const AREAS = ['Segurança','Saúde','Tribunais/Justiça','Fiscal/Controle','Educação','Administrativo'];
  let quiz = null, openChecklist = '';

  function daysLeft(dateStr) {
    if (!dateStr) return null;
    return Math.ceil((new Date(dateStr + 'T12:00:00') - new Date()) / 864e5);
  }
  function fmtDate(c) {
    if (c.provaLabel) return c.provaLabel;
    if (!c.prova) return c.status;
    return new Date(c.prova + 'T12:00:00').toLocaleDateString('pt-BR');
  }
  function checklist() { try { return JSON.parse(localStorage.getItem(CHECK_KEY) || '{}'); } catch { return {}; } }

  function cardHtml(c) {
    const d = daysLeft(c.prova);
    const checks = checklist()[c.id] || {};
    const done = c.materias.filter(([m]) => checks[m]).length;
    return `<article class="gga9-card pe27-card">
      <small>${esc(c.area)} • ${esc(c.status)}</small>
      <h4>${esc(c.orgao)} — ${esc(c.cargo)}</h4>
      <p><b>${esc(c.vagas)} vagas</b> • ${esc(c.nivel)} • Banca: <b>${esc(c.banca)}</b><br>
      Prova: <b>${esc(fmtDate(c))}</b>${d !== null && d >= 0 ? ` • <b class="pe27-days">${d} dias restantes</b>` : ''}</p>
      <p class="pe27-subjects">${c.materias.map(([m]) => esc(m)).join(' • ')} <small>(base: ${esc(c.base)})</small></p>
      <div class="gga9-actions">
        <button type="button" class="gga9-btn primary" data-pe27-plan="${c.id}">Montar plano</button>
        <button type="button" class="gga9-btn" data-pe27-train="${c.id}">Treinar questões</button>
        <button type="button" class="gga9-btn" data-pe27-check="${c.id}">Edital verticalizado (${done}/${c.materias.length})</button>
      </div>
      ${openChecklist === c.id ? `<div class="pe27-checklist"><h5>Edital verticalizado — ${esc(c.orgao)} <small>(base: ${esc(c.base)})</small></h5>
        ${c.materias.map(([m, w]) => `<label class="pe27-item"><input type="checkbox" data-pe27-item="${c.id}|${esc(m)}" ${checks[m] ? 'checked' : ''}> ${esc(m)} <small>peso ${w}</small></label>`).join('')}
      </div>` : ''}
    </article>`;
  }

  function render() {
    const c = $('gga3Content'); if (!c) return;
    if (quiz) { c.innerHTML = quizHtml(); bindQuiz(); return; }
    c.innerHTML = `<section class="gga9">
      <header class="gga9-head"><h3>🦁 PE 2027 — Concursos de Pernambuco</h3>
      <p>Provas confirmadas e previstas para 2027 em Pernambuco, por área. Dados conferidos em 21/12/2026; matérias de concursos sem edital seguem o último edital.</p></header>
      ${AREAS.map(area => {
        const list = CONCURSOS.filter(x => x.area === area);
        if (!list.length) return `<h4 class="pe27-area">${esc(area)}</h4><p class="gga9-empty">Nenhum concurso de PE nesta área com previsão confirmada para 2027 até 21/12/2026. Comece pela base geral no Plano.</p>`;
        return `<h4 class="pe27-area">${esc(area)}</h4><div class="pe27-grid">${list.map(cardHtml).join('')}</div>`;
      }).join('')}
    </section>`;
    bind();
  }

  function makePlan(c) {
    if (window.GameGuessAcademyStudyV11?.openWithTarget) { window.GameGuessAcademyStudyV11.openWithTarget(c.id); return; }
    const plan = { type:'Concurso', name:`${c.orgao} — ${c.cargo.split('•')[0].trim()} 2027`, banca:c.banca.includes('AOCP') ? 'Instituto AOCP' : (c.banca === 'Cebraspe' ? 'Cebraspe' : 'Outra / não sei'),
      area:c.planArea, level:c.nivel.includes('Superior') && !c.nivel.includes('Médio') ? 'Superior' : 'Médio', examDate:c.prova || '', hours:2 };
    localStorage.setItem('ggAcademyPlanV10', JSON.stringify(plan));
    document.querySelector('[data-gga10-tab]')?.click();
    // Plano V10 lê o storage só na carga: preenche o formulário e salva pela própria tela
    setTimeout(() => {
      if ($('gga10Name')) $('gga10Name').value = plan.name;
      if ($('gga10Banca')) $('gga10Banca').value = plan.banca;
      if ($('gga10Area')) $('gga10Area').value = plan.area;
      if ($('gga10Level')) $('gga10Level').value = plan.level;
      if ($('gga10Date')) $('gga10Date').value = plan.examDate;
      $('gga10Save')?.click();
    }, 60);
  }

  function train(c) {
    const pool = window.GameGuessAcademyQuestionsV9?.pool() || [];
    const subjects = c.materias.map(([m]) => m);
    let list = pool.filter(q => subjects.includes(q.subject) && (c.banca === 'a definir' || q.banca === c.banca || q.banca.includes('AOCP') && c.banca.includes('AOCP')));
    if (list.length < 10) list = pool.filter(q => subjects.includes(q.subject));
    if (!list.length) { makePlan(c); return; }
    quiz = { concurso:c, queue:[...list].sort(() => Math.random() - .5).slice(0, 15), index:0, picked:null, hits:0 };
    render();
  }

  function quizHtml() {
    const q = quiz.queue[quiz.index], letters = ['A','B','C','D','E'];
    if (!q) return `<section class="gga9"><article class="gga9-card"><h4>${esc(quiz.concurso.orgao)} 2027 — treino concluído</h4>
      <p>Você acertou <b>${quiz.hits} de ${quiz.queue.length}</b>.</p>
      <button type="button" class="gga9-btn primary" id="pe27Back">Voltar ao PE 2027</button></article></section>`;
    return `<section class="gga9"><article class="gga9-question">
      <small>${esc(quiz.concurso.orgao)} 2027 • questão ${quiz.index + 1} de ${quiz.queue.length} • ${esc(q.subject)} • ${esc(q.banca)}${q.ano ? ' • ' + q.ano : ''}</small>
      <h4>${esc(q.question)}</h4>
      <div class="gga9-options">${q.options.map((o, i) => {
        let cls = ''; if (quiz.picked !== null) cls = i === q.answer ? ' right' : (i === quiz.picked ? ' wrong' : '');
        return `<button type="button" class="gga9-option${cls}" data-pe27-opt="${i}" ${quiz.picked !== null ? 'disabled' : ''}><b>${letters[i]}</b> ${esc(o)}</button>`;
      }).join('')}</div>
      ${quiz.picked !== null ? `<div class="gga9-explain"><b>${quiz.picked === q.answer ? '✅ Correto!' : '❌ Gabarito: ' + letters[q.answer] + '.'}</b><p>${esc(q.explanation)}</p></div>
      <button type="button" class="gga9-btn primary" id="pe27Next">${quiz.index + 1 >= quiz.queue.length ? 'Ver resultado' : 'Próxima questão'}</button>` : ''}
      <p><button type="button" class="gga9-btn" id="pe27Back">Voltar ao PE 2027</button></p>
    </article></section>`;
  }

  function bindQuiz() {
    document.querySelectorAll('[data-pe27-opt]').forEach(b => b.addEventListener('click', () => {
      quiz.picked = Number(b.dataset.pe27Opt);
      if (quiz.picked === quiz.queue[quiz.index].answer) quiz.hits++;
      window.GameGuessAcademyProgressV14?.record(quiz.queue[quiz.index], quiz.picked, 'pe2027');
      render();
    }));
    $('pe27Next')?.addEventListener('click', () => { quiz.index++; quiz.picked = null; render(); });
    $('pe27Back')?.addEventListener('click', () => { quiz = null; render(); });
  }

  function bind() {
    const byId = id => CONCURSOS.find(x => x.id === id);
    document.querySelectorAll('[data-pe27-plan]').forEach(b => b.addEventListener('click', () => makePlan(byId(b.dataset.pe27Plan))));
    document.querySelectorAll('[data-pe27-train]').forEach(b => b.addEventListener('click', () => train(byId(b.dataset.pe27Train))));
    document.querySelectorAll('[data-pe27-check]').forEach(b => b.addEventListener('click', () => {
      openChecklist = openChecklist === b.dataset.pe27Check ? '' : b.dataset.pe27Check; render();
    }));
    document.querySelectorAll('[data-pe27-item]').forEach(cb => cb.addEventListener('change', () => {
      const [id, materia] = cb.dataset.pe27Item.split('|');
      const all = checklist(); all[id] = all[id] || {}; all[id][materia] = cb.checked;
      localStorage.setItem(CHECK_KEY, JSON.stringify(all)); render();
    }));
  }

  function mount() {
    const nav = document.querySelector('#academyScreen #gga6Nav');
    if (!nav || document.querySelector('[data-pe27-tab]')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.pe27Tab = 'pe2027'; b.innerHTML = '<span>🦁</span>PE 2027';
    b.addEventListener('click', () => {
      document.querySelectorAll('#academyScreen .gga3-tabs button, [data-gga6-tab], [data-gga9-tab], [data-gga10-tab], [data-gga11-tab]').forEach(x => x.classList.toggle('active', x === b));
      quiz = null; render();
    });
    nav.appendChild(b);
  }
  new MutationObserver(mount).observe(document.documentElement, { childList:true, subtree:true });
  document.addEventListener('DOMContentLoaded', mount);
  window.GameGuessAcademyPE2027 = { CONCURSOS, render };
})();
