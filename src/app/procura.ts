import { partes } from "../doc/indice";
import { planar, questoes, secoes, textoDoCaderno, type SecaoNoIndice } from "./acervo";

export type Achado = {
  /** Para onde ir. */
  alvo: string;
  /** Número da seção ou da parte. */
  num: string;
  titulo: string;
  /** Questão em que o trecho está, quando está em uma. */
  questao?: string;
  /** Pedaço do texto em volta do que foi achado. */
  trecho?: string;
  /** Palavras para marcar no texto depois de abrir. */
  marcar?: string;
};

const LIMITE = 40;
const POR_SECAO = 4;

/** Palavras da busca, sem acento. Entre aspas ou não, a ordem só pesa na nota. */
export const palavras = (q: string) => planar(q).replace(/["“”]/g, " ").split(/\s+/).filter(Boolean);

/** Onde cada palavra aparece, sem sobreposição, para destacar na lista. */
export function pedacos(texto: string, q: string): { t: string; m: boolean }[] {
  const ps = palavras(q);
  const plano = planar(texto);
  const marcas: [number, number][] = [];
  for (const p of ps) for (let i = plano.indexOf(p); i >= 0; i = plano.indexOf(p, i + p.length)) marcas.push([i, i + p.length]);
  marcas.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  const out: { t: string; m: boolean }[] = [];
  let i = 0;
  for (const [a, z] of marcas) {
    if (a < i) continue;
    if (a > i) out.push({ t: texto.slice(i, a), m: false });
    out.push({ t: texto.slice(a, z), m: true });
    i = z;
  }
  if (i < texto.length) out.push({ t: texto.slice(i), m: false });
  return out;
}

function recortar(t: string, plano: string, ps: string[], frase: string) {
  const f = plano.indexOf(frase);
  const achou = f >= 0 ? f : Math.min(...ps.map((p) => plano.indexOf(p)).filter((x) => x >= 0));
  /* achada só na resolução: mostra o começo do enunciado */
  const em = achou < t.length ? achou : 0;
  let a = Math.max(0, em - 50);
  if (a > 0) a = t.indexOf(" ", a) + 1 || a;
  let z = Math.min(t.length, a + 150);
  if (z < t.length) z = Math.max(t.lastIndexOf(" ", z), a + 40);
  return `${a > 0 ? "… " : ""}${t.slice(a, z).replace(/^[…,.;:\s]+/, "")}${z < t.length ? " …" : ""}`;
}

/** “2.3”, “questão 12”, “q12”, “treino 40” e “parte 4” levam direto. */
function direto(q: string): Achado[] {
  const s = planar(q).trim();
  const sec = /^\d\.\d{1,2}$/.test(s) && secoes.find((x) => x.num === s);
  if (sec) return [{ alvo: sec.id, num: sec.num, titulo: sec.t }];
  const parte = /^parte (\d)$/.exec(s);
  const p = parte && partes[+parte[1] - 1];
  if (p) return [{ alvo: p.id, num: `Parte ${p.n}`, titulo: p.t }];
  const m = /^(?:(questao|q)|(treino|t))\s?(\d{1,3})$/.exec(s) ?? /^()()(\d{1,3})$/.exec(s);
  if (!m) return [];
  const alvos = m[1] ? [`q${m[3]}`] : m[2] ? [`t${m[3]}`] : [`q${m[3]}`, `t${m[3]}`];
  return questoes()
    .filter((x) => alvos.includes(x.alvo))
    .map((x) => {
      const onde = secoes.find((k) => k.id === x.sec) as SecaoNoIndice;
      return { alvo: x.alvo, num: onde.num, titulo: onde.t, questao: x.nome, trecho: `${x.enun.slice(0, 140)}${x.enun.length > 140 ? " …" : ""}` };
    });
}

export function buscar(q: string): Achado[] {
  const ps = palavras(q);
  const out = direto(q);
  if (!ps.length || (ps.length === 1 && ps[0].length < 2)) return out;
  const frase = ps.join(" ");
  const temTudo = (plano: string) => ps.every((p) => plano.includes(p));
  const comeca = (plano: string, p: string) => new RegExp(`(^|[^a-z0-9])${p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(plano);
  const ja = new Set(out.map((x) => x.alvo));

  const titulos = [
    ...partes.map((p) => ({ alvo: p.id, num: `Parte ${p.n}`, titulo: p.t })),
    ...secoes.map((s) => ({ alvo: s.id, num: s.num, titulo: s.t })),
  ].filter((x) => temTudo(planar(x.titulo)) && !ja.has(x.alvo));
  for (const t of titulos) ja.add(t.alvo);
  out.push(...titulos);

  const notas = textoDoCaderno()
    .filter((x) => temTudo(x.plano))
    .map((x) => {
      const inteiras = ps.filter((p) => comeca(x.plano, p)).length;
      const juntas = ps.length > 1 && x.plano.includes(frase) ? 3 : 0;
      return { x, nota: inteiras * 2 + juntas + Math.min(1, 120 / x.t.length) };
    })
    .sort((a, b) => b.nota - a.nota);
  const vezes = new Map<string, number>();
  for (const { x } of notas) {
    if (out.length >= LIMITE) break;
    const n = vezes.get(x.sec.id) ?? 0;
    if (n >= POR_SECAO || (x.questao && ja.has(x.alvo))) continue;
    vezes.set(x.sec.id, n + 1);
    if (x.questao) ja.add(x.alvo);
    out.push({ alvo: x.alvo, num: x.sec.num, titulo: x.sec.t, questao: x.questao, trecho: recortar(x.t, x.plano, ps, frase), marcar: q });
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Marca no texto                                                      */
/* ------------------------------------------------------------------ */

type ComMarcas = { highlights?: Map<string, unknown> };
const marcas = () => (typeof CSS === "undefined" ? undefined : (CSS as unknown as ComMarcas).highlights);
export const limparMarcas = () => void marcas()?.delete("busca");

/** Pinta as palavras procuradas sem mexer no HTML, e devolve a primeira para a página ir até ela. */
export function marcarNoTexto(raiz: Element, q: string): Range | null {
  const ps = palavras(q).filter((p) => p.length > 1);
  if (!ps.length) return null;
  const achadas: { r: Range; bloco: Element | null; p: string }[] = [];
  const andar = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
  for (let no = andar.nextNode(); no && achadas.length < 400; no = andar.nextNode()) {
    const plano = planar(no.nodeValue ?? "");
    for (const p of ps)
      for (let i = plano.indexOf(p); i >= 0; i = plano.indexOf(p, i + p.length)) {
        const r = document.createRange();
        r.setStart(no, i);
        r.setEnd(no, i + p.length);
        achadas.push({ r, bloco: no.parentElement?.closest("p, li, dd, dt, td, h3, h4, figure") ?? null, p });
      }
  }
  if (!achadas.length) return null;
  const Marca = (globalThis as unknown as { Highlight?: new (...r: Range[]) => unknown }).Highlight;
  if (Marca) marcas()?.set("busca", new Marca(...achadas.map((x) => x.r)));
  /* vai para o parágrafo que tem mais palavras diferentes, e não para a primeira palavra solta */
  let melhor = achadas[0];
  let maior = 0;
  const por = new Map<Element | null, Set<string>>();
  for (const a of achadas) {
    const s = por.get(a.bloco) ?? new Set<string>();
    por.set(a.bloco, s.add(a.p));
  }
  for (const a of achadas) {
    const n = por.get(a.bloco)?.size ?? 0;
    if (n > maior) [melhor, maior] = [a, n];
  }
  return melhor.r;
}
