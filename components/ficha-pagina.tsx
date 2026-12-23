"use client";

import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { useTheme } from "./use-theme";

// Cabeçalho e rodapé do site em volta da ficha
export function FichaPagina({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useTheme();

  return (
    <>
      <SiteHeader theme={theme} setTheme={setTheme} home={false} />
      <main>{children}</main>
      <SiteFooter home={false} />
    </>
  );
}
