import { Documento } from "@/components/documento";
import { NaoEncontrada } from "@/components/nao-encontrada";
import { textos } from "@/conteudo/textos";

export const metadata = textos.pt.naoEncontrada.google;

// Endereço que não existe. Dentro de /it, quem responde é it/not-found.tsx
export default function NotFound() {
  return (
    <Documento idioma="pt">
      <NaoEncontrada idioma="pt" />
    </Documento>
  );
}
