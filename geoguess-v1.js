/* GeoGuess — Game Guess
   Grátis: fotos livres do Wikimedia Commons (curadoria) + mapa OpenStreetMap/Leaflet.
   Leaflet só carrega ao abrir o jogo; nada pesado na home. */
(function () {
  'use strict';
  var LEAFLET_CSS = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css';
  var LEAFLET_JS = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js';
  var PLACES = [{"mode": "pe", "name": "Marco Zero, Recife", "lat": -8.0631, "lng": -34.8711, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Marco%20Zero%20-%20Recife%20Antigo%20-%20Recife%2C%20Pernambuco%2C%20Brasil.jpg"}, {"mode": "pe", "name": "Praia de Boa Viagem, Recife", "lat": -8.1195, "lng": -34.9046, "img": "https://upload.wikimedia.org/wikipedia/commons/f/f8/Recife_-_vista_a%C3%A9rea.jpg"}, {"mode": "pe", "name": "Porto de Galinhas, Ipojuca", "lat": -8.5064, "lng": -35.0026, "img": "https://upload.wikimedia.org/wikipedia/commons/7/79/Porto_de_Galinhas-001_%28cropped%29.jpg"}, {"mode": "pe", "name": "Baía do Sancho, Fernando de Noronha", "lat": -3.8547, "lng": -32.4444, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Praia_do_Sancho_Noronha.JPG/1280px-Praia_do_Sancho_Noronha.JPG"}, {"mode": "pe", "name": "Caruaru", "lat": -8.2839, "lng": -35.9761, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Caruaru_Skyline_-_Pernambuco%2C_Brazil%282%29.jpg/960px-Caruaru_Skyline_-_Pernambuco%2C_Brazil%282%29.jpg"}, {"mode": "pe", "name": "Orla de Petrolina", "lat": -9.3891, "lng": -40.5028, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Vista_a%C3%A9rea_lateral_de_Petrolina.jpg/1280px-Vista_a%C3%A9rea_lateral_de_Petrolina.webp"}, {"mode": "pe", "name": "Centro histórico de Igarassu", "lat": -7.8347, "lng": -34.9064, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Igarassu%2C_Pernambuco%2C_Brasil.jpg/960px-Igarassu%2C_Pernambuco%2C_Brasil.jpg"}, {"mode": "pe", "name": "Forte Orange, Itamaracá", "lat": -7.8097, "lng": -34.8386, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Forte_Orange_na_ilha_de_Itamarac%C3%A1_%28cropped%29.jpg/1280px-Forte_Orange_na_ilha_de_Itamarac%C3%A1_%28cropped%29.jpg"}, {"mode": "pe", "name": "Arcoverde", "lat": -8.4189, "lng": -37.0561, "img": "https://upload.wikimedia.org/wikipedia/commons/c/cd/Arcoverde-Pernambuco.jpg"}, {"mode": "pe", "name": "Praia do Paiva, Cabo de Santo Agostinho", "lat": -8.2636, "lng": -34.9486, "img": "https://upload.wikimedia.org/wikipedia/commons/0/01/Praia_do_Paiva_-_Pernambuco_06.jpg"}, {"mode": "br", "name": "Cristo Redentor, Rio de Janeiro", "lat": -22.9519, "lng": -43.2105, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Cristo_Redentor_-_Rio_de_Janeiro_-_20230321174546.jpg/960px-Cristo_Redentor_-_Rio_de_Janeiro_-_20230321174546.jpg"}, {"mode": "br", "name": "Avenida Paulista, São Paulo", "lat": -23.5614, "lng": -46.6559, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Paulista_Avenue_SP.jpg/960px-Paulista_Avenue_SP.jpg"}, {"mode": "br", "name": "Pelourinho, Salvador", "lat": -12.9714, "lng": -38.5088, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Largo_do_Pelourinho.jpg/960px-Largo_do_Pelourinho.jpg"}, {"mode": "br", "name": "Praça da Liberdade, Belo Horizonte", "lat": -19.9321, "lng": -43.9378, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Pra%C3%A7a_da_Liberdade%2C_Belo_Horizonte%2C_Minas_Gerais%2C_Brasil%2C_Brazil_2022.jpg/1280px-Pra%C3%A7a_da_Liberdade%2C_Belo_Horizonte%2C_Minas_Gerais%2C_Brasil%2C_Brazil_2022.jpg"}, {"mode": "br", "name": "Congresso Nacional, Brasília", "lat": -15.7997, "lng": -47.8645, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Congresso_do_Brasil.jpg/500px-Congresso_do_Brasil.jpg"}, {"mode": "br", "name": "Cataratas do Iguaçu, Foz do Iguaçu", "lat": -25.6953, "lng": -54.4367, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Cataratas_do_Igua%C3%A7u_-_Vista_de_cima_alt.jpg/1280px-Cataratas_do_Igua%C3%A7u_-_Vista_de_cima_alt.jpg"}, {"mode": "br", "name": "Praia de Copacabana, Rio de Janeiro", "lat": -22.9711, "lng": -43.1822, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Aerial_view_of_Copacabana_beach.jpg/960px-Aerial_view_of_Copacabana_beach.jpg"}, {"mode": "br", "name": "Centro histórico de Ouro Preto", "lat": -20.3856, "lng": -43.5035, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Igreja_de_Nossa_Senhora_do_Ros%C3%A1rio_%28Ouro_Preto%29_-_Ouro_Preto_-_20190817171822.jpg/960px-Igreja_de_Nossa_Senhora_do_Ros%C3%A1rio_%28Ouro_Preto%29_-_Ouro_Preto_-_20190817171822.jpg"}, {"mode": "br", "name": "Teatro Amazonas, Manaus", "lat": -3.1303, "lng": -60.0234, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Noite_no_Teatro_Amazonas.jpg/960px-Noite_no_Teatro_Amazonas.jpg.webp"}, {"mode": "br", "name": "Elevador Lacerda, Salvador", "lat": -12.9747, "lng": -38.5133, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Elevador_Lacerda_7610.jpg/960px-Elevador_Lacerda_7610.jpg"}, {"mode": "br", "name": "Praia do Forte, Mata de São João", "lat": -12.5797, "lng": -38.0069, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Praia_do_Forte_2016.jpg/960px-Praia_do_Forte_2016.jpg.webp"}, {"mode": "br", "name": "Lençóis Maranhenses, Barreirinhas", "lat": -2.5833, "lng": -43.1167, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Len%C3%A7%C3%B3is_Maranhenses_in_northeastern_Brazil.jpg/960px-Len%C3%A7%C3%B3is_Maranhenses_in_northeastern_Brazil.jpg"}, {"mode": "br", "name": "Jardim Botânico, Curitiba", "lat": -25.4428, "lng": -49.2389, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Estufa_principal_do_Jardim_Bot%C3%A2nico_de_Curitiba_02_%28cropped%29.jpg/960px-Estufa_principal_do_Jardim_Bot%C3%A2nico_de_Curitiba_02_%28cropped%29.jpg"}, {"mode": "br", "name": "Pão de Açúcar, Rio de Janeiro", "lat": -22.9492, "lng": -43.1545, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Bondinho_do_P%C3%A3o_de_A%C3%A7%C3%BAcar.jpg/960px-Bondinho_do_P%C3%A3o_de_A%C3%A7%C3%BAcar.jpg.webp"}, {"mode": "mundo", "name": "Torre Eiffel, Paris", "lat": 48.8584, "lng": 2.2945, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Eiffel_Tower_from_Champ-de-Mars%2C_7_August_2017.jpg/960px-Eiffel_Tower_from_Champ-de-Mars%2C_7_August_2017.jpg"}, {"mode": "mundo", "name": "Coliseu, Roma", "lat": 41.8902, "lng": 12.4922, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Colosseo_2020.jpg/960px-Colosseo_2020.jpg"}, {"mode": "mundo", "name": "Times Square, Nova York", "lat": 40.758, "lng": -73.9855, "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Times_Square%2C_NYC_%2812482671445%29.jpg/960px-Times_Square%2C_NYC_%2812482671445%29.jpg"}, {"mode": "mundo", "name": "Big Ben, Londres", "lat": 51.5007, "lng": -0.1246, "img": "https://upload.wikimedia.org/wikipedia/commons/8/8e/Big_Ben%2C_Londres%2C_Inglaterra%2C_2014-08-11%2C_DD_199.JPG"}, {"mode": "mundo", "name": "Ópera de Sydney", "lat": -33.8568, "lng": 151.2153, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Sydney_Opera_House%2C_botanic_gardens_1.jpg/960px-Sydney_Opera_House%2C_botanic_gardens_1.jpg"}, {"mode": "mundo", "name": "Monte Fuji, Japão", "lat": 35.3606, "lng": 138.7274, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Mount_Fuji_2013-11-13_%2810863193853%29.jpg/960px-Mount_Fuji_2013-11-13_%2810863193853%29.jpg"}, {"mode": "mundo", "name": "Machu Picchu, Peru", "lat": -13.1631, "lng": -72.545, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Peru_Machu_Picchu_Sunrise_2.jpg/960px-Peru_Machu_Picchu_Sunrise_2.jpg"}, {"mode": "mundo", "name": "Pirâmides de Gizé, Egito", "lat": 29.9792, "lng": 31.1342, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Pyramides_gizeh.JPG/1280px-Pyramides_gizeh.JPG"}, {"mode": "mundo", "name": "Sagrada Família, Barcelona", "lat": 41.4036, "lng": 2.1744, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/ES-BCN-sagr-fam-01.jpg/960px-ES-BCN-sagr-fam-01.jpg"}, {"mode": "mundo", "name": "Golden Gate, São Francisco", "lat": 37.8199, "lng": -122.4783, "img": "https://upload.wikimedia.org/wikipedia/commons/f/f8/GoldenGateBridge1.jpg"}, {"mode": "mundo", "name": "Praça Vermelha, Moscou", "lat": 55.7539, "lng": 37.6208, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/St._Basil_Cathedral.jpg/960px-St._Basil_Cathedral.jpg"}, {"mode": "mundo", "name": "Taj Mahal, Índia", "lat": 27.1751, "lng": 78.0421, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Taj_Mahal_%28105136313%29.jpeg/1280px-Taj_Mahal_%28105136313%29.jpeg"}, {"mode": "mundo", "name": "Muralha da China", "lat": 40.4319, "lng": 116.5704, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/The_Great_Wall_of_China_at_Jinshanling-edit.jpg/1280px-The_Great_Wall_of_China_at_Jinshanling-edit.jpg"}, {"mode": "mundo", "name": "Santorini, Grécia", "lat": 36.4618, "lng": 25.3753, "img": "https://upload.wikimedia.org/wikipedia/commons/e/ea/Blue_Domed_Church_-_Oia%2C_Santorini%2C_Greece_-_20_July_2008.jpg"}, {"mode": "mundo", "name": "Torre de Belém, Lisboa", "lat": 38.6916, "lng": -9.216, "img": "https://upload.wikimedia.org/wikipedia/commons/8/81/Belem_Tower%2C_Lisbon_%288038548360%29.jpg"}, {"mode": "pe", "name": "Ladeiras de Olinda", "lat": -8.0139, "lng": -34.845, "img": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Olinda-Se1.jpg"}, {"mode": "pe", "name": "Garanhuns", "lat": -8.8906, "lng": -36.4966, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Avenida_Rui_Barbosa%2C_Heli%C3%B3polis_-_Garanhuns_-_Pernambuco_-_Brasil%282%29.jpg/960px-Avenida_Rui_Barbosa%2C_Heli%C3%B3polis_-_Garanhuns_-_Pernambuco_-_Brasil%282%29.webp"}, {"mode": "pe", "name": "Praia de Piedade, Jaboatão", "lat": -8.175, "lng": -34.9186, "img": "https://upload.wikimedia.org/wikipedia/commons/6/6f/Jaboat%C3%A3o_6.JPG"}, {"mode": "br", "name": "Centro histórico de Paraty", "lat": -23.2195, "lng": -44.7148, "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Historical_Center_of_Paraty_Part2_087.jpg/1280px-Historical_Center_of_Paraty_Part2_087.jpg"}];
  var MODES = {
    pe:    { label: '🦁 Pernambuco', center: [-8.3, -37.8], zoom: 7, scale: 350 },
    br:    { label: '🇧🇷 Brasil', center: [-14.2, -51.9], zoom: 4, scale: 1800 },
    mundo: { label: '🌍 Mundo', center: [20, 0], zoom: 2, scale: 9000 }
  };
  var state = { built:false, leafletPromise:null, map:null, guessMarker:null, realMarker:null, line:null,
    mode:'pe', rounds:[], round:0, total:0, guess:null, locked:false };

  function $(id){ return document.getElementById(id); }
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
  function haversineKm(a,b,c,d){ var R=6371,rad=Math.PI/180,dLat=(c-a)*rad,dLng=(d-b)*rad;
    var h=Math.sin(dLat/2)*Math.sin(dLat/2)+Math.cos(a*rad)*Math.cos(c*rad)*Math.sin(dLng/2)*Math.sin(dLng/2);
    return 2*R*Math.asin(Math.sqrt(h)); }
  function scoreFor(km,mode){ var s=MODES[mode].scale; return Math.max(0,Math.round(5000*Math.exp(-km/s))); }
  function fmtKm(km){ return km<1 ? Math.round(km*1000)+' m' : km<100 ? km.toFixed(1).replace('.',',')+' km' : Math.round(km).toLocaleString('pt-BR')+' km'; }
  function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;} return a; }
  function best(mode){ try{ return +localStorage.getItem('ggGeoBest_'+mode)||0; }catch(e){ return 0; } }
  function saveBest(mode,v){ try{ if(v>best(mode)) localStorage.setItem('ggGeoBest_'+mode,String(v)); }catch(e){} }

  function loadLeaflet(){
    if (window.L) return Promise.resolve();
    if (state.leafletPromise) return state.leafletPromise;
    state.leafletPromise = new Promise(function(resolve,reject){
      var css=document.createElement('link'); css.rel='stylesheet'; css.href=LEAFLET_CSS; document.head.appendChild(css);
      var s=document.createElement('script'); s.src=LEAFLET_JS;
      s.onload=function(){ resolve(); };
      s.onerror=function(){ state.leafletPromise=null; reject(new Error('cdn')); };
      document.head.appendChild(s);
    });
    return state.leafletPromise;
  }

  function buildScreen(){
    if (state.built) return; state.built=true;
    var sec=document.createElement('section');
    sec.className='screen geo-screen'; sec.id='geoScreen'; sec.setAttribute('aria-label','GeoGuess');
    var counts={}; PLACES.forEach(function(p){ counts[p.mode]=(counts[p.mode]||0)+1; });
    sec.innerHTML =
      '<div class="geo-wrap">' +
      '<button class="back-link" id="geoBack" type="button">← Voltar</button>' +
      '<div class="geo-head"><p class="eyebrow">🌍 GEOGUESS</p>' +
      '<h2>Onde é esse lugar<span class="brand-dot">?</span></h2>' +
      '<p class="geo-sub">Veja a foto, marque seu palpite no mapa e chegue o mais perto que conseguir. 5 rodadas, até 5.000 pontos em cada uma. Grátis: fotos livres do Wikimedia Commons e mapa OpenStreetMap.</p></div>' +
      '<div id="geoLobby">' +
        '<div class="geo-modes">' +
          Object.keys(MODES).map(function(m){
            return '<article class="geo-card"><h3>'+MODES[m].label+'</h3><p>'+counts[m]+' lugares curados</p>' +
              '<p class="geo-best">Recorde: <b id="geoBest_'+m+'">'+best(m).toLocaleString('pt-BR')+'</b></p>' +
              '<button class="primary-btn" data-geo-mode="'+m+'" type="button">JOGAR</button></article>';
          }).join('') +
        '</div>' +
        '<p class="geo-note">🦁 O modo Pernambuco tem lugares verificados da Região Metropolitana, litoral, Agreste e Sertão — a cobertura de fotos livres no interior ainda é menor, então o catálogo cresce aos poucos.</p>' +
      '</div>' +
      '<div id="geoGame" class="hidden">' +
        '<div class="geo-bar"><span id="geoRoundLabel"></span><span id="geoTotalLabel"></span></div>' +
        '<div class="geo-photo-wrap"><img id="geoPhoto" alt="Foto do lugar para adivinhar"><div id="geoPhotoLoading" class="geo-photo-loading">Carregando foto…</div></div>' +
        '<p class="geo-hint">Toque no mapa para marcar seu palpite 👇</p>' +
        '<div id="geoMap" class="geo-map"></div>' +
        '<p id="geoStatus" class="geo-status" role="status"></p>' +
        '<div class="geo-actions"><button class="primary-btn" id="geoConfirm" type="button" disabled>CONFIRMAR PALPITE</button>' +
        '<button class="secondary-btn hidden" id="geoNext" type="button">PRÓXIMA RODADA →</button></div>' +
      '</div>' +
      '<div id="geoResult" class="hidden"></div>' +
      '</div>';
    document.querySelector('main').appendChild(sec);

    $('geoBack').addEventListener('click',function(){
      if (window.GameGuessCore && window.GameGuessCore.showScreen) window.GameGuessCore.showScreen('homeScreen');
      else document.querySelectorAll('.screen').forEach(function(el){ el.classList.toggle('active',el.id==='homeScreen'); });
    });
    sec.querySelectorAll('[data-geo-mode]').forEach(function(b){
      b.addEventListener('click',function(){ startGame(b.getAttribute('data-geo-mode')); });
    });
    $('geoConfirm').addEventListener('click',confirmGuess);
    $('geoNext').addEventListener('click',nextRound);
  }

  function ensureMap(){
    if (state.map) { setTimeout(function(){ state.map.invalidateSize(); },60); return; }
    state.map = L.map('geoMap',{worldCopyJump:true});
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
      maxZoom:18, attribution:'© OpenStreetMap'
    }).addTo(state.map);
    state.map.on('click',function(e){
      if (state.locked) return;
      state.guess={lat:e.latlng.lat,lng:e.latlng.lng};
      if (state.guessMarker) state.guessMarker.setLatLng(e.latlng);
      else state.guessMarker=L.marker(e.latlng).addTo(state.map);
      $('geoConfirm').disabled=false;
      $('geoStatus').textContent='Palpite marcado. Pode mover tocando em outro ponto ou confirmar.';
    });
  }
  function clearMarks(){
    ['guessMarker','realMarker','line'].forEach(function(k){
      if (state[k]) { state.map.removeLayer(state[k]); state[k]=null; }
    });
    state.guess=null;
  }

  function startGame(mode){
    state.mode=mode; state.round=0; state.total=0;
    state.rounds=shuffle(PLACES.filter(function(p){return p.mode===mode;})).slice(0,5);
    $('geoLobby').classList.add('hidden');
    $('geoResult').classList.add('hidden');
    $('geoGame').classList.remove('hidden');
    $('geoStatus').textContent='Carregando mapa…';
    loadLeaflet().then(function(){ ensureMap(); showRound(); })
      .catch(function(){ $('geoStatus').textContent='Não consegui carregar o mapa. Confira a internet e tente de novo.'; });
  }

  function showRound(){
    state.locked=false;
    var place=state.rounds[state.round];
    $('geoRoundLabel').textContent='Rodada '+(state.round+1)+' de 5 • '+MODES[state.mode].label;
    $('geoTotalLabel').textContent='Pontos: '+state.total.toLocaleString('pt-BR');
    $('geoConfirm').classList.remove('hidden'); $('geoConfirm').disabled=true;
    $('geoNext').classList.add('hidden');
    $('geoStatus').textContent='';
    var img=$('geoPhoto'), loading=$('geoPhotoLoading');
    loading.classList.remove('hidden'); img.style.opacity='0.25';
    img.onload=function(){ loading.classList.add('hidden'); img.style.opacity='1'; };
    img.onerror=function(){ loading.textContent='A foto não carregou 😕 Toque em PRÓXIMA RODADA para pular.'; $('geoNext').classList.remove('hidden'); state.locked=true; };
    img.src=place.img;
    clearMarks();
    state.map.setView(MODES[state.mode].center,MODES[state.mode].zoom);
    setTimeout(function(){ state.map.invalidateSize(); },60);
  }

  function confirmGuess(){
    if (!state.guess || state.locked) return;
    state.locked=true;
    var place=state.rounds[state.round];
    var km=haversineKm(state.guess.lat,state.guess.lng,place.lat,place.lng);
    var pts=scoreFor(km,state.mode);
    state.total+=pts;
    state.realMarker=L.marker([place.lat,place.lng]).addTo(state.map).bindPopup('📍 '+esc(place.name)).openPopup();
    state.line=L.polyline([[state.guess.lat,state.guess.lng],[place.lat,place.lng]],{color:'#22d3ee',weight:3,dashArray:'6 6'}).addTo(state.map);
    state.map.fitBounds(state.line.getBounds(),{padding:[30,30]});
    $('geoTotalLabel').textContent='Pontos: '+state.total.toLocaleString('pt-BR');
    $('geoStatus').innerHTML='Era <b>'+esc(place.name)+'</b> — você ficou a <b>'+fmtKm(km)+'</b> e fez <b>'+pts.toLocaleString('pt-BR')+' pontos</b> 🎯';
    $('geoConfirm').classList.add('hidden');
    var next=$('geoNext');
    next.textContent = state.round>=4 ? 'VER RESULTADO 🏁' : 'PRÓXIMA RODADA →';
    next.classList.remove('hidden');
  }

  function nextRound(){
    if (state.round>=4) return finish();
    state.round++; showRound();
  }

  function finish(){
    saveBest(state.mode,state.total);
    $('geoGame').classList.add('hidden');
    var res=$('geoResult');
    var msg = state.total>=20000 ? 'Você conhece o mapa como a palma da mão! 🧭'
      : state.total>=12000 ? 'Mandou bem demais! 🌟'
      : state.total>=6000 ? 'Bom caminho — mais uma partida e você voa. 💪'
      : 'Todo explorador começa assim. Bora de novo? 🗺️';
    res.innerHTML='<div class="geo-final"><div class="geo-final-icon">🏁</div>' +
      '<h3>'+state.total.toLocaleString('pt-BR')+' pontos</h3><p>'+msg+'</p>' +
      '<p class="geo-best">Recorde no modo '+MODES[state.mode].label+': <b>'+best(state.mode).toLocaleString('pt-BR')+'</b></p>' +
      '<div class="geo-actions"><button class="primary-btn" id="geoAgain" type="button">JOGAR DE NOVO</button>' +
      '<button class="secondary-btn" id="geoModes" type="button">OUTRO MODO</button></div></div>';
    res.classList.remove('hidden');
    var b=$('geoBest_'+state.mode); if (b) b.textContent=best(state.mode).toLocaleString('pt-BR');
    $('geoAgain').addEventListener('click',function(){ startGame(state.mode); });
    $('geoModes').addEventListener('click',function(){
      res.classList.add('hidden'); $('geoLobby').classList.remove('hidden');
    });
  }

  function open(){
    buildScreen();
    if (window.GameGuessCore && window.GameGuessCore.showScreen) window.GameGuessCore.showScreen('geoScreen');
    else document.querySelectorAll('.screen').forEach(function(el){ el.classList.toggle('active',el.id==='geoScreen'); });
  }
  function init(){
    var nav=$('geoNavButton'); if (nav) nav.addEventListener('click',open);
    var card=$('homeGeoButton'); if (card) card.addEventListener('click',open);
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
  window.GameGuessGeo={ open:open, _test:{haversineKm:haversineKm,scoreFor:scoreFor,places:PLACES} };
})();
