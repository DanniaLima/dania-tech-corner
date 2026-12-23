import type { Ficha } from "../../tipos";

export const netlify: Ficha = {
  slug: "netlify",
  nome: "Netlify",
  categoria: "Web & Infrastructure",
  marca: "N",
  cor: "netlify",
  status: "Em uso",
  site: "https://www.netlify.com",
  capa: {
    endereco: "netlify.com",
    imagem: {
      src: "/fichas/netlify-oficial.webp",
      alt: "Netlify home page, with people putting up a colorful mural around the logo.",
      largura: 1200,
      altura: 500,
    },
  },
  descricao:
    "How I discovered Netlify’s form, how my chat’s key stayed out of the code and why I rebuilt my portfolio in React.",
  resumo: "A service for publishing sites. It’s where my portfolio lives.",
  oQueE: {
    frase:
      "Netlify puts your site on the internet and keeps the messages that come in through the form.",
    comparacao:
      "It’s like a building with a front desk: your site lives there, and the messages wait at reception until you read them.",
    usar: [
      "You want a contact form without setting up a server.",
      "The site is a portfolio or a simple page.",
      "Your code is already on GitHub.",
    ],
    naoUsar: [
      "You publish many times a month and can only use the free plan.",
      "The site can’t go offline and you can only use the free plan.",
    ],
  },
  veredito: {
    texto:
      "At first I didn’t know where to host my site, or that it could even have a form. Poking around Netlify, I found both things in the same place. To receive messages, I didn’t need to set up a server.",
  },
  laboratorio: {
    titulo: "What I published with it",
    projetos: [
      {
        projeto: "portfolio",
        texto:
          "It’s my main site, in Italian, Portuguese and English. I wrote the first version with the help of Antigravity. Over time I got more comfortable with GitHub, realized I could connect it to Netlify and ended up redoing everything.",
        travei: {
          texto:
            "I did a lot of deploys in the same month. Since my account is free, publishing was paused until the next cycle. According to the documentation, new accounts get 300 credits a month and each deploy uses 15. That’s 20 at most.",
        },
        descobertas: [
          {
            titulo: "The form comes included",
            visual: {
              tipo: "telas",
              telas: [
                {
                  src: "/fichas/netlify-formulario.webp",
                  alt: "My portfolio’s contact form, with name, email, phone and message.",
                  largura: 600,
                  altura: 396,
                  legenda: "The form on my portfolio.",
                },
              ],
            },
            texto:
              'Poking around, I saw that Netlify itself could receive the messages from people who want to talk to me. It’s a marker in the HTML, data-netlify="true". When the site is published, Netlify looks for that marker and starts keeping the messages in the dashboard.',
          },
          {
            titulo: "The chat’s key, out of the code",
            visual: {
              tipo: "caminho",
              partes: [
                {
                  titulo: "Browser",
                  texto: "Sends the question, without the key",
                },
                {
                  titulo: "Function on Netlify",
                  texto: "Gets the key from the dashboard and calls the AI",
                },
                { titulo: "AI", texto: "Replies to the function" },
                { titulo: "Browser", texto: "Only gets the answer" },
              ],
            },
            texto:
              "The first version had Espaço da Dannia, an AI chat with my mascot. The key was in the Netlify dashboard, in an environment variable. What used that key was a function, code that runs on the server. The browser only got the answer. The chat is currently paused.",
          },
          {
            titulo: "The portfolio in React",
            texto:
              "I rewrote the code with React to make it easier to maintain and to organize the project folders better.",
          },
          {
            titulo: "The form changed with React",
            visual: {
              tipo: "codigo",
              arquivo: "index.html, as published",
              codigo: `<form hidden method="post" name="contatto-portfolio">
  <input type="text" name="nome" />
  <input type="email" name="email" />
  <input type="text" name="telefono" />
  <textarea name="messaggio"></textarea>
</form>`,
            },
            texto:
              "Netlify looks for the form in the published HTML, and React only creates its own later, in the browser. That’s why my index.html has a hidden copy, with the same name and the same fields.",
          },
        ],
      },
    ],
  },
  palavras: [
    { termo: "Deploy", texto: "Putting a version of the site online." },
    {
      termo: "Repository",
      texto:
        "Your project’s folder on GitHub, the site that keeps the code and the history of changes.",
    },
    {
      termo: "Server",
      texto: "A computer that’s always on and answers the site’s requests.",
    },
    {
      termo: "Credits",
      texto: "The points your account gets each month. Each deploy uses 15.",
    },
    {
      termo: "Function",
      texto:
        "A small piece of code that runs on the server, not in the browser.",
    },
    {
      termo: "Environment variable",
      texto:
        "A value kept outside the code, in the settings of the service that runs the site, like a password or a key.",
    },
  ],
  comparacao: {
    titulo: "Netlify or Vercel?",
    introducao: {
      texto: [
        "I started with Netlify because I didn’t know Vercel yet. I tell that story on the ",
        { texto: "Vercel page", url: "/en/tools/vercel" },
        ". Two things set them apart.",
      ],
    },
    lados: [
      {
        titulo: "Form",
        texto:
          "On Netlify it comes included, and the messages stay in the dashboard. On Vercel I’d have to use another service or write that part myself.",
      },
      {
        titulo: "Deploys on the free plan",
        texto:
          "On Netlify, new accounts get at most 20 a month, and visits use credits too. On Vercel, it’s up to 100 a day.",
      },
    ],
  },
  pontosFortes: [
    "The contact form works without you setting up a server, and receiving messages doesn’t use credits.",
    "You can download what’s published. In November 2026, I recovered the first version of my portfolio from there.",
  ],
  atencao: [
    "Keeping the key in the dashboard isn’t enough. If the page’s code uses that key, it goes to the browser too and anyone can see it. The function has to be the one using the key.",
    "The 300-credit limit applies to accounts created since September 2025. If they run out, the documentation says every site on the account goes offline until the next cycle.",
    "Form detection has to be turned on in the dashboard. After turning it on, publish again.",
  ],
  passos: {
    titulo: "How to publish a site with a form",
    itens: [
      {
        titulo: "Connect the repository",
        texto: [
          "On Netlify, open ",
          { texto: "Import project", url: "https://app.netlify.com/start" },
          ", connect GitHub, choose the project and click the Deploy button.",
        ],
        aparece: "The site online, with an address ending in netlify.app.",
        erroComum:
          "Publishing after every small change. Test on your computer and publish several changes at once, so you don’t use up the credits.",
        imagem: {
          src: "/fichas/netlify/importar.webp",
          largura: 450,
          altura: 110,
          alt: "Netlify’s Import a Git repository section, with the GitHub button first.",
        },
        legenda: "Under Import a Git repository, click GitHub.",
      },
      {
        titulo: "Mark the form",
        texto: [
          'In the HTML, add data-netlify="true" to the form and a name to each field. If it’s made in React, follow the ',
          {
            texto: "JavaScript part of the documentation",
            url: "https://docs.netlify.com/manage/forms/setup/",
          },
          ".",
        ],
        erroComum:
          "Forgetting the name on a field. Without it, what the person typed there isn’t sent.",
        codigo: `<form name="contact" method="POST" data-netlify="true">
  <label>Name <input type="text" name="name" /></label>
  <label>Email <input type="email" name="email" /></label>
  <label>Message
    <textarea name="message"></textarea>
  </label>
  <button type="submit">Send</button>
</form>`,
        legenda: "A simple form to copy and adapt.",
      },
      {
        titulo: "Turn on detection",
        texto: "In the dashboard, open Forms and click Enable form detection.",
        erroComum:
          "Turning it on and stopping there. Netlify only looks for the form on the next deploy.",
        aparece:
          "The message Form detection is enabled, with a green check mark.",
        imagem: {
          src: "/fichas/netlify/deteccao.webp",
          largura: 500,
          altura: 150,
          alt: "Netlify’s Forms screen with the message Form detection is enabled and a green check mark.",
        },
        legenda: "On my portfolio, already on.",
      },
      {
        titulo: "Publish and test",
        texto:
          "Publish again, send a message through the site and see if it shows up in Forms.",
        aparece: "Your message in the Verified submissions list.",
        erroComum:
          "Thinking it disappeared. A test message can end up in Spam submissions. Write a full sentence and use a real email address.",
        imagem: {
          src: "/fichas/netlify/formularios.webp",
          largura: 500,
          altura: 180,
          alt: "Netlify’s Active forms list, with the contatto-portfolio form and the date of the last message.",
        },
        legenda: "My portfolio’s form. Click its name to see the messages.",
      },
    ],
  },
  materiais: [
    {
      texto: "Your first HTML form",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Your_first_form",
      nota: "From MDN. Teaches each part of the form.",
    },
    {
      texto: "Forms on Netlify",
      url: "https://docs.netlify.com/manage/forms/setup/",
      nota: "Official. Has a part for people using React.",
    },
  ],
  rodape:
    "Page written in December 2026. The free plan rules were checked on December 23, 2026.",
  aprovada: true,
};
