/*
 * Gera src/assets/sequencias-logicas-tjsp.pdf a partir da própria página.
 * Uso: npm run build && npm i --no-save playwright pdfjs-dist && npx playwright install chromium
 *      node scripts/gerar-pdf.mjs && npm run build
 * A primeira passada descobre a página de cada seção; a segunda escreve esses números no índice.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const req = createRequire(process.env.FERRAMENTAS ? path.join(process.env.FERRAMENTAS, "x.js") : import.meta.url);
const { chromium } = req("playwright");
const pdfjs = await import(pathToFileURL(req.resolve("pdfjs-dist/legacy/build/pdf.mjs")).href);

const saida = "src/assets/sequencias-logicas-tjsp.pdf";
const b = await chromium.launch();

async function imprimir(paginas) {
  const p = await b.newPage();
  await p.addInitScript((x) => (window.__paginas = x), paginas);
  await p.goto(pathToFileURL(path.resolve("dist/index.html")).href);
  await p.evaluate(() => document.fonts.ready);
  const pdf = await p.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
  await p.close();
  return pdf;
}

/** Se algum elemento passa da largura da folha, o Chrome encolhe o PDF inteiro sem avisar. */
async function conferirLargura() {
  const util = Math.floor(((210 - 18 - 20) / 25.4) * 96); // A4 menos as margens do @page
  const p = await b.newPage({ viewport: { width: util, height: 900 } });
  await p.goto(pathToFileURL(path.resolve("dist/index.html")).href);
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

let r = await localizar(await imprimir({}));
let pdf = await imprimir(r.pg);
const r2 = await localizar(pdf);
if (JSON.stringify(r.pg) !== JSON.stringify(r2.pg)) pdf = await imprimir(r2.pg);
fs.writeFileSync(saida, pdf);
fs.writeFileSync("src/assets/pdf-info.json", JSON.stringify({ paginas: r2.n, kb: Math.round(pdf.length / 1024) }));
console.log(r2.n, "páginas,", Math.round(pdf.length / 1024), "KB,", Object.keys(r2.pg).length, "destinos");
await b.close();
