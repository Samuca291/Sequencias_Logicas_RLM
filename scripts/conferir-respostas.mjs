/*
 * Confere as respostas comentadas do botão “Ver a resposta” (src/doc/respostas).
 *
 *   1. Cobertura: toda pergunta de vez.ts tem resposta, desenho e passos, e nenhuma resposta ficou sem pergunta.
 *   2. Contas: refaz as igualdades e as divisões com resto dos textos, e as contas desmontadas do motor do site.
 *   3. Gabarito: resolve as 66 questões por simulação, termo a termo, sem usar as fórmulas do caderno,
 *      e compara com a resposta da tela e com a resposta curta que vai para o PDF.
 *   4. Página de verdade (se o playwright estiver instalado): abre cada resposta em três larguras e procura
 *      texto fora do desenho, texto em cima de texto, selo sem passo e painel mais largo que a tela.
 *
 * Uso: npm run build && node scripts/conferir-respostas.mjs
 *      Para a parte 4: npm i --no-save playwright && npx playwright install chromium
 *      (ou FERRAMENTAS=/pasta/com/node_modules node scripts/conferir-respostas.mjs)
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const req = createRequire(import.meta.url);
const falhas = [];
const n = { respostas: 0, passos: 0, igualdades: 0, restos: 0, quadros: 0 };

const pacote = path.join(os.tmpdir(), `respostas-${process.pid}.cjs`);
await req("esbuild").build({
  stdin: {
    contents: `
      export { RESPOSTAS } from "./src/doc/respostas/dados";
      export { vez } from "./src/doc/vez";
      export { partes, secao } from "./src/doc/indice";
      export { medidasDaConta } from "./src/doc/passos/visual";
      export { fmt } from "./src/doc/passos/conta";
      export { renderToStaticMarkup } from "react-dom/server";`,
    resolveDir: process.cwd(),
    loader: "ts",
  },
  bundle: true,
  format: "cjs",
  platform: "node",
  outfile: pacote,
  jsx: "automatic",
  logLevel: "silent",
});
const M = req(pacote);
fs.rmSync(pacote);

/* ------------------------------------------------------------------ */
/* 1. Cobertura                                                        */
/* ------------------------------------------------------------------ */
const ids = Object.keys(M.vez);
for (const id of ids) if (!M.RESPOSTAS[id]) falhas.push(`${id}: a pergunta não tem resposta comentada`);
for (const id of Object.keys(M.RESPOSTAS)) if (!M.vez[id]) falhas.push(`${id}: resposta sem pergunta em vez.ts`);

/* ------------------------------------------------------------------ */
/* 2. Contas                                                           */
/* ------------------------------------------------------------------ */

/** Da escrita do caderno para uma conta que o Node entende. */
function limpar(e) {
  let antes;
  do {
    antes = e;
    e = e.replace(/@[prvm]\{((?:[^{}]|\{[^{}]*\})*)\}/g, "$1").replace(/@f\{((?:[^{}]|\{[^{}]*\})*)\}\{((?:[^{}]|\{[^{}]*\})*)\}/g, "(($1)/($2))");
  } while (antes !== e);
  return e
    .replace(/\*\*(?=[^\s*\d(])|(?<=[^\s*])\*\*/g, "")
    .replace(/\^\{([^{}]*)\}/g, "^($1)")
    .replace(/[−–]/g, "-")
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/[ºª]/g, "")
    .replace(/(\d)[.\u00a0](?=\d{3}(?!\d))/g, "$1")
    .replace(/(\d),(\d)/g, "$1.$2");
}
function calcular(t) {
  const s = t.trim();
  if (!/\d/.test(s) || !/^[\d\s+\-*/^().]+$/.test(s)) return null;
  try {
    const js = s.replace(/\^/g, "**").replace(/(^|[^\d)])-(\d+(?:\.\d+)?)\*\*/g, "$1(-$2)**");
    const v = Function(`"use strict"; return (${js});`)();
    return Number.isFinite(v) ? v : null;
  } catch {
    return null;
  }
}
const perto = (a, b) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(a), Math.abs(b));

function conferirConta(onde, bruta, depois = "") {
  const e = limpar(bruta);
  if (e.includes("…")) return;
  const dentro = /^([\d\s+\-*/().]+?)\/\s*(\d+)\s*=\s*(\d+),\s*resto\s*(\d+)/.exec(e);
  const fora = /^,\s*(?:com )?resto (\d+)/.exec(depois);
  if (dentro || (fora && e.includes("/"))) {
    const [, a, b, q, r] = dentro ?? [...(/^(.+?)\/\s*(\d+)\s*=\s*(\d+)$/.exec(e.trim()) ?? []), fora[1]];
    const v = calcular(a);
    n.restos++;
    if (v % +b !== +r || Math.floor(v / +b) !== +q) falhas.push(`${onde}: “${bruta}” deveria dar ${Math.floor(v / +b)}, resto ${v % +b}`);
    return;
  }
  const lados = e.split("=").map(calcular);
  for (let i = 1; i < lados.length; i++) {
    if (lados[i - 1] == null || lados[i] == null) continue;
    n.igualdades++;
    if (!perto(lados[i - 1], lados[i])) falhas.push(`${onde}: conta errada em “${bruta}” (${lados[i - 1]} e ${lados[i]})`);
  }
}
/** Texto corrido: confere o que está entre #…#, e a marcação que ficou aberta. */
function conferirTexto(onde, s) {
  if (s == null) return;
  if (!s.trim()) falhas.push(`${onde}: texto vazio`);
  if ((s.match(/#/g) ?? []).length % 2) falhas.push(`${onde}: # sem par`);
  if ((s.match(/\*\*/g) ?? []).length % 2) falhas.push(`${onde}: ** sem par`);
  if ((s.match(/\{/g) ?? []).length !== (s.match(/\}/g) ?? []).length) falhas.push(`${onde}: chave sem par`);
  if (/@[prvm]\{/.test(s.replace(/#[^#]+#/g, ""))) falhas.push(`${onde}: cor fora de #conta#, que no texto corrido sairia escrita`);
  for (const m of s.matchAll(/\[\[([^\]]+)\]\]/g)) {
    try {
      M.secao(m[1]);
    } catch {
      falhas.push(`${onde}: seção que não existe, ${m[1]}`);
    }
  }
  for (const m of s.matchAll(/#([^#]+)#/g)) conferirConta(onde, m[1], s.slice(m.index + m[0].length, m.index + m[0].length + 24));
}

const frases = new Map();
for (const [id, a] of Object.entries(M.RESPOSTAS)) {
  n.respostas++;
  conferirTexto(`${id}, resposta`, a.r);
  if (typeof a.fig !== "function") falhas.push(`${id}: sem desenho`);
  else if (/NaN|undefined|Infinity/.test(M.renderToStaticMarkup(a.fig()))) falhas.push(`${id}: número quebrado no desenho`);
  if (!a.p?.length || a.p.length < 2) falhas.push(`${id}: caminho com menos de dois passos`);
  a.p.forEach((p, i) => {
    n.passos++;
    const onde = `${id}, passo ${i + 1}`;
    conferirTexto(`${onde}, título`, p.t);
    conferirTexto(onde, p.s);
    conferirTexto(onde, p.d);
    if (!p.s && !p.c && !p.v) falhas.push(`${onde}: só o título`);
    for (const [x, y] of p.tre ?? []) {
      conferirTexto(onde, x);
      conferirTexto(onde, y);
    }
    for (const l of p.c ?? []) {
      const [conta, nota] = l.split(" // ");
      conferirConta(onde, conta);
      if (nota) conferirTexto(onde, nota);
    }
    for (const v of p.v ?? []) {
      n.quadros++;
      const r = M.medidasDaConta(v.e);
      if (!r.fim || !r.bate) falhas.push(`${onde}: a conta desmontada dá ${M.fmt(r.valor)}, e está escrito ${r.fim ? M.fmt(r.fim.v) : "nada"}`);
    }
  });
  conferirTexto(`${id}, conferência`, a.ok);
  for (const [x, y] of [...(a.erro ?? []), ...(a.muda ?? [])]) {
    conferirTexto(id, x);
    conferirTexto(id, y);
  }
  /* explicação copiada de uma questão para outra não explica nenhuma das duas */
  for (const f of [a.ok, ...a.p.map((p) => p.s), ...(a.erro ?? []).map((x) => x[1])]) {
    if (!f || f.length < 45) continue;
    if (frases.has(f)) falhas.push(`${id}: frase igual à de ${frases.get(f)}, “${f.slice(0, 50)}…”`);
    frases.set(f, id);
  }
}

/* ------------------------------------------------------------------ */
/* 3. Gabarito por simulação                                           */
/* ------------------------------------------------------------------ */
const ate = (k, f) => Array.from({ length: k }, (_, i) => f(i + 1));
const passo = (a, f, k) => {
  const s = [a];
  while (s.length < k) s.push(f(s.at(-1), s.length));
  return s;
};
const pulos = (a, p, k) => passo(a, (x, i) => x + p[(i - 1) % p.length], k);
const vezes = (a, q, k) => passo(a, (x) => x * q, k);
const total = (l) => l.reduce((x, y) => x + y, 0);
const pos = (l, f) => l.findIndex(f) + 1;
const ciclo = (b, i) => b[(i - 1) % b.length];
const br = (x) => x.toLocaleString("pt-BR");
const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
const MESES = ["março", "abril", "maio", "junho", "julho", "agosto"];
const testa = (x) => (x % 5 === 0 ? x / 5 : x - 1);
const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const gabarito = {
  termo: () => [[6, 9, 12, 15, 18][1], `${[6, 9, 12, 15, 18].indexOf(18) + 1}ª`],
  regra: () => ate(6, (k) => 5 * k - 2).filter((_, i) => i === 0 || i === 5),
  procurar: () => [passo(5, (x, i) => x + i, 6)[5]],
  dois: () => [pulos(3, [6], 3)[2], vezes(3, 3, 3)[2]],
  resto: () => [`resto ${158 % 15}`, `resto ${90 % 15}`],
  "pa-razao": () => [9 - 14],
  "pa-tipos": () => [-14 > -20 && -8 > -14 ? "Crescente" : "Decrescente"],
  "pa-termo": () => [pulos(8, [7], 31)[30]],
  "pa-depois": () => [pulos(40, [6], 6)[5], MESES[5]],
  "pa-outro": () => [ate(200, (a) => pulos(a, [-3], 10)).find((s) => s[9] === 12)[3]],
  "pa-distantes": () => [ate(50, (r) => r).find((r) => pulos(23, [r], 8)[7] === 65)],
  "pa-posicao": () => {
    const s = pulos(4, [6], 40);
    if (s.includes(120)) throw new Error("o 120 pertence");
    return [`${s.indexOf(118) + 1}º`];
  },
  "pa-multiplos": () => [ate(150, (k) => k).filter((k) => k >= 50 && k % 4 === 0).length],
  "pa-passa": () => {
    const s = pulos(60, [-6], 20);
    const i = s.findIndex((x) => x < 0);
    return [`${i + 1}ª`, s[i]];
  },
  "pa-meio": () => [ate(30, (x) => x).find((x) => x - 5 === 21 - x)],
  "pa-pontas": () => {
    const v = new Set([-3, 1, 2, 4].map((r) => {
      const s = pulos((90 - 19 * r) / 2, [r], 20);
      return s[4] + s[15];
    }));
    if (v.size !== 1) throw new Error("depende da razão");
    return [...v];
  },
  "pa-inserir": () => [ate(50, (r) => r).find((r) => pulos(8, [r], 7)[6] === 50)],
  "pa-soma": () => [total(pulos(3, [5], 12))],
  "pa-termo-soma": () => [pulos(10, [2], 7)[6], total(pulos(10, [2], 7))],
  "pa-falta-n": () => [2 * 4 + 2 - (2 + 1)],
  "pa-duas": () => {
    const [a, b] = [pulos(5, [4], 20), pulos(50, [-3], 20)];
    const i = a.findIndex((x, k) => b[k] <= x);
    return [`${i + 1}ª`, a[i], b[i]];
  },
  "pg-razao": () => [br(40 / 80)],
  "pg-palavras": () => [br((100 - 15) / 100)],
  "pg-tipos": () => ["Desce", ...vezes(54, 1 / 3, 4).map((x) => Math.round(x))],
  "pg-termo": () => [vezes(2, 3, 6)[5]],
  "pg-tempo": () => {
    let x = 10;
    for (let d = 2; d <= 8; d += 2) x *= 3;
    return [x];
  },
  "pg-distantes": () => [ate(20, (q) => q).find((q) => vezes(20, q, 4)[3] === 160)],
  "pg-posicao": () => [`${vezes(5, 2, 20).indexOf(640) + 1}ª`],
  "pg-meio": () => [ate(50, (x) => x).find((x) => x * x === 3 * 48)],
  "pg-inserir": () => vezes(5, ate(20, (q) => q).find((q) => vezes(5, q, 4)[3] === 40), 4).slice(1, 3),
  "pg-soma": () => [total(vezes(5, 2, 6))],
  "pg-escondida": () => [br(passo(1, (x) => 2 * x + 1, 10)[9])],
  "pg-infinita": () => [br(Math.round(total(vezes(9, 1 / 3, 60)) * 1e6) / 1e6)],
  "pg-pa": () => {
    const [a, b] = [pulos(2000, [200], 3)[2], Math.round(vezes(2000, 1.1, 3)[2])];
    return [b > a ? "O B" : "O A", br(b), br(a)];
  },
  "dif-pa": () => [passo(1, (x, i) => x + 2 * i + 1, 10)[9]],
  "dif-pg": () => [passo(4, (x, i) => x + 3 ** (i - 1), 6)[5]],
  fatores: () => [passo(1, (x, i) => x * (i + 1), 6)[5]],
  revezam: () => [passo(2, (x, i) => (i % 2 ? x * 3 : x + 1), 7)[6]],
  "pulos-bloco": () => [pulos(5, [3, 1, 5], 40)[39]],
  filas: () => [ate(21, (k) => (k % 2 ? 10 + k - 1 : k - 1))[20]],
  anteriores: () => [ate(30, (a) => a).find((a) => ate(30, (b) => b).some((b) => a + b === 9 && b + 9 === 14))],
  "ida-volta": () => [ate(50, (x) => x).find((x) => passo(x, (y) => 3 * y + 2, 3)[2] === 53)],
  teste: () => [passo(102, testa, 5)[4]],
  quadrados: () => [passo(3, (x, i) => x + 2 * i + 1, 12)[11]],
  fracoes: () => ["5/6"],
  algarismos: () => [passo(21, (x) => x + total([...String(x)].map(Number)), 6)[5]],
  tabela: () => {
    for (let l = 1, x = 0; ; l++) for (let k = 1; k <= l; k++) if (++x === 50) return [`${l}ª`, `${k}º`];
  },
  ciclo: () => [`${ciclo([1, 2, 3, 4, 5, 6], 90)}ª`],
  "vai-volta": () => [ciclo([1, 2, 3, 2], 50)],
  comeco: () => [["P", "Q", "R", ...ate(80, (k) => ((k - 1) % 4) + 1)][44]],
  contar: () => [ate(48, (k) => ciclo([..."ABACD"], k)).filter((x) => x === "A").length],
  "soma-fixa": () => {
    const v = new Set();
    for (let c = 0; c <= 30; c++) {
      const s = [5, 9, c, 16 - c];
      while (s.length < 8) s.push(30 - total(s.slice(-3)));
      if (s[6] === 4) v.add(s[7]);
    }
    if (v.size !== 1) throw new Error("mais de uma resposta");
    return [...v];
  },
  "blocos-crescem": () => [ate(26, (k) => ABC[k - 1].repeat(k)).join("")[29]],
  giro: () => [`${ate(6, (k) => k).find((k) => ((k - 1) * 60) % 360 === (39 * 60) % 360)}ª`],
  "duas-mudancas": () => [`:${ciclo(["tri", "cir", "qua", "los"], 23)}:`, 23 % 2 ? "escuro" : "claro"],
  sobrepor: () => {
    const casas = ["cima esquerda", "cima direita", "baixo direita", "baixo esquerda"];
    const p = [12, 15].map((k) => ciclo(casas, k));
    return [p.every((x) => x.startsWith("baixo")) && p[0] !== p[1] ? "duas casas de baixo" : p.join()];
  },
  crescem: () => [pos(pulos(3, [2], 60), (x) => x === 41)],
  letras: () => [ABC[pulos(3, [3], 5)[4] - 1]],
  semana: () => [DIAS[(5 + 45) % 7].replace(/^./, (x) => x.toUpperCase())],
  andam: () => [`casa ${passo(1, (x) => ((x + 2) % 8) + 1, 11)[10]}`],
  dentro: () => {
    if (6 * 2 + 3 !== 15 || 4 * 5 + 1 !== 21) throw new Error("a regra não serve");
    return [7 * 3 + 2];
  },
  nomes: () => [DIAS[6][0].toUpperCase(), DIAS[6]],
  escondidos: () => [String(2n ** 30n).at(-1)],
  palavras: () => {
    const s = pulos(9, [3], 40);
    const i = s.findIndex((x) => x > 60);
    return [`${i + 1}ª`, s[i]];
  },
  traduzir: () => [`${ate(40, (k) => k).at(-3)}ª`, "37ª"],
  conferir: () => {
    const s = pulos(9, [6], 60);
    if (s.some((x) => x % 2 === 0) || s[32] !== 201) throw new Error("há termo par, ou o 33º não é 201");
    return ["ímpares"];
  },
};
const plano = (s) => limpar(s.replace(/#/g, "")).replace(/\*\*/g, "");
const tem = (s, x) => new RegExp(`(?<![\\d,.])${String(x).replace(/[−-]/g, "-").replace(/\./g, "").replace(",", "\\.").replace(/[ºª]/g, "")}(?![\\d]|[.,]\\d)`, "i").test(plano(s));
for (const id of ids) {
  if (!gabarito[id]) {
    falhas.push(`${id}: sem simulação`);
    continue;
  }
  try {
    const quero = gabarito[id]();
    for (const x of quero) if (M.RESPOSTAS[id] && !tem(M.RESPOSTAS[id].r, x)) falhas.push(`${id}: a simulação dá “${x}”, e a resposta da tela é “${M.RESPOSTAS[id].r}”`);
  } catch (e) {
    falhas.push(`${id}: a simulação não fechou (${e.message})`);
  }
}

/* ------------------------------------------------------------------ */
/* 4. A página de verdade                                              */
/* ------------------------------------------------------------------ */
let chromium = null;
try {
  chromium = createRequire(process.env.FERRAMENTAS ? path.join(process.env.FERRAMENTAS, "x.js") : import.meta.url)("playwright").chromium;
} catch {
  /* sem playwright: fica só a conferência sem navegador */
}
const pagina = [];
if (chromium && fs.existsSync("dist/index.html")) {
  const b = await chromium.launch();
  for (const largura of [1280, 390, 320]) {
    const p = await b.newPage({ viewport: { width: largura, height: 900 } });
    p.on("pageerror", (e) => falhas.push(`erro na página (${largura}px): ${e.message}`));
    p.on("console", (m) => m.type() === "error" && falhas.push(`console (${largura}px): ${m.text()}`));
    await p.goto(`${pathToFileURL(path.resolve("dist/index.html")).href}?tudo`);
    await p.evaluate(() => document.fonts.ready);
    const r = await p.evaluate(async () => {
      const espera = () => new Promise((ok) => requestAnimationFrame(() => setTimeout(ok)));
      const ruins = [];
      let abertas = 0;
      let textos = 0;
      if (document.querySelector(".rv")) ruins.push("há resposta montada antes do botão");
      for (const vez of document.querySelectorAll(".vez")) {
        const id = vez.closest(".sec").id;
        vez.querySelector("summary").click();
        for (let k = 0; k < 10 && !vez.querySelector(".rv"); k++) await espera();
        await espera();
        const rv = vez.querySelector(".rv");
        if (!rv) {
          ruins.push(`${id}: a resposta não abriu`);
          continue;
        }
        abertas++;
        if (/undefined|NaN|\*\*|@[prvm]\{|\[\[/.test(rv.textContent)) ruins.push(`${id}: marcação à vista no texto`);
        const tela = document.documentElement.clientWidth;
        if (vez.getBoundingClientRect().right > tela + 0.5) ruins.push(`${id}: a caixa passa da tela`);
        const corre = (e) => {
          for (let x = e; x && x !== rv; x = x.parentElement) if (getComputedStyle(x).overflowX === "auto") return true;
          return false;
        };
        const lim = rv.getBoundingClientRect();
        for (const e of rv.querySelectorAll("p, li, h4, mark, dt, dd, .conta > *, svg")) {
          const q = e.getBoundingClientRect();
          if (q.width > 0 && q.right > lim.right + 1 && !corre(e)) ruins.push(`${id}: “${(e.textContent ?? "").slice(0, 30)}” sai do painel`);
        }
        const passos = rv.querySelectorAll(".rv-passos > li").length;
        const selos = [...rv.querySelectorAll("svg.folha .rv-n text")].map((t) => +t.textContent);
        if (!selos.length) ruins.push(`${id}: desenho sem selo de passo`);
        for (const s of selos) if (s > passos) ruins.push(`${id}: selo ${s} no desenho, e só há ${passos} passos`);
        for (let k = 1; k <= passos; k++) if (!selos.includes(k)) ruins.push(`${id}: o passo ${k} não aparece no desenho`);
        for (const s of rv.querySelectorAll("svg.folha, svg.pp-svg")) {
          const cs = s.getBoundingClientRect();
          const escala = cs.width / s.viewBox.baseVal.width;
          const ts = [...s.querySelectorAll("text")].filter((t) => t.textContent.trim()).map((t) => ({ t: t.textContent, r: t.getBoundingClientRect() }));
          textos += ts.length;
          for (const { t, r: q } of ts) if (q.left < cs.left - 1 || q.right > cs.right + 1 || q.top < cs.top - 1 || q.bottom > cs.bottom + 1.5) ruins.push(`${id}: “${t}” sai do desenho`);
          for (let i = 0; i < ts.length; i++)
            for (let j = i + 1; j < ts.length; j++) {
              const [a, c] = [ts[i].r, ts[j].r];
              const dx = Math.min(a.right, c.right) - Math.max(a.left, c.left);
              const dy = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top);
              if (dx > 1.5 * escala && dy > 4 * escala) ruins.push(`${id}: “${ts[i].t}” em cima de “${ts[j].t}”`);
            }
        }
      }
      return { ruins, abertas, textos };
    });
    falhas.push(...r.ruins.map((x) => `[${largura}px] ${x}`));
    pagina.push(`${largura}px: ${r.abertas} respostas abertas, ${r.textos} textos medidos`);
    await p.close();
  }
  await b.close();
}

console.log(`${n.respostas} respostas, ${n.passos} passos, ${n.quadros} contas desmontadas, ${n.igualdades} igualdades e ${n.restos} divisões com resto refeitas`);
console.log(`${Object.keys(gabarito).length} questões resolvidas por simulação`);
console.log(pagina.length ? `na página: ${pagina.join(" | ")}` : "página não conferida: falta o playwright ou o dist/index.html");
if (falhas.length) {
  console.log(`\n${falhas.length} falha(s):\n- ${falhas.join("\n- ")}`);
  process.exit(1);
}
console.log("nenhuma falha");
