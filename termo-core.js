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
  function evaluate(guess, target) {
    const g=[...norm(guess)], t=[...norm(target)], status=Array(5).fill('absent'), counts={};
    for(let i=0;i<5;i++){if(g[i]===t[i])status[i]='correct';else counts[t[i]]=(counts[t[i]]||0)+1;}
    for(let i=0;i<5;i++){if(status[i]==='correct')continue;if(counts[g[i]]>0){status[i]='present';counts[g[i]]--;}}
    return status;
  }
  function placeLetter(cells, cursor, letter) {
    const nextCells = Array.from({ length: 5 }, (_, i) => String(cells?.[i] || '').slice(0, 1));
    const value = String(letter || '').toUpperCase();
    if (!/^[A-Z]$/.test(value)) return { cells: nextCells, cursor };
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
  window.GameGuessTermoCore = {
    SOLUTIONS, norm, evaluate,
    isValid(value) { const word=norm(value); return word.length===5 && GUESS_WORD_SET.has(word); },
    guessWordCount() { return GUESS_WORD_SET.size; },
    placeLetter, backspace
  };
})();
