import type { TextoDaFerramenta } from "./pt";

// A chave é o nome da ferramenta em pt.ts. Sem tradução aqui, o cartão
// aparece em português. Cuidado com "busca": só o que a ferramenta faz.
export const catalogoIt: Record<string, TextoDaFerramenta> = {
  Vercel: {
    type: "Piattaforma",
    description: "Pubblica siti e applicazioni web direttamente da GitHub.",
    busca:
      "deploy pubblicare pubblicazione publish ospitare hosting mettere online sito siti html github nextjs react frontend dominio gratis gratuito",
  },
  Supabase: {
    type: "Backend",
    description: "Un database nel cloud, con pannello e login già pronti.",
    busca:
      "banca dati base di dati database sql postgresql postgres tabella tabelle login autenticazione auth backend api gratis gratuito piattaforma",
  },
  WordPress: {
    type: "Siti web",
    description:
      "Per creare un sito e modificare testi e immagini da un pannello.",
    busca:
      "blog creare sito siti plugin tema temi elementor cms senza codice no code negozio pagina piattaforma",
  },
  Netlify: {
    type: "Piattaforma",
    description: "Mette online il sito e conserva i messaggi del modulo.",
    busca:
      "deploy pubblicare pubblicazione publish ospitare hosting mettere online sito siti html github modulo form contatto contatti react frontend dominio gratis gratuito",
  },
  "IntelliJ IDEA": {
    type: "IDE",
    description: "Editor di codice completo, pensato per Java e Kotlin.",
    busca:
      "java kotlin backend programmare programmazione codice code editor scrivere codice sviluppo",
  },
  "Spring Boot": {
    type: "Framework",
    description: "Per creare il backend in Java con meno configurazione.",
    busca:
      "java backend api server programmare programmazione codice code applicazione applicazioni",
  },
  "VS Code": {
    type: "Editor",
    description:
      "Editor di codice gratuito e leggero, per quasi tutti i linguaggi.",
    busca:
      "visual studio code vscode editor scrivere codice programmare programmazione html css javascript estensioni terminale frontend sviluppo principiante principianti gratis gratuito",
  },
  GitHub: {
    type: "Codice",
    description:
      "Conserva il codice online, con la cronologia delle modifiche.",
    busca:
      "git repository salvare codice versione versioni cronologia commit push collaborare progetto progetti open source programmazione gratis gratuito piattaforma",
  },
  "Bolt.new": {
    type: "AI builder",
    description: "Descrivi quello che vuoi e l’AI crea l’app nel browser.",
    busca:
      "intelligenza artificiale senza codice no code creare sito siti creare app applicazione applicazioni prompt generare codice",
  },
  Lovable: {
    type: "AI builder",
    description: "Parli con l’AI, che crea il sito o l’applicazione.",
    busca:
      "intelligenza artificiale senza codice no code creare sito siti creare app applicazione applicazioni prompt generare codice",
  },
  Midjourney: {
    type: "Immagini",
    description: "Crea immagini a partire da quello che scrivi.",
    busca:
      "immagine immagini image generare immagini disegno illustrazione arte foto creare immagini prompt intelligenza artificiale",
  },
  Canva: {
    type: "Design",
    description: "Per fare post, presentazioni e locandine con modelli pronti.",
    busca:
      "immagine immagini image logo post social instagram presentazione slide locandina volantino grafica modello template creare immagini piattaforma",
  },
  Figma: {
    type: "Design",
    description:
      "Per disegnare le schermate di un sito o di un’app prima del codice.",
    busca:
      "design interfaccia ui ux schermata schermate sito siti app applicazione layout wireframe prototipo prototipi disegnare disegno componenti grafica piattaforma",
  },
  "Flexbox Froggy": {
    type: "Per imparare",
    description:
      "Un gioco in cui porti le rane sulle foglie per imparare CSS Flexbox.",
    site: "https://flexboxfroggy.com/#it",
    busca:
      "css layout allineare gioco giochi game imparare lezione esercizio frontend principiante principianti studiare gratis gratuito",
  },
  Runway: {
    type: "Video",
    description: "Crea e modifica video con l’intelligenza artificiale.",
    busca:
      "video modificare montare montaggio video generare video intelligenza artificiale film animazione creare video prompt",
  },
};
