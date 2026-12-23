import { Documento } from "@/components/documento";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Documento idioma="pt">{children}</Documento>;
}
