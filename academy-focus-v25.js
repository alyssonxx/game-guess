/* Academia V25 — foco no estudo.
   Reorganiza somente a navegação já existente e adiciona uma ação primária.
   Guard por assinatura: o observer não escreve de novo quando nada mudou. */
(function () {
  'use strict';
  var GROUPS = [
    { id: 'estudar', label: 'Estudar', keys: ['gga21', 'gga6:today', 'gga11', 'gga13', 'gga6:learn', 'gga16'] },
    { id: 'treinar', label: 'Treinar', keys: ['gga9', 'gga6:practice', 'gga18', 'gga17'] },
    { id: 'acompanhar', label: 'Acompanhar', keys: ['gga14', 'gga22', 'gga23', 'gga20', 'gga6:progress'] },
    { id: 'mais', label: 'Mais', keys: ['pe27', 'gga10', 'gga19'] }
  ];
  var scheduled = false;
  var lastSignature = '';

  function keyOf(button) {
    var attrs = ['gga21','gga11','gga13','gga16','gga9','gga18','gga17','gga14','gga22','gga23','gga20','pe27','gga10','gga19'];
    for (var i = 0; i < attrs.length; i++) {
      var value = button.getAttribute('data-' + attrs[i] + '-tab');
      if (value !== null) return attrs[i];
    }
    var base = button.getAttribute('data-gga6-tab');
    return base ? 'gga6:' + base : 'outro:' + (button.textContent || '').trim();
  }
  function groupFor(key) {
    for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i].keys.indexOf(key) >= 0) return GROUPS[i].id;
    return 'mais';
  }
  function orderFor(key) {
    for (var i = 0; i < GROUPS.length; i++) {
      var pos = GROUPS[i].keys.indexOf(key);
      if (pos >= 0) return pos;
    }
    return 99;
  }
  function ensureFocus(nav) {
    if (document.querySelector('#academyScreen .gga25-focus')) return;
    var focus = document.createElement('section');
    focus.className = 'gga25-focus';
    focus.setAttribute('aria-label', 'O que estudar agora');
    focus.innerHTML = '<div><small>Comece por aqui</small><h2>O que estudar agora?</h2>' +
      '<p>Faça a sessão guiada do dia: revisão, aula e questões na ordem certa, sem precisar caçar aba por aba.</p></div>' +
      '<div class="gga25-focus-actions"><button type="button" class="gga25-primary" data-gga25-action="session">▶ Sessão do dia</button>' +
      '<button type="button" class="gga25-secondary" data-gga25-action="study">📅 Plano de estudos</button></div>';
    nav.parentElement.insertBefore(focus, nav);
  }
  function organize() {
    scheduled = false;
    var nav = document.querySelector('#academyScreen #gga6Nav');
    if (!nav) return;
    ensureFocus(nav);
    var buttons = Array.prototype.slice.call(nav.querySelectorAll('button'));
    var signature = buttons.map(function (b) {
      var group = b.closest('.gga25-group');
      return keyOf(b) + '@' + (group ? group.getAttribute('data-gga25-group') : 'solto');
    }).join('|');
    if (signature === lastSignature && nav.querySelector('.gga25-group')) return;

    var containers = {};
    GROUPS.forEach(function (group) {
      var section = nav.querySelector('[data-gga25-group="' + group.id + '"]');
      if (!section) {
        section = document.createElement('section');
        section.className = 'gga25-group';
        section.setAttribute('data-gga25-group', group.id);
        section.innerHTML = '<h3>' + group.label + '</h3><div class="gga25-group-buttons"></div>';
      }
      nav.appendChild(section);
      containers[group.id] = section.querySelector('.gga25-group-buttons');
    });
    buttons.sort(function (a, b) { return orderFor(keyOf(a)) - orderFor(keyOf(b)); })
      .forEach(function (button) { containers[groupFor(keyOf(button))].appendChild(button); });
    lastSignature = Array.prototype.slice.call(nav.querySelectorAll('button')).map(function (b) {
      return keyOf(b) + '@' + b.closest('.gga25-group').getAttribute('data-gga25-group');
    }).join('|');
  }
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(organize);
  }
  document.addEventListener('click', function (event) {
    var action = event.target.closest && event.target.closest('[data-gga25-action]');
    if (!action) return;
    var selector = action.getAttribute('data-gga25-action') === 'session'
      ? '[data-gga21-tab]' : '[data-gga11-tab]';
    var target = document.querySelector('#academyScreen ' + selector) ||
      document.querySelector('#academyScreen [data-gga6-tab="today"]');
    if (target) target.click();
  });
  if (typeof MutationObserver !== 'undefined' && document.documentElement) {
    new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  }
  document.addEventListener('DOMContentLoaded', schedule);
  schedule();
  window.GameGuessAcademyFocusV25 = { organize: organize, groups: GROUPS.map(function (g) { return g.id; }) };
})();
