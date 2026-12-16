(() => {
'use strict';
const $=id=>document.getElementById(id),core=()=>window.GameGuessCore,fb=()=>window.GameGuessFirebase;
const norm=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().replace(/\s+/g,' ');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;};
const WHO=[
{a:'Mario',aliases:['Super Mario'],h:['Sou um encanador que costuma vestir vermelho.','Minha missão envolve resgatar a Princesa Peach.','Sou o mascote mais famoso da Nintendo.']},
{a:'Sonic',aliases:['Sonic the Hedgehog'],h:['Sou conhecido por minha velocidade.','Meu maior rival costuma ser o Dr. Eggman.','Sou o ouriço azul da SEGA.']},
{a:'Link',aliases:['Hero of Time'],h:['Minha jornada envolve uma princesa e um reino em perigo.','Uso uma espada lendária e um escudo.','Sou o herói de The Legend of Zelda.']},
{a:'Pikachu',aliases:[],h:['Sou pequeno, amarelo e tenho bochechas elétricas.','Meu treinador mais conhecido é Ash.','Sou um Pokémon do tipo elétrico.']},
{a:'Kratos',aliases:['God of War'],h:['Meu passado é marcado por conflitos com deuses.','Luto com as Lâminas do Caos e o Machado Leviatã.','Sou o protagonista de God of War.']},
{a:'Lara Croft',aliases:['Lara'],h:['Sou arqueóloga e exploradora.','Minhas aventuras envolvem tumbas e artefatos antigos.','Sou a protagonista de Tomb Raider.']},
{a:'Master Chief',aliases:['Chefe Mestre','John 117'],h:['Sou um supersoldado de armadura verde.','Luto contra o Covenant e outras ameaças.','Sou o principal herói da série Halo.']},
{a:'Kirby',aliases:[],h:['Sou uma criatura pequena e simpática.','Consigo copiar habilidades ao engolir inimigos.','Sou a bolinha rosa da Nintendo.']},
{a:'Cloud Strife',aliases:['Cloud'],h:['Carrego uma espada enorme chamada Espada Destruidora.','Minha história está ligada à Shinra e a Sephiroth.','Sou o protagonista de Final Fantasy VII.']},
{a:'Samus Aran',aliases:['Samus'],h:['Exploro planetas usando uma armadura tecnológica.','Meu traje possui um canhão no braço.','Sou a caçadora de recompensas de Metroid.']},
{a:'Yoshi',aliases:[],h:['Sou um dinossauro amigável que ajuda um famoso encanador.','Posso engolir inimigos e transformá-los em ovos.','Sou o companheiro verde de Mario.']},
{a:'Pac-Man',aliases:['Pacman'],h:['Minha aventura acontece em labirintos.','Preciso fugir de fantasmas enquanto como pontos.','Sou o personagem amarelo clássico dos fliperamas.']},
{a:'Ryu',aliases:[],h:['Minha disciplina é o Ansatsuken.','Meus golpes mais conhecidos incluem Hadouken e Shoryuken.','Sou um dos protagonistas de Street Fighter.']},
{a:'Chun-Li',aliases:['Chun Li'],h:['Sou uma lutadora conhecida por meus chutes rápidos.','Uso braceletes com espinhos e uniforme azul.','Sou uma das personagens mais famosas de Street Fighter.']},
{a:'Steve',aliases:['Steve Minecraft','Minecraft Steve'],h:['Meu mundo é formado por blocos.','Posso minerar, construir e enfrentar criaturas à noite.','Sou o personagem padrão de Minecraft.']},
{a:'Donkey Kong',aliases:['DK'],h:['Sou um gorila muito forte.','Costumo usar uma gravata vermelha com minhas iniciais.','Sou o protagonista da franquia Donkey Kong.']},
{a:'Goku',aliases:['Son Goku'],h:['Minha origem está ligada aos Saiyajins.','Meu golpe mais conhecido é o Kamehameha.','Sou o protagonista de Dragon Ball.']},
{a:'Naruto',aliases:['Naruto Uzumaki'],h:['Meu sonho é liderar minha vila como Hokage.','Tenho uma raposa de nove caudas selada em mim.','Sou o protagonista de Naruto.']}
];
const CONNECTIONS=[
{g:'Personagens da Nintendo',w:['Mario','Link','Kirby','Samus'],o:['Personagens da Nintendo','Vilões de Sonic','Jogos de terror','Capitais europeias'],e:'Todos são protagonistas ou heróis de franquias da Nintendo.'},
{g:'Jogos de luta',w:['Street Fighter','Tekken','Mortal Kombat','The King of Fighters'],o:['Jogos de luta','Jogos de corrida','RPGs japoneses','Simuladores'],e:'As quatro franquias são conhecidas por seus combates.'},
{g:'Jogos de terror',w:['Resident Evil','Silent Hill','Outlast','Dead Space'],o:['Jogos de terror','Jogos de esporte','Plataformers','Jogos de fazenda'],e:'Todos são jogos de terror e sobrevivência.'},
{g:'Personagens de Dragon Ball',w:['Goku','Vegeta','Gohan','Broly'],o:['Personagens de Dragon Ball','Personagens de One Piece','Heróis da Marvel','Pilotos de corrida'],e:'Todos pertencem ao universo Dragon Ball.'},
{g:'Inimigos de Mario',w:['Goomba','Koopa Troopa','Boo','Piranha Plant'],o:['Inimigos de Mario','Pokémon iniciais','Personagens de Zelda','Lutadores de KOF'],e:'Todos são inimigos recorrentes da franquia Super Mario.'},
{g:'Criaturas de Minecraft',w:['Creeper','Enderman','Esqueleto','Zumbi'],o:['Criaturas de Minecraft','Personagens de Sonic','Chefes de Zelda','Robôs de ficção'],e:'Todos são criaturas encontradas em Minecraft.'},
{g:'Clássicos de arcade',w:['Pac-Man','Galaga','Donkey Kong','Space Invaders'],o:['Clássicos de arcade','Jogos de tabuleiro','RPGs ocidentais','Jogos de futebol'],e:'Todos fizeram história nos fliperamas.'},
{g:'Heróis de PlayStation',w:['Kratos','Aloy','Nathan Drake','Ratchet'],o:['Heróis de PlayStation','Personagens da Nintendo','Vilões de terror','Mascotes da SEGA'],e:'Todos são protagonistas de franquias associadas ao PlayStation.'},
{g:'Pokémon de Kanto',w:['Bulbasaur','Charmander','Squirtle','Venusaur'],o:['Pokémon de Kanto','Pokémon lendários','Digimons','Personagens de anime'],e:'Todos são Pokémon da região de Kanto.'},
{g:'Itens de Zelda',w:['Master Sword','Hylian Shield','Hookshot','Ocarina'],o:['Itens de Zelda','Armas de Halo','Itens de Minecraft','Golpes de Street Fighter'],e:'Todos são itens marcantes de The Legend of Zelda.'},
{g:'Empresas de games',w:['Nintendo','SEGA','Capcom','Bandai Namco'],o:['Empresas de games','Plataformas de streaming','Estúdios de cinema','Fabricantes de carros'],e:'Todas são empresas conhecidas por desenvolver ou publicar videogames.'},
{g:'Cidades de GTA',w:['Los Santos','Liberty City','Vice City','San Fierro'],o:['Cidades de GTA','Mapas de Minecraft','Regiões de Pokémon','Planetas de Halo'],e:'Todas são cidades ou locais urbanos da franquia Grand Theft Auto.'},
{g:'Personagens de Naruto',w:['Naruto','Sasuke','Sakura','Kakashi'],o:['Personagens de Naruto','Personagens de Bleach','Heróis de RPG','Lutadores de Tekken'],e:'Todos são personagens centrais de Naruto.'},
{g:'Franquias de corrida',w:['Gran Turismo','Forza Motorsport','Mario Kart','Need for Speed'],o:['Franquias de corrida','Jogos de luta','Jogos de terror','Jogos de estratégia'],e:'Todas têm velocidade e condução como foco principal.'},
{g:'Armas de Halo',w:['MA5','Needler','Energy Sword','Battle Rifle'],o:['Armas de Halo','Itens de Zelda','Armas de Fortnite','Personagens de KOF'],e:'Todas são armas conhecidas do universo Halo.'},
{g:'Universos da Valve',w:['Half-Life','Portal','Left 4 Dead','Counter-Strike'],o:['Jogos da Valve','Jogos da SEGA','Jogos da Nintendo','Jogos da Capcom'],e:'Todos são jogos da Valve ou franquias publicadas por ela.'}
];
const state={who:{items:[],i:0,score:0,correct:0,hints:1,attempts:0,resolved:false,awarded:false},connection:{items:[],i:0,score:0,correct:0,streak:0,bestStreak:0,hintsUsed:0,resolved:false,awarded:false}};
function show(id){core()?.showScreen?.(id);}
function toast(t,m,type){core()?.toast?.(t,m,type||'');}
function createScreen(id,title,eyebrow,desc,kind){
 if($(id))return;
 const section=document.createElement('section');section.id=id;section.className='screen ggv26-game-screen';
 section.innerHTML='<div class="ggv26-screen-head"><button class="back-link" type="button" data-v26-home>← Biblioteca</button><div><p class="ggv26-eyebrow">'+eyebrow+'</p><h2>'+title+'</h2><p>'+desc+'</p></div></div><div class="ggv26-game-wrap"><div class="ggv26-game-top"><span data-v26-round>Rodada 1/10</span><span data-v26-score>⭐ 0 pontos</span><span data-v26-progress>0 acertos</span></div><div class="ggv26-game-panel" data-v26-panel></div><div class="ggv26-feedback" data-v26-feedback>Prepare-se para jogar.</div><div class="ggv26-game-actions" data-v26-actions></div><div class="ggv26-summary" data-v26-summary hidden></div><div class="ggv26-finish-actions" data-v26-finish hidden><button class="primary-btn" type="button" data-v26-replay>JOGAR NOVAMENTE</button><button class="secondary-btn" type="button" data-v26-home>VOLTAR À BIBLIOTECA</button></div></div>';
 const anchor=$('ggPartyScreen')||$('ggDrawScreen')||$('ggTermoScreen')||$('ggGuessScreen');if(anchor)anchor.insertAdjacentElement('afterend',section);else $('homeScreen')?.insertAdjacentElement('afterend',section);
 section.querySelectorAll('[data-v26-home]').forEach(b=>b.addEventListener('click',()=>show('homeScreen')));
 section.querySelector('[data-v26-replay]').addEventListener('click',()=>open(kind));
}
function createScreens(){createScreen('ggV26WhoScreen','Quem sou eu?','🕵️ DESAFIO DE PERSONAGENS','Use pistas para descobrir quem está escondido. Cada dica extra reduz a pontuação.','who');createScreen('ggV26ConnectionScreen','Conexão','🧩 ENCONTRE O ELO','Quatro palavras, uma relação. Descubra o que elas têm em comum.','connection');}
function addHomeCards(){
 const hub=$('ggNewHub'),grid=hub?.querySelector('.gg-new-grid');if(!hub||!grid||$('ggV26WhoCard'))return;
 const imageCard=$('ggOpenGuess')?.closest('.gg-new-card');
 if(imageCard){const h=imageCard.querySelector('h3'),p=imageCard.querySelector('p');if(h)h.textContent='Imagem Misteriosa';if(p)p.textContent='Descubra o videogame pela imagem, plataforma, ano e pistas progressivas.';const title=$('ggGuessScreen')?.querySelector('.gg-screen-head h2');if(title)title.textContent='🖼️ Imagem Misteriosa';}
 [{id:'ggV26WhoCard',icon:'🕵️',title:'Quem sou eu?',desc:'Descubra personagens com pistas progressivas. Quanto menos dicas, mais pontos.',kind:'who',label:'JOGAR AGORA'},{id:'ggV26ConnectionCard',icon:'🧩',title:'Conexão',desc:'Encontre o elo entre quatro palavras e escolha a categoria que conecta todas.',kind:'connection',label:'DESCOBRIR CONEXÃO'}].forEach(x=>{const card=document.createElement('article');card.id=x.id;card.className='gg-new-card gg-v26-new-card';card.innerHTML='<span class="gg-new-icon">'+x.icon+'</span><h3>'+x.title+'</h3><p>'+x.desc+'</p><button class="primary-btn" type="button">'+x.label+'</button>';card.querySelector('button').addEventListener('click',()=>open(x.kind));grid.appendChild(card);});
}
function root(kind){return $(kind==='who'?'ggV26WhoScreen':'ggV26ConnectionScreen');}
function update(kind){const s=state[kind],r=root(kind);r.querySelector('[data-v26-round]').textContent='Rodada '+Math.min(s.i+1,s.items.length)+'/'+s.items.length;r.querySelector('[data-v26-score]').textContent='⭐ '+s.score.toLocaleString('pt-BR')+' pontos';r.querySelector('[data-v26-progress]').textContent=s.correct+' acertos';}
function feedback(kind,msg,cls){const el=root(kind).querySelector('[data-v26-feedback]');el.textContent=msg;el.className='ggv26-feedback '+(cls||'');core()?.announce?.(msg);}
function award(kind){
 const s=state[kind];if(s.awarded)return;s.awarded=true;const total=s.items.length,xp=Math.max(0,Math.round(s.score+s.correct*12)),p=core()?.getProfile?.()||{};
 p.ggGlobalXP=Number(p.ggGlobalXP||0)+xp;p.gamesPlayed=Number(p.gamesPlayed||0)+1;if(s.correct>0)p.gamesWon=Number(p.gamesWon||0)+1;p.highScore=Math.max(Number(p.highScore||0),s.score);
 const coins=window.GameGuessScoring?.pointsToCoinReward?.(s.score,'normal')||Math.max(1,Math.floor(s.score/100));p.coins=Number(p.coins||0)+coins;
 window.GameGuessRanked?.record?.(p,{kind:'multiverse',score:s.score,mode:kind==='who'?'who-am-i':'connection',universe:'games',challenge:kind==='who'?'who-am-i':'game-connection',difficulty:'normal',correct:s.correct,wrong:total-s.correct,won:s.correct>0});
 core()?.replaceProfile?.(p);core()?.saveProfile?.();
 if(kind==='who'&&s.correct===total)window.GameGuessAchievements?.unlockAchievement?.('gg_who_perfect');
 if(kind==='connection'&&s.correct===total)window.GameGuessAchievements?.unlockAchievement?.('gg_connection_perfect');
 if(kind==='connection'&&s.bestStreak>=5)window.GameGuessAchievements?.unlockAchievement?.('gg_connection_streak');
 fb()?.syncLocalProfile?.(core()?.getProfile?.()||p)?.catch?.(e=>console.warn('V26 sync:',e));toast('Progressão atualizada','+'+xp+' XP e +'+coins+' moedas.','achievement');
}
function finish(kind){
 const s=state[kind];if(s.awarded)return;award(kind);const r=root(kind),summary=r.querySelector('[data-v26-summary]'),pct=Math.round(s.correct/Math.max(1,s.items.length)*100);
 summary.innerHTML='<div class="ggv26-result-icon">'+(kind==='who'?'🕵️':'🧩')+'</div><p class="ggv26-eyebrow">DESAFIO CONCLUÍDO</p><h2>'+(kind==='who'?'Quem sou eu?':'Conexão')+'</h2><strong class="ggv26-result-score">'+s.score.toLocaleString('pt-BR')+'</strong><span class="ggv26-result-label">PONTOS</span><div class="ggv26-result-stats"><div><b>'+s.correct+'/'+s.items.length+'</b><span>Acertos</span></div><div><b>'+pct+'%</b><span>Precisão</span></div></div><p>'+(pct===100?'Perfeito! Você dominou todas as rodadas.':'Boa partida! Jogue novamente para superar seu recorde.')+'</p><button type="button" class="primary-btn" data-v26-share>COMPARTILHAR RESULTADO</button>';
 summary.hidden=false;summary.querySelector('[data-v26-share]')?.addEventListener('click',()=>{const text=`Game Guess • ${kind==='who'?'Quem sou eu?':'Conexão'} • ${s.score} pontos • ${s.correct}/${s.items.length} acertos`;if(navigator.share)navigator.share({text}).catch(()=>{});else navigator.clipboard?.writeText(text).then(()=>toast('Resultado copiado','Compartilhe sua pontuação.'));});r.querySelector('[data-v26-panel]').hidden=true;r.querySelector('[data-v26-actions]').hidden=true;r.querySelector('[data-v26-finish]').hidden=false;update(kind);
}
function renderWho(){
 const s=state.who,item=s.items[s.i],r=root('who');if(!item)return finish('who');update('who');
 const panel=r.querySelector('[data-v26-panel]');panel.hidden=false;panel.innerHTML='<div class="ggv26-prompt"><span>QUEM ESTÁ ESCONDIDO?</span><h3>Descubra o personagem</h3><p>Você pode pedir até três pistas e tentar até duas vezes.</p></div><div class="ggv26-hints">'+item.h.slice(0,s.hints).map((v,i)=>'<div class="ggv26-hint"><b>'+(i+1)+'</b><span>'+esc(v)+'</span></div>').join('')+'</div><label class="ggv26-answer-label" for="ggV26WhoAnswer">Sua resposta</label><div class="ggv26-answer-row"><input id="ggV26WhoAnswer" maxlength="70" autocomplete="off" placeholder="Digite o nome do personagem"><button class="primary-btn" type="button" data-v26-submit>RESPONDER</button></div>';
 const actions=r.querySelector('[data-v26-actions]');actions.hidden=false;actions.innerHTML='<button class="secondary-btn" type="button" data-v26-hint>REVELAR PRÓXIMA DICA</button><button class="secondary-btn" type="button" data-v26-reveal>REVELAR RESPOSTA</button>';
 feedback('who','Dica 1 liberada. Boa sorte!');panel.querySelector('[data-v26-submit]').addEventListener('click',submitWho);panel.querySelector('#ggV26WhoAnswer').addEventListener('keydown',e=>{if(e.key==='Enter')submitWho();});
 actions.querySelector('[data-v26-hint]').addEventListener('click',revealHint);actions.querySelector('[data-v26-reveal]').addEventListener('click',()=>resolveWho(false,true));
}
function revealHint(){const s=state.who;if(s.resolved)return;if(s.hints>=3)return toast('Pistas','Você já revelou todas as pistas.');s.hints++;const item=s.items[s.i],list=root('who').querySelector('.ggv26-hints');list.insertAdjacentHTML('beforeend','<div class="ggv26-hint"><b>'+s.hints+'</b><span>'+esc(item.h[s.hints-1])+'</span></div>');if(s.hints===3)root('who').querySelector('[data-v26-hint]').disabled=true;}
function submitWho(){
 const s=state.who;if(s.resolved)return;const input=$('ggV26WhoAnswer'),answer=norm(input.value);if(!answer){toast('Sua resposta','Digite um nome antes de enviar.');input.focus();return;}
 const item=s.items[s.i],accepted=[item.a,...item.aliases].map(norm);
 if(accepted.some(x=>x===answer||x.replace(/\s/g,'')===answer.replace(/\s/g,'')))return resolveWho(true,false);
 s.attempts++;feedback('who',s.attempts>=2?'Duas tentativas usadas. Veja a resposta e siga para a próxima rodada.':'Ainda não! Tente outra vez ou revele mais uma pista.','is-wrong');
 if(s.attempts>=2)resolveWho(false,true);else{input.value='';input.focus();}
}
function resolveWho(correct,revealed){
 const s=state.who;if(s.resolved)return;s.resolved=true;const item=s.items[s.i],points=correct?(s.hints===1?100:s.hints===2?70:40):0;s.score+=points;if(correct)s.correct++;
 feedback('who',correct?'✅ Acertou! +'+points+' pontos.':(revealed?'Resposta revelada: ':'Resposta: ')+item.a,correct?'is-correct':'is-wrong');
 const input=$('ggV26WhoAnswer');if(input)input.disabled=true;root('who').querySelector('[data-v26-submit]').disabled=true;root('who').querySelector('[data-v26-hint]').disabled=true;
 const actions=root('who').querySelector('[data-v26-actions]');actions.innerHTML='<button class="primary-btn" type="button" data-v26-continue>PRÓXIMA RODADA →</button>';actions.querySelector('button').addEventListener('click',nextWho);update('who');
}
function nextWho(){const s=state.who;s.i++;s.hints=1;s.attempts=0;s.resolved=false;if(s.i>=s.items.length)return finish('who');renderWho();}
function renderConnection(){
 const s=state.connection,item=s.items[s.i],r=root('connection');if(!item)return finish('connection');update('connection');
 const panel=r.querySelector('[data-v26-panel]');panel.hidden=false;panel.innerHTML='<div class="ggv26-prompt"><span>QUAL É A CONEXÃO?</span><h3>Encontre o elo entre as quatro palavras</h3><p>Escolha a categoria que explica todas as opções.</p></div><div class="ggv26-connection-tiles">'+item.w.map(x=>'<div>'+esc(x)+'</div>').join('')+'</div><div class="ggv26-connection-options">'+shuffle(item.o).map(x=>'<button class="ggv26-connection-option" type="button" data-v26-option="'+esc(x)+'">'+esc(x)+'</button>').join('')+'</div>';
 const actions=r.querySelector('[data-v26-actions]');actions.hidden=false;actions.innerHTML='<span class="ggv26-tip">Atenção aos detalhes. Só existe uma relação correta.</span><button class="secondary-btn" type="button" data-v26-connection-hint>REVELAR PISTA</button>';feedback('connection','Escolha uma conexão para continuar.');actions.querySelector('[data-v26-connection-hint]').addEventListener('click',revealConnectionHint);
 panel.querySelectorAll('[data-v26-option]').forEach(b=>b.addEventListener('click',()=>resolveConnection(b.dataset.v26Option)));
}
function revealConnectionHint(){const s=state.connection;if(s.resolved||s.hintsUsed>=2)return;const item=s.items[s.i];s.hintsUsed++;const r=root('connection');const actions=r.querySelector('[data-v26-actions]');const button=actions.querySelector('[data-v26-connection-hint]');const words=String(item.g||'').split(/\s+/);const masked=words.map((w,i)=>i===0?w[0]+'•'.repeat(Math.max(0,w.length-1)):'•'.repeat(w.length)).join(' ');const msg=s.hintsUsed===1?`Pista 1: pense na área geral da relação. ${/personagens|heróis/i.test(item.g)?'São personagens ou heróis.':/jogos|franquias/i.test(item.g)?'São títulos ou franquias de jogos.':/empresas/i.test(item.g)?'São empresas do setor de games.':'A conexão pertence ao universo dos videogames.'}`:`Pista 2: o rótulo da conexão se parece com “${masked}”.`;feedback('connection',msg);if(button){button.textContent=s.hintsUsed===1?'REVELAR ÚLTIMA PISTA':'PISTAS ESGOTADAS';button.disabled=s.hintsUsed>=2;}core()?.announce?.(msg);}
function resolveConnection(selected){
 const s=state.connection;if(s.resolved)return;s.resolved=true;const item=s.items[s.i],correct=norm(selected)===norm(item.g);let points=0;
 if(correct){s.correct++;s.streak++;s.bestStreak=Math.max(s.bestStreak,s.streak);points=(s.hintsUsed===0?100:s.hintsUsed===1?70:40)+Math.min(20,Math.max(0,s.streak-1)*4);s.score+=points;}else s.streak=0;
 feedback('connection',correct?'✅ '+item.e+' +'+points+' pontos.':'❌ A conexão era: '+item.g+'. '+item.e,correct?'is-correct':'is-wrong');
 const r=root('connection');r.querySelectorAll('[data-v26-option]').forEach(b=>{b.disabled=true;if(norm(b.dataset.v26Option)===norm(item.g))b.classList.add('is-correct');else if(norm(b.dataset.v26Option)===norm(selected)&&!correct)b.classList.add('is-wrong');});
 const actions=r.querySelector('[data-v26-actions]');actions.innerHTML='<button class="primary-btn" type="button" data-v26-continue>PRÓXIMA RODADA →</button>';actions.querySelector('button').addEventListener('click',nextConnection);update('connection');
}
function nextConnection(){const s=state.connection;s.i++;s.hintsUsed=0;s.resolved=false;if(s.i>=s.items.length)return finish('connection');renderConnection();}
function open(kind){
 if(kind==='who'){state.who={items:shuffle(WHO).slice(0,10),i:0,score:0,correct:0,hints:1,attempts:0,resolved:false,awarded:false};const r=root('who');r.querySelector('[data-v26-summary]').hidden=true;r.querySelector('[data-v26-finish]').hidden=true;r.querySelector('[data-v26-actions]').hidden=false;show('ggV26WhoScreen');renderWho();}
 else{state.connection={items:shuffle(CONNECTIONS).slice(0,10),i:0,score:0,correct:0,streak:0,bestStreak:0,hintsUsed:0,resolved:false,awarded:false};const r=root('connection');r.querySelector('[data-v26-summary]').hidden=true;r.querySelector('[data-v26-finish]').hidden=true;r.querySelector('[data-v26-actions]').hidden=false;show('ggV26ConnectionScreen');renderConnection();}
}
function init(){
 if(!$('homeScreen'))return;createScreens();addHomeCards();
 const observer=new MutationObserver(()=>{if($('ggNewHub')&&!$('ggV26WhoCard'))addHomeCards();});observer.observe(document.body,{childList:true,subtree:true});
 window.GameGuessExperienceV26={version:'26.0.0',openWhoAmI:()=>open('who'),openConnection:()=>open('connection'),banks:{who:WHO.length,connection:CONNECTIONS.length}};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();