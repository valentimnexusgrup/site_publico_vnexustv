"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

const INTERVALO = 2000;
/** Mudança vista: confere de novo logo, porque a página pode terminar de ser montada um instante depois da revisão. */
const INTERVALO_MUDANCA = 500;
const TENTATIVAS = 8;
/** Aba esquecida aberta: depois de 5 min sem uso, confere 1 vez por minuto (poupa a cota da Vercel). Qualquer toque confere na hora. */
const PARADA = 5 * 60_000;
const INTERVALO_PARADA = 60_000;
const USO = ["pointermove", "pointerdown", "keydown", "scroll", "touchstart"] as const;

/**
 * Página aberta: confere a revisão a cada 2 s (só com a aba visível). Se mudou, troca só o que mudou,
 * sem recarregar: rolagem, aparelho escolhido, pergunta aberta e vídeo continuam como estavam.
 */
export default function AoVivo({ revisao }: { revisao: string }) {
  const router = useRouter();
  const atual = useRef(revisao);
  useEffect(() => {
    atual.current = revisao;
  }, [revisao]);

  useEffect(() => {
    let relogio: ReturnType<typeof setTimeout> | undefined;
    let vez = 0; // só a consulta mais recente continua o ciclo
    let vista = "";
    let tentativas = 0;
    let uso = Date.now();
    const parada = () => Date.now() - uso > PARADA;
    const conferir = async (n: number) => {
      let espera = parada() ? INTERVALO_PARADA : INTERVALO;
      try {
        const r = await fetch("/api/revisao", { cache: "no-store", signal: AbortSignal.timeout(8000) });
        const nova = r.ok ? ((await r.json()) as { revisao?: string }).revisao : undefined;
        if (nova && nova !== atual.current) {
          if (nova !== vista) {
            vista = nova;
            tentativas = 0;
          }
          if (tentativas++ < TENTATIVAS) {
            router.refresh();
            espera = INTERVALO_MUDANCA;
          }
        }
      } catch {
        // sem internet ou site fora do ar: a página fica como está
      }
      if (n === vez && !document.hidden) relogio = setTimeout(() => conferir(n), espera);
    };
    const visibilidade = () => {
      uso = Date.now();
      clearTimeout(relogio);
      vez++;
      if (!document.hidden) conferir(vez);
    };
    const usou = () => {
      if (parada()) visibilidade();
      else uso = Date.now();
    };
    visibilidade();
    for (const e of USO) window.addEventListener(e, usou, { passive: true });
    document.addEventListener("visibilitychange", visibilidade);
    return () => {
      vez = -1;
      clearTimeout(relogio);
      for (const e of USO) window.removeEventListener(e, usou);
      document.removeEventListener("visibilitychange", visibilidade);
    };
  }, [router]);
  return null;
}
