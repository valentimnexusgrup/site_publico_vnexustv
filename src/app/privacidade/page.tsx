// RASCUNHO — revisar com o Eliel
import type { Metadata } from "next";
import PaginaTexto from "@/components/PaginaTexto";
import { SUP, WA } from "@/config/site";

export const revalidate = 60;
export const metadata: Metadata = { title: "Política de privacidade — VNEXUS TV", alternates: { canonical: "/privacidade" } };

export default function Privacidade() {
  return (
    <PaginaTexto titulo="Política de privacidade" sub="Última atualização: 08/12/2026">
      <h2>1. Quais dados coletamos</h2>
      <ul>
        <li><b>Nome de usuário</b> escolhido ao criar a conta.</li>
        <li><b>WhatsApp</b>, para liberação, cobrança da mensalidade e suporte.</li>
        <li><b>Aparelhos conectados</b> à conta (nome e tipo do aparelho) e a data do <b>último acesso</b>, para controlar o limite de telas do plano.</li>
      </ul>
      <p>Não coletamos o conteúdo que você assiste. As listas IPTV que você adiciona ficam no seu aparelho; as listas enviadas pelo administrador ficam ligadas só à sua conta.</p>
      <h2>2. Para que usamos</h2>
      <ul>
        <li>Liberar e manter o seu acesso ao aplicativo.</li>
        <li>Controlar o plano, o vencimento e o número de aparelhos.</li>
        <li>Falar com você sobre a conta, a renovação e o suporte.</li>
      </ul>
      <h2>3. Onde os dados ficam</h2>
      <p>Os dados ficam guardados no Supabase, serviço de banco de dados usado pelo VNEXUS TV, com regras de acesso: cada usuário só vê os próprios dados.</p>
      <h2>4. Compartilhamento</h2>
      <p>Não vendemos nem compartilhamos seus dados com terceiros, exceto quando a lei exigir.</p>
      <h2>5. Seus direitos e exclusão</h2>
      <p>Você pode pedir a consulta, a correção ou a exclusão dos seus dados a qualquer momento pelo WhatsApp <a href={WA} target="_blank" rel="noopener noreferrer">{SUP}</a>. Ao excluir a conta, o acesso ao aplicativo é encerrado.</p>
      <h2>6. Alterações</h2>
      <p>Esta política pode ser atualizada. A data da última atualização fica no topo desta página.</p>
    </PaginaTexto>
  );
}
