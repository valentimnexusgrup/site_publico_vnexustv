import type { Cartao } from "@/config/site";

export type Passo = { titulo: string; texto: string };
export type Aparelho = {
  nome: string;
  subtitulo: string;
  aviso: string | null;
  passos: Passo[];
  video: { youtube: string } | null;
  capitulos: { passo: number; inicio: number }[];
};
export type TextoLegal = { texto: string; atualizado_em: string | null };

/** Conteúdo do site já completo (rota + padrões do protótipo). */
export type Conteudo = {
  atualizado_em: string | null;
  seo: { titulo: string; descricao: string };
  contato: { whatsapp: string; mensagem: string };
  downloader: { codigo: string | null; endereco: string };
  secoes: {
    topo: { selo: string; titulo: string; titulo_destaque: string; texto: string; botao_principal: string; botao_secundario: string; selos: string[] };
    downloads: { titulo: string; texto: string; aviso: string };
    como_funciona: { titulo: string; passos: { icone: string; titulo: string; texto: string }[] };
    recursos: { titulo: string; texto: string }[];
    planos: { titulo: string; texto: string; beneficios: string[]; botao: string };
    duvidas: { titulo: string };
    chamada: { titulo: string; texto: string; botao: string };
    rodape: { aviso_legal: string };
  };
  faq: { pergunta: string; resposta: string }[];
  aparelhos: Record<Cartao, Aparelho>;
  termos: TextoLegal;
  privacidade: TextoLegal;
};
