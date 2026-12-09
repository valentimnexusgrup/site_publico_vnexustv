"use client";
import { useState } from "react";
import { FAQ } from "@/lib/devs";

/** Perguntas frequentes: abre/fecha instantâneo, a primeira começa aberta (como o protótipo). */
export default function Faq() {
  const [aberta, setAberta] = useState(0);
  return (
    <div className="faq">
      {FAQ.map(([q, r], i) => (
        <div key={i} className={`fq ${aberta === i ? "open" : ""}`}>
          <button aria-expanded={aberta === i} onClick={() => setAberta(aberta === i ? -1 : i)}>
            {q}<span aria-hidden="true">{aberta === i ? "−" : "+"}</span>
          </button>
          {aberta === i && <p>{r}</p>}
        </div>
      ))}
    </div>
  );
}
