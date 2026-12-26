/*
 * Usa o site como o estudante usa: abre seção por seção, responde, recarrega, busca, faz simulado, imprime e baixa o PDF.
 * Uso: npm run build && npm i --no-save playwright && npx playwright install chromium
 *      node scripts/testar-leitor.mjs            (FERRAMENTAS=/pasta usa um Playwright instalado fora do projeto)
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const req = createRequire(process.env.FERRAMENTAS ? path.join(process.env.FERRAMENTAS, "x.js") : import.meta.url);
const { chromium } = req("playwright");
const base = pathToFileURL(path.resolve(process.argv[2] ?? "dist/index.html")).href;
const falhas = [];
const feito = [];
const cobrar = (ok, o) => ok || falhas.push(o);
const b = await chromium.launch();

async function abrir(hash = "", { w = 1366, h = 800, cpu = 1, ...o } = {}) {
  const c = await b.newContext({ viewport: { width: w, height: h }, acceptDownloads: true, ...o });
  const p = await c.newPage();
  p.on("console", (m) => m.type() === "error" && falhas.push(`${hash || "início"} em ${w}px, console: ${m.text().slice(0, 200)}`));
  p.on("pageerror", (e) => falhas.push(`${hash || "início"} em ${w}px, erro: ${e.message}`));
  if (cpu > 1) await (await c.newCDPSession(p)).send("Emulation.setCPUThrottlingRate", { rate: cpu });
  await p.goto(base + hash);
  await p.waitForSelector("header");
  await p.evaluate(() => document.fonts.ready);
  return p;
}
const quadro = (p) => p.evaluate(() => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 20))));
const ir = async (p, hash) => {
  await p.evaluate((x) => {
    const a = document.createElement("a");
    a.href = x;
    document.body.append(a);
    a.click();
    a.remove();
  }, hash);
  await quadro(p);
};

/* o roteiro sai da própria página: a ordem do índice com todas as partes abertas */
let p = await abrir("#como-usar");
const partes = await p.$$eval("nav[aria-label='Índice do caderno'] > div > ol > li > div > a", (l) => l.map((a) => a.getAttribute("href")));
const roteiro = await p.evaluate(async (partes) => {
  const espera = () => new Promise((r) => setTimeout(r, 30));
  for (const x of document.querySelectorAll("nav[aria-label='Índice do caderno'] button[aria-expanded=false]")) {
    x.click();
    await espera();
  }
  return [...document.querySelectorAll("nav[aria-label='Índice do caderno'] a")].map((a) => a.getAttribute("href")).filter((x, i, l) => l.indexOf(x) === i || partes.includes(x));
}, partes);
cobrar(partes.length === 8 && roteiro.length === 90, `o índice tem ${partes.length} partes e ${roteiro.length} endereços; eram 8 e 90`);
await p.context().close();

/* 1. Toda seção, em quatro larguras e com letra grande: folga lateral, id repetido, link que não leva a lugar nenhum, alvo pequeno */
let maior = [0, ""];
for (const [w, h, letra] of [[320, 640, 1], [390, 844, 1], [390, 844, 4], [820, 1180, 1], [1366, 800, 1], [1366, 800, 4]]) {
  p = await abrir("", { w, h });
  if (letra !== 1) {
    await p.evaluate((l) => localStorage.setItem("sequencias-logicas:v1", JSON.stringify({ letra: l })), letra);
    await p.reload();
    await p.waitForSelector("header");
  }
  for (const x of ["#topo", ...roteiro, "#simulado", "#desempenho"]) {
    await ir(p, x);
    const r = await p.evaluate(() => {
      const de = document.documentElement;
      const ids = [...document.querySelectorAll("[id]")].map((e) => e.id);
      const passa = [...document.querySelectorAll("body *")].filter((e) => {
        if (e.closest(".rolagem, .hero, svg")) return false;
        const q = e.getBoundingClientRect();
        return q.width > 0 && q.right > de.clientWidth + 1;
      });
      const pequenos = [...document.querySelectorAll("button, summary, input:not(.sr-only)")].filter((e) => e.getBoundingClientRect().width > 0 && e.getBoundingClientRect().height < 43);
      return {
        n: document.querySelectorAll("*").length,
        y: window.scrollY,
        sobra: de.scrollWidth - de.clientWidth,
        quem: passa.slice(0, 3).map((e) => `${e.tagName.toLowerCase()}.${String(e.getAttribute("class")).slice(0, 40)}`),
        repetidos: ids.filter((k, i) => ids.indexOf(k) !== i),
        links: [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute("href")),
        pequenos: pequenos.map((e) => (e.textContent || e.getAttribute("aria-label") || e.tagName).slice(0, 30)),
        titulo: document.title,
      };
    });
    const onde = `${x} em ${w}px${letra === 1 ? "" : ", letra grande"}`;
    if (r.n > maior[0]) maior = [r.n, x];
    cobrar(r.y === 0, `${onde}: abriu com a página rolada em ${r.y}px`);
    cobrar(r.sobra <= 0, `${onde}: passa ${r.sobra}px para o lado (${r.quem})`);
    cobrar(!r.repetidos.length, `${onde}: id repetido ${r.repetidos}`);
    cobrar(!r.pequenos.length, `${onde}: alvo de toque baixo ${r.pequenos.slice(0, 3)}`);
    for (const l of r.links) cobrar(["#topo", "#conteudo", "#simulado", "#desempenho", ...roteiro].includes(l) || /^#[qt]\d+$/.test(l), `${onde}: link para ${l}`);
  }
  await p.context().close();
}
feito.push(`${roteiro.length} páginas do caderno em 6 combinações de largura e letra; a maior tem ${maior[0]} elementos (${maior[1]})`);
cobrar(maior[0] < 6000, `${maior[1]} tem ${maior[0]} elementos: grande demais para celular`);

/* 2. “Seguir” passa por tudo na ordem e marca como lida */
p = await abrir("#base");
for (let i = 0; i < roteiro.length - 1; i++) {
  const agora = await p.evaluate(() => location.hash);
  if (agora !== roteiro[i]) {
    falhas.push(`“Seguir” parou em ${agora}, e devia estar em ${roteiro[i]}`);
    break;
  }
  await p.evaluate(() => (document.querySelector('nav[aria-label="Anterior e próxima"] a:last-child') ?? document.querySelector("main .coluna > a")).click());
  await quadro(p);
}
cobrar((await p.evaluate(() => location.hash)) === roteiro.at(-1), "“Seguir” não chegou à última seção");
await p.waitForTimeout(350);
const lidas = await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem("sequencias-logicas:v1")).lidas).length);
cobrar(lidas === 72, `“Concluir e seguir” marcou ${lidas} seções como lidas; eram 72`);
await p.keyboard.press("ArrowLeft");
await quadro(p);
cobrar((await p.evaluate(() => location.hash)) === roteiro.at(-2), "a seta do teclado não voltou uma seção");
await p.context().close();
feito.push("ordem de leitura inteira pelo botão Seguir e pelas setas");

/* 3. Referência no texto, “Voltar para” e o botão Voltar do navegador devolvem a mesma altura */
p = await abrir("#pa-termo", { w: 390, h: 844 });
const link = p.locator(".fecho a").first();
await link.scrollIntoViewIfNeeded();
await quadro(p);
const altura = await p.evaluate(() => window.scrollY);
await link.click();
await quadro(p);
cobrar(altura > 300 && (await p.evaluate(() => window.scrollY)) === 0, "a referência não abriu a outra seção no topo");
await p.locator(".voltar").click();
await p.waitForTimeout(150);
let volta = await p.evaluate(() => [location.hash, window.scrollY]);
cobrar(volta[0] === "#pa-termo" && Math.abs(volta[1] - altura) < 3, `“Voltar para” devolveu ${volta}, e era #pa-termo em ${altura}`);
await p.goForward();
await p.waitForTimeout(150);
await p.goBack();
await p.waitForTimeout(150);
volta = await p.evaluate(() => [location.hash, window.scrollY]);
cobrar(volta[0] === "#pa-termo" && Math.abs(volta[1] - altura) < 3, `Voltar do navegador devolveu ${volta}, e era #pa-termo em ${altura}`);
await p.reload();
await p.waitForTimeout(300);
cobrar(Math.abs((await p.evaluate(() => window.scrollY)) - altura) < 3, "recarregar perdeu a altura da página");
await p.context().close();
p = await abrir("#q12");
const topoQ = await p.evaluate(() => document.getElementById("q12").getBoundingClientRect().top);
cobrar(topoQ > 40 && topoQ < 140, `#q12 abriu com a questão a ${topoQ}px do topo`);
await p.context().close();
feito.push("referências, Voltar e endereço de questão");

/* 4. Resposta fica guardada, a errada continua riscada, a certa abre a resolução, e o foco não se perde */
p = await abrir("#q1");
const alt = (i) => p.locator("#q1 button.alt").nth(i);
await alt(0).click();
cobrar((await p.locator("#q1 .pista").count()) === 1, "errar não mostrou a pista");
await alt(1).click();
await p.waitForTimeout(400);
await p.reload();
await p.waitForSelector("#q1");
cobrar((await p.locator("#q1 .alt.errada").count()) === 2, "as erradas não continuaram riscadas depois de recarregar");
await alt(3).click();
cobrar((await p.locator("#q1 .resolucao").count()) === 1, "a certa não abriu a resolução");
await p.locator("#q1 .acoes button", { hasText: "Refazer" }).click();
cobrar((await p.locator("#q1 .resolucao, #q1 .alt.errada, #q1 .alt.certa").count()) === 0, "Refazer não limpou a questão");
await ir(p, "#desempenho");
cobrar(await p.locator('main a[href="#q1"]').count(), "a questão errada não entrou em Para rever");
await ir(p, "#q1");
await alt(3).click();
await ir(p, "#desempenho");
cobrar(!(await p.locator('main a[href="#q1"]').count()), "acertar ao refazer não tirou a questão de Para rever");
await ir(p, "#q2");
await p.locator("#q2 .acoes button", { hasText: "Ver a resolução" }).focus();
await p.keyboard.press("Enter");
cobrar(await p.evaluate(() => document.activeElement?.className === "aberto"), "o foco não foi para a resolução aberta");
await p.context().close();
feito.push("respostas guardadas, refazer e lista de revisão");

/* 5. Busca: sem acento, por número e pela palavra que só está na resolução */
p = await abrir("");
for (const [q, espera] of [["heptagono", "#q21"], ["2.9", "#pa-passa"], ["treino 40", "#t40"], ["termo do meio", "#pa-meio"], ["questão 12", "#q12"]]) {
  await p.keyboard.press("Control+k");
  await p.keyboard.type(q);
  await p.waitForTimeout(250);
  const n = await p.locator("#achados li").count();
  if (q === "heptagono") cobrar((await p.locator("#achados").textContent()).includes("Questão 21"), "a busca por heptágono não achou a questão 21");
  else {
    await p.keyboard.press("Enter");
    await p.waitForTimeout(80);
    cobrar((await p.evaluate(() => location.hash)) === espera, `buscar “${q}” (${n} resultados) levou a ${await p.evaluate(() => location.hash)}, e não a ${espera}`);
    cobrar(!(await p.locator("dialog[open]").count()), "a janela da busca continuou aberta");
  }
  if (q === "heptagono") await p.keyboard.press("Escape");
}
await p.keyboard.press("Control+k");
await p.keyboard.type("dizima");
await p.waitForTimeout(250);
await p.keyboard.press("Enter");
await p.waitForTimeout(100);
cobrar(await p.evaluate(() => CSS.highlights.get("busca")?.size > 0), "a palavra procurada não ficou marcada no texto");
await p.context().close();
feito.push("busca");

/* 6. Simulado: não corrige antes da hora, sobrevive a recarregar e soma certo */
p = await abrir("#simulado", { w: 390, h: 844 });
await p.getByText("5", { exact: true }).first().click();
await p.getByRole("button", { name: "Começar" }).click();
for (let i = 0; i < 4; i++) {
  await p.locator(".em-prova button.alt").nth(i).click();
  cobrar(!(await p.locator(".em-prova :is(.certa, .errada, .veredito, .pista)").count()), "o simulado corrigiu antes do fim");
  await p.getByRole("button", { name: "Próxima" }).click();
}
await p.waitForTimeout(400);
await p.reload();
await p.waitForSelector(".em-prova");
cobrar((await p.locator("h1").textContent()).includes("5 de 5"), "recarregar perdeu o lugar no simulado");
await p.getByRole("button", { name: "Encerrar e corrigir" }).click();
await p.getByRole("button", { name: "Encerrar assim mesmo" }).click();
const placar = await p.evaluate(() => ({ h: document.querySelector("h1").textContent, certas: [...document.querySelectorAll(".resultado summary > span:last-child")].map((s) => s.textContent) }));
cobrar(placar.certas.length === 5 && placar.certas.filter((x) => x === "Em branco").length === 1 && placar.h.startsWith(`${placar.certas.filter((x) => x === "Certa").length} de 5`), `placar do simulado: ${JSON.stringify(placar)}`);
await p.locator(".resultado summary").first().click();
await p.waitForTimeout(80);
cobrar(await p.locator(".resultado[open] .questao").count(), "o resultado não abre a questão");
await p.context().close();
p = await abrir("#simulado");
await p.evaluate(() => localStorage.setItem("sequencias-logicas:v1", JSON.stringify({ aberto: { ids: ["t1", "t2"], marcas: [0, null], duvida: [], i: 0, gasto: 58.5, limite: 60 } })));
await p.reload();
await p.waitForTimeout(3500);
cobrar(/ de 2 /.test(await p.locator("h1").textContent()), "o tempo acabou e o simulado não encerrou");
await p.context().close();
feito.push("simulado, com e sem limite de tempo");

/* 7. PDF, impressão da seção, tema e memória quebrada */
p = await abrir("");
const [arquivo] = await Promise.all([p.waitForEvent("download"), p.getByRole("button", { name: "Baixar PDF" }).click()]);
const pdf = fs.readFileSync(await arquivo.path());
cobrar(pdf.equals(fs.readFileSync("src/assets/sequencias-logicas-tjsp.pdf")), "o PDF baixado não é igual ao arquivo do projeto");
await p.context().close();
p = await abrir("#tj-pg");
cobrar(!(await p.locator(".resolucao").count()), "a resolução já estava montada na tela");
await p.evaluate(() => window.dispatchEvent(new Event("beforeprint")));
cobrar((await p.locator(".resolucao").count()) === 4, "a impressão da seção saiu sem as resoluções");
await p.evaluate(() => window.dispatchEvent(new Event("afterprint")));
await quadro(p);
cobrar(!(await p.locator(".resolucao").count()), "depois de imprimir a tela não voltou ao normal");
await p.context().close();
p = await abrir("#pa-razao", { colorScheme: "dark" });
cobrar((await p.evaluate(() => getComputedStyle(document.body).backgroundColor)) === "rgb(22, 25, 36)", "o tema automático não seguiu o sistema escuro");
for (const lixo of ["{", "null", "[1,2]", '{"q":{"25-zero":7},"lidas":"x","aberto":{"ids":["nada"]},"letra":99}']) {
  await p.evaluate((x) => localStorage.setItem("sequencias-logicas:v1", x), lixo);
  await p.goto(`${base}#simulado`);
  await p.reload();
  await p.waitForTimeout(150);
  cobrar((await p.locator("h1").textContent())?.includes("Simulado"), `memória com ${lixo} quebrou a página`);
}
await p.context().close();
feito.push("PDF, impressão, tema escuro e memória danificada");

/* 8. Tempo de troca de seção com o processador seis vezes mais lento */
p = await abrir("", { w: 390, h: 844, cpu: 6 });
const tempos = [];
for (const x of ["#pa-termo", "#tj-pa", "#tr-outras", "#tr-gabarito", "#crescem", "#pa-soma"]) {
  tempos.push([
    x,
    await p.evaluate(async (x) => {
      const a = document.createElement("a");
      a.href = x;
      document.body.append(a);
      const t = performance.now();
      a.click();
      a.remove();
      await new Promise((r) => requestAnimationFrame(() => setTimeout(r)));
      return Math.round(performance.now() - t);
    }, x),
  ]);
}
await ir(p, "#q1");
const clique = await p.evaluate(async () => {
  const t = performance.now();
  document.querySelector("#q1 button.alt").click();
  await new Promise((r) => requestAnimationFrame(() => setTimeout(r)));
  return Math.round(performance.now() - t);
});
feito.push(`celular lento, em ms: ${tempos.map(([x, t]) => `${x} ${t}`).join(", ")}; marcar alternativa ${clique}`);
await b.close();

console.log(feito.map((x) => `ok  ${x}`).join("\n"));
if (falhas.length) {
  console.log(`\n${falhas.length} falha(s):\n- ${[...new Set(falhas)].slice(0, 40).join("\n- ")}`);
  process.exit(1);
}
console.log("nenhuma falha");
