import { FichaPagina } from "@/components/ficha-pagina";
import "@/components/ficha.css";
import { textos } from "@/conteudo/textos";
import { privacidade, type Idioma } from "@/lib/idiomas";
import "./privacidade.css";

const EMAIL = "limary.privacy@gmail.com"; // o mesmo da política do portfólio

export function Fora({
  href,
  aviso,
  children,
}: {
  href: string;
  /** Lido só pelo leitor de tela. */
  aviso: string;
  children: string;
}) {
  return (
    <a
      className="ficha-link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span className="sr-only"> ({aviso})</span>
    </a>
  );
}

export function Email() {
  return (
    <a className="ficha-link" href={`mailto:${EMAIL}`}>
      {EMAIL}
    </a>
  );
}

/** O topo é igual em todos os idiomas; o texto vem de pt.tsx, it.tsx... */
export function PaginaDePrivacidade({
  idioma,
  children,
}: {
  idioma: Idioma;
  children: React.ReactNode;
}) {
  const t = textos[idioma].privacidade;
  return (
    <FichaPagina idioma={idioma} caminhos={privacidade} secao={null}>
      <section className="ficha-hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="ficha-wrap privacidade-topo">
          <span className="section-kicker">{t.rotulo}</span>
          <h1>{t.titulo}</h1>
          <p>{t.atualizada}</p>
        </div>
      </section>

      <div className="ficha-wrap privacidade">{children}</div>
    </FichaPagina>
  );
}
