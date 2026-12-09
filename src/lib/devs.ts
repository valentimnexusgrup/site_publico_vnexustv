import type { Cartao } from "@/config/site";
import type { Plataforma } from "@/lib/api";

export type IconeDev = "live" | "grid" | "phone";

export type Dev = {
  k: Cartao;
  n: string;
  s: string;
  ic: IconeDev;
  m: string[];
  code?: boolean;
  /** Passos do protótipo: [título, texto com <b>]. */
  steps: [string, string][];
  warn?: string;
  /** Plataforma do painel lida por este cartão (null = sempre "Em breve"). */
  plataforma: Plataforma | null;
};

// Copiado do DEVS do protótipo (textos, ícones, etiquetas e passos).
// Única troca: "vnexustv.com.br/tv" → "vnexustv.vnexustec.com.br/baixar/android" (domínio real).
export const DEVS: Dev[] = [
  { k: "androidtv", n: "Android TV / Google TV", s: "TCL, Philips, Sony, Xiaomi, AOC e outras", ic: "live", m: ["Google Play", "APK"], code: true, plataforma: "android",
    steps: [["Pela loja (mais fácil)", "Na TV, abra a Google Play, busque <b>VNEXUS TV</b> e toque em Instalar."], ["Ou pelo APK: instale o Downloader", "Na Google Play da TV, instale o app <b>Downloader</b>."], ["Permita a instalação", "Configurações → Preferências do dispositivo → Segurança → <b>Fontes desconhecidas</b> → ative para o Downloader."], ["Digite o código", "Abra o Downloader e digite o <b>código VNEXUS</b> mostrado ao lado."], ["Instale e entre", "Toque em Instalar, abra o VNEXUS TV e faça login com seu usuário."]] },
  { k: "tvbox", n: "TV Box Android", s: "Mi Box e TV Box com Android", ic: "grid", m: ["APK", "Pendrive"], code: true, plataforma: "android",
    steps: [["Abra o Downloader ou o navegador", "Na TV Box, abra o <b>Downloader</b> (ou o navegador)."], ["Digite o código ou o endereço", "Use o <b>código VNEXUS</b> ou acesse <b>vnexustv.vnexustec.com.br/baixar/android</b>."], ["Permita fontes desconhecidas", "Quando pedir, autorize a instalação para esse app."], ["Instale e entre", "Abra o VNEXUS TV e faça login."], ["Sem internet no navegador? Use pendrive", "Baixe o APK no computador, copie para um pendrive e abra pelo gerenciador de arquivos da TV Box."]] },
  { k: "fire", n: "Fire TV Stick", s: "Fire OS: Stick 4K, 4K Max, Lite, 3ª geração, Cube", ic: "phone", m: ["Amazon Appstore", "APK via Downloader"], code: true, plataforma: "firetv",
    steps: [["Instale o Downloader", "Na tela inicial, pesquise <b>Downloader</b> e instale (é gratuito)."], ["Ative as Opções do desenvolvedor", "Configurações → Minha Fire TV → Sobre → clique <b>7 vezes</b> no nome do aparelho."], ["Libere o Downloader", "Minha Fire TV → Opções do desenvolvedor → <b>Instalar apps desconhecidos</b> → Downloader: Ativado."], ["Digite o código", "Abra o Downloader e digite o <b>código VNEXUS</b>."], ["Instale e entre", "Toque em Instalar, depois em Abrir, e faça login."]],
    warn: "Seu Fire Stick tem <b>“Select”</b> no nome ou é o <b>HD de 2026</b>? Ele usa o sistema Vega e não instala APK. Veja a aba <b>Fire TV (novos)</b>." },
  { k: "firenew", n: "Fire TV (novos)", s: "Stick 4K Select e Stick HD 2026 (Vega OS)", ic: "phone", m: ["Amazon Appstore"], plataforma: "firetv",
    steps: [["Só pela loja da Amazon", "Esses modelos <b>não permitem instalar APK</b>. O VNEXUS TV vai estar na <b>Amazon Appstore</b>."], ["Pesquise na tela inicial", "Quando disponível: busque <b>VNEXUS TV</b> e toque em Obter."], ["Faça login", "Abra o app e entre com seu usuário."]] },
  { k: "lg", n: "Smart TV LG", s: "webOS", ic: "live", m: ["LG Content Store"], plataforma: "webos",
    steps: [["Abra a LG Content Store", "No controle, aperte Home e abra a loja de apps da LG."], ["Busque VNEXUS TV", "Quando aprovado pela LG, o app aparece na busca."], ["Instale e entre", "Abra e faça login com seu usuário."]] },
  { k: "samsung", n: "Smart TV Samsung", s: "Tizen", ic: "live", m: ["Samsung Apps"], plataforma: "tizen",
    steps: [["Em breve", "A versão para Samsung depende de parceria com a Samsung para o Brasil."], ["Enquanto isso", "Use um TV Box ou Fire Stick ligado na TV, ou espelhe do celular."]] },
  { k: "android", n: "Celular e tablet Android", s: "Android 7 ou superior", ic: "phone", m: ["Google Play", "APK"], plataforma: "android",
    steps: [["Pela loja", "Abra a Google Play, busque <b>VNEXUS TV</b> e instale."], ["Ou baixe o APK", "Toque em <b>Baixar APK</b> nesta página."], ["Autorize", "Quando o Android pedir, permita instalar a partir do navegador."], ["Entre", "Abra o app e faça login."]] },
  { k: "iphone", n: "iPhone e iPad", s: "iOS", ic: "phone", m: ["App Store"], plataforma: "ios",
    steps: [["Em breve na App Store", "A versão para iPhone e iPad está nos planos."], ["Quer ser avisado?", "Fale com a gente no WhatsApp e avisamos no lançamento."]] },
  { k: "pc", n: "Computador", s: "Windows", ic: "grid", m: ["Instalador Windows"], plataforma: null,
    steps: [["Em breve", "Versão para Windows em desenvolvimento."], ["Para gerenciar a conta", "Use o celular ou fale com a gente no WhatsApp."]] },
];

export const LOJA_POR_PLATAFORMA: Record<Plataforma, string> = {
  android: "Google Play",
  firetv: "Amazon Appstore",
  webos: "LG Content Store",
  tizen: "Samsung Apps",
  ios: "App Store",
};

export const FAQ: [string, string][] = [
  ["O VNEXUS TV vem com canais ou filmes?", "Não. O VNEXUS TV é um reprodutor: você usa a lista IPTV que já tem com o seu provedor (Xtream Codes, M3U ou Portal MAC). Não vendemos nem fornecemos conteúdo."],
  ["Como começo a usar?", "Baixe o app para o seu aparelho, crie sua conta com um nome de usuário e aguarde a liberação. Depois é só adicionar sua lista e assistir."],
  ["Meu Fire Stick é compatível?", "Os modelos com Fire OS (4K, 4K Max, Lite, 3ª geração, Cube) instalam pelo Downloader. Os modelos novos com Vega OS (4K Select e HD 2026) só instalam pela Amazon Appstore."],
  ["Em quantos aparelhos posso usar?", "Depende do plano. Você vê os aparelhos conectados em Configurações → Minha conta e pode desconectar quando quiser."],
  ["Como pago e renovo a mensalidade?", "Pelo nosso WhatsApp, com Pix. Assim que o pagamento é confirmado, o acesso é liberado na hora."],
  ["É seguro instalar o APK?", "Baixe apenas por este site oficial ou pelas lojas oficiais. O app é assinado e registrado como desenvolvedor verificado do Android."],
];
