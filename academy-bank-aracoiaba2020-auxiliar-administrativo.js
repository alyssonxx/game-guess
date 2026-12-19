(() => {
  'use strict';
  // Banco Araçoiaba (PE) 2020 — Prefeitura de Araçoiaba-PE,
  // Edital nº 01/2020 (publicado em 21/02/2020, Instituto
  // ADM&TEC), cargo Auxiliar Administrativo(a) (nível médio,
  // caderno "MÉDIO 4"), provas do concurso aplicadas em
  // 21/11/2020 e 22/11/2020: 50 questões de múltipla escolha
  // (A-D), 30 de Conhecimentos Específicos (Administração,
  // AFO/LRF, Contabilidade, Materiais, Qualidade, LAI e
  // atendimento, q1-30, com textos-base PERT q25-26 e
  // "Função da Coordenação" q27-30 incorporados) + 20 de
  // Conhecimentos Gerais (Matemática q31-40 e interpretação
  // de textos sobre a covid-19 q41-50, textos-base
  // incorporados). Município novo no banco (235 arquivos
  // academy-bank-*.js conferidos na main). GABARITO:
  // DEFINITIVO oficial "após a análise dos recursos" do
  // Instituto ADM&TEC (seção AUXILIAR ADMINISTRATIVO (A)),
  // conferido questão a questão contra o caderno: 1B 2C 3B
  // 4A 5B 6D 7A 8D 9C 10C 11C 12D 13A 14B 15B 16D 17D 18B
  // 19B 20A 21A 22B 23B 24B 25D 26C 27A 28C 29C 30B 31B
  // 32B 33B 34C 35B 36B 37B 38C 39A 40B 41C 42B 43C 44C
  // 45C 46C 47C 48B 49D 50C. EXCLUSÕES: nenhuma — o
  // gabarito definitivo não traz anuladas neste cargo e
  // nenhuma questão depende de figura/charge/gráfico. A q2
  // cita o art. 15 da Lei nº 8.666/1993, vigente na prova;
  // a explicação registra que a matéria hoje é tratada pela
  // Lei nº 14.133/2021. Entraram as 50 questões. NÚCLEO
  // (cautela para lotes futuros do mesmo edital): as
  // Conhecimentos Gerais q31-50 do "MÉDIO 4" NÃO são
  // idênticas em todos os cargos desse caderno — no
  // gabarito definitivo, cargos como Encanador e Agente de
  // Monitoramento têm letras diferentes em várias dessas
  // questões; conferir questão a questão antes de reutilizar
  // as gerais de outro cargo. Explicações próprias do Game
  // Guess, com os cálculos refeitos em Matemática e no PERT.
  const questions = [
    {
        "id": "aracoiaba2020-auxiliar-administrativo-001",
        "subject": "Administração Financeira e Orçamentária",
        "topic": "LRF e classificação da despesa",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 1) Analise as afirmativas a seguir: I. Em decorrência da necessidade de garantir o cumprimento dos resultados fiscais estabelecidos na Lei de Diretrizes Orçamentárias e de obter maior controle sobre os gastos, a Administração Pública, em atendimento aos artigos 8º, 9º e 13º da Lei de Responsabilidade Fiscal, faz a programação orçamentária e financeira da execução das despesas públicas, bem como o monitoramento do cumprimento das metas de superávit primário. II. As despesas de capital são as que não contribuem, diretamente, para a formação ou aquisição de um bem de capital. Já as despesas correntes, por sua vez, são as que contribuem, diretamente, para a formação ou aquisição de um bem de capital. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "I é verdadeira: programação orçamentária/financeira e monitoramento das metas de superávit primário decorrem dos arts. 8º, 9º e 13 da LRF. II inverte os conceitos: despesa de capital contribui para formar/adquirir bem de capital; despesa corrente, não.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Correta: corresponde ao julgamento das afirmativas (I).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-002",
        "subject": "Administração Financeira e Orçamentária",
        "topic": "LRF e compras públicas",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Difícil",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 2) Analise as afirmativas a seguir: I. O artigo 29 da Lei Complementar nº 101, de 2000, define a concessão de garantia como o compromisso de inadimplência de obrigação financeira assumida por ente da Federação ou entidade a ele vinculada em face da emissão de título de crédito para uma pessoa física. II. As compras públicas devem atender ao princípio da padronização, que impõe compatibilidade de especificações técnicas e de desempenho, observadas, quando for o caso, as condições de manutenção, assistência técnica e garantia oferecidas; sendo, inclusive, processadas através de sistema de registro de preços, de acordo com as disposições do artigo 15 da Lei nº 8.666, de 1993. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 2,
        "explanation": "I é falsa: concessão de garantia (LRF, art. 29, IV) é compromisso de adimplência — não de inadimplência — de obrigação assumida por ente/entidade vinculada. II reproduz o art. 15 da Lei nº 8.666/1993, vigente na prova de 2020 (padronização e registro de preços); hoje a matéria é tratada pela Lei nº 14.133/2021, que manteve padronização e sistema de registro de preços.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: II.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: II.",
            "Correta: corresponde ao julgamento das afirmativas (II).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: II."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-003",
        "subject": "Administração Financeira e Orçamentária",
        "topic": "LRF: dívida mobiliária",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Difícil",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 3) Analise as afirmativas a seguir: I. A Lei Complementar nº 101, de 2000, em seu artigo 29, V, caracteriza o refinanciamento da dívida mobiliária como a emissão de títulos para pagamento do principal acrescido da atualização monetária. II. A lei de responsabilidade fiscal, em seu artigo 27, parágrafo único, determina que dispensam a autorização em lei específica as prorrogações e as composições de dívidas decorrentes de operações de crédito, bem como a concessão de empréstimos ou financiamentos. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "I é verdadeira (LRF, art. 29, V). II é falsa: o art. 27, parágrafo único, dispensa lei específica apenas para prorrogações e composições de dívidas de operações de crédito; a concessão de empréstimos/financiamentos exige autorização em lei específica (caput).",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Correta: corresponde ao julgamento das afirmativas (I).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-004",
        "subject": "Contabilidade",
        "topic": "DRE e balanço patrimonial",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 4) Analise as afirmativas a seguir: I. A Demonstração do Resultado do Exercício (DRE) compreende os movimentos financeiros realizados por uma entidade. Assim, a DRE ilustra o lucro ou o prejuízo de uma entidade, levando em conta todas as receitas e despesas que a entidade teve naquele exercício. Ela retrata, portanto, a riqueza gerada aos acionistas, demonstrando propriamente seu resultado financeiro final. II. No balanço patrimonial, as aplicações que correspondem aos bens e aos recursos aplicados na entidade são denominadas Ativos. Por outro lado, as despesas e as obrigações da entidade com terceiros são chamadas de Passivos. O valor líquido da entidade, o seu capital próprio, é chamado de Patrimônio Líquido. A relação entre esses três conceitos é dada pela equação Ativo = Passivo + Patrimônio Líquido. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 0,
        "explanation": "As duas são verdadeiras: a DRE apura lucro/prejuízo do exercício confrontando receitas e despesas, e vale a equação patrimonial Ativo = Passivo + Patrimônio Líquido.",
        "optionExplanations": [
            "Correta: corresponde ao julgamento das afirmativas (I e II).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-005",
        "subject": "Contabilidade",
        "topic": "Balanço patrimonial e análise das demonstrações",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 5) Analise as afirmativas a seguir: I. O balanço patrimonial relata a posição patrimonial e financeira da entidade em uma determinada data, retratando seus bens e direitos, obrigações e deveres. Esse relatório contábil é dividido em duas colunas: a coluna da esquerda, denominada Ativo; e a do lado direito, que exibe o Passivo e o Patrimônio Líquido. II. A análise das demonstrações contábeis é um ramo da contabilidade que busca identificar e interpretar o momento financeiro e estratégico da entidade a partir de seus indicadores de qualidade na prestação dos serviços. Essa vertente estuda aspectos como endividamento, retornos financeiros e resultado operacional expressos nas demonstrações para que se possa tomar novas decisões estratégicas para a organização. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "I é verdadeira: o balanço retrata a posição patrimonial e financeira em data certa, com Ativo à esquerda e Passivo + PL à direita. II é falsa no enquadramento da banca: a análise das demonstrações interpreta indicadores econômico-financeiros (endividamento, rentabilidade, liquidez), não 'indicadores de qualidade na prestação dos serviços'.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Correta: corresponde ao julgamento das afirmativas (I).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-006",
        "subject": "Administração de Materiais",
        "topic": "Armazenagem",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 6) Analise as afirmativas a seguir: I. A armazenagem de materiais pode ser entendida como a atividade de planejamento e organização das operações destinadas a manter e a abrigar adequadamente os itens de material, mantendo-os em condições de uso até o momento de sua demanda efetiva pela organização. Uma armazenagem racional tem por objetivo principal a minimização dos custos a ela inerentes e a rápida disponibilização dos materiais necessários para o funcionamento da instituição. II. O processo de armazenagem deve maximizar a utilização dos espaços, utilizando-o da maneira mais eficiente possível; facilitar o acesso a todos os itens de material; proteger os itens estocados, de forma que sua manipulação não incorra em danos; prover um ambiente cujas características não afetem a qualidade e a integridade dos itens estocados; e apresentar um arranjo físico que possibilite o uso eficiente de mão-de-obra e de equipamentos. III. Os materiais de armazenagem complexa podem exigir uma infraestrutura de guarda especial, incluindo, entre outros recursos, equipamentos de prevenção de incêndio; ambientes climatizados (câmaras frigoríficas etc.); ambientes com controle de temperatura e umidade (paióis de munição etc.); e uso de equipamentos de proteção individual (EPI) pelos colaboradores que lidam diretamente com esses materiais. De posse da informação do tipo de armazenagem que é demandada pelo material (simples ou complexa), cabe ao gestor de almoxarifado adotar um critério de guarda dos materiais. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 3,
        "explanation": "Todas corretas: conceito e objetivos da armazenagem racional (I), maximização de espaço, acesso, proteção e arranjo físico (II) e infraestrutura especial para armazenagem complexa, com critério de guarda definido pelo gestor (III).",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: todas.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: todas.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: todas.",
            "Correta: corresponde ao julgamento das afirmativas (todas)."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-007",
        "subject": "Administração de Materiais",
        "topic": "Layout, inventário e embalagem",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 7) Analise as afirmativas a seguir: I. Os principais elementos a serem considerados na definição do layout de armazenagem são: a definição dos materiais a serem armazenados; o volume de material; as férias programadas dos colaboradores; a política de segurança de dados da entidade; e os requisitos legais de segurança de materiais na organização. II. O inventário é uma ferramenta de controle dos estoques dos almoxarifados e do ativo imobilizado (bens patrimoniais) de uma entidade. Se for corretamente desenvolvido, o inventário compreenderá o registro de todos os colaboradores, usuários dos serviços e fornecedores da instituição. Com base nessas informações, o inventário pode ser utilizado como principal informação a ser considerada no planejamento da gestão de recursos humanos de uma instituição. III. A embalagem primária é empregada para facilitar os processos de movimentação e embalagem de materiais. Um palete com 10 caixas de papelão (cada uma com 8 litros de leite) é um exemplo de embalagem terciária. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 0,
        "explanation": "Nenhuma: I mistura itens estranhos ao layout (férias, segurança de dados); II erra ao dizer que o inventário registra colaboradores/fornecedores e serve ao planejamento de RH — inventário controla bens/estoques; III troca os níveis de embalagem (a primária é a que envolve diretamente o produto, como a caixa de leite).",
        "optionExplanations": [
            "Correta: corresponde ao julgamento das afirmativas (nenhuma).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: nenhuma.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: nenhuma.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: nenhuma."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-008",
        "subject": "Administração de Materiais",
        "topic": "Almoxarifado e recebimento",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 8) Analise as afirmativas a seguir: I. Os almoxarifados são locais destinados à guarda e à conservação dos itens de material em estoque de uma determinada organização. A gestão dos almoxarifados deve ser eficiente, visando à minimização dos custos de armazenamento de estoques, bem como à maximização da qualidade do atendimento aos colaboradores que precisam dos itens armazenados para o desenvolvimento do seu trabalho diário. II. Em geral, o recebimento de um material no almoxarifado é uma etapa posterior à compra e anterior ao pagamento do fornecedor. Ou seja, em muitas organizações, somente após o recebimento do item, é que o pagamento é autorizado. Dessa forma, a atividade de recebimento mantém estreito relacionamento com as áreas contábeis e de compras da entidade, além de contar, por vezes, com o suporte provido pelo setor de transportes. III. No almoxarifado de órgãos públicos, por ocasião do recebimento, três informações alusivas às especificações dos materiais devem ser comparadas, verificando se há conformidade entre elas: as informações constantes da nota de empenho; da nota fiscal; e os dados da mercadoria efetivamente entregue. No entanto, há órgãos públicos nos quais nem todos os materiais de consumo são recebidos em almoxarifados. As exceções, em geral, são alusivas aos materiais de consumo imediato, que podem não transitar fisicamente pelos almoxarifados. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 2,
        "explanation": "Todas corretas: almoxarifado guarda/conserva estoques com eficiência (I); o recebimento é posterior à compra e anterior ao pagamento, ligando-se a contabilidade, compras e transportes (II); conferem-se nota de empenho, nota fiscal e mercadoria, com exceção dos materiais de consumo imediato (III).",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: todas.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: todas.",
            "Correta: corresponde ao julgamento das afirmativas (todas).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: todas."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-009",
        "subject": "Administração Pública",
        "topic": "Gestão estratégica e cadeia de valor",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Difícil",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 9) Analise as afirmativas a seguir: I. Como função da governança, a gestão estratégica incorpora a gestão de riscos para identificar, avaliar e gerenciar as metas, os prazos e as necessidades internas e operacionais da entidade. Na perspectiva estratégica, o gerenciamento de riscos também é responsável por processos como a elaboração de cronogramas, de orçamentos e a avaliação da equipe. II. A cadeia de valor é uma ferramenta de diagnóstico e gestão que permite representar uma organização como um conjunto de subsistemas (atividades), com entradas (insumos), processos de transformação e saídas (produtos). A forma como as atividades da cadeia de valor é organizada e executada determina os custos e afeta os resultados da organização. A decomposição da cadeia de valor em atividades permite analisar suas forças e fraquezas, fontes de custo, indicadores e o potencial de melhoria dos macroprocessos da instituição. Permite também identificar sobreposições, lacunas e deficiências nas atividades da organização, criando oportunidades para integrar, coordenar e melhorar processos e sistemas. III. O planejamento estratégico é um processo de análise, de criação de alternativas e de tomada de decisão sobre o que é a organização, o que ela faz, e por que ela o faz. Além de alocar recursos, essas decisões servem para alinhar propósitos, programas, projetos, pessoas, estruturas e suporte político em prol de objetivos definidos. O produto do planejamento estratégico é um plano, que documenta os desafios, a missão, a visão, os valores, os objetivos, os indicadores, as metas e as ações necessárias para alcançar uma situação futura desejada pela instituição. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 2,
        "explanation": "I é falsa: gestão de riscos identifica/avalia/trata riscos, não 'metas, prazos e necessidades' nem cronogramas/orçamentos. II (cadeia de valor) e III (planejamento estratégico e seu plano) estão corretas.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: II e III.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: II e III.",
            "Correta: corresponde ao julgamento das afirmativas (II e III).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: II e III."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-010",
        "subject": "Administração Pública",
        "topic": "Planejamento e controle interno",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Difícil",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 10) Analise as afirmativas a seguir: I. A análise do ambiente fornece um diagnóstico situacional indispensável para formular o plano estratégico, ao considerar os fatores internos e externos que impactam no funcionamento da organização e o alcance de sua missão institucional. Dependendo do método utilizado, a análise ambiental permite que diferentes partes interessadas, inclusive externas à organização, participem do processo de planejamento estratégico. II. A gestão estratégica é um processo contínuo, que integra o planejamento estratégico à implementação, ao monitoramento e à avaliação da estratégia para transcurar o cumprimento das diretrizes organizacionais. A gestão estratégica é, portanto, um elemento importante da governança organizacional, pois serve para definir regras, criar estruturas e dirigir as organizações, interagindo diretamente com outros subsistemas, como a gestão de desempenho e a gestão de projetos. III. O controle interno da gestão é um conjunto de diretrizes, regras, procedimentos, protocolos e rotinas informatizadas que ajudam a alcançar os objetivos estratégicos e a executar as operações de forma ordenada, ética, econômica, eficiente e eficaz. O controle interno mantém uma preocupação constante com o cumprimento de leis, de regulamentos e de obrigações de accountability pela entidade a fim de manter a transparência e evitar danos, perdas e o mau uso de recursos públicos. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 2,
        "explanation": "I (análise do ambiente) e III (controle interno) estão corretas. II é falsa: a gestão estratégica busca assegurar — não 'transcurar' (descuidar de) — o cumprimento das diretrizes organizacionais.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e III.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e III.",
            "Correta: corresponde ao julgamento das afirmativas (I e III).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e III."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-011",
        "subject": "Direito Administrativo",
        "topic": "Lei de Acesso à Informação e LRF",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Difícil",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 11) Analise as afirmativas a seguir: I. O tratamento da informação, à luz da Lei Federal nº 12.527, de 2011, compreende o conjunto de ações referentes à produção, à recepção e à classificação das informações produzidas por entidades públicas e que devem ser disponibilizadas pela imprensa oficial em até dez dias úteis, conforme determina o artigo 4º dessa lei. II. Na concessão de crédito por ente da Federação a pessoa física ou jurídica, que não esteja sob seu controle direto ou indireto, os encargos financeiros, as comissões e as despesas congêneres não serão inferiores aos definidos em lei ou ao custo de captação, conforme previsto no artigo 27 da Lei Complementar nº 101, de 2000. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 3,
        "explanation": "I é falsa: tratamento da informação (Lei nº 12.527/2011, art. 4º, V) é o conjunto de ações de produção, recepção, classificação, utilização, acesso, reprodução, transporte, transmissão, distribuição, arquivamento, armazenamento, eliminação, avaliação e controle — sem o prazo de dez dias para a imprensa oficial inventado no item. II reproduz o art. 27 da LRF.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: II.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: II.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: II.",
            "Correta: corresponde ao julgamento das afirmativas (II)."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-012",
        "subject": "Direito Administrativo",
        "topic": "LAI e LRF",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Difícil",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 12) Analise as afirmativas a seguir: I. A Lei Federal nº 12.527, de 2011, em seu artigo 4º, considera que uma informação é sigilosa se ela foi modificada ou alterada por um agente público em função da sua imaterialidade ou se ela está arquivada em um servidor de dados próprio da instituição. II. À luz do artigo 16 da lei de responsabilidade fiscal, é incompatível com o plano plurianual e a lei de diretrizes orçamentárias, a despesa que se conforme com as diretrizes, os objetivos, as prioridades e as metas previstos nesses instrumentos. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 0,
        "explanation": "As duas são falsas: informação sigilosa (LAI, art. 4º, III) é a submetida temporariamente à restrição de acesso público por segurança da sociedade/do Estado; e, pelo art. 16 da LRF, é incompatível a despesa que NÃO se conforme ao PPA e à LDO — o item inverte.",
        "optionExplanations": [
            "Correta: corresponde ao julgamento das afirmativas (nenhuma).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: nenhuma.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: nenhuma.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: nenhuma."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-013",
        "subject": "Administração Financeira e Orçamentária",
        "topic": "Receitas públicas e princípio da unidade",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 13) Analise as afirmativas a seguir: I. Em sentido amplo, as receitas públicas são ingressos de recursos financeiros nos cofres do Estado, que se desdobram em receitas orçamentárias, quando representam disponibilidades de recursos financeiros para o erário, e ingressos extraorçamentários, quando representam apenas entradas compensatórias. II. De acordo com o princípio da unidade (ou totalidade), o orçamento deve ser único, ou seja, cada ente governamental deve elaborar um único orçamento. Esse princípio é mencionado no caput do artigo 2º da Lei Federal nº 4.320, de 1964, e visa evitar múltiplos orçamentos dentro da mesma pessoa política. Dessa forma, todas as receitas previstas e despesas fixadas, em cada exercício financeiro, devem integrar um único documento legal dentro de cada nível federativo: a Lei Orçamentária Anual. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "As duas são verdadeiras: receitas em sentido amplo dividem-se em orçamentárias e ingressos extraorçamentários (compensatórios), e o princípio da unidade/totalidade (Lei nº 4.320/1964, art. 2º) impõe orçamento único por ente, a LOA.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II.",
            "Correta: corresponde ao julgamento das afirmativas (I e II).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-014",
        "subject": "Administração Financeira e Orçamentária",
        "topic": "Receita orçamentária e modalidade de aplicação",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Difícil",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 14) Analise as afirmativas a seguir: I. As receitas orçamentárias são disponibilidades de recursos financeiros que ingressam durante o exercício e constituem um elemento novo para o patrimônio público. São um instrumento por meio do qual se viabiliza a execução das políticas públicas, sendo uma fonte de recursos utilizada pelo Estado em programas e ações cuja finalidade precípua é atender às necessidades públicas e demandas da sociedade. II. A modalidade de aplicação indica se os recursos públicos serão arrecadados mediante transferência financeira, inclusive a decorrente de descentralização orçamentária para outros níveis de governo, seus órgãos ou entidades, ou diretamente para entidades privadas sem fins lucrativos e outras instituições; ou, então, diretamente pela unidade detentora do crédito orçamentário. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "I é verdadeira. II é falsa pela troca de verbo: a modalidade de aplicação indica se os recursos serão APLICADOS mediante transferência ou diretamente pela unidade detentora do crédito — não 'arrecadados'.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Correta: corresponde ao julgamento das afirmativas (I).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-015",
        "subject": "Administração Financeira e Orçamentária",
        "topic": "Inversões financeiras e princípios orçamentários",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 15) Analise as afirmativas a seguir: I. As inversões financeiras compreendem, além de outras despesas classificáveis neste grupo, as despesas orçamentárias com a aquisição de imóveis ou bens de capital já em utilização; com a aquisição de títulos representativos do capital de entidades ou entidades de qualquer espécie, já constituídas, quando a operação não importe aumento do capital; e com a constituição ou aumento do capital de entidades. II. Os princípios orçamentários visam a estabelecer regras básicas, a fim de conferir racionalidade, eficiência e transparência aos processos de elaboração, execução e controle do orçamento público. Esses princípios são estabelecidos e disciplinados exclusivamente por decretos municipais e são válidos para todos os poderes e para todos os entes federativos. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "I reproduz o grupo inversões financeiras. II é falsa: os princípios orçamentários decorrem da Constituição e de leis (como a Lei nº 4.320/1964 e a LRF), não 'exclusivamente de decretos municipais'.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Correta: corresponde ao julgamento das afirmativas (I).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-016",
        "subject": "Administração Financeira e Orçamentária",
        "topic": "Juros da dívida e equilíbrio orçamentário",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 16) Analise as afirmativas a seguir: I. Os juros e encargos da dívida compreendem as receitas orçamentárias com o pagamento de juros, de comissões e de outros encargos de operações de crédito internas e externas contratadas por algum ente público, bem como da dívida pública mobiliária. II. A preocupação de manter o equilíbrio entre as receitas e as despesas públicas no momento da execução orçamentária é recente, sendo estipulada pela primeira vez através de decreto presidencial a partir de 2012. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 3,
        "explanation": "As duas são falsas: juros e encargos da dívida são DESPESAS orçamentárias, não receitas; e o equilíbrio entre receitas e despesas é preocupação antiga, consagrada na LRF de 2000 — não criada por decreto presidencial em 2012.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: nenhuma.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: nenhuma.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: nenhuma.",
            "Correta: corresponde ao julgamento das afirmativas (nenhuma)."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-017",
        "subject": "Gestão da Qualidade",
        "topic": "Ferramentas da qualidade",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 17) Analise as afirmativas a seguir: I. Os mapas mentais são constituídos por três linhas paralelas em que cada uma delas representa um limite de controle para o gerenciamento da qualidade. A linha central representa o valor médio característico da qualidade; a linha superior representa o limite superior de controle; e a linha inferior representa o limite inferior de controle. II. Através de uma lista de possíveis causas de problemas, um diagrama de dispersão permite identificar as mais prováveis e selecioná-las para uma análise mais completa. Esse diagrama contribui para o exame de cada causa de um problema ou de um aspecto que afeta a qualidade, permitindo, com a ajuda do grupo e mediante a análise da disposição visual das causas agrupadas por categorias, identificar e solucionar falhas. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 3,
        "explanation": "As duas trocam as ferramentas: I descreve o gráfico de controle (três linhas com limites), não mapas mentais; II descreve o diagrama de causa e efeito (Ishikawa), não o diagrama de dispersão, que relaciona duas variáveis.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: nenhuma.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: nenhuma.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: nenhuma.",
            "Correta: corresponde ao julgamento das afirmativas (nenhuma)."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-018",
        "subject": "Gestão da Qualidade",
        "topic": "Folha de verificação e Ishikawa",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 18) Analise as afirmativas a seguir: I. A folha de verificação tem como objetivo facilitar o acesso aos dados e organizá-los, permitindo um rápido conhecimento para a veracidade, e que a posteriori esses dados sejam usados mais facilmente. As folhas de verificação são tabelas ou planilhas que facilitam a análise de dados, evitando comprometer a análise deles, permitindo, assim, o acesso a uma imediata informação da situação e ajudando a diminuir os erros em um processo ou projeto. II. O diagrama de causa e efeito (ou gráfico de espinha de peixe) é um gráfico formado por retângulos unidos em que a base equivale ao intervalo de classes a serem analisadas e a sua altura corresponde à frequência de ocorrência desses eventos. A construção do diagrama de causa e efeito tem caráter prévio em qualquer estudo, sendo um importante indicador da distribuição de dados. No gerenciamento da qualidade, esta ferramenta é utilizada para analisar a relação entre os problemas e as suas causas, indicando os limites de controle aceitáveis. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "I é verdadeira (folha de verificação organiza e facilita a coleta/análise de dados). II é falsa: retângulos com altura igual à frequência descrevem o histograma, não o diagrama de causa e efeito.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Correta: corresponde ao julgamento das afirmativas (I).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-019",
        "subject": "Gestão da Qualidade",
        "topic": "Diagrama de causa e efeito e fluxograma",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 19) Analise as afirmativas a seguir: I. O diagrama causa-e-efeito é uma representação gráfica que permite visualizar facilmente a cadeia de causas e efeitos de um problema que está sendo analisado. Esse diagrama mostra a relação entre as características da qualidade e os seus fatores. Ele também representa a relação entre o efeito de todas as possibilidades de causas que contribuem para esse efeito. Para cada um dos efeitos analisados no diagrama, existem inúmeras causas dentro das categorias como as 6 M’S: método, mão-de-obra, matéria-prima, máquinas, mensuração e meio ambiente. II. Os fluxogramas (ou gráficos de processos) são usados para o registo de dados, que é um formulário de papel no qual os itens a serem verificados já estão impressos, de modo que os dados possam ser coletados de forma fácil e precisa. Tendo como fim organizar os dados a serem verificados, os fluxogramas permitem ao servidor ter uma rápida noção da veracidade de um item inspecionado, ajudando a diminuir os erros. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "I é verdadeira, inclusive os 6M (método, mão de obra, matéria-prima, máquinas, mensuração e meio ambiente). II descreve a folha de verificação, não o fluxograma, que representa graficamente as etapas de um processo.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Correta: corresponde ao julgamento das afirmativas (I).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-020",
        "subject": "Gestão da Qualidade",
        "topic": "Diagrama de Pareto e fluxograma",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 20) Analise as afirmativas a seguir: I. O diagrama de Pareto é um gráfico de barras que ordena as frequências das ocorrências de um fenômeno, da maior para a menor, possibilitando a ordenação prévia dos problemas, causas de problemas ou consequências a serem analisados. Esse diagrama indica, ainda, a curva de percentagens acumuladas do fenômeno analisado. Assim, pode-se afirmar que a maior utilidade desse diagrama é permitir uma fácil visualização e o reconhecimento das causas ou problemas mais relevantes em um processo ou projeto analisado, possibilitando a centralização de esforços sobre eles. II. O fluxograma é um tipo de diagrama que pode ser interpretado através de uma representação gráfica de um processo, normalmente feita com gráficos que ilustram de forma simples a transição de informações ou insumos entre os elementos que o compõe. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 0,
        "explanation": "As duas são verdadeiras: Pareto ordena frequências da maior para a menor com curva de percentagens acumuladas, destacando os problemas mais relevantes; fluxograma é a representação gráfica de um processo e da transição de informações/insumos.",
        "optionExplanations": [
            "Correta: corresponde ao julgamento das afirmativas (I e II).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-021",
        "subject": "Direito Administrativo",
        "topic": "LAI e dívida pública mobiliária",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 21) Analise as afirmativas a seguir: I. O conceito de informação previsto no artigo 4º, I, da lei federal nº 12.527, de 2011, compreende os dados, processados ou não, que podem ser utilizados para a produção e a transmissão de conhecimento, contidos em qualquer meio, suporte ou formato. II. A dívida pública mobiliária é representada por títulos emitidos pela União, inclusive os do Banco Central do Brasil, pelos estados e pelos municípios, conforme previsto no artigo 29, II, da Lei Complementar nº 101, de 2000. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 0,
        "explanation": "As duas reproduzem a lei: informação (LAI, art. 4º, I) e dívida pública mobiliária (LRF, art. 29, II), incluídos os títulos do Banco Central.",
        "optionExplanations": [
            "Correta: corresponde ao julgamento das afirmativas (I e II).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-022",
        "subject": "Administração Pública",
        "topic": "Gestão estratégica, cultura e BSC",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Difícil",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 22) Analise as afirmativas a seguir: I. As atividades de gestão estratégica compreendem, além do planejamento estratégico, a implementação, o monitoramento e a avaliação da estratégia para aprimorar o alcance da missão, o cumprimento das metas e a aprendizagem organizacional. A gestão estratégica usa os resultados das atividades de planejamento e orçamento como insumos para definir os produtos e serviços, melhorar os processos internos, aperfeiçoar as estruturas, desenvolver as competências e alocar os recursos necessários para alcançar os objetivos estratégicos da entidade. II. A avaliação da cultura depende de pesquisas bem desenhadas, que devem distinguir claramente os valores básicos compartilhados pelos funcionários e suas percepções do sistema existente (clima). Os principais instrumentos utilizados para a avaliação da cultura organizacional são as matrizes de probabilidade e impacto, os gráficos de tornado e as análises patrimoniais. III. No Balanced Scorecard, a perspectiva dos processos internos analisa o trabalho desenvolvido pelos servidores para criar e entregar a proposta de valor aos usuários dos serviços. Monitorar continuamente esses processos é uma forma de dificultar o alcance dos resultados da organização e distanciar-se dos objetivos determinados. A identificação e o diagnóstico desses processos, por outro lado, são fundamentais para definir as competências-chave das pessoas e determinar as necessidades de tecnologia, de informação e de recursos para executar as atividades da organização. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 1,
        "explanation": "Só I está correta. II erra nos instrumentos de avaliação da cultura (matrizes de probabilidade/impacto e gráficos de tornado são de gestão de riscos). III inverte: monitorar os processos internos FACILITA o alcance dos resultados.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Correta: corresponde ao julgamento das afirmativas (I).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-023",
        "subject": "Gestão da Qualidade",
        "topic": "Gráficos de controle e fluxograma",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 23) Analise as afirmativas a seguir: I. Os gráficos de controle servem para examinar se o processo está ou não sob controle, usando métodos estatísticos para observar as mudanças dentro do processo, baseado em dados de amostragem. Esses gráficos dão a informação de como o processo se comporta num determinado tempo, isto é, se ele está dentro dos limites pré- estabelecidos, assinalando a necessidade de procurar a causa da variação. II. No contexto do gerenciamento da qualidade, o fluxograma é uma das ferramentas mais eficientes para identificar problemas, melhorar a visualização das não conformidades, confirmar os resultados de ações de melhoria, comparar o antes e depois do problema e identificar itens que são responsáveis pelos impactos na qualidade a partir de dados estatísticos precisos. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "I é verdadeira. II é falsa: o fluxograma visualiza etapas e fluxo do processo; não se baseia em 'dados estatísticos precisos' nem é a ferramenta de não conformidades descrita.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Correta: corresponde ao julgamento das afirmativas (I).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-024",
        "subject": "Atendimento ao Público",
        "topic": "Qualidade no atendimento",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 24) Analise as afirmativas a seguir e marque a opção CORRETA:",
        "options": [
            "Para praticar a personalização no atendimento aos usuários dos serviços, o servidor público deve evitar tentar prever o comportamento do usuário, pois o atendimento personalizado fundamenta-se na apresentação de respostas padronizadas para as dúvidas dos cidadãos.",
            "Para garantir um bom relacionamento com os usuários dos serviços, o servidor deve ter noções de atendimento ao público, conhecendo alguns princípios que estruturam um atendimento de qualidade, tais como: entender a demanda, ter ciência dos benefícios dos serviços prestados e praticar a personalização no atendimento.",
            "No exercício das suas atividades cotidianas, o servidor público deve evitar ser probo, reto, leal ou mesmo justo durante o atendimento às necessidades de um cidadão. Assim, é recomendável que todos os servidores demonstrem pouca integridade de caráter ao lidar com os usuários dos serviços.",
            "O servidor público deve sempre atender a todos os pedidos e desejos de superiores hierárquicos, de contratantes, de interessados e de outros que visem obter quaisquer favores, benesses ou vantagens indevidas em decorrência de ações imorais, ilegais ou aéticas na entidade."
        ],
        "answer": 1,
        "explanation": "A correta é a B: bom atendimento exige entender a demanda, conhecer os benefícios dos serviços e personalizar. A troca personalização por respostas padronizadas; C e D pregam condutas antiéticas (improbidade e favorecimento indevido).",
        "optionExplanations": [
            "Errada: personalizar é adaptar o atendimento ao usuário, não padronizar respostas.",
            "Correta: entender a demanda, conhecer os benefícios e personalizar são princípios do atendimento de qualidade.",
            "Errada: probidade, retidão, lealdade e justiça são deveres do servidor.",
            "Errada: atender a pedidos de vantagens indevidas viola a ética e a legalidade."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-025",
        "subject": "Administração Pública",
        "topic": "Método PERT",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 25) Texto 'Método PERT': o PERT estima a duração média de uma atividade por média ponderada de três estimativas — otimista (O) e pessimista (P) com peso 1 e mais provável (MP) com peso 4. No caso: MP = 15 dias, P = 27 dias e O = 9 dias. Leia o texto 'Método PERT' e, em seguida, analise as afirmativas a seguir: I. A partir dos dados do texto, conclui-se que a duração média estimada para a atividade em questão é superior a 19 dias. II. De acordo com os dados do texto, pode-se concluir que a duração média estimada para a atividade em questão é inferior a 13 dias, e o desvio padrão é igual a 1 dia. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 3,
        "explanation": "Duração média = (9 + 4×15 + 27)/6 = 96/6 = 16 dias. Logo I (>19) e II (<13) são falsas; o desvio padrão seria (27−9)/6 = 3 dias, não 1.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: nenhuma.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: nenhuma.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: nenhuma.",
            "Correta: corresponde ao julgamento das afirmativas (nenhuma)."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-026",
        "subject": "Administração Pública",
        "topic": "Método PERT",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 26) Texto 'Método PERT': o PERT estima a duração média de uma atividade por média ponderada de três estimativas — otimista (O) e pessimista (P) com peso 1 e mais provável (MP) com peso 4. No caso: MP = 15 dias, P = 27 dias e O = 9 dias. Leia o texto 'Método PERT' e, em seguida, analise as afirmativas a seguir: I. A análise dos dados do texto permite concluir corretamente que a duração média estimada para a atividade descrita no último parágrafo do texto é superior a 17 dias e inferior a 23 dias. II. Considerando exclusivamente os dados do texto, é correto afirmar que a duração média estimada para a atividade descrita no último parágrafo do texto é igual a 16 dias. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 2,
        "explanation": "Duração média = (9 + 4×15 + 27)/6 = 16 dias. I é falsa (16 não é superior a 17) e II é verdadeira.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: II.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: II.",
            "Correta: corresponde ao julgamento das afirmativas (II).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: II."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-027",
        "subject": "Português",
        "topic": "Interpretação de texto: coordenação",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 27) Texto 'FUNÇÃO DA COORDENAÇÃO': o gerenciamento volta-se ao aperfeiçoamento da entidade diante das necessidades dos usuários; planejar é decidir com antecedência o que, como, quando e quem deve fazer, cobrindo o espaço entre onde estamos e para onde queremos ir, a fim de tornar possível a ocorrência de eventos que não aconteceriam sem um plano. O planejamento é processo intelectual exigente, com determinação consciente de alternativas e fundamentação em finalidades, conhecimentos e estimativas cuidadosas, apoiado em ferramentas e informações sobre a organização e suas partes interessadas. Para sobreviver em ambiente de rápida evolução, a organização precisa identificar oportunidades e ameaças; novas tecnologias, leis e necessidades aumentaram o ritmo das mudanças. Gestores adotam mentalidade que valoriza flexibilidade, velocidade, inovação, integração e desafios. Os processos de planejamento podem usar mapas mentais, cronogramas, planilhas de estimativas, técnicas paramétricas, revisão e análise de informações históricas, pesquisas e entrevistas, além de planos de ação, definição de prioridades, metas e objetivos e cooperação de partes interessadas; para ocorrer, exige coordenação das partes interessadas, facilitando comunicação e trabalho em equipe. Leia o texto 'FUNÇÃO DA COORDENAÇÃO' e, em seguida, analise as afirmativas a seguir: I. As informações presentes no texto permitem concluir que os processos de planejamento podem compreender o uso de diversas ferramentas, como os mapas mentais, as técnicas paramétricas, a revisão e a análise de informações históricas, os cronogramas, as planilhas de estimativas, as pesquisas e as entrevistas. O texto também afirma que os processos de planejamento incluem a elaboração de planos de ação, a cooperação de partes interessadas e a definição de metas, objetivos e prioridades. II. De acordo com as informações do texto, pode-se concluir que o gerenciamento das organizações vem-se voltando para o aperfeiçoamento da entidade em meio às necessidades dos usuários e, para tal, o gestor público deve buscar instrumentos de planejamento orientados à manutenção e à melhoria contínua dos serviços e atividades realizados pela instituição. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 2,
        "explanation": "As duas reproduzem o texto: ferramentas e produtos do planejamento (I) e a busca de instrumentos de planejamento para manutenção/melhoria contínua dos serviços (II).",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II.",
            "Correta: corresponde ao julgamento das afirmativas (I e II).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-028",
        "subject": "Português",
        "topic": "Interpretação de texto: coordenação",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 28) Texto 'FUNÇÃO DA COORDENAÇÃO': o gerenciamento volta-se ao aperfeiçoamento da entidade diante das necessidades dos usuários; planejar é decidir com antecedência o que, como, quando e quem deve fazer, cobrindo o espaço entre onde estamos e para onde queremos ir, a fim de tornar possível a ocorrência de eventos que não aconteceriam sem um plano. O planejamento é processo intelectual exigente, com determinação consciente de alternativas e fundamentação em finalidades, conhecimentos e estimativas cuidadosas, apoiado em ferramentas e informações sobre a organização e suas partes interessadas. Para sobreviver em ambiente de rápida evolução, a organização precisa identificar oportunidades e ameaças; novas tecnologias, leis e necessidades aumentaram o ritmo das mudanças. Gestores adotam mentalidade que valoriza flexibilidade, velocidade, inovação, integração e desafios. Os processos de planejamento podem usar mapas mentais, cronogramas, planilhas de estimativas, técnicas paramétricas, revisão e análise de informações históricas, pesquisas e entrevistas, além de planos de ação, definição de prioridades, metas e objetivos e cooperação de partes interessadas; para ocorrer, exige coordenação das partes interessadas, facilitando comunicação e trabalho em equipe. Leia o texto 'FUNÇÃO DA COORDENAÇÃO' e, em seguida, analise as afirmativas a seguir: I. De acordo com as informações do texto, pode-se inferir que o planejamento cobre o espaço entre onde estamos e para onde queremos ir, a fim de inviabilizar a ocorrência de eventos que contribuem para o alcance das metas estabelecidas. II. Após a análise do texto, é possível inferir que o planejamento é um processo intelectual exigente, que requer a fundamentação de decisões em finalidades, conhecimentos e estimativas cuidadosas e a determinação consciente das alternativas de ação. O texto afirma também que o planejamento deve contar com o apoio de ferramentas e informações sobre a organização, suas partes interessadas etc. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 0,
        "explanation": "I inverte o texto, que diz tornar POSSÍVEL a ocorrência de eventos que não aconteceriam sem plano. II reproduz a definição de planejamento como processo intelectual exigente.",
        "optionExplanations": [
            "Correta: corresponde ao julgamento das afirmativas (II).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: II.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: II.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: II."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-029",
        "subject": "Português",
        "topic": "Interpretação de texto: coordenação",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 29) Texto 'FUNÇÃO DA COORDENAÇÃO': o gerenciamento volta-se ao aperfeiçoamento da entidade diante das necessidades dos usuários; planejar é decidir com antecedência o que, como, quando e quem deve fazer, cobrindo o espaço entre onde estamos e para onde queremos ir, a fim de tornar possível a ocorrência de eventos que não aconteceriam sem um plano. O planejamento é processo intelectual exigente, com determinação consciente de alternativas e fundamentação em finalidades, conhecimentos e estimativas cuidadosas, apoiado em ferramentas e informações sobre a organização e suas partes interessadas. Para sobreviver em ambiente de rápida evolução, a organização precisa identificar oportunidades e ameaças; novas tecnologias, leis e necessidades aumentaram o ritmo das mudanças. Gestores adotam mentalidade que valoriza flexibilidade, velocidade, inovação, integração e desafios. Os processos de planejamento podem usar mapas mentais, cronogramas, planilhas de estimativas, técnicas paramétricas, revisão e análise de informações históricas, pesquisas e entrevistas, além de planos de ação, definição de prioridades, metas e objetivos e cooperação de partes interessadas; para ocorrer, exige coordenação das partes interessadas, facilitando comunicação e trabalho em equipe. Leia o texto 'FUNÇÃO DA COORDENAÇÃO' e, em seguida, analise as afirmativas a seguir: I. As informações presentes no texto permitem inferir que, para que o planejamento ocorra, é necessária uma coordenação das partes interessadas nele envolvidas e a criação de barreiras de comunicação entre os integrantes da equipe de trabalho. II. Após a análise do texto, é possível concluir que, atualmente, muitos gestores adotam uma nova mentalidade que valoriza a inovação, a integração, a flexibilidade, a velocidade e os desafios que surgem a partir das mutações emergidas nas últimas décadas. Diante dessa realidade, as organizações se deparam com a necessidade de criar uma estrutura de pensamento para planejar suas ações, afirma o texto. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "I inverte: a coordenação facilita a comunicação e o trabalho em equipe, não cria barreiras. II reproduz a nova mentalidade dos gestores descrita no texto.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: II.",
            "Correta: corresponde ao julgamento das afirmativas (II).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: II.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: II."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-030",
        "subject": "Português",
        "topic": "Interpretação de texto: coordenação",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 30) Texto 'FUNÇÃO DA COORDENAÇÃO': o gerenciamento volta-se ao aperfeiçoamento da entidade diante das necessidades dos usuários; planejar é decidir com antecedência o que, como, quando e quem deve fazer, cobrindo o espaço entre onde estamos e para onde queremos ir, a fim de tornar possível a ocorrência de eventos que não aconteceriam sem um plano. O planejamento é processo intelectual exigente, com determinação consciente de alternativas e fundamentação em finalidades, conhecimentos e estimativas cuidadosas, apoiado em ferramentas e informações sobre a organização e suas partes interessadas. Para sobreviver em ambiente de rápida evolução, a organização precisa identificar oportunidades e ameaças; novas tecnologias, leis e necessidades aumentaram o ritmo das mudanças. Gestores adotam mentalidade que valoriza flexibilidade, velocidade, inovação, integração e desafios. Os processos de planejamento podem usar mapas mentais, cronogramas, planilhas de estimativas, técnicas paramétricas, revisão e análise de informações históricas, pesquisas e entrevistas, além de planos de ação, definição de prioridades, metas e objetivos e cooperação de partes interessadas; para ocorrer, exige coordenação das partes interessadas, facilitando comunicação e trabalho em equipe. Leia o texto 'FUNÇÃO DA COORDENAÇÃO' e, em seguida, analise as afirmativas a seguir: I. As informações presentes no texto permitem inferir que, para sobreviver num ambiente de contínua e rápida evolução, uma organização precisa situar-se no contexto em que atua, sabendo identificar as oportunidades e as ameaças que lhe circundam. O texto procura deixar claro, ainda, que as novas tecnologias, leis e necessidades dos usuários dos serviços causaram um aumento do ritmo das mudanças que tornou o processo de planejamento (e também de revisão do planejamento) cada vez mais presente nas organizações públicas. II. O texto leva o leitor a entender que a realização de processos de planejamento constitui a principal causa de aumento de custos fixos nas entidades, contribuindo, ainda, para a redução da disponibilidade média dos colaboradores para a execução do trabalho efetivo de atendimento aos usuários dos serviços. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "I reproduz o texto (oportunidades/ameaças e ritmo das mudanças). II inventa que o planejamento é a principal causa de aumento de custos fixos e de redução da disponibilidade dos colaboradores.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Correta: corresponde ao julgamento das afirmativas (I).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-031",
        "subject": "Matemática",
        "topic": "Sistemas, porcentagem e equação",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Difícil",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 31) Analise as afirmativas a seguir: I. As dimensões de um paralelepípedo equivalem a 3 números naturais, distintos e não nulos representados aqui por X, Y e Z. Sabemos que o resultado da soma de X + Y é igual a 127. O resultado da soma de Y + Z é dado por 56. O resultado da subtração de X – Z é igual a 71. O valor de Y é igual a um número par, múltiplo de 8, maior que 31 e menor que 49. Assim, é correto afirmar que a soma X + Y + Z representa um valor igual a 143. II. Um imóvel cujo preço inicial era de R$ 455.120 teve um desconto de 21% sobre o seu preço. Assim, considerando exclusivamente as informações apresentadas, é correto afirmar que o valor final desse imóvel, após o desconto, é superior a R$ 359.760 e inferior a R$ 361.305. III. O valor da incógnita “X” que satisfaz adequadamente a seguinte equação de 1º grau: 29X - 13 = 161, é um número maior que 5 e menor que 11. Nesse caso, o valor de “X” equivale a um número que pode ser obtido a partir da multiplicação de dois números primos, sendo um deles um número primo e par. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 1,
        "explanation": "I é falsa: as condições admitem Y = 32, 40 ou 48, com somas 151, 143 ou 135 — 143 não é forçado. II é falsa: 455.120 × 0,79 = R$ 359.544,80, abaixo de R$ 359.760. III é verdadeira: 29X = 174, X = 6 = 2 × 3, com 2 primo e par. Só uma correta.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: III.",
            "Correta: corresponde ao julgamento das afirmativas (III).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: III.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: III."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-032",
        "subject": "Matemática",
        "topic": "Números primos, imposto e consumo",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 32) Analise as afirmativas a seguir: I. Os números 367 e 577 podem ser classificados como primos e ímpares. Também é possível afirmar que esses números são maiores que 288 e menores que 589. II. Sobre as vendas de 447 unidades de um produto cujo preço unitário é R$ 31,25, incide um imposto de 4,2%. Assim, considerando exclusivamente as informações apresentadas, é correto afirmar que o valor total do imposto a ser pago será superior a R$ 517 e inferior a R$ 542. III. O veículo “A” percorre 815 km com 72 litros de combustível. O veículo “B” percorre uma distância 7,4% maior do que o veículo “A” com a mesma quantidade de combustível. Assim, é correto afirmar que o carro “B\" percorre uma distância por litro superior a 13,2 km e inferior a 14,7 km. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 1,
        "explanation": "I é verdadeira: 367 e 577 são primos ímpares entre 288 e 589. II é falsa: 447 × 31,25 × 4,2% = R$ 586,69, acima de R$ 542. III é falsa: 815 × 1,074 ÷ 72 ≈ 12,16 km/L, abaixo de 13,2. Só uma correta.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Correta: corresponde ao julgamento das afirmativas (I).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-033",
        "subject": "Matemática",
        "topic": "Médias e velocidade média",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 33) Analise as afirmativas a seguir: I. Os tempos necessários para limpar 4 cômodos de uma casa são, respectivamente: 22 minutos, 30 minutos, 35 minutos e 46 minutos. Considerando exclusivamente os dados apresentados, é correto afirmar que o tempo médio para realizar tais atividades é superior a 0,67 hora. II. Uma pedra foi arremessada e percorreu 1.400 metros em 15 segundos. Em seguida, ela foi novamente arremessada e percorreu 700 metros em 8 segundos. Assim, considerando apenas os dados apresentados, é correto afirmar que ela manteve uma velocidade média inferior a 113 metros por segundo. III. Um helicóptero percorreu 2.300 metros em 33 segundos. Em seguida, ele percorreu 1.420 metros em 17 segundos. Assim, considerando apenas os dados apresentados, é correto afirmar que esse helicóptero manteve uma velocidade média superior a 79,4 metros por segundo. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 1,
        "explanation": "I é falsa: média de 33,25 min ≈ 0,55 h, não superior a 0,67 h. II é verdadeira: 2.100 m ÷ 23 s ≈ 91,3 m/s, inferior a 113. III é falsa: 3.720 m ÷ 50 s = 74,4 m/s, não superior a 79,4. Só uma correta.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: II.",
            "Correta: corresponde ao julgamento das afirmativas (II).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: II.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: II."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-034",
        "subject": "Matemática",
        "topic": "Tempo, porcentagem e soma",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 34) Analise as afirmativas a seguir: I. O conserto de um carro foi realizado em 4 etapas sequenciais que duraram, respectivamente: 58 minutos, 30 minutos, 58 minutos e 15 minutos. Assim, considerando apenas os dados apresentados, é correto afirmar que o tempo total desse conserto foi superior a 2,3 horas. II. Para uma festa, foram comprados 16 refrigerantes e 84 cervejas. Com base nesses dados, é correto afirmar que é necessário que mais de 32 cervejas sejam consumidas para que o total de refrigerantes represente 25% do total de bebidas na festa. III. A instalação de um gerador de energia exige a montagem de quatro componentes. O tempo de instalação do primeiro componente é de 121 minutos; o segundo, exige 57 minutos de trabalho; o terceiro pode ser montado em 103 minutos; e o quarto, precisa de 24 minutos para ser montado. Assim, considerando os dados apresentados, é correto afirmar que o tempo total desse processo é superior a 5,77 horas e inferior a 6,11 horas. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 2,
        "explanation": "I é verdadeira: 161 min ≈ 2,68 h > 2,3 h. II é verdadeira: para 16 refrigerantes serem 25%, o total deve ser 64, restando 48 cervejas; é preciso consumir mais de 32 (36). III é falsa: 305 min ≈ 5,08 h, abaixo de 5,77 h. Duas corretas.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II.",
            "Correta: corresponde ao julgamento das afirmativas (I e II).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-035",
        "subject": "Matemática",
        "topic": "Decimais, múltiplos e fração",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 35) Analise as afirmativas a seguir: I. Os números decimais podem ser utilizados em diversas operações matemáticas. Por exemplo, é possível multiplicar 0,3 por 0,6, o que resulta em um número decimal maior que 0,11 e menor que 0,27. II. João possui 24 brinquedos. Pedro possui o dobro do número de brinquedos de João. Carlos possui o quádruplo da quantidade de brinquedos de João. Assim, considerando exclusivamente as informações apresentadas, é correto afirmar que o número total de brinquedos de João, Pedro e Carlos é superior a 171 e inferior a 198. III. Em uma sala, há 4 garotas e 5 rapazes, todos com idades entre 15 e 17 anos. Diante desses dados, é correto afirmar que a proporção de garotas em relação ao total de adolescentes presentes na sala é dada por 4/9, fração essa que corresponde, em números decimais, a 0,467. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 1,
        "explanation": "I é verdadeira: 0,3 × 0,6 = 0,18, entre 0,11 e 0,27. II é falsa: 24 + 48 + 96 = 168, não superior a 171. III é falsa: 4/9 ≈ 0,444, não 0,467. Só uma correta.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Correta: corresponde ao julgamento das afirmativas (I).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-036",
        "subject": "Matemática",
        "topic": "Tempo, desconto e área",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Difícil",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 36) Analise as afirmativas a seguir: I. Fernanda elaborou 4 relatórios em 18 minutos, cada; e mais 7 pareceres em 20 minutos, cada. Todas essas atividades foram realizadas em sequência. Assim, considerando os dados apresentados, é correto afirmar que o tempo gasto por ela para realizar essas atividades foi maior que 2,93 horas. II. Uma empresa comprou 432 unidades do item 1 ao preço de R$ 41 por item; 264 unidades do item 2 ao preço de R$ 33,9 por item; e 256 unidades do item 3 ao preço de R$ 29,7 por item. Sobre o valor total dessa compra, foi aplicado um desconto de 17%. Assim, considerando exclusivamente as informações apresentadas, é correto afirmar que o valor final das compras, após o desconto, foi superior a R$ 27.110 e inferior a R$ 27.865. III. Um terreno possui o formato de um triângulo com 44m de base e 90m de altura. Outro terreno possui o formato de um retângulo com 97m de largura e 152m de comprimento. Ambos os terrenos possuem 47% da sua área ocupada por um gramado. Assim, considerando exclusivamente as informações apresentadas, é correto afirmar que a soma da área do gramado de ambos os terrenos é superior a 8.017 m² e inferior a 8.109 m². Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 1,
        "explanation": "I é verdadeira: 4×18 + 7×20 = 212 min ≈ 3,53 h > 2,93 h. II é falsa: total de R$ 34.264,80 com 17% de desconto = R$ 28.439,78, acima de R$ 27.865. III é falsa: áreas de 1.980 m² e 14.744 m² somam 16.724 m²; 47% = 7.860,28 m², abaixo de 8.017. Só uma correta.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Correta: corresponde ao julgamento das afirmativas (I).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-037",
        "subject": "Matemática",
        "topic": "Velocidade média, porcentagem e média",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Difícil",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 37) Analise as afirmativas a seguir: I. Um caminhão percorreu 39 km em 16 horas e, em seguida, percorreu mais 80 km em 29 horas. Assim, considerando exclusivamente os dados apresentados, é correto afirmar que a sua velocidade média em todo o percurso foi superior a 2,81 km/h. II. Um restaurante vendeu 887 litros de suco a R$ 5,35 por litro, e de 2.421 litros de refrigerante a R$ 3,45 por litro. Assim, considerando exclusivamente as informações apresentadas, é correto afirmar que o faturamento com as vendas de suco representa mais de 31% e menos de 34% do total arrecadado. III. Nos três últimos dias, os preços de uma moeda estrangeira foram os seguintes: R$ 3,42, R$ 3,89 e R$ 3,13. Assim, considerando exclusivamente as informações apresentadas, é correto afirmar que o preço médio dessa moeda, no período considerado, foi superior a R$ 3,27 e inferior a R$ 3,51. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 1,
        "explanation": "I é falsa: 119 km ÷ 45 h ≈ 2,64 km/h, não superior a 2,81. II é falsa: suco = R$ 4.745,45 de um total de R$ 13.098,40 ≈ 36,2%, acima de 34%. III é verdadeira: média de R$ 3,48, entre R$ 3,27 e R$ 3,51. Só uma correta.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: III.",
            "Correta: corresponde ao julgamento das afirmativas (III).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: III.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: III."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-038",
        "subject": "Matemática",
        "topic": "Média, sistema e primos",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 38) Analise as afirmativas a seguir: I. Sobre uma mesa foram colocadas quatro peças de madeira que pesam, respectivamente: 14 quilos, 24 quilos, 29 quilos e 45 quilos. Assim, é correto afirmar que o peso médio dessas peças é igual a 28 quilos. II. Sobre uma folha de papel foram escritos 3 números naturais, distintos e não nulos representados aqui por X, Y e Z. Sabemos que o resultado da soma de X + Y é igual a 67. O valor de Y é equivalente a um número par, maior que 18 e menor que 26. O resultado da soma de Y + Z é dado por 32. O resultado da subtração de X – Z é igual a 35. O valor de Z é igual a um número par, maior que 9 e menor que 17. Assim, é correto afirmar que a soma X + Y + Z representa um valor igual a 77. III. São números primos menores de 245 e maiores que 5, entre outros, os seguintes: 191, 19 e 37. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 2,
        "explanation": "I é verdadeira: 112 ÷ 4 = 28 kg. II é falsa: Y pode ser 20, 22 ou 24, com somas 79, 77 ou 75 — 77 não é forçado. III é verdadeira: 191, 19 e 37 são primos entre 5 e 245. Duas corretas.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e III.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e III.",
            "Correta: corresponde ao julgamento das afirmativas (I e III).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e III."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-039",
        "subject": "Matemática",
        "topic": "Primos, equação e média",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 39) Analise as afirmativas a seguir: I. São exemplos de números primos, entre outros, os seguintes: 431 e 508. II. O valor gasto semanalmente com combustível para um trator é dado pela seguinte equação de 1º grau: 47X – R$ 22 = R$ 683. Assim, considerando os dados apresentados, é correto afirmar que o valor da incógnita “X” que satisfaz adequadamente a referida equação é um número ímpar, maior que 20 e menor que 26. Nesse caso, o valor de “X” representa um número que pode ser obtido pela multiplicação de dois números primos e ímpares. III. Os gastos com energia elétrica de uma empresa nos cinco últimos meses são os seguintes, respectivamente: R$ 89.742; R$ 92.344; R$ 81.277; R$ 97.112; e R$ 95.030. Assim, considerando exclusivamente as informações apresentadas, é correto afirmar que o gasto médio com energia elétrica dessa empresa, no período, é superior a R$ 91.182 e inferior a R$ 91.340. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 0,
        "explanation": "Nenhuma: I é falsa (508 é par, não primo); II é falsa (47X = 705, X = 15, que não é maior que 20); III é falsa (média = 455.505 ÷ 5 = R$ 91.101, abaixo de R$ 91.182).",
        "optionExplanations": [
            "Correta: corresponde ao julgamento das afirmativas (nenhuma).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: nenhuma.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: nenhuma.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: nenhuma."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-040",
        "subject": "Matemática",
        "topic": "Porcentagem, divisão e velocidade média",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 40) Analise as afirmativas a seguir: I. Em uma caixa foram colocados 110 garfos e 24 colheres. Assim, é correto afirmar que é necessário que mais de 41 garfos sejam retirados da caixa para que o total de colheres restante represente 25% do total de talheres da caixa. II. Em uma escola, há 132 estudantes matriculados no turno da manhã e outros 222 matriculados no turno da tarde. Se esses estudantes forem igualmente distribuídos entre 6 salas ao mesmo tempo, então cada sala teria mais de 33 e menos de 42 alunos. III. Um barco percorreu 21 km em 7 horas e, em seguida, percorreu mais 35 km em 11 horas. Assim, considerando exclusivamente os dados apresentados, é correto afirmar que a sua velocidade média em todo o percurso foi superior a 2,9 km/h. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 1,
        "explanation": "I é falsa: para 24 colheres serem 25%, o total deve ser 96 talheres; basta retirar 14 garfos, não 'mais de 41'. II é falsa: 354 ÷ 6 = 59 alunos por sala. III é verdadeira: 56 km ÷ 18 h ≈ 3,11 km/h > 2,9. Só uma correta.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: III.",
            "Correta: corresponde ao julgamento das afirmativas (III).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: III.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: III."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-041",
        "subject": "Português",
        "topic": "Interpretação: 'O mal invisível que vem de longe'",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Difícil",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 41) Texto 'O mal invisível que vem de longe' (adaptado de V. S. Carvalho): o autor recorda o medo de bombardeios na Segunda Guerra e, depois, o da dengue vinda da sujeira dos galinheiros; agora o perigo vem da boca, do contato e da secreção, com o passageiro de avião contaminando centenas e invadindo países sem passaporte — o mal evoluiu e ficou invisível, e o lugar mais seguro é a casa. Todos estão 'no mesmo barco', torcendo para o mal ir embora, com higiene e sem aglomerações; um amigo pessimista sentencia: 'quem sobreviver, conta a história'. Leia o texto 'O mal invisível que vem de longe' e, em seguida, analise as afirmativas abaixo: I. Tanto o perigo oriundo da “sujeira dos galinheiros”, como o “mosquito danado provocando um enjoo miserável, batizado pela alcunha de dengue”, foram recursos usados para fazer alusão a outras pandemias. Essa recuperação de informações é crucial para o entendimento da ideia central do texto. II. O pessimismo do amigo, referenciado num dos últimos períodos do texto, está explicitado no fragmento “quem sobreviver, conta a história”. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 2,
        "explanation": "Pelo gabarito definitivo, só II é verdadeira: o pessimismo do amigo aparece em 'quem sobreviver, conta a história'. I é falsa porque dengue e bombardeios são medos de outras épocas evocados como contraste, não 'outras pandemias' cruciais à ideia central.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: II.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: II.",
            "Correta: corresponde ao julgamento das afirmativas (II).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: II."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-042",
        "subject": "Português",
        "topic": "Interpretação: 'O mal invisível que vem de longe'",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Difícil",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 42) Texto 'O mal invisível que vem de longe' (adaptado de V. S. Carvalho): o autor recorda o medo de bombardeios na Segunda Guerra e, depois, o da dengue vinda da sujeira dos galinheiros; agora o perigo vem da boca, do contato e da secreção, com o passageiro de avião contaminando centenas e invadindo países sem passaporte — o mal evoluiu e ficou invisível, e o lugar mais seguro é a casa. Todos estão 'no mesmo barco', torcendo para o mal ir embora, com higiene e sem aglomerações; um amigo pessimista sentencia: 'quem sobreviver, conta a história'. Leia o texto 'O mal invisível que vem de longe' e, em seguida, analise as afirmativas abaixo: I. A referência a elementos como “segunda guerra”, “bomba alemã”, entre outros, sugere uma tensão entre os cenários elucidados e o que se vivia no momento da escrita do texto. Isto é, são guerras travadas, porém com agentes distintos. II. A condição para garantir uma compreensão global do texto é entender o percurso histórico traçado pelo autor, assim como as referências ao vírus causador da pandemia (COVID-19), por meio de vocábulos como “secreção”, “passageiro”, “mal” etc. Marque a alternativa CORRETA:",
        "options": [
            "As duas afirmativas são verdadeiras.",
            "A afirmativa I é verdadeira, e a II é falsa.",
            "A afirmativa II é verdadeira, e a I é falsa.",
            "As duas afirmativas são falsas."
        ],
        "answer": 1,
        "explanation": "I é verdadeira: guerra e pandemia são 'guerras' com agentes distintos. II é falsa pelo exagero: entender o percurso histórico ajuda, mas não é 'a condição' única para a compreensão global do texto.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Correta: corresponde ao julgamento das afirmativas (I).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-043",
        "subject": "Português",
        "topic": "Interpretação: 'O mal invisível que vem de longe'",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 43) Texto 'O mal invisível que vem de longe' (adaptado de V. S. Carvalho): o autor recorda o medo de bombardeios na Segunda Guerra e, depois, o da dengue vinda da sujeira dos galinheiros; agora o perigo vem da boca, do contato e da secreção, com o passageiro de avião contaminando centenas e invadindo países sem passaporte — o mal evoluiu e ficou invisível, e o lugar mais seguro é a casa. Todos estão 'no mesmo barco', torcendo para o mal ir embora, com higiene e sem aglomerações; um amigo pessimista sentencia: 'quem sobreviver, conta a história'. Leia o texto 'O mal invisível que vem de longe' e, em seguida, analise as afirmativas abaixo: I. A expressão “Ficou invisível” faz referência ao mal responsável pela contaminação. Como os vírus são seres microscópicos, a contaminação não é vista a “olho nu”, o que torna o “mal”, citado no texto, invisível. II. O texto se configura numa narrativa construída em torno da pandemia causada pelo COVID-19. Elementos que justificam essa tese são apresentados em trechos como “Agora vem da boca, do contato, da secreção, passageiro de avião, a pegar em um e contaminar centenas, e, assim, sucessivamente, invadindo países e continentes...”. III. O texto elabora uma crítica à individualidade e ao isolamento ocasionados pela pandemia relacionada ao COVID-19. Isso fica explicitado em excertos como “Estamos, suspeitos, confirmados e assustados, no mesmo barco, torcendo e rezando, para que o mal fique bem longe...”. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 2,
        "explanation": "I e II estão corretas: o 'mal invisível' é o vírus microscópico e a narrativa gira em torno da covid-19. III é falsa: o trecho citado expressa solidariedade ('no mesmo barco'), não crítica à individualidade/ao isolamento.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II.",
            "Correta: corresponde ao julgamento das afirmativas (I e II).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-044",
        "subject": "Português",
        "topic": "Interpretação: 'COVID-19 NOS EUA'",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 44) Texto 'COVID-19 NOS EUA': Isadora Williams, patinadora brasileira de 24 anos que vive em Montclair (Nova Jersey), a cerca de 20 km de Nova York — onde, até 01/04/2020, houve mais de mil mortes por coronavírus, segundo a Universidade Johns Hopkins —, dirigiu até a casa dos pais em Washington por estar mais tranquilo. O Mundial de Patinação no Gelo, em Montreal, marcado para 16/03/2020, foi cancelado cinco dias antes da abertura por causa da pandemia; ela achou o cancelamento triste, mas saudável para todos. Na rotina, inclui expediente como professora e a faculdade de Economia em Montclair; com academia e pista fechadas, faz ioga e pilates em casa. Quer praticar português: conversa com a mãe, escuta música brasileira e tem uma amiga com quem fala em português, mas fica nervosa ao responder. Nascida nos EUA, de mãe brasileira, escolheu aos nove anos defender o Brasil; a cultura brasileira sempre a encantou, ama a comida, a moda e a música, adora Marisa Monte e Tom Jobim e ama Anitta. Leia o texto 'COVID-19 NOS EUA' e, em seguida, analise as afirmativas abaixo: I. Para Isadora Williams, o cancelamento do Mundial de Patinação no Gelo foi uma medida saudável para todos e o mais importante para atletas e público, pois, de acordo com o relato da atleta, o coronavírus é muito sério, de acordo com o texto. II. Isadora Williams afirmou adorar Marisa Monte, Tom Jobim e amar Roberto Carlos, afirma o texto. Para ela, é muito importante competir pelos Estados Unidos, de acordo com o texto. III. Isadora Williams relatou ter dirigido até a casa dos seus pais em Washington porque lá estava mais tranquilo que Nova York, afirma o texto. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 2,
        "explanation": "I e III reproduzem o texto. II troca dados: ela ama Anitta (não Roberto Carlos) e considera importante competir pelo Brasil (não pelos EUA). Duas corretas.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e III.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e III.",
            "Correta: corresponde ao julgamento das afirmativas (I e III).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e III."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-045",
        "subject": "Português",
        "topic": "Interpretação: 'COVID-19 NOS EUA'",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 45) Texto 'COVID-19 NOS EUA': Isadora Williams, patinadora brasileira de 24 anos que vive em Montclair (Nova Jersey), a cerca de 20 km de Nova York — onde, até 01/04/2020, houve mais de mil mortes por coronavírus, segundo a Universidade Johns Hopkins —, dirigiu até a casa dos pais em Washington por estar mais tranquilo. O Mundial de Patinação no Gelo, em Montreal, marcado para 16/03/2020, foi cancelado cinco dias antes da abertura por causa da pandemia; ela achou o cancelamento triste, mas saudável para todos. Na rotina, inclui expediente como professora e a faculdade de Economia em Montclair; com academia e pista fechadas, faz ioga e pilates em casa. Quer praticar português: conversa com a mãe, escuta música brasileira e tem uma amiga com quem fala em português, mas fica nervosa ao responder. Nascida nos EUA, de mãe brasileira, escolheu aos nove anos defender o Brasil; a cultura brasileira sempre a encantou, ama a comida, a moda e a música, adora Marisa Monte e Tom Jobim e ama Anitta. Leia o texto 'COVID-19 NOS EUA' e, em seguida, analise as afirmativas abaixo: I. Isadora Williams declarou que a cultura chinesa sempre a encantou, assim como a comida, a moda e a música daquele país, de acordo com o texto. II. De acordo com o texto, Isadora Williams conversa com a sua mãe em Português, escuta muita música brasileira e tem uma amiga com quem fala em português. III. O texto afirma que, em Nova York (NY), foram registradas, até o dia 01/04/2020, mais de mil mortes pelo coronavírus, de acordo com estudo da Universidade Johns Hopkins. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 2,
        "explanation": "I troca 'cultura brasileira' por 'chinesa'. II (português com mãe e amiga, música brasileira) e III (mais de mil mortes em NY até 01/04/2020) reproduzem o texto. Duas corretas.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: II e III.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: II e III.",
            "Correta: corresponde ao julgamento das afirmativas (II e III).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: II e III."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-046",
        "subject": "Português",
        "topic": "Interpretação: 'COVID-19 NOS EUA'",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 46) Texto 'COVID-19 NOS EUA': Isadora Williams, patinadora brasileira de 24 anos que vive em Montclair (Nova Jersey), a cerca de 20 km de Nova York — onde, até 01/04/2020, houve mais de mil mortes por coronavírus, segundo a Universidade Johns Hopkins —, dirigiu até a casa dos pais em Washington por estar mais tranquilo. O Mundial de Patinação no Gelo, em Montreal, marcado para 16/03/2020, foi cancelado cinco dias antes da abertura por causa da pandemia; ela achou o cancelamento triste, mas saudável para todos. Na rotina, inclui expediente como professora e a faculdade de Economia em Montclair; com academia e pista fechadas, faz ioga e pilates em casa. Quer praticar português: conversa com a mãe, escuta música brasileira e tem uma amiga com quem fala em português, mas fica nervosa ao responder. Nascida nos EUA, de mãe brasileira, escolheu aos nove anos defender o Brasil; a cultura brasileira sempre a encantou, ama a comida, a moda e a música, adora Marisa Monte e Tom Jobim e ama Anitta. Leia o texto 'COVID-19 NOS EUA' e, em seguida, analise as afirmativas abaixo: I. De acordo com o texto, o Mundial de Patinação no Gelo, em Montreal, no Canadá, foi cancelado cinco dias antes da abertura por conta da pandemia do novo coronavírus (covid-19). II. Isadora Williams é uma patinadora brasileira de 24 anos que vive em Montclair, no estado de Nova Jersey, nos Estados Unidos, de acordo com as informações do texto. III. Isadora Williams relata que está bastante confiante com o aprendizado do Português, pois já domina todos os principais aspectos dessa língua, afirma o texto. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 2,
        "explanation": "I e II reproduzem o texto. III inverte: ela fica nervosa e acha difícil responder em português, sem dominar a língua. Duas corretas.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II.",
            "Correta: corresponde ao julgamento das afirmativas (I e II).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-047",
        "subject": "Português",
        "topic": "Interpretação: 'COVID-19 NOS EUA'",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 47) Texto 'COVID-19 NOS EUA': Isadora Williams, patinadora brasileira de 24 anos que vive em Montclair (Nova Jersey), a cerca de 20 km de Nova York — onde, até 01/04/2020, houve mais de mil mortes por coronavírus, segundo a Universidade Johns Hopkins —, dirigiu até a casa dos pais em Washington por estar mais tranquilo. O Mundial de Patinação no Gelo, em Montreal, marcado para 16/03/2020, foi cancelado cinco dias antes da abertura por causa da pandemia; ela achou o cancelamento triste, mas saudável para todos. Na rotina, inclui expediente como professora e a faculdade de Economia em Montclair; com academia e pista fechadas, faz ioga e pilates em casa. Quer praticar português: conversa com a mãe, escuta música brasileira e tem uma amiga com quem fala em português, mas fica nervosa ao responder. Nascida nos EUA, de mãe brasileira, escolheu aos nove anos defender o Brasil; a cultura brasileira sempre a encantou, ama a comida, a moda e a música, adora Marisa Monte e Tom Jobim e ama Anitta. Leia o texto 'COVID-19 NOS EUA' e, em seguida, analise as afirmativas abaixo: I. Na rotina de atleta profissional, Isadora Williams inclui o expediente como professora e dedicação à faculdade de Economia que cursa em Montclair, de acordo com as informações do texto. II. De acordo com o texto, Isadora Williams declarou que, por causa do coronavírus, a academia e a pista onde ela treina estão fechadas, então ela tem feito tudo em casa, como ioga e pilates. III. De acordo com o texto, Isadora Williams relatou que, quando estava no Brasil, em 2019, percebeu que todas as pessoas estavam dentro de casa, em quarentena. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 2,
        "explanation": "I e II reproduzem o texto. III troca o lugar: a quarentena observada era nos Estados Unidos, não no Brasil em 2019. Duas corretas.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II.",
            "Correta: corresponde ao julgamento das afirmativas (I e II).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I e II."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-048",
        "subject": "Português",
        "topic": "Interpretação: 'PASSAPORTE DA IMUNIDADE'",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 48) Texto 'PASSAPORTE DA IMUNIDADE': em 04/04/2020, o ministro da Economia, Paulo Guedes, afirmou negociar com parceiro da Inglaterra o 'passaporte da imunidade' e a disponibilização de 40 milhões de testes de coronavírus por mês; a proposta já fora encaminhada ao Presidente da República e aos ministros da Casa Civil e da Saúde. Com testagem em massa (por exemplo, semanal), quem estiver imune poderá deixar o isolamento: os jovens livres da doença continuarão trabalhando, enquanto os idosos ficam em casa, girando a economia. O país enfrentará duas 'ondas': a da saúde e a econômica, e o Brasil terá de superar também a segunda; quem coordena o momento de crise é o ministro da Saúde. Na videoconferência, empresários fizeram cobranças voltadas à liberação de crédito, sugerindo uso de cadastros das associações comerciais, aplicativos e 'maquininhas' de cartão para o repasse do recurso. Leia o texto 'PASSAPORTE DA IMUNIDADE' e, em seguida, analise as afirmativas abaixo: I. De acordo com o texto, ao longo da videoconferência, o ministro da Economia ouviu diversas cobranças dos empresários, a maior parte deles voltada à liberação de crédito. II. O texto afirma que, entre as sugestões feitas ao ministro da Economia, está o uso das “maquininhas” de cartão de crédito para realizar vendas presenciais no período de isolamento. III. O ministro da Economia afirmou que a crise econômica que se seguirá à pandemia de coronavírus não será superada pelo Brasil em menos de cinquenta anos, de acordo com o texto. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 1,
        "explanation": "Só I reproduz o texto. II troca a finalidade das 'maquininhas', sugeridas para o repasse do recurso, não para vendas presenciais. III inventa o prazo de cinquenta anos.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Correta: corresponde ao julgamento das afirmativas (I).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: I."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-049",
        "subject": "Português",
        "topic": "Interpretação: 'PASSAPORTE DA IMUNIDADE'",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Fácil",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 49) Texto 'PASSAPORTE DA IMUNIDADE': em 04/04/2020, o ministro da Economia, Paulo Guedes, afirmou negociar com parceiro da Inglaterra o 'passaporte da imunidade' e a disponibilização de 40 milhões de testes de coronavírus por mês; a proposta já fora encaminhada ao Presidente da República e aos ministros da Casa Civil e da Saúde. Com testagem em massa (por exemplo, semanal), quem estiver imune poderá deixar o isolamento: os jovens livres da doença continuarão trabalhando, enquanto os idosos ficam em casa, girando a economia. O país enfrentará duas 'ondas': a da saúde e a econômica, e o Brasil terá de superar também a segunda; quem coordena o momento de crise é o ministro da Saúde. Na videoconferência, empresários fizeram cobranças voltadas à liberação de crédito, sugerindo uso de cadastros das associações comerciais, aplicativos e 'maquininhas' de cartão para o repasse do recurso. Leia o texto 'PASSAPORTE DA IMUNIDADE' e, em seguida, analise as afirmativas abaixo: I. De acordo com o texto, entre as sugestões feitas por empresários ao ministro da Economia, estão o uso de cadastros das associações comerciais municipais e estaduais para que o dinheiro chegue, de fato, a quem precisa. II. Com a testagem em massa, segundo o ministro da Economia, quem comprovadamente estiver imune ao coronavírus poderá deixar o isolamento, de acordo com as informações do texto. III. Com a testagem proposta pelo ministro da Economia, os indivíduos mais jovens que estiverem livres da doença continuarão trabalhando, enquanto os idosos ficam em casa, de acordo com o texto. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 3,
        "explanation": "Todas reproduzem o texto: cadastros das associações comerciais (I), imunidade comprovada liberando do isolamento (II) e jovens trabalhando enquanto idosos ficam em casa (III).",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: todas.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: todas.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: todas.",
            "Correta: corresponde ao julgamento das afirmativas (todas)."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    },
    {
        "id": "aracoiaba2020-auxiliar-administrativo-050",
        "subject": "Português",
        "topic": "Interpretação: 'PASSAPORTE DA IMUNIDADE'",
        "banca": "Instituto ADM&TEC",
        "level": "Médio",
        "curso": "Administrativo",
        "difficulty": "Médio",
        "question": "(Prefeitura de Araçoiaba-PE 2020 — Auxiliar Administrativo, Instituto ADM&TEC, questão 50) Texto 'PASSAPORTE DA IMUNIDADE': em 04/04/2020, o ministro da Economia, Paulo Guedes, afirmou negociar com parceiro da Inglaterra o 'passaporte da imunidade' e a disponibilização de 40 milhões de testes de coronavírus por mês; a proposta já fora encaminhada ao Presidente da República e aos ministros da Casa Civil e da Saúde. Com testagem em massa (por exemplo, semanal), quem estiver imune poderá deixar o isolamento: os jovens livres da doença continuarão trabalhando, enquanto os idosos ficam em casa, girando a economia. O país enfrentará duas 'ondas': a da saúde e a econômica, e o Brasil terá de superar também a segunda; quem coordena o momento de crise é o ministro da Saúde. Na videoconferência, empresários fizeram cobranças voltadas à liberação de crédito, sugerindo uso de cadastros das associações comerciais, aplicativos e 'maquininhas' de cartão para o repasse do recurso. Leia o texto 'PASSAPORTE DA IMUNIDADE' e, em seguida, analise as afirmativas abaixo: I. De acordo com o texto, o ministro da Economia afirmou que o Brasil enfrentará duas “ondas”: a primeira seria a da saúde e a segunda, dos transportes. II. Segundo o ministro da Economia, a proposta do “passaporte da imunidade” já foi encaminhada ao presidente da República e aos ministros da Casa Civil e da Saúde, afirma o texto. III. O responsável por coordenar este primeiro momento de crise, de isolamento social, disse o ministro da Economia, é o ministro da Saúde, afirma o texto. Marque a alternativa CORRETA:",
        "options": [
            "Nenhuma afirmativa está correta.",
            "Apenas uma afirmativa está correta.",
            "Apenas duas afirmativas estão corretas.",
            "Todas as afirmativas estão corretas."
        ],
        "answer": 2,
        "explanation": "I troca a segunda 'onda', que é a econômica, não a dos transportes. II e III reproduzem o texto. Duas corretas.",
        "optionExplanations": [
            "Errada: não corresponde ao julgamento das afirmativas, que é: II e III.",
            "Errada: não corresponde ao julgamento das afirmativas, que é: II e III.",
            "Correta: corresponde ao julgamento das afirmativas (II e III).",
            "Errada: não corresponde ao julgamento das afirmativas, que é: II e III."
        ],
        "ano": 2020,
        "orgao": "Prefeitura de Araçoiaba-PE",
        "cargo": "Auxiliar Administrativo",
        "source": "Prova oficial Prefeitura de Araçoiaba-PE 2020 (Edital nº 01/2020), Instituto ADM&TEC, Auxiliar Administrativo (Médio 4), com gabarito definitivo após a análise dos recursos",
        "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/79624/adm-tec-2020-prefeitura-de-aracoiaba-pe-auxiliar-administrativo-prova.pdf",
        "license": "Prova pública oficial",
        "origin": "prova-anterior"
    }
];
  window.GameGuessAcademyBankAracoiaba2020AuxiliarAdministrativo = { questions };
  const v5 = window.GameGuessAcademyContentV5;
  if (v5 && Array.isArray(v5.questions)) v5.questions.push(...questions);
})();
