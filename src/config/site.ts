// Configuração pública do site (sem segredos).

/** Domínio oficial do site. vnexustec.com.br (sem "vnexustv.") é o site da empresa Vnexus Tec, outro projeto. */
export const SITE_HOST = "vnexustv.vnexustec.com.br";
export const SITE_URL = `https://${SITE_HOST}`;
export const PAINEL_URL = "https://admintv.vnexustec.com.br";
export const API_VERSOES = `${PAINEL_URL}/api/publico/versoes`;
export const API_PLANOS = `${PAINEL_URL}/api/publico/planos`;

/** Suporte (igual ao protótipo: SUP e WA). */
export const SUP = "(91) 9 8616-1990";
export const WA = "https://wa.me/5591986161990?text=" + encodeURIComponent("Olá! Vim pelo app VNEXUS TV.");

/**
 * Código do app Downloader (AFTVnews) que aponta para https://vnexustv.vnexustec.com.br/baixar/firetv.
 * Enquanto estiver vazio, o site mostra o endereço curto no lugar do código.
 */
export const CODIGO_DOWNLOADER = "";

/** Cartões de aparelho do site (iguais ao protótipo). */
export type Cartao = "androidtv" | "tvbox" | "fire" | "firenew" | "lg" | "samsung" | "android" | "iphone" | "pc";

/**
 * Vídeo tutorial por cartão: endereço do YouTube (watch, youtu.be ou embed) ou de um MP4.
 * null = sem vídeo (o bloco de vídeo não aparece).
 */
export const VIDEOS: Record<Cartao, string | null> = {
  androidtv: null,
  tvbox: null,
  fire: null,
  firenew: null,
  lg: null,
  samsung: null,
  android: null,
  iphone: null,
  pc: null,
};

/**
 * Tempo (em segundos) de início de cada capítulo do vídeo, por cartão.
 * Sem tempos reais, usa 18 s por passo (como o protótipo).
 */
export const TEMPOS_CAPITULOS: Partial<Record<Cartao, number[]>> = {};

/**
 * Badges oficiais das lojas (arquivos em public/badges/). Enquanto não houver o arquivo oficial,
 * o site mostra o botão de texto do protótipo ("Ver na Google Play", etc.).
 */
export const BADGES: Partial<Record<"android" | "firetv" | "webos" | "tizen" | "ios", string>> = {};
