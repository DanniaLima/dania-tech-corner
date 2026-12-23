import type { Status } from "../tipos";

/** O que muda de um idioma para o outro. */
export type TextoDaFerramenta = {
  type: string;
  description: string;
  /** Palavras que não aparecem no cartão, mas que alguém digitaria. */
  busca: string;
  /** Só quando o site oficial tem um endereço próprio para o idioma. */
  site?: string;
};

export type Ferramenta = TextoDaFerramenta & {
  name: string;
  site: string;
  /** O slug em conteudo/ferramentas. Com ficha aprovada, o cartão leva a ela. */
  ficha?: string;
  category: string;
  color: string;
  mark: string;
  status: Status;
};

// Ferramenta nova entra aqui, em português.
// busca: só o que a ferramenta faz de verdade.
export const ferramentas: Ferramenta[] = [
  {
    name: "Vercel",
    busca:
      "deploy publicar publicação publish hospedar hospedagem hosting colocar no ar site html github nextjs react frontend domínio grátis",
    ficha: "vercel",
    site: "https://vercel.com",
    type: "Plataforma",
    category: "Web & Infrastructure",
    color: "vercel",
    mark: "▲",
    status: "Em uso",
    description: "Publica sites e aplicações web direto do GitHub.",
  },
  {
    name: "Supabase",
    busca:
      "banco de dados database sql postgresql postgres tabela login autenticação auth backend api grátis plataforma",
    ficha: "supabase",
    site: "https://supabase.com",
    type: "Backend",
    category: "Web & Infrastructure",
    color: "supabase",
    mark: "S",
    status: "Em uso",
    description: "Um banco de dados na nuvem, já com painel e login prontos.",
  },
  {
    name: "WordPress",
    busca:
      "blog criar site plugin plugins tema temas elementor cms sem código no code loja página plataforma",
    ficha: "wordpress",
    site: "https://wordpress.org",
    type: "Publicação web",
    category: "WordPress Hub",
    color: "wordpress",
    mark: "W",
    status: "Testado",
    description: "Para montar um site e editar textos e imagens por um painel.",
  },
  {
    name: "Netlify",
    busca:
      "deploy publicar publicação publish hospedar hospedagem hosting colocar no ar site html github formulário form contato react frontend domínio grátis",
    ficha: "netlify",
    site: "https://www.netlify.com",
    type: "Plataforma",
    category: "Web & Infrastructure",
    color: "netlify",
    mark: "N",
    status: "Em uso",
    description: "Põe o site no ar e guarda as mensagens do formulário.",
  },
  {
    name: "IntelliJ IDEA",
    busca:
      "java kotlin backend programar programação código code editor escrever código desenvolvimento",
    site: "https://www.jetbrains.com/idea/",
    type: "IDE",
    category: "Developer Lab",
    color: "intellij",
    mark: "IJ",
    status: "Em uso",
    description: "Editor de código completo, feito para Java e Kotlin.",
  },
  {
    name: "Spring Boot",
    busca:
      "java backend api servidor server programar programação código code aplicação aplicações",
    site: "https://spring.io/projects/spring-boot",
    type: "Framework",
    category: "Developer Lab",
    color: "spring",
    mark: "S",
    status: "Em uso",
    description: "Para criar o backend em Java com menos configuração.",
  },
  {
    name: "VS Code",
    busca:
      "visual studio code vscode editor escrever código programar programação html css javascript extensões terminal frontend desenvolvimento iniciante grátis",
    site: "https://code.visualstudio.com/",
    type: "Editor",
    category: "Developer Lab",
    color: "vscode",
    mark: "VS",
    status: "Em uso",
    description: "Editor de código gratuito e leve, para quase toda linguagem.",
  },
  {
    name: "GitHub",
    busca:
      "git repositório guardar código versão versões histórico commit push colaborar projeto open source código aberto programação grátis plataforma",
    site: "https://github.com/",
    type: "Código",
    category: "Developer Lab",
    color: "github",
    mark: "GH",
    status: "Em uso",
    description: "Guarda o código na internet, com o histórico das mudanças.",
  },
  {
    name: "Bolt.new",
    busca:
      "inteligência artificial sem código no code criar site criar app aplicativo prompt gerar código aplicação aplicações",
    site: "https://bolt.new/",
    type: "AI builder",
    category: "AI Universe",
    color: "bolt",
    mark: "ϟ",
    status: "Testado",
    description: "Você descreve o que quer, e a IA monta o app no navegador.",
  },
  {
    name: "Lovable",
    busca:
      "inteligência artificial sem código no code criar site criar app aplicativo prompt gerar código aplicação aplicações",
    site: "https://lovable.dev/",
    type: "AI builder",
    category: "AI Universe",
    color: "lovable",
    mark: "L",
    status: "Testado",
    description: "Você conversa com a IA, e ela cria o site ou o aplicativo.",
  },
  {
    name: "Midjourney",
    busca:
      "imagem imagens image gerar imagem desenho ilustração arte foto criar imagem prompt inteligência artificial",
    site: "https://www.midjourney.com/",
    type: "Imagem",
    category: "Creative Studio",
    color: "midjourney",
    mark: "M",
    status: "Testado",
    description: "Cria imagens a partir do que você escreve.",
  },
  {
    name: "Canva",
    busca:
      "imagem imagens image logo post redes sociais instagram apresentação slides cartaz arte modelo template criar imagem plataforma",
    site: "https://www.canva.com/",
    type: "Design",
    category: "Creative Studio",
    color: "canva",
    mark: "C",
    status: "Em uso",
    description:
      "Para fazer posts, apresentações e cartazes com modelos prontos.",
  },
  {
    name: "Figma",
    busca:
      "design interface ui ux tela telas site app aplicativo layout wireframe protótipo desenhar desenho componentes plataforma",
    site: "https://www.figma.com/",
    type: "Design",
    category: "Creative Studio",
    color: "figma",
    mark: "F",
    status: "Em uso",
    description:
      "Para desenhar as telas de um site ou aplicativo antes do código.",
  },
  {
    name: "Flexbox Froggy",
    busca:
      "css layout alinhar jogo jogos game aprender aula exercício frontend iniciante estudar grátis",
    site: "https://flexboxfroggy.com/#pt-br",
    type: "Aprendizado",
    category: "Learn & Play",
    color: "froggy",
    mark: "F",
    status: "Testado",
    description:
      "Um jogo de levar sapos até as folhas para aprender CSS Flexbox.",
  },
  {
    name: "Runway",
    busca:
      "vídeos vídeo editar video gerar video inteligência artificial filme animação criar video prompt",
    site: "https://runway.com/",
    type: "Vídeo",
    category: "Creative Studio",
    color: "runway",
    mark: "R",
    status: "Testado",
    description: "Cria e edita vídeos com inteligência artificial.",
  },
];
