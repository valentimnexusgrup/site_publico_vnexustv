import { Pagina } from "@/components/Moldura";
import { lerConteudo } from "@/conteudo/ler";
import { blocosLegais } from "@/conteudo/texto";
import { lerPlanos } from "@/lib/api";
import { dataBR } from "@/lib/montar";

/** Termos e Privacidade: texto editado no painel (tela Site público); vazio → rascunho do site. */
export default async function PaginaTexto({ qual, titulo }: { qual: "termos" | "privacidade"; titulo: string }) {
  const [c, planos] = await Promise.all([lerConteudo(), lerPlanos()]);
  const doc = c[qual];
  const data = dataBR(doc.atualizado_em);
  return (
    <Pagina c={c} planos={planos.length > 0} base="/">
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
