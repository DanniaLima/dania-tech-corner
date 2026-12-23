import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { AvisoCookies } from "@/components/aviso-cookies";
import { Estatisticas } from "@/components/estatisticas";
import { SITE } from "@/lib/site";
import "./globals.css";

// O Next baixa as fontes na publicação e as entrega pelo próprio site:
// quem visita não fala com o Google
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Dannia Tech Corner — Explore. Learn. Build.",
  description:
    "Ferramentas de tecnologia explicadas para quem está começando, com o que eu testei, onde travei e o que aprendi. Por Dannia Lima.",
  openGraph: {
    title: "Dannia Tech Corner — Explore. Learn. Build.",
    description:
      "Ferramentas de tecnologia explicadas para quem está começando, com o que eu testei, onde travei e o que aprendi. Por Dannia Lima.",
    url: SITE,
    siteName: "Dannia Tech Corner",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dannia Tech Corner — Explore. Learn. Build.",
    description:
      "Ferramentas de tecnologia explicadas para quem está começando, com o que eu testei, onde travei e o que aprendi. Por Dannia Lima.",
  },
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <AvisoCookies />
        {children}
        {process.env.NODE_ENV === "production" && <Estatisticas />}
      </body>
    </html>
  );
}
