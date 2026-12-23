/**
 * Idiomas do site. O português fica na raiz (/); os outros, em /it, /en...
 * Só entra aqui o idioma que estiver pronto: a lista do botão sai daqui.
 */
export const idiomas = {
  pt: { nome: "Português", sigla: "PT", lang: "pt-BR", og: "pt_BR" },
  it: { nome: "Italiano", sigla: "IT", lang: "it", og: "it_IT" },
  en: { nome: "English", sigla: "EN", lang: "en", og: "en_US" },
} as const;

export type Idioma = keyof typeof idiomas;

export const listaDeIdiomas = Object.keys(idiomas) as Idioma[];

/** Endereço de uma mesma página em cada idioma em que ela existe. */
export type Caminhos = Partial<Record<Idioma, string>>;

export const inicio: Record<Idioma, string> = {
  pt: "/",
  it: "/it",
  en: "/en",
};

export const privacidade: Record<Idioma, string> = {
  pt: "/privacidade",
  it: "/it/privacy",
  en: "/en/privacy",
};

export function caminhoDaFicha(idioma: Idioma, slug: string) {
  return `${idioma === "pt" ? "" : `/${idioma}`}/tools/${slug}`;
}

/** Para o Google: diz em que idiomas a página existe (hreflang). */
export function versoes(caminhos: Caminhos) {
  const lista: Record<string, string> = {};
  for (const idioma of listaDeIdiomas) {
    const caminho = caminhos[idioma];
    if (caminho) lista[idiomas[idioma].lang] = caminho;
  }
  // Quem não fala nenhum dos idiomas recebe o português
  if (caminhos.pt) lista["x-default"] = caminhos.pt;
  return lista;
}
