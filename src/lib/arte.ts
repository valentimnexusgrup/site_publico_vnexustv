// Arte procedural e ícones copiados do protótipo (shape(), art(), MOVIES, SERIES, IC, DIC, waIc).

const esc = (s: string) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

type Item = { title: string; type: "movie" | "series"; sh: string; h1: number; h2: number };

function shape(sh: string): string {
  const A = 'style="fill:hsl(var(--h1) 95% 70%)"', B = 'style="fill:hsl(var(--h2) 60% 8%)"', S = 'style="stroke:hsl(var(--h1) 95% 75%)"';
  switch (sh) {
    case "sun": return `<svg class="sh" viewBox="0 0 100 150" preserveAspectRatio="xMidYMid slice"><circle cx="50" cy="66" r="27" ${A} opacity=".95"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="0" y="${70 + i * 6}" width="100" height="${1 + i * .7}" fill="hsl(var(--h2) 70% 14%)" style="fill:hsl(var(--h2) 70% 14%)"/>`).join("")}<path d="M0 96 22 80 36 90 55 72 74 88 86 80 100 90V150H0z" ${B}/></svg>`;
    case "grid": return `<svg class="sh" viewBox="0 0 100 150" preserveAspectRatio="xMidYMid slice" fill="none" stroke-width=".6" ${S} opacity=".8">${[-60, -30, -10, 10, 30, 60, 100, 140].map((x) => `<path d="M50 70 L${x} 150"/>`).join("")}${[78, 86, 97, 112, 132].map((y) => `<path d="M0 ${y}H100"/>`).join("")}<circle cx="50" cy="52" r="15" ${A} stroke="none"/></svg>`;
    case "orb": return `<svg class="sh" viewBox="0 0 100 150" preserveAspectRatio="xMidYMid slice" fill="none" ${S}>${[10, 18, 27, 37, 48].map((r, i) => `<circle cx="50" cy="62" r="${r}" stroke-width="${1.2 - i * .18}" opacity="${.9 - i * .15}"/>`).join("")}<circle cx="50" cy="62" r="6" ${A} stroke="none"/><ellipse cx="50" cy="62" rx="46" ry="9" stroke-width=".8" transform="rotate(-18 50 62)"/></svg>`;
    case "wave": return `<svg class="sh" viewBox="0 0 100 150" preserveAspectRatio="xMidYMid slice" fill="none" stroke-width="1.1" ${S}>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path opacity="${1 - i * .12}" d="M-5 ${60 + i * 9} C 20 ${48 + i * 9}, 30 ${74 + i * 9}, 55 ${60 + i * 9} S 90 ${48 + i * 9}, 110 ${60 + i * 9}"/>`).join("")}<circle cx="74" cy="34" r="9" ${A} stroke="none"/></svg>`;
    case "figure": return `<svg class="sh" viewBox="0 0 100 150" preserveAspectRatio="xMidYMid slice"><circle cx="50" cy="62" r="34" ${A} opacity=".9"/><circle cx="50" cy="52" r="8" ${B}/><path d="M34 100c0-20 7-36 16-36s16 16 16 36z" ${B}/><rect x="0" y="98" width="100" height="60" ${B}/></svg>`;
    case "city": return `<svg class="sh" viewBox="0 0 100 150" preserveAspectRatio="xMidYMid slice"><circle cx="66" cy="40" r="14" ${A} opacity=".85"/>${[[0, 70, 14], [12, 58, 12], [22, 80, 10], [31, 50, 13], [43, 66, 9], [51, 40, 12], [62, 72, 11], [72, 56, 14], [85, 76, 15]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${150 - y}" ${B}/>`).join("")}${Array.from({ length: 26 }, (_, i) => `<rect x="${(i * 37) % 95 + 2}" y="${70 + (i * 23) % 60}" width="1.6" height="2" style="fill:hsl(var(--h1) 100% 80%)" opacity=".8"/>`).join("")}</svg>`;
    case "mount": return `<svg class="sh" viewBox="0 0 100 150" preserveAspectRatio="xMidYMid slice"><circle cx="30" cy="40" r="10" ${A}/><path d="M0 110 30 62 48 88 66 54 100 104V150H0z" style="fill:hsl(var(--h2) 50% 22%)"/><path d="M0 124 24 96 46 116 72 86 100 118V150H0z" ${B}/><path d="M66 54 72 64 66 62 60 66z" style="fill:#fff" opacity=".8"/></svg>`;
  }
  return "";
}

export function art(it: Item, { title = true }: { title?: boolean } = {}): string {
  return `<div class="art " style="--h1:${it.h1};--h2:${it.h2}" aria-hidden="true">${shape(it.sh)}${title ? `<div class="pt"><small>${it.type === "series" ? "SÉRIE" : "FILME"}</small>${esc(it.title)}</div>` : ""}</div>`;
}

const M = (title: string, sh: string, h1: number, h2: number): Item => ({ title, type: "movie", sh, h1, h2 });
const SR = (title: string, sh: string, h1: number, h2: number): Item => ({ title, type: "series", sh, h1, h2 });

export const MOVIES: Item[] = [
  M("Órbita Silenciosa", "orb", 265, 215), M("Neon Distrito", "city", 318, 262), M("A Última Maré", "wave", 195, 222),
  M("Sertão Elétrico", "sun", 28, 8), M("Código Âmbar", "grid", 38, 350), M("O Faroleiro", "figure", 205, 238),
  M("Cidade de Vidro", "city", 182, 258), M("Eclipse 9", "sun", 282, 330), M("Raízes do Norte", "mount", 140, 165),
  M("Vento Sul", "wave", 340, 18), M("Labirinto Azul", "orb", 200, 250), M("Marés de Fogo", "mount", 8, 340),
];
export const SERIES: Item[] = [
  SR("Fronteira Zero", "grid", 250, 292), SR("Casa Aurora", "sun", 38, 330), SR("Sinal Perdido", "orb", 172, 232),
];

const svg = (c: string, body: string) =>
  `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

const DIC = {
  live: '<rect x="2" y="5" width="20" height="13" rx="2"/><path d="M8 21h8M12 18v3"/>',
  grid: '<rect x="3" y="7" width="18" height="10" rx="2"/><circle cx="17" cy="12" r="1.2"/><path d="M7 12h5"/>',
  phone: '<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>',
};
export const dic = (k: keyof typeof DIC, c = "ico") => svg(c, DIC[k]);

const IC = {
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  play: '<path d="M7 4v16l13-8z" fill="currentColor"/>',
};
export const ic = (n: keyof typeof IC, c = "ico") => svg(c, IC[n]);

export const waIc = '<svg class="ico s" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>';
