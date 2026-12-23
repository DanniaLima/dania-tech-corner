import { useEffect, useRef, type KeyboardEvent } from "react";

/**
 * Comportamento de um botão que abre uma lista de opções (tema, idioma, categoria):
 * foco na opção marcada, setas, Esc, Tab e toque fora.
 * `setOpen` precisa ser estável entre as renderizações.
 */
export function useLista(open: boolean, setOpen: (open: boolean) => void) {
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    // Ao abrir, o foco vai para a opção marcada
    box.current?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus();
    const fecharFora = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", fecharFora);
    return () => document.removeEventListener("pointerdown", fecharFora);
  }, [open, setOpen]);

  const fechar = () => {
    setOpen(false);
    button.current?.focus();
  };

  const andarNaLista = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") return fechar();
    if (event.key === "Tab") return setOpen(false);
    // Nos idiomas as opções são links, e link não aceita a barra de espaço
    if (
      event.key === " " &&
      document.activeElement instanceof HTMLAnchorElement
    ) {
      event.preventDefault();
      return document.activeElement.click();
    }
    const opcoes = [
      ...event.currentTarget.querySelectorAll<HTMLElement>(
        '[role="menuitemradio"]',
      ),
    ];
    const aqui = opcoes.indexOf(document.activeElement as HTMLElement);
    const destino = {
      ArrowDown: (aqui + 1) % opcoes.length,
      ArrowUp: (aqui - 1 + opcoes.length) % opcoes.length,
      Home: 0,
      End: opcoes.length - 1,
    }[event.key];
    if (destino === undefined) return;
    event.preventDefault();
    opcoes[destino].focus();
  };

  return { box, button, fechar, andarNaLista };
}
