/* js/curso2.js — unidades 7 e 8 do A1 */
window.CURSO.unidades.push({
  id: "u7", nome: "Minha rotina", icone: "⏰", descricao: "Horas, presente simples e o dia a dia",
  licoes: [
    {
      id: "l16", nome: "What time do you wake up?", icone: "🕗",
      objetivo: "Falar as horas e contar sua rotina no presente simples",
      explicacao: "No presente simples, com I, you, we e they o verbo fica igual: I wake up at six. Com he, she e it acrescentamos -s: she wakes up at seven. As horas usam at: at six o’clock, at half past seven, at a quarter to eight.",
      dica: "wake up = acordar; get up = levantar; have breakfast = tomar café da manhã; go to bed = ir dormir.",
      itens: [
        { tipo: "escolha", pergunta: "Qual frase está correta?", opcoes: ["She wake up at seven.", "She wakes up at seven.", "She waking up at seven."], resposta: "She wakes up at seven.", explicacao: "Com he, she e it o verbo ganha -s: she wakes up." },
        { tipo: "completar", frase: "I ___ up at six o’clock every day.", traducao: "Eu acordo às seis todos os dias.", opcoes: ["wake", "wakes", "waking"], resposta: "wake", explicacao: "Com I o verbo fica na forma base, sem -s." },
        { tipo: "ouvir", audio: "What time do you get up?", opcoes: ["Que horas você se levanta?", "Que horas você dorme?", "Onde você almoça?"], resposta: "Que horas você se levanta?" },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Eu tomo café às sete e meia.", resposta: "I have breakfast at half past seven", aceitas: ["I have breakfast at half past seven", "I eat breakfast at half past seven", "I have breakfast at seven thirty"], explicacao: "half past seven = sete e meia; have breakfast = tomar café da manhã." },
        { tipo: "escolha", pergunta: "Como se diz 7h45?", opcoes: ["a quarter to eight", "half past seven", "a quarter past seven"], resposta: "a quarter to eight", explicacao: "a quarter to eight = quinze para as oito; a quarter past seven = sete e quinze." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Ela vai trabalhar de ônibus.", resposta: "She goes to work by bus", aceitas: ["She goes to work by bus", "She goes to work by the bus"], explicacao: "Com she o verbo ganha -s: goes. by bus = de ônibus." }
      ]
    },
    {
      id: "l17", nome: "My day at work", icone: "💼",
      objetivo: "Descrever o seu dia: partes do dia, dias da semana e verbos de rotina",
      explicacao: "Usamos in the morning, in the afternoon, in the evening, mas at night. Com dias da semana usamos on: on Monday, on Sundays. Depois de every não há artigo: every day, every morning.",
      dica: "start work = começar a trabalhar; finish = terminar; go back home = voltar para casa; take a shower = tomar banho.",
      itens: [
        { tipo: "completar", frase: "I start work ___ eight.", traducao: "Eu começo a trabalhar às oito.", opcoes: ["in", "on", "at"], resposta: "at", explicacao: "Usamos at com horas." },
        { tipo: "completar", frase: "She works ___ night, from ten to six.", traducao: "Ela trabalha à noite, das dez às seis.", opcoes: ["in", "at", "on"], resposta: "at", explicacao: "at night = à noite; nas outras partes do dia usamos in: in the morning, in the evening." },
        { tipo: "escolha", pergunta: "Qual frase significa “Eu trabalho em casa às segundas-feiras”?", opcoes: ["I work at home on Mondays.", "I work at home in Mondays.", "I working at home on Mondays."], resposta: "I work at home on Mondays.", explicacao: "Dias da semana usam on: on Mondays = às segundas." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Eu trabalho das nove às seis.", resposta: "I work from nine to six", aceitas: ["I work from nine to six", "I work from nine until six", "I work from 9 to 6"], explicacao: "from … to … = de … a …" },
        { tipo: "ouvir", audio: "I start work at nine and finish at six.", pergunta: "O que a pessoa disse?", opcoes: ["Eu começo a trabalhar às nove e termino às seis.", "Eu começo a trabalhar às seis e termino às nove.", "Eu trabalho em casa todos os dias."], resposta: "Eu começo a trabalhar às nove e termino às seis." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Eu tomo banho e vou dormir às onze.", resposta: "I take a shower and go to bed at eleven", aceitas: ["I take a shower and go to bed at eleven", "I take a shower and go to bed at 11"], explicacao: "take a shower = tomar banho; com and os dois verbos ficam no presente simples." }
      ]
    },
    {
      id: "l18", nome: "How often?", icone: "🔁",
      objetivo: "Falar de frequência e fazer perguntas sobre hábitos",
      explicacao: "Os advérbios de frequência vão antes do verbo principal: I always drink water. Mas depois do verbo to be: I am never late. A pergunta é How often…? e a resposta costuma ser every day, twice a week, once a month.",
      dica: "always = sempre; usually = normalmente; often = frequentemente; sometimes = às vezes; rarely = raramente; never = nunca.",
      itens: [
        { tipo: "escolha", pergunta: "Qual frase está correta?", opcoes: ["I always drink water in the morning.", "I drink always water in the morning.", "Always I drink water in the morning."], resposta: "I always drink water in the morning.", explicacao: "O advérbio de frequência fica antes do verbo principal." },
        { tipo: "completar", frase: "He ___ comes late.", traducao: "Ele nunca chega atrasado.", opcoes: ["never", "always never", "not never"], resposta: "never", explicacao: "never já é negativa: não usamos not com never." },
        { tipo: "escolha", pergunta: "Qual frase significa “Eu sou sempre pontual”?", opcoes: ["I am always on time.", "I always am on time.", "I am never on time."], resposta: "I am always on time.", explicacao: "Com o verbo to be o advérbio vem depois: I am always." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Ela estuda inglês duas vezes por semana.", resposta: "She studies English twice a week", aceitas: ["She studies English twice a week", "She studies English two times a week"], explicacao: "study vira studies com she; twice a week = duas vezes por semana." },
        { tipo: "ouvir", audio: "How often do you go to the gym?", pergunta: "O que a pessoa perguntou?", opcoes: ["Com que frequência você vai à academia?", "Você vai à academia hoje?", "Onde fica a academia?"], resposta: "Com que frequência você vai à academia?" },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Eu às vezes janto fora.", resposta: "I sometimes have dinner out", aceitas: ["I sometimes have dinner out", "Sometimes I have dinner out", "I sometimes eat dinner out"], explicacao: "sometimes pode ficar antes do verbo ou no começo da frase." }
      ]
    }
  ]
});
window.CURSO.unidades.push({
  id: "u8", nome: "Casa e família", icone: "🏠", descricao: "Família, casa e onde ficam as coisas",
  licoes: [
    {
      id: "l19", nome: "My family", icone: "👨‍👩‍👧",
      objetivo: "Falar da família usando have e os possessivos my, his, her",
      explicacao: "Com he, she e it usamos has: She has two brothers. Os possessivos não mudam com o número: my sister e my brothers. his = dele; her = dela.",
      dica: "parents = pais; brothers and sisters = irmãos; married = casado(a); single = solteiro(a); children = filhos.",
      itens: [
        { tipo: "completar", frase: "She ___ two brothers.", traducao: "Ela tem dois irmãos.", opcoes: ["have", "has", "haves"], resposta: "has", explicacao: "Com she usamos has." },
        { tipo: "escolha", pergunta: "Qual frase está correta?", opcoes: ["His mother is a nurse.", "He mother is a nurse.", "His mother have a nurse."], resposta: "His mother is a nurse.", explicacao: "his = dele; para a profissão usamos is a + profissão." },
        { tipo: "escolha", pergunta: "O que significa “We live with our parents”?", opcoes: ["Nós moramos com os nossos pais.", "Eles moram com nossos pais.", "Nós moramos com nossos filhos."], resposta: "Nós moramos com os nossos pais.", explicacao: "we = nós; our = nosso; parents = pais." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Eu tenho uma irmã e dois irmãos.", resposta: "I have one sister and two brothers", aceitas: ["I have one sister and two brothers", "I have a sister and two brothers"], explicacao: "Com I usamos have." },
        { tipo: "ouvir", audio: "My sister is married and has two children.", pergunta: "O que a pessoa disse?", opcoes: ["Minha irmã é casada e tem dois filhos.", "Minha irmã é solteira e tem dois gatos.", "Meu irmão é casado e tem duas filhas."], resposta: "Minha irmã é casada e tem dois filhos." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "O marido dela é professor.", resposta: "Her husband is a teacher", aceitas: ["Her husband is a teacher"], explicacao: "her = dela; profissões no singular levam a: a teacher." }
      ]
    },
    {
      id: "l20", nome: "At home", icone: "🛋️",
      objetivo: "Descrever a sua casa com there is, there are e partes da casa",
      explicacao: "there is para uma coisa: There is a sofa in the living room. there are para várias: There are two bedrooms. Na pergunta invertemos: Is there…? / Are there…?",
      dica: "living room = sala; kitchen = cozinha; bedroom = quarto; bathroom = banheiro; garden = jardim; garage = garagem.",
      itens: [
        { tipo: "completar", frase: "___ two bedrooms in my house.", traducao: "Há dois quartos na minha casa.", opcoes: ["There is", "There are", "There have"], resposta: "There are", explicacao: "two bedrooms é plural: there are." },
        { tipo: "completar", frase: "There ___ a big table in the kitchen.", traducao: "Há uma mesa grande na cozinha.", opcoes: ["is", "are", "have"], resposta: "is", explicacao: "a big table é singular: there is." },
        { tipo: "escolha", pergunta: "Qual pergunta significa “Há jardim na sua casa?”", opcoes: ["Is there a garden in your house?", "There is a garden in your house?", "Are there a garden in your house?"], resposta: "Is there a garden in your house?", explicacao: "A pergunta inverte o verbo: Is there…?" },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Minha casa tem três quartos e um jardim.", resposta: "My house has three bedrooms and a garden", aceitas: ["My house has three bedrooms and a garden", "There are three bedrooms and a garden in my house"], explicacao: "my house has… = minha casa tem…" },
        { tipo: "ouvir", audio: "There is a small bathroom next to the kitchen.", pergunta: "O que a pessoa disse?", opcoes: ["Há um banheiro pequeno ao lado da cozinha.", "Há uma cozinha pequena ao lado do banheiro.", "Não há banheiro perto da cozinha."], resposta: "Há um banheiro pequeno ao lado da cozinha." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Não há garagem na minha casa.", resposta: "There is no garage in my house", aceitas: ["There is no garage in my house", "There isn’t a garage in my house", "There isn't a garage in my house"], explicacao: "no + substantivo = não há; também se diz there isn’t a…" }
      ]
    },
    {
      id: "l21", nome: "Where is it?", icone: "📍",
      objetivo: "Usar preposições de lugar e pedir informações",
      explicacao: "on the table (sobre), in the box (dentro), under the bed (embaixo), next to the door (ao lado), between the sofa and the wall (entre), in front of (na frente), behind (atrás).",
      dica: "Where is…? = Onde está…? Where are…? = Onde estão…?",
      itens: [
        { tipo: "completar", frase: "The keys are ___ the table.", traducao: "As chaves estão na mesa.", opcoes: ["in", "on", "under"], resposta: "on", explicacao: "on = sobre uma superfície." },
        { tipo: "escolha", pergunta: "O que significa “The bag is under the bed”?", opcoes: ["A bolsa está embaixo da cama.", "A bolsa está sobre a cama.", "A bolsa está ao lado da cama."], resposta: "A bolsa está embaixo da cama.", explicacao: "under = embaixo." },
        { tipo: "completar", frase: "The bank is ___ the supermarket and the pharmacy.", traducao: "O banco fica entre o supermercado e a farmácia.", opcoes: ["between", "next", "behind"], resposta: "between", explicacao: "between … and … = entre … e …" },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "O banheiro fica ao lado do meu quarto.", resposta: "The bathroom is next to my bedroom", aceitas: ["The bathroom is next to my bedroom", "The bathroom is beside my bedroom"], explicacao: "next to = ao lado de." },
        { tipo: "ouvir", audio: "Excuse me, where is the bus stop?", pergunta: "O que a pessoa perguntou?", opcoes: ["Onde é o ponto de ônibus?", "Onde é a estação de trem?", "A que horas passa o ônibus?"], resposta: "Onde é o ponto de ônibus?" },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "O livro está em frente à televisão.", resposta: "The book is in front of the TV", aceitas: ["The book is in front of the TV", "The book is in front of the television"], explicacao: "in front of = na frente de (o oposto de behind)." }
      ]
    }
  ]
});
