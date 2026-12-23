import type { Textos } from "./pt";

export const it: Textos = {
  google: {
    title: "Dannia Tech Corner — Explore. Learn. Build.",
    description:
      "Strumenti tech spiegati a chi sta iniziando: cosa ho provato, dove mi sono bloccata e cosa ho imparato. Di Dannia Lima.",
  },
  status: {
    "Em uso": "In uso",
    Testado: "Provato",
    "Em pesquisa": "In studio",
  },
  siteOficial: "Sito ufficiale",
  novaAba: "si apre in una nuova scheda",

  cabecalho: {
    marca: "Dannia Tech Corner — home",
    home: "Home",
    categories: "Categorie",
    discoveries: "Scoperte",
    about: "Il progetto",
    portfolio: "Portfolio",
    explorar: "Esplora gli strumenti",
    abrirMenu: "Apri il menu",
    fecharMenu: "Chiudi il menu",
    navegacao: "Navigazione principale",
    pular: "Vai al contenuto",
    idioma: "Lingua",
    tema: "Tema",
    light: "Chiaro",
    dark: "Scuro",
    system: "Sistema",
  },

  rodape: {
    categorias: "Categorie",
    descobertas: "Scoperte",
    sobre: "Il progetto",
    portfolio: "Portfolio",
    privacidade: "Privacy",
    feitoPor: ["Sviluppato da", "con curiosità"],
    topo: "Torna su",
    marcas:
      "Sito personale e indipendente. Nomi e loghi degli strumenti appartengono ai rispettivi proprietari.",
  },

  aviso: {
    titulo: "Cookie e privacy",
    texto:
      "Questo sito non usa cookie. Conta solo le visite, senza creare un tuo profilo, e ricorda il tema che hai scelto.",
    politica: "Leggi l’informativa",
    entendi: "Ho capito",
  },

  abertura: {
    rotulo: "UN LABORATORIO DI SCOPERTE DIGITALI",
    titulo: ["Esplora il futuro.", "Costruisci", "ciò che verrà."],
    descricao:
      "Strumenti spiegati a chi sta iniziando: cosa ho provato, dove mi sono bloccata e cosa ho imparato.",
    campo: "Cerca strumenti, idee, tecnologie...",
    campoNome: "Cerca nel catalogo degli strumenti",
    buscar: "Cerca",
    nota: "Una selezione indipendente, fatta con curiosità.",
    ilustracao: "Illustrazione astratta di un laboratorio digitale",
    descubra: "ESPLORA",
  },

  categorias: {
    rotulo: "MAPPA DI ESPLORAZIONE",
    titulo: "Un universo di possibilità.",
    texto: "Trova il tuo prossimo punto di partenza.",
    verTodas: "Vedi tutti gli strumenti",
    ferramentas: (total) => (total === 1 ? "strumento" : "strumenti"),
    detalhes: {
      "Developer Lab": "Linguaggi, framework e strumenti per chi costruisce.",
      "AI Universe": "Intelligenza artificiale per creare e lavorare meglio.",
      "Creative Studio": "Design, video e nuove forme di espressione digitale.",
      "Web & Infrastructure": "L’infrastruttura che tiene in moto il web.",
      "WordPress Hub": "Creare e pubblicare siti con WordPress.",
      "Learn & Play": "Imparare la tecnologia può anche essere divertente.",
    },
  },

  catalogo: {
    rotulo: "CURIOSITÀ IN AZIONE",
    titulo: "Scoperte recenti.",
    texto: "Strumenti e tecnologie sul mio radar.",
    tituloBusca: "Risultati della ricerca.",
    encontradas: (total, busca, categoria) =>
      `${total} ${total === 1 ? "strumento trovato" : "strumenti trovati"} per “${busca}”${categoria ? ` in ${categoria}` : ""}`,
    total: "STRUMENTI IN CATALOGO",
    verFicha: "Vedi la scheda",
    fichaEmPortugues: "Scheda in portoghese",
    filtrar: "Filtra gli strumenti per categoria",
    categoria: "Categoria",
    todas: "Tutte",
    limpar: (busca) => `Cancella la ricerca di ${busca}`,
    nadaNaCategoria: (categoria, total) =>
      `Niente in ${categoria}, ma ${total === 1 ? "c’è 1 risultato" : `ci sono ${total} risultati`} in altre categorie.`,
    buscarEmTodas: "Cerca in tutte",
    nada: (busca) =>
      `Non ho ancora nessuno strumento per “${busca}”. Prova una di queste ricerche:`,
    sugestoes: ["deploy", "banca dati", "immagini", "senza codice"],
    verTodas: (total) => `Vedi tutti i ${total}`,
    curadoria: "Contenuti in continuo aggiornamento",
    classificacoes: "Le etichette mostrano a che punto è la mia esplorazione.",
    ligacao:
      "a e i o il lo la gli le l un uno una di d del dello della dell dei degli delle da in nel nella su con per che mio mia come al allo alla all voglio vorrei devo cerco serve strumento strumenti programma programmi qualcosa",
  },

  sobre: {
    rotulo: "L’IDEA DIETRO IL LAB",
    titulo: "La tecnologia non è solo quello che esiste.",
    destaque: "È quello che puoi creare usandola.",
    paragrafos: [
      "Sono Dannia Lima, brasiliana in Italia e sviluppatrice web junior in formazione continua. Quando ho deciso di entrare in questo settore, mi è mancata una base solida. Ho dovuto cercare ogni cosa in un posto diverso, ed è stato difficile. Per questo sto costruendo qui, poco a poco, la mia guida, e condivido quello che imparo.",
      "Tutti parlano di AI, solo che dobbiamo anche capire la struttura che c’è dietro a quello che vediamo online. È come una casa: non puoi alzare i muri e sperare che sia sicura senza aver prima studiato il terreno e le fondamenta.",
    ],
    portfolio: "Guarda il mio portfolio",
  },

  ficha: {
    naMinhaExperiencia: "nella mia esperienza",
    todas: "Tutti gli strumenti",
    emResumo: "IN SINTESI",
    oQueE: "Cos’è, in una frase",
    usar: "Usalo quando",
    naoUsar: "Meglio evitarlo quando",
    veredito: "Il mio verdetto",
    laboratorio: "IN LABORATORIO",
    travei: "Dove mi sono bloccata",
    aprendi: "Cosa ho imparato",
    descobri: "Cosa ho scoperto",
    vocabulario: "VOCABOLARIO",
    palavras: "Parole che incontrerai",
    euUso: "Lo uso",
    passoAPasso: "PASSO DOPO PASSO",
    aparece: "Cosa deve comparire:",
    erroComum: "Errore comune:",
    codigo: "Codice",
    ladoALado: "A CONFRONTO",
    pontosFortes: "Punti di forza",
    atencao: "Attenzione",
    irAlem: "PER APPROFONDIRE",
    continuar: "Per continuare",
  },

  privacidade: {
    google: {
      title: "Informativa sulla privacy | Dannia Tech Corner",
      description:
        "Quali dati tratta Dannia Tech Corner e perché: conteggio delle visite senza cookie, tema salvato nel browser e hosting.",
    },
    rotulo: "I TUOI DATI",
    titulo: "Informativa sulla privacy",
    atualizada: "Aggiornata il 23 dicembre 2026",
  },

  naoEncontrada: {
    google: {
      title: "Pagina non trovata | Dannia Tech Corner",
      description: "Questo indirizzo non esiste su Dannia Tech Corner.",
    },
    rotulo: "ERRORE 404",
    titulo: "Questa pagina non esiste.",
    texto:
      "Forse l’indirizzo è cambiato o c’è una lettera sbagliata. Cerca lo strumento che volevi oppure torna alla home.",
    campo: "Cerca uno strumento...",
    voltar: "Torna alla home",
  },
};
