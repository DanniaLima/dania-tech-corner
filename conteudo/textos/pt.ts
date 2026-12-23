import type { Status } from "../tipos";

const status: Record<Status, string> = {
  "Em uso": "Em uso",
  Testado: "Testado",
  "Em pesquisa": "Em pesquisa",
};

/**
 * Os textos fixos do site. Este arquivo é o modelo: texto novo entra aqui
 * primeiro, e o TypeScript avisa quando falta em outro idioma.
 */
export const pt = {
  google: {
    title: "Dannia Tech Corner — Explore. Learn. Build.",
    description:
      "Ferramentas de tecnologia explicadas para quem está começando, com o que eu testei, onde travei e o que aprendi. Por Dannia Lima.",
  },
  status,
  siteOficial: "Site oficial",
  novaAba: "abre em nova aba",

  cabecalho: {
    marca: "Dannia Tech Corner — início",
    home: "Início",
    categories: "Categorias",
    discoveries: "Descobertas",
    about: "Sobre",
    portfolio: "Portfólio",
    explorar: "Explorar ferramentas",
    abrirMenu: "Abrir menu",
    fecharMenu: "Fechar menu",
    navegacao: "Navegação principal",
    pular: "Pular para o conteúdo",
    idioma: "Idioma",
    tema: "Tema",
    light: "Claro",
    dark: "Escuro",
    system: "Sistema",
  },

  rodape: {
    categorias: "Categorias",
    descobertas: "Descobertas",
    sobre: "Sobre o projeto",
    portfolio: "Portfólio",
    privacidade: "Privacidade",
    feitoPor: ["Desenvolvido por", "com curiosidade"],
    topo: "Voltar ao topo",
    marcas:
      "Site pessoal e independente. Nomes e logos das ferramentas pertencem aos seus donos.",
  },

  aviso: {
    titulo: "Cookies e privacidade",
    texto:
      "Este site não usa cookies. Ele só conta as visitas, sem criar um perfil seu, e lembra o tema que você escolheu.",
    politica: "Ver a política",
    entendi: "Entendi",
  },

  abertura: {
    rotulo: "UM LABORATÓRIO DE DESCOBERTAS DIGITAIS",
    // Três linhas curtas: a máquina de escrever mostra uma embaixo da outra
    titulo: ["Explore o futuro.", "Construa o que", "vem."],
    descricao:
      "Ferramentas explicadas para quem está começando: o que eu testei, onde travei e o que aprendi.",
    campo: "Busque ferramentas, ideias, tecnologias...",
    campoNome: "Buscar no catálogo de ferramentas",
    buscar: "Buscar",
    nota: "Curadoria independente, feita com curiosidade.",
    ilustracao: "Ilustração abstrata de um laboratório digital",
    descubra: "DESCUBRA",
  },

  categorias: {
    rotulo: "MAPA DE EXPLORAÇÃO",
    titulo: "Um universo de possibilidades.",
    texto: "Encontre seu próximo ponto de partida.",
    verTodas: "Ver todas as ferramentas",
    ferramentas: (total: number): string =>
      total === 1 ? "ferramenta" : "ferramentas",
    detalhes: {
      "Developer Lab":
        "Linguagens, frameworks e ferramentas para quem constrói.",
      "AI Universe":
        "Inteligência artificial aplicada à criação e produtividade.",
      "Creative Studio": "Design, vídeo e novas formas de expressão digital.",
      "Web & Infrastructure": "A infraestrutura que mantém a web em movimento.",
      "WordPress Hub": "O universo de criação e publicação com WordPress.",
      "Learn & Play": "Aprender tecnologia também pode ser divertido.",
    } as Record<string, string>,
  },

  catalogo: {
    rotulo: "CURIOSIDADE EM AÇÃO",
    titulo: "Descobertas recentes.",
    texto: "Ferramentas e tecnologias no meu radar.",
    tituloBusca: "Resultados da busca.",
    encontradas: (total: number, busca: string, categoria: string | null) =>
      `${total} ${total === 1 ? "ferramenta encontrada" : "ferramentas encontradas"} para “${busca}”${categoria ? ` em ${categoria}` : ""}`,
    total: "FERRAMENTAS NO CATÁLOGO",
    verFicha: "Ver ficha",
    // Só usado nos outros idiomas, quando a ficha ainda não foi traduzida
    fichaEmPortugues: "Ver ficha",
    filtrar: "Filtrar ferramentas por categoria",
    categoria: "Categoria",
    todas: "Todas",
    limpar: (busca: string) => `Limpar busca por ${busca}`,
    nadaNaCategoria: (categoria: string, total: number) =>
      `Nada em ${categoria}, mas há ${total} ${total === 1 ? "resultado" : "resultados"} em outras categorias.`,
    buscarEmTodas: "Buscar em todas",
    nada: (busca: string) =>
      `Ainda não tenho nenhuma ferramenta para “${busca}”. Experimente uma destas buscas:`,
    // O que sugerir quando a busca não encontra nada
    sugestoes: ["deploy", "banco de dados", "imagem", "sem código"],
    verTodas: (total: number) => `Ver todas as ${total}`,
    curadoria: "Conteúdo em curadoria contínua",
    classificacoes: "As classificações refletem o estágio da minha exploração.",
    // Palavras de ligação não decidem a busca: "banco de dados" = "banco" + "dados"
    ligacao:
      "a o as os e de da do das dos em na um uma com para por que meu minha como quero queria preciso procuro ferramenta ferramentas programa programas algo",
  },

  sobre: {
    rotulo: "A IDEIA POR TRÁS DO LAB",
    titulo: "Tecnologia não é só o que existe.",
    destaque: "É o que você pode criar com ela.",
    paragrafos: [
      "Sou a Dannia Lima, brasileira na Itália e desenvolvedora web júnior, em formação contínua. Quando decidi entrar nessa área, senti falta de uma base sólida. Tive que buscar cada coisa em um lugar diferente, e foi difícil. Por isso vou construindo aqui, aos poucos, o meu próprio guia, e compartilho o que vou aprendendo.",
      "Todo mundo fala de IA, só que também precisamos entender a estrutura por trás do que vemos online. É como uma casa: não dá para levantar as paredes e esperar que ela seja segura sem antes analisar o terreno e a fundação.",
    ],
    portfolio: "Conhecer meu portfólio",
  },

  ficha: {
    naMinhaExperiencia: "na minha experiência",
    todas: "Todas as ferramentas",
    emResumo: "EM RESUMO",
    oQueE: "O que é, em uma frase",
    usar: "Use quando",
    naoUsar: "Melhor não usar quando",
    veredito: "Meu veredito",
    laboratorio: "NO LABORATÓRIO",
    travei: "Onde travei",
    aprendi: "O que aprendi",
    descobri: "O que descobri",
    vocabulario: "VOCABULÁRIO",
    palavras: "Palavras que você vai encontrar",
    euUso: "Eu uso",
    passoAPasso: "PASSO A PASSO",
    aparece: "O que deve aparecer:",
    erroComum: "Erro comum:",
    codigo: "Código",
    ladoALado: "LADO A LADO",
    pontosFortes: "Pontos fortes",
    atencao: "Atenção",
    irAlem: "PARA IR ALÉM",
    continuar: "Para continuar",
  },

  privacidade: {
    google: {
      title: "Política de privacidade | Dannia Tech Corner",
      description:
        "Quais dados o Dannia Tech Corner trata e por quê: contagem de visitas sem cookies, tema guardado no navegador e hospedagem.",
    },
    rotulo: "SEUS DADOS",
    titulo: "Política de privacidade",
    atualizada: "Atualizada em 23 de dezembro de 2026",
  },

  naoEncontrada: {
    google: {
      title: "Página não encontrada | Dannia Tech Corner",
      description: "Este endereço não existe no Dannia Tech Corner.",
    },
    rotulo: "ERRO 404",
    titulo: "Essa página não existe.",
    texto:
      "O endereço pode ter mudado ou vindo com alguma letra errada. Busque a ferramenta que você queria ou volte ao início.",
    campo: "Busque uma ferramenta...",
    voltar: "Voltar ao início",
  },
};

export type Textos = typeof pt;
