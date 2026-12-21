// Banco IFPE 2025 — FUNCERN, TAE (Edital REI/IFPE nº 039/2025), cargo 211
// Técnico de Laboratório — Área Redes de Computadores (TAE) (nível médio/técnico), prova de 50 questões aplicada em
// 26/10/2025. Importadas SÓ as 19 questões de Conhecimentos Específicos
// (31–50) aproveitáveis (questões 31, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50): o núcleo comum 1–30 do nível
// médio/técnico já importado pelo cargo 201 (Assistente em Administração),
// gabarito idêntico em 1–30 — não duplicado. Gabarito oficial FINAL
// pós-recursos da FUNCERN, publicado em 05/11/2025
// (IFPE_TAE_Gab_Oficial_PosRec.pdf, funcern.br/documents/2332);
// específicas 31–50 = BXDACCEBDAADEEDADBAC.
// Exclusões: Q32: anulada no gabarito oficial final pós-recursos (X).
// Caderno oficial divulgado pela FUNCERN na página
// funcern.br/concursos/ifpe-tae-2025 (pasta pública "Cadernos de Provas" no
// Google Drive, arquivo "211 - TÉCNICO DE LABORATÓRIO - ÁREA REDES DE COMPUTADORES.pdf"); transcrição conferida questão a
// questão contra o gabarito final.
// Vínculo PE 2027: específicas de cargo TAE de instituto federal em
// Pernambuco, no padrão FUNCERN esperado para IFPE/UFPE/UPE e órgãos de PE.
// Explicações próprias do Game Guess.
(() => {
  'use strict';
  const questions =   [
        {
              "id": "ifpe2025-tecnico-lab-redes-computadores-esp-031",
              "subject": "Informática",
              "topic": "Redes — mapeamento/teste de cabos",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Médio",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Redes de Computadores (TAE), questão 31) Uma atividade comum na manutenção de redes de computadores de uma empresa é o mapeamento de cabos e a sua identificação. Um equipamento testador de cabos pode ser utilizado para esta tarefa. O procedimento mais rápido normalmente envolve:",
              "options": [
                    "desconectar os cabos um a um e interligar ambas as extremidades aos componentes do testador, com firmeza, para identificar com o aparelho se há ou não problemas.",
                    "conectar um gerador de sinal ao cabo e utilizar um receptor indutivo para determinar, com precisão, onde se localiza a outra extremidade do cabo, dentre os terminais.",
                    "medir a qualidade do sinal transmitido pelos computadores com o testador para averiguar, com clareza, se há ou não ausência de ruído além dos limites toleráveis.",
                    "isolar os dispositivos um a um para verificar com o testador, de forma sistemática, se há ou não danos à fiação, ao longo de todo o trajeto do cabeamento instalado.",
                    "analisar previamente a malha de transmissão do sinal para identificar, com certeza, se há problemas nos contatos e fios, pela avaliação da integridade estrutural do cabo."
              ],
              "answer": 1,
              "explanation": "Gerador de sinal + receptor indutivo (tone tracer) localiza a outra extremidade do cabo (B).",
              "optionExplanations": [
                    "Desconectar um a um é o procedimento lento.",
                    "Correta: rastreamento por tom indutivo.",
                    "Medir ruído não mapeia extremidades.",
                    "Isolar dispositivos não identifica o cabo.",
                    "Análise estrutural não localiza a ponta."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Redes de Computadores (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 211 Técnico de Laboratório — Área Redes de Computadores (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1ProuwBJGFNOFVklvCJyoPUH95xWqOJTu/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-redes-computadores-esp-033",
              "subject": "Informática",
              "topic": "DNS — propagação e TTL",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Médio",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Redes de Computadores (TAE), questão 33) Um administrador de rede realizou alterações relativas a um domínio, no site “https://registro.br”. Neste contexto,",
              "options": [
                    "é necessário atualizar os parâmetros de Time to Live (TTL) nas configurações de Domain Name System (DNS) do servidor, visando permitir que as alterações possam ser recebidas corretamente e em um tempo razoável.",
                    "é viável provocar o início dos processos de difusão de alterações, visto que existe uma forma direta para sinalizar aos servidores que busquem por atualizações, sempre que um novo dado é inserido nos sistemas.",
                    "é incoerente pensar em diferentes tempos de propagação, pois não existem tipos diferentes de registros de Domain Name System (DNS), com todos seguindo a mesma estrutura interna e o mesmo tipo padronizado.",
                    "é possível levar até 24h para que as alterações sejam transmitidas e conhecidas em toda a internet, pois este é o tempo máximo esperado para a propagação de informações de Domain Name System (DNS).",
                    "é indiferente considerar a presença de caches de Domain Name System (DNS), pois as estruturas locais onde os servidores guardam tais informações não afetam o tempo real de propagação, que é regido por outros fatores."
              ],
              "answer": 3,
              "explanation": "Alteração de domínio pode levar até 24h para propagar por caches/TTL (D).",
              "optionExplanations": [
                    "TTL não se atualiza para acelerar recepção assim.",
                    "Não há sinalização direta de difusão aos servidores.",
                    "Existem tipos de registro e tempos distintos.",
                    "Correta: propagação DNS pode levar até 24h.",
                    "Cache afeta diretamente o tempo de propagação."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Redes de Computadores (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 211 Técnico de Laboratório — Área Redes de Computadores (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1ProuwBJGFNOFVklvCJyoPUH95xWqOJTu/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-redes-computadores-esp-034",
              "subject": "Informática",
              "topic": "Redes — topologias",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Fácil",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Redes de Computadores (TAE), questão 34) Um gestor de uma empresa solicitou a definição de uma topologia de rede local, a ser implementada em um cenário simples, de rede local. Neste caso, é correto afirmar que a topologia em",
              "options": [
                    "estrela goza de muita popularidade, pois é robusta e permite gerenciamento fácil, embora possua como fragilidade um ou poucos pontos de falha.",
                    "barramento possui alto desempenho e é muito simples de implementar, embora tenha como limitação um alto custo e sensibilidade ao ruído do meio externo.",
                    "anel dispõe de facilidade de expansão e redundância nos caminhos, embora apresente a desvantagem de ponto único de falha e colisões na transmissão.",
                    "malha desfruta de alta escalabilidade e permite gerenciamento segmentado, embora apresente baixa confiabilidade e não possua boa redundância.",
                    "árvore tem alta redundância e confiabilidade na sua estrutura, embora exija uma alta complexidade e também um elevado custo de implantação."
              ],
              "answer": 0,
              "explanation": "Estrela é popular, robusta e fácil de gerenciar, com ponto central de falha (A).",
              "optionExplanations": [
                    "Correta: características da estrela.",
                    "Barramento não é alto desempenho nem caro assim.",
                    "Anel não tem redundância simples de caminhos.",
                    "Malha tem boa redundância/confiabilidade.",
                    "Árvore não é alta redundância."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Redes de Computadores (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 211 Técnico de Laboratório — Área Redes de Computadores (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1ProuwBJGFNOFVklvCJyoPUH95xWqOJTu/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-redes-computadores-esp-035",
              "subject": "Informática",
              "topic": "Switches camada 2 — loops e spanning tree",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Médio",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Redes de Computadores (TAE), questão 35) Uma situação comum na montagem de uma rede local é a interligação de dois equipamentos de chaveamento (switches) entre si, por mais de um cabo de rede. Os aparelhos são gerenciáveis, trabalhando na camada 2. Essa prática",
              "options": [
                    "possibilita criar conflitos que deverão ser evitados pelo emprego de máscaras de rede corretamente planejadas, de modo a formar sub-redes independentes e interligadas.",
                    "permite aumentar a confiabilidade pois cria redundância direta, é simples de ser realizada e funciona de forma automática, sem configurações adicionais.",
                    "leva naturalmente à criação de caminhos circulares, que exigem o uso de protocolos adequados para evitar problemas, com base em algoritmos de spanning tree.",
                    "torna a rede mais suscetível a problemas de segurança, visto que um maior número de caminhos expande a área de ataque, que está disponível a potenciais invasores.",
                    "introduz redundância nos canais de comunicação, aumentando o paralelismo e o desempenho, independentemente dos protocolos de comunicação utilizados na rede."
              ],
              "answer": 2,
              "explanation": "Dois cabos entre switches criam loop camada 2, exigindo spanning tree (C).",
              "optionExplanations": [
                    "Máscara de rede é camada 3, não resolve loop L2.",
                    "Sem protocolo, loop gera tempestade de broadcast.",
                    "Correta: caminhos circulares pedem STP.",
                    "Problema central é loop, não área de ataque.",
                    "Paralelismo exige agregação configurada (LACP)."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Redes de Computadores (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 211 Técnico de Laboratório — Área Redes de Computadores (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1ProuwBJGFNOFVklvCJyoPUH95xWqOJTu/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-redes-computadores-esp-036",
              "subject": "Informática",
              "topic": "Equipamentos de rede — roteador",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Fácil",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Redes de Computadores (TAE), questão 36) Uma empresa demandou a escolha de equipamentos de rede local para montagem da sua infraestrutura. Considerando tais equipamentos, um técnico de redes bem treinado sabe, corretamente, que:",
              "options": [
                    "um ponto de acesso é conhecido por conectar dispositivos na mesma rede cabeada, interligando-os em uma topologia no padrão estrela.",
                    "um switch é o responsável por interconectar computadores na mesma rede, enviando todo o tráfego incidente para todas as suas demais portas.",
                    "um roteador se caracteriza por permitir a conexão entre redes diferentes, direcionando os pacotes para dentro ou para fora de uma rede, em função dos seus destinos.",
                    "um hub é o ator que interconecta uma rede com fio a uma coleção de dispositivos sem fio, realizando a interligação entre meios de transmissão distintos.",
                    "um repetidor é conhecido por integrar dispositivos, sendo capaz de fazer envio seletivo de dados para a porta correta, em função do seu destinatário."
              ],
              "answer": 2,
              "explanation": "Roteador conecta redes diferentes e direciona pacotes pelo destino (C).",
              "optionExplanations": [
                    "Ponto de acesso liga sem fio à rede cabeada.",
                    "Enviar a todas as portas é hub, não switch.",
                    "Correta: função do roteador.",
                    "Hub não interliga fio/sem fio.",
                    "Envio seletivo por destinatário é switch."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Redes de Computadores (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 211 Técnico de Laboratório — Área Redes de Computadores (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1ProuwBJGFNOFVklvCJyoPUH95xWqOJTu/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-redes-computadores-esp-037",
              "subject": "Informática",
              "topic": "Ethernet — Fast e Gigabit",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Fácil",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Redes de Computadores (TAE), questão 37) Ao considerar e discutir opções de tecnologias de transmissão em redes locais (Ethernet, Fast Ethernet e Gigabit Ethernet), para aquisição e expansão da malha existente, um técnico de redes, agindo corretamente",
              "options": [
                    "sabe que a tecnologia Ethernet ainda é amplamente difundida e pode ser facilmente encontrada em várias empresas, trabalhando a partir de 1000 megabits por segundo.",
                    "possui o conhecimento que a tecnologia Fast Ethernet é superior a uma rede baseada em Gigabit Ethernet, por trabalhar a uma velocidade 10 vezes maior.",
                    "compreende que deve selecionar equipamentos de uma maneira uniforme, pois as novas tecnologias podem não ser compatíveis com as anteriores.",
                    "percebe que deve se preocupar principalmente em adquirir tecnologias cada vez mais rápidas, sem considerar o tipo do cabeamento já estabelecido no local.",
                    "entende que a tecnologia Gigabit Ethernet trabalha a uma taxa de 1000 megabits por segundo, exigindo cabeamento melhor do que as tecnologias anteriores."
              ],
              "answer": 4,
              "explanation": "Gigabit Ethernet é 1000 Mbps e exige cabeamento melhor (E).",
              "optionExplanations": [
                    "Ethernet clássica é 10 Mbps.",
                    "Fast (100) é 10× menor que Gigabit.",
                    "Ethernet é retrocompatível entre gerações.",
                    "Cabeamento limita a velocidade alcançável.",
                    "Correta: 1000 Mbps com cabeamento adequado."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Redes de Computadores (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 211 Técnico de Laboratório — Área Redes de Computadores (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1ProuwBJGFNOFVklvCJyoPUH95xWqOJTu/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-redes-computadores-esp-038",
              "subject": "Informática",
              "topic": "Cabeamento — fibra óptica longa distância",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Fácil",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Redes de Computadores (TAE), questão 38) Um gestor de uma instituição pediu uma avaliação sobre as possibilidades de cabeamento de rede, visando a expansão da rede local e a sua interconexão direta com uma filial no interior do estado, a 20 km de distância. Neste cenário, é correto afirmar que",
              "options": [
                    "os cabos de rede coaxiais possuem um trançamento interno que ajuda a cancelar o ruído eletromagnético, gerado, por exemplo, por fontes de sinal que são externas ao cabo.",
                    "as redes baseadas em fibra óptica são a melhor escolha para levar o sinal ao interior, por permitir transmissão rápida em longas distâncias, sem perda importante de qualidade.",
                    "os cabos com par trançado que possuem falha no processo de crimpagem de um único par de fios terão a transmissão prejudicada, seja a 10, a 100 ou 1000 megabit/s.",
                    "as redes com cabos comuns Unshielded Twisted Pair (UTP) normalmente possuem uma malha externa aos fios, para proteger os dados transmitidos de interferências externas.",
                    "os cabos com par trançado que possuem malha metálica apresentam ótimo custo-benefício e facilidade de instalação, por serem mais flexíveis e mais baratos."
              ],
              "answer": 1,
              "explanation": "Para 20 km, fibra óptica transmite rápido e com pouca perda (B).",
              "optionExplanations": [
                    "Coaxial não tem trançamento interno.",
                    "Correta: fibra para longa distância.",
                    "Falha num par nem sempre derruba 10/100.",
                    "UTP é sem malha (unshielded).",
                    "Blindado é mais rígido e caro."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Redes de Computadores (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 211 Técnico de Laboratório — Área Redes de Computadores (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1ProuwBJGFNOFVklvCJyoPUH95xWqOJTu/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-redes-computadores-esp-039",
              "subject": "Informática",
              "topic": "Gerenciamento de rede — SNMP",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Médio",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Redes de Computadores (TAE), questão 39) Um setor de uma instituição apresenta diversos problemas com sobrecarga de trabalho. Os funcionários estão desmotivados, pois percebem que seu papel se transformou em uma rotina reativa de \"apagar incêndios\": não conseguem obter facilmente informações para gerir corretamente a rede e agir preventivamente. Um técnico em redes foi convidado a planejar como reverter essa situação. Com base nos seus conhecimentos de protocolos de aplicação, este contexto:",
              "options": [
                    "convida à efetiva adoção, configuração e uso de um servidor Simple Network Time Protocol (SNTP) na rede, que permitirá difundir e manter atualizados os dados e registros sobre a fonte de verdade da rede, bem como arquivos com boas práticas de gestão da infraestrutura.",
                    "enseja a proativa implantação, treinamento e emprego de um servidor Dynamic Host Configuration Protocol (DHCP), que permitirá automatizar tarefas ligadas à monitoração e ao registro de uso dos ativos de rede, economizando tempo e simplificando o gerenciamento.",
                    "solicita a imediata integração, ajuste e aplicação de um servidor File Transfer Protocol (FTP), que permitirá implantar a troca segura de arquivos sensíveis no ambiente computacional, agilizando a obtenção de arquivos para atualizações de segurança das máquinas.",
                    "demanda a correta instalação, configuração e uso de um servidor Simple Network Management Protocol (SNMP) na rede, que permitirá registrar eventos relativos ao uso de recursos e seu consumo, viabilizando uma gestão proativa da sua infraestrutura e de seus ativos.",
                    "requer a tempestiva instalação, ajuste e configuração de um servidor Simple Mail Transfer Protocol (SMTP), que permitirá manter sincronizados os dados de dispositivos da rede, facilitando uma monitoração eficiente dos equipamentos e serviços presentes no ambiente."
              ],
              "answer": 3,
              "explanation": "SNMP registra eventos/uso de recursos e viabiliza gestão proativa (D).",
              "optionExplanations": [
                    "SNTP sincroniza relógio.",
                    "DHCP distribui endereços IP.",
                    "FTP transfere arquivos, sem segurança nativa.",
                    "Correta: protocolo de gerenciamento de rede.",
                    "SMTP envia e-mail."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Redes de Computadores (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 211 Técnico de Laboratório — Área Redes de Computadores (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1ProuwBJGFNOFVklvCJyoPUH95xWqOJTu/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-redes-computadores-esp-040",
              "subject": "Informática",
              "topic": "Diagnóstico de rede — traceroute",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Médio",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Redes de Computadores (TAE), questão 40) Um usuário de uma instituição reclamou ao time de suporte de rede, que não conseguia utilizar um servidor web no endereço http://servidor.com.br, externo à sua instituição, por estar \"lento demais ou sem funcionar\". Sabe-se que, em uma situação normal, este servidor deveria estar funcionando e acessível. O funcionário responsável deve diagnosticar o defeito e apresentar uma solução. Neste caso, o funcionário responsável:",
              "options": [
                    "poderá usar o comando traceroute (ou então o tracert, no windows), para determinar se existe uma rota disponível até a máquina de destino, verificando se ela responde adequadamente ou não, às suas requisições Internet Control Message Protocol (ICMP).",
                    "terá a opção de enviar um pacote do Internet Control Message Protocol (ICMP) usando o comando \"ping\", a uma porta aleatória do servidor, de modo a determinar se o trajeto até o serviço que roda na porta indicada está ativo, disponível e respondendo.",
                    "escolherá empregar um cliente Representational State Transfer (REST), capaz de enviar pedidos ao servidor e mapear o tempo de resposta entre cada salto, no caminho ao servidor desejado. Isso permitirá depurar o trajeto pela análise das latências nos tempos de resposta.",
                    "solicitará ao usuário que atualize seus certificados digitais para incluir a cadeia de confiança que reconhecerá o certificado do servidor externo. Isso permitirá que a sua máquina possa se comunicar corretamente por meio de um protocolo seguro.",
                    "executará uma análise de desempenho diretamente no terminal do computador que hospeda o servidor web, visando aferir seus tempos de resposta e entender se o atraso alegado pelo usuário faz sentido neste cenário particular."
              ],
              "answer": 0,
              "explanation": "Traceroute/tracert mostra a rota e onde a resposta falha (A).",
              "optionExplanations": [
                    "Correta: diagnóstico de rota até o destino.",
                    "Ping não usa porta aleatória nem traça rota.",
                    "REST não mapeia saltos da rota.",
                    "Certificado não explica lentidão/sem funcionamento.",
                    "Servidor externo não é acessível no terminal local."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Redes de Computadores (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 211 Técnico de Laboratório — Área Redes de Computadores (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1ProuwBJGFNOFVklvCJyoPUH95xWqOJTu/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-redes-computadores-esp-041",
              "subject": "Informática",
              "topic": "Endereçamento IP — classes A, B e C",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Médio",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Redes de Computadores (TAE), questão 41) Considere o modelo Open Systems Interconnection Model (modelo OSI) e os protocolos TCP/IP (Transmission Control Protocol/Internet Protocol), com sua subdivisão original de classes de IPs em faixas \"A\", \"B\" e \"C\". É correto afirmar que neste contexto",
              "options": [
                    "havia um grande desperdício na reserva de endereços IP válidos, devido aos formatos rígidos relativos a estas classes. Este problema foi resolvido com máscaras de sub-rede.",
                    "existia uma quantidade imensa de endereços IP disponíveis, pois com quatro bytes é possível ter até cerca de quatro bilhões de valores diferentes. Não havia problemas de alocação.",
                    "ocorria uma dificuldade imensa no gerenciamento dos setores de uma instituição, porque era relativamente fácil separar departamentos, mas era complexo identificá-los adequadamente.",
                    "acontecia a possibilidade de problemas graves de segurança, visto que era muito simples implementar políticas específicas, mas a monitoração se tornava complexa e desafiadora.",
                    "surgiam domínios de broadcast muito grandes, o que permitia um volume alto de pacotes, mas dentro de limites gerenciáveis e controlados, sem maiores consequências para a rede."
              ],
              "answer": 0,
              "explanation": "Classes rígidas desperdiçavam endereços; máscaras de sub-rede/CIDR resolveram (A).",
              "optionExplanations": [
                    "Correta: desperdício das classes fixas.",
                    "Havia problema sério de alocação.",
                    "Gerenciar setores não era o problema central.",
                    "Segurança não era o efeito das classes.",
                    "Broadcast grande tinha consequências sérias."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Redes de Computadores (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 211 Técnico de Laboratório — Área Redes de Computadores (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1ProuwBJGFNOFVklvCJyoPUH95xWqOJTu/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-redes-computadores-esp-042",
              "subject": "Informática",
              "topic": "Sistemas operacionais — winget e apt",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Médio",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Redes de Computadores (TAE), questão 42) Um computador de uma empresa com Windows e Linux, que possui diversos programas instalados, passa por manutenção preventiva. Neste contexto, é correto afirmar que o comando iniciado por",
              "options": [
                    "winget pode ser utilizado para instalação, gestão e atualização de softwares no linux, possuindo comandos para listagem, busca, atualização e remoção de programas, entre outros.",
                    "sudo apt update inicia o procedimento de atualização dos softwares no linux, substituindo as versões antigas dos executáveis pelas versões mais novas, com melhorias e correções.",
                    "sudo apt upgrade inicia o procedimento de atualização do catálogo local no linux, o qual indica quais são as versões disponíveis, nos servidores de pacotes de software cadastrados.",
                    "winget install pode ser utilizado, na linha de comando do Windows 11, para realizar a instalação direta do software indicado, a partir dos repositórios correspondentes.",
                    "sudo apt autoclean é capaz de realizar uma varredura em disco no WSL do Windows 11, identificando e removendo arquivos temporários desnecessários, que estão nas pastas de usuários."
              ],
              "answer": 3,
              "explanation": "winget install instala software no Windows 11 a partir dos repositórios (D).",
              "optionExplanations": [
                    "winget é do Windows, não do Linux.",
                    "apt update só atualiza o catálogo.",
                    "apt upgrade instala as atualizações.",
                    "Correta: gerenciador de pacotes do Windows.",
                    "autoclean limpa cache de pacotes .deb."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Redes de Computadores (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 211 Técnico de Laboratório — Área Redes de Computadores (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1ProuwBJGFNOFVklvCJyoPUH95xWqOJTu/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-redes-computadores-esp-043",
              "subject": "Informática",
              "topic": "Diagnóstico Linux — ip route",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Médio",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Redes de Computadores (TAE), questão 43) Um técnico de redes é destacado para substituir a placa de rede de uma máquina, que possui um sistema baseado em Linux, em um órgão do Governo Federal do Brasil. Sabe-se que o gateway padrão tem o endereço 192.168.1.1 e o órgão possui várias centenas de equipamentos. A máscara de sub-rede é: 255.255.254.0 (Classless Inter-Domain Routing CIDR /23). Durante a instalação, o técnico executa os comandos listados a seguir. 1) ip route 2) ping 192.168.1.10 3) ping 8.8.8.8 4) ping google.com 5) traceroute google.com Neste caso, o técnico está",
              "options": [
                    "disparando o comando 2) com o intuito de avaliar se é possível atingir uma máquina externa à rede, com sucesso, por uma das rotas possíveis definidas a critério do roteador interno.",
                    "acionando o comando 3) para tentar descobrir se existe resposta do gateway padrão da rede, com que tempo de retorno esta resposta chega e se há algum problema de configuração.",
                    "utilizando o comando 4) para avaliar o desempenho da comunicação interna à instituição, verificando o tempo de cada enlace até atingir o servidor externo, que é identificado pelo Domain Name System (DNS).",
                    "executando o comando 5) com o propósito de determinar se o servidor Dynamic Host Configuration Protocol (DHCP) interno está ativo e atribuindo corretamente as informações de sua competência aos equipamentos.",
                    "empregando o comando 1) com o objetivo de estudar a tabela de roteamento e verificar se o tráfego é direcionado, por padrão, contra o gateway principal, definido para a rede."
              ],
              "answer": 4,
              "explanation": "ip route mostra a tabela de roteamento e a rota padrão via gateway (E).",
              "optionExplanations": [
                    "192.168.1.10 é máquina interna da /23.",
                    "8.8.8.8 é externo, não o gateway.",
                    "Ping não mostra tempo de cada enlace.",
                    "Traceroute não testa servidor DHCP.",
                    "Correta: tabela de rotas e gateway padrão."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Redes de Computadores (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 211 Técnico de Laboratório — Área Redes de Computadores (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1ProuwBJGFNOFVklvCJyoPUH95xWqOJTu/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-redes-computadores-esp-044",
              "subject": "Informática",
              "topic": "Assinatura digital — autenticidade de PDF",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Médio",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Redes de Computadores (TAE), questão 44) Um sistema de processo eletrônico exige o registro de documentos em formato Portable Document Format (PDF), que foram verificados em relação aos originais e autenticados pelos funcionários da empresa, seguindo um procedimento padronizado e uniforme. Nesse sentido, é correto afirmar que:",
              "options": [
                    "uma situação hipotética de risco à integridade que precisa ser gerida é a possibilidade de adulteração de um documento, após a sua assinatura digital ter sido realizada, uma vez que não é possível identificar alterações no documento assinado após a sua adulteração.",
                    "uma necessidade comum que tem que ser considerada é a assinatura múltipla de documentos, o que geralmente exige guardar diversas versões do mesmo arquivo PDF.",
                    "um requisito interno provável que deve ser previsto e suportado é o uso intercambiável de assinaturas, advindas de muitas plataformas online de diferentes fornecedores.",
                    "uma possibilidade técnica muito barata e conveniente é usar tokens USB de segurança no processo de assinatura de todos os usuários, pois se trata de uma solução necessária e de fácil implantação.",
                    "uma possível abordagem para garantir a autenticidade é exigir que todos os documentos sejam digitalmente assinados pela plataforma gov.br, do Governo Federal do Brasil."
              ],
              "answer": 4,
              "explanation": "Assinar pela plataforma gov.br é abordagem válida de autenticidade (E).",
              "optionExplanations": [
                    "Assinatura digital permite detectar adulteração.",
                    "Assinatura múltipla não exige várias versões.",
                    "Intercâmbio entre plataformas não é requisito.",
                    "Token USB não é barato/fácil para todos.",
                    "Correta: assinatura gov.br garante autenticidade."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Redes de Computadores (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 211 Técnico de Laboratório — Área Redes de Computadores (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1ProuwBJGFNOFVklvCJyoPUH95xWqOJTu/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-redes-computadores-esp-045",
              "subject": "Informática",
              "topic": "Criptografia — chave pública/privada",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Fácil",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Redes de Computadores (TAE), questão 45) O departamento de tecnologia da informação de uma empresa está implantando um esquema de criptografia por chave pública e de assinatura digital para cada usuário, visando aumentar a segurança do armazenamento e da comunicação interna. Neste contexto, é correto afirmar que:",
              "options": [
                    "esse esquema emprega uma abordagem baseada em chave simétrica. Esse mecanismo tem melhor desempenho do que outros esquemas de criptografia.",
                    "os usuários não precisam se preocupar com outras questões de segurança na rede. Esse esquema é suficiente para proteger os setores da empresa.",
                    "a autoridade central de controle da rede terá liberdade muito ampla. Ela poderá, inclusive, acessar e ler qualquer documento, pois é a administradora do sistema.",
                    "haverá uma chave pública e uma chave privada para cada usuário. As chaves públicas devem ser de conhecimento amplo, enquanto as privadas devem permanecer restritas.",
                    "um usuário terá o direito de repudiar a autoria de um documento. Esse direito vale até se o arquivo estiver digitalmente assinado com suas credenciais."
              ],
              "answer": 3,
              "explanation": "Cada usuário tem par pública (ampla) e privada (restrita) (D).",
              "optionExplanations": [
                    "Chave pública é assimétrica, não simétrica.",
                    "Outras medidas de segurança continuam necessárias.",
                    "Administrador não lê documento cifrado alheio.",
                    "Correta: par de chaves por usuário.",
                    "Assinatura digital dá não repúdio."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Redes de Computadores (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 211 Técnico de Laboratório — Área Redes de Computadores (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1ProuwBJGFNOFVklvCJyoPUH95xWqOJTu/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-redes-computadores-esp-046",
              "subject": "Informática",
              "topic": "Redes sem fio — gargalo/interferência",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Médio",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Redes de Computadores (TAE), questão 46) O chefe do departamento de uma instituição realiza reuniões periódicas via rede e está tendo problemas com a qualidade da voz. O som fica mudo ou é prejudicado de forma aleatória. O técnico de rede observa que este problema só ocorre durante o horário das aulas, quando sua conexão utiliza a rede sem fio ao mesmo tempo em que um laboratório executa experimentos. O problema não acontece na rede cabeada nem em outros horários e deve ser analisado. Neste caso, escolha a alternativa correta.",
              "options": [
                    "Existe algum gargalo na rede, que está relacionado ao volume de tráfego ou ao ruído eletromagnético, presente no espectro de frequência utilizado para a rede sem fio.",
                    "Existe algum tipo de ataque ocorrendo na rede como um todo, que está relacionado ao dia e horário das reuniões, ao volume de pacotes gerado na chamada ou às aulas.",
                    "Há problemas de configuração na rede, envolvendo questões de roteamento ou de autenticação dos usuários, problemas nos conectores RJ45 ou na configuração do firewall.",
                    "Existem problemas estruturais na topologia da rede cabeada, que deverá ser revisada como um todo para impedir gargalos e outros problemas de comunicação, ao longo das reuniões.",
                    "Há problemas de conflito interno na atribuição de endereços IP, os quais deverão ser melhor gerenciados internamente, reservados e controlados por um servidor específico."
              ],
              "answer": 0,
              "explanation": "Só no Wi-Fi e no horário das aulas: gargalo por tráfego ou ruído no espectro sem fio (A).",
              "optionExplanations": [
                    "Correta: volume/interferência no meio sem fio.",
                    "Ataque não explica padrão por horário/meio.",
                    "Cabeada funciona, afastando roteamento/firewall.",
                    "Problema não é da topologia cabeada.",
                    "Conflito de IP afetaria também a cabeada."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Redes de Computadores (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 211 Técnico de Laboratório — Área Redes de Computadores (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1ProuwBJGFNOFVklvCJyoPUH95xWqOJTu/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-redes-computadores-esp-047",
              "subject": "Informática",
              "topic": "Segurança — DDoS",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Médio",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Redes de Computadores (TAE), questão 47) Ao tentar acessar o sistema escolar de uma instituição de ensino, um professor observou que o sistema estava inativo. Um técnico de redes percebeu um grande volume de tráfego atípico, incidindo diretamente sobre o servidor inativo, a partir de uma grande quantidade de máquinas externas, com múltiplos endereços IP, não relacionados. Ao analisar o sistema de Intrusion Detection System (IDS), presente nos computadores individuais de usuários da rede, percebeu que não havia nenhum problema registrado. O técnico então compreende que está",
              "options": [
                    "acontecendo um caso comum de Hacker Invasion (HI), o qual tipicamente derruba algum servidor, visando usar a máquina invadida para outros fins, normalmente ilícitos.",
                    "em andamento uma situação típica de Ransomware (RW), na qual os bancos de dados são cifrados e só serão liberados mediante pagamento de resgate ao atacante.",
                    "em curso um caso padrão de Computer Virus Invasion (CVI), o qual corrompeu o código executável do sistema escolar em questão e fez com que o mesmo parasse.",
                    "ocorrendo um cenário típico de Distributed Denial of Service (DDoS), a qual se caracteriza pelo grande volume de tráfego, capaz de derrubar o servidor alvo.",
                    "em cena uma situação conhecida de Phishing (PS), na qual os usuários foram enganados, para realizar operações que viabilizaram o comprometimento dos sistemas."
              ],
              "answer": 3,
              "explanation": "Tráfego massivo de muitas máquinas externas derrubando o servidor é DDoS (D).",
              "optionExplanations": [
                    "Invasão visa usar a máquina, não inundar.",
                    "Ransomware cifra dados por resgate.",
                    "Vírus corrompe executável, sem inundação externa.",
                    "Correta: negação de serviço distribuída.",
                    "Phishing engana usuário, sem volume de tráfego."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Redes de Computadores (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 211 Técnico de Laboratório — Área Redes de Computadores (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1ProuwBJGFNOFVklvCJyoPUH95xWqOJTu/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-redes-computadores-esp-048",
              "subject": "Informática",
              "topic": "Linux — apt/dpkg e dependências",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Difícil",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Redes de Computadores (TAE), questão 48) Um administrador de redes de uma escola acabou de atualizar corretamente todos os pacotes de programas instalados, em um ambiente Linux. Os programas possuem as últimas correções de segurança. Mas depois, encontrou problemas com o comando dpkg, ao tentar instalar um novo programa denominado integrador. Sabe-se que o programa usa o comando git, para funcionar. Em seguida, ao digitar o comando sudo apt install git, recebeu um erro, cujo final é parcialmente descrito na listagem a seguir. < … trecho inicial removido …> No entanto, os pacotes a seguir o substituem: git-svn git-el E: O pacote 'git' não tem candidato para instalação De acordo com a análise do administrador de redes,",
              "options": [
                    "as dificuldades com o primeiro comando dizem respeito a falhas na sintaxe. O segundo comando tenta contornar o problema original, empregando uma alternativa que usa uma sintaxe diferente, para instalar tudo o que o administrador precisa por outra abordagem.",
                    "os problemas com o primeiro comando envolvem dependências não resolvidas. O segundo comando tenta resolver essas dependências, mas esbarra na falta de um pacote que forneça o que é solicitado, pois é provável que o nome do pacote mudou ou está incorreto.",
                    "as falhas dizem respeito a catálogos de software desatualizados na máquina. Estes arquivos precisariam ser baixados dos servidores de pacotes na rede externa, por um comando específico de atualização. Somente após a atualização citada, faria sentido instalar o pacote git.",
                    "os equívocos são relativos a que ambos os comandos tentaram baixar todas as dependências necessárias, mas falharam. Houve o problema pois o administrador não executou antes os comandos que permitiriam buscar as dependências e resolver os pacotes exigidos.",
                    "os defeitos são causados por questões de má configuração nas ferramentas de gestão interna dos pacotes. Isto ocasionou problemas nas etapas necessárias à correta instalação e configuração, tanto do integrador quanto dos demais programas solicitados posteriormente."
              ],
              "answer": 1,
              "explanation": "dpkg esbarra em dependência não resolvida e o apt não acha candidato para git (nome mudou/incorreto) (B).",
              "optionExplanations": [
                    "Não é falha de sintaxe dos comandos.",
                    "Correta: dependência sem pacote candidato.",
                    "Catálogos já foram atualizados corretamente.",
                    "dpkg não baixa dependências da rede.",
                    "Não é má configuração da gestão de pacotes."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Redes de Computadores (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 211 Técnico de Laboratório — Área Redes de Computadores (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1ProuwBJGFNOFVklvCJyoPUH95xWqOJTu/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-redes-computadores-esp-049",
              "subject": "Informática",
              "topic": "Redes — NAT",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Médio",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Redes de Computadores (TAE), questão 49) Um técnico de redes de uma instituição federal observa todas as operações no envio de um certo pacote de rede, bem como a recepção de sua resposta. O técnico observa o comportamento descrito a seguir. O pacote Pac1 sai de um computador C com um IP privado, do endereço de origem Eo, saindo por uma porta aleatória P, para o IP de destino D. Um roteador modifica o pacote, substituindo o endereço IP de origem pelo seu IP público, gerando o pacote Pac2. Esta modificação é registrada internamente, incluindo dados sobre os itens C e Eo. O pacote modificado é enviado para a internet e o servidor externo responde, enviando pacotes de resposta de volta para o roteador de onde o pacote Pac2 saiu. Ao receber a resposta, o roteador reescreve o pacote (Pac3), usando os seus registros locais como base. Então, faz Pac3 ser despachado para o computador interno C na rede local de onde veio inicialmente Pac1. Sobre o comportamento descrito, é correto afirmar que o texto",
              "options": [
                    "apresenta as operações que tipicamente ocorrem quando há Network Address Translation (NAT).",
                    "demonstra as ações que geralmente acontecem quando há uma configuração para Port Mapping (PM).",
                    "ilustra os passos que usualmente se dão quando há um esquema configurado de Load-balancing (LB).",
                    "mostra as etapas que são normais aparecer quando há máquinas para prover uma High Availability (HA).",
                    "descreve os procedimentos que comumente ocorrem quando há um mecanismo de Firewall (FW)."
              ],
              "answer": 0,
              "explanation": "Trocar IP privado por público, registrar e reescrever a resposta é NAT (A).",
              "optionExplanations": [
                    "Correta: tradução de endereços de rede.",
                    "Port mapping é regra fixa de entrada.",
                    "Load-balancing distribui entre servidores.",
                    "Alta disponibilidade é redundância de serviço.",
                    "Firewall filtra tráfego, não traduz assim."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Redes de Computadores (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 211 Técnico de Laboratório — Área Redes de Computadores (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1ProuwBJGFNOFVklvCJyoPUH95xWqOJTu/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        },
        {
              "id": "ifpe2025-tecnico-lab-redes-computadores-esp-050",
              "subject": "Informática",
              "topic": "Segurança — phishing e engenharia social",
              "banca": "FUNCERN",
              "level": "Médio/Técnico",
              "curso": "Administrativo",
              "difficulty": "Fácil",
              "question": "(IFPE 2025 — Técnico de Laboratório — Área Redes de Computadores (TAE), questão 50) Um usuário de uma rede recebe um e-mail com um link, um anexo e um texto, informando uma dívida. Logo depois, recebe uma ligação de um desconhecido que informa ser da empresa que enviou o e-mail. O desconhecido pede para confirmar que a compra foi realizada, apresenta todos os dados pessoais do usuário e demonstra que possui uma grande quantidade de informações a respeito do usuário, tais como CPF, identidade e número de telefone. Considere que os links no e-mail são exatamente iguais. O texto do e-mail está descrito a seguir. SERASA: Alerta! Uma nova dívida foi cadastrada em seu nome. Veja os detalhes em <LINK 1> e evite problemas futuros. Instale o nosso novo sistema de alerta (em anexo), para ser notificado sempre que uma dívida for feita no seu CPF. Se preferir, baixe o programa do nosso site <LINK 2>. Entre em contato no número <###> em meia hora e evite ser negativado!!! Na análise de um técnico de rede treinado em questões de segurança, foi indicado que se trata",
              "options": [
                    "de um contato direto dos órgãos de proteção ao crédito, que começaram a agir proativamente, visando reduzir o risco de fraudes e de inadimplência no mercado de crédito. O contato por telefone, com dados reais, comprovam a veracidade.",
                    "de um funcionário real da loja na qual a dívida foi efetivamente realizada, em nome da pessoa que atendeu o telefone. Esse raciocínio é justificado devido às informações sensíveis do usuário, que estão em posse do desconhecido.",
                    "de uma tentativa sofisticada de golpe, a qual combina um e-mail com phishing e uma abordagem baseada em engenharia social, para tentar extrair informações do funcionário ou tentar fazê-lo acreditar que o link é legítimo.",
                    "de um programa legítimo que foi enviado como anexo ao e-mail, cuja finalidade é auxiliar o usuário a descobrir compras indevidas, renegociar dívidas ou então, questionar débitos declarados, portanto seguro ao usuário.",
                    "de uma tentativa de golpe, sendo mais seguro desligar o telefone e retornar a ligação para o número contido no e-mail, pois assim o usuário terá certeza de estar falando com um representante real da loja, na qual a dívida foi originalmente registrada."
              ],
              "answer": 2,
              "explanation": "E-mail com link/anexo + ligação com dados vazados é phishing com engenharia social (C).",
              "optionExplanations": [
                    "Órgão de crédito não age assim; dados não provam veracidade.",
                    "Posse de dados sensíveis não prova legitimidade.",
                    "Correta: golpe combinado e-mail + telefone.",
                    "Anexo de alerta é isca de malware.",
                    "Retornar ao número do e-mail mantém o golpe."
              ],
              "ano": 2025,
              "orgao": "IFPE",
              "cargo": "Técnico de Laboratório — Área Redes de Computadores (TAE)",
              "source": "Prova oficial IFPE 2025 — TAE, cargo 211 Técnico de Laboratório — Área Redes de Computadores (TAE), FUNCERN, Edital REI/IFPE nº 039/2025, aplicada em 26/10/2025; só Conhecimentos Específicos (questões 31–50), gabarito oficial final pós-recursos (05/11/2025); núcleo comum 1–30 do nível médio/técnico já importado pelo cargo 201 (Assistente em Administração), gabarito idêntico em 1–30",
              "sourceUrl": "https://drive.google.com/file/d/1ProuwBJGFNOFVklvCJyoPUH95xWqOJTu/view",
              "license": "Prova pública oficial",
              "origin": "prova-anterior"
        }
  ];
  window.GameGuessAcademyBankIfpe2025TecnicoLabRedesComputadoresEsp = { questions };
  const v5 = window.GameGuessAcademyContentV5;
  if (v5 && Array.isArray(v5.questions)) v5.questions.push(...questions);
})();
