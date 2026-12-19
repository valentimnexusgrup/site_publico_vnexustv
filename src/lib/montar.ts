import "server-only";
import QRCode from "qrcode";
import { BADGES, SITE_HOST, SITE_URL, type Cartao } from "@/config/site";
import type { Conteudo } from "@/conteudo/tipos";
import { negrito } from "@/conteudo/texto";
import type { Plataforma, VersaoPlataforma } from "@/lib/api";
import { DEVS, LOJA_POR_PLATAFORMA } from "@/lib/devs";
import { dic } from "@/lib/arte";

export type Passo = { t: string; html: string };
export type Botao =
  | { tipo: "arquivo"; texto: string; extra: string; href: string }
  | { tipo: "badge"; href: string; src: string; alt: string }
  | { tipo: "link"; texto: string; href: string };

export type CartaoPronto = {
  k: string;
  n: string;
  s: string;
  icHtml: string;
  m: string[];
  warnHtml: string | null;
  ok: boolean;
  steps: Passo[];
  artIdx: number;
  /** ID do YouTube (null = sem bloco de vídeo). */
  youtube: string | null;
  /** Segundo de início por passo (índice 0); null = passo sem capítulo. */
  inicio: (number | null)[];
  codigo?: { rotulo: string; valor: string; nota: string; url: boolean };
  botoes: Botao[];
  qrSvg?: string;
  meta?: { data: string | null; sha256: string | null; notas: string | null };
};

function mb(bytes: number | null) {
  if (!bytes) return "";
  return (bytes / 1048576).toFixed(1).replace(".", ",") + " MB";
}

export function dataBR(iso: string | null) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", year: "numeric" });
}

/** Cartões da reserva (rota /versoes sem nenhuma resposta boa): os 4 que instalam o APK Android. */
const RESERVA: Cartao[] = ["androidtv", "tvbox", "fire", "android"];

/**
 * Monta só os cartões que o cliente consegue instalar (decisão de 15/12/2026, fora do protótipo).
 * versoes = null → reserva com os 4 cartões Android e o link fixo /baixar/{android|firetv}, sem versão, tamanho, data nem SHA-256.
 */
export async function montarCartoes(versoes: VersaoPlataforma[] | null, c: Conteudo): Promise<CartaoPronto[]> {
  const reserva = versoes === null;
  const porPlat = new Map<Plataforma, VersaoPlataforma>((versoes || []).map((v) => [v.plataforma, v]));
  const qrCache = new Map<string, string>();
  const qr = async (url: string) => {
    if (!qrCache.has(url)) {
      qrCache.set(url, await QRCode.toString(url, { type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark: "#0b0914", light: "#ffffff" } }));
    }
    return qrCache.get(url)!;
  };
  const codigoDe = (d: (typeof DEVS)[number]) => {
    const endereco = d.k === "fire" ? c.downloader.endereco.replace(/^https?:\/\//, "") : `${SITE_HOST}/baixar/android`;
    return c.downloader.codigo
      ? { rotulo: "Código VNEXUS no Downloader", valor: c.downloader.codigo, nota: "digite este código no app Downloader", url: false }
      : { rotulo: "Endereço no Downloader", valor: endereco, nota: "digite este endereço no app Downloader", url: true };
  };

  const todos = await Promise.all(
    DEVS.map(async (d, idx) => {
      const a = c.aparelhos[d.k];
      const p = d.plataforma ? porPlat.get(d.plataforma) : undefined;
      const formasValidas = (p?.formas || []).filter((f) =>
        d.k === "firenew" ? f.tipo === "loja_oficial" && !!f.url : f.tipo === "arquivo" ? !!p?.disponivel : !!f.url,
      );
      const ok = reserva ? RESERVA.includes(d.k) : !!p && (d.k === "firenew" ? formasValidas.length > 0 : p.disponivel || p.formas.some((f) => f.tipo !== "arquivo" && !!f.url));

      // Capítulos: passo (1, 2, …) → segundo de início
      const inicio = a.passos.map((_, i) => a.capitulos.find((x) => x.passo === i + 1)?.inicio ?? null);

      const cp: CartaoPronto = {
        k: d.k,
        n: a.nome,
        s: a.subtitulo,
        m: d.m,
        warnHtml: a.aviso ? negrito(a.aviso) : null,
        ok,
        steps: a.passos.map((s) => ({ t: s.titulo, html: negrito(s.texto) })),
        icHtml: dic(d.ic),
        artIdx: (idx * 3) % 12,
        youtube: a.video?.youtube ?? null,
        inicio,
        botoes: [],
      };
      if (reserva && ok) {
        const plat = d.plataforma;
        if (d.code) cp.codigo = codigoDe(d);
        cp.botoes = [{ tipo: "arquivo", texto: "Baixar APK", extra: "", href: `/baixar/${plat}` }];
        cp.qrSvg = await qr(`${SITE_URL}/baixar/${plat}`);
        return cp;
      }
      if (!ok || !p) return cp;

      const temArquivo = formasValidas.some((f) => f.tipo === "arquivo");
      const plat = p.plataforma;
      // O APK é universal: o mesmo código do Downloader serve à Android TV, à TV Box e ao Fire Stick.
      if (d.code && temArquivo) cp.codigo = codigoDe(d);
      cp.botoes = formasValidas.map((f): Botao => {
        if (f.tipo === "arquivo") {
          const extra = [p.versao ? `v${p.versao}` : "", mb(p.tamanho)].filter(Boolean).join(" · ");
          return { tipo: "arquivo", texto: f.rotulo || (plat === "windows" ? "Baixar instalador" : "Baixar APK"), extra, href: `/baixar/${plat}` };
        }
        if (f.tipo === "loja_oficial") {
          const loja = LOJA_POR_PLATAFORMA[plat];
          const src = BADGES[plat];
          if (!loja) return { tipo: "link", texto: "Ver na loja", href: f.url! };
          return src ? { tipo: "badge", href: f.url!, src, alt: `Disponível na ${loja}` } : { tipo: "link", texto: `Ver na ${loja}`, href: f.url! };
        }
        return { tipo: "link", texto: f.rotulo, href: f.url! };
      });
      if (temArquivo) {
        // Instalador do Windows é baixado no próprio computador: sem QR Code.
        if (plat !== "windows") cp.qrSvg = await qr(`${SITE_URL}/baixar/${plat}`);
        cp.meta = { data: dataBR(p.publicada_em), sha256: p.sha256, notas: p.notas };
      }
      return cp;
    }),
  );
  // Cartão sem app não vai para a página (nem oculto por CSS).
  return todos.filter((x) => x.ok);
}
