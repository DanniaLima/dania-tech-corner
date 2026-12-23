import type { Idioma } from "@/lib/idiomas";
import { en } from "./en";
import { it } from "./it";
import { pt, type Textos } from "./pt";

export const textos: Record<Idioma, Textos> = { pt, it, en };
