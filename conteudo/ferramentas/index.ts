import type { Ficha } from "../tipos";
import { vercel } from "./vercel";

export const fichas: Ficha[] = [vercel];

export const fichasAprovadas = fichas.filter((ficha) => ficha.aprovada);
