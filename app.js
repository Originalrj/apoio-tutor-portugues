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
  }
];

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

populateCategories();
renderCards();
renderChecklist();
