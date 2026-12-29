"use client";
import { useState } from "react";
import { html } from "@/conteudo/texto";

/** Perguntas frequentes: abre/fecha instantâneo, a primeira começa aberta (como o protótipo). */
export default function Faq({ itens }: { itens: { pergunta: string; resposta: string }[] }) {
  // Guarda a posição e o texto: se o painel mudar a ordem das perguntas, a que a pessoa abriu continua aberta.
  const [marca, setMarca] = useState({ i: 0, pergunta: itens[0]?.pergunta ?? "" });
  const achada = marca.i < 0 ? -1 : itens.findIndex((x) => x.pergunta === marca.pergunta);
  const aberta = achada >= 0 ? achada : marca.i;
  return (
    <div className="faq">
      {itens.map(({ pergunta, resposta }, i) => (
        <div key={i} className={`fq ${aberta === i ? "open" : ""}`}>
          <button aria-expanded={aberta === i} onClick={() => setMarca(aberta === i ? { i: -1, pergunta: "" } : { i, pergunta })}>
            <span style={{ all: "unset" }} {...html(pergunta)} /><span aria-hidden="true">{aberta === i ? "−" : "+"}</span>
          </button>
          {aberta === i && <p {...html(resposta)} />}
        </div>
      ))}
    </div>
  );
}
