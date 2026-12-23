import type { Ficha } from "../tipos";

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
      alt: "Página inicial do Vercel, preta, com o triângulo do logo no centro.",
      largura: 1200,
      altura: 500,
    },
  },
  descricao:
    "Para que eu uso o Vercel, onde travei, o que aprendi e os projetos que publiquei com ele.",
  resumo:
    "Serviço para publicar sites e aplicações web. É onde estão os três projetos que mostro aqui.",
  oQueE: {
    frase:
      "O Vercel pega o código que está no GitHub e transforma em um site com endereço na internet.",
    comparacao:
      "Lembra uma gráfica: você entrega o arquivo, e ela devolve a versão que as pessoas veem.",
    usar: [
      "O seu código já está no GitHub.",
      "O site é em Next.js, React ou HTML puro.",
      "É um projeto pessoal ou de estudo.",
    ],
    naoUsar: [
      "O site vende alguma coisa e você só pode usar o plano grátis.",
      "Você quer um formulário de contato que já venha pronto.",
    ],
  },
  veredito: {
    texto:
      "Se o seu código já está no GitHub, publicar é só dar o push. Neste site, em menos de meio minuto a versão nova já está no ar.",
  },
  laboratorio: {
    titulo: "O que eu publiquei com ele",
    projetos: [
      {
        projeto: "taskboard",
        texto:
          "Um quadro de tarefas completo, com tela, API e banco de dados. É um projeto do meu início. O Vercel cuida só da tela. A API está no Render e dorme quando ninguém usa, então a primeira visita demora um pouco.",
        travei: {
          texto:
            "A API, que é a parte que guarda e entrega as tarefas, só aceitava pedidos do endereço que eu tinha escrito no código, taskboard-web.vercel.app. Só que o site saiu como taskboard-web-rho.vercel.app. Era só um pedacinho do nome.",
        },
        aprendi: {
          texto:
            "Primeiro eu publico, depois copio o endereço que o Vercel me deu.",
        },
      },
      {
        projeto: "tech-corner",
        texto:
          "A base saiu do v0, em novembro de 2026. De lá para cá eu mudo cores, logo e textos no código, um detalhe de cada vez.",
        travei: {
          texto:
            "Na imagem que aparece quando alguém compartilha o link. Foram cinco commits na mesma tarde. Primeiro o endereço do site estava errado no código, depois fui mexendo na imagem.",
        },
        aprendi: {
          texto:
            "Agora confiro primeiro o endereço que está no código. Só depois mexo na imagem.",
        },
      },
      {
        projeto: "bio",
        texto:
          "Uma página só, com os meus links, em italiano, português e inglês.",
      },
    ],
  },
  palavras: [
    {
      termo: "Repositório",
      texto:
        "A pasta do seu projeto no GitHub, o site que guarda o código e o histórico das mudanças.",
    },
    {
      termo: "Push",
      texto: "Enviar para o GitHub as mudanças que você fez no computador.",
    },
    {
      termo: "Build",
      texto: "A preparação do código, antes de o site ir ao ar.",
    },
    { termo: "Deploy", texto: "Colocar no ar uma versão do site." },
  ],
  comparacao: {
    titulo: "Vercel ou Netlify?",
    introducao: {
      texto: [
        "Eu uso os dois. Meu ",
        { texto: "portfólio", url: "https://dannialima.netlify.app/" },
        " nasceu no meu PC, quando eu ainda estava no início, conhecendo e estudando as coisas. Eu não conhecia muitos sites para publicar, nem o Vercel, então acabei usando o ",
        { texto: "Netlify", url: "/tools/netlify" },
        ".",
      ],
    },
    lados: [
      {
        titulo: "O que está no Netlify",
        texto:
          "O portfólio, com o formulário de contato. O Netlify recebe as mensagens sem eu precisar criar um servidor. Só que o formulário tem que existir no HTML. O meu era criado pelo React, e o Netlify não enxergava.",
      },
      {
        titulo: "O que está no Vercel",
        texto:
          "Os três projetos desta ficha. Um é em Next.js, outro em React e outro em HTML puro, e para atualizar os três eu só dou o push.",
      },
    ],
  },
  pontosFortes: [
    "Publica direto do GitHub. Depois do push, não preciso enviar mais nada.",
    "É rápido. Em 23 de dezembro, as dez publicações mais recentes deste site tinham levado de 9 a 28 segundos.",
  ],
  atencao: [
    "O que entra na main, a versão principal do código, vai para o site no ar. Se o build quebra, fica a versão antiga, mas um erro de texto ou de tela passa direto.",
    "O endereço pode sair diferente do nome do projeto. Confira antes de usar no código.",
    "O plano grátis é só para uso pessoal ou não comercial.",
  ],
  passos: {
    titulo: "Como publicar um site",
    itens: [
      {
        titulo: "Suba para o GitHub",
        texto: "O projeto precisa estar em um repositório seu.",
        aparece: "Os arquivos do projeto na página do repositório.",
        erroComum:
          "Enviar junto o arquivo .env, onde ficam as senhas. Antes do primeiro push, escreva .env no arquivo .gitignore, a lista do que não vai para o GitHub.",
      },
      {
        titulo: "Escolha o repositório",
        texto: [
          "No Vercel, abra ",
          { texto: "New Project", url: "https://vercel.com/new" },
          ", conecte o GitHub e selecione o projeto.",
        ],
        aparece:
          "A lista dos seus repositórios, com um botão Import em cada um.",
        erroComum:
          "O projeto não estar na lista. Confira no GitHub se o Vercel tem acesso a ele.",
        imagem: {
          src: "/fichas/vercel/importar.webp",
          srcCelular: "/fichas/vercel/importar-celular.webp",
          largura: 1063,
          altura: 224,
          alt: "Tela Import Git Repository do Vercel, com a conta do GitHub escolhida e a busca ao lado.",
        },
        legenda: "Aqui você escolhe a conta do GitHub e procura o projeto.",
      },
      {
        titulo: "Clique em Deploy",
        texto:
          "Quando termina, o site ganha um endereço que acaba em vercel.app. É esse que você copia.",
        aparece: "Em Overview, o endereço curto do site, embaixo de Domains.",
        erroComum:
          "Copiar o endereço comprido, de Deployment. Ele fica preso àquela versão e não muda quando você publica outra.",
        imagem: {
          src: "/fichas/vercel/endereco.webp",
          largura: 480,
          altura: 160,
          alt: "Painel do Vercel com dois endereços: o comprido, em Deployment, e o curto, dania-tech-corner.vercel.app, em Domains.",
        },
        legenda: "Os dois endereços deste site. O certo é o de baixo.",
      },
      {
        titulo: "Continue com o push",
        texto:
          "Cada push na main, a versão principal do código, publica a versão nova, sem repetir os passos.",
        aparece:
          "Em Deployments, uma linha nova. Quando fica Ready, a versão está no ar.",
        erroComum:
          "Dar o push e não conferir. Se aparecer Error, abra essa linha e procure a palavra Error nos registros do build.",
        imagem: {
          src: "/fichas/vercel/publicacoes.webp",
          srcCelular: "/fichas/vercel/publicacoes-celular.webp",
          largura: 975,
          altura: 300,
          alt: "Lista de publicações deste site no Vercel, todas com Ready, o tempo em segundos e Production.",
        },
        legenda: "As publicações deste site, com o tempo de cada uma.",
      },
    ],
  },
  materiais: [
    {
      texto: "Primeiros passos no GitHub",
      url: "https://docs.github.com/pt/get-started/start-your-journey/hello-world",
      nota: "Oficial, em português. Dá para fazer sem saber programar.",
    },
    {
      texto: "Como o Vercel usa o GitHub",
      url: "https://vercel.com/docs/git",
      nota: "Oficial, em inglês. Explica o que acontece em cada push.",
    },
  ],
  rodape:
    "Ficha escrita em dezembro de 2026. As regras do plano grátis foram conferidas em 23/12/2026.",
  aprovada: true,
};
