"use client";

import { useEffect, useRef } from "react";

// Versão clara: números azuis, fracos atrás do texto e mais visíveis nas bordas
const LIGHT_COLOR = "37, 99, 235";
const LIGHT_STRENGTH = 0.24;
const LIGHT_TRAIL = 14; // quantos números cada coluna deixa para trás
const TEXT_START = "max(21px, (100% - 1100px) / 2)";
const LIGHT_MASK = `linear-gradient(to right, black calc(${TEXT_START} - 90px), rgba(0, 0, 0, 0.3) ${TEXT_START}, rgba(0, 0, 0, 0.3) 44%, rgba(0, 0, 0, 0.75) 50%, transparent 58%)`;

// Versão escura: números fortes no alto e nas bordas, mais fracos atrás do texto
const DARK_MASK = `linear-gradient(to bottom, black, transparent 14%), linear-gradient(to right, black calc(${TEXT_START} - 90px), rgba(0, 0, 0, 0.5) ${TEXT_START}, rgba(0, 0, 0, 0.5) 44%, rgba(0, 0, 0, 0.8) 50%, transparent 62%)`;

// No celular o globals.css define --numbers-mask, porque o texto ocupa a largura toda
const LIGHT_MASK_STYLE = `var(--numbers-mask, ${LIGHT_MASK})`;
const DARK_MASK_STYLE = `var(--numbers-mask, ${DARK_MASK})`;

// Avisa só quando o tamanho muda de verdade. O "resize" da janela também
// dispara quando a barra do navegador do celular some, e apagava os números.
function watchSize(canvas: HTMLCanvasElement, onChange: () => void) {
  const parent = canvas.parentElement;
  if (!parent) return () => {};

  const observer = new ResizeObserver(() => {
    if (
      parent.clientWidth !== canvas.width ||
      parent.clientHeight !== canvas.height
    )
      onChange();
  });
  observer.observe(parent);
  return () => observer.disconnect();
}

function startLightEffect(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
) {
  const chars = "0123456789ABCDEF";
  const fontSize = 20;
  const randomChar = () => chars[Math.floor(Math.random() * chars.length)];
  let rows = 0;
  let columns: { head: number; trail: string[] }[] = [];

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = `${fontSize}px monospace`;
    columns.forEach(({ head, trail }, x) => {
      trail.forEach((char, i) => {
        const alpha = LIGHT_STRENGTH * (1 - i / LIGHT_TRAIL);
        ctx.fillStyle = `rgba(${LIGHT_COLOR}, ${alpha})`;
        ctx.fillText(char, x * fontSize, (head - i) * fontSize);
      });
    });
  };

  const step = () => {
    columns.forEach((column) => {
      column.head++;
      column.trail = [randomChar(), ...column.trail].slice(0, LIGHT_TRAIL);
      if (column.head - LIGHT_TRAIL > rows) {
        column.head = -Math.floor(Math.random() * rows);
        column.trail = [];
      }
    });
    draw();
  };

  const setup = () => {
    canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
    canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    rows = Math.ceil(canvas.height / fontSize);
    columns = Array.from(
      { length: Math.ceil(canvas.width / fontSize) },
      () => ({
        head:
          Math.floor(Math.random() * (rows + LIGHT_TRAIL) * 1.6) - LIGHT_TRAIL,
        trail: Array.from({ length: LIGHT_TRAIL }, randomChar),
      }),
    );
    draw();
  };

  setup();
  const stopWatching = watchSize(canvas, setup);

  // Quem pede menos movimento no sistema vê os números parados
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const interval = reduceMotion ? undefined : setInterval(step, 90);

  return () => {
    clearInterval(interval);
    stopWatching();
  };
}

export function MatrixBackground({
  theme,
}: {
  theme: "light" | "dark" | "system";
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const isDark =
    theme === "dark" ||
    (theme === "system" &&
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (!isDark) return startLightEffect(canvas, ctx);

    const parent = canvas.parentElement;
    let width = (canvas.width = parent?.clientWidth || window.innerWidth);
    let height = (canvas.height = parent?.clientHeight || window.innerHeight);

    const chars = "01ABCDEF0123456789";
    const fontSize = 20; // Aumentei o tamanho para ficar menos denso
    const columns = width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.15)"; // Rastro mais suave, sem tingir o fundo
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = "rgba(56, 189, 248, 0.2)"; // Letras transparentes
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    // Quem pede menos movimento no sistema vê os números parados
    const parado = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const desenharParado = () => {
      drops.fill(1);
      for (let i = 0; i < 40; i++) draw();
    };
    if (parado) desenharParado();
    const interval = parado ? undefined : setInterval(draw, 60); // Um pouco mais lento

    const stopWatching = watchSize(canvas, () => {
      width = canvas.width = parent?.clientWidth || window.innerWidth;
      height = canvas.height = parent?.clientHeight || window.innerHeight;
      // Ao girar o celular, cria as colunas que faltam
      while (drops.length < Math.floor(width / fontSize)) drops.push(1);
      if (parado) desenharParado();
    });

    return () => {
      clearInterval(interval);
      stopWatching();
    };
  }, [isDark]);

  if (!isDark) {
    return (
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{
          maskImage: LIGHT_MASK_STYLE,
          WebkitMaskImage: LIGHT_MASK_STYLE,
        }}
        aria-hidden="true"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      // AQUI ESTÁ A MÁGICA: A máscara faz o efeito sumir na direita (onde está o gráfico)
      className="absolute inset-0 w-full h-full pointer-events-none mix-blend-screen"
      style={{ maskImage: DARK_MASK_STYLE, WebkitMaskImage: DARK_MASK_STYLE }}
      aria-hidden="true"
    />
  );
}
