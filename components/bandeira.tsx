import type { Idioma } from "@/lib/idiomas";

// Redondas, como no portfólio. Desenhadas aqui porque o Windows não mostra bandeiras em emoji.
// São decorativas: o nome do idioma está sempre escrito ao lado.
const desenhos: Record<Idioma, React.ReactNode> = {
  pt: (
    <>
      <path fill="#009739" d="M0 0h20v14H0z" />
      <path fill="#fedd00" d="M10 2.6 15.8 7 10 11.4 4.2 7z" />
      <circle cx="10" cy="7" r="2.4" fill="#012169" />
      <path
        fill="none"
        stroke="#fff"
        strokeWidth=".7"
        d="M7.8 6.3c1.6-.2 3.2.3 4.5 1.5"
      />
    </>
  ),
  it: (
    <>
      <path fill="#fff" d="M0 0h20v14H0z" />
      <path fill="#008c45" d="M0 0h7.67v14H0z" />
      <path fill="#cd212a" d="M12.33 0H20v14h-7.67z" />
    </>
  ),
  en: (
    <>
      <path fill="#012169" d="M0 0h20v14H0z" />
      <path stroke="#fff" strokeWidth="2.8" d="m0 0 20 14M20 0 0 14" />
      <path stroke="#c8102e" strokeWidth="1.1" d="m0 0 20 14M20 0 0 14" />
      <path stroke="#fff" strokeWidth="4.6" d="M10 0v14M0 7h20" />
      <path stroke="#c8102e" strokeWidth="2.6" d="M10 0v14M0 7h20" />
    </>
  ),
};

export function Bandeira({ idioma }: { idioma: Idioma }) {
  return (
    <svg className="bandeira" viewBox="3 0 14 14" aria-hidden="true">
      {desenhos[idioma]}
    </svg>
  );
}
