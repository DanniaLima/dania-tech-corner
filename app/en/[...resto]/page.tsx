import { notFound } from "next/navigation";
import { textos } from "@/conteudo/textos";

export const metadata = textos.en.naoEncontrada.google;

// Endereço que não existe dentro de /en: mostra o not-found.tsx deste idioma
export default function Page() {
  notFound();
}
