import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { AvisoCookies } from "@/components/aviso-cookies";
import { Estatisticas } from "@/components/estatisticas";
import { idiomas, type Idioma } from "@/lib/idiomas";
import { SITE } from "@/lib/site";
import "@/app/globals.css";

// O Next baixa as fontes na publicação e as entrega pelo próprio site:
// quem visita não fala com o Google
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

// Título e descrição ficam em conteudo/textos, um arquivo por idioma
export const metadataBase: Metadata = {
  metadataBase: new URL(SITE),
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F7FC" },
    { media: "(prefers-color-scheme: dark)", color: "#090b10" },
  ],
};

// Aplica o tema salvo antes de a página aparecer, para não piscar
const themeScript = `try {
  var t = localStorage.getItem("dtc-theme");
  var light = t === "light" || (t === "system" && !matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = light ? "light" : "dark";
} catch (e) {}`;

/** O esqueleto de todas as páginas. Cada idioma tem o seu layout.tsx. */
export function Documento({
  idioma,
  children,
}: Readonly<{
  idioma: Idioma;
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={idiomas[idioma].lang}
      className={`${inter.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <AvisoCookies idioma={idioma} />
        {children}
        {process.env.NODE_ENV === "production" && <Estatisticas />}
      </body>
    </html>
  );
}
