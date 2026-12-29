import { createPublicKey, verify } from "node:crypto";
import { revalidateTag } from "next/cache";
import { after } from "next/server";
import { API_PLANOS, API_SITE, API_VERSOES, CHAVE_PUBLICA_AVISO, TAG_PAINEL } from "@/config/site";

/**
 * Aviso do painel: "salvei uma mudança". O corpo é a hora (ms) e o cabeçalho traz a assinatura Ed25519.
 * A chave privada fica só no painel; aqui há só a pública. O aviso não leva conteúdo: o site lê as rotas do painel.
 */
export const maxDuration = 30;

const VALIDADE = 60_000;
const chave = createPublicKey({ key: Buffer.from(CHAVE_PUBLICA_AVISO, "base64"), format: "der", type: "spki" });

function assinaturaValida(hora: string, assinatura: string | null): boolean {
  if (!assinatura || !/^\d{13}$/.test(hora) || Math.abs(Date.now() - Number(hora)) > VALIDADE) return false;
  try {
    return verify(null, Buffer.from(`atualizar-site:${hora}`), chave, Buffer.from(assinatura, "base64"));
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  const hora = (await req.text()).slice(0, 20);
  if (!assinaturaValida(hora, req.headers.get("x-assinatura"))) return Response.json({ erro: "Não autorizado" }, { status: 401 });

  // Painel com problema: nada muda, fica o último conteúdo bom.
  const boas = await Promise.all(
    [API_SITE, API_PLANOS, API_VERSOES].map((u) =>
      fetch(`${u}?t=${hora}-conferir`, { cache: "no-store", signal: AbortSignal.timeout(8000) }).then((r) => r.ok, () => false),
    ),
  );
  if (boas.includes(false)) return Response.json({ erro: "Painel indisponível" }, { status: 503 });

  // "max": enquanto a página nova é montada (ou se a montagem falhar), continua no ar a última boa.
  revalidateTag(TAG_PAINEL, "max");
  // Já monta as páginas novas, sem esperar a próxima visita.
  const origem = new URL(req.url).origin;
  after(() => Promise.allSettled(["/", "/api/revisao", "/termos", "/privacidade"].map((p) => fetch(origem + p, { cache: "no-store" }))));
  return Response.json({ ok: true });
}
