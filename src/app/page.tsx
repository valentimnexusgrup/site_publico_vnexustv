import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import { IrPara, WaLink } from "@/components/Acoes";
import Downloads from "@/components/Downloads";
import Faq from "@/components/Faq";
import { Pagina } from "@/components/Moldura";
import { SITE_URL } from "@/config/site";
import { lerConteudo } from "@/conteudo/ler";
import { foneBR, html, negrito } from "@/conteudo/texto";
import { lerPlanos, lerVersoes } from "@/lib/api";
import { MOVIES, SERIES, art, waIc } from "@/lib/arte";
import { montarCartoes } from "@/lib/montar";

// Revalida a cada 60 s (ISR): conteúdo, versões e planos novos aparecem em até 1 minuto.
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await lerConteudo();
  return {
    title: seo.titulo,
    description: seo.descricao,
    // O Next substitui (não mistura) o openGraph do layout, então repete as partes fixas aqui.
    openGraph: {
      type: "website", locale: "pt_BR", url: SITE_URL, siteName: "VNEXUS TV",
      title: seo.titulo, description: seo.descricao,
      images: [{ url: "/logo.png", width: 835, height: 521, alt: "VNEXUS TV" }],
    },
    twitter: { card: "summary_large_image", title: seo.titulo, description: seo.descricao, images: ["/logo.png"] },
  };
}

const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default async function Home() {
  const [c, versoes, planos] = await Promise.all([lerConteudo(), lerVersoes(), lerPlanos()]);
  const cartoes = await montarCartoes(versoes, c);
  const s = c.secoes;
  const temPlanos = planos.length > 0;
  const tvs = [MOVIES[7], SERIES[0], MOVIES[0], MOVIES[1], MOVIES[2], SERIES[2]].map((m) => art(m)).join("");

  return (
    <Pagina c={c} planos={temPlanos}>
      <main>
        <section className="shero">
          <div className="sh-txt">
            <span className="spill" {...html(s.topo.selo)} />
            <h1 dangerouslySetInnerHTML={{ __html: `${negrito(s.topo.titulo)}<br><span class="grad">${negrito(s.topo.titulo_destaque)}</span>` }} />
            <p {...html(s.topo.texto)} />
            <div className="sh-acts">
              <IrPara id="sdl" className="sbtn pri">⬇ {s.topo.botao_principal}</IrPara>
              <WaLink className="sbtn wa" html={`${waIc}${negrito(s.topo.botao_secundario)}`} />
            </div>
            <div className="sh-mini">{s.topo.selos.map((x, i) => <span key={i} dangerouslySetInnerHTML={{ __html: `✔ ${negrito(x)}` }} />)}</div>
          </div>
          <div className="sh-art" aria-hidden="true">
            <div className="tvm">
              <div className="tvs">
                <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: tvs }} />
                <Image className="logo" src="/logo.png" alt="" width={51} height={32} sizes="51px" />
              </div>
              <i />
            </div>
            <div className="phm" dangerouslySetInnerHTML={{ __html: art(MOVIES[2]) }} />
          </div>
        </section>

        <section className="ssec" id="sdl">
          <div className="ssec-h">
            <span className="spill">Downloads</span>
            <h2 {...html(s.downloads.titulo)} />
            <p {...html(s.downloads.texto)} />
          </div>
          <Downloads cartoes={cartoes} aviso={s.downloads.aviso} />
        </section>

        <section className="ssec" id="show">
          <div className="ssec-h"><span className="spill">Como funciona</span><h2 {...html(s.como_funciona.titulo)} /></div>
          <div className="hsteps">
            {s.como_funciona.passos.map((p, i) => (
              <div key={i} className="hstep"><i aria-hidden="true">{p.icone || ["⬇", "👤", "📺"][i] || ""}</i><em aria-hidden="true">{i + 1}</em><b {...html(p.titulo)} /><p {...html(p.texto)} /></div>
            ))}
          </div>
          <div className="feats">
            {s.recursos.map((f, i) => (
              <div key={i} className="feat"><b {...html(f.titulo)} /><span {...html(f.texto)} /></div>
            ))}
          </div>
        </section>

        {temPlanos && (
          <section className="ssec" id="splans">
            <div className="ssec-h">
              <span className="spill">Planos</span>
              <h2 {...html(s.planos.titulo)} />
              <p {...html(s.planos.texto)} />
            </div>
            <div className={`splans vx-splans${planos.length === 4 ? " vx-splans-4" : ""}`}>
              {planos.map((p, i) => (
                <div key={p.id} className={`splan ${i === 1 ? "hl" : ""}`}>
                  {i === 1 && <span className="best">Mais escolhido</span>}
                  <b>{p.nome}</b>
                  <div className="pr" style={{ "--n": brl(p.preco).length } as CSSProperties}>{brl(p.preco)}</div>
                  <span>{p.dias} dias · {p.telas} {p.telas === 1 ? "tela" : "telas"}</span>
                  <ul>{s.planos.beneficios.map((b, j) => <li key={j} {...html(b)} />)}</ul>
                  <WaLink className={`sbtn ${i === 1 ? "pri" : "ghost"} full`} html={negrito(s.planos.botao)} />
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="ssec" id="sfaq">
          <div className="ssec-h"><span className="spill">Dúvidas</span><h2 {...html(s.duvidas.titulo)} /></div>
          <Faq itens={c.faq} />
        </section>

        <section className="scta">
          <h2 {...html(s.chamada.titulo)} />
          <p dangerouslySetInnerHTML={{ __html: `${negrito(s.chamada.texto)} ${foneBR(c.contato.whatsapp)}` }} />
          <WaLink className="sbtn wa" html={`${waIc}${negrito(s.chamada.botao)}`} />
        </section>
      </main>
    </Pagina>
  );
}
