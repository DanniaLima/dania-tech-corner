import type { MetadataRoute } from "next";
import { caminhosDaFicha, fichasAprovadas } from "@/conteudo/ferramentas";
import {
  inicio,
  listaDeIdiomas,
  privacidade,
  versoes,
  type Caminhos,
} from "@/lib/idiomas";
import { SITE } from "@/lib/site";

const completo = (caminho: string) =>
  caminho === "/" ? SITE : `${SITE}${caminho}`;

// Uma linha para cada idioma em que a página existe
function linhas(caminhos: Caminhos): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    Object.entries(versoes(caminhos)).map(([lang, caminho]) => [
      lang,
      completo(caminho),
    ]),
  );
  return Object.values(caminhos).map((caminho) => ({
    url: completo(caminho),
    alternates: { languages },
  }));
}

// Ficha nova aprovada entra aqui sozinha
export default function sitemap(): MetadataRoute.Sitemap {
  const slugs = new Set(
    listaDeIdiomas.flatMap((idioma) =>
      fichasAprovadas(idioma).map(({ slug }) => slug),
    ),
  );
  return [
    ...linhas(inicio),
    ...[...slugs].flatMap((slug) => linhas(caminhosDaFicha(slug))),
    ...linhas(privacidade),
  ];
}
