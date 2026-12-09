// Textos da rota vêm com **negrito** e nunca com HTML: escapa tudo e só então troca **…** por <strong>.

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function negrito(s: string): string {
  return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

/** Para espalhar num elemento: <p {...html(texto)} /> */
export function html(s: string) {
  return { dangerouslySetInnerHTML: { __html: negrito(s) } };
}

/** "5591986161990" → "(91) 9 8616-1990" */
export function foneBR(digitos: string): string {
  const r = digitos.startsWith("55") ? digitos.slice(2) : digitos;
  const ddd = r.slice(0, 2), n = r.slice(2);
  if (n.length === 9) return `(${ddd}) ${n[0]} ${n.slice(1, 5)}-${n.slice(5)}`;
  if (n.length === 8) return `(${ddd}) ${n.slice(0, 4)}-${n.slice(4)}`;
  return digitos;
}

export function linkWhatsApp(whatsapp: string, mensagem: string) {
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

/** Termos e Privacidade: "## " vira título; o resto, parágrafos separados por linha em branco. */
export type Bloco = { tipo: "h2" | "p"; html: string };
export function blocosLegais(texto: string): Bloco[] {
  const out: Bloco[] = [];
  let par: string[] = [];
  const fecha = () => {
    if (par.length) out.push({ tipo: "p", html: par.map(negrito).join("<br>") });
    par = [];
  };
  for (const linha of texto.replace(/\r/g, "").split("\n")) {
    const l = linha.trim();
    if (!l) { fecha(); continue; }
    if (l.startsWith("## ")) { fecha(); out.push({ tipo: "h2", html: negrito(l.slice(3).trim()) }); continue; }
    par.push(l);
  }
  fecha();
  return out;
}
