"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

// O que a pessoa escreveu na busca fica no endereço (?busca=...).
// Isso não precisa ir para as estatísticas.
function semBusca(evento: BeforeSendEvent) {
  const url = new URL(evento.url);
  url.searchParams.delete("busca");
  return { ...evento, url: url.href };
}

export function Estatisticas() {
  return <Analytics beforeSend={semBusca} />;
}
