/** Texto simples ou texto com links no meio. */
export type Texto = string | (string | { texto: string; url: string })[];

/** Opinião ou lembrança da Dannia. `aConfirmar` mostra a etiqueta na prévia. */
export type Opiniao = { texto: Texto; aConfirmar?: true };

export type Status = "Em uso" | "Testado" | "Em pesquisa";

/** O que mostrar ao lado de uma descoberta: telas, um código ou um caminho. */
export type Visual =
  | { tipo: "telas"; telas: (Imagem & { legenda?: string })[] }
  | { tipo: "codigo"; arquivo: string; codigo: string }
  | { tipo: "caminho"; partes: { titulo: string; texto: string }[] };

export type Projeto = {
  nome: string;
  /** Sem imagem, o cartão mostra só o texto. */
  imagem?: string;
  alt?: string;
  /** Parte da imagem que não pode ser cortada no celular (object-position). */
  foco?: string;
  /** Ferramentas usadas. Com `ficha`, o nome pode levar para /tools/<ficha>. */
  ferramentas: { nome: string; ficha?: string }[];
  links: { texto: string; url: string }[];
};

export type ProjetoNaFicha = {
  /** Chave em conteudo/projetos.ts. */
  projeto: string;
  texto: Texto;
  travei?: Opiniao;
  aprendi?: Opiniao;
  /** Para experimentações: aparece como "O que descobri". */
  descobertas?: { titulo: string; texto: Texto; visual?: Visual }[];
};

export type Imagem = {
  src: string;
  /** Recorte menor, para o texto da tela continuar legível no celular. */
  srcCelular?: string;
  largura: number;
  altura: number;
  alt: string;
};

export type Passo = {
  titulo: string;
  texto: Texto;
  imagem?: Imagem;
  legenda?: string;
  codigo?: string;
  /** O que a pessoa deve ver quando dá certo. */
  aparece?: Texto;
  erroComum?: Texto;
};

export type Ficha = {
  slug: string;
  nome: string;
  categoria: string;
  /** Símbolo e classe de cor, iguais aos do cartão na página inicial. */
  marca: string;
  cor: string;
  status: Status;
  site: string;
  /** Página oficial, na abertura. `endereco` é o texto da barra da janela. */
  capa?: { imagem: Imagem; endereco: string };
  /** Usado no título da aba e na busca do Google. */
  descricao: string;
  resumo: string;
  /** Explicação do site para quem nunca usou, com base na documentação. */
  oQueE?: {
    frase: Texto;
    comparacao: Texto;
    usar: Texto[];
    naoUsar: Texto[];
  };
  veredito: Opiniao;
  laboratorio: { titulo: string; projetos: ProjetoNaFicha[] };
  /** Peças da ferramenta. `euUso` marca o que a Dannia usa de verdade. */
  pecas?: {
    titulo: string;
    introducao: Texto;
    imagem?: Imagem;
    itens: { titulo: string; texto: Texto; euUso?: true }[];
  };
  /** Glossário: de quatro a seis termos, uma linha cada. */
  palavras?: { termo: string; texto: Texto }[];
  /** Só materiais gratuitos, sem link de afiliação. */
  materiais?: { texto: string; url: string; nota: string }[];
  comparacao?: {
    titulo: string;
    introducao: Opiniao;
    lados: (Opiniao & { titulo: string })[];
  };
  pontosFortes: Texto[];
  atencao: Texto[];
  passos: { titulo: string; itens: Passo[] };
  rodape: string;
  /** Só vira página quando a Dannia aprovar. */
  aprovada: boolean;
};
