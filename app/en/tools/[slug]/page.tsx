import { metadadosDaFicha, PaginaDaFicha } from "@/components/pagina-da-ficha";
import { fichasAprovadas } from "@/conteudo/ferramentas";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () =>
  fichasAprovadas("en").map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  return metadadosDaFicha("en", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <PaginaDaFicha idioma="en" slug={(await params).slug} />;
}
