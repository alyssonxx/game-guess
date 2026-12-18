# Academia V11 — cronograma individual e questões resolvidas

## O que muda

- Novo botão **Cronograma** dentro da Academia.
- Cada aluno configura concurso, cargo, área, nível, banca, data da prova, matérias, pesos, dias da semana e minutos disponíveis.
- Geração de calendário semanal até a data da prova, com fases de base, consolidação e reta final.
- Distribuição de aulas, questões comentadas, revisão do caderno de erros, flashcards e simulado semanal.
- Pesos por matéria são combinados com o desempenho real do aluno. Matérias com menor aproveitamento e mais erros ganham prioridade.
- Tarefas concluídas ficam salvas no progresso individual da Academia e acompanham a sincronização já existente em `academyProgress/{uid}`.
- O cronograma usa conteúdo existente no banco; quando não existe aula para uma matéria, mostra uma revisão baseada em questões comentadas já armazenadas, sem inventar conteúdo.

## Resolução das provas sem gabarito

O site **não chama uma IA para responder questões durante o uso**. As questões são resolvidas e comentadas durante a preparação do banco e a resposta final é armazenada como dado estático na própria questão.

Campos recomendados:

- `answer`: índice zero-based da alternativa correta ou `null` quando ainda não resolvida.
- `answerStatus`: `official_final`, `official_provisional`, `ai_solved`, `provided_unverified`, `needs_resolution`, `needs_explanation` ou `annulled`.
- `explanation`: explicação completa do fundamento da resposta.
- `optionExplanations`: justificativa individual de cada alternativa, na mesma ordem de `options`.
- `source`, `sourceUrl` e `license`: identificação da prova, arquivo de origem e base de uso.

Exemplo de questão aguardando resolução:

```json
{
  "question": "Enunciado da prova...",
  "options": ["Alternativa A", "Alternativa B", "Alternativa C", "Alternativa D"],
  "answer": null,
  "answerStatus": "needs_resolution",
  "explanation": "",
  "optionExplanations": [],
  "reviewStatus": "pending_review",
  "source": "Concurso / banca / ano",
  "sourceUrl": "https://site-oficial.example/prova.pdf",
  "license": "Verificar condições de uso"
}
```

Exemplo depois da resolução e revisão:

```json
{
  "answer": 2,
  "answerStatus": "ai_solved",
  "explanation": "A alternativa C é correta porque...",
  "optionExplanations": [
    "A está incorreta porque...",
    "B está incorreta porque...",
    "Correta: ...",
    "D está incorreta porque..."
  ],
  "reviewStatus": "approved"
}
```

Uma resolução elaborada pelo modelo fica identificada como **proposta de resolução**, nunca como gabarito oficial. Gabarito oficial definitivo e resolução proposta são categorias diferentes. Questões anuladas não entram na pontuação.

## Proteção contra gabarito inventado

- O importador aceita questão sem gabarito, mantendo `answer: null` e `answerStatus: needs_resolution`.
- A questão pendente aparece no banco administrativo, mas não entra em treino, sessão diária ou simulado.
- A aprovação fica bloqueada enquanto não houver alternativa válida e explicação.
- O catálogo V9 não converte mais gabarito ausente em alternativa A.
- Questões sem explicação também ficam fora do treino comentado.

## Acervo pernambucano

O painel mostra uma contagem por ano, de 2016 a 2026, somente para questões marcadas como prova anterior e cujos metadados indicam órgão, banca ou município de Pernambuco. A contagem é do banco carregado no projeto; não representa uma declaração de cobertura completa de todos os concursos do estado.

## Testes

O teste `tests/academy-roadmap-v11.cjs` verifica a geração diária, simulado semanal, dias de descanso, resposta nula, explicação obrigatória, filtro de questões e acesso individual ao progresso.
