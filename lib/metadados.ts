import type { Metadata } from "next";
import { idiomas, versoes, type Caminhos, type Idioma } from "./idiomas";

/** Título, descrição, endereço e prévia de compartilhamento de uma página. */
export function metadados({
  idioma,
  title,
  description,
  caminhos,
  type = "website",
}: {
  idioma: Idioma;
  title: string;
  description: string;
  caminhos: Caminhos;
  type?: "website" | "article";
}): Metadata {
  const url = caminhos[idioma];
  const images = [
    {
      url: "/opengraph-image.png",
      width: 1200,
      height: 630,
      alt: "Dannia Tech Corner",
    },
  ];

  return {
    title,
    description,
    // Com busca ou categoria no endereço, para o Google continua a mesma página
    alternates: { canonical: url, languages: versoes(caminhos) },
    openGraph: {
      title,
      description,
      images,
      url,
      siteName: "Dannia Tech Corner",
      locale: idiomas[idioma].og,
      type,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
