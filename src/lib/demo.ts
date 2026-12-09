// Dados de demonstração (VX_DEMO=1), usados só para os prints de comparação com o protótipo.
import type { Plano, VersaoPlataforma } from "@/lib/api";

const base = {
  forma_principal: "arquivo" as const,
  mensagem: null,
  codigo_build: 1,
  notas: "Primeira versão pública.",
  publicada_em: "2026-12-08T12:00:00+00:00",
  tamanho: 18 * 1024 * 1024,
  sha256: "673bb3c5f0e1a9d84b2c7e6f5a4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b9a8f7e6d",
};

export const DEMO_VERSOES: VersaoPlataforma[] = [
  { ...base, plataforma: "android", nome: "Android", disponivel: true, versao: "1.0.0", link: "", formas: [
    { tipo: "arquivo", rotulo: "Baixar APK", url: "", tutorial: null, imagem: null, principal: true },
    { tipo: "loja_oficial", rotulo: "Google Play", url: "https://play.google.com/", tutorial: null, imagem: null },
  ] },
  { ...base, plataforma: "firetv", nome: "Fire TV", disponivel: true, versao: "1.0.0", link: "", formas: [
    { tipo: "arquivo", rotulo: "Baixar APK", url: "", tutorial: null, imagem: null, principal: true },
  ] },
];

export const DEMO_PLANOS: Plano[] = [
  { id: "mensal", nome: "Mensal", preco: 30, dias: 30, telas: 2 },
  { id: "tri", nome: "Trimestral", preco: 80, dias: 90, telas: 2 },
  { id: "anual", nome: "Anual", preco: 300, dias: 365, telas: 3 },
];
