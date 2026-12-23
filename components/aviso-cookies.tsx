"use client";

import { useEffect, useState } from "react";
import { textos } from "@/conteudo/textos";
import { privacidade, type Idioma } from "@/lib/idiomas";
import "./aviso-cookies.css";

const VISTO = "dtc-aviso";

/**
 * Só informa: o site não usa cookies, então não há o que aceitar ou recusar.
 * Se um dia entrar algo que peça consentimento, este aviso não serve.
 */
export function AvisoCookies({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma].aviso;
  // Começa fechado: quem já leu não vê o aviso piscar ao abrir a página
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    try {
      setAberto(!window.localStorage.getItem(VISTO));
    } catch {
      // Navegador que bloqueia o armazenamento: sem como lembrar, não mostra
    }
  }, []);

  if (!aberto) return null;

  return (
    <aside className="aviso" aria-labelledby="aviso-titulo">
      <div className="aviso-caixa">
        <h2 id="aviso-titulo">{t.titulo}</h2>
        <p>{t.texto}</p>
        <div className="aviso-acoes">
          <a href={privacidade[idioma]}>{t.politica}</a>
          <button
            type="button"
            onClick={() => {
              window.localStorage.setItem(VISTO, "1");
              setAberto(false);
            }}
          >
            {t.entendi}
          </button>
        </div>
      </div>
    </aside>
  );
}
