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
      alt: "Supabase home page, dark, with the title in white and green.",
      largura: 1200,
      altura: 500,
    },
  },
  descricao:
    "How I found Supabase when I needed a place for my data, and what to check about security and the free plan.",
  resumo:
    "A PostgreSQL database in the cloud, with a dashboard and other ready-made parts. It’s where I practice backend.",
  oQueE: {
    frase:
      "Supabase keeps your site’s data on the internet, like accounts, orders and tasks.",
    comparacao:
      "It’s like an online spreadsheet: each row is a record, and each column is a piece of information. The difference is that your site is the one reading and writing in it.",
    usar: [
      "Your site needs to remember something between one visit and the next.",
      "You want a database on the internet without looking after a server.",
      "You’re learning and want to practice with a real database.",
    ],
    naoUsar: [
      "The page only shows text and images.",
      "The data can stay just in the person’s browser.",
      "The site can’t go down and you can only use the free plan.",
    ],
  },
  veredito: {
    texto:
      "I found it by chance, while searching. I wanted to create something with a frontend and a backend and needed a place to put my data. I use the free part, because my projects are still small and are slowly taking shape.",
  },
  laboratorio: {
    titulo: "Where I use it",
    projetos: [
      {
        projeto: "taskboard",
        texto:
          "It’s a task board, a project from my early days. At first it used MySQL. On September 22, 2026, I moved it to Supabase’s PostgreSQL.",
        descobertas: [
          {
            titulo: "Switching databases changed very little",
            texto:
              "The database queries are written by Spring Data JPA, a part of Spring. That’s why, when I switched, I only changed the configuration. The code for the tasks stayed the same.",
          },
          {
            titulo: "The password stays out of the code",
            texto:
              "The database address and password are in environment variables, on the server. Anyone who opens the code on GitHub can’t see them.",
          },
        ],
      },
      {
        projeto: "projeto-privado",
        texto:
          "It’s a project of mine that’s still private and that I keep testing. I do the frontend in VS Code and the backend in IntelliJ, with Java and Spring Boot. It’s my place to practice backend. I’m still learning a lot, because in this field something new comes up every day.",
      },
    ],
  },
  palavras: [
    {
      termo: "Backend",
      texto:
        "The part of the site people don’t see, which takes care of the data.",
    },
    {
      termo: "API",
      texto:
        "The program that receives requests from the interface and sends back the answer.",
    },
    {
      termo: "Data API",
      texto:
        "The path that lets the browser read and write in the tables, without going through an API of yours.",
    },
    {
      termo: "PostgreSQL",
      texto: "The database program Supabase uses.",
    },
    {
      termo: "Environment variable",
      texto:
        "A value kept outside the code, in the settings of the service that runs the site, like a password or a key.",
    },
    {
      termo: "RLS",
      texto: "The database rule that says who can see or change each row.",
    },
  ],
  comparacao: {
    titulo: "Does Java protect the database?",
    introducao: {
      texto:
        "In my opinion, using Java is a safe way to protect the database. But it isn’t the language alone that protects it. It’s having an API, a program on the server that sits between the interface and the database. It works like this:",
    },
    lados: [
      {
        titulo: "The password never reaches the browser",
        texto:
          "The interface asks the API, and only the API talks to the database. The password stays on the server.",
      },
      {
        titulo: "What people type doesn’t become a command",
        texto: [
          "Spring Data JPA sends the text separately from the query. These are ",
          {
            texto: "parameterized queries",
            url: "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html",
          },
          ". If you join the text to the query by hand, you lose that protection.",
        ],
      },
      {
        titulo: "The API checks before saving",
        texto:
          "In TaskBoard, a task with no title or with text that’s too long is rejected.",
      },
      {
        titulo: "Each person sees only what they’re allowed to",
        texto:
          "This doesn’t come ready-made. You have to create the login and the permissions in the API.",
      },
    ],
  },
  pontosFortes: [
    "It’s real PostgreSQL. My Java API connects to it just like any other.",
    "You can start without paying.",
  ],
  atencao: [
    "The free plan allows two active projects, with a 500 MB database each. After about a week of low activity, the project is paused. The data is still there, but you have to reactivate it.",
    [
      "Supabase can also open the tables directly to the browser. In that case, RLS is what protects them. ",
      {
        texto: "Tables created outside the dashboard may come without it",
        url: "https://supabase.com/docs/guides/api/securing-your-api",
      },
      ". Turn on RLS or, if only your API uses the database, turn off the Data API.",
    ],
  ],
  passos: {
    titulo: "First steps",
    itens: [
      {
        titulo: "Create the project",
        texto: [
          "Go to the ",
          {
            texto: "Supabase dashboard",
            url: "https://supabase.com/dashboard",
          },
          " and click New project. Give the project a name and create the database password.",
        ],
        aparece: "The project page, with its name at the top.",
        erroComum:
          "Not saving the password. The dashboard doesn’t show it again, it only lets you create another one.",
        imagem: {
          src: "/fichas/supabase/novo-projeto.webp",
          srcCelular: "/fichas/supabase/novo-projeto-celular.webp",
          largura: 782,
          altura: 220,
          alt: "Supabase’s Projects screen, with the green New project button outlined.",
        },
        legenda: "The New project button is at the top of the project list.",
      },
      {
        titulo: "Copy the database address",
        texto:
          "At the top of the page, click Connect and then Direct. Select Session pooler. Under Type, choose your language. For Java, it’s JDBC.",
        aparece:
          "A long address, which starts with jdbc:postgresql:// for Java.",
        erroComum:
          "Leaving Direct connection selected. On the free plan it uses IPv6, a type of network that not every internet connection has, and the connection may not open.",
        imagem: {
          src: "/fichas/supabase/conexao.webp",
          srcCelular: "/fichas/supabase/conexao-celular.webp",
          largura: 604,
          altura: 339,
          alt: "Supabase’s Connect window, with Session pooler selected and JDBC chosen under Type.",
        },
        legenda: "Session pooler selected and JDBC chosen, to use with Java.",
      },
      {
        titulo: "Keep the password out of the code",
        texto:
          "Put the address, the username and the password in environment variables. Only their names stay in the code.",
        aparece:
          "On GitHub, the names of the variables, and never the password.",
        erroComum:
          "Writing the password in the file and deleting it later. Git’s history keeps the old version. If that happened, change the password.",
        codigo:
          "spring.datasource.url=${DB_URL}\nspring.datasource.username=${DB_USERNAME}\nspring.datasource.password=${DB_PASSWORD}",
        legenda: "This is how it is in my TaskBoard, with Spring Boot.",
      },
      {
        titulo: "Run it and check",
        texto:
          "Save something through your app. In the Supabase menu, open Table Editor and click the table name.",
        aparece: "What you saved, in a new row.",
        erroComum:
          "Thinking the table disappeared. Check the schema, which is the folder it’s in. The most common one is public.",
        imagem: {
          src: "/fichas/supabase/tabela.webp",
          largura: 517,
          altura: 316,
          alt: "Task table in the Table Editor, with the description, due_date and priority columns.",
        },
        legenda:
          "Test tasks from my TaskBoard. The first one is my database connection test.",
      },
    ],
  },
  materiais: [
    {
      texto: "Introduction to Supabase",
      url: "https://github.com/supabase/supabase/blob/master/README.md",
      nota: "Short and official.",
    },
    {
      texto: "Guide for Spring Boot",
      url: "https://supabase.com/docs/guides/getting-started/quickstarts/spring-boot",
      nota: "Official. For people who write the backend in Java, like me.",
    },
    {
      texto: "Guide for React",
      url: "https://supabase.com/docs/guides/getting-started/quickstarts/reactjs",
      nota: "Official. To connect the interface directly to Supabase.",
    },
    {
      texto: "freeCodeCamp course",
      url: "https://www.freecodecamp.org/news/supabase-for-beginners/",
      nota: "Free video, about 5 hours, with React.",
    },
  ],
  rodape:
    "Page written in December 2026. The free plan rules were checked on December 23, 2026.",
  aprovada: true,
};
