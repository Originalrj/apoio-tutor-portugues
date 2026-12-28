const TOPICS = [
  {
    id: "muito-muita", title: "muito × muita × muitos × muitas", level: "A1", category: "Gramática do dia a dia",
    tags: "muito muita quantidade acordo gênero número advérbio adjetivo",
    problem: "O aluno aprende “muito = very / a lot” e usa “muito” para tudo.",
    rule: "Antes de um nome, muito concorda com o nome: muito dinheiro, muita gente, muitos amigos, muitas aulas. Depois de um verbo ou adjetivo, não muda: trabalho muito, estou muito cansada.",
    script: "Before a noun, ‘muito’ copies the noun: masculine or feminine, singular or plural. But after a verb, it never changes: ‘eu trabalho muito’. Think: noun = agreement; verb = always ‘muito’.",
    examples: [["Tenho muito trabalho hoje.", "I have a lot of work today."], ["Tem muita gente aqui.", "There are a lot of people here."], ["Ela tem muitos alunos.", "She has many students."], ["Gosto muito de café.", "I like coffee a lot."]],
    mistake: "“Tenho muita trabalho” / “Ela é muita bonita”. Correção gentil: trabalho é masculino → muito trabalho; depois de é, use muito bonita.",
    practice: "Mostre 6 imagens ou objetos e peça: “Tem muito ou muita…?” Depois peça 3 frases com “eu gosto muito de…”.",
    homework: "Escrever 5 frases sobre a casa dele usando muito, muita, muitos e muitas."
  },
  {
    id: "ser-estar", title: "ser × estar", level: "A1", category: "Verbos essenciais",
    tags: "ser estar sou estou é está identidade estado localização",
    problem: "Em inglês os dois são “to be”, então o aluno mistura tudo.",
    rule: "Ser = o que a pessoa/coisa é (identidade, origem, profissão, característica). Estar = como/onde está agora (estado, emoção, localização).",
    script: "‘Ser’ is what something is: identity, origin, job. ‘Estar’ is how or where it is right now: feelings and location. ‘Eu sou professor’ but ‘eu estou cansado’.",
    examples: [["Eu sou do Brasil.", "I am from Brazil."], ["Ela é médica.", "She is a doctor."], ["Estou cansado hoje.", "I am tired today."], ["O livro está na mesa.", "The book is on the table."]],
    mistake: "“Eu estou brasileiro” e “eu sou em casa”. Volte à pergunta: é identidade ou estado/local de agora?",
    practice: "Duas colunas no quadro: EU SOU / EU ESTOU. O aluno completa 4 frases em cada uma sobre ele.",
    homework: "Gravar um áudio de 1 minuto: quem ele é e como ele está hoje."
  },
  {
    id: "tem", title: "tem = there is / there are", level: "A1", category: "Conversa real",
    tags: "tem há haver there is there are existir",
    problem: "O aluno procura uma palavra separada para “there is” e trava.",
    rule: "Na conversa brasileira, tem serve para “there is / there are”: Tem café? Tem duas pessoas aqui. Há é mais formal/escrito.",
    script: "In everyday Brazilian Portuguese, just use ‘tem’ for ‘there is’ and ‘there are’. ‘Tem café?’ means ‘Is there coffee?’ You will hear ‘há’ mostly in formal writing.",
    examples: [["Tem café?", "Is there coffee?"], ["Tem um banco perto daqui?", "Is there a bank near here?"], ["Tem muita gente na praia.", "There are many people at the beach."], ["Não tem problema.", "No problem."]],
    mistake: "Usar “é” para existência: “É um banco aqui?” Mostre que existência, no dia a dia, é tem.",
    practice: "Descreva a sala/cidade: “Na minha cidade tem… / não tem…” por 2 minutos.",
    homework: "Listar 8 coisas que tem e 4 que não tem no bairro dele."
  },
  {
    id: "por-para", title: "por × para", level: "A2", category: "Gramática do dia a dia",
    tags: "por para preposição motivo destino troca prazo",
    problem: "Os dois viram “for” em inglês e o aluno escolhe no chute.",
    rule: "Para = destino, objetivo, pessoa que recebe e prazo. Por = motivo, troca, meio/caminho e período. Atalho: para onde vai? para. Por que / em troca de quê? por.",
    script: "‘Para’ points forward: destination, purpose, the person who receives something, a deadline. ‘Por’ looks at the reason, an exchange, or the way: ‘obrigado por tudo’, ‘troquei por outro’.",
    examples: [["Este presente é para você.", "This gift is for you."], ["Estudo para viajar.", "I study in order to travel."], ["Obrigado pela ajuda.", "Thanks for the help."], ["Paguei 50 reais por este livro.", "I paid 50 reais for this book."]],
    mistake: "“Obrigado para a ajuda”. Agradecimento pede por/pela: obrigado pela ajuda.",
    practice: "Complete com situações dele: “Eu estudo português para…”, “Obrigado por…”, “Este café é para…”.",
    homework: "Escrever 6 frases: 3 com para (objetivo) e 3 com por (motivo/troca)."
  },
  {
    id: "contracoes", title: "no, na, do, da, ao, à", level: "A1", category: "Gramática do dia a dia",
    tags: "em de a contração no na do da ao à preposição artigo",
    problem: "O aluno fala “em o”, “de a”, “a o” porque traduz palavra por palavra.",
    rule: "Preposição + artigo se juntam: em+o=no, em+a=na, de+o=do, de+a=da, a+o=ao, a+a=à. Não é opcional na fala normal: é a forma que o brasileiro usa.",
    script: "Portuguese glues the preposition and the article together. ‘Em + o’ becomes ‘no’, ‘de + a’ becomes ‘da’. It is not a shortcut; it is the normal form.",
    examples: [["Estou no trabalho.", "I am at work."], ["Ela mora na praia.", "She lives at the beach."], ["O carro do meu pai.", "My father's car."], ["Vou ao mercado.", "I am going to the market."]],
    mistake: "“Vou a o mercado”, “estou em a casa”. Treine como bloco sonoro: no trabalho, na casa, do Brasil, da cidade.",
    practice: "Jogo rápido: você diz “em + a escola”, o aluno responde “na escola”. 10 rodadas em 1 minuto.",
    homework: "Descrever a rotina com 8 blocos: no trabalho, na academia, do escritório, para casa…"
  },
  {
    id: "genero", title: "o ou a? O gênero dos nomes", level: "A1", category: "Gramática do dia a dia",
    tags: "gênero masculino feminino o a problema mão foto",
    problem: "O aluno decora a palavra sem o artigo e depois erra muito/muita, novo/nova, este/esta.",
    rule: "Aprenda sempre nome + artigo: o livro, a casa. Terminação ajuda (-o costuma ser masculino, -a feminino), mas há exceções famosas: o problema, o dia, a mão, a foto, a moto.",
    script: "Never learn a noun alone; learn it with ‘o’ or ‘a’. The ending usually helps, but memorize the famous exceptions: ‘o problema’, ‘a mão’, ‘a foto’.",
    examples: [["o livro novo", "the new book"], ["a casa nova", "the new house"], ["o problema", "the problem"], ["a mão", "the hand"]],
    mistake: "“A problema” e “o mão”. Crie uma lista pessoal de exceções do aluno, com desenho ou frase engraçada.",
    practice: "Flashcards só com artigo: você mostra a palavra, ele diz “o…” ou “a…” antes de traduzir.",
    homework: "Anotar 15 objetos da casa sempre com o/a e um adjetivo: a mesa grande, o sofá novo."
  },
  {
    id: "voce-tu", title: "você × tu × o senhor / a senhora", level: "A2", category: "Conversa real",
    tags: "você tu senhor senhora formal informal tratamento",
    problem: "O aluno não sabe qual forma usar e tem medo de parecer rude.",
    rule: "No Brasil, você é o padrão seguro na maioria das situações. Tu aparece em algumas regiões e na intimidade, muitas vezes com verbo de você na fala. O senhor/a senhora é respeito com mais velhos e atendimento formal.",
    script: "In Brazil, ‘você’ is your safe default. ‘Tu’ is regional and intimate. Use ‘o senhor / a senhora’ to show respect to older people or in formal service.",
    examples: [["Você quer café?", "Do you want coffee?"], ["O senhor quer café?", "Would you like coffee, sir?"], ["Tu vai comigo?", "Are you coming with me? (regional/intimate)"], ["A senhora mora aqui?", "Do you live here, ma'am?"]],
    mistake: "Usar “tu” com estranho mais velho ou misturar “tu quer” achando que é erro grave — na fala regional isso acontece. Ensine o padrão seguro primeiro.",
    practice: "Role-play: amigo, garçom mais velho, chefe novo. O aluno escolhe a forma e justifica.",
    homework: "Observar uma série brasileira e anotar 5 exemplos de você/tu/senhor."
  },
  {
    id: "gostar-de", title: "gostar de + infinitivo", level: "A1", category: "Verbos essenciais",
    tags: "gostar de adorar amar infinitivo verbo",
    problem: "O aluno diz “eu gosto café” e “eu gosto de viajo”, traduzindo do inglês.",
    rule: "Gostar pede de: gosto de café, gosto de viajar. Depois de de, o verbo fica no infinitivo: de comer, de estudar, de dormir.",
    script: "‘Gostar’ always needs ‘de’: ‘gosto de café’. And after ‘de’, the verb stays in the infinitive: ‘gosto de viajar’, never ‘gosto de viajo’.",
    examples: [["Gosto de café.", "I like coffee."], ["Ela gosta de viajar.", "She likes traveling."], ["Você gosta de futebol?", "Do you like soccer?"], ["Não gosto de acordar cedo.", "I don't like waking up early."]],
    mistake: "Omitir o de. Transforme em bloco: “gosto-de” como se fosse uma palavra só.",
    practice: "Entrevista rápida: 6 perguntas “Você gosta de…?” e o aluno responde com frase completa.",
    homework: "Top 5: coisas que ele gosta de fazer no fim de semana."
  },
  {
    id: "saber-conhecer", title: "saber × conhecer", level: "A2", category: "Verbos essenciais",
    tags: "saber conhecer know habilidade pessoa lugar",
    problem: "Em inglês os dois são “know”.",
    rule: "Saber = informação ou habilidade: sei o endereço, sei nadar. Conhecer = pessoa, lugar ou coisa por experiência: conheço Maria, conheço o Rio.",
    script: "‘Saber’ is knowing a fact or how to do something. ‘Conhecer’ is being familiar with a person or place. ‘Sei nadar’ but ‘conheço o Rio’.",
    examples: [["Sei o endereço.", "I know the address."], ["Você sabe nadar?", "Can you swim?"], ["Conheço a Maria.", "I know Maria."], ["Não conheço São Paulo.", "I don't know São Paulo (haven't been)."]],
    mistake: "“Sei Maria” e “conheço nadar”. Pergunte: é fato/habilidade ou pessoa/lugar?",
    practice: "Classifique 8 cartões: nadar, o Rio, seu telefone, meu irmão, cozinhar, esta música…",
    homework: "5 frases com sei e 5 com conheço sobre a vida dele."
  },
  {
    id: "ficar", title: "ficar: o verbo curinga", level: "A2", category: "Conversa real",
    tags: "ficar stay become location emotion combinado",
    problem: "Ficar aparece em tudo e nenhuma tradução única funciona.",
    rule: "Ficar = permanecer (fica aqui), localização (fica perto), mudança de estado (ficou triste) e combinado (ficamos assim). Ensine por situação, não por tradução.",
    script: "‘Ficar’ changes with the situation: stay here, be located, become sad, or ‘let's agree on that’. Learn it in chunks, not as one translation.",
    examples: [["Fica aqui comigo.", "Stay here with me."], ["O hotel fica perto da praia.", "The hotel is near the beach."], ["Ela ficou triste.", "She became sad."], ["Então ficamos assim.", "So let's leave it like that / agreed."]],
    mistake: "Procurar “ficar = stay” em toda frase. Mostre o bloco inteiro: ficou feliz, fica longe, fica para amanhã.",
    practice: "4 mini-cenas: localização, emoção, permanência e combinado. O aluno cria uma frase de cada.",
    homework: "Diário curto: “Hoje eu fiquei…”, “Minha casa fica…”, “A reunião ficou para…”."
  },
  {
    id: "futuro-ir", title: "Futuro fácil: vou + infinitivo", level: "A1", category: "Verbos essenciais",
    tags: "futuro vou ir infinitivo planos amanhã",
    problem: "O aluno acha que precisa da conjugação do futuro para falar de planos.",
    rule: "Para planos e futuro próximo, use ir no presente + infinitivo: vou viajar, ela vai estudar, vamos sair. É a forma mais usada na conversa.",
    script: "For plans, you don't need the formal future tense. Use ‘vou / vai / vamos’ plus the infinitive: ‘vou viajar amanhã’. That is what Brazilians say every day.",
    examples: [["Vou viajar amanhã.", "I'm going to travel tomorrow."], ["Ela vai estudar hoje.", "She is going to study today."], ["Vamos sair às oito?", "Shall we leave at eight?"], ["Não vou trabalhar no sábado.", "I'm not going to work on Saturday."]],
    mistake: "“Vou viajo” ou “vou para viajar” para plano simples. Bloco fixo: vou + verbo no infinitivo.",
    practice: "Agenda da semana: o aluno fala 6 planos reais com dia e hora.",
    homework: "Escrever os planos do fim de semana em 6 frases."
  },
  {
    id: "perfeito-imperfeito", title: "fiz × fazia (passado)", level: "B1", category: "Gramática do dia a dia",
    tags: "pretérito perfeito imperfeito passado fiz fazia era foi",
    problem: "O aluno conta histórias só com um passado e a história fica confusa.",
    rule: "Perfeito = fato fechado, o que aconteceu: ontem fiz, viajei, comprei. Imperfeito = cenário, hábito e descrição: quando era criança, fazia, morava, chovia.",
    script: "Use the perfect for finished events: ‘ontem eu viajei’. Use the imperfect for the background and habits: ‘quando eu era criança, eu morava…’. Story = background + events.",
    examples: [["Ontem eu trabalhei muito.", "Yesterday I worked a lot."], ["Quando era criança, eu morava no interior.", "When I was a child, I lived in the countryside."], ["Estava chovendo quando saí.", "It was raining when I left."], ["Ele sempre chegava cedo.", "He always arrived early."]],
    mistake: "“Quando eu fui criança” para hábito/descrição. Criança é cenário: quando eu era criança.",
    practice: "Foto antiga: 3 frases de cenário (era, morava, gostava) + 3 fatos (fiz, fui, comprei).",
    homework: "Contar uma viagem em 8 frases, sublinhando cenário e fatos."
  },
  {
    id: "ja-ainda", title: "já × ainda × ainda não", level: "A2", category: "Conversa real",
    tags: "já ainda ainda não already yet still",
    problem: "“Already / yet / still” não encaixam um a um e o aluno inverte.",
    rule: "Já = já aconteceu / agora sim: já comi. Ainda = continua: ainda moro aqui. Ainda não = até agora não: ainda não comi. A pergunta clássica: Você já comeu? — Ainda não.",
    script: "‘Já’ means already done. ‘Ainda’ means still. ‘Ainda não’ means not yet. The classic pair: ‘Você já comeu?’ — ‘Ainda não.’",
    examples: [["Você já foi ao Brasil?", "Have you ever been to Brazil?"], ["Ainda não fui.", "I haven't been yet."], ["Ainda moro com meus pais.", "I still live with my parents."], ["Já estou pronto.", "I'm ready now / already ready."]],
    mistake: "Responder “não já” ou usar ainda para “already”. Fixe o par pergunta-resposta como bloco.",
    practice: "Entrevista de experiências: já viajou de avião? já comeu feijoada? já viu neve?",
    homework: "Lista: 4 coisas que já fez, 3 que ainda não fez e 2 que ainda faz."
  },
  {
    id: "tambem", title: "também × também não × nem", level: "A2", category: "Conversa real",
    tags: "também também não nem eu também me too neither",
    problem: "“Me too / me neither” viram tradução literal e soam errados.",
    rule: "Positivo: Eu também. Negativo: Eu também não ou Nem eu. “Não gosto de café.” — “Nem eu.” é a resposta natural e curta.",
    script: "For ‘me too’, say ‘eu também’. For ‘me neither’, say ‘nem eu’ or ‘eu também não’. Short answers sound natural in conversation.",
    examples: [["— Adoro praia. — Eu também!", "— I love the beach. — Me too!"], ["— Não gosto de acordar cedo. — Nem eu.", "— I don't like waking up early. — Me neither."], ["Ela também mora aqui.", "She lives here too."], ["Eu também não sei.", "I don't know either."]],
    mistake: "“Eu também não gosto” como resposta curta isolada pode soar pesado; ensine “nem eu” para conversa.",
    practice: "Você fala 8 frases de gosto/hábito; o aluno responde só “eu também” ou “nem eu”, depois completa.",
    homework: "Diálogo escrito de 8 falas usando eu também / nem eu."
  },
  {
    id: "diminutivo", title: "O -inho brasileiro: cafezinho, rapidinho", level: "B1", category: "Cultura e tom",
    tags: "diminutivo inho cafezinho rapidinho carinho cultura",
    problem: "O aluno entende “pequeno” e perde o tom de carinho, gentileza e suavização.",
    rule: "-inho nem sempre é tamanho: é carinho e gentileza. Um cafezinho, só um minutinho, vem rapidinho. Suaviza pedidos e deixa a conversa mais brasileira.",
    script: "The ‘-inho’ ending is often affection, not size. ‘Um cafezinho’ is a friendly coffee, ‘só um minutinho’ softens the wait. It makes requests sound warmer.",
    examples: [["Quer um cafezinho?", "Would you like a coffee? (friendly)"], ["Espera só um minutinho.", "Wait just a little minute."], ["Moro pertinho daqui.", "I live very close to here."], ["Obrigadinho!", "Thanks a lot! (warm, informal)"]],
    mistake: "Usar -inho em contexto formal ou com palavra errada. Mostre onde soa carinhoso e onde soa infantil.",
    practice: "Transforme pedidos secos em pedidos gentis: “Espera.” → “Espera um pouquinho, por favor?”",
    homework: "Anotar 5 -inhos ouvidos em série, música ou conversa."
  },
  {
    id: "expressoes", title: "saudade, jeito e né: palavras sem tradução", level: "B1", category: "Cultura e tom",
    tags: "saudade jeito né tá bom expressão cultura",
    problem: "O aluno quer uma tradução de dicionário e a palavra perde o sentido.",
    rule: "Saudade = falta com carinho de alguém/algo distante. Jeito = maneira/habilidade de resolver: dar um jeito. Né? = “right?” para confirmar e criar conexão. Ensine com situação e emoção, não com tradução.",
    script: "Some words carry a feeling. ‘Saudade’ is missing someone with affection. ‘Dar um jeito’ means finding a way to fix it. ‘Né?’ invites agreement, like ‘right?’",
    examples: [["Estou com saudade de você.", "I miss you (with affection)."], ["A gente dá um jeito.", "We'll find a way / work it out."], ["Ele tem jeito com crianças.", "He has a way with children."], ["Tá calor hoje, né?", "It's hot today, right?"]],
    mistake: "Traduzir saudade só como “miss” e usar em qualquer falta. Mostre quem sente, de quem, e por quê.",
    practice: "O aluno completa: “Tenho saudade de… porque…”, “Quando tenho um problema, eu dou um jeito…”",
    homework: "Escrever um cartão curto para alguém de quem ele tem saudade."
  },
  {
    id: "conseguir-poder", title: "conseguir × poder", level: "A2", category: "Verbos essenciais",
    tags: "conseguir poder can permissão capacidade",
    problem: "“Can” vira sempre poder, inclusive para capacidade e conquista.",
    rule: "Poder = permissão/possibilidade: posso entrar? Conseguir = capacidade de fazer/conquistar: consigo falar português, não consegui dormir. Para habilidade, conseguir costuma soar mais natural.",
    script: "‘Poder’ is permission or possibility: ‘posso entrar?’ ‘Conseguir’ is managing to do something: ‘consigo falar português’, ‘não consegui dormir’.",
    examples: [["Posso entrar?", "May I come in?"], ["Consigo entender você.", "I can understand you."], ["Não consegui dormir ontem.", "I couldn't sleep last night."], ["Você pode me ajudar?", "Can you help me?"]],
    mistake: "“Não pude dormir” quando a ideia é “tentei e não consegui”. Mostre a diferença com cenas.",
    practice: "Classifique: permissão, pedido, habilidade, conquista. Depois frases sobre o aprendizado dele.",
    homework: "5 frases: “Agora eu consigo…”, “Ainda não consigo…”, “Posso…?”"
  },
  {
    id: "dar-pegar", title: "dar e pegar no dia a dia", level: "B1", category: "Conversa real",
    tags: "dar pegar dar certo pegar ônibus dar uma olhada",
    problem: "Dar = give e pegar = take não explicam metade dos usos reais.",
    rule: "Blocos do dia a dia: dar certo (funcionar), dar uma olhada (olhar rápido), pegar ônibus/táxi, pegar no sono, dar para fazer (ser possível). Ensine o bloco inteiro.",
    script: "Learn these verbs in chunks: ‘dar certo’ means it works out, ‘dar uma olhada’ is to take a look, ‘pegar o ônibus’ is to catch the bus. The chunk is the meaning.",
    examples: [["Vai dar certo.", "It will work out."], ["Dá uma olhada nisso.", "Take a look at this."], ["Pego o ônibus às sete.", "I catch the bus at seven."], ["Não deu para ir.", "It wasn't possible to go."]],
    mistake: "Traduzir palavra por palavra: “give right”, “take a look” literal. Volte sempre ao bloco e à situação.",
    practice: "Situações-relâmpago: transporte, trabalho, plano que falhou. O aluno usa um bloco em cada.",
    homework: "Diário com 4 blocos: deu certo, não deu, peguei…, dei uma olhada…"
  },
  {
    id: "presente-rotina", title: "Presente: eu falo, você fala, nós falamos", level: "A1", category: "Tempos verbais",
    tags: "presente rotina falo fala falamos verbos ar er ir conjugação",
    problem: "O aluno decora o infinitivo e usa “eu falar” para tudo.",
    rule: "No presente, tire o -r e use a terminação da pessoa: falar → eu falo, você fala, nós falamos, eles falam. Comer → como, come, comemos, comem. Morar e trabalhar seguem o modelo de falar.",
    script: "In the present, drop the final ‘r’ and add the person ending: ‘eu falo, você fala, nós falamos’. Start with verbs from your routine: morar, trabalhar, comer, estudar.",
    examples: [["Eu moro no Brasil.", "I live in Brazil."], ["Você trabalha aqui?", "Do you work here?"], ["Nós estudamos português.", "We study Portuguese."], ["Eles comem em casa.", "They eat at home."]],
    mistake: "“Eu falar português” e “você falo”. Fixe o trio eu falo / você fala / nós falamos como música.",
    practice: "Rotina em 6 frases: acordo, tomo café, trabalho, almoço, estudo, durmo — depois ele muda para “ele/ela”.",
    homework: "Escrever a rotina de um dia normal com 8 verbos no presente."
  },
  {
    id: "presente-continuo", title: "Agora: estou fazendo", level: "A1", category: "Tempos verbais",
    tags: "presente contínuo gerúndio estou fazendo agora -ando -endo -indo",
    problem: "O aluno usa só o presente simples e não consegue dizer o que está acontecendo agora.",
    rule: "Estar + verbo com -ando/-endo/-indo: estou falando, está comendo, estamos estudando. Use para agora e para situações temporárias: estou morando aqui este mês.",
    script: "For right now, use ‘estar’ plus the -ando/-endo form: ‘estou estudando’ means I am studying now. In Portugal you may hear ‘estou a estudar’; in Brazil, ‘estou estudando’ is the everyday form.",
    examples: [["Estou estudando agora.", "I am studying now."], ["Ela está trabalhando.", "She is working."], ["Estamos esperando o ônibus.", "We are waiting for the bus."], ["Você está ouvindo?", "Are you listening?"]],
    mistake: "“Estou falar” ou “estou fazo”. O segundo verbo nunca conjuga: estou + falando/comendo/dormindo.",
    practice: "Foto ou câmera: “O que você está fazendo agora? E sua família?” 6 respostas completas.",
    homework: "Gravar 4 frases durante o dia: “Agora estou…” em momentos diferentes."
  },
  {
    id: "passado-perfeito", title: "Passado fechado: ontem eu fiz", level: "A2", category: "Tempos verbais",
    tags: "pretérito perfeito passado ontem falei comi fui fiz tive",
    problem: "O aluno conta o fim de semana no presente porque o passado parece uma lista infinita de irregulares.",
    rule: "Fato fechado no passado: falar → falei, você falou, nós falamos; comer → comi, comeu, comemos. Decore só os irregulares de todo dia: fui (ir/ser), fiz, tive, estive, vi, dei.",
    script: "For a finished past event, use the perfect: ‘ontem eu falei, comi, trabalhei’. Learn the daily irregulars as chunks: ‘fui, fiz, tive, vi’. Yesterday plus a finished action is your signal.",
    examples: [["Ontem eu trabalhei muito.", "Yesterday I worked a lot."], ["Ela viajou na sexta.", "She traveled on Friday."], ["Nós comemos pizza.", "We ate pizza."], ["Eu fui à praia.", "I went to the beach."]],
    mistake: "“Ontem eu vou à praia” e “eu fazi”. Âncora temporal primeiro: ontem/semana passada + forma fechada.",
    practice: "Linha do fim de semana: sábado eu…, domingo eu… — 6 fatos, sem descrição longa.",
    homework: "Diário de ontem em 8 frases, com pelo menos fui, fiz e tive."
  },
  {
    id: "passado-continuo", title: "Estava fazendo quando…", level: "B1", category: "Tempos verbais",
    tags: "passado contínuo estava fazendo quando imperfeito história interrupção",
    problem: "Ao contar uma história, o aluno não separa o que estava acontecendo do fato que interrompeu.",
    rule: "Estava + -ando/-endo é o filme rodando; o perfeito é a foto do fato: Eu estava dormindo quando o telefone tocou. Cenário contínuo + interrupção fechada.",
    script: "Think movie versus photo. ‘Estava dormindo’ is the movie running; ‘o telefone tocou’ is the event that interrupts it. That pair makes stories clear.",
    examples: [["Estava chovendo quando saí.", "It was raining when I left."], ["Eu estava trabalhando quando ela ligou.", "I was working when she called."], ["Nós estávamos comendo quando ele chegou.", "We were eating when he arrived."], ["O que você estava fazendo ontem às oito?", "What were you doing yesterday at eight?"]],
    mistake: "Usar perfeito nos dois lados e perder a ordem dos fatos. Pergunte: o que já estava acontecendo antes?",
    practice: "Complete 5 cenas: “Eu estava ___ quando ___.” com situações engraçadas da vida dele.",
    homework: "Contar um imprevisto real em 6 frases usando estava… quando…"
  },
  {
    id: "futuro-formal", title: "Futuro: farei, será, vai chover?", level: "B1", category: "Tempos verbais",
    tags: "futuro farei será previsões promessa formal vou fazer",
    problem: "Depois de aprender “vou + infinitivo”, o aluno estranha o futuro de textos, notícias e promessas.",
    rule: "No dia a dia, vou fazer resolve quase tudo. O futuro formal (farei, fará, faremos) aparece em promessas, previsões e escrita: Amanhã fará sol. Eu te ligarei. Reconhecer vem antes de produzir.",
    script: "Everyday future is ‘vou fazer’. The formal future ‘farei’ lives in promises, forecasts and writing. First learn to recognize it; use ‘vou’ when you speak.",
    examples: [["Amanhã vai chover.", "It will rain tomorrow."], ["Eu te ligo depois.", "I'll call you later."], ["O evento será em maio.", "The event will be in May."], ["Nós faremos o possível.", "We will do our best."]],
    mistake: "Achar que “vou fazer” está errado por não ser o futuro da gramática. Na conversa, é a forma natural.",
    practice: "Previsões da semana: tempo, trabalho, família — 3 com vai e 2 com será/fará.",
    homework: "Escrever 5 planos com vou e reescrever 2 em futuro formal."
  },
  {
    id: "condicional-gostaria", title: "Gentileza: gostaria, poderia, queria", level: "A2", category: "Tempos verbais",
    tags: "condicional gostaria poderia queria pedido gentil restaurante",
    problem: "O aluno pede tudo no imperativo ou com “eu quero” e soa seco sem perceber.",
    rule: "Gostaria de, poderia e queria suavizam pedidos: Gostaria de um café. Você poderia me ajudar? Eu queria trocar este tamanho. É o “would like / could you” do português.",
    script: "To sound polite, use ‘gostaria de’ for I would like and ‘poderia’ for could you. ‘Eu quero’ is not wrong, but it can sound direct in a shop or restaurant.",
    examples: [["Gostaria de um café, por favor.", "I would like a coffee, please."], ["Você poderia repetir?", "Could you repeat that?"], ["Eu queria ver o cardápio.", "I'd like to see the menu."], ["Seria possível remarcar?", "Would it be possible to reschedule?"]],
    mistake: "“Eu gostaria um café” sem o de. Bloco fixo: gostaria de + nome/infinitivo.",
    practice: "Role-play de restaurante e loja: 6 pedidos, todos com gostaria/poderia/queria.",
    homework: "Transformar 6 pedidos secos em pedidos gentis por escrito."
  },
  {
    id: "imperativo-pedidos", title: "Pedidos e conselhos: me ajuda? vem cá", level: "A2", category: "Tempos verbais",
    tags: "imperativo vem fala olha espera conselho pedido não",
    problem: "O aluno só conhece o imperativo do livro e não reconhece o da conversa brasileira.",
    rule: "Na conversa com você, o pedido costuma ser a forma simples: Fala devagar, por favor. Olha isso. Espera um pouquinho. Negativo: Não fala assim / Não precisa. Tom e “por favor” fazem a gentileza.",
    script: "Everyday requests are short: ‘fala devagar, por favor’, ‘olha isso’, ‘espera um pouquinho’. The tone and ‘por favor’ make it friendly, not rude.",
    examples: [["Fala mais devagar, por favor.", "Speak more slowly, please."], ["Olha que legal!", "Look how cool!"], ["Espera um minutinho.", "Wait just a minute."], ["Não precisa se preocupar.", "No need to worry."]],
    mistake: "Traduzir todo pedido com “você pode…?” e soar formal demais entre amigos. Mostre os dois registros.",
    practice: "Conselhos para um amigo cansado/estressado: dorme bem, bebe água, descansa… 6 conselhos.",
    homework: "Anotar 5 pedidos ouvidos em série ou música e trazer para a aula."
  },
  {
    id: "subjuntivo-intro", title: "Subjuntivo sem medo: espero que você venha", level: "B1", category: "Tempos verbais",
    tags: "subjuntivo espero que talvez quero que venha seja tenha desejo dúvida",
    problem: "O aluno foge do subjuntivo e trava em desejo, dúvida e pedido para outra pessoa.",
    rule: "Depois de espero que, quero que, talvez e é importante que, o verbo muda: espero que você venha, quero que ele seja feliz, talvez chova. Comece com 5 formas: seja, esteja, tenha, venha, faça.",
    script: "After ‘espero que’, ‘quero que’ and ‘talvez’, the verb changes shape: ‘espero que você venha’. Start with five survival forms: seja, esteja, tenha, venha, faça.",
    examples: [["Espero que você esteja bem.", "I hope you are well."], ["Quero que ele venha.", "I want him to come."], ["Talvez chova amanhã.", "Maybe it will rain tomorrow."], ["É importante que você descanse.", "It's important that you rest."]],
    mistake: "“Espero que você está bem” e “talvez vai chover” em contexto cuidado. Ensine o gatilho: espero que/talvez → forma nova.",
    practice: "Desejos para pessoas reais: “Espero que minha mãe…”, “Quero que meu filho…” 6 frases.",
    homework: "Cartão de boas-vindas com 4 desejos usando espero que."
  },
  {
    id: "comparativo", title: "Comparar: maior, melhor, mais caro que", level: "A2", category: "Gramática do dia a dia",
    tags: "comparativo maior menor melhor pior mais menos que superlativo",
    problem: "O aluno traduz “more good” e “more big” e erra justamente os comparativos mais usados.",
    rule: "Padrão: mais + adjetivo + que (mais caro que). Irregulares de todo dia: bom → melhor, ruim → pior, grande → maior, pequeno → menor. O mais caro de todos é o superlativo.",
    script: "The pattern is ‘mais caro que’, more expensive than. Memorize the daily irregulars: melhor, pior, maior, menor. Never say ‘mais bom’ or ‘mais grande’.",
    examples: [["Este é mais caro que aquele.", "This one is more expensive than that one."], ["Hoje estou melhor.", "I feel better today."], ["São Paulo é maior que o Rio.", "São Paulo is bigger than Rio."], ["É o melhor restaurante da cidade.", "It's the best restaurant in the city."]],
    mistake: "“Mais melhor” e “mais grande”. Comparativo irregular já carrega o “mais” dentro dele.",
    practice: "Compare cidades, comidas e preços da vida dele: 8 frases com melhor/maior/mais… que.",
    homework: "Top 3 pessoal: o melhor filme, a maior cidade que conhece, o prato mais gostoso."
  },
  {
    id: "possessivos", title: "meu, minha, dele, dela: de quem é?", level: "A1", category: "Gramática do dia a dia",
    tags: "possessivo meu minha seu sua dele dela nosso",
    problem: "O aluno confunde seu/sua (de você ou dele?) e concorda com o dono em vez da coisa.",
    rule: "Meu/minha concorda com a coisa: meu carro, minha casa. Para evitar ambiguidade, brasileiro usa dele/dela: o carro dele, a casa dela. Nosso/nossa = our.",
    script: "‘Meu/minha’ agrees with the thing, not the owner: ‘meu carro, minha casa’. For his or hers, Brazilians say ‘dele’ and ‘dela’ to avoid confusion.",
    examples: [["Meu nome é Ana.", "My name is Ana."], ["Minha casa é pequena.", "My house is small."], ["O carro dele é novo.", "His car is new."], ["Nossa aula é às oito.", "Our class is at eight."]],
    mistake: "“Minha carro” e usar “seu” para tudo. Pergunte sempre: a coisa é masculina ou feminina?",
    practice: "Mostre objetos e fotos: meu, minha, dele, dela, nosso — 10 respostas rápidas.",
    homework: "Descrever a família com meu/minha/dele/dela em 8 frases."
  },
  {
    id: "demonstrativos", title: "este, esse, aquele · aqui, aí, lá", level: "A2", category: "Gramática do dia a dia",
    tags: "demonstrativo este esse aquele isto isso aquilo aqui aí lá",
    problem: "This/that viram uma palavra só e o aluno aponta para o lugar errado na frase.",
    rule: "Perto de mim: este/aqui. Perto de você ou já mencionado: esse/aí. Longe dos dois: aquele/lá. Na conversa, esse aparece muito: “esse restaurante é bom?”",
    script: "‘Este’ is near me, ‘esse’ is near you or already mentioned, ‘aquele’ is far from both. Match them with aqui, aí and lá.",
    examples: [["Este café está ótimo.", "This coffee is great."], ["Esse restaurante é bom?", "Is that restaurant good?"], ["Aquele prédio é um hotel.", "That building over there is a hotel."], ["O que é isso?", "What is this/that?"]],
    mistake: "Usar “este” para tudo que está longe. Treine com o corpo: perto de mim, perto de você, longe.",
    practice: "Na sala ou em foto: este, esse, aquele com 9 objetos e lugares.",
    homework: "Descrever a rua dele usando aqui, aí e lá."
  },
  {
    id: "perguntas", title: "Perguntar tudo: o que, qual, onde, por quê?", level: "A1", category: "Conversa real",
    tags: "perguntas interrogativo que qual quem onde quando como quanto por que porque",
    problem: "O aluno sabe responder, mas trava para fazer a pergunta — e a conversa morre.",
    rule: "Kit de perguntas: O que é isso? Qual é o seu nome? Quem é ele? Onde você mora? Quando é a aula? Como você está? Quanto custa? Por que você estuda português? Resposta com porque.",
    script: "Learn questions as whole chunks: ‘onde você mora?’, ‘quanto custa?’, ‘por que você estuda português?’ And remember: question ‘por que’, answer ‘porque’.",
    examples: [["Onde você mora?", "Where do you live?"], ["Quanto custa isso?", "How much is this?"], ["Por que você estuda português?", "Why do you study Portuguese?"], ["Porque eu amo o Brasil.", "Because I love Brazil."]],
    mistake: "Confundir por que (pergunta) com porque (resposta) e usar “que” onde cabe “qual” para escolha/nome.",
    practice: "Entrevista invertida: o aluno faz 8 perguntas para você e anota as respostas.",
    homework: "Preparar 6 perguntas para fazer a um brasileiro de verdade."
  },
  {
    id: "quantidades", title: "pouco, algum, nenhum, todo, tudo", level: "A2", category: "Gramática do dia a dia",
    tags: "quantidade pouco pouca algum nenhum todo tudo todos cada",
    problem: "Quantidade vira tradução literal e o aluno mistura todo com tudo e algum com nenhum.",
    rule: "Pouco/pouca concorda como muito: pouco tempo, pouca água. Algum = some em pergunta/afirmação; nenhum = none com negação. Todo dia = every day; tudo = everything; todos = everybody/all of them.",
    script: "‘Pouco’ works like ‘muito’: pouco tempo, pouca água. ‘Todo dia’ is every day, ‘tudo’ is everything, ‘todos’ is everyone. And ‘nenhum’ goes with a negative sentence.",
    examples: [["Tenho pouco tempo hoje.", "I have little time today."], ["Você tem algum problema?", "Do you have any problem?"], ["Não tenho nenhum problema.", "I have no problem."], ["Estudo português todo dia.", "I study Portuguese every day."]],
    mistake: "“Estudo tudo dia” e “não tenho algum”. Separe: todo + nome singular; tudo sozinho.",
    practice: "Verdade ou mentira sobre a rotina dele com todo dia, às vezes, nunca, tudo, nada.",
    homework: "8 frases sobre a semana usando pouco, algum, nenhum, todo e tudo."
  },
  {
    id: "frequencia", title: "sempre, nunca, às vezes, geralmente", level: "A1", category: "Conversa real",
    tags: "frequência sempre nunca às vezes geralmente raramente rotina advérbio",
    problem: "Sem advérbios de frequência, a rotina do aluno vira lista seca e imprecisa.",
    rule: "Escala de frequência: sempre → geralmente → às vezes → raramente → nunca. Posição natural: antes do verbo ou no começo: Eu sempre acordo cedo. Às vezes, trabalho em casa. Nunca com negação dupla não precisa: nunca acordo tarde.",
    script: "Build the frequency scale: sempre, geralmente, às vezes, raramente, nunca. Put it before the verb: ‘eu sempre acordo cedo’.",
    examples: [["Eu sempre tomo café.", "I always drink coffee."], ["Às vezes trabalho em casa.", "Sometimes I work from home."], ["Ele nunca chega atrasado.", "He never arrives late."], ["Geralmente almoço ao meio-dia.", "I usually have lunch at noon."]],
    mistake: "“Eu não nunca…” copiando o inglês. Com nunca antes do verbo, a frase já está negativa.",
    practice: "Escala pessoal: 10 hábitos dele classificados de sempre a nunca, com frases completas.",
    homework: "Rotina real da semana com 8 advérbios de frequência."
  },
  {
    id: "pronomes-objeto", title: "me, te, ele, ela: eu te ajudo", level: "B1", category: "Gramática do dia a dia",
    tags: "pronome objeto me te o a lhe para mim comigo você",
    problem: "O aluno evita pronomes e repete o nome, ou coloca o pronome no lugar do livro e soa artificial.",
    rule: "Na conversa brasileira: Eu te ajudo. Ele me ligou. Eu vi ela ontem (fala comum; na escrita cuidada, eu a vi). Para mim, comigo, para você são as formas seguras depois de preposição.",
    script: "In conversation, say ‘eu te ajudo’ and ‘ele me ligou’. After a preposition use ‘para mim’ and ‘comigo’, never ‘para eu’.",
    examples: [["Eu te ajudo.", "I'll help you."], ["Ela me ligou ontem.", "She called me yesterday."], ["Isso é para mim?", "Is this for me?"], ["Você vem comigo?", "Are you coming with me?"]],
    mistake: "“Para eu fazer” quando o sujeito é ele/ela, e “com eu”. Depois de preposição: mim, você, ele, ela, nós.",
    practice: "Troque nomes por pronomes em 8 frases de situações reais: ligar, ajudar, ver, esperar.",
    homework: "Diálogo curto com me, te, para mim e comigo."
  },
  {
    id: "lugares", title: "Onde fica? em cima, ao lado, perto, longe", level: "A1", category: "Situações reais",
    tags: "lugar posição em cima embaixo ao lado perto longe entre atrás frente direções",
    problem: "O aluno sabe o nome dos lugares, mas não consegue dizer onde as coisas estão.",
    rule: "Blocos de posição: em cima da mesa, embaixo da cama, ao lado do banco, perto da praia, longe do centro, atrás da porta, na frente da escola, entre o banco e a farmácia.",
    script: "Learn position in chunks: ‘em cima da mesa’, ‘ao lado do banco’, ‘perto da praia’. The little word after changes: da, do, de.",
    examples: [["O livro está em cima da mesa.", "The book is on the table."], ["Moro perto da praia.", "I live near the beach."], ["O banco fica ao lado da farmácia.", "The bank is next to the pharmacy."], ["O aeroporto é longe daqui?", "Is the airport far from here?"]],
    mistake: "Omitir a preposição: “moro perto praia”. Bloco inteiro sempre: perto de, longe de, ao lado de.",
    practice: "Descreva a sala e o bairro: 8 frases de posição sem olhar para a lista.",
    homework: "Mapa falado: como chegar da casa dele ao mercado, com perto/longe/ao lado."
  },
  {
    id: "apresentacao", title: "Primeira aula: se apresentar sem travar", level: "A1", category: "Situações reais",
    tags: "apresentação primeira aula nome origem profissão hobby prazer conhecer",
    problem: "Aluno novo trava na apresentação e o tutor não sabe o que perguntar além do nome.",
    rule: "Roteiro de apresentação: Meu nome é…, sou de…, moro em…, trabalho com…, gosto de…, estudo português porque…. Prazer em conhecer você fecha com simpatia.",
    script: "Use a five-sentence introduction: name, origin, where you live, work, and why you study Portuguese. It gives every new student an instant win.",
    examples: [["Meu nome é John, sou dos Estados Unidos.", "My name is John, I'm from the United States."], ["Moro em Nova York e trabalho com tecnologia.", "I live in New York and work in tech."], ["Estudo português porque minha esposa é brasileira.", "I study Portuguese because my wife is Brazilian."], ["Prazer em conhecer você!", "Nice to meet you!"]],
    mistake: "“Eu sou John” está certo, mas só isso é pouco. Nome + origem + motivo já cria conversa.",
    practice: "Apresentação de 30 segundos, depois o tutor faz 3 perguntas sobre o que ouviu.",
    homework: "Gravar a apresentação e trazer 3 perguntas para o tutor."
  },
  {
    id: "restaurante", title: "Restaurante: pedir, perguntar e pagar", level: "A2", category: "Situações reais",
    tags: "restaurante cardápio pedir conta garçom sem cebola para viagem comida",
    problem: "O aluno sabe nomes de comida, mas não o roteiro completo de um restaurante brasileiro.",
    rule: "Roteiro: Uma mesa para dois, por favor. Posso ver o cardápio? O que você recomenda? Sem cebola, por favor. A conta, por favor. Aceita cartão ou Pix? Para viagem = to go.",
    script: "Learn the restaurant script as a sequence: table, menu, recommendation, order, bill, payment. Chunks beat single food words.",
    examples: [["Uma mesa para dois, por favor.", "A table for two, please."], ["O que você recomenda?", "What do you recommend?"], ["Sem cebola, por favor.", "No onion, please."], ["A conta, por favor. Aceita Pix?", "The bill, please. Do you accept Pix?"]],
    mistake: "Chamar o garçom com “ei!” ou estalar os dedos. “Com licença” + gesto resolve com educação.",
    practice: "Role-play completo: chegada, pedido com restrição, sobremesa e conta dividida.",
    homework: "Escrever o pedido ideal dele num restaurante brasileiro, do início à conta."
  },
  {
    id: "compras", title: "Compras: preço, tamanho, desconto e Pix", level: "A2", category: "Situações reais",
    tags: "compras preço quanto custa tamanho provar desconto cartão pix loja",
    problem: "Na loja, o aluno entende o preço mas não consegue negociar, provar ou trocar.",
    rule: "Kit da loja: Quanto custa? Tem um tamanho maior/menor? Posso provar? Tem desconto no Pix? Posso trocar se não servir? Só estou olhando, obrigado.",
    script: "Shopping chunks: ‘quanto custa?’, ‘posso provar?’, ‘tem desconto no Pix?’ and the polite shield ‘só estou olhando, obrigado’.",
    examples: [["Quanto custa esta camisa?", "How much is this shirt?"], ["Tem um tamanho maior?", "Do you have a bigger size?"], ["Posso provar?", "Can I try it on?"], ["Tem desconto pagando no Pix?", "Is there a discount paying with Pix?"]],
    mistake: "Confundir caro (expensive) com carro (car) na pronúncia e “barato” com qualidade ruim — barato é só preço baixo.",
    practice: "Loja simulada com 3 produtos, tamanhos e negociação de desconto.",
    homework: "Lista de compras com preços imaginados e 4 perguntas para o vendedor."
  },
  {
    id: "viagem-hotel", title: "Viagem: aeroporto, hotel e transporte", level: "A2", category: "Situações reais",
    tags: "viagem hotel aeroporto reserva check-in voo mala táxi transporte",
    problem: "Aluno que viaja ao Brasil decora vocabulário solto e trava no balcão do hotel.",
    rule: "Roteiro de chegada: Tenho uma reserva em nome de… O café da manhã está incluído? Qual é a senha do Wi-Fi? Preciso de um táxi para o aeroporto. Meu voo atrasou / foi cancelado.",
    script: "Travel script: reservation in my name, is breakfast included, Wi-Fi password, taxi to the airport. Rehearse the counter conversation before the trip.",
    examples: [["Tenho uma reserva em nome de Smith.", "I have a reservation under Smith."], ["O café da manhã está incluído?", "Is breakfast included?"], ["Qual é a senha do Wi-Fi?", "What is the Wi-Fi password?"], ["Meu voo foi cancelado.", "My flight was canceled."]],
    mistake: "“Reserva” é o substantivo; o verbo é reservar. E senha aqui é password, não só PIN.",
    practice: "Check-in simulado com problema: quarto sem ar-condicionado, pedido de troca gentil.",
    homework: "Montar o roteiro da próxima viagem dele em 8 frases."
  },
  {
    id: "medico", title: "Saúde: estou com dor, preciso de ajuda", level: "A2", category: "Situações reais",
    tags: "médico saúde dor cabeça febre farmácia remédio sintoma emergência",
    problem: "Na hora da dor, o aluno não consegue dizer onde dói nem desde quando.",
    rule: "Estrutura de sintoma: Estou com dor de cabeça / dor nas costas. Estou com febre. Começou ontem. Sou alérgico a… Preciso de um médico / de uma farmácia.",
    script: "Symptoms follow a pattern: ‘estou com dor de cabeça’, ‘estou com febre’, ‘começou ontem’. Add allergies: ‘sou alérgico a…’.",
    examples: [["Estou com dor de cabeça.", "I have a headache."], ["Estou com febre desde ontem.", "I've had a fever since yesterday."], ["Sou alérgico a penicilina.", "I'm allergic to penicillin."], ["Onde fica a farmácia mais próxima?", "Where is the nearest pharmacy?"]],
    mistake: "“Eu tenho dor” soa tradução; o natural é estou com dor. E remédio é medicine, receita é prescription.",
    practice: "Consulta simulada: sintoma, desde quando, alergia e pergunta sobre o remédio.",
    homework: "Cartão de emergência pessoal em português: alergias, remédios e contato."
  },
  {
    id: "trabalho", title: "Trabalho: reunião, e-mail e entrevista", level: "B1", category: "Situações reais",
    tags: "trabalho reunião e-mail entrevista formal prazo equipe projeto",
    problem: "O aluno conversacional trava no registro profissional e soa informal demais ou robótico.",
    rule: "Blocos profissionais: Podemos marcar uma reunião? Vou verificar e te retorno. Qual é o prazo? Segue em anexo. Atenciosamente fecha e-mail formal; abraço fecha e-mail entre colegas.",
    script: "Professional chunks: ‘podemos marcar uma reunião?’, ‘vou verificar e te retorno’, ‘qual é o prazo?’ Close formal email with ‘atenciosamente’, colleagues with ‘abraço’.",
    examples: [["Podemos marcar uma reunião amanhã?", "Can we schedule a meeting tomorrow?"], ["Vou verificar e te retorno ainda hoje.", "I'll check and get back to you today."], ["Qual é o prazo do projeto?", "What is the project deadline?"], ["Segue em anexo o relatório.", "The report is attached."]],
    mistake: "Usar “tá” e “né” em e-mail formal, ou “atenciosamente” para o colega do lado. Registro é contexto.",
    practice: "Transforme 4 mensagens informais em e-mails profissionais curtos.",
    homework: "Escrever um e-mail real de trabalho em português, com abertura e fechamento."
  },
  {
    id: "remarcar", title: "Marcar, remarcar e cancelar sem culpa", level: "A2", category: "Situações reais",
    tags: "marcar remarcar cancelar horário aula compromisso desculpa imprevisto",
    problem: "Aluno e tutor precisam remarcar aula e a mensagem sai seca ou confusa.",
    rule: "Modelo gentil: Oi, tudo bem? Surgiu um imprevisto e não vou conseguir fazer a aula de hoje. Podemos remarcar para quinta, no mesmo horário? Desculpa o transtorno e obrigado pela compreensão.",
    script: "Rescheduling formula: greeting, unexpected problem, clear request with a new time, apology and thanks. It protects the relationship, not just the calendar.",
    examples: [["Surgiu um imprevisto no trabalho.", "Something unexpected came up at work."], ["Não vou conseguir fazer a aula hoje.", "I won't be able to make today's class."], ["Podemos remarcar para quinta?", "Can we reschedule to Thursday?"], ["Desculpa o transtorno.", "Sorry for the inconvenience."]],
    mistake: "“Cancelar a aula” sem propor novo horário soa abandono. Sempre ofereça alternativa.",
    practice: "Escreva 3 mensagens: remarcar, atrasar 10 minutos e confirmar a aula.",
    homework: "Salvar o modelo no celular e adaptar com os horários reais dele."
  },
  {
    id: "pronuncia", title: "Pronúncia: ão, lh, nh, r e x", level: "A2", category: "Pronúncia e escuta",
    tags: "pronúncia ão lh nh r x som nasal filho manhã carro táxi",
    problem: "O aluno lê português como inglês/espanhol e sons-chave saem irreconhecíveis.",
    rule: "Cinco sons para treinar: ão nasal (pão, não, então), lh (filho, trabalho), nh (manhã, vinho), r forte no início (rio, rua) e x com vários sons (táxi, caixa, próximo). Treine em palavras da vida dele.",
    script: "Five sounds unlock Brazilian pronunciation: nasal ‘ão’ in pão, ‘lh’ in filho, ‘nh’ in manhã, strong initial ‘r’, and the many sounds of ‘x’. Drill them inside real words.",
    examples: [["pão, não, então, coração", "bread, no, so/then, heart"], ["filho, trabalho, olho", "son, work, eye"], ["manhã, vinho, banho", "morning, wine, shower"], ["rio, rua, carro", "river, street, car"]],
    mistake: "Pronunciar “não” como “nao” sem nasalizar e “filho” como “filo”. Som novo pede boca nova: exagere no treino.",
    practice: "Pares mínimos e trava-língua curto: “O filho do vizinho toma vinho de manhã.” Repita devagar e rápido.",
    homework: "Gravar 10 palavras difíceis e comparar com a gravação do tutor."
  },
  {
    id: "cumprimentos", title: "Cumprimentos e o obrigado/obrigada", level: "A1", category: "Cultura e tom",
    tags: "cumprimento bom dia tudo bem obrigado obrigada de nada tchau cultura",
    problem: "O aluno acerta a gramática e erra o social: obrigada sendo homem, tchau seco, sem perguntar como a pessoa está.",
    rule: "Obrigado/obrigada concorda com quem fala: homem diz obrigado, mulher diz obrigada. Cumprimento brasileiro vem com pergunta: Oi, tudo bem? — Tudo bem, e você? Tchau, até logo, se cuida fecham com carinho.",
    script: "‘Obrigado’ or ‘obrigada’ matches the speaker: men say obrigado, women say obrigada. And Brazilian greetings come with a question: ‘oi, tudo bem?’",
    examples: [["Oi, tudo bem? — Tudo bem, e você?", "Hi, how are you? — Fine, and you?"], ["Muito obrigado pela ajuda.", "Thank you very much for the help. (man speaking)"], ["De nada, imagina!", "You're welcome, don't mention it!"], ["Tchau, se cuida!", "Bye, take care!"]],
    mistake: "Responder “obrigada” por copiar a tutora. Mostre que a palavra descreve quem agradece, não quem recebe.",
    practice: "Cumprimentos em cadeia: chegada, agradecimento, despedida — com três níveis de formalidade.",
    homework: "Observar cumprimentos numa série brasileira e anotar 5 fórmulas."
  }
];

const TRAILS = [
  {
    id: "comecando-do-zero", title: "Começando do zero", level: "A1", audience: "Aluno novo, sem base",
    description: "As primeiras aulas para sair do silêncio: se apresentar, perguntar e falar da rotina.",
    outcome: "Ao final, o aluno se apresenta, faz perguntas básicas e descreve o dia dele.",
    steps: [
      ["apresentacao", "Apresentação de 30 segundos"],
      ["cumprimentos", "Cumprimentar e agradecer do jeito brasileiro"],
      ["ser-estar", "Quem eu sou × como estou"],
      ["perguntas", "Fazer perguntas, não só responder"],
      ["presente-rotina", "Rotina no presente"],
      ["gostar-de", "Gostos com gostar de"],
      ["possessivos", "Minha família, meu trabalho"],
      ["frequencia", "Sempre, às vezes, nunca"]
    ]
  },
  {
    id: "viagem-brasil", title: "Viagem ao Brasil", level: "A1–A2", audience: "Aluno com viagem marcada",
    description: "Sobrevivência simpática: hotel, restaurante, compras, direções e pedidos gentis.",
    outcome: "Ao final, o aluno resolve chegada, comida, compras e imprevistos sem depender só do inglês.",
    steps: [
      ["cumprimentos", "Primeira impressão"],
      ["viagem-hotel", "Aeroporto e hotel"],
      ["lugares", "Onde fica tudo"],
      ["restaurante", "Pedir e pagar"],
      ["compras", "Preço, tamanho e Pix"],
      ["condicional-gostaria", "Pedidos gentis"],
      ["quantidades", "Pouco, algum, nenhum"],
      ["medico", "Se algo der errado com a saúde"]
    ]
  },
  {
    id: "conversacao-dia-a-dia", title: "Conversação do dia a dia", level: "A2–B1", audience: "Aluno que já entende, mas trava para falar",
    description: "Os blocos que fazem a conversa fluir: já/ainda, também/nem, ficar, dar/pegar e o -inho.",
    outcome: "Ao final, o aluno sustenta conversa sobre rotina, planos e histórias com naturalidade.",
    steps: [
      ["presente-continuo", "O que está acontecendo agora"],
      ["ja-ainda", "Já fiz, ainda não fiz"],
      ["tambem", "Eu também / nem eu"],
      ["ficar", "O verbo curinga"],
      ["dar-pegar", "Dar certo, pegar ônibus"],
      ["diminutivo", "Cafezinho e gentileza"],
      ["expressoes", "Saudade, jeito e né"],
      ["pronuncia", "Sons que destravam a fala"]
    ]
  },
  {
    id: "tempos-verbais", title: "Tempos verbais sem medo", level: "A1–B1", audience: "Aluno que mistura ontem, hoje e amanhã",
    description: "A linha do tempo completa, um tempo por aula, sempre com histórias da vida do aluno.",
    outcome: "Ao final, o aluno conta o passado, descreve o presente, faz planos e pede com gentileza.",
    steps: [
      ["presente-rotina", "Presente e rotina"],
      ["presente-continuo", "Agora: estou fazendo"],
      ["passado-perfeito", "Ontem eu fiz"],
      ["perfeito-imperfeito", "Fiz × fazia: fato e cenário"],
      ["passado-continuo", "Estava fazendo quando…"],
      ["futuro-ir", "Planos com vou + infinitivo"],
      ["condicional-gostaria", "Gostaria e poderia"],
      ["subjuntivo-intro", "Espero que você venha"]
    ]
  },
  {
    id: "morar-no-brasil", title: "Morar no Brasil", level: "A2–B1", audience: "Aluno que mora ou vai morar no Brasil",
    description: "Vida real completa: casa, bairro, saúde, compras, compromissos e burocracia do cotidiano.",
    outcome: "Ao final, o aluno resolve o cotidiano e entende o tom das interações brasileiras.",
    steps: [
      ["lugares", "Bairro e direções"],
      ["compras", "Mercado, loja e Pix"],
      ["medico", "Farmácia e consulta"],
      ["remarcar", "Compromissos sem culpa"],
      ["voce-tu", "Você, tu, senhor/senhora"],
      ["contracoes", "No, na, do, da no automático"],
      ["comparativo", "Comparar preços e lugares"],
      ["diminutivo", "O tom carinhoso do dia a dia"]
    ]
  },
  {
    id: "trabalho-reunioes", title: "Trabalho e reuniões", level: "B1", audience: "Aluno profissional",
    description: "Registro profissional sem perder a naturalidade: reunião, e-mail, prazo e apresentação.",
    outcome: "Ao final, o aluno participa de reunião, escreve e-mail claro e negocia prazos.",
    steps: [
      ["apresentacao", "Apresentação profissional"],
      ["trabalho", "Reunião, e-mail e prazo"],
      ["conseguir-poder", "Posso × consigo"],
      ["condicional-gostaria", "Pedidos diplomáticos"],
      ["futuro-formal", "Promessas e previsões"],
      ["subjuntivo-intro", "É importante que…"],
      ["pronomes-objeto", "Eu te envio, me confirma"],
      ["remarcar", "Remarcar com elegância"]
    ]
  },
  {
    id: "familia-brasileira", title: "Família brasileira e relacionamento", level: "A2–B1", audience: "Aluno com parceiro(a) ou família no Brasil",
    description: "Conversar com a família, contar histórias, falar de sentimentos e participar da mesa do almoço.",
    outcome: "Ao final, o aluno conversa com sogros, conta o fim de semana e entende as expressões afetivas.",
    steps: [
      ["cumprimentos", "Chegar bem na casa da família"],
      ["possessivos", "Minha sogra, o carro dele"],
      ["saber-conhecer", "Conhecer pessoas e lugares"],
      ["passado-perfeito", "Contar o fim de semana"],
      ["perfeito-imperfeito", "Histórias de infância"],
      ["expressoes", "Saudade e jeito"],
      ["diminutivo", "Carinho no -inho"],
      ["demonstrativos", "Este, esse, aquele na mesa"]
    ]
  },
  {
    id: "gramatica-que-trava", title: "Gramática que trava todo mundo", level: "A2–B1", audience: "Aluno analítico, que pede a regra",
    description: "Os clássicos que geram dúvida em toda turma, com regra de bolso e erro previsto.",
    outcome: "Ao final, o aluno explica a própria escolha gramatical sem decorar tabela.",
    steps: [
      ["muito-muita", "Muito × muita"],
      ["genero", "O ou a?"],
      ["por-para", "Por × para"],
      ["ser-estar", "Ser × estar"],
      ["tem", "Tem = there is"],
      ["gostar-de", "Gostar de + infinitivo"],
      ["quantidades", "Todo, tudo, nenhum"],
      ["comparativo", "Melhor, maior, mais… que"]
    ]
  }
];

const VERBS = {
  falar: {
    label: "falar (regular -ar)",
    rows: [
      ["Presente", "hoje / sempre", ["falo", "fala", "falamos", "falam"]],
      ["Passado fechado", "ontem eu…", ["falei", "falou", "falamos", "falaram"]],
      ["Passado cenário", "quando eu era…", ["falava", "falava", "falávamos", "falavam"]],
      ["Agora", "estou…", ["estou falando", "está falando", "estamos falando", "estão falando"]],
      ["Futuro do dia a dia", "amanhã eu…", ["vou falar", "vai falar", "vamos falar", "vão falar"]],
      ["Gentileza / hipótese", "eu… se pudesse", ["falaria", "falaria", "falaríamos", "falariam"]]
    ]
  },
  comer: {
    label: "comer (regular -er)",
    rows: [
      ["Presente", "hoje / sempre", ["como", "come", "comemos", "comem"]],
      ["Passado fechado", "ontem eu…", ["comi", "comeu", "comemos", "comeram"]],
      ["Passado cenário", "quando eu era…", ["comia", "comia", "comíamos", "comiam"]],
      ["Agora", "estou…", ["estou comendo", "está comendo", "estamos comendo", "estão comendo"]],
      ["Futuro do dia a dia", "amanhã eu…", ["vou comer", "vai comer", "vamos comer", "vão comer"]],
      ["Gentileza / hipótese", "eu… se pudesse", ["comeria", "comeria", "comeríamos", "comeriam"]]
    ]
  },
  partir: {
    label: "partir (regular -ir)",
    rows: [
      ["Presente", "hoje / sempre", ["parto", "parte", "partimos", "partem"]],
      ["Passado fechado", "ontem eu…", ["parti", "partiu", "partimos", "partiram"]],
      ["Passado cenário", "quando eu era…", ["partia", "partia", "partíamos", "partiam"]],
      ["Agora", "estou…", ["estou partindo", "está partindo", "estamos partindo", "estão partindo"]],
      ["Futuro do dia a dia", "amanhã eu…", ["vou partir", "vai partir", "vamos partir", "vão partir"]],
      ["Gentileza / hipótese", "eu… se pudesse", ["partiria", "partiria", "partiríamos", "partiriam"]]
    ]
  },
  ser: {
    label: "ser (irregular essencial)",
    rows: [
      ["Presente", "hoje / sempre", ["sou", "é", "somos", "são"]],
      ["Passado fechado", "ontem eu…", ["fui", "foi", "fomos", "foram"]],
      ["Passado cenário", "quando eu era…", ["era", "era", "éramos", "eram"]],
      ["Agora", "estou…", ["—", "—", "—", "—"]],
      ["Futuro do dia a dia", "amanhã eu…", ["vou ser", "vai ser", "vamos ser", "vão ser"]],
      ["Gentileza / hipótese", "eu… se pudesse", ["seria", "seria", "seríamos", "seriam"]]
    ]
  },
  ter: {
    label: "ter (irregular essencial)",
    rows: [
      ["Presente", "hoje / sempre", ["tenho", "tem", "temos", "têm"]],
      ["Passado fechado", "ontem eu…", ["tive", "teve", "tivemos", "tiveram"]],
      ["Passado cenário", "quando eu era…", ["tinha", "tinha", "tínhamos", "tinham"]],
      ["Agora", "estou…", ["estou tendo", "está tendo", "estamos tendo", "estão tendo"]],
      ["Futuro do dia a dia", "amanhã eu…", ["vou ter", "vai ter", "vamos ter", "vão ter"]],
      ["Gentileza / hipótese", "eu… se pudesse", ["teria", "teria", "teríamos", "teriam"]]
    ]
  },
  ir: {
    label: "ir (irregular essencial)",
    rows: [
      ["Presente", "hoje / sempre", ["vou", "vai", "vamos", "vão"]],
      ["Passado fechado", "ontem eu…", ["fui", "foi", "fomos", "foram"]],
      ["Passado cenário", "quando eu era…", ["ia", "ia", "íamos", "iam"]],
      ["Agora", "estou…", ["estou indo", "está indo", "estamos indo", "estão indo"]],
      ["Futuro do dia a dia", "amanhã eu…", ["vou ir", "vai ir", "vamos ir", "vão ir"]],
      ["Gentileza / hipótese", "eu… se pudesse", ["iria", "iria", "iríamos", "iriam"]]
    ]
  },
  fazer: {
    label: "fazer (irregular essencial)",
    rows: [
      ["Presente", "hoje / sempre", ["faço", "faz", "fazemos", "fazem"]],
      ["Passado fechado", "ontem eu…", ["fiz", "fez", "fizemos", "fizeram"]],
      ["Passado cenário", "quando eu era…", ["fazia", "fazia", "fazíamos", "faziam"]],
      ["Agora", "estou…", ["estou fazendo", "está fazendo", "estamos fazendo", "estão fazendo"]],
      ["Futuro do dia a dia", "amanhã eu…", ["vou fazer", "vai fazer", "vamos fazer", "vão fazer"]],
      ["Gentileza / hipótese", "eu… se pudesse", ["faria", "faria", "faríamos", "fariam"]]
    ]
  }
};

const CHECKLIST = [
  "Objetivo da aula em uma frase",
  "Um tema principal escolhido",
  "3 exemplos da vida do aluno",
  "Perguntas de aquecimento prontas",
  "Correção: só o tema do dia em foco",
  "Tarefa curta combinada no final"
];

const state = {
  favorites: new Set(JSON.parse(localStorage.getItem("tutorpt-favorites") || "[]")),
  checked: new Set(JSON.parse(localStorage.getItem("tutorpt-checklist") || "[]")),
  trailDone: new Set(JSON.parse(localStorage.getItem("tutorpt-trail-progress") || "[]")),
  students: JSON.parse(localStorage.getItem("tutorpt-students") || "[]"),
  selectedStudentId: localStorage.getItem("tutorpt-selected-student") || "",
  exerciseMistakes: new Set(JSON.parse(localStorage.getItem("tutorpt-exercise-mistakes") || "[]")),
  exerciseBest: JSON.parse(localStorage.getItem("tutorpt-exercise-best") || "{}"),
  quiz: null,
  current: null
};

const $ = (selector) => document.querySelector(selector);
const escapeHtml = (text) => text.replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));

function saveFavorites() {
  localStorage.setItem("tutorpt-favorites", JSON.stringify([...state.favorites]));
}

function populateCategories() {
  const categories = [...new Set(TOPICS.map((topic) => topic.category))].sort();
  $("#categoryFilter").insertAdjacentHTML(
    "beforeend",
    categories.map((category) => `<option>${escapeHtml(category)}</option>`).join("")
  );
}

function filteredTopics() {
  const query = $("#searchInput").value.trim().toLowerCase();
  const category = $("#categoryFilter").value;
  const level = $("#levelFilter").value;
  const favoritesOnly = $("#favoritesOnly").checked;
  return TOPICS.filter((topic) => {
    const haystack = `${topic.title} ${topic.category} ${topic.tags} ${topic.problem} ${topic.rule}`.toLowerCase();
    return (!query || haystack.includes(query))
      && (!category || topic.category === category)
      && (!level || topic.level === level)
      && (!favoritesOnly || state.favorites.has(topic.id));
  });
}

function renderCards() {
  const topics = filteredTopics();
  $("#resultCount").textContent = `${topics.length} de ${TOPICS.length} temas`;
  $("#emptyState").hidden = topics.length > 0;
  $("#cards").innerHTML = topics.map((topic) => `
    <article class="card">
      <div class="meta">
        <span class="tag">${escapeHtml(topic.level)} · ${escapeHtml(topic.category)}</span>
        <button class="favorite" type="button" data-favorite="${topic.id}"
          aria-pressed="${state.favorites.has(topic.id)}"
          aria-label="Favoritar ${escapeHtml(topic.title)}">★</button>
      </div>
      <h3>${escapeHtml(topic.title)}</h3>
      <p>${escapeHtml(topic.problem)}</p>
      <button class="button small open" type="button" data-open-topic="${topic.id}">Abrir cartão</button>
    </article>`).join("");
}

function handoutText(topic) {
  const examples = topic.examples.map(([pt, en]) => `- ${pt} — ${en}`).join("\n");
  return `${topic.title} (${topic.level})\n\nRegra de bolso\n${topic.rule}\n\nExemplos\n${examples}\n\nCuidado\n${topic.mistake}\n\nPara praticar\n${topic.homework}`;
}

function openTopic(id) {
  const topic = TOPICS.find((item) => item.id === id);
  if (!topic) return;
  state.current = topic;
  $("#dialogMeta").textContent = `${topic.level} · ${topic.category}`;
  $("#dialogTitle").textContent = topic.title;
  $("#copyFeedback").textContent = "";
  $("#dialogBody").innerHTML = `
    <p class="muted"><strong>Por que o aluno trava:</strong> ${escapeHtml(topic.problem)}</p>
    <div class="callout"><h3>Regra de bolso</h3><p>${escapeHtml(topic.rule)}</p></div>
    <h3>Roteiro do tutor (fale em inglês)</h3>
    <div class="script"><p>“${escapeHtml(topic.script)}”</p></div>
    <h3>Exemplos para usar na aula</h3>
    <table class="examples"><tbody>
      ${topic.examples.map(([pt, en]) => `<tr><td>${escapeHtml(pt)}</td><td>${escapeHtml(en)}</td></tr>`).join("")}
    </tbody></table>
    <h3>Erro mais comum</h3><p>${escapeHtml(topic.mistake)}</p>
    <h3>Prática de 2 minutos</h3><p>${escapeHtml(topic.practice)}</p>
    <h3>Tarefa curta</h3><p>${escapeHtml(topic.homework)}</p>`;
  const dialog = $("#topicDialog");
  if (!dialog.open) dialog.showModal();
}

async function copyText(text, message) {
  try {
    await navigator.clipboard.writeText(text);
    $("#copyFeedback").textContent = message;
  } catch {
    $("#copyFeedback").textContent = "Não consegui copiar automaticamente. Selecione o texto no cartão e copie manualmente.";
  }
}

function topicById(id) {
  return TOPICS.find((topic) => topic.id === id);
}

function renderStats() {
  $("#heroStats").textContent =
    `${TOPICS.length} cartões · ${TRAILS.length} trilhas · ${allExerciseQuestions().length} questões interativas · ficha do aluno`;
}

function renderTrails() {
  $("#trails").innerHTML = TRAILS.map((trail) => {
    const doneCount = trail.steps.filter(([topicId]) => state.trailDone.has(`${trail.id}:${topicId}`)).length;
    const steps = trail.steps.map(([topicId, focus], index) => {
      const topic = topicById(topicId);
      const key = `${trail.id}:${topicId}`;
      const done = state.trailDone.has(key);
      return `
        <li class="${done ? "done" : ""}">
          <input type="checkbox" data-trail-step="${key}" ${done ? "checked" : ""}
            aria-label="Marcar aula ${index + 1} da trilha ${escapeHtml(trail.title)} como feita">
          <span class="step-text">
            <button class="text-button" type="button" data-open-topic="${topicId}">${index + 1}. ${escapeHtml(topic ? topic.title : topicId)}</button>
            <small>${escapeHtml(focus)}${topic ? ` · ${escapeHtml(topic.level)}` : ""}</small>
          </span>
        </li>`;
    }).join("");
    return `
      <article class="trail">
        <div class="meta">
          <span class="tag">${escapeHtml(trail.level)} · ${trail.steps.length} aulas</span>
        </div>
        <h3>${escapeHtml(trail.title)}</h3>
        <p><strong>Para quem:</strong> ${escapeHtml(trail.audience)}</p>
        <p>${escapeHtml(trail.description)}</p>
        <p class="outcome">${escapeHtml(trail.outcome)}</p>
        <ol class="trail-steps">${steps}</ol>
        <p class="progress">${doneCount} de ${trail.steps.length} aulas feitas</p>
        <button class="button small" type="button" data-copy-trail="${trail.id}">Copiar plano da trilha</button>
      </article>`;
  }).join("");
}

function trailPlanText(trail) {
  const lines = trail.steps.map(([topicId, focus], index) => {
    const topic = topicById(topicId);
    return `${index + 1}. ${topic ? topic.title : topicId} — ${focus}`;
  });
  return `Trilha: ${trail.title} (${trail.level})\nPara quem: ${trail.audience}\n${trail.description}\n${trail.outcome}\n\nAulas:\n${lines.join("\n")}`;
}

function renderVerbs() {
  const select = $("#verbSelect");
  if (!select.options.length) {
    select.innerHTML = Object.entries(VERBS)
      .map(([id, verb]) => `<option value="${id}">${escapeHtml(verb.label)}</option>`)
      .join("");
  }
  const verb = VERBS[select.value || "falar"];
  $("#verbTable").innerHTML = `
    <thead><tr>
      <th>Tempo</th><th>eu</th><th>você / ele / ela</th><th>nós</th><th>vocês / eles / elas</th>
    </tr></thead>
    <tbody>
      ${verb.rows.map(([tense, hint, forms]) => `
        <tr>
          <th>${escapeHtml(tense)}<small>${escapeHtml(hint)}</small></th>
          ${forms.map((form) => `<td>${escapeHtml(form)}</td>`).join("")}
        </tr>`).join("")}
    </tbody>`;
}

function newStudentId() {
  return `aluno-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function blankStudent() {
  return {
    id: newStudentId(), name: "", place: "", language: "", level: "", goal: "",
    trailId: "", schedule: "", startDate: "", interests: "", strengths: "",
    difficulties: "", nextPlan: "", homework: "", notes: "",
    doneTopics: [], lessons: [], updatedAt: ""
  };
}

function selectedStudent() {
  return state.students.find((student) => student.id === state.selectedStudentId) || null;
}

function saveStudents() {
  localStorage.setItem("tutorpt-students", JSON.stringify(state.students));
  localStorage.setItem("tutorpt-selected-student", state.selectedStudentId || "");
}

function studentFeedback(message) {
  $("#studentsFeedback").textContent = message;
}

function populateStudentSelects() {
  const trailSelect = $("#studentTrail");
  if (trailSelect && !trailSelect.options.length) {
    trailSelect.innerHTML = `<option value="">Sem trilha definida</option>` +
      TRAILS.map((trail) => `<option value="${trail.id}">${escapeHtml(trail.title)} (${escapeHtml(trail.level)})</option>`).join("");
  }
  const topicOptions = TOPICS
    .map((topic) => `<option value="${topic.id}">${escapeHtml(topic.title)} · ${escapeHtml(topic.level)}</option>`)
    .join("");
  const topicSelect = $("#studentTopicSelect");
  if (topicSelect && !topicSelect.options.length) topicSelect.innerHTML = topicOptions;
  const lessonTopic = $("#lessonTopic");
  if (lessonTopic && !lessonTopic.options.length) {
    lessonTopic.innerHTML = `<option value="">Conversa / tema livre</option>` + topicOptions;
  }
}

function renderStudentsList() {
  const query = ($("#studentSearch").value || "").trim().toLowerCase();
  const visible = state.students.filter((student) => {
    const haystack = `${student.name} ${student.place} ${student.goal} ${student.level}`.toLowerCase();
    return !query || haystack.includes(query);
  });
  $("#studentsList").innerHTML = visible.length
    ? visible.map((student) => {
        const trail = TRAILS.find((item) => item.id === student.trailId);
        const details = [student.level, student.place, trail ? trail.title : student.goal]
          .filter(Boolean).join(" · ");
        return `
          <button class="student-item ${student.id === state.selectedStudentId ? "selected" : ""}"
            type="button" data-select-student="${student.id}">
            <strong>${escapeHtml(student.name || "Aluno sem nome")}</strong>
            <small>${escapeHtml(details || "Ficha em branco")}</small>
            <small>${student.lessons.length} aula(s) registrada(s) · ${student.doneTopics.length} tema(s) trabalhado(s)</small>
          </button>`;
      }).join("")
    : `<p class="muted">Nenhum aluno ainda. Toque em “+ Novo aluno” ou crie o aluno de exemplo para ver como a ficha funciona.</p>`;
}

function fillStudentForm(student) {
  const data = student || blankStudent();
  $("#studentEditorTitle").textContent = student && student.name ? `Ficha de ${student.name}` : "Ficha do aluno";
  $("#studentSavedAt").textContent = student && student.updatedAt
    ? `Salvo em ${new Date(student.updatedAt).toLocaleString("pt-BR")}` : "";
  $("#studentName").value = data.name || "";
  $("#studentPlace").value = data.place || "";
  $("#studentLanguage").value = data.language || "";
  $("#studentLevel").value = data.level || "";
  $("#studentGoal").value = data.goal || "";
  $("#studentTrail").value = data.trailId || "";
  $("#studentSchedule").value = data.schedule || "";
  $("#studentStart").value = data.startDate || "";
  $("#studentInterests").value = data.interests || "";
  $("#studentStrengths").value = data.strengths || "";
  $("#studentDifficulties").value = data.difficulties || "";
  $("#studentNextPlan").value = data.nextPlan || "";
  $("#studentHomework").value = data.homework || "";
  $("#studentNotes").value = data.notes || "";
  if (!$("#lessonDate").value) $("#lessonDate").value = new Date().toISOString().slice(0, 10);
  renderStudentTrailProgress(student);
  renderStudentTopics(student);
  renderLessons(student);
}

function renderStudentTrailProgress(student) {
  const box = $("#studentTrailProgress");
  if (!student || !student.trailId) {
    box.innerHTML = `<h4>Progresso na trilha</h4><p class="muted">Escolha uma trilha na ficha e salve para acompanhar as aulas aqui, aluno por aluno.</p>`;
    return;
  }
  const trail = TRAILS.find((item) => item.id === student.trailId);
  if (!trail) { box.innerHTML = ""; return; }
  const doneCount = trail.steps.filter(([topicId]) => student.doneTopics.includes(topicId)).length;
  box.innerHTML = `
    <h4>Progresso na trilha: ${escapeHtml(trail.title)} (${doneCount}/${trail.steps.length})</h4>
    <ol class="trail-steps">
      ${trail.steps.map(([topicId, focus], index) => {
        const topic = topicById(topicId);
        const done = student.doneTopics.includes(topicId);
        return `
          <li class="${done ? "done" : ""}">
            <input type="checkbox" data-student-trail-step="${topicId}" ${done ? "checked" : ""}
              aria-label="Marcar ${escapeHtml(topic ? topic.title : topicId)} como trabalhado com este aluno">
            <span class="step-text">
              <button class="text-button" type="button" data-open-topic="${topicId}">${index + 1}. ${escapeHtml(topic ? topic.title : topicId)}</button>
              <small>${escapeHtml(focus)}</small>
            </span>
          </li>`;
      }).join("")}
    </ol>`;
}

function renderStudentTopics(student) {
  const topics = student ? student.doneTopics : [];
  $("#studentTopics").innerHTML = topics.length
    ? topics.map((topicId) => {
        const topic = topicById(topicId);
        return `<span class="chip">${escapeHtml(topic ? topic.title : topicId)}
          <button type="button" data-remove-student-topic="${topicId}" aria-label="Remover tema">×</button></span>`;
      }).join("")
    : `<span class="muted">Nenhum tema marcado ainda.</span>`;
}

function renderLessons(student) {
  const lessons = student ? [...student.lessons].reverse() : [];
  $("#lessonsList").innerHTML = lessons.length
    ? lessons.map((lesson) => {
        const topic = topicById(lesson.topicId);
        const date = lesson.date
          ? new Date(`${lesson.date}T12:00:00`).toLocaleDateString("pt-BR") : "Sem data";
        return `
          <article class="lesson-entry">
            <div class="lesson-head">
              <strong>${escapeHtml(date)}${topic ? ` · ${escapeHtml(topic.title)}` : ""}</strong>
              <button class="mini-button" type="button" data-delete-lesson="${lesson.id}">Excluir</button>
            </div>
            ${lesson.good ? `<p><strong>Foi bem:</strong> ${escapeHtml(lesson.good)}</p>` : ""}
            ${lesson.errors ? `<p><strong>Retomar:</strong> ${escapeHtml(lesson.errors)}</p>` : ""}
            ${lesson.homework ? `<p><strong>Tarefa:</strong> ${escapeHtml(lesson.homework)}</p>` : ""}
          </article>`;
      }).join("")
    : `<p class="muted">Nenhuma aula registrada para este aluno ainda.</p>`;
}

function renderStudents() {
  populateStudentSelects();
  renderStudentsList();
  fillStudentForm(selectedStudent());
}

function readStudentForm(existing) {
  return {
    ...(existing || blankStudent()),
    name: $("#studentName").value.trim(),
    place: $("#studentPlace").value.trim(),
    language: $("#studentLanguage").value.trim(),
    level: $("#studentLevel").value,
    goal: $("#studentGoal").value.trim(),
    trailId: $("#studentTrail").value,
    schedule: $("#studentSchedule").value.trim(),
    startDate: $("#studentStart").value,
    interests: $("#studentInterests").value.trim(),
    strengths: $("#studentStrengths").value.trim(),
    difficulties: $("#studentDifficulties").value.trim(),
    nextPlan: $("#studentNextPlan").value.trim(),
    homework: $("#studentHomework").value.trim(),
    notes: $("#studentNotes").value.trim(),
    updatedAt: new Date().toISOString()
  };
}

function upsertStudent(student) {
  const index = state.students.findIndex((item) => item.id === student.id);
  if (index >= 0) state.students[index] = student;
  else state.students.push(student);
  state.selectedStudentId = student.id;
  saveStudents();
  renderStudents();
  return student;
}

function studentSummary(student) {
  const trail = TRAILS.find((item) => item.id === student.trailId);
  const topics = student.doneTopics
    .map((topicId) => { const topic = topicById(topicId); return topic ? topic.title : topicId; })
    .join("; ");
  const lastLesson = student.lessons[student.lessons.length - 1];
  const lines = [
    `Aluno: ${student.name}`,
    student.level ? `Nível: ${student.level}` : "",
    student.place ? `País/cidade: ${student.place}` : "",
    student.language ? `Língua materna: ${student.language}` : "",
    student.goal ? `Objetivo: ${student.goal}` : "",
    trail ? `Trilha: ${trail.title}` : "",
    student.schedule ? `Frequência/horário: ${student.schedule}` : "",
    student.interests ? `Interesses: ${student.interests}` : "",
    student.strengths ? `Pontos fortes: ${student.strengths}` : "",
    student.difficulties ? `Dificuldades/erros recorrentes: ${student.difficulties}` : "",
    topics ? `Temas trabalhados: ${topics}` : "",
    lastLesson ? `Última aula (${lastLesson.date}): ${[lastLesson.good, lastLesson.errors].filter(Boolean).join(" | ")}` : "",
    student.nextPlan ? `Próxima aula: ${student.nextPlan}` : "",
    student.homework ? `Tarefa combinada: ${student.homework}` : "",
    student.notes ? `Observações: ${student.notes}` : ""
  ].filter(Boolean);
  return lines.join("\n");
}

function allExerciseQuestions() {
  if (typeof EXERCISES === "undefined") return [];
  return Object.entries(EXERCISES).flatMap(([topicId, questions]) =>
    questions.map((question, index) => ({ ...question, topicId, id: `${topicId}:${index}` }))
  );
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeAnswer(value) {
  return String(value || "")
    .trim().toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ");
}

function populateExerciseTopics() {
  const select = $("#exerciseTopic");
  if (!select || select.options.length) return;
  select.innerHTML = Object.keys(EXERCISES || {}).map((topicId) => {
    const topic = topicById(topicId);
    const best = state.exerciseBest[topicId];
    const bestText = best ? ` · recorde ${best}` : "";
    return `<option value="${topicId}">${escapeHtml(topic ? topic.title : topicId)}${bestText}</option>`;
  }).join("");
  updateExerciseMeta();
}

function updateExerciseMeta() {
  const total = allExerciseQuestions().length;
  const topics = Object.keys(EXERCISES || {}).length;
  $("#exerciseMeta").textContent =
    `${total} questões em ${topics} temas · ${state.exerciseMistakes.size} erro(s) guardado(s) para revisar neste navegador.`;
}

function startQuiz(questions, title, topicId = "") {
  if (!questions.length) {
    $("#exerciseBox").innerHTML = `<p class="muted">Nada para praticar aqui ainda. Faça um quiz primeiro — os erros aparecem nesta revisão.</p>`;
    return;
  }
  state.quiz = {
    questions, title, topicId, index: 0, score: 0, answered: false, wrong: []
  };
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const quiz = state.quiz;
  const question = quiz.questions[quiz.index];
  const topic = topicById(question.topicId);
  const progress = Math.round((quiz.index / quiz.questions.length) * 100);
  const answerArea = question.type === "text"
    ? `<div class="quiz-answer-row">
         <input id="quizTextAnswer" type="text" placeholder="Escreva sua resposta…" autocomplete="off">
         <button class="button primary" id="quizCheckText" type="button">Conferir</button>
       </div>`
    : `<div class="quiz-options">
         ${question.options.map((option, index) =>
           `<button class="quiz-option" type="button" data-quiz-option="${index}">${escapeHtml(option)}</button>`
         ).join("")}
       </div>`;
  $("#exerciseBox").innerHTML = `
    <div class="quiz-progress" aria-hidden="true"><div style="width:${progress}%"></div></div>
    <p class="muted">${escapeHtml(quiz.title)} · questão ${quiz.index + 1} de ${quiz.questions.length} · acertos: ${quiz.score}${topic ? ` · tema: ${escapeHtml(topic.title)}` : ""}</p>
    <p class="quiz-question">${escapeHtml(question.q)}</p>
    ${answerArea}
    <div id="quizFeedback"></div>`;
  const input = $("#quizTextAnswer");
  if (input) input.focus();
}

function answerQuiz(isCorrect, chosenIndex = null) {
  const quiz = state.quiz;
  if (!quiz || quiz.answered) return;
  quiz.answered = true;
  const question = quiz.questions[quiz.index];
  if (isCorrect) {
    quiz.score += 1;
    state.exerciseMistakes.delete(question.id);
  } else {
    quiz.wrong.push(question);
    state.exerciseMistakes.add(question.id);
  }
  localStorage.setItem("tutorpt-exercise-mistakes", JSON.stringify([...state.exerciseMistakes]));
  document.querySelectorAll("[data-quiz-option]").forEach((button) => {
    const index = Number(button.dataset.quizOption);
    button.disabled = true;
    if (index === question.answer) button.classList.add("correct");
    else if (index === chosenIndex) button.classList.add("wrong");
  });
  const correctText = question.type === "text"
    ? question.answers[0] : question.options[question.answer];
  $("#quizFeedback").innerHTML = `
    <div class="quiz-feedback ${isCorrect ? "ok" : "no"}">
      <strong>${isCorrect ? "Isso mesmo!" : `Quase — a resposta certa é “${escapeHtml(correctText)}”.`}</strong>
      <p>${escapeHtml(question.why)}</p>
    </div>
    <button class="button primary" id="quizNext" type="button">
      ${quiz.index + 1 < quiz.questions.length ? "Próxima questão" : "Ver resultado"}
    </button>`;
  $("#quizNext").focus();
}

function finishQuiz() {
  const quiz = state.quiz;
  const total = quiz.questions.length;
  const percent = Math.round((quiz.score / total) * 100);
  if (quiz.topicId) {
    const previous = state.exerciseBest[quiz.topicId] || "";
    const previousScore = Number(previous.split("/")[0]) || 0;
    if (quiz.score >= previousScore) {
      state.exerciseBest[quiz.topicId] = `${quiz.score}/${total}`;
      localStorage.setItem("tutorpt-exercise-best", JSON.stringify(state.exerciseBest));
      $("#exerciseTopic").innerHTML = "";
      populateExerciseTopics();
      $("#exerciseTopic").value = quiz.topicId;
    }
  }
  updateExerciseMeta();
  const message = percent === 100
    ? "Perfeito! Tema dominado — que tal o desafio misto?"
    : percent >= 60
      ? "Muito bem! Revise os erros abaixo e tente de novo para fechar o tema."
      : "Bom começo. Abra o cartão do tema, releia a regra de bolso e tente outra vez.";
  $("#exerciseBox").innerHTML = `
    <p class="quiz-score">${quiz.score} de ${total} (${percent}%)</p>
    <p>${message}</p>
    ${quiz.wrong.length ? `
      <h4>Para revisar</h4>
      <ul>${quiz.wrong.map((question) => {
        const topic = topicById(question.topicId);
        const correctText = question.type === "text" ? question.answers[0] : question.options[question.answer];
        return `<li>${escapeHtml(question.q)} → <strong>${escapeHtml(correctText)}</strong>${topic ? ` <span class="muted">(${escapeHtml(topic.title)})</span>` : ""}</li>`;
      }).join("")}</ul>` : ""}
    <div class="editor-actions">
      <button class="button primary" id="quizRestart" type="button">Fazer de novo</button>
      <button class="button" id="quizCopyResult" type="button">Copiar resultado</button>
    </div>`;
}

function renderChecklist() {
  $("#checklist").innerHTML = CHECKLIST.map((item, index) => `
    <label class="check-item">
      <input type="checkbox" data-check="${index}" ${state.checked.has(index) ? "checked" : ""}>
      <span>${escapeHtml(item)}</span>
    </label>`).join("");
}

document.addEventListener("click", (event) => {
  const openButton = event.target.closest("[data-open-topic]");
  if (openButton) openTopic(openButton.dataset.openTopic);

  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    const id = favoriteButton.dataset.favorite;
    state.favorites.has(id) ? state.favorites.delete(id) : state.favorites.add(id);
    saveFavorites();
    renderCards();
  }

  const selectStudentButton = event.target.closest("[data-select-student]");
  if (selectStudentButton) {
    state.selectedStudentId = selectStudentButton.dataset.selectStudent;
    saveStudents();
    renderStudents();
    studentFeedback("");
  }

  const removeTopicButton = event.target.closest("[data-remove-student-topic]");
  if (removeTopicButton) {
    const student = selectedStudent();
    if (student) {
      student.doneTopics = student.doneTopics.filter((id) => id !== removeTopicButton.dataset.removeStudentTopic);
      student.updatedAt = new Date().toISOString();
      saveStudents();
      renderStudents();
    }
  }

  const deleteLessonButton = event.target.closest("[data-delete-lesson]");
  if (deleteLessonButton) {
    const student = selectedStudent();
    if (student && confirm("Excluir este registro de aula?")) {
      student.lessons = student.lessons.filter((lesson) => lesson.id !== deleteLessonButton.dataset.deleteLesson);
      student.updatedAt = new Date().toISOString();
      saveStudents();
      renderStudents();
    }
  }

  const quizOption = event.target.closest("[data-quiz-option]");
  if (quizOption && state.quiz) {
    const question = state.quiz.questions[state.quiz.index];
    const chosen = Number(quizOption.dataset.quizOption);
    answerQuiz(chosen === question.answer, chosen);
  }

  if (event.target.closest("#quizCheckText") && state.quiz) {
    const question = state.quiz.questions[state.quiz.index];
    const value = normalizeAnswer($("#quizTextAnswer").value);
    answerQuiz(question.answers.some((answer) => normalizeAnswer(answer) === value));
  }

  if (event.target.closest("#quizNext") && state.quiz) {
    state.quiz.index += 1;
    state.quiz.answered = false;
    if (state.quiz.index < state.quiz.questions.length) renderQuizQuestion();
    else finishQuiz();
  }

  if (event.target.closest("#quizRestart") && state.quiz) {
    const { questions, title, topicId } = state.quiz;
    startQuiz(shuffle(questions), title, topicId);
  }

  if (event.target.closest("#quizCopyResult") && state.quiz) {
    const quiz = state.quiz;
    const lines = [
      `TutorPT — ${quiz.title}: ${quiz.score} de ${quiz.questions.length}`,
      ...quiz.wrong.map((question) => {
        const correctText = question.type === "text" ? question.answers[0] : question.options[question.answer];
        return `Revisar: ${question.q} → ${correctText}`;
      })
    ];
    navigator.clipboard.writeText(lines.join("\n"))
      .then(() => { $("#exerciseMeta").textContent = "Resultado copiado. Cole nas notas da aula ou mande para o aluno."; })
      .catch(() => { $("#exerciseMeta").textContent = "Não consegui copiar automaticamente neste navegador."; });
  }

  const copyTrailButton = event.target.closest("[data-copy-trail]");
  if (copyTrailButton) {
    const trail = TRAILS.find((item) => item.id === copyTrailButton.dataset.copyTrail);
    if (trail) {
      navigator.clipboard.writeText(trailPlanText(trail))
        .then(() => { $("#trailFeedback").textContent = `Plano da trilha “${trail.title}” copiado.`; })
        .catch(() => { $("#trailFeedback").textContent = "Não consegui copiar automaticamente neste navegador."; });
    }
  }
});

document.addEventListener("change", (event) => {
  const stepCheckbox = event.target.closest("[data-trail-step]");
  if (stepCheckbox) {
    const key = stepCheckbox.dataset.trailStep;
    stepCheckbox.checked ? state.trailDone.add(key) : state.trailDone.delete(key);
    localStorage.setItem("tutorpt-trail-progress", JSON.stringify([...state.trailDone]));
    renderTrails();
  }
  if (event.target.id === "verbSelect") renderVerbs();

  const studentStep = event.target.closest("[data-student-trail-step]");
  if (studentStep) {
    const student = selectedStudent();
    if (student) {
      const topicId = studentStep.dataset.studentTrailStep;
      student.doneTopics = studentStep.checked
        ? [...new Set([...student.doneTopics, topicId])]
        : student.doneTopics.filter((id) => id !== topicId);
      student.updatedAt = new Date().toISOString();
      saveStudents();
      renderStudents();
    }
  }
});

["searchInput", "categoryFilter", "levelFilter", "favoritesOnly"].forEach((id) => {
  document.getElementById(id).addEventListener("input", renderCards);
});

$("#randomTopic").addEventListener("click", () => {
  const topic = TOPICS[Math.floor(Math.random() * TOPICS.length)];
  openTopic(topic.id);
});
$("#closeDialog").addEventListener("click", () => $("#topicDialog").close());
$("#copyScript").addEventListener("click", () => {
  if (state.current) copyText(state.current.script, "Roteiro copiado. Cole nas suas notas da aula.");
});
$("#copyHandout").addEventListener("click", () => {
  if (state.current) copyText(handoutText(state.current), "Folha do aluno copiada. Cole no chat ou documento da aula.");
});
$("#printHandout").addEventListener("click", () => window.print());
$("#checklist").addEventListener("change", (event) => {
  const index = Number(event.target.dataset.check);
  event.target.checked ? state.checked.add(index) : state.checked.delete(index);
  localStorage.setItem("tutorpt-checklist", JSON.stringify([...state.checked]));
});
$("#resetChecklist").addEventListener("click", () => {
  state.checked.clear();
  localStorage.removeItem("tutorpt-checklist");
  renderChecklist();
});

$("#studentSearch").addEventListener("input", renderStudentsList);

$("#newStudent").addEventListener("click", () => {
  state.selectedStudentId = "";
  saveStudents();
  renderStudents();
  $("#studentName").focus();
  studentFeedback("Ficha nova em branco. Preencha pelo menos o nome e toque em Salvar ficha.");
});

$("#exampleStudent").addEventListener("click", () => {
  const example = {
    ...blankStudent(),
    name: "Exemplo — Maria (apague depois)",
    place: "Estados Unidos, Miami",
    language: "inglês",
    level: "A2",
    goal: "Viajar ao Brasil e conversar com a família do marido",
    trailId: "viagem-brasil",
    schedule: "Ter e qui, 19h (horário dela)",
    interests: "Culinária, praia, música brasileira",
    strengths: "Entende bem quando falo devagar; vocabulário de comida bom",
    difficulties: "Mistura ser/estar; usa “muito” para tudo; pronúncia do ão",
    nextPlan: "Restaurante: pedir, perguntar e pagar + revisão de muito × muita",
    homework: "Escrever o pedido ideal num restaurante brasileiro",
    notes: "Prefere muita conversa e pouca gramática solta",
    doneTopics: ["cumprimentos", "viagem-hotel"],
    lessons: [{
      id: newStudentId(), date: new Date().toISOString().slice(0, 10),
      topicId: "viagem-hotel",
      good: "Fez o check-in simulado quase sem ajuda",
      errors: "“Eu tenho uma reserva em nome de eu” — retomar para mim / em meu nome",
      homework: "Montar o roteiro da viagem em 8 frases"
    }],
    updatedAt: new Date().toISOString()
  };
  upsertStudent(example);
  studentFeedback("Aluno de exemplo criado. Use como modelo e exclua quando quiser.");
});

$("#saveStudent").addEventListener("click", () => {
  const student = readStudentForm(selectedStudent());
  if (!student.name) {
    studentFeedback("Dê um nome ao aluno antes de salvar a ficha.");
    $("#studentName").focus();
    return;
  }
  upsertStudent(student);
  studentFeedback(`Ficha de ${student.name} salva neste navegador.`);
});

$("#deleteStudent").addEventListener("click", () => {
  const student = selectedStudent();
  if (!student) { studentFeedback("Selecione um aluno salvo para excluir."); return; }
  if (!confirm(`Excluir a ficha de ${student.name} e todo o histórico dela neste navegador?`)) return;
  state.students = state.students.filter((item) => item.id !== student.id);
  state.selectedStudentId = state.students[0] ? state.students[0].id : "";
  saveStudents();
  renderStudents();
  studentFeedback("Ficha excluída deste navegador.");
});

$("#copyStudentSummary").addEventListener("click", async () => {
  const student = selectedStudent();
  if (!student) { studentFeedback("Salve ou selecione um aluno antes de copiar o resumo."); return; }
  try {
    await navigator.clipboard.writeText(studentSummary(student));
    studentFeedback("Resumo copiado. Cole nas suas notas da aula.");
  } catch {
    studentFeedback("Não consegui copiar automaticamente neste navegador.");
  }
});

$("#addStudentTopic").addEventListener("click", () => {
  const student = selectedStudent();
  if (!student) { studentFeedback("Salve a ficha primeiro, depois marque os temas trabalhados."); return; }
  const topicId = $("#studentTopicSelect").value;
  if (topicId && !student.doneTopics.includes(topicId)) student.doneTopics.push(topicId);
  student.updatedAt = new Date().toISOString();
  saveStudents();
  renderStudents();
});

$("#addLesson").addEventListener("click", () => {
  const student = selectedStudent();
  if (!student) { studentFeedback("Salve a ficha primeiro, depois registre as aulas."); return; }
  const lesson = {
    id: newStudentId(),
    date: $("#lessonDate").value || new Date().toISOString().slice(0, 10),
    topicId: $("#lessonTopic").value,
    good: $("#lessonGood").value.trim(),
    errors: $("#lessonErrors").value.trim(),
    homework: $("#lessonHomework").value.trim()
  };
  student.lessons.push(lesson);
  if (lesson.topicId && !student.doneTopics.includes(lesson.topicId)) {
    student.doneTopics.push(lesson.topicId);
  }
  if (lesson.homework) student.homework = lesson.homework;
  student.updatedAt = new Date().toISOString();
  saveStudents();
  renderStudents();
  $("#lessonGood").value = "";
  $("#lessonErrors").value = "";
  $("#lessonHomework").value = "";
  studentFeedback(`Aula registrada no histórico de ${student.name}.`);
});

$("#exportStudents").addEventListener("click", () => {
  if (!state.students.length) { studentFeedback("Nenhum aluno para exportar ainda."); return; }
  const blob = new Blob(
    [JSON.stringify({ app: "TutorPT", exportedAt: new Date().toISOString(), students: state.students }, null, 2)],
    { type: "application/json" }
  );
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "tutorpt-alunos-backup.json";
  link.click();
  URL.revokeObjectURL(url);
  studentFeedback("Backup exportado. Guarde o arquivo num lugar seguro.");
});

$("#importStudents").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    const imported = Array.isArray(data) ? data : data.students;
    if (!Array.isArray(imported)) throw new Error("formato inválido");
    const clean = imported
      .filter((student) => student && typeof student.name === "string" && student.name.trim())
      .map((student) => ({
        ...blankStudent(), ...student,
        id: student.id || newStudentId(),
        doneTopics: Array.isArray(student.doneTopics) ? student.doneTopics : [],
        lessons: Array.isArray(student.lessons) ? student.lessons : []
      }));
    if (!clean.length) throw new Error("nenhum aluno válido");
    const byId = new Map(state.students.map((student) => [student.id, student]));
    clean.forEach((student) => byId.set(student.id, student));
    state.students = [...byId.values()];
    state.selectedStudentId = clean[0].id;
    saveStudents();
    renderStudents();
    studentFeedback(`${clean.length} ficha(s) importada(s) para este navegador.`);
  } catch {
    studentFeedback("Não consegui importar: confira se o arquivo é um backup do TutorPT.");
  } finally {
    event.target.value = "";
  }
});

$("#startTopicQuiz").addEventListener("click", () => {
  const topicId = $("#exerciseTopic").value;
  const topic = topicById(topicId);
  const questions = allExerciseQuestions().filter((question) => question.topicId === topicId);
  startQuiz(shuffle(questions), topic ? topic.title : "Quiz do tema", topicId);
});

$("#startMixedQuiz").addEventListener("click", () => {
  startQuiz(shuffle(allExerciseQuestions()).slice(0, 10), "Desafio misto");
});

$("#startMistakesQuiz").addEventListener("click", () => {
  const questions = allExerciseQuestions()
    .filter((question) => state.exerciseMistakes.has(question.id));
  startQuiz(shuffle(questions), "Revisão dos meus erros");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.target.id === "quizTextAnswer" && state.quiz && !state.quiz.answered) {
    const question = state.quiz.questions[state.quiz.index];
    const value = normalizeAnswer(event.target.value);
    answerQuiz(question.answers.some((answer) => normalizeAnswer(answer) === value));
  }
});

$("#practiceTopic").addEventListener("click", () => {
  const topic = state.current;
  if (!topic) return;
  if (!EXERCISES[topic.id]) {
    $("#copyFeedback").textContent = "Este tema ainda não tem quiz. Use o desafio misto na seção Exercícios.";
    return;
  }
  $("#topicDialog").close();
  $("#exerciseTopic").value = topic.id;
  const questions = allExerciseQuestions().filter((question) => question.topicId === topic.id);
  startQuiz(shuffle(questions), topic.title, topic.id);
  document.getElementById("exercicios").scrollIntoView({ behavior: "smooth" });
});

populateCategories();
populateExerciseTopics();
renderStats();
renderTrails();
renderVerbs();
renderStudents();
renderCards();
renderChecklist();
