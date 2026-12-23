import type { MetadataRoute } from "next";
import { fichasAprovadas } from "@/conteudo/ferramentas";
import { SITE } from "@/lib/site";

// Ficha nova aprovada entra aqui sozinha
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE },
    ...fichasAprovadas.map(({ slug }) => ({ url: `${SITE}/tools/${slug}` })),
    { url: `${SITE}/privacidade` },
  ];
}
