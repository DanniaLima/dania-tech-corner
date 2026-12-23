import { useEffect, useState } from "react";

export type Theme = "light" | "dark" | "system";

// O tema escolhido vale para todas as páginas. A cor inicial já vem do
// script em app/layout.tsx, para a página não piscar ao abrir.
export function useTheme() {
  const [saved, setSaved] = useState<Theme | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem("dtc-theme");
    setSaved(stored === "light" || stored === "system" ? stored : "dark");
  }, []);

  useEffect(() => {
    if (!saved) return;
    window.localStorage.setItem("dtc-theme", saved);
    const escuroNoAparelho = window.matchMedia("(prefers-color-scheme: dark)");
    const aplicar = () => {
      const dark =
        saved === "dark" || (saved === "system" && escuroNoAparelho.matches);
      document.documentElement.dataset.theme = dark ? "dark" : "light";
    };
    aplicar();
    // Em "Sistema", acompanha o aparelho mesmo com a página aberta
    escuroNoAparelho.addEventListener("change", aplicar);
    return () => escuroNoAparelho.removeEventListener("change", aplicar);
  }, [saved]);

  return [saved ?? "dark", setSaved] as const;
}
