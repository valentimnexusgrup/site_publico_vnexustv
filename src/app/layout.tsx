import type { Metadata, Viewport } from "next";
import { Sora, Unbounded } from "next/font/google";
import { SITE_URL } from "@/config/site";
import "./globals.css";

const sora = Sora({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-sora", display: "swap" });
const unbounded = Unbounded({ subsets: ["latin"], weight: ["500", "700", "800", "900"], variable: "--font-unbounded", display: "swap" });

const descricao =
  "TV Box, Fire Stick, Android TV, celular e Smart TV. Guia de programação, filmes e séries organizados e um player rápido. Você traz a sua lista, o VNEXUS TV faz o resto.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "VNEXUS TV — Sua lista IPTV em todas as telas",
  description: descricao,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "VNEXUS TV",
    title: "VNEXUS TV — Sua lista IPTV em todas as telas",
    description: descricao,
    images: [{ url: "/logo.png", width: 835, height: 521, alt: "VNEXUS TV" }],
  },
  twitter: { card: "summary_large_image", title: "VNEXUS TV — Sua lista IPTV em todas as telas", description: descricao, images: ["/logo.png"] },
};

export const viewport: Viewport = { themeColor: "#08070f", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${sora.variable} ${unbounded.variable}`}>
      <body>{children}</body>
    </html>
  );
}
