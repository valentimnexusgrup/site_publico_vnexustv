// Configuração pública do site (sem segredos).

/** Domínio oficial do site. vnexustec.com.br (sem "vnexustv.") é o site da empresa Vnexus Tec, outro projeto. */
export const SITE_HOST = "vnexustv.vnexustec.com.br";
export const SITE_URL = `https://${SITE_HOST}`;
export const PAINEL_URL = "https://admintv.vnexustec.com.br";
export const API_VERSOES = `${PAINEL_URL}/api/publico/versoes`;
export const API_PLANOS = `${PAINEL_URL}/api/publico/planos`;
export const API_SITE = `${PAINEL_URL}/api/publico/site`;

/** Marca de tudo o que vem do painel; o aviso do painel (/api/atualizar) renova tudo de uma vez. */
export const TAG_PAINEL = "painel";
/** Chave PÚBLICA (Ed25519) que confere o aviso do painel. A privada fica só no painel (SITE_AVISO_CHAVE). */
export const CHAVE_PUBLICA_AVISO = "MCowBQYDK2VwAyEAbxd/6xXvHoViRfL7omOABPXkRaqjSLlHYRXfQvc8Rck=";

/** Cartões de aparelho do site (iguais ao protótipo). */
export type Cartao = "androidtv" | "tvbox" | "fire" | "firenew" | "lg" | "samsung" | "android" | "iphone" | "pc";

/**
 * Badges oficiais das lojas (arquivos em public/badges/). Enquanto não houver o arquivo oficial,
 * o site mostra o botão de texto do protótipo ("Ver na Google Play", etc.).
 */
export const BADGES: Partial<Record<"android" | "firetv" | "webos" | "tizen" | "ios" | "windows", string>> = {};
