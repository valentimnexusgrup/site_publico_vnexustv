import { Pagina } from "@/components/Moldura";
import { blocosLegais } from "@/conteudo/texto";
import { dataBR } from "@/lib/montar";
import { lerTudo } from "@/lib/tudo";

/** Termos e Privacidade: texto editado no painel (tela Site público); vazio → rascunho do site. */
export default async function PaginaTexto({ qual, titulo }: { qual: "termos" | "privacidade"; titulo: string }) {
  const { conteudo: c, planos, revisao } = await lerTudo();
  const doc = c[qual];
  const data = dataBR(doc.atualizado_em);
  return (
    <Pagina c={c} planos={planos.length > 0} base="/" revisao={revisao}>
      <main className="vx-doc">
        <h1>{titulo}</h1>
        {data && <p className="vx-doc-sub">Última atualização: {data}</p>}
        {blocosLegais(doc.texto).map((b, i) =>
          b.tipo === "h2" ? <h2 key={i} dangerouslySetInnerHTML={{ __html: b.html }} /> : <p key={i} dangerouslySetInnerHTML={{ __html: b.html }} />,
        )}
      </main>
    </Pagina>
  );
}
