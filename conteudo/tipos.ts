/** Texto simples ou texto com links no meio. */
export type Texto = string | (string | { texto: string; url: string })[];

/** Opinião ou lembrança da Dannia. `aConfirmar` mostra a etiqueta na prévia. */
export type Opiniao = { texto: Texto; aConfirmar?: true };

export type Status = "Em uso" | "Testado" | "Em pesquisa";

export type Projeto = {
  nome: string;
  imagem: string;
  alt: string;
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
  /** Usado no título da aba e na busca do Google. */
  descricao: string;
  resumo: string;
  veredito: Opiniao;
  laboratorio: { titulo: string; projetos: ProjetoNaFicha[] };
  comparacao?: {
    titulo: string;
    introducao: Opiniao;
    lados: (Opiniao & { titulo: string })[];
  };
  pontosFortes: Texto[];
  atencao: Texto[];
  passos: { titulo: string; itens: { titulo: string; texto: Texto }[] };
  rodape: string;
  /** Só vira página quando a Dannia aprovar. */
  aprovada: boolean;
};
