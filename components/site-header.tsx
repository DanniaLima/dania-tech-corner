"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Menu,
  Monitor,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { Brand } from "./brand";
import { useLista } from "./use-lista";
import type { Theme } from "./use-theme";

const sections = [
  { id: "home", label: "Início" },
  { id: "categories", label: "Categorias" },
  { id: "discoveries", label: "Descobertas" },
  { id: "about", label: "Sobre" },
];

const temas = [
  { id: "light", label: "Claro", Icon: Sun },
  { id: "dark", label: "Escuro", Icon: Moon },
  { id: "system", label: "Sistema", Icon: Monitor },
] as const;

// Só um dos dois fica aberto por vez
type Aberto = "menu" | "tema" | null;

// Um botão só, com o ícone do tema atual. Ele abre a lista com as três opções.
function ThemeControl({
  theme,
  setTheme,
  open,
  setAberto,
}: {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  open: boolean;
  setAberto: (aberto: Aberto) => void;
}) {
  const setOpen = useCallback(
    (abrir: boolean) => setAberto(abrir ? "tema" : null),
    [setAberto],
  );
  const { box, button, fechar, andarNaLista } = useLista(open, setOpen);
  const atual = temas.find(({ id }) => id === theme) ?? temas[1];

  return (
    <div className="theme-menu" ref={box}>
      <button
        ref={button}
        type="button"
        className="header-button"
        aria-label={`Tema: ${atual.label}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <atual.Icon size={18} />
      </button>
      {open && (
        <div
          className="theme-list"
          role="menu"
          aria-label="Tema"
          onKeyDown={andarNaLista}
        >
          {temas.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              role="menuitemradio"
              aria-checked={id === theme}
              tabIndex={-1}
              onClick={() => {
                setTheme(id);
                fechar();
              }}
            >
              <Icon size={16} />
              {label}
              {id === theme && <Check size={15} className="theme-check" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// Diz qual seção está na tela, para o menu marcar o item certo
function useActiveSection(home: boolean, secao: string | null) {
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

  return home ? active : secao;
}

export function SiteHeader({
  theme,
  setTheme,
  home = true,
  secao = "discoveries",
}: {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  /** Fora da página inicial, os links do menu voltam para ela. */
  home?: boolean;
  /** Item marcado no menu fora da página inicial. As fichas são Descobertas. */
  secao?: string | null;
}) {
  const [aberto, setAberto] = useState<Aberto>(null);
  const menuOpen = aberto === "menu";
  const activeSection = useActiveSection(home, secao);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  // Tocar fora ou sair com o Tab fecha o menu, como já acontece na lista de tema
  useEffect(() => {
    if (!menuOpen) return;
    const fecharFora = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setAberto(null);
    };
    document.addEventListener("pointerdown", fecharFora);
    document.addEventListener("focusin", fecharFora);
    return () => {
      document.removeEventListener("pointerdown", fecharFora);
      document.removeEventListener("focusin", fecharFora);
    };
  }, [menuOpen]);

  return (
    <header
      ref={header}
      className="site-header"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (menuOpen) menuButton.current?.focus();
        setAberto(null);
      }}
      onBlur={({ currentTarget, relatedTarget }) => {
        // Com Tab, o foco saiu do cabeçalho: o menu não pode cobrir a página
        if (relatedTarget && !currentTarget.contains(relatedTarget))
          setAberto(null);
      }}
    >
      <div className="nav-shell">
        <Brand home={home} />

        <button
          ref={menuButton}
          type="button"
          className="header-button mobile-menu-button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setAberto(menuOpen ? null : "menu")}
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
              onClick={() => setAberto(null)}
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
            onClick={() => setAberto(null)}
            className="flex items-center gap-1.5 text-[#38bdf8] hover:text-[#38bdf8]/80 transition-colors"
          >
            <BriefcaseBusiness size={14} />
            Portfólio
            <ArrowUpRight size={12} className="opacity-70" />
          </a>
        </nav>

        <div className="nav-actions">
          <ThemeControl
            theme={theme}
            setTheme={setTheme}
            open={aberto === "tema"}
            setAberto={setAberto}
          />
          <a className="nav-cta" href={home ? "#discoveries" : "/#discoveries"}>
            Explorar ferramentas <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </header>
  );
}
