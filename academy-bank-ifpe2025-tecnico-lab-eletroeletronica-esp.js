// Banco IFPE 2025 — FUNCERN, TAE (Edital REI/IFPE nº 039/2025), cargo 204
// Técnico de Laboratório — Área Eletroeletrônica (TAE) (nível médio/técnico), prova de 50 questões aplicada em
// 26/10/2025. Importadas SÓ as 7 questões de Conhecimentos Específicos
// (31–50) aproveitáveis (questões 31, 32, 33, 34, 35, 36, 42): o núcleo comum 1–30 do nível
// médio/técnico já importado pelo cargo 201 (Assistente em Administração),
// gabarito idêntico em 1–30 — não duplicado. Gabarito oficial FINAL
// pós-recursos da FUNCERN, publicado em 05/11/2025
// (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332);
// específicas 31–50 = DDBEABACBEACDBAEACEC.
// Exclusões: Q37: circuito com amplificadores operacionais em figura (valores/topologia só na imagem); Q38: alternativas são expressões booleanas em imagem, sem texto extraível; Q39: frações das alternativas não extraíveis do PDF (fórmula em imagem); Q40: polaridade da ponte de Wheatstone definida na figura; Q41: sinal de tensão apresentado em gráfico no caderno; Q43: topologia da polarização do transistor definida na figura; Q44: alternativas são fórmulas não extraíveis do PDF (imagem/fonte matemática); Q45: circuito ceifador mostrado em figura (topologia só na imagem); Q46: circuito contador em figura e alternativas em imagem; Q47: regulador série ilustrado em imagem (valores dos resistores só na figura); Q48: circuito RLC em figura (valores dos componentes só na imagem); Q49: circuito apresentado em figura no caderno; Q50: valores dos resistores e fórmulas das alternativas não extraíveis do PDF (fonte matemática).
// Caderno oficial divulgado pela FUNCERN na página
// funcern.br/concursos/ifpe-tae-2025 (pasta pública "Cadernos de Provas" no
// Google Drive, arquivo "204 - TÉCNICO DE LABORATÓRIO - ÁREA ELETROELETRÔNICA1.pdf"); transcrição conferida questão a
// questão contra o gabarito final.
// Vínculo PE 2027: específicas de cargo TAE de instituto federal em
// Pernambuco, no padrão FUNCERN esperado para IFPE/UFPE/UPE e órgãos de PE.
// Explicações próprias do Game Guess.
(() => {
  'use strict';
  const questions =   [
        {
              "id": "ifpe2025-tecnico-lab-eletroeletronica-esp-031",
              "subject": "Eletroeletrônica",
              "topic": "Microcontroladores — interrupções",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Fácil",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Eletroeletrônica (TAE), questão 31) Em um microcontrolador, a CPU está executando uma tarefa quando ocorre a ativação de um sinal de um sensor externo crítico. A CPU suspende a tarefa em andamento, direciona o fluxo para uma rotina de atendimento e, ao final, continua exatamente no ponto onde estava. Esse comportamento caracteriza",
              "options": [
                    "pooling do sinal externo.",
                    "reset de sistema.",
                    "chamada de sub-rotina.",
                    "interrupção externa.",
                    "acesso direto à memória."
              ],
              "answer": 3,
              "explanation": "Suspender a tarefa, atender rotina e retomar do mesmo ponto é interrupção externa (D).",
              "optionExplanations": [
                    "Polling é verificar o sinal repetidamente por software.",
                    "Reset reinicia o sistema, não retoma a tarefa.",
                    "Sub-rotina é chamada pelo próprio programa.",
                    "Correta: sensor externo gera interrupção e a CPU retoma depois.",
                    "DMA transfere dados sem passar pela CPU."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Eletroeletrônica (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 204 Técnico de Laboratório — Área Eletroeletrônica (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1qyCOEk9nQ5hVoaNqFWdDY1-dxjCJOTUb/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-eletroeletronica-esp-032",
              "subject": "Eletroeletrônica",
              "topic": "Transformadores — impedância refletida",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Médio",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Eletroeletrônica (TAE), questão 32) Em um transformador ideal com relação de espiras 220:22, uma carga puramente resistiva de 50 Ω é conectada ao secundário. Dessa forma, a impedância do circuito primário vista pela fonte é de",
              "options": [
                    "500 Ω",
                    "50 Ω",
                    "5 Ω",
                    "5000 Ω",
                    "0,5 Ω"
              ],
              "answer": 3,
              "explanation": "Relação 10:1 reflete a carga por 10²: 50 × 100 = 5000 Ω (D).",
              "optionExplanations": [
                    "Usaria fator 10, sem elevar ao quadrado.",
                    "É a carga do secundário, sem reflexão.",
                    "Inverte a relação de espiras.",
                    "Correta: Zprimário = 50 × (220/22)² = 5000 Ω.",
                    "Inverte e eleva ao quadrado ao contrário."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Eletroeletrônica (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 204 Técnico de Laboratório — Área Eletroeletrônica (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1qyCOEk9nQ5hVoaNqFWdDY1-dxjCJOTUb/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-eletroeletronica-esp-033",
              "subject": "Eletroeletrônica",
              "topic": "Osciloscópio — trigger",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Fácil",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Eletroeletrônica (TAE), questão 33) Para um técnico que está tentando visualizar um sinal senoidal em um osciloscópio, a imagem na tela parece “correr” horizontalmente, tornando-se instável e impossível de ser analisada. O recurso do osciloscópio projetado especificamente para resolver esse problema, estabilizando a imagem ao sincronizar a varredura horizontal com um ponto repetitivo do sinal de entrada, é o(a)",
              "options": [
                    "seletor de tempo.",
                    "trigger (gatilho).",
                    "atenuador vertical.",
                    "compensação de ponta de prova.",
                    "seletor do acoplamento DC/AC."
              ],
              "answer": 1,
              "explanation": "O trigger sincroniza a varredura com um ponto repetitivo do sinal e estabiliza a imagem (B).",
              "optionExplanations": [
                    "Seletor de tempo ajusta a base de tempo, não sincroniza.",
                    "Correta: gatilho estabiliza a forma de onda.",
                    "Atenuador vertical ajusta amplitude.",
                    "Compensação da ponta corrige a resposta da ponta.",
                    "Acoplamento DC/AC filtra componente contínua."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Eletroeletrônica (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 204 Técnico de Laboratório — Área Eletroeletrônica (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1qyCOEk9nQ5hVoaNqFWdDY1-dxjCJOTUb/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-eletroeletronica-esp-034",
              "subject": "Eletroeletrônica",
              "topic": "Sistemas digitais — complemento a 2",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Médio",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Eletroeletrônica (TAE), questão 34) Três números binários de 4 bits, representados em complemento a 2, são: A = 0110; B = 1100; C = 0101. O valor decimal da soma A + B + C é igual a",
              "options": [
                    "6",
                    "-1",
                    "15",
                    "23",
                    "7"
              ],
              "answer": 4,
              "explanation": "A = 6, B = −4 (1100 em complemento a 2) e C = 5; soma = 7 (E).",
              "optionExplanations": [
                    "É só o valor de A.",
                    "Resultado de conta com sinal errado.",
                    "Somaria B como +4 (sem sinal).",
                    "Trataria todos como sem sinal (6+12+5).",
                    "Correta: 6 + (−4) + 5 = 7."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Eletroeletrônica (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 204 Técnico de Laboratório — Área Eletroeletrônica (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1qyCOEk9nQ5hVoaNqFWdDY1-dxjCJOTUb/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-eletroeletronica-esp-035",
              "subject": "Eletroeletrônica",
              "topic": "Conversores D/A",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Médio",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Eletroeletrônica (TAE), questão 35) Um conversor digital/analógico (D/A) de 5 bits, operando em codificação binária natural e conversão linear, fornece uma saída de 0,6V quando a entrada aplicada é 00011. Considerando que a tensão de fundo de escala corresponde ao código máximo de entrada (11111), a saída de fundo de escala do conversor, em V é",
              "options": [
                    "6,2V",
                    "6V",
                    "6,4V",
                    "5,8V",
                    "5,5V"
              ],
              "answer": 0,
              "explanation": "00011 = 3 LSB = 0,6 V, logo 1 LSB = 0,2 V; fundo de escala 31 × 0,2 = 6,2 V (A).",
              "optionExplanations": [
                    "Correta: 31 códigos × 0,2 V = 6,2 V.",
                    "Usaria 30 códigos em vez de 31.",
                    "Usaria 32 códigos (2⁵) em vez do código máximo 31.",
                    "Conta não fecha com o LSB de 0,2 V.",
                    "Conta não fecha com o LSB de 0,2 V."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Eletroeletrônica (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 204 Técnico de Laboratório — Área Eletroeletrônica (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1qyCOEk9nQ5hVoaNqFWdDY1-dxjCJOTUb/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-eletroeletronica-esp-036",
              "subject": "Eletroeletrônica",
              "topic": "Indutores — relação tensão-corrente",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Médio",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Eletroeletrônica (TAE), questão 36) A tensão induzida em um indutor de 5mH mantém-se constante e igual a +20mV no intervalo de 2ms a 4 ms. Sabendo-se que a corrente inicial do indutor (antes de 2ms) é nula, é possível afirmar que a corrente do indutor no intervalo de 2ms a 4ms varia",
              "options": [
                    "linearmente com taxa de 3A/s.",
                    "linearmente com taxa de 4A/s.",
                    "exponencialmente com constante de tempo τ = 2ms.",
                    "linearmente com taxa de 2A/s.",
                    "exponencialmente com constante de tempo τ = 1ms."
              ],
              "answer": 1,
              "explanation": "v = L·di/dt, logo di/dt = 20 mV / 5 mH = 4 A/s, variação linear (B).",
              "optionExplanations": [
                    "Taxa não fecha com v/L.",
                    "Correta: tensão constante gera rampa de corrente a 4 A/s.",
                    "Sem resistor não há exponencial com essa constante.",
                    "Taxa é metade da calculada.",
                    "Sem resistor não há exponencial com essa constante."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Eletroeletrônica (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 204 Técnico de Laboratório — Área Eletroeletrônica (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1qyCOEk9nQ5hVoaNqFWdDY1-dxjCJOTUb/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-eletroeletronica-esp-042",
              "subject": "Eletroeletrônica",
              "topic": "Potência trifásica — correção do fator de potência",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Difícil",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Eletroeletrônica (TAE), questão 42) Uma carga trifásica consumia uma potência aparente S com fator de potência de 0,6 (indutivo). No intuito de elevar o fator de potência para 0,92, adicionou-se um banco de capacitores de potência reativa 125kVAr. Após a instalação, a potência aparente final consumida passou a ser de 150kVA. A potência aparente S (antes da instalação do banco de capacitores) e a potência ativa consumidas pela carga têm valores, respectivamente:",
              "options": [
                    "S = 150kVA e P = 138kW",
                    "S = 150kVA e P = 90kW",
                    "S = 230kVA e P = 138kW",
                    "S = 230kVA e P = 211,6kW",
                    "S = 138kVA e P = 230kW"
              ],
              "answer": 2,
              "explanation": "P não muda: P = 150 × 0,92 = 138 kW; antes S = P/0,6 = 230 kVA (C).",
              "optionExplanations": [
                    "S inicial não é igual ao final.",
                    "P seria 150 × 0,6, usando o FP antigo no S final.",
                    "Correta: P = 138 kW e S inicial = 230 kVA.",
                    "211,6 seria 230 × 0,92, misturando os instantes.",
                    "Inverte P e S."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Eletroeletrônica (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 204 Técnico de Laboratório — Área Eletroeletrônica (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1qyCOEk9nQ5hVoaNqFWdDY1-dxjCJOTUb/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        }
  ];
  window.GameGuessAcademyBankIfpe2025TecnicoLabEletroeletronicaEsp = { questions };
  const v5 = window.GameGuessAcademyContentV5;
  if (v5 && Array.isArray(v5.questions)) v5.questions.push(...questions);
})();
