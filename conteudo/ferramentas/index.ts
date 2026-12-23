import {
  caminhoDaFicha,
  listaDeIdiomas,
  type Caminhos,
  type Idioma,
} from "@/lib/idiomas";
import type { Ficha } from "../tipos";
import { netlify as netlifyEn } from "./en/netlify";
import { supabase as supabaseEn } from "./en/supabase";
import { vercel as vercelEn } from "./en/vercel";
import { wordpress as wordpressEn } from "./en/wordpress";
import { netlify as netlifyIt } from "./it/netlify";
import { supabase as supabaseIt } from "./it/supabase";
import { vercel as vercelIt } from "./it/vercel";
import { wordpress as wordpressIt } from "./it/wordpress";
import { netlify } from "./netlify";
import { supabase } from "./supabase";
import { vercel } from "./vercel";
import { wordpress } from "./wordpress";

// Ficha nova entra em "pt". A tradução entra depois, no idioma dela: enquanto
// não existe, a ficha fica só em português e fora do sitemap do outro idioma.
const fichas: Record<Idioma, Ficha[]> = {
  pt: [vercel, netlify, wordpress, supabase],
  it: [vercelIt, netlifyIt, wordpressIt, supabaseIt],
  en: [vercelEn, netlifyEn, wordpressEn, supabaseEn],
};

export function fichasAprovadas(idioma: Idioma) {
  return fichas[idioma].filter((ficha) => ficha.aprovada);
}

/** Endereço da ficha em cada idioma em que ela já existe. */
export function caminhosDaFicha(slug: string): Caminhos {
  return Object.fromEntries(
    listaDeIdiomas
      .filter((idioma) =>
        fichasAprovadas(idioma).some((ficha) => ficha.slug === slug),
      )
      .map((idioma) => [idioma, caminhoDaFicha(idioma, slug)]),
  );
}

export type EnderecoDaFicha = { url: string; emPortugues: boolean };

/** Para os cartões do início. Sem tradução, o cartão leva à ficha em português. */
export function enderecosDasFichas(
  idioma: Idioma,
): Record<string, EnderecoDaFicha> {
  const slugs = [...fichasAprovadas("pt"), ...fichasAprovadas(idioma)].map(
    ({ slug }) => slug,
  );
  return Object.fromEntries(
    slugs.map((slug) => {
      const caminhos = caminhosDaFicha(slug);
      return [
        slug,
        {
          url: caminhos[idioma] ?? caminhoDaFicha("pt", slug),
          emPortugues: idioma !== "pt" && !caminhos[idioma],
        },
      ];
    }),
  );
}
