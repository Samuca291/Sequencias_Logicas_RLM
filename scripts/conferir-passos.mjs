/*
 * Confere o passo a passo das figuras (“Montar passo a passo”).
 *
 *   1. Cobertura: toda figura com duas notas ou mais tem roteiro, com um passo para cada nota.
 *   2. Contas: refaz todas as contas dos quadros e todas as igualdades escritas nos textos e nas notas,
 *      por dois caminhos (o motor de frações do site e a aritmética do próprio Node).
 *   3. Desenho sem navegador: monta cada quadro e procura número quebrado e texto fora do SVG.
 *   4. Página de verdade (se o playwright estiver instalado): abre dist/index.html, confere que as notas
 *      começam escondidas e passa por todos os passos de todas as figuras, na tela larga e no celular,
 *      medindo texto que sai do quadro, texto em cima de texto e painel que passa da largura.
 *
 * Uso: npm run build && node scripts/conferir-passos.mjs
 *      Para a parte 4: npm i --no-save playwright && npx playwright install chromium
 *      (ou FERRAMENTAS=/pasta/com/node_modules node scripts/conferir-passos.mjs)
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const req = createRequire(import.meta.url);
const falhas = [];
const conta = { figuras: 0, passos: 0, quadros: 0, contas: 0, igualdades: 0, divisoes: 0, textos: 0 };

/* ------------------------------------------------------------------ */
/* 0. Empacota os roteiros e o motor de contas para rodar aqui          */
/* ------------------------------------------------------------------ */
const pacote = path.join(os.tmpdir(), `passos-${process.pid}.cjs`);
await req("esbuild").build({
  stdin: {
    contents: `
      export { ROTEIROS } from "./src/doc/passos/dados";
      export { analisar, valorDe, fmt } from "./src/doc/passos/conta";
      export { Quadro, medidasDaConta, valoresDaCadeia, somaDasPartes } from "./src/doc/passos/visual";
      export { medir, troca } from "./src/doc/base";
      export { renderToStaticMarkup } from "react-dom/server";
      export { createElement } from "react";`,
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
const figuras = new Map();
const todos = (pasta) => fs.readdirSync(pasta, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? todos(path.join(pasta, e.name)) : e.name.endsWith(".tsx") ? [path.join(pasta, e.name)] : []));
for (const caminho of todos("src/doc")) {
  const arq = path.relative("src/doc", caminho);
  const s = fs.readFileSync(caminho, "utf8");
  for (const m of s.matchAll(/<Folha\b/g)) {
    let d = 0;
    let j = m.index;
    for (; j < s.length; j++) {
      if (s[j] === "{") d++;
      else if (s[j] === "}") d--;
      else if (s[j] === ">" && d === 0) break;
    }
    const tag = s.slice(m.index, j + 1);
    const lista = /\bn=\{\[([\s\S]*?)\]\}/.exec(tag);
    /* “cheia” só vale como atributo: dentro de um texto entre aspas ela é uma palavra qualquer */
    const semTextos = tag.replace(/"(?:[^"\\]|\\.)*"|`(?:[^`\\]|\\.)*`/g, '""');
    if (!lista || /\scheia(?=[\s>=/])/.test(semTextos)) continue;
    const notas = [...lista[1].matchAll(/"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g)].map((x) => x[1] ?? x[2]);
    if (notas.length < 2) continue;
    const t = /\bt="([^"]*)"/.exec(tag)?.[1] ?? /\bt=\{`([^`]*)`\}/.exec(tag)?.[1];
    if (!t) {
      falhas.push(`${arq}: figura montável sem título, e o roteiro é achado pelo título`);
      continue;
    }
    if (figuras.has(t)) falhas.push(`título repetido em duas figuras: “${t}”`);
    figuras.set(t, { arq, notas });
  }
}
for (const [t, f] of figuras) {
  const r = M.ROTEIROS[t];
  if (!r) falhas.push(`sem roteiro: “${t}” (${f.arq})`);
  else if (r.length !== f.notas.length) falhas.push(`“${t}”: ${f.notas.length} notas e ${r.length} passos`);
}
conta.figuras = figuras.size;

/* ------------------------------------------------------------------ */
/* 2. Contas                                                           */
/* ------------------------------------------------------------------ */
const NUM = String.raw`(?:\d{1,3}(?:\.\d{3})+|\d+)(?:,\d+)?`;
const TERMO = String.raw`\(*-?${NUM}\)*`;
const EXPR = String.raw`${TERMO}(?:\s*[-+*/^]\s*${TERMO})*`;
const IGUAL = new RegExp(String.raw`(?<![A-Za-zÀ-ÿ}_^\d.,ºª])(${EXPR})\s*=\s*(${EXPR})(?![A-Za-zÀ-ÿ_^{ºª\d])`, "g");
const RESTO = /(\d[\d.]*)\s*\/\s*(\d+)\s*(?:=\s*(\d[\d.]*),\s*resto|(?:deixa|dá)\s+resto)\s*(\d+)/g;

const limpar = (s) =>
  s
    .replace(/\$\{[^}]*\}/g, " ")
    .replace(/\*\*/g, "")
    .replace(/@[rpv]\{([^{}]*)\}/g, "$1")
    .replace(/\^\{(\d+)\}/g, "^$1")
    .replace(/[−–]/g, "-")
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/\u00a0/g, " ");

/** O mesmo lado da conta pela aritmética do Node, sem passar pelo motor do site. */
function peloNode(lado) {
  const js = lado.replace(/(\d)\.(?=\d{3}(?!\d))/g, "$1").replace(/,/g, ".").replace(/\^/g, "**");
  if (!/^[\d\s+\-*/().]+$/.test(js.replace(/\*\*/g, "*"))) return NaN;
  /* −2**9 não é aceito pelo JavaScript sem parênteses */
  return Function(`"use strict"; return (${js.replace(/(^|[^\d)])-(\d+(?:\.\d+)?)\*\*/g, "$1(-$2)**")});`)();
}
const peloMotor = (lado) => {
  const v = M.valorDe(M.analisar(lado).raiz);
  return v.n / v.d;
};
const perto = (a, b) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));

function conferirTexto(onde, bruto, { soNode = false } = {}) {
  if (!bruto) return;
  conta.textos++;
  let s = limpar(bruto);
  s = s.replace(RESTO, (tudo, a, b, q, r) => {
    conta.divisoes++;
    const n = +a.replace(/\./g, "");
    const d = +b;
    const resto = +r;
    if (n % d !== resto) falhas.push(`${onde}: “${tudo}”, e o resto de ${n} por ${d} é ${n % d}`);
    if (q != null && Math.floor(n / d) !== +q.replace(/\./g, "")) falhas.push(`${onde}: “${tudo}”, e o quociente de ${n} por ${d} é ${Math.floor(n / d)}`);
    return " ".repeat(tudo.length);
  });
  for (const m of s.matchAll(IGUAL)) {
    /* conta cortada no meio (“4º + 19 = 31”) não é uma igualdade só de números */
    if (/[-+*/^(=]\s*$/.test(s.slice(0, m.index)) || /^\s*[-+*/^]/.test(s.slice(m.index + m[0].length))) continue;
    conta.igualdades++;
    try {
      const [e, d] = [peloNode(m[1]), peloNode(m[2])];
      const soQuociente = soNode && /^\d+\s*\/\s*\d+$/.test(m[1].trim()) && Math.floor(e) === d;
      if (!perto(e, d) && !soQuociente) falhas.push(`${onde}: “${m[0]}” não fecha (${e} e ${d})`);
      if (!soNode) {
        const [e2, d2] = [peloMotor(m[1]), peloMotor(m[2])];
        if (!perto(e, e2) || !perto(d, d2)) falhas.push(`${onde}: o motor e o Node discordam em “${m[0]}” (${e2} e ${e})`);
      }
    } catch (x) {
      falhas.push(`${onde}: não consegui refazer “${m[0]}” (${x.message})`);
    }
  }
}

const dentro = (onde, nome, lista, n) => {
  for (const i of lista ?? []) if (!Number.isInteger(i) || i < 0 || i >= n) falhas.push(`${onde}: ${nome} aponta para a casa ${i}, e só há ${n}`);
};

function conferirQuadro(onde, v) {
  conta.quadros++;
  conferirTexto(`${onde}, legenda`, v.leg);
  if (v.k === "conta") {
    conta.contas++;
    try {
      const r = M.medidasDaConta(v.e);
      const escrita = v.e.replace(/\{[^}]*\}/g, "");
      if (!r.fim) falhas.push(`${onde}: a conta “${escrita}” não diz o resultado esperado`);
      else if (!r.bate) falhas.push(`${onde}: “${escrita}” dá ${M.fmt(r.valor)}, e não ${M.fmt(r.fim.v)}`);
      /* o mesmo lado esquerdo, refeito pelo Node */
      const node = peloNode(limpar(escrita.split("=")[0]).replace(/(\d)\/(\d)/g, "$1/$2"));
      if (!perto(node, r.valor.n / r.valor.d)) falhas.push(`${onde}: em “${escrita}” o motor achou ${M.fmt(r.valor)} e o Node achou ${node}`);
      /* cada linha da resolução vale o mesmo que a de cima */
      for (const l of r.linhas) {
        const x = M.valorDe(l.no);
        if (x.n !== r.valor.n || x.d !== r.valor.d) falhas.push(`${onde}: uma linha da resolução de “${escrita}” mudou o valor`);
      }
      if (r.linhas.length < 2) falhas.push(`${onde}: “${escrita}” não tem o que resolver`);
    } catch (x) {
      falhas.push(`${onde}: conta ilegível “${v.e}” (${x.message})`);
    }
  } else if (v.k === "cadeia") {
    try {
      const vals = M.valoresDaCadeia(v.ini, v.ops);
      let x = peloNode(limpar(v.ini));
      v.ops.forEach((o, i) => {
        const b = peloNode(limpar(o.slice(1)).replace(/^(\d+)\/(\d+)$/, "($1/$2)"));
        const s = limpar(o[0]);
        x = s === "+" ? x + b : s === "-" ? x - b : s === "*" ? x * b : x / b;
        if (!perto(x, vals[i + 1].n / vals[i + 1].d)) falhas.push(`${onde}: na cadeia que sai de ${v.ini}, o pulo ${o} deu valores diferentes`);
      });
      conta.contas += v.ops.length;
      dentro(onde, "alvo", v.alvo, vals.length);
      if ((v.sob?.length ?? 0) > vals.length) falhas.push(`${onde}: mais legendas do que caixas na cadeia`);
    } catch (x) {
      falhas.push(`${onde}: cadeia ilegível (${x.message})`);
    }
  } else if (v.k === "div") {
    conta.divisoes++;
    if (!Number.isInteger(v.n) || !Number.isInteger(v.d) || v.d < 2 || v.n < 1) falhas.push(`${onde}: divisão estranha, ${v.n} por ${v.d}`);
    const m = /igual à (\d+)ª|a (\d+)ª do bloco|é o (\d+)º d|é a (\d+)ª coluna/.exec(v.r);
    const dito = m && +(m[1] ?? m[2] ?? m[3] ?? m[4]);
    const resto = v.n % v.d;
    if (dito && dito !== (resto || v.d)) falhas.push(`${onde}: ${v.n} ÷ ${v.d} deixa resto ${resto}, e a legenda fala em ${dito}`);
    if (/nada sobra/.test(v.r) && resto !== 0) falhas.push(`${onde}: ${v.n} ÷ ${v.d} deixa resto ${resto}, e a legenda diz que nada sobra`);
  } else if (v.k === "partes") {
    conta.contas++;
    const soma = M.somaDasPartes(v.p);
    if (soma !== v.total) falhas.push(`${onde}: os pedaços somam ${soma}, e o total escrito é ${v.total}`);
  } else if (v.k === "tira") {
    const n = v.c.length;
    for (const nome of ["alvo", "claro", "risca", "corte"]) dentro(onde, nome, v[nome], n);
    if (Array.isArray(v.pos) && v.pos.length !== n) falhas.push(`${onde}: ${v.pos.length} posições para ${n} casas`);
    if (v.sob && v.sob.length !== n) falhas.push(`${onde}: ${v.sob.length} legendas para ${n} casas`);
  } else if (v.k === "duelo") {
    /* a conta que escapa pode estar errada de propósito; a frase que a comenta, não */
    conferirTexto(`${onde}, caminho que escapa`, v.ruim[1]);
    conferirTexto(`${onde}, caminho certo`, v.bom[0]);
    conferirTexto(`${onde}, caminho certo`, v.bom[1]);
  } else if (v.k === "linhas") {
    for (const [a, b] of v.l) {
      conferirTexto(`${onde}, linha “${a}”`, a);
      conferirTexto(`${onde}, linha “${a}”`, b);
    }
  }
}

/* ------------------------------------------------------------------ */
/* 3. Desenho sem navegador                                            */
/* ------------------------------------------------------------------ */
function conferirDesenho(onde, v) {
  let html;
  try {
    html = M.renderToStaticMarkup(M.createElement(M.Quadro, { v }));
  } catch (x) {
    falhas.push(`${onde}: o quadro “${v.k}” quebrou ao desenhar (${x.message})`);
    return;
  }
  if (!html) return void falhas.push(`${onde}: o quadro “${v.k}” não desenhou nada`);
  if (/NaN|undefined|Infinity/.test(html)) falhas.push(`${onde}: o quadro “${v.k}” tem número quebrado no desenho`);
  const svg = /<svg viewBox="0 0 (\d+) (\d+)"[^>]*class="pp-svg"/.exec(html);
  if (!svg) return;
  const [W, H] = [+svg[1], +svg[2]];
  if (W > 562) falhas.push(`${onde}: o quadro “${v.k}” tem ${W} de largura, e o limite é 560`);
  if (W < 40 || H < 30) falhas.push(`${onde}: o quadro “${v.k}” ficou sem tamanho (${W} por ${H})`);
  for (const t of html.matchAll(/<text([^>]*)>([\s\S]*?)<\/text>/g)) {
    const a = (nome) => /** @type {string} */ (new RegExp(`\\b${nome}="([^"]*)"`).exec(t[1])?.[1]);
    const texto = t[2].replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;/g, "'");
    const L = M.medir(texto, +a("font-size"));
    const x = +a("x");
    const x0 = a("text-anchor") === "middle" ? x - L / 2 : a("text-anchor") === "end" ? x - L : x;
    if (x0 < -2 || x0 + L > W + 2 || +a("y") > H + 1 || +a("y") < 8) falhas.push(`${onde}: no quadro “${v.k}”, “${texto}” sai do desenho`);
  }
}

for (const [t, r] of Object.entries(M.ROTEIROS)) {
  const notas = figuras.get(t)?.notas ?? [];
  notas.forEach((n, i) => conferirTexto(`“${t}”, nota ${i + 1}`, n, { soNode: true }));
  r.forEach((p, i) => {
    const onde = `“${t}”, passo ${i + 1}`;
    conta.passos++;
    if (!p.t?.trim()) falhas.push(`${onde}: sem nome`);
    if (!p.pq?.trim()) falhas.push(`${onde}: sem “por que é assim”`);
    if (p.t.length > 44) falhas.push(`${onde}: nome comprido demais para o trilho (${p.t.length} letras)`);
    for (const campo of ["pq", "ok", "cuidado"]) conferirTexto(`${onde}, ${campo}`, p[campo]);
    for (const campo of ["t", "pq", "ok", "cuidado"]) if (/[{}]/.test((p[campo] ?? "").replace(/@[rpv]\{[^{}]*\}|[_^]\{[^{}]*\}/g, ""))) falhas.push(`${onde}, ${campo}: chave solta no texto`);
    for (const v of p.v ?? []) {
      conferirQuadro(onde, v);
      conferirDesenho(onde, v);
    }
  });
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
  for (const largura of [1280, 390]) {
    const p = await b.newPage({ viewport: { width: largura, height: 900 } });
    p.on("pageerror", (e) => falhas.push(`erro na página (${largura}px): ${e.message}`));
    await p.goto(`${pathToFileURL(path.resolve("dist/index.html")).href}?tudo`);
    await p.evaluate(() => document.fonts.ready);
    const r = await p.evaluate(async () => {
      const espera = () => new Promise((ok) => requestAnimationFrame(() => setTimeout(ok)));
      const ruins = [];
      const n = { figuras: 0, passos: 0, quadros: 0, textos: 0 };
      const vistas = [];
      document.querySelectorAll("details").forEach((d) => (d.open = true));
      const botao = (q, t) => [...q.querySelectorAll(".montar button, .pp-controles button")].find((x) => x.textContent.trim() === t);
      for (const q of document.querySelectorAll(".quadro")) {
        if (!botao(q, "Montar passo a passo")) continue;
        /* figura dentro de resolução ainda fechada não tem medida: abro só para medir */
        for (let e = q.parentElement; e && e !== document.body; e = e.parentElement) if (getComputedStyle(e).display === "none") e.style.setProperty("display", "block", "important");
        n.figuras++;
        const nome = q.querySelector(".titulo-fig")?.textContent ?? "figura sem título";
        /* fechado: nenhuma nota e nenhuma letra à vista, e o desenho cortado logo abaixo da folha */
        if ([...q.querySelectorAll(".so-papel-svg")].some((g) => getComputedStyle(g).display !== "none")) ruins.push(`“${nome}”: nota ou letra visível antes do botão`);
        if (q.querySelector(".pp, .notas")) ruins.push(`“${nome}”: passo a passo visível antes do botão`);
        const corte = q.querySelector(".recorte").getBoundingClientRect();
        const folha = q.querySelector("svg.folha").getBoundingClientRect();
        if (folha.height < corte.height + 20) ruins.push(`“${nome}”: o desenho não está cortando a faixa das notas`);
        if ([...q.querySelectorAll(".et")].some((e) => e.style.opacity === "0")) ruins.push(`“${nome}”: começa com parte do desenho escondida`);
        botao(q, "Montar passo a passo").click();
        await espera();
        const total = q.querySelectorAll(".pp-trilho li").length;
        vistas.push([nome, total]);
        for (let k = 1; k <= total; k++) {
          n.passos++;
          const onde = `“${nome}”, passo ${k}`;
          const pp = q.querySelector(".pp");
          if (!pp) {
            ruins.push(`${onde}: o painel não está aberto`);
            break;
          }
          if (pp.querySelectorAll(".pp-passo").length !== 1) ruins.push(`${onde}: deveria haver um cartão só`);
          if (!pp.querySelector(".pp-trilho li.agora") || [...pp.querySelectorAll(".pp-trilho li")].findIndex((li) => li.classList.contains("agora")) !== k - 1) ruins.push(`${onde}: o trilho marca outro passo`);
          for (const tipo of ["faz", "pq"]) if (!pp.querySelector(`.pp-bloco.${tipo} .pp-cont`)?.textContent.trim()) ruins.push(`${onde}: bloco “${tipo}” vazio`);
          const caixa = pp.getBoundingClientRect();
          if (caixa.width > document.documentElement.clientWidth + 0.5) ruins.push(`${onde}: o painel é mais largo que a tela`);
          for (const e of pp.querySelectorAll(".pp-cont, .pp-trilho, .pp-controles, .pp-cab")) if (e.scrollWidth > e.clientWidth + 1.5) ruins.push(`${onde}: conteúdo passa da largura do painel (${e.className})`);
          for (const s of pp.querySelectorAll("svg.pp-svg")) {
            n.quadros++;
            const cs = s.getBoundingClientRect();
            const escala = cs.width / s.viewBox.baseVal.width;
            /* no celular o quadro largo corre para o lado dentro da própria caixa: aí ele pode ser maior que o painel */
            const corre = s.parentElement.scrollWidth > s.parentElement.clientWidth + 1 && getComputedStyle(s.parentElement).overflowX === "auto";
            if ((cs.right > caixa.right + 1 && !corre) || cs.width < 30) ruins.push(`${onde}: um quadro sai do painel`);
            const ts = [...s.querySelectorAll("text")].map((t) => ({ t: t.textContent, r: t.getBoundingClientRect() }));
            n.textos += ts.length;
            for (const { t, r } of ts) if (r.left < cs.left - 1.5 || r.right > cs.right + 1.5 || r.top < cs.top - 1.5 || r.bottom > cs.bottom + 1.5) ruins.push(`${onde}: “${t}” sai do quadro`);
            for (let i = 0; i < ts.length; i++)
              for (let j = i + 1; j < ts.length; j++) {
                const [a, c] = [ts[i].r, ts[j].r];
                const dx = Math.min(a.right, c.right) - Math.max(a.left, c.left);
                const dy = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top);
                if (dx > 1.5 * escala && dy > 4 * escala) ruins.push(`${onde}: “${ts[i].t}” em cima de “${ts[j].t}”`);
              }
          }
          if (k < total) {
            const av = botao(q, "Avançar");
            if (!av) {
              ruins.push(`${onde}: falta o botão Avançar`);
              break;
            }
            av.click();
            await espera();
          }
        }
        if ([...q.querySelectorAll(".et")].some((e) => e.style.opacity === "0")) ruins.push(`“${nome}”: sobrou parte escondida no último passo`);
        botao(q, "Ver tudo")?.click();
        await espera();
        if (q.querySelectorAll(".pp-passo").length !== total) ruins.push(`“${nome}”: “Ver tudo” não abriu os ${total} passos`);
        botao(q, "Fechar")?.click();
        await espera();
        if (!botao(q, "Montar passo a passo") || q.querySelector(".pp")) ruins.push(`“${nome}”: “Fechar” não voltou ao começo`);
      }
      return { n, ruins, vistas };
    });
    falhas.push(...r.ruins.map((x) => `[${largura}px] ${x}`));
    pagina.push(`${largura}px: ${r.n.figuras} figuras, ${r.n.passos} passos, ${r.n.quadros} quadros em SVG, ${r.n.textos} textos medidos`);
    if (largura === 1280) {
      /* cobertura pela página: pega também as figuras que recebem título e notas por parâmetro */
      const porTitulo = new Map(Object.entries(M.ROTEIROS).map(([t, rot]) => [M.troca(t), rot]));
      const naPagina = new Map(r.vistas);
      for (const [t, total] of naPagina) {
        const rot = porTitulo.get(t);
        if (!rot) falhas.push(`sem roteiro: “${t}” (figura achada na página)`);
        else if (rot.length !== total) falhas.push(`“${t}”: ${total} notas na página e ${rot.length} passos no roteiro`);
      }
      for (const t of porTitulo.keys()) if (!naPagina.has(t)) falhas.push(`roteiro sem figura na página: “${t}”`);
      conta.figuras = naPagina.size;
      pagina.unshift(`${naPagina.size} figuras diferentes, ${r.n.figuras} aparições`);
    }
    await p.close();
  }
  await b.close();
}

console.log(`${conta.figuras} figuras com botão, ${conta.passos} passos, ${conta.quadros} quadros`);
console.log(`${conta.contas} contas de quadro refeitas, ${conta.divisoes} divisões com resto, ${conta.igualdades} igualdades lidas em ${conta.textos} textos`);
console.log(pagina.length ? `na página: ${pagina.join(" | ")}` : "página não conferida: falta o playwright ou o dist/index.html");
if (falhas.length) {
  console.log(`\n${falhas.length} falha(s):\n- ${falhas.join("\n- ")}`);
  process.exit(1);
}
console.log("nenhuma falha");
