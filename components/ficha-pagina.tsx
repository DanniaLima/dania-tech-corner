"use client";

import type { Caminhos, Idioma } from "@/lib/idiomas";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { useTheme } from "./use-theme";

// Cabeçalho e rodapé do site em volta de uma página que não é a inicial
export function FichaPagina({
  children,
  idioma,
  caminhos,
  secao,
}: {
  idioma: Idioma;
  /** Esta mesma página nos idiomas em que ela existe. */
  caminhos: Caminhos;
  children: React.ReactNode;
  secao?: string | null;
}) {
  const [theme, setTheme] = useTheme();

  return (
    <>
      <SiteHeader
        idioma={idioma}
        caminhos={caminhos}
        theme={theme}
        setTheme={setTheme}
        home={false}
        secao={secao}
      />
      <main id="conteudo">{children}</main>
      <SiteFooter idioma={idioma} home={false} />
    </>
  );
}
