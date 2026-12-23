export function Brand({ home }: { home: boolean }) {
  return (
    <a
      href={home ? "#home" : "/"}
      className="brand group flex items-center gap-3"
      aria-label="Dannia Tech Corner — início"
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
