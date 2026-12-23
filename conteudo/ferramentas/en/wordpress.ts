import type { Ficha } from "../../tipos";

export const wordpress: Ficha = {
  slug: "wordpress",
  nome: "WordPress",
  categoria: "WordPress Hub",
  marca: "W",
  cor: "wordpress",
  status: "Testado",
  site: "https://wordpress.org",
  capa: {
    endereco: "br.wordpress.org",
    imagem: {
      src: "/fichas/wordpress-oficial.webp",
      alt: "WordPress home page in Portuguese, with a blue brushstroke.",
      largura: 1200,
      altura: 500,
    },
  },
  descricao:
    "What I discovered experimenting with WordPress and Elementor, and why I still prefer writing the code.",
  resumo:
    "A system for creating sites and editing everything from a dashboard. I used it to experiment.",
  oQueE: {
    frase:
      "WordPress is a program for building a site and changing text and images from a dashboard, without touching the code.",
    comparacao:
      "It’s like a house that’s already built: you choose the paint, the furniture and what goes in each corner.",
    usar: [
      "You want a site and don’t know how to code yet.",
      "Someone else will change the text later.",
      "You want to test on your computer before paying for hosting.",
    ],
    naoUsar: [
      "Nobody is going to take care of the updates.",
      "You already code and want a look that’s all your own.",
    ],
  },
  veredito: {
    texto:
      "I used it mostly as an experiment and discovered a lot of cool things, especially for people who don’t know how to code yet. But nothing replaces code written by you.",
  },
  laboratorio: {
    titulo: "What I built with it",
    projetos: [
      {
        projeto: "prototipo-wordpress",
        texto:
          "I built a whole site to experiment, and discovered things by poking around every corner. Later I rebuilt the same site in Zola.",
        descobertas: [
          {
            titulo: "Elementor",
            visual: {
              tipo: "telas",
              telas: [
                {
                  src: "/fichas/wordpress-elementor.webp",
                  alt: "Elementor editor: on the left, the blocks to drag; on the right, the page being built.",
                  largura: 1200,
                  altura: 500,
                  srcCelular: "/fichas/wordpress-elementor-celular.webp",
                  legenda: "The editor, on a test site.",
                },
              ],
            },
            texto:
              "It was one of the best plugins I found in there. It had an AI and you could also add HTML, so I made the most of it.",
          },
          {
            titulo: "Canvas mode",
            visual: {
              tipo: "telas",
              telas: [
                {
                  src: "/fichas/wordpress-layout-padrao.webp",
                  alt: "Test page in the default layout, with the site name and the page title at the top.",
                  largura: 790,
                  altura: 240,
                  legenda:
                    "Before: the default layout, with the site name at the top.",
                },
                {
                  src: "/fichas/wordpress-layout-canvas.webp",
                  alt: "The same page in Canvas mode, without the site name and without the title.",
                  largura: 790,
                  altura: 240,
                  legenda: "After: Elementor Canvas, without the site name.",
                },
              ],
            },
            texto:
              "It’s in the page settings, in Elementor. It removes the theme’s header and footer, and the WordPress name that shows up there goes away too.",
          },
          {
            titulo: "The plugins",
            visual: {
              tipo: "telas",
              telas: [
                {
                  src: "/fichas/wordpress-plugins.webp",
                  alt: "WordPress screen in Portuguese for installing plugins, with the search and the most popular plugins.",
                  largura: 1200,
                  altura: 481,
                  srcCelular: "/fichas/wordpress-plugins-celular.webp",
                  legenda:
                    "In the dashboard: Plugins, Add Plugin. Mine is in Portuguese.",
                },
              ],
            },
            texto:
              "There are plugins for backup, cookies, calendar, security. There’s an endless number to explore and try.",
          },
          {
            titulo: "The accessibility one",
            texto:
              "I liked this one too. It adds a button to the site with accessibility settings for visitors.",
          },
        ],
      },
    ],
  },
  comparacao: {
    titulo: "WordPress or Zola?",
    introducao: {
      texto:
        "I made the same site in both. Zola is a program that turns text files into finished pages.",
    },
    lados: [
      {
        titulo: "In WordPress",
        texto:
          "It has a dashboard, with a login and a publish button. In exchange, it needs hosting with a database and someone to take care of the updates.",
      },
      {
        titulo: "In Zola",
        texto:
          "The text lives in files separate from the design, and you can change a sentence directly on GitHub. GitHub Pages publishes it for free. To change the design, though, you do need to know HTML and CSS.",
      },
    ],
  },
  pontosFortes: [
    "You can start without knowing how to code. The components are independent, and there are ready-made templates.",
    "If you already know a bit of HTML, you can add your own code in the middle.",
  ],
  atencao: [
    [
      "What I don’t like is how vulnerable it is. Of the new flaws recorded in WordPress in 2025, 91% were in plugins, according to ",
      {
        texto: "Patchstack",
        url: "https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/",
      },
      ".",
    ],
    "So only download plugins from places you know, always update them and delete the ones you don’t use.",
    "For people who want something more personalized, it’s limiting. The templates help at the beginning, but they don’t do everything your own code does.",
  ],
  passos: {
    titulo: "How to test it on your computer",
    itens: [
      {
        titulo: "Install Local",
        texto: [
          { texto: "Local", url: "https://localwp.com" },
          " runs WordPress on your computer, without paying for hosting.",
        ],
        erroComum:
          "Downloading it from somewhere else. Use only the official site, localwp.com.",
      },
      {
        titulo: "Create a site",
        texto:
          "Choose a name, a username and a password. Local installs the rest.",
        aparece:
          "Your site in Local’s list, with the WP Admin button, which opens the dashboard.",
        erroComum:
          "Not writing down the username and password. You need them to open the dashboard.",
      },
      {
        titulo: "Add Elementor",
        imagem: {
          src: "/fichas/wordpress-instalar-elementor.webp",
          alt: "Elementor card on the plugins screen, with the Ativo button, meaning Active, in the corner.",
          largura: 652,
          altura: 320,
        },
        legenda:
          "After activation, the button on the card shows Active (here in Portuguese, Ativo).",
        texto:
          "In the dashboard, open Plugins, click Add Plugin, search for Elementor, install it and activate it. In the prototype I used it with the Hello Elementor theme.",
        erroComum:
          "Installing it and forgetting to activate it. The plugin only works after that.",
      },
      {
        titulo: "Build a page",
        texto:
          "Create a page and open it with Elementor. Only look for hosting once you like the result.",
        aparece: "The blocks on one side and your page on the other.",
        erroComum:
          "Thinking the site is already on the internet. In Local, it stays only on your computer.",
      },
    ],
  },
  palavras: [
    {
      termo: "Dashboard",
      texto:
        "The inside part of the site, where you log in with a password and change everything.",
    },
    {
      termo: "Plugin",
      texto: "A piece you install to give the site a new function.",
    },
    {
      termo: "Theme",
      texto: "What defines how the site looks: colors, header and footer.",
    },
    {
      termo: "Hosting",
      texto: "The computer, always on, where the site is kept.",
    },
  ],
  materiais: [
    {
      texto: "First steps with WordPress",
      url: "https://wordpress.org/documentation/article/first-steps-with-wordpress-block-editor/",
      nota: "Official. From the first login to the first published post.",
    },
    {
      texto: "Course for beginners",
      url: "https://learn.wordpress.org/course/beginner-wordpress-user/",
      nota: "From WordPress itself, about 4 hours.",
    },
  ],
  rodape:
    "Page written in December 2026. The security data was checked on December 23, 2026.",
  aprovada: true,
};
