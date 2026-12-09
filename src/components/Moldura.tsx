import Image from "next/image";
import Link from "next/link";
import { IrPara, WaLink } from "@/components/Acoes";
import Toast from "@/components/Toast";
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

export function Rodape() {
  return (
    <footer className="sfoot">
      <Image className="logo" src="/logo.png" alt="VNEXUS TV" width={96} height={60} sizes="96px" />
      <p>O VNEXUS TV é um reprodutor de mídia. Não fornece, hospeda ou comercializa canais, filmes, séries ou listas IPTV. Todo o conteúdo exibido vem das listas adicionadas pelo próprio usuário, que é responsável por ter direito de acesso a elas.</p>
      <div className="sf-l">
        <Link href="/termos">Termos de uso</Link>
        <Link href="/privacidade">Política de privacidade</Link>
        <WaLink>Suporte</WaLink>
      </div>
      <span>© {new Date().getFullYear()} VNEXUS TV</span>
    </footer>
  );
}

export function Flutuantes() {
  return (
    <>
      <WaLink className="wa-float" label="Falar no WhatsApp" html={waIc} />
      <Toast />
    </>
  );
}
