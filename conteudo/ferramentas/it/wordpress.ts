import type { Ficha } from "../../tipos";

export const wordpress: Ficha = {
  slug: "wordpress",
  nome: "WordPress",
  categoria: "WordPress Hub",
  marca: "W",
  cor: "wordpress",
  status: "Testado",
  site: "https://it.wordpress.org",
  capa: {
    endereco: "br.wordpress.org",
    imagem: {
      src: "/fichas/wordpress-oficial.webp",
      alt: "Home page di WordPress in portoghese, con una pennellata blu.",
      largura: 1200,
      altura: 500,
    },
  },
  descricao:
    "Cosa ho scoperto sperimentando WordPress con Elementor, e perché preferisco ancora scrivere il codice.",
  resumo:
    "Sistema per creare siti e modificare tutto da un pannello. Io l’ho usato per sperimentare.",
  oQueE: {
    frase:
      "WordPress è un programma per creare un sito e cambiare testi e immagini da un pannello, senza toccare il codice.",
    comparacao:
      "Assomiglia a una casa già costruita: tu scegli il colore delle pareti, i mobili e cosa mettere in ogni angolo.",
    usar: [
      "Vuoi un sito e non sai ancora programmare.",
      "Un’altra persona cambierà i testi dopo di te.",
      "Vuoi provare sul computer prima di pagare un hosting.",
    ],
    naoUsar: [
      "Nessuno si occuperà degli aggiornamenti.",
      "Sai già programmare e vuoi una grafica tutta tua.",
    ],
  },
  veredito: {
    texto:
      "L’ho usato più che altro per sperimentare e ho scoperto un sacco di cose belle, soprattutto per chi non sa ancora programmare. Solo che niente sostituisce il codice scritto da te.",
  },
  laboratorio: {
    titulo: "Cosa ho creato con WordPress",
    projetos: [
      {
        projeto: "prototipo-wordpress",
        texto:
          "Ho creato un sito intero per sperimentare, e ho scoperto le cose curiosando in ogni angolo. Più tardi ho rifatto lo stesso sito in Zola.",
        descobertas: [
          {
            titulo: "Elementor",
            visual: {
              tipo: "telas",
              telas: [
                {
                  src: "/fichas/wordpress-elementor.webp",
                  alt: "Editor di Elementor: a sinistra i blocchi da trascinare, a destra la pagina in costruzione.",
                  largura: 1200,
                  altura: 500,
                  srcCelular: "/fichas/wordpress-elementor-celular.webp",
                  legenda: "L’editor, in un sito di prova.",
                },
              ],
            },
            texto:
              "È stato uno dei migliori plugin che ho trovato lì dentro. Aveva un’AI e si poteva anche inserire dell’HTML, quindi ne ho approfittato.",
          },
          {
            titulo: "La modalità Canvas",
            visual: {
              tipo: "telas",
              telas: [
                {
                  src: "/fichas/wordpress-layout-padrao.webp",
                  alt: "Pagina di prova con il layout predefinito, con il nome del sito e il titolo della pagina in alto.",
                  largura: 790,
                  altura: 240,
                  legenda:
                    "Prima: layout predefinito, con il nome del sito in alto.",
                },
                {
                  src: "/fichas/wordpress-layout-canvas.webp",
                  alt: "La stessa pagina in modalità Canvas, senza il nome del sito e senza il titolo.",
                  largura: 790,
                  altura: 240,
                  legenda: "Dopo: Canvas, senza il nome del sito.",
                },
              ],
            },
            texto:
              "Si trova nelle impostazioni della pagina, in Elementor. Toglie l’intestazione e il piè di pagina del tema, e insieme sparisce anche il nome di WordPress che compare lì.",
          },
          {
            titulo: "I plugin",
            visual: {
              tipo: "telas",
              telas: [
                {
                  src: "/fichas/wordpress-plugins.webp",
                  alt: "Schermata di WordPress in portoghese per installare i plugin, con la ricerca e i plugin più popolari.",
                  largura: 1200,
                  altura: 481,
                  srcCelular: "/fichas/wordpress-plugins-celular.webp",
                  legenda:
                    "Nel pannello: Plugin, Aggiungi plugin. Il mio è in portoghese.",
                },
              ],
            },
            texto:
              "Ce ne sono per backup, cookie, calendario, sicurezza. È un’infinità di cose da esplorare e provare.",
          },
          {
            titulo: "Quello per l’accessibilità",
            texto:
              "Mi è piaciuto anche questo. Mette sul sito un pulsante con delle regolazioni per chi lo visita.",
          },
        ],
      },
    ],
  },
  comparacao: {
    titulo: "WordPress o Zola?",
    introducao: {
      texto:
        "Ho fatto lo stesso sito con tutti e due. Zola è un programma che trasforma file di testo in pagine pronte.",
    },
    lados: [
      {
        titulo: "Con WordPress",
        texto:
          "Ha un pannello, con login e pulsante per pubblicare. In cambio, servono un hosting con database e qualcuno che si occupi degli aggiornamenti.",
      },
      {
        titulo: "Con Zola",
        texto:
          "I testi stanno in file separati dalla grafica, e puoi cambiare una frase direttamente su GitHub. GitHub Pages pubblica gratis. Per cambiare la grafica, lì sì che devi conoscere HTML e CSS.",
      },
    ],
  },
  pontosFortes: [
    "Puoi iniziare senza saper programmare. I componenti sono indipendenti, e ci sono modelli già pronti.",
    "Se conosci già un po’ di HTML, puoi inserire il tuo codice nel mezzo.",
  ],
  atencao: [
    [
      "Quello che non mi piace è la vulnerabilità. Delle nuove falle registrate in WordPress nel 2025, il 91% era nei plugin, secondo ",
      {
        texto: "Patchstack",
        url: "https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/",
      },
      ".",
    ],
    "Per questo, scarica plugin solo da fonti conosciute, aggiorna sempre ed elimina quelli che non usi.",
    "Per chi vuole qualcosa di più personalizzato, è limitante. I modelli aiutano all’inizio, ma non fanno tutto quello che fa il tuo codice.",
  ],
  passos: {
    titulo: "Come provarlo sul tuo computer",
    itens: [
      {
        titulo: "Installa Local",
        texto: [
          { texto: "Local", url: "https://localwp.com" },
          " fa girare WordPress sul tuo computer, senza pagare un hosting.",
        ],
        erroComum:
          "Scaricarlo da un altro posto. Usa solo il sito ufficiale, localwp.com.",
      },
      {
        titulo: "Crea un sito",
        texto:
          "Scegli un nome, un utente e una password. Il resto lo installa Local.",
        aparece:
          "Il tuo sito nella lista di Local, con il pulsante WP Admin, che apre il pannello.",
        erroComum:
          "Non annotare l’utente e la password. Servono per aprire il pannello.",
      },
      {
        titulo: "Aggiungi Elementor",
        imagem: {
          src: "/fichas/wordpress-instalar-elementor.webp",
          alt: "Scheda di Elementor nella schermata dei plugin, con il pulsante Ativo, cioè Attivo, nell’angolo.",
          largura: 652,
          altura: 320,
        },
        legenda:
          "Dopo l’attivazione, il pulsante mostra Attivo (qui in portoghese, Ativo).",
        texto:
          "Nel pannello, apri Plugin, clicca su Aggiungi plugin, cerca Elementor, installalo e attivalo. Nel prototipo l’ho usato con il tema Hello Elementor.",
        erroComum:
          "Installarlo e dimenticare di attivarlo. Il plugin funziona solo dopo.",
      },
      {
        titulo: "Componi una pagina",
        texto:
          "Crea una pagina e aprila con Elementor. Cerca un hosting solo quando il risultato ti piace.",
        aparece: "I blocchi da una parte e la tua pagina dall’altra.",
        erroComum:
          "Pensare che il sito sia già su internet. Con Local resta solo sul tuo computer.",
      },
    ],
  },
  palavras: [
    {
      termo: "Pannello",
      texto:
        "La parte interna del sito, dove entri con la password e cambi tutto.",
    },
    {
      termo: "Plugin",
      texto: "Un pezzo che installi per dare al sito una funzione nuova.",
    },
    {
      termo: "Tema",
      texto:
        "Quello che definisce l’aspetto del sito: colori, intestazione e piè di pagina.",
    },
    {
      termo: "Hosting",
      texto: "Il computer, sempre acceso, dove viene conservato il sito.",
    },
  ],
  materiais: [
    {
      texto: "Primi passi con WordPress",
      url: "https://wordpress.org/documentation/article/first-steps-with-wordpress-block-editor/",
      nota: "Ufficiale, in inglese. Dal primo login al primo testo pubblicato.",
    },
    {
      texto: "Corso per principianti",
      url: "https://learn.wordpress.org/course/beginner-wordpress-user/",
      nota: "Di WordPress stesso, in inglese, dura circa 4 ore.",
    },
  ],
  rodape:
    "Scheda scritta a dicembre 2026. I dati sulla sicurezza sono stati verificati il 23/12/2026.",
  aprovada: true,
};
