import { metadadosDaFicha, PaginaDaFicha } from "@/components/pagina-da-ficha";
import { fichasAprovadas } from "@/conteudo/ferramentas";

type Props = { params: Promise<{ slug: string }> };

// Só as fichas aprovadas viram página. Qualquer outro endereço dá 404
export const dynamicParams = false;
export const generateStaticParams = () =>
  fichasAprovadas("pt").map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  return metadadosDaFicha("pt", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <PaginaDaFicha idioma="pt" slug={(await params).slug} />;
}
