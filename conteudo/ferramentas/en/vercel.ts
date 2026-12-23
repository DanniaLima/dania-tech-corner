import type { Ficha } from "../../tipos";

export const vercel: Ficha = {
  slug: "vercel",
  nome: "Vercel",
  categoria: "Web & Infrastructure",
  marca: "▲",
  cor: "vercel",
  status: "Em uso",
  site: "https://vercel.com",
  capa: {
    endereco: "vercel.com",
    imagem: {
      src: "/fichas/vercel-oficial.webp",
      alt: "Vercel home page, black, with the triangle logo in the center.",
      largura: 1200,
      altura: 500,
    },
  },
  descricao:
    "What I use Vercel for, where I got stuck, what I learned and the projects I published with it.",
  resumo:
    "A service for publishing sites and web apps. It’s where the three projects I show here live.",
  oQueE: {
    frase:
      "Vercel takes the code that’s on GitHub and turns it into a site with an address on the internet.",
    comparacao:
      "It’s like a print shop: you hand over the file, and it gives you back the version people see.",
    usar: [
      "Your code is already on GitHub.",
      "The site is in Next.js, React or plain HTML.",
      "It’s a personal or study project.",
    ],
    naoUsar: [
      "The site sells something and you can only use the free plan.",
      "You want a contact form that comes ready to use.",
    ],
  },
  veredito: {
    texto:
      "If your code is already on GitHub, publishing is just a push. With this site, the new version is online in less than half a minute.",
  },
  laboratorio: {
    titulo: "What I published with it",
    projetos: [
      {
        projeto: "taskboard",
        texto:
          "A complete task board, with an interface, an API and a database. It’s a project from my early days. Vercel only takes care of the interface. The API is on Render and goes to sleep when nobody is using it, so the first visit takes a while.",
        travei: {
          texto:
            "The API, which is the part that stores and delivers the tasks, only accepted requests from the address I had written in the code, taskboard-web.vercel.app. But the site ended up at taskboard-web-rho.vercel.app. It was just a tiny piece of the name.",
        },
        aprendi: {
          texto: "First I publish, then I copy the address Vercel gave me.",
        },
      },
      {
        projeto: "tech-corner",
        texto:
          "The base came from v0, in November 2026. Since then I’ve been changing colors, logo and text in the code, one detail at a time.",
        travei: {
          texto:
            "On the image that shows up when someone shares the link. It took five commits in the same afternoon. First the site address was wrong in the code, then I kept tweaking the image.",
        },
        aprendi: {
          texto:
            "Now I check the address in the code first. Only then do I touch the image.",
        },
      },
      {
        projeto: "bio",
        texto:
          "A single page with my links, in Italian, Portuguese and English.",
      },
    ],
  },
  palavras: [
    {
      termo: "Repository",
      texto:
        "Your project’s folder on GitHub, the site that keeps the code and the history of changes.",
    },
    {
      termo: "Push",
      texto: "Sending the changes you made on your computer to GitHub.",
    },
    {
      termo: "Build",
      texto: "Preparing the code before the site goes online.",
    },
    { termo: "Deploy", texto: "Putting a version of the site online." },
  ],
  comparacao: {
    titulo: "Vercel or Netlify?",
    introducao: {
      texto: [
        "I use both. My ",
        { texto: "portfolio", url: "https://dannialima.netlify.app/" },
        " started out on my PC, when I was still at the beginning, discovering and studying things. I didn’t know many places to publish a site, not even Vercel, so I ended up using ",
        { texto: "Netlify", url: "/en/tools/netlify" },
        ".",
      ],
    },
    lados: [
      {
        titulo: "What’s on Netlify",
        texto:
          "The portfolio, with the contact form. Netlify receives the messages without me having to create a server. But the form has to exist in the HTML. Mine was created by React, and Netlify couldn’t see it.",
      },
      {
        titulo: "What’s on Vercel",
        texto:
          "The three projects on this page. One is in Next.js, one in React and one in plain HTML, and to update all three I just push.",
      },
    ],
  },
  pontosFortes: [
    "It publishes straight from GitHub. After the push, I don’t need to send anything else.",
    "It’s fast. On December 23, the ten most recent deployments of this site had taken between 9 and 28 seconds.",
  ],
  atencao: [
    "Whatever goes into main, the main version of the code, goes to the live site. If the build breaks, the old version stays, but a mistake in the text or the layout goes straight through.",
    "The address may come out different from the project name. Check it before using it in your code.",
    "The free plan is only for personal or non-commercial use.",
  ],
  passos: {
    titulo: "How to publish a site",
    itens: [
      {
        titulo: "Upload it to GitHub",
        texto: "The project needs to be in a repository of yours.",
        aparece: "The project files on the repository page.",
        erroComum:
          "Uploading the .env file too, which is where the passwords are. Before the first push, write .env in the .gitignore file, the list of what doesn’t go to GitHub.",
      },
      {
        titulo: "Choose the repository",
        texto: [
          "On Vercel, open ",
          { texto: "New Project", url: "https://vercel.com/new" },
          ", connect GitHub and select the project.",
        ],
        aparece:
          "The list of your repositories, each one with an Import button.",
        erroComum:
          "The project isn’t on the list. Check on GitHub whether Vercel has access to it.",
        imagem: {
          src: "/fichas/vercel/importar.webp",
          srcCelular: "/fichas/vercel/importar-celular.webp",
          largura: 1063,
          altura: 224,
          alt: "Vercel’s Import Git Repository screen, with the GitHub account selected and the search next to it.",
        },
        legenda:
          "Here you choose the GitHub account and search for the project.",
      },
      {
        titulo: "Click Deploy",
        texto:
          "When it finishes, the site gets an address ending in vercel.app. That’s the one to copy.",
        aparece: "In Overview, the site’s short address, under Domains.",
        erroComum:
          "Copying the long address, the one under Deployment. It’s tied to that version and doesn’t change when you publish another one.",
        imagem: {
          src: "/fichas/vercel/endereco.webp",
          largura: 480,
          altura: 160,
          alt: "Vercel dashboard with two addresses: the long one, under Deployment, and the short one, dania-tech-corner.vercel.app, under Domains.",
        },
        legenda:
          "The two addresses of this site. The right one is at the bottom.",
      },
      {
        titulo: "Keep going with push",
        texto:
          "Every push to main, the main version of the code, publishes the new version, without repeating the steps.",
        aparece:
          "In Deployments, a new row. When it says Ready, the version is online.",
        erroComum:
          "Pushing and not checking. If you see Error, open that row and look for the word Error in the build logs.",
        imagem: {
          src: "/fichas/vercel/publicacoes.webp",
          srcCelular: "/fichas/vercel/publicacoes-celular.webp",
          largura: 975,
          altura: 300,
          alt: "List of this site’s deployments on Vercel, all showing Ready, the time in seconds and Production.",
        },
        legenda: "This site’s deployments, with the time each one took.",
      },
    ],
  },
  materiais: [
    {
      texto: "First steps on GitHub",
      url: "https://docs.github.com/en/get-started/start-your-journey/hello-world",
      nota: "Official. You can follow it without knowing how to code.",
    },
    {
      texto: "How Vercel uses GitHub",
      url: "https://vercel.com/docs/git",
      nota: "Official. Explains what happens on every push.",
    },
  ],
  rodape:
    "Page written in December 2026. The free plan rules were checked on December 23, 2026.",
  aprovada: true,
};
