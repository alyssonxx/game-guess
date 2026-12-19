(() => {
  'use strict';
  // Banco São Joaquim do Monte (PE) 2018 — Prefeitura de São
  // Joaquim do Monte-PE, Edital nº 01/2017 (republicado em
  // 21/12/2017, Instituto ADM&TEC), cargo Auxiliar
  // Administrativo (nível médio, turno da manhã), prova
  // objetiva aplicada em 25/02/2018: 30 questões de múltipla
  // escolha (A-D), 10 de Conhecimentos Gerais (Matemática
  // q1-5 e interpretação do texto "Documento de Matuto"
  // q6-10, texto-base incorporado às questões importadas) +
  // 20 de Conhecimentos Específicos (Administração, Direito
  // Administrativo, Informática e Ética q11-30). Município
  // novo no banco (234 arquivos academy-bank-*.js conferidos
  // na main). GABARITO: DEFINITIVO oficial após recursos do
  // Instituto ADM&TEC ("Gabarito definitivo após recursos",
  // seção MÉDIO - MANHÃ, Auxiliar Administrativo), conferido
  // questão a questão contra o caderno: 1A 2B 3A 4D 5D 6B 7C
  // 8 ANULADA 9 ANULADA 10A 11C 12A 13D 14B 15D 16A 17D 18C
  // 19D 20C 21D 22B 23C 24A 25C 26D 27C 28B 29C 30C.
  // EXCLUSÕES: q8 e q9, anuladas no gabarito definitivo.
  // Entraram 28 das 30 questões, nenhuma dependente de
  // figura. NÚCLEO COMUM (não duplicar em lotes futuros do
  // mesmo edital): as Conhecimentos Gerais q1-10 do turno
  // médio-manhã são idênticas nos demais cargos desse turno
  // (ACS, ACE e Guarda Municipal têm o mesmo gabarito nessa
  // parte, inclusive as anulações de q8/q9); médio-tarde,
  // fundamental e superior têm gerais próprias. Explicações
  // próprias do Game Guess, com os cálculos refeitos nas
  // questões de Matemática.
  const questions = [
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-001",
        "subject": "Matemática",
        "topic": "Porcentagem, regra de três e área",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Difícil",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 1) Leia as afirmativas a seguir e marque a opção CORRETA:",
        "options": [
            "A Prefeitura do município de Pedra Alta precisa realizar a atualização cadastral das famílias de baixa renda dos seus 5 distritos rurais. O distrito 1 possui 232 famílias registradas; o distrito 2 possui 145 famílias registradas; o distrito 3 possui 121 famílias registradas; o distrito 4 possui 604 famílias registradas; e o distrito 5 possui 602 famílias registradas. A empresa contratada para realizar o serviço em questão cobrou o valor de R$ 97 por cada família recadastrada, além de um custo extra de R$ 50 por dia de trabalho da equipe. Considerando que a equipe em questão realiza o recadastramento de 12 famílias por dia, é possível afirmar que a o custo total dos serviços será superior a R$ 162 mil reais.",
            "Alice é servidora pública municipal e neste momento ela está concentrada na conclusão da construção dos muros de 5 escolas municipais. Para a realização dessa obra, Alice conta com 8 pedreiros à sua disposição ao longo do projeto. Alice sabe que 3 pedreiros constroem 40 metros lineares de muro em 2 dias de trabalho. No total, deverão ser construídos 2.345 metros lineares de muro (com a mesma altura e utilizando os mesmos materiais e métodos). Assim, considerando as informações apresentadas, Alice poderá esperar concluir a obra em, no máximo, 38 dias de trabalho.",
            "Bia é proprietária de uma fábrica de suco de laranja. Maria, sua principal cliente, deseja adquirir 6 mil litros desse suco, os quais devem ser entregues em embalagens de 300 ml. No primeiro mês, Bia deverá entregar 34% do total do pedido. No segundo mês, deverá entregar 33% e no terceiro mês, o restante do pedido. Considerando que cada embalagem de 300 ml pesa 328 g, é correto afirmar que o peso total da carga no último mês será superior a 2.450 kg.",
            "O cemitério público do município de Petrônio do Sul foi fundado em 1935 e possui formato retangular. No momento da sua inauguração, o referido cemitério possuía uma largura equivalente a 37m e um comprimento de 43m. Em 1951, o cemitério foi reformado e teve sua área total ampliada em 17%. Em 1973, uma nova reforma foi necessária, e 23% do cemitério foram desocupados e transformados em um jardim para os familiares. Desde então, nenhuma reforma ou ampliação ocorreu no cemitério. Em 2004, a Prefeitura decidiu contratar um serviço de jardinagem exclusivamente para a manutenção da área do jardim do cemitério. Considerando que a empresa vencedora da licitação cobrou o valor de R$ 877 por metro quadrado da área submetida aos serviços de jardinagem, considerando ainda que todo o jardim criado na reforma de 1973, e apenas ele, foi submetido aos serviços contratados, é correto afirmar que o custo total dos serviços foi menor que R$ 342 mil reais."
        ],
        "answer": 0,
        "explanation": "Só a alternativa A é verdadeira: são 1.704 famílias; 1.704 × R$ 97 = R$ 165.288, mais 142 dias × R$ 50 = R$ 7.100, total R$ 172.388 > R$ 162 mil. Na B, 8 pedreiros fazem cerca de 53,3 m/dia, e 2.345 m levam cerca de 44 dias, não 38. Na C, o último mês é 33% de 6.000 L = 1.980 L, ou 6.600 embalagens × 328 g = 2.164,8 kg, abaixo de 2.450 kg. Na D, a área do jardim é 37 × 43 × 1,17 × 0,23 ≈ 428,1 m², e o custo é cerca de R$ 375,5 mil, acima de R$ 342 mil.",
        "optionExplanations": [
            "Correta. Só a alternativa A é verdadeira: são 1.704 famílias; 1.704 × R$ 97 = R$ 165.288, mais 142 dias × R$ 50 = R$ 7.100, total R$ 172.388 > R$ 162 mil. Na B, 8 pedreiros fazem cerca de 53,3 m/dia, e 2.345 m levam cerca de 44 dias, não 38. Na C, o último mês é 33% de 6.000 L = 1.980 L, ou 6.600 embalagens × 328 g = 2.164,8 kg, abaixo de 2.450 kg. Na D, a área do jardim é 37 × 43 × 1,17 × 0,23 ≈ 428,1 m², e o custo é cerca de R$ 375,5 mil, acima de R$ 342 mil.",
            "Incorreta. Só a alternativa A é verdadeira: são 1.704 famílias; 1.704 × R$ 97 = R$ 165.288, mais 142 dias × R$ 50 = R$ 7.100, total R$ 172.388 > R$ 162 mil. Na B, 8 pedreiros fazem cerca de 53,3 m/dia, e 2.345 m levam cerca de 44 dias, não 38. Na C, o último mês é 33% de 6.000 L = 1.980 L, ou 6.600 embalagens × 328 g = 2.164,8 kg, abaixo de 2.450 kg. Na D, a área do jardim é 37 × 43 × 1,17 × 0,23 ≈ 428,1 m², e o custo é cerca de R$ 375,5 mil, acima de R$ 342 mil.",
            "Incorreta. Só a alternativa A é verdadeira: são 1.704 famílias; 1.704 × R$ 97 = R$ 165.288, mais 142 dias × R$ 50 = R$ 7.100, total R$ 172.388 > R$ 162 mil. Na B, 8 pedreiros fazem cerca de 53,3 m/dia, e 2.345 m levam cerca de 44 dias, não 38. Na C, o último mês é 33% de 6.000 L = 1.980 L, ou 6.600 embalagens × 328 g = 2.164,8 kg, abaixo de 2.450 kg. Na D, a área do jardim é 37 × 43 × 1,17 × 0,23 ≈ 428,1 m², e o custo é cerca de R$ 375,5 mil, acima de R$ 342 mil.",
            "Incorreta. Só a alternativa A é verdadeira: são 1.704 famílias; 1.704 × R$ 97 = R$ 165.288, mais 142 dias × R$ 50 = R$ 7.100, total R$ 172.388 > R$ 162 mil. Na B, 8 pedreiros fazem cerca de 53,3 m/dia, e 2.345 m levam cerca de 44 dias, não 38. Na C, o último mês é 33% de 6.000 L = 1.980 L, ou 6.600 embalagens × 328 g = 2.164,8 kg, abaixo de 2.450 kg. Na D, a área do jardim é 37 × 43 × 1,17 × 0,23 ≈ 428,1 m², e o custo é cerca de R$ 375,5 mil, acima de R$ 342 mil."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-002",
        "subject": "Matemática",
        "topic": "Porcentagem e consumo",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Média",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 2) Leia as afirmativas a seguir: I. No mês de junho, a Cooperativa de Produtores Agrícolas do Município de Santa Terezinha (COPASTE) registrou as vendas de 41 toneladas de açúcar a R$ 1.135 por tonelada; 32 toneladas de feijão a R$ 1.543 por tonelada; 17 toneladas de milho a R$ 1.337 por tonelada; 23 toneladas de arroz a R$ 1.375 por tonelada; e 35 toneladas de carne bovina a R$ 3.113 por tonelada. Se a única fonte de renda da COPASTE é a taxa administrativa de 0,53% sobre todas as vendas, então a sua receita no mês de junho foi inferior a R$ 1.500. II. O carro de João possui um tanque com capacidade para 72 litros de combustível. Com o tanque cheio, o carro de João permite percorrer 815 km na estrada. Insatisfeito com a baixa autonomia do seu carro, João decidiu realizar a limpeza dos bicos injetores do veículo, o que melhorou em 7,4% a relação entre quilômetros percorridos por litro de combustível. Diante do exposto, é correto afirmar que o carro de João, após a limpeza dos bicos injetores, passou a percorrer mais de 13 quilômetros por litro de combustível. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "A I é verdadeira: as vendas somam R$ 259.220 e 0,53% disso é cerca de R$ 1.373,87, abaixo de R$ 1.500. A II é falsa: 815 ÷ 72 ≈ 11,32 km/L; com alta de 7,4%, vai a cerca de 12,16 km/L, abaixo de 13 km/L.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: as vendas somam R$ 259.220 e 0,53% disso é cerca de R$ 1.373,87, abaixo de R$ 1.500. A II é falsa: 815 ÷ 72 ≈ 11,32 km/L; com alta de 7,4%, vai a cerca de 12,16 km/L, abaixo de 13 km/L.",
            "Correta. A I é verdadeira: as vendas somam R$ 259.220 e 0,53% disso é cerca de R$ 1.373,87, abaixo de R$ 1.500. A II é falsa: 815 ÷ 72 ≈ 11,32 km/L; com alta de 7,4%, vai a cerca de 12,16 km/L, abaixo de 13 km/L.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: as vendas somam R$ 259.220 e 0,53% disso é cerca de R$ 1.373,87, abaixo de R$ 1.500. A II é falsa: 815 ÷ 72 ≈ 11,32 km/L; com alta de 7,4%, vai a cerca de 12,16 km/L, abaixo de 13 km/L.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: as vendas somam R$ 259.220 e 0,53% disso é cerca de R$ 1.373,87, abaixo de R$ 1.500. A II é falsa: 815 ÷ 72 ≈ 11,32 km/L; com alta de 7,4%, vai a cerca de 12,16 km/L, abaixo de 13 km/L."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-003",
        "subject": "Matemática",
        "topic": "Consumo de combustível e porcentagem",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Média",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 3) Leia as afirmativas a seguir: I. A prefeitura de Rosas do Norte possui 5 ônibus escolares. O ônibus 1 percorreu 2.430 km no último mês, mantendo um consumo médio de 12 quilômetros por litro (km/l) de combustível. O ônibus 2 percorreu 3.880 km no último mês, mantendo um consumo médio de 12 km/l. O ônibus 3 percorreu 890 km no último mês, mantendo um consumo médio de 14 km/l. O ônibus 4 percorreu 900 km no último mês, mantendo um consumo médio de 14 km/l. O ônibus 5 percorreu 750 km no último mês, mantendo um consumo médio de 10 km/l. Considerando que o preço do combustível utilizado nos ônibus manteve-se inalterado em R$ 3,10, é correto afirmar que a despesa total com combustível da Prefeitura, no período considerado, é superior a R$ 2.250. II. A empresa ABC Serviços apresentou um faturamento de R$ 35.500 em janeiro; R$ 42 mil em fevereiro; R$ 58 mil em março; R$ 21 mil em abril; R$ 23 mil em maio e R$ 44.500 em junho. A cada mês, a empresa teve que recolher aos cofres públicos municipais o equivalente a 5% do faturamento referente ao Imposto Sobre Serviços (ISS). No entanto, a partir de julho, a empresa foi beneficiada por uma nova lei que reduzia para 2% o valor do ISS para empresas do seu setor. Se o desconto tivesse sido concedido em janeiro, a empresa ABC Serviços poderia ter tido uma economia superior a R$ 6.660 em impostos. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 0,
        "explanation": "As duas são verdadeiras. Na I, o consumo total é 202,5 + 323,3 + 63,6 + 64,3 + 75 ≈ 728,7 litros; a R$ 3,10, são cerca de R$ 2.259, acima de R$ 2.250. Na II, o faturamento do semestre é R$ 224 mil e a diferença de alíquota é de 3 pontos percentuais: 3% de R$ 224 mil = R$ 6.720, acima de R$ 6.660.",
        "optionExplanations": [
            "Correta. As duas são verdadeiras. Na I, o consumo total é 202,5 + 323,3 + 63,6 + 64,3 + 75 ≈ 728,7 litros; a R$ 3,10, são cerca de R$ 2.259, acima de R$ 2.250. Na II, o faturamento do semestre é R$ 224 mil e a diferença de alíquota é de 3 pontos percentuais: 3% de R$ 224 mil = R$ 6.720, acima de R$ 6.660.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras. Na I, o consumo total é 202,5 + 323,3 + 63,6 + 64,3 + 75 ≈ 728,7 litros; a R$ 3,10, são cerca de R$ 2.259, acima de R$ 2.250. Na II, o faturamento do semestre é R$ 224 mil e a diferença de alíquota é de 3 pontos percentuais: 3% de R$ 224 mil = R$ 6.720, acima de R$ 6.660.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras. Na I, o consumo total é 202,5 + 323,3 + 63,6 + 64,3 + 75 ≈ 728,7 litros; a R$ 3,10, são cerca de R$ 2.259, acima de R$ 2.250. Na II, o faturamento do semestre é R$ 224 mil e a diferença de alíquota é de 3 pontos percentuais: 3% de R$ 224 mil = R$ 6.720, acima de R$ 6.660.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras. Na I, o consumo total é 202,5 + 323,3 + 63,6 + 64,3 + 75 ≈ 728,7 litros; a R$ 3,10, são cerca de R$ 2.259, acima de R$ 2.250. Na II, o faturamento do semestre é R$ 224 mil e a diferença de alíquota é de 3 pontos percentuais: 3% de R$ 224 mil = R$ 6.720, acima de R$ 6.660."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-004",
        "subject": "Matemática",
        "topic": "Produtividade e área",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Difícil",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 4) Leia as afirmativas a seguir: I. A Escola Municipal São José deverá implantar um novo sistema de gestão escolar, recentemente adquirido pela Prefeitura. No processo de implantação do sistema, será necessário inserir todos os dados referentes ao histórico escolar de todos os alunos, desde a fundação da escola. Atualmente, sabe-se que os arquivos da escola referentes ao histórico escolar dos alunos possuem 42.550 páginas. A escola possui ainda, em seu quadro, 8 Assistentes Administrativos Educacionais (AAEs), os quais serão responsáveis por digitar os dados dos alunos no novo sistema de gestão escolar. Ana, a diretora da escola, sabe que, em média, um AAE consegue digitar as informações de 30 páginas de histórico escolar por hora, mantendo uma rotina de 8 horas de trabalho por dia, ao longo de 5 dias por semana. A partir das informações apresentadas, é correto afirmar que todas as informações poderão ser inseridas no sistema em, no máximo, 3 semanas e meia. II. O pátio da Escola Municipal São José (EMSJ) possui um formato retangular e um piso revestido por placas de concreto com 90 cm de largura e 90 cm de comprimento. Sabe-se que a largura do referido pátio possui uma dimensão equivalente a 13 placas de concreto utilizadas no seu revestimento, enquanto o seu comprimento equivale a 27 dessas placas. No meio do pátio encontra-se um chafariz com formato retangular e lados com dimensão equivalente a 1,75m e 2,30m. O pátio da escola também possui 6 espaços em formato triangular com areia para crianças brincarem (chamados de caixas de areia). Cada caixa de areia possui área equivalente à de um triangulo com base igual a 1,3m e altura igual a 1,95m. Se o diretor da escola foi orientado por um arquiteto a substituir 50% da área com placas de concreto por grama, então é correto afirmar que ao menos 141m² deverão ser substituídos por grama. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 3,
        "explanation": "As duas são falsas. Na I, a equipe digita 8 × 30 × 8 × 5 = 9.600 páginas por semana; 42.550 páginas levam cerca de 4,4 semanas, acima de 3,5. Na II, o pátio mede 11,7 m × 24,3 m = 284,31 m²; descontados o chafariz (4,025 m²) e as 6 caixas de areia (7,605 m²), restam cerca de 272,7 m² de placas, cuja metade é cerca de 136,3 m², abaixo de 141 m².",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. Na I, a equipe digita 8 × 30 × 8 × 5 = 9.600 páginas por semana; 42.550 páginas levam cerca de 4,4 semanas, acima de 3,5. Na II, o pátio mede 11,7 m × 24,3 m = 284,31 m²; descontados o chafariz (4,025 m²) e as 6 caixas de areia (7,605 m²), restam cerca de 272,7 m² de placas, cuja metade é cerca de 136,3 m², abaixo de 141 m².",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. Na I, a equipe digita 8 × 30 × 8 × 5 = 9.600 páginas por semana; 42.550 páginas levam cerca de 4,4 semanas, acima de 3,5. Na II, o pátio mede 11,7 m × 24,3 m = 284,31 m²; descontados o chafariz (4,025 m²) e as 6 caixas de areia (7,605 m²), restam cerca de 272,7 m² de placas, cuja metade é cerca de 136,3 m², abaixo de 141 m².",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. Na I, a equipe digita 8 × 30 × 8 × 5 = 9.600 páginas por semana; 42.550 páginas levam cerca de 4,4 semanas, acima de 3,5. Na II, o pátio mede 11,7 m × 24,3 m = 284,31 m²; descontados o chafariz (4,025 m²) e as 6 caixas de areia (7,605 m²), restam cerca de 272,7 m² de placas, cuja metade é cerca de 136,3 m², abaixo de 141 m².",
            "Correta. As duas são falsas. Na I, a equipe digita 8 × 30 × 8 × 5 = 9.600 páginas por semana; 42.550 páginas levam cerca de 4,4 semanas, acima de 3,5. Na II, o pátio mede 11,7 m × 24,3 m = 284,31 m²; descontados o chafariz (4,025 m²) e as 6 caixas de areia (7,605 m²), restam cerca de 272,7 m² de placas, cuja metade é cerca de 136,3 m², abaixo de 141 m²."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-005",
        "subject": "Matemática",
        "topic": "Porcentagem e média",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Média",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 5) Leia as afirmativas a seguir: I. Juliana é servidora pública municipal e está realizando uma pesquisa sobre o peso médio de mulheres com mais de 60 anos no seu município. Com o objetivo de conhecer as mudanças históricas no peso do grupo estudado, Juliana reuniu dados sobre a média de peso desse público nas últimas décadas. Na década de 50, o peso médio das mulheres com o perfil estudado era de 68 kg. Na década de 60, o peso médio era de 67 kg. Nos anos 70, o peso médio era de 70 kg. Na década de 1980, o peso médio era de 76 kg e nos anos 90, era de 83 kg. Se nos anos 2000 o peso médio de uma mulher do grupo estudado por Juliana era de 82 kg, então houve um aumento de mais de 15% em relação à média de peso desse grupo nos 50 anos anteriores. II. Mariana é servidora pública municipal e está responsável por monitorar o número de ocorrências de casos de Dengue no seu município ao longo do ano, devendo apresentar um relatório sobre as ocorrências a cada trimestre. No 1º trimestre, ela registrou 242 casos. No 2º trimestre, houve uma redução de 17% em relação ao período anterior. No 3º trimestre, houve uma redução de 12% em relação ao 2º trimestre. No 4º trimestre, houve um aumento de 20% em relação ao 3º trimestre. Diante dos dados expostos, é correto afirmar que, após 12 meses de medições, Mariana registrou mais de 890 casos de Dengue. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 3,
        "explanation": "As duas são falsas. Na I, a média dos 50 anos anteriores é (68 + 67 + 70 + 76 + 83) ÷ 5 = 72,8 kg; 82 kg representa alta de cerca de 12,6%, abaixo de 15%. Na II, os trimestres são 242; cerca de 200,9; cerca de 176,8; e cerca de 212,1 casos, somando cerca de 832 casos, abaixo de 890.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. Na I, a média dos 50 anos anteriores é (68 + 67 + 70 + 76 + 83) ÷ 5 = 72,8 kg; 82 kg representa alta de cerca de 12,6%, abaixo de 15%. Na II, os trimestres são 242; cerca de 200,9; cerca de 176,8; e cerca de 212,1 casos, somando cerca de 832 casos, abaixo de 890.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. Na I, a média dos 50 anos anteriores é (68 + 67 + 70 + 76 + 83) ÷ 5 = 72,8 kg; 82 kg representa alta de cerca de 12,6%, abaixo de 15%. Na II, os trimestres são 242; cerca de 200,9; cerca de 176,8; e cerca de 212,1 casos, somando cerca de 832 casos, abaixo de 890.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. Na I, a média dos 50 anos anteriores é (68 + 67 + 70 + 76 + 83) ÷ 5 = 72,8 kg; 82 kg representa alta de cerca de 12,6%, abaixo de 15%. Na II, os trimestres são 242; cerca de 200,9; cerca de 176,8; e cerca de 212,1 casos, somando cerca de 832 casos, abaixo de 890.",
            "Correta. As duas são falsas. Na I, a média dos 50 anos anteriores é (68 + 67 + 70 + 76 + 83) ÷ 5 = 72,8 kg; 82 kg representa alta de cerca de 12,6%, abaixo de 15%. Na II, os trimestres são 242; cerca de 200,9; cerca de 176,8; e cerca de 212,1 casos, somando cerca de 832 casos, abaixo de 890."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-006",
        "subject": "Língua Portuguesa",
        "topic": "Variação linguística e interpretação",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 6) Texto-base 'DOCUMENTO DE MATUTO' (Luiz Gonzaga): Sol escaldante / A terra seca / E a sede de lascá / Sem ter jeito prá vivê / Com dez fío prá criá / Foi por isso seu moço / Que eu saí em busca / De outro lugar / E com lágrimas nos óio / Eu deixei meu torrão nata / Eu vim procurar trabalho / Não foi riqueza que eu vim buscar / Peço a Deus vida e saúde / Prá família pudê sustentá / Seu moço o documento / Que eu tenho pra mostrá / São essas mão calejada / E a vontade de trabaiá. Com base no texto 'DOCUMENTO DE MATUTO', leia as afirmativas a seguir: I. A forma verbal “pudê” não obedece aos princípios convencionais de conjugação e grafia da gramática normativa. II. Há, no texto, o apelo constante a inversões que tornam a linguagem de difícil compreensão. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "A I é verdadeira: 'pudê' reproduz a pronúncia popular de 'puder', fora da grafia e da conjugação normativas. A II é falsa: a linguagem é simples e direta, sem inversões constantes que dificultem a compreensão.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: 'pudê' reproduz a pronúncia popular de 'puder', fora da grafia e da conjugação normativas. A II é falsa: a linguagem é simples e direta, sem inversões constantes que dificultem a compreensão.",
            "Correta. A I é verdadeira: 'pudê' reproduz a pronúncia popular de 'puder', fora da grafia e da conjugação normativas. A II é falsa: a linguagem é simples e direta, sem inversões constantes que dificultem a compreensão.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: 'pudê' reproduz a pronúncia popular de 'puder', fora da grafia e da conjugação normativas. A II é falsa: a linguagem é simples e direta, sem inversões constantes que dificultem a compreensão.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: 'pudê' reproduz a pronúncia popular de 'puder', fora da grafia e da conjugação normativas. A II é falsa: a linguagem é simples e direta, sem inversões constantes que dificultem a compreensão."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-007",
        "subject": "Língua Portuguesa",
        "topic": "Interpretação de texto",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 7) Texto-base 'DOCUMENTO DE MATUTO' (Luiz Gonzaga): Sol escaldante / A terra seca / E a sede de lascá / Sem ter jeito prá vivê / Com dez fío prá criá / Foi por isso seu moço / Que eu saí em busca / De outro lugar / E com lágrimas nos óio / Eu deixei meu torrão nata / Eu vim procurar trabalho / Não foi riqueza que eu vim buscar / Peço a Deus vida e saúde / Prá família pudê sustentá / Seu moço o documento / Que eu tenho pra mostrá / São essas mão calejada / E a vontade de trabaiá. Com base no texto 'DOCUMENTO DE MATUTO', leia as afirmativas a seguir: I. O texto não possui sinais de pontuação por se tratar de um aglomerado de palavras que não fazem sentido. II. O eu-poético reflete a imagem de um trabalhador consternado por ter de deixar sua terra. Além disso, há a construção de imagens que representam um senso comum, como em “com dez fío prá criá”. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 2,
        "explanation": "A I é falsa: embora sem pontuação, o texto tem sentido claro e encadeado. A II é verdadeira: o eu-poético lamenta deixar sua terra para buscar trabalho, e o verso citado constrói a imagem comum do retirante com muitos filhos para criar.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: embora sem pontuação, o texto tem sentido claro e encadeado. A II é verdadeira: o eu-poético lamenta deixar sua terra para buscar trabalho, e o verso citado constrói a imagem comum do retirante com muitos filhos para criar.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: embora sem pontuação, o texto tem sentido claro e encadeado. A II é verdadeira: o eu-poético lamenta deixar sua terra para buscar trabalho, e o verso citado constrói a imagem comum do retirante com muitos filhos para criar.",
            "Correta. A I é falsa: embora sem pontuação, o texto tem sentido claro e encadeado. A II é verdadeira: o eu-poético lamenta deixar sua terra para buscar trabalho, e o verso citado constrói a imagem comum do retirante com muitos filhos para criar.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: embora sem pontuação, o texto tem sentido claro e encadeado. A II é verdadeira: o eu-poético lamenta deixar sua terra para buscar trabalho, e o verso citado constrói a imagem comum do retirante com muitos filhos para criar."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-010",
        "subject": "Língua Portuguesa",
        "topic": "Variação linguística e interpretação",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 10) Texto-base 'DOCUMENTO DE MATUTO' (Luiz Gonzaga): Sol escaldante / A terra seca / E a sede de lascá / Sem ter jeito prá vivê / Com dez fío prá criá / Foi por isso seu moço / Que eu saí em busca / De outro lugar / E com lágrimas nos óio / Eu deixei meu torrão nata / Eu vim procurar trabalho / Não foi riqueza que eu vim buscar / Peço a Deus vida e saúde / Prá família pudê sustentá / Seu moço o documento / Que eu tenho pra mostrá / São essas mão calejada / E a vontade de trabaiá. Com base no texto 'DOCUMENTO DE MATUTO', leia as afirmativas a seguir: I. A forma verbal “trabaiá” não obedece aos princípios convencionais de conjugação e grafia da gramática normativa. II. Há o uso de uma linguagem simples e objetiva. Ademais, apesar de não haver muitas ligações por meio de recursos de ordem gramatical em alguns versos, pode-se fazer a inferenciação mediante as “pistas” expressas no texto. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 0,
        "explanation": "As duas são verdadeiras. 'Trabaiá' reproduz a fala popular por 'trabalhar', fora da norma culta. E o texto usa linguagem simples e objetiva, permitindo inferir o sentido pelas pistas dos versos mesmo com poucas ligações gramaticais explícitas.",
        "optionExplanations": [
            "Correta. As duas são verdadeiras. 'Trabaiá' reproduz a fala popular por 'trabalhar', fora da norma culta. E o texto usa linguagem simples e objetiva, permitindo inferir o sentido pelas pistas dos versos mesmo com poucas ligações gramaticais explícitas.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras. 'Trabaiá' reproduz a fala popular por 'trabalhar', fora da norma culta. E o texto usa linguagem simples e objetiva, permitindo inferir o sentido pelas pistas dos versos mesmo com poucas ligações gramaticais explícitas.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras. 'Trabaiá' reproduz a fala popular por 'trabalhar', fora da norma culta. E o texto usa linguagem simples e objetiva, permitindo inferir o sentido pelas pistas dos versos mesmo com poucas ligações gramaticais explícitas.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras. 'Trabaiá' reproduz a fala popular por 'trabalhar', fora da norma culta. E o texto usa linguagem simples e objetiva, permitindo inferir o sentido pelas pistas dos versos mesmo com poucas ligações gramaticais explícitas."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-011",
        "subject": "Administração",
        "topic": "Princípio da eficiência e recursos materiais",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 11) Leia as afirmativas a seguir: I. A busca pela melhor utilização possível dos recursos públicos faz com que o princípio da eficiência busque promover o desperdício do dinheiro público. II. Para fins de gestão, o recurso material, em sentido estrito, em geral, constitui-se em materiais que são consumidos ao longo do tempo, constituindo-se, usualmente, bens de estoque. Esse conceito aproxima-se sobremaneira do inerente a material de consumo. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 2,
        "explanation": "A I é falsa: a eficiência busca evitar desperdício e obter o melhor resultado com os recursos públicos. A II é verdadeira: recurso material em sentido estrito corresponde aos materiais de consumo, estocados e consumidos ao longo do tempo.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: a eficiência busca evitar desperdício e obter o melhor resultado com os recursos públicos. A II é verdadeira: recurso material em sentido estrito corresponde aos materiais de consumo, estocados e consumidos ao longo do tempo.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: a eficiência busca evitar desperdício e obter o melhor resultado com os recursos públicos. A II é verdadeira: recurso material em sentido estrito corresponde aos materiais de consumo, estocados e consumidos ao longo do tempo.",
            "Correta. A I é falsa: a eficiência busca evitar desperdício e obter o melhor resultado com os recursos públicos. A II é verdadeira: recurso material em sentido estrito corresponde aos materiais de consumo, estocados e consumidos ao longo do tempo.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: a eficiência busca evitar desperdício e obter o melhor resultado com os recursos públicos. A II é verdadeira: recurso material em sentido estrito corresponde aos materiais de consumo, estocados e consumidos ao longo do tempo."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-012",
        "subject": "Informática",
        "topic": "Excel e internet",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 12) Leia as afirmativas a seguir: I. A função MÉDIA, no Microsoft Excel, permite retornar a média (aritmética) de um conjunto de números. II. A internet permite a distribuição de informações por diversos países. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 0,
        "explanation": "As duas são verdadeiras: a função MÉDIA calcula a média aritmética dos valores indicados, e a internet é uma rede mundial que distribui informações entre países.",
        "optionExplanations": [
            "Correta. As duas são verdadeiras: a função MÉDIA calcula a média aritmética dos valores indicados, e a internet é uma rede mundial que distribui informações entre países.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: a função MÉDIA calcula a média aritmética dos valores indicados, e a internet é uma rede mundial que distribui informações entre países.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: a função MÉDIA calcula a média aritmética dos valores indicados, e a internet é uma rede mundial que distribui informações entre países.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: a função MÉDIA calcula a média aritmética dos valores indicados, e a internet é uma rede mundial que distribui informações entre países."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-013",
        "subject": "Direito Administrativo",
        "topic": "Princípios do art. 37 da CF e Word",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 13) Leia as afirmativas a seguir: I. Os princípios de eficiência e legalidade listados no caput do artigo 37 da Constituição Federal de 1988 são aplicáveis exclusivamente à administração pública direta, sendo dispensáveis à administração pública indireta. II. No Microsoft WORD, o comando “Recortar” não remove os elementos gráficos selecionados. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 3,
        "explanation": "As duas são falsas. Os princípios do art. 37 alcançam a administração direta e a indireta, de todos os Poderes e entes. E o comando Recortar do Word remove o conteúdo selecionado, inclusive elementos gráficos, levando-o à área de transferência.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. Os princípios do art. 37 alcançam a administração direta e a indireta, de todos os Poderes e entes. E o comando Recortar do Word remove o conteúdo selecionado, inclusive elementos gráficos, levando-o à área de transferência.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. Os princípios do art. 37 alcançam a administração direta e a indireta, de todos os Poderes e entes. E o comando Recortar do Word remove o conteúdo selecionado, inclusive elementos gráficos, levando-o à área de transferência.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. Os princípios do art. 37 alcançam a administração direta e a indireta, de todos os Poderes e entes. E o comando Recortar do Word remove o conteúdo selecionado, inclusive elementos gráficos, levando-o à área de transferência.",
            "Correta. As duas são falsas. Os princípios do art. 37 alcançam a administração direta e a indireta, de todos os Poderes e entes. E o comando Recortar do Word remove o conteúdo selecionado, inclusive elementos gráficos, levando-o à área de transferência."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-014",
        "subject": "Administração",
        "topic": "Recursos patrimoniais e Windows",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 14) Leia as afirmativas a seguir: I. Para fins de gestão, o recurso patrimonial é todo o bem físico (tangível) empregado em uma organização que detém natureza permanente. II. O Microsoft Windows não permite alterar as configurações de data e hora. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "A I é verdadeira: recurso patrimonial é o bem tangível de natureza permanente da organização. A II é falsa: o Windows permite alterar data e hora nas configurações do sistema.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: recurso patrimonial é o bem tangível de natureza permanente da organização. A II é falsa: o Windows permite alterar data e hora nas configurações do sistema.",
            "Correta. A I é verdadeira: recurso patrimonial é o bem tangível de natureza permanente da organização. A II é falsa: o Windows permite alterar data e hora nas configurações do sistema.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: recurso patrimonial é o bem tangível de natureza permanente da organização. A II é falsa: o Windows permite alterar data e hora nas configurações do sistema.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: recurso patrimonial é o bem tangível de natureza permanente da organização. A II é falsa: o Windows permite alterar data e hora nas configurações do sistema."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-015",
        "subject": "Administração",
        "topic": "Eficiência e ciclo PDCA",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Média",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 15) Leia as afirmativas a seguir: I. O princípio da eficiência na administração pública está desassociado da busca por qualidade, de maneira a promover desperdícios e garantir uma menor rentabilidade social. II. Um dos instrumentos disponíveis para a melhoria dos processos de uma organização é o Ciclo PDCA, com a padronização e a redução de erros. As etapas necessárias para aplicação de tal metodologia consistem em promover a redução de fases; desenvolver estratégias; corrigir desvios e avaliar o desempenho dos envolvidos no processo. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 3,
        "explanation": "As duas são falsas. A eficiência está ligada à qualidade, à redução de desperdícios e à maior rentabilidade social. E as etapas do PDCA são planejar (Plan), executar (Do), verificar (Check) e agir corretivamente (Act), não as descritas na afirmativa II.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. A eficiência está ligada à qualidade, à redução de desperdícios e à maior rentabilidade social. E as etapas do PDCA são planejar (Plan), executar (Do), verificar (Check) e agir corretivamente (Act), não as descritas na afirmativa II.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. A eficiência está ligada à qualidade, à redução de desperdícios e à maior rentabilidade social. E as etapas do PDCA são planejar (Plan), executar (Do), verificar (Check) e agir corretivamente (Act), não as descritas na afirmativa II.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. A eficiência está ligada à qualidade, à redução de desperdícios e à maior rentabilidade social. E as etapas do PDCA são planejar (Plan), executar (Do), verificar (Check) e agir corretivamente (Act), não as descritas na afirmativa II.",
            "Correta. As duas são falsas. A eficiência está ligada à qualidade, à redução de desperdícios e à maior rentabilidade social. E as etapas do PDCA são planejar (Plan), executar (Do), verificar (Check) e agir corretivamente (Act), não as descritas na afirmativa II."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-016",
        "subject": "Administração",
        "topic": "Recursos materiais e internet",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 16) Leia as afirmativas a seguir: I. Para fins de gestão, o recurso material, em sentido estrito, é todo o bem físico (tangível) empregado em uma organização que detém natureza não permanente. II. A internet permite acessar informações atualizadas de forma rápida. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 0,
        "explanation": "As duas são verdadeiras: o recurso material em sentido estrito é o bem tangível de natureza não permanente (material de consumo), e a internet permite acesso rápido a informações atualizadas.",
        "optionExplanations": [
            "Correta. As duas são verdadeiras: o recurso material em sentido estrito é o bem tangível de natureza não permanente (material de consumo), e a internet permite acesso rápido a informações atualizadas.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: o recurso material em sentido estrito é o bem tangível de natureza não permanente (material de consumo), e a internet permite acesso rápido a informações atualizadas.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: o recurso material em sentido estrito é o bem tangível de natureza não permanente (material de consumo), e a internet permite acesso rápido a informações atualizadas.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: o recurso material em sentido estrito é o bem tangível de natureza não permanente (material de consumo), e a internet permite acesso rápido a informações atualizadas."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-017",
        "subject": "Informática",
        "topic": "Windows e upload/download",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 17) Leia as afirmativas a seguir: I. No Microsoft Windows, é possível alterar todas as opções do Painel de Controle sem afetar as configurações do computador. II. Publicar fotos em uma rede social ou em um site na internet é um exemplo de download de arquivos. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 3,
        "explanation": "As duas são falsas. Alterar opções do Painel de Controle afeta, sim, as configurações do computador. E publicar fotos é upload (envio de arquivos); download é o recebimento/baixa de arquivos.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. Alterar opções do Painel de Controle afeta, sim, as configurações do computador. E publicar fotos é upload (envio de arquivos); download é o recebimento/baixa de arquivos.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. Alterar opções do Painel de Controle afeta, sim, as configurações do computador. E publicar fotos é upload (envio de arquivos); download é o recebimento/baixa de arquivos.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. Alterar opções do Painel de Controle afeta, sim, as configurações do computador. E publicar fotos é upload (envio de arquivos); download é o recebimento/baixa de arquivos.",
            "Correta. As duas são falsas. Alterar opções do Painel de Controle afeta, sim, as configurações do computador. E publicar fotos é upload (envio de arquivos); download é o recebimento/baixa de arquivos."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-018",
        "subject": "Administração",
        "topic": "Eficiência e Word",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 18) Leia as afirmativas a seguir: I. Embora o princípio da eficiência na administração pública esteja relacionado à busca pela qualidade, ele também tolhe iniciativas de adoção de critérios legais e morais necessários para a melhor utilização possível dos recursos públicos. II. O Microsoft Word permite criar uma lista de vários níveis para organizar itens ou criar uma estrutura de tópicos. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 2,
        "explanation": "A I é falsa: a eficiência convive com a legalidade e a moralidade, sem tolher critérios legais e morais. A II é verdadeira: o Word oferece listas multinível para organizar itens e tópicos.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: a eficiência convive com a legalidade e a moralidade, sem tolher critérios legais e morais. A II é verdadeira: o Word oferece listas multinível para organizar itens e tópicos.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: a eficiência convive com a legalidade e a moralidade, sem tolher critérios legais e morais. A II é verdadeira: o Word oferece listas multinível para organizar itens e tópicos.",
            "Correta. A I é falsa: a eficiência convive com a legalidade e a moralidade, sem tolher critérios legais e morais. A II é verdadeira: o Word oferece listas multinível para organizar itens e tópicos.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: a eficiência convive com a legalidade e a moralidade, sem tolher critérios legais e morais. A II é verdadeira: o Word oferece listas multinível para organizar itens e tópicos."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-019",
        "subject": "Informática",
        "topic": "Planilhas e Windows",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 19) Leia as afirmativas a seguir: I. Planilha é o termo que remete a um formato de arquivo como MP4 ou AVI. II. O Microsoft Windows não dá suporte a softwares de edição de imagens. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 3,
        "explanation": "As duas são falsas. Planilha é o documento de células de programas como o Excel; MP4 e AVI são formatos de vídeo. E o Windows suporta diversos softwares de edição de imagens.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. Planilha é o documento de células de programas como o Excel; MP4 e AVI são formatos de vídeo. E o Windows suporta diversos softwares de edição de imagens.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. Planilha é o documento de células de programas como o Excel; MP4 e AVI são formatos de vídeo. E o Windows suporta diversos softwares de edição de imagens.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. Planilha é o documento de células de programas como o Excel; MP4 e AVI são formatos de vídeo. E o Windows suporta diversos softwares de edição de imagens.",
            "Correta. As duas são falsas. Planilha é o documento de células de programas como o Excel; MP4 e AVI são formatos de vídeo. E o Windows suporta diversos softwares de edição de imagens."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-020",
        "subject": "Direito Administrativo",
        "topic": "Princípios do art. 37 da CF e Excel",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 20) Leia as afirmativas a seguir: I. A Constituição Federal de 1988, no caput de seu art. 37, torna explícito alguns princípios que devem nortear o funcionamento da administração pública brasileira, tais como os princípios de ilegalidade, pessoalidade, imoralidade, não publicidade e ineficiência. II. O comando realizado com as teclas \"Alt\" e \"=\" (igual) está relacionado com a função \"Soma\" do Microsoft Excel. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 2,
        "explanation": "A I é falsa: os princípios do art. 37 são legalidade, impessoalidade, moralidade, publicidade e eficiência — o contrário do enunciado. A II é verdadeira: Alt + = insere a AutoSoma no Excel.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: os princípios do art. 37 são legalidade, impessoalidade, moralidade, publicidade e eficiência — o contrário do enunciado. A II é verdadeira: Alt + = insere a AutoSoma no Excel.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: os princípios do art. 37 são legalidade, impessoalidade, moralidade, publicidade e eficiência — o contrário do enunciado. A II é verdadeira: Alt + = insere a AutoSoma no Excel.",
            "Correta. A I é falsa: os princípios do art. 37 são legalidade, impessoalidade, moralidade, publicidade e eficiência — o contrário do enunciado. A II é verdadeira: Alt + = insere a AutoSoma no Excel.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: os princípios do art. 37 são legalidade, impessoalidade, moralidade, publicidade e eficiência — o contrário do enunciado. A II é verdadeira: Alt + = insere a AutoSoma no Excel."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-021",
        "subject": "Informática",
        "topic": "Microsoft Word",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 21) Leia as afirmativas a seguir: I. No Microsoft Word é possível fazer cópia de qualquer texto através da opção “Mostrar Tudo”. II. O Microsoft Word não permite a pré-visualização de um documento a ser impresso. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 3,
        "explanation": "As duas são falsas. 'Mostrar Tudo' exibe marcas de formatação, não copia texto (copiar é Ctrl+C). E o Word permite a visualização de impressão antes de imprimir.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. 'Mostrar Tudo' exibe marcas de formatação, não copia texto (copiar é Ctrl+C). E o Word permite a visualização de impressão antes de imprimir.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. 'Mostrar Tudo' exibe marcas de formatação, não copia texto (copiar é Ctrl+C). E o Word permite a visualização de impressão antes de imprimir.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. 'Mostrar Tudo' exibe marcas de formatação, não copia texto (copiar é Ctrl+C). E o Word permite a visualização de impressão antes de imprimir.",
            "Correta. As duas são falsas. 'Mostrar Tudo' exibe marcas de formatação, não copia texto (copiar é Ctrl+C). E o Word permite a visualização de impressão antes de imprimir."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-022",
        "subject": "Administração",
        "topic": "Gestão de materiais e segurança na internet",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Média",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 22) Leia as afirmativas a seguir: I. Do ponto de vista da gestão pública, material é a designação genérica de equipamentos, componentes, sobressalentes, acessórios, veículos em geral, matérias-primas e outros itens empregados ou passíveis de emprego nas atividades dos órgãos e entidades públicas, independente de qualquer fator. II. O uso de firewalls torna dispensável a adoção de práticas seguras na internet. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "A I é verdadeira: 'material' é a designação genérica desses itens empregados ou passíveis de emprego nas atividades dos órgãos e entidades públicas. A II é falsa: firewall é uma camada de proteção e não dispensa práticas seguras do usuário.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: 'material' é a designação genérica desses itens empregados ou passíveis de emprego nas atividades dos órgãos e entidades públicas. A II é falsa: firewall é uma camada de proteção e não dispensa práticas seguras do usuário.",
            "Correta. A I é verdadeira: 'material' é a designação genérica desses itens empregados ou passíveis de emprego nas atividades dos órgãos e entidades públicas. A II é falsa: firewall é uma camada de proteção e não dispensa práticas seguras do usuário.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: 'material' é a designação genérica desses itens empregados ou passíveis de emprego nas atividades dos órgãos e entidades públicas. A II é falsa: firewall é uma camada de proteção e não dispensa práticas seguras do usuário.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: 'material' é a designação genérica desses itens empregados ou passíveis de emprego nas atividades dos órgãos e entidades públicas. A II é falsa: firewall é uma camada de proteção e não dispensa práticas seguras do usuário."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-023",
        "subject": "Direito Administrativo",
        "topic": "Princípios constitucionais e segurança virtual",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 23) Leia as afirmativas a seguir: I. A observância dos princípios constitucionais de moralidade e eficiência relativos à administração pública é obrigatória para todos os Poderes (Executivo, Legislativo e Judiciário), sendo dispensável à esfera municipal (prefeituras e câmaras de vereadores). II. O conceito de ataques na internet relaciona-se com os conceitos de hacker e segurança virtual. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 2,
        "explanation": "A I é falsa: moralidade e eficiência obrigam também a esfera municipal. A II é verdadeira: ataques na internet se relacionam aos hackers e à segurança virtual.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: moralidade e eficiência obrigam também a esfera municipal. A II é verdadeira: ataques na internet se relacionam aos hackers e à segurança virtual.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: moralidade e eficiência obrigam também a esfera municipal. A II é verdadeira: ataques na internet se relacionam aos hackers e à segurança virtual.",
            "Correta. A I é falsa: moralidade e eficiência obrigam também a esfera municipal. A II é verdadeira: ataques na internet se relacionam aos hackers e à segurança virtual.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: moralidade e eficiência obrigam também a esfera municipal. A II é verdadeira: ataques na internet se relacionam aos hackers e à segurança virtual."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-024",
        "subject": "Administração",
        "topic": "Ciclo PDCA e internet",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 24) Leia as afirmativas a seguir: I. O Ciclo PDCA é uma ferramenta útil à melhoria dos processos, práticas e projetos de uma organização. Tal ferramenta consiste em planejar; executar as atividades previstas no planejamento; verificar o grau de cumprimento do que foi planejado; identificar eventuais falhas e adotar ações corretivas. II. O acesso equitativo à informação científica torna-se mais viável a partir do acesso livre à internet. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 0,
        "explanation": "As duas são verdadeiras: o PDCA percorre planejar, executar, verificar e agir corretivamente; e o acesso livre à internet amplia o acesso equitativo à informação científica.",
        "optionExplanations": [
            "Correta. As duas são verdadeiras: o PDCA percorre planejar, executar, verificar e agir corretivamente; e o acesso livre à internet amplia o acesso equitativo à informação científica.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: o PDCA percorre planejar, executar, verificar e agir corretivamente; e o acesso livre à internet amplia o acesso equitativo à informação científica.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: o PDCA percorre planejar, executar, verificar e agir corretivamente; e o acesso livre à internet amplia o acesso equitativo à informação científica.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são verdadeiras: o PDCA percorre planejar, executar, verificar e agir corretivamente; e o acesso livre à internet amplia o acesso equitativo à informação científica."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-025",
        "subject": "Ética no Serviço Público",
        "topic": "Deveres do servidor público",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Média",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 25) Leia as afirmativas a seguir: I. Cumprir, de acordo com as normas do serviço e as instruções superiores, as tarefas de seu cargo ou função, tanto quanto possível, com critério, segurança e delonga, mantendo tudo sempre em desarranjo, são deveres fundamentais de qualquer servidor público. O mesmo deve também manter-se distante de interesses contrários àqueles da comunidade, como os desvios de verbas públicas, políticos que se beneficiam de programas e situações para ganhar votos, produção de leis que vão contra os princípios da sociedade e ação que envolvem corrupção, por exemplo. II. O servidor público municipal deve comunicar imediatamente a seus superiores todo e qualquer ato ou fato contrário ao interesse público, exigindo as providências cabíveis. Ao adotar um comportamento ético e responsável na execução das próprias atividades, ele está favorecendo a eficiência, eficácia e efetividade dos serviços públicos prestados à população. Assim, a ética no setor público está intimamente relacionada aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência da administração pública. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 2,
        "explanation": "A I é falsa: os deveres são cumprir as tarefas com critério, segurança e rapidez, mantendo tudo em ordem — não com delonga e desarranjo. A II é verdadeira: comunicar atos contrários ao interesse público e agir com ética favorece eficiência, eficácia e efetividade, em ligação com os princípios do art. 37.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: os deveres são cumprir as tarefas com critério, segurança e rapidez, mantendo tudo em ordem — não com delonga e desarranjo. A II é verdadeira: comunicar atos contrários ao interesse público e agir com ética favorece eficiência, eficácia e efetividade, em ligação com os princípios do art. 37.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: os deveres são cumprir as tarefas com critério, segurança e rapidez, mantendo tudo em ordem — não com delonga e desarranjo. A II é verdadeira: comunicar atos contrários ao interesse público e agir com ética favorece eficiência, eficácia e efetividade, em ligação com os princípios do art. 37.",
            "Correta. A I é falsa: os deveres são cumprir as tarefas com critério, segurança e rapidez, mantendo tudo em ordem — não com delonga e desarranjo. A II é verdadeira: comunicar atos contrários ao interesse público e agir com ética favorece eficiência, eficácia e efetividade, em ligação com os princípios do art. 37.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: os deveres são cumprir as tarefas com critério, segurança e rapidez, mantendo tudo em ordem — não com delonga e desarranjo. A II é verdadeira: comunicar atos contrários ao interesse público e agir com ética favorece eficiência, eficácia e efetividade, em ligação com os princípios do art. 37."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-026",
        "subject": "Ética no Serviço Público",
        "topic": "Princípio da eficiência e editores de texto",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 26) Leia as afirmativas a seguir: I. Formatação de textos e edição de arquivos de música/áudio são vantagens que qualquer editor de textos proporciona. II. Embora os princípios de legalidade, impessoalidade, moralidade e publicidade sejam válidos em todas as esferas de governo: União, Estados, Distrito Federal e Municípios, o princípio da eficiência é válido e obrigatório apenas para o poder executivo municipal. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 3,
        "explanation": "As duas são falsas. Editor de textos formata textos, mas não edita arquivos de música/áudio. E a eficiência vale para todas as esferas e Poderes, não só para o Executivo municipal.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. Editor de textos formata textos, mas não edita arquivos de música/áudio. E a eficiência vale para todas as esferas e Poderes, não só para o Executivo municipal.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. Editor de textos formata textos, mas não edita arquivos de música/áudio. E a eficiência vale para todas as esferas e Poderes, não só para o Executivo municipal.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. As duas são falsas. Editor de textos formata textos, mas não edita arquivos de música/áudio. E a eficiência vale para todas as esferas e Poderes, não só para o Executivo municipal.",
            "Correta. As duas são falsas. Editor de textos formata textos, mas não edita arquivos de música/áudio. E a eficiência vale para todas as esferas e Poderes, não só para o Executivo municipal."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-027",
        "subject": "Ética no Serviço Público",
        "topic": "Hierarquia e deveres do servidor",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Média",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 27) Leia as afirmativas a seguir: I. Hierarquia é a ordenada distribuição dos poderes com subordinação sucessiva de uns aos outros. O servidor público municipal deve ter respeito à hierarquia, nutrindo o temor de representar contra qualquer comprometimento indevido da estrutura em que se funda o Poder Estatal. II. Nos últimos anos, têm sido frequentes as notícias nos meios de comunicação sobre funcionários públicos que pouco contribuem para o bem comum, adotando atitudes que se aproximam da corrupção ou da ineficiência nos seus serviços. No entanto, há servidores que honram seu ofício, aplicando-se com todo seu empenho em seus deveres diários. Ser probo, reto, leal e justo, demonstrando toda a integridade do seu caráter, escolhendo sempre, quando estiver diante de duas opções, a melhor e a mais vantajosa para o bem comum, são alguns dos deveres fundamentais do servidor público. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 2,
        "explanation": "A I é falsa: respeitar a hierarquia não significa temer representar contra comprometimento indevido da estrutura estatal; representar é dever quando há irregularidade. A II é verdadeira: probidade, retidão, lealdade e justiça, escolhendo a opção mais vantajosa para o bem comum, são deveres fundamentais do servidor.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: respeitar a hierarquia não significa temer representar contra comprometimento indevido da estrutura estatal; representar é dever quando há irregularidade. A II é verdadeira: probidade, retidão, lealdade e justiça, escolhendo a opção mais vantajosa para o bem comum, são deveres fundamentais do servidor.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: respeitar a hierarquia não significa temer representar contra comprometimento indevido da estrutura estatal; representar é dever quando há irregularidade. A II é verdadeira: probidade, retidão, lealdade e justiça, escolhendo a opção mais vantajosa para o bem comum, são deveres fundamentais do servidor.",
            "Correta. A I é falsa: respeitar a hierarquia não significa temer representar contra comprometimento indevido da estrutura estatal; representar é dever quando há irregularidade. A II é verdadeira: probidade, retidão, lealdade e justiça, escolhendo a opção mais vantajosa para o bem comum, são deveres fundamentais do servidor.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: respeitar a hierarquia não significa temer representar contra comprometimento indevido da estrutura estatal; representar é dever quando há irregularidade. A II é verdadeira: probidade, retidão, lealdade e justiça, escolhendo a opção mais vantajosa para o bem comum, são deveres fundamentais do servidor."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-028",
        "subject": "Ética no Serviço Público",
        "topic": "Deveres do servidor e improbidade",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Média",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 28) Leia as afirmativas a seguir: I. Entre os deveres fundamentais do servidor público, pode-se incluir o de resistir a todas as pressões de superiores hierárquicos, de contratantes, interessados e outros que visem obter quaisquer favores, benesses ou vantagens indevidas em decorrência de ações imorais, ilegais ou aéticas e denunciá-las. II. A eficiência do serviço público municipal está diretamente relacionada à forma como os servidores públicos desempenham o seu papel diariamente. Atualmente, o Brasil conta com diversas leis (municipais, estaduais e federais) que possuem sanções e mecanismos que bonificam servidores públicos que agem em desacordo com suas atividades, um exemplo é a Lei de Improbidade Administrativa. Assim, é correto afirmar que manter-se atualizado com as instruções, as normas de serviço e a legislação pertinentes ao órgão onde exerce suas funções e ao próprio cargo são deveres fundamentais do servidor público. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "A I é verdadeira: resistir a pressões por favores indevidos e denunciá-las é dever fundamental do servidor. A II é falsa no trecho decisivo: as leis citadas, como a de Improbidade Administrativa, preveem sanções a quem age em desacordo — não mecanismos que bonificam essa conduta.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: resistir a pressões por favores indevidos e denunciá-las é dever fundamental do servidor. A II é falsa no trecho decisivo: as leis citadas, como a de Improbidade Administrativa, preveem sanções a quem age em desacordo — não mecanismos que bonificam essa conduta.",
            "Correta. A I é verdadeira: resistir a pressões por favores indevidos e denunciá-las é dever fundamental do servidor. A II é falsa no trecho decisivo: as leis citadas, como a de Improbidade Administrativa, preveem sanções a quem age em desacordo — não mecanismos que bonificam essa conduta.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: resistir a pressões por favores indevidos e denunciá-las é dever fundamental do servidor. A II é falsa no trecho decisivo: as leis citadas, como a de Improbidade Administrativa, preveem sanções a quem age em desacordo — não mecanismos que bonificam essa conduta.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é verdadeira: resistir a pressões por favores indevidos e denunciá-las é dever fundamental do servidor. A II é falsa no trecho decisivo: as leis citadas, como a de Improbidade Administrativa, preveem sanções a quem age em desacordo — não mecanismos que bonificam essa conduta."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-029",
        "subject": "Ética no Serviço Público",
        "topic": "Códigos de ética e assiduidade",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Média",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 29) Leia as afirmativas a seguir: I. Os códigos de ética tanto o federal, quanto os municipais, são um conjunto de normas que dizem respeito à conduta dos servidores dentro de seu serviço, além de penalidades a serem aplicadas pelo não cumprimento dessas normas. Algumas categorias profissionais, como os profissionais de direito e os médicos, possuem ainda códigos de ética próprios da profissão, muitos dos quais estimulam o desenvolvimento pessoal e profissional. Nesse sentido, deve o servidor público municipal abster-se dos movimentos e estudos que se relacionem com a melhoria do exercício de suas funções, pois o seu objetivo é trabalhar pelo bem comum, não em benefício próprio. II. O servidor público municipal deve zelar, ser assíduo e frequente ao serviço, na certeza de que sua ausência provoca danos ao trabalho ordenado, refletindo negativamente em todo o sistema e nos serviços prestados aos cidadãos. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 2,
        "explanation": "A I é falsa na conclusão: o servidor deve buscar aperfeiçoamento e estudos ligados à melhoria de suas funções, e não se abster deles. A II é verdadeira: zelar, ser assíduo e frequente são deveres, pois a ausência prejudica o trabalho e os serviços aos cidadãos.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa na conclusão: o servidor deve buscar aperfeiçoamento e estudos ligados à melhoria de suas funções, e não se abster deles. A II é verdadeira: zelar, ser assíduo e frequente são deveres, pois a ausência prejudica o trabalho e os serviços aos cidadãos.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa na conclusão: o servidor deve buscar aperfeiçoamento e estudos ligados à melhoria de suas funções, e não se abster deles. A II é verdadeira: zelar, ser assíduo e frequente são deveres, pois a ausência prejudica o trabalho e os serviços aos cidadãos.",
            "Correta. A I é falsa na conclusão: o servidor deve buscar aperfeiçoamento e estudos ligados à melhoria de suas funções, e não se abster deles. A II é verdadeira: zelar, ser assíduo e frequente são deveres, pois a ausência prejudica o trabalho e os serviços aos cidadãos.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa na conclusão: o servidor deve buscar aperfeiçoamento e estudos ligados à melhoria de suas funções, e não se abster deles. A II é verdadeira: zelar, ser assíduo e frequente são deveres, pois a ausência prejudica o trabalho e os serviços aos cidadãos."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "saojoaquimdomonte2018-auxiliar-administrativo-030",
        "subject": "Ética no Serviço Público",
        "topic": "Conduta do servidor e vida particular",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Média",
        "question": "(Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo, Instituto ADM&TEC, questão 30) Leia as afirmativas a seguir: I. Os servidores públicos municipais são profissionais que possuem um vínculo de trabalho profissional com órgãos e entidades do governo de um município. Para que suas atribuições sejam realizadas com qualidade e eficiência, o servidor deve prestar toda a sua atenção às ordens legais de seus superiores, velando atentamente por seu cumprimento, e, assim, evitando a conduta negligente. Os repetidos erros, o descaso e o acúmulo de desvios são sempre fáceis de corrigir, embora possam eventualmente caracterizar imprudência no desempenho da função pública. II. A função pública como exercício profissional está vinculada à vida particular do servidor público municipal. Fatos e atos de sua vida poderão acrescer ou diminuir seu bom conceito no aspecto profissional. Nesse sentido, o servidor deve ter consciência de que seu trabalho é regido por princípios éticos que se materializam na adequada prestação dos serviços públicos. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 2,
        "explanation": "A I é falsa: repetidos erros, descaso e acúmulo de desvios nem sempre são fáceis de corrigir e caracterizam imprudência/negligência na função pública. A II é verdadeira: a vida particular reflete no conceito profissional do servidor, cujo trabalho é regido por princípios éticos.",
        "optionExplanations": [
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: repetidos erros, descaso e acúmulo de desvios nem sempre são fáceis de corrigir e caracterizam imprudência/negligência na função pública. A II é verdadeira: a vida particular reflete no conceito profissional do servidor, cujo trabalho é regido por princípios éticos.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: repetidos erros, descaso e acúmulo de desvios nem sempre são fáceis de corrigir e caracterizam imprudência/negligência na função pública. A II é verdadeira: a vida particular reflete no conceito profissional do servidor, cujo trabalho é regido por princípios éticos.",
            "Correta. A I é falsa: repetidos erros, descaso e acúmulo de desvios nem sempre são fáceis de corrigir e caracterizam imprudência/negligência na função pública. A II é verdadeira: a vida particular reflete no conceito profissional do servidor, cujo trabalho é regido por princípios éticos.",
            "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A I é falsa: repetidos erros, descaso e acúmulo de desvios nem sempre são fáceis de corrigir e caracterizam imprudência/negligência na função pública. A II é verdadeira: a vida particular reflete no conceito profissional do servidor, cujo trabalho é regido por princípios éticos."
        ],
        "ano": 2018,
        "orgao": "Prefeitura de São Joaquim do Monte-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de São Joaquim do Monte-PE 2018 — Auxiliar Administrativo (Instituto ADM&TEC, Edital nº 01/2017 republicado em 21/12/2017, aplicada em 25/02/2018), gabarito definitivo oficial após recursos, questões 8 e 9 anuladas",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/74451/adm-tec-2018-prefeitura-de-sao-joaquim-do-monte-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    }
];
  window.GameGuessAcademyBankSaoJoaquimDoMonte2018AuxiliarAdministrativo = { questions };
  const v5 = window.GameGuessAcademyContentV5;
  if (v5 && Array.isArray(v5.questions)) v5.questions.push(...questions);
})();
