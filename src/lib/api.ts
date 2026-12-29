import "server-only";
import { API_PLANOS, API_VERSOES, TAG_PAINEL } from "@/config/site";
import { DEMO_PLANOS, DEMO_VERSOES } from "@/demo/versoes";

export type Plataforma = "android" | "firetv" | "webos" | "tizen" | "ios" | "windows";
export type TipoForma = "arquivo" | "loja_oficial" | "testflight" | "app_web" | "link_externo";

export type Forma = {
  tipo: TipoForma;
  rotulo: string;
  url: string | null;
  tutorial: string | null;
  imagem: string | null;
  principal?: boolean;
};

export type VersaoPlataforma = {
  plataforma: Plataforma;
  nome: string;
  forma_principal: TipoForma;
  disponivel: boolean;
  mensagem: string | null;
  versao: string | null;
  codigo_build: number | null;
  notas: string | null;
  publicada_em: string | null;
  tamanho: number | null;
  sha256: string | null;
  link: string;
  formas: Forma[];
};

export type Plano = { id: string; nome: string; preco: number; dias: number; telas: number };

/** Modo demonstração (só para comparar com o protótipo em desenvolvimento): VX_DEMO=1. */
const DEMO = process.env.VX_DEMO === "1";

/**
 * Durante o build (ou em desenvolvimento) uma falha vira "sem dados".
 * Em produção, uma falha na revalidação lança erro: o Next mantém a última página boa (ISR).
 */
export function falhaSegura(): boolean {
  return process.env.NEXT_PHASE === "phase-production-build" || process.env.NODE_ENV !== "production";
}

async function lerJson(url: string): Promise<unknown | null> {
  try {
    // ?t=: cada montagem lê o dado novo, sem parar no cache de 60 s do painel (o cache que vale é o da página).
    const r = await fetch(`${url}?t=${Date.now()}`, { next: { revalidate: 60, tags: [TAG_PAINEL] } });
    if (r.status === 404) return null; // rota ainda não existe
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return await r.json();
  } catch (e) {
    if (falhaSegura()) return null;
    throw e;
  }
}

/**
 * null = nenhuma resposta boa da rota (falha no build ou em desenvolvimento): o site usa a reserva dos 4 cartões Android.
 * VX_API_VERSOES: só para testar localmente com uma resposta simulada (sem cache).
 */
export async function lerVersoes(): Promise<VersaoPlataforma[] | null> {
  const teste = process.env.VX_API_VERSOES;
  if (teste) {
    try {
      const r = await fetch(teste, { cache: "no-store" });
      if (!r.ok) return null;
      const j = (await r.json()) as { plataformas?: VersaoPlataforma[] };
      return Array.isArray(j?.plataformas) ? j.plataformas : null;
    } catch {
      return null;
    }
  }
  if (DEMO) return DEMO_VERSOES;
  const j = (await lerJson(API_VERSOES)) as { plataformas?: VersaoPlataforma[] } | null;
  return Array.isArray(j?.plataformas) ? j.plataformas : null;
}

export async function lerPlanos(): Promise<Plano[]> {
  if (DEMO) return DEMO_PLANOS;
  const j = (await lerJson(API_PLANOS)) as { planos?: Plano[] } | null;
  return Array.isArray(j?.planos) ? j.planos : [];
}
