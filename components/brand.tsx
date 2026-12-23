import { textos } from "@/conteudo/textos";
import { inicio, type Idioma } from "@/lib/idiomas";

export function Brand({ home, idioma }: { home: boolean; idioma: Idioma }) {
  return (
    <a
      href={home ? "#home" : inicio[idioma]}
      className="brand group flex items-center gap-3"
      aria-label={textos[idioma].cabecalho.marca}
    >
      <div className="scale-[1.3] origin-left transition-transform group-hover:scale-[1.35] mr-1">
        <span className="brand-symbol">
          <span />
          <span />
          <span />
          <span />
        </span>
      </div>
      <div className="flex flex-col justify-center">
        <span className="text-[18px] font-extrabold text-foreground leading-none tracking-tight">
          Dannia<span className="brand-dot">.</span>
        </span>
        <span className="text-[10px] font-bold leading-none uppercase tracking-widest mt-1">
          <span className="text-(--accent)">Tech</span>{" "}
          <span className="text-foreground/60 in-data-[theme=light]:text-foreground/70">
            Corner
          </span>
        </span>
      </div>
    </a>
  );
}
