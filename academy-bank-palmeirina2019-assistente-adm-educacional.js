(() => {
  'use strict';
  // Banco Palmeirina (PE) 2019 — Prefeitura de Palmeirina-PE, Edital
  // nº 01/2019 (Instituto ADM&TEC), cargo Assistente Administrativo
  // Educacional (nível médio), prova objetiva aplicada em 15/12/2019:
  // 30 questões de múltipla escolha (A-D), 20 de Conhecimentos
  // Específicos (Informática q1-10 e Administração/Planejamento
  // q11-20, sobre o texto "O QUE SIGNIFICA O PLANEJAMENTO?") + 10 de
  // Conhecimentos Gerais (Matemática q21-25 e interpretação do texto
  // "DOENÇA DE CHAGAS" q26-30). Município novo no banco. GABARITO:
  // DEFINITIVO oficial pós-recursos do Instituto ADM&TEC (documento
  // "Gabarito definitivo após recursos das provas objetivas aplicadas
  // em 15 de dezembro de 2019", seção MÉDIO), conferido questão a
  // questão contra o caderno (v.1159/2019, v.Audit. 4D3D5266A):
  // 1A 2D 3D 4C 5A 6A 7B 8D 9B 10D 11B 12A 13C 14C 15C 16B 17C 18B
  // 19A 20C 21A 22C 23C 24C 25A 26A 27A 28C 29B 30B; nenhuma questão
  // anulada no cargo. EXCLUSÃO (1): a questão 3 ficou fora porque o
  // gabarito definitivo marca D (as duas falsas), mas a afirmativa II
  // está correta — a função DATA do Excel retorna o número de série
  // sequencial da data —, de modo que importar ensinaria regra
  // errada; a I (atalho Delete para exibir o topo da janela) é falsa.
  // Entraram 29 das 30 questões, nenhuma dependente de figura.
  // NÚCLEO COMUM (não duplicar em lotes futuros do mesmo edital): as
  // Conhecimentos Gerais q21-30 são idênticas nos três cargos de
  // nível médio (Agente de Endemias, Assistente Administrativo
  // Educacional e Técnico de Enfermagem); os demais níveis têm
  // gerais próprias (fundamental e superior). Explicações próprias
  // do Game Guess, fundamentadas no texto-base, na matemática e nos
  // conceitos de informática/administração aplicáveis.
  const questions =   [
    {
      "id": "palmeirina2019-assistente-adm-educacional-001",
      "subject": "Informática",
      "topic": "Excel — inserção de dados; sistema operacional",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 1) Leia as afirmativas a seguir: I. No Microsoft Excel, para inserir dados manualmente, o usuário deve escolher uma célula vazia, como A1, e digitar o texto ou um número. Em seguida, deve-se pressionar a tecla ENTER ou TAB para se mover para a célula seguinte. II. São inúmeras as tarefas que um computador pode efetuar, assim sendo, existe um software apropriado para cada tipo de tarefa a ser executada. O Sistema Operacional é um software que coordena e supervisiona a ação do hardware e permite que todas as partes do microcomputador possam comunicar-se. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 0,
      "explanation": "As duas são verdadeiras: no Excel, digita-se na célula selecionada e confirma-se com ENTER (move para baixo) ou TAB (move para a direita); e o sistema operacional é o software básico que gerencia o hardware e permite a comunicação entre os componentes e os demais programas.",
      "optionExplanations": [
        "Correta. A afirmativa I é verdadeira: ENTER e TAB confirmam a digitação e deslocam a seleção. A afirmativa II é verdadeira: coordenar o hardware é a função central do sistema operacional.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: ENTER e TAB confirmam a digitação e deslocam a seleção. A afirmativa II é verdadeira: coordenar o hardware é a função central do sistema operacional.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: ENTER e TAB confirmam a digitação e deslocam a seleção. A afirmativa II é verdadeira: coordenar o hardware é a função central do sistema operacional.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: ENTER e TAB confirmam a digitação e deslocam a seleção. A afirmativa II é verdadeira: coordenar o hardware é a função central do sistema operacional."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-002",
      "subject": "Informática",
      "topic": "Excel — funções DIAS e formatação condicional",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Média",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 2) Leia as afirmativas a seguir: I. No Microsoft Excel, a função DIAS retorna o número de dias entre duas datas com base em um ano de 360 dias (doze meses de 30 dias). II. Na opção FORMATAÇÃO CONDICIONAL do Microsoft Excel, o usuário pode formatar as células, exceto formatar fonte, bordas e sombreamento. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 3,
      "explanation": "As duas são falsas: a função DIAS retorna simplesmente a diferença em dias entre duas datas; quem usa o ano comercial de 360 dias é a função DIAS360. E a formatação condicional permite, sim, alterar fonte, bordas e preenchimento (sombreamento) das células conforme a regra definida.",
      "optionExplanations": [
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: o ano de 360 dias é critério da função DIAS360, não da DIAS. A afirmativa II é falsa: fonte, bordas e sombreamento podem ser formatados condicionalmente.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: o ano de 360 dias é critério da função DIAS360, não da DIAS. A afirmativa II é falsa: fonte, bordas e sombreamento podem ser formatados condicionalmente.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: o ano de 360 dias é critério da função DIAS360, não da DIAS. A afirmativa II é falsa: fonte, bordas e sombreamento podem ser formatados condicionalmente.",
        "Correta. A afirmativa I é falsa: o ano de 360 dias é critério da função DIAS360, não da DIAS. A afirmativa II é falsa: fonte, bordas e sombreamento podem ser formatados condicionalmente."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-004",
      "subject": "Informática",
      "topic": "Segurança — spam; Excel — função CORRESP",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Média",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 4) Leia as afirmativas a seguir: I. O conceito de Spam relaciona-se com os problemas acarretados pelo spam, excluindo aqueles que possam ter implicações de segurança, por isso não há métodos de prevenção. II. A função CORRESP, no Excel 2019, pode ser usada para pesquisar um item em um intervalo de células e, em seguida, retornar a posição relativa desse item no intervalo. Por exemplo, se o intervalo a1:a3 contiver os valores 5, 7 e 38, nessa ordem, então a fórmula =CORRESP(7;a1:a3;0) retornará o número 2, pois 7 é o segundo item do intervalo. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 2,
      "explanation": "A I é falsa: o spam tem implicações de segurança (phishing, códigos maliciosos) e existem métodos de prevenção, como filtros antispam e não divulgar o e-mail. A II é verdadeira: CORRESP retorna a posição relativa do valor procurado; 7 é o segundo item de a1:a3, logo retorna 2.",
      "optionExplanations": [
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: há riscos de segurança e métodos de prevenção contra spam. A afirmativa II é verdadeira: CORRESP devolve a posição relativa do item no intervalo.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: há riscos de segurança e métodos de prevenção contra spam. A afirmativa II é verdadeira: CORRESP devolve a posição relativa do item no intervalo.",
        "Correta. A afirmativa I é falsa: há riscos de segurança e métodos de prevenção contra spam. A afirmativa II é verdadeira: CORRESP devolve a posição relativa do item no intervalo.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: há riscos de segurança e métodos de prevenção contra spam. A afirmativa II é verdadeira: CORRESP devolve a posição relativa do item no intervalo."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-005",
      "subject": "Informática",
      "topic": "Excel — Análise Rápida e função ESCOLHER",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Média",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 5) Leia as afirmativas a seguir: I. O usuário que desejar criar um gráfico no Microsoft Excel poderá usar a ferramenta ANÁLISE RÁPIDA, disponível nesse software. Para isso, é necessário selecionar o intervalo de células que contém o dado que se deseja mostrar no gráfico. Em seguida, o usuário deve escolher o botão ANÁLISE RÁPIDA, no canto inferior direito da seleção, e escolher algum dos gráficos recomendados, como o gráfico de Barras Empilhadas, por exemplo. II. A função ESCOLHER, no Excel 2019, pode ser usada para selecionar um valor entre 254 valores que se baseie no número de índice. Por exemplo, se dos valores 1 até o 7 forem os números da semana, a função ESCOLHER retorna um dos dias quando um número entre 1 e 7 for usado como núm_índice. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 0,
      "explanation": "As duas são verdadeiras: a Análise Rápida (botão no canto inferior direito da seleção) sugere gráficos, inclusive barras empilhadas; e ESCOLHER(índice; valor1; valor2; ...) retorna o valor correspondente ao índice, aceitando até 254 valores.",
      "optionExplanations": [
        "Correta. A afirmativa I é verdadeira: é exatamente o fluxo da Análise Rápida para gráficos. A afirmativa II é verdadeira: ESCOLHER seleciona pelo índice entre até 254 valores.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: é exatamente o fluxo da Análise Rápida para gráficos. A afirmativa II é verdadeira: ESCOLHER seleciona pelo índice entre até 254 valores.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: é exatamente o fluxo da Análise Rápida para gráficos. A afirmativa II é verdadeira: ESCOLHER seleciona pelo índice entre até 254 valores.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: é exatamente o fluxo da Análise Rápida para gráficos. A afirmativa II é verdadeira: ESCOLHER seleciona pelo índice entre até 254 valores."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-006",
      "subject": "Informática",
      "topic": "Segurança — malware; Chrome — limpar dados de navegação",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 6) Leia as afirmativas a seguir: I. O conceito de Códigos maliciosos (Malware) aborda os diferentes tipos de códigos maliciosos, as diversas formas de infecção e as principais ações danosas e atividades maliciosas por eles executadas. Apresenta também um resumo comparativo para facilitar a classificação dos diferentes tipos. II. No Google Chrome, o usuário pode controlar o seu histórico e outros dados de navegação, como as entradas de formulários guardadas, além de eliminar todos os dados ou apenas alguns de um intervalo de tempo específico, através da ferramenta \"Limpar dados de navegação\". Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 0,
      "explanation": "As duas são verdadeiras: malware é o termo genérico para códigos maliciosos (vírus, worm, trojan etc.), classificados por infecção e ações danosas; e o Chrome permite apagar histórico, cookies e dados de formulários, de todo o período ou de um intervalo, em \"Limpar dados de navegação\".",
      "optionExplanations": [
        "Correta. A afirmativa I é verdadeira: descreve corretamente o conceito de malware. A afirmativa II é verdadeira: é a função da ferramenta Limpar dados de navegação do Chrome.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: descreve corretamente o conceito de malware. A afirmativa II é verdadeira: é a função da ferramenta Limpar dados de navegação do Chrome.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: descreve corretamente o conceito de malware. A afirmativa II é verdadeira: é a função da ferramenta Limpar dados de navegação do Chrome.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: descreve corretamente o conceito de malware. A afirmativa II é verdadeira: é a função da ferramenta Limpar dados de navegação do Chrome."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-007",
      "subject": "Informática",
      "topic": "Conceitos — caractere; assinatura digital",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 7) Leia as afirmativas a seguir: I. Caractere é uma letra, número ou símbolo digitado no teclado ou exibido na tela do monitor. Algumas teclas possuem mais de um caractere, por exemplo: a tecla \"7\" pode também representar o símbolo \"&\" em alguns modelos de teclado. II. A assinatura digital é um tipo de ferramenta desenvolvida para detectar, anular e eliminar de um computador vírus e outros tipos de códigos maliciosos. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 1,
      "explanation": "A I é verdadeira: caractere é qualquer letra, número ou símbolo, e teclas podem reunir mais de um (com Shift/AltGr). A II é falsa: quem detecta e elimina vírus é o antivírus; a assinatura digital, baseada em criptografia assimétrica, garante autenticidade, integridade e não repúdio de documentos eletrônicos.",
      "optionExplanations": [
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: uma tecla pode produzir caracteres diferentes com modificadores. A afirmativa II é falsa: assinatura digital não é antivírus; ela comprova autoria e integridade.",
        "Correta. A afirmativa I é verdadeira: uma tecla pode produzir caracteres diferentes com modificadores. A afirmativa II é falsa: assinatura digital não é antivírus; ela comprova autoria e integridade.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: uma tecla pode produzir caracteres diferentes com modificadores. A afirmativa II é falsa: assinatura digital não é antivírus; ela comprova autoria e integridade.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: uma tecla pode produzir caracteres diferentes com modificadores. A afirmativa II é falsa: assinatura digital não é antivírus; ela comprova autoria e integridade."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-008",
      "subject": "Informática",
      "topic": "Excel — função inexistente; boas práticas de segurança",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 8) Leia as afirmativas a seguir: I. No Microsoft Excel, a função =EXT.COMENT.TXT(A01) retorna o número de caracteres especificado do final de uma cadeia de texto na célula A01. II. A fim de seguir as boas práticas de segurança na internet, o usuário deve evitar manter seu computador atualizado com as versões mais recentes de software. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 3,
      "explanation": "As duas são falsas: não existe função EXT.COMENT.TXT no Excel (extrair caracteres do fim de um texto é papel de DIREITA; EXT.TEXTO extrai a partir de uma posição). E a boa prática é o oposto: manter sistema e programas atualizados corrige vulnerabilidades.",
      "optionExplanations": [
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: EXT.COMENT.TXT não é função do Excel. A afirmativa II é falsa: atualizar o software é recomendação básica de segurança.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: EXT.COMENT.TXT não é função do Excel. A afirmativa II é falsa: atualizar o software é recomendação básica de segurança.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: EXT.COMENT.TXT não é função do Excel. A afirmativa II é falsa: atualizar o software é recomendação básica de segurança.",
        "Correta. A afirmativa I é falsa: EXT.COMENT.TXT não é função do Excel. A afirmativa II é falsa: atualizar o software é recomendação básica de segurança."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-009",
      "subject": "Informática",
      "topic": "Segurança — spam/UCE; Word — negrito",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 9) Leia as afirmativas a seguir: I. Spam é o termo usado para referir-se aos e-mails não solicitados, que geralmente são enviados para um grande número de pessoas. Quando o conteúdo é exclusivamente comercial, esse tipo de mensagem é chamada de UCE (do inglês, Unsolicited Commercial E-mail). II. No Word 2019, o usuário pode pressionar Alt + letra escolhida, no teclado, para aplicar a formatação de negrito em todas as palavras que possuem a letra escolhida. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 1,
      "explanation": "A I é verdadeira: spam é e-mail não solicitado em massa e, sendo comercial, é chamado de UCE. A II é falsa: o atalho de negrito no Word é Ctrl+N (Ctrl+B na versão em inglês), aplicado ao texto selecionado — Alt+letra aciona comandos da faixa de opções.",
      "optionExplanations": [
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: UCE é o spam de conteúdo comercial. A afirmativa II é falsa: negrito é Ctrl+N, não Alt+letra.",
        "Correta. A afirmativa I é verdadeira: UCE é o spam de conteúdo comercial. A afirmativa II é falsa: negrito é Ctrl+N, não Alt+letra.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: UCE é o spam de conteúdo comercial. A afirmativa II é falsa: negrito é Ctrl+N, não Alt+letra.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: UCE é o spam de conteúdo comercial. A afirmativa II é falsa: negrito é Ctrl+N, não Alt+letra."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-010",
      "subject": "Informática",
      "topic": "Conceitos — hardware × site; Excel — comentários",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 10) Leia as afirmativas a seguir: I. Hardware é o local na Internet identificado por um nome de domínio, constituído por uma ou mais páginas de hipertexto, que podem conter textos, gráficos e informações multimídia. II. No Microsoft Excel 2016, não é possível inserir um comentário ao documento, ainda que se tenha o objetivo de adicionar uma anotação sobre o mesmo. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 3,
      "explanation": "As duas são falsas: a definição da I é de site (website), enquanto hardware é a parte física do computador. E o Excel 2016 permite, sim, inserir comentários/anotações nas células (guia Revisão).",
      "optionExplanations": [
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: local na internet com domínio é site, não hardware. A afirmativa II é falsa: o Excel permite inserir comentários nas células.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: local na internet com domínio é site, não hardware. A afirmativa II é falsa: o Excel permite inserir comentários nas células.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: local na internet com domínio é site, não hardware. A afirmativa II é falsa: o Excel permite inserir comentários nas células.",
        "Correta. A afirmativa I é falsa: local na internet com domínio é site, não hardware. A afirmativa II é falsa: o Excel permite inserir comentários nas células."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-011",
      "subject": "Administração",
      "topic": "Planejamento — ambiente e Taylor",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 11) Texto-base — O QUE SIGNIFICA O PLANEJAMENTO? O planejamento é o conjunto de processos realizados com o objetivo de definir um rumo e os meios para se alcançar o que se pretende. Para Peter Drucker, um plano é um caminho a ser percorrido. Assim, é correto afirmar que o planejamento é o momento em que são traçados os objetivos, as metas, as atividades e definidos os processos que permitirão à organização alcançar o que deseja. São questões básicas do planejamento em uma organização: O que fazer? Para que fazer? Como fazer? Com que recursos fazer? Quando fazer? Com quem fazer? A resposta a essas questões básicas é o objetivo central da função de planejamento, no contexto da Administração, enquanto atividade sistêmica-integrada e que precisa envolver todas as áreas da organização. O planejamento, portanto, enquanto função administrativa possibilita a definição prévia dos planos intermediários e finais. A função de planejamento é complexa, na medida em que afeta todas as dimensões organizacionais e requer o comprometimento de todos os integrantes para o alcance dos objetivos coletivos. É também uma função dinâmica, pois sua concepção necessita estar em sintonia com a dinamicidade dos ambientes interno e externo da entidade. As mudanças constantes que ocorrem no ambiente, sejam de natureza demográfica, cultural, política, ambiental, social ou tecnológica, vêm a afetar a realidade organizacional e, consequentemente, o planejamento enquanto processo dinâmico. Cabe ao gestor da organização estar atento ao processo dinâmico que caracteriza o ambiente e avaliar de que forma os planos elaborados necessitam ser adaptados. Caso contrário, a longevidade organizacional pode ser ameaçada. A flexibilidade, a dinamicidade e a adaptação continuada às mudanças em curso no meio, são condições básicas para a função do planejamento enquanto processo que determina os objetivos organizacionais. Enquanto pensamento aplicado à gestão das organizações de produção, o planejamento recebeu a contribuição de inúmeros autores, com destaque para as ideias de Frederick Taylor, Igor Ansoff e Alfred Chandler. Considerando o pai da Administração Científica, Taylor estudou e aplicou os tempos e movimentos do processo produtivo, em busca da eficiência operacional e do consequente incremento da rentabilidade organizacional, definindo como funções básicas da gestão o planejamento e o controle. Em sua obra, Taylor dá ênfase ao processo de aplicação de métodos e técnicas racionais para obtenção de melhores resultados no processo produtivo. Embora estejamos em plena sociedade do conhecimento e no cotidiano das organizações de produção ocorra a incorporação progressiva de novas tecnologias de produção, muitos dos princípios e fundamentados sistematizados por Taylor ainda se fazem presentes. Ao iniciar o estudo da Administração, a leitura desta obra clássica é recomendável. (Adaptado de bit.ly/2qkyW5S.) Com base no texto 'O QUE SIGNIFICA O PLANEJAMENTO?', leia as afirmativas a seguir: I. As mudanças constantes que ocorrem no ambiente, sejam de natureza demográfica, cultural, política, ambiental, social ou tecnológica, vêm a afetar a realidade organizacional e, consequentemente, o planejamento enquanto processo dinâmico, conforme pode ser entendido a partir das informações do texto. II. Para Taylor, são funções básicas da gestão o assistencialismo e o protecionismo, conforme pode ser entendido a partir das informações do autor. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 1,
      "explanation": "A I reproduz o texto: as mudanças do ambiente afetam a organização e o planejamento. A II é falsa: para Taylor, as funções básicas da gestão são o planejamento e o controle, não assistencialismo e protecionismo.",
      "optionExplanations": [
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: o texto afirma que as mudanças ambientais afetam o planejamento. A afirmativa II é falsa: Taylor define planejamento e controle como funções básicas da gestão.",
        "Correta. A afirmativa I é verdadeira: o texto afirma que as mudanças ambientais afetam o planejamento. A afirmativa II é falsa: Taylor define planejamento e controle como funções básicas da gestão.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: o texto afirma que as mudanças ambientais afetam o planejamento. A afirmativa II é falsa: Taylor define planejamento e controle como funções básicas da gestão.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: o texto afirma que as mudanças ambientais afetam o planejamento. A afirmativa II é falsa: Taylor define planejamento e controle como funções básicas da gestão."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-012",
      "subject": "Administração",
      "topic": "Planejamento — abrangência organizacional",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 12) Texto-base — O QUE SIGNIFICA O PLANEJAMENTO? O planejamento é o conjunto de processos realizados com o objetivo de definir um rumo e os meios para se alcançar o que se pretende. Para Peter Drucker, um plano é um caminho a ser percorrido. Assim, é correto afirmar que o planejamento é o momento em que são traçados os objetivos, as metas, as atividades e definidos os processos que permitirão à organização alcançar o que deseja. São questões básicas do planejamento em uma organização: O que fazer? Para que fazer? Como fazer? Com que recursos fazer? Quando fazer? Com quem fazer? A resposta a essas questões básicas é o objetivo central da função de planejamento, no contexto da Administração, enquanto atividade sistêmica-integrada e que precisa envolver todas as áreas da organização. O planejamento, portanto, enquanto função administrativa possibilita a definição prévia dos planos intermediários e finais. A função de planejamento é complexa, na medida em que afeta todas as dimensões organizacionais e requer o comprometimento de todos os integrantes para o alcance dos objetivos coletivos. É também uma função dinâmica, pois sua concepção necessita estar em sintonia com a dinamicidade dos ambientes interno e externo da entidade. As mudanças constantes que ocorrem no ambiente, sejam de natureza demográfica, cultural, política, ambiental, social ou tecnológica, vêm a afetar a realidade organizacional e, consequentemente, o planejamento enquanto processo dinâmico. Cabe ao gestor da organização estar atento ao processo dinâmico que caracteriza o ambiente e avaliar de que forma os planos elaborados necessitam ser adaptados. Caso contrário, a longevidade organizacional pode ser ameaçada. A flexibilidade, a dinamicidade e a adaptação continuada às mudanças em curso no meio, são condições básicas para a função do planejamento enquanto processo que determina os objetivos organizacionais. Enquanto pensamento aplicado à gestão das organizações de produção, o planejamento recebeu a contribuição de inúmeros autores, com destaque para as ideias de Frederick Taylor, Igor Ansoff e Alfred Chandler. Considerando o pai da Administração Científica, Taylor estudou e aplicou os tempos e movimentos do processo produtivo, em busca da eficiência operacional e do consequente incremento da rentabilidade organizacional, definindo como funções básicas da gestão o planejamento e o controle. Em sua obra, Taylor dá ênfase ao processo de aplicação de métodos e técnicas racionais para obtenção de melhores resultados no processo produtivo. Embora estejamos em plena sociedade do conhecimento e no cotidiano das organizações de produção ocorra a incorporação progressiva de novas tecnologias de produção, muitos dos princípios e fundamentados sistematizados por Taylor ainda se fazem presentes. Ao iniciar o estudo da Administração, a leitura desta obra clássica é recomendável. (Adaptado de bit.ly/2qkyW5S.) Com base no texto 'O QUE SIGNIFICA O PLANEJAMENTO?', leia as afirmativas a seguir: I. A função de planejamento, no contexto da administração, precisa envolver todas as áreas da organização, conforme pode ser entendido a partir das informações do texto. II. A função de planejamento é complexa, na medida em que afeta todas as dimensões organizacionais e requer o comprometimento de todos os integrantes para o alcance dos objetivos coletivos, de acordo com o texto. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 0,
      "explanation": "As duas reproduzem o texto: o planejamento é atividade sistêmica-integrada que envolve todas as áreas e, por afetar todas as dimensões organizacionais, exige o comprometimento de todos para os objetivos coletivos.",
      "optionExplanations": [
        "Correta. A afirmativa I é verdadeira: o planejamento envolve todas as áreas da organização. A afirmativa II é verdadeira: a complexidade e o comprometimento de todos constam do texto.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: o planejamento envolve todas as áreas da organização. A afirmativa II é verdadeira: a complexidade e o comprometimento de todos constam do texto.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: o planejamento envolve todas as áreas da organização. A afirmativa II é verdadeira: a complexidade e o comprometimento de todos constam do texto.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: o planejamento envolve todas as áreas da organização. A afirmativa II é verdadeira: a complexidade e o comprometimento de todos constam do texto."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-013",
      "subject": "Administração",
      "topic": "Planejamento — Taylor e definição de planos",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 13) Texto-base — O QUE SIGNIFICA O PLANEJAMENTO? O planejamento é o conjunto de processos realizados com o objetivo de definir um rumo e os meios para se alcançar o que se pretende. Para Peter Drucker, um plano é um caminho a ser percorrido. Assim, é correto afirmar que o planejamento é o momento em que são traçados os objetivos, as metas, as atividades e definidos os processos que permitirão à organização alcançar o que deseja. São questões básicas do planejamento em uma organização: O que fazer? Para que fazer? Como fazer? Com que recursos fazer? Quando fazer? Com quem fazer? A resposta a essas questões básicas é o objetivo central da função de planejamento, no contexto da Administração, enquanto atividade sistêmica-integrada e que precisa envolver todas as áreas da organização. O planejamento, portanto, enquanto função administrativa possibilita a definição prévia dos planos intermediários e finais. A função de planejamento é complexa, na medida em que afeta todas as dimensões organizacionais e requer o comprometimento de todos os integrantes para o alcance dos objetivos coletivos. É também uma função dinâmica, pois sua concepção necessita estar em sintonia com a dinamicidade dos ambientes interno e externo da entidade. As mudanças constantes que ocorrem no ambiente, sejam de natureza demográfica, cultural, política, ambiental, social ou tecnológica, vêm a afetar a realidade organizacional e, consequentemente, o planejamento enquanto processo dinâmico. Cabe ao gestor da organização estar atento ao processo dinâmico que caracteriza o ambiente e avaliar de que forma os planos elaborados necessitam ser adaptados. Caso contrário, a longevidade organizacional pode ser ameaçada. A flexibilidade, a dinamicidade e a adaptação continuada às mudanças em curso no meio, são condições básicas para a função do planejamento enquanto processo que determina os objetivos organizacionais. Enquanto pensamento aplicado à gestão das organizações de produção, o planejamento recebeu a contribuição de inúmeros autores, com destaque para as ideias de Frederick Taylor, Igor Ansoff e Alfred Chandler. Considerando o pai da Administração Científica, Taylor estudou e aplicou os tempos e movimentos do processo produtivo, em busca da eficiência operacional e do consequente incremento da rentabilidade organizacional, definindo como funções básicas da gestão o planejamento e o controle. Em sua obra, Taylor dá ênfase ao processo de aplicação de métodos e técnicas racionais para obtenção de melhores resultados no processo produtivo. Embora estejamos em plena sociedade do conhecimento e no cotidiano das organizações de produção ocorra a incorporação progressiva de novas tecnologias de produção, muitos dos princípios e fundamentados sistematizados por Taylor ainda se fazem presentes. Ao iniciar o estudo da Administração, a leitura desta obra clássica é recomendável. (Adaptado de bit.ly/2qkyW5S.) Com base no texto 'O QUE SIGNIFICA O PLANEJAMENTO?', leia as afirmativas a seguir: I. As teorias e princípios defendidos por Taylor já não são aplicáveis à gestão das organizações modernas, afirma o texto. II. O planejamento, enquanto função administrativa, possibilita a definição prévia dos planos intermediários e finais, conforme pode ser entendido a partir das informações do autor. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 2,
      "explanation": "A I é falsa: o texto diz que muitos princípios de Taylor ainda se fazem presentes nas organizações. A II é verdadeira: o planejamento possibilita a definição prévia dos planos intermediários e finais.",
      "optionExplanations": [
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: o texto sustenta a atualidade de princípios de Taylor. A afirmativa II é verdadeira: é a definição prévia dos planos intermediários e finais.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: o texto sustenta a atualidade de princípios de Taylor. A afirmativa II é verdadeira: é a definição prévia dos planos intermediários e finais.",
        "Correta. A afirmativa I é falsa: o texto sustenta a atualidade de princípios de Taylor. A afirmativa II é verdadeira: é a definição prévia dos planos intermediários e finais.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: o texto sustenta a atualidade de princípios de Taylor. A afirmativa II é verdadeira: é a definição prévia dos planos intermediários e finais."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-014",
      "subject": "Administração",
      "topic": "Planejamento — flexibilidade e questões básicas",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 14) Texto-base — O QUE SIGNIFICA O PLANEJAMENTO? O planejamento é o conjunto de processos realizados com o objetivo de definir um rumo e os meios para se alcançar o que se pretende. Para Peter Drucker, um plano é um caminho a ser percorrido. Assim, é correto afirmar que o planejamento é o momento em que são traçados os objetivos, as metas, as atividades e definidos os processos que permitirão à organização alcançar o que deseja. São questões básicas do planejamento em uma organização: O que fazer? Para que fazer? Como fazer? Com que recursos fazer? Quando fazer? Com quem fazer? A resposta a essas questões básicas é o objetivo central da função de planejamento, no contexto da Administração, enquanto atividade sistêmica-integrada e que precisa envolver todas as áreas da organização. O planejamento, portanto, enquanto função administrativa possibilita a definição prévia dos planos intermediários e finais. A função de planejamento é complexa, na medida em que afeta todas as dimensões organizacionais e requer o comprometimento de todos os integrantes para o alcance dos objetivos coletivos. É também uma função dinâmica, pois sua concepção necessita estar em sintonia com a dinamicidade dos ambientes interno e externo da entidade. As mudanças constantes que ocorrem no ambiente, sejam de natureza demográfica, cultural, política, ambiental, social ou tecnológica, vêm a afetar a realidade organizacional e, consequentemente, o planejamento enquanto processo dinâmico. Cabe ao gestor da organização estar atento ao processo dinâmico que caracteriza o ambiente e avaliar de que forma os planos elaborados necessitam ser adaptados. Caso contrário, a longevidade organizacional pode ser ameaçada. A flexibilidade, a dinamicidade e a adaptação continuada às mudanças em curso no meio, são condições básicas para a função do planejamento enquanto processo que determina os objetivos organizacionais. Enquanto pensamento aplicado à gestão das organizações de produção, o planejamento recebeu a contribuição de inúmeros autores, com destaque para as ideias de Frederick Taylor, Igor Ansoff e Alfred Chandler. Considerando o pai da Administração Científica, Taylor estudou e aplicou os tempos e movimentos do processo produtivo, em busca da eficiência operacional e do consequente incremento da rentabilidade organizacional, definindo como funções básicas da gestão o planejamento e o controle. Em sua obra, Taylor dá ênfase ao processo de aplicação de métodos e técnicas racionais para obtenção de melhores resultados no processo produtivo. Embora estejamos em plena sociedade do conhecimento e no cotidiano das organizações de produção ocorra a incorporação progressiva de novas tecnologias de produção, muitos dos princípios e fundamentados sistematizados por Taylor ainda se fazem presentes. Ao iniciar o estudo da Administração, a leitura desta obra clássica é recomendável. (Adaptado de bit.ly/2qkyW5S.) Com base no texto 'O QUE SIGNIFICA O PLANEJAMENTO?', leia as afirmativas a seguir: I. A flexibilidade, a dinamicidade e a adaptação continuada às mudanças em curso no meio são condições prejudiciais para a função planejamento, de acordo com o texto. II. São questões básicas do planejamento em uma organização, entre outras: quando fazer e com quem fazer, de acordo com o autor. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 2,
      "explanation": "A I é falsa: flexibilidade, dinamicidade e adaptação são condições básicas (não prejudiciais) do planejamento. A II é verdadeira: \"quando fazer?\" e \"com quem fazer?\" estão entre as seis questões básicas listadas.",
      "optionExplanations": [
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: o texto trata essas condições como básicas, não prejudiciais. A afirmativa II é verdadeira: quando e com quem fazer são questões básicas do planejamento.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: o texto trata essas condições como básicas, não prejudiciais. A afirmativa II é verdadeira: quando e com quem fazer são questões básicas do planejamento.",
        "Correta. A afirmativa I é falsa: o texto trata essas condições como básicas, não prejudiciais. A afirmativa II é verdadeira: quando e com quem fazer são questões básicas do planejamento.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: o texto trata essas condições como básicas, não prejudiciais. A afirmativa II é verdadeira: quando e com quem fazer são questões básicas do planejamento."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-015",
      "subject": "Administração",
      "topic": "Planejamento — Taylor e objetivos/metas",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 15) Texto-base — O QUE SIGNIFICA O PLANEJAMENTO? O planejamento é o conjunto de processos realizados com o objetivo de definir um rumo e os meios para se alcançar o que se pretende. Para Peter Drucker, um plano é um caminho a ser percorrido. Assim, é correto afirmar que o planejamento é o momento em que são traçados os objetivos, as metas, as atividades e definidos os processos que permitirão à organização alcançar o que deseja. São questões básicas do planejamento em uma organização: O que fazer? Para que fazer? Como fazer? Com que recursos fazer? Quando fazer? Com quem fazer? A resposta a essas questões básicas é o objetivo central da função de planejamento, no contexto da Administração, enquanto atividade sistêmica-integrada e que precisa envolver todas as áreas da organização. O planejamento, portanto, enquanto função administrativa possibilita a definição prévia dos planos intermediários e finais. A função de planejamento é complexa, na medida em que afeta todas as dimensões organizacionais e requer o comprometimento de todos os integrantes para o alcance dos objetivos coletivos. É também uma função dinâmica, pois sua concepção necessita estar em sintonia com a dinamicidade dos ambientes interno e externo da entidade. As mudanças constantes que ocorrem no ambiente, sejam de natureza demográfica, cultural, política, ambiental, social ou tecnológica, vêm a afetar a realidade organizacional e, consequentemente, o planejamento enquanto processo dinâmico. Cabe ao gestor da organização estar atento ao processo dinâmico que caracteriza o ambiente e avaliar de que forma os planos elaborados necessitam ser adaptados. Caso contrário, a longevidade organizacional pode ser ameaçada. A flexibilidade, a dinamicidade e a adaptação continuada às mudanças em curso no meio, são condições básicas para a função do planejamento enquanto processo que determina os objetivos organizacionais. Enquanto pensamento aplicado à gestão das organizações de produção, o planejamento recebeu a contribuição de inúmeros autores, com destaque para as ideias de Frederick Taylor, Igor Ansoff e Alfred Chandler. Considerando o pai da Administração Científica, Taylor estudou e aplicou os tempos e movimentos do processo produtivo, em busca da eficiência operacional e do consequente incremento da rentabilidade organizacional, definindo como funções básicas da gestão o planejamento e o controle. Em sua obra, Taylor dá ênfase ao processo de aplicação de métodos e técnicas racionais para obtenção de melhores resultados no processo produtivo. Embora estejamos em plena sociedade do conhecimento e no cotidiano das organizações de produção ocorra a incorporação progressiva de novas tecnologias de produção, muitos dos princípios e fundamentados sistematizados por Taylor ainda se fazem presentes. Ao iniciar o estudo da Administração, a leitura desta obra clássica é recomendável. (Adaptado de bit.ly/2qkyW5S.) Com base no texto 'O QUE SIGNIFICA O PLANEJAMENTO?', leia as afirmativas a seguir: I. Todos os princípios e fundamentados sistematizados por Taylor se encontram obsoletos em função das novas tecnologias disponíveis nas organizações, de acordo com o autor. II. O planejamento é o momento em que são traçados os objetivos, as metas, as atividades e definidos os processos que permitirão à organização alcançar o que deseja, conforme pode ser entendido a partir das informações do texto. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 2,
      "explanation": "A I é falsa: mesmo com novas tecnologias, muitos princípios de Taylor permanecem presentes. A II reproduz o texto: no planejamento traçam-se objetivos, metas e atividades e definem-se os processos.",
      "optionExplanations": [
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: o texto nega a obsolescência total de Taylor. A afirmativa II é verdadeira: objetivos, metas, atividades e processos são traçados no planejamento.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: o texto nega a obsolescência total de Taylor. A afirmativa II é verdadeira: objetivos, metas, atividades e processos são traçados no planejamento.",
        "Correta. A afirmativa I é falsa: o texto nega a obsolescência total de Taylor. A afirmativa II é verdadeira: objetivos, metas, atividades e processos são traçados no planejamento.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: o texto nega a obsolescência total de Taylor. A afirmativa II é verdadeira: objetivos, metas, atividades e processos são traçados no planejamento."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-016",
      "subject": "Administração",
      "topic": "Planejamento — gestor e controle",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 16) Texto-base — O QUE SIGNIFICA O PLANEJAMENTO? O planejamento é o conjunto de processos realizados com o objetivo de definir um rumo e os meios para se alcançar o que se pretende. Para Peter Drucker, um plano é um caminho a ser percorrido. Assim, é correto afirmar que o planejamento é o momento em que são traçados os objetivos, as metas, as atividades e definidos os processos que permitirão à organização alcançar o que deseja. São questões básicas do planejamento em uma organização: O que fazer? Para que fazer? Como fazer? Com que recursos fazer? Quando fazer? Com quem fazer? A resposta a essas questões básicas é o objetivo central da função de planejamento, no contexto da Administração, enquanto atividade sistêmica-integrada e que precisa envolver todas as áreas da organização. O planejamento, portanto, enquanto função administrativa possibilita a definição prévia dos planos intermediários e finais. A função de planejamento é complexa, na medida em que afeta todas as dimensões organizacionais e requer o comprometimento de todos os integrantes para o alcance dos objetivos coletivos. É também uma função dinâmica, pois sua concepção necessita estar em sintonia com a dinamicidade dos ambientes interno e externo da entidade. As mudanças constantes que ocorrem no ambiente, sejam de natureza demográfica, cultural, política, ambiental, social ou tecnológica, vêm a afetar a realidade organizacional e, consequentemente, o planejamento enquanto processo dinâmico. Cabe ao gestor da organização estar atento ao processo dinâmico que caracteriza o ambiente e avaliar de que forma os planos elaborados necessitam ser adaptados. Caso contrário, a longevidade organizacional pode ser ameaçada. A flexibilidade, a dinamicidade e a adaptação continuada às mudanças em curso no meio, são condições básicas para a função do planejamento enquanto processo que determina os objetivos organizacionais. Enquanto pensamento aplicado à gestão das organizações de produção, o planejamento recebeu a contribuição de inúmeros autores, com destaque para as ideias de Frederick Taylor, Igor Ansoff e Alfred Chandler. Considerando o pai da Administração Científica, Taylor estudou e aplicou os tempos e movimentos do processo produtivo, em busca da eficiência operacional e do consequente incremento da rentabilidade organizacional, definindo como funções básicas da gestão o planejamento e o controle. Em sua obra, Taylor dá ênfase ao processo de aplicação de métodos e técnicas racionais para obtenção de melhores resultados no processo produtivo. Embora estejamos em plena sociedade do conhecimento e no cotidiano das organizações de produção ocorra a incorporação progressiva de novas tecnologias de produção, muitos dos princípios e fundamentados sistematizados por Taylor ainda se fazem presentes. Ao iniciar o estudo da Administração, a leitura desta obra clássica é recomendável. (Adaptado de bit.ly/2qkyW5S.) Com base no texto 'O QUE SIGNIFICA O PLANEJAMENTO?', leia as afirmativas a seguir: I. Cabe ao gestor da organização estar atento ao processo dinâmico que caracteriza o ambiente e avaliar de que forma os planos elaborados necessitam ser adaptados, afirma o texto. Caso contrário, a longevidade organizacional pode ser ameaçada. II. De acordo com o texto, o processo de planejamento compreende as atividades relacionadas ao levantamento de dados sobre o que foi efetivamente executado, à comparação desses dados com o que foi realizado no período e à tomada de ações preventivas, corretivas e reparos de defeitos. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 1,
      "explanation": "A I reproduz o texto, inclusive o risco à longevidade organizacional. A II descreve a função controle (comparar executado × planejado e corrigir), não o planejamento, que define rumo, objetivos e meios antes da execução.",
      "optionExplanations": [
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: o gestor deve adaptar os planos ao ambiente dinâmico. A afirmativa II é falsa: levantamento e comparação do executado caracterizam o controle.",
        "Correta. A afirmativa I é verdadeira: o gestor deve adaptar os planos ao ambiente dinâmico. A afirmativa II é falsa: levantamento e comparação do executado caracterizam o controle.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: o gestor deve adaptar os planos ao ambiente dinâmico. A afirmativa II é falsa: levantamento e comparação do executado caracterizam o controle.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: o gestor deve adaptar os planos ao ambiente dinâmico. A afirmativa II é falsa: levantamento e comparação do executado caracterizam o controle."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-017",
      "subject": "Administração",
      "topic": "Planejamento — métodos racionais e questões básicas",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 17) Texto-base — O QUE SIGNIFICA O PLANEJAMENTO? O planejamento é o conjunto de processos realizados com o objetivo de definir um rumo e os meios para se alcançar o que se pretende. Para Peter Drucker, um plano é um caminho a ser percorrido. Assim, é correto afirmar que o planejamento é o momento em que são traçados os objetivos, as metas, as atividades e definidos os processos que permitirão à organização alcançar o que deseja. São questões básicas do planejamento em uma organização: O que fazer? Para que fazer? Como fazer? Com que recursos fazer? Quando fazer? Com quem fazer? A resposta a essas questões básicas é o objetivo central da função de planejamento, no contexto da Administração, enquanto atividade sistêmica-integrada e que precisa envolver todas as áreas da organização. O planejamento, portanto, enquanto função administrativa possibilita a definição prévia dos planos intermediários e finais. A função de planejamento é complexa, na medida em que afeta todas as dimensões organizacionais e requer o comprometimento de todos os integrantes para o alcance dos objetivos coletivos. É também uma função dinâmica, pois sua concepção necessita estar em sintonia com a dinamicidade dos ambientes interno e externo da entidade. As mudanças constantes que ocorrem no ambiente, sejam de natureza demográfica, cultural, política, ambiental, social ou tecnológica, vêm a afetar a realidade organizacional e, consequentemente, o planejamento enquanto processo dinâmico. Cabe ao gestor da organização estar atento ao processo dinâmico que caracteriza o ambiente e avaliar de que forma os planos elaborados necessitam ser adaptados. Caso contrário, a longevidade organizacional pode ser ameaçada. A flexibilidade, a dinamicidade e a adaptação continuada às mudanças em curso no meio, são condições básicas para a função do planejamento enquanto processo que determina os objetivos organizacionais. Enquanto pensamento aplicado à gestão das organizações de produção, o planejamento recebeu a contribuição de inúmeros autores, com destaque para as ideias de Frederick Taylor, Igor Ansoff e Alfred Chandler. Considerando o pai da Administração Científica, Taylor estudou e aplicou os tempos e movimentos do processo produtivo, em busca da eficiência operacional e do consequente incremento da rentabilidade organizacional, definindo como funções básicas da gestão o planejamento e o controle. Em sua obra, Taylor dá ênfase ao processo de aplicação de métodos e técnicas racionais para obtenção de melhores resultados no processo produtivo. Embora estejamos em plena sociedade do conhecimento e no cotidiano das organizações de produção ocorra a incorporação progressiva de novas tecnologias de produção, muitos dos princípios e fundamentados sistematizados por Taylor ainda se fazem presentes. Ao iniciar o estudo da Administração, a leitura desta obra clássica é recomendável. (Adaptado de bit.ly/2qkyW5S.) Com base no texto 'O QUE SIGNIFICA O PLANEJAMENTO?', leia as afirmativas a seguir: I. Em sua obra, Taylor combateu o uso de métodos e técnicas racionais para a obtenção de melhores resultados no processo produtivo, de acordo com o texto. II. São questões básicas do planejamento em uma organização, entre outras: como fazer e com que recursos fazer, afirma o autor. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 2,
      "explanation": "A I é falsa: Taylor deu ênfase justamente aos métodos e técnicas racionais para melhores resultados. A II é verdadeira: \"como fazer?\" e \"com que recursos fazer?\" são questões básicas do planejamento.",
      "optionExplanations": [
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: Taylor defendia métodos racionais, não os combatia. A afirmativa II é verdadeira: como e com que recursos fazer constam da lista do texto.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: Taylor defendia métodos racionais, não os combatia. A afirmativa II é verdadeira: como e com que recursos fazer constam da lista do texto.",
        "Correta. A afirmativa I é falsa: Taylor defendia métodos racionais, não os combatia. A afirmativa II é verdadeira: como e com que recursos fazer constam da lista do texto.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: Taylor defendia métodos racionais, não os combatia. A afirmativa II é verdadeira: como e com que recursos fazer constam da lista do texto."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-018",
      "subject": "Administração",
      "topic": "Planejamento — Drucker, Taylor, Ansoff e Chandler",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 18) Texto-base — O QUE SIGNIFICA O PLANEJAMENTO? O planejamento é o conjunto de processos realizados com o objetivo de definir um rumo e os meios para se alcançar o que se pretende. Para Peter Drucker, um plano é um caminho a ser percorrido. Assim, é correto afirmar que o planejamento é o momento em que são traçados os objetivos, as metas, as atividades e definidos os processos que permitirão à organização alcançar o que deseja. São questões básicas do planejamento em uma organização: O que fazer? Para que fazer? Como fazer? Com que recursos fazer? Quando fazer? Com quem fazer? A resposta a essas questões básicas é o objetivo central da função de planejamento, no contexto da Administração, enquanto atividade sistêmica-integrada e que precisa envolver todas as áreas da organização. O planejamento, portanto, enquanto função administrativa possibilita a definição prévia dos planos intermediários e finais. A função de planejamento é complexa, na medida em que afeta todas as dimensões organizacionais e requer o comprometimento de todos os integrantes para o alcance dos objetivos coletivos. É também uma função dinâmica, pois sua concepção necessita estar em sintonia com a dinamicidade dos ambientes interno e externo da entidade. As mudanças constantes que ocorrem no ambiente, sejam de natureza demográfica, cultural, política, ambiental, social ou tecnológica, vêm a afetar a realidade organizacional e, consequentemente, o planejamento enquanto processo dinâmico. Cabe ao gestor da organização estar atento ao processo dinâmico que caracteriza o ambiente e avaliar de que forma os planos elaborados necessitam ser adaptados. Caso contrário, a longevidade organizacional pode ser ameaçada. A flexibilidade, a dinamicidade e a adaptação continuada às mudanças em curso no meio, são condições básicas para a função do planejamento enquanto processo que determina os objetivos organizacionais. Enquanto pensamento aplicado à gestão das organizações de produção, o planejamento recebeu a contribuição de inúmeros autores, com destaque para as ideias de Frederick Taylor, Igor Ansoff e Alfred Chandler. Considerando o pai da Administração Científica, Taylor estudou e aplicou os tempos e movimentos do processo produtivo, em busca da eficiência operacional e do consequente incremento da rentabilidade organizacional, definindo como funções básicas da gestão o planejamento e o controle. Em sua obra, Taylor dá ênfase ao processo de aplicação de métodos e técnicas racionais para obtenção de melhores resultados no processo produtivo. Embora estejamos em plena sociedade do conhecimento e no cotidiano das organizações de produção ocorra a incorporação progressiva de novas tecnologias de produção, muitos dos princípios e fundamentados sistematizados por Taylor ainda se fazem presentes. Ao iniciar o estudo da Administração, a leitura desta obra clássica é recomendável. (Adaptado de bit.ly/2qkyW5S.) Com base no texto 'O QUE SIGNIFICA O PLANEJAMENTO?', leia as afirmativas a seguir: I. Para Peter Drucker, um plano é um caminho a ser percorrido, afirma o autor do texto em questão. II. Frederick Taylor, Igor Ansoff e Alfred Chandler são autores renomados que procuraram combater o desenvolvimento das práticas de planejamento nas organizações, de acordo com o autor. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 1,
      "explanation": "A I reproduz o texto: para Drucker, plano é caminho a ser percorrido. A II é falsa: Taylor, Ansoff e Chandler são citados como autores que contribuíram para o planejamento, não que o combateram.",
      "optionExplanations": [
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: é a frase atribuída a Drucker no texto. A afirmativa II é falsa: os três autores contribuíram para o planejamento.",
        "Correta. A afirmativa I é verdadeira: é a frase atribuída a Drucker no texto. A afirmativa II é falsa: os três autores contribuíram para o planejamento.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: é a frase atribuída a Drucker no texto. A afirmativa II é falsa: os três autores contribuíram para o planejamento.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: é a frase atribuída a Drucker no texto. A afirmativa II é falsa: os três autores contribuíram para o planejamento."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-019",
      "subject": "Administração",
      "topic": "Planejamento — questões básicas e dinamicidade",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 19) Texto-base — O QUE SIGNIFICA O PLANEJAMENTO? O planejamento é o conjunto de processos realizados com o objetivo de definir um rumo e os meios para se alcançar o que se pretende. Para Peter Drucker, um plano é um caminho a ser percorrido. Assim, é correto afirmar que o planejamento é o momento em que são traçados os objetivos, as metas, as atividades e definidos os processos que permitirão à organização alcançar o que deseja. São questões básicas do planejamento em uma organização: O que fazer? Para que fazer? Como fazer? Com que recursos fazer? Quando fazer? Com quem fazer? A resposta a essas questões básicas é o objetivo central da função de planejamento, no contexto da Administração, enquanto atividade sistêmica-integrada e que precisa envolver todas as áreas da organização. O planejamento, portanto, enquanto função administrativa possibilita a definição prévia dos planos intermediários e finais. A função de planejamento é complexa, na medida em que afeta todas as dimensões organizacionais e requer o comprometimento de todos os integrantes para o alcance dos objetivos coletivos. É também uma função dinâmica, pois sua concepção necessita estar em sintonia com a dinamicidade dos ambientes interno e externo da entidade. As mudanças constantes que ocorrem no ambiente, sejam de natureza demográfica, cultural, política, ambiental, social ou tecnológica, vêm a afetar a realidade organizacional e, consequentemente, o planejamento enquanto processo dinâmico. Cabe ao gestor da organização estar atento ao processo dinâmico que caracteriza o ambiente e avaliar de que forma os planos elaborados necessitam ser adaptados. Caso contrário, a longevidade organizacional pode ser ameaçada. A flexibilidade, a dinamicidade e a adaptação continuada às mudanças em curso no meio, são condições básicas para a função do planejamento enquanto processo que determina os objetivos organizacionais. Enquanto pensamento aplicado à gestão das organizações de produção, o planejamento recebeu a contribuição de inúmeros autores, com destaque para as ideias de Frederick Taylor, Igor Ansoff e Alfred Chandler. Considerando o pai da Administração Científica, Taylor estudou e aplicou os tempos e movimentos do processo produtivo, em busca da eficiência operacional e do consequente incremento da rentabilidade organizacional, definindo como funções básicas da gestão o planejamento e o controle. Em sua obra, Taylor dá ênfase ao processo de aplicação de métodos e técnicas racionais para obtenção de melhores resultados no processo produtivo. Embora estejamos em plena sociedade do conhecimento e no cotidiano das organizações de produção ocorra a incorporação progressiva de novas tecnologias de produção, muitos dos princípios e fundamentados sistematizados por Taylor ainda se fazem presentes. Ao iniciar o estudo da Administração, a leitura desta obra clássica é recomendável. (Adaptado de bit.ly/2qkyW5S.) Com base no texto 'O QUE SIGNIFICA O PLANEJAMENTO?', leia as afirmativas a seguir: I. São questões básicas do planejamento em uma organização, entre outras: o que fazer e para que fazer, afirma o autor. II. A função de planejamento é dinâmica, pois sua concepção necessita estar em sintonia com a dinamicidade dos ambientes interno e externo da entidade, de acordo com o autor. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 0,
      "explanation": "As duas reproduzem o texto: \"o que fazer?\" e \"para que fazer?\" abrem a lista de questões básicas, e o planejamento é função dinâmica, em sintonia com os ambientes interno e externo.",
      "optionExplanations": [
        "Correta. A afirmativa I é verdadeira: o que e para que fazer são questões básicas. A afirmativa II é verdadeira: o planejamento é dinâmico e acompanha os ambientes interno e externo.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: o que e para que fazer são questões básicas. A afirmativa II é verdadeira: o planejamento é dinâmico e acompanha os ambientes interno e externo.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: o que e para que fazer são questões básicas. A afirmativa II é verdadeira: o planejamento é dinâmico e acompanha os ambientes interno e externo.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: o que e para que fazer são questões básicas. A afirmativa II é verdadeira: o planejamento é dinâmico e acompanha os ambientes interno e externo."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-020",
      "subject": "Administração",
      "topic": "Planejamento — tempos e movimentos; definição",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 20) Texto-base — O QUE SIGNIFICA O PLANEJAMENTO? O planejamento é o conjunto de processos realizados com o objetivo de definir um rumo e os meios para se alcançar o que se pretende. Para Peter Drucker, um plano é um caminho a ser percorrido. Assim, é correto afirmar que o planejamento é o momento em que são traçados os objetivos, as metas, as atividades e definidos os processos que permitirão à organização alcançar o que deseja. São questões básicas do planejamento em uma organização: O que fazer? Para que fazer? Como fazer? Com que recursos fazer? Quando fazer? Com quem fazer? A resposta a essas questões básicas é o objetivo central da função de planejamento, no contexto da Administração, enquanto atividade sistêmica-integrada e que precisa envolver todas as áreas da organização. O planejamento, portanto, enquanto função administrativa possibilita a definição prévia dos planos intermediários e finais. A função de planejamento é complexa, na medida em que afeta todas as dimensões organizacionais e requer o comprometimento de todos os integrantes para o alcance dos objetivos coletivos. É também uma função dinâmica, pois sua concepção necessita estar em sintonia com a dinamicidade dos ambientes interno e externo da entidade. As mudanças constantes que ocorrem no ambiente, sejam de natureza demográfica, cultural, política, ambiental, social ou tecnológica, vêm a afetar a realidade organizacional e, consequentemente, o planejamento enquanto processo dinâmico. Cabe ao gestor da organização estar atento ao processo dinâmico que caracteriza o ambiente e avaliar de que forma os planos elaborados necessitam ser adaptados. Caso contrário, a longevidade organizacional pode ser ameaçada. A flexibilidade, a dinamicidade e a adaptação continuada às mudanças em curso no meio, são condições básicas para a função do planejamento enquanto processo que determina os objetivos organizacionais. Enquanto pensamento aplicado à gestão das organizações de produção, o planejamento recebeu a contribuição de inúmeros autores, com destaque para as ideias de Frederick Taylor, Igor Ansoff e Alfred Chandler. Considerando o pai da Administração Científica, Taylor estudou e aplicou os tempos e movimentos do processo produtivo, em busca da eficiência operacional e do consequente incremento da rentabilidade organizacional, definindo como funções básicas da gestão o planejamento e o controle. Em sua obra, Taylor dá ênfase ao processo de aplicação de métodos e técnicas racionais para obtenção de melhores resultados no processo produtivo. Embora estejamos em plena sociedade do conhecimento e no cotidiano das organizações de produção ocorra a incorporação progressiva de novas tecnologias de produção, muitos dos princípios e fundamentados sistematizados por Taylor ainda se fazem presentes. Ao iniciar o estudo da Administração, a leitura desta obra clássica é recomendável. (Adaptado de bit.ly/2qkyW5S.) Com base no texto 'O QUE SIGNIFICA O PLANEJAMENTO?', leia as afirmativas a seguir: I. Taylor estudou e aplicou os conhecimentos sobre tempos e movimentos do processo produtivo a fim de reduzir a eficiência operacional e a rentabilidade organizacional, conforme pode ser entendido a partir das informações do texto. II. O planejamento é o conjunto de processos realizados com o objetivo de definir um rumo e os meios para se alcançar o que se pretende, de acordo com o texto. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 2,
      "explanation": "A I é falsa: Taylor estudou tempos e movimentos em busca de eficiência operacional e maior rentabilidade, não de reduzi-las. A II reproduz a definição inicial do texto.",
      "optionExplanations": [
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: o objetivo era aumentar eficiência e rentabilidade. A afirmativa II é verdadeira: é a definição de planejamento do texto.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: o objetivo era aumentar eficiência e rentabilidade. A afirmativa II é verdadeira: é a definição de planejamento do texto.",
        "Correta. A afirmativa I é falsa: o objetivo era aumentar eficiência e rentabilidade. A afirmativa II é verdadeira: é a definição de planejamento do texto.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: o objetivo era aumentar eficiência e rentabilidade. A afirmativa II é verdadeira: é a definição de planejamento do texto."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-021",
      "subject": "Matemática",
      "topic": "Áreas e juros simples",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Média",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 21) Leia as afirmativas a seguir: I. Um triângulo que possui base igual a 30 cm e altura igual a 39 cm terá uma área igual a 643 cm². II. Um capital foi aplicado a juros simples de 6% ao mês, durante 5 meses. Em seguida, o montante acumulado foi novamente aplicado, mas dessa vez a juros simples de 4% ao mês, pelo mesmo período de 5 meses. No final dos 10 meses, o novo montante foi de R$ 234,00. Assim, considerando exclusivamente as informações apresentadas, pode-se afirmar que o valor do capital aplicado inicialmente foi de R$ 98,00. III. Se um terreno em forma de quadrado possui lado igual a 18 dam, então sua área será igual a 231 dam². Marque a alternativa CORRETA:",
      "options": [
        "Nenhuma afirmativa está correta.",
        "Apenas uma afirmativa está correta.",
        "Apenas duas afirmativas estão corretas.",
        "Todas as afirmativas estão corretas."
      ],
      "answer": 0,
      "explanation": "Nenhuma está correta: I) área do triângulo = 30×39/2 = 585 cm², não 643. II) o capital é multiplicado por 1,30 (6%×5) e depois por 1,20 (4%×5): 1,56×C = 234, logo C = R$ 150,00, não R$ 98,00. III) área do quadrado = 18² = 324 dam², não 231.",
      "optionExplanations": [
        "Correta. I = 585 cm²; II) capital de R$ 150,00; III = 324 dam² — nenhuma afirmativa correta.",
        "Incorreta: a contagem de afirmativas corretas não é essa. I = 585 cm²; II) capital de R$ 150,00; III = 324 dam² — nenhuma afirmativa correta.",
        "Incorreta: a contagem de afirmativas corretas não é essa. I = 585 cm²; II) capital de R$ 150,00; III = 324 dam² — nenhuma afirmativa correta.",
        "Incorreta: a contagem de afirmativas corretas não é essa. I = 585 cm²; II) capital de R$ 150,00; III = 324 dam² — nenhuma afirmativa correta."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-022",
      "subject": "Matemática",
      "topic": "Juros compostos e áreas",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Média",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 22) Leia as afirmativas a seguir: I. Um capital de R$ 1.200 aplicado ao longo de 12 meses, a uma taxa de juros compostos de 1% ao mês, resultará em um montante superior a R$ 1.218. II. Uma praça possui largura igual a 10 m e comprimento igual a 74 m. Assim, é correto afirmar que essa praça possui uma área igual a 886 m². III. Um retângulo possui uma largura igual a 25 m e um comprimento igual a 76 m. Assim, é correto afirmar que a área desse retângulo é igual a 1.900 m². Marque a alternativa CORRETA:",
      "options": [
        "Nenhuma afirmativa está correta.",
        "Apenas uma afirmativa está correta.",
        "Apenas duas afirmativas estão corretas.",
        "Todas as afirmativas estão corretas."
      ],
      "answer": 2,
      "explanation": "Duas estão corretas: I) 1.200×1,01¹² ≈ R$ 1.352,19, superior a R$ 1.218 — correta. II) 10×74 = 740 m², não 886 — incorreta. III) 25×76 = 1.900 m² — correta.",
      "optionExplanations": [
        "Incorreta: a contagem de afirmativas corretas não é essa. I e III corretas; II vale 740 m², não 886 m².",
        "Incorreta: a contagem de afirmativas corretas não é essa. I e III corretas; II vale 740 m², não 886 m².",
        "Correta. I e III corretas; II vale 740 m², não 886 m².",
        "Incorreta: a contagem de afirmativas corretas não é essa. I e III corretas; II vale 740 m², não 886 m²."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-023",
      "subject": "Matemática",
      "topic": "Áreas, juros compostos e acréscimo percentual",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Média",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 23) Leia as afirmativas a seguir: I. Um triângulo possui base igual a 45 cm e altura igual a 60 cm. Assim, é correto afirmar que a sua área será superior a 1.280 cm². II. Um capital de R$ 13.500, investido por um período de 7 meses, a uma taxa de juros compostos de 1,7% ao mês, resultará em um montante superior a R$ 14.497. III. Uma dívida de R$ 1.280 está atrasada há 1 mês. No momento em que essa dívida foi quitada, foram cobrados juros de 0,72%. Assim, considerando exclusivamente as informações apresentadas, é correto afirmar que o valor efetivamente pago para quitar a dívida foi superior a R$ 1.853. Marque a alternativa CORRETA:",
      "options": [
        "Nenhuma afirmativa está correta.",
        "Apenas uma afirmativa está correta.",
        "Apenas duas afirmativas estão corretas.",
        "Todas as afirmativas estão corretas."
      ],
      "answer": 2,
      "explanation": "Duas estão corretas: I) 45×60/2 = 1.350 cm² > 1.280 — correta. II) 13.500×1,017⁷ ≈ R$ 15.191 > R$ 14.497 — correta. III) 1.280×1,0072 ≈ R$ 1.289,22, bem abaixo de R$ 1.853 — incorreta.",
      "optionExplanations": [
        "Incorreta: a contagem de afirmativas corretas não é essa. I = 1.350 cm² e II ≈ R$ 15.191 corretas; III ≈ R$ 1.289,22, incorreta.",
        "Incorreta: a contagem de afirmativas corretas não é essa. I = 1.350 cm² e II ≈ R$ 15.191 corretas; III ≈ R$ 1.289,22, incorreta.",
        "Correta. I = 1.350 cm² e II ≈ R$ 15.191 corretas; III ≈ R$ 1.289,22, incorreta.",
        "Incorreta: a contagem de afirmativas corretas não é essa. I = 1.350 cm² e II ≈ R$ 15.191 corretas; III ≈ R$ 1.289,22, incorreta."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-024",
      "subject": "Matemática",
      "topic": "Juros compostos e divisão",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Média",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 24) Leia as afirmativas a seguir: I. Um capital de R$ 100 aplicados a juros compostos de 2% ao mês, ao longo de 11 meses, renderá menos de R$ 38 de juros ao final do período. II. A área total de um terreno é igual a 1.067 m². Se esse terreno foi dividido em 11 partes iguais, então cada parte possui 89 m². III. Um capital de R$ 7.930, aplicado a uma taxa de juros compostos de 2,3% ao mês, durante 11 meses, resultará em um montante de valor superior a R$ 8.483 e inferior a R$ 10.755. Marque a alternativa CORRETA:",
      "options": [
        "Nenhuma afirmativa está correta.",
        "Apenas uma afirmativa está correta.",
        "Apenas duas afirmativas estão corretas.",
        "Todas as afirmativas estão corretas."
      ],
      "answer": 2,
      "explanation": "Duas estão corretas: I) juros = 100×(1,02¹¹−1) ≈ R$ 24,34 < R$ 38 — correta. II) 1.067/11 = 97 m², não 89 — incorreta. III) 7.930×1,023¹¹ ≈ R$ 10.184, entre R$ 8.483 e R$ 10.755 — correta.",
      "optionExplanations": [
        "Incorreta: a contagem de afirmativas corretas não é essa. I ≈ R$ 24,34 de juros e III ≈ R$ 10.184 corretas; II vale 97 m² por parte.",
        "Incorreta: a contagem de afirmativas corretas não é essa. I ≈ R$ 24,34 de juros e III ≈ R$ 10.184 corretas; II vale 97 m² por parte.",
        "Correta. I ≈ R$ 24,34 de juros e III ≈ R$ 10.184 corretas; II vale 97 m² por parte.",
        "Incorreta: a contagem de afirmativas corretas não é essa. I ≈ R$ 24,34 de juros e III ≈ R$ 10.184 corretas; II vale 97 m² por parte."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-025",
      "subject": "Matemática",
      "topic": "Áreas de triângulos e rendimento percentual",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Média",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 25) Leia as afirmativas a seguir: I. Um triângulo que possui base igual a 65 cm e altura igual a 84 cm terá uma área inferior a 2.557 cm². II. Se um triângulo possui base igual a 18 cm e altura igual a 21 cm, então sua área será inferior a 147 cm². III. Um capital de R$ 11.000 foi investido durante 6 meses em uma aplicação financeira que rendeu 5% no período. Assim, considerando exclusivamente as informações apresentadas, é correto afirmar que o montante acumulando é superior a R$ 11.720. Marque a alternativa CORRETA:",
      "options": [
        "Nenhuma afirmativa está correta.",
        "Apenas uma afirmativa está correta.",
        "Apenas duas afirmativas estão corretas.",
        "Todas as afirmativas estão corretas."
      ],
      "answer": 0,
      "explanation": "Nenhuma está correta: I) 65×84/2 = 2.730 cm², superior (não inferior) a 2.557. II) 18×21/2 = 189 cm², superior a 147. III) 11.000×1,05 = R$ 11.550, inferior a R$ 11.720.",
      "optionExplanations": [
        "Correta. I = 2.730 cm², II = 189 cm² e III = R$ 11.550 — nenhuma afirmativa correta.",
        "Incorreta: a contagem de afirmativas corretas não é essa. I = 2.730 cm², II = 189 cm² e III = R$ 11.550 — nenhuma afirmativa correta.",
        "Incorreta: a contagem de afirmativas corretas não é essa. I = 2.730 cm², II = 189 cm² e III = R$ 11.550 — nenhuma afirmativa correta.",
        "Incorreta: a contagem de afirmativas corretas não é essa. I = 2.730 cm², II = 189 cm² e III = R$ 11.550 — nenhuma afirmativa correta."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-026",
      "subject": "Língua Portuguesa",
      "topic": "Interpretação de texto — Doença de Chagas",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 26) Texto-base — DOENÇA DE CHAGAS (Agência Brasil, 25/11/2019, por Gilberto Costa). A Central Internacional para a Compra de Medicamentos contra a AIDS, Malária e Tuberculose (Unitaid, sigla em inglês) publicou nesta segunda-feira (25) edital para a contratação de pesquisas visando a eliminação da infecção congênita da doença de Chagas e o desenvolvimento de estratégias e de ferramentas para aperfeiçoar prevenção, diagnóstico e tratamento. A pedido do Ministério da Saúde (MS), é a primeira vez que a central investe em Doença de Chagas. A entidade, criada pelo Brasil, Chile, França, Noruega e Reino Unido, vai aportar US$ 20 milhões, mais de R$ 80 milhões, conforme cotação do Banco Central, para redução da transmissão materno-fetal, tratamentos mais céleres e formulação de medicamentos com menos efeitos colaterais do que os nitroderivados Benznidazole (disponível no Brasil) e Nifurtimox (equivalente usado em outros países). A expectativa da agência financiadora, que é parceira da Organização Mundial da Saúde, é que instituições de pesquisa de mais de um país façam consórcios para a busca de soluções. No Brasil, além da Fundação Oswaldo Cruz (Fiocruz) e do Instituto Butantã, dezenas de universidades públicas (federais e estaduais) têm pesquisa avançada em medicina tropical. Essas instituições de pesquisa mantêm convênios com outros centros de excelência na Argentina, Bolívia, Colômbia e Peru. A doença de Chagas existe no Brasil e em outros 20 países da América Latina e atinge cerca de 7 milhões de pessoas em todo mundo, entre essas pelo menos 2 milhões são mulheres em idade fértil. A estimativa é que só no Brasil haja 1 milhão de pessoas infectadas, a grande maioria sem conhecimento da doença. Também têm registros da doença Estados Unidos (estimativa de 600 mil casos) e a Espanha (70 mil casos), e outros que recebam migração latino-americana. De acordo com o Ministério da Saúde, 4,5 mil pessoas morrem anualmente da doença no Brasil, após anos de contágio e o desenvolvimento de problemas cardíacos e no sistema digestivo. Além da transmissão da mãe infectada para o filho no ventre, é recorrente no Brasil a contaminação pela ingestão de alimentos contaminados (como açaí e cana-de-açúcar) com as fezes ou urina do barbeiro (em algumas regiões chamado de bicudo) que transmitem o protozoário Trypanosoma cruzi. A picada do barbeiro direta na pele causa irritação e provoca coceira que também oportuniza o contágio, isso pode acontecer em áreas rurais (casas de barro e sem saneamento) ou mesmo na floresta. Conforme especialistas, afora os riscos de contágio, o tratamento é um problema porque a população pobre, mais vulnerável, tem dificuldades para acessar médicos, medicamentos e laboratórios, e não faz exames clínicos periódicos, o que dificulta o diagnóstico antes do desenvolvimento da doença e o rastreamento da infestação nas regiões pelas amostras de sangue. (Adaptado de bit.ly/2XO5zoN.) Com base no texto 'DOENÇA DE CHAGAS', leia as afirmativas a seguir: I. Infere-se do texto que a doença de Chagas existe no Brasil e em outros 20 países da América Latina e atinge cerca de 7 milhões de pessoas em todo mundo, entre essas pelo menos 2 milhões são mulheres em idade fértil. II. Depreende-se do texto que a Unitaid vai aportar US$ 20 milhões para a redução da transmissão materno-fetal, tratamentos mais céleres e formulação de medicamentos contra a Doença de Chagas. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 0,
      "explanation": "As duas reproduzem o texto: a doença existe no Brasil e em outros 20 países latino-americanos, atingindo cerca de 7 milhões de pessoas (ao menos 2 milhões de mulheres em idade fértil); e a Unitaid aportará US$ 20 milhões para reduzir a transmissão materno-fetal, acelerar tratamentos e formular medicamentos.",
      "optionExplanations": [
        "Correta. A afirmativa I é verdadeira: números e abrangência constam do texto. A afirmativa II é verdadeira: o aporte de US$ 20 milhões e suas finalidades constam do texto.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: números e abrangência constam do texto. A afirmativa II é verdadeira: o aporte de US$ 20 milhões e suas finalidades constam do texto.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: números e abrangência constam do texto. A afirmativa II é verdadeira: o aporte de US$ 20 milhões e suas finalidades constam do texto.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: números e abrangência constam do texto. A afirmativa II é verdadeira: o aporte de US$ 20 milhões e suas finalidades constam do texto."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-027",
      "subject": "Língua Portuguesa",
      "topic": "Interpretação de texto — Doença de Chagas",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 27) Texto-base — DOENÇA DE CHAGAS (Agência Brasil, 25/11/2019, por Gilberto Costa). A Central Internacional para a Compra de Medicamentos contra a AIDS, Malária e Tuberculose (Unitaid, sigla em inglês) publicou nesta segunda-feira (25) edital para a contratação de pesquisas visando a eliminação da infecção congênita da doença de Chagas e o desenvolvimento de estratégias e de ferramentas para aperfeiçoar prevenção, diagnóstico e tratamento. A pedido do Ministério da Saúde (MS), é a primeira vez que a central investe em Doença de Chagas. A entidade, criada pelo Brasil, Chile, França, Noruega e Reino Unido, vai aportar US$ 20 milhões, mais de R$ 80 milhões, conforme cotação do Banco Central, para redução da transmissão materno-fetal, tratamentos mais céleres e formulação de medicamentos com menos efeitos colaterais do que os nitroderivados Benznidazole (disponível no Brasil) e Nifurtimox (equivalente usado em outros países). A expectativa da agência financiadora, que é parceira da Organização Mundial da Saúde, é que instituições de pesquisa de mais de um país façam consórcios para a busca de soluções. No Brasil, além da Fundação Oswaldo Cruz (Fiocruz) e do Instituto Butantã, dezenas de universidades públicas (federais e estaduais) têm pesquisa avançada em medicina tropical. Essas instituições de pesquisa mantêm convênios com outros centros de excelência na Argentina, Bolívia, Colômbia e Peru. A doença de Chagas existe no Brasil e em outros 20 países da América Latina e atinge cerca de 7 milhões de pessoas em todo mundo, entre essas pelo menos 2 milhões são mulheres em idade fértil. A estimativa é que só no Brasil haja 1 milhão de pessoas infectadas, a grande maioria sem conhecimento da doença. Também têm registros da doença Estados Unidos (estimativa de 600 mil casos) e a Espanha (70 mil casos), e outros que recebam migração latino-americana. De acordo com o Ministério da Saúde, 4,5 mil pessoas morrem anualmente da doença no Brasil, após anos de contágio e o desenvolvimento de problemas cardíacos e no sistema digestivo. Além da transmissão da mãe infectada para o filho no ventre, é recorrente no Brasil a contaminação pela ingestão de alimentos contaminados (como açaí e cana-de-açúcar) com as fezes ou urina do barbeiro (em algumas regiões chamado de bicudo) que transmitem o protozoário Trypanosoma cruzi. A picada do barbeiro direta na pele causa irritação e provoca coceira que também oportuniza o contágio, isso pode acontecer em áreas rurais (casas de barro e sem saneamento) ou mesmo na floresta. Conforme especialistas, afora os riscos de contágio, o tratamento é um problema porque a população pobre, mais vulnerável, tem dificuldades para acessar médicos, medicamentos e laboratórios, e não faz exames clínicos periódicos, o que dificulta o diagnóstico antes do desenvolvimento da doença e o rastreamento da infestação nas regiões pelas amostras de sangue. (Adaptado de bit.ly/2XO5zoN.) Com base no texto 'DOENÇA DE CHAGAS', leia as afirmativas a seguir: I. No texto, o autor afirma que há registros da doença de Chagas nos Estados Unidos (estimativa de 600 mil casos) e na Espanha (70 mil casos). II. No texto, é possível identificar a ideia de que a estimativa é que só no Brasil haja 1 milhão de pessoas infectadas, a grande maioria sem conhecimento da doença. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 0,
      "explanation": "As duas reproduzem o texto: há registros nos Estados Unidos (600 mil casos estimados) e na Espanha (70 mil), e estima-se 1 milhão de infectados só no Brasil, a maioria sem saber da doença.",
      "optionExplanations": [
        "Correta. A afirmativa I é verdadeira: EUA 600 mil e Espanha 70 mil casos estimados. A afirmativa II é verdadeira: 1 milhão de infectados no Brasil, maioria sem conhecimento.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: EUA 600 mil e Espanha 70 mil casos estimados. A afirmativa II é verdadeira: 1 milhão de infectados no Brasil, maioria sem conhecimento.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: EUA 600 mil e Espanha 70 mil casos estimados. A afirmativa II é verdadeira: 1 milhão de infectados no Brasil, maioria sem conhecimento.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: EUA 600 mil e Espanha 70 mil casos estimados. A afirmativa II é verdadeira: 1 milhão de infectados no Brasil, maioria sem conhecimento."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-028",
      "subject": "Língua Portuguesa",
      "topic": "Interpretação de texto — Doença de Chagas",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 28) Texto-base — DOENÇA DE CHAGAS (Agência Brasil, 25/11/2019, por Gilberto Costa). A Central Internacional para a Compra de Medicamentos contra a AIDS, Malária e Tuberculose (Unitaid, sigla em inglês) publicou nesta segunda-feira (25) edital para a contratação de pesquisas visando a eliminação da infecção congênita da doença de Chagas e o desenvolvimento de estratégias e de ferramentas para aperfeiçoar prevenção, diagnóstico e tratamento. A pedido do Ministério da Saúde (MS), é a primeira vez que a central investe em Doença de Chagas. A entidade, criada pelo Brasil, Chile, França, Noruega e Reino Unido, vai aportar US$ 20 milhões, mais de R$ 80 milhões, conforme cotação do Banco Central, para redução da transmissão materno-fetal, tratamentos mais céleres e formulação de medicamentos com menos efeitos colaterais do que os nitroderivados Benznidazole (disponível no Brasil) e Nifurtimox (equivalente usado em outros países). A expectativa da agência financiadora, que é parceira da Organização Mundial da Saúde, é que instituições de pesquisa de mais de um país façam consórcios para a busca de soluções. No Brasil, além da Fundação Oswaldo Cruz (Fiocruz) e do Instituto Butantã, dezenas de universidades públicas (federais e estaduais) têm pesquisa avançada em medicina tropical. Essas instituições de pesquisa mantêm convênios com outros centros de excelência na Argentina, Bolívia, Colômbia e Peru. A doença de Chagas existe no Brasil e em outros 20 países da América Latina e atinge cerca de 7 milhões de pessoas em todo mundo, entre essas pelo menos 2 milhões são mulheres em idade fértil. A estimativa é que só no Brasil haja 1 milhão de pessoas infectadas, a grande maioria sem conhecimento da doença. Também têm registros da doença Estados Unidos (estimativa de 600 mil casos) e a Espanha (70 mil casos), e outros que recebam migração latino-americana. De acordo com o Ministério da Saúde, 4,5 mil pessoas morrem anualmente da doença no Brasil, após anos de contágio e o desenvolvimento de problemas cardíacos e no sistema digestivo. Além da transmissão da mãe infectada para o filho no ventre, é recorrente no Brasil a contaminação pela ingestão de alimentos contaminados (como açaí e cana-de-açúcar) com as fezes ou urina do barbeiro (em algumas regiões chamado de bicudo) que transmitem o protozoário Trypanosoma cruzi. A picada do barbeiro direta na pele causa irritação e provoca coceira que também oportuniza o contágio, isso pode acontecer em áreas rurais (casas de barro e sem saneamento) ou mesmo na floresta. Conforme especialistas, afora os riscos de contágio, o tratamento é um problema porque a população pobre, mais vulnerável, tem dificuldades para acessar médicos, medicamentos e laboratórios, e não faz exames clínicos periódicos, o que dificulta o diagnóstico antes do desenvolvimento da doença e o rastreamento da infestação nas regiões pelas amostras de sangue. (Adaptado de bit.ly/2XO5zoN.) Com base no texto 'DOENÇA DE CHAGAS', leia as afirmativas a seguir: I. O autor do texto diz que a picada do barbeiro direta na pele causa irritação e provoca coceira que também oportuniza o contágio, isso pode acontecer apenas em áreas urbanas. II. De acordo com o texto, é a primeira vez que a Central Internacional para a Compra de Medicamentos contra a AIDS, Malária e Tuberculose investe em Doença de Chagas. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 2,
      "explanation": "A I é falsa: segundo o texto, a picada pode ocorrer em áreas rurais (casas de barro e sem saneamento) ou na floresta — não apenas em áreas urbanas. A II é verdadeira: a pedido do Ministério da Saúde, é a primeira vez que a Unitaid investe em Doença de Chagas.",
      "optionExplanations": [
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: o texto fala em áreas rurais e floresta, não apenas urbanas. A afirmativa II é verdadeira: é o primeiro investimento da Unitaid em Chagas.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: o texto fala em áreas rurais e floresta, não apenas urbanas. A afirmativa II é verdadeira: é o primeiro investimento da Unitaid em Chagas.",
        "Correta. A afirmativa I é falsa: o texto fala em áreas rurais e floresta, não apenas urbanas. A afirmativa II é verdadeira: é o primeiro investimento da Unitaid em Chagas.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é falsa: o texto fala em áreas rurais e floresta, não apenas urbanas. A afirmativa II é verdadeira: é o primeiro investimento da Unitaid em Chagas."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-029",
      "subject": "Língua Portuguesa",
      "topic": "Interpretação de texto — Doença de Chagas",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 29) Texto-base — DOENÇA DE CHAGAS (Agência Brasil, 25/11/2019, por Gilberto Costa). A Central Internacional para a Compra de Medicamentos contra a AIDS, Malária e Tuberculose (Unitaid, sigla em inglês) publicou nesta segunda-feira (25) edital para a contratação de pesquisas visando a eliminação da infecção congênita da doença de Chagas e o desenvolvimento de estratégias e de ferramentas para aperfeiçoar prevenção, diagnóstico e tratamento. A pedido do Ministério da Saúde (MS), é a primeira vez que a central investe em Doença de Chagas. A entidade, criada pelo Brasil, Chile, França, Noruega e Reino Unido, vai aportar US$ 20 milhões, mais de R$ 80 milhões, conforme cotação do Banco Central, para redução da transmissão materno-fetal, tratamentos mais céleres e formulação de medicamentos com menos efeitos colaterais do que os nitroderivados Benznidazole (disponível no Brasil) e Nifurtimox (equivalente usado em outros países). A expectativa da agência financiadora, que é parceira da Organização Mundial da Saúde, é que instituições de pesquisa de mais de um país façam consórcios para a busca de soluções. No Brasil, além da Fundação Oswaldo Cruz (Fiocruz) e do Instituto Butantã, dezenas de universidades públicas (federais e estaduais) têm pesquisa avançada em medicina tropical. Essas instituições de pesquisa mantêm convênios com outros centros de excelência na Argentina, Bolívia, Colômbia e Peru. A doença de Chagas existe no Brasil e em outros 20 países da América Latina e atinge cerca de 7 milhões de pessoas em todo mundo, entre essas pelo menos 2 milhões são mulheres em idade fértil. A estimativa é que só no Brasil haja 1 milhão de pessoas infectadas, a grande maioria sem conhecimento da doença. Também têm registros da doença Estados Unidos (estimativa de 600 mil casos) e a Espanha (70 mil casos), e outros que recebam migração latino-americana. De acordo com o Ministério da Saúde, 4,5 mil pessoas morrem anualmente da doença no Brasil, após anos de contágio e o desenvolvimento de problemas cardíacos e no sistema digestivo. Além da transmissão da mãe infectada para o filho no ventre, é recorrente no Brasil a contaminação pela ingestão de alimentos contaminados (como açaí e cana-de-açúcar) com as fezes ou urina do barbeiro (em algumas regiões chamado de bicudo) que transmitem o protozoário Trypanosoma cruzi. A picada do barbeiro direta na pele causa irritação e provoca coceira que também oportuniza o contágio, isso pode acontecer em áreas rurais (casas de barro e sem saneamento) ou mesmo na floresta. Conforme especialistas, afora os riscos de contágio, o tratamento é um problema porque a população pobre, mais vulnerável, tem dificuldades para acessar médicos, medicamentos e laboratórios, e não faz exames clínicos periódicos, o que dificulta o diagnóstico antes do desenvolvimento da doença e o rastreamento da infestação nas regiões pelas amostras de sangue. (Adaptado de bit.ly/2XO5zoN.) Com base no texto 'DOENÇA DE CHAGAS', leia as afirmativas a seguir: I. Conclui-se do texto que a Central Internacional para a Compra de Medicamentos contra a AIDS, Malária e Tuberculose publicou um edital para a contratação de pesquisas visando a eliminação da infecção congênita da doença de Chagas e o desenvolvimento de estratégias e de ferramentas para aperfeiçoar a prevenção, o diagnóstico e o tratamento dessa doença. II. O autor afirma que, de acordo com o Ministério da Saúde, 70 mil pessoas morrem anualmente de doença de Chagas no Brasil, após anos de contágio e o desenvolvimento de problemas cardíacos e no sistema digestivo. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 1,
      "explanation": "A I reproduz a abertura do texto (edital de pesquisas da Unitaid). A II troca o número: morrem 4,5 mil pessoas por ano no Brasil; 70 mil é a estimativa de casos na Espanha.",
      "optionExplanations": [
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: é o edital de pesquisas descrito no texto. A afirmativa II é falsa: são 4,5 mil mortes anuais no Brasil; 70 mil são os casos estimados na Espanha.",
        "Correta. A afirmativa I é verdadeira: é o edital de pesquisas descrito no texto. A afirmativa II é falsa: são 4,5 mil mortes anuais no Brasil; 70 mil são os casos estimados na Espanha.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: é o edital de pesquisas descrito no texto. A afirmativa II é falsa: são 4,5 mil mortes anuais no Brasil; 70 mil são os casos estimados na Espanha.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: é o edital de pesquisas descrito no texto. A afirmativa II é falsa: são 4,5 mil mortes anuais no Brasil; 70 mil são os casos estimados na Espanha."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    },
    {
      "id": "palmeirina2019-assistente-adm-educacional-030",
      "subject": "Língua Portuguesa",
      "topic": "Interpretação de texto — Doença de Chagas",
      "banca": "Instituto ADM&TEC",
      "level": "Médio",
      "curso": "Administrativo",
      "difficulty": "Fácil",
      "question": "(Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional, Instituto ADM&TEC, questão 30) Texto-base — DOENÇA DE CHAGAS (Agência Brasil, 25/11/2019, por Gilberto Costa). A Central Internacional para a Compra de Medicamentos contra a AIDS, Malária e Tuberculose (Unitaid, sigla em inglês) publicou nesta segunda-feira (25) edital para a contratação de pesquisas visando a eliminação da infecção congênita da doença de Chagas e o desenvolvimento de estratégias e de ferramentas para aperfeiçoar prevenção, diagnóstico e tratamento. A pedido do Ministério da Saúde (MS), é a primeira vez que a central investe em Doença de Chagas. A entidade, criada pelo Brasil, Chile, França, Noruega e Reino Unido, vai aportar US$ 20 milhões, mais de R$ 80 milhões, conforme cotação do Banco Central, para redução da transmissão materno-fetal, tratamentos mais céleres e formulação de medicamentos com menos efeitos colaterais do que os nitroderivados Benznidazole (disponível no Brasil) e Nifurtimox (equivalente usado em outros países). A expectativa da agência financiadora, que é parceira da Organização Mundial da Saúde, é que instituições de pesquisa de mais de um país façam consórcios para a busca de soluções. No Brasil, além da Fundação Oswaldo Cruz (Fiocruz) e do Instituto Butantã, dezenas de universidades públicas (federais e estaduais) têm pesquisa avançada em medicina tropical. Essas instituições de pesquisa mantêm convênios com outros centros de excelência na Argentina, Bolívia, Colômbia e Peru. A doença de Chagas existe no Brasil e em outros 20 países da América Latina e atinge cerca de 7 milhões de pessoas em todo mundo, entre essas pelo menos 2 milhões são mulheres em idade fértil. A estimativa é que só no Brasil haja 1 milhão de pessoas infectadas, a grande maioria sem conhecimento da doença. Também têm registros da doença Estados Unidos (estimativa de 600 mil casos) e a Espanha (70 mil casos), e outros que recebam migração latino-americana. De acordo com o Ministério da Saúde, 4,5 mil pessoas morrem anualmente da doença no Brasil, após anos de contágio e o desenvolvimento de problemas cardíacos e no sistema digestivo. Além da transmissão da mãe infectada para o filho no ventre, é recorrente no Brasil a contaminação pela ingestão de alimentos contaminados (como açaí e cana-de-açúcar) com as fezes ou urina do barbeiro (em algumas regiões chamado de bicudo) que transmitem o protozoário Trypanosoma cruzi. A picada do barbeiro direta na pele causa irritação e provoca coceira que também oportuniza o contágio, isso pode acontecer em áreas rurais (casas de barro e sem saneamento) ou mesmo na floresta. Conforme especialistas, afora os riscos de contágio, o tratamento é um problema porque a população pobre, mais vulnerável, tem dificuldades para acessar médicos, medicamentos e laboratórios, e não faz exames clínicos periódicos, o que dificulta o diagnóstico antes do desenvolvimento da doença e o rastreamento da infestação nas regiões pelas amostras de sangue. (Adaptado de bit.ly/2XO5zoN.) Com base no texto 'DOENÇA DE CHAGAS', leia as afirmativas a seguir: I. É possível subentender-se a partir do texto que a expectativa da Central Internacional para a Compra de Medicamentos contra a AIDS, Malária e Tuberculose é que instituições de pesquisa de mais de um país façam consórcios para a busca de soluções contra a Doença de Chagas. II. O autor aponta que é raro no Brasil a contaminação da doença de Chagas pela ingestão de alimentos contaminados com as fezes ou a urina do barbeiro. Marque a alternativa CORRETA:",
      "options": [
        "As duas afirmativas são verdadeiras.",
        "A afirmativa I é verdadeira, e a II é falsa.",
        "A afirmativa II é verdadeira, e a I é falsa.",
        "As duas afirmativas são falsas."
      ],
      "answer": 1,
      "explanation": "A I reproduz o texto: espera-se que instituições de mais de um país formem consórcios. A II é falsa: o texto diz que a contaminação por alimentos contaminados (açaí, cana-de-açúcar) é recorrente no Brasil, não rara.",
      "optionExplanations": [
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: a expectativa de consórcios internacionais consta do texto. A afirmativa II é falsa: o texto classifica essa contaminação como recorrente.",
        "Correta. A afirmativa I é verdadeira: a expectativa de consórcios internacionais consta do texto. A afirmativa II é falsa: o texto classifica essa contaminação como recorrente.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: a expectativa de consórcios internacionais consta do texto. A afirmativa II é falsa: o texto classifica essa contaminação como recorrente.",
        "Incorreta: a combinação não corresponde ao julgamento das afirmativas. A afirmativa I é verdadeira: a expectativa de consórcios internacionais consta do texto. A afirmativa II é falsa: o texto classifica essa contaminação como recorrente."
      ],
      "ano": 2019,
      "orgao": "Prefeitura de Palmeirina-PE",
      "cargo": "Assistente Administrativo Educacional",
      "source": "Prova oficial Prefeitura de Palmeirina-PE 2019 — Assistente Administrativo Educacional (Instituto ADM&TEC, Edital nº 01/2019, aplicada em 15/12/2019), gabarito oficial definitivo pós-recursos, sem questões anuladas no cargo",
      "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/66428/adm-tec-2019-prefeitura-de-palmeirina-pe-assistente-administrativo-educacional-prova.pdf",
      "license": "Prova pública oficial",
      "origin": "prova-anterior"
    }
  ];
  window.GameGuessAcademyBankPalmeirina2019AssistenteAdmEducacional = { questions };
  const v5 = window.GameGuessAcademyContentV5;
  if (v5 && Array.isArray(v5.questions)) v5.questions.push(...questions);
})();
