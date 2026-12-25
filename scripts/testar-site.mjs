/*
 * Abre a página pronta no navegador e usa como o estudante usaria.
 * Uso: npm run build && npm i --no-save playwright && npx playwright install chromium
 *      node scripts/testar-site.mjs            (FERRAMENTAS=/pasta usa um Playwright instalado fora do projeto)
 *
 * Confere, em cinco larguras: erro no console, folga lateral, âncora quebrada, id repetido, alvo de toque pequeno.
 * Depois responde todas as questões, abre todas as pistas e resoluções, e leva cada controle aos dois limites.
 */
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const req = createRequire(process.env.FERRAMENTAS ? path.join(process.env.FERRAMENTAS, "x.js") : import.meta.url);
const { chromium } = req("playwright");
const url = pathToFileURL(path.resolve(process.argv[2] ?? "dist/index.html")).href;
const falhas = [];
const b = await chromium.launch();

async function abrir(largura, altura) {
  const p = await b.newPage({ viewport: { width: largura, height: altura } });
  p.on("console", (m) => m.type() === "error" && falhas.push(`${largura}px, console: ${m.text()}`));
  p.on("pageerror", (e) => falhas.push(`${largura}px, erro: ${e.message}`));
  await p.goto(url);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(250);
  return p;
}

for (const [w, h] of [[320, 640], [360, 740], [390, 844], [768, 1024], [1024, 768], [1366, 800]]) {
  const p = await abrir(w, h);
  const r = await p.evaluate(() => {
    const de = document.documentElement;
    const ids = [...document.querySelectorAll("[id]")].map((e) => e.id);
    const visivel = (e) => e.getBoundingClientRect().width > 0;
    const passa = [...document.querySelectorAll("body *")].filter((e) => {
      if (e.closest(".rolagem, .hero, .so-papel, header nav")) return false;
      const q = e.getBoundingClientRect();
      return q.width > 0 && q.right > de.clientWidth + 1;
    });
    return {
      sobra: de.scrollWidth - de.clientWidth,
      quem: passa.slice(0, 4).map((e) => `${e.tagName.toLowerCase()}.${e.getAttribute("class") ?? ""} “${(e.textContent ?? "").slice(0, 40)}”`),
      repetidos: ids.filter((x, i) => ids.indexOf(x) !== i),
      quebradas: [...document.querySelectorAll('a[href^="#"]')].map((a) => decodeURIComponent(a.getAttribute("href").slice(1))).filter((x) => x && !document.getElementById(x)),
      pequenos: [...document.querySelectorAll("button, summary, input")].filter(visivel).filter((e) => e.getBoundingClientRect().height < 43).map((e) => (e.textContent ?? "").slice(0, 30)),
      semNome: [...document.querySelectorAll("svg[role=img]")].filter((s) => !s.getAttribute("aria-label")).length,
    };
  });
  if (r.sobra > 0) falhas.push(`${w}px: a página passa ${r.sobra}px para o lado. ${r.quem.join("; ")}`);
  if (r.repetidos.length) falhas.push(`${w}px: id repetido ${r.repetidos}`);
  if (r.quebradas.length) falhas.push(`${w}px: âncora quebrada ${r.quebradas}`);
  if (r.pequenos.length) falhas.push(`${w}px: alvo de toque baixo ${r.pequenos.slice(0, 3)}`);
  if (r.semNome) falhas.push(`${w}px: ${r.semNome} figura(s) sem descrição`);
  await p.close();
}

/* respostas: a certa abre a resolução, a errada não entrega a conta */
const p = await abrir(1366, 800);
const questoes = await p.evaluate(async () => {
  const espera = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r)));
  const out = { total: 0, comPista: 0, falhas: [] };
  for (const a of document.querySelectorAll("article.questao")) {
    out.total++;
    const nome = a.querySelector(".rot")?.textContent ?? "?";
    const alt = [...a.querySelectorAll("button.alt")];
    if (alt.length !== 5) out.falhas.push(`${nome}: ${alt.length} alternativas clicáveis`);
    const pista = [...a.querySelectorAll("button")].find((x) => x.textContent === "Ver uma pista");
    if (pista) {
      out.comPista++;
      pista.click();
      await espera();
      const t = a.querySelector(".pista");
      if (!t || getComputedStyle(t).display === "none") out.falhas.push(`${nome}: a pista não abriu`);
    }
    let certas = 0;
    for (const x of alt) {
      x.click();
      await espera();
      const v = a.querySelector(".veredito")?.textContent ?? "";
      if (/está certa/.test(v)) certas++;
      else if (!/^Não é a/.test(v)) out.falhas.push(`${nome}: veredito vazio`);
    }
    if (certas !== 1) out.falhas.push(`${nome}: ${certas} alternativas dadas como certas`);
    const fim = a.querySelector(".resolucao, .conta-curta");
    if (!fim || getComputedStyle(fim).display === "none") out.falhas.push(`${nome}: a resolução não abriu depois do acerto`);
  }
  return out;
});
falhas.push(...questoes.falhas);

/* interativos: cada controle vai ao mínimo, ao meio e ao máximo */
const mexidos = await p.evaluate(async () => {
  const espera = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r)));
  const por = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
  const ruins = [];
  let n = 0;
  for (const m of document.querySelectorAll(".mexa")) {
    const ler = (o) => {
      n++;
      const t = `${m.querySelector(".mexa-leitura")?.textContent} ${m.querySelector("svg")?.textContent}`;
      if (/NaN|undefined|Infinity|null/.test(t)) ruins.push(`${o}: ${t.slice(0, 90)}`);
      if (/\b(?:São|são) 1 pulos|\b1 (?:casas|pulos|blocos)\b|sobram 1\b/.test(t)) ruins.push(`${o}, plural: ${t.slice(0, 160)}`);
      const s = m.querySelector("svg").getBoundingClientRect();
      for (const x of m.querySelectorAll("svg text")) {
        const q = x.getBoundingClientRect();
        if (q.right > s.right + 2 || q.left < s.left - 2) ruins.push(`${o}: “${x.textContent}” fora do desenho`);
      }
    };
    const botoes = [...m.querySelectorAll(".opcoes button")];
    for (const bt of botoes.length ? botoes : [null]) {
      bt?.click();
      await espera();
      for (const i of m.querySelectorAll("input")) {
        const antes = i.value;
        for (const v of [i.min, 2, 3, Math.round((+i.min + +i.max) / 2), i.max]) {
          if (+v < +i.min || +v > +i.max) continue;
          por.call(i, String(v));
          i.dispatchEvent(new Event("input", { bubbles: true }));
          await espera();
          ler(`${i.labels[0]?.firstChild?.textContent}=${v}${bt ? `, razão ${bt.textContent}` : ""}`);
        }
        por.call(i, antes);
        i.dispatchEvent(new Event("input", { bubbles: true }));
        await espera();
      }
    }
  }
  return { n, ruins };
});
falhas.push(...new Set(mexidos.ruins));

/* PDF embutido e “Sua vez” */
const resto = await p.evaluate(async () => {
  const a = document.querySelector("a[download]");
  const r = await fetch(a.href);
  const u = new Uint8Array(await r.arrayBuffer());
  const vez = [...document.querySelectorAll(".vez details, .caminhos details")];
  vez.forEach((d) => (d.open = true));
  /* a resposta comentada só é montada quando o botão abre: espero o React escrever */
  await new Promise((ok) => setTimeout(ok, 1200));
  return { pdf: String.fromCharCode(...u.slice(0, 5)), kb: Math.round(u.length / 1024), nome: a.download, vez: vez.length, vazias: vez.filter((d) => (d.querySelector("p")?.textContent ?? "").length < 8).length };
});
if (resto.pdf !== "%PDF-") falhas.push("o botão de baixar não entrega um PDF");
if (resto.vazias) falhas.push(`${resto.vazias} resposta(s) vazia(s) em “Sua vez”`);

await b.close();
console.log(`${questoes.total} questões respondidas, ${questoes.comPista} com pista; ${resto.vez} respostas de “Sua vez” e de caminhos abertas`);
console.log(`${mexidos.n} estados dos interativos; PDF ${resto.nome} com ${resto.kb} KB`);
if (falhas.length) {
  console.log(`\n${falhas.length} falha(s):\n- ${falhas.slice(0, 40).join("\n- ")}`);
  process.exit(1);
}
console.log("nenhuma falha");
