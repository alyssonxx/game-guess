// Banco IFPE 2025 — FUNCERN, TAE (Edital REI/IFPE nº 039/2025), cargo 213
// Técnico de Laboratório - Área Tecnologia da Informação (nível médio/técnico),
// prova de 50 questões aplicada em 26/10/2025. Importadas SÓ as 20 questões de
// Conhecimentos Específicos (31–50): o núcleo comum 1–30 do nível médio/técnico
// já está no banco pelo lote ifpe2025-assistente-adm (cargo 201), com gabarito
// idêntico em 1–30 — não duplicado. Gabarito oficial FINAL pós-recursos da
// FUNCERN (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332):
// nenhuma anulada nas específicas deste cargo (31 D, 32 C, 33 C, 34 C, 35 D,
// 36 A, 37 B, 38 A, 39 B, 40 C, 41 A, 42 D, 43 B, 44 E, 45 E, 46 D, 47 E,
// 48 B, 49 B, 50 C). Caderno escaneado (só a capa tem texto): questões
// transcritas fielmente das páginas 11–20 da cópia pública em
// arquivos.qconcursos.com; código das questões 40, 46, 47, 48, 49 e 50
// transcrito em texto. Ressalva: na questão 43, alternativa E, o caderno traz
// resíduo gráfico após "ativos." — transcrito sem o resíduo.
// Explicações próprias do Game Guess.
(() => {
'use strict';
const questions = [
 {
  "id": "ifpe2025-tecnico-lab-ti-esp-031",
  "subject": "Redes de Computadores",
  "topic": "Protocolo HTTP",
  "banca": "FUNCERN",
  "level": "Médio/Técnico",
  "curso": "Informática",
  "difficulty": "Fácil",
  "question": "(IFPE 2025 — Técnico de Laboratório - Área Tecnologia da Informação (TAE), questão 31) No contexto da World Wide Web (WWW), a função principal do protocolo HTTP é",
  "options": [
   "definir a estrutura visual e o layout de uma página web.",
   "armazenar informações no navegador do usuário para utilização futura.",
   "traduzir nomes de domínio em endereços IP.",
   "estabelecer a comunicação para transferência de dados entre um cliente e um servidor web.",
   "garantir a criptografia de dados em uma conexão para aumentar a segurança do navegador."
  ],
  "answer": 3,
  "explanation": "O HTTP é o protocolo de aplicação que estabelece a comunicação cliente–servidor web para transferência de dados (requisições e respostas) (D).",
  "optionExplanations": [
   "Layout é papel de HTML/CSS.",
   "Armazenar no navegador é papel de cache/cookies.",
   "Traduzir domínio em IP é o DNS.",
   "Correta: comunicação cliente–servidor web.",
   "Criptografia é do HTTPS/TLS, não do HTTP puro."
  ],
  "ano": 2025,
  "orgao": "IFPE",
  "cargo": "Técnico de Laboratório - Área Tecnologia da Informação (TAE)",
  "source": "Prova oficial IFPE 2025 — TAE, cargo 213 Técnico de Laboratório - Área Tecnologia da Informação, FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332), sem anuladas nas específicas; núcleo comum 1–30 idêntico ao do cargo 201 já importado (gabarito idêntico em 1–30) — não duplicado; caderno escaneado transcrito fielmente das páginas 11–20",
  "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/139165/funcern-2025-if-pe-tecnico-de-laboratorio-area-tecnologia-da-informacao-prova.pdf",
  "license": "Prova pública oficial",
  "origin": "prova-anterior"
 },
 {
  "id": "ifpe2025-tecnico-lab-ti-esp-032",
  "subject": "Engenharia de Software",
  "topic": "Caso de Uso (Use Case)",
  "banca": "FUNCERN",
  "level": "Médio/Técnico",
  "curso": "Informática",
  "difficulty": "Fácil",
  "question": "(IFPE 2025 — Técnico de Laboratório - Área Tecnologia da Informação (TAE), questão 32) Na engenharia de software, um Caso de Uso (Use Case) corresponde a",
  "options": [
   "uma representação gráfica da estrutura de classes que compõem o sistema.",
   "um documento que descreve a arquitetura técnica de hardware necessária para a execução correta do sistema.",
   "uma técnica para descrever a interação entre um ator e o sistema para alcançar um objetivo específico.",
   "um relatório de bugs encontrados durante a fase de testes.",
   "uma definição da linguagem de programação que será utilizada no projeto."
  ],
  "answer": 2,
  "explanation": "Caso de uso descreve a interação entre um ator e o sistema para alcançar um objetivo específico (C), na fase de requisitos.",
  "optionExplanations": [
   "Estrutura de classes é o diagrama de classes.",
   "Arquitetura de hardware não é caso de uso.",
   "Correta: interação ator–sistema com objetivo.",
   "Relatório de bugs é artefato de testes.",
   "Linguagem de programação é decisão de implementação."
  ],
  "ano": 2025,
  "orgao": "IFPE",
  "cargo": "Técnico de Laboratório - Área Tecnologia da Informação (TAE)",
  "source": "Prova oficial IFPE 2025 — TAE, cargo 213 Técnico de Laboratório - Área Tecnologia da Informação, FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332), sem anuladas nas específicas; núcleo comum 1–30 idêntico ao do cargo 201 já importado (gabarito idêntico em 1–30) — não duplicado; caderno escaneado transcrito fielmente das páginas 11–20",
  "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/139165/funcern-2025-if-pe-tecnico-de-laboratorio-area-tecnologia-da-informacao-prova.pdf",
  "license": "Prova pública oficial",
  "origin": "prova-anterior"
 },
 {
  "id": "ifpe2025-tecnico-lab-ti-esp-033",
  "subject": "Desenvolvimento Web",
  "topic": "Acessibilidade — WCAG",
  "banca": "FUNCERN",
  "level": "Médio/Técnico",
  "curso": "Informática",
  "difficulty": "Fácil",
  "question": "(IFPE 2025 — Técnico de Laboratório - Área Tecnologia da Informação (TAE), questão 33) Um desenvolvedor está criando um site para o Instituto Federal e precisa garantir que cidadãos com diferentes tipos de deficiência visual possam acessar todo o conteúdo e navegar pela interface sem obstáculos. Para atingir esse objetivo, ele deve seguir",
  "options": [
   "os padrões de SEO (Search Engine Optimization).",
   "as regras de design responsivo para mobile first.",
   "as diretrizes de Acessibilidade Web do WCAG.",
   "o protocolo de segurança HTTPS e certificados SSL.",
   "a metodologia ágil de desenvolvimento SCRUM."
  ],
  "answer": 2,
  "explanation": "Acessibilidade web segue as diretrizes WCAG (Web Content Accessibility Guidelines) (C).",
  "optionExplanations": [
   "SEO trata de ranking em buscadores.",
   "Responsivo trata de adaptação a telas, não de acessibilidade visual.",
   "Correta: WCAG.",
   "HTTPS/SSL trata de segurança da conexão.",
   "Scrum é metodologia de gestão do projeto."
  ],
  "ano": 2025,
  "orgao": "IFPE",
  "cargo": "Técnico de Laboratório - Área Tecnologia da Informação (TAE)",
  "source": "Prova oficial IFPE 2025 — TAE, cargo 213 Técnico de Laboratório - Área Tecnologia da Informação, FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332), sem anuladas nas específicas; núcleo comum 1–30 idêntico ao do cargo 201 já importado (gabarito idêntico em 1–30) — não duplicado; caderno escaneado transcrito fielmente das páginas 11–20",
  "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/139165/funcern-2025-if-pe-tecnico-de-laboratorio-area-tecnologia-da-informacao-prova.pdf",
  "license": "Prova pública oficial",
  "origin": "prova-anterior"
 },
 {
  "id": "ifpe2025-tecnico-lab-ti-esp-034",
  "subject": "Desenvolvimento Web",
  "topic": "Otimização de imagens e lazy loading",
  "banca": "FUNCERN",
  "level": "Médio/Técnico",
  "curso": "Informática",
  "difficulty": "Fácil",
  "question": "(IFPE 2025 — Técnico de Laboratório - Área Tecnologia da Informação (TAE), questão 34) Para otimizar o carregamento de um site com muitas imagens, um desenvolvedor decide gerar versões menores e em formato moderno (como WebP) das imagens originais, além de carregá-las apenas quando estiverem prestes a aparecer na tela do usuário. Com base no exposto, as técnicas que estão sendo propostas são, respectivamente,",
  "options": [
   "sprites CSS e compressão GZIP.",
   "redirecionamento 302 e manipulação de cache.",
   "otimização/compressão de imagens e lazy loading.",
   "redução dos códigos CSS e JavaScript.",
   "uso de CDN e validação de formulários."
  ],
  "answer": 2,
  "explanation": "Versões menores/WebP = otimização/compressão de imagens; carregar só ao aparecer na tela = lazy loading (C).",
  "optionExplanations": [
   "Sprites/GZIP são outras otimizações, não as descritas.",
   "302/cache não descrevem o enunciado.",
   "Correta: otimização de imagens + lazy loading.",
   "Minificação de CSS/JS é outra técnica.",
   "CDN/formulários não correspondem ao descrito."
  ],
  "ano": 2025,
  "orgao": "IFPE",
  "cargo": "Técnico de Laboratório - Área Tecnologia da Informação (TAE)",
  "source": "Prova oficial IFPE 2025 — TAE, cargo 213 Técnico de Laboratório - Área Tecnologia da Informação, FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332), sem anuladas nas específicas; núcleo comum 1–30 idêntico ao do cargo 201 já importado (gabarito idêntico em 1–30) — não duplicado; caderno escaneado transcrito fielmente das páginas 11–20",
  "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/139165/funcern-2025-if-pe-tecnico-de-laboratorio-area-tecnologia-da-informacao-prova.pdf",
  "license": "Prova pública oficial",
  "origin": "prova-anterior"
 },
 {
  "id": "ifpe2025-tecnico-lab-ti-esp-035",
  "subject": "Engenharia de Software",
  "topic": "Refatoração (Refactoring)",
  "banca": "FUNCERN",
  "level": "Médio/Técnico",
  "curso": "Informática",
  "difficulty": "Fácil",
  "question": "(IFPE 2025 — Técnico de Laboratório - Área Tecnologia da Informação (TAE), questão 35) Em um projeto de software, a técnica de Refactoring (Refatoração) é utilizada principalmente para",
  "options": [
   "adicionar novas funcionalidades ao sistema de acordo com novos requisitos.",
   "realizar a migração do código-fonte para uma nova linguagem de programação.",
   "corrigir defeitos críticos reportados pelos usuários, em produção.",
   "melhorar a estrutura interna do código, sem alterar seu comportamento externo.",
   "documentar o código-fonte por meio da inserção de comentários detalhados."
  ],
  "answer": 3,
  "explanation": "Refatoração melhora a estrutura interna do código sem alterar o comportamento externo (D).",
  "optionExplanations": [
   "Nova funcionalidade é evolução, não refatoração.",
   "Migração de linguagem é reescrita/migração.",
   "Corrigir defeito é manutenção corretiva.",
   "Correta: estrutura interna, comportamento preservado.",
   "Comentários são documentação, não refatoração."
  ],
  "ano": 2025,
  "orgao": "IFPE",
  "cargo": "Técnico de Laboratório - Área Tecnologia da Informação (TAE)",
  "source": "Prova oficial IFPE 2025 — TAE, cargo 213 Técnico de Laboratório - Área Tecnologia da Informação, FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332), sem anuladas nas específicas; núcleo comum 1–30 idêntico ao do cargo 201 já importado (gabarito idêntico em 1–30) — não duplicado; caderno escaneado transcrito fielmente das páginas 11–20",
  "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/139165/funcern-2025-if-pe-tecnico-de-laboratorio-area-tecnologia-da-informacao-prova.pdf",
  "license": "Prova pública oficial",
  "origin": "prova-anterior"
 },
 {
  "id": "ifpe2025-tecnico-lab-ti-esp-036",
  "subject": "Engenharia de Software",
  "topic": "Elicitação de requisitos — etnografia",
  "banca": "FUNCERN",
  "level": "Médio/Técnico",
  "curso": "Informática",
  "difficulty": "Média",
  "question": "(IFPE 2025 — Técnico de Laboratório - Área Tecnologia da Informação (TAE), questão 36) A técnica de elicitação de requisitos que é particularmente útil para descobrir requisitos implícitos e contextos complexos por meio da observação direta e não participativa dos usuários em seu ambiente real de trabalho é denominada de",
  "options": [
   "etnografia.",
   "questionários.",
   "casos de uso.",
   "brainstorming.",
   "análise de protocolo."
  ],
  "answer": 0,
  "explanation": "Observar usuários no ambiente real, sem participar, para revelar requisitos implícitos é etnografia (A).",
  "optionExplanations": [
   "Correta: observação direta no ambiente real.",
   "Questionários são respostas escritas, sem observação.",
   "Casos de uso descrevem interações, não observam o trabalho.",
   "Brainstorming gera ideias em grupo.",
   "Análise de protocolo registra verbalização de tarefas, não é a observação etnográfica descrita."
  ],
  "ano": 2025,
  "orgao": "IFPE",
  "cargo": "Técnico de Laboratório - Área Tecnologia da Informação (TAE)",
  "source": "Prova oficial IFPE 2025 — TAE, cargo 213 Técnico de Laboratório - Área Tecnologia da Informação, FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332), sem anuladas nas específicas; núcleo comum 1–30 idêntico ao do cargo 201 já importado (gabarito idêntico em 1–30) — não duplicado; caderno escaneado transcrito fielmente das páginas 11–20",
  "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/139165/funcern-2025-if-pe-tecnico-de-laboratorio-area-tecnologia-da-informacao-prova.pdf",
  "license": "Prova pública oficial",
  "origin": "prova-anterior"
 },
 {
  "id": "ifpe2025-tecnico-lab-ti-esp-037",
  "subject": "Engenharia de Software",
  "topic": "TDD — Red-Green-Refactor",
  "banca": "FUNCERN",
  "level": "Médio/Técnico",
  "curso": "Informática",
  "difficulty": "Fácil",
  "question": "(IFPE 2025 — Técnico de Laboratório - Área Tecnologia da Informação (TAE), questão 37) A sequência correta de passos definidos pelo TDD, também conhecida como \"Red-Green-Refactor\", apresenta-se da seguinte forma:",
  "options": [
   "escrever o código de produção >> executar os testes >> refatorar o código.",
   "escrever um teste >> escrever o código para passar no teste >> refatorar o código.",
   "refatorar o código >> escrever um teste que falha >> escrever o código para passar no teste.",
   "escrever um teste >> refatorar o código >> escrever um novo teste.",
   "executar todos os testes >> refatorar o código >> escrever novos testes."
  ],
  "answer": 1,
  "explanation": "No TDD: escreve-se o teste (Red), o código mínimo para passar (Green) e refatora-se (Refactor) (B).",
  "optionExplanations": [
   "Começar pelo código de produção inverte o TDD.",
   "Correta: teste, código, refatoração.",
   "Refatorar não é o primeiro passo.",
   "Falta escrever o código para passar no teste.",
   "Executar testes não abre o ciclo."
  ],
  "ano": 2025,
  "orgao": "IFPE",
  "cargo": "Técnico de Laboratório - Área Tecnologia da Informação (TAE)",
  "source": "Prova oficial IFPE 2025 — TAE, cargo 213 Técnico de Laboratório - Área Tecnologia da Informação, FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332), sem anuladas nas específicas; núcleo comum 1–30 idêntico ao do cargo 201 já importado (gabarito idêntico em 1–30) — não duplicado; caderno escaneado transcrito fielmente das páginas 11–20",
  "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/139165/funcern-2025-if-pe-tecnico-de-laboratorio-area-tecnologia-da-informacao-prova.pdf",
  "license": "Prova pública oficial",
  "origin": "prova-anterior"
 },
 {
  "id": "ifpe2025-tecnico-lab-ti-esp-038",
  "subject": "Segurança da Informação",
  "topic": "Certificado digital ICP-Brasil",
  "banca": "FUNCERN",
  "level": "Médio/Técnico",
  "curso": "Informática",
  "difficulty": "Média",
  "question": "(IFPE 2025 — Técnico de Laboratório - Área Tecnologia da Informação (TAE), questão 38) A Infraestrutura de Chaves Públicas Brasileira (ICP-Brasil) é um conjunto de técnicas, práticas e ferramentas que viabiliza a identificação segura de participantes em transações eletrônicas. Ela forma a espinha dorsal da validade jurídica e da confiança no mundo digital no Brasil. Os certificados digitais, seu principal produto, funcionam como uma identidade digital para pessoas, empresas ou equipamentos. Assim como uma carteira de identidade (RG) física contém informações específicas (nome, filiação, CPF, foto), que são atestadas por um órgão oficial, um certificado digital ICP-Brasil contém um conjunto de dados criptografados, que autenticam o titular perante sistemas, websites e documentos eletrônicos, conferindo-lhes autenticidade, confidencialidade e integridade. Diante do exposto, as informações contidas em um certificado digital ICP-Brasil são",
  "options": [
   "a chave pública do titular e a assinatura da Autoridade Certificadora (AC).",
   "a senha pessoal do titular para acesso a sistemas.",
   "a chave privada do titular, protegida por encriptação.",
   "o histórico completo de transações realizadas pelo titular.",
   "a permissão para isenção de impostos em operações digitais."
  ],
  "answer": 0,
  "explanation": "O certificado contém a chave pública do titular e é assinado pela Autoridade Certificadora (A); a chave privada nunca vai no certificado.",
  "optionExplanations": [
   "Correta: chave pública + assinatura da AC.",
   "Senha pessoal não consta do certificado.",
   "A chave privada fica só com o titular, fora do certificado.",
   "Histórico de transações não consta do certificado.",
   "Isenção de impostos não é conteúdo de certificado."
  ],
  "ano": 2025,
  "orgao": "IFPE",
  "cargo": "Técnico de Laboratório - Área Tecnologia da Informação (TAE)",
  "source": "Prova oficial IFPE 2025 — TAE, cargo 213 Técnico de Laboratório - Área Tecnologia da Informação, FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332), sem anuladas nas específicas; núcleo comum 1–30 idêntico ao do cargo 201 já importado (gabarito idêntico em 1–30) — não duplicado; caderno escaneado transcrito fielmente das páginas 11–20",
  "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/139165/funcern-2025-if-pe-tecnico-de-laboratorio-area-tecnologia-da-informacao-prova.pdf",
  "license": "Prova pública oficial",
  "origin": "prova-anterior"
 },
 {
  "id": "ifpe2025-tecnico-lab-ti-esp-039",
  "subject": "Desenvolvimento de Software",
  "topic": "Git — reflog e reset",
  "banca": "FUNCERN",
  "level": "Médio/Técnico",
  "curso": "Informática",
  "difficulty": "Média",
  "question": "(IFPE 2025 — Técnico de Laboratório - Área Tecnologia da Informação (TAE), questão 39) Um desenvolvedor executa acidentalmente git reset --hard HEAD~3, removendo três commits da branch atual. O detalhe importante é que o desenvolvedor ainda não fez push para o repositório remoto. O(s) comando(s) a ser(em) utilizado(s) para recuperar esses commits são",
  "options": [
   "git revert HEAD@{1}",
   "git reflog para encontrar o SHA dos commits perdidos e depois git reset --hard <SHA>",
   "git checkout HEAD@{1}",
   "git fetch origin para trazer os commits do repositório remoto",
   "git merge --abort para reverter a operação"
  ],
  "answer": 1,
  "explanation": "Como não houve push, os commits estão no reflog local: localiza-se o SHA com git reflog e volta-se com git reset --hard <SHA> (B).",
  "optionExplanations": [
   "revert cria commit inverso, não recupera os removidos assim.",
   "Correta: reflog + reset --hard para o SHA.",
   "checkout sozinho não restaura a branch ao estado anterior.",
   "Sem push, o remoto não tem os commits.",
   "merge --abort só cancela merge em andamento."
  ],
  "ano": 2025,
  "orgao": "IFPE",
  "cargo": "Técnico de Laboratório - Área Tecnologia da Informação (TAE)",
  "source": "Prova oficial IFPE 2025 — TAE, cargo 213 Técnico de Laboratório - Área Tecnologia da Informação, FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332), sem anuladas nas específicas; núcleo comum 1–30 idêntico ao do cargo 201 já importado (gabarito idêntico em 1–30) — não duplicado; caderno escaneado transcrito fielmente das páginas 11–20",
  "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/139165/funcern-2025-if-pe-tecnico-de-laboratorio-area-tecnologia-da-informacao-prova.pdf",
  "license": "Prova pública oficial",
  "origin": "prova-anterior"
 },
 {
  "id": "ifpe2025-tecnico-lab-ti-esp-040",
  "subject": "DevOps",
  "topic": "Jenkinsfile — aprovação manual e permissões",
  "banca": "FUNCERN",
  "level": "Médio/Técnico",
  "curso": "Informática",
  "difficulty": "Difícil",
  "question": "(IFPE 2025 — Técnico de Laboratório - Área Tecnologia da Informação (TAE), questão 40) Aplicando os seus conhecimentos em DevOps, um arquiteto de software configura um pipeline CI/CD com o seguinte trecho de um Jenkinsfile (declarative pipeline):\n\nstage('Deploy to Production') {\n  steps {\n    script {\n      if (env.BRANCH_NAME == 'main') {\n        timeout(time: 1, unit: 'HOURS') {\n          input(message: 'Approve production deployment?', ok: 'Deploy')\n        }\n        sh 'kubectl apply -f k8s/prod/'\n      }\n    }\n  }\n}\n\nCom base no exposto, a principal vulnerabilidade de segurança ou risco neste código se refere",
  "options": [
   "ao timeout de 1 hora ser muito curto para o processo de aprovação.",
   "ao comando kubectl que deve ser executado apenas durante a etapa de desenvolvimento.",
   "à aprovação manual (input), que é necessária para a implantação em produção, mas o pipeline não valida se o usuário aprovador possui permissões suficientes.",
   "a uma implantação em produção que deve ser feita apenas a partir de uma branch correspondente à implementação de uma dada feature.",
   "ao arquivo k8s/prod/ não poder estar no versionamento."
  ],
  "answer": 2,
  "explanation": "O input de aprovação não restringe quem pode aprovar (sem submitter/permissões): qualquer usuário com acesso poderia liberar o deploy em produção (C).",
  "optionExplanations": [
   "Timeout curto é inconveniente, não a vulnerabilidade principal.",
   "kubectl apply em produção é justamente o deploy.",
   "Correta: aprovação sem validação de permissão do aprovador.",
   "Deploy de produção a partir da main é o desenho correto.",
   "Manifestos k8s versionados são prática recomendada (GitOps)."
  ],
  "ano": 2025,
  "orgao": "IFPE",
  "cargo": "Técnico de Laboratório - Área Tecnologia da Informação (TAE)",
  "source": "Prova oficial IFPE 2025 — TAE, cargo 213 Técnico de Laboratório - Área Tecnologia da Informação, FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332), sem anuladas nas específicas; núcleo comum 1–30 idêntico ao do cargo 201 já importado (gabarito idêntico em 1–30) — não duplicado; caderno escaneado transcrito fielmente das páginas 11–20",
  "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/139165/funcern-2025-if-pe-tecnico-de-laboratorio-area-tecnologia-da-informacao-prova.pdf",
  "license": "Prova pública oficial",
  "origin": "prova-anterior"
 },
 {
  "id": "ifpe2025-tecnico-lab-ti-esp-041",
  "subject": "Banco de Dados",
  "topic": "Integridade referencial e transações",
  "banca": "FUNCERN",
  "level": "Médio/Técnico",
  "curso": "Informática",
  "difficulty": "Média",
  "question": "(IFPE 2025 — Técnico de Laboratório - Área Tecnologia da Informação (TAE), questão 41) Em um sistema de vendas de ingressos online, é necessário assegurar que a integridade das informações do comprador, evento e ingresso seja preservada para evitar situações como emissão de ingresso para usuário que não efetuou a compra ou processamento de cancelamento para ingresso de outro usuário. Dessa forma, para manter a integridade dos dados na relação entre usuário, ingresso e evento é necessário",
  "options": [
   "implementar chaves estrangeiras nas tabelas para garantir integridade referencial, aplicar restrições de unicidade nos relacionamentos e utilizar transações para operações críticas, como compra e cancelamento.",
   "armazenar todas as informações em uma única tabela para evitar inconsistências entre múltiplas tabelas relacionadas.",
   "utilizar apenas validações no front-end da aplicação para verificar se os dados estão corretos antes de enviar para o banco de dados.",
   "criar backups automáticos diários das tabelas principais e restaurá-las sempre que houver suspeita de inconsistência nos dados.",
   "implementar logs detalhados de todas as operações para rastrear alterações, sem necessidade de constraints no banco de dados."
  ],
  "answer": 0,
  "explanation": "Integridade se garante no banco: chaves estrangeiras, unicidade e transações nas operações críticas (A).",
  "optionExplanations": [
   "Correta: FK + unicidade + transações.",
   "Tabela única gera redundância e anomalias.",
   "Validação só no front-end é contornável.",
   "Backup não previne inconsistência, só recupera.",
   "Logs rastreiam, mas não substituem constraints."
  ],
  "ano": 2025,
  "orgao": "IFPE",
  "cargo": "Técnico de Laboratório - Área Tecnologia da Informação (TAE)",
  "source": "Prova oficial IFPE 2025 — TAE, cargo 213 Técnico de Laboratório - Área Tecnologia da Informação, FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332), sem anuladas nas específicas; núcleo comum 1–30 idêntico ao do cargo 201 já importado (gabarito idêntico em 1–30) — não duplicado; caderno escaneado transcrito fielmente das páginas 11–20",
  "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/139165/funcern-2025-if-pe-tecnico-de-laboratorio-area-tecnologia-da-informacao-prova.pdf",
  "license": "Prova pública oficial",
  "origin": "prova-anterior"
 },
 {
  "id": "ifpe2025-tecnico-lab-ti-esp-042",
  "subject": "Sistemas Operacionais",
  "topic": "Linux — ls, find, tar e df",
  "banca": "FUNCERN",
  "level": "Médio/Técnico",
  "curso": "Informática",
  "difficulty": "Média",
  "question": "(IFPE 2025 — Técnico de Laboratório - Área Tecnologia da Informação (TAE), questão 42) Suponha que você é técnico de laboratório de informática e responsável pela administração de múltiplos ambientes computacionais. Durante sua rotina de manutenção semanal, em um dos laboratórios da instituição que utiliza a distribuição Ubuntu do Linux, você precisa executar uma sequência específica de comandos para monitoramento e backup do sistema.\n\nTarefas a serem executadas:\n- listar todos os arquivos, incluindo ocultos, de um diretório com detalhes completos de permissões e propriedades;\n- localizar todos os arquivos de log (.log) que foram modificados nos últimos 7 dias em todo o sistema;\n- criar um backup compactado de um diretório específico para arquivamento; e\n- verificar o uso atual de espaço em disco de todas as partições montadas no sistema.\n\nA sequência de comandos Linux que permite realizar essas tarefas de forma precisa é",
  "options": [
   "ls -la\nfind /var/log -type f -name \"*.log\" -newer +7\ntar -xzf backup.tar.gz /caminho/diretorio\ndf -k",
   "ls -l\nlocate *.log -time 7\nzip -r backup.zip /caminho/diretorio\ndu -h",
   "dir -a\ngrep -r \"*.log\" /var/log -newer 7days\ngzip -r /caminho/diretorio\nfdisk -l",
   "ls -la\nfind / -name \"*.log\" -mtime -7\ntar -czf backup.tar.gz /caminho/diretorio\ndf -h",
   "ll -a\nwhereis *.log -modified 7\ncompress /caminho/diretório\nmount -l"
  ],
  "answer": 3,
  "explanation": "ls -la lista ocultos com detalhes; find / -name \"*.log\" -mtime -7 acha logs modificados nos últimos 7 dias em todo o sistema; tar -czf cria o backup compactado; df -h mostra o uso das partições montadas (D).",
  "optionExplanations": [
   "tar -xzf extrai em vez de criar; -newer +7 não é a sintaxe pedida.",
   "ls -l não mostra ocultos; locate/du não cumprem as tarefas.",
   "dir/grep/fdisk não executam as tarefas descritas.",
   "Correta: ls -la, find -mtime -7, tar -czf, df -h.",
   "whereis/mount não localizam logs nem mostram uso de disco."
  ],
  "ano": 2025,
  "orgao": "IFPE",
  "cargo": "Técnico de Laboratório - Área Tecnologia da Informação (TAE)",
  "source": "Prova oficial IFPE 2025 — TAE, cargo 213 Técnico de Laboratório - Área Tecnologia da Informação, FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332), sem anuladas nas específicas; núcleo comum 1–30 idêntico ao do cargo 201 já importado (gabarito idêntico em 1–30) — não duplicado; caderno escaneado transcrito fielmente das páginas 11–20",
  "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/139165/funcern-2025-if-pe-tecnico-de-laboratorio-area-tecnologia-da-informacao-prova.pdf",
  "license": "Prova pública oficial",
  "origin": "prova-anterior"
 },
 {
  "id": "ifpe2025-tecnico-lab-ti-esp-043",
  "subject": "Estruturas de Dados",
  "topic": "Grafos — centralidade de grau",
  "banca": "FUNCERN",
  "level": "Médio/Técnico",
  "curso": "Informática",
  "difficulty": "Média",
  "question": "(IFPE 2025 — Técnico de Laboratório - Área Tecnologia da Informação (TAE), questão 43) As redes sociais modernas utilizam estruturas de dados baseadas em grafos para modelar as conexões entre usuários. Em um grafo de rede social, cada pessoa é representada por um vértice e cada amizade por uma aresta. Para identificar usuários influentes, os algoritmos frequentemente analisam métricas de centralidade. Imagine que você deseja identificar qual dos seus amigos, em uma plataforma de rede social, é o mais influente, considerando que a influência é medida pelo número direto de conexões (amigos) que cada pessoa possui. Nesse sentido, a métrica mais adequada para obter essa informação consiste em",
  "options": [
   "aplicar o algoritmo de busca em profundidade para encontrar o caminho mais longo a partir de cada usuário.",
   "calcular o grau de centralidade de cada vértice que conta o número de arestas conectadas diretamente a cada vértice.",
   "utilizar o algoritmo de menor caminho para calcular as menores distâncias entre todos os pares de usuários.",
   "implementar o algoritmo de ordenação topológica para hierarquizar os usuários por ordem de importância.",
   "executar o algoritmo de detecção de ciclos para identificar grupos fechados de amigos mais ativos."
  ],
  "answer": 1,
  "explanation": "Influência por número direto de conexões é o grau de centralidade: contar as arestas ligadas a cada vértice (B).",
  "optionExplanations": [
   "DFS/caminho mais longo não mede conexões diretas.",
   "Correta: grau de centralidade.",
   "Menor caminho mede distâncias, não nº de amigos.",
   "Ordenação topológica é para grafos dirigidos acíclicos.",
   "Ciclos não medem influência direta."
  ],
  "ano": 2025,
  "orgao": "IFPE",
  "cargo": "Técnico de Laboratório - Área Tecnologia da Informação (TAE)",
  "source": "Prova oficial IFPE 2025 — TAE, cargo 213 Técnico de Laboratório - Área Tecnologia da Informação, FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332), sem anuladas nas específicas; núcleo comum 1–30 idêntico ao do cargo 201 já importado (gabarito idêntico em 1–30) — não duplicado; caderno escaneado transcrito fielmente das páginas 11–20",
  "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/139165/funcern-2025-if-pe-tecnico-de-laboratorio-area-tecnologia-da-informacao-prova.pdf",
  "license": "Prova pública oficial",
  "origin": "prova-anterior"
 },
 {
  "id": "ifpe2025-tecnico-lab-ti-esp-044",
  "subject": "Sistemas Operacionais",
  "topic": "Linux — groupadd, chgrp e chmod 750",
  "banca": "FUNCERN",
  "level": "Médio/Técnico",
  "curso": "Informática",
  "difficulty": "Média",
  "question": "(IFPE 2025 — Técnico de Laboratório - Área Tecnologia da Informação (TAE), questão 44) Como responsável pelos laboratórios de informática da sua instituição, você precisa implementar uma estrutura de controle de acesso baseado em grupos de usuários para organizar adequadamente a estrutura de diretórios e permissões. A política de segurança estabelece três categorias distintas de usuários: (i) servidores docentes, (ii) servidores administrativos e (iii) alunos, cada um com níveis específicos de acesso aos recursos do sistema.\n\nobserve o seguinte cenário:\n- criar o grupo docentes;\n- criar o grupo administrativos;\n- criar o grupo alunos;\n- definir o grupo proprietário da pasta /home/docentes como docentes; e\n- configurar permissões 750 (rwxr-x---) para a pasta /home/docentes.\n\nConsiderando o cenário anterior, entende-se que, para a execução correta dessa tarefa, faz-se necessária a sequência de cinco comandos Linux, assim distribuídos:",
  "options": [
   "useradd docentes, useradd administrativos, useradd alunos, chown docentes /home/docentes, chmod 777 /home/docentes.",
   "groupadd docentes, groupadd administrativos, groupadd alunos, chown root:docentes /home/docentes, chmod 644 /home/docentes.",
   "addgroup docentes, addgroup administrativos, addgroup alunos, setfacl docentes /home/docentes, chmod 755 /home/docentes.",
   "groupmod docentes, groupmod administrativos, groupmod alunos, chgrp docentes /home/docentes, chmod 750 /home/docentes.",
   "groupadd docentes, groupadd administrativos, groupadd alunos, chgrp docentes /home/docentes, chmod 750 /home/docentes."
  ],
  "answer": 4,
  "explanation": "Criar grupos é groupadd; grupo proprietário da pasta é chgrp docentes; permissão pedida é chmod 750 (E).",
  "optionExplanations": [
   "useradd cria usuários e 777 libera tudo.",
   "chmod 644 não é 750.",
   "setfacl não define grupo proprietário e 755 não é 750.",
   "groupmod modifica grupo existente, não cria.",
   "Correta: groupadd ×3, chgrp, chmod 750."
  ],
  "ano": 2025,
  "orgao": "IFPE",
  "cargo": "Técnico de Laboratório - Área Tecnologia da Informação (TAE)",
  "source": "Prova oficial IFPE 2025 — TAE, cargo 213 Técnico de Laboratório - Área Tecnologia da Informação, FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332), sem anuladas nas específicas; núcleo comum 1–30 idêntico ao do cargo 201 já importado (gabarito idêntico em 1–30) — não duplicado; caderno escaneado transcrito fielmente das páginas 11–20",
  "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/139165/funcern-2025-if-pe-tecnico-de-laboratorio-area-tecnologia-da-informacao-prova.pdf",
  "license": "Prova pública oficial",
  "origin": "prova-anterior"
 },
 {
  "id": "ifpe2025-tecnico-lab-ti-esp-045",
  "subject": "Estruturas de Dados",
  "topic": "Pilhas — histórico do navegador",
  "banca": "FUNCERN",
  "level": "Médio/Técnico",
  "curso": "Informática",
  "difficulty": "Média",
  "question": "(IFPE 2025 — Técnico de Laboratório - Área Tecnologia da Informação (TAE), questão 45) Os navegadores web utilizam estruturas de dados tipo pilha (stack) para gerenciar o histórico de navegação e implementar as funcionalidades dos botões \"Voltar\" e \"Avançar\". Quando um usuário visita uma nova página, a atual é empilhada no histórico. O botão \"Voltar\" remove páginas da pilha atual, enquanto o botão \"Avançar\" utiliza uma pilha auxiliar de páginas acessadas antes de pressionar o botão \"Voltar\".\n\nCenário de navegação:\nUm usuário realizou a seguinte sequência complexa de ações:\n\nvisitou: home.com;\nnavegou para: noticias.com;\nnavegou para: esportes.com;\nnavegou para: tecnologia.com;\nclicou \"Voltar\" (retornou para esportes.com);\nclicou \"Voltar\" (retornou para noticias.com); e\nnavegou para uma nova página: educacao.com.\n\nConsiderando o comportamento das pilhas de histórico, a situação atual do navegador é",
  "options": [
   "usuário está em educacao.com e, ao clicar no botão \"Avançar\", vai para tecnologia.com",
   "usuário está em noticias.com e, ao clicar no botão \"Avançar\", vai para educacao.com",
   "usuário está em educacao.com e, ao clicar no botão \"Avançar\", vai para esportes.com",
   "usuário está em tecnologia.com e, ao clicar no botão \"Avançar\", vai para educacao.com",
   "usuário está em educacao.com e o botão \"Avançar\" está desabilitado"
  ],
  "answer": 4,
  "explanation": "Ao navegar para uma página nova (educacao.com) depois de voltar, a pilha de \"Avançar\" é limpa: usuário em educacao.com e Avançar desabilitado (E).",
  "optionExplanations": [
   "Nova navegação apaga o histórico de avanço.",
   "Usuário saiu de noticias.com para educacao.com.",
   "Avançar foi limpo pela nova navegação.",
   "Usuário não está em tecnologia.com.",
   "Correta: em educacao.com, Avançar desabilitado."
  ],
  "ano": 2025,
  "orgao": "IFPE",
  "cargo": "Técnico de Laboratório - Área Tecnologia da Informação (TAE)",
  "source": "Prova oficial IFPE 2025 — TAE, cargo 213 Técnico de Laboratório - Área Tecnologia da Informação, FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332), sem anuladas nas específicas; núcleo comum 1–30 idêntico ao do cargo 201 já importado (gabarito idêntico em 1–30) — não duplicado; caderno escaneado transcrito fielmente das páginas 11–20",
  "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/139165/funcern-2025-if-pe-tecnico-de-laboratorio-area-tecnologia-da-informacao-prova.pdf",
  "license": "Prova pública oficial",
  "origin": "prova-anterior"
 },
 {
  "id": "ifpe2025-tecnico-lab-ti-esp-046",
  "subject": "Programação Orientada a Objetos",
  "topic": "Java — herança, polimorfismo e abstração",
  "banca": "FUNCERN",
  "level": "Médio/Técnico",
  "curso": "Informática",
  "difficulty": "Média",
  "question": "(IFPE 2025 — Técnico de Laboratório - Área Tecnologia da Informação (TAE), questão 46) Na programação orientada a objetos, os conceitos de herança, polimorfismo e abstração são fundamentais para o desenvolvimento de sistemas bem estruturados. Compreender como esses pilares funcionam ajuda a evitar erros conceituais durante o desenvolvimento e testes.\n\nConsidere o seguinte código em Java:\n\nabstract class Veiculo {\n  protected String marca;\n  protected int ano;\n  public Veiculo(String marca, int ano) { this.marca = marca; this.ano = ano; }\n  public abstract void acelerar();\n  public abstract double calcularConsumo(double distancia);\n  public void ligar() { System.out.println(\"Veículo ligado\"); }\n}\nclass Carro extends Veiculo {\n  private int numeroPortas;\n  public Carro(String marca, int ano, int numeroPortas) { super(marca, ano); this.numeroPortas = numeroPortas; }\n  @Override public void acelerar() { System.out.println(\"Carro acelerando suavemente\"); }\n  @Override public double calcularConsumo(double distancia) { return distancia / 12.0; }\n}\nclass Motocicleta extends Veiculo {\n  private boolean temBau;\n  public Motocicleta(String marca, int ano, boolean temBau) { super(marca, ano); this.temBau = temBau; }\n  @Override public void acelerar() { System.out.println(\"Motocicleta acelerando rapidamente\"); }\n  @Override public double calcularConsumo(double distancia) { return distancia / 25.0; }\n}\n\nAnalisando o código apresentado anteriormente, a correta identificação dos conceitos de orientação a objetos aplicados corresponde a",
  "options": [
   "Herança: veículo herda de carro e motocicleta; Polimorfismo: método ligar() é igual em todas as classes; Abstração: todas as classes podem ser instanciadas diretamente.",
   "Herança: métodos acelerar() são copiados entre as classes; Polimorfismo: apenas ocorre quando há sobrecarga de métodos; Abstração: significa esconder todos os atributos como private.",
   "Herança: ocorre apenas entre classes concretas; Polimorfismo: método calcularConsumo() retorna sempre ao mesmo tipo; Abstração: é representada pelos construtores das classes.",
   "Herança: carro e motocicleta herdam de veículo; Polimorfismo: métodos acelerar() têm comportamentos diferentes nas subclasses; Abstração: classe veículo define interface comum sem implementação específica dos métodos abstratos.",
   "Herança: veículo é uma especialização de carro; Polimorfismo: todos os métodos devem ter exatamente a mesma implementação; Abstração: classes abstratas não podem ter métodos concretos."
  ],
  "answer": 3,
  "explanation": "Carro e Motocicleta estendem Veiculo (herança), sobrescrevem acelerar() com comportamentos distintos (polimorfismo) e Veiculo é abstrata com métodos abstratos (abstração) (D).",
  "optionExplanations": [
   "Herança está invertida e classe abstrata não se instancia.",
   "Polimorfismo aqui é sobrescrita, não só sobrecarga.",
   "Herança também parte de classe abstrata.",
   "Correta: herança, polimorfismo e abstração como no código.",
   "Veiculo é generalização; classe abstrata pode ter método concreto (ligar)."
  ],
  "ano": 2025,
  "orgao": "IFPE",
  "cargo": "Técnico de Laboratório - Área Tecnologia da Informação (TAE)",
  "source": "Prova oficial IFPE 2025 — TAE, cargo 213 Técnico de Laboratório - Área Tecnologia da Informação, FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332), sem anuladas nas específicas; núcleo comum 1–30 idêntico ao do cargo 201 já importado (gabarito idêntico em 1–30) — não duplicado; caderno escaneado transcrito fielmente das páginas 11–20",
  "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/139165/funcern-2025-if-pe-tecnico-de-laboratorio-area-tecnologia-da-informacao-prova.pdf",
  "license": "Prova pública oficial",
  "origin": "prova-anterior"
 },
 {
  "id": "ifpe2025-tecnico-lab-ti-esp-047",
  "subject": "Banco de Dados",
  "topic": "SQL — JOIN e WHERE",
  "banca": "FUNCERN",
  "level": "Médio/Técnico",
  "curso": "Informática",
  "difficulty": "Média",
  "question": "(IFPE 2025 — Técnico de Laboratório - Área Tecnologia da Informação (TAE), questão 47) Em um sistema acadêmico, é fundamental manter informações organizadas sobre estudantes, suas respectivas matrículas e disciplinas. A estrutura relacional permite consultas para extrair informações necessárias para relatórios e acompanhamento acadêmico.\n\nConsidere o seguinte modelo de banco de dados:\n\nestudante (id_estudante, nome, email, semestre_ingresso)\ndisciplina (id_disciplina, nome_disciplina, creditos, departamento)\nmatricula (id_matricula, id_estudante, id_disciplina, semestre_cursado, nota_final)\n\nUm coordenador acadêmico precisa gerar um relatório com os nomes dos estudantes que cursaram disciplinas do departamento de \"Ciência da Computação\" durante o semestre \"2024.1\".\n\nNeste contexto, a consulta SQL que retorna corretamente o relatório desejado pelo coordenador é",
  "options": [
   "SELECT e.nome FROM estudante e JOIN disciplina d ON e.id_estudante = d.id_disciplina WHERE d.departamento = 'Ciência da Computação' AND e.semestre_ingresso = '2024.1'",
   "SELECT d.nome_disciplina FROM disciplina d JOIN estudante e ON d.id_disciplina = e.id_estudante WHERE d.departamento = 'Ciência da Computação' AND e.semestre_ingresso = '2024.1'",
   "SELECT e.nome FROM estudante e JOIN matricula m ON e.id_estudante = m.id_estudante WHERE m.semestre_cursado = '2024.1' AND e.email LIKE '%computacao%'",
   "SELECT DISTINCT e.nome FROM estudante e WHERE e.id_estudante IN (SELECT m.id_estudante FROM matricula m WHERE m.semestre_cursado = '2024.1') AND e.semestre_ingresso = 'Ciência da Computação'",
   "SELECT e.nome FROM estudante e JOIN matricula m ON e.id_estudante = m.id_estudante JOIN disciplina d ON m.id_disciplina = d.id_disciplina WHERE d.departamento = 'Ciência da Computação' AND m.semestre_cursado = '2024.1'"
  ],
  "answer": 4,
  "explanation": "É preciso ligar estudante–matricula–disciplina e filtrar departamento e semestre_cursado (E).",
  "optionExplanations": [
   "Join direto estudante–disciplina não existe; usa semestre_ingresso.",
   "Retorna disciplina e join inválido.",
   "Filtra por e-mail, não por departamento.",
   "Compara semestre_ingresso com nome de departamento.",
   "Correta: joins via matricula + filtros certos."
  ],
  "ano": 2025,
  "orgao": "IFPE",
  "cargo": "Técnico de Laboratório - Área Tecnologia da Informação (TAE)",
  "source": "Prova oficial IFPE 2025 — TAE, cargo 213 Técnico de Laboratório - Área Tecnologia da Informação, FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332), sem anuladas nas específicas; núcleo comum 1–30 idêntico ao do cargo 201 já importado (gabarito idêntico em 1–30) — não duplicado; caderno escaneado transcrito fielmente das páginas 11–20",
  "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/139165/funcern-2025-if-pe-tecnico-de-laboratorio-area-tecnologia-da-informacao-prova.pdf",
  "license": "Prova pública oficial",
  "origin": "prova-anterior"
 },
 {
  "id": "ifpe2025-tecnico-lab-ti-esp-048",
  "subject": "Desenvolvimento Web",
  "topic": "JavaScript — validação de formulário",
  "banca": "FUNCERN",
  "level": "Médio/Técnico",
  "curso": "Informática",
  "difficulty": "Fácil",
  "question": "(IFPE 2025 — Técnico de Laboratório - Área Tecnologia da Informação (TAE), questão 48) O JavaScript, em páginas HTML, oferece diversas funcionalidades para interação dinâmica com elementos de formulários web. A manipulação de valores de campos e a exibição de feedback ao usuário são recursos fundamentais no desenvolvimento front-end.\n\nConsidere o código seguinte:\n\n<!DOCTYPE html>\n<html>\n<head><title>Sistema de Contato</title></head>\n<body>\n  <h2>Fale Conosco</h2>\n  <form id=\"formContato\">\n    <input type=\"text\" id=\"campoA\" placeholder=\"Seu nome\">\n    <input type=\"email\" id=\"campoB\" placeholder=\"Seu e-mail\">\n    <input type=\"text\" id=\"campoC\" placeholder=\"Assunto\">\n    <button type=\"button\" onclick=\"executarOperacao()\">Processar</button>\n  </form>\n  <div id=\"resultado\"></div>\n</body>\n<script>\nfunction executarOperacao() {\n  const valorA = document.getElementById(\"campoA\").value;\n  const valorB = document.getElementById(\"campoB\").value;\n  const valorC = document.getElementById(\"campoC\").value;\n  if (valorA === \"\" || valorB === \"\" || valorC === \"\") {\n    document.getElementById(\"resultado\").innerHTML = \"Operação não pode ser concluída!\";\n    return false;\n  }\n  document.getElementById(\"resultado\").innerHTML = \"Operação concluída com êxito!\";\n  return true;\n}\n</script>\n</html>\n\nCom base no exposto, o comportamento principal do código anterior é",
  "options": [
   "a concatenação dos valores dos três campos exibindo o resultado completo na div de resultado.",
   "a verificação se os três campos de entrada contêm dados antes de exibir uma mensagem de confirmação ou erro.",
   "o cálculo da soma dos valores numéricos inseridos nos campos mostrando o total na tela.",
   "a formatação dos dados inseridos aplicando máscaras específicas para nome, email e assunto.",
   "o envio dos dados do formulário via Jquery para o servidor aguardando resposta de confirmação."
  ],
  "answer": 1,
  "explanation": "O código só verifica se algum dos três campos está vazio e exibe mensagem de erro ou de êxito (B).",
  "optionExplanations": [
   "Não há concatenação dos valores.",
   "Correta: validação de campos vazios + mensagem.",
   "Não há soma numérica.",
   "Não há máscaras de formatação.",
   "Não há envio ao servidor nem jQuery."
  ],
  "ano": 2025,
  "orgao": "IFPE",
  "cargo": "Técnico de Laboratório - Área Tecnologia da Informação (TAE)",
  "source": "Prova oficial IFPE 2025 — TAE, cargo 213 Técnico de Laboratório - Área Tecnologia da Informação, FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332), sem anuladas nas específicas; núcleo comum 1–30 idêntico ao do cargo 201 já importado (gabarito idêntico em 1–30) — não duplicado; caderno escaneado transcrito fielmente das páginas 11–20",
  "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/139165/funcern-2025-if-pe-tecnico-de-laboratorio-area-tecnologia-da-informacao-prova.pdf",
  "license": "Prova pública oficial",
  "origin": "prova-anterior"
 },
 {
  "id": "ifpe2025-tecnico-lab-ti-esp-049",
  "subject": "Redes de Computadores",
  "topic": "NGINX — proxy reverso e HTTPS",
  "banca": "FUNCERN",
  "level": "Médio/Técnico",
  "curso": "Informática",
  "difficulty": "Difícil",
  "question": "(IFPE 2025 — Técnico de Laboratório - Área Tecnologia da Informação (TAE), questão 49) O servidor web NGINX é amplamente utilizado para configuração de proxy reverso, balanceamento de carga, terminação SSL e redirecionamento de tráfego. Sua flexibilidade permite configurar múltiplas aplicações e portas de forma eficiente.\n\nObserve o seguinte arquivo de configuração do NGINX:\n\nserver {\n  listen 80;\n  server_name www.seudominio.com.br;\n  return 301 https://$server_name$request_uri;\n}\nserver {\n  listen 443 ssl;\n  server_name www.seudominio.com.br;\n  ssl_certificate /etc/ssl/certs/seudominio.crt;\n  ssl_certificate_key /etc/ssl/private/seudominio.key;\n  location / {\n    root /var/www/html;\n    index index.html;\n    try_files $uri $uri/ =404;\n  }\n  location /api/ {\n    proxy_pass http://localhost:2025/;\n    proxy_set_header Host $host;\n    proxy_set_header X-Real-IP $remote_addr;\n  }\n  location /db-admin/ {\n    proxy_pass http://localhost:5432/;\n    proxy_set_header Host $host;\n  }\n}\n\nConsiderando a análise da configuração apresentada anteriormente, é possível afirmar que",
  "options": [
   "o servidor está configurado para balanceamento de carga entre três aplicações diferentes, rodando nas portas 80, 2025 e 5432 simultaneamente.",
   "o servidor redireciona tráfego HTTP (porta 80) para HTTPS (porta 443), serve arquivos estáticos na raiz e faz proxy para backend na porta 2025 e administração de banco na porta 5432.",
   "a configuração permite acesso direto ao banco de dados PostgreSQL através da URL /db-admin/, o que é uma prática de segurança recomendada para produção.",
   "o certificado SSL está configurado apenas para a porta 80, enquanto a porta 443 opera sem criptografia para melhor performance.",
   "o proxy_pass na location /api/ está incorreto, pois deveria apontar para a porta 443 em vez da porta 2025 para manter consistência com HTTPS."
  ],
  "answer": 1,
  "explanation": "A porta 80 redireciona 301 para HTTPS; a 443 serve estáticos na raiz e faz proxy /api/→2025 e /db-admin/→5432 (B).",
  "optionExplanations": [
   "Não há upstream/balanceamento configurado.",
   "Correta: redirect HTTP→HTTPS, estáticos e proxies.",
   "Expor administração de banco não é prática recomendada.",
   "SSL está na 443 (listen 443 ssl), não na 80.",
   "Proxy para backend interno em HTTP é o desenho normal."
  ],
  "ano": 2025,
  "orgao": "IFPE",
  "cargo": "Técnico de Laboratório - Área Tecnologia da Informação (TAE)",
  "source": "Prova oficial IFPE 2025 — TAE, cargo 213 Técnico de Laboratório - Área Tecnologia da Informação, FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332), sem anuladas nas específicas; núcleo comum 1–30 idêntico ao do cargo 201 já importado (gabarito idêntico em 1–30) — não duplicado; caderno escaneado transcrito fielmente das páginas 11–20",
  "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/139165/funcern-2025-if-pe-tecnico-de-laboratorio-area-tecnologia-da-informacao-prova.pdf",
  "license": "Prova pública oficial",
  "origin": "prova-anterior"
 },
 {
  "id": "ifpe2025-tecnico-lab-ti-esp-050",
  "subject": "Programação",
  "topic": "Python — listas e compreensão de saída",
  "banca": "FUNCERN",
  "level": "Médio/Técnico",
  "curso": "Informática",
  "difficulty": "Média",
  "question": "(IFPE 2025 — Técnico de Laboratório - Área Tecnologia da Informação (TAE), questão 50) As estruturas de dados são fundamentais na programação, e as listas em Python oferecem flexibilidade e métodos poderosos para manipulação de dados. Compreender como otimizar operações com listas é essencial para desenvolver algoritmos eficientes.\n\nAnalise o seguinte código Python que manipula uma estrutura de dados complexa:\n\ndef processar_dados(matriz):\n    resultado = []\n    for linha in matriz:\n        temp = []\n        for elemento in linha:\n            if isinstance(elemento, (int, float)) and elemento > 0:\n                temp.append(elemento ** 2)\n            elif isinstance(elemento, str) and len(elemento) > 3:\n                temp.append(elemento.upper())\n        if len(temp) >= 2:\n            resultado.append(temp)\n    return resultado\n\ndados = [\n    [2, \"python\", -1, \"ai\"],\n    [\"a\", 3, \"javascript\", 0],\n    [4, \"html\", \"css\", 5],\n    [-2, \"b\", 1]\n]\n\nsaida = processar_dados(dados)\nprint(saida)\n\nCom base na análise realizada, é correto afirmar que a saída do código é",
  "options": [
   "[[4, 'PYTHON', 1, 'AI'], [9, 'JAVASCRIPT'], [16, 'HTML', 'CSS', 25], [4, 1]]",
   "[['PYTHON'], ['JAVASCRIPT'], ['HTML', 'CSS']]",
   "[[4, 'PYTHON'], [9, 'JAVASCRIPT'], [16, 'HTML', 'CSS', 25]]",
   "[[2, -1], [3, 0], [4, 5], [-2, 1]]",
   "[]"
  ],
  "answer": 2,
  "explanation": "Positivos são elevados ao quadrado, strings com mais de 3 letras viram maiúsculas e linhas com menos de 2 itens são descartadas: [[4,'PYTHON'],[9,'JAVASCRIPT'],[16,'HTML','CSS',25]] (C). A última linha gera só [1] e sai.",
  "optionExplanations": [
   "Inclui -1/'ai' e a última linha, que são filtrados.",
   "Omite os números ao quadrado.",
   "Correta: filtro + quadrado + upper + len>=2.",
   "Mantém valores originais sem transformar.",
   "Há linhas válidas, saída não é vazia."
  ],
  "ano": 2025,
  "orgao": "IFPE",
  "cargo": "Técnico de Laboratório - Área Tecnologia da Informação (TAE)",
  "source": "Prova oficial IFPE 2025 — TAE, cargo 213 Técnico de Laboratório - Área Tecnologia da Informação, FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332), sem anuladas nas específicas; núcleo comum 1–30 idêntico ao do cargo 201 já importado (gabarito idêntico em 1–30) — não duplicado; caderno escaneado transcrito fielmente das páginas 11–20",
  "sourceUrl": "https://arquivos.qconcursos.com/prova/arquivo_prova/139165/funcern-2025-if-pe-tecnico-de-laboratorio-area-tecnologia-da-informacao-prova.pdf",
  "license": "Prova pública oficial",
  "origin": "prova-anterior"
 }
];
window.GameGuessAcademyBankIfpe2025TecnicoLabTiEsp = { questions };
const v5 = window.GameGuessAcademyContentV5;
if (v5 && Array.isArray(v5.questions)) v5.questions.push(...questions);
})();
