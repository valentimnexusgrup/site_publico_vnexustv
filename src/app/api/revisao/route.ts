import { lerTudo } from "@/lib/tudo";

/** Revisão do conteúdo no ar. Fica guardada na CDN: as páginas abertas consultam aqui sem chegar ao painel nem ao banco. */
export const dynamic = "force-static";
export const revalidate = 60;

export async function GET() {
  return Response.json({ revisao: (await lerTudo()).revisao });
}
