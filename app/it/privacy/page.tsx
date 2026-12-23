import { PaginaDePrivacidade } from "@/conteudo/privacidade/pagina";
import { Politica } from "@/conteudo/privacidade/it";
import { textos } from "@/conteudo/textos";
import { privacidade } from "@/lib/idiomas";
import { metadados } from "@/lib/metadados";

export const metadata = metadados({
  idioma: "it",
  ...textos.it.privacidade.google,
  caminhos: privacidade,
});

export default function Page() {
  return (
    <PaginaDePrivacidade idioma="it">
      <Politica />
    </PaginaDePrivacidade>
  );
}
