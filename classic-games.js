(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const FB = () => window.GameGuessFirebase;
  const CORE = () => window.GameGuessCore;
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const SUITS = ['♠','♥','♦','♣'];
  const RANKS = ['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
  const cardColor = suit => (suit === '♥' || suit === '♦') ? 'red' : 'black';
  const bjValue = card => card.rank === 'A' ? 11 : (['J','Q','K'].includes(card.rank) ? 10 : Number(card.rank));
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  const toast = (a,b,t='') => CORE()?.toast?.(a,b,t);
  const showScreen = id => CORE()?.showScreen?.(id);
  let booted = false;
  let activeGame = '';
  let tableCode = '';
  let tableRoom = null;
  let privateHand = null;
  let tableUnsub = null;
  let privateUnsub = null;
  let hostProcessing = false;
  let selectedDomino = '';

  // ---------- Paciência / Klondike ----------
  let sol = null;
  let solSelected = null;
  let solHistory = [];
  let solMoves = 0;
  let solStarted = 0;
  let solClock = null;
  let solPointer = null;
  let solIsDragging = false;
  let solSuppressClick = false;
  let solDragBound = false;
  let solDrawCount = 1;
  let solHintTimer = null;
  const SOL_SAVE_KEY='ggSolitaireV36Save';
  const SOL_STATS_KEY='ggSolitaireV36Stats';

  function deepClone(v){ return JSON.parse(JSON.stringify(v)); }
  function shuffle(arr){ const out=[...arr]; for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];} return out; }
  function createDeck(){
    const deck=[];
    for(const suit of SUITS) for(const rank of RANKS) deck.push({id:`${suit}${rank}`,suit,rank,color:cardColor(suit),faceUp:false});
    return shuffle(deck);
  }
  function saveSolHistory(){ solHistory.push(deepClone(sol)); if(solHistory.length>80)solHistory.shift(); solMoves++; }
  function solElapsed(){return solStarted?Math.max(0,Date.now()-solStarted):0;}
  function solStorage(){try{return globalThis.localStorage||null;}catch{return null;}}
  function persistSolitaire(){if(!sol)return;const store=solStorage();if(!store)return;try{store.setItem(SOL_SAVE_KEY,JSON.stringify({sol,solMoves,elapsed:solElapsed(),drawCount:solDrawCount,savedAt:Date.now()}));}catch(e){console.warn('Não foi possível salvar a partida de Paciência.',e);}}
  function savedSolitaire(){const store=solStorage();if(!store)return null;try{const s=JSON.parse(store.getItem(SOL_SAVE_KEY)||'null');return s?.sol?.tableau?.length===7&&s?.sol?.foundations? s:null;}catch{return null;}}
  function updateSolContinueButtons(){const saved=savedSolitaire();['ggSolContinue','ggContinueSolitaire'].forEach(id=>{const b=$(id);if(b){b.hidden=!saved;if(b.tagName==='BUTTON')b.disabled=!saved;}});}
  function continueSolitaire(){const saved=savedSolitaire();if(!saved)return toast('Sem partida salva','Comece uma nova partida para salvar seu progresso.');sol=deepClone(saved.sol);solMoves=Number(saved.solMoves)||0;solDrawCount=Number(saved.drawCount)===3?3:1;solStarted=Date.now()-Math.max(0,Number(saved.elapsed)||0);solSelected=null;solHistory=[];if(solClock)clearInterval(solClock);solClock=setInterval(updateSolClock,1000);showScreen('ggSolitaireScreen');const mode=$('ggSolDrawCount');if(mode)mode.value=String(solDrawCount);renderSolitaire();toast('Partida recuperada','Você continuou de onde parou.');}
  function updateSolBest(){if(!solWin())return;const elapsed=solElapsed(),key=String(solDrawCount);let stats={};try{stats=JSON.parse(localStorage.getItem(SOL_STATS_KEY)||'{}')||{};}catch{};stats[key]=Math.min(Number(stats[key])||Infinity,elapsed);try{localStorage.setItem(SOL_STATS_KEY,JSON.stringify(stats));}catch{};}
  function newSolitaire(){
    const deck=createDeck(),tableau=[];
    for(let col=0;col<7;col++){
      const pile=[];
      for(let n=0;n<=col;n++){const c=deck.pop();c.faceUp=n===col;pile.push(c);}
      tableau.push(pile);
    }
    sol={stock:deck,waste:[],foundations:{'♠':[],'♥':[],'♦':[],'♣':[]},tableau};
    solSelected=null;solHistory=[];solMoves=0;solStarted=Date.now();
    if(solClock)clearInterval(solClock);solClock=setInterval(updateSolClock,1000);
    renderSolitaire();persistSolitaire();updateSolContinueButtons();
  }
  function updateSolClock(){const el=$('ggSolTime');if(el&&solStarted){const s=Math.floor((Date.now()-solStarted)/1000);el.textContent=`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;if(s%15===0)persistSolitaire();}}
  function solWin(){return Object.values(sol.foundations).reduce((n,p)=>n+p.length,0)===52;}
  function cardBackHTML(){
    return '<span class="gg-card-back-pattern"><i>GG</i><b>✦</b><i>GG</i></span>';
  }
  function solitairePips(rank,suit){
    const positions={
      '2':[3,7],'3':[3,5,7],'4':[1,3,7,9],'5':[1,3,5,7,9],
      '6':[1,3,4,6,7,9],'7':[1,3,4,5,6,7,9],
      '8':[1,2,3,4,6,7,8,9],'9':[1,2,3,4,5,6,7,8,9]
    };
    if(rank==='A')return `<span class="gg-card-ace">${esc(suit)}</span>`;
    if(['J','Q','K'].includes(rank)){
      const portrait=rank==='J'?'♞':rank==='Q'?'♛':'♚';
      return `<span class="gg-card-court"><b>${esc(rank)}</b><i>${portrait}</i><small>${esc(suit)}</small></span>`;
    }
    if(rank==='10')return `<span class="gg-card-pips ten">${Array.from({length:10},()=>`<i>${esc(suit)}</i>`).join('')}</span>`;
    return `<span class="gg-card-pips">${(positions[rank]||[5]).map(pos=>`<i style="grid-area:${Math.ceil(pos/3)}/${(pos-1)%3+1}">${esc(suit)}</i>`).join('')}</span>`;
  }
  function solCardHTML(card,opts={}){
    const hidden=!card.faceUp;
    const source=esc(opts.source||'');
    const common=`data-sol-card="${esc(card.id)}" data-sol-source="${source}" data-sol-index="${Number(opts.index||0)}" aria-label="${hidden?'Carta fechada':esc(card.rank+' de '+card.suit)}"`;
    if(hidden)return `<button type="button" class="gg-playing-card back ${opts.selected?'selected':''}" ${common} disabled>${cardBackHTML()}</button>`;
    return `<button type="button" class="gg-playing-card face ${card.color||''} ${opts.selected?'selected':''}" ${common}>
      <span class="gg-card-corner top"><b>${esc(card.rank)}</b><i>${esc(card.suit)}</i></span>
      <span class="gg-card-face-center">${solitairePips(card.rank,card.suit)}</span>
      <span class="gg-card-corner bottom"><b>${esc(card.rank)}</b><i>${esc(card.suit)}</i></span>
    </button>`;
  }
  function renderSolitaire(){
    // O antigo código verificava um ID inexistente (#ggSolBoard). O tabuleiro real é #ggSolTableau.
    const stockEl=$('ggSolStock'),wasteEl=$('ggSolWaste'),foundationsEl=$('ggSolFoundations'),tableauEl=$('ggSolTableau');
    if(!sol||!stockEl||!wasteEl||!foundationsEl||!tableauEl)return;
    const movesEl=$('ggSolMoves'),statusEl=$('ggSolStatus'),undoEl=$('ggSolUndo');
    if(movesEl)movesEl.textContent=`${solMoves} movimentos`;
    stockEl.innerHTML=sol.stock.length?`<button type="button" class="gg-playing-card back" id="ggSolDraw" aria-label="Comprar carta">${cardBackHTML()}</button>`:`<button type="button" class="gg-playing-card empty" id="ggSolRecycle" aria-label="Recolocar descarte"><span>↻</span></button>`;
    const waste=sol.waste.at(-1);
    wasteEl.innerHTML=waste?solCardHTML(waste,{source:'waste',index:sol.waste.length-1,selected:solSelected?.source==='waste'}):'<div class="gg-card-slot"><b>◇</b><small>Descarte</small></div>';
    foundationsEl.innerHTML=SUITS.map(s=>{
      const pile=sol.foundations[s],top=pile.at(-1);
      return `<div class="gg-sol-foundation" data-sol-foundation="${esc(s)}" tabindex="0" aria-label="Fundação ${esc(s)}">${top?solCardHTML(top,{source:'foundation:'+s,index:pile.length-1,selected:solSelected?.source==='foundation:'+s}):`<div class="gg-card-slot foundation-slot ${cardColor(s)}"><b>${s}</b><small>ÁS → REI</small></div>`}</div>`;
    }).join('');
    tableauEl.innerHTML=sol.tableau.map((pile,i)=>{
      let y=0;
      const cards=pile.map((c,j)=>{
        const top=y;
        y+=c.faceUp?29:20;
        return `<div class="gg-sol-stacked-card ${c.faceUp?'is-face':'is-back'}" style="top:${top}px;z-index:${j+1}">${solCardHTML(c,{source:'tableau:'+i,index:j,selected:solSelected?.source==='tableau:'+i&&j>=solSelected.index})}</div>`;
      }).join('');
      const height=Math.max(292,y+108);
      return `<div tabindex="0" class="gg-sol-column ${pile.length?'has-cards':'is-empty'}" data-sol-pile="${i}" style="min-height:${height}px" aria-label="Coluna ${i+1}">${pile.length?cards:'<div class="gg-card-slot king-slot"><b>K</b><small>REI</small></div>'}</div>`;
    }).join('');
    if(statusEl)statusEl.textContent=solWin()?'🏆 Vitória! Você organizou as 52 cartas.':solSelected?'Carta selecionada. Escolha uma coluna ou fundação.':'Compre cartas do monte e organize sequências alternando vermelho e preto.';
    if(undoEl)undoEl.disabled=!solHistory.length;
    const bestEl=$('ggSolBest');if(bestEl){let stats={};try{stats=JSON.parse(solStorage()?.getItem(SOL_STATS_KEY)||'{}')||{};}catch{}const ms=Number(stats[String(solDrawCount)])||0;const secs=Math.floor(ms/1000);bestEl.textContent=ms?`Melhor ${solDrawCount}: ${String(Math.floor(secs/60)).padStart(2,'0')}:${String(secs%60).padStart(2,'0')}`:`Melhor ${solDrawCount}: —`;}
    if(solWin())updateSolBest();persistSolitaire();updateSolContinueButtons();
  }
  function solSource(source){if(source==='waste')return sol.waste;if(source.startsWith('foundation:'))return sol.foundations[source.split(':')[1]];if(source.startsWith('tableau:'))return sol.tableau[Number(source.split(':')[1])];return null;}
  function solSelect(source,index){
    const pile=solSource(source);if(!pile||!pile[index]||!pile[index].faceUp)return false;
    if(source.startsWith('foundation:')&&index!==pile.length-1)return false;
    if(source==='waste'&&index!==pile.length-1)return false;
    if(source.startsWith('tableau:')){if(pile.slice(index).some(c=>!c.faceUp))return false;}
    solSelected={source,index};renderSolitaire();return true;
  }
  function revealSolTop(source){if(!source.startsWith('tableau:'))return;const pile=solSource(source);if(pile?.length&&!pile.at(-1).faceUp)pile.at(-1).faceUp=true;}
  function canSolMoveToTableau(cards,dest){
    if(!cards?.length)return false;
    if(!dest.length)return cards[0].rank==='K';
    const top=dest.at(-1);return top.faceUp&&top.color!==cards[0].color&&RANKS.indexOf(top.rank)===RANKS.indexOf(cards[0].rank)+1;
  }
  function canSolMoveToFoundation(card,suit){
    if(card.suit!==suit)return false;const pile=sol.foundations[suit];return !pile.length?card.rank==='A':RANKS.indexOf(card.rank)===RANKS.indexOf(pile.at(-1).rank)+1;
  }
  function solMoveToPile(destIndex){
    if(!solSelected)return false;const source=solSource(solSelected.source),dest=sol.tableau[destIndex];if(!source||!dest||source===dest)return false;
    const cards=source.slice(solSelected.index);if(!canSolMoveToTableau(cards,dest))return false;
    saveSolHistory();source.splice(solSelected.index);dest.push(...cards);revealSolTop(solSelected.source);solSelected=null;renderSolitaire();return true;
  }
  function solMoveToFoundation(suit){
    if(!solSelected)return false;const source=solSource(solSelected.source);if(!source||solSelected.index!==source.length-1)return false;
    const card=source.at(-1);if(!canSolMoveToFoundation(card,suit))return false;
    saveSolHistory();source.pop();sol.foundations[suit].push(card);revealSolTop(solSelected.source);solSelected=null;renderSolitaire();if(solWin())$('ggSolStatus').textContent='🏆 Vitória! Todas as cartas estão organizadas.';return true;
  }
  function solDraw(){if(!sol)return;if(!sol.stock.length){if(sol.waste.length){saveSolHistory();sol.stock=sol.waste.reverse().map(c=>({...c,faceUp:false}));sol.waste=[];solSelected=null;renderSolitaire();}return;}saveSolHistory();for(let i=0;i<solDrawCount&&sol.stock.length;i++){const c=sol.stock.pop();c.faceUp=true;sol.waste.push(c);}solSelected=null;renderSolitaire();}
  function solUndo(){if(!solHistory.length)return;sol=solHistory.pop();solSelected=null;solMoves=Math.max(0,solMoves-1);renderSolitaire();persistSolitaire();}
  function solAutoMove(){
    if(!sol)return false;
    const sources=[['waste',sol.waste],...sol.tableau.map((p,i)=>[`tableau:${i}`,p])];
    for(const [source,pile] of sources){const c=pile.at(-1);if(!c)continue;if(canSolMoveToFoundation(c,c.suit)){solSelected={source,index:pile.length-1};solMoveToFoundation(c.suit);return true;}}
    return false;
  }
  function hintSolMove(){
    if(!sol)return;document.querySelectorAll('.gg-sol-hint').forEach(el=>el.classList.remove('gg-sol-hint'));
    const sources=[['waste',sol.waste,sol.waste.length-1],...sol.tableau.map((pile,i)=>[`tableau:${i}`,pile,pile.length-1])];
    for(const [source,pile,index] of sources){const card=pile?.[index];if(!card||!card.faceUp)continue;
      if(canSolMoveToFoundation(card,card.suit)){highlightSolHint(source,index,`[data-sol-foundation="${card.suit}"]`);return;}
      for(let i=0;i<sol.tableau.length;i++){if(source===`tableau:${i}`)continue;if(canSolMoveToTableau([card],sol.tableau[i])){highlightSolHint(source,index,`[data-sol-pile="${i}"]`);return;}}
    }
    const stock=$('ggSolStock')?.querySelector('button');if(stock){stock.classList.add('gg-sol-hint');$('ggSolStatus').textContent='Dica: compre a próxima carta do monte e procure uma combinação.';clearTimeout(solHintTimer);solHintTimer=setTimeout(()=>stock.classList.remove('gg-sol-hint'),2600);}else $('ggSolStatus').textContent='Nenhuma jogada automática visível. Tente comprar cartas ou desfazer.';
  }
  function highlightSolHint(source,index,destination){
    const card=document.querySelector(`[data-sol-source="${source}"][data-sol-index="${index}"]`),target=document.querySelector(destination);
    card?.classList.add('gg-sol-hint');target?.classList.add('gg-sol-hint');$('ggSolStatus').textContent='Dica: mova a carta destacada para o destino também destacado.';clearTimeout(solHintTimer);solHintTimer=setTimeout(()=>document.querySelectorAll('.gg-sol-hint').forEach(el=>el.classList.remove('gg-sol-hint')),3200);
  }
  function bindSolitaireKeyboard(){
    document.addEventListener('keydown',e=>{
      if(!$('ggSolitaireScreen')?.classList.contains('active')||/input|textarea|select/i.test(e.target?.tagName||'')||e.altKey||e.ctrlKey||e.metaKey)return;
      const selector='#ggSolStock button,#ggSolWaste button,[data-sol-card]:not([disabled]),[data-sol-foundation],[data-sol-pile]';
      const items=[...document.querySelectorAll(selector)].filter(el=>el.getClientRects().length);if(!items.length)return;
      if(['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].includes(e.key)){e.preventDefault();let i=items.indexOf(document.activeElement);if(i<0)i=0;const delta=e.key==='ArrowRight'||e.key==='ArrowDown'?1:-1;items[(i+delta+items.length)%items.length].focus();}
      else if(e.key==='Enter'&&document.activeElement?.matches(selector)){e.preventDefault();document.activeElement.click();}
    });
  }
  function bindSolitaireDrag(){
    if(solDragBound||typeof document==='undefined')return;solDragBound=true;
    document.addEventListener('pointerdown',ev=>{const card=ev.target.closest?.('[data-sol-card]');if(!card||card.disabled||ev.button!==0)return;solPointer={source:card.dataset.solSource,index:Number(card.dataset.solIndex),x:ev.clientX,y:ev.clientY,element:card};solIsDragging=false;});
    document.addEventListener('pointermove',ev=>{if(!solPointer)return;if(Math.hypot(ev.clientX-solPointer.x,ev.clientY-solPointer.y)>8){solIsDragging=true;solPointer.element?.classList.add('gg-sol-dragging');ev.preventDefault?.();}},{passive:false});
    document.addEventListener('pointerup',ev=>{if(!solPointer)return;const drag=solPointer,wasDragging=solIsDragging;solPointer=null;solIsDragging=false;drag.element?.classList.remove('gg-sol-dragging');if(!wasDragging)return;solSuppressClick=true;setTimeout(()=>{solSuppressClick=false;},250);const target=document.elementFromPoint?.(ev.clientX,ev.clientY);const foundation=target?.closest?.('[data-sol-foundation]'),pile=target?.closest?.('[data-sol-pile]');if(!foundation&&!pile)return;if(!solSelect(drag.source,drag.index))return;if(foundation)solMoveToFoundation(foundation.dataset.solFoundation);else if(pile)solMoveToPile(Number(pile.dataset.solPile));},{passive:true});
    document.addEventListener('pointercancel',()=>{solPointer=null;solIsDragging=false;document.querySelectorAll('.gg-playing-card.gg-sol-dragging').forEach(el=>el.classList.remove('gg-sol-dragging'));});
  }
  function handleSolClick(ev){
    if(solSuppressClick){solSuppressClick=false;return;}
    const draw=ev.target.closest('#ggSolDraw');if(draw){solDraw();return;}
    const recycle=ev.target.closest('#ggSolRecycle');if(recycle){solDraw();return;}
    const card=ev.target.closest('[data-sol-card]');
    if(card){
      const source=card.dataset.solSource,index=Number(card.dataset.solIndex);
      if(solSelected){
        if(source.startsWith('tableau:')){const dest=Number(source.split(':')[1]);if(solSelected.source!==source&&solMoveToPile(dest))return;}
        if(source.startsWith('foundation:')){if(solMoveToFoundation(source.split(':')[1]))return;}
        if(solSelected.source===source&&solSelected.index===index){solSelected=null;renderSolitaire();return;}
      }
      solSelect(source,index);return;
    }
    const foundation=ev.target.closest('[data-sol-foundation]');if(foundation&&solSelected){solMoveToFoundation(foundation.dataset.solFoundation);return;}
    const pile=ev.target.closest('[data-sol-pile]');if(pile&&solSelected){solMoveToPile(Number(pile.dataset.solPile));return;}
    if(solSelected){solSelected=null;renderSolitaire();}
  }

  // ---------- Online rooms: utilities ----------
  function uid(){return FB()?.getUser?.()?.uid||'';}
  function publicPlayers(room){return Object.values(room?.players||{}).filter(p=>p&&!p.left).sort((a,b)=>Number(a.seat||0)-Number(b.seat||0));}
  function currentIsHost(room=tableRoom){return Boolean(room&&uid()===room.hostUid);}
  function makePlayingDeck(){const cards=[];for(const suit of SUITS)for(const rank of RANKS)cards.push({id:`${suit}${rank}`,suit,rank});return shuffle(cards);}
  function totalBJ(cards=[]){let total=0,aces=0;for(const c of cards){total+=bjValue(c);if(c.rank==='A')aces++;}while(total>21&&aces>0){total-=10;aces--;}return total;}
  function playerPublicRows(room,secret,game){
    const rows={};for(const p of publicPlayers(room)){const h=secret.hands?.[p.uid]||{},handCount=game==='blackjack'?(h.cards||[]).length:(h.tiles||[]).length;rows[p.uid]={uid:p.uid,name:p.name,seat:p.seat,handCount,status:h.status||'waiting',total:game==='blackjack'?totalBJ(h.cards||[]):null,score:Number(p.score||0),left:Boolean(h.left)};}return rows;
  }
  async function beginBlackjack(room){
    const players=publicPlayers(room);if(players.length<2)throw new Error('Blackjack precisa de pelo menos 2 jogadores para iniciar.');
    const deck=makePlayingDeck(),dealerCards=[deck.pop(),deck.pop()],hands={};
    for(const p of players){const cards=[deck.pop(),deck.pop()];hands[p.uid]={cards,status:totalBJ(cards)===21?'blackjack':'active'};}
    const secret={game:'blackjack',deck,deckIndex:0,dealerCards,hands,seenActions:{}};
    for(const p of players)await FB().setCardRoomPrivate(tableCode,p.uid,{cards:hands[p.uid].cards,status:hands[p.uid].status});
    const order=players.map(p=>p.uid),first=order.find(u=>hands[u].status==='active')||'';
    const state={phase:'playing',round:Number(room.state?.round||0)+1,order,currentUid:first,players:playerPublicRows(room,secret,'blackjack'),dealer:{cards:[dealerCards[0]],hiddenCount:1},results:{},winnerUid:'',message:first?`Vez de ${players.find(p=>p.uid===first)?.name||'um jogador'}.`:'Todos receberam Blackjack; revelando o dealer.'};
    let extra={};if(!first||totalBJ(dealerCards)===21){finishBlackjack(secret,state,room);extra.players=state._updatedPlayers;delete state._updatedPlayers;}
    await FB().setCardRoomSecret(tableCode,secret);
    await FB().updateCardRoomState(tableCode,state,{status:state.phase==='finished'?'finished':'playing',actions:{},...extra});
  }
  function nextBJTurn(secret,state,room){
    const order=state.order||[],idx=order.indexOf(state.currentUid);
    for(let step=1;step<=order.length;step++){const uidNext=order[(idx+step+order.length)%order.length];if(secret.hands?.[uidNext]?.status==='active'){state.currentUid=uidNext;state.message=`Vez de ${room?.players?.[uidNext]?.name||'um jogador'}.`;return true;}}
    finishBlackjack(secret,state,room);return true;
  }
  function finishBlackjack(secret,state,room){
    while(totalBJ(secret.dealerCards)<17&&secret.deckIndex<secret.deck.length)secret.dealerCards.push(secret.deck[secret.deckIndex++]);
    const dealerTotal=totalBJ(secret.dealerCards),dealerBust=dealerTotal>21,results={},updatedPlayers=deepClone(room.players||{});let best=-1,winner='';
    for(const p of publicPlayers(room)){
      const h=secret.hands[p.uid],score=totalBJ(h.cards||[]);let result='derrota',points=0;
      if(h.status==='bust'||score>21)result='estourou';
      else if(h.status==='blackjack'&&secret.dealerCards.length===2&&dealerTotal===21)result='empate';
      else if(h.status==='blackjack'){result='blackjack';points=150;}
      else if(dealerBust||score>dealerTotal){result='vitória';points=100;}
      else if(score===dealerTotal){result='empate';points=25;}
      else result='derrota';
      updatedPlayers[p.uid]={...updatedPlayers[p.uid],score:Number(updatedPlayers[p.uid].score||0)+points};
      results[p.uid]={result,points,total:score};if(points>best){best=points;winner=p.uid;}
      h.status=result;
    }
    state.phase='finished';state.currentUid='';state.dealer={cards:secret.dealerCards,hiddenCount:0,total:dealerTotal};state.players=playerPublicRows({...room,players:updatedPlayers},secret,'blackjack');state.results=results;state.winnerUid=winner;state.message=`Dealer: ${dealerTotal}${dealerBust?' • passou de 21':''}. Rodada concluída.`;state._updatedPlayers=updatedPlayers;
  }
  function applyBlackjackAction(secret,state,room,playerUid,action){
    if(state.phase!=='playing')return false;const h=secret.hands?.[playerUid];if(!h)return false;
    // Sair da mesa deve funcionar mesmo depois de o jogador já ter parado ou estourado.
    if(action.type==='leave'){if(h.left)return false;h.status='desistiu';h.left=true;return state.currentUid===playerUid?nextBJTurn(secret,state,room):true;}
    if(h.status!=='active'||state.currentUid!==playerUid)return false;
    if(action.type==='hit'){
      const c=secret.deck[secret.deckIndex++];if(!c)return false;h.cards.push(c);const total=totalBJ(h.cards);
      if(total>21){h.status='bust';state.message=`${room.players?.[playerUid]?.name||'Jogador'} estourou com ${total}.`;return nextBJTurn(secret,state,room);}
      if(total===21){h.status='stand';state.message=`${room.players?.[playerUid]?.name||'Jogador'} chegou a 21.`;return nextBJTurn(secret,state,room);}
      state.message=`${room.players?.[playerUid]?.name||'Jogador'} comprou uma carta.`;return true;
    }
    if(action.type==='stand'){h.status='stand';state.message=`${room.players?.[playerUid]?.name||'Jogador'} parou em ${totalBJ(h.cards)}.`;return nextBJTurn(secret,state,room);}
    return false;
  }

  function createDominoSet(){const a=[];for(let x=0;x<=6;x++)for(let y=x;y<=6;y++)a.push({id:`${x}-${y}`,a:x,b:y});return shuffle(a);}
  function dominoPips(hand=[]){return hand.reduce((n,t)=>n+t.a+t.b,0);}
  function dominoLegal(tile,state){return state.leftEnd===null||tile.a===state.leftEnd||tile.b===state.leftEnd||tile.a===state.rightEnd||tile.b===state.rightEnd;}
  function dominoPlace(tile,side,state){
    if(!state.chain.length){state.chain=[{...tile,ownerUid:''}];state.leftEnd=tile.a;state.rightEnd=tile.b;return true;}
    if(side==='left'){
      if(tile.b===state.leftEnd){state.chain.unshift({...tile,ownerUid:''});state.leftEnd=tile.a;return true;}
      if(tile.a===state.leftEnd){state.chain.unshift({id:tile.id,a:tile.b,b:tile.a,ownerUid:''});state.leftEnd=tile.b;return true;}
    }else{
      if(tile.a===state.rightEnd){state.chain.push({...tile,ownerUid:''});state.rightEnd=tile.b;return true;}
      if(tile.b===state.rightEnd){state.chain.push({id:tile.id,a:tile.b,b:tile.a,ownerUid:''});state.rightEnd=tile.a;return true;}
    }
    return false;
  }
  function endDomino(secret,state,room,winnerUid,reason){
    const updatedPlayers=deepClone(room.players||{}),results={};let lowest=Infinity;const activePlayers=publicPlayers(room).filter(p=>!secret.hands?.[p.uid]?.left);
    if(!winnerUid){for(const p of activePlayers){const points=dominoPips(secret.hands[p.uid]?.tiles||[]);if(points<lowest){lowest=points;winnerUid=p.uid;}}}
    for(const p of activePlayers){const points=dominoPips(secret.hands[p.uid]?.tiles||[]),isWinner=p.uid===winnerUid,earned=isWinner?(reason==='blocked'?100:Math.max(50,activePlayers.filter(x=>x.uid!==p.uid).reduce((n,x)=>n+dominoPips(secret.hands[x.uid]?.tiles||[]),0))):0;updatedPlayers[p.uid]={...updatedPlayers[p.uid],score:Number(updatedPlayers[p.uid].score||0)+earned};results[p.uid]={remainingPips:points,points:earned,result:isWinner?'vitória':'derrota'};}
    state.phase='finished';state.currentUid='';state.winnerUid=winnerUid||'';state.results=results;state.players=playerPublicRows({...room,players:updatedPlayers},secret,'domino');state.message=reason==='blocked'?'Jogo bloqueado. Venceu quem ficou com menos pontos na mão.':`${room.players?.[winnerUid]?.name||'Jogador'} bateu!`;state._updatedPlayers=updatedPlayers;
  }
  function advanceDomino(secret,state,room,fromUid){
    const order=state.order||[],idx=order.indexOf(fromUid),remaining=order.filter(u=>!secret.hands?.[u]?.left);
    if(remaining.length===1){endDomino(secret,state,room,remaining[0],'left');return;}
    for(let step=1;step<=order.length;step++){const next=order[(idx+step+order.length)%order.length];if(!secret.hands?.[next]?.left){state.currentUid=next;state.message=`Vez de ${room.players?.[next]?.name||'jogador'}.`;return;}}
  }
  function applyDominoAction(secret,state,room,playerUid,action){
    if(state.phase!=='playing')return false;
    const hand=secret.hands?.[playerUid];if(!hand||hand.left)return false;
    if(action.type==='leave'){hand.left=true;state.players[playerUid]={...(state.players[playerUid]||{}),left:true,status:'saiu'};if(state.currentUid===playerUid)advanceDomino(secret,state,room,playerUid);return true;}
    if(state.currentUid!==playerUid)return false;
    if(action.type==='play'){
      const i=hand.tiles.findIndex(t=>t.id===action.tileId);if(i<0)return false;const tile=hand.tiles[i];if(!dominoLegal(tile,state))return false;
      const side=state.chain.length?(action.side==='left'?'left':'right'):'right';if(!dominoPlace(tile,side,state))return false;
      hand.tiles.splice(i,1);state.passCount=0;state.stockCount=secret.stock.length;state.players[playerUid]={...(state.players[playerUid]||{}),handCount:hand.tiles.length,status:hand.tiles.length?'jogando':'bateu'};
      if(!hand.tiles.length){endDomino(secret,state,room,playerUid,'out');return true;}
      advanceDomino(secret,state,room,playerUid);return true;
    }
    if(action.type==='draw'){
      if(hand.tiles.some(t=>dominoLegal(t,state)))return false;
      const tile=secret.stock.pop();if(!tile)return false;hand.tiles.push(tile);state.stockCount=secret.stock.length;state.players[playerUid]={...(state.players[playerUid]||{}),handCount:hand.tiles.length,status:'comprou'};state.message=`${room.players?.[playerUid]?.name||'Jogador'} comprou uma peça.`;return true;
    }
    if(action.type==='pass'){
      const hasMove=hand.tiles.some(t=>dominoLegal(t,state));if(hasMove||secret.stock.length)return false;
      state.passCount=Number(state.passCount||0)+1;state.message=`${room.players?.[playerUid]?.name||'Jogador'} passou.`;
      if(state.passCount>=state.order.filter(u=>!secret.hands?.[u]?.left).length){endDomino(secret,state,room,'','blocked');return true;}
      advanceDomino(secret,state,room,playerUid);return true;
    }
    return false;
  }
  async function beginDomino(room){
    const players=publicPlayers(room);if(players.length<2)throw new Error('Dominó precisa de pelo menos 2 jogadores.');
    const stock=createDominoSet(),hands={};for(const p of players)hands[p.uid]={tiles:stock.splice(0,7),left:false};
    let starter='',startTile=null,best=-1;
    for(const p of players)for(const tile of hands[p.uid].tiles){const value=tile.a===tile.b?100+tile.a:tile.a+tile.b;if((tile.a===tile.b&&value>best)||(best<100&&value>best)){best=value;starter=p.uid;startTile=tile;}}
    if(!startTile)throw new Error('Não foi possível definir a primeira peça.');
    hands[starter].tiles=hands[starter].tiles.filter(t=>t.id!==startTile.id);
    const chain=[{...startTile,ownerUid:starter}],order=players.map(p=>p.uid),state={phase:'playing',round:Number(room.state?.round||0)+1,order,currentUid:starter,chain,leftEnd:startTile.a,rightEnd:startTile.b,stockCount:stock.length,passCount:0,players:{},results:{},winnerUid:'',message:`${room.players?.[starter]?.name||'Jogador'} começa com ${startTile.a}|${startTile.b}.`};
    state.currentUid=order[(order.indexOf(starter)+1)%order.length];
    const secret={game:'domino',hands,stock,seenActions:{}};
    for(const p of players)await FB().setCardRoomPrivate(tableCode,p.uid,{tiles:hands[p.uid].tiles});
    state.players=playerPublicRows(room,secret,'domino');
    await FB().setCardRoomSecret(tableCode,secret);await FB().updateCardRoomState(tableCode,state,{status:'playing',actions:{}});
  }
  async function processHostActions(room){
    if(hostProcessing||!currentIsHost(room)||room.status!=='playing'||room.state?.phase!=='playing')return;
    hostProcessing=true;
    try{
      let secret=await FB().getCardRoomSecret(tableCode);if(!secret||secret.game!==room.game)return;
      const pending=[];
      for(const [playerUid,items] of Object.entries(room.actions||{}))for(const [actionId,action] of Object.entries(items||{}))if(!secret.seenActions?.[actionId])pending.push({playerUid,actionId,action});
      pending.sort((a,b)=>Number(a.action?.at||0)-Number(b.action?.at||0));
      for(const item of pending){
        secret.seenActions=secret.seenActions||{};secret.seenActions[item.actionId]=true;
        const state=deepClone(room.state),players=deepClone(room.players||{});let changed=false;
        if(item.action?.type==='leave'&&players[item.playerUid])players[item.playerUid]={...players[item.playerUid],left:true};
        const actionRoom={...room,players};
        if(room.game==='blackjack')changed=applyBlackjackAction(secret,state,actionRoom,item.playerUid,item.action||{});
        else changed=applyDominoAction(secret,state,actionRoom,item.playerUid,item.action||{});
        if(changed){
          if(state._updatedPlayers){Object.assign(players,state._updatedPlayers);delete state._updatedPlayers;}
          if(room.game==='blackjack')state.players=playerPublicRows({...room,players},secret,'blackjack');
          else state.players=playerPublicRows({...room,players},secret,'domino');
          await FB().setCardRoomSecret(tableCode,secret);
          for(const p of publicPlayers({...room,players})){
            const h=secret.hands?.[p.uid];if(room.game==='blackjack'&&h)await FB().setCardRoomPrivate(tableCode,p.uid,{cards:h.cards,status:h.status});
            if(room.game==='domino'&&h)await FB().setCardRoomPrivate(tableCode,p.uid,{tiles:h.tiles});
          }
          await FB().updateCardRoomState(tableCode,state,{status:state.phase==='finished'?'finished':'playing',players});
          room={...room,state,players};
          if(state.phase==='finished')break;
        }else{
          await FB().setCardRoomSecret(tableCode,secret);
        }
      }
    }catch(e){console.warn('Game Guess card-table host:',e);showTableError(`Não foi possível atualizar a rodada: ${e.message||'erro de conexão'}`);}
    finally{
      hostProcessing=false;
      // Uma ação pode chegar enquanto o anfitrião ainda está processando outra.
      // Reconsulta a sala para não deixar a última jogada esperando um novo evento.
      Promise.resolve().then(async()=>{
        try{
          const latest=await FB().getCardRoom(tableCode);
          if(!latest||!currentIsHost(latest)||latest.status!=='playing'||latest.state?.phase!=='playing')return;
          const latestSecret=await FB().getCardRoomSecret(tableCode);
          const pending=Object.values(latest.actions||{}).some(items=>Object.keys(items||{}).some(id=>!latestSecret?.seenActions?.[id]));
          if(pending)processHostActions(latest);
        }catch(e){console.warn('Game Guess card-table action rescan:',e);}
      });
    }
  }
  function renderRoomPlayers(room){return publicPlayers(room).map(p=>`<div class="gg-table-player ${p.uid===uid()?'me':''}"><span class="gg-table-seat">${Number(p.seat||0)}</span><div><b>${esc(p.name||'Jogador')}</b><small>${p.uid===room.hostUid?'👑 Anfitrião':`Assento ${p.seat}`}</small></div><strong>${Number(p.score||0)} pts</strong></div>`).join('');}
  function showTableError(message){for(const id of ['ggCardRoomError','ggCardRoomErrorLive']){const el=$(id);if(el){el.textContent=message;el.classList.remove('gg-hidden');}}}
  function hideTableError(){for(const id of ['ggCardRoomError','ggCardRoomErrorLive']){const el=$(id);if(el){el.textContent='';el.classList.add('gg-hidden');}}}
  async function openOnlineGame(game){
    activeGame=game;tableCode='';tableRoom=null;privateHand=null;selectedDomino='';
    if(tableUnsub){tableUnsub();tableUnsub=null;}if(privateUnsub){privateUnsub();privateUnsub=null;}
    $('ggCardRoomTitle').textContent=game==='blackjack'?'🃏 Blackjack Online':'🁣 Dominó Online';
    $('ggCardRoomSubtitle').textContent=game==='blackjack'?'Mesa casual para 2 a 4 jogadores. Sem apostas ou dinheiro real.':'Dominó de peças duplo-seis para 2 a 4 jogadores.';
    $('ggCardLobby').classList.remove('gg-hidden');$('ggCardTable').classList.add('gg-hidden');$('ggCardCodeInput').value='';$('ggCardRoomError').classList.add('gg-hidden');
    showScreen('ggCardRoomScreen');
  }
  async function connectCardRoom(code){
    tableCode=String(code||'').toUpperCase();hideTableError();
    if(tableUnsub){tableUnsub();tableUnsub=null;}if(privateUnsub){privateUnsub();privateUnsub=null;}
    $('ggCardLobby').classList.add('gg-hidden');$('ggCardTable').classList.remove('gg-hidden');$('ggCardRoomCode').textContent=tableCode;
    privateUnsub=FB().watchCardRoomPrivate(tableCode,h=>{privateHand=h;renderCardTable();});
    tableUnsub=FB().watchCardRoom(tableCode,room=>{
      if(!room){showTableError('A mesa foi encerrada ou não está mais disponível.');return;}
      tableRoom=room;renderCardTable();
      if(currentIsHost(room)&&room.status==='playing'&&room.state?.phase==='playing')processHostActions(room);
    });
  }
  function renderCardTable(){
    const room=tableRoom;if(!room)return;
    $('ggCardRoomCode').textContent=room.code;$('ggCardRoomPlayers').innerHTML=renderRoomPlayers(room);
    const host=currentIsHost(room),players=publicPlayers(room),game=room.game;
    $('ggCardTableStatus').textContent=room.status==='waiting'?`${players.length}/4 jogadores • compartilhe o código e aguarde seus amigos.`:room.status==='finished'?'Mesa encerrada.':'Partida em andamento • o anfitrião precisa permanecer conectado para processar as jogadas.';
    $('ggCardStart').classList.toggle('gg-hidden',!host||room.status!=='waiting');$('ggCardStart').disabled=players.length<2;
    $('ggCardStart').textContent=players.length<2?'AGUARDANDO 2 JOGADORES':'INICIAR PARTIDA';
    $('ggCardLeave').textContent=host?'ENCERRAR MESA':'SAIR DA MESA';
    $('ggCardActive').classList.toggle('gg-hidden',room.status!=='playing'&&room.status!=='finished');
    if(room.status==='waiting'){$('ggCardActive').innerHTML=`<div class="gg-table-waiting"><span class="gg-card-game-symbol">${game==='blackjack'?'🃏':'🁣'}</span><h3>Preparando a mesa</h3><p>Quando pelo menos dois jogadores entrarem, o anfitrião poderá começar.</p></div>`;return;}
    if(game==='blackjack')renderBlackjack(room);else renderDomino(room);
  }
  function playingCardHTML(c){
    return `<span class="gg-bj-card face ${cardColor(c.suit)}"><span class="gg-bj-corner top"><b>${esc(c.rank)}</b><i>${esc(c.suit)}</i></span><strong>${esc(c.suit)}</strong><span class="gg-bj-corner bottom"><b>${esc(c.rank)}</b><i>${esc(c.suit)}</i></span></span>`;
  }
  function blackjackBackHTML(){return '<span class="gg-bj-back-mark">GG<span>✦</span>GG</span>';}
  function renderBlackjack(room){
    const state=room.state||{},mine=privateHand||{cards:[],status:'waiting'},myTurn=state.currentUid===uid()&&state.phase==='playing',dealer=state.dealer||{};
    const seats=publicPlayers(room).map((p,index)=>{
      const row=state.players?.[p.uid]||{},isMe=p.uid===uid(),isTurn=p.uid===state.currentUid;
      const name=isMe?'Você':p.name||'Jogador';
      const initials=String(name).trim().split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase()||'GG';
      return `<div class="gg-bj-seat ${isMe?'is-you':''} ${isTurn?'is-turn':''}"><span class="gg-bj-seat-avatar">${esc(initials)}</span><span class="gg-bj-seat-copy"><b>${esc(name)}</b><small>${esc(row.status||'aguardando')}</small></span><span class="gg-bj-seat-score"><b>${row.total??'—'}</b><small>${row.total!==undefined?'pontos':`${row.handCount||0} cartas`}</small></span></div>`;
    }).join('');
    const dealerCards=(dealer.cards||[]).map(playingCardHTML).join('')+(dealer.hiddenCount?`<span class="gg-bj-card back">${blackjackBackHTML()}</span>`:'');
    const myCards=(mine.cards||[]).map(playingCardHTML).join('');
    const total=totalBJ(mine.cards||[]),result=state.results?.[uid()];
    $('ggCardActive').innerHTML=`<div class="gg-bj-board">
      <div class="gg-bj-table-shell">
        <div class="gg-bj-table-brand"><span>GAME GUESS</span><b>BLACKJACK</b><small>MESA PRIVADA • RODADA ${Number(state.round||1)}</small></div>
        <div class="gg-bj-seats">${seats}</div>
        <div class="gg-bj-dealer-zone">
          <div class="gg-bj-dealer-plaque"><span class="gg-bj-dealer-icon">♛</span><span><b>DEALER</b><small>${dealer.total!==undefined?dealer.total+' pontos':'aguardando revelar'}</small></span></div>
          <div class="gg-bj-cards dealer-cards">${dealerCards||`<span class="gg-bj-card back">${blackjackBackHTML()}</span>`}</div>
        </div>
        <div class="gg-bj-table-message"><span class="gg-bj-led"></span>${esc(state.message||'A mesa está pronta.')}</div>
        <div class="gg-bj-your-zone">
          <div class="gg-bj-your-label"><span><i>♠</i> SUA MÃO</span><b>${mine.cards?.length?total+' PONTOS':'AGUARDANDO'}</b></div>
          <div class="gg-bj-cards your-cards">${myCards||'<span class="gg-bj-card empty-card">Sua mão aparecerá aqui</span>'}</div>
          <div class="gg-bj-your-status">${esc(mine.status||'')}</div>
        </div>
        <div class="gg-bj-table-footer"><span>♣ 21 vence • Ás vale 1 ou 11</span><span>Partida casual • sem apostas</span></div>
      </div>
      <div class="gg-bj-control-dock">
        <div class="gg-bj-round-result">${state.phase==='playing'?`<span class="gg-bj-turn-light ${myTurn?'active':''}"></span>${myTurn?'Sua vez de jogar':'Aguardando a jogada da mesa'}`:result?`<b>${esc(result.result)}</b> • ${Number(result.points||0)} pontos ganhos`:esc(state.message||'Rodada encerrada.')}</div>
        <div class="gg-card-actions">${state.phase==='playing'?`<button class="primary-btn gg-bj-hit" id="ggBJHit" ${myTurn?'':'disabled'}><span>＋</span> COMPRAR CARTA</button><button class="secondary-btn gg-bj-stand" id="ggBJStand" ${myTurn?'':'disabled'}>PARAR</button>`:`${currentIsHost(room)?'<button class="primary-btn" id="ggCardNextRound">NOVA RODADA</button>':''}`}</div>
      </div>
    </div>`;
    $('ggCardNextRound')?.addEventListener('click',()=>beginBlackjack(room).catch(e=>showTableError(e.message)));
  }
  function dominoHalfHTML(value){
    const points={0:[],1:[5],2:[3,7],3:[3,5,7],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]};
    return `<span class="gg-domino-half" aria-label="${value}">${(points[value]||[]).map(pos=>`<i class="gg-domino-pip" style="grid-row:${Math.ceil(pos/3)};grid-column:${(pos-1)%3+1}"></i>`).join('')}</span>`;
  }
  function dominoTileHTML(tile,extra=''){
    return `<span class="gg-domino-tile ${extra} ${tile.a===tile.b?'is-double':''}">${dominoHalfHTML(tile.a)}<span class="gg-domino-divider"></span>${dominoHalfHTML(tile.b)}</span>`;
  }
  function canPlayDominoTile(tile,state){return state.chain?.length===0||tile.a===state.leftEnd||tile.b===state.leftEnd||tile.a===state.rightEnd||tile.b===state.rightEnd;}
  function renderDomino(room){
    const state=room.state||{},mine=privateHand||{tiles:[]},myTurn=state.currentUid===uid()&&state.phase==='playing',chain=state.chain||[];
    const line=chain.map(t=>dominoTileHTML(t,'on-table')).join('');
    const players=publicPlayers(room).map((p,index)=>{
      const row=state.players?.[p.uid]||{},isMe=p.uid===uid(),isTurn=p.uid===state.currentUid;
      const name=isMe?'Você':p.name||'Jogador';
      const initials=String(name).trim().split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase()||'GG';
      return `<div class="gg-domino-player ${isMe?'is-you':''} ${isTurn?'active':''}"><span class="gg-domino-avatar">${esc(initials)}</span><span class="gg-domino-player-copy"><b>${esc(name)}</b><small>${isTurn?'É a vez':esc(row.status||'na mesa')}</small></span><strong>${row.handCount??'—'} <small>peças</small></strong></div>`;
    }).join('');
    const hand=(mine.tiles||[]).map(t=>`<button type="button" class="gg-domino-hand ${selectedDomino===t.id?'selected':''} ${canPlayDominoTile(t,state)?'legal':''}" data-domino-tile="${esc(t.id)}" ${myTurn?'':'disabled'} aria-label="Peça ${t.a} por ${t.b}">${dominoTileHTML(t)}</button>`).join('');
    const selected=(mine.tiles||[]).find(t=>t.id===selectedDomino),leftOk=selected&&((selected.a===state.leftEnd)||(selected.b===state.leftEnd)),rightOk=selected&&((selected.a===state.rightEnd)||(selected.b===state.rightEnd)),hasLegalMove=(mine.tiles||[]).some(t=>canPlayDominoTile(t,state));
    $('ggCardActive').innerHTML=`<div class="gg-domino-board">
      <div class="gg-domino-header"><div><span class="gg-domino-overline">GAME GUESS • MESA PRIVADA</span><h3>DOMINÓ <small>DUPLO-SEIS</small></h3></div><div class="gg-domino-table-meta"><span>RODADA ${Number(state.round||1)}</span><span>${Number(state.stockCount||0)} PEÇAS NO MONTE</span></div></div>
      <div class="gg-domino-felt">
        <div class="gg-domino-seats">${players}</div>
        <div class="gg-domino-playfield">
          <div class="gg-domino-board-caption"><span>SEQUÊNCIA DA MESA</span><span>EXTREMIDADES ${state.leftEnd??'—'} / ${state.rightEnd??'—'}</span></div>
          <div class="gg-domino-chain"><span class="gg-domino-endcap left">${state.leftEnd??'·'}</span>${line||'<span class="gg-domino-empty">A primeira peça será colocada aqui</span>'}<span class="gg-domino-endcap right">${state.rightEnd??'·'}</span></div>
        </div>
        <div class="gg-domino-table-message"><span class="gg-domino-led"></span>${esc(state.message||'Aguardando os jogadores.')}</div>
      </div>
      <div class="gg-domino-rack">
        <div class="gg-domino-rack-head"><div><span>SEU SUPORTE</span><b>${mine.tiles?.length||0} PEÇAS</b></div><small>${myTurn?'Escolha uma peça para jogar':'Aguarde sua vez'}</small></div>
        <div class="gg-domino-hand-row">${hand||'<span class="gg-card-note">Nenhuma peça na mão.</span>'}</div>
      </div>
      <div class="gg-domino-actions">${myTurn&&state.phase==='playing'?`<div class="gg-domino-hint">${selected?'Peça selecionada. Escolha em qual ponta encaixar.':'Selecione uma peça do seu suporte.'}</div><div class="gg-card-actions"><button class="primary-btn" id="ggDominoLeft" ${selected&&leftOk?'':'disabled'}>↶ ENCAIXAR À ESQUERDA</button><button class="primary-btn" id="ggDominoRight" ${selected&&rightOk?'':'disabled'}>ENCAIXAR À DIREITA ↷</button><button class="secondary-btn" id="ggDominoDraw" ${Number(state.stockCount||0)>0&&!hasLegalMove?'':'disabled'}>COMPRAR PEÇA</button><button class="secondary-btn" id="ggDominoPass" ${Number(state.stockCount||0)===0&&!hasLegalMove?'':'disabled'}>PASSAR</button></div>`:`<div class="gg-card-result">${state.phase==='finished'?`Resultado: <b>${state.results?.[uid()]?.result||'fim da partida'}</b> • +${Number(state.results?.[uid()]?.points||0)} pontos`: 'Aguardando sua vez...'}</div>${state.phase==='finished'&&currentIsHost(room)?'<button class="primary-btn" id="ggCardNextRound">NOVA RODADA</button>':''}`}</div>
      <p class="gg-card-note">Dominó clássico duplo-seis • 2 a 4 jogadores • encaixe pelas extremidades • vitória por batida ou menor pontuação em caso de bloqueio.</p>
    </div>`;
    $('ggDominoLeft')?.addEventListener('click',()=>sendTableAction('play',{tileId:selectedDomino,side:'left'}));$('ggDominoRight')?.addEventListener('click',()=>sendTableAction('play',{tileId:selectedDomino,side:'right'}));$('ggDominoDraw')?.addEventListener('click',()=>sendTableAction('draw'));$('ggDominoPass')?.addEventListener('click',()=>sendTableAction('pass'));$('ggCardNextRound')?.addEventListener('click',()=>beginDomino(room).catch(e=>showTableError(e.message)));
    $('ggCardActive').querySelectorAll('[data-domino-tile]').forEach(btn=>btn.addEventListener('click',()=>{selectedDomino=selectedDomino===btn.dataset.dominoTile?'':btn.dataset.dominoTile;renderCardTable();}));
  }
  async function sendTableAction(type,extra={}){try{await FB().submitCardRoomAction(tableCode,{type,...extra});}catch(e){showTableError(e.message||'Não foi possível enviar a jogada.');}}
  async function startCurrentCardGame(){try{hideTableError();if(!tableRoom||!currentIsHost())throw new Error('Somente o anfitrião pode iniciar a partida.');if(activeGame==='blackjack')await beginBlackjack(tableRoom);else await beginDomino(tableRoom);}catch(e){showTableError(e.message||'Não foi possível iniciar a partida.');}}
  async function createOrJoin(mode){
    try{
      hideTableError();if(!FB()?.ready?.())throw new Error('O Firebase não está conectado. Faça login e confira firebase-config.js.');
      const code=mode==='create'?await FB().createCardRoom({game:activeGame}):await FB().joinCardRoom($('ggCardCodeInput').value,activeGame);
      await connectCardRoom(code);
    }catch(e){showTableError(e.message||'Não foi possível abrir a mesa.');}
  }
  async function leaveTable(){
    if(tableUnsub){tableUnsub();tableUnsub=null;}if(privateUnsub){privateUnsub();privateUnsub=null;}
    try{if(tableCode)await FB()?.leaveCardRoom?.(tableCode);}catch(e){console.warn(e);}
    tableCode='';tableRoom=null;privateHand=null;selectedDomino='';showScreen('homeScreen');
  }
  function buildScreens(){
    const hub=$('ggNewHub');if(!hub||booted)return false;booted=true;
    const grid=hub.querySelector('.gg-new-grid');if(grid){
      grid.insertAdjacentHTML('beforeend',`
        <article class="gg-new-card gg-card-feature" style="--accent:rgba(90,170,255,.22)"><span class="gg-new-icon">🃏</span><h3>Paciência</h3><p>Klondike clássico, 52 cartas, pilhas, fundações, desfazer e cronômetro.</p><button class="primary-btn" id="ggOpenSolitaire">JOGAR PACIÊNCIA</button><button class="secondary-btn" id="ggContinueSolitaire" hidden>CONTINUAR PARTIDA SALVA</button></article>
        <article class="gg-new-card gg-card-feature" style="--accent:rgba(255,205,89,.2)"><span class="gg-new-icon">♠️</span><h3>Blackjack Online</h3><p>Monte uma mesa privada com até quatro jogadores e dispute pontos contra o dealer.</p><button class="primary-btn" id="ggOpenBlackjack">ABRIR BLACKJACK</button></article>
        <article class="gg-new-card gg-card-feature" style="--accent:rgba(108,226,190,.2)"><span class="gg-new-icon">🁣</span><h3>Dominó Online</h3><p>Dominó duplo-seis em tempo real para até quatro participantes.</p><button class="primary-btn" id="ggOpenDomino">JOGAR DOMINÓ</button></article>`);
    }
    const solitaire=document.createElement('section');solitaire.className='screen gg-card-screen';solitaire.id='ggSolitaireScreen';solitaire.innerHTML=`
      <div class="gg-screen-head"><button class="back-link" type="button" data-card-home>← Início</button><div><span class="gg-tag">JOGO SOLO • KLONDIKE</span><h2>🃏 Paciência</h2><p>Organize as quatro fundações do Ás ao Rei, alternando cores no tabuleiro.</p></div></div>
      <div class="gg-game-panel gg-solitaire-panel"><div class="gg-sol-toolbar"><div class="gg-sol-stats"><span class="gg-game-chip"><small>MOVIMENTOS</small><b id="ggSolMoves">0 movimentos</b></span><span class="gg-game-chip"><small>TEMPO</small><b id="ggSolTime">00:00</b></span><span class="gg-game-chip"><small>RECORD</small><b id="ggSolBest">Melhor 1: —</b></span></div><div class="gg-sol-tool-actions"><label class="gg-sol-draw-choice">Comprar <select id="ggSolDrawCount"><option value="1">1 carta</option><option value="3">3 cartas</option></select></label><button class="secondary-btn" id="ggSolUndo">↶ DESFAZER</button><button class="secondary-btn" id="ggSolHint">💡 DICA</button><button class="secondary-btn" id="ggSolAuto">AUTO</button><button class="secondary-btn" id="ggSolContinue">CONTINUAR</button><button class="primary-btn" id="ggSolNew">NOVO JOGO</button></div></div>
      <div class="gg-sol-table-surface"><div class="gg-sol-top-row"><div class="gg-sol-pile-group"><span class="gg-sol-pile-caption">MONTE</span><div class="gg-sol-stack" id="ggSolStock"></div></div><div class="gg-sol-pile-group"><span class="gg-sol-pile-caption">DESCARTE</span><div class="gg-sol-stack" id="ggSolWaste"></div></div><div class="gg-sol-spacer"></div><div class="gg-sol-foundation-group"><span class="gg-sol-pile-caption">FUNDAÇÕES</span><div class="gg-sol-founds" id="ggSolFoundations"></div></div></div>
      <div class="gg-sol-tableau-heading"><span>COLUNAS DO JOGO</span><small>Vermelho alternado com preto</small></div><div class="gg-sol-tableau" id="ggSolTableau"></div></div>
      <div class="gg-sol-bottom-bar"><div class="gg-feedback" id="ggSolStatus">Compre cartas do monte e organize sequências alternando vermelho e preto.</div><p class="gg-card-note">Clique no monte para comprar. Arraste uma carta aberta para outra coluna ou fundação, ou clique para selecionar e depois escolher o destino.</p></div></div>`;
    const table=document.createElement('section');table.className='screen gg-card-screen';table.id='ggCardRoomScreen';table.innerHTML=`
      <div class="gg-screen-head"><button class="back-link" type="button" data-card-home>← Início</button><div><span class="gg-tag">MESA ONLINE • ATÉ 4 JOGADORES</span><h2 id="ggCardRoomTitle">Jogo Online</h2><p id="ggCardRoomSubtitle"></p></div></div>
      <div id="ggCardLobby" class="gg-card-lobby"><div class="gg-game-panel"><div class="gg-card-lobby-grid"><div class="gg-party-option"><span class="gg-new-icon">👑</span><h3>Criar mesa privada</h3><p>Você será o anfitrião. Compartilhe o código para seus amigos entrarem.</p><button class="primary-btn" id="ggCardCreate">CRIAR MESA</button></div><div class="gg-party-option"><span class="gg-new-icon">🔑</span><h3>Entrar com código</h3><p>Digite o código de seis caracteres da mesa.</p><div class="gg-party-form"><input id="ggCardCodeInput" maxlength="6" placeholder="ABC123" autocomplete="off"><button class="secondary-btn" id="ggCardJoin">ENTRAR</button></div></div></div><div class="gg-card-error gg-hidden" id="ggCardRoomError" role="alert"></div></div><aside class="gg-game-panel"><h3>Como funciona</h3><p>1. Crie a mesa e envie o código aos seus amigos.</p><p>2. Cada participante entra com sua própria conta.</p><p>3. O anfitrião inicia com pelo menos dois jogadores.</p><p>4. As partidas são casuais e não alteram o RP.</p><p class="gg-card-note">O anfitrião precisa permanecer conectado durante a partida para processar as jogadas em tempo real.</p></aside></div>
      <div id="ggCardTable" class="gg-hidden"><div class="gg-game-panel"><div class="gg-game-top"><div><span class="gg-tag">CÓDIGO DA MESA</span><h2 class="gg-party-code" id="ggCardRoomCode">------</h2></div><button class="secondary-btn" id="ggCardCopy">COPIAR CÓDIGO</button></div><div class="gg-card-error gg-hidden" id="ggCardRoomErrorLive" role="alert"></div><div class="gg-party-status" id="ggCardTableStatus"></div><div class="gg-card-player-grid" id="ggCardRoomPlayers"></div><div class="gg-card-room-controls"><button class="primary-btn" id="ggCardStart">INICIAR PARTIDA</button><button class="secondary-btn" id="ggCardLeave">SAIR DA MESA</button></div></div><div class="gg-game-panel gg-card-active gg-hidden" id="ggCardActive"></div></div>`;
    $('ggPartyScreen')?.insertAdjacentElement('afterend',solitaire);solitaire.insertAdjacentElement('afterend',table);
    $('ggOpenSolitaire').onclick=()=>{showScreen('ggSolitaireScreen');newSolitaire();};$('ggContinueSolitaire').onclick=continueSolitaire;
    $('ggOpenBlackjack').onclick=()=>openOnlineGame('blackjack');$('ggOpenDomino').onclick=()=>openOnlineGame('domino');
    solitaire.addEventListener('click',handleSolClick);bindSolitaireDrag();
    $('ggSolNew').onclick=()=>{if(sol&&solMoves>0&&!confirm('Começar uma nova partida? A partida salva será substituída.'))return;newSolitaire();};$('ggSolUndo').onclick=solUndo;$('ggSolHint').onclick=hintSolMove;$('ggSolContinue').onclick=continueSolitaire;$('ggSolAuto').onclick=()=>{if(!solAutoMove())$('ggSolStatus').textContent='Nenhuma carta pode ir para a fundação agora.';};$('ggSolDrawCount').onchange=e=>{solDrawCount=Number(e.target.value)===3?3:1;persistSolitaire();renderSolitaire();};bindSolitaireKeyboard();updateSolContinueButtons();
    table.querySelectorAll('[data-card-home]').forEach(b=>b.onclick=()=>leaveTable());
    $('ggCardCreate').onclick=()=>createOrJoin('create');$('ggCardJoin').onclick=()=>createOrJoin('join');$('ggCardStart').onclick=startCurrentCardGame;$('ggCardLeave').onclick=leaveTable;
    $('ggCardCopy').onclick=()=>{navigator.clipboard?.writeText(tableCode).then(()=>toast('Código copiado',tableCode)).catch(()=>toast('Código da mesa',tableCode));};
    $('ggCardCodeInput').addEventListener('input',e=>e.target.value=e.target.value.toUpperCase().replace(/[^A-HJ-NP-Z2-9]/g,'').slice(0,6));
    $('ggCardCodeInput').addEventListener('keydown',e=>{if(e.key==='Enter')createOrJoin('join');});
    $('ggCardActive').addEventListener('click',ev=>{if(ev.target.id==='ggBJHit')sendTableAction('hit');if(ev.target.id==='ggBJStand')sendTableAction('stand');});
    return true;
  }
  function init(){if(buildScreens())return;let tries=0;const timer=setInterval(()=>{if(buildScreens()||++tries>80)clearInterval(timer);},100);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
