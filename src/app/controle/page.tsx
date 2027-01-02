import type { Metadata } from "next";
import { Pagina } from "@/components/Moldura";
import { lerTudo } from "@/lib/tudo";

// Endereço do QR Code que a TV mostra em "Conectar celular" (CONTROLE REMOTO/ENGENHARIA-CONTROLE-REMOTO.md).
// Quem lê com a câmera comum cai aqui. O que vem depois de "#" é só para o app: esta página não lê, não mostra nem envia.
export const revalidate = 60;
export const metadata: Metadata = {
  title: "Controle remoto pelo celular — VNEXUS TV",
  description: "Abra o VNEXUS TV no celular, toque em Controle e depois em Ler o QR Code.",
  alternates: { canonical: "/controle" },
  robots: { index: false, follow: false },
};

const PASSOS = [
  ["📱", "Abra o VNEXUS TV no celular", "Entre com a mesma conta que está na TV."],
  ["📺", "Toque em Controle", "É o último botão da barra de baixo."],
  ["📷", "Toque em Ler o QR Code", "Aponte para o código que está na TV."],
];

export default async function Controle() {
  const { conteudo: c, planos, revisao } = await lerTudo();
  return (
    <Pagina c={c} planos={planos.length > 0} base="/" revisao={revisao}>
      <main>
        <section className="ssec">
          <div className="ssec-h vx-ctl">
            <span className="spill">Controle remoto</span>
            <h1>Leia este código pelo aplicativo</h1>
            <p>Abra o VNEXUS TV no celular, toque em Controle e depois em Ler o QR Code.</p>
          </div>
          <div className="hsteps">
            {PASSOS.map(([icone, titulo, texto], i) => (
              <div key={titulo} className="hstep"><i aria-hidden="true">{icone}</i><em aria-hidden="true">{i + 1}</em><b>{titulo}</b><p>{texto}</p></div>
            ))}
          </div>
          <div className="vx-ctl-b">
            <p>Ainda não tem o aplicativo no celular?</p>
            <a className="sbtn pri" href="/baixar/android">⬇ Baixar para celular Android</a>
          </div>
        </section>
      </main>
    </Pagina>
  );
}
