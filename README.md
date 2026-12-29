# Hello, English

PWA para aprender inglês do zero: trilha guiada, tarefa diária, escuta (voz do navegador) e prática de fala.

## Arquivos

- `index.html` — casca do app (só carrega CSS e scripts).
- `js/curso.js` — todo o conteúdo do curso (unidades 1–6: lições e exercícios). É aqui que se cresce o app.
- `js/app-v2.js` — motor: perfis, telas, sessão de exercícios, revisão, progresso, fala e admin.
- `style.css` + `v2.css` — estilos (mobile first).
- `manifest.json` + `icon.svg` — instalável na tela inicial (os ícones PNG saem do `icon.svg` via wsrv.nl).
- `service-worker.js` — rede primeiro, cache como reserva (abre offline e pega as atualizações sem trocar versão).
- `.github/workflows/pages.yml` — publica no GitHub Pages a cada push na `main`.

## Como funciona

- **Hoje**: tarefa do dia (lição nova + revisão dos erros + checklist da rotina de 60 min), ofensiva e XP.
- **Trilha**: unidades e lições em sequência; cada lição abre com uma dica de gramática.
- **Conversar**: 3 diálogos com áudio e prática de fala.
- **Sua vez de falar**: toda aula concluída e cada diálogo têm um cartão para ouvrir, repetir em voz alta e — quando o navegador tem reconhecimento de voz — conferir a pronúncia; sem reconhecimento, dá para marcar "Consegui repetir". As práticas contam no Progresso.
- **Progresso**: XP, ofensiva, lições concluídas, práticas de fala e revisão dos erros.
- **Perfis**: Kênia (PIN) e Lara, cada uma com seu progresso; admin só no perfil Kênia.
- Progresso salvo no `localStorage` do navegador.

## Tipos de exercício (em `js/curso.js`)

- `escolha` — pergunta + opções.
- `completar` — frase com `___` + opções.
- `ouvir` — frase falada em inglês (voz do navegador) + opções em português.
- `digitar` — tradução escrita, com respostas alternativas aceitas.

Para adicionar conteúdo, copie o formato de uma lição existente e incremente o curso.
