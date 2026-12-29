"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

const INTERVALO = 2000;
/** Mudança vista: confere de novo logo, porque a página pode terminar de ser montada um instante depois da revisão. */
const INTERVALO_MUDANCA = 500;
const TENTATIVAS = 8;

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
    const conferir = async (n: number) => {
      let espera = INTERVALO;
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
      clearTimeout(relogio);
      vez++;
      if (!document.hidden) conferir(vez);
    };
    visibilidade();
    document.addEventListener("visibilitychange", visibilidade);
    return () => {
      vez = -1;
      clearTimeout(relogio);
      document.removeEventListener("visibilitychange", visibilidade);
    };
  }, [router]);
  return null;
}
