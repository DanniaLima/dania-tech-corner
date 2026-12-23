import type { Ficha } from "../../tipos";

export const netlify: Ficha = {
  slug: "netlify",
  nome: "Netlify",
  categoria: "Web & Infrastructure",
  marca: "N",
  cor: "netlify",
  status: "Em uso",
  site: "https://www.netlify.com",
  capa: {
    endereco: "netlify.com",
    imagem: {
      src: "/fichas/netlify-oficial.webp",
      alt: "Home page di Netlify, con persone che montano un murale colorato intorno al logo.",
      largura: 1200,
      altura: 500,
    },
  },
  descricao:
    "Come ho scoperto il modulo di Netlify, come la chiave della mia chat è rimasta fuori dal codice e perché ho rifatto il portfolio in React.",
  resumo: "Servizio per pubblicare siti. È lì che si trova il mio portfolio.",
  oQueE: {
    frase:
      "Netlify mette il tuo sito su internet e conserva i messaggi che arrivano dal modulo di contatto.",
    comparacao:
      "Assomiglia a un palazzo con la portineria: il tuo sito sta lì, e i messaggi aspettano in portineria finché non li leggi.",
    usar: [
      "Vuoi un modulo di contatto senza creare un server.",
      "Il sito è un portfolio o una pagina semplice.",
      "Il tuo codice è già su GitHub.",
    ],
    naoUsar: [
      "Pubblichi molte volte al mese e puoi usare solo il piano gratuito.",
      "Il sito non può andare offline e puoi usare solo il piano gratuito.",
    ],
  },
  veredito: {
    texto:
      "All’inizio non sapevo dove ospitare il mio sito, né che si potesse avere un modulo di contatto. Curiosando dentro Netlify ho trovato le due cose nello stesso posto. Per ricevere messaggi non ho dovuto creare un server.",
  },
  laboratorio: {
    titulo: "Cosa ho pubblicato con Netlify",
    projetos: [
      {
        projeto: "portfolio",
        texto:
          "È il mio sito principale, in italiano, portoghese e inglese. La prima versione l’ho scritta con l’aiuto di Antigravity. Con il tempo ho preso più confidenza con GitHub, ho capito che si poteva collegare a Netlify e ho finito per rifare tutto.",
        travei: {
          texto:
            "Ho fatto tanti deploy nello stesso mese. Siccome il mio account è gratuito, le pubblicazioni sono state sospese fino al ciclo successivo. Secondo la documentazione, i nuovi account hanno 300 crediti al mese e ogni pubblicazione ne consuma 15. Al massimo sono 20.",
        },
        descobertas: [
          {
            titulo: "Il modulo è già incluso",
            visual: {
              tipo: "telas",
              telas: [
                {
                  src: "/fichas/netlify-formulario.webp",
                  alt: "Modulo di contatto del mio portfolio, con nome, e-mail, telefono e messaggio.",
                  largura: 600,
                  altura: 396,
                  legenda: "Il modulo del mio portfolio.",
                },
              ],
            },
            texto:
              'Curiosando ho visto che Netlify stesso poteva ricevere i messaggi di chi vuole parlare con me. È un attributo nell’HTML, data-netlify="true". Quando il sito viene pubblicato, Netlify cerca quell’attributo e comincia a conservare i messaggi nel pannello.',
          },
          {
            titulo: "La chiave della chat fuori dal codice",
            visual: {
              tipo: "caminho",
              partes: [
                {
                  titulo: "Browser",
                  texto: "Manda la domanda, senza la chiave",
                },
                {
                  titulo: "Funzione su Netlify",
                  texto: "Prende la chiave dal pannello e chiama l’AI",
                },
                { titulo: "AI", texto: "Risponde alla funzione" },
                { titulo: "Browser", texto: "Riceve solo la risposta" },
              ],
            },
            texto:
              "Nella prima versione c’era l’Espaço da Dannia, una chat con l’AI e la mia mascotte. La chiave stava nel pannello di Netlify, in una variabile d’ambiente. A usarla era una funzione, un codice che gira sul server. Il browser riceveva solo la risposta. Oggi la chat è in pausa.",
          },
          {
            titulo: "Il portfolio in React",
            texto:
              "Ho rifatto il codice con React per rendere più facile la manutenzione e organizzare meglio le cartelle del progetto.",
          },
          {
            titulo: "Con React il modulo è cambiato",
            visual: {
              tipo: "codigo",
              arquivo: "index.html, com’è pubblicato",
              codigo: `<form hidden method="post" name="contatto-portfolio">
  <input type="text" name="nome" />
  <input type="email" name="email" />
  <input type="text" name="telefono" />
  <textarea name="messaggio"></textarea>
</form>`,
            },
            texto:
              "Netlify cerca il modulo nell’HTML già pubblicato, mentre React crea il suo solo dopo, nel browser. Per questo il mio index.html ha una copia nascosta, con lo stesso nome e gli stessi campi.",
          },
        ],
      },
    ],
  },
  palavras: [
    { termo: "Deploy", texto: "Mettere online una versione del sito." },
    {
      termo: "Repository",
      texto:
        "La cartella del tuo progetto su GitHub, il sito che conserva il codice e la cronologia delle modifiche.",
    },
    {
      termo: "Server",
      texto: "Un computer sempre acceso, che risponde alle richieste del sito.",
    },
    {
      termo: "Crediti",
      texto:
        "I punti che l’account riceve ogni mese. Ogni pubblicazione ne consuma 15.",
    },
    {
      termo: "Funzione",
      texto: "Un piccolo codice che gira sul server, e non nel browser.",
    },
    {
      termo: "Variabile d’ambiente",
      texto:
        "Un valore salvato fuori dal codice, nelle impostazioni del servizio che fa girare il sito, come una password o una chiave.",
    },
  ],
  comparacao: {
    titulo: "Netlify o Vercel?",
    introducao: {
      texto: [
        "Ho iniziato con Netlify perché non conoscevo ancora Vercel. Racconto questa storia nella ",
        { texto: "scheda di Vercel", url: "/it/tools/vercel" },
        ". Tra i due, ci sono due cose che cambiano parecchio.",
      ],
    },
    lados: [
      {
        titulo: "Modulo di contatto",
        texto:
          "Su Netlify è già incluso, e i messaggi restano nel pannello. Su Vercel dovrei usare un altro servizio o scrivere io quella parte.",
      },
      {
        titulo: "Pubblicazioni con il piano gratuito",
        texto:
          "Su Netlify, con i nuovi account, sono al massimo 20 al mese, e anche le visite consumano crediti. Su Vercel sono fino a 100 al giorno.",
      },
    ],
  },
  pontosFortes: [
    "Il modulo di contatto funziona senza che tu debba creare un server, e ricevere messaggi non consuma crediti.",
    "Puoi scaricare quello che è pubblicato. A novembre 2026 ho recuperato da lì la prima versione del mio portfolio.",
  ],
  atencao: [
    "Salvare la chiave nel pannello non basta. Se il codice della pagina usa quella chiave, finisce anche quella nel browser e chiunque può vederla. A usare la chiave deve essere la funzione.",
    "Il limite di 300 crediti vale per gli account creati da settembre 2025. Se finiscono, la documentazione dice che tutti i siti dell’account vanno offline fino al ciclo successivo.",
    "Il rilevamento dei moduli va attivato nel pannello. Dopo averlo attivato, pubblica di nuovo.",
  ],
  passos: {
    titulo: "Come pubblicare un sito con un modulo",
    itens: [
      {
        titulo: "Collega il repository",
        texto: [
          "Su Netlify apri ",
          { texto: "Import project", url: "https://app.netlify.com/start" },
          ", collega GitHub, scegli il progetto e clicca sul pulsante di Deploy.",
        ],
        aparece:
          "Il sito online, con un indirizzo che termina con netlify.app.",
        erroComum:
          "Pubblicare a ogni piccola modifica. Prova sul tuo computer e pubblicane diverse insieme, per non consumare i crediti.",
        imagem: {
          src: "/fichas/netlify/importar.webp",
          largura: 450,
          altura: 110,
          alt: "Sezione Import a Git repository di Netlify, con il pulsante GitHub al primo posto.",
        },
        legenda: "In Import a Git repository, clicca su GitHub.",
      },
      {
        titulo: "Contrassegna il modulo",
        texto: [
          'Nell’HTML, aggiungi data-netlify="true" al modulo e un nome a ogni campo. Se è fatto in React, segui la ',
          {
            texto: "parte su JavaScript della documentazione",
            url: "https://docs.netlify.com/manage/forms/setup/",
          },
          ".",
        ],
        erroComum:
          "Dimenticare il name in un campo. Senza, quello che la persona ha scritto lì non viene inviato.",
        codigo: `<form name="contatto" method="POST" data-netlify="true">
  <label>Nome <input type="text" name="nome" /></label>
  <label>E-mail <input type="email" name="email" /></label>
  <label>Messaggio
    <textarea name="messaggio"></textarea>
  </label>
  <button type="submit">Invia</button>
</form>`,
        legenda: "Un modulo semplice da copiare e adattare.",
      },
      {
        titulo: "Attiva il rilevamento",
        texto: "Nel pannello, apri Forms e clicca su Enable form detection.",
        erroComum:
          "Attivarlo e fermarsi lì. Netlify cerca il modulo solo alla pubblicazione successiva.",
        aparece: "La frase Form detection is enabled, con un segno verde.",
        imagem: {
          src: "/fichas/netlify/deteccao.webp",
          largura: 500,
          altura: 150,
          alt: "Schermata Forms di Netlify con la frase Form detection is enabled e un segno verde.",
        },
        legenda: "Nel mio portfolio, già attivo.",
      },
      {
        titulo: "Pubblica e prova",
        texto:
          "Pubblica di nuovo, manda un messaggio dal sito e guarda se compare in Forms.",
        aparece: "Il tuo messaggio nella lista Verified submissions.",
        erroComum:
          "Pensare che sia sparito. Un messaggio di prova può finire in Spam submissions. Scrivi una frase intera e usa un’e-mail vera.",
        imagem: {
          src: "/fichas/netlify/formularios.webp",
          largura: 500,
          altura: 180,
          alt: "Lista Active forms di Netlify, con il modulo contatto-portfolio e la data dell’ultimo messaggio.",
        },
        legenda:
          "Il modulo del mio portfolio. Clicca sul suo nome per vedere i messaggi.",
      },
    ],
  },
  materiais: [
    {
      texto: "Il primo modulo HTML",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Your_first_form",
      nota: "Di MDN, in inglese. Insegna ogni parte del modulo.",
    },
    {
      texto: "I moduli su Netlify",
      url: "https://docs.netlify.com/manage/forms/setup/",
      nota: "Ufficiale, in inglese. Ha una parte per chi usa React.",
    },
  ],
  rodape:
    "Scheda scritta a dicembre 2026. Le regole del piano gratuito sono state verificate il 23/12/2026.",
  aprovada: true,
};
