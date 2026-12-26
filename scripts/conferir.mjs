/*
 * Confere o conteúdo do caderno sem abrir o navegador.
 * Uso: node scripts/conferir.mjs
 *
 * 1. Refaz toda igualdade numérica e toda divisão com resto escritas no texto.
 * 2. Resolve cada questão simulando a regra termo a termo, sem usar as fórmulas do caderno,
 *    e compara com a alternativa marcada como certa.
 * 3. Cobra os registros: seção de estudo sem “Antes de seguir” ou sem “Sua vez”, âncora quebrada,
 *    alternativa repetida, letra da resolução diferente da letra do gabarito, conta de três
 *    passos ou mais sem nenhum resultado explicado.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { build } from "esbuild";

const falhas = [];
const falha = (onde, o) => falhas.push(`${onde}: ${o}`);

/* ------------------------------------------------------------------ */
/* Carrega os dados e o documento inteiro                              */
/* ------------------------------------------------------------------ */

const alvo = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "conferir-")), "caderno.cjs");
await build({
  stdin: {
    contents: `
      export { partes } from "./src/doc/indice";
      export { vez } from "./src/doc/vez";
      export { fecho } from "./src/doc/fecho";
      export { numeroDa } from "./src/doc/questoes";
      export { caminhos } from "./src/doc/escolher";
      export { misto } from "./src/doc/misto";
      export { pa, pg, outras } from "./src/doc/treino";
      export { Documento } from "./src/doc/Documento";
      export { ModoDoCaderno } from "./src/doc/modo";
      export { createElement } from "react";
      export { renderToStaticMarkup } from "react-dom/server";`,
    resolveDir: process.cwd(),
    loader: "tsx",
  },
  bundle: true,
  platform: "node",
  format: "cjs",
  jsx: "automatic",
  outfile: alvo,
  logLevel: "error",
});
const c = createRequire(import.meta.url)(alvo);
const html = c.renderToStaticMarkup(c.createElement(c.ModoDoCaderno.Provider, { value: "tudo" }, c.createElement(c.Documento)));

/* ------------------------------------------------------------------ */
/* 1. Contas escritas no texto                                         */
/* ------------------------------------------------------------------ */

/** Calcula uma expressão com + - * / ^ e parênteses. Devolve null quando há letra ou reticências. */
function calcular(txt) {
  const s = txt.replace(/\s+/g, "");
  if (!s || !/\d/.test(s) || !/^[\d+\-*/^().]+$/.test(s)) return null;
  let i = 0;
  const atomo = () => {
    if (s[i] === "(") {
      i++;
      const v = soma();
      if (s[i++] !== ")") throw 0;
      return v;
    }
    const m = /^\d+(\.\d+)?/.exec(s.slice(i));
    if (!m) throw 0;
    i += m[0].length;
    return +m[0];
  };
  const pot = () => {
    const b = atomo();
    if (s[i] !== "^") return b;
    i++;
    return b ** sinal();
  };
  const sinal = () => (s[i] === "-" ? (i++, -sinal()) : pot());
  const prod = () => {
    let v = sinal();
    while (s[i] === "*" || s[i] === "/") v = s[i++] === "*" ? v * sinal() : v / sinal();
    return v;
  };
  const soma = () => {
    let v = prod();
    while (s[i] === "+" || s[i] === "-") v = s[i++] === "+" ? v + prod() : v - prod();
    return v;
  };
  try {
    const v = soma();
    return i === s.length ? v : null;
  } catch {
    return null;
  }
}

/** Da escrita do caderno para a escrita que calcular() entende. */
function limpar(e) {
  let a;
  do {
    a = e;
    e = e.replace(/@[prm]\{((?:[^{}]|\{[^{}]*\})*)\}/g, "$1").replace(/@f\{((?:[^{}]|\{[^{}]*\})*)\}\{((?:[^{}]|\{[^{}]*\})*)\}/g, "(($1)/($2))");
  } while (a !== e);
  return e
    .replace(/\^\{([^{}]*)\}/g, "^($1)")
    .replace(/−/g, "-")
    .replace(/÷/g, "/")
    .replace(/[ºª]/g, "")
    .replace(/(\d)[ .\u00a0](?=\d{3}(?!\d))/g, "$1")
    .replace(/(\d),(\d)/g, "$1.$2");
}

let igualdades = 0;
let restos = 0;
const perto = (a, b) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(a), Math.abs(b));

function conferirResto(onde, conta, q, r) {
  const m = /^(.*)\/([^/]+)$/.exec(conta);
  const a = m && calcular(m[1]);
  const b = m && calcular(m[2]);
  if (a == null || b == null) return;
  restos++;
  if (a % b !== r || (q != null && Math.floor(a / b) !== q)) falha(onde, `divisão ${conta} deveria dar ${Math.floor(a / b)}, resto ${a % b}, e o texto diz ${q ?? "?"}, resto ${r}`);
}

/** Uma conta e o texto que vem logo depois dela, onde o resto costuma estar escrito. */
function conferirConta(onde, bruta, depois = "") {
  const e = limpar(bruta);
  if (/[<>]|!=|->|…/.test(e)) return;
  const dentro = /^(.+\/[^=]+)=\s*(\d+),?\s*(?:e )?(?:resto|sobram|sobra)\s*(\d+)/.exec(e);
  if (dentro) return conferirResto(onde, dentro[1].trim(), +dentro[2], +dentro[3]);
  const fora = /^,?\s*(?:com |e |e o )?resto (\d+)/.exec(depois) ?? /^ deixa(?:m)? resto (\d+)/.exec(depois) ?? /^ e sobram? (\d+)/.exec(depois);
  const lados = e.split("=").map((p) => {
    const v = calcular(p);
    if (v != null) return v;
    const m = /^([\d+\-*/^(). ]*[\d)])\s+[A-Za-zÀ-ÿ][^+*/^]*$/.exec(p.trim()); // “27 pulos”
    return m ? calcular(m[1]) : null;
  });
  if (fora && e.includes("/")) {
    const [conta, q] = e.split("=");
    return conferirResto(onde, conta.trim(), q == null ? null : calcular(q), +fora[1]);
  }
  for (let i = 1; i < lados.length; i++) {
    if (lados[i - 1] == null || lados[i] == null) continue;
    igualdades++;
    if (!perto(lados[i - 1], lados[i])) falha(onde, `conta errada: ${bruta}`);
  }
}

const pasta = "src/doc";
const arquivos = fs.readdirSync(pasta, { recursive: true }).map(String).filter((f) => /\.tsx?$/.test(f) && !/^(svg|texto|figuras|mexer|emblemas|indice|questoes\.ts|caiu)/.test(path.basename(f)));
for (const f of [...arquivos, "questoesNovas.tsx"].filter((x, i, l) => l.indexOf(x) === i)) {
  const txt = fs.readFileSync(path.join(pasta, f), "utf8");
  const linha = (i) => `${f}:${txt.slice(0, i).split("\n").length}`;
  for (const m of txt.matchAll(/#([^#\n`]+)#/g)) conferirConta(linha(m.index), m[1], txt.slice(m.index + m[0].length, m.index + m[0].length + 24));
  for (const m of txt.matchAll(/<Conta[^>]*?l=\{\[([\s\S]*?)\]\}/g)) {
    const l = [...m[1].matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((t) => t[1]);
    l.forEach((t) => conferirConta(linha(m.index), t.split(" // ")[0]));
    if (l.length > 2 && !l.some((t) => t.includes(" // "))) falha(linha(m.index), "conta longa sem explicar nenhum passo");
  }
}

/* ------------------------------------------------------------------ */
/* 2. Questões refeitas por simulação                                  */
/* ------------------------------------------------------------------ */

const ate = (n, f) => Array.from({ length: n }, (_, i) => f(i + 1, i));
/** Termo a termo, com os pulos que se repetem. Um pulo só é uma PA. */
const pulos = (a, p, n) => {
  const s = [a];
  while (s.length < n) s.push(s.at(-1) + p[(s.length - 1) % p.length]);
  return s;
};
const vezes = (a, q, n) => {
  const s = [a];
  while (s.length < n) s.push(s.at(-1) * q);
  return s;
};
const passo = (a, f, n) => {
  const s = [a];
  while (s.length < n) s.push(f(s.at(-1), s.length + 1));
  return s;
};
const mistura = (...filas) => ate(Math.min(...filas.map((f) => f.length)), (_, i) => filas.map((f) => f[i])).flat();
const ciclo = (b, n) => ate(n, (_, i) => b[i % b.length]);
const total = (l) => l.reduce((a, b) => a + b, 0);
const digitos = (l) => l.map(String).join("");
const pos = (l, f) => l.findIndex(f) + 1;
const SEM = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
const MES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const testePor = (d, senao) => (x) => (x % d === 0 ? x / d : senao(x));

/** Preenche dez espaços com inteiros positivos que somam 15 de três em três e devolve os valores possíveis do g. */
const somaFixa = (n, k, soma, dados, quero) => {
  const achados = new Set();
  const tenta = (l) => {
    if (l.length >= k && total(l.slice(-k)) !== soma) return;
    if (l.length === n) return void achados.add(l[quero - 1]);
    const d = dados[l.length + 1];
    if (d != null) return tenta([...l, d]);
    if (l.length >= k - 1) {
      const v = soma - total(l.slice(-(k - 1)));
      if (v > 0) tenta([...l, v]);
      return;
    }
    for (let v = 1; v < soma; v++) tenta([...l, v]);
  };
  tenta([]);
  if (achados.size !== 1) throw new Error("mais de uma resposta");
  return [...achados][0];
};

const oficiais = {
  "25-zero": () => pos(pulos(200, [7, 2, -11], 400), (x) => x === 0),
  "25-algarismos": () => digitos(pulos(1, [3], 200))[244],
  "24-fracoes": () => pos(pulos(16, [7], 40), (x) => x / 28 > 4),
  "23-pareadas": () => {
    const a = pulos(1, [1, 2, 3, 2], 49);
    const b = pulos(100, [-3, -2, -1, -2], 49);
    if (a.at(-1) !== 97 || b.at(-1) !== 4) throw new Error("fim das filas não bate com o enunciado");
    const d = a.map((x, i) => Math.abs(x - b[i]));
    return d.indexOf(Math.min(...d)) + 1;
  },
  "23-bloco-cinza": () => {
    let n = 0;
    for (let L = 1; ; L++) {
      const volta = ["direita", ...ate(L, (k) => `cima ${L + 1 - k}`), "esquerda", ...ate(L, (k) => `baixo ${k}`)];
      for (const v of volta) {
        n++;
        if (L === 9 && v === "baixo 3") return n;
      }
    }
  },
  "23-klmn": () => {
    const s = mistura(pulos(20, [20], 20), pulos(5, [5], 20), pulos(4, [4], 20));
    const i = s.indexOf(180, 24);
    const j = s.indexOf(260);
    return s[i + 1] + s[i + 2] + s[j + 1] + s[j + 2];
  },
  "21-duas-filas": () => {
    const a = passo(45, (x, k) => x + (k - 5), 20);
    const b = passo(41, (x, k) => x + (k - 5), 20);
    const s = mistura(a, b);
    if (s.slice(0, 17).join() !== "45,41,42,38,40,36,39,35,39,35,40,36,42,38,45,41,49") throw new Error("não reproduz o enunciado");
    return s[20] + s[25];
  },
  "23-cadeias": () => {
    const s = ciclo(["S", "D", "D"], 34);
    return s.filter((x) => x === "D").length - s.filter((x) => x === "S").length;
  },
  "15-sinais": () => {
    const s = mistura(pulos(-3, [-2], 6), pulos(1, [2], 6));
    return `${s[6]} e ${s[7]}`;
  },
  "14-malha": () => (2 * 18 + 1) * 3 - 18,
  "14-dezenas": () => {
    const s = ate(90, (_, i) => 10 + i).filter((x) => x % 10 <= Math.floor(x / 10));
    return total([...String(s[37])].map(Number));
  },
  "17-dobram": () => passo(2, (x, k) => x + 2 ** (k - 2), 9)[8],
  "18-saltos": () => {
    const abre = passo(1, (x, k) => x + 5 * 3 ** (k - 2), 8);
    return abre.flatMap((x) => [x, x + 1, x + 2])[13];
  },
  "14-por-dez": () => {
    const s = ate(8, (k) => [10, 11, 12, 13].map((x) => x * 10 ** (k - 1))).flat();
    return Math.min(...s.filter((x) => String(x).length === 7)) - Math.max(...s.filter((x) => String(x).length === 6));
  },
  "12-lado-area": () => {
    const l = vezes(16, 0.5, 4);
    return l[2] ** 2 / l[1] ** 2 === 1 / 4 ? "1/4" : "?";
  },
  "23-impares": () => {
    const s = ate(30, (k) => [(2 * k - 1) ** 2, (2 * k - 1) ** 2 + 2 * k]).flat();
    return Math.min(...s.filter((x) => x > 1000)) - Math.max(...s.filter((x) => x < 1000));
  },
  "24-quadrados": () => {
    const s = ate(21, (_, i) => [(20 - i) ** 2, (20 - i) ** 2 + 20 - i]).flat();
    return s[18] - s[23];
  },
  "24-teste": () => {
    const s = passo(400002, testePor(6, (x) => x - 1), 21);
    if (s.slice(0, 11).join() !== "400002,66667,66666,11111,11110,11109,11108,11107,11106,1851,1850") throw new Error("não reproduz o enunciado");
    return s[18] - s[20];
  },
  "24-abcde": () => {
    const s = ate(10, (_, i) => {
      const b = ate(5, (_, k) => "ABCDE"[(i + k) % 5]);
      return [...b, ...[...b].reverse().slice(0, 4)];
    }).flat();
    return s.slice(59, 63).join(" ");
  },
  "24-jkln": () => ciclo([..."JKLNJKMNJLMNKLM"], 158).slice(98).filter((x) => x === "M").length,
  "21-heptagono": () => {
    const usados = [10, 18, 42].flatMap((n) => [(n - 1) % 7, (7 - ((n - 1) % 7)) % 7]);
    const livres = ate(7, (_, i) => i).filter((v) => !usados.includes(v));
    return livres.join() === "0" ? "o do topo" : "?";
  },
  "21-vogais": () => {
    const v = (n) => "AEIOU"[(n - 1) % 5];
    return [35, 41, 59, 67, 69].map(v).join("");
  },
  "18-paus": () => {
    const casa = [0, 2, 8, 6, 1, 5, 7, 3];
    const j = [109, 131, 152].map((n) => casa[(n - 1) % 8]).sort().join();
    return "ABCDE"[[[1, 6, 8], [0, 3, 5], [1, 3, 8], [0, 3, 8], [1, 6, 7]].findIndex((a) => a.join() === j)];
  },
  "17-simbolos": () => ciclo("pau our cop esp cir our pau cop esp cir pau our esp cop cir cir our cop esp pau".split(" "), 189)[188],
  "15-transparencias": () => {
    const j = [113, 206].map((n) => ((n - 1) % 5) + 1).sort().join();
    return "ABCDE"[[[2, 5], [3, 5], [1, 4], [2, 4], [1, 3]].findIndex((a) => a.join() === j)];
  },
  "15-soma-fixa": () => somaFixa(10, 3, 15, { 1: 6, 9: 5 }, 7),
  "14-cruz": () => {
    const p = ((1 - 1 + 9) % 12) + 1;
    const b = ((2 - 1 + 18) % 12) + 1;
    return "ABCDE"[[[9, 6], [11, 4], [10, 8], [8, 2], [7, 10]].findIndex(([x, y]) => x === p && y === b)];
  },
  "of23-onze-mil": () => pulos(1, [3, 3, 1, 3, 3, 5], 11111)[11110],
  "est15-saltos": () => {
    const s = pulos(12, [1, 2, 7, 10], 353);
    return s[352] - s[342];
  },
  "of24-nonagesimo": () => passo(2, (x, k) => x + 10 + 8 * (k - 2), 99)[98],
  "ilha20-marcas": () => pos(ate(12, (k) => [...Array(k).fill(1), 3 * k]).flat(), (x) => x === 27),
  "pinda23-tras": () => {
    for (let a = -50; a < 50; a++) for (let b = -50; b < 50; b++) {
      const s = mistura(passo(a, (x) => 4 * x - 3, 7), pulos(b, [8], 7));
      if (s.slice(5, 13).join() === "31,129,39,513,47,2049,55,8193") return a + b;
    }
  },
  "campinas23-pa-pg": () => {
    const s = mistura(pulos(10, [10], 20), pulos(15, [10], 20), vezes(2, 2, 20));
    const i = s.findIndex((x, k) => k + 1 < s.length && Math.abs(x - s[k + 1]) === 1);
    return s[i] + s[i + 1];
  },
  "mp16-fatores": () => {
    const s = passo(4, (x, k) => x * (1 + 0.5 * (k - 2)), 10);
    return s[6] + s[9];
  },
  "tjm23-letras": () => mistura(ciclo([..."ABC"], 100), ciclo([4, 3, 2, 1], 100)).slice(157, 161).join(" "),
  "unesp25-linhas": () => {
    const s = ate(14, (k) => {
      const a = 7 + total(ate(k - 1, (j) => j));
      return [a, a + k, a + 2 * k];
    }).flat();
    if (s.slice(0, 18).join() !== "7,8,9,8,10,12,10,13,16,13,17,21,17,22,27,22,28,34") throw new Error("não reproduz o enunciado");
    return s[23] + s[27] - s[34];
  },
};

const treino = [
  /* PA */
  () => pulos(7, [6], 30)[29],
  () => pulos(12, [5], 15)[14],
  () => total(pulos(12, [5], 15)),
  () => 19 - 3 * ((49 - 19) / 6),
  () => ate(300, (k) => k).filter((x) => x % 6 === 0 && x > 50 && x < 200).length,
  () => pos(pulos(95, [-4], 40), (x) => x < 0),
  () => ate(50, (x) => [x - 3, 2 * x, 5 * x - 9]).filter(([a, b, d]) => b - a === d - b).map(([a, b]) => b - a)[0],
  () => total(pulos(14, [2], 20)),
  () => {
    const m = pulos(6 * 60 + 10, [25], 14)[13];
    return `${Math.floor(m / 60)}h${String(m % 60).padStart(2, "0")}`;
  },
  () => `${pulos(0, [15], 60).filter((x) => x <= 240).length} e ${pulos(0, [15], 60).filter((x) => x < 240).length} postes`,
  () => pulos(3, [5], 60).filter((x) => pulos(4, [6], 60).includes(x))[1],
  () => [10, 82, 100, 157, 94].filter((x) => pulos(17, [7], 20).includes(x)).join(),
  () => pulos(30, [8], 6)[5],
  () => `${pulos(4, [2], 15)[14]} cadeiras`,
  /* PG */
  () => vezes(5, 2, 9)[8],
  () => `${vezes(4, 3, 5)[4]} pessoas`,
  () => ate(20, (q) => q).filter((q) => 12 * q * q === 48).map((q) => 12 * q ** 4)[0],
  () => (Math.round(vezes(500, 1.1, 4)[3] * 100) / 100).toFixed(2).replace(".", ","),
  () => String(Math.sqrt(100) / 4).replace(".", ","),
  () => total(vezes(2, 2, 8)),
  () => pos(vezes(3, 3, 12), (x) => x === 2187),
  () => 2 * Math.sqrt(4 * 36) - 4,
  () => ate(8, (k) => [5, 6, 7].map((x) => x * 10 ** (k - 1))).flat()[13],
  () => passo(2, (x) => 2 * x + 1, 11)[10],
  () => (200 * 1.1 * 0.9).toFixed(2).replace(".", ","),
  /* outras */
  () => passo(6, (x, k) => x + 2 * (k - 1), 12)[11],
  () => {
    const s = mistura(pulos(100, [-4], 20), pulos(3, [3], 20));
    return s[24] + s[25];
  },
  () => ate(200, (x) => x).filter((x) => passo(x, (y) => 3 * y - 4, 4)[3] === 56)[0],
  () => pos(pulos(6, [3], 40), (x) => x > 30),
  () => {
    const s = mistura(ate(20, (k) => k * k), pulos(100, [-5], 20));
    return s[19] - s[18];
  },
  () => ciclo([..."ESCREVENTE"], 2026)[2025],
  () => ciclo(["est", "cirv", "quav", "triv", "losv"], 88).filter((x) => x === "quav").length,
  () => `${pos(pulos(6, [5], 40), (x) => x === 96)} hexágonos`,
  () => `${SEM[(1 + 200) % 7]}-feira`,
  () => ABC[passo(2, (x, k) => x + k, 6)[5] - 1],
  () => {
    const f = [100, 75, 48].map((n) => ((n - 1) % 6) + 1);
    return `a ${f[0]}, a ${f[1]} e a ${f[2]}`;
  },
  () => passo(3, (x, k) => x * (k - 1), 6)[5],
  () => passo(110, testePor(3, (x) => x - 1), 7)[6],
  () => ciclo([..."ABCDEDCB"], 100)[99],
  () => ate(20, (k) => Array(k).fill(k)).flat()[79],
  () => digitos(ate(200, (k) => k))[149],
  () => SEM[(((2 - 150) % 7) + 7) % 7],
  () => pulos(3, [2, 1, 4], 61)[60],
  () => `${((0 + 14) % 6) + 1} e ${((3 + 28) % 6) + 1}`,
  () => (3 + 3) * 4,
  () => ate(400, (k) => k).slice(total(ate(19, (k) => k)), total(ate(20, (k) => k))).at(-1),
  () => ate(144, (_, i) => i).filter((i) => i % 12 !== Math.floor(i / 12)).length,
  () => pos(ate(15, (k) => [...Array(k).fill(0), k]).flat(), (x) => x === 12),
  () => ["voto", "acordo", "sentença", "audiência", "recurso"].find((x) => x.length === 7),
  () => String(passo(7, (x) => (x * 7) % 10, 2026)[2025]),
  () => ciclo([3, 8, 1, 7], 50)[49],
  () => MES[(7 + 29) % 12],
];

const mistas = [
  () => {
    const s = mistura(pulos(7, [4], 30), pulos(90, [-6], 30));
    return s[39] - s[40];
  },
  () => `${total(pulos(8, [3], 12))} uniformes`,
  () => `${vezes(50, 3, 5)[4]} acessos por dia`,
  () => somaFixa(20, 4, 26, { 1: 7, 6: 3, 11: 10 }, 20),
  () => pulos(40, [15], 40).filter((x) => x < 250).length,
  () => ciclo(["cir", "tri", "tri", "qua", "cir"], 71).slice(22).filter((x) => x === "tri").length,
  () => passo(28, testePor(2, (x) => x + 5), 50)[49],
  () => passo(4, (x, k) => x + 3 * (k - 1), 15)[14],
  () => pos(ate(40, (k) => (k + 1) ** 2 - 1), (x) => x > 500),
  () => ate(225, (_, i) => [i % 15, Math.floor(i / 15)]).filter(([a, b]) => a === 0 || b === 0 || a === 14 || b === 14).length,
  () => `um ${SEM[(4 + 45) % 7]}`,
  () => `${pos(ate(12, (n) => total(vezes(2, 2, n))), (x) => x > 500)} dia`,
  () => {
    const s = mistura(ciclo([..."PQR"], 60), pulos(2, [2], 60));
    return `${s[74]} e ${s[75]}`;
  },
  () => total(ate(60, (a) => pulos(a, [6], 10)).find((s) => s[3] === 29)),
  () => {
    const d = pulos(5, [7], 30).map((x, i) => Math.abs(x - pulos(200, [-5], 30)[i]));
    return d.indexOf(Math.min(...d)) + 1;
  },
  () => {
    const g = ((29 * 45) % 360) / 45;
    return ["a direita", "cima e para a direita, na diagonal", "cima", "cima e para a esquerda, na diagonal", "a esquerda", "baixo e para a esquerda, na diagonal", "baixo", "baixo e para a direita, na diagonal"][g];
  },
  () => digitos(ate(200, (k) => 2 * k))[99],
  () => `${pos(ate(60, (d) => 850 - 50 * (d - 4)), (x) => x === 0)} dia`,
];

const escolhas = [
  () => pulos(1000, [20], 18)[17],
  () => Math.round(vezes(1000, 1.2, 4)[3]),
  () => mistura(pulos(5, [4], 20), pulos(80, [-6], 20))[32],
  () => passo(3, (x, k) => x + k - 1, 25)[24],
  () => ciclo(["verde", "amarela", "azul", "azul"], 99)[98],
  () => ciclo(["verde", "amarela", "azul", "azul"], 99).filter((x) => x === "azul").length,
  () => somaFixa(30, 3, 18, { 1: 4, 5: 11 }, 30),
  () => pos(pulos(900, [-40], 30), (x) => x < 300),
  () => total(pulos(3, [3], 20)),
  () => pulos(7, [3, 2, 5], 64)[63],
  () => ate(20, (k) => Array(k).fill(k)).flat().length,
  () => pulos(15 - 2 * 5, [5], 20)[19],
];

const nu = (s) => String(s).replace(/:([a-z]+):/g, "$1").replace(/[−–]/g, "-").replace(/R\$/g, "").replace(/(\d)[ .\u00a0](?=\d{3}(?!\d))/g, "$1").replace(/[ºª]/g, "").replace(/\.$/, "").replace(/\s+/g, " ").trim().toLowerCase();

function conferirLista(nome, itens, contas) {
  if (itens.length !== contas.length) falha(nome, `${itens.length} questões e ${contas.length} simulações`);
  itens.forEach((q, i) => {
    const onde = `${nome} ${i + 1}`;
    if (q.a.length !== 5) falha(onde, "não tem cinco alternativas");
    if (new Set(q.a.map(nu)).size !== q.a.length) falha(onde, "alternativa repetida");
    const v = nu(contas[i]());
    const certas = q.a.map(nu).map((a, k) => (a === v || a === `${v},00` ? k : -1)).filter((k) => k >= 0);
    if (certas.length !== 1 || certas[0] !== q.g) falha(onde, `a simulação deu “${v}”, e o gabarito marca “${q.a[q.g]}”`);
  });
}

const grupos = [...c.pa, ...c.pg, ...c.outras];
conferirLista("treino", grupos, treino);
conferirLista("misturadas", c.misto, mistas);
if (c.caminhos.length !== escolhas.length) falha("escolher", "quantidade de simulações diferente");
c.caminhos.forEach(([, r], i) => {
  const v = nu(escolhas[i]());
  if (!nu(r).replace(/[#*]/g, "").match(new RegExp(`(^|[^\\d])${v.replace(/[-+]/g, "\\$&")}([^\\d]|$)`))) falha(`escolher ${i + 1}`, `a simulação deu ${v}, e a resposta não traz esse valor`);
});

/* questões oficiais: alternativas e letra saem do documento pronto; o índice sai do código */
const fontes = ["src/doc/partes/P7.tsx", "src/doc/questoesNovas.tsx"].map((f) => fs.readFileSync(f, "utf8")).join("\n");
const semTags = (h) => h.replace(/<svg[^>]*aria-label="([^"]*)"[^>]*>[\s\S]*?<\/svg>/g, "$1").replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/\u00a0/g, " ");
const NAIPE = { pau: "paus", our: "ouros", cop: "copas", esp: "espadas", cir: "círculo" };
for (const [k, f] of Object.entries(oficiais)) {
  const n = c.numeroDa(k);
  const art = new RegExp(`<article class="questao" id="q${n}">([\\s\\S]*?)</article>`).exec(html)?.[1];
  if (!art) {
    falha(k, "não aparece na Parte 7");
    continue;
  }
  const g = +new RegExp(`q="${k}"\\s+g=\\{(\\d)\\}`).exec(fontes)?.[1];
  const letra = /(?:[Aa]lternativa) ([A-E])\./.exec(semTags(/<p class="resposta">([\s\S]*?)<\/p>/.exec(art)?.[1] ?? ""))?.[1];
  if ("ABCDE"[g] !== letra) falha(k, `a resolução diz ${letra}, e o código marca ${"ABCDE"[g]}`);
  const alts = [...art.matchAll(/<b>\(([A-E])\)<\/b> ([\s\S]*?)<\/button>/g)].map((m) => nu(semTags(m[2])));
  let v;
  try {
    v = nu(f());
  } catch (e) {
    falha(k, `simulação: ${e.message}`);
    continue;
  }
  const certa = alts.every((a) => !a) ? v.toUpperCase() : "ABCDE"[alts.indexOf(k === "17-simbolos" ? NAIPE[v] : v)];
  if (certa !== letra) falha(k, `a simulação deu “${v}”, e a resolução diz ${letra} (${alts.join(" | ")})`);
}
const registradas = [...html.matchAll(/<article class="questao" id="q(\d+)">/g)].length;
if (registradas !== Object.keys(oficiais).length) falha("questões", `${registradas} no documento e ${Object.keys(oficiais).length} simulações`);

/* ------------------------------------------------------------------ */
/* 3. Registros                                                        */
/* ------------------------------------------------------------------ */

const semFecho = new Set(["como-usar", "edital", "caiu", "escolher", "quase-iguais", "formulas"]);
const estudo = c.partes.slice(0, 6).flatMap((p) => p.s.map((s) => s.id)).filter((id) => !semFecho.has(id));
for (const id of estudo) {
  if (!c.fecho[id]) falha(id, "sem o quadro “Antes de seguir”");
  else if (c.fecho[id].length !== 4 || c.fecho[id].some((t) => t.length < 40)) falha(id, "quadro incompleto");
  if (!c.vez[id]) falha(id, "sem “Sua vez”");
}
const secoes = new Set(c.partes.flatMap((p) => p.s.map((s) => s.id)));
for (const id of [...Object.keys(c.fecho), ...Object.keys(c.vez)]) if (!secoes.has(id)) falha(id, "registro de seção que não existe");
const frases = Object.values(c.fecho).flat();
if (new Set(frases).size !== frases.length) falha("fecho", "frase repetida em duas seções");
for (const s of secoes) if (!html.includes(`<section id="${s}"`)) falha(s, "está no índice e não aparece no documento");

const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
if (new Set(ids).size !== ids.length) falha("ids", "âncora repetida");
for (const [, h] of html.matchAll(/href="#([^"]+)"/g)) if (!ids.includes(h)) falha("link", `#${h} não existe`);

console.log(`${igualdades} igualdades e ${restos} divisões com resto refeitas`);
console.log(`${Object.keys(oficiais).length} questões de prova, ${treino.length + mistas.length} de treino e ${escolhas.length} caminhos refeitos por simulação`);
console.log(`${estudo.length} seções de estudo com as quatro perguntas e “Sua vez”; ${ids.length} âncoras`);
if (falhas.length) {
  console.log(`\n${falhas.length} falha(s):\n- ${falhas.join("\n- ")}`);
  process.exit(1);
}
console.log("nenhuma falha");
