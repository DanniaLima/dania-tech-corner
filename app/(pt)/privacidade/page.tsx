import { PaginaDePrivacidade } from "@/conteudo/privacidade/pagina";
import { Politica } from "@/conteudo/privacidade/pt";
import { textos } from "@/conteudo/textos";
import { privacidade } from "@/lib/idiomas";
import { metadados } from "@/lib/metadados";

export const metadata = metadados({
  idioma: "pt",
  ...textos.pt.privacidade.google,
  caminhos: privacidade,
});

export default function Page() {
  return (
    <PaginaDePrivacidade idioma="pt">
      <Politica />
    </PaginaDePrivacidade>
  );
}
