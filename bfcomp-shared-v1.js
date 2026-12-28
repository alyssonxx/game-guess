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

  /* ---------------- Fase 3: modo Bomba 5x5 ---------------- */
  var BOMB_RULES = {plantar:4,desarmar:7,fusivel:35,compra:20,round:100,fimRound:6,
    dinheiroInicial:800,alvoPadrao:13,alvoCurto:5,raioExplosao:14};
  var SHIELDS = [
    {id:'escudo-leve',nome:'Escudo leve',preco:400,valor:25},
    {id:'escudo-pesado',nome:'Escudo pesado',preco:1000,valor:50}
  ];
  function lossBonus(sequenciaDerrotas){ // 1ª derrota 1900, 2ª 2400, 3ª+ 2900
    return ECONOMY.derrota[Math.min(Math.max(sequenciaDerrotas,1),3)-1];
  }
  function capMoney(v){ return Math.max(0, Math.min(ECONOMY.teto, Math.round(v))); }
  // Escudo absorve metade do dano até acabar (25 de escudo = +25 de vida efetiva).
  function shieldAbsorb(dano, escudo){
    var absorvido = Math.min(escudo||0, Math.ceil(dano/2));
    return {danoVida: dano-absorvido, escudoRestante: (escudo||0)-absorvido};
  }
  /* Mapa de bomba original "Porto de Blocos" (JSON).
     Coordenadas: x leste(+)/oeste(-), z sul(+)/norte(-), metros.
     Atacantes nascem ao sul (z=+24), defensores ao norte (z=-24).
     Locais A (oeste) e B (leste) no norte; meio disputável no centro;
     fundo norte aberto = rotação A<->B; base atacante = rotação pelo sul.
     boxes: {x,z} centro, {w,d} tamanho, h altura, mat material
     (madeira = penetrável leve; concreto/tijolo/metal param a bala). */
  function mirrorBoxes(list){ // espelha oeste->leste (mapa simétrico A/B)
    var out=list.slice();
    list.forEach(function(b){ out.push({x:-b.x,z:b.z,w:b.w,d:b.d,h:b.h,mat:b.mat}); });
    return out;
  }
  var portoBoxes = mirrorBoxes([
    // Separador oeste (meio x local A): vãos = conector norte e sul
    {x:-12,z:-22,w:1.2,d:12,h:3.4,mat:'tijolo'},
    {x:-12,z:0,w:1.2,d:16,h:3.4,mat:'tijolo'},
    {x:-12,z:22,w:1.2,d:12,h:3.4,mat:'tijolo'},
    // Frente do local A (entrada A principal entre x=-30 e x=-20)
    {x:-33,z:-10,w:6,d:1.2,h:3.4,mat:'concreto'},
    {x:-16,z:-10,w:8,d:1.2,h:3.4,mat:'concreto'},
    // Frente da base atacante (saídas: A principal, meio, B principal)
    {x:-33,z:14,w:6,d:1.2,h:3.4,mat:'tijolo'},
    {x:-13,z:14,w:18,d:1.2,h:3.4,mat:'tijolo'},
    // Frente da base defensora (vão do meio entre x=-4 e x=4)
    {x:-8,z:-20,w:8,d:1.2,h:3.4,mat:'concreto'},
    // Local A: prédio leste, pilha de caixas, muro baixo, pilar
    {x:-18,z:-22,w:6,d:5,h:3.4,mat:'tijolo'},
    {x:-28,z:-16,w:2.4,d:2.4,h:2.4,mat:'madeira'},
    {x:-24,z:-20.5,w:4,d:1,h:1.1,mat:'concreto'},
    {x:-22,z:-13,w:1.6,d:1.6,h:3.4,mat:'metal'},
    {x:-31.5,z:-22.5,w:1.2,d:1.2,h:1.2,mat:'madeira'},
    {x:-25,z:-8.6,w:2.4,d:1.2,h:1.2,mat:'madeira'}, // cobertura da entrada
    // A principal: prédio, caixas e muro baixo
    {x:-18,z:6,w:5,d:6,h:3.4,mat:'tijolo'},
    {x:-27,z:4,w:2.4,d:2.4,h:2.4,mat:'madeira'},
    {x:-23.5,z:10,w:1,d:4,h:1.1,mat:'concreto'},
    {x:-31,z:-4,w:1.2,d:5,h:1.1,mat:'concreto'},
    // Fundo norte (rotação): quebra de linha de visão
    {x:-8,z:-25.5,w:3,d:1.2,h:2.2,mat:'metal'},
    // Cobertura da base atacante
    {x:-8,z:20,w:3,d:1,h:1.1,mat:'concreto'}
  ]).concat([
    // Meio: dois prédios desencontrados + coberturas das portas
    {x:-6,z:-4,w:5,d:10,h:3.4,mat:'tijolo'},
    {x:6,z:6,w:5,d:10,h:3.4,mat:'tijolo'},
    {x:0,z:-16,w:4,d:3,h:2.6,mat:'metal'},
    {x:0,z:10.5,w:4,d:1.2,h:1.1,mat:'concreto'},
    {x:-2.5,z:3,w:1.2,d:1.2,h:1.2,mat:'madeira'},
    {x:2.5,z:-11,w:1.2,d:1.2,h:1.2,mat:'madeira'},
    {x:0,z:-24,w:3,d:1,h:1.1,mat:'concreto'} // cobertura base defensora
  ]);
  var MAPS = [{
    id:'porto-de-blocos', nome:'Porto de Blocos', bounds:[72,56], boxes:portoBoxes,
    sites:{
      A:{nome:'Local A',centro:[-27,-19],plantar:{x1:-33,x2:-21,z1:-25,z2:-13}},
      B:{nome:'Local B',centro:[27,-19],plantar:{x1:21,x2:33,z1:-25,z2:-13}}
    },
    spawns:{
      atk:[[-6,24,0],[-3,24,0],[0,24,0],[3,24,0],[6,24,0]],
      def:[[-6,-24,Math.PI],[-3,-24,Math.PI],[0,-24,Math.PI],[3,-24,Math.PI],[6,-24,Math.PI]]
    },
    areas:[
      {nome:'Local A',x:-27,z:-19},{nome:'Local B',x:27,z:-19},
      {nome:'A Principal',x:-26,z:2},{nome:'B Principal',x:26,z:2},
      {nome:'Meio',x:0,z:0},{nome:'Portas do Meio',x:0,z:-13},
      {nome:'Conector A',x:-12,z:-12},{nome:'Conector B',x:12,z:-12},
      {nome:'Base Atacante',x:0,z:22},{nome:'Base Defensora',x:0,z:-24},
      {nome:'Fundo A',x:-27,z:-26},{nome:'Fundo B',x:27,z:-26}
    ]
  }];
  /* Grade + BFS sobre as caixas do mapa (bots, servidor e medição de
     tempos usam exatamente o mesmo caminho). Célula de 0,5 m; caixa com
     h>0,9 bloqueia, expandida pelo raio do jogador (0,35 m). */
  var GRID_CELL = 0.5, PLAYER_R = 0.35;
  function buildGrid(map){
    var nx=Math.round(map.bounds[0]/GRID_CELL), nz=Math.round(map.bounds[1]/GRID_CELL);
    var blocked=new Uint8Array(nx*nz);
    map.boxes.forEach(function(b){
      if(b.h<=0.9) return;
      var x1=b.x-b.w/2-PLAYER_R, x2=b.x+b.w/2+PLAYER_R;
      var z1=b.z-b.d/2-PLAYER_R, z2=b.z+b.d/2+PLAYER_R;
      for(var iz=0;iz<nz;iz++)for(var ix=0;ix<nx;ix++){
        var cx=-map.bounds[0]/2+(ix+0.5)*GRID_CELL, cz=-map.bounds[1]/2+(iz+0.5)*GRID_CELL;
        if(cx>x1&&cx<x2&&cz>z1&&cz<z2) blocked[iz*nx+ix]=1;
      }
    });
    return {nx:nx,nz:nz,blocked:blocked,map:map};
  }
  function gridIndex(grid,x,z){
    var ix=Math.floor((x+grid.map.bounds[0]/2)/GRID_CELL);
    var iz=Math.floor((z+grid.map.bounds[1]/2)/GRID_CELL);
    ix=Math.max(0,Math.min(grid.nx-1,ix)); iz=Math.max(0,Math.min(grid.nz-1,iz));
    return [ix,iz];
  }
  function nearestFree(grid,ix,iz){
    if(!grid.blocked[iz*grid.nx+ix]) return [ix,iz];
    for(var r=1;r<12;r++)for(var dz=-r;dz<=r;dz++)for(var dx=-r;dx<=r;dx++){
      var x=ix+dx,z=iz+dz;
      if(x<0||z<0||x>=grid.nx||z>=grid.nz) continue;
      if(!grid.blocked[z*grid.nx+x]) return [x,z];
    }
    return [ix,iz];
  }
  function segmentClear(map,x1,z1,x2,z2){
    // Amostra o segmento contra caixas altas expandidas (suavização do BFS).
    var dist=Math.hypot(x2-x1,z2-z1), steps=Math.max(1,Math.ceil(dist/0.25));
    for(var i=1;i<steps;i++){
      var x=x1+(x2-x1)*i/steps, z=z1+(z2-z1)*i/steps;
      for(var j=0;j<map.boxes.length;j++){
        var b=map.boxes[j]; if(b.h<=0.9) continue;
        if(x>b.x-b.w/2-PLAYER_R&&x<b.x+b.w/2+PLAYER_R&&z>b.z-b.d/2-PLAYER_R&&z<b.z+b.d/2+PLAYER_R) return false;
      }
    }
    return true;
  }
  function findPath(map,grid,from,to){
    var s=nearestFree(grid,gridIndex(grid,from[0],from[1])[0],gridIndex(grid,from[0],from[1])[1]);
    var t=nearestFree(grid,gridIndex(grid,to[0],to[1])[0],gridIndex(grid,to[0],to[1])[1]);
    var nx=grid.nx, prev=new Int32Array(nx*grid.nz).fill(-2);
    var queue=[s[1]*nx+s[0]]; prev[queue[0]]=-1;
    var target=t[1]*nx+t[0], head=0;
    var dirs=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
    while(head<queue.length){
      var cur=queue[head++]; if(cur===target) break;
      var cx=cur%nx, cz=(cur/nx)|0;
      for(var d=0;d<8;d++){
        var x=cx+dirs[d][0], z=cz+dirs[d][1];
        if(x<0||z<0||x>=nx||z>=grid.nz) continue;
        var idx=z*nx+x;
        if(prev[idx]!==-2||grid.blocked[idx]) continue;
        if(d>=4&&(grid.blocked[cz*nx+x]||grid.blocked[z*nx+cx])) continue; // sem cortar quina
        prev[idx]=cur; queue.push(idx);
      }
    }
    if(prev[target]===-2) return null;
    var cells=[], cur2=target;
    while(cur2!==-1){ cells.push(cur2); cur2=prev[cur2]; }
    cells.reverse();
    var pts=cells.map(function(idx){
      return [-map.bounds[0]/2+(idx%nx+0.5)*GRID_CELL, -map.bounds[1]/2+(((idx/nx)|0)+0.5)*GRID_CELL];
    });
    pts[0]=[from[0],from[1]]; pts.push([to[0],to[1]]);
    // Suaviza: atalhos com linha livre (caminho que um jogador faria).
    var smooth=[pts[0]], i=0;
    while(i<pts.length-1){
      var j=pts.length-1;
      while(j>i+1&&!segmentClear(map,pts[i][0],pts[i][1],pts[j][0],pts[j][1])) j--;
      smooth.push(pts[j]); i=j;
    }
    return smooth;
  }
  function pathLength(pts){
    var len=0; for(var i=1;i<pts.length;i++) len+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
    return len;
  }
  function travelTime(map,grid,from,to,speed){
    var pts=findPath(map,grid,from,to);
    if(!pts) return null;
    var len=pathLength(pts);
    return {metros:len, segundos:len/(speed||MOVE.andar), pontos:pts};
  }
  root.BFCompShared = {WEAPONS:WEAPONS,AGENTS:AGENTS,ECONOMY:ECONOMY,MOVE:MOVE,spread:spread,damage:damage,BOMB_RULES:BOMB_RULES,SHIELDS:SHIELDS,MAPS:MAPS,lossBonus:lossBonus,capMoney:capMoney,shieldAbsorb:shieldAbsorb,buildGrid:buildGrid,findPath:findPath,pathLength:pathLength,travelTime:travelTime,segmentClear:segmentClear,version:'1.1.0-fase3'};
})(typeof window !== 'undefined' ? window : globalThis);
