import type { Cartao } from "@/config/site";
import type { Plataforma } from "@/lib/api";

export type IconeDev = "live" | "grid" | "phone";

/** Partes fixas de cada cartão (do protótipo). Nome, subtítulo, aviso, passos e vídeo vêm da rota /api/publico/site. */
export type Dev = {
  k: Cartao;
  ic: IconeDev;
  m: string[];
  /** Mostra o bloco do Downloader (.dcode). */
  code?: boolean;
  /** Plataforma do painel lida por este cartão (null = sempre "Em breve"). */
  plataforma: Plataforma | null;
};

export const DEVS: Dev[] = [
  { k: "androidtv", ic: "live", m: ["Google Play", "APK"], code: true, plataforma: "android" },
  { k: "tvbox", ic: "grid", m: ["APK", "Pendrive"], code: true, plataforma: "android" },
  { k: "fire", ic: "phone", m: ["Amazon Appstore", "APK via Downloader"], code: true, plataforma: "firetv" },
  { k: "firenew", ic: "phone", m: ["Amazon Appstore"], plataforma: "firetv" },
  { k: "lg", ic: "live", m: ["LG Content Store"], plataforma: "webos" },
  { k: "samsung", ic: "live", m: ["Samsung Apps"], plataforma: "tizen" },
  { k: "android", ic: "phone", m: ["Google Play", "APK"], plataforma: "android" },
  { k: "iphone", ic: "phone", m: ["App Store"], plataforma: "ios" },
  { k: "pc", ic: "grid", m: ["Instalador Windows"], plataforma: null },
];

export const LOJA_POR_PLATAFORMA: Record<Plataforma, string> = {
  android: "Google Play",
  firetv: "Amazon Appstore",
  webos: "LG Content Store",
  tizen: "Samsung Apps",
  ios: "App Store",
};
