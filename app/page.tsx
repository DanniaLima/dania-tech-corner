import type { Metadata } from "next";
import { HomePage } from "@/components/homepage";

// Com busca ou categoria no endereço, para o Google continua sendo o início
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Page() {
  return <HomePage />;
}
