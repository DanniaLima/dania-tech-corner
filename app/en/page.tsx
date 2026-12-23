import { HomePage } from "@/components/homepage";
import { enderecosDasFichas } from "@/conteudo/ferramentas";
import { textos } from "@/conteudo/textos";
import { inicio } from "@/lib/idiomas";
import { metadados } from "@/lib/metadados";

export const metadata = metadados({
  idioma: "en",
  ...textos.en.google,
  caminhos: inicio,
});

export default function Page() {
  return <HomePage idioma="en" fichas={enderecosDasFichas("en")} />;
}
