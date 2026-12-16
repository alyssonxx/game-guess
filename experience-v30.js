(() => {
'use strict';
const $=id=>document.getElementById(id), CORE=()=>window.GameGuessCore, CH=()=>window.GameGuessChallenges, SE=()=>window.GameGuessSeasons;
const norm=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().replace(/\s+/g,' ');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;};
let observer=null,filter='Todos',query='',favorites=new Set(),memory=null,memoryTimer=null,truth=null;

const SYMBOLS=[['🎮','Controle'],['🍄','Cogumelo'],['🗡️','Espada'],['🧩','Quebra-cabeça'],['👾','Alien'],['🏎️','Corrida'],['💎','Joia'],['🪙','Moeda'],['🧟','Zumbi'],['⚡','Raio'],['🐉','Dragão'],['🛡️','Escudo'],['🚀','Foguete'],['🎯','Alvo'],['🧙','Mago'],['🌟','Estrela'],['🦊','Raposa'],['🤖','Robô']];
const FACTS=[
{text:'Mario apareceu pela primeira vez no jogo Donkey Kong, de 1981.',a:true,e:'Verdade. O personagem surgiu como Jumpman no arcade Donkey Kong, antes de ganhar o nome Mario.'},
{text:'Sonic the Hedgehog estreou em 1991 no Mega Drive.',a:true,e:'Verdade. O primeiro jogo do ouriço azul chegou ao Mega Drive em 1991.'},
{text:'Tetris foi criado originalmente por uma equipe da Nintendo.',a:false,e:'Mito. Tetris foi criado por Alexey Pajitnov, na União Soviética, em 1984.'},
{text:'O primeiro The Legend of Zelda foi lançado em 1986 no Japão.',a:true,e:'Verdade. A aventura estreou no Japão em 1986, no Famicom Disk System.'},
{text:'Minecraft foi lançado originalmente como um jogo de corrida.',a:false,e:'Mito. Minecraft nasceu como um jogo de construção e sobrevivência em mundo de blocos.'},
{text:'Pac-Man foi criado pela Namco e chegou aos fliperamas em 1980.',a:true,e:'Verdade. Pac-Man foi desenvolvido pela Namco e se tornou um fenômeno dos arcades em 1980.'},
{text:'Street Fighter II ajudou a popularizar os jogos de luta competitivos nos fliperamas.',a:true,e:'Verdade. Street Fighter II foi decisivo para a popularização dos jogos de luta competitivos.'},
{text:'Portal é uma franquia desenvolvida originalmente pela Ubisoft.',a:false,e:'Mito. Portal foi desenvolvido pela Valve e ficou conhecido por seus quebra-cabeças com portais.'},
{text:'Samus Aran é a protagonista da série Metroid.',a:true,e:'Verdade. Samus Aran é a caçadora de recompensas que protagoniza Metroid.'},
{text:'Pikachu é um Pokémon do tipo água.',a:false,e:'Mito. Pikachu é do tipo elétrico.'},
{text:'The Witcher 3: Wild Hunt tem Geralt de Rívia como protagonista.',a:true,e:'Verdade. O RPG acompanha Geralt em sua busca por Ciri e em diversos contratos.'},
{text:'Donkey Kong Country foi lançado originalmente para o Super Nintendo.',a:true,e:'Verdade. O jogo da Rare estreou no Super Nintendo em 1994.'},
{text:'Master Chief é o protagonista da franquia Halo.',a:true,e:'Verdade. O supersoldado John-117, conhecido como Master Chief, é o principal personagem da série.'},
{text:'Final Fantasy VII original foi lançado primeiro para Nintendo 64.',a:false,e:'Mito. O jogo original foi lançado para PlayStation em 1997.'},
{text:'A série Pokémon começou com jogos lançados para Game Boy.',a:true,e:'Verdade. Pokémon Red e Green estrearam no Japão para Game Boy em 1996.'},
{text:'Lara Croft pertence à franquia Uncharted.',a:false,e:'Mito. Lara Croft é a protagonista de Tomb Raider; Uncharted acompanha Nathan Drake.'},
{text:'A Valve é a empresa responsável por Half-Life e Counter-Strike.',a:true,e:'Verdade. Half-Life e Counter-Strike fazem parte do catálogo da Valve.'},
{text:'O primeiro jogo de God of War foi lançado em 2005 para PlayStation 2.',a:true,e:'Verdade. O primeiro God of War chegou ao PlayStation 2 em 2005.'},
{text:'Kirby é conhecido por copiar habilidades ao engolir inimigos.',a:true,e:'Verdade. Copiar poderes é uma das marcas da série Kirby.'},
{text:'O protagonista recorrente de The Legend of Zelda é Ganondorf.',a:false,e:'Mito. O protagonista recorrente é Link; Ganondorf costuma ser um dos principais antagonistas.'}
];

function registerAchievement(id,icon,title,desc){
 const a=window.GameGuessAchievements?.ACHIEVEMENTS;
 if(a&&!a[id])a[id]={id,icon,title,desc,category:'modes',threshold:1,type:'manual'};
}
function navigate(id){CORE()?.showScreen?.(id);window.scrollTo({top:0,behavior:'smooth'});}
function newScreen(id,title,description,icon,markup){
 if($(id))return $(id);
 const el=document.createElement('section');el.id=id;el.className='screen ggv30-game-screen';
 el.innerHTML='<div class="ggv30-screen-head"><button class="ggv30-back" type="button" data-v30-home>← Biblioteca</button><div><span class="ggv30-eyebrow">'+icon+' GAME GUESS ARCADE</span><h2>'+title+'</h2><p>'+description+'</p></div></div><div class="ggv30-game-panel">'+markup+'</div>';
 const anchor=$('ggPartyScreen')||$('ggV26ConnectionScreen')||$('ggGuessScreen')||$('homeScreen');anchor.insertAdjacentElement('afterend',el);
 el.querySelector('[data-v30-home]').addEventListener('click',()=>navigate('homeScreen'));
 return el;
}

function createGames(){
 const m=newScreen('ggV30MemoryScreen','Memória Gamer','Encontre todos os pares e vença seu próprio recorde.','🧠',
 '<div class="ggv30-game-intro"><span class="ggv30-game-icon">🧠</span><div><h3>Treine sua memória</h3><p>Escolha o tamanho do desafio. Menos movimentos e menos tempo rendem mais pontos.</p></div></div>'+
 '<div class="ggv30-difficulty" aria-label="Dificuldade"><button type="button" data-pairs="6"><b>Fácil</b><small>6 pares</small></button><button type="button" data-pairs="8" class="is-selected"><b>Normal</b><small>8 pares</small></button><button type="button" data-pairs="12"><b>Difícil</b><small>12 pares • 6×4</small></button></div>'+
 '<div class="ggv30-memory-meta" id="ggV30MemoryMeta" hidden></div><div class="ggv30-memory-board" id="ggV30MemoryBoard" aria-label="Tabuleiro da memória"></div>'+
 '<p class="ggv30-feedback" id="ggV30MemoryFeedback">Escolha uma dificuldade para começar.</p>'+
 '<div class="ggv30-actions"><button class="ggv30-primary" id="ggV30MemoryStart" type="button">COMEÇAR PARTIDA</button><button class="ggv30-secondary" id="ggV30MemoryAgain" type="button" hidden>JOGAR NOVAMENTE</button><button class="ggv30-secondary" type="button" data-v30-home>VOLTAR</button></div><div class="ggv30-result" id="ggV30MemoryResult" hidden></div>');
 const t=newScreen('ggV30TruthScreen','Mito ou Verdade?','Teste seu conhecimento sobre videogames em dez afirmações.','⚡',
 '<div class="ggv30-game-intro"><span class="ggv30-game-icon">⚡</span><div><h3>Você conhece os games?</h3><p>Leia cada afirmação, escolha mito ou verdade e confira a explicação.</p></div></div>'+
 '<div class="ggv30-truth-meta" id="ggV30TruthMeta"><span>10 rodadas</span><span>⭐ 0 pontos</span><span>🔥 0 sequência</span></div>'+
 '<div class="ggv30-truth-card" id="ggV30TruthCard"><span class="ggv30-eyebrow">PRONTO PARA JOGAR?</span><h3>De clássicos a lançamentos, mostre o quanto você sabe.</h3><p>Uma afirmação por rodada. Você recebe a explicação após responder.</p></div>'+
 '<div class="ggv30-truth-options" id="ggV30TruthOptions"><button class="ggv30-secondary" id="ggV30TruthStart" type="button">INICIAR DESAFIO</button></div>'+
 '<p class="ggv30-feedback" id="ggV30TruthFeedback">Prepare-se para dez rodadas.</p>'+
 '<div class="ggv30-actions"><button class="ggv30-secondary" id="ggV30TruthNext" type="button" hidden>PRÓXIMA RODADA →</button><button class="ggv30-secondary" type="button" data-v30-home>VOLTAR À BIBLIOTECA</button></div><div class="ggv30-result" id="ggV30TruthResult" hidden></div>');
 m.querySelectorAll('[data-pairs]').forEach(b=>b.addEventListener('click',()=>{
   m.querySelectorAll('[data-pairs]').forEach(x=>x.classList.toggle('is-selected',x===b));
   if(memory)startMemory(Number(b.dataset.pairs));
   else $('ggV30MemoryFeedback').textContent='Dificuldade selecionada. Clique em Começar partida.';
   memory={pairs:Number(b.dataset.pairs)};
 }));
 m.querySelector('#ggV30MemoryStart').addEventListener('click',()=>startMemory(memory?.pairs||8));
 m.querySelector('#ggV30MemoryAgain').addEventListener('click',()=>startMemory(memory?.pairs||8));
 m.querySelector('#ggV30MemoryBoard').addEventListener('click',e=>{const b=e.target.closest('[data-memory-index]');if(b)flipMemory(Number(b.dataset.memoryIndex));});
 m.querySelectorAll('[data-v30-home]').forEach(b=>b.addEventListener('click',()=>{stopMemory();memory=null;}));
 t.querySelector('#ggV30TruthStart').addEventListener('click',startTruth);
 t.querySelector('#ggV30TruthNext').addEventListener('click',nextTruth);
 t.querySelectorAll('[data-v30-home]').forEach(b=>b.addEventListener('click',()=>{truth=null;}));
}

function addCards(){
 const grid=$('ggNewHub')?.querySelector('.gg-new-grid');if(!grid)return;
 [
 {id:'ggV30MemoryCard',icon:'🧠',title:'Memória Gamer',desc:'Encontre pares de símbolos inspirados nos videogames. Três dificuldades e recordes.',run:openMemory},
 {id:'ggV30TruthCard',icon:'⚡',title:'Mito ou Verdade?',desc:'Dez afirmações sobre jogos, personagens e história dos videogames.',run:openTruth}
 ].forEach(x=>{
  if($(x.id))return;
  const card=document.createElement('article');card.id=x.id;card.className='gg-new-card ggv30-new-card';
  card.innerHTML='<span class="gg-new-icon">'+x.icon+'</span><h3>'+x.title+'</h3><p>'+x.desc+'</p><button class="primary-btn" type="button">JOGAR AGORA</button>';
  card.querySelector('button').addEventListener('click',x.run);grid.appendChild(card);
 });
 const imageCard=$('ggOpenGuess')?.closest('.gg-new-card');
 if(imageCard){const h=imageCard.querySelector('h3'),p=imageCard.querySelector('p');if(h)h.textContent='Imagem Misteriosa';if(p)p.textContent='Descubra o videogame pela imagem e por pistas progressivas de plataforma, gênero e ano.';}
}
function openMemory(){
 navigate('ggV30MemoryScreen');stopMemory();
 const chosen=$('ggV30MemoryScreen').querySelector('[data-pairs].is-selected');
 startMemory(Number(chosen?.dataset.pairs||8));
}
function stopMemory(){if(memoryTimer)clearInterval(memoryTimer);memoryTimer=null;}
function renderMemory(){
 if(!memory)return;
 $('ggV30MemoryBoard').dataset.pairs=String(memory.pairs);
 $('ggV30MemoryBoard').innerHTML=memory.cards.map((c,i)=>{
  const visible=c.open||c.matched,label=c.matched?'Par encontrado: '+c.label:visible?c.label:'Carta fechada';
  return '<button class="ggv30-memory-card'+(c.matched?' is-matched':'')+(c.open?' is-open':'')+'" type="button" data-memory-index="'+i+'" aria-label="'+esc(label)+'" aria-pressed="'+(visible?'true':'false')+'"'+(c.matched?' disabled':'')+'><span class="ggv30-memory-back">?</span><span class="ggv30-memory-front">'+c.symbol+'</span></button>';
 }).join('');
}
function updateMemoryMeta(){
 if(!memory)return;
 const seconds=Math.floor((Date.now()-memory.startedAt)/1000);
 $('ggV30MemoryMeta').hidden=false;
 const best=memoryRecords()[String(memory.pairs)];
 $('ggV30MemoryMeta').innerHTML='<span>🧩 '+memory.matches+'/'+memory.pairs+' pares</span><span>↔ '+memory.moves+' movimentos</span><span>⏱ '+seconds+'s</span><span>🏅 Recorde: '+(best?`${best.seconds}s / ${best.moves} movimentos`:'Ainda não registrado')+'</span>';
}
function startMemory(pairs){
 stopMemory();pairs=Number(pairs)||8;
 const items=shuffle(SYMBOLS).slice(0,pairs);
 memory={pairs,cards:shuffle(items.flatMap(x=>[{symbol:x[0],label:x[1],open:false,matched:false},{symbol:x[0],label:x[1],open:false,matched:false}])),moves:0,matches:0,opened:[],locked:false,startedAt:Date.now(),finished:false,awarded:false};
 $('ggV30MemoryResult').hidden=true;$('ggV30MemoryAgain').hidden=true;$('ggV30MemoryStart').textContent='REINICIAR PARTIDA';
 $('ggV30MemoryFeedback').textContent='Encontre os pares iguais. Boa sorte!';$('ggV30MemoryFeedback').className='ggv30-feedback';
 updateMemoryMeta();renderMemory();memoryTimer=setInterval(updateMemoryMeta,500);
}
function flipMemory(index){
 if(!memory||memory.finished||memory.locked)return;
 const card=memory.cards[index];if(!card||card.open||card.matched)return;
 card.open=true;memory.opened.push(index);renderMemory();
 if(memory.opened.length<2)return;
 memory.moves++;memory.locked=true;
 const a=memory.cards[memory.opened[0]],b=memory.cards[memory.opened[1]];
 if(a.symbol===b.symbol){
  a.matched=true;b.matched=true;memory.matches++;memory.opened=[];memory.locked=false;
  $('ggV30MemoryFeedback').textContent='✅ Par encontrado! Continue assim.';CORE()?.announce?.('Par encontrado.');$('ggV30MemoryFeedback').className='ggv30-feedback is-good';
  renderMemory();updateMemoryMeta();if(memory.matches===memory.pairs){const completed=memory;setTimeout(()=>{if(memory===completed)finishMemory();},350);}
 }else{
  $('ggV30MemoryFeedback').textContent='Ainda não. Observe as posições e tente novamente.';CORE()?.announce?.('As cartas não combinam. Tente novamente.');$('ggV30MemoryFeedback').className='ggv30-feedback is-wrong';
  const current=memory;setTimeout(()=>{if(memory!==current||current.finished)return;current.cards[current.opened[0]].open=false;current.cards[current.opened[1]].open=false;current.opened=[];current.locked=false;renderMemory();updateMemoryMeta();},780);
 }
 updateMemoryMeta();
}
function miniDayKey(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function miniYesterday(day){const d=new Date(`${day}T12:00:00`);d.setDate(d.getDate()-1);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function grantMiniDailyBonus(mode){
 const key='ggV36MiniDaily',day=miniDayKey();let all={};try{all=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch{}
 const prev=all[mode]||{};if(prev.day===day)return {xp:0,streak:Number(prev.streak)||1,claimed:false};
 const streak=prev.day===miniYesterday(day)?Math.max(1,Number(prev.streak)||0)+1:1;
 all[mode]={day,streak};try{localStorage.setItem(key,JSON.stringify(all));}catch{}
 const p=CORE()?.getProfile?.()||{};p.ggGlobalXP=Number(p.ggGlobalXP||0)+50;p.minigameDailyStreaks={...(p.minigameDailyStreaks||{}),[mode]:streak};CORE()?.replaceProfile?.(p);CORE()?.saveProfile?.();window.GameGuessFirebase?.syncLocalProfile?.(CORE()?.getProfile?.()||p);
 return {xp:50,streak,claimed:true};
}
function copyMiniResult(text){
 const full=`🎮 Game Guess\n${text}\nJogue também!`;
 if(navigator.share){navigator.share({text:full}).catch(()=>{});return;}
 if(navigator.clipboard?.writeText){navigator.clipboard.writeText(full).then(()=>CORE()?.toast?.('Resultado copiado','Compartilhe sua pontuação.','achievement')).catch(()=>CORE()?.toast?.('Compartilhar',full));return;}
 CORE()?.toast?.('Resultado',full);
}
function memoryRecords(){try{return JSON.parse(localStorage.getItem('ggV36MemoryBest')||'{}')||{};}catch{return {};}}

function finishMemory(){
 if(!memory||memory.finished||memory.awarded)return;
 memory.finished=true;memory.awarded=true;stopMemory();
 const elapsed=Math.max(1,Math.floor((Date.now()-memory.startedAt)/1000));
 const score=Math.max(100,memory.pairs*160-memory.moves*12-elapsed*2),perfect=memory.moves===memory.pairs;
 const reward=awardGame({mode:'memory-gamer',score,correct:memory.pairs,total:memory.pairs});
 const daily=grantMiniDailyBonus('memory');reward.xp+=daily.xp;
 const records=memoryRecords(),recordKey=String(memory.pairs),previous=records[recordKey]||null;
 const isRecord=!previous||elapsed<Number(previous.seconds)|| (elapsed===Number(previous.seconds)&&memory.moves<Number(previous.moves||Infinity));
 if(isRecord){records[recordKey]={seconds:elapsed,moves:memory.moves,score,at:new Date().toISOString()};try{localStorage.setItem('ggV36MemoryBest',JSON.stringify(records));}catch{}}
 CORE()?.announce?.(`Memória concluída. ${memory.pairs} pares em ${elapsed} segundos. ${daily.claimed?'Bônus diário de 50 XP recebido.':''}`);
 $('ggV30MemoryFeedback').textContent=perfect?'🏆 Memória perfeita! Nenhum movimento desperdiçado.':'Desafio concluído. Tente reduzir seus movimentos.';
 $('ggV30MemoryFeedback').className='ggv30-feedback is-good';
 $('ggV30MemoryResult').hidden=false;
 const streakText=daily.claimed?`Bônus diário: +50 XP • sequência ${daily.streak} dia(s)`:`Sequência diária: ${daily.streak} dia(s)`;
 $('ggV30MemoryResult').innerHTML='<span class="ggv30-eyebrow">PARTIDA CONCLUÍDA</span><strong>'+score.toLocaleString('pt-BR')+' pts</strong><div><span>'+memory.pairs+' pares</span><span>'+memory.moves+' movimentos</span><span>'+elapsed+' segundos</span></div><p>+'+reward.xp+' XP • +'+reward.coins+' moedas</p><small>'+streakText+'</small>'+(isRecord?'<b class="ggv36-record">🏅 Novo recorde neste nível!</b>':'')+'<button class="ggv30-secondary" type="button" id="ggV36MemoryShare">COPIAR / COMPARTILHAR RESULTADO</button>';
 $('ggV36MemoryShare').addEventListener('click',()=>copyMiniResult(`Memória Gamer • ${memory.pairs} pares • ${score} pontos • ${memory.moves} movimentos • ${elapsed}s`));
 $('ggV30MemoryAgain').hidden=false;$('ggV30MemoryStart').textContent='NOVA PARTIDA';
 if(perfect)window.GameGuessAchievements?.unlockAchievement?.('gg_v30_memory_perfect');
 CORE()?.saveProfile?.();
}
function openTruth(){navigate('ggV30TruthScreen');startTruth();}
function truthId(item){return norm(item.text).replace(/\s+/g,'-').slice(0,80);}
function truthCategory(item){const t=item.text.toLowerCase();if(/valve|ubisoft|namco|nintendo|rare|capcom|square/.test(t))return 'Estúdios';if(/mario|sonic|samus|pikachu|geralt|lara|master chief|link|ganondorf|kirby/.test(t))return 'Personagens';if(/lançado|lançada|198[0-9]|199[0-9]|200[0-9]|1981|1984|1986|1991|1994|1997|2005/.test(t))return 'História';return 'Franquias';}
function pickTruthItems(){let seen=[];try{seen=JSON.parse(localStorage.getItem('ggV36TruthSeen')||'[]');if(!Array.isArray(seen))seen=[];}catch{}let fresh=shuffle(FACTS.filter(x=>!seen.includes(truthId(x))));if(fresh.length<10){try{localStorage.removeItem('ggV36TruthSeen');}catch{}fresh=shuffle(FACTS);CORE()?.announce?.('Você já viu todas as afirmações. A lista foi reiniciada.');}const chosen=fresh.slice(0,10);try{localStorage.setItem('ggV36TruthSeen',JSON.stringify([...seen,...chosen.map(truthId)].slice(-100)));}catch{}return chosen;}
function startTruth(){
 truth={items:pickTruthItems(),index:0,score:0,correct:0,streak:0,bestStreak:0,resolved:false,awarded:false,categoryScores:{}};
 $('ggV30TruthResult').hidden=true;$('ggV30TruthNext').hidden=true;renderTruth();
}
function renderTruth(){
 if(!truth)return;if(truth.index>=truth.items.length)return finishTruth();
 truth.resolved=false;const item=truth.items[truth.index];
 $('ggV30TruthMeta').innerHTML='<span>Rodada '+(truth.index+1)+'/10</span><span>⭐ '+truth.score+' pontos</span><span>🔥 '+truth.streak+' sequência</span>';
 $('ggV30TruthCard').innerHTML='<span class="ggv30-eyebrow">AFIRMAÇÃO '+(truth.index+1)+' DE 10</span><h3>'+esc(item.text)+'</h3><p>Você considera esta afirmação verdadeira?</p>';
 $('ggV30TruthOptions').innerHTML='<button class="ggv30-truth-choice" type="button" data-answer="true">✅ VERDADE</button><button class="ggv30-truth-choice" type="button" data-answer="false">❌ MITO</button>';
 $('ggV30TruthOptions').querySelectorAll('[data-answer]').forEach(b=>b.addEventListener('click',()=>answerTruth(b.dataset.answer==='true')));
 $('ggV30TruthFeedback').textContent='Escolha uma resposta para continuar.';$('ggV30TruthFeedback').className='ggv30-feedback';$('ggV30TruthNext').hidden=true;
}
function answerTruth(answer){
 if(!truth||truth.resolved)return;truth.resolved=true;
 const item=truth.items[truth.index],correct=answer===item.a,category=truthCategory(item);let points=0;truth.categoryScores[category]=truth.categoryScores[category]||{correct:0,total:0};truth.categoryScores[category].total++;if(correct)truth.categoryScores[category].correct++;
 if(correct){truth.correct++;truth.streak++;truth.bestStreak=Math.max(truth.bestStreak,truth.streak);points=100+Math.min(50,(truth.streak-1)*10);truth.score+=points;}else truth.streak=0;
 $('ggV30TruthOptions').querySelectorAll('[data-answer]').forEach(b=>{b.disabled=true;if((b.dataset.answer==='true')===item.a)b.classList.add('is-correct');else if((b.dataset.answer==='true')===answer)b.classList.add('is-wrong');});
 $('ggV30TruthFeedback').textContent=(correct?'✅ Correto! +'+points+' pontos. ':'❌ Não foi dessa vez. ')+item.e;
 $('ggV30TruthFeedback').className='ggv30-feedback '+(correct?'is-good':'is-wrong');CORE()?.announce?.((correct?'Resposta correta. ':'Resposta incorreta. ')+item.e);
 $('ggV30TruthMeta').innerHTML='<span>Rodada '+(truth.index+1)+'/10</span><span>⭐ '+truth.score+' pontos</span><span>🔥 '+truth.streak+' sequência</span>';
 $('ggV30TruthNext').hidden=false;$('ggV30TruthNext').textContent=truth.index===9?'VER RESULTADO →':'PRÓXIMA RODADA →';
}
function nextTruth(){if(!truth||!truth.resolved)return;truth.index++;if(truth.index>=truth.items.length)finishTruth();else renderTruth();}
function finishTruth(){
 if(!truth||truth.awarded)return;truth.awarded=true;
 const perfect=truth.correct===truth.items.length;
 const reward=awardGame({mode:'myth-or-truth',score:truth.score,correct:truth.correct,total:truth.items.length});
 const daily=grantMiniDailyBonus('truth');reward.xp+=daily.xp;
 const categorySummary=Object.entries(truth.categoryScores).map(([name,v])=>`${esc(name)} ${v.correct}/${v.total}`).join(' • ');
 CORE()?.announce?.(`Mito ou Verdade concluído. ${truth.correct} de ${truth.items.length} acertos. ${daily.claimed?'Bônus diário de 50 XP recebido.':''}`);
 $('ggV30TruthCard').innerHTML='<span class="ggv30-eyebrow">DESAFIO CONCLUÍDO</span><h3>'+(perfect?'Conhecimento impecável!':'Continue aprendendo!')+'</h3><p>Você concluiu as dez afirmações.</p>';
 $('ggV30TruthOptions').innerHTML='';$('ggV30TruthNext').hidden=true;$('ggV30TruthResult').hidden=false;
 $('ggV30TruthResult').innerHTML='<strong>'+truth.score.toLocaleString('pt-BR')+' pts</strong><div><span>'+truth.correct+'/10 acertos</span><span>'+Math.round(truth.correct/10*100)+'% de precisão</span><span>Melhor sequência: '+truth.bestStreak+'</span></div><p>+'+reward.xp+' XP • +'+reward.coins+' moedas</p><small>Por categoria: '+categorySummary+'</small><small>Sequência diária: '+daily.streak+' dia(s)'+(daily.claimed?' • bônus +50 XP':'')+'</small><button class="ggv30-secondary" id="ggV36TruthShare" type="button">COPIAR / COMPARTILHAR RESULTADO</button><button class="ggv30-primary" id="ggV30TruthReplay" type="button">JOGAR NOVAMENTE</button>';
 $('ggV36TruthShare').addEventListener('click',()=>copyMiniResult(`Mito ou Verdade • ${truth.score} pontos • ${truth.correct}/10 acertos • Melhor sequência ${truth.bestStreak}`));
 $('ggV30TruthReplay').addEventListener('click',startTruth);
 if(perfect)window.GameGuessAchievements?.unlockAchievement?.('gg_v30_truth_perfect');
 CORE()?.saveProfile?.();
}
function awardGame(data){
 const p=CORE()?.getProfile?.()||{},xp=Math.max(20,Math.round(data.score+data.correct*12));
 const coins=window.GameGuessScoring?.pointsToCoinReward?.(data.score,'normal')||Math.max(1,Math.floor(data.score/100));
 p.ggGlobalXP=Number(p.ggGlobalXP||0)+xp;p.coins=Number(p.coins||0)+coins;p.gamesPlayed=Number(p.gamesPlayed||0)+1;
 if(data.correct>0)p.gamesWon=Number(p.gamesWon||0)+1;p.highScore=Math.max(Number(p.highScore||0),data.score);
 window.GameGuessRanked?.record?.(p,{kind:'multiverse',score:data.score,mode:data.mode,universe:'games',challenge:data.mode,difficulty:'normal',correct:data.correct,wrong:Math.max(0,data.total-data.correct),won:data.correct>0});
 CORE()?.replaceProfile?.(p);CORE()?.saveProfile?.();window.GameGuessFirebase?.syncLocalProfile?.(CORE()?.getProfile?.()||p);
 CORE()?.toast?.('Progressão atualizada','+'+xp+' XP e +'+coins+' moedas.','achievement');return {xp,coins};
}

function addDashboard(){
 if($('ggV30Dashboard')||!$('homeScreen'))return;
 const home=$('homeScreen'),glance=home.querySelector('.mini-glance-row'),section=document.createElement('section');
 section.id='ggV30Dashboard';section.className='home-section ggv30-dashboard';
 section.innerHTML=
 '<div class="ggv30-dashboard-head"><div><span class="ggv30-eyebrow">🏆 SUA JORNADA</span><h2>Progresso e desafios</h2><p>Suba de nível, acompanhe a temporada e resgate recompensas.</p></div><div class="ggv30-dashboard-actions"><button type="button" class="ggv30-secondary" data-v30-ranking>VER RANKING</button><button type="button" class="ggv30-secondary" data-v30-achievements>CONQUISTAS</button></div></div>'+
 '<div class="ggv30-progress-grid"><article class="ggv30-level-card"><div class="ggv30-level-row"><span id="ggV30Level">NÍVEL 1</span><b>⭐ EXPERIÊNCIA</b></div><strong id="ggV30XPText">0 XP • 0/250 para o próximo nível</strong><div class="ggv30-xp-track"><span id="ggV30XPFill"></span></div><small>Ganhe XP jogando, completando desafios e explorando novos modos.</small></article><article class="ggv30-season-card"><span class="ggv30-eyebrow">TEMPORADA ATUAL</span><h3 id="ggV30SeasonName">Temporada ativa</h3><p id="ggV30SeasonDescription">Continue jogando para subir no ranking.</p><strong id="ggV30SeasonDays">—</strong></article></div>'+
 '<div class="ggv30-mission-columns"><section><div class="ggv30-mission-heading"><h3>☀️ Missões diárias</h3><small>Atualizam todos os dias</small></div><div id="ggV30DailyMissions" class="ggv30-mission-list"></div></section><section><div class="ggv30-mission-heading"><h3>🗓️ Missões semanais</h3><small>Desafios de longo prazo</small></div><div id="ggV30WeeklyMissions" class="ggv30-mission-list"></div></section></div>';
 if(glance)glance.insertAdjacentElement('afterend',section);else home.insertBefore(section,home.children[1]||null);
 section.querySelector('[data-v30-ranking]').addEventListener('click',()=>$('homeRankingButton')?.click());
 section.querySelector('[data-v30-achievements]').addEventListener('click',()=>$('achievementsButton')?.click());
 renderDashboard();
}
function missionCard(item){
 const api=CH(),c=api?.CHALLENGES?.[item.id];if(!c)return '';
 const p=api.getChallengeProgress(item.id)||{current:0,required:c.requirement?.threshold||0,completed:false,percentage:0};
 const claimed=api.isChallengeClaimed?.(item.id)||false,percent=Math.max(0,Math.min(100,Number(p.percentage)||0));
 const status=claimed?'Recompensa resgatada':p.completed?'Pronta para resgate':'Em andamento';
 return '<article class="ggv30-mission-card'+(claimed?' is-claimed':p.completed?' is-ready':'')+'"><div class="ggv30-mission-top"><span class="ggv30-mission-icon">'+esc(c.icon||'🎯')+'</span><span class="ggv30-mission-status">'+status+'</span></div><h4>'+esc(c.title)+'</h4><p>'+esc(c.description)+'</p><div class="ggv30-mission-progress"><span style="width:'+percent+'%"></span></div><div class="ggv30-mission-bottom"><small>'+Number(p.current||0)+'/'+Number(p.required||c.requirement?.threshold||0)+' • +'+Number(c.reward?.xp||0)+' XP • +'+Number(c.reward?.coins||0)+' moedas</small><button type="button" data-v30-claim="'+esc(item.id)+'"'+(!p.completed||claimed?' disabled':'')+'>'+(claimed?'RESGATADA':p.completed?'RESGATAR':'EM ANDAMENTO')+'</button></div></article>';
}
function renderMissions(){
 const api=CH();if(!api||!$('ggV30DailyMissions'))return;
 $('ggV30DailyMissions').innerHTML=[api.getDailyChallenge(0),api.getDailyChallenge(1)].filter(Boolean).map(missionCard).join('')||'<p class="ggv30-empty">Nenhuma missão diária disponível.</p>';
 $('ggV30WeeklyMissions').innerHTML=(api.getWeeklyChallenges()||[]).filter(Boolean).map(missionCard).join('')||'<p class="ggv30-empty">Nenhuma missão semanal disponível.</p>';
 document.querySelectorAll('[data-v30-claim]').forEach(b=>b.addEventListener('click',()=>{if(api.completedChallenge(b.dataset.v30Claim))renderDashboard();}));
}
function renderDashboard(){
 const p=CORE()?.getProfile?.()||{},xp=Number(p.ggGlobalXP||0),level=Math.floor(xp/250)+1,progress=xp%250;
 if(!$('ggV30Level'))return;
 $('ggV30Level').textContent='NÍVEL '+level;$('ggV30XPText').textContent=xp.toLocaleString('pt-BR')+' XP • '+progress+'/250 para o próximo nível';$('ggV30XPFill').style.width=(progress/2.5)+'%';
 const season=SE()?.getCurrentSeason?.(),sprog=SE()?.getSeasonProgress?.(),days=Number(sprog?.daysRemaining);
 $('ggV30SeasonName').textContent=season?.label||'Temporada ativa';$('ggV30SeasonDescription').textContent=season?.description||'Continue jogando para subir no ranking.';
 $('ggV30SeasonDays').textContent=Number.isFinite(days)?Math.max(0,days)+' dias restantes':'Ranking da temporada';
 renderMissions();
}

function cardCategory(card){
 const s=norm(card.textContent);
 if(/termo|palavra/.test(s))return 'Palavras';
 if(/arcade|kof|neo geo|luta|fight/.test(s))return 'Arcade';
 if(/amigos|party|duelo|sala|arena|multiplayer|2 a 8/.test(s))return 'Amigos';
 if(/quiz|conexao|memoria|mito|verdade|quem sou|conhecimento/.test(s))return 'Conhecimento';
 return 'Adivinhação';
}
function favoriteKey(card){
 const title=card.querySelector('h1,h2,h3,h4,.mode-title')?.textContent||card.textContent||'jogo';
 return norm(title).replace(/\s+/g,'-').slice(0,70);
}
function readFavorites(){try{const a=JSON.parse(localStorage.getItem('gameGuessFavoritesV30')||'[]');favorites=new Set(Array.isArray(a)?a:[]);}catch{favorites=new Set();}}
function toggleFavorite(key){if(favorites.has(key))favorites.delete(key);else favorites.add(key);try{localStorage.setItem('gameGuessFavoritesV30',JSON.stringify([...favorites]));}catch{}scanCards();}
function insertFavorite(card,key){
 if(card.querySelector('[data-v30-favorite]'))return;
 const b=document.createElement('button');b.type='button';b.className='ggv30-favorite';b.dataset.v30Favorite=key;
 b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();toggleFavorite(key);});card.appendChild(b);
}
function scanCards(){
 document.querySelectorAll('#modeGrid .mode-card').forEach(card=>{
  if(card.dataset.v30Wrapped)return;
  const wrapper=document.createElement('div');wrapper.className='ggv30-card-wrap';wrapper.dataset.v30Card='1';wrapper.dataset.v30Key='mode:'+favoriteKey(card);wrapper.dataset.v30Category=cardCategory(card);
  card.parentNode.insertBefore(wrapper,card);wrapper.appendChild(card);card.dataset.v30Wrapped='1';insertFavorite(wrapper,wrapper.dataset.v30Key);
 });
 document.querySelectorAll('#ggNewHub .gg-new-card').forEach(card=>{
  if(card.dataset.v30Managed)return;card.dataset.v30Managed='1';card.dataset.v30Key='new:'+favoriteKey(card);card.dataset.v30Category=cardCategory(card);insertFavorite(card,card.dataset.v30Key);
 });
 document.querySelectorAll('[data-v30-favorite]').forEach(b=>{
  const yes=favorites.has(b.dataset.v30Favorite);b.textContent=yes?'★':'☆';b.classList.toggle('is-favorite',yes);
  b.setAttribute('aria-pressed',yes?'true':'false');b.setAttribute('aria-label',yes?'Remover dos favoritos':'Adicionar aos favoritos');
 });
 applyFilter();
}
function applyFilter(){
 const q=norm(query);
 document.querySelectorAll('[data-v30-card]').forEach(w=>{
  const c=w.querySelector('.mode-card'),t=norm(c?.textContent||''),cat=w.dataset.v30Category,key=w.dataset.v30Key;
  const categoryOK=filter==='Todos'||filter==='Favoritos'||cat===filter;
  w.hidden=!(categoryOK&&(!q||t.includes(q))&&(filter!=='Favoritos'||favorites.has(key)));
 });
 document.querySelectorAll('#ggNewHub .gg-new-card').forEach(c=>{
  const t=norm(c.textContent||''),cat=c.dataset.v30Category,key=c.dataset.v30Key;
  const categoryOK=filter==='Todos'||filter==='Favoritos'||cat===filter;
  c.hidden=!(categoryOK&&(!q||t.includes(q))&&(filter!=='Favoritos'||favorites.has(key)));
 });
}
function addLibraryTools(){
 if($('ggV30LibraryTools'))return;
 const grid=$('modeGrid'),section=grid?.closest('.home-section');if(!grid||!section)return;
 const toolbar=document.createElement('div');toolbar.id='ggV30LibraryTools';toolbar.className='ggv30-library-tools';
 const cats=['Todos','Adivinhação','Conhecimento','Palavras','Arcade','Amigos','Favoritos'];
 toolbar.innerHTML='<label class="ggv30-search"><span>⌕</span><input id="ggV30Search" type="search" placeholder="Buscar jogos e modos..." autocomplete="off"><kbd>Pesquisar</kbd></label><div class="ggv30-filter-list" aria-label="Filtrar biblioteca">'+cats.map(c=>'<button type="button" data-v30-filter="'+c+'"'+(c==='Todos'?' class="is-active"':'')+'>'+c+'</button>').join('')+'</div>';
 const head=section.querySelector('.section-copy');if(head)head.insertAdjacentElement('afterend',toolbar);else section.insertBefore(toolbar,grid);
 toolbar.querySelector('#ggV30Search').addEventListener('input',e=>{query=e.target.value;applyFilter();});
 toolbar.querySelectorAll('[data-v30-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.v30Filter;toolbar.querySelectorAll('[data-v30-filter]').forEach(x=>x.classList.toggle('is-active',x===b));applyFilter();}));
 scanCards();
}
function initialize(){
 if(!$('homeScreen'))return;
 registerAchievement('gg_v30_memory_perfect','🧠','Memória Fotográfica','Encontre todos os pares sem errar nenhum movimento.');
 registerAchievement('gg_v30_truth_perfect','⚡','Mestre dos Games','Acerte as dez afirmações de Mito ou Verdade?');
 createGames();addCards();addDashboard();addLibraryTools();scanCards();
 if(observer)observer.disconnect();
 const home=$('homeScreen');
 if(home&&'MutationObserver'in window){
  let refreshQueued=false;
  observer=new MutationObserver(()=>{
   if(refreshQueued)return;
   refreshQueued=true;
   requestAnimationFrame(()=>{
    refreshQueued=false;
    if(!home.isConnected)return;
    if(!$('ggV30Dashboard'))addDashboard();
    if(!$('ggV30LibraryTools'))addLibraryTools();
    addCards();scanCards();
   });
  });
  // A biblioteca e o hub de novos jogos ficam dentro da Home.
  // Alterações em quiz, partidas e salas não precisam disparar uma varredura dos cards.
  observer.observe(home,{childList:true,subtree:true});
 }
 window.GameGuessExperienceV30={version:'30.0.0',openMemory,openTruth,refresh:renderDashboard,filterBy:value=>{
  filter=value||'Todos';document.querySelector('[data-v30-filter="'+filter+'"]')?.click();
 }};
 setInterval(renderDashboard,60000);
}
readFavorites();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initialize,{once:true});else initialize();
})();