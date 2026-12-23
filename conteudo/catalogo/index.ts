import type { Idioma } from "@/lib/idiomas";
import { catalogoIt } from "./it";
import { ferramentas, type Ferramenta, type TextoDaFerramenta } from "./pt";

export type { Ferramenta };

function traduzir(textos: Record<string, TextoDaFerramenta>): Ferramenta[] {
  return ferramentas.map((ferramenta) => ({
    ...ferramenta,
    ...textos[ferramenta.name],
  }));
}

export const catalogo: Record<Idioma, Ferramenta[]> = {
  pt: ferramentas,
  it: traduzir(catalogoIt),
};
