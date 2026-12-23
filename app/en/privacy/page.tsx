import { PaginaDePrivacidade } from "@/conteudo/privacidade/pagina";
import { Politica } from "@/conteudo/privacidade/en";
import { textos } from "@/conteudo/textos";
import { privacidade } from "@/lib/idiomas";
import { metadados } from "@/lib/metadados";

export const metadata = metadados({
  idioma: "en",
  ...textos.en.privacidade.google,
  caminhos: privacidade,
});

export default function Page() {
  return (
    <PaginaDePrivacidade idioma="en">
      <Politica />
    </PaginaDePrivacidade>
  );
}
