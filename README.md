# Hello, English

Protótipo de app para aprender inglês do zero, com trilha guiada, tarefas diárias, exercícios de escuta (voz do próprio navegador) e revisão dos erros.

## Arquivos

- `index.html` — casca do app (só carrega CSS e scripts).
- `script.js` — motor: estado, telas, sessão de exercícios, revisão e progresso.
- `js/curso.js` — conteúdo do curso (unidades, lições, exercícios). É aqui que se cresce o app.
- `style.css` — estilos (mobile first).
- `manifest.json` + `icon.svg` — instalável na tela inicial.
- `service-worker.js` — cache para abrir offline.

## Como funciona

- **Hoje**: tarefa do dia (lição nova + revisão dos erros), ofensiva, XP e progresso.
- **Trilha**: unidades e lições em sequência; cada lição abre com uma dica de gramática.
- **Progresso**: XP, ofensiva, lições concluídas e botão para revisar os erros.
- Progresso salvo no `localStorage` do navegador (chave `hello-english-v1`).

## Tipos de exercício (em `js/curso.js`)

- `escolha` — pergunta + opções.
- `completar` — frase com `___` + opções.
- `ouvir` — frase falada em inglês (voz do navegador) + opções em português.
- `digitar` — tradução escrita, com respostas alternativas aceitas.

Para adicionar conteúdo, copie o formato de uma lição existente e incremente o curso.
