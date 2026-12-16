"use client";
import { useRef, useState } from "react";
import type { CartaoPronto } from "@/lib/montar";
import { WaLink } from "@/components/Acoes";
import { toast } from "@/components/Toast";
import { MOVIES, art } from "@/lib/arte";
import { negrito } from "@/conteudo/texto";

const SHIELD = '<svg class="ico s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>';
const PLAY = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4v16l13-8z" fill="currentColor"/></svg>';
const WA_IC = '<svg class="ico s" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>';

const mmss = (s: number) => `${(s / 60) | 0}:${String(Math.floor(s) % 60).padStart(2, "0")}`;

/** Bloco de vídeo (.tvid): só com vídeo do YouTube cadastrado no painel. Sem capítulos, o vídeo ocupa a largura toda. */
function Video({ d, ch, onCh, tocando, tocar }: { d: CartaoPronto; ch: number | null; onCh: (i: number) => void; tocando: number | null; tocar: (s: number) => void }) {
  const caps = d.steps.map((s, i) => ({ s, i, inicio: d.inicio[i] })).filter((x): x is { s: typeof x.s; i: number; inicio: number } => x.inicio != null);
  const duracao = caps.length ? Math.max(...caps.map((x) => x.inicio)) : null;
  return (
    <div className={`tvid${caps.length ? "" : " vx-tvid-1"}`}>
      <div className="tv-screen" onClick={() => tocando === null && tocar(ch != null ? d.inicio[ch] ?? 0 : 0)} role="button" tabIndex={0} aria-label={`Assistir: como instalar no ${d.n}`}
        onKeyDown={(e) => { if ((e.key === "Enter" || e.key === " ") && tocando === null) { e.preventDefault(); tocar(0); } }}>
        <div dangerouslySetInnerHTML={{ __html: art(MOVIES[d.artIdx], { title: false }) }} style={{ display: "contents" }} />
        <div className="tv-ov">
          <span className="tv-play" dangerouslySetInnerHTML={{ __html: PLAY }} />
          <b>Como instalar no {d.n}</b>
          <span>Tutorial em vídeo · {d.steps.length} passos{duracao != null ? ` · ${mmss(duracao)}` : ""}</span>
        </div>
        <div className="tv-bar"><i style={{ width: `${ch != null && d.inicio[ch] != null ? (ch / d.steps.length) * 100 : 0}%` }} /></div>
        {tocando !== null && (
          <iframe key={tocando} className="vx-player" src={`https://www.youtube-nocookie.com/embed/${d.youtube}?autoplay=1&start=${Math.floor(tocando)}`} title={`Como instalar no ${d.n}`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        )}
      </div>
      {caps.length > 0 && (
        <div className="tv-ch">
          <span>Capítulos</span>
          {caps.map(({ s, i, inicio }) => (
            <button key={i} className={ch === i ? "on" : ""} onClick={() => onCh(i)}>
              <em>{mmss(inicio)}</em>{s.t}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Lateral({ d }: { d: CartaoPronto }) {
  if (!d.ok) {
    return (
      <div className="dsoon">
        <b>Em breve</b>
        <p>Estamos preparando a versão para {d.n}. Quer ser avisado no lançamento?</p>
        <WaLink className="sbtn wa full" html={`${WA_IC}Me avise no WhatsApp`} />
      </div>
    );
  }
  const sha = d.meta?.sha256;
  return (
    <>
      {d.codigo && (
        <div className="dcode">
          <span>{d.codigo.rotulo}</span>
          <b className={d.codigo.url ? "vx-dcode-url" : undefined}>{d.codigo.valor}</b>
          <small>{d.codigo.nota}</small>
        </div>
      )}
      {d.botoes.map((b, i) => {
        const cls = `sbtn ${i === 0 ? "pri" : "ghost"} full`;
        if (b.tipo === "arquivo") return <a key={i} className={cls} href={b.href}>⬇ {b.texto} {b.extra && <small>{b.extra}</small>}</a>;
        if (b.tipo === "badge") return (
          <a key={i} className="vx-badge" href={b.href} target="_blank" rel="noopener noreferrer">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={b.src} alt={b.alt} />
          </a>
        );
        return <a key={i} className={cls} href={b.href} target="_blank" rel="noopener noreferrer">{b.texto}</a>;
      })}
      {d.qrSvg && (
        <div className="dqr">
          <div className="qrb" role="img" aria-label="QR Code para baixar o app" dangerouslySetInnerHTML={{ __html: d.qrSvg }} />
          <span>Aponte a câmera do celular para baixar direto no aparelho</span>
        </div>
      )}
      {d.meta && (d.meta.data || sha || d.meta.notas) && (
        <div className="vx-meta">
          {d.meta.data && <div>Publicada em {d.meta.data}</div>}
          {sha && (
            <button type="button" title="Copiar SHA-256 completo" onClick={() => navigator.clipboard?.writeText(sha).then(() => toast("SHA-256 copiado"), () => {})}>
              SHA-256: {sha.slice(0, 16)}…
            </button>
          )}
          {d.meta.notas && (
            <details>
              <summary>Novidades desta versão</summary>
              <p>{d.meta.notas}</p>
            </details>
          )}
        </div>
      )}
    </>
  );
}

export default function Downloads({ cartoes, aviso }: { cartoes: CartaoPronto[]; aviso: string }) {
  // Abre no Fire TV Stick se ele estiver visível; senão, no primeiro cartão visível.
  const [dev, setDev] = useState(() => (cartoes.some((x) => x.k === "fire") ? "fire" : cartoes[0]?.k));
  const [ch, setCh] = useState<number | null>(null);
  const [barraCh, setBarraCh] = useState<number | null>(null); // último passo com capítulo (anima a .tv-bar)
  const [tocando, setTocando] = useState<number | null>(null); // segundo em que o vídeo foi aberto
  const painel = useRef<HTMLDivElement>(null);
  // Se o selecionado sumir da lista, vale o primeiro visível.
  const d = cartoes.find((x) => x.k === dev) ?? cartoes[0];

  // Passo ou capítulo: marca .on; se o passo tem capítulo, anima a .tv-bar e leva o vídeo a esse segundo.
  const passo = (i: number) => {
    if (!d) return;
    setCh(i);
    const s = d.inicio[i];
    if (!d.youtube || s == null) return;
    setBarraCh(i);
    setTocando(s);
  };

  const escolher = (k: string) => {
    setDev(k);
    setCh(null);
    setBarraCh(null);
    setTocando(null);
    // No celular, rola suave até o painel do aparelho (como o protótipo).
    if (window.matchMedia("(max-width:700px)").matches) {
      requestAnimationFrame(() => {
        const t = painel.current;
        if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 70, behavior: "smooth" });
      });
    }
  };

  if (!d) return null;

  return (
    <>
      <div className="dgrid vx-dgrid" role="tablist" aria-label="Aparelhos">
        {cartoes.map((x) => (
          <button key={x.k} role="tab" aria-selected={x.k === d.k} className={`dcard ${x.k === d.k ? "on" : ""}`} onClick={() => escolher(x.k)}>
            <span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: x.icHtml }} />
            <b>{x.n}</b>
            <span>{x.s}</span>
            <em className={x.ok ? "ok" : "soon"}>{x.ok ? "Disponível" : "Em breve"}</em>
          </button>
        ))}
      </div>
      <div className="dpanel" ref={painel}>
        <div className="dp-main">
          <div className="dp-h">
            <span className="vx-ic" dangerouslySetInnerHTML={{ __html: d.icHtml }} />
            <div><h3>{d.n}</h3><span>{d.s}</span></div>
            <span className="sp" />
            {d.m.map((m) => <span key={m} className="mtag">{m}</span>)}
          </div>
          {d.warnHtml && <div className="dwarn" dangerouslySetInnerHTML={{ __html: "⚠ " + d.warnHtml }} />}
          {d.youtube && <Video key={d.k} d={d} ch={barraCh} onCh={passo} tocando={tocando} tocar={setTocando} />}
          <h4 className="dsub">Passo a passo escrito</h4>
          <ol className="dsteps">
            {d.steps.map((s, i) => (
              <li key={i} className={ch === i ? "on" : ""} onClick={() => passo(i)} tabIndex={0}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); passo(i); } }}>
                <b className="n">{i + 1}</b>
                <div>
                  <b>{s.t}</b>
                  {s.html && <p dangerouslySetInnerHTML={{ __html: s.html }} />}
                </div>
              </li>
            ))}
          </ol>
        </div>
        <aside className="dp-side">
          <Lateral d={d} />
          <div className="dsafe"><span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: SHIELD }} /><span dangerouslySetInnerHTML={{ __html: negrito(aviso) }} /></div>
        </aside>
      </div>
    </>
  );
}
