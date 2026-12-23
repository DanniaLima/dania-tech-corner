"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Atom,
  Braces,
  Check,
  ChevronDown,
  Code2,
  Command,
  Layers3,
  Palette,
  Search,
  Sparkles,
  WandSparkles,
  X,
} from "lucide-react";
import { catalogo, type Ferramenta } from "@/conteudo/catalogo";
import type { EnderecoDaFicha } from "@/conteudo/ferramentas";
import { textos } from "@/conteudo/textos";
import { inicio, type Idioma } from "@/lib/idiomas";
import { MatrixBackground } from "./MatrixBackground"; // Importando o efeito
import { SiteFooter } from "./site-footer";
import { Logo } from "./logo";
import { SiteHeader } from "./site-header";
import { useLista } from "./use-lista";
import { useTheme } from "./use-theme";

const categories = [
  {
    name: "Developer Lab",
    icon: Code2,
    tone: "blue",
  },
  {
    name: "AI Universe",
    icon: Sparkles,
    tone: "violet",
  },
  {
    name: "Creative Studio",
    icon: Palette,
    tone: "pink",
  },
  {
    name: "Web & Infrastructure",
    icon: Layers3,
    tone: "cyan",
  },
  {
    name: "WordPress Hub",
    icon: Command,
    tone: "blue",
  },
  {
    name: "Learn & Play",
    icon: Atom,
    tone: "amber",
  },
];

// "inteligencia" encontra "inteligência"
function semAcento(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

/** Todas as palavras digitadas precisam aparecer, em qualquer ordem. */
function combina(texto: string, busca: string, ligacao: string[]) {
  // Quem busca "IA" também quer ver "AI" e "inteligência artificial".
  // Só "AI" em maiúsculas: em italiano, "ai" é uma palavra comum
  const comIa = texto.replace(
    /\bAI\b|[Ii]ntelig[eê]ncia artificial|[Ii]ntelligenza artificiale/g,
    "$& IA AI",
  );
  const onde = ` ${semAcento(comIa)}`;
  // Aceita "bolt.new", "c++" e "c#". Outros símbolos só separam as palavras
  const palavras =
    semAcento(busca).match(/[a-z0-9]+(?:\.[a-z0-9]+)*(?:\+\+|#)?/g) ?? [];
  // Só símbolos, como "%": não há o que procurar. Sem busca, aparece tudo
  if (palavras.length === 0) return busca === "";
  const uteis = palavras.filter((palavra) => !ligacao.includes(palavra));
  // Só "ferramentas", por exemplo, não escolhe nenhuma: aparecem todas
  return uteis.every((palavra) =>
    // Palavra curta, como "IA" ou "git", só vale no começo de outra
    onde.includes(palavra.length < 4 ? ` ${palavra}` : palavra),
  );
}

/**
 * Escreve o título uma vez e deixa a frase na tela. O leitor de tela recebe a
 * frase inteira desde o começo.
 */
function Typewriter({ linhas }: { linhas: string[] }) {
  const fullText = linhas.join("\n");
  // Quantas letras já aparecem. null: a digitação ainda não começou
  const [letras, setLetras] = useState<number | null>(null);
  const molde = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // O JavaScript demorou e o globals.css já mostrou o título: fica como está
    if (
      molde.current &&
      getComputedStyle(molde.current).visibility !== "hidden"
    )
      return;
    // Quem pede menos movimento já vê o título pronto
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLetras(fullText.length);
      return;
    }
    let atual = 0;
    setLetras(0);
    const digitar = setInterval(() => {
      atual++;
      setLetras(atual);
      if (atual >= fullText.length) clearInterval(digitar);
    }, 40);
    return () => clearInterval(digitar);
  }, [fullText]);

  const lines = fullText.slice(0, letras ?? 0).split("\n");

  return (
    <>
      <span className="sr-only">{linhas.join(" ")}</span>
      <span className="relative block" aria-hidden="true">
        {/* Guarda o espaço do título, para a página não pular */}
        <span
          ref={molde}
          className={`titulo-molde flex flex-col pointer-events-none ${letras === null ? "" : "digitando"}`}
        >
          {linhas.map((linha, index) => (
            <span
              key={linha}
              className={index === 0 ? "text-foreground" : "highlight"}
            >
              {linha}
            </span>
          ))}
        </span>

        {letras !== null && (
          <span className="absolute inset-0 flex flex-col">
            {lines.map((line, index) => {
              const isLastLine = index === lines.length - 1;

              return (
                <span
                  key={index}
                  className={`${index === 0 ? "text-foreground" : "highlight"} whitespace-pre-wrap`}
                >
                  {line}
                  {isLastLine && (
                    <span className="inline-block w-1 h-[1em] bg-[#4f7cff] ml-1 animate-pulse align-middle" />
                  )}
                </span>
              );
            })}
          </span>
        )}
      </span>
    </>
  );
}

const semAssinatura = () => () => {};

/**
 * Faz o conteúdo surgir ao rolar. Ele já vem visível do servidor e só é
 * escondido aqui, fora da tela: se o JavaScript não carregar, tudo aparece.
 */
function Reveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  // Verdadeiro só na abertura da página. Um cartão que entra depois, pelo
  // filtro ou pela busca, já nasce escondido e surge
  const abrindo = useSyncExternalStore(
    semAssinatura,
    () => false,
    () => true,
  );
  const [fase, setFase] = useState<"pronto" | "escondido" | "surgindo">(
    abrindo ? "pronto" : "escondido",
  );
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const caixa = ref.current;
    if (!caixa) return;
    // O que já está na tela ao abrir não pisca
    if (
      caixa.dataset.fase === "pronto" &&
      caixa.getBoundingClientRect().top < window.innerHeight
    )
      return;
    setFase("escondido");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFase("surgindo");
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(caixa);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-fase={fase}
      className={`focus-within:translate-y-0 focus-within:opacity-100 focus-within:delay-0! focus-within:duration-150 ${
        fase === "escondido"
          ? "opacity-0 translate-y-10"
          : "opacity-100 translate-y-0"
      } ${fase === "pronto" ? "" : "transition-all duration-700 ease-out"}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// No toque não existe passar o mouse: o contorno acende no cartão que
// está no meio da tela. No computador, nada muda.
function useCenteredCard(cards: unknown) {
  useEffect(() => {
    const touch = window.matchMedia(
      "(max-width: 1100px), (hover: none), (pointer: coarse)",
    );
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) =>
          target.classList.toggle("is-centered", isIntersecting),
        ),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    const update = () => {
      const all = document.querySelectorAll(".category-card, .tool-card");
      observer.disconnect();
      all.forEach((card) => {
        card.classList.remove("is-centered");
        if (touch.matches) observer.observe(card);
      });
    };

    update();
    touch.addEventListener("change", update);
    return () => {
      touch.removeEventListener("change", update);
      observer.disconnect();
    };
  }, [cards]);
}

function ToolCard({
  tool,
  ficha,
  idioma,
}: {
  tool: Ferramenta;
  ficha?: EnderecoDaFicha;
  idioma: Idioma;
}) {
  const t = textos[idioma];
  const external = !ficha;

  return (
    <a
      className="tool-card h-full"
      href={ficha?.url ?? tool.site}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      <div className="tool-card-top">
        <Logo cor={tool.color} marca={tool.mark} />
        <span className="tool-type">{tool.type}</span>
      </div>
      <h3>{tool.name}</h3>
      <p>{tool.description}</p>
      <span className="tool-link">
        {external
          ? t.siteOficial
          : ficha.emPortugues
            ? t.catalogo.fichaEmPortugues
            : t.catalogo.verFicha}
        {external && <span className="sr-only"> ({t.novaAba})</span>}
        {external ? <ArrowUpRight size={15} /> : <ArrowRight size={15} />}
      </span>
      <div className="tool-card-bottom">
        <span className="tool-category">{tool.category}</span>
        <span
          className={`status status-${tool.status === "Em uso" ? "active" : tool.status === "Testado" ? "tested" : "research"}`}
        >
          <span />
          {t.status[tool.status]}
        </span>
      </div>
    </a>
  );
}

type Opcao = { label: string; value: string | null; total: number };

// No celular, os botões de categoria viram um só, que abre a lista
function CategoryMenu({
  options,
  category,
  setCategory,
  nome,
}: {
  nome: string;
  options: Opcao[];
  category: string | null;
  setCategory: (category: string | null) => void;
}) {
  const [open, setOpen] = useState(false);
  const { box, button, fechar, andarNaLista } = useLista(open, setOpen);
  const atual = options.find(({ value }) => value === category) ?? options[0];

  return (
    <div className="category-menu" ref={box}>
      <button
        ref={button}
        id="menu-categorias"
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {nome}: {atual.label} <span>{atual.total}</span>
        <ChevronDown size={17} />
      </button>
      {open && (
        <div
          className="theme-list"
          role="menu"
          aria-label={nome}
          onKeyDown={andarNaLista}
        >
          {options.map(({ label, value, total }) => (
            <button
              key={label}
              type="button"
              role="menuitemradio"
              aria-checked={value === category}
              tabIndex={-1}
              onClick={() => {
                setCategory(value);
                fechar();
              }}
            >
              {label} <span>{total}</span>
              {value === category && (
                <Check size={15} className="theme-check" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Guarda busca, categoria e "Ver todas" no endereço (?busca=...). Assim, quem
 * abre uma ficha e volta encontra a lista como deixou.
 */
function useListaNoEndereco(
  {
    query,
    category,
    todas,
  }: { query: string; category: string | null; todas: boolean },
  {
    setQuery,
    setCategory,
    setTodas,
  }: {
    setQuery: (query: string) => void;
    setCategory: (category: string | null) => void;
    setTodas: (todas: boolean) => void;
  },
) {
  const [lido, setLido] = useState(false);

  useEffect(() => {
    const guardado = new URLSearchParams(window.location.search);
    const nome = guardado.get("categoria");
    setQuery(guardado.get("busca") ?? "");
    setCategory(categories.some(({ name }) => name === nome) ? nome : null);
    setTodas(guardado.has("todas"));
    setLido(true);
  }, [setQuery, setCategory, setTodas]);

  useEffect(() => {
    if (!lido) return;
    // Espera a pessoa parar de digitar
    const espera = setTimeout(() => {
      const url = new URL(window.location.href);
      const guardar = (nome: string, valor: string | null) =>
        valor
          ? url.searchParams.set(nome, valor)
          : url.searchParams.delete(nome);
      guardar("busca", query);
      guardar("categoria", category);
      guardar("todas", todas ? "1" : null);
      if (url.href !== window.location.href)
        window.history.replaceState(null, "", url);
    }, 150);
    return () => clearTimeout(espera);
  }, [lido, query, category, todas]);
}

function CatalogFilter({
  category,
  setCategory,
  found,
  query,
  clearQuery,
  idioma,
}: {
  idioma: Idioma;
  category: string | null;
  setCategory: (category: string | null) => void;
  found: Ferramenta[];
  query: string;
  clearQuery: () => void;
}) {
  const t = textos[idioma].catalogo;
  // Com busca, cada número conta só o que a busca encontrou
  const options = [
    { label: t.todas, value: null, total: found.length },
    ...categories.map(({ name }) => ({
      label: name,
      value: name,
      total: found.filter((tool) => tool.category === name).length,
    })),
  ];

  return (
    <div className="catalog-filter" role="group" aria-label={t.filtrar}>
      {query && (
        <button
          type="button"
          className="busca-atual"
          onClick={clearQuery}
          aria-label={t.limpar(query)}
        >
          <b>“{query}”</b> <X size={14} />
        </button>
      )}
      <CategoryMenu
        nome={t.categoria}
        options={options}
        category={category}
        setCategory={setCategory}
      />
      {options.map(({ label, value, total }) => (
        <button
          key={label}
          id={value ? undefined : "filtro-todas"}
          type="button"
          className="categoria"
          aria-pressed={category === value}
          onClick={() => setCategory(value)}
        >
          {label} <span>{total}</span>
        </button>
      ))}
    </div>
  );
}

export function HomePage({
  idioma,
  fichas,
}: {
  idioma: Idioma;
  /** Endereço de cada ficha pronta, pelo slug. */
  fichas: Record<string, EnderecoDaFicha>;
}) {
  const t = textos[idioma];
  const tools = catalogo[idioma];
  const [theme, setTheme] = useTheme();
  const [texto, setQuery] = useState("");
  const query = texto.trim(); // só espaços não é busca
  const [category, setCategory] = useState<string | null>(null);
  const [todas, setTodas] = useState(false);
  const grade = useRef<HTMLDivElement>(null);

  const found = useMemo(() => {
    const ligacao = t.catalogo.ligacao.split(" ");
    return tools.filter((tool) =>
      combina(
        `${tool.name} ${tool.type} ${tool.category} ${tool.description} ${tool.busca}`,
        query,
        ligacao,
      ),
    );
  }, [query, tools, t]);
  const results = useMemo(
    () => found.filter((tool) => !category || tool.category === category),
    [found, category],
  );
  useListaNoEndereco(
    { query, category, todas },
    { setQuery, setCategory, setTodas },
  );
  // Só a lista completa é encurtada, e só no celular (globals.css)
  const encurtar = !todas && !query && !category;
  const showAll = () => {
    setTodas(true);
    setQuery("");
    setCategory(null);
  };
  // O botão clicado some da tela: o foco passa para o filtro. Dos dois,
  // só um está visível, e o escondido não recebe foco.
  const focarTodas = () =>
    ["filtro-todas", "menu-categorias"].forEach((id) =>
      document.getElementById(id)?.focus(),
    );
  useCenteredCard(results);
  const contagem = (categoria: string) => {
    const total = tools.filter((tool) => tool.category === categoria).length;
    return `${total.toString().padStart(2, "0")} ${t.categorias.ferramentas(total)}`;
  };

  return (
    <main>
      <SiteHeader
        idioma={idioma}
        caminhos={inicio}
        theme={theme}
        setTheme={setTheme}
      />

      <section className="hero relative" id="home">
        {/* O EFEITO MATRIX ENTRA AQUI */}
        <MatrixBackground theme={theme} />

        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-inner relative z-10">
          {" "}
          {/* z-10 garante que o texto fica na frente */}
          <div className="hero-copy">
            <div className="eyebrow animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
              <span className="eyebrow-dot" /> {t.abertura.rotulo}
            </div>

            <h1 className="animate-in fade-in duration-700 delay-200">
              <Typewriter linhas={t.abertura.titulo} />
            </h1>

            <p className="hero-description animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
              {t.abertura.descricao}
            </p>
            <form
              className="hero-search animate-in fade-in slide-in-from-bottom-8 duration-700 delay-400"
              onSubmit={(event) => {
                event.preventDefault();
                // Quem prefere menos movimento vai direto, sem a página deslizar
                const menosMovimento = window.matchMedia(
                  "(prefers-reduced-motion: reduce)",
                ).matches;
                document.getElementById("discoveries")?.scrollIntoView({
                  behavior: menosMovimento ? "auto" : "smooth",
                });
              }}
            >
              <Search size={18} aria-hidden="true" />
              <input
                value={texto}
                onChange={(event) => {
                  const novo = event.target.value;
                  setQuery(novo);
                  // Busca nova procura em todas as categorias
                  if (novo.trim() && novo.trim() !== query) setCategory(null);
                }}
                placeholder={t.abertura.campo}
                aria-label={t.abertura.campoNome}
              />
              <kbd>↵</kbd>
              <button type="submit" aria-label={t.abertura.buscar}>
                <ArrowRight size={17} />
              </button>
            </form>
            <div className="hero-note animate-in fade-in duration-1000 delay-500">
              <span className="note-avatars">
                <i>D</i>
                <i>T</i>
                <i>C</i>
              </span>
              <span>{t.abertura.nota}</span>
            </div>
          </div>
          <div
            className="hero-art"
            role="img"
            aria-label={t.abertura.ilustracao}
          >
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two animate-spin-slow" />
            <div className="orbit orbit-three" />
            <div className="art-center animate-pulse-glow">
              <div className="center-grid" />
              <Braces size={42} strokeWidth={1.4} />
              <span className="center-label">
                DIGITAL
                <br />
                LAB
              </span>
            </div>
            <div className="orbit-node node-one animate-float">
              <Code2 size={17} />
            </div>
            <div className="orbit-node node-two animate-float-delayed">
              <Sparkles size={18} />
            </div>
            <div className="orbit-node node-three animate-float">
              <Layers3 size={17} />
            </div>
            <div className="orbit-node node-four animate-float-delayed">
              <WandSparkles size={17} />
            </div>
            <span className="art-coordinate coordinate-one">
              42° 21&apos; 07.2&quot; N
            </span>
            <span className="art-coordinate coordinate-two">
              DIGITAL FRONTIER / 001
            </span>
            <span className="art-cross cross-one">+</span>
            <span className="art-cross cross-two">+</span>
          </div>
        </div>
        <a
          href="#categories"
          className="scroll-cue z-10 animate-in fade-in duration-1000 delay-700"
        >
          <span>{t.abertura.descubra}</span>
          <ArrowDown size={13} />
        </a>
      </section>

      <section className="section categories-section" id="categories">
        <Reveal>
          <div className="section-heading">
            <div>
              <span className="section-kicker">{t.categorias.rotulo}</span>
              <h2>{t.categorias.titulo}</h2>
              <p>{t.categorias.texto}</p>
            </div>
            <a className="text-link" href="#discoveries" onClick={showAll}>
              {t.categorias.verTodas} <ArrowRight size={15} />
            </a>
          </div>
        </Reveal>
        <div className="category-grid">
          {categories.map(({ name, icon: Icon, tone }, index) => (
            <Reveal key={name} delay={index * 100}>
              <a
                className="category-card h-full block"
                href="#discoveries"
                onClick={() => {
                  setQuery("");
                  setCategory(name);
                }}
              >
                <div className={`category-icon ${tone}`}>
                  <Icon size={19} strokeWidth={1.7} />
                </div>
                <span className="category-index">0{index + 1}</span>
                <h3>{name}</h3>
                <p>{t.categorias.detalhes[name]}</p>
                <div className="category-footer">
                  <span>{contagem(name)}</span>
                  <ArrowUpRight size={15} />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section discoveries-section" id="discoveries">
        <Reveal>
          <div className="section-heading">
            <div>
              <span className="section-kicker">{t.catalogo.rotulo}</span>
              <h2>
                {query
                  ? t.catalogo.tituloBusca
                  : category
                    ? `${category}.`
                    : t.catalogo.titulo}
              </h2>
              <p aria-live="polite">
                {query
                  ? t.catalogo.encontradas(results.length, query, category)
                  : category
                    ? t.categorias.detalhes[category]
                    : t.catalogo.texto}
              </p>
            </div>
            <span className="catalog-count">
              <span className="live-dot" />{" "}
              {tools.length.toString().padStart(2, "0")} {t.catalogo.total}
            </span>
          </div>
        </Reveal>

        <CatalogFilter
          idioma={idioma}
          category={category}
          setCategory={setCategory}
          found={found}
          query={query}
          clearQuery={() => {
            setQuery("");
            focarTodas();
          }}
        />

        {results.length > 0 ? (
          <div
            ref={grade}
            className={encurtar ? "tool-grid so-algumas" : "tool-grid"}
          >
            {results.map((tool, index) => (
              <Reveal key={tool.name} delay={(index % 3) * 100}>
                <ToolCard
                  tool={tool}
                  ficha={tool.ficha ? fichas[tool.ficha] : undefined}
                  idioma={idioma}
                />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Search size={22} />
            {category && found.length > 0 ? (
              <>
                <p>{t.catalogo.nadaNaCategoria(category, found.length)}</p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory(null);
                    focarTodas();
                  }}
                >
                  {t.catalogo.buscarEmTodas}
                </button>
              </>
            ) : (
              <>
                <p>{t.catalogo.nada(query)}</p>
                <div className="sugestoes">
                  {t.catalogo.sugestoes.map((sugestao) => (
                    <button
                      key={sugestao}
                      type="button"
                      onClick={() => {
                        setQuery(sugestao);
                        setCategory(null);
                        focarTodas();
                      }}
                    >
                      {sugestao}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    showAll();
                    focarTodas();
                  }}
                >
                  {t.categorias.verTodas}
                </button>
              </>
            )}
          </div>
        )}
        {encurtar && (
          <button
            type="button"
            className="ver-todas"
            onClick={() => {
              setTodas(true);
              // O foco segue para a primeira que apareceu
              requestAnimationFrame(() =>
                grade.current
                  ?.querySelectorAll<HTMLElement>(".tool-card")[6]
                  ?.focus({ preventScroll: true }),
              );
            }}
          >
            {t.catalogo.verTodas(tools.length)} <ArrowDown size={15} />
          </button>
        )}
        <Reveal>
          <div className="catalog-footnote">
            <span>
              <Check size={14} /> {t.catalogo.curadoria}
            </span>
            <span>{t.catalogo.classificacoes}</span>
          </div>
        </Reveal>
      </section>

      <section className="manifesto" id="about">
        <Reveal>
          <div className="manifesto-inner">
            <div className="manifesto-symbol">
              <Sparkles size={21} />
            </div>
            <div>
              <span className="section-kicker">{t.sobre.rotulo}</span>
              <h2>
                {t.sobre.titulo}
                <br />
                <span>{t.sobre.destaque}</span>
              </h2>
              {t.sobre.paragrafos.map((paragrafo) => (
                <p key={paragrafo}>{paragrafo}</p>
              ))}
              <a
                className="text-link manifesto-link"
                href="https://dannialima.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.sobre.portfolio}
                <span className="sr-only"> ({t.novaAba})</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <SiteFooter idioma={idioma} />
    </main>
  );
}
