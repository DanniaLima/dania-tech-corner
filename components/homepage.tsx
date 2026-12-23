"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
import { MatrixBackground } from "./MatrixBackground"; // Importando o efeito
import { SiteFooter } from "./site-footer";
import { Logo } from "./logo";
import { SiteHeader } from "./site-header";
import { useLista } from "./use-lista";
import { useTheme } from "./use-theme";

const categories = [
  {
    name: "Developer Lab",
    detail: "Linguagens, frameworks e ferramentas para quem constrói.",
    icon: Code2,
    tone: "blue",
  },
  {
    name: "AI Universe",
    detail: "Inteligência artificial aplicada à criação e produtividade.",
    icon: Sparkles,
    tone: "violet",
  },
  {
    name: "Creative Studio",
    detail: "Design, vídeo e novas formas de expressão digital.",
    icon: Palette,
    tone: "pink",
  },
  {
    name: "Web & Infrastructure",
    detail: "A infraestrutura que mantém a web em movimento.",
    icon: Layers3,
    tone: "cyan",
  },
  {
    name: "WordPress Hub",
    detail: "O universo de criação e publicação com WordPress.",
    icon: Command,
    tone: "blue",
  },
  {
    name: "Learn & Play",
    detail: "Aprender tecnologia também pode ser divertido.",
    icon: Atom,
    tone: "amber",
  },
];

// url: a ficha da ferramenta, quando existir em conteudo/ferramentas
// (ex.: "/tools/vercel"), ou o site oficial.
// busca: palavras que não aparecem no cartão, mas que alguém digitaria.
// Só o que a ferramenta faz de verdade.
const tools = [
  {
    name: "Vercel",
    busca:
      "deploy publicar publicação publish hospedar hospedagem hosting colocar no ar site html github nextjs react frontend domínio grátis",
    url: "/tools/vercel",
    type: "Plataforma",
    category: "Web & Infrastructure",
    color: "vercel",
    mark: "▲",
    status: "Em uso",
    description: "Publica sites e aplicações web direto do GitHub.",
  },
  {
    name: "Supabase",
    busca:
      "banco de dados database sql postgresql postgres tabela login autenticação auth backend api grátis plataforma",
    url: "/tools/supabase",
    type: "Backend",
    category: "Web & Infrastructure",
    color: "supabase",
    mark: "S",
    status: "Em uso",
    description: "Um banco de dados na nuvem, já com painel e login prontos.",
  },
  {
    name: "WordPress",
    busca:
      "blog criar site plugin plugins tema temas elementor cms sem código no code loja página plataforma",
    url: "/tools/wordpress",
    type: "Publicação web",
    category: "WordPress Hub",
    color: "wordpress",
    mark: "W",
    status: "Testado",
    description: "Para montar um site e editar textos e imagens por um painel.",
  },
  {
    name: "Netlify",
    busca:
      "deploy publicar publicação publish hospedar hospedagem hosting colocar no ar site html github formulário form contato react frontend domínio grátis",
    url: "/tools/netlify",
    type: "Plataforma",
    category: "Web & Infrastructure",
    color: "netlify",
    mark: "N",
    status: "Em uso",
    description: "Põe o site no ar e guarda as mensagens do formulário.",
  },
  {
    name: "IntelliJ IDEA",
    busca:
      "java kotlin backend programar programação código code editor escrever código desenvolvimento",
    url: "https://www.jetbrains.com/idea/",
    type: "IDE",
    category: "Developer Lab",
    color: "intellij",
    mark: "IJ",
    status: "Em uso",
    description: "Editor de código completo, feito para Java e Kotlin.",
  },
  {
    name: "Spring Boot",
    busca:
      "java backend api servidor server programar programação código code aplicação aplicações",
    url: "https://spring.io/projects/spring-boot",
    type: "Framework",
    category: "Developer Lab",
    color: "spring",
    mark: "S",
    status: "Em uso",
    description: "Para criar o backend em Java com menos configuração.",
  },
  {
    name: "Bolt.new",
    busca:
      "inteligência artificial sem código no code criar site criar app aplicativo prompt gerar código aplicação aplicações",
    url: "https://bolt.new/",
    type: "AI builder",
    category: "AI Universe",
    color: "bolt",
    mark: "ϟ",
    status: "Testado",
    description: "Você descreve o que quer, e a IA monta o app no navegador.",
  },
  {
    name: "Lovable",
    busca:
      "inteligência artificial sem código no code criar site criar app aplicativo prompt gerar código aplicação aplicações",
    url: "https://lovable.dev/",
    type: "AI builder",
    category: "AI Universe",
    color: "lovable",
    mark: "L",
    status: "Testado",
    description: "Você conversa com a IA, e ela cria o site ou o aplicativo.",
  },
  {
    name: "Midjourney",
    busca:
      "imagem imagens image gerar imagem desenho ilustração arte foto criar imagem prompt inteligência artificial",
    url: "https://www.midjourney.com/",
    type: "Imagem",
    category: "Creative Studio",
    color: "midjourney",
    mark: "M",
    status: "Testado",
    description: "Cria imagens a partir do que você escreve.",
  },
  {
    name: "Canva",
    busca:
      "imagem imagens image logo post redes sociais instagram apresentação slides cartaz arte modelo template criar imagem plataforma",
    url: "https://www.canva.com/",
    type: "Design",
    category: "Creative Studio",
    color: "canva",
    mark: "C",
    status: "Testado",
    description:
      "Para fazer posts, apresentações e cartazes com modelos prontos.",
  },
  {
    name: "Flexbox Froggy",
    busca:
      "css layout alinhar jogo jogos game aprender aula exercício frontend iniciante estudar grátis",
    url: "https://flexboxfroggy.com/#pt-br",
    type: "Aprendizado",
    category: "Learn & Play",
    color: "froggy",
    mark: "F",
    status: "Testado",
    description:
      "Um jogo de levar sapos até as folhas para aprender CSS Flexbox.",
  },
  {
    name: "Runway",
    busca:
      "vídeos vídeo editar video gerar video inteligência artificial filme animação criar video prompt",
    url: "https://runway.com/",
    type: "Vídeo",
    category: "Creative Studio",
    color: "runway",
    mark: "R",
    status: "Testado",
    description: "Cria e edita vídeos com inteligência artificial.",
  },
];

// "inteligencia" encontra "inteligência"
function semAcento(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

// Palavras de ligação não decidem nada: "banco de dados" = "banco" + "dados"
const ligacao = new Set(
  "a o as os e de da do das dos em na um uma com para por que meu minha como".split(
    " ",
  ),
);

/** Todas as palavras digitadas precisam aparecer, em qualquer ordem. */
function combina(texto: string, busca: string) {
  // Quem busca "IA" também quer ver "AI" e "inteligência artificial"
  const onde = ` ${semAcento(texto).replace(/\bai\b|inteligencia artificial/g, "$& ia")}`;
  const palavras = semAcento(busca)
    .split(/[^a-z0-9.]+/)
    .filter(Boolean);
  const uteis = palavras.filter((palavra) => !ligacao.has(palavra));
  return (uteis.length > 0 ? uteis : palavras).every((palavra) =>
    // Palavra curta, como "IA" ou "git", só vale no começo de outra
    onde.includes(palavra.length < 4 ? ` ${palavra}` : palavra),
  );
}

// O que sugerir quando a busca não encontra nada
const sugestoes = ["deploy", "banco de dados", "imagem", "sem código"];

function toolsIn(name: string) {
  return tools.filter((tool) => tool.category === name).length;
}

function categoryCount(name: string) {
  const total = toolsIn(name);
  return `${total.toString().padStart(2, "0")} ${total === 1 ? "ferramenta" : "ferramentas"}`;
}

function Typewriter() {
  const fullText = "Explore o futuro.\nConstrua o que\nvem.";
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const typingSpeed = 40;
  const deletingSpeed = 20;
  const pause = 1000;

  useEffect(() => {
    // Quem pede menos movimento já vê o título pronto
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrentText(fullText);
      return;
    }
    let timeout: NodeJS.Timeout;

    const handleType = () => {
      if (!isDeleting && currentIndex === fullText.length) {
        timeout = setTimeout(() => setIsDeleting(true), pause);
      } else if (isDeleting && currentIndex === 0) {
        setIsDeleting(false);
        timeout = setTimeout(() => {}, 500);
      } else {
        const nextIndex = isDeleting ? currentIndex - 1 : currentIndex + 1;
        setCurrentIndex(nextIndex);
        setCurrentText(fullText.substring(0, nextIndex));
        timeout = setTimeout(
          handleType,
          isDeleting ? deletingSpeed : typingSpeed,
        );
      }
    };

    timeout = setTimeout(handleType, 100);
    return () => clearTimeout(timeout);
  }, [currentIndex, isDeleting]);

  const lines = currentText.split("\n");

  return (
    <span className="relative block">
      <span className="invisible flex flex-col pointer-events-none">
        <span className="text-foreground">Explore o futuro.</span>
        <span className="highlight">Construa o que</span>
        <span className="highlight">vem.</span>
      </span>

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
    </span>
  );
}

function Reveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out focus-within:translate-y-0 focus-within:opacity-100 focus-within:delay-0! focus-within:duration-150 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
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

function ToolCard({ tool }: { tool: (typeof tools)[number] }) {
  const external = tool.url.startsWith("http");

  return (
    <a
      className="tool-card h-full"
      href={tool.url}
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
        {external ? "Site oficial" : "Ver ficha"}
        {external && <span className="sr-only"> (abre em nova aba)</span>}
        {external ? <ArrowUpRight size={15} /> : <ArrowRight size={15} />}
      </span>
      <div className="tool-card-bottom">
        <span className="tool-category">{tool.category}</span>
        <span
          className={`status status-${tool.status === "Em uso" ? "active" : tool.status === "Testado" ? "tested" : "research"}`}
        >
          <span />
          {tool.status}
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
}: {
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
        Categoria: {atual.label} <span>{atual.total}</span>
        <ChevronDown size={17} />
      </button>
      {open && (
        <div
          className="theme-list"
          role="menu"
          aria-label="Categoria"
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
}: {
  category: string | null;
  setCategory: (category: string | null) => void;
  found: typeof tools;
  query: string;
  clearQuery: () => void;
}) {
  // Com busca, cada número conta só o que a busca encontrou
  const options = [
    { label: "Todas", value: null, total: found.length },
    ...categories.map(({ name }) => ({
      label: name,
      value: name,
      total: found.filter((tool) => tool.category === name).length,
    })),
  ];

  return (
    <div
      className="catalog-filter"
      role="group"
      aria-label="Filtrar ferramentas por categoria"
    >
      {query && (
        <button
          type="button"
          className="busca-atual"
          onClick={clearQuery}
          aria-label={`Limpar busca por ${query}`}
        >
          <b>“{query}”</b> <X size={14} />
        </button>
      )}
      <CategoryMenu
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

export function HomePage() {
  const [theme, setTheme] = useTheme();
  const [texto, setQuery] = useState("");
  const query = texto.trim(); // só espaços não é busca
  const [category, setCategory] = useState<string | null>(null);
  const [todas, setTodas] = useState(false);
  const grade = useRef<HTMLDivElement>(null);

  const found = useMemo(
    () =>
      tools.filter((tool) =>
        combina(
          `${tool.name} ${tool.type} ${tool.category} ${tool.description} ${tool.busca}`,
          query,
        ),
      ),
    [query],
  );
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

  return (
    <main>
      <SiteHeader theme={theme} setTheme={setTheme} />

      <section className="hero relative" id="home">
        {/* O EFEITO MATRIX ENTRA AQUI */}
        <MatrixBackground theme={theme} />

        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-inner relative z-10">
          {" "}
          {/* z-10 garante que o texto fica na frente */}
          <div className="hero-copy">
            <div className="eyebrow animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
              <span className="eyebrow-dot" /> UM LABORATÓRIO DE DESCOBERTAS
              DIGITAIS
            </div>

            <h1 className="animate-in fade-in duration-700 delay-200">
              <Typewriter />
            </h1>

            <p className="hero-description animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
              Um espaço para explorar tecnologias, conhecer ferramentas e
              encontrar inspiração para o próximo projeto.
            </p>
            <form
              className="hero-search animate-in fade-in slide-in-from-bottom-8 duration-700 delay-400"
              onSubmit={(event) => {
                event.preventDefault();
                document
                  .getElementById("discoveries")
                  ?.scrollIntoView({ behavior: "smooth" });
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
                placeholder="Busque ferramentas, ideias, tecnologias..."
                aria-label="Buscar no catálogo de ferramentas"
              />
              <kbd>↵</kbd>
              <button type="submit" aria-label="Buscar">
                <ArrowRight size={17} />
              </button>
            </form>
            <div className="hero-note animate-in fade-in duration-1000 delay-500">
              <span className="note-avatars">
                <i>D</i>
                <i>T</i>
                <i>C</i>
              </span>
              <span>Curadoria independente, feita com curiosidade.</span>
            </div>
          </div>
          <div
            className="hero-art"
            role="img"
            aria-label="Ilustração abstrata de um laboratório digital"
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
          <span>DESCUBRA</span>
          <ArrowDown size={13} />
        </a>
      </section>

      <section className="section categories-section" id="categories">
        <Reveal>
          <div className="section-heading">
            <div>
              <span className="section-kicker">MAPA DE EXPLORAÇÃO</span>
              <h2>Um universo de possibilidades.</h2>
              <p>Encontre seu próximo ponto de partida.</p>
            </div>
            <a className="text-link" href="#discoveries" onClick={showAll}>
              Ver todas as ferramentas <ArrowRight size={15} />
            </a>
          </div>
        </Reveal>
        <div className="category-grid">
          {categories.map(({ name, detail, icon: Icon, tone }, index) => (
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
                <p>{detail}</p>
                <div className="category-footer">
                  <span>{categoryCount(name)}</span>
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
              <span className="section-kicker">CURIOSIDADE EM AÇÃO</span>
              <h2>
                {query
                  ? "Resultados da busca."
                  : category
                    ? `${category}.`
                    : "Descobertas recentes."}
              </h2>
              <p aria-live="polite">
                {query
                  ? `${results.length} ${results.length === 1 ? "ferramenta encontrada" : "ferramentas encontradas"} para “${query}”${category ? ` em ${category}` : ""}`
                  : (categories.find(({ name }) => name === category)?.detail ??
                    "Ferramentas e tecnologias no nosso radar.")}
              </p>
            </div>
            <span className="catalog-count">
              <span className="live-dot" />{" "}
              {tools.length.toString().padStart(2, "0")} FERRAMENTAS NO CATÁLOGO
            </span>
          </div>
        </Reveal>

        <CatalogFilter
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
                <ToolCard tool={tool} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Search size={22} />
            {category && found.length > 0 ? (
              <>
                <p>
                  Nada em {category}, mas há {found.length}{" "}
                  {found.length === 1 ? "resultado" : "resultados"} em outras
                  categorias.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory(null);
                    focarTodas();
                  }}
                >
                  Buscar em todas
                </button>
              </>
            ) : (
              <>
                <p>
                  Ainda não tenho nenhuma ferramenta para “{query}”. Experimente
                  uma destas buscas:
                </p>
                <div className="sugestoes">
                  {sugestoes.map((sugestao) => (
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
                  Ver todas as ferramentas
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
            Ver todas as {tools.length} <ArrowDown size={15} />
          </button>
        )}
        <Reveal>
          <div className="catalog-footnote">
            <span>
              <Check size={14} /> Conteúdo em curadoria contínua
            </span>
            <span>
              As classificações refletem o estágio da nossa exploração.
            </span>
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
              <span className="section-kicker">A IDEIA POR TRÁS DO LAB</span>
              <h2>
                Tecnologia não é só o que existe.
                <br />
                <span>É o que você pode criar com ela.</span>
              </h2>
              <p>
                Sou a Dannia Lima, brasileira na Itália e desenvolvedora web
                júnior, em formação contínua. Quando decidi entrar nessa área,
                senti falta de uma base sólida. Tive que buscar cada coisa em um
                lugar diferente, e foi difícil. Por isso vou construindo aqui,
                aos poucos, o meu próprio guia, e compartilho o que vou
                aprendendo.
              </p>
              <p>
                Todo mundo fala de IA, só que também precisamos entender a
                estrutura por trás do que vemos online. É como uma casa: não dá
                para levantar as paredes e esperar que ela seja segura sem antes
                analisar o terreno e a fundação.
              </p>
              <a
                className="text-link manifesto-link"
                href="https://dannialima.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Conhecer meu portfólio
                <span className="sr-only"> (abre em nova aba)</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <SiteFooter />
    </main>
  );
}
