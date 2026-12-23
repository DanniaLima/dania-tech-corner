import type { Ficha } from "../../tipos";

export const supabase: Ficha = {
  slug: "supabase",
  nome: "Supabase",
  categoria: "Web & Infrastructure",
  marca: "S",
  cor: "supabase",
  status: "Em uso",
  site: "https://supabase.com",
  capa: {
    endereco: "supabase.com",
    imagem: {
      src: "/fichas/supabase-oficial.webp",
      alt: "Home page di Supabase, scura, con il titolo in bianco e verde.",
      largura: 1200,
      altura: 500,
    },
  },
  descricao:
    "Come ho trovato Supabase quando mi serviva un posto per i miei dati, e cosa controllare su sicurezza e piano gratuito.",
  resumo:
    "Database PostgreSQL nel cloud, con pannello e altri pezzi già pronti. È lì che mi alleno con il backend.",
  oQueE: {
    frase:
      "Supabase conserva su internet i dati del tuo sito, come account, ordini e attività.",
    comparacao:
      "Assomiglia a un foglio di calcolo online: ogni riga è un record e ogni colonna è un’informazione. La differenza è che a leggere e scrivere è il tuo sito.",
    usar: [
      "Il tuo sito deve ricordare qualcosa tra una visita e l’altra.",
      "Vuoi un database su internet senza gestire un server.",
      "Stai imparando e vuoi fare pratica con un database vero.",
    ],
    naoUsar: [
      "La pagina mostra solo testi e immagini.",
      "I dati possono restare solo nel browser della persona.",
      "Il sito non può fermarsi e puoi usare solo il piano gratuito.",
    ],
  },
  veredito: {
    texto:
      "L’ho trovato per caso, facendo ricerche. Volevo creare qualcosa con frontend e backend e mi serviva un posto dove mettere i miei dati. Uso la parte gratuita, perché i miei progetti sono ancora piccoli e prendono forma piano piano.",
  },
  laboratorio: {
    titulo: "Dove lo uso",
    projetos: [
      {
        projeto: "taskboard",
        texto:
          "È una bacheca di attività, un progetto dei miei inizi. Prima usava MySQL. Il 22 settembre 2026 sono passata al PostgreSQL di Supabase.",
        descobertas: [
          {
            titulo: "Cambiare database ha toccato poche cose",
            texto:
              "A scrivere le query al database è Spring Data JPA, una parte di Spring. Per questo, nel passaggio, ho cambiato solo la configurazione. Il codice delle attività è rimasto uguale.",
          },
          {
            titulo: "La password sta fuori dal codice",
            texto:
              "L’indirizzo e la password del database stanno in variabili d’ambiente, sul server. Chi apre il codice su GitHub non li vede.",
          },
        ],
      },
      {
        projeto: "projeto-privado",
        texto:
          "È un mio progetto che è ancora privato e che continuo a provare. Faccio il frontend su VS Code e il backend su IntelliJ, con Java e Spring Boot. È il mio posto per allenarmi con il backend. Sto ancora imparando tanto, perché in questo settore ogni giorno spunta qualcosa di nuovo.",
      },
    ],
  },
  palavras: [
    {
      termo: "Backend",
      texto: "La parte del sito che la persona non vede e che gestisce i dati.",
    },
    {
      termo: "API",
      texto:
        "Il programma che riceve le richieste dell’interfaccia e restituisce la risposta.",
    },
    {
      termo: "Data API",
      texto:
        "La strada che permette al browser di leggere e scrivere nelle tabelle, senza passare da una tua API.",
    },
    {
      termo: "PostgreSQL",
      texto: "Il programma di database usato da Supabase.",
    },
    {
      termo: "Variabile d’ambiente",
      texto:
        "Un valore salvato fuori dal codice, nelle impostazioni del servizio che fa girare il sito, come una password o una chiave.",
    },
    {
      termo: "RLS",
      texto:
        "La regola del database che dice chi può vedere o modificare ogni riga.",
    },
  ],
  comparacao: {
    titulo: "Java protegge il database?",
    introducao: {
      texto:
        "Secondo me, usare Java è un modo sicuro di proteggere il database. Solo che non è il linguaggio da solo a proteggere. È avere un’API, un programma sul server che sta tra l’interfaccia e il database. Funziona così:",
    },
    lados: [
      {
        titulo: "La password non arriva al browser",
        texto:
          "L’interfaccia chiede all’API, e solo l’API parla con il database. La password resta sul server.",
      },
      {
        titulo: "Quello che la persona scrive non diventa un comando",
        texto: [
          "Spring Data JPA invia il testo separato dalla query. Sono le ",
          {
            texto: "query parametrizzate",
            url: "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html",
          },
          ". Se unisci il testo alla query a mano, perdi questa protezione.",
        ],
      },
      {
        titulo: "L’API controlla prima di salvare",
        texto:
          "In TaskBoard, un’attività senza titolo o con un testo troppo lungo viene rifiutata.",
      },
      {
        titulo: "Ogni persona vede solo quello che può vedere",
        texto:
          "Questo non arriva già pronto. Bisogna creare il login e i permessi nell’API.",
      },
    ],
  },
  pontosFortes: [
    "È PostgreSQL vero. La mia API in Java si collega come a qualsiasi altro.",
    "Puoi iniziare senza pagare.",
  ],
  atencao: [
    "Il piano gratuito permette due progetti attivi, con 500 MB di database ciascuno. Dopo circa una settimana di scarso utilizzo, il progetto viene messo in pausa. I dati restano lì, ma devi riattivarlo.",
    [
      "Supabase può anche aprire le tabelle direttamente al browser. In quel caso, a proteggere è l’RLS. ",
      {
        texto: "Le tabelle create fuori dal pannello possono non averlo",
        url: "https://supabase.com/docs/guides/api/securing-your-api",
      },
      ". Attiva l’RLS oppure, se solo la tua API usa il database, disattiva la Data API.",
    ],
  ],
  passos: {
    titulo: "Primi passi",
    itens: [
      {
        titulo: "Crea il progetto",
        texto: [
          "Entra nel ",
          {
            texto: "pannello di Supabase",
            url: "https://supabase.com/dashboard",
          },
          " e clicca su New project. Dai un nome al progetto e crea la password del database.",
        ],
        aparece: "La pagina del progetto, con il suo nome in alto.",
        erroComum:
          "Non salvare la password. Il pannello non la mostra più, puoi solo crearne un’altra.",
        imagem: {
          src: "/fichas/supabase/novo-projeto.webp",
          srcCelular: "/fichas/supabase/novo-projeto-celular.webp",
          largura: 782,
          altura: 220,
          alt: "Schermata Projects di Supabase, con il pulsante verde New project evidenziato.",
        },
        legenda:
          "Il pulsante New project si trova in alto nella lista dei progetti.",
      },
      {
        titulo: "Copia l’indirizzo del database",
        texto:
          "In alto nella pagina, clicca su Connect e poi su Direct. Seleziona Session pooler. In Type, scegli il tuo linguaggio. Per Java è JDBC.",
        aparece:
          "Un indirizzo lungo, che nel caso di Java inizia con jdbc:postgresql://.",
        erroComum:
          "Lasciare selezionato Direct connection. Con il piano gratuito usa IPv6, un tipo di rete che non tutte le connessioni hanno, e il collegamento può non aprirsi.",
        imagem: {
          src: "/fichas/supabase/conexao.webp",
          srcCelular: "/fichas/supabase/conexao-celular.webp",
          largura: 604,
          altura: 339,
          alt: "Finestra Connect di Supabase, con Session pooler selezionato e JDBC scelto in Type.",
        },
        legenda:
          "Session pooler selezionato e JDBC scelto, per usarlo con Java.",
      },
      {
        titulo: "Tieni la password fuori dal codice",
        texto:
          "Metti l’indirizzo, l’utente e la password in variabili d’ambiente. Nel codice restano solo i loro nomi.",
        aparece: "Su GitHub, i nomi delle variabili e mai la password.",
        erroComum:
          "Scrivere la password nel file e cancellarla dopo. La cronologia di Git conserva la versione vecchia. Se è successo, cambia la password.",
        codigo:
          "spring.datasource.url=${DB_URL}\nspring.datasource.username=${DB_USERNAME}\nspring.datasource.password=${DB_PASSWORD}",
        legenda: "Nel mio TaskBoard, con Spring Boot, è così.",
      },
      {
        titulo: "Avvia e controlla",
        texto:
          "Salva qualcosa dalla tua applicazione. Nel menu di Supabase, apri Table Editor e clicca sul nome della tabella.",
        aparece: "Quello che hai salvato, in una riga nuova.",
        erroComum:
          "Pensare che la tabella sia sparita. Controlla lo schema, cioè la cartella in cui si trova. Il più comune è public.",
        imagem: {
          src: "/fichas/supabase/tabela.webp",
          largura: 517,
          altura: 316,
          alt: "Tabella delle attività nel Table Editor, con le colonne description, due_date e priority.",
        },
        legenda:
          "Attività di prova del mio TaskBoard. La prima è il mio test di connessione al database.",
      },
    ],
  },
  materiais: [
    {
      texto: "Presentazione in italiano",
      url: "https://github.com/supabase/supabase/blob/master/i18n/README.it.md",
      nota: "Breve e ufficiale.",
    },
    {
      texto: "Guida per Spring Boot",
      url: "https://supabase.com/docs/guides/getting-started/quickstarts/spring-boot",
      nota: "Ufficiale, in inglese. Per chi fa il backend in Java, come me.",
    },
    {
      texto: "Guida per React",
      url: "https://supabase.com/docs/guides/getting-started/quickstarts/reactjs",
      nota: "Ufficiale, in inglese. Per collegare l’interfaccia direttamente a Supabase.",
    },
    {
      texto: "Corso di freeCodeCamp",
      url: "https://www.freecodecamp.org/news/supabase-for-beginners/",
      nota: "Video gratuito di circa 5 ore, in inglese, con React.",
    },
  ],
  rodape:
    "Scheda scritta a dicembre 2026. Le regole del piano gratuito sono state verificate il 23/12/2026.",
  aprovada: true,
};
