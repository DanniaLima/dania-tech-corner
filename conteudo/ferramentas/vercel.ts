import type { Ficha } from "../tipos";

export const vercel: Ficha = {
  slug: "vercel",
  nome: "Vercel",
  categoria: "Web & Infrastructure",
  marca: "▲",
  cor: "vercel",
  status: "Em uso",
  site: "https://vercel.com",
  descricao:
    "Para que eu uso o Vercel, onde travei, o que aprendi e os projetos que publiquei com ele.",
  resumo:
    "Serviço para publicar sites e aplicações web. É onde estão os três projetos que mostro aqui.",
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
  comparacao: {
    titulo: "Vercel ou Netlify?",
    introducao: {
      texto: [
        "Eu uso os dois. Meu ",
        { texto: "portfólio", url: "https://dannialima.netlify.app/" },
        " nasceu no meu PC, quando eu ainda estava no início, conhecendo e estudando as coisas. Eu não conhecia muitos sites para publicar, nem o Vercel, então acabei usando o Netlify.",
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
      },
      {
        titulo: "Escolha o repositório",
        texto: [
          "No Vercel, abra ",
          { texto: "New Project", url: "https://vercel.com/new" },
          ", conecte o GitHub e selecione o projeto.",
        ],
      },
      {
        titulo: "Clique em Deploy",
        texto:
          "Quando termina, o site ganha um endereço que acaba em vercel.app. É esse que você copia.",
      },
      {
        titulo: "Continue com o push",
        texto:
          "Cada push na main publica a versão nova, sem repetir os passos.",
      },
    ],
  },
  rodape:
    "Ficha escrita em dezembro de 2026. As regras do plano grátis foram conferidas em 23/12/2026.",
  aprovada: true,
};
