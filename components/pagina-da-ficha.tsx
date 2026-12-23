import { notFound } from "next/navigation";
import { caminhosDaFicha, fichasAprovadas } from "@/conteudo/ferramentas";
import { textos } from "@/conteudo/textos";
import type { Idioma } from "@/lib/idiomas";
import { metadados } from "@/lib/metadados";
import { FichaConteudo } from "./ficha-conteudo";
import { FichaPagina } from "./ficha-pagina";
import "./ficha.css";

function buscarFicha(idioma: Idioma, slug: string) {
  return fichasAprovadas(idioma).find((ficha) => ficha.slug === slug);
}

export function metadadosDaFicha(idioma: Idioma, slug: string) {
  const ficha = buscarFicha(idioma, slug);
  if (!ficha) return textos[idioma].naoEncontrada.google;

  return metadados({
    idioma,
    title: `${ficha.nome}, ${textos[idioma].ficha.naMinhaExperiencia} | Dannia Tech Corner`,
    description: ficha.descricao,
    caminhos: caminhosDaFicha(slug),
    type: "article",
  });
}

// Só as fichas aprovadas viram página. Qualquer outro endereço dá 404.
export function PaginaDaFicha({
  idioma,
  slug,
}: {
  idioma: Idioma;
  slug: string;
}) {
  const ficha = buscarFicha(idioma, slug);
  if (!ficha) notFound();

  return (
    <FichaPagina idioma={idioma} caminhos={caminhosDaFicha(slug)}>
      <FichaConteudo idioma={idioma} ficha={ficha} />
    </FichaPagina>
  );
}
