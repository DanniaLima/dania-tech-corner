import { ArrowUpRight } from "lucide-react";
import { textos } from "@/conteudo/textos";
import { inicio, privacidade, type Idioma } from "@/lib/idiomas";
import { Brand } from "./brand";

export function SiteFooter({
  idioma,
  home = true,
}: {
  idioma: Idioma;
  home?: boolean;
}) {
  const t = textos[idioma].rodape;
  const base = home ? "" : inicio[idioma];

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Brand idioma={idioma} home={home} />
        <p>
          Explore<span className="brand-dot">.</span> Learn
          <span className="brand-dot">.</span> Build
          <span className="brand-dot">.</span>
        </p>
        <div className="footer-links">
          <a href={`${base}#categories`}>{t.categorias}</a>
          <a href={`${base}#discoveries`}>{t.descobertas}</a>
          <a href={`${base}#about`}>{t.sobre}</a>
          <a
            href="https://dannialima.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[#38bdf8] hover:text-[#38bdf8]/80"
          >
            {t.portfolio} <ArrowUpRight size={12} />
          </a>
          <a
            href="https://dania-landing-page.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[#38bdf8] hover:text-[#38bdf8]/80"
          >
            Benessere <ArrowUpRight size={12} />
          </a>
          <a href={privacidade[idioma]}>{t.privacidade}</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Dannia Tech Corner</span>
        <span>
          {t.feitoPor[0]}{" "}
          <strong className="text-foreground">Dannia Lima</strong>{" "}
          {t.feitoPor[1]} <span className="footer-heart">✳</span>
        </span>
        <a href="#">{t.topo} ↑</a>
      </div>
      <p className="footer-marcas">{t.marcas}</p>
    </footer>
  );
}
