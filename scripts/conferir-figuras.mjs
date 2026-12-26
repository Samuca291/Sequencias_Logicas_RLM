/*
 * Abre a página pronta e confere cada SVG do caderno, um por um:
 *   texto que sai do desenho, texto em cima de texto, texto que não cabe na caixa dele,
 *   igualdade ou divisão com resto errada escrita dentro da figura, etapa que não monta e figura sem descrição.
 * Uso: npm run build && npm i --no-save playwright && npx playwright install chromium
 *      node scripts/conferir-figuras.mjs            (com --folhas pasta, salva imagens de todas as figuras)
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const req = createRequire(process.env.FERRAMENTAS ? path.join(process.env.FERRAMENTAS, "x.js") : import.meta.url);
const { chromium } = req("playwright");
const falhas = [];
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
p.on("pageerror", (e) => falhas.push(`erro na página: ${e.message}`));
await p.goto(`${pathToFileURL(path.resolve("dist/index.html")).href}?tudo`);
await p.evaluate(() => document.fonts.ready);
/* na tela as notas ficam guardadas até o botão; para medir o desenho inteiro, com notas e letras, uso a folha do papel */
await p.emulateMedia({ media: "print" });
await p.addStyleTag({ content: "article.questao *, details > * { display: revert }" });
await p.evaluate(() => {
  document.querySelectorAll("details").forEach((d) => (d.open = true));
  /* resolução escondida não tem medida: mostro tudo só para medir */
  for (const s of document.querySelectorAll("svg.folha")) for (let e = s.parentElement; e && e !== document.body; e = e.parentElement) if (getComputedStyle(e).display === "none") e.style.setProperty("display", "block", "important");
});

const figuras = await p.evaluate(() =>
  [...document.querySelectorAll("svg.folha")].map((s, i) => {
    const vb = s.viewBox.baseVal;
    const inv = s.getScreenCTM().inverse();
    const caixa = (e) => {
      const q = e.getBoundingClientRect();
      const a = new DOMPoint(q.left, q.top).matrixTransform(inv);
      const z = new DOMPoint(q.right, q.bottom).matrixTransform(inv);
      return { x: a.x, y: a.y, X: z.x, Y: z.y };
    };
    const ler = (t) => {
      if (!t.querySelector("tspan")) return t.textContent;
      return [...t.querySelectorAll("tspan")].map((k) => (k.getAttribute("font-size") ? `${+k.getAttribute("dy") < 0 ? "^" : "_"}(${k.textContent})` : k.textContent)).join("");
    };
    const textos = [...s.querySelectorAll("text")].map((t) => ({ t: ler(t), fs: +t.getAttribute("font-size"), ...caixa(t) }));
    const casas = [...s.querySelectorAll("rect[stroke]")].filter((k) => k.getAttribute("stroke") !== "none").map(caixa);
    return { i, onde: s.closest(".sec")?.id ?? "", q: s.closest("article")?.id ?? "", r: s.getAttribute("aria-label") ?? "", vb: { x: vb.x, y: vb.y, X: vb.x + vb.width, Y: vb.y + vb.height }, textos, casas, mexa: !!s.closest(".mexa") };
  }),
);

/* conta escrita dentro do desenho */
const limpar = (s) => s.replace(/\u00a0/g, " ").replace(/R\$ ?/g, "").replace(/(\d+)% de (?=\d)/g, "($1/100)*").replace(/(\d+) [a-zà-ú]+ de (?=\d+ =)/gi, "$1*").replace(/÷ (\d+\/\d+)/g, "÷ ($1)"); // “10 pulos de 3 = 30” e “9 ÷ 2/3”
const calc = (s) => {
  const e = s
    .replace(/(\d)[. ](?=\d{3}(?!\d))/g, "$1")
    .replace(/(\d),(\d)/g, "$1.$2")
    .replace(/−/g, "-")
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/\^/g, "**")
    .replace(/%/g, "/100")
    .replace(/(^|[^*\d)])\s*-\s*(\d+(?:\.\d+)?)\s*\*\*/g, "$1-1*$2**");
  if (!/^[\d\s.+\-*/()]+$/.test(e) || !/\d/.test(e)) return null;
  try {
    return Function(`"use strict";return (${e})`)();
  } catch {
    return null;
  }
};
let contas = 0;
function conferirContas(onde, texto) {
  const s = limpar(texto);
  for (const m of s.matchAll(/(\d[\d.]*) ÷ (\d+) = (\d+), resto (\d+)/g)) {
    contas++;
    const [n, d, q, r] = m.slice(1).map((x) => +x.replace(/\./g, ""));
    if (Math.floor(n / d) !== q || n % d !== r) falhas.push(`${onde}: divisão errada em “${m[0]}”`);
  }
  for (const m of s.matchAll(/(\d[\d.]*) ÷ (\d+) deixa resto (\d+)/g)) {
    contas++;
    if (+m[1].replace(/\./g, "") % +m[2] !== +m[3]) falhas.push(`${onde}: resto errado em “${m[0]}”`);
  }
  for (const parte of s.split(/[;:“”]|, (?!\d)|(?<=\d), (?=\d)| (?:e|ou|é|dá|são) |[.!?](?:\s|$)|[a-zà-ú]{2,}/i)) {
    const lados = parte.split("=").map((x) => x.trim());
    if (lados.length < 2) continue;
    if (/resto/.test(s) && /÷/.test(parte) && lados.length === 2 && !Number.isInteger(calc(lados[0]))) continue;
    for (let k = 1; k < lados.length; k++) {
      const [a, z] = [calc(lados[k - 1]), calc(lados[k])];
      if (a == null || z == null) continue;
      contas++;
      if (Math.abs(a - z) > 1e-6 * Math.max(1, Math.abs(a))) falhas.push(`${onde}: “${parte.trim()}” não bate (${a} e ${z})`);
    }
  }
}

for (const f of figuras) {
  const onde = `figura ${f.i} (${f.q || f.onde}, “${f.r.slice(0, 36)}…”)`;
  if (f.r.length < 12) falhas.push(`${onde}: sem descrição`);
  const larg = f.vb.X - f.vb.x;
  for (const t of f.textos) {
    if (t.x < f.vb.x + 2 || t.X > f.vb.X - 2 || t.y < f.vb.y - 1 || t.Y > f.vb.Y + 1) falhas.push(`${onde}: “${t.t}” sai do desenho`);
    if (t.X - t.x > larg - 14) falhas.push(`${onde}: “${t.t.slice(0, 40)}…” ocupa a largura toda`);
    if (/NaN|undefined|\*\*|@[rpv]\{/.test(t.t)) falhas.push(`${onde}: marcação solta em “${t.t}”`);
    if (t.fs < 9) falhas.push(`${onde}: letra de ${t.fs} em “${t.t}”`);
  }
  /* a altura da linha tem folga em cima e embaixo; sobra o miolo da letra */
  const miolo = (t) => ({ ...t, y: t.y + (t.Y - t.y) * 0.24, Y: t.Y - (t.Y - t.y) * 0.24, x: t.x + 0.8, X: t.X - 0.8 });
  const M = f.textos.filter((t) => t.t.trim()).map(miolo);
  for (let a = 0; a < M.length; a++)
    for (let c = a + 1; c < M.length; c++) {
      const [u, v] = [M[a], M[c]];
      if (u.x < v.X && v.x < u.X && u.y < v.Y && v.y < u.Y && !(u.t === v.t && Math.abs(u.x - v.x) < 1)) falhas.push(`${onde}: “${u.t.slice(0, 30)}” em cima de “${v.t.slice(0, 30)}”`);
    }
  /* texto que atravessa a borda de uma caixa */
  for (const t of M) {
    const m = (t.x + t.X) / 2;
    const h = (t.y + t.Y) / 2;
    const dentro = f.casas.filter((k) => k.x < m && m < k.X && k.y < h && h < k.Y && k.X - k.x < larg - 20 && k.Y - k.y > 12).at(-1); // a última desenhada é a que está por cima
    if (dentro && (t.x < dentro.x - 0.5 || t.X > dentro.X + 0.5)) falhas.push(`${onde}: “${t.t}” não cabe na caixa`);
  }
  if (!f.mexa) {
    let juntas = "";
    for (const t of f.textos) {
      if (Math.abs(t.fs - 13) < 0.01 && t.y > f.vb.Y - 130) juntas += ` ${t.t}`;
      else conferirContas(onde, t.t);
    }
    conferirContas(onde, juntas);
  }
}

/* montagem: cada figura vai da primeira etapa à última, abre todos os passos e fecha. Aqui volta a valer a tela. */
await p.emulateMedia({ media: "screen" });
const etapas = await p.evaluate(async () => {
  const espera = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r)));
  const ruins = [];
  let n = 0;
  const botao = (q, t) => [...q.querySelectorAll(".montar button, .pp-controles button")].find((x) => x.textContent.trim() === t);
  for (const q of document.querySelectorAll(".quadro")) {
    const ini = botao(q, "Montar passo a passo");
    if (!ini) continue;
    n++;
    const nome = q.querySelector("svg").getAttribute("aria-label").slice(0, 40);
    const ocultos = () => [...q.querySelectorAll(".et")].filter((e) => e.style.opacity === "0").length;
    if (ocultos()) ruins.push(`“${nome}…” começa com parte escondida`);
    ini.click();
    await espera();
    if (q.querySelectorAll(".pp-passo").length !== 1) ruins.push(`“${nome}…”: o passo 1 não abriu um cartão só`);
    for (let k = 0; k < 9 && botao(q, "Avançar"); k++) {
      botao(q, "Avançar").click();
      await espera();
    }
    if (ocultos()) ruins.push(`“${nome}…”: sobrou parte escondida no último passo`);
    botao(q, "Ver tudo").click();
    await espera();
    if (ocultos()) ruins.push(`“${nome}…”: “Ver tudo” deixou parte escondida`);
    botao(q, "Fechar").click();
    await espera();
    if (!botao(q, "Montar passo a passo")) ruins.push(`“${nome}…”: não voltou ao começo`);
  }
  return { n, ruins };
});
falhas.push(...etapas.ruins);

const k = process.argv.indexOf("--folhas");
if (k > 0) {
  const pasta = process.argv[k + 1] ?? "folhas";
  fs.mkdirSync(pasta, { recursive: true });
  await p.evaluate(() => {
    window.F = [...document.querySelectorAll("svg.folha")].map((s, i) => {
      const d = document.createElement("div");
      d.style.cssText = `width:${s.viewBox.baseVal.width}px;break-inside:avoid;margin-bottom:10px;font:11px sans-serif;color:#b0c`;
      d.append(`#${i}`, s.cloneNode(true));
      return d;
    });
    document.body.innerHTML = '<div id="cs" style="column-count:3;column-gap:10px;width:1790px;padding:8px;background:#eee"></div>';
  });
  await p.setViewportSize({ width: 1810, height: 1200 });
  const por = +(process.argv[k + 2] ?? 15);
  for (let a = 0, n = 0; a < figuras.length; a += por, n++) {
    await p.evaluate(([a, z]) => document.getElementById("cs").replaceChildren(...window.F.slice(a, z)), [a, a + por]);
    await p.locator("#cs").screenshot({ path: path.join(pasta, `f${String(n).padStart(2, "0")}.png`) });
  }
}
await b.close();

console.log(`${figuras.length} figuras, ${figuras.reduce((a, f) => a + f.textos.length, 0)} textos, ${contas} contas refeitas, ${etapas.n} figuras que se montam em etapas`);
if (falhas.length) {
  console.log(`\n${falhas.length} falha(s):\n- ${falhas.join("\n- ")}`);
  process.exit(1);
}
console.log("nenhuma falha");
