import { ArrowUpRight } from "lucide-react";
import { Brand } from "./brand";

export function SiteFooter({ home = true }: { home?: boolean }) {
  const base = home ? "" : "/";

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Brand home={home} />
        <p>
          Explore<span className="brand-dot">.</span> Learn
          <span className="brand-dot">.</span> Build
          <span className="brand-dot">.</span>
        </p>
        <div className="footer-links">
          <a href={`${base}#categories`}>Categorias</a>
          <a href={`${base}#discoveries`}>Descobertas</a>
          <a href={`${base}#about`}>Sobre o projeto</a>
          <a
            href="https://dannialima.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[#38bdf8] hover:text-[#38bdf8]/80"
          >
            Portfólio <ArrowUpRight size={12} />
          </a>
          <a
            href="https://dania-landing-page.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[#38bdf8] hover:text-[#38bdf8]/80"
          >
            Benessere <ArrowUpRight size={12} />
          </a>
          <a href="/privacidade">Privacidade</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Dannia Tech Corner</span>
        <span>
          Desenvolvido por{" "}
          <strong className="text-foreground">Dannia Lima</strong> com
          curiosidade <span className="footer-heart">✳</span>
        </span>
        <a href="#">Voltar ao topo ↑</a>
      </div>
      <p className="footer-marcas">
        Site pessoal e independente. Nomes e logos das ferramentas pertencem aos
        seus donos.
      </p>
    </footer>
  );
}
