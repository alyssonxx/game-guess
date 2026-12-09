# Publicação — Game Guess V22.0.1

Esta atualização corrige o Stop/Adedonha e o isolamento visual e funcional das salas.

## Instalação
1. Faça backup do repositório atual.
2. Substitua os arquivos do projeto pelos arquivos deste pacote.
3. Preserve suas configurações reais do Firebase (`firebase-config.js` e variáveis de ambiente).
4. Faça commit e push para o GitHub.
5. Aguarde o deploy da Vercel e teste em janela anônima ou limpe o cache do navegador.

## Firebase
**Não é necessário publicar regras novas para esta correção**, pois não houve alteração no `database.rules.json`. Mantenha as regras V22.0.0 já publicadas.

## O que validar
- Criar uma sala de Dominó, copiar o código e entrar por outro aparelho. A sala deve mostrar somente o tabuleiro/espera de Dominó, nunca o painel de Stop anterior.
- Repetir a criação e entrada com Truco, Buraco, Blackjack, Stop, Gartic, Batalha Naval e Damas. O jogo é determinado pelo registro real associado ao código, não pela tela que estava aberta antes.
- Em Stop, aguardar o cronômetro zerar. A rodada deve mudar para resultado automaticamente.
- Testar respostas válidas, inválidas e repetidas: 10 pontos para válida única, 5 para válida repetida e 0 para inválida/em branco.

## Limite da validação do Stop
A validação semântica usa um dicionário embarcado por categoria, para não depender de serviços externos durante a rodada. Ele cobre um conjunto de respostas comuns, mas não é uma enciclopédia completa; respostas legítimas ausentes do dicionário podem ser marcadas como “não reconhecida”. O dicionário pode ser ampliado com listas revisadas.

## Arquitetura de salas
A V22 continua usando o anfitrião conectado como processador das ações e do cronômetro. Se o navegador do anfitrião fechar ou perder conexão antes de concluir a apuração, o progresso automático pode pausar até a reconexão do anfitrião. Para independência total do anfitrião, será necessária uma função backend autoritativa/Cloud Functions.
