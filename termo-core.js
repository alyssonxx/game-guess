(() => {
  'use strict';
  const SOLUTIONS = Object.freeze(["abafo", "abalo", "abano", "abate", "abeto", "abrir", "abril", "abuso", "acaso", "aceno", "aceso", "achar", "acima", "adega", "adeus", "adiar", "adubo", "afeto", "afiar", "agora", "agudo", "ainda", "alado", "algas", "algoz", "altar", "aluno", "amada", "amado", "amora", "andar", "anexo", "animo", "antes", "apelo", "apoio", "apito", "areia", "arfar", "arame", "arcar", "arder", "ardor", "aroma", "arroz", "astro", "atado", "ativo", "autor", "aviso", "aviao", "azedo", "babar", "bacia", "balao", "balde", "banco", "banda", "banho", "barba", "barco", "barro", "basta", "bater", "beber", "beijo", "berro", "bicho", "bloco", "bolsa", "bomba", "borda", "botao", "brasa", "bravo", "breve", "briga", "brisa", "broto", "busca", "caber", "cabra", "cacho", "caixa", "calor", "campo", "canal", "canoa", "canto", "capaz", "carga", "cargo", "carne", "carro", "carta", "casco", "causa", "cavar", "cerca", "cerco", "certo", "cesto", "chave", "cheio", "chuva", "cifra", "cinco", "cinto", "civil", "claro", "clima", "clube", "cobra", "coisa", "colar", "comer", "conta", "coral", "corpo", "corte", "couro", "cravo", "credo", "crime", "cruel", "culpa", "cunha", "dados", "danca", "dente", "dever", "digno", "disco", "drama", "duelo", "duplo", "exato", "falar", "falta", "farol", "favor", "feira", "feliz", "ferir", "festa", "fibra", "ficha", "filme", "final", "firme", "folha", "fonte", "forte", "fraco", "frase", "freio", "fruta", "fugir", "fuzil", "garfo", "garra", "gasto", "geral", "girar", "globo", "golpe", "gosto", "grave", "grama", "grito", "grupo", "hotel", "humor", "icone", "idade", "ideal", "igual", "imune", "janta", "jogar", "jovem", "juros", "lapis", "largo", "laser", "lavar", "lebre", "legal", "leite", "lento", "lenda", "linha", "lista", "livro", "lugar", "lunar", "magia", "maior", "malha", "manga", "marco", "massa", "medio", "menor", "mente", "metal", "metro", "milho", "minha", "minar", "monte", "moral", "morro", "motor", "mundo", "navio", "negro", "nervo", "nivel", "ninho", "nobre", "noite", "norma", "norte", "nuvem", "oeste", "olhar", "opaco", "ordem", "outro", "pacto", "padre", "palco", "papel", "pardo", "parte", "passo", "pausa", "pegar", "peito", "peixe", "pedra", "perda", "perna", "perto", "piano", "pinga", "pires", "pista", "plano", "poder", "polvo", "pomar", "ponte", "porta", "praia", "prato", "prazo", "preco", "preso", "preta", "preto", "prima", "primo", "prova", "pulso", "queda", "radar", "raiva", "regra", "reino", "renda", "rival", "ritmo", "roupa", "saber", "sabao", "sabor", "sacar", "sagaz", "salsa", "salto", "santo", "saude", "selva", "senha", "senso", "serra", "signo", "sinal", "sitio", "sobra", "solar", "sonar", "sonho", "sorte", "suado", "subir", "sujar", "super", "surdo", "tarde", "tecla", "tempo", "tenis", "termo", "terra", "terno", "texto", "tigre", "tinta", "tocar", "tocha", "torre", "total", "trigo", "troco", "turma", "vapor", "velar", "velho", "vento", "verba", "verde", "verso", "vidro", "vigor", "vinho", "viral", "viver", "vocal", "volta", "zebra", "zelar", "zumbi", "abria", "acido", "acude", "adora", "afago", "agito", "aguar", "aliar", "amido", "amplo", "aparo", "arado", "arara", "ardil", "armar", "assim", "atear", "atrio", "baixo", "balir", "banal", "banir", "barca", "beata", "bento", "bocal", "bolha", "bolso", "brabo", "broca", "bruxa", "bucal", "cacau", "calar", "calda", "calmo", "capim", "carma", "catar", "cauda", "ceder", "celta", "censo", "cetim", "chaga", "chama", "chato", "checo", "choro", "cisco", "cisne", "citar", "coala", "cofre", "comum", "coroa", "cupom", "curva", "danar", "debil", "dedal", "denso", "dieta", "dizer", "dobra", "doido", "dorso", "dreno", "ecoar", "elite", "enjoa", "etapa", "exibe", "faixa", "fardo", "farto", "febre", "feixe", "feraz", "ferro", "fiapo", "ficar", "fogao", "folga", "forca", "forma", "forno", "fosso", "frade", "frete", "frito", "funda", "furar", "gerar", "gesto", "giria", "glote", "grato", "greve", "gruta", "haver", "heroi", "hiena", "horta", "idoso", "ileso", "impar", "jarda", "jeito", "lagar", "lagoa", "lanca", "lapso", "larva", "lazer", "leigo", "leito", "lente", "levar", "lindo", "lombo", "louco", "luzir", "macho", "macio", "magoa", "malta", "manto", "marca", "matar", "meigo", "melar", "moeda", "morto", "natal", "nevoa", "ninar", "noivo", "optar", "orgao", "pavor", "pisar", "plebe", "porao", "quase", "quilo", "rapaz", "rasgo", "relva", "rimar", "risca", "roubo", "rubro", "salao", "secar", "sedar", "selar", "serio", "setor", "sigla", "socar", "sogra", "tenso", "topar", "trair", "trama", "trapo", "trevo", "urdir", "urubu", "vadio", "vagao", "varal", "vazio", "veado", "vicio", "vinha", "viuva", "gente", "ponto", "valor"]);
  const WORD_SET = new Set(SOLUTIONS);
  const GUESS_WORD_SET = new Set(SOLUTIONS);
  const importedWords = window.GameGuessTermoDictionary?.words;
  if (importedWords && typeof importedWords[Symbol.iterator] === 'function') {
    for (const value of importedWords) {
      const word = norm(value);
      if (word.length === 5 && /^[a-z]{5}$/.test(word)) GUESS_WORD_SET.add(word);
    }
  }
  function norm(value) { return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]/g, ''); }
  // O dicionário de palpites guarda só a forma normalizada (sem acento/cedilha),
  // então PRAÇA e PRACA validam igual. Para exibição, estas formas acentuadas
  // comuns (todas presentes no dicionário/soluções) são restauradas na tela.
  const DISPLAY_FORMS = Object.freeze({
    abaco:'ábaco', acido:'ácido', acude:'açude', aguia:'águia', alibi:'álibi',
    amago:'âmago', animo:'ânimo', ansia:'ânsia', apice:'ápice', aquem:'aquém',
    arduo:'árduo', arido:'árido', atomo:'átomo', atrio:'átrio', aurea:'áurea',
    aviao:'avião', avido:'ávido', balao:'balão', bonus:'bônus', botao:'botão',
    calca:'calça', danca:'dança', debil:'débil', docil:'dócil', epoca:'época',
    etica:'ética', exito:'êxito', facil:'fácil', fogao:'fogão', forca:'força',
    genio:'gênio', giria:'gíria', graca:'graça', habil:'hábil', harem:'harém',
    heroi:'herói', hifen:'hífen', icone:'ícone', impar:'ímpar', indio:'índio',
    irmao:'irmão', juizo:'juízo', lanca:'lança', lapis:'lápis', licao:'lição',
    limao:'limão', mamao:'mamão', medio:'médio', melao:'melão', movel:'móvel',
    nacao:'nação', nenem:'neném', nevoa:'névoa', nivel:'nível', nocao:'noção',
    opcao:'opção', orfao:'órfão', orgao:'órgão', otica:'ótica', otimo:'ótimo',
    ovulo:'óvulo', oxido:'óxido', polen:'pólen', porao:'porão', porem:'porém',
    praca:'praça', preco:'preço', radio:'rádio', razao:'razão', refem:'refém',
    sabao:'sabão', salao:'salão', saude:'saúde', secao:'seção', serio:'sério',
    sitio:'sítio', sotao:'sótão', tenis:'tênis', tunel:'túnel', umido:'úmido',
    unico:'único', vagao:'vagão', vicio:'vício', virus:'vírus', visao:'visão',
    viuva:'viúva'
  });
  function displayForm(value) { const word = norm(value); return DISPLAY_FORMS[word] || word; }
  const LETTER_RE = /^[A-ZÁÀÂÃÉÊÍÓÔÕÚÜÇ]$/;
  function cleanLetter(value) {
    const letter = String(value || '').normalize('NFC').toUpperCase();
    return LETTER_RE.test(letter) ? letter : '';
  }
  function evaluate(guess, target) {
    const g=[...norm(guess)], t=[...norm(target)], status=Array(5).fill('absent'), counts={};
    for(let i=0;i<5;i++){if(g[i]===t[i])status[i]='correct';else counts[t[i]]=(counts[t[i]]||0)+1;}
    for(let i=0;i<5;i++){if(status[i]==='correct')continue;if(counts[g[i]]>0){status[i]='present';counts[g[i]]--;}}
    return status;
  }
  function placeLetter(cells, cursor, letter) {
    const nextCells = Array.from({ length: 5 }, (_, i) => String(cells?.[i] || '').slice(0, 1));
    const value = cleanLetter(letter);
    if (!value) return { cells: nextCells, cursor };
    let at = Number.isInteger(cursor) && cursor >= 0 && cursor < 5 ? cursor : nextCells.findIndex(x => !x);
    if (at < 0 || at > 4) return { cells: nextCells, cursor: -1 };
    nextCells[at] = value;
    let next = -1;
    for (let i = at + 1; i < 5; i++) if (!nextCells[i]) { next = i; break; }
    if (next < 0) for (let i = 0; i < at; i++) if (!nextCells[i]) { next = i; break; }
    return { cells: nextCells, cursor: next };
  }
  function backspace(cells, cursor) {
    const nextCells = Array.from({ length: 5 }, (_, i) => String(cells?.[i] || '').slice(0, 1));
    let at = Number.isInteger(cursor) ? cursor : 0;
    if (at < 0 || at > 4) at = 4;
    if (nextCells[at]) {
      nextCells[at] = '';
      return { cells: nextCells, cursor: at };
    }
    for (let i = at - 1; i >= 0; i--) {
      if (nextCells[i]) {
        nextCells[i] = '';
        return { cells: nextCells, cursor: i };
      }
    }
    return { cells: nextCells, cursor: Math.max(0, at) };
  }
  // Persistência da partida em andamento, uma por modo, para recarregar a
  // página ou trocar de modo não apagar o progresso. O storage é injetado
  // (localStorage no navegador, stub nos testes) e qualquer falha dele
  // (modo privado, cota, JSON corrompido) vira "sem partida salva".
  const ROUND_KEY = 'gameGuessTermoRoundV1';
  const MODE_SHAPE = { single: { targets: 1, attempts: 6 }, duet: { targets: 2, attempts: 7 }, quartet: { targets: 4, attempts: 9 } };
  function sanitizeRound(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const shape = MODE_SHAPE[raw.mode];
    if (!shape || !Array.isArray(raw.targets) || raw.targets.length !== shape.targets) return null;
    const targets = raw.targets.map(norm);
    if (targets.some(w => w.length !== 5 || !WORD_SET.has(w)) || new Set(targets).size !== targets.length) return null;
    if (!Array.isArray(raw.guesses) || raw.guesses.length > shape.attempts) return null;
    const guesses = raw.guesses.map(norm);
    // Palpite pode ter sido validado só pela API, fora do dicionário local.
    if (guesses.some(w => w.length !== 5)) return null;
    const cells = Array.from({ length: 5 }, (_, i) => cleanLetter(Array.isArray(raw.cells) ? raw.cells[i] : ''));
    let cursor = Number.isInteger(raw.cursor) && raw.cursor >= -1 && raw.cursor < 5 ? raw.cursor : cells.findIndex(x => !x);
    if (cursor < 0 && cells.some(x => !x)) cursor = cells.findIndex(x => !x);
    // solvedAt é recalculado dos palpites, nunca confiado do storage.
    const solvedAt = targets.map(t => { const i = guesses.indexOf(t); return i < 0 ? null : i; });
    return { mode: raw.mode, targets, guesses, solvedAt, cells, cursor };
  }
  function createRoundStore(storage) {
    function readAll() {
      try {
        const data = JSON.parse(storage?.getItem(ROUND_KEY) || 'null');
        if (!data || typeof data !== 'object' || data.version !== 1) return { version: 1, lastMode: null, sessionScore: 0, rounds: {} };
        return {
          version: 1,
          lastMode: MODE_SHAPE[data.lastMode] ? data.lastMode : null,
          sessionScore: Number.isFinite(data.sessionScore) && data.sessionScore > 0 ? Math.floor(data.sessionScore) : 0,
          rounds: data.rounds && typeof data.rounds === 'object' ? data.rounds : {}
        };
      } catch { return { version: 1, lastMode: null, sessionScore: 0, rounds: {} }; }
    }
    function writeAll(data) { try { storage?.setItem(ROUND_KEY, JSON.stringify(data)); } catch {} }
    return {
      load(mode) {
        const data = readAll(), round = sanitizeRound(data.rounds[mode]);
        return round && round.mode === mode ? { ...round, sessionScore: data.sessionScore } : null;
      },
      loadLastMode() { return readAll().lastMode; },
      save(round) {
        const clean = sanitizeRound(round);
        if (!clean) return false;
        const data = readAll();
        data.rounds[clean.mode] = { ...clean, cells: [...clean.cells] };
        data.lastMode = clean.mode;
        if (Number.isFinite(round.sessionScore) && round.sessionScore >= 0) data.sessionScore = Math.floor(round.sessionScore);
        writeAll(data);
        return true;
      },
      clear(mode, sessionScore) {
        if (!MODE_SHAPE[mode]) return;
        const data = readAll();
        delete data.rounds[mode];
        data.lastMode = mode;
        if (Number.isFinite(sessionScore) && sessionScore >= 0) data.sessionScore = Math.floor(sessionScore);
        writeAll(data);
      },
      saveSessionScore(sessionScore) {
        if (!Number.isFinite(sessionScore) || sessionScore < 0) return;
        const data = readAll();
        data.sessionScore = Math.floor(sessionScore);
        writeAll(data);
      }
    };
  }
  window.GameGuessTermoCore = {
    SOLUTIONS, norm, evaluate, displayForm, DISPLAY_FORMS, createRoundStore, ROUND_KEY,
    isValid(value) { const word=norm(value); return word.length===5 && GUESS_WORD_SET.has(word); },
    guessWordCount() { return GUESS_WORD_SET.size; },
    placeLetter, backspace
  };
})();
