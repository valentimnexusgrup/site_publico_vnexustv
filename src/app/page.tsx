import Image from "next/image";
import { IrPara, WaLink } from "@/components/Acoes";
import Downloads from "@/components/Downloads";
import Faq from "@/components/Faq";
import { Flutuantes, Menu, Rodape } from "@/components/Moldura";
import { SUP } from "@/config/site";
import { lerPlanos, lerVersoes } from "@/lib/api";
import { MOVIES, SERIES, art, waIc } from "@/lib/arte";
import { montarCartoes } from "@/lib/montar";

// Revalida a cada 60 s (ISR): versões e planos novos aparecem em até 1 minuto.
export const revalidate = 60;

const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default async function Home() {
  const [versoes, planos] = await Promise.all([lerVersoes(), lerPlanos()]);
  const cartoes = await montarCartoes(versoes);
  const temPlanos = planos.length > 0;
  const tvs = [MOVIES[7], SERIES[0], MOVIES[0], MOVIES[1], MOVIES[2], SERIES[2]].map((m) => art(m)).join("");

  return (
    <div className="spage">
      <Menu planos={temPlanos} />
      <main>
        <section className="shero">
          <div className="sh-txt">
            <span className="spill">Reprodutor de listas IPTV</span>
            <h1>Sua lista IPTV,<br /><span className="grad">em todas as telas.</span></h1>
            <p>TV Box, Fire Stick, Android TV, celular e Smart TV. Guia de programação, filmes e séries organizados e um player rápido. Você traz a sua lista, o VNEXUS TV faz o resto.</p>
            <div className="sh-acts">
              <IrPara id="sdl" className="sbtn pri">⬇ Baixar agora</IrPara>
              <WaLink className="sbtn wa" html={`${waIc}Fale com a gente`} />
            </div>
            <div className="sh-mini"><span>✔ Xtream Codes, M3U e MAC</span><span>✔ Guia EPG</span><span>✔ Multi-tela</span></div>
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
            <h2>Escolha o seu aparelho</h2>
            <p>Cada aparelho tem seu jeito de instalar. Selecione o seu e siga o passo a passo.</p>
          </div>
          <Downloads cartoes={cartoes} />
        </section>

        <section className="ssec" id="show">
          <div className="ssec-h"><span className="spill">Como funciona</span><h2>Três passos e pronto</h2></div>
          <div className="hsteps">
            {[["⬇", "Baixe o app", "No seu aparelho, pelo site ou pela loja oficial."], ["👤", "Crie sua conta", "Escolha um nome de usuário. Liberamos seu acesso rapidinho."], ["📺", "Adicione sua lista", "Cole sua lista IPTV (ou receba a sua já configurada) e assista."]].map((s, i) => (
              <div key={i} className="hstep"><i aria-hidden="true">{s[0]}</i><em aria-hidden="true">{i + 1}</em><b>{s[1]}</b><p>{s[2]}</p></div>
            ))}
          </div>
          <div className="feats">
            {[["Guia de programação", "Grade completa estilo operadora."], ["Filmes e séries", "Capas, sinopses, temporadas e “continuar assistindo”."], ["Multi-tela", "Até 4 canais ao mesmo tempo."], ["Velocidade", "Assista filmes e séries de 0.5x a 2x."], ["Controle parental", "PIN para proteger categorias."], ["Vários aparelhos", "TV, TV Box, Fire Stick e celular."]].map((f) => (
              <div key={f[0]} className="feat"><b>{f[0]}</b><span>{f[1]}</span></div>
            ))}
          </div>
        </section>

        {temPlanos && (
          <section className="ssec" id="splans">
            <div className="ssec-h">
              <span className="spill">Planos</span>
              <h2>Mensalidade do aplicativo</h2>
              <p>O plano é para usar o VNEXUS TV. A lista IPTV é contratada com o seu provedor.</p>
            </div>
            <div className="splans">
              {planos.map((p, i) => (
                <div key={p.id} className={`splan ${i === 1 ? "hl" : ""}`}>
                  {i === 1 && <span className="best">Mais escolhido</span>}
                  <b>{p.nome}</b>
                  <div className="pr">{brl(p.preco)}</div>
                  <span>{p.dias} dias · {p.telas} {p.telas === 1 ? "tela" : "telas"}</span>
                  <ul><li>Todos os recursos</li><li>Suporte pelo WhatsApp</li><li>Atualizações incluídas</li></ul>
                  <WaLink className={`sbtn ${i === 1 ? "pri" : "ghost"} full`}>Assinar pelo WhatsApp</WaLink>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="ssec" id="sfaq">
          <div className="ssec-h"><span className="spill">Dúvidas</span><h2>Perguntas frequentes</h2></div>
          <Faq />
        </section>

        <section className="scta">
          <h2>Ficou com dúvida? Chama a gente.</h2>
          <p>Atendimento pelo WhatsApp {SUP}</p>
          <WaLink className="sbtn wa" html={`${waIc}Abrir WhatsApp`} />
        </section>
      </main>
      <Rodape />
      <Flutuantes />
    </div>
  );
}
