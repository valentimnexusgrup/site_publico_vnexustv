// RASCUNHO — revisar com o Eliel
import type { Metadata } from "next";
import PaginaTexto from "@/components/PaginaTexto";
import { SUP, WA } from "@/config/site";

export const revalidate = 60;
export const metadata: Metadata = { title: "Termos de uso — VNEXUS TV", alternates: { canonical: "/termos" } };

export default function Termos() {
  return (
    <PaginaTexto titulo="Termos de uso" sub="Última atualização: 08/12/2026">
      <h2>1. O que é o VNEXUS TV</h2>
      <p>O VNEXUS TV é um aplicativo reprodutor de mídia. Ele organiza e reproduz listas IPTV (Xtream Codes, M3U ou Portal MAC) que o próprio usuário adiciona. O VNEXUS TV não fornece, hospeda, vende nem distribui canais, filmes, séries ou listas IPTV.</p>
      <h2>2. Responsabilidade pelo conteúdo</h2>
      <p>Todo o conteúdo exibido no aplicativo vem das listas adicionadas pelo usuário ou contratadas por ele com o seu provedor. O usuário é o único responsável por ter direito de acesso a esse conteúdo e por respeitar as leis de direitos autorais. O VNEXUS TV não controla nem verifica o conteúdo das listas.</p>
      <h2>3. Conta de acesso</h2>
      <ul>
        <li>Para usar o aplicativo é preciso criar uma conta com um nome de usuário e aguardar a liberação.</li>
        <li>A conta é pessoal. O número de aparelhos ao mesmo tempo depende do plano contratado.</li>
        <li>Você pode ver e desconectar os aparelhos em Configurações → Minha conta.</li>
      </ul>
      <h2>4. Mensalidade do aplicativo</h2>
      <p>O uso do VNEXUS TV é cobrado por uma mensalidade do aplicativo, paga pelo nosso WhatsApp, com Pix. A mensalidade é só pelo uso do aplicativo; a lista IPTV é contratada à parte com o seu provedor. Quando o plano vence, o acesso ao aplicativo fica bloqueado até a renovação.</p>
      <h2>5. Uso permitido</h2>
      <p>É proibido usar o aplicativo para atividades ilegais, tentar burlar o controle de acesso, compartilhar a conta além do limite do plano ou redistribuir o aplicativo modificado. Contas que descumprirem estes termos podem ser bloqueadas.</p>
      <h2>6. Instalação</h2>
      <p>Baixe o VNEXUS TV somente por este site ou pelas lojas oficiais. Não nos responsabilizamos por versões obtidas em outros lugares.</p>
      <h2>7. Disponibilidade</h2>
      <p>Trabalhamos para manter o aplicativo funcionando, mas ele pode passar por manutenções, atualizações ou interrupções. A qualidade da reprodução depende da sua internet e do seu provedor de lista.</p>
      <h2>8. Alterações</h2>
      <p>Estes termos podem ser atualizados. A data da última atualização fica no topo desta página.</p>
      <h2>9. Contato</h2>
      <p>Dúvidas e suporte pelo WhatsApp <a href={WA} target="_blank" rel="noopener noreferrer">{SUP}</a>.</p>
    </PaginaTexto>
  );
}
