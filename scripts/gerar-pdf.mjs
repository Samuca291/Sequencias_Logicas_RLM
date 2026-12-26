/*
 * Gera src/assets/sequencias-logicas-tjsp.pdf a partir da própria página.
 * Uso: npm run build && npm i --no-save playwright pdfjs-dist pdf-lib && npx playwright install chromium
 *      node scripts/gerar-pdf.mjs && npm run build
 * Escreve também docs/paginas.json. Para o registro de revisão, rode depois scripts/gerar-registro.mjs.
 * A primeira passada descobre a página de cada seção; a segunda escreve esses números no índice.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const req = createRequire(process.env.FERRAMENTAS ? path.join(process.env.FERRAMENTAS, "x.js") : import.meta.url);
const { chromium } = req("playwright");
const { PDFDocument, PDFHexString, PDFName } = req("pdf-lib");
const pdfjs = await import(pathToFileURL(req.resolve("pdfjs-dist/legacy/build/pdf.mjs")).href);

const saida = "src/assets/sequencias-logicas-tjsp.pdf";
const b = await chromium.launch();

async function imprimir(paginas) {
  const p = await b.newPage();
  await p.addInitScript((x) => (window.__paginas = x), paginas);
  await p.goto(`${pathToFileURL(path.resolve("dist/index.html")).href}?tudo`);
  await p.evaluate(() => document.fonts.ready);
  const pdf = await p.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
  await p.close();
  return pdf;
}

/** Se algum elemento passa da largura da folha, o Chrome encolhe o PDF inteiro sem avisar. */
async function conferirLargura() {
  const util = Math.floor(((210 - 18 - 20) / 25.4) * 96); // A4 menos as margens do @page
  const p = await b.newPage({ viewport: { width: util, height: 900 } });
  await p.goto(`${pathToFileURL(path.resolve("dist/index.html")).href}?tudo`);
  await p.emulateMedia({ media: "print" });
  await p.evaluate(() => document.fonts.ready);
  const sobra = (await p.evaluate(() => document.documentElement.scrollWidth)) - util;
  await p.close();
  if (sobra > 1) throw new Error(`Um elemento passa ${sobra}px da largura da folha, e o PDF sairia encolhido.`);
}

await conferirLargura();

async function localizar(pdf) {
  const doc = await pdfjs.getDocument({ data: new Uint8Array(pdf), verbosity: 0 }).promise;
  const pg = {};
  for (const [id, d] of Object.entries(await doc.getDestinations())) pg[id] = (await doc.getPageIndex(d[0])) + 1;
  return { pg, n: doc.numPages };
}

/**
 * O Chrome repete ou cola palavras no painel de marcadores quando o título troca de linha ou de página
 * (“Dita em palavrasDita em palavras”). Os nomes certos saem dos títulos da própria página.
 */
async function arrumarMarcadores(pdf) {
  const p = await b.newPage();
  await p.goto(`${pathToFileURL(path.resolve("dist/index.html")).href}?tudo`);
  await p.emulateMedia({ media: "print" });
  const nomes = await p.evaluate(() =>
    [...document.querySelectorAll("h1, h2, h3, h4")]
      .filter((h) => h.getClientRects().length)
      .map((h) => {
        const num = h.querySelector(".num")?.textContent ?? "";
        return `${num} ${h.textContent.slice(num.length)}`.replace(/\s+/g, " ").trim();
      }),
  );
  await p.close();
  const doc = await PDFDocument.load(pdf, { updateMetadata: false });
  const ler = (o, k) => doc.context.lookup(o.get(PDFName.of(k)));
  const itens = [];
  const andar = (item) => {
    for (let i = item; i; i = ler(i, "Next")) {
      itens.push(i);
      andar(ler(i, "First"));
    }
  };
  andar(ler(ler(doc.catalog, "Outlines"), "First"));
  if (itens.length !== nomes.length) throw new Error(`${itens.length} marcadores no PDF e ${nomes.length} títulos na página.`);
  itens.forEach((i, k) => i.set(PDFName.of("Title"), PDFHexString.fromText(nomes[k])));
  return Buffer.from(await doc.save());
}

/** Questão que nenhum texto cita não vira destino no PDF. A página dela sai do rótulo impresso na margem. */
async function paginasDasQuestoes(pdf, pg) {
  const doc = await pdfjs.getDocument({ data: new Uint8Array(pdf), verbosity: 0 }).promise;
  const todas = { ...pg };
  for (let i = 1; i <= doc.numPages; i++) {
    const txt = (await (await doc.getPage(i)).getTextContent()).items.map((x) => x.str).join(" ").replace(/\s+/g, " ");
    for (const m of txt.matchAll(/Questão (\d+) (?=TJSP|VUNESP)/g)) todas[`q${m[1]}`] ??= i;
  }
  return todas;
}

let r = await localizar(await imprimir({}));
let pdf = await imprimir(r.pg);
const r2 = await localizar(pdf);
if (JSON.stringify(r.pg) !== JSON.stringify(r2.pg)) pdf = await imprimir(r2.pg);
pdf = await arrumarMarcadores(pdf);
fs.writeFileSync(saida, pdf);
fs.writeFileSync("src/assets/pdf-info.json", JSON.stringify({ paginas: r2.n, kb: Math.round(pdf.length / 1024) }));
fs.mkdirSync("docs", { recursive: true });
fs.writeFileSync("docs/paginas.json", JSON.stringify(await paginasDasQuestoes(pdf, r2.pg), null, 1)); // página de cada seção e questão, para o registro de revisão
console.log(r2.n, "páginas,", Math.round(pdf.length / 1024), "KB,", Object.keys(r2.pg).length, "destinos");
await b.close();
