(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const CORE = () => window.GameGuessCore;
  const FB = () => window.GameGuessFirebase;
  const PLATFORM_IDS = [7,8,9,48,167,11,12,49,169,6,18,19,4,21,5,41,130];
  const FALLBACK_GAMES = [
    {name:'Super Mario World',platforms:['Super Nintendo Entertainment System'],genres:['Platform'],year:1990,developer:'Nintendo',emoji:'🍄'},
    {name:'The Legend of Zelda: Ocarina of Time',platforms:['Nintendo 64'],genres:['Adventure','RPG'],year:1998,developer:'Nintendo',emoji:'🗡️'},
    {name:'Grand Theft Auto: San Andreas',platforms:['PlayStation 2'],genres:['Action','Adventure'],year:2004,developer:'Rockstar North',emoji:'🚗'},
    {name:'God of War',platforms:['PlayStation 2'],genres:['Action','Hack and slash'],year:2005,developer:'Santa Monica Studio',emoji:'⚔️'},
    {name:'Minecraft',platforms:['PC','Multiple platforms'],genres:['Sandbox'],year:2011,developer:'Mojang',emoji:'⛏️'},
    {name:'Resident Evil 4',platforms:['GameCube','PlayStation 2'],genres:['Horror','Survival'],year:2005,developer:'Capcom',emoji:'🧟'},
    {name:'Sonic the Hedgehog 2',platforms:['Mega Drive'],genres:['Platform'],year:1992,developer:'Sonic Team',emoji:'🦔'},
    {name:'Pokémon FireRed',platforms:['Game Boy Advance'],genres:['RPG'],year:2004,developer:'Game Freak',emoji:'🔥'},
    {name:'Street Fighter II',platforms:['Arcade','Super Nintendo'],genres:['Fighting'],year:1991,developer:'Capcom',emoji:'🥊'},
    {name:'The Witcher 3: Wild Hunt',platforms:['PC','PlayStation 4'],genres:['RPG','Adventure'],year:2015,developer:'CD Projekt Red',emoji:'🐺'},
    {name:'Red Dead Redemption 2',platforms:['PlayStation 4','Xbox One'],genres:['Action','Adventure'],year:2018,developer:'Rockstar Studios',emoji:'🤠'},
    {name:'Need for Speed: Most Wanted',platforms:['PlayStation 2'],genres:['Racing'],year:2005,developer:'EA Black Box',emoji:'🏎️'},
    {name:'Metal Gear Solid 3: Snake Eater',platforms:['PlayStation 2'],genres:['Stealth','Action'],year:2004,developer:'Konami',emoji:'🐍'},
    {name:'God of War Ragnarök',platforms:['PlayStation 5'],genres:['Action','Adventure'],year:2022,developer:'Santa Monica Studio',emoji:'❄️'},
    {name:'The Last of Us',platforms:['PlayStation 3'],genres:['Action','Adventure'],year:2013,developer:'Naughty Dog',emoji:'🍄'},
    {name:'Tekken 3',platforms:['PlayStation'],genres:['Fighting'],year:1997,developer:'Namco',emoji:'👊'},
    {name:'Donkey Kong Country',platforms:['Super Nintendo'],genres:['Platform'],year:1994,developer:'Rare',emoji:'🦍'},
    {name:'Counter-Strike',platforms:['PC'],genres:['FPS','Shooter'],year:2000,developer:'Valve',emoji:'🎯'},
    {name:'Final Fantasy VII',platforms:['PlayStation'],genres:['RPG'],year:1997,developer:'Square',emoji:'✨'},
    {name:'Hollow Knight',platforms:['PC','Nintendo Switch'],genres:['Metroidvania'],year:2017,developer:'Team Cherry',emoji:'🪲'}
  ];
  const DAILY_BANK = [
    {name:'The Legend of Zelda: Ocarina of Time',hints:['A aventura acontece em Hyrule.','O protagonista é um herói de roupa verde.','A ocarina é essencial para a jornada.'],emoji:'🗡️'},
    {name:'Grand Theft Auto: San Andreas',hints:['A história se passa em um estado fictício inspirado na Califórnia.','O protagonista retorna ao seu bairro após anos fora.','O personagem principal é Carl Johnson.'],emoji:'🚗'},
    {name:'Minecraft',hints:['O mundo é formado por blocos.','É possível construir, explorar e sobreviver.','Criado originalmente por Markus Persson.'],emoji:'⛏️'},
    {name:'Resident Evil 4',hints:['A missão envolve resgatar a filha do presidente.','O protagonista é um agente especial.','Leon S. Kennedy é o personagem principal.'],emoji:'🧟'},
    {name:'Sonic the Hedgehog 2',hints:['O protagonista é conhecido pela velocidade.','Um amigo de duas caudas o acompanha.','Tails aparece pela primeira vez nesta sequência.'],emoji:'🦔'},
    {name:'God of War',hints:['A mitologia grega inspira a primeira fase da franquia.','O protagonista é um guerreiro espartano.','As Lâminas do Caos são suas armas icônicas.'],emoji:'⚔️'},
    {name:'The Witcher 3: Wild Hunt',hints:['É um RPG de mundo aberto.','O protagonista é um caçador de monstros.','Geralt de Rívia é o personagem principal.'],emoji:'🐺'},
    {name:'Portal',hints:['O jogador resolve salas de teste usando portais.','Uma inteligência artificial acompanha os experimentos.','A personagem principal é Chell e a IA é GLaDOS.'],emoji:'🌀'},
    {name:'Tetris',hints:['Peças geométricas caem do alto da tela.','Linhas completas desaparecem para liberar espaço.','O objetivo é encaixar tetraminós sem deixar a pilha chegar ao topo.'],emoji:'🧩'},
    {name:'Pac-Man',hints:['O personagem percorre um labirinto.','É preciso fugir de fantasmas e coletar pontos.','O herói amarelo ficou conhecido como Pac-Man.'],emoji:'🟡'},
    {name:'Super Mario Bros.',hints:['A aventura acontece no Reino dos Cogumelos.','O herói precisa avançar por fases e enfrentar Bowser.','Mario tenta salvar a Princesa Peach.'],emoji:'🍄'},
    {name:'The Elder Scrolls V: Skyrim',hints:['É um RPG de fantasia em mundo aberto.','O jogador enfrenta dragões em uma região gelada.','O protagonista é conhecido como Dragonborn.'],emoji:'🐉'},
    {name:'Among Us',hints:['A tripulação precisa concluir tarefas em uma nave.','Um ou mais impostores tentam sabotar o grupo.','Os jogadores convocam reuniões para votar em suspeitos.'],emoji:'🚀'},
    {name:'Fortnite',hints:['É conhecido pelo modo Battle Royale.','Os jogadores coletam itens enquanto a área segura diminui.','A construção de estruturas é uma mecânica marcante do jogo original.'],emoji:'🪂'},
    {name:'The Sims 4',hints:['É um jogo de simulação de vida.','O jogador cria personagens, casas e histórias.','A franquia é conhecida por controlar a rotina de Sims.'],emoji:'🏡'},
    {name:'Crash Bandicoot',hints:['O protagonista é um marsupial laranja.','Frutas Wumpa aparecem durante as fases.','O rival clássico do herói é o Dr. Neo Cortex.'],emoji:'🦊'},
    {name:'Celeste',hints:['É um jogo de plataforma com desafios precisos.','A protagonista tenta escalar uma montanha.','A personagem principal se chama Madeline.'],emoji:'🏔️'},
    {name:'Terraria',hints:['É uma aventura sandbox em duas dimensões.','O jogador minera, constrói e enfrenta chefes.','A exploração acontece em um mundo gerado por blocos.'],emoji:'⛏️'},
    {name:'League of Legends',hints:['É um jogo competitivo do gênero MOBA.','Duas equipes disputam rotas e objetivos no mapa.','O mapa clássico é Summoner’s Rift.'],emoji:'⚔️'},
    {name:'Grand Theft Auto V',hints:['A história se passa em Los Santos.','Três protagonistas dividem a campanha.','Michael, Franklin e Trevor são os personagens centrais.'],emoji:'🚘'},
    {name:'Resident Evil 2',hints:['A história se passa durante um surto em Raccoon City.','Duas campanhas acompanham personagens diferentes.','Leon S. Kennedy e Claire Redfield são protagonistas.'],emoji:'🧟'},
    {name:'Final Fantasy VII',hints:['A aventura começa na cidade de Midgar.','Um grupo tenta impedir os planos da Shinra.','Cloud Strife é o protagonista e Sephiroth é seu grande adversário.'],emoji:'✨'},
    {name:'Counter-Strike',hints:['Duas equipes disputam objetivos em rodadas.','Terroristas e contraterroristas têm funções opostas.','Desarmar ou plantar a bomba é um dos objetivos clássicos.'],emoji:'🎯'},
    {name:'Pokémon FireRed',hints:['A aventura acontece na região de Kanto.','O jogador escolhe um entre três Pokémon iniciais.','A equipe vilã da história é a Equipe Rocket.'],emoji:'🔥'},
    {name:'Donkey Kong Country',hints:['É um jogo de plataforma lançado para Super Nintendo.','O protagonista é um gorila que atravessa fases com seu parceiro.','Donkey Kong e Diddy Kong estrelam a aventura.'],emoji:'🦍'},
    {name:'Street Fighter II',hints:['É um clássico jogo de luta um contra um.','Ryu, Ken, Chun-Li e Guile estão entre os lutadores.','O jogo popularizou a série Street Fighter nos fliperamas.'],emoji:'🥊'}
  ];
  const TERMO_CORE = window.GameGuessTermoCore;
  const WORDS = (TERMO_CORE?.SOLUTIONS || []).map(word => String(word).toUpperCase());
  const TERMO_KEY_ROWS = ['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'];
  const DRAW_WORDS = ['controle','videogame','dragão','espada','fantasma','cogumelo','corrida','robô','nave','zumbi','portal','tesouro','monstro','castelo'];
  let screenReady=false, games=[], gameRound=0, gameScore=0, gameCorrect=0, gameMode='normal', currentGame=null, gameHints=0, gameAttempts=0, gameNoHints=true, roomCode='', roomUnsub=null, roomData=null, roomSecret='', roomRole='', roomStrokes=[], activeCanvas=null, canvasCtx=null, drawing=false, drawColor='#172033', drawSize=5, dailyDone=false, drawHistory=[], drawMode='pen', termoWord='', termoRows=[], termoFinished=false, termoKeyStates={}, finishingRound=false, partyActiveStroke=null, partyClock=null;

  const normalise = value => String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().replace(/\s+/g,' ');
  const escapeHTML = value => String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const toast = (a,b,t='') => CORE()?.toast?.(a,b,t);
  const showScreen = id => CORE()?.showScreen?.(id);

  function ensureScreens(){
    if(screenReady)return;screenReady=true;
    const home=$('homeScreen');if(!home)return;
    const hub=document.createElement('section');hub.className='gg-new-hub';hub.id='ggNewHub';hub.innerHTML=`
      <section class="gg-daily"><div><span class="gg-daily-kicker">⚡ DESAFIO GLOBAL DO DIA</span><h2>Todo mundo recebe o mesmo desafio.</h2><p>Uma pergunta diária igual para todos. Faça sua pontuação e compare com os amigos.</p><div class="gg-new-actions"><button class="primary-btn" id="ggDailyStart">JOGAR DESAFIO DE HOJE</button><button class="secondary-btn" id="ggShareDaily">COMPARTILHAR RESULTADO</button><button class="secondary-btn" id="ggOpenParty">PARTY ROOM</button><button class="secondary-btn" id="ggOpenTourney">TORNEIOS</button></div></div><aside class="gg-daily-side"><span class="gg-tag">DESAFIO ${new Date().toLocaleDateString('pt-BR')}</span><b>🏆 Seu recorde e progresso</b><strong id="ggDailyBest">0 pontos</strong><span id="ggGlobalLevel">NÍVEL 1 • 0/250 XP</span><div style="height:7px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden"><i id="ggGlobalProgress" style="display:block;width:0;height:100%;background:#6ff0b5"></i></div><small>XP acumulado em todos os novos desafios. O recorde diário é salvo no perfil.</small></aside></section>
      <div class="gg-new-grid">
        <article class="gg-new-card" style="--accent:rgba(73,229,174,.22)"><span class="gg-new-icon">🕹️</span><h3>Adivinhe o Jogo</h3><p>Descubra o videogame pela capa, plataforma, ano e pistas progressivas.</p><button class="primary-btn" id="ggOpenGuess">JOGAR AGORA</button></article>
        <article class="gg-new-card" style="--accent:rgba(255,187,80,.2)"><span class="gg-new-icon">🎨</span><h3>Desenho Relâmpago</h3><p>Desenhe uma palavra sem escrever. Seus amigos precisam acertar antes do tempo.</p><button class="primary-btn" id="ggOpenDraw">ABRIR DESENHO</button></article>
        <article class="gg-new-card" style="--accent:rgba(121,143,255,.2)"><span class="gg-new-icon">🔤</span><h3>Termo X1</h3><p>Descubra a palavra de cinco letras em até seis tentativas. Faça seu recorde.</p><button class="primary-btn" id="ggOpenTermo">JOGAR TERMO X1</button></article>
      </div>`;
    const ranked=home.querySelector('#homeArcadeRankedSection');
    if(ranked)ranked.insertAdjacentElement('afterend',hub);else home.insertBefore(hub,home.children[1]||null);
    const modeGrid=$('modeGrid');
    const gameScreen=document.createElement('section');gameScreen.className='screen gg-game-screen';gameScreen.id='ggGuessScreen';gameScreen.innerHTML=`
      <div class="gg-screen-head"><button class="back-link" type="button" data-gg-home>← Início</button><div><span class="gg-tag">NOVO MODO • IGDB</span><h2>🕹️ Adivinhe o Jogo</h2><p>Descubra o título usando o menor número de pistas.</p></div></div>
      <div class="gg-game-panel" id="ggGuessPanel"><div class="gg-game-top"><span class="gg-game-chip" id="ggRoundLabel">Rodada 1/10</span><span class="gg-game-chip" id="ggScoreLabel">⭐ 0 pontos</span><span class="gg-game-chip" id="ggAttemptsLabel">Tentativa 1</span></div><div class="gg-cover-stage" id="ggCoverStage"><span class="gg-cover-placeholder">🎮</span></div><div class="gg-hints" id="ggHints"></div><div class="gg-answer-row"><input id="ggAnswer" type="text" maxlength="90" autocomplete="off" placeholder="Qual é o nome do jogo?"><button class="primary-btn" id="ggSubmit">RESPONDER</button><button class="secondary-btn" id="ggReveal">REVELAR PISTA</button></div><div class="gg-feedback" id="ggFeedback">Digite sua resposta e tente descobrir!</div><div class="gg-game-controls"><button class="secondary-btn" id="ggSkip">PULAR</button><button class="secondary-btn" data-gg-home>SAIR</button></div></div>`;
    const termoScreen=document.createElement('section');termoScreen.className='screen gg-game-screen';termoScreen.id='ggTermoScreen';termoScreen.innerHTML=`
      <div class="gg-screen-head"><button class="back-link" type="button" data-gg-home>← Início</button><div><span class="gg-tag">PALAVRA DE 5 LETRAS</span><h2>🔤 Termo X1</h2><p>Encontre a palavra em seis tentativas. Verde está no lugar certo; amarelo está em outra posição.</p></div></div>
      <div class="gg-game-panel"><div class="gg-game-top"><span class="gg-game-chip" id="ggTermoStatus">6 tentativas</span><span class="gg-game-chip" id="ggTermoStats">Melhor: 0 vitórias</span></div><div class="gg-thermo-board" id="ggTermoBoard"></div><div class="gg-answer-row"><input id="ggTermoInput" maxlength="5" autocomplete="off" placeholder="DIGITE 5 LETRAS" autocapitalize="characters" aria-label="Digite uma palavra de cinco letras"><button class="primary-btn" id="ggTermoSubmit">ENVIAR</button></div><div class="gg-thermo-keys" id="ggTermoKeys" aria-label="Teclado virtual do Termo"></div><div class="gg-feedback" id="ggTermoFeedback" role="status">Boa sorte!</div><div class="gg-game-controls"><button class="secondary-btn" id="ggTermoNew">NOVA PALAVRA</button><button class="secondary-btn" data-gg-home>SAIR</button></div></div>`;
    const drawScreen=document.createElement('section');drawScreen.className='screen gg-game-screen';drawScreen.id='ggDrawScreen';drawScreen.innerHTML=`
      <div class="gg-screen-head"><button class="back-link" type="button" data-gg-home>← Início</button><div><span class="gg-tag">PARTY GAME</span><h2>🎨 Desenho Relâmpago</h2><p>Desenhe a palavra secreta e tente fazer os amigos descobrirem.</p></div></div>
      <div class="gg-game-panel"><div class="gg-game-top"><span class="gg-game-chip" id="ggDrawTimer">60 segundos</span><span class="gg-game-chip">Modo treino local</span></div><div class="gg-draw-layout"><div><canvas id="ggDrawCanvas" class="gg-draw-board" width="900" height="560"></canvas><div class="gg-draw-tools"><input type="color" class="gg-color" id="ggDrawColor" value="#172033" aria-label="Cor do traço"><button class="secondary-btn" id="ggDrawErase">Borracha</button><button class="gg-draw-size active" data-draw-size="5">Médio</button><button class="gg-draw-size" data-draw-size="2">Fino</button><button class="gg-draw-size" data-draw-size="10">Grosso</button><button class="gg-draw-size" data-draw-size="16">Extra</button><button class="secondary-btn" id="ggDrawUndo">↶ Desfazer</button><button class="secondary-btn" id="ggDrawClear">Limpar</button><button class="secondary-btn" id="ggDrawNew">Nova palavra</button></div></div><aside class="gg-draw-side"><div class="gg-word-card"><small>PALAVRA SECRETA (TREINO)</small><strong id="ggDrawWord">Clique em Nova palavra</strong><p>Em uma Party Room, os outros participantes recebem o desenho sem ver a palavra.</p></div><button class="primary-btn" id="ggDrawParty">CRIAR PARTY ROOM</button><button class="secondary-btn" data-gg-home>VOLTAR AO INÍCIO</button></aside></div></div>`;
    const partyScreen=document.createElement('section');partyScreen.className='screen gg-party-screen';partyScreen.id='ggPartyScreen';partyScreen.innerHTML=`
      <div class="gg-screen-head"><button class="back-link" type="button" data-gg-home>← Início</button><div><span class="gg-tag">2 A 8 JOGADORES • CASUAL</span><h2>👥 Party Room</h2><p>Crie uma sala privada e compartilhe o código. Partidas amistosas não alteram RP.</p></div></div>
      <div class="gg-party-layout"><div class="gg-game-panel"><div class="gg-party-actions"><div class="gg-party-option"><span class="gg-new-icon">👑</span><h3>Criar uma sala</h3><p>Você será o anfitrião e poderá iniciar as rodadas.</p><button class="primary-btn" id="ggPartyCreate">CRIAR SALA</button></div><div class="gg-party-option"><span class="gg-new-icon">🔑</span><h3>Entrar com código</h3><p>Digite o código de seis caracteres enviado por um amigo.</p><div class="gg-party-form"><input id="ggPartyJoinCode" maxlength="6" placeholder="ABC123" autocomplete="off"><button class="secondary-btn" id="ggPartyJoin">ENTRAR</button><button class="secondary-btn" id="ggPartyWatch">ASSISTIR</button></div></div></div><div class="gg-party-status" id="ggPartyStatus" role="status">Faça login para criar ou entrar em uma sala.</div></div><aside class="gg-game-panel"><h3>Como funciona</h3><p>1. Crie uma sala e envie o código.</p><p>2. Seus amigos entram com suas próprias contas.</p><p>3. O anfitrião escolhe Adivinhe o Jogo, Desenho Relâmpago ou Termo X1.</p><p>4. Todos jogam em tempo real. As salas são casuais e não dão RP.</p><button class="secondary-btn" id="ggPartyBack">VOLTAR</button></aside></div>
      <div class="gg-game-panel gg-hidden" id="ggPartyRoomPanel" style="margin-top:14px"><div class="gg-game-top"><div><span class="gg-tag">SALA PRIVADA</span><h2 class="gg-party-code" id="ggPartyCode">------</h2></div><button class="secondary-btn" id="ggPartyCopy">COPIAR CÓDIGO</button></div><div class="gg-party-status" id="ggPartyRoomStatus">Aguardando jogadores...</div><div class="gg-party-players" id="ggPartyPlayers"></div><div class="gg-party-form"><select class="gg-party-select" id="ggPartyGame"><option value="guess">🕹️ Adivinhe o Jogo</option><option value="drawing">🎨 Desenho Relâmpago</option><option value="termo">🔤 Termo X1</option></select><button class="primary-btn" id="ggPartyStart">INICIAR RODADA</button><button class="secondary-btn" id="ggPartyLeave">SAIR DA SALA</button></div><div class="gg-game-panel" id="ggPartyActive" style="margin-top:14px"><div class="gg-game-top"><span class="gg-game-chip" id="ggPartyRoundLabel">Nenhuma rodada ativa</span><span class="gg-game-chip" id="ggPartyTimer"></span></div><div id="ggPartyPrompt" style="font-size:1.3rem;font-weight:900;margin:12px 0">O anfitrião iniciará uma rodada.</div><p id="ggPartyHint" style="opacity:.72;margin:0 0 12px"></p><div class="gg-cover-stage" id="ggPartyImage"><span class="gg-cover-placeholder">🎮</span></div><canvas id="ggPartyCanvas" class="gg-draw-board gg-hidden" width="900" height="560"></canvas><div class="gg-draw-tools gg-hidden" id="ggPartyDrawTools"><input type="color" id="ggPartyDrawColor" class="gg-color" value="#172033"><button class="secondary-btn" id="ggPartyDrawUndo">↶ Desfazer traço</button><button class="secondary-btn" id="ggPartyDrawClear">Limpar desenho</button></div><div class="gg-draw-guess-row"><input id="ggPartyGuess" placeholder="Sua resposta..." maxlength="90"><button class="primary-btn" id="ggPartySendGuess">ENVIAR</button></div><div class="gg-feedback" id="ggPartyFeedback"></div><div class="gg-party-status" id="ggPartyGuesses">As respostas aparecerão aqui.</div></div></div>`;
    home.insertAdjacentElement('afterend',gameScreen);gameScreen.insertAdjacentElement('afterend',termoScreen);termoScreen.insertAdjacentElement('afterend',drawScreen);drawScreen.insertAdjacentElement('afterend',partyScreen);
    bindHub();bindGameGuess();bindTermo();bindDrawing();bindParty();
    // Remove links de módulos descontinuados da área de descoberta e dos atalhos de avatar.
    home.querySelectorAll('button').forEach(b=>{if(/geoguess|avatar 3d/i.test(b.textContent||''))b.remove();});
    refreshDailyBest();
    handlePartyReturnLink();
  }

  function bindHub(){
    $('ggOpenGuess').onclick=()=>startGuess('normal');$('ggDailyStart').onclick=()=>startGuess('daily');$('ggOpenDraw').onclick=()=>openDrawing();$('ggOpenTermo').onclick=()=>startTermo();$('ggPartyBack').onclick=()=>showScreen('homeScreen');$('ggDrawParty').onclick=()=>openParty('drawing');
    $('ggShareDaily').onclick=shareDaily;$('ggOpenParty').onclick=()=>openParty('guess');$('ggOpenTourney').onclick=()=>{$('homeArcadeTournamentButton')?.click();};
    document.querySelectorAll('[data-gg-home]').forEach(b=>b.addEventListener('click',()=>{showScreen('homeScreen');refreshDailyBest();}));
    $('homeMobileNav')?.addEventListener('click',()=>{});
    const featureGrid=homeGrid();if(featureGrid&&!featureGrid.querySelector('[data-gg-card]')){
      const card=document.createElement('article');card.className='feature-card';card.dataset.ggCard='1';card.innerHTML='<div class="feature-icon">🧩</div><div><h3>Novos desafios</h3><p>Adivinhe jogos, desenhe palavras, jogue Termo X1 e reúna seus amigos em salas privadas.</p></div><div class="feature-actions"><button class="primary-btn" type="button">EXPLORAR NOVOS JOGOS</button></div>';card.querySelector('button').onclick=()=>$('ggNewHub').scrollIntoView({behavior:'smooth',block:'center'});featureGrid.appendChild(card);
    }
  }
  function homeGrid(){return document.querySelector('#homeScreen .home-feature-grid');}
  function refreshDailyBest(){const p=CORE()?.getProfile?.()||{};const best=Math.max(Number(p.ggDailyBest||0),Number(localStorage.getItem('ggDailyBest:'+todayKey())||0));if($('ggDailyBest'))$('ggDailyBest').textContent=best+' pontos';const xp=Number(p.ggGlobalXP||0),level=Math.floor(xp/250)+1,progress=xp%250;if($('ggGlobalLevel'))$('ggGlobalLevel').textContent=`NÍVEL ${level} • ${progress}/250 XP`;$('ggGlobalProgress')?.style.setProperty('width',`${progress/2.5}%`);}
  function todayKey(){return new Date().toISOString().slice(0,10);}
  function dailyQuestion(){const day=Math.floor(new Date(new Date().toISOString().slice(0,10)).getTime()/86400000);return DAILY_BANK[((day%DAILY_BANK.length)+DAILY_BANK.length)%DAILY_BANK.length];}
  async function loadGames(){
    try{
      const response=await fetch('/api/igdb',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'session',platformIds:PLATFORM_IDS,startYear:1985,endYear:new Date().getFullYear()+1,category:'all',limit:90})});
      const data=await response.json();if(!response.ok)throw new Error(data.error||'IGDB indisponível.');
      const list=(data.games||[]).filter(x=>x?.name&&(x?.screenshots?.[0]?.image_id||x?.cover?.image_id)).map(x=>{
        const year=x.first_release_date?new Date(x.first_release_date*1000).getUTCFullYear():null;
        const platforms=(x.platforms||[]).map(p=>p.name).filter(Boolean),genres=(x.genres||[]).map(g=>g.name).filter(Boolean),developers=(x.involved_companies||[]).filter(c=>c.developer).map(c=>c.company?.name).filter(Boolean);
        const imageId=x.screenshots?.[0]?.image_id||x.cover?.image_id;
        return {name:x.name,image:`/api/image?id=${encodeURIComponent(imageId)}&size=screenshot_big`,hints:[platforms.length?'🎮 Plataforma: '+platforms.slice(0,3).join(', '):'',genres.length?'🎭 Gênero: '+genres.slice(0,3).join(', '):'',year?'📅 Lançamento: '+year:'',developers.length?'🏢 Estúdio: '+developers.slice(0,2).join(', '):''].filter(Boolean),emoji:'🎮'};
      });
      if(list.length>=8)return list;
    }catch(error){console.warn('Adivinhe o Jogo: usando banco reserva.',error);}
    return FALLBACK_GAMES.map(g=>({name:g.name,image:'',hints:[`🎮 Plataforma: ${g.platforms.join(', ')}`,`🎭 Gênero: ${g.genres.join(', ')}`,`📅 Lançamento: ${g.year}`,`🏢 Estúdio: ${g.developer}`],emoji:g.emoji}));
  }
  async function startGuess(mode='normal'){
    $('ggGuessPanel').innerHTML=guessPanelMarkup();bindGuessControls();
    gameMode=mode;gameRound=0;gameScore=0;gameCorrect=0;gameNoHints=true;dailyDone=false;
    showScreen('ggGuessScreen');$('ggGuessPanel').classList.remove('gg-hidden');
    $('ggFeedback').textContent='Carregando desafios...';$('ggFeedback').className='gg-feedback';$('ggSubmit').disabled=true;
    if(mode==='daily'){
      const q=dailyQuestion();games=[{name:q.name,image:'',hints:q.hints,emoji:q.emoji}];
    }else{
      games=await loadGames();games=shuffle(games).slice(0,10);
    }
    $('ggSubmit').disabled=false;loadGuessRound();
  }
  const shuffle=arr=>{const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  function loadGuessRound(){
    if(gameRound>=games.length){finishGuess();return;}
    currentGame=games[gameRound];gameHints=0;gameAttempts=0;
    $('ggRoundLabel').textContent=`Rodada ${gameRound+1}/${games.length}`;$('ggScoreLabel').textContent=`⭐ ${gameScore} pontos`;$('ggAttemptsLabel').textContent='Tentativa 1';$('ggAnswer').value='';$('ggFeedback').textContent='Observe a imagem e tente descobrir!';$('ggFeedback').className='gg-feedback';
    const stage=$('ggCoverStage');stage.innerHTML=currentGame.image?`<img class="blurred" src="${escapeHTML(currentGame.image)}" alt="Imagem borrada do jogo" loading="lazy">`:`<span class="gg-cover-placeholder">${currentGame.emoji||'🎮'}</span>`;
    renderHints();$('ggAnswer').focus();
  }
  function renderHints(){const node=$('ggHints');node.innerHTML='';(currentGame.hints||[]).forEach((hint,index)=>{const div=document.createElement('div');div.className='gg-hint'+(index>=gameHints?' locked':'');div.textContent=index<gameHints?hint:`🔒 Pista ${index+1} bloqueada`;node.appendChild(div);});const img=$('ggCoverStage').querySelector('img');if(img)img.classList.toggle('blurred',gameHints<2);}
  function revealHint(){if(!currentGame)return;gameNoHints=false;if(gameHints<(currentGame.hints||[]).length){gameHints++;renderHints();$('ggAttemptsLabel').textContent=`Pista ${gameHints} liberada`;}else toast('Pistas','Todas as pistas já foram reveladas.');}
  function answerGuess(){
    if(!currentGame)return;const raw=$('ggAnswer').value.trim();if(!raw){$('ggFeedback').textContent='Digite uma resposta.';return;}
    gameAttempts++;const a=normalise(raw),b=normalise(currentGame.name);const correct=a===b||(b.length>9&&a.length>5&&(b.includes(a)||a.includes(b)));
    if(correct){const points=Math.max(20,120-(gameHints*18)-(gameAttempts-1)*20);gameScore+=points;gameCorrect++;$('ggFeedback').textContent=`✅ Acertou! ${currentGame.name} • +${points} pontos`;$('ggFeedback').className='gg-feedback good';$('ggCoverStage').querySelector('img')?.classList.remove('blurred');$('ggScoreLabel').textContent=`⭐ ${gameScore} pontos`;setTimeout(()=>{gameRound++;loadGuessRound();},1050);}
    else{$('ggFeedback').textContent='❌ Ainda não! Tente novamente ou revele outra pista.';$('ggFeedback').className='gg-feedback bad';$('ggAttemptsLabel').textContent=`Tentativa ${gameAttempts+1}`;if(gameAttempts%2===0)revealHint();}
  }
  function skipGuess(){if(!currentGame)return;$('ggFeedback').textContent=`Resposta: ${currentGame.name}`;$('ggFeedback').className='gg-feedback';$('ggCoverStage').querySelector('img')?.classList.remove('blurred');setTimeout(()=>{gameRound++;loadGuessRound();},1000);}
  function finishGuess(){
    $('ggGuessPanel').innerHTML=`<div class="gg-results"><span class="gg-tag">${gameMode==='daily'?'DESAFIO DO DIA':'PARTIDA CONCLUÍDA'}</span><h3>${gameCorrect?'Boa partida!':'Continue tentando!'}</h3><div class="gg-results-score">${gameScore}</div><p>pontos • ${gameCorrect}/${games.length} acertos</p><button class="primary-btn" id="ggGuessAgain">JOGAR NOVAMENTE</button> <button class="secondary-btn" id="ggGuessShare">COMPARTILHAR</button> <button class="secondary-btn" id="ggGuessHome">INÍCIO</button></div>`;
    if(gameMode==='daily'){const key='ggDailyBest:'+todayKey(),old=Number(localStorage.getItem(key)||0);if(gameScore>old)localStorage.setItem(key,String(gameScore));dailyDone=true;}
    try{const p=CORE()?.getProfile?.()||{};p.gameGuessPlayed=Number(p.gameGuessPlayed||0)+1;p.gameGuessWins=Number(p.gameGuessWins||0)+gameCorrect;p.gamesPlayed=Number(p.gamesPlayed||0)+1;if(gameCorrect>0)p.gamesWon=Number(p.gamesWon||0)+1;p.ggGlobalXP=Number(p.ggGlobalXP||0)+gameScore+gameCorrect*20;const coins=window.GameGuessScoring?.pointsToCoinReward?.(gameScore,'normal')||Math.max(1,Math.floor(gameScore/100));p.coins=Number(p.coins||0)+coins;p.achievements=p.achievements||{};if(gameCorrect===games.length&&gameNoHints)p.achievements.gg_perfect_guess=true;if(gameMode==='daily')p.ggDailyBest=Math.max(Number(p.ggDailyBest||0),gameScore);window.GameGuessRanked?.record?.(p,{kind:'guess-game',score:gameScore,mode:gameMode,universe:'games',challenge:'guess-the-game',difficulty:'normal',correct:gameCorrect,wrong:games.length-gameCorrect,won:gameCorrect>0});CORE()?.replaceProfile?.(p);CORE()?.saveProfile?.();FB()?.syncLocalProfile?.(p);}
    catch(e){console.warn('Não foi possível sincronizar a pontuação de adivinhe o jogo.',e);}
    refreshDailyBest();$('ggGuessAgain').onclick=()=>startGuess(gameMode);$('ggGuessShare').onclick=()=>shareResultCard(gameScore,gameCorrect,games.length,gameMode==='daily'?'Desafio do Dia':'Adivinhe o Jogo');$('ggGuessHome').onclick=()=>showScreen('homeScreen');
  }
  function guessPanelMarkup(){return `<div class="gg-game-top"><span class="gg-game-chip" id="ggRoundLabel">Rodada 1/10</span><span class="gg-game-chip" id="ggScoreLabel">⭐ 0 pontos</span><span class="gg-game-chip" id="ggAttemptsLabel">Tentativa 1</span></div><div class="gg-cover-stage" id="ggCoverStage"><span class="gg-cover-placeholder">🎮</span></div><div class="gg-hints" id="ggHints"></div><div class="gg-answer-row"><input id="ggAnswer" type="text" maxlength="90" autocomplete="off" placeholder="Qual é o nome do jogo?"><button class="primary-btn" id="ggSubmit">RESPONDER</button><button class="secondary-btn" id="ggReveal">REVELAR PISTA</button></div><div class="gg-feedback" id="ggFeedback">Digite sua resposta e tente descobrir!</div><div class="gg-game-controls"><button class="secondary-btn" id="ggSkip">PULAR</button><button class="secondary-btn" data-gg-home>SAIR</button></div>`;}
  function bindGuessControls(){$('ggSubmit').onclick=answerGuess;$('ggAnswer').addEventListener('keydown',e=>{if(e.key==='Enter')answerGuess();});$('ggReveal').onclick=revealHint;$('ggSkip').onclick=skipGuess;document.querySelectorAll('#ggGuessPanel [data-gg-home]').forEach(b=>b.onclick=()=>showScreen('homeScreen'));}
  function bindGameGuess(){bindGuessControls();}

  function startTermo(){
    showScreen('ggTermoScreen');
    let recent=[];try{recent=JSON.parse(localStorage.getItem('ggTermoX1Recent')||'[]');if(!Array.isArray(recent))recent=[];}catch{recent=[];}
    let pool=WORDS.filter(word=>!recent.includes(word));if(pool.length<10)pool=WORDS.slice();
    termoWord=pool[Math.floor(Math.random()*pool.length)]||'JOGOS';
    recent=[termoWord,...recent.filter(word=>word!==termoWord)].slice(0,60);try{localStorage.setItem('ggTermoX1Recent',JSON.stringify(recent));}catch{}
    termoRows=[];termoFinished=false;termoKeyStates={};renderTermo();$('ggTermoInput').value='';$('ggTermoFeedback').textContent='Descubra a palavra em até seis tentativas.';$('ggTermoInput').focus();
  }
  function renderTermo(){
    const board=$('ggTermoBoard');board.innerHTML='';
    for(let row=0;row<6;row++){const r=document.createElement('div');r.className='gg-thermo-row';const guess=termoRows[row];for(let i=0;i<5;i++){const cell=document.createElement('div');cell.className='gg-thermo-cell';cell.textContent=guess?.word?.[i]||'';cell.setAttribute('aria-label',guess?`Letra ${guess.word[i]}, posição ${i+1}, ${guess.states[i]==='correct'?'correta':guess.states[i]==='present'?'presente em outra posição':'ausente'}`:`Posição ${i+1} vazia`);if(guess){cell.classList.add(guess.states[i]);}r.appendChild(cell);}board.appendChild(r);}
    $('ggTermoStatus').textContent=`${Math.max(0,6-termoRows.length)} tentativas restantes`;const wins=Number(localStorage.getItem('ggTermoWins')||0);$('ggTermoStats').textContent=`Vitórias: ${wins}`;
    const keys=$('ggTermoKeys');if(keys){keys.innerHTML=TERMO_KEY_ROWS.map(row=>`<div class="gg-thermo-key-row">${[...row].map(letter=>`<button type="button" class="gg-thermo-key ${termoKeyStates[letter.toLowerCase()]||''}" data-termo-key="${letter}" aria-label="Letra ${letter}">${letter}</button>`).join('')}</div>`).join('')+`<div class="gg-thermo-key-row"><button type="button" class="gg-thermo-key gg-thermo-key-wide" data-termo-key="BACKSPACE" aria-label="Apagar última letra">⌫</button><button type="button" class="gg-thermo-key gg-thermo-key-enter" data-termo-key="ENTER">ENTER</button></div>`;}
  }
  function submitTermo(){
    if(termoFinished)return;
    const guess=normalise($('ggTermoInput').value).replace(/\s/g,'').toUpperCase();
    if(guess.length!==5){$('ggTermoFeedback').textContent='A palavra precisa ter cinco letras.';CORE()?.announce?.('A palavra precisa ter cinco letras.');return;}
    if(!(TERMO_CORE?.isValid?.(guess.toLowerCase())||WORDS.includes(guess))){$('ggTermoFeedback').textContent='Palavra não encontrada. Use uma palavra válida de cinco letras.';CORE()?.announce?.('Palavra não encontrada.');$('ggTermoInput').focus();return;}
    const states=TERMO_CORE?.evaluate?.(guess,termoWord.toLowerCase())||Array(5).fill('absent');
    for(let i=0;i<5;i++){const key=guess[i].toLowerCase(),next=states[i],priority={absent:1,present:2,correct:3};if((priority[next]||0)>(priority[termoKeyStates[key]]||0))termoKeyStates[key]=next;}
    termoRows.push({word:guess,states});$('ggTermoInput').value='';renderTermo();
    if(guess===termoWord){termoFinished=true;const wins=Number(localStorage.getItem('ggTermoWins')||0)+1;localStorage.setItem('ggTermoWins',String(wins));const p=CORE()?.getProfile?.()||{};p.termoX1Wins=Number(p.termoX1Wins||0)+1;p.termoX1BestGuesses=p.termoX1BestGuesses?Math.min(Number(p.termoX1BestGuesses),termoRows.length):termoRows.length;p.ggGlobalXP=Number(p.ggGlobalXP||0)+Math.max(40,160-termoRows.length*20);p.achievements=p.achievements||{};if(termoRows.length===1)p.achievements.gg_one_shot_termo=true;CORE()?.replaceProfile?.(p);CORE()?.saveProfile?.();refreshDailyBest();$('ggTermoFeedback').textContent=`🎉 Você acertou em ${termoRows.length} tentativa(s)!`;CORE()?.announce?.(`Você acertou em ${termoRows.length} tentativa(s)!`);}
    else if(termoRows.length>=6){termoFinished=true;$('ggTermoFeedback').textContent=`A palavra era ${termoWord}. Tente novamente!`;CORE()?.announce?.(`Fim de jogo. A palavra era ${termoWord}.`);}
    else {$('ggTermoFeedback').textContent='Boa! Verde = posição certa; amarelo = existe em outra posição.';CORE()?.announce?.(`${6-termoRows.length} tentativas restantes.`);}
  }
  function handleTermoKey(key){if(termoFinished)return;const input=$('ggTermoInput');if(key==='ENTER'){submitTermo();return;}if(key==='BACKSPACE'){input.value=input.value.slice(0,-1);input.focus();return;}if(/^[A-Z]$/.test(key)&&input.value.length<5){input.value+=key;input.focus();}}
  function bindTermo(){
    $('ggTermoSubmit').onclick=submitTermo;
    $('ggTermoInput').addEventListener('input',e=>{e.target.value=normalise(e.target.value).replace(/[^a-z]/gi,'').toUpperCase().slice(0,5);});
    $('ggTermoInput').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();submitTermo();}else if(e.key==='Backspace'&&e.target.value.length===0){e.preventDefault();handleTermoKey('BACKSPACE');}});
    $('ggTermoKeys').addEventListener('click',e=>{const b=e.target.closest('[data-termo-key]');if(b)handleTermoKey(b.dataset.termoKey);});
    $('ggTermoNew').onclick=startTermo;
  }

  function openDrawing(){showScreen('ggDrawScreen');setupCanvas($('ggDrawCanvas'));newDrawWord();}
  function setupCanvas(canvas){if(!canvas)return;activeCanvas=canvas;canvasCtx=canvas.getContext('2d');canvasCtx.fillStyle='#fff';canvasCtx.fillRect(0,0,canvas.width,canvas.height);drawHistory=[];canvasCtx.lineCap='round';canvasCtx.lineJoin='round';canvasCtx.strokeStyle=drawColor;canvasCtx.lineWidth=drawSize;canvas.style.touchAction='none';canvas.onpointerdown=e=>{drawing=true;try{drawHistory.push(canvas.toDataURL('image/png'));if(drawHistory.length>40)drawHistory.shift();}catch{}const p=canvasPoint(canvas,e);canvasCtx.beginPath();canvasCtx.moveTo(p.x,p.y);canvas.setPointerCapture?.(e.pointerId);};canvas.onpointermove=e=>{if(!drawing)return;const p=canvasPoint(canvas,e);canvasCtx.lineTo(p.x,p.y);canvasCtx.stroke();};canvas.onpointerup=canvas.onpointercancel=()=>{drawing=false;};}
  function canvasPoint(canvas,e){const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*canvas.width,y:(e.clientY-r.top)/r.height*canvas.height};}
  async function undoDraw(){if(!activeCanvas||!canvasCtx||!drawHistory.length)return;const src=drawHistory.pop();await new Promise(resolve=>{const img=new Image();img.onload=()=>{canvasCtx.clearRect(0,0,activeCanvas.width,activeCanvas.height);canvasCtx.drawImage(img,0,0);resolve();};img.onerror=resolve;img.src=src;});}
  function setDrawSize(size){drawSize=Number(size)||5;if(canvasCtx)canvasCtx.lineWidth=drawSize;document.querySelectorAll('[data-draw-size]').forEach(b=>b.classList.toggle('active',Number(b.dataset.drawSize)===drawSize));}
  function setDrawEraser(enabled){drawMode=enabled?'eraser':'pen';if(canvasCtx)canvasCtx.globalCompositeOperation=enabled?'destination-out':'source-over';$('ggDrawErase')?.classList.toggle('active',enabled);}
  function newDrawWord(){const word=DRAW_WORDS[Math.floor(Math.random()*DRAW_WORDS.length)];$('ggDrawWord').textContent=word.toUpperCase();$('ggDrawTimer').textContent='60 segundos • treino';}
  function bindDrawing(){
    $('ggDrawColor').oninput=e=>{drawColor=e.target.value;setDrawEraser(false);if(canvasCtx)canvasCtx.strokeStyle=drawColor;};
    $('ggDrawErase').onclick=()=>setDrawEraser(drawMode!=='eraser');
    document.querySelectorAll('[data-draw-size]').forEach(b=>b.addEventListener('click',()=>setDrawSize(b.dataset.drawSize)));
    $('ggDrawUndo').onclick=undoDraw;
    $('ggDrawClear').onclick=()=>{if(activeCanvas&&canvasCtx){drawHistory.push(activeCanvas.toDataURL('image/png'));canvasCtx.clearRect(0,0,activeCanvas.width,activeCanvas.height);canvasCtx.fillStyle='#fff';canvasCtx.fillRect(0,0,activeCanvas.width,activeCanvas.height);}};
    $('ggDrawNew').onclick=()=>{if(activeCanvas&&canvasCtx){drawHistory=[];canvasCtx.clearRect(0,0,activeCanvas.width,activeCanvas.height);canvasCtx.fillStyle='#fff';canvasCtx.fillRect(0,0,activeCanvas.width,activeCanvas.height);}newDrawWord();};
    $('ggPartyDrawUndo').onclick=()=>{if(roomRole!=='host'||!roomStrokes.length)return;roomStrokes.pop();paintPartyStrokes(roomStrokes);FB()?.submitPartyRoomDrawing?.(roomCode,roomStrokes).catch(console.warn);};
  }

  function handlePartyReturnLink(){
    const params=new URLSearchParams(location.search),invite=String(params.get('room')||'').trim().toUpperCase();
    if(params.get('ggLaunch')==='party'&&/^[A-HJ-NP-Z2-9]{6}$/.test(invite)){try{sessionStorage.setItem('ggPartyPendingInvite',invite);}catch{}showScreen('ggPartyScreen');$('ggPartyJoinCode').value=invite;$('ggPartyStatus').textContent=`Convite detectado para a sala ${invite}. Clique em Entrar para confirmar.`;if(!FB()?.getUser?.())openParty('guess');if(FB()?.getUser?.())sessionStorage.removeItem('ggPartyPendingInvite');history.replaceState({},'',location.pathname);return;}
    let saved=null;try{saved=JSON.parse(sessionStorage.getItem('ggPartyReconnect')||'null');}catch{}
    if(saved?.code&&/^[A-HJ-NP-Z2-9]{6}$/.test(saved.code)&&FB()?.getUser?.()){
      if(confirm(`Voltar para a Party Room ${saved.code}?`)){showScreen('ggPartyScreen');$('ggPartyJoinCode').value=saved.code;FB().getPartyRoom(saved.code).then(room=>{if(room)enterParty(saved.code,room.hostUid===FB()?.getUser?.()?.uid);else toast('Sala não encontrada','Esta sala foi encerrada ou não está mais disponível.','error');}).catch(e=>toast('Reconexão',e.message||'Não foi possível recuperar a sala.','error'));}
    }
  }
  async function openParty(game='guess'){
    showScreen('ggPartyScreen');$('ggPartyStatus').textContent=FB()?.ready?.()?'Conecte-se para criar ou entrar em uma sala.':'O Firebase ainda não está configurado neste projeto.';
    if(!FB()?.getUser?.()){
      $('ggPartyStatus').innerHTML='<section class="gg-login-gate"><div class="gg-new-icon">👥</div><div><b>Entre para jogar com amigos</b><p>Desbloqueie ranking, XP de partidas e lista de amigos. O jogo solo continua disponível sem conta.</p><div class="gg-login-benefits"><span>🏆 Ranking e histórico</span><span>✨ XP e conquistas</span><span>👥 Amigos e salas privadas</span></div><button type="button" class="primary-btn" id="ggPartyLogin">ENTRAR / CRIAR CONTA</button></div></section>';
      $('ggPartyLogin')?.addEventListener('click',()=>{$('accountButton')?.click();sessionStorage.setItem('ggPartyReturnGame',game||'guess');});
    }
    if(game)$('ggPartyGame').value=game;
  }
  function bindParty(){
    window.addEventListener('gameguess:authchange',e=>{const user=e.detail?.user||FB()?.getUser?.();if(!user)return;let invite='',game='';try{invite=sessionStorage.getItem('ggPartyPendingInvite')||'';game=sessionStorage.getItem('ggPartyReturnGame')||'';}catch{}if(invite){try{sessionStorage.removeItem('ggPartyPendingInvite');sessionStorage.removeItem('ggPartyReturnGame');}catch{}showScreen('ggPartyScreen');$('ggPartyJoinCode').value=invite;$('ggPartyStatus').textContent=`Você entrou. O convite da sala ${invite} está pronto para aceitar.`;return;}if(game){try{sessionStorage.removeItem('ggPartyReturnGame');}catch{}openParty(['guess','drawing','termo'].includes(game)?game:'guess');return;}let saved=null;try{saved=JSON.parse(sessionStorage.getItem('ggPartyReconnect')||'null');}catch{}if(saved?.code&&/^[A-HJ-NP-Z2-9]{6}$/.test(saved.code)&&!sessionStorage.getItem('ggPartyReconnectPrompted')){try{sessionStorage.setItem('ggPartyReconnectPrompted','1');}catch{}if(confirm(`Voltar para a Party Room ${saved.code}?`)){showScreen('ggPartyScreen');$('ggPartyJoinCode').value=saved.code;FB().getPartyRoom(saved.code).then(room=>{if(room)enterParty(saved.code,room.hostUid===FB()?.getUser?.()?.uid);else toast('Sala não encontrada','Esta sala foi encerrada ou não está mais disponível.','error');}).catch(error=>toast('Reconexão',error.message||'Não foi possível recuperar a sala.','error'));}}});
    $('ggPartyCreate').onclick=async()=>{try{if(!FB()?.getUser?.())throw new Error('Entre na sua conta antes de criar uma sala.');const code=await FB().createPartyRoom({game:$('ggPartyGame').value});await enterParty(code,true);toast('Sala criada',`Compartilhe o código ${code}.`);}catch(e){$('ggPartyStatus').textContent=e.message||'Não foi possível criar a sala.';}};
    $('ggPartyJoin').onclick=async()=>{try{const code=await FB().joinPartyRoom($('ggPartyJoinCode').value);await enterParty(code,false);}catch(e){$('ggPartyStatus').textContent=e.message||'Não foi possível entrar na sala.';}};$('ggPartyWatch').onclick=async()=>{try{const code=String($('ggPartyJoinCode').value||'').trim().toUpperCase();if(!/^[A-HJ-NP-Z2-9]{6}$/.test(code))throw new Error('Digite um código válido.');const room=await FB().getPartyRoom(code);if(!room)throw new Error('Sala não encontrada.');await enterParty(code,false,true);}catch(e){$('ggPartyStatus').textContent=e.message||'Não foi possível assistir.';}};
    $('ggPartyCopy').onclick=()=>shareText(`Entre na minha Party Room do Game Guess: ${location.origin}/?ggLaunch=party&room=${encodeURIComponent(roomCode)}`);
    $('ggPartyLeave').onclick=leaveParty;$('ggPartyStart').onclick=startPartyRound;$('ggPartySendGuess').onclick=sendPartyGuess;$('ggPartyGuess').addEventListener('keydown',e=>{if(e.key==='Enter')sendPartyGuess();});
    $('ggPartyDrawColor').oninput=e=>{drawColor=e.target.value;if(canvasCtx)canvasCtx.strokeStyle=drawColor;};$('ggPartyDrawClear').onclick=clearPartyCanvas;
  }
  async function enterParty(code,isHost,isSpectator=false){
    if(roomUnsub){roomUnsub();roomUnsub=null;}roomCode=code;roomRole=isHost?'host':isSpectator?'spectator':'guest';try{sessionStorage.setItem('ggPartyReconnect',JSON.stringify({code,role:roomRole}));}catch{}roomSecret=isHost?(sessionStorage.getItem('ggPartySecret:'+code)||''):'';roomStrokes=[];finishingRound=false;
    $('ggPartyRoomPanel').classList.remove('gg-hidden');$('ggPartyCode').textContent=code;$('ggPartyStatus').textContent='Sala conectada.';$('ggPartyGame').disabled=!isHost;$('ggPartyStart').classList.toggle('gg-hidden',!isHost);$('ggPartyGuess').disabled=isSpectator;$('ggPartySendGuess').classList.toggle('gg-hidden',isSpectator);
    if(partyClock)clearInterval(partyClock);partyClock=setInterval(updatePartyClock,1000);roomUnsub=FB().watchPartyRoom(code,room=>{if(!room){$('ggPartyRoomStatus').textContent='A sala foi encerrada ou não está disponível.';return;}roomData=room;renderPartyRoom(room);if(roomRole==='host'&&room.round?.status==='playing'&&roomSecret&&!finishingRound){const latest=Object.values(room.guesses||{}).sort((a,b)=>Number(a.at||0)-Number(b.at||0));const winner=latest.find(g=>normalise(g.text)===normalise(roomSecret));if(winner){finishingRound=true;const answer=roomSecret;roomSecret='';sessionStorage.removeItem('ggPartySecret:'+roomCode);FB().finishPartyRoomRound(roomCode,{winnerUid:winner.uid,answer}).catch(console.warn).finally(()=>{finishingRound=false;});}}});
    showScreen('ggPartyScreen');
  }
  function awardPartyXpIfWinner(room){
    const uid=FB()?.getUser?.()?.uid,round=room?.round;
    if(!uid||round?.status!=='finished'||round.winnerUid!==uid)return;
    const marker=`ggPartyXP:${uid}:${room.code||roomCode}:${Number(round.number||0)}`;
    if(localStorage.getItem(marker))return;
    localStorage.setItem(marker,'1');
    const profile=CORE()?.getProfile?.()||{};profile.ggGlobalXP=Number(profile.ggGlobalXP||0)+75;
    CORE()?.replaceProfile?.(profile);CORE()?.saveProfile?.();FB()?.syncLocalProfile?.(profile)?.catch?.(e=>console.warn('XP casual não sincronizado.',e));
    toast('Vitória na Party Room','+75 XP na progressão geral.');refreshDailyBest();
  }
  function renderPartyRoom(room){
    awardPartyXpIfWinner(room);
    const players=Object.values(room.players||{});$('ggPartyRoomStatus').textContent=`${players.length}/8 jogadores • ${room.status==='playing'?'Partida em andamento':room.status==='finished'?'Sala finalizada':'Aguardando participantes'} • ${room.hostUid===FB()?.getUser?.()?.uid?'Você é o anfitrião':'Anfitrião: '+(players.find(p=>p.uid===room.hostUid)?.name||'Jogador')}`;
    $('ggPartyPlayers').innerHTML=players.map(p=>`<div class="gg-party-player"><b>${escapeHTML(p.name||'Jogador')}${p.uid===room.hostUid?' 👑':''}</b><small>⭐ ${Number(p.score||0)} pontos</small></div>`).join('');
    const round=room.round||{};$('ggPartyRoundLabel').textContent=round.status==='playing'?`Rodada ${round.number} • ${room.game}`:round.status==='finished'?'Rodada finalizada':'Nenhuma rodada ativa';
    $('ggPartyPrompt').textContent=round.prompt||'O anfitrião iniciará uma rodada.';$('ggPartyHint').textContent=round.hint||'';
    const image=$('ggPartyImage');image.classList.toggle('gg-hidden',!round.image);image.innerHTML=round.image?`<img src="${escapeHTML(round.image)}" alt="Imagem da rodada" style="width:100%;height:100%;object-fit:contain">`:'<span class="gg-cover-placeholder">🎮</span>';
    const isDraw=room.game==='drawing'&&round.status==='playing';$('ggPartyCanvas').classList.toggle('gg-hidden',!isDraw);$('ggPartyDrawTools').classList.toggle('gg-hidden',!isDraw||roomRole!=='host');$('ggPartyGuess').disabled=round.status!=='playing'||roomRole==='spectator'||(isDraw&&roomRole==='host');$('ggPartySendGuess').disabled=round.status!=='playing'||roomRole==='spectator'||(isDraw&&roomRole==='host');
    if(isDraw){setupPartyCanvas();const hostDraw=room.drawings?.[room.hostUid]?.strokes||[];paintPartyStrokes(hostDraw);}
    if(round.status==='finished')$('ggPartyFeedback').textContent=round.winnerUid?`🏆 ${players.find(p=>p.uid===round.winnerUid)?.name||'Jogador'} acertou: ${round.revealedAnswer||''}`:`Resposta: ${round.revealedAnswer||'fim da rodada'}`;
    else $('ggPartyFeedback').textContent=roomRole==='host'&&roomSecret?`Sua palavra secreta: ${roomSecret}`:'';
    const guesses=Object.values(room.guesses||{}).sort((a,b)=>Number(a.at||0)-Number(b.at||0));$('ggPartyGuesses').innerHTML=guesses.length?guesses.map(g=>`<div>💬 <b>${escapeHTML(g.name||'Jogador')}:</b> ${escapeHTML(g.text)}</div>`).join(''):'As respostas aparecerão aqui.';
    if(roomRole!=='host')$('ggPartyStart').classList.add('gg-hidden');
  }
  async function startPartyRound(){
    try{
      if(!roomData||roomRole!=='host')throw new Error('Somente o anfitrião inicia as rodadas.');const game=$('ggPartyGame').value;let prompt='',hint='',image='',answer='';
      if(game==='guess'){
        const list=await loadGames();const item=list[Math.floor(Math.random()*list.length)];answer=item.name;prompt='🕹️ Qual é o jogo desta imagem?';hint=(item.hints||[])[0]||'Observe os detalhes da imagem.';image=item.image||'';
      }else if(game==='drawing'){
        answer=DRAW_WORDS[Math.floor(Math.random()*DRAW_WORDS.length)];prompt='🎨 Adivinhe o que o anfitrião está desenhando!';hint='Dica: pode ser personagem, objeto ou lugar de videogame.';
      }else{
        answer=WORDS[Math.floor(Math.random()*WORDS.length)];prompt='🔤 TERM0 X1: descubra a palavra de cinco letras!';hint='Uma palavra relacionada ao universo gamer.';
      }
      roomSecret=answer;sessionStorage.setItem('ggPartySecret:'+roomCode,answer);const round=await FB().setPartyRoomRound(roomCode,{game,number:Number(roomData.round?.number||0)+1,status:'playing',prompt,hint,image,duration:60000});
      $('ggPartyRoomStatus').textContent='Rodada iniciada!';if(game==='drawing'){roomStrokes=[];clearPartyCanvas();}if(game==='termo')$('ggPartyPrompt').textContent=prompt;
    }catch(e){toast('Party Room',e.message||'Não foi possível iniciar.','error');}
  }
  function updatePartyClock(){const round=roomData?.round;if(!round||round.status!=='playing'){$('ggPartyTimer').textContent='';return;}const left=Math.max(0,Math.ceil((Number(round.deadlineAt||0)-(FB()?.serverNow?.()||Date.now()))/1000));$('ggPartyTimer').textContent=`⏱️ ${left}s`;if(left<=0&&roomRole==='host'&&roomSecret&&!finishingRound){finishingRound=true;const answer=roomSecret;roomSecret='';sessionStorage.removeItem('ggPartySecret:'+roomCode);FB()?.finishPartyRoomRound?.(roomCode,{answer}).catch(console.warn).finally(()=>{finishingRound=false;});}}
  async function sendPartyGuess(){
    try{const value=$('ggPartyGuess').value.trim();await FB().submitPartyRoomGuess(roomCode,value);$('ggPartyGuess').value='';$('ggPartyFeedback').textContent='Resposta enviada!';}catch(e){$('ggPartyFeedback').textContent=e.message||'Não foi possível enviar.';}
  }
  function setupPartyCanvas(){const canvas=$('ggPartyCanvas');if(!canvas||canvas.dataset.bound)return;canvas.dataset.bound='1';canvas.style.touchAction='none';activeCanvas=canvas;canvasCtx=canvas.getContext('2d');canvasCtx.fillStyle='#fff';canvasCtx.fillRect(0,0,canvas.width,canvas.height);canvasCtx.lineCap='round';canvasCtx.lineJoin='round';canvas.onpointerdown=e=>{if(roomRole!=='host')return;drawing=true;const p=canvasPoint(canvas,e);partyActiveStroke={color:drawColor,size:drawSize,points:[{x:p.x/canvas.width,y:p.y/canvas.height}]};roomStrokes.push(partyActiveStroke);canvasCtx.beginPath();canvasCtx.moveTo(p.x,p.y);canvas.setPointerCapture?.(e.pointerId);};canvas.onpointermove=e=>{if(!drawing||roomRole!=='host'||!partyActiveStroke)return;const p=canvasPoint(canvas,e);partyActiveStroke.points.push({x:p.x/canvas.width,y:p.y/canvas.height});canvasCtx.lineTo(p.x,p.y);canvasCtx.strokeStyle=partyActiveStroke.color;canvasCtx.lineWidth=partyActiveStroke.size;canvasCtx.stroke();};canvas.onpointerup=canvas.onpointercancel=()=>{if(!drawing)return;drawing=false;partyActiveStroke=null;FB()?.submitPartyRoomDrawing?.(roomCode,roomStrokes).catch(console.warn);};}
  function paintPartyStrokes(strokes){if(!canvasCtx)return;const canvas=$('ggPartyCanvas');if(!canvas)return;canvasCtx.clearRect(0,0,canvas.width,canvas.height);canvasCtx.fillStyle='#fff';canvasCtx.fillRect(0,0,canvas.width,canvas.height);(Array.isArray(strokes)?strokes:[]).forEach(line=>{const pts=Array.isArray(line.points)?line.points:[];if(!pts.length)return;canvasCtx.beginPath();canvasCtx.strokeStyle=line.color||'#172033';canvasCtx.lineWidth=Number(line.size)||4;canvasCtx.lineCap='round';canvasCtx.lineJoin='round';canvasCtx.moveTo(pts[0].x*canvas.width,pts[0].y*canvas.height);pts.slice(1).forEach(p=>canvasCtx.lineTo(p.x*canvas.width,p.y*canvas.height));canvasCtx.stroke();});roomStrokes=Array.isArray(strokes)?strokes:[];}
  function clearPartyCanvas(){const canvas=$('ggPartyCanvas');if(canvas&&canvasCtx){canvasCtx.clearRect(0,0,canvas.width,canvas.height);canvasCtx.fillStyle='#fff';canvasCtx.fillRect(0,0,canvas.width,canvas.height);}roomStrokes=[];FB()?.submitPartyRoomDrawing?.(roomCode,[]).catch(()=>{});}
  async function leaveParty(){if(partyClock){clearInterval(partyClock);partyClock=null;}if(roomUnsub){roomUnsub();roomUnsub=null;}try{await FB()?.leavePartyRoom?.(roomCode);}catch(e){console.warn(e);}sessionStorage.removeItem('ggPartySecret:'+roomCode);roomCode='';roomData=null;roomSecret='';try{sessionStorage.removeItem('ggPartyReconnect');}catch{}$('ggPartyRoomPanel').classList.add('gg-hidden');showScreen('homeScreen');}

  async function shareResultCard(score,correct,total,label){
    const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1080;const ctx=canvas.getContext('2d');
    const gradient=ctx.createLinearGradient(0,0,1080,1080);gradient.addColorStop(0,'#101b2d');gradient.addColorStop(.55,'#102e32');gradient.addColorStop(1,'#241a3a');ctx.fillStyle=gradient;ctx.fillRect(0,0,1080,1080);
    ctx.strokeStyle='rgba(116,239,185,.5)';ctx.lineWidth=3;ctx.strokeRect(46,46,988,988);
    ctx.fillStyle='#75efb6';ctx.font='800 34px Manrope,Arial';ctx.fillText('GAME GUESS',90,145);
    ctx.fillStyle='#ffffff';ctx.font='900 72px Manrope,Arial';ctx.fillText(label,90,280,900);
    ctx.fillStyle='#75efb6';ctx.font='900 190px Manrope,Arial';ctx.fillText(String(score),90,570);
    ctx.fillStyle='rgba(255,255,255,.85)';ctx.font='600 42px Manrope,Arial';ctx.fillText('PONTOS',95,640);
    ctx.fillStyle='#ffffff';ctx.font='700 48px Manrope,Arial';ctx.fillText(`${correct} de ${total} acertos`,90,770);
    ctx.fillStyle='rgba(255,255,255,.65)';ctx.font='500 28px Manrope,Arial';ctx.fillText(new Date().toLocaleDateString('pt-BR'),90,910);ctx.fillText('Jogue. Descubra. Repita.',90,960);
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob){shareText(`Game Guess • ${label} • ${score} pontos`);return;}
    const file=new File([blob],'game-guess-resultado.png',{type:'image/png'});
    if(navigator.canShare?.({files:[file]})&&navigator.share){try{await navigator.share({files:[file],title:'Meu resultado no Game Guess'});return;}catch(e){if(e?.name==='AbortError')return;}}
    const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='game-guess-resultado.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);toast('Card gerado','A imagem do seu resultado foi salva.');
  }
  function shareText(text){if(navigator.share)navigator.share({text}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(text).then(()=>toast('Copiado','Texto copiado para compartilhar.')).catch(()=>toast('Compartilhar',text));else toast('Compartilhar',text);}
  function shareDaily(){const profile=CORE()?.getProfile?.()||{};const best=Math.max(Number(profile.ggDailyBest||0),Number(localStorage.getItem('ggDailyBest:'+todayKey())||0));shareText(`⚡ Desafio Global do Dia — Game Guess\n⭐ Meu melhor resultado: ${best} pontos\nVocê consegue fazer melhor?`);}
  function init(){ensureScreens();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
  window.GameGuessNewGames={openGuess:()=>startGuess('normal'),openDaily:()=>startGuess('daily'),openDrawing,openTermo:startTermo,openParty,version:'20.0.0'};
})();
