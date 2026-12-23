import type { Ficha } from "../tipos";
import { netlify } from "./netlify";
import { supabase } from "./supabase";
import { vercel } from "./vercel";
import { wordpress } from "./wordpress";

export const fichas: Ficha[] = [vercel, netlify, wordpress, supabase];

export const fichasAprovadas = fichas.filter((ficha) => ficha.aprovada);
