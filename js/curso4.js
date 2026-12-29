/* js/curso4.js — unidades 11 e 12 do A1 */
window.CURSO.unidades.push({
  id: "u11", nome: "Perguntas do dia a dia", icone: "❓", descricao: "Perguntar, negar e usar as palavras interrogativas",
  licoes: [
    {
      id: "l28", nome: "Do you…? Does she…?", icone: "❓",
      objetivo: "Fazer perguntas no presente simples e responder de forma curta",
      explicacao: "Perguntas no presente simples usam do (I, you, we, they) e does (he, she, it) antes do sujeito, e o verbo fica na forma base: Do you work here? Does she speak English? Respostas curtas: Yes, I do. / No, she doesn’t.",
      dica: "Atenção: Does she like…? — nunca does she likes. O -s já está no does.",
      itens: [
        { tipo: "escolha", pergunta: "Qual pergunta está correta?", opcoes: ["Does she speak English?", "Does she speaks English?", "She speaks English?"], resposta: "Does she speak English?", explicacao: "Depois de does o verbo fica na forma base." },
        { tipo: "completar", frase: "___ you live in Contagem?", traducao: "Você mora em Contagem?", opcoes: ["Do", "Does", "Are"], resposta: "Do", explicacao: "Com you usamos do." },
        { tipo: "escolha", pergunta: "Qual é a resposta curta para “Do you like tea?”", opcoes: ["Yes, I do.", "Yes, I like.", "Yes, I am."], resposta: "Yes, I do.", explicacao: "Na resposta curta repetimos o auxiliar: Yes, I do." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Ela fala espanhol?", resposta: "Does she speak Spanish", aceitas: ["Does she speak Spanish", "Does she speak Spanish?"], explicacao: "does + sujeito + verbo base." },
        { tipo: "ouvir", audio: "Does your husband work in a hospital? No, he doesn’t.", pergunta: "O que a pessoa respondeu?", opcoes: ["Não, ele não trabalha em hospital.", "Sim, ele trabalha em hospital.", "Ele trabalhava em hospital."], resposta: "Não, ele não trabalha em hospital." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Onde você mora?", resposta: "Where do you live", aceitas: ["Where do you live", "Where do you live?"], explicacao: "Palavra interrogativa + do + sujeito + verbo." }
      ]
    },
    {
      id: "l29", nome: "I don’t / She doesn’t", icone: "🚫",
      objetivo: "Fazer negativas no presente simples",
      explicacao: "As negativas usam don’t (I, you, we, they) e doesn’t (he, she, it) + verbo base: I don’t work on Sundays. She doesn’t eat meat. Nunca: she doesn’t eats.",
      dica: "Com o verbo to be a negativa é diferente: I am not / she is not (isn’t). Nada de don’t com to be.",
      itens: [
        { tipo: "escolha", pergunta: "Qual frase está correta?", opcoes: ["He doesn’t like coffee.", "He don’t like coffee.", "He doesn’t likes coffee."], resposta: "He doesn’t like coffee.", explicacao: "doesn’t + verbo base." },
        { tipo: "completar", frase: "We ___ go to the gym on Sundays.", traducao: "Nós não vamos à academia aos domingos.", opcoes: ["don’t", "doesn’t", "aren’t"], resposta: "don’t", explicacao: "Com we usamos don’t." },
        { tipo: "escolha", pergunta: "Qual é a negativa correta de “I am tired”?", opcoes: ["I am not tired.", "I don’t tired.", "I don’t am tired."], resposta: "I am not tired.", explicacao: "Com to be: am/is/are + not." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Ela não trabalha aos sábados.", resposta: "She doesn’t work on Saturdays", aceitas: ["She doesn’t work on Saturdays", "She doesn't work on Saturdays", "She does not work on Saturdays"], explicacao: "doesn’t + verbo base; on Saturdays." },
        { tipo: "ouvir", audio: "I don’t have time today. Maybe tomorrow.", pergunta: "O que a pessoa disse?", opcoes: ["Ela não tem tempo hoje.", "Ela não tem tempo amanhã.", "Ela tem tempo hoje."], resposta: "Ela não tem tempo hoje." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Eu não falo francês.", resposta: "I don’t speak French", aceitas: ["I don’t speak French", "I don't speak French", "I do not speak French"], explicacao: "don’t + verbo base: speak." }
      ]
    },
    {
      id: "l30", nome: "Why? Because…", icone: "🤔",
      objetivo: "Perguntar com what, where, who, when, why e how",
      explicacao: "As perguntas começam com a palavra interrogativa: What = o que; Where = onde; Who = quem; When = quando; Why = por que; How = como. Depois vem do/does, o sujeito e o verbo: Why do you study English? Because I want a better job.",
      dica: "Com o verbo to be a ordem é diferente: Who is your teacher? Why are you tired?",
      itens: [
        { tipo: "completar", frase: "___ do you study English?", traducao: "Por que você estuda inglês?", opcoes: ["Why", "What", "How"], resposta: "Why", explicacao: "Why = por que (na pergunta)." },
        { tipo: "escolha", pergunta: "Qual pergunta combina com a resposta “My mother”?", opcoes: ["Who is she?", "Where is she?", "When is she?"], resposta: "Who is she?", explicacao: "who = quem." },
        { tipo: "completar", frase: "___ do you wake up?", traducao: "A que horas você acorda?", opcoes: ["What time", "What", "How"], resposta: "What time", explicacao: "What time = a que horas." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Por que você está cansada?", resposta: "Why are you tired", aceitas: ["Why are you tired", "Why are you tired?"], explicacao: "Com to be: Why + are + sujeito." },
        { tipo: "ouvir", audio: "What do you do? I’m a teacher.", pergunta: "O que a pergunta quer saber?", opcoes: ["A profissão da pessoa.", "O que a pessoa está fazendo agora.", "Onde a pessoa mora."], resposta: "A profissão da pessoa." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Como você vai para o trabalho?", resposta: "How do you go to work", aceitas: ["How do you go to work", "How do you go to work?", "How do you get to work"], explicacao: "How = como." }
      ]
    }
  ]
});
window.CURSO.unidades.push({
  id: "u12", nome: "Contando histórias", icone: "📖", descricao: "Was/were, verbos irregulares e perguntas no passado",
  licoes: [
    {
      id: "l31", nome: "Was or were?", icone: "🕰️",
      objetivo: "Falar do passado com was, were e there was",
      explicacao: "I, he, she, it: was. You, we, they: were. Negativa: wasn’t / weren’t. Pergunta: Was she at home? Were you tired? Também: there was (singular) / there were (plural).",
      dica: "yesterday = ontem; last night / last week / last year; two days ago = dois dias atrás.",
      itens: [
        { tipo: "completar", frase: "I ___ at home yesterday.", traducao: "Eu estava em casa ontem.", opcoes: ["was", "were", "am"], resposta: "was", explicacao: "Com I usamos was." },
        { tipo: "completar", frase: "Where ___ you last night?", traducao: "Onde você estava ontem à noite?", opcoes: ["was", "were", "did"], resposta: "were", explicacao: "Com you usamos were." },
        { tipo: "escolha", pergunta: "Qual frase está correta?", opcoes: ["There were two people in the room.", "There was two people in the room.", "There did two people in the room."], resposta: "There were two people in the room.", explicacao: "two people é plural: there were." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Eles não estavam cansados.", resposta: "They weren’t tired", aceitas: ["They weren’t tired", "They weren't tired", "They were not tired"], explicacao: "they + weren’t." },
        { tipo: "ouvir", audio: "The film was good, but the food was terrible.", pergunta: "O que a pessoa achou?", opcoes: ["O filme foi bom, mas a comida foi terrível.", "A comida foi ótima, mas o filme foi ruim.", "O filme e a comida foram bons."], resposta: "O filme foi bom, mas a comida foi terrível." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Você estava em casa no domingo?", resposta: "Were you at home on Sunday", aceitas: ["Were you at home on Sunday", "Were you at home on Sunday?"], explicacao: "Pergunta com were antes do sujeito." }
      ]
    },
    {
      id: "l32", nome: "Yesterday I went…", icone: "🚶",
      objetivo: "Contar o que você fez com verbos regulares e irregulares comuns",
      explicacao: "Verbos regulares levam -ed: worked, visited, watched. Irregulares comuns: go → went, have → had, eat → ate, get → got, buy → bought, take → took, see → saw, make → made, come → came, do → did, be → was/were.",
      dica: "Marque o passado com o tempo: yesterday, last week, two days ago, in 2020.",
      itens: [
        { tipo: "completar", frase: "I ___ to the supermarket yesterday.", traducao: "Eu fui ao supermercado ontem.", opcoes: ["go", "went", "going"], resposta: "went", explicacao: "go → went." },
        { tipo: "escolha", pergunta: "Qual é o passado de “eat”?", opcoes: ["ate", "eated", "eat"], resposta: "ate", explicacao: "eat → ate." },
        { tipo: "completar", frase: "She ___ a new phone last week.", traducao: "Ela comprou um celular novo na semana passada.", opcoes: ["buy", "bought", "buys"], resposta: "bought", explicacao: "buy → bought." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Eu trabalhei muito ontem.", resposta: "I worked a lot yesterday", aceitas: ["I worked a lot yesterday", "I worked very much yesterday"], explicacao: "work → worked (regular)." },
        { tipo: "ouvir", audio: "We had lunch at a nice restaurant and then we watched a film.", pergunta: "O que eles fizeram no fim?", opcoes: ["Assistiram a um filme.", "Jantaram em casa.", "Foram ao mercado."], resposta: "Assistiram a um filme." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Eu vi minha irmã no domingo.", resposta: "I saw my sister on Sunday", aceitas: ["I saw my sister on Sunday"], explicacao: "see → saw; on Sunday." }
      ]
    },
    {
      id: "l33", nome: "Did you…?", icone: "❔",
      objetivo: "Perguntar e negar no passado com did e didn’t",
      explicacao: "Perguntas usam did + verbo base: Did you call your mother? Negativas: I didn’t sleep well. Depois de did o verbo volta à forma base: Did you go? (não did you went).",
      dica: "How was your weekend? = Como foi seu fim de semana? It was great = foi ótimo.",
      itens: [
        { tipo: "escolha", pergunta: "Qual pergunta está correta?", opcoes: ["Did you go to the party?", "Did you went to the party?", "Do you went to the party?"], resposta: "Did you go to the party?", explicacao: "Depois de did o verbo fica na forma base." },
        { tipo: "completar", frase: "I ___ sleep well last night.", traducao: "Eu não dormi bem ontem à noite.", opcoes: ["didn’t", "don’t", "wasn’t"], resposta: "didn’t", explicacao: "Negativa do passado: didn’t + verbo base." },
        { tipo: "completar", frase: "How ___ your weekend?", traducao: "Como foi o seu fim de semana?", opcoes: ["was", "were", "did"], resposta: "was", explicacao: "weekend é singular: was." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Você comeu pizza ontem?", resposta: "Did you eat pizza yesterday", aceitas: ["Did you eat pizza yesterday", "Did you eat pizza yesterday?"], explicacao: "did + you + eat (base)." },
        { tipo: "ouvir", audio: "Did you like the film? Yes, I loved it.", pergunta: "O que a pessoa respondeu?", opcoes: ["Sim, ela adorou o filme.", "Sim, ela não gostou do filme.", "Não, ela não viu o filme."], resposta: "Sim, ela adorou o filme." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Eu não vi o filme.", resposta: "I didn’t see the film", aceitas: ["I didn’t see the film", "I didn't see the film", "I did not see the film", "I didn’t see the movie", "I didn't see the movie"], explicacao: "didn’t + verbo base: see." }
      ]
    }
  ]
});
