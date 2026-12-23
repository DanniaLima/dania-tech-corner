import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { FichaPagina } from "@/components/ficha-pagina";
import "@/components/ficha.css";
import "./not-found.css";

export const metadata: Metadata = {
  title: "Página não encontrada | Dannia Tech Corner",
  description: "Este endereço não existe no Dannia Tech Corner.",
};

export default function NotFound() {
  return (
    <FichaPagina secao={null}>
      <section className="ficha-hero nao-encontrada">
        <div className="hero-grid" aria-hidden="true" />
        <div className="ficha-wrap">
          <span className="section-kicker">ERRO 404</span>
          <h1>Essa página não existe.</h1>
          <p>
            O endereço pode ter mudado ou vindo com alguma letra errada. Busque
            a ferramenta que você queria ou volte ao início.
          </p>
          {/* Abre a página inicial já com o resultado da busca */}
          <form className="hero-search" action="/#discoveries">
            <Search size={18} aria-hidden="true" />
            <input
              name="busca"
              placeholder="Busque uma ferramenta..."
              aria-label="Buscar no catálogo de ferramentas"
            />
            <button type="submit" aria-label="Buscar">
              <ArrowRight size={17} />
            </button>
          </form>
          <div className="nao-encontrada-acoes">
            <a className="ficha-botao" href="/">
              <ArrowLeft size={15} /> Voltar ao início
            </a>
            <a className="text-link" href="/#discoveries">
              Ver todas as ferramentas
            </a>
          </div>
        </div>
      </section>
    </FichaPagina>
  );
}
