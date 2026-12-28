// Exercícios interativos do TutorPT.
// Cada tema tem 5 questões: escolher a opção certa ou completar a frase.
// "why" é a explicação curta que aparece logo depois da resposta.
const EXERCISES = {
  "muito-muita": [
    { q: "Tem ___ gente na praia hoje.", options: ["muito", "muita", "muitos"], answer: 1, why: "Gente é feminino singular: muita gente." },
    { q: "Eu trabalho ___ todos os dias.", options: ["muita", "muitos", "muito"], answer: 2, why: "Depois do verbo, muito não muda: trabalho muito." },
    { q: "Ela tem ___ alunos novos.", options: ["muitos", "muita", "muito"], answer: 0, why: "Alunos é masculino plural: muitos alunos." },
    { q: "A comida está ___ boa!", options: ["muita", "muito", "muitas"], answer: 1, why: "Antes de adjetivo, muito não muda: muito boa." },
    { q: "Complete: “Preciso de ___ água, por favor.” (água = feminino)", type: "text", answers: ["muita"], why: "Água é feminino singular: muita água." }
  ],
  "ser-estar": [
    { q: "Eu ___ brasileiro.", options: ["estou", "sou", "fica"], answer: 1, why: "Origem/identidade usa ser: eu sou brasileiro." },
    { q: "Hoje ela ___ cansada.", options: ["é", "está", "são"], answer: 1, why: "Estado de agora usa estar: está cansada." },
    { q: "Onde ___ o banheiro?", options: ["é", "está", "sou"], answer: 1, why: "Localização usa estar (ou fica): onde está/ fica o banheiro?" },
    { q: "Ele ___ médico.", options: ["está", "é", "fica"], answer: 1, why: "Profissão usa ser: ele é médico." },
    { q: "Complete: “Nós ___ em casa agora.” (estar)", type: "text", answers: ["estamos"], why: "Localização agora: nós estamos em casa." }
  ],
  "por-para": [
    { q: "Este presente é ___ você.", options: ["por", "para", "pelo"], answer: 1, why: "Destino/destinatário usa para: para você." },
    { q: "Obrigado ___ ajuda!", options: ["para", "por", "a"], answer: 1, why: "Motivo/agradecimento usa por: obrigado pela ajuda (por + a = pela)." },
    { q: "Vou viajar ___ o Rio amanhã.", options: ["por", "para", "pelo"], answer: 1, why: "Destino de viagem usa para: para o Rio." },
    { q: "Ele passou ___ aqui ontem.", options: ["para", "por", "de"], answer: 1, why: "Passar por um lugar: passou por aqui." },
    { q: "Complete: “Estudo português ___ viajar ao Brasil.” (objetivo)", type: "text", answers: ["para"], why: "Objetivo usa para: estudo para viajar." }
  ],
  "contracoes": [
    { q: "Moro ___ Brasil.", options: ["em o", "no", "na"], answer: 1, why: "Em + o = no: moro no Brasil." },
    { q: "Ela é ___ Portugal.", options: ["de o", "do", "de"], answer: 2, why: "Portugal não usa artigo aqui: ela é de Portugal." },
    { q: "Vou ___ praia no sábado.", options: ["a a", "à", "ao"], answer: 1, why: "A + a = à: vou à praia." },
    { q: "O livro está ___ mesa.", options: ["em a", "na", "no"], answer: 1, why: "Em + a = na: na mesa." },
    { q: "Complete: “Gosto ___ café brasileiro.” (de + o)", type: "text", answers: ["do"], why: "De + o = do: gosto do café." }
  ],
  "genero": [
    { q: "Qual é o artigo certo: ___ problema", options: ["a", "o", "uma"], answer: 1, why: "Problema é masculino: o problema (palavra grega em -ma)." },
    { q: "Qual é o artigo certo: ___ mão", options: ["o", "a", "um"], answer: 1, why: "Mão é feminino: a mão, apesar de terminar em -o." },
    { q: "___ dia está bonito hoje.", options: ["A", "O", "Uma"], answer: 1, why: "Dia é masculino: o dia." },
    { q: "Ela comprou ___ casa nova.", options: ["um", "uma", "o"], answer: 1, why: "Casa é feminino: uma casa nova." },
    { q: "Complete com o artigo: “___ foto ficou linda.”", type: "text", answers: ["a"], why: "Foto é feminino (a fotografia): a foto." }
  ],
  "gostar-de": [
    { q: "Eu gosto ___ música brasileira.", options: ["a", "de", "em"], answer: 1, why: "Gostar pede de: gosto de música." },
    { q: "Ela gosta ___ você.", options: ["de", "a", "para"], answer: 0, why: "Gostar de alguém: ela gosta de você." },
    { q: "Você gosta ___ café?", options: ["o", "de", "do"], answer: 1, why: "Na pergunta geral: você gosta de café?" },
    { q: "Nós gostamos ___ viajar.", options: ["a", "de", "em"], answer: 1, why: "Antes de verbo também vai de: gostamos de viajar." },
    { q: "Complete: “Ele não gosta ___ acordar cedo.”", type: "text", answers: ["de"], why: "Gostar sempre com de: não gosta de acordar cedo." }
  ],
  "presente-rotina": [
    { q: "Eu ___ português todos os dias. (falar)", options: ["fala", "falo", "falam"], answer: 1, why: "Eu falo." },
    { q: "Ela ___ café de manhã. (beber)", options: ["bebo", "bebe", "bebem"], answer: 1, why: "Ela bebe." },
    { q: "Nós ___ no Brasil. (morar)", options: ["mora", "moramos", "moram"], answer: 1, why: "Nós moramos." },
    { q: "Eles ___ futebol no sábado. (jogar)", options: ["joga", "jogamos", "jogam"], answer: 2, why: "Eles jogam." },
    { q: "Complete: “Você ___ inglês?” (falar)", type: "text", answers: ["fala"], why: "Você fala, igual a ele/ela." }
  ],
  "presente-continuo": [
    { q: "Agora eu ___ estudando.", options: ["sou", "estou", "vou"], answer: 1, why: "Agora = estar + -ando: estou estudando." },
    { q: "Ela está ___ no telefone. (falar)", options: ["fala", "falando", "falou"], answer: 1, why: "Está falando." },
    { q: "Nós estamos ___ o almoço. (fazer)", options: ["fazendo", "feito", "faz"], answer: 0, why: "Estamos fazendo." },
    { q: "O bebê está ___. (dormir)", options: ["dormindo", "dorme", "dormiu"], answer: 0, why: "Está dormindo." },
    { q: "Complete: “Eles estão ___ para a aula.” (vir)", type: "text", answers: ["vindo"], why: "Estão vindo." }
  ],
  "passado-perfeito": [
    { q: "Ontem eu ___ para a praia. (ir)", options: ["vou", "fui", "ia"], answer: 1, why: "Ontem, ação fechada: eu fui." },
    { q: "Ela ___ o trabalho ontem. (fazer)", options: ["faz", "fez", "fazia"], answer: 1, why: "Ela fez (passado fechado de fazer)." },
    { q: "Nós ___ pizza no sábado. (comer)", options: ["comemos", "come", "comeram"], answer: 0, why: "Nós comemos." },
    { q: "Você ___ a mensagem? (ver)", options: ["viu", "vê", "via"], answer: 0, why: "Você viu?" },
    { q: "Complete: “Ontem ele ___ cedo.” (chegar)", type: "text", answers: ["chegou"], why: "Ele chegou." }
  ],
  "passado-continuo": [
    { q: "Quando eu era criança, ___ na rua todos os dias. (brincar)", options: ["brinquei", "brincava", "brinco"], answer: 1, why: "Hábito no passado usa o imperfeito: brincava." },
    { q: "Eu estava dormindo quando o telefone ___. (tocar)", options: ["tocava", "tocou", "toca"], answer: 1, why: "A interrupção é fechada: o telefone tocou." },
    { q: "Antigamente, ela ___ em São Paulo. (morar)", options: ["morou", "morava", "mora"], answer: 1, why: "Cenário/hábito antigo: morava." },
    { q: "Enquanto eu cozinhava, ele ___ a mesa. (arrumar)", options: ["arrumava", "arrumou", "arruma"], answer: 0, why: "Duas ações de fundo ao mesmo tempo: arrumava." },
    { q: "Complete: “Eu ___ televisão quando você chegou.” (assistir, cenário)", type: "text", answers: ["assistia", "estava assistindo"], why: "Cenário: assistia / estava assistindo." }
  ],
  "futuro-ir": [
    { q: "Amanhã eu ___ viajar.", options: ["vou", "fui", "estava"], answer: 0, why: "Futuro do dia a dia: vou + infinitivo." },
    { q: "Ela vai ___ amanhã cedo. (chegar)", options: ["chegou", "chegar", "chega"], answer: 1, why: "Vai chegar (infinitivo depois de vai)." },
    { q: "Nós vamos ___ no sábado. (sair)", options: ["sair", "saímos", "saiu"], answer: 0, why: "Vamos sair." },
    { q: "Você vai ___ comigo? (vir)", options: ["veio", "vir", "vem"], answer: 1, why: "Vai vir comigo?" },
    { q: "Complete: “Eles ___ estudar hoje à noite.” (ir)", type: "text", answers: ["vão"], why: "Eles vão estudar." }
  ],
  "condicional-gostaria": [
    { q: "Eu ___ um café, por favor. (pedido educado)", options: ["quero", "queria", "quis"], answer: 1, why: "Queria/gostaria deixa o pedido educado: eu queria um café." },
    { q: "Você ___ me ajudar?", options: ["pode", "poderia", "pôde"], answer: 1, why: "Poderia é a forma educada de pedir." },
    { q: "Se eu tivesse dinheiro, ___ viajar.", options: ["vou", "iria", "fui"], answer: 1, why: "Hipótese: iria viajar." },
    { q: "Ela gostaria ___ morar no Brasil.", options: ["a", "de", "em"], answer: 1, why: "Gostaria de + infinitivo." },
    { q: "Complete o pedido educado: “Eu ___ reservar uma mesa.” (gostar)", type: "text", answers: ["gostaria"], why: "Eu gostaria de reservar uma mesa." }
  ],
  "comparativo": [
    { q: "São Paulo é ___ que o Rio. (grande)", options: ["mais grande", "maior", "grande"], answer: 1, why: "Grande vira maior: maior que." },
    { q: "Este restaurante é ___ caro que aquele.", options: ["mais", "muito", "tão"], answer: 0, why: "Mais caro que." },
    { q: "Ela fala português ___ que eu. (bem)", options: ["mais bem", "melhor", "bom"], answer: 1, why: "Bem vira melhor: fala melhor que eu." },
    { q: "Hoje está ___ quente ___ ontem. (igual)", options: ["mais / que", "tão / quanto", "muito / que"], answer: 1, why: "Igualdade: tão quente quanto ontem." },
    { q: "Complete: “Este é o ___ restaurante da cidade.” (bom, o melhor de todos)", type: "text", answers: ["melhor"], why: "O melhor restaurante da cidade." }
  ],
  "perguntas": [
    { q: "___ você mora?", options: ["Quando", "Onde", "Quem"], answer: 1, why: "Lugar: onde você mora?" },
    { q: "___ custa isto?", options: ["Quanto", "Qual", "Como"], answer: 0, why: "Preço: quanto custa?" },
    { q: "___ é o seu nome?", options: ["Onde", "Qual", "Quando"], answer: 1, why: "Qual é o seu nome?" },
    { q: "___ você estuda português? — Porque vou viajar.", options: ["Onde", "Por que", "Quem"], answer: 1, why: "Motivo: por que...? Porque..." },
    { q: "Complete: “___ horas são?”", type: "text", answers: ["que"], why: "Que horas são?" }
  ],
  "restaurante": [
    { q: "Para pedir a conta, você diz:", options: ["A conta, por favor.", "O cardápio, por favor.", "Uma mesa, por favor."], answer: 0, why: "A conta, por favor." },
    { q: "“Você aceita Pix?” significa:", options: ["Posso pagar com Pix?", "O Pix está no cardápio?", "Você tem Pix de sobremesa?"], answer: 0, why: "Pergunta se o restaurante aceita pagamento por Pix." },
    { q: "Para pedir sem cebola:", options: ["Com muita cebola.", "Sem cebola, por favor.", "Cebola à parte."], answer: 1, why: "Sem cebola, por favor." },
    { q: "O garçom pergunta: “Para beber?” Você responde:", options: ["Um suco de laranja, por favor.", "A conta, por favor.", "Bem passado, por favor."], answer: 0, why: "Para beber: um suco de laranja." },
    { q: "Complete: “Eu ___ um café, por favor.” (pedido educado)", type: "text", answers: ["queria", "gostaria de"], why: "Eu queria / gostaria de um café, por favor." }
  ],
  "cumprimentos": [
    { q: "Um homem agradece dizendo:", options: ["Obrigada", "Obrigado", "De nada"], answer: 1, why: "Homem diz obrigado; mulher diz obrigada." },
    { q: "Às 20h, você cumprimenta com:", options: ["Bom dia", "Boa tarde", "Boa noite"], answer: 2, why: "À noite: boa noite." },
    { q: "Alguém diz “muito obrigado”. Você responde:", options: ["De nada.", "Bom dia.", "Até logo."], answer: 0, why: "Resposta natural: de nada / imagina." },
    { q: "Para se despedir até amanhã:", options: ["Até amanhã!", "Bom dia!", "Com licença."], answer: 0, why: "Até amanhã!" },
    { q: "Complete: uma mulher diz “muito ___” para agradecer.", type: "text", answers: ["obrigada"], why: "Mulher diz obrigada." }
  ]
};
