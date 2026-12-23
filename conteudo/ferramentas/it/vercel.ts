import type { Ficha } from "../../tipos";

export const vercel: Ficha = {
  slug: "vercel",
  nome: "Vercel",
  categoria: "Web & Infrastructure",
  marca: "▲",
  cor: "vercel",
  status: "Em uso",
  site: "https://vercel.com",
  capa: {
    endereco: "vercel.com",
    imagem: {
      src: "/fichas/vercel-oficial.webp",
      alt: "Home page di Vercel, nera, con il triangolo del logo al centro.",
      largura: 1200,
      altura: 500,
    },
  },
  descricao:
    "Per cosa uso Vercel, dove mi sono bloccata, cosa ho imparato e i progetti che ho pubblicato.",
  resumo:
    "Servizio per pubblicare siti e applicazioni web. È lì che si trovano i tre progetti che mostro qui.",
  oQueE: {
    frase:
      "Vercel prende il codice che sta su GitHub e lo trasforma in un sito con un indirizzo su internet.",
    comparacao:
      "Assomiglia a una tipografia: tu consegni il file e lei ti restituisce la versione che le persone vedono.",
    usar: [
      "Il tuo codice è già su GitHub.",
      "Il sito è in Next.js, React o HTML puro.",
      "È un progetto personale o di studio.",
    ],
    naoUsar: [
      "Il sito vende qualcosa e puoi usare solo il piano gratuito.",
      "Vuoi un modulo di contatto già pronto.",
    ],
  },
  veredito: {
    texto:
      "Se il tuo codice è già su GitHub, per pubblicare basta fare il push. Con questo sito, in meno di mezzo minuto la nuova versione è già online.",
  },
  laboratorio: {
    titulo: "Cosa ho pubblicato con Vercel",
    projetos: [
      {
        projeto: "taskboard",
        texto:
          "Una bacheca di attività completa, con interfaccia, API e database. È un progetto dei miei inizi. Vercel si occupa solo dell’interfaccia. L’API sta su Render e si addormenta quando nessuno la usa, quindi la prima visita ci mette un po’.",
        travei: {
          texto:
            "L’API, cioè la parte che conserva e consegna le attività, accettava richieste solo dall’indirizzo che avevo scritto nel codice, taskboard-web.vercel.app. Solo che il sito ha ricevuto l’indirizzo taskboard-web-rho.vercel.app. Era solo un pezzettino del nome.",
        },
        aprendi: {
          texto: "Prima pubblico, poi copio l’indirizzo che mi ha dato Vercel.",
        },
      },
      {
        projeto: "tech-corner",
        texto:
          "La base è nata con v0, a novembre 2026. Da allora cambio colori, logo e testi nel codice, un dettaglio alla volta.",
        travei: {
          texto:
            "Sull’immagine che compare quando qualcuno condivide il link. Ho fatto cinque commit nello stesso pomeriggio. Prima era sbagliato l’indirizzo del sito nel codice, poi ho continuato a ritoccare l’immagine.",
        },
        aprendi: {
          texto:
            "Adesso controllo prima l’indirizzo che c’è nel codice. Solo dopo tocco l’immagine.",
        },
      },
      {
        projeto: "bio",
        texto:
          "Una sola pagina, con i miei link, in italiano, portoghese e inglese.",
      },
    ],
  },
  palavras: [
    {
      termo: "Repository",
      texto:
        "La cartella del tuo progetto su GitHub, il sito che conserva il codice e la cronologia delle modifiche.",
    },
    {
      termo: "Push",
      texto: "Inviare a GitHub le modifiche che hai fatto sul computer.",
    },
    {
      termo: "Build",
      texto: "La preparazione del codice, prima che il sito vada online.",
    },
    { termo: "Deploy", texto: "Mettere online una versione del sito." },
  ],
  comparacao: {
    titulo: "Vercel o Netlify?",
    introducao: {
      texto: [
        "Li uso tutti e due. Il mio ",
        { texto: "portfolio", url: "https://dannialima.netlify.app/" },
        " è nato sul mio PC, quando ero ancora agli inizi e stavo scoprendo e studiando le cose. Non conoscevo molti siti per pubblicare, nemmeno Vercel, e così ho finito per usare ",
        { texto: "Netlify", url: "/it/tools/netlify" },
        ".",
      ],
    },
    lados: [
      {
        titulo: "Cosa sta su Netlify",
        texto:
          "Il portfolio, con il modulo di contatto. Netlify riceve i messaggi senza che io debba creare un server. Solo che il modulo deve esistere nell’HTML. Il mio lo creava React, e Netlify non lo vedeva.",
      },
      {
        titulo: "Cosa sta su Vercel",
        texto:
          "I tre progetti di questa scheda. Uno è in Next.js, uno in React e uno in HTML puro, e per aggiornarli tutti e tre faccio solo il push.",
      },
    ],
  },
  pontosFortes: [
    "Pubblica direttamente da GitHub. Dopo il push non devo inviare altro.",
    "È veloce. Il 23 dicembre, le dieci pubblicazioni più recenti di questo sito avevano richiesto da 9 a 28 secondi.",
  ],
  atencao: [
    "Quello che entra in main, la versione principale del codice, va sul sito online. Se la build si rompe, resta la versione vecchia, ma un errore di testo o di grafica passa senza avvisi.",
    "L’indirizzo può essere diverso dal nome del progetto. Controllalo prima di usarlo nel codice.",
    "Il piano gratuito è solo per uso personale o non commerciale.",
  ],
  passos: {
    titulo: "Come pubblicare un sito",
    itens: [
      {
        titulo: "Carica il progetto su GitHub",
        texto: "Il progetto deve stare in un tuo repository.",
        aparece: "I file del progetto nella pagina del repository.",
        erroComum:
          "Inviare anche il file .env, dove stanno le password. Prima del primo push, scrivi .env nel file .gitignore, la lista di ciò che non va su GitHub.",
      },
      {
        titulo: "Scegli il repository",
        texto: [
          "Su Vercel apri ",
          { texto: "New Project", url: "https://vercel.com/new" },
          ", collega GitHub e seleziona il progetto.",
        ],
        aparece: "La lista dei tuoi repository, ognuno con un pulsante Import.",
        erroComum:
          "Il progetto non è nella lista. Controlla su GitHub se Vercel può accedervi.",
        imagem: {
          src: "/fichas/vercel/importar.webp",
          srcCelular: "/fichas/vercel/importar-celular.webp",
          largura: 1063,
          altura: 224,
          alt: "Schermata Import Git Repository di Vercel, con l’account GitHub scelto e la ricerca accanto.",
        },
        legenda: "Qui scegli l’account GitHub e cerchi il progetto.",
      },
      {
        titulo: "Clicca su Deploy",
        texto:
          "Alla fine il sito riceve un indirizzo che termina con vercel.app. È quello che devi copiare.",
        aparece: "In Overview, l’indirizzo breve del sito, sotto Domains.",
        erroComum:
          "Copiare l’indirizzo lungo, quello di Deployment. Resta legato a quella versione e non cambia quando ne pubblichi un’altra.",
        imagem: {
          src: "/fichas/vercel/endereco.webp",
          largura: 480,
          altura: 160,
          alt: "Pannello di Vercel con due indirizzi: quello lungo, in Deployment, e quello breve, dania-tech-corner.vercel.app, in Domains.",
        },
        legenda: "I due indirizzi di questo sito. Quello giusto è il secondo.",
      },
      {
        titulo: "Continua con il push",
        texto:
          "Ogni push su main, la versione principale del codice, pubblica la nuova versione, senza ripetere i passaggi.",
        aparece:
          "In Deployments, una riga nuova. Quando diventa Ready, la versione è online.",
        erroComum:
          "Fare il push e non controllare. Se compare Error, apri quella riga e cerca la parola Error nei log della build.",
        imagem: {
          src: "/fichas/vercel/publicacoes.webp",
          srcCelular: "/fichas/vercel/publicacoes-celular.webp",
          largura: 975,
          altura: 300,
          alt: "Lista delle pubblicazioni di questo sito su Vercel, tutte con Ready, il tempo in secondi e Production.",
        },
        legenda: "Le pubblicazioni di questo sito, con il tempo di ognuna.",
      },
    ],
  },
  materiais: [
    {
      texto: "Primi passi su GitHub",
      url: "https://docs.github.com/en/get-started/start-your-journey/hello-world",
      nota: "Ufficiale, in inglese. Puoi seguirla anche senza saper programmare.",
    },
    {
      texto: "Come Vercel usa GitHub",
      url: "https://vercel.com/docs/git",
      nota: "Ufficiale, in inglese. Spiega cosa succede a ogni push.",
    },
  ],
  rodape:
    "Scheda scritta a dicembre 2026. Le regole del piano gratuito sono state verificate il 23/12/2026.",
  aprovada: true,
};
