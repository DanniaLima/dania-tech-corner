import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FichaConteudo } from "@/components/ficha-conteudo";
import { FichaPagina } from "@/components/ficha-pagina";
import "@/components/ficha.css";
import { fichasAprovadas } from "@/conteudo/ferramentas";

type Props = { params: Promise<{ slug: string }> };

// Só as fichas aprovadas viram página. Qualquer outro endereço dá 404.
export const dynamicParams = false;
export const generateStaticParams = () =>
  fichasAprovadas.map(({ slug }) => ({ slug }));

async function buscarFicha(params: Props["params"]) {
  const { slug } = await params;
  return fichasAprovadas.find((ficha) => ficha.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const ficha = await buscarFicha(params);
  if (!ficha) return {};

  const title = `${ficha.nome}, na minha experiência | Dannia Tech Corner`;
  const description = ficha.descricao;
  const images = ["/opengraph-image.png"];

  return {
    title,
    description,
    alternates: { canonical: `/tools/${ficha.slug}` },
    openGraph: {
      title,
      description,
      images,
      url: `/tools/${ficha.slug}`,
      siteName: "Dannia Tech Corner",
      locale: "pt_BR",
      type: "article",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function Page({ params }: Props) {
  const ficha = await buscarFicha(params);
  if (!ficha) notFound();

  return (
    <FichaPagina>
      <FichaConteudo ficha={ficha} />
    </FichaPagina>
  );
}
