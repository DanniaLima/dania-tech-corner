import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { textos } from "@/conteudo/textos";
import { inicio, type Idioma } from "@/lib/idiomas";
import { FichaPagina } from "./ficha-pagina";
import "./ficha.css";
import "./nao-encontrada.css";

export function NaoEncontrada({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma].naoEncontrada;
  const lista = `${inicio[idioma]}#discoveries`;
  return (
    <FichaPagina idioma={idioma} caminhos={inicio} secao={null}>
      <section className="ficha-hero nao-encontrada">
        <div className="hero-grid" aria-hidden="true" />
        <div className="ficha-wrap">
          <span className="section-kicker">{t.rotulo}</span>
          <h1>{t.titulo}</h1>
          <p>{t.texto}</p>
          {/* Abre a página inicial já com o resultado da busca */}
          <form className="hero-search" action={lista}>
            <Search size={18} aria-hidden="true" />
            <input
              name="busca"
              placeholder={t.campo}
              aria-label={textos[idioma].abertura.campoNome}
            />
            <button type="submit" aria-label={textos[idioma].abertura.buscar}>
              <ArrowRight size={17} />
            </button>
          </form>
          <div className="nao-encontrada-acoes">
            <a className="ficha-botao" href={inicio[idioma]}>
              <ArrowLeft size={15} /> {t.voltar}
            </a>
            <a className="text-link" href={lista}>
              {textos[idioma].categorias.verTodas}
            </a>
          </div>
        </div>
      </section>
    </FichaPagina>
  );
}
