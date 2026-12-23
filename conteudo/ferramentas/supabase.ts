import type { Ficha } from "../tipos";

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
      alt: "Página inicial do Supabase, escura, com o título em branco e verde.",
      largura: 1200,
      altura: 500,
    },
  },
  descricao:
    "Como encontrei o Supabase quando precisei de um lugar para os meus dados, e o que conferir na segurança e no plano grátis.",
  resumo:
    "Banco de dados PostgreSQL na nuvem, com painel e outras peças prontas. É onde treino a parte de backend.",
  oQueE: {
    frase:
      "O Supabase guarda na internet os dados do seu site, como contas, pedidos e tarefas.",
    comparacao:
      "Lembra uma planilha online: cada linha é um registro, e cada coluna é uma informação. A diferença é que quem lê e escreve nela é o seu site.",
    usar: [
      "O seu site precisa lembrar de algo entre uma visita e outra.",
      "Você quer um banco de dados na internet sem cuidar de um servidor.",
      "Você está aprendendo e quer praticar com um banco de verdade.",
    ],
    naoUsar: [
      "A página só mostra textos e imagens.",
      "Os dados podem ficar só no navegador da pessoa.",
      "O site não pode parar e você só pode usar o plano grátis.",
    ],
  },
  veredito: {
    texto:
      "Encontrei por acaso, pesquisando. Eu queria criar algo com frontend e backend e precisava de um lugar para colocar os meus dados. Uso a parte grátis, porque meus projetos ainda são pequenos e vão ganhando forma devagar.",
  },
  laboratorio: {
    titulo: "Onde eu uso",
    projetos: [
      {
        projeto: "taskboard",
        texto:
          "É um quadro de tarefas, um projeto do meu início. Primeiro ele usava MySQL. Em 22 de setembro de 2026, passei para o PostgreSQL do Supabase.",
        descobertas: [
          {
            titulo: "Trocar de banco mexeu em pouca coisa",
            texto:
              "Quem escreve as consultas ao banco é o Spring Data JPA, uma parte do Spring. Por isso, na troca, mudei só a configuração. O código das tarefas ficou igual.",
          },
          {
            titulo: "A senha fica fora do código",
            texto:
              "O endereço e a senha do banco ficam em variáveis de ambiente, no servidor. Quem abre o código no GitHub não vê.",
          },
        ],
      },
      {
        projeto: "projeto-privado",
        texto:
          "É um projeto meu que ainda é privado e que continuo testando. Faço o frontend no VS Code e o backend no IntelliJ, com Java e Spring Boot. É o meu lugar para treinar backend. Ainda estou aprendendo muito, porque nessa área todo dia aparece algo novo.",
      },
    ],
  },
  palavras: [
    {
      termo: "Backend",
      texto: "A parte do site que a pessoa não vê e que cuida dos dados.",
    },
    {
      termo: "API",
      texto: "O programa que recebe os pedidos da tela e devolve a resposta.",
    },
    {
      termo: "Data API",
      texto:
        "O caminho que deixa o navegador ler e gravar nas tabelas, sem passar por uma API sua.",
    },
    {
      termo: "PostgreSQL",
      texto: "O programa de banco de dados que o Supabase usa.",
    },
    {
      termo: "Variável de ambiente",
      texto:
        "Um valor guardado fora do código, nas configurações do serviço que roda o site, como uma senha ou uma chave.",
    },
    {
      termo: "RLS",
      texto: "A regra do banco que diz quem pode ver ou mudar cada linha.",
    },
  ],
  comparacao: {
    titulo: "Java protege o banco?",
    introducao: {
      texto:
        "Na minha opinião, usar Java é um modo seguro de proteger o banco. Só que não é a linguagem sozinha que protege. É ter uma API, um programa no servidor que fica entre a tela e o banco. Funciona assim:",
    },
    lados: [
      {
        titulo: "A senha não chega ao navegador",
        texto:
          "A tela pede para a API, e só a API fala com o banco. A senha fica no servidor.",
      },
      {
        titulo: "O que a pessoa digita não vira comando",
        texto: [
          "O Spring Data JPA envia o texto separado da consulta. São as ",
          {
            texto: "consultas parametrizadas",
            url: "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html",
          },
          ". Se você juntar o texto na consulta à mão, perde essa proteção.",
        ],
      },
      {
        titulo: "A API confere antes de gravar",
        texto:
          "No TaskBoard, uma tarefa sem título ou com texto longo demais é recusada.",
      },
      {
        titulo: "Cada pessoa vê só o que pode",
        texto:
          "Isso não vem pronto. É preciso criar o login e as permissões na API.",
      },
    ],
  },
  pontosFortes: [
    "É PostgreSQL de verdade. Minha API em Java conecta nele como em qualquer outro.",
    "Dá para começar sem pagar.",
  ],
  atencao: [
    "O plano grátis permite dois projetos ativos, com 500 MB de banco em cada um. Depois de cerca de uma semana com pouco uso, o projeto é pausado. Os dados continuam lá, mas você precisa reativar.",
    [
      "O Supabase também pode abrir as tabelas direto para o navegador. Nesse caso, quem protege é o RLS. ",
      {
        texto: "Tabelas criadas fora do painel podem vir sem ele",
        url: "https://supabase.com/docs/guides/api/securing-your-api",
      },
      ". Ligue o RLS ou, se só a sua API usa o banco, desligue a Data API.",
    ],
  ],
  passos: {
    titulo: "Primeiros passos",
    itens: [
      {
        titulo: "Crie o projeto",
        texto: [
          "Entre no ",
          {
            texto: "painel do Supabase",
            url: "https://supabase.com/dashboard",
          },
          " e clique em New project. Dê um nome ao projeto e crie a senha do banco.",
        ],
        aparece: "A página do projeto, com o nome dele no alto.",
        erroComum:
          "Não guardar a senha. O painel não mostra de novo, só deixa criar outra.",
        imagem: {
          src: "/fichas/supabase/novo-projeto.webp",
          srcCelular: "/fichas/supabase/novo-projeto-celular.webp",
          largura: 782,
          altura: 220,
          alt: "Tela Projects do Supabase, com o botão verde New project contornado.",
        },
        legenda: "O botão New project fica no alto da lista de projetos.",
      },
      {
        titulo: "Copie o endereço do banco",
        texto:
          "No alto da página, clique em Connect e depois em Direct. Marque Session pooler. Em Type, escolha a sua linguagem. Para Java, é JDBC.",
        aparece:
          "Um endereço comprido, que começa com jdbc:postgresql:// no caso do Java.",
        erroComum:
          "Deixar marcado Direct connection. No plano grátis ele usa IPv6, um tipo de rede que nem toda internet tem, e a conexão pode não abrir.",
        imagem: {
          src: "/fichas/supabase/conexao.webp",
          srcCelular: "/fichas/supabase/conexao-celular.webp",
          largura: 604,
          altura: 339,
          alt: "Janela Connect do Supabase, com Session pooler marcado e JDBC escolhido em Type.",
        },
        legenda: "Session pooler marcado e JDBC escolhido, para usar com Java.",
      },
      {
        titulo: "Guarde a senha fora do código",
        texto:
          "Coloque o endereço, o usuário e a senha em variáveis de ambiente. No código ficam só os nomes delas.",
        aparece: "No GitHub, os nomes das variáveis, e nunca a senha.",
        erroComum:
          "Escrever a senha no arquivo e apagar depois. O histórico do Git guarda a versão antiga. Se aconteceu, troque a senha.",
        codigo:
          "spring.datasource.url=${DB_URL}\nspring.datasource.username=${DB_USERNAME}\nspring.datasource.password=${DB_PASSWORD}",
        legenda: "É assim no meu TaskBoard, com Spring Boot.",
      },
      {
        titulo: "Rode e confira",
        texto:
          "Grave alguma coisa pela sua aplicação. No menu do Supabase, abra Table Editor e clique no nome da tabela.",
        aparece: "O que você gravou, em uma linha nova.",
        erroComum:
          "Achar que a tabela sumiu. Confira o schema, que é a pasta onde ela fica. O mais comum é public.",
        imagem: {
          src: "/fichas/supabase/tabela.webp",
          largura: 517,
          altura: 316,
          alt: "Tabela de tarefas no Table Editor, com as colunas description, due_date e priority.",
        },
        legenda:
          "Tarefas de teste do meu TaskBoard. A primeira é o meu teste de conexão com o banco.",
      },
    ],
  },
  materiais: [
    {
      texto: "Apresentação em português",
      url: "https://github.com/supabase/supabase/blob/master/i18n/README.pt-br.md",
      nota: "Curta e oficial.",
    },
    {
      texto: "Guia para Spring Boot",
      url: "https://supabase.com/docs/guides/getting-started/quickstarts/spring-boot",
      nota: "Oficial, em inglês. Para quem faz o backend em Java, como eu.",
    },
    {
      texto: "Guia para React",
      url: "https://supabase.com/docs/guides/getting-started/quickstarts/reactjs",
      nota: "Oficial, em inglês. Para ligar a tela direto ao Supabase.",
    },
    {
      texto: "Curso do freeCodeCamp",
      url: "https://www.freecodecamp.org/news/supabase-for-beginners/",
      nota: "Vídeo grátis de cerca de 5 horas, em inglês, com React.",
    },
  ],
  rodape:
    "Ficha escrita em dezembro de 2026. As regras do plano grátis foram conferidas em 23/12/2026.",
  aprovada: true,
};
