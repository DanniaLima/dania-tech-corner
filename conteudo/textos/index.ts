import type { Idioma } from "@/lib/idiomas";
import { it } from "./it";
import { pt, type Textos } from "./pt";

export const textos: Record<Idioma, Textos> = { pt, it };
