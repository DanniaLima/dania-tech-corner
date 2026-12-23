import { metadadosDaFicha, PaginaDaFicha } from "@/components/pagina-da-ficha";
import { fichasAprovadas } from "@/conteudo/ferramentas";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () =>
  fichasAprovadas("it").map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  return metadadosDaFicha("it", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <PaginaDaFicha idioma="it" slug={(await params).slug} />;
}
