"use client";
import { createContext, useContext, type ReactNode } from "react";
import { toast } from "@/components/Toast";

/** Link do WhatsApp montado a partir de contato.whatsapp + contato.mensagem da rota /api/publico/site. */
const WaCtx = createContext("");
export function ContatoWa({ href, children }: { href: string; children: ReactNode }) {
  return <WaCtx.Provider value={href}>{children}</WaCtx.Provider>;
}

/** Rola suave até a seção, com 70 px de folga para o menu fixo (como o protótipo). */
export function irPara(id: string) {
  const t = document.getElementById(id);
  if (!t) return false;
  window.scrollTo({ top: Math.max(0, t.getBoundingClientRect().top + window.scrollY - 70), behavior: "smooth" });
  history.replaceState(null, "", "#" + id);
  return true;
}

export function IrPara({ id, base = "", className, children }: { id: string; base?: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={`${base}#${id}`}
      className={className}
      onClick={(e) => {
        if (!base && irPara(id)) e.preventDefault();
      }}
    >
      {children}
    </a>
  );
}

/** Abre o WhatsApp numa nova aba e mostra "Abrindo WhatsApp…" (como o protótipo). */
export function WaLink({ className, html, label, children }: { className?: string; html?: string; label?: string; children?: ReactNode }) {
  const href = useContext(WaCtx);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={label}
      onClick={() => toast("Abrindo WhatsApp…")}
      {...(html !== undefined ? { dangerouslySetInnerHTML: { __html: html } } : { children })}
    />
  );
}
