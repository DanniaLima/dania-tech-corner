import type { TextoDaFerramenta } from "./pt";

// A chave é o nome da ferramenta em pt.ts. Sem tradução aqui, o cartão
// aparece em português. Cuidado com "busca": só o que a ferramenta faz.
export const catalogoEn: Record<string, TextoDaFerramenta> = {
  Vercel: {
    type: "Platform",
    description: "Publishes sites and web apps straight from GitHub.",
    busca:
      "deploy publish publishing host hosting put online go live site website html github nextjs react frontend domain free",
  },
  Supabase: {
    type: "Backend",
    description: "A cloud database, with a dashboard and login ready to use.",
    busca:
      "database data base sql postgresql postgres table login sign in authentication auth backend api free platform",
  },
  WordPress: {
    type: "Websites",
    description: "Build a site and edit text and images from a dashboard.",
    busca:
      "blog create build make site website plugin plugins theme themes elementor cms no code nocode without code shop store page platform",
  },
  Netlify: {
    type: "Platform",
    description: "Puts your site online and keeps the messages from its form.",
    busca:
      "deploy publish publishing host hosting put online go live site website html github form forms contact react frontend domain free",
  },
  "IntelliJ IDEA": {
    type: "IDE",
    description: "A full code editor, made for Java and Kotlin.",
    busca:
      "java kotlin backend program programming code coding editor write code development",
  },
  "Spring Boot": {
    type: "Framework",
    description: "Build a Java backend with less configuration.",
    busca:
      "java backend api server program programming code coding app apps application applications",
  },
  "VS Code": {
    type: "Editor",
    description: "A free, lightweight code editor for almost any language.",
    busca:
      "visual studio code vscode editor write code coding program programming html css javascript extensions terminal frontend development beginner beginners free",
  },
  GitHub: {
    type: "Code",
    description: "Keeps your code online, with the history of every change.",
    busca:
      "git repository repo store save code version versions history commit push collaborate project projects open source programming free platform",
  },
  "Bolt.new": {
    type: "AI builder",
    description: "You describe what you want, and AI builds it in the browser.",
    busca:
      "artificial intelligence ai no code nocode without code create build make site website create app apps application applications prompt generate code",
  },
  Lovable: {
    type: "AI builder",
    description: "You chat with AI, and it creates the site or the app.",
    busca:
      "artificial intelligence ai no code nocode without code create build make site website create app apps application applications prompt generate code",
  },
  Midjourney: {
    type: "Images",
    description: "Creates images from what you write.",
    busca:
      "image images picture generate images drawing illustration art photo create images prompt artificial intelligence ai",
  },
  Canva: {
    type: "Design",
    description: "Make posts, presentations and posters from templates.",
    busca:
      "image images logo post social media instagram presentation slides poster flyer art template templates create images platform",
  },
  Figma: {
    type: "Design",
    description: "Design the screens of a site or app before writing the code.",
    busca:
      "design interface ui ux screen screens site website app layout wireframe prototype prototypes mockup draw drawing components platform",
  },
  "Flexbox Froggy": {
    type: "Learning",
    description:
      "A game where you move frogs onto lily pads to learn CSS Flexbox.",
    site: "https://flexboxfroggy.com/",
    busca:
      "css layout align game games learn lesson exercise frontend beginner beginners study free",
  },
  Runway: {
    type: "Video",
    description: "Creates and edits videos with artificial intelligence.",
    busca:
      "video videos edit video editing generate video artificial intelligence ai film movie animation create video prompt",
  },
};
