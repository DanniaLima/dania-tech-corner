"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Cpu,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { Brand } from "./brand";
import type { Theme } from "./use-theme";

const sections = [
  { id: "home", label: "Início" },
  { id: "categories", label: "Categorias" },
  { id: "discoveries", label: "Descobertas" },
  { id: "about", label: "Sobre" },
];

function ThemeControl({
  theme,
  setTheme,
}: {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}) {
  return (
    <div
      className="theme-switch flex items-center bg-foreground/5 rounded-full p-1 border border-border"
      aria-label="Selecionar tema"
    >
      <button
        onClick={() => setTheme("light")}
        className={`p-1.5 rounded-full transition-all duration-300 ${theme === "light" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
        aria-label="Tema Claro"
        aria-pressed={theme === "light"}
        title="Claro"
      >
        <Sun size={15} />
      </button>
      <button
        onClick={() => setTheme("system")}
        className={`p-1.5 rounded-full transition-all duration-300 ${theme === "system" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
        aria-label="Tema do Sistema"
        aria-pressed={theme === "system"}
        title="Sistema"
      >
        <Cpu size={15} />
      </button>
      <button
        onClick={() => setTheme("dark")}
        className={`p-1.5 rounded-full transition-all duration-300 ${theme === "dark" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
        aria-label="Tema Escuro"
        aria-pressed={theme === "dark"}
        title="Escuro"
      >
        <Moon size={15} />
      </button>
    </div>
  );
}

// Diz qual seção está na tela, para o menu marcar o item certo
function useActiveSection(home: boolean) {
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    if (!home) return;
    const update = () => {
      const page = document.documentElement;
      const atEnd =
        window.scrollY + window.innerHeight >= page.scrollHeight - 2;
      const current = atEnd
        ? sections[sections.length - 1]
        : sections.findLast(({ id }) => {
            const top = document
              .getElementById(id)
              ?.getBoundingClientRect().top;
            return top !== undefined && top <= window.innerHeight * 0.4;
          });
      setActive(current?.id ?? sections[0].id);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [home]);

  // As fichas fazem parte de Descobertas
  return home ? active : "discoveries";
}

export function SiteHeader({
  theme,
  setTheme,
  home = true,
}: {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  /** Fora da página inicial, os links do menu voltam para ela. */
  home?: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(home);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape") setMenuOpen(false);
      }}
    >
      <div className="nav-shell">
        <Brand home={home} />

        <button
          className="mobile-menu-button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>

        <nav
          className={menuOpen ? "main-nav open" : "main-nav"}
          aria-label="Navegação principal"
        >
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={home ? `#${id}` : `/#${id}`}
              onClick={() => setMenuOpen(false)}
              className={id === activeSection ? "nav-active" : undefined}
              aria-current={
                home && id === activeSection ? "location" : undefined
              }
            >
              {label}
            </a>
          ))}
          <a
            href="https://dannialima.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-1.5 text-[#38bdf8] hover:text-[#38bdf8]/80 transition-colors"
          >
            <BriefcaseBusiness size={14} />
            Portfólio
            <ArrowUpRight size={12} className="opacity-70" />
          </a>
        </nav>

        <div className="nav-actions">
          <ThemeControl theme={theme} setTheme={setTheme} />
          <a className="nav-cta" href={home ? "#discoveries" : "/#discoveries"}>
            Explorar ferramentas <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </header>
  );
}
