import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ContatoWa, IrPara, WaLink } from "@/components/Acoes";
import AoVivo from "@/components/AoVivo";
import Toast from "@/components/Toast";
import type { Conteudo } from "@/conteudo/tipos";
import { html, linkWhatsApp } from "@/conteudo/texto";
import { waIc } from "@/lib/arte";

/** Menu fixo (.snav), igual ao protótipo. Em outras páginas os links levam de volta para a página inicial. */
export function Menu({ planos, base = "" }: { planos: boolean; base?: string }) {
  return (
    <header className="snav">
      <Link href="/" aria-label="VNEXUS TV — início">
        <Image className="logo" src="/logo.png" alt="VNEXUS TV" width={74} height={46} priority sizes="74px" />
      </Link>
      <nav aria-label="Seções">
        <IrPara id="sdl" base={base}>Downloads</IrPara>
        <IrPara id="show" base={base}>Como funciona</IrPara>
        {planos && <IrPara id="splans" base={base}>Planos</IrPara>}
        <IrPara id="sfaq" base={base}>Dúvidas</IrPara>
      </nav>
      <WaLink className="sbtn wa sm" label="WhatsApp" html={`${waIc}<span>WhatsApp</span>`} />
    </header>
  );
}

export function Rodape({ aviso }: { aviso: string }) {
  return (
    <footer className="sfoot">
      <Image className="logo" src="/logo.png" alt="VNEXUS TV" width={96} height={60} sizes="96px" />
      <p {...html(aviso)} />
      <div className="sf-l">
        <Link href="/termos">Termos de uso</Link>
        <Link href="/privacidade">Política de privacidade</Link>
        <WaLink>Suporte</WaLink>
      </div>
      <span>© {new Date().getFullYear()} VNEXUS TV</span>
    </footer>
  );
}

/** Página do site: fundo .spage, menu, rodapé, WhatsApp flutuante e aviso (.toast). */
export function Pagina({ c, planos, base, revisao, children }: { c: Conteudo; planos: boolean; revisao: string; base?: string; children: ReactNode }) {
  return (
    <ContatoWa href={linkWhatsApp(c.contato.whatsapp, c.contato.mensagem)}>
      <div className="spage">
        <Menu planos={planos} base={base} />
        {children}
        <Rodape aviso={c.secoes.rodape.aviso_legal} />
        <WaLink className="wa-float" label="Falar no WhatsApp" html={waIc} />
        <Toast />
        <AoVivo revisao={revisao} />
      </div>
    </ContatoWa>
  );
}
