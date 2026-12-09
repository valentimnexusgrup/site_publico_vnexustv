import type { Metadata } from "next";
import PaginaTexto from "@/components/PaginaTexto";

export const revalidate = 60;
export const metadata: Metadata = { title: "Política de privacidade — VNEXUS TV", alternates: { canonical: "/privacidade" } };

export default function Privacidade() {
  return <PaginaTexto qual="privacidade" titulo="Política de privacidade" />;
}
