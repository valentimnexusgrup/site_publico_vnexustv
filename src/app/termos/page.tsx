import type { Metadata } from "next";
import PaginaTexto from "@/components/PaginaTexto";

export const revalidate = 60;
export const metadata: Metadata = { title: "Termos de uso — VNEXUS TV", alternates: { canonical: "/termos" } };

export default function Termos() {
  return <PaginaTexto qual="termos" titulo="Termos de uso" />;
}
