import { metadataBase, viewport } from "@/components/documento";

export const metadata = metadataBase;
export { viewport };

// Só repassa a página: o <html> muda com o idioma e fica no layout de cada um,
// em (pt), it e en. Este arquivo também faz o not-found.tsx daqui funcionar.
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
