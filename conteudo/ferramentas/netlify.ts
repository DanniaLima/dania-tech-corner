import type { Ficha } from "../tipos";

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
      alt: "Página inicial do Netlify, com pessoas montando um mural colorido em volta do logo.",
      largura: 1200,
      altura: 500,
    },
  },
  descricao:
    "Como descobri o formulário do Netlify, como a chave do meu chat ficou fora do código e por que refiz o portfólio em React.",
  resumo: "Serviço para publicar sites. É onde está o meu portfólio.",
  oQueE: {
    frase:
      "O Netlify coloca o seu site na internet e guarda as mensagens que chegam pelo formulário.",
    comparacao:
      "Lembra um prédio com portaria: o seu site fica ali, e as mensagens esperam na recepção até você ler.",
    usar: [
      "Você quer um formulário de contato sem montar um servidor.",
      "O site é um portfólio ou uma página simples.",
      "O seu código já está no GitHub.",
    ],
    naoUsar: [
      "Você publica muitas vezes por mês e só pode usar o plano grátis.",
      "O site não pode sair do ar e você só pode usar o plano grátis.",
    ],
  },
  veredito: {
    texto:
      "No início eu não sabia onde hospedar meu site, nem que dava para ter um formulário nele. Vasculhando o Netlify, encontrei as duas coisas no mesmo lugar. Para receber mensagens, não precisei montar um servidor.",
  },
  laboratorio: {
    titulo: "O que eu publiquei com ele",
    projetos: [
      {
        projeto: "portfolio",
        texto:
          "É o meu site principal, em italiano, português e inglês. A primeira versão eu escrevi com a ajuda do Antigravity. Com o tempo fui pegando mais intimidade com o GitHub, percebi que dava para conectar com o Netlify e acabei refazendo tudo.",
        travei: {
          texto:
            "Fiz muito deploy no mesmo mês. Como a minha conta é grátis, as publicações foram pausadas até o ciclo seguinte. Pela documentação, as contas novas têm 300 créditos por mês e cada publicação gasta 15. Dá no máximo 20.",
        },
        descobertas: [
          {
            titulo: "O formulário já vem junto",
            visual: {
              tipo: "telas",
              telas: [
                {
                  src: "/fichas/netlify-formulario.webp",
                  alt: "Formulário de contato do meu portfólio, com nome, e-mail, telefone e mensagem.",
                  largura: 600,
                  altura: 396,
                  legenda: "O formulário do meu portfólio.",
                },
              ],
            },
            texto:
              'Vasculhando, vi que o próprio Netlify podia receber as mensagens de quem quer falar comigo. É uma marca no HTML, data-netlify="true". Quando o site é publicado, ele procura essa marca e passa a guardar as mensagens no painel.',
          },
          {
            titulo: "A chave do chat fora do código",
            visual: {
              tipo: "caminho",
              partes: [
                { titulo: "Navegador", texto: "Manda a pergunta, sem a chave" },
                {
                  titulo: "Função no Netlify",
                  texto: "Pega a chave no painel e chama a IA",
                },
                { titulo: "IA", texto: "Responde para a função" },
                { titulo: "Navegador", texto: "Só recebe a resposta" },
              ],
            },
            texto:
              "Na primeira versão havia o Espaço da Dannia, um chat de IA com o meu mascote. A chave ficava no painel do Netlify, em uma variável de ambiente. Quem usava essa chave era uma função, um código que roda no servidor. O navegador só recebia a resposta. Hoje o chat está em pausa.",
          },
          {
            titulo: "O portfólio em React",
            texto:
              "Refiz o código com React para facilitar a manutenção e organizar melhor as pastas do projeto.",
          },
          {
            titulo: "O formulário mudou com o React",
            visual: {
              tipo: "codigo",
              arquivo: "index.html, como está publicado",
              codigo: `<form hidden method="post" name="contatto-portfolio">
  <input type="text" name="nome" />
  <input type="email" name="email" />
  <input type="text" name="telefono" />
  <textarea name="messaggio"></textarea>
</form>`,
            },
            texto:
              "O Netlify procura o formulário no HTML já publicado, e o React só cria o dele depois, no navegador. Por isso o meu index.html tem uma cópia escondida, com o mesmo nome e os mesmos campos.",
          },
        ],
      },
    ],
  },
  palavras: [
    { termo: "Deploy", texto: "Colocar no ar uma versão do site." },
    {
      termo: "Repositório",
      texto:
        "A pasta do seu projeto no GitHub, o site que guarda o código e o histórico das mudanças.",
    },
    {
      termo: "Servidor",
      texto: "Um computador sempre ligado, que responde aos pedidos do site.",
    },
    {
      termo: "Créditos",
      texto: "Os pontos que a conta recebe por mês. Cada publicação gasta 15.",
    },
    {
      termo: "Função",
      texto: "Um código pequeno que roda no servidor, e não no navegador.",
    },
    {
      termo: "Variável de ambiente",
      texto:
        "Um valor guardado fora do código, nas configurações do serviço que roda o site, como uma senha ou uma chave.",
    },
  ],
  comparacao: {
    titulo: "Netlify ou Vercel?",
    introducao: {
      texto: [
        "Comecei pelo Netlify porque ainda não conhecia o Vercel. Conto essa história na ",
        { texto: "ficha do Vercel", url: "/tools/vercel" },
        ". Entre os dois, duas coisas mudam bastante.",
      ],
    },
    lados: [
      {
        titulo: "Formulário",
        texto:
          "No Netlify ele já vem junto, e as mensagens ficam no painel. No Vercel eu teria que usar outro serviço ou escrever essa parte.",
      },
      {
        titulo: "Publicações no plano grátis",
        texto:
          "No Netlify, nas contas novas, cabem no máximo 20 por mês, e as visitas também gastam créditos. No Vercel, são até 100 por dia.",
      },
    ],
  },
  pontosFortes: [
    "O formulário de contato funciona sem você montar um servidor, e receber mensagens não gasta créditos.",
    "Dá para baixar o que está publicado. Em novembro de 2026, recuperei de lá a primeira versão do meu portfólio.",
  ],
  atencao: [
    "Guardar a chave no painel não basta. Se o código da página usar essa chave, ela vai junto para o navegador e qualquer pessoa consegue ver. Quem usa a chave tem que ser a função.",
    "O limite de 300 créditos vale para as contas criadas desde setembro de 2025. Se eles acabam, a documentação diz que todos os sites da conta saem do ar até o ciclo seguinte.",
    "A detecção de formulários precisa ser ligada no painel. Depois de ligar, publique de novo.",
  ],
  passos: {
    titulo: "Como publicar um site com formulário",
    itens: [
      {
        titulo: "Conecte o repositório",
        texto: [
          "No Netlify, abra ",
          { texto: "Import project", url: "https://app.netlify.com/start" },
          ", conecte o GitHub, escolha o projeto e clique no botão de Deploy.",
        ],
        aparece: "O site no ar, com um endereço que acaba em netlify.app.",
        erroComum:
          "Publicar a cada mudança pequena. Teste no seu computador e publique várias de uma vez, para não gastar os créditos.",
        imagem: {
          src: "/fichas/netlify/importar.webp",
          largura: 450,
          altura: 110,
          alt: "Parte Import a Git repository do Netlify, com o botão GitHub em primeiro lugar.",
        },
        legenda: "Em Import a Git repository, clique em GitHub.",
      },
      {
        titulo: "Marque o formulário",
        texto: [
          'No HTML, coloque data-netlify="true" no formulário e um nome em cada campo. Se ele é feito em React, siga a ',
          {
            texto: "parte de JavaScript da documentação",
            url: "https://docs.netlify.com/manage/forms/setup/",
          },
          ".",
        ],
        erroComum:
          "Esquecer o name em um campo. Sem ele, o que a pessoa escreveu ali não é enviado.",
        codigo: `<form name="contato" method="POST" data-netlify="true">
  <label>Nome <input type="text" name="nome" /></label>
  <label>E-mail <input type="email" name="email" /></label>
  <label>Mensagem
    <textarea name="mensagem"></textarea>
  </label>
  <button type="submit">Enviar</button>
</form>`,
        legenda: "Um formulário simples para copiar e adaptar.",
      },
      {
        titulo: "Ligue a detecção",
        texto: "No painel, abra Forms e clique em Enable form detection.",
        erroComum:
          "Ligar e parar aí. O Netlify só procura o formulário na publicação seguinte.",
        aparece: "A frase Form detection is enabled, com um sinal verde.",
        imagem: {
          src: "/fichas/netlify/deteccao.webp",
          largura: 500,
          altura: 150,
          alt: "Tela Forms do Netlify com a frase Form detection is enabled e um sinal verde.",
        },
        legenda: "No meu portfólio, já ligado.",
      },
      {
        titulo: "Publique e teste",
        texto:
          "Publique de novo, mande uma mensagem pelo site e veja se ela aparece em Forms.",
        aparece: "A sua mensagem na lista Verified submissions.",
        erroComum:
          "Achar que ela sumiu. Mensagem de teste pode cair em Spam submissions. Escreva uma frase inteira e use um e-mail de verdade.",
        imagem: {
          src: "/fichas/netlify/formularios.webp",
          largura: 500,
          altura: 180,
          alt: "Lista Active forms do Netlify, com o formulário contatto-portfolio e a data da última mensagem.",
        },
        legenda:
          "O formulário do meu portfólio. Clique no nome dele para ver as mensagens.",
      },
    ],
  },
  materiais: [
    {
      texto: "Meu primeiro formulário HTML",
      url: "https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Extensions/Forms/Your_first_form",
      nota: "Da MDN, em português. Ensina cada parte do formulário.",
    },
    {
      texto: "Formulários no Netlify",
      url: "https://docs.netlify.com/manage/forms/setup/",
      nota: "Oficial, em inglês. Tem a parte para quem usa React.",
    },
  ],
  rodape:
    "Ficha escrita em dezembro de 2026. As regras do plano grátis foram conferidas em 23/12/2026.",
  aprovada: true,
};
