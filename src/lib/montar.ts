import "server-only";
import QRCode from "qrcode";
import { BADGES, CODIGO_DOWNLOADER, SITE_HOST, SITE_URL, TEMPOS_CAPITULOS, VIDEOS } from "@/config/site";
import type { Forma, Plataforma, VersaoPlataforma } from "@/lib/api";
import { DEVS, LOJA_POR_PLATAFORMA } from "@/lib/devs";
import { dic } from "@/lib/arte";

export type Passo = { t: string; html: string; imagem?: string | null };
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
  warn?: string;
  ok: boolean;
  steps: Passo[];
  artIdx: number;
  video: string | null;
  tempos: number[];
  codigo?: { rotulo: string; valor: string; nota: string; url: boolean };
  botoes: Botao[];
  qrSvg?: string;
  meta?: { data: string | null; sha256: string | null; notas: string | null };
};

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

function temAlgumaForma(p: VersaoPlataforma) {
  return p.formas.some((f) => f.tipo !== "arquivo" && !!f.url);
}

function mb(bytes: number | null) {
  if (!bytes) return "";
  return (bytes / 1048576).toFixed(1).replace(".", ",") + " MB";
}

function dataBR(iso: string | null) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", year: "numeric" });
}

/** Tutorial do painel: uma linha = um passo; "Título: texto" vira título e texto. */
function passosDoTutorial(f: Forma): Passo[] | null {
  const linhas = (f.tutorial || "").split("\n").map((l) => l.trim()).filter(Boolean);
  if (!linhas.length) return null;
  return linhas.map((l, i) => {
    const j = l.indexOf(":");
    const t = j > 0 && l.slice(j + 1).trim() ? l.slice(0, j).trim() : l;
    const texto = j > 0 && l.slice(j + 1).trim() ? l.slice(j + 1).trim() : "";
    return { t, html: esc(texto), imagem: i === 0 ? f.imagem : null };
  });
}

export async function montarCartoes(versoes: VersaoPlataforma[]): Promise<CartaoPronto[]> {
  const porPlat = new Map<Plataforma, VersaoPlataforma>(versoes.map((v) => [v.plataforma, v]));
  const qrCache = new Map<string, string>();

  return Promise.all(
    DEVS.map(async (d, idx) => {
      const p = d.plataforma ? porPlat.get(d.plataforma) : undefined;
      const formasValidas = (p?.formas || []).filter((f) =>
        d.k === "firenew" ? f.tipo === "loja_oficial" && !!f.url : f.tipo === "arquivo" ? !!p?.disponivel : !!f.url,
      );
      const ok = !!p && (d.k === "firenew" ? formasValidas.length > 0 : p.disponivel || temAlgumaForma(p));

      // Passo a passo: o do protótipo, ou o tutorial da forma principal do painel.
      let steps: Passo[] = d.steps.map(([t, html]) => ({ t, html }));
      if (p && d.k !== "firenew" && p.formas[0]) {
        const tut = passosDoTutorial(p.formas[0]);
        if (tut) steps = tut;
      }

      const c: CartaoPronto = {
        k: d.k, n: d.n, s: d.s, m: d.m, warn: d.warn, ok, steps,
        icHtml: dic(d.ic),
        artIdx: (idx * 3) % 12,
        // No modo demonstração todos os cartões têm um vídeo de exemplo, só para comparar o bloco com o protótipo.
        video: process.env.VX_DEMO === "1" ? "/demo.mp4" : VIDEOS[d.k],
        tempos: TEMPOS_CAPITULOS[d.k] ?? steps.map((_, i) => i * 18),
        botoes: [],
      };
      if (!ok || !p) return c;

      const temArquivo = formasValidas.some((f) => f.tipo === "arquivo");
      const plat = p.plataforma;
      if (d.code && temArquivo) {
        const alvo = d.k === "fire" ? "firetv" : "android";
        c.codigo = CODIGO_DOWNLOADER
          ? { rotulo: "Código VNEXUS no Downloader", valor: CODIGO_DOWNLOADER, nota: "código definido na publicação", url: false }
          : { rotulo: "Endereço no Downloader", valor: `${SITE_HOST}/baixar/${alvo}`, nota: "digite este endereço no app Downloader", url: true };
      }
      c.botoes = formasValidas.map((f): Botao => {
        if (f.tipo === "arquivo") {
          const extra = [p.versao ? `v${p.versao}` : "", mb(p.tamanho)].filter(Boolean).join(" · ");
          return { tipo: "arquivo", texto: f.rotulo || "Baixar APK", extra, href: `/baixar/${plat}` };
        }
        if (f.tipo === "loja_oficial") {
          const loja = LOJA_POR_PLATAFORMA[plat];
          const src = BADGES[plat];
          return src ? { tipo: "badge", href: f.url!, src, alt: `Disponível na ${loja}` } : { tipo: "link", texto: `Ver na ${loja}`, href: f.url! };
        }
        return { tipo: "link", texto: f.rotulo, href: f.url! };
      });
      if (temArquivo) {
        const url = `${SITE_URL}/baixar/${plat}`;
        if (!qrCache.has(url)) {
          qrCache.set(url, await QRCode.toString(url, { type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark: "#0b0914", light: "#ffffff" } }));
        }
        c.qrSvg = qrCache.get(url);
        c.meta = { data: dataBR(p.publicada_em), sha256: p.sha256, notas: p.notas };
      }
      return c;
    }),
  );
}
