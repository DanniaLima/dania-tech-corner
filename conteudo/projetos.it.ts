import type { Projeto } from "./tipos";

export const projetos: Record<string, Projeto> = {
  taskboard: {
    nome: "TaskBoard",
    imagem: "/fichas/taskboard.webp",
    alt: "Schermata di TaskBoard con la lista delle attività, i filtri e il pulsante New Task.",
    ferramentas: [
      { nome: "React" },
      { nome: "Spring Boot" },
      { nome: "Supabase", ficha: "supabase" },
      { nome: "Vercel", ficha: "vercel" },
    ],
    links: [
      { texto: "Vai al sito", url: "https://taskboard-web-rho.vercel.app" },
      { texto: "Codice", url: "https://github.com/DanniaLima/taskboard-web" },
    ],
  },
  "tech-corner": {
    nome: "Questo sito",
    imagem: "/fichas/tech-corner.webp",
    alt: "Home di Dannia Tech Corner con il tema scuro.",
    foco: "30% top",
    ferramentas: [
      { nome: "Next.js" },
      { nome: "Tailwind" },
      { nome: "Vercel", ficha: "vercel" },
    ],
    links: [
      { texto: "Vai alla home", url: "/it" },
      {
        texto: "Codice",
        url: "https://github.com/DanniaLima/dania-tech-corner",
      },
    ],
  },
  bio: {
    nome: "La mia bio",
    imagem: "/fichas/bio.webp",
    alt: "Pagina di link di Dannia Lima, con foto e nome.",
    ferramentas: [
      { nome: "HTML" },
      { nome: "CSS" },
      { nome: "JavaScript" },
      { nome: "Vercel", ficha: "vercel" },
    ],
    links: [
      { texto: "Vai alla pagina", url: "https://dannia-bio.vercel.app/" },
    ],
  },
  portfolio: {
    nome: "Il mio portfolio",
    imagem: "/fichas/portfolio.webp",
    alt: "Home del portfolio di Dannia, con il nome, i pulsanti e la sua foto.",
    foco: "52% top",
    ferramentas: [
      { nome: "React" },
      { nome: "Vite" },
      { nome: "Netlify", ficha: "netlify" },
    ],
    links: [{ texto: "Vai al sito", url: "https://dannialima.netlify.app/" }],
  },
  "prototipo-wordpress": {
    nome: "Un prototipo di sito",
    ferramentas: [
      { nome: "WordPress", ficha: "wordpress" },
      { nome: "Elementor" },
      { nome: "Hello Elementor" },
      { nome: "Zola" },
    ],
    links: [],
  },
  "projeto-privado": {
    nome: "Un progetto ancora privato",
    ferramentas: [
      { nome: "Java" },
      { nome: "Spring Boot" },
      { nome: "Supabase", ficha: "supabase" },
    ],
    links: [],
  },
};
