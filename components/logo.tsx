/* Logos oficiais, sem mudar cor nem desenho. "2" = um arquivo para cada tema.
   Spring não permite o uso do logo, e o Canva não deixa claro: ficam com a letra. */
const logos: Record<string, 1 | 2> = {
  figma: 1,
  github: 2,
  intellij: 1,
  lovable: 1,
  midjourney: 2,
  netlify: 2,
  runway: 2,
  supabase: 1,
  vercel: 2,
  vscode: 1,
  wordpress: 2,
};

/** Decorativo: o nome da ferramenta está sempre escrito ao lado. */
export function Logo({
  cor,
  marca,
  className = "",
}: {
  cor: string;
  marca: string;
  className?: string;
}) {
  const arquivos = logos[cor];
  return (
    <div
      className={`tool-mark ${arquivos ? "com-logo" : cor} ${className}`}
      aria-hidden="true"
    >
      {!arquivos && marca}
      {arquivos === 1 && <img src={`/logos/${cor}.svg`} alt="" />}
      {arquivos === 2 && (
        <>
          <img className="so-claro" src={`/logos/${cor}-claro.svg`} alt="" />
          <img className="so-escuro" src={`/logos/${cor}-escuro.svg`} alt="" />
        </>
      )}
    </div>
  );
}
