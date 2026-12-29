/* js/curso3.js — unidades 9 e 10 do A1 */
window.CURSO.unidades.push({
  id: "u9", nome: "Comida e restaurante", icone: "🍽️", descricao: "Pedir comida, falar do que gosta e usar some e any",
  licoes: [
    {
      id: "l22", nome: "I’m hungry", icone: "🍞",
      objetivo: "Pedir e oferecer comida com would like, some e any",
      explicacao: "would like é mais educado que want: I would like a coffee (I’d like…). some em afirmativas: I have some bread. any em negativas e perguntas: I don’t have any milk. Do you have any juice? Incontáveis não têm plural: water, bread, rice, coffee, milk.",
      dica: "contável = an apple, two apples; incontável = some water, a glass of water.",
      itens: [
        { tipo: "completar", frase: "I ___ some water, please.", traducao: "Eu queria um pouco de água, por favor.", opcoes: ["would like", "like", "want like"], resposta: "would like", explicacao: "would like = gostaria (mais educado que want)." },
        { tipo: "escolha", pergunta: "Qual frase está correta?", opcoes: ["I don’t have any milk.", "I don’t have some milk.", "I not have any milk."], resposta: "I don’t have any milk.", explicacao: "Em negativa usamos any." },
        { tipo: "completar", frase: "Do you have ___ bread?", traducao: "Você tem pão?", opcoes: ["some", "any", "a"], resposta: "any", explicacao: "Em perguntas usamos any." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Eu queria um sanduíche, por favor.", resposta: "I would like a sandwich, please", aceitas: ["I would like a sandwich, please", "I’d like a sandwich, please", "I'd like a sandwich, please"], explicacao: "would like + a + substantivo contável." },
        { tipo: "ouvir", audio: "Would you like some coffee?", pergunta: "O que a pessoa ofereceu?", opcoes: ["Você gostaria de um pouco de café?", "Você tem café?", "Você quer açúcar no café?"], resposta: "Você gostaria de um pouco de café?" },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Eu não tenho açúcar em casa.", resposta: "I don’t have any sugar at home", aceitas: ["I don’t have any sugar at home", "I don't have any sugar at home", "I don't have sugar at home", "I don’t have sugar at home"], explicacao: "açúcar é incontável: any sugar, sem plural." }
      ]
    },
    {
      id: "l23", nome: "At the restaurant", icone: "🍽️",
      objetivo: "Pedir no restaurante: cardápio, pedido, conta e pagamento",
      explicacao: "Para pedir: I’d like… / Can I have…? Para pedir uma sugestão: What do you recommend? O garçom pergunta: Are you ready to order? No fim: Could we have the bill, please?",
      dica: "menu = cardápio; starter = entrada; main course = prato principal; dessert = sobremesa; bill (UK) / check (EUA) = conta; tip = gorjeta; waiter = garçom.",
      itens: [
        { tipo: "escolha", pergunta: "Você quer pedir a entrada. Qual frase usar?", opcoes: ["I’d like the soup as a starter, please.", "I want the bill, please.", "Can you bring the dessert first?"], resposta: "I’d like the soup as a starter, please.", explicacao: "starter = entrada." },
        { tipo: "completar", frase: "Could we have the ___, please?", traducao: "Podemos ter a conta, por favor?", opcoes: ["bill", "menu", "tip"], resposta: "bill", explicacao: "the bill = a conta." },
        { tipo: "escolha", pergunta: "O garçom pergunta “Are you ready to order?”. O que ele quer saber?", opcoes: ["Se você já pode fazer o pedido.", "Se você já pagou.", "Se você quer a sobremesa."], resposta: "Se você já pode fazer o pedido.", explicacao: "to order = fazer o pedido." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Eu queria um café sem açúcar.", resposta: "I would like a coffee without sugar", aceitas: ["I would like a coffee without sugar", "I’d like a coffee without sugar", "I'd like a coffee with no sugar", "I would like a coffee with no sugar"], explicacao: "without / with no = sem." },
        { tipo: "ouvir", audio: "Can I have the chicken with rice, please?", pergunta: "O que a pessoa pediu?", opcoes: ["Pode me trazer o frango com arroz, por favor?", "Pode me trazer o peixe com legumes, por favor?", "A conta, por favor."], resposta: "Pode me trazer o frango com arroz, por favor?" },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "A comida está muito boa.", resposta: "The food is very good", aceitas: ["The food is very good", "The food is really good"], explicacao: "food é incontável: the food is." }
      ]
    },
    {
      id: "l24", nome: "What do you like?", icone: "😋",
      objetivo: "Falar do que gosta e não gosta com like, love, hate e adjetivos",
      explicacao: "like, love e hate podem ser seguidos de substantivo ou de verbo com -ing: I like rice / I like cooking. Para negar: I don’t like fish. Para perguntar: Do you like…?",
      dica: "delicious = delicioso; sweet = doce; salty = salgado; healthy = saudável; spicy = apimentado; fresh = fresco.",
      itens: [
        { tipo: "completar", frase: "I don’t ___ fish.", traducao: "Eu não gosto de peixe.", opcoes: ["like", "likes", "liking"], resposta: "like", explicacao: "Com I usamos a forma base." },
        { tipo: "escolha", pergunta: "Qual frase está correta?", opcoes: ["She loves cooking.", "She love cooking.", "She loves cook."], resposta: "She loves cooking.", explicacao: "Com she o verbo ganha -s e depois de love usamos -ing." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Eu não gosto de comida apimentada.", resposta: "I don’t like spicy food", aceitas: ["I don’t like spicy food", "I don't like spicy food"], explicacao: "spicy = apimentado; food é incontável." },
        { tipo: "escolha", pergunta: "O que significa “The soup is too salty”?", opcoes: ["A sopa está salgada demais.", "A sopa está doce demais.", "A sopa está muito saudável."], resposta: "A sopa está salgada demais.", explicacao: "too = demais (excesso)." },
        { tipo: "ouvir", audio: "Do you like coffee? Yes, I do. But I prefer tea.", pergunta: "O que a pessoa prefere?", opcoes: ["Ela prefere chá.", "Ela prefere café.", "Ela não gosta de café."], resposta: "Ela prefere chá." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Eu adoro frutas frescas.", resposta: "I love fresh fruit", aceitas: ["I love fresh fruit", "I love fresh fruits"], explicacao: "love = adorar; fresh = fresco." }
      ]
    }
  ]
});
window.CURSO.unidades.push({
  id: "u10", nome: "Compras e dinheiro", icone: "🛍️", descricao: "Preços, roupas e perguntas de compra",
  licoes: [
    {
      id: "l25", nome: "How much is it?", icone: "💰",
      objetivo: "Perguntar preços e usar this, that, these e those",
      explicacao: "this (este, perto) / these (estes); that (aquele, longe) / those (aqueles). Para preço: How much is it? How much are they? Resposta: It’s R$ 50. / They’re two reais.",
      dica: "cheap = barato; expensive = caro; a discount = um desconto; cash = dinheiro vivo; credit card = cartão de crédito.",
      itens: [
        { tipo: "escolha", pergunta: "Qual pergunta está correta para o plural?", opcoes: ["How much are these shoes?", "How much is these shoes?", "How much these shoes?"], resposta: "How much are these shoes?", explicacao: "these shoes é plural: are." },
        { tipo: "completar", frase: "___ jacket is too expensive.", traducao: "Aquela jaqueta é cara demais.", opcoes: ["That", "These", "This"], resposta: "That", explicacao: "that = aquela (uma só, longe)." },
        { tipo: "completar", frase: "How much ___ it?", traducao: "Quanto custa?", opcoes: ["is", "are", "does"], resposta: "is", explicacao: "How much is it? = quanto custa?" },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Quanto custam estes tênis?", resposta: "How much are these shoes", aceitas: ["How much are these shoes", "How much are these shoes?"], explicacao: "sujeito plural: are." },
        { tipo: "ouvir", audio: "It’s fifty reais. Do you have a discount?", pergunta: "O que a pessoa perguntou?", opcoes: ["Você tem desconto?", "Você aceita cartão?", "Pode ser em dinheiro?"], resposta: "Você tem desconto?" },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Vocês aceitam cartão de crédito?", resposta: "Do you accept credit card", aceitas: ["Do you accept credit card", "Do you accept credit cards", "Do you accept credit card?"], explicacao: "Do you accept…? = vocês aceitam…?" }
      ]
    },
    {
      id: "l26", nome: "Clothes and sizes", icone: "👕",
      objetivo: "Comprar roupa: tamanhos, provar e dizer como ficou",
      explicacao: "to try on = provar; size = tamanho; small, medium, large (S, M, L). How does it fit? = como ficou? It fits well / it’s too big / it’s too small.",
      dica: "shirt = camisa; T-shirt = camiseta; jeans = calça jeans; shoes = sapatos; jacket = jaqueta; dress = vestido.",
      itens: [
        { tipo: "completar", frase: "Can I ___ on this shirt?", traducao: "Posso provar esta camisa?", opcoes: ["try", "take", "put"], resposta: "try", explicacao: "to try on = provar roupa." },
        { tipo: "escolha", pergunta: "Qual frase significa “Está grande demais”?", opcoes: ["It’s too big.", "It’s too small.", "It’s big enough."], resposta: "It’s too big.", explicacao: "too big = grande demais; too small = pequeno demais." },
        { tipo: "escolha", pergunta: "Você precisa de um tamanho maior. O que dizer?", opcoes: ["Do you have a larger size?", "Do you have a cheaper size?", "Can I try the bill?"], resposta: "Do you have a larger size?", explicacao: "larger size = tamanho maior." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Eu gostaria de experimentar este vestido.", resposta: "I would like to try on this dress", aceitas: ["I would like to try on this dress", "I’d like to try on this dress", "I'd like to try on this dress", "I'd like to try this dress on", "I would like to try this dress on"], explicacao: "would like to + verbo; try on = provar." },
        { tipo: "ouvir", audio: "The jeans are too small. Can I try a bigger size?", pergunta: "O que a pessoa quer?", opcoes: ["Ela quer experimentar um tamanho maior.", "Ela quer trocar a cor.", "Ela quer o desconto."], resposta: "Ela quer experimentar um tamanho maior." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Quanto custa esta camiseta azul?", resposta: "How much is this blue T-shirt", aceitas: ["How much is this blue T-shirt", "How much is this blue T shirt", "How much is this blue t-shirt"], explicacao: "this = esta; T-shirt = camiseta." }
      ]
    },
    {
      id: "l27", nome: "At the supermarket", icone: "🛒",
      objetivo: "Pedir quantidades, perguntar onde fica e resolver problemas na loja",
      explicacao: "How much + incontável: How much rice? How many + contável: How many apples? Quantidades: a bottle of water, a kilo of tomatoes, a packet of rice, a carton of milk, a loaf of bread.",
      dica: "aisle = corredor; checkout = caixa; trolley (UK) / cart (EUA) = carrinho; receipt = recibo; out of stock = sem estoque.",
      itens: [
        { tipo: "completar", frase: "How ___ apples do you want?", traducao: "Quantas maçãs você quer?", opcoes: ["much", "many", "a lot"], resposta: "many", explicacao: "apples é contável: how many." },
        { tipo: "escolha", pergunta: "Qual quantidade está correta para água?", opcoes: ["a bottle of water", "a packet of water", "a loaf of water"], resposta: "a bottle of water", explicacao: "a bottle of water = uma garrafa de água." },
        { tipo: "completar", frase: "Excuse me, where ___ the milk?", traducao: "Com licença, onde fica o leite?", opcoes: ["is", "are", "do"], resposta: "is", explicacao: "milk é incontável (singular): is." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Eu preciso de um quilo de tomates e uma caixa de leite.", resposta: "I need a kilo of tomatoes and a carton of milk", aceitas: ["I need a kilo of tomatoes and a carton of milk", "I need one kilo of tomatoes and a carton of milk"], explicacao: "a kilo of = um quilo de; a carton of milk = uma caixa de leite." },
        { tipo: "ouvir", audio: "Sorry, we are out of stock. It arrives on Thursday.", pergunta: "O que o vendedor disse?", opcoes: ["Desculpe, está sem estoque; chega na quinta.", "Chegou hoje de manhã.", "Está em promoção até quinta."], resposta: "Desculpe, está sem estoque; chega na quinta." },
        { tipo: "digitar", pergunta: "Traduza para o inglês", fonte: "Eu pago em dinheiro.", resposta: "I pay in cash", aceitas: ["I pay in cash", "I will pay in cash", "I’ll pay in cash"], explicacao: "in cash = em dinheiro vivo." }
      ]
    }
  ]
});
