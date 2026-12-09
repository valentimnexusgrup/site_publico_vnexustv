import type { ReactNode } from "react";
import { Flutuantes, Menu, Rodape } from "@/components/Moldura";
import { lerPlanos } from "@/lib/api";

/** Páginas de texto (Termos e Privacidade): mesmo menu, rodapé e fundo do site. */
export default async function PaginaTexto({ titulo, sub, children }: { titulo: string; sub: string; children: ReactNode }) {
  const planos = await lerPlanos();
  return (
    <div className="spage">
      <Menu planos={planos.length > 0} base="/" />
      <main className="vx-doc">
        <h1>{titulo}</h1>
        <p className="vx-doc-sub">{sub}</p>
        {children}
      </main>
      <Rodape />
      <Flutuantes />
    </div>
  );
}
