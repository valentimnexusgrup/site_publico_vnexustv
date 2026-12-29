import "server-only";
import { createHash } from "node:crypto";
import { cache } from "react";
import { lerConteudo } from "@/conteudo/ler";
import { lerPlanos, lerVersoes } from "@/lib/api";

/**
 * Tudo o que o painel controla, lido uma vez por montagem de página, com a "revisão":
 * um resumo do conteúdo. Mudou qualquer coisa no painel → muda a revisão.
 */
export const lerTudo = cache(async () => {
  const [conteudo, versoes, planos] = await Promise.all([lerConteudo(), lerVersoes(), lerPlanos()]);
  const revisao = createHash("sha256")
    .update(JSON.stringify([{ ...conteudo, atualizado_em: null }, versoes, planos]))
    .digest("hex")
    .slice(0, 16);
  return { conteudo, versoes, planos, revisao };
});
