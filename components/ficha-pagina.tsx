"use client";

import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { useTheme } from "./use-theme";

// Cabeçalho e rodapé do site em volta de uma página que não é a inicial
export function FichaPagina({
  children,
  secao,
}: {
  children: React.ReactNode;
  secao?: string | null;
}) {
  const [theme, setTheme] = useTheme();

  return (
    <>
      <SiteHeader
        theme={theme}
        setTheme={setTheme}
        home={false}
        secao={secao}
      />
      <main>{children}</main>
      <SiteFooter home={false} />
    </>
  );
}
