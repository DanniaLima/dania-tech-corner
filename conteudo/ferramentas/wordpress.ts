import type { Ficha } from "../tipos";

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
      alt: "Página inicial do WordPress em português, com uma pincelada azul.",
      largura: 1200,
      altura: 500,
    },
  },
  descricao:
    "O que descobri experimentando o WordPress com o Elementor, e por que ainda prefiro escrever o código.",
  resumo:
    "Sistema para criar sites e editar tudo por um painel. Eu usei para experimentar.",
  oQueE: {
    frase:
      "O WordPress é um programa para montar um site e mudar textos e imagens por um painel, sem mexer no código.",
    comparacao:
      "Lembra uma casa já construída: você escolhe a pintura, os móveis e o que entra em cada canto.",
    usar: [
      "Você quer um site e ainda não sabe programar.",
      "Outra pessoa vai mudar os textos depois.",
      "Você quer testar no computador antes de pagar hospedagem.",
    ],
    naoUsar: [
      "Ninguém vai cuidar das atualizações.",
      "Você já programa e quer um visual todo seu.",
    ],
  },
  veredito: {
    texto:
      "Usei mais como uma experimentação e descobri muita coisa legal, principalmente para quem ainda não sabe programar. Só que nada substitui o código escrito por você.",
  },
  laboratorio: {
    titulo: "O que eu montei com ele",
    projetos: [
      {
        projeto: "prototipo-wordpress",
        texto:
          "Montei um site inteiro para experimentar, e fui descobrindo as coisas vasculhando cada canto. Mais tarde refiz o mesmo site em Zola.",
        descobertas: [
          {
            titulo: "O Elementor",
            visual: {
              tipo: "telas",
              telas: [
                {
                  src: "/fichas/wordpress-elementor.webp",
                  alt: "Editor do Elementor: à esquerda, os blocos para arrastar; à direita, a página sendo montada.",
                  largura: 1200,
                  altura: 500,
                  srcCelular: "/fichas/wordpress-elementor-celular.webp",
                  legenda: "O editor, em um site de teste.",
                },
              ],
            },
            texto:
              "Foi um dos melhores plugins que achei ali dentro. Tinha uma IA e também dava para colocar HTML, então aproveitei.",
          },
          {
            titulo: "O modo Canvas",
            visual: {
              tipo: "telas",
              telas: [
                {
                  src: "/fichas/wordpress-layout-padrao.webp",
                  alt: "Página de teste no layout padrão, com o nome do site e o título da página no alto.",
                  largura: 790,
                  altura: 240,
                  legenda: "Antes: layout Padrão, com o nome do site no alto.",
                },
                {
                  src: "/fichas/wordpress-layout-canvas.webp",
                  alt: "A mesma página no modo Canvas, sem o nome do site e sem o título.",
                  largura: 790,
                  altura: 240,
                  legenda:
                    "Depois: Canvas, que em português aparece como Tela do Elementor.",
                },
              ],
            },
            texto:
              "Fica nas configurações da página, no Elementor. Ele tira o cabeçalho e o rodapé do tema, e o nome do WordPress que aparece ali some junto.",
          },
          {
            titulo: "Os plugins",
            visual: {
              tipo: "telas",
              telas: [
                {
                  src: "/fichas/wordpress-plugins.webp",
                  alt: "Tela Instalar plugins do WordPress, com a busca e os plugins mais populares.",
                  largura: 1200,
                  altura: 481,
                  srcCelular: "/fichas/wordpress-plugins-celular.webp",
                  legenda: "No painel: Plugins, Adicionar plugin.",
                },
              ],
            },
            texto:
              "Tem para backup, cookies, calendário, segurança. É uma infinidade para explorar e provar.",
          },
          {
            titulo: "O de acessibilidade",
            texto:
              "Gostei desse também. Ele coloca no site um botão com ajustes para quem está visitando.",
          },
        ],
      },
    ],
  },
  comparacao: {
    titulo: "WordPress ou Zola?",
    introducao: {
      texto:
        "Fiz o mesmo site nos dois. O Zola é um programa que transforma arquivos de texto em páginas prontas.",
    },
    lados: [
      {
        titulo: "No WordPress",
        texto:
          "Tem painel, com login e botão de publicar. Em troca, precisa de uma hospedagem com banco de dados e de alguém que cuide das atualizações.",
      },
      {
        titulo: "No Zola",
        texto:
          "Os textos ficam em arquivos separados do desenho, e dá para mudar uma frase direto no GitHub. O GitHub Pages publica de graça. Para mudar o desenho, aí sim precisa saber HTML e CSS.",
      },
    ],
  },
  pontosFortes: [
    "Dá para começar sem saber programar. Os componentes são independentes, e tem modelos prontos.",
    "Se você já sabe um pouco de HTML, dá para colocar o seu código no meio.",
  ],
  atencao: [
    [
      "O que eu não gosto é a vulnerabilidade. Das falhas novas registradas no WordPress em 2025, 91% estavam em plugins, segundo a ",
      {
        texto: "Patchstack",
        url: "https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/",
      },
      ".",
    ],
    "Por isso, baixe plugin só de lugar conhecido, atualize sempre e apague o que não usa.",
    "Para quem quer algo mais personalizado, ele limita. Os modelos ajudam no começo, mas não fazem tudo o que o seu código faz.",
  ],
  passos: {
    titulo: "Como testar no seu computador",
    itens: [
      {
        titulo: "Instale o Local",
        texto: [
          "O ",
          { texto: "Local", url: "https://localwp.com" },
          " roda o WordPress no seu computador, sem pagar hospedagem.",
        ],
        erroComum: "Baixar de outro lugar. Use só o site oficial, localwp.com.",
      },
      {
        titulo: "Crie um site",
        texto: "Escolha um nome, um usuário e uma senha. Ele instala o resto.",
        aparece:
          "O seu site na lista do Local, com o botão WP Admin, que abre o painel.",
        erroComum:
          "Não anotar o usuário e a senha. São eles que abrem o painel.",
      },
      {
        titulo: "Adicione o Elementor",
        imagem: {
          src: "/fichas/wordpress-instalar-elementor.webp",
          alt: "Cartão do Elementor na tela de plugins, com o botão Ativo no canto.",
          largura: 652,
          altura: 320,
        },
        legenda: "Depois de ativar, o botão do cartão mostra Ativo.",
        texto:
          "No painel, abra Plugins, clique em Adicionar plugin, procure Elementor, instale e ative. No protótipo usei com o tema Hello Elementor.",
        erroComum:
          "Instalar e esquecer de ativar. O plugin só funciona depois disso.",
      },
      {
        titulo: "Monte uma página",
        texto:
          "Crie uma página e abra com o Elementor. Só procure hospedagem quando gostar do resultado.",
        aparece: "Os blocos de um lado e a sua página do outro.",
        erroComum:
          "Achar que o site já está na internet. No Local, ele fica só no seu computador.",
      },
    ],
  },
  palavras: [
    {
      termo: "Painel",
      texto:
        "A parte de dentro do site, onde você entra com senha e muda tudo.",
    },
    {
      termo: "Plugin",
      texto: "Uma peça que você instala para o site ganhar uma função nova.",
    },
    {
      termo: "Tema",
      texto: "O que define a aparência do site: cores, cabeçalho e rodapé.",
    },
    {
      termo: "Hospedagem",
      texto: "O computador, sempre ligado, onde o site fica guardado.",
    },
  ],
  materiais: [
    {
      texto: "Primeiros passos com o WordPress",
      url: "https://wordpress.org/documentation/article/first-steps-with-wordpress-block-editor/",
      nota: "Oficial, em inglês. Do primeiro login ao primeiro texto publicado.",
    },
    {
      texto: "Curso para iniciantes",
      url: "https://learn.wordpress.org/course/beginner-wordpress-user/",
      nota: "Do próprio WordPress, em inglês, com cerca de 4 horas.",
    },
  ],
  rodape:
    "Ficha escrita em dezembro de 2026. Os dados de segurança foram conferidos em 23/12/2026.",
  aprovada: true,
};
