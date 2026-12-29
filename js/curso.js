/* js/curso.js — conteúdo do curso.
   Para crescer o app, basta editar aqui: adicione unidades, lições e exercícios.
   Tipos de exercício: "escolha" | "completar" | "ouvir" | "digitar". */

window.CURSO = {
  nome: "Hello, English",
  unidades: [
    {
      id: "u1",
      nome: "Primeiros passos",
      icone: "👋",
      descricao: "Cumprimentar, dizer seu nome e contar até 20",
      licoes: [
        {
          id: "l1",
          nome: "Hello!",
          icone: "👋",
          objetivo: "Cumprimentar e dizer seu nome",
          dica: "Para se apresentar, use I am (forma curta: I’m) + seu nome: I am Kênia. Para perguntar o nome de alguém: What is your name? — ou, mais natural: What’s your name?",
          itens: [
            { tipo: "escolha", pergunta: "Como se diz “olá” em inglês?", opcoes: ["Hello", "Please", "Goodbye"], resposta: "Hello", explicacao: "Hello é a forma mais comum de dizer “olá” — funciona em qualquer situação." },
            { tipo: "escolha", pergunta: "Qual frase significa “Meu nome é Kênia”?", opcoes: ["My name is Kênia.", "Your name is Kênia.", "Her name is Kênia."], resposta: "My name is Kênia.", explicacao: "My = meu; your = seu; her = dela." },
            { tipo: "completar", frase: "I ___ Kênia.", traducao: "Eu sou Kênia.", opcoes: ["am", "is", "are"], resposta: "am", explicacao: "Com I, o verbo to be é sempre am: I am = eu sou." },
            { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Eu sou estudante.", resposta: "I am a student", aceitas: ["I am a student", "I'm a student"], explicacao: "Em inglês usamos o artigo a antes de profissões no singular: I am a student." },
            { tipo: "ouvir", audio: "Hello, my name is Ana. What is your name?", opcoes: ["Olá, meu nome é Ana. Qual é o seu nome?", "Boa noite, meu nome é Ana.", "Olá, eu tenho vinte anos."], resposta: "Olá, meu nome é Ana. Qual é o seu nome?" },
            { tipo: "escolha", pergunta: "Qual é o jeito mais comum de se despedir?", opcoes: ["Goodbye", "Hello", "Good morning"], resposta: "Goodbye", explicacao: "Goodbye (ou Bye) significa “tchau”." }
          ]
        },
        {
          id: "l2",
          nome: "Good morning!",
          icone: "☀️",
          objetivo: "Cumprimentar em cada período do dia",
          dica: "Good morning até o meio-dia; good afternoon do meio-dia até o fim da tarde; good evening à noite, ao chegar. Good night é usado só para se despedir ou dormir.",
          itens: [
            { tipo: "escolha", pergunta: "São 9 da manhã. Qual cumprimento usar?", opcoes: ["Good morning", "Good afternoon", "Good night"], resposta: "Good morning", explicacao: "Good morning = bom dia (da manhã até o meio-dia)." },
            { tipo: "escolha", pergunta: "Você chega ao trabalho às 15h. O que diz?", opcoes: ["Good afternoon", "Good morning", "Good evening"], resposta: "Good afternoon", explicacao: "Good afternoon = boa tarde (do meio-dia até o início da noite)." },
            { tipo: "escolha", pergunta: "Está saindo de uma festa à noite e vai dormir. Você diz:", opcoes: ["Good night", "Good evening", "Good afternoon"], resposta: "Good night", explicacao: "Good evening é para cumprimentar à noite; good night é para se despedir." },
            { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Boa tarde!", resposta: "Good afternoon", aceitas: ["Good afternoon"], explicacao: "Atenção: afternoon é uma palavra só." },
            { tipo: "ouvir", audio: "Hi! How are you?", opcoes: ["Oi! Como você está?", "Oi! Boa noite.", "Tchau! Obrigada."], resposta: "Oi! Como você está?" },
            { tipo: "escolha", pergunta: "Alguém pergunta “How are you?”. Qual é a resposta natural?", opcoes: ["I’m fine, thanks!", "My name is Maria.", "Good night!"], resposta: "I’m fine, thanks!", explicacao: "How are you? = Como você está? I’m fine, thanks = Estou bem, obrigada." }
          ]
        },
        {
          id: "l3",
          nome: "Numbers and age",
          icone: "🔢",
          objetivo: "Contar até 20 e falar sua idade",
          dica: "Para falar a idade, o inglês usa o verbo to be, não have: I am 32 years old (e não “I have 32 years”). A pergunta é How old are you?",
          itens: [
            { tipo: "escolha", pergunta: "Como se escreve 15 em inglês?", opcoes: ["fifteen", "fifty", "five"], resposta: "fifteen", explicacao: "15 = fifteen; 5 = five; 50 = fifty." },
            { tipo: "completar", frase: "My name is Kênia. I ___ 32 years old.", traducao: "Meu nome é Kênia. Eu tenho 32 anos.", opcoes: ["am", "is", "are"], resposta: "am", explicacao: "Com I, use am. Idade em inglês vai com o verbo to be." },
            { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Eu tenho 32 anos.", resposta: "I am 32 years old", aceitas: ["I am 32 years old", "I'm 32 years old", "I am thirty-two years old", "I'm thirty-two years old"], explicacao: "Em inglês a idade usa to be: I am 32 years old." },
            { tipo: "escolha", pergunta: "“How old are you?” significa:", opcoes: ["Quantos anos você tem?", "Como você está?", "Onde você mora?"], resposta: "Quantos anos você tem?", explicacao: "How old = quantos anos." },
            { tipo: "ouvir", audio: "I am twenty years old.", opcoes: ["Eu tenho vinte anos.", "Eu tenho doze anos.", "Eu sou estudante."], resposta: "Eu tenho vinte anos." },
            { tipo: "escolha", pergunta: "Qual número é “18”?", opcoes: ["eighteen", "eighty", "eight"], resposta: "eighteen", explicacao: "18 = eighteen; 8 = eight; 80 = eighty." }
          ]
        }
      ]
    },
    {
      id: "u2",
      nome: "Eu e você",
      icone: "🧑‍🤝‍🧑",
      descricao: "O verbo to be, he/she/it e os artigos",
      licoes: [
        {
          id: "l4",
          nome: "I am, you are",
          icone: "🙋‍♀️",
          objetivo: "Falar sobre você e sobre outras pessoas",
          dica: "Verbo to be: I am, you are, we are, they are. Negativo: am not / are not — na fala: I’m not, you aren’t (ou you’re not).",
          itens: [
            { tipo: "completar", frase: "You ___ my friend.", traducao: "Você é meu amigo.", opcoes: ["are", "is", "am"], resposta: "are", explicacao: "You é sempre com are: you are = você é." },
            { tipo: "escolha", pergunta: "Qual é a forma negativa de “I am tired”?", opcoes: ["I’m not tired.", "I don’t tired.", "I amn’t tired."], resposta: "I’m not tired.", explicacao: "I am + not vira I’m not." },
            { tipo: "completar", frase: "They ___ Brazilian.", traducao: "Eles são brasileiros.", opcoes: ["are", "is", "am"], resposta: "are", explicacao: "They (eles/elas) usa are." },
            { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Você não é um estudante.", resposta: "You are not a student", aceitas: ["You are not a student", "You aren't a student", "You're not a student"], explicacao: "Negativo de you are: you are not, you aren’t ou you’re not." },
            { tipo: "ouvir", audio: "We are friends. She is my sister.", opcoes: ["Nós somos amigos. Ela é minha irmã.", "Nós somos amigos. Ele é meu irmão.", "Eles são amigos. Ela é minha irmã."], resposta: "Nós somos amigos. Ela é minha irmã." },
            { tipo: "escolha", pergunta: "“We are here.” significa:", opcoes: ["Nós estamos aqui.", "Eles estão aqui.", "Eu estou aqui."], resposta: "Nós estamos aqui.", explicacao: "We = nós; here = aqui." }
          ]
        },
        {
          id: "l5",
          nome: "He, she, it",
          icone: "👥",
          objetivo: "Usar he, she, it e fazer perguntas",
          dica: "He is (he’s), she is (she’s), it is (it’s). Para perguntar, inverta a ordem: Is she a teacher? — Yes, she is. / No, she isn’t.",
          itens: [
            { tipo: "completar", frase: "She ___ my sister.", traducao: "Ela é minha irmã.", opcoes: ["is", "are", "am"], resposta: "is", explicacao: "He, she e it usam is." },
            { tipo: "completar", frase: "___ he a teacher?", traducao: "Ele é professor?", opcoes: ["Is", "Are", "Am"], resposta: "Is", explicacao: "Pergunta com he: Is he...?" },
            { tipo: "escolha", pergunta: "Resposta curta para “Are you ready?”", opcoes: ["Yes, I am.", "Yes, you are.", "Yes, I do."], resposta: "Yes, I am.", explicacao: "Are you...? → Yes, I am. / No, I’m not." },
            { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Ele não é meu irmão.", resposta: "He is not my brother", aceitas: ["He is not my brother", "He isn't my brother", "He's not my brother"], explicacao: "Negativo de he is: he is not, he isn’t ou he’s not." },
            { tipo: "ouvir", audio: "Is she your teacher?", opcoes: ["Ela é sua professora?", "Ela é sua amiga?", "Ele é seu professor?"], resposta: "Ela é sua professora?" },
            { tipo: "escolha", pergunta: "“It is a book.” significa:", opcoes: ["É um livro.", "Onde está o livro?", "Eu leio um livro."], resposta: "É um livro.", explicacao: "It é usado para coisas: it is = é." }
          ]
        },
        {
          id: "l6",
          nome: "A or an?",
          icone: "📚",
          objetivo: "Artigos a/an e o plural",
          dica: "Use a antes de som de consoante (a book) e an antes de som de vogal (an apple). O plural normalmente ganha -s: books, friends. Consoante + y vira -ies: city → cities.",
          itens: [
            { tipo: "escolha", pergunta: "Qual está correto?", opcoes: ["an apple", "a apple", "an book"], resposta: "an apple", explicacao: "An vem antes de som de vogal: an apple, an orange." },
            { tipo: "completar", frase: "This is ___ book.", traducao: "Este é um livro.", opcoes: ["a", "an"], resposta: "a", explicacao: "Book começa com som de consoante: a book." },
            { tipo: "escolha", pergunta: "Qual é o plural de “friend”?", opcoes: ["friends", "friendes", "friend"], resposta: "friends", explicacao: "Quase todo plural em inglês leva -s." },
            { tipo: "escolha", pergunta: "Qual é o plural de “city”?", opcoes: ["cities", "citys", "cityes"], resposta: "cities", explicacao: "Consoante + y: troca o y por -ies. city → cities." },
            { tipo: "digitar", pergunta: "Traduza para o inglês — atenção ao som inicial de “universidade”", fonte: "Uma universidade.", resposta: "A university", aceitas: ["A university"], explicacao: "Apesar da letra u, o som é “yu” (consoante), por isso usamos a: a university." },
            { tipo: "ouvir", audio: "She has two brothers and one sister.", opcoes: ["Ela tem dois irmãos e uma irmã.", "Ela tem dois irmãos.", "Ela tem dois primos e uma irmã."], resposta: "Ela tem dois irmãos e uma irmã." }
          ]
        }
      ]
    },
    {
      id: "u3",
      nome: "Meu dia",
      icone: "🕘",
      descricao: "Rotina, presente simples e perguntas do dia a dia",
      licoes: [
        {
          id: "l7",
          nome: "Every day",
          icone: "🌅",
          objetivo: "Falar da sua rotina e do que você gosta",
          dica: "No presente simples, com I, you, we e they o verbo fica na forma base: I work, you study, we live. Para negar, use don’t + verbo: I don’t work.",
          itens: [
            { tipo: "completar", frase: "I ___ English every day.", traducao: "Eu estudo inglês todos os dias.", opcoes: ["study", "studies", "studeys"], resposta: "study", explicacao: "Com I, o verbo fica na forma base: I study." },
            { tipo: "escolha", pergunta: "Qual frase está correta?", opcoes: ["They work here.", "They works here.", "They working here."], resposta: "They work here.", explicacao: "Com they, o verbo fica na forma base: they work." },
            { tipo: "completar", frase: "We ___ in Belo Horizonte.", traducao: "Nós moramos em Belo Horizonte.", opcoes: ["live", "lives", "living"], resposta: "live", explicacao: "Com we, use o verbo na forma base: we live." },
            { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Eu não bebo café.", resposta: "I do not drink coffee", aceitas: ["I do not drink coffee", "I don't drink coffee"], explicacao: "Negativo no presente: do not (don’t) + verbo na forma base." },
            { tipo: "ouvir", audio: "I wake up at six and go to work.", opcoes: ["Eu acordo às seis e vou ao trabalho.", "Eu acordo às seis e vou para casa.", "Eu acordo às sete e vou ao trabalho."], resposta: "Eu acordo às seis e vou ao trabalho." },
            { tipo: "escolha", pergunta: "“I like my job.” significa:", opcoes: ["Eu gosto do meu trabalho.", "Eu amo meu chefe.", "Eu trabalho muito."], resposta: "Eu gosto do meu trabalho.", explicacao: "Like = gostar; job = trabalho." }
          ]
        },
        {
          id: "l8",
          nome: "He works, she studies",
          icone: "💼",
          objetivo: "Presente simples com he, she, it",
          dica: "Com he, she e it o verbo ganha -s: he works, she lives, it rains. Have vira has; do vira does; study vira studies.",
          itens: [
            { tipo: "completar", frase: "She ___ in a hospital.", traducao: "Ela trabalha em um hospital.", opcoes: ["works", "work", "working"], resposta: "works", explicacao: "Com she, o verbo ganha -s: she works." },
            { tipo: "escolha", pergunta: "Qual está correto com “he”?", opcoes: ["He studies every day.", "He study every day.", "He studys every day."], resposta: "He studies every day.", explicacao: "Study → studies (consoante + y)." },
            { tipo: "completar", frase: "My brother ___ two children.", traducao: "Meu irmão tem dois filhos.", opcoes: ["has", "have", "haves"], resposta: "has", explicacao: "Have, com he/she/it, vira has." },
            { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Ela mora em São Paulo.", resposta: "She lives in São Paulo", aceitas: ["She lives in São Paulo", "She lives in Sao Paulo"], explicacao: "Live + s: she lives." },
            { tipo: "ouvir", audio: "My sister works at a bank.", opcoes: ["Minha irmã trabalha em um banco.", "Minha irmã trabalha em uma escola.", "Meu irmão trabalha em um banco."], resposta: "Minha irmã trabalha em um banco." },
            { tipo: "escolha", pergunta: "“What does she do?” significa:", opcoes: ["O que ela faz (profissão)?", "Onde ela mora?", "Como ela está?"], resposta: "O que ela faz (profissão)?", explicacao: "What does she do? = Qual é a profissão dela?" }
          ]
        },
        {
          id: "l9",
          nome: "Do you...?",
          icone: "❓",
          objetivo: "Fazer e responder perguntas no presente",
          dica: "Perguntas no presente: Do + you/we/they + verbo; Does + he/she/it + verbo (sem -s). Respostas curtas: Yes, I do. / No, she doesn’t.",
          itens: [
            { tipo: "completar", frase: "___ you like coffee?", traducao: "Você gosta de café?", opcoes: ["Do", "Does", "Are"], resposta: "Do", explicacao: "Com you, a pergunta começa com Do." },
            { tipo: "completar", frase: "___ she work here?", traducao: "Ela trabalha aqui?", opcoes: ["Does", "Do", "Is"], resposta: "Does", explicacao: "Com she, a pergunta começa com Does." },
            { tipo: "escolha", pergunta: "Resposta para “Do you speak English?”", opcoes: ["Yes, I do.", "Yes, I am.", "Yes, you do."], resposta: "Yes, I do.", explicacao: "Pergunta com Do → resposta curta com do: Yes, I do." },
            { tipo: "completar", frase: "Does he ___ at night?", traducao: "Ele trabalha à noite?", opcoes: ["work", "works", "working"], resposta: "work", explicacao: "O -s já está no does, então o verbo fica na forma base." },
            { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Você mora no Brasil?", resposta: "Do you live in Brazil", aceitas: ["Do you live in Brazil", "Do you live in Brasil"], explicacao: "Pergunta no presente com you: Do you + verbo?" },
            { tipo: "ouvir", audio: "Do you speak English? Yes, a little.", opcoes: ["Você fala inglês? Sim, um pouco.", "Você estuda inglês? Sim, muito.", "Você fala inglês? Não, nunca."], resposta: "Você fala inglês? Sim, um pouco." }
          ]
        }
      ]
    }
  ,

{id:'u4',nome:'Inglês em situações reais',icone:'☕',descricao:'Cafés, compras e direções',licoes:[
{id:'l10',nome:'At a café',icone:'☕',objetivo:'Fazer um pedido em uma cafeteria',dica:'Use I would like ou I’d like para pedir algo com educação.',itens:[{tipo:'escolha',pergunta:'Como pedir um café com educação?',opcoes:['I’d like a coffee, please.','I coffee want.','Give coffee.'],resposta:'I’d like a coffee, please.',explicacao:'I’d like = eu gostaria; please = por favor.'},{tipo:'completar',frase:'Can I ___ a menu, please?',traducao:'Posso ver um cardápio?',opcoes:['have','has','having'],resposta:'have',explicacao:'Depois de can, use o verbo na forma base.'},{tipo:'ouvir',audio:'Would you like anything else?',opcoes:['Você gostaria de mais alguma coisa?','Onde fica o banheiro?','Você já pagou?'],resposta:'Você gostaria de mais alguma coisa?'},{tipo:'digitar',fonte:'A conta, por favor.',resposta:'The bill, please',aceitas:['The bill please','The bill, please'],explicacao:'The bill = a conta.'}]},
{id:'l11',nome:'Shopping and prices',icone:'🛍️',objetivo:'Perguntar preços e tamanhos',dica:'How much is it? significa Quanto custa?',itens:[{tipo:'escolha',pergunta:'Como perguntar “Quanto custa?”',opcoes:['How much is it?','How many is it?','How old is it?'],resposta:'How much is it?',explicacao:'How much é usado para perguntar preço.'},{tipo:'completar',frase:'Do you have this ___ blue?',traducao:'Você tem isto em azul?',opcoes:['in','on','at'],resposta:'in',explicacao:'Usamos in antes de cores.'},{tipo:'ouvir',audio:'It’s twenty dollars.',opcoes:['Custa vinte dólares.','São doze dólares.','É muito barato.'],resposta:'Custa vinte dólares.'},{tipo:'digitar',fonte:'Eu só estou olhando, obrigada.',resposta:'I am just looking, thank you',aceitas:['I am just looking thank you','I’m just looking, thank you'],explicacao:'Just looking = só olhando.'}]}
]},
{id:'u5',nome:'Conversas do cotidiano',icone:'💬',descricao:'Planos, passado e preferências',licoes:[
{id:'l12',nome:'Making plans',icone:'📅',objetivo:'Combinar horários e planos',dica:'Are you free...? pergunta se alguém está livre. Let’s... significa vamos...',itens:[{tipo:'escolha',pergunta:'Como convidar alguém ao cinema?',opcoes:['Let’s go to the movies.','We going cinema?','Go movies now.'],resposta:'Let’s go to the movies.',explicacao:'Let’s + verbo é uma forma natural de fazer convites.'},{tipo:'completar',frase:'Are you ___ on Saturday?',traducao:'Você está livre no sábado?',opcoes:['free','freely','freedom'],resposta:'free',explicacao:'Free significa livre ou disponível.'},{tipo:'ouvir',audio:'What time works for you?',opcoes:['Que horário funciona para você?','Que horas você trabalha?','Onde você está?'],resposta:'Que horário funciona para você?'},{tipo:'digitar',fonte:'Que tal amanhã?',resposta:'How about tomorrow',aceitas:['How about tomorrow','What about tomorrow'],explicacao:'How about...? = Que tal...?'}]},
{id:'l13',nome:'Talking about the past',icone:'🕰️',objetivo:'Contar algo que aconteceu',dica:'Verbos regulares recebem -ed no passado. Go é irregular: went.',itens:[{tipo:'completar',frase:'Yesterday, I ___ to the supermarket.',traducao:'Ontem, fui ao supermercado.',opcoes:['went','go','goes'],resposta:'went',explicacao:'Went é o passado irregular de go.'},{tipo:'escolha',pergunta:'Qual frase está no passado?',opcoes:['I watched a movie.','I watch a movie.','I am watch a movie.'],resposta:'I watched a movie.',explicacao:'Watched é o passado de watch.'},{tipo:'ouvir',audio:'I had a great weekend.',opcoes:['Eu tive um ótimo fim de semana.','Vou ter um fim de semana ocupado.','Meu fim de semana foi longo.'],resposta:'Eu tive um ótimo fim de semana.'},{tipo:'digitar',fonte:'Eu trabalhei ontem.',resposta:'I worked yesterday',aceitas:['I worked yesterday'],explicacao:'Work no passado: worked.'}]}
]},
{id:'u6',nome:'Mais confiança para conversar',icone:'🌟',descricao:'Futuro e expressões naturais',licoes:[
{id:'l14',nome:'Future plans',icone:'🔮',objetivo:'Falar sobre planos',dica:'Going to é usado para planos; will aparece em decisões espontâneas e previsões.',itens:[{tipo:'completar',frase:'I am going to ___ English tonight.',traducao:'Vou estudar inglês hoje à noite.',opcoes:['study','studies','studying'],resposta:'study',explicacao:'Depois de going to, use o verbo na forma base.'},{tipo:'escolha',pergunta:'Como dizer “Eu vou te ajudar”?',opcoes:['I will help you.','I helping you.','I am help you.'],resposta:'I will help you.',explicacao:'Will + verbo expressa futuro.'},{tipo:'ouvir',audio:'What are you going to do tomorrow?',opcoes:['O que você vai fazer amanhã?','O que fez ontem?','Onde vai morar?'],resposta:'O que você vai fazer amanhã?'},{tipo:'digitar',fonte:'Nós vamos viajar no próximo mês.',resposta:'We are going to travel next month',aceitas:['We are going to travel next month','We’re going to travel next month'],explicacao:'We are going to + verbo.'}]},
{id:'l15',nome:'Everyday expressions',icone:'✨',objetivo:'Entender expressões comuns',dica:'No worries = sem problemas; Sounds good = parece ótimo; I’m on my way = estou a caminho.',itens:[{tipo:'escolha',pergunta:'O que significa No worries?',opcoes:['Sem problemas.','Estou preocupado.','Não sei.'],resposta:'Sem problemas.',explicacao:'No worries é uma resposta informal e amigável.'},{tipo:'escolha',pergunta:'Alguém diz Sounds good! O que quer dizer?',opcoes:['Parece ótimo!','Está muito alto!','Não estou ouvindo.'],resposta:'Parece ótimo!',explicacao:'Sounds good demonstra concordância.'},{tipo:'ouvir',audio:'I’m on my way.',opcoes:['Estou a caminho.','Estou perdido.','Estou em casa.'],resposta:'Estou a caminho.'},{tipo:'digitar',fonte:'Não se preocupe.',resposta:'Don’t worry',aceitas:['Dont worry','Don’t worry','Do not worry'],explicacao:'Don’t worry é uma forma comum de tranquilizar alguém.'}]}
]}

  ]
};
