(() => {
  'use strict';

  const FAVORITES_KEY = 'ggV23Favorites';
  const RECENTS_KEY = 'ggV23Recents';
  const FILTERS = [
    ['all', 'Todos'], ['arcade', 'Arcade'], ['challenges', 'Desafios'],
    ['tables', 'Mesas'], ['favorites', 'Favoritos'], ['recent', 'Recentes']
  ];
  let activeFilter = 'all', searchText = '', refreshQueued = false;

  const normalize = value => String(value || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/\s+/g, ' ').trim();

  function readList(key) {
    try { const value = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(value) ? value : []; }
    catch { return []; }
  }
  function writeList(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }

  function cardTitle(card) {
    const title = card.querySelector('h1,h2,h3,h4,.mode-title,.arcade-mode-title');
    if (title && title.textContent.trim()) return title.textContent.trim();
    return (card.textContent || '').trim().split('\n').map(x => x.trim()).find(Boolean) || 'Jogo';
  }
  function cardKey(card) {
    if (card.dataset.ggv23Key) return card.dataset.ggv23Key;
    const title = normalize(cardTitle(card));
    card.dataset.ggv23Key = title.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70) || 'jogo';
    return card.dataset.ggv23Key;
  }
  function cardCategory(card) {
    const text = normalize(cardTitle(card) + ' ' + card.textContent);
    if (card.classList.contains('gg-tg-hub-card') || card.closest('.gg-table-game-screen') ||
        /blackjack|domino|truco|buraco|paciencia|mesa|cartas|pescaria/.test(text)) return 'tables';
    if (card.classList.contains('arcade-mode-card') ||
        /arcade|kof|neo geo|counter.?strike|emulador|jogo de luta/.test(text)) return 'arcade';
    return 'challenges';
  }
  function getCards() {
    const selectors = [
      '.home-feature-grid .feature-card', '#modeGrid .mode-card',
      '#ggNewHub .gg-new-card', '.gg-table-game-screen .gg-tg-hub-card',
      '#homeScreen .arcade-mode-card'
    ].join(',');
    return [...new Set(document.querySelectorAll(selectors))].filter(card => !card.matches('[data-ggv23-tool]'));
  }
  function isFavorite(key) { return readList(FAVORITES_KEY).includes(key); }

  function ensureCard(card) {
    if (!card || card.dataset.ggv23Ready === '1') return;
    card.dataset.ggv23Ready = '1';
    card.classList.add('ggv23-card');
    card.dataset.ggv23Category = cardCategory(card);
    const marker = document.createElement('span');
    marker.className = 'ggv23-favorite-marker';
    marker.setAttribute('aria-hidden', 'true');
    marker.textContent = '☆';
    card.appendChild(marker);
    const tag = document.createElement('span');
    tag.className = 'ggv23-category-tag';
    tag.textContent = card.dataset.ggv23Category === 'tables' ? 'MESA' :
      card.dataset.ggv23Category === 'arcade' ? 'ARCADE' : 'DESAFIO';
    tag.setAttribute('aria-hidden', 'true');
    card.appendChild(tag);
    card.setAttribute('aria-label', cardTitle(card) + '. Use Alt+F para favoritar.');
  }

  function syncFavoriteMarkers() {
    const favorites = new Set(readList(FAVORITES_KEY));
    getCards().forEach(card => {
      ensureCard(card);
      const active = favorites.has(cardKey(card));
      card.classList.toggle('ggv23-is-favorite', active);
      const marker = card.querySelector('.ggv23-favorite-marker');
      if (marker) marker.textContent = active ? '★' : '☆';
      card.setAttribute('aria-label', cardTitle(card) + '. ' +
        (active ? 'Favorito.' : 'Não favoritado.') + ' Use Alt+F para alternar favorito.');
    });
  }
  function toggleFavorite(card) {
    const key = cardKey(card);
    const favorites = readList(FAVORITES_KEY);
    writeList(FAVORITES_KEY, favorites.includes(key) ?
      favorites.filter(item => item !== key) : [key, ...favorites].slice(0, 120));
    syncFavoriteMarkers();
    applyFilters();
  }
  function recordRecent(card) {
    const key = cardKey(card);
    const recent = readList(RECENTS_KEY).filter(item => item !== key);
    recent.unshift(key);
    writeList(RECENTS_KEY, recent.slice(0, 40));
  }

  function ensureToolbar() {
    const home = document.getElementById('homeScreen');
    if (!home || document.getElementById('ggv23Catalog')) return;
    const toolbar = document.createElement('section');
    toolbar.id = 'ggv23Catalog';
    toolbar.className = 'ggv23-catalog';
    toolbar.setAttribute('aria-label', 'Buscar e filtrar jogos');
    const filterButtons = FILTERS.map(function(item, index) {
      return '<button type="button" class="ggv23-filter-chip' + (index === 0 ? ' active' : '') +
        '" data-ggv23-filter="' + item[0] + '" aria-pressed="' + (index === 0 ? 'true' : 'false') + '">' +
        item[1] + '</button>';
    }).join('');
    toolbar.innerHTML =
      '<div class="ggv23-catalog-head"><div><span class="ggv23-eyebrow">SUA BIBLIOTECA DE JOGOS</span>' +
      '<h2>Encontre sua próxima partida<span>.</span></h2>' +
      '<p>Pesquise, filtre e salve os jogos que você mais gosta.</p></div>' +
      '<span class="ggv23-count" id="ggv23Count" aria-live="polite">Carregando jogos…</span></div>' +
      '<label class="ggv23-search"><span aria-hidden="true">⌕</span>' +
      '<input id="ggv23Search" type="search" placeholder="Buscar por nome de jogo ou modalidade…" autocomplete="off"><kbd>/</kbd></label>' +
      '<div class="ggv23-filters" id="ggv23Filters" role="group" aria-label="Filtros">' + filterButtons + '</div>';
    const ranked = home.querySelector('#homeArcadeRankedSection');
    const feature = home.querySelector('.home-section');
    if (ranked) ranked.insertAdjacentElement('afterend', toolbar);
    else if (feature) feature.insertAdjacentElement('beforebegin', toolbar);
    else home.insertBefore(toolbar, home.firstChild);

    toolbar.querySelector('#ggv23Search').addEventListener('input', function(event) {
      searchText = normalize(event.target.value);
      applyFilters();
    });
    toolbar.querySelector('#ggv23Filters').addEventListener('click', function(event) {
      const button = event.target.closest('[data-ggv23-filter]');
      if (!button) return;
      activeFilter = button.dataset.ggv23Filter;
      toolbar.querySelectorAll('[data-ggv23-filter]').forEach(function(item) {
        const selected = item === button;
        item.classList.toggle('active', selected);
        item.setAttribute('aria-pressed', selected ? 'true' : 'false');
      });
      applyFilters();
    });
  }
  function matchesFilter(card) {
    const key = cardKey(card), category = card.dataset.ggv23Category || cardCategory(card);
    if (searchText && !normalize(cardTitle(card) + ' ' + card.textContent).includes(searchText)) return false;
    if (activeFilter === 'favorites') return isFavorite(key);
    if (activeFilter === 'recent') return readList(RECENTS_KEY).includes(key);
    if (activeFilter === 'arcade') return category === 'arcade';
    if (activeFilter === 'challenges') return category === 'challenges';
    if (activeFilter === 'tables') return category === 'tables';
    return true;
  }
  function applyFilters() {
    const cards = getCards();
    cards.forEach(ensureCard);
    let visible = 0;
    cards.forEach(function(card) {
      const show = matchesFilter(card);
      card.classList.toggle('ggv23-filtered-out', !show);
      if (show) visible++;
    });
    const count = document.getElementById('ggv23Count');
    if (count) count.textContent = visible + (visible === 1 ? ' jogo encontrado' : ' jogos encontrados');
    let empty = document.getElementById('ggv23Empty');
    if (!empty && cards.length) {
      empty = document.createElement('p');
      empty.id = 'ggv23Empty';
      empty.className = 'ggv23-empty';
      empty.textContent = 'Nenhum jogo encontrado com esse filtro. Tente outra busca.';
      document.getElementById('ggv23Catalog')?.insertAdjacentElement('afterend', empty);
    }
    if (empty) empty.hidden = visible > 0;
  }

  function handleCardClick(event) {
    const card = event.target.closest('.ggv23-card');
    if (!card || event.defaultPrevented) return;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left, y = event.clientY - rect.top;
    if (event.clientX > 0 && x >= rect.width - 54 && y <= 54) {
      event.preventDefault();
      event.stopImmediatePropagation();
      toggleFavorite(card);
      return;
    }
    recordRecent(card);
  }
  function handleShortcut(event) {
    if (event.altKey && !event.ctrlKey && !event.metaKey && event.key.toLowerCase() === 'f') {
      const card = document.activeElement?.closest?.('.ggv23-card');
      if (card) { event.preventDefault(); toggleFavorite(card); }
    }
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey) {
      if (/input|textarea|select/i.test(event.target?.tagName || '')) return;
      const search = document.getElementById('ggv23Search');
      if (search) { event.preventDefault(); search.focus(); }
    }
  }
  function refresh() {
    refreshQueued = false;
    ensureToolbar();
    getCards().forEach(ensureCard);
    syncFavoriteMarkers();
    applyFilters();
  }
  function queueRefresh() {
    if (refreshQueued) return;
    refreshQueued = true;
    requestAnimationFrame(refresh);
  }
  function init() {
    refresh();
    document.addEventListener('click', handleCardClick, true);
    document.addEventListener('keydown', handleShortcut, true);
    const home = document.getElementById('homeScreen');
    if (home && 'MutationObserver' in window) {
      const observer = new MutationObserver(queueRefresh);
      observer.observe(home, { childList: true, subtree: true });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();