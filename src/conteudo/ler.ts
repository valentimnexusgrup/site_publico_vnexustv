import "server-only";
import { z } from "zod";
import { API_SITE, SITE_HOST, TAG_PAINEL, type Cartao } from "@/config/site";
import { PADRAO } from "@/conteudo/padrao";
import { falhaSegura } from "@/lib/api";
import type { Aparelho, Conteudo, TextoLegal } from "@/conteudo/tipos";

// Validação tolerante: cada campo inválido vira "vazio" sozinho (e cai no padrão do protótipo). Campos desconhecidos são ignorados.
const S = z.string().nullish().catch(null);
const lista = <T extends z.ZodTypeAny>(item: T) => z.array(item.catch(null as never)).nullish().catch(null);
const obj = <T extends z.ZodRawShape>(shape: T) => z.object(shape).nullish().catch(null);

const passo = obj({ titulo: S, texto: S });
const aparelho = obj({
  nome: S,
  subtitulo: S,
  aviso: S,
  passos: lista(passo),
  video: obj({ youtube: z.string().regex(/^[\w-]{11}$/).nullish().catch(null) }),
  capitulos: lista(obj({ passo: z.number().int().min(1).nullish().catch(null), inicio: z.number().min(0).nullish().catch(null) })),
});
const legal = obj({ texto: S, atualizado_em: S });

const Rota = z.object({
  atualizado_em: S,
  seo: obj({ titulo: S, descricao: S }),
  contato: obj({ whatsapp: S, mensagem: S }),
  downloader: obj({ codigo: S, endereco: S }),
  secoes: obj({
    topo: obj({ selo: S, titulo: S, titulo_destaque: S, texto: S, botao_principal: S, botao_secundario: S, selos: lista(S) }),
    downloads: obj({ titulo: S, texto: S, aviso: S }),
    como_funciona: obj({ titulo: S, passos: lista(obj({ icone: S, titulo: S, texto: S })) }),
    recursos: lista(obj({ titulo: S, texto: S })),
    planos: obj({ titulo: S, texto: S, beneficios: lista(S), botao: S }),
    duvidas: obj({ titulo: S }),
    chamada: obj({ titulo: S, texto: S, botao: S }),
    rodape: obj({ aviso_legal: S }),
  }),
  faq: lista(obj({ pergunta: S, resposta: S })),
  aparelhos: z.record(z.string(), aparelho).nullish().catch(null),
  termos: legal,
  privacidade: legal,
});
type Rota = z.infer<typeof Rota>;

/** Campo vazio ("", só espaços, null) → padrão. */
const t = (v: string | null | undefined, padrao: string) => (typeof v === "string" && v.trim() ? v : padrao);

/** Lista vazia → padrão; itens vazios caem no item do padrão na mesma posição (ou somem). */
function itens<P extends Record<string, string>, R extends { [K in keyof P]?: string | null } | null | undefined>(
  v: R[] | null | undefined,
  padrao: P[],
): P[] {
  const l = (v || []).filter(Boolean) as NonNullable<R>[];
  if (!l.length) return padrao;
  const out = l.map((it, i) => {
    const base = padrao[i] || ({} as P);
    const r = {} as P;
    for (const k of Object.keys(padrao[0] || it) as (keyof P)[]) r[k] = t(it[k] as string | null, base[k] ?? "") as P[keyof P];
    return r;
  });
  return out.filter((r) => Object.values(r).some((x) => x));
}
const textos = (v: (string | null | undefined)[] | null | undefined, padrao: string[]) => {
  const l = (v || []).filter((x): x is string => !!x && !!x.trim());
  return l.length ? l : padrao;
};

function juntarAparelho(r: NonNullable<Rota["aparelhos"]>[string] | undefined, p: Aparelho): Aparelho {
  if (!r) return p;
  return {
    nome: t(r.nome, p.nome),
    subtitulo: t(r.subtitulo, p.subtitulo),
    // null ou vazio na rota = sem aviso (o painel desligou o aviso)
    aviso: r.aviso && r.aviso.trim() ? r.aviso : null,
    passos: itens(r.passos, p.passos),
    // vídeo e capítulos vêm só da rota (sem padrão do protótipo)
    video: r.video?.youtube ? { youtube: r.video.youtube } : null,
    capitulos: (r.capitulos || [])
      .filter((c): c is { passo: number; inicio: number } => !!c && c.passo != null && c.inicio != null)
      .sort((a, b) => a.passo - b.passo),
  };
}
const juntarLegal = (r: Rota["termos"], p: TextoLegal): TextoLegal =>
  r?.texto && r.texto.trim() ? { texto: r.texto, atualizado_em: r.atualizado_em || null } : p;

export function juntar(r: Rota | null): Conteudo {
  const P = PADRAO;
  if (!r) return P;
  const s = r.secoes || {};
  const whats = r.contato?.whatsapp && /^\d{12,13}$/.test(r.contato.whatsapp) ? r.contato.whatsapp : P.contato.whatsapp;
  const aparelhos = {} as Conteudo["aparelhos"];
  for (const k of Object.keys(P.aparelhos) as Cartao[]) aparelhos[k] = juntarAparelho(r.aparelhos?.[k] ?? undefined, P.aparelhos[k]);
  return {
    atualizado_em: r.atualizado_em || null,
    seo: { titulo: t(r.seo?.titulo, P.seo.titulo), descricao: t(r.seo?.descricao, P.seo.descricao) },
    contato: { whatsapp: whats, mensagem: t(r.contato?.mensagem, P.contato.mensagem) },
    downloader: {
      codigo: r.downloader?.codigo && r.downloader.codigo.trim() ? r.downloader.codigo.trim() : null,
      endereco: t(r.downloader?.endereco, `https://${SITE_HOST}/baixar/firetv`),
    },
    secoes: {
      topo: {
        selo: t(s.topo?.selo, P.secoes.topo.selo),
        titulo: t(s.topo?.titulo, P.secoes.topo.titulo),
        titulo_destaque: t(s.topo?.titulo_destaque, P.secoes.topo.titulo_destaque),
        texto: t(s.topo?.texto, P.secoes.topo.texto),
        botao_principal: t(s.topo?.botao_principal, P.secoes.topo.botao_principal),
        botao_secundario: t(s.topo?.botao_secundario, P.secoes.topo.botao_secundario),
        selos: textos(s.topo?.selos, P.secoes.topo.selos),
      },
      downloads: {
        titulo: t(s.downloads?.titulo, P.secoes.downloads.titulo),
        texto: t(s.downloads?.texto, P.secoes.downloads.texto),
        aviso: t(s.downloads?.aviso, P.secoes.downloads.aviso),
      },
      como_funciona: {
        titulo: t(s.como_funciona?.titulo, P.secoes.como_funciona.titulo),
        passos: itens(s.como_funciona?.passos, P.secoes.como_funciona.passos),
      },
      recursos: itens(s.recursos, P.secoes.recursos),
      planos: {
        titulo: t(s.planos?.titulo, P.secoes.planos.titulo),
        texto: t(s.planos?.texto, P.secoes.planos.texto),
        beneficios: textos(s.planos?.beneficios, P.secoes.planos.beneficios),
        botao: t(s.planos?.botao, P.secoes.planos.botao),
      },
      duvidas: { titulo: t(s.duvidas?.titulo, P.secoes.duvidas.titulo) },
      chamada: {
        titulo: t(s.chamada?.titulo, P.secoes.chamada.titulo),
        texto: t(s.chamada?.texto, P.secoes.chamada.texto),
        botao: t(s.chamada?.botao, P.secoes.chamada.botao),
      },
      rodape: { aviso_legal: t(s.rodape?.aviso_legal, P.secoes.rodape.aviso_legal) },
    },
    faq: itens(r.faq, P.faq),
    aparelhos,
    termos: juntarLegal(r.termos, P.termos),
    privacidade: juntarLegal(r.privacidade, P.privacidade),
  };
}

/**
 * Lê /api/publico/site. No build ou em desenvolvimento, uma falha vira os textos do protótipo.
 * Em produção, a falha lança erro: o Next mantém a última página boa (não troca os textos do painel pelos do protótipo).
 */
export async function lerConteudo(): Promise<Conteudo> {
  let bruto: unknown = null;
  try {
    if (process.env.VX_DEMO === "1" && process.env.VX_SITE_REAL !== "1") {
      bruto = (await import("@/demo/site.json")).default;
    } else {
      const url = process.env.VX_API_SITE || API_SITE; // VX_API_SITE: só para testar falhas localmente
      const r = await fetch(`${url}?t=${Date.now()}`, { next: { revalidate: 60, tags: [TAG_PAINEL] } });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      bruto = await r.json();
    }
  } catch (e) {
    if (!falhaSegura()) throw e;
    bruto = null;
  }
  const p = Rota.safeParse(bruto);
  if (!p.success && !falhaSegura()) throw new Error("Resposta inválida de /api/publico/site");
  return juntar(p.success ? p.data : null);
}
