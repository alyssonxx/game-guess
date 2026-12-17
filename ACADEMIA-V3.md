# Academia Game Guess V6 — Estudo integrado

## Fluxo principal
- Quatro áreas primárias: **Hoje**, **Aprender**, **Praticar** e **Progresso**. No celular, a navegação antiga de dez abas é ocultada e os quatro atalhos ficam em destaque.
- “Estudar hoje” monta uma sessão conforme a disponibilidade diária, revisões vencidas, uma aula e questões do foco ativo. A ordem das alternativas das questões diárias fica preservada ao retomar a sessão.
- O foco inicial é **TI — Suporte e Infraestrutura (trilha-base)**, com peso por disciplina e campo para data da prova. As cinco áreas são Redes e Infraestrutura (25%), Windows Server e Active Directory (25%), Suporte Técnico (20%), Segurança e Backup (15%) e Atendimento e ITIL (15%). É uma trilha-base e não representa edital oficial de um concurso específico.

## Conteúdo
- 10 novas aulas autorais de suporte/infraestrutura: Windows, AD, GPO, DHCP, DNS, TCP/IP/VLAN, impressão, service desk/SLA, segurança e backup.
- 60 novas questões autorais de TI. A posição da alternativa correta no pacote está balanceada (15 em A, 15 em B, 15 em C e 15 em D), e a ordem é embaralhada novamente por questão quando usada.
- As 60 questões novas começam como **pendentes de revisão**. Elas aparecem identificadas no banco e só entram em prática/simulados depois de liberadas no botão de revisão. As questões já publicadas anteriormente continuam disponíveis conforme seu estado atual.
- Meta inicial do foco: 500 questões. O pacote V6 acrescenta 60 questões; o restante deve ser produzido, conferido e publicado em lotes, sem duplicações ou falsa atribuição a bancas oficiais.

## Prática e simulados
- Erros e respostas em branco de prática por aula são enviados ao mesmo caderno de erros dos simulados.
- Simulados embaralham pares alternativa/explicação; a letra correta não fica fixa. Alterar a resposta redesenha o item e mantém somente uma alternativa selecionada.
- Estado da prova persiste no navegador: questão atual, respostas, prazo absoluto, marcações, pontuação e tempo por questão. O cronômetro continua sendo da prova inteira; ao fechar/retomar, o período fora da página não é contado como tempo de resolução da questão.
- Inclui mapa navegável, marcação para revisão, relato de problema, tempo por questão e pontuação configurável sem penalidade, erro anulando um acerto, ou desconto de 0,5 por erro.

## Dados, backup e sincronização
- Progresso V5 legado é migrado para o mesmo registro local da Academia, junto com simulados, caderno de erros, aulas concluídas, flashcards, edital verticalizado, sessões diárias, marcações e aprovações de conteúdo.
- Backup versão 6 inclui também prova em andamento, foco, pesos e data do exame. A restauração combina dados e preserva os registros atuais.
- Com login, o progresso é sincronizado no Firebase Realtime Database em academyProgress/{uid}. As regras de banco incluídas restringem leitura e gravação ao próprio auth.uid.
- **Atenção operacional:** é necessário publicar o database.rules.json atualizado no Realtime Database Firebase do projeto para habilitar a sincronização. O firebase.json e .firebaserc apontam para o projeto games-c5445; após autenticar o Firebase CLI, execute firebase deploy --only database. Até que as regras estejam publicadas, a Academia continua funcionando localmente e informa falha de sincronização.

## Limites atuais
- Ainda não há 500 questões aprovadas. São 60 questões autorais novas aguardando revisão, além do acervo anterior. O catálogo Radar Concursos continua fornecendo metadados de concursos, não um banco licenciado de questões.
- O foco TI é uma trilha-base. O edital oficial deve ser conferido e seus pesos/disciplinas ajustados. O módulo não importa automaticamente texto de PDFs.
- Questões reais de bancas não são redistribuídas sem licença ou autorização verificável. A titularidade e os direitos de provas e bancos variam por organizadora e contexto; esta implementação evita reproduzir provas de terceiros sem autorização. Consulte orientação jurídica para casos específicos.
- A sincronização usa a conta Game Guess. Em dispositivo não autenticado, o progresso permanece local até o login e a sincronização.
