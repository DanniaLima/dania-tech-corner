import { HomePage } from "@/components/homepage";
import { enderecosDasFichas } from "@/conteudo/ferramentas";
import { textos } from "@/conteudo/textos";
import { inicio } from "@/lib/idiomas";
import { metadados } from "@/lib/metadados";

export const metadata = metadados({
  idioma: "pt",
  ...textos.pt.google,
  caminhos: inicio,
});

export default function Page() {
  return <HomePage idioma="pt" fichas={enderecosDasFichas("pt")} />;
}
