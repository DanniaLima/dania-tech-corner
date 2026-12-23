import type { Idioma } from "@/lib/idiomas";
import { projetos as projetosEn } from "./projetos.en";
import { projetos as projetosIt } from "./projetos.it";
import type { Projeto } from "./tipos";

const projetosPt: Record<string, Projeto> = {
  taskboard: {
    nome: "TaskBoard",
    imagem: "/fichas/taskboard.webp",
    alt: "Tela do TaskBoard com a lista de tarefas, os filtros e o botão New Task.",
    ferramentas: [
      { nome: "React" },
      { nome: "Spring Boot" },
      { nome: "Supabase", ficha: "supabase" },
      { nome: "Vercel", ficha: "vercel" },
    ],
    links: [
      { texto: "Ver o site", url: "https://taskboard-web-rho.vercel.app" },
      { texto: "Código", url: "https://github.com/DanniaLima/taskboard-web" },
    ],
  },
  "tech-corner": {
    nome: "Este site",
    imagem: "/fichas/tech-corner.webp",
    alt: "Início do Dannia Tech Corner no tema escuro.",
    foco: "30% top",
    ferramentas: [
      { nome: "Next.js" },
      { nome: "Tailwind" },
      { nome: "Vercel", ficha: "vercel" },
    ],
    links: [
      { texto: "Ver o início", url: "/" },
      {
        texto: "Código",
        url: "https://github.com/DanniaLima/dania-tech-corner",
      },
    ],
  },
  bio: {
    nome: "Minha bio",
    imagem: "/fichas/bio.webp",
    alt: "Página de links da Dannia Lima, com foto e nome.",
    ferramentas: [
      { nome: "HTML" },
      { nome: "CSS" },
      { nome: "JavaScript" },
      { nome: "Vercel", ficha: "vercel" },
    ],
    links: [{ texto: "Ver a página", url: "https://dannia-bio.vercel.app/" }],
  },
  portfolio: {
    nome: "Meu portfólio",
    imagem: "/fichas/portfolio.webp",
    alt: "Início do portfólio da Dannia, com o nome, os botões e a foto dela.",
    foco: "52% top",
    ferramentas: [
      { nome: "React" },
      { nome: "Vite" },
      { nome: "Netlify", ficha: "netlify" },
    ],
    links: [{ texto: "Ver o site", url: "https://dannialima.netlify.app/" }],
  },
  "prototipo-wordpress": {
    nome: "Um protótipo de site",
    ferramentas: [
      { nome: "WordPress", ficha: "wordpress" },
      { nome: "Elementor" },
      { nome: "Hello Elementor" },
      { nome: "Zola" },
    ],
    links: [],
  },
  "projeto-privado": {
    nome: "Um projeto ainda privado",
    ferramentas: [
      { nome: "Java" },
      { nome: "Spring Boot" },
      { nome: "Supabase", ficha: "supabase" },
    ],
    links: [],
  },
};

// Projeto ainda sem tradução aparece em português
export const projetos: Record<Idioma, Record<string, Projeto>> = {
  pt: projetosPt,
  it: { ...projetosPt, ...projetosIt },
  en: { ...projetosPt, ...projetosEn },
};
