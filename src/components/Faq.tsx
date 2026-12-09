"use client";
import { useState } from "react";
import { html } from "@/conteudo/texto";

/** Perguntas frequentes: abre/fecha instantâneo, a primeira começa aberta (como o protótipo). */
export default function Faq({ itens }: { itens: { pergunta: string; resposta: string }[] }) {
  const [aberta, setAberta] = useState(0);
  return (
    <div className="faq">
      {itens.map(({ pergunta, resposta }, i) => (
        <div key={i} className={`fq ${aberta === i ? "open" : ""}`}>
          <button aria-expanded={aberta === i} onClick={() => setAberta(aberta === i ? -1 : i)}>
            <span style={{ all: "unset" }} {...html(pergunta)} /><span aria-hidden="true">{aberta === i ? "−" : "+"}</span>
          </button>
          {aberta === i && <p {...html(resposta)} />}
        </div>
      ))}
    </div>
  );
}
