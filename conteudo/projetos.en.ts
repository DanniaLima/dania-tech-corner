import type { Projeto } from "./tipos";

export const projetos: Record<string, Projeto> = {
  taskboard: {
    nome: "TaskBoard",
    imagem: "/fichas/taskboard.webp",
    alt: "TaskBoard screen with the task list, the filters and the New Task button.",
    ferramentas: [
      { nome: "React" },
      { nome: "Spring Boot" },
      { nome: "Supabase", ficha: "supabase" },
      { nome: "Vercel", ficha: "vercel" },
    ],
    links: [
      { texto: "Visit the site", url: "https://taskboard-web-rho.vercel.app" },
      { texto: "Code", url: "https://github.com/DanniaLima/taskboard-web" },
    ],
  },
  "tech-corner": {
    nome: "This site",
    imagem: "/fichas/tech-corner.webp",
    alt: "Dannia Tech Corner home page in the dark theme.",
    foco: "30% top",
    ferramentas: [
      { nome: "Next.js" },
      { nome: "Tailwind" },
      { nome: "Vercel", ficha: "vercel" },
    ],
    links: [
      { texto: "Go to the home page", url: "/en" },
      {
        texto: "Code",
        url: "https://github.com/DanniaLima/dania-tech-corner",
      },
    ],
  },
  bio: {
    nome: "My bio",
    imagem: "/fichas/bio.webp",
    alt: "Dannia Lima’s links page, with her photo and name.",
    ferramentas: [
      { nome: "HTML" },
      { nome: "CSS" },
      { nome: "JavaScript" },
      { nome: "Vercel", ficha: "vercel" },
    ],
    links: [{ texto: "Visit the page", url: "https://dannia-bio.vercel.app/" }],
  },
  portfolio: {
    nome: "My portfolio",
    imagem: "/fichas/portfolio.webp",
    alt: "Dannia’s portfolio home page, with her name, the buttons and her photo.",
    foco: "52% top",
    ferramentas: [
      { nome: "React" },
      { nome: "Vite" },
      { nome: "Netlify", ficha: "netlify" },
    ],
    links: [
      { texto: "Visit the site", url: "https://dannialima.netlify.app/" },
    ],
  },
  "prototipo-wordpress": {
    nome: "A site prototype",
    ferramentas: [
      { nome: "WordPress", ficha: "wordpress" },
      { nome: "Elementor" },
      { nome: "Hello Elementor" },
      { nome: "Zola" },
    ],
    links: [],
  },
  "projeto-privado": {
    nome: "A project that’s still private",
    ferramentas: [
      { nome: "Java" },
      { nome: "Spring Boot" },
      { nome: "Supabase", ficha: "supabase" },
    ],
    links: [],
  },
};
