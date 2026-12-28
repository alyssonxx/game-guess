/* BlocoFogo Competitivo — módulo compartilhado (cliente e futuro servidor).
   Tabelas e regras puras: sem DOM, sem renderização. Fase 1 (28/12/2026). */
(function (root) {
  'use strict';
  // Padrão de recuo fixo e aprendível: vetores [horizontal, vertical] por tiro.
  function recoilPattern(seed, len, up, side) {
    var out = [], x = 0, s = seed;
    for (var i = 0; i < len; i++) {
      s = (s * 1103515245 + 12345) % 2147483648;
      var r = (s / 2147483648) - 0.5;
      x += r * side; x *= 0.82;
      out.push([+x.toFixed(4), +(up * (0.7 + 0.6 * Math.min(1, i / 6))).toFixed(4)]);
    }
    return out;
  }
  var WEAPONS = [
    {id:'faca',nome:'Faca de Bloco',tipo:'faca',preco:0,dano:55,cadencia:1.6,pente:0,reserva:0,recarga:0,zoom:1,velocidade:1.08,penetracao:0},
    {id:'classica',nome:'Clássica',tipo:'pistola',preco:0,dano:26,cadencia:6.5,pente:12,reserva:48,recarga:1.5,zoom:1.15,velocidade:1.0,penetracao:0.35},
    {id:'vespa',nome:'Vespa',tipo:'pistola',preco:400,dano:22,cadencia:10,pente:15,reserva:60,recarga:1.7,zoom:1.15,velocidade:1.0,penetracao:0.3},
    {id:'trovao',nome:'Trovão',tipo:'pistola',preco:700,dano:55,cadencia:2.2,pente:6,reserva:30,recarga:2.4,zoom:1.2,velocidade:0.99,penetracao:0.55},
    {id:'zumbido',nome:'Zumbido',tipo:'smg',preco:1100,dano:19,cadencia:13,pente:30,reserva:90,recarga:2.0,zoom:1.15,velocidade:0.98,penetracao:0.35},
    {id:'vespeiro',nome:'Vespeiro',tipo:'smg',preco:1600,dano:22,cadencia:11,pente:32,reserva:96,recarga:2.2,zoom:1.15,velocidade:0.97,penetracao:0.4},
    {id:'trincheira',nome:'Trincheira',tipo:'escopeta',preco:1200,dano:11,projeteis:8,cadencia:1.1,pente:6,reserva:30,recarga:2.6,zoom:1.1,velocidade:0.97,penetracao:0.25},
    {id:'padrao',nome:'Padrão',tipo:'fuzil',preco:2100,dano:32,cadencia:9,pente:25,reserva:75,recarga:2.3,zoom:1.25,velocidade:0.96,penetracao:0.6},
    {id:'martelo',nome:'Martelo',tipo:'fuzil',preco:2900,dano:40,cadencia:9.5,pente:30,reserva:90,recarga:2.5,zoom:1.25,velocidade:0.95,penetracao:0.7},
    {id:'rajada',nome:'Rajada',tipo:'fuzil',preco:2500,dano:34,cadencia:9,rajada:3,pente:24,reserva:72,recarga:2.4,zoom:1.3,velocidade:0.96,penetracao:0.6},
    {id:'olho',nome:'Olho',tipo:'sniper',preco:2200,dano:95,cadencia:0.9,pente:5,reserva:25,recarga:3.0,zoom:2.5,velocidade:0.94,penetracao:0.85},
    {id:'sentenca',nome:'Sentença',tipo:'sniper',preco:4700,dano:150,cadencia:0.55,pente:5,reserva:25,recarga:3.6,zoom:4,velocidade:0.92,penetracao:0.95},
    {id:'muralha-fogo',nome:'Muralha de Fogo',tipo:'metralhadora',preco:3200,dano:30,cadencia:10,pente:75,reserva:150,recarga:4.5,zoom:1.2,velocidade:0.9,penetracao:0.9}
  ];
  WEAPONS.forEach(function (w, i) {
    var up = {faca:0,pistola:0.006,smg:0.005,escopeta:0.02,fuzil:0.008,sniper:0.03,metralhadora:0.009}[w.tipo];
    w.recoil = recoilPattern(1234 + i * 777, 30, up, up * 0.9);
    w.spreadBase = w.tipo === 'escopeta' ? 0.035 : w.tipo === 'sniper' ? 0.012 : 0.0015;
  });
  var AGENTS = [
    {id:'brisa',nome:'Brisa',funcao:'Duelista',cor:'#43d9c0',compradas:['Investida','Salto alto'],assinatura:'Vendaval curto',suprema:'Vendaval total'},
    {id:'faisca',nome:'Faísca',funcao:'Duelista',cor:'#ffb347',compradas:['Granada de fogo','Salto explosivo'],assinatura:'Clarão de bolso',suprema:'Bombardeio'},
    {id:'muralha',nome:'Muralha',funcao:'Controlador',cor:'#9b7bff',compradas:['Barreira','Zona lenta'],assinatura:'Fumaça',suprema:'Fortaleza'},
    {id:'nevoa',nome:'Névoa',funcao:'Controlador',cor:'#7fb2d9',compradas:['Cortina','Armadilha de névoa'],assinatura:'Fumaça',suprema:'Maré baixa'},
    {id:'farol',nome:'Farol',funcao:'Iniciador',cor:'#ffd24d',compradas:['Clarão','Mina sônica'],assinatura:'Sonar',suprema:'Varredura'},
    {id:'eco',nome:'Eco',funcao:'Iniciador',cor:'#8be07a',compradas:['Pulso de eco','Dardo rastreador'],assinatura:'Sonar',suprema:'Onda total'},
    {id:'brasa',nome:'Brasa',funcao:'Sentinela',cor:'#ff6a4d',compradas:['Torre de brasas','Armadilha'],assinatura:'Fio de alarme',suprema:'Chuva de brasas'},
    {id:'vigia',nome:'Vigia',funcao:'Sentinela',cor:'#d9d9d9',compradas:['Muro de aço','Câmera sentinela'],assinatura:'Torre vigia',suprema:'Bastião'}
  ];
  var ECONOMY = {vitoria:3000,derrota:[1900,2400,2900],eliminacao:200,assistencia:100,plantar:300,plantarPerderEquipe:800,desarmar:300,teto:9000,escudoLeve:400,escudoPesado:1000};
  var MOVE = {andar:4.6,devagar:2.3,agachado:2.0,pulo:5.2,gravidade:14,alturaOlho:1.62,alturaAgachado:1.15};
  // Espalhamento (rad): precisão total parado/devagar; correr/pular espalha.
  function spread(weapon, speed, airborne, crouched, ads) {
    var s = weapon.spreadBase;
    if (speed > MOVE.devagar + 0.15) s += (speed - MOVE.devagar) * 0.012;
    if (airborne) s += 0.045;
    if (crouched) s *= 0.7;
    if (ads) s *= 0.45;
    return s;
  }
  // Dano por região e distância; penetração multiplica pelo fator do material.
  function damage(weapon, region, distance, penetrationFactor) {
    var d = weapon.dano * (region === 'cabeca' ? (weapon.tipo === 'sniper' ? 2 : 3.5) : region === 'perna' ? 0.75 : 1);
    var fall = weapon.tipo === 'escopeta' ? Math.max(0.15, 1 - distance / 22)
      : weapon.tipo === 'sniper' ? 1 : Math.max(0.55, 1 - Math.max(0, distance - 18) / 90);
    return Math.round(d * fall * (penetrationFactor == null ? 1 : penetrationFactor));
  }
  root.BFCompShared = {WEAPONS:WEAPONS,AGENTS:AGENTS,ECONOMY:ECONOMY,MOVE:MOVE,spread:spread,damage:damage,version:'1.0.0-fase1'};
})(typeof window !== 'undefined' ? window : globalThis);
