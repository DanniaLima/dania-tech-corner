import type { Textos } from "./pt";

export const en: Textos = {
  google: {
    title: "Dannia Tech Corner — Explore. Learn. Build.",
    description:
      "Tech tools explained for people who are just starting out: what I tried, where I got stuck and what I learned. By Dannia Lima.",
  },
  status: {
    "Em uso": "In use",
    Testado: "Tried",
    "Em pesquisa": "Exploring",
  },
  siteOficial: "Official site",
  novaAba: "opens in a new tab",

  cabecalho: {
    marca: "Dannia Tech Corner — home",
    home: "Home",
    categories: "Categories",
    discoveries: "Discoveries",
    about: "About",
    portfolio: "Portfolio",
    explorar: "Explore the tools",
    abrirMenu: "Open menu",
    fecharMenu: "Close menu",
    navegacao: "Main navigation",
    pular: "Skip to content",
    idioma: "Language",
    tema: "Theme",
    light: "Light",
    dark: "Dark",
    system: "System",
  },

  rodape: {
    categorias: "Categories",
    descobertas: "Discoveries",
    sobre: "About the project",
    portfolio: "Portfolio",
    privacidade: "Privacy",
    feitoPor: ["Built by", "with curiosity"],
    topo: "Back to top",
    marcas:
      "A personal, independent site. Tool names and logos belong to their owners.",
  },

  aviso: {
    titulo: "Cookies and privacy",
    texto:
      "This site doesn’t use cookies. It only counts visits, without building a profile of you, and remembers the theme you chose.",
    politica: "Read the policy",
    entendi: "Got it",
  },

  abertura: {
    rotulo: "A LAB FOR DIGITAL DISCOVERIES",
    titulo: ["Explore the future.", "Build what", "comes next."],
    descricao:
      "Tools explained for people who are just starting out: what I tried, where I got stuck and what I learned.",
    campo: "Search tools, ideas, technologies...",
    campoNome: "Search the tool catalog",
    buscar: "Search",
    nota: "An independent selection, made with curiosity.",
    ilustracao: "Abstract illustration of a digital lab",
    descubra: "EXPLORE",
  },

  categorias: {
    rotulo: "EXPLORATION MAP",
    titulo: "A universe of possibilities.",
    texto: "Find your next starting point.",
    verTodas: "See all the tools",
    ferramentas: (total) => (total === 1 ? "tool" : "tools"),
    detalhes: {
      "Developer Lab": "Languages, frameworks and tools for people who build.",
      "AI Universe": "Artificial intelligence for creating and working better.",
      "Creative Studio": "Design, video and new forms of digital expression.",
      "Web & Infrastructure": "The infrastructure that keeps the web running.",
      "WordPress Hub": "Creating and publishing sites with WordPress.",
      "Learn & Play": "Learning technology can be fun too.",
    },
  },

  catalogo: {
    rotulo: "CURIOSITY IN ACTION",
    titulo: "Recent discoveries.",
    texto: "Tools and technologies on my radar.",
    tituloBusca: "Search results.",
    encontradas: (total, busca, categoria) =>
      `${total} ${total === 1 ? "tool" : "tools"} found for “${busca}”${categoria ? ` in ${categoria}` : ""}`,
    total: "TOOLS IN THE CATALOG",
    verFicha: "Read my notes",
    fichaEmPortugues: "Notes in Portuguese",
    filtrar: "Filter tools by category",
    categoria: "Category",
    todas: "All",
    limpar: (busca) => `Clear the search for ${busca}`,
    nadaNaCategoria: (categoria, total) =>
      `Nothing in ${categoria}, but there ${total === 1 ? "is 1 result" : `are ${total} results`} in other categories.`,
    buscarEmTodas: "Search all categories",
    nada: (busca) =>
      `I don’t have any tools for “${busca}” yet. Try one of these searches:`,
    sugestoes: ["deploy", "database", "image", "no code"],
    verTodas: (total) => `See all ${total}`,
    curadoria: "Always being updated",
    classificacoes: "The labels show how far along my exploration is.",
    ligacao:
      "a an the and or of to in on at by for from with my your i you is are how what want need looking something tool tools",
  },

  sobre: {
    rotulo: "THE IDEA BEHIND THE LAB",
    titulo: "Technology isn’t only what exists.",
    destaque: "It’s what you can create with it.",
    paragrafos: [
      "I’m Dannia Lima, a Brazilian in Italy and a junior web developer, always learning. When I decided to get into this field, I felt I was missing a solid foundation. I had to look for each thing in a different place, and it was hard. That’s why I’m building my own guide here, little by little, and sharing what I learn along the way.",
      "Everyone talks about AI, but we also need to understand the structure behind what we see online. It’s like a house: you can’t put up the walls and expect it to be safe without checking the ground and the foundations first.",
    ],
    portfolio: "See my portfolio",
  },

  ficha: {
    naMinhaExperiencia: "in my experience",
    todas: "All the tools",
    emResumo: "IN SHORT",
    oQueE: "What it is, in one sentence",
    usar: "Use it when",
    naoUsar: "Better not to use it when",
    veredito: "My verdict",
    laboratorio: "IN THE LAB",
    travei: "Where I got stuck",
    aprendi: "What I learned",
    descobri: "What I discovered",
    vocabulario: "VOCABULARY",
    palavras: "Words you’ll come across",
    euUso: "I use it",
    passoAPasso: "STEP BY STEP",
    aparece: "What you should see:",
    erroComum: "Common mistake:",
    codigo: "Code",
    ladoALado: "SIDE BY SIDE",
    pontosFortes: "Strengths",
    atencao: "Watch out",
    irAlem: "GO FURTHER",
    continuar: "Keep learning",
  },

  privacidade: {
    google: {
      title: "Privacy policy | Dannia Tech Corner",
      description:
        "What data Dannia Tech Corner processes and why: cookie-free visit counts, the theme saved in your browser and hosting.",
    },
    rotulo: "YOUR DATA",
    titulo: "Privacy policy",
    atualizada: "Updated on December 23, 2026",
  },

  naoEncontrada: {
    google: {
      title: "Page not found | Dannia Tech Corner",
      description: "This address doesn’t exist on Dannia Tech Corner.",
    },
    rotulo: "ERROR 404",
    titulo: "This page doesn’t exist.",
    texto:
      "The address may have changed, or it may have a typo. Search for the tool you wanted or go back to the home page.",
    campo: "Search for a tool...",
    voltar: "Back to home",
  },
};
