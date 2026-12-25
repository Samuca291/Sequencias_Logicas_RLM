/*
 * Conta com números de verdade.
 *
 * Lê uma linha como  3{o 1º termo} + 9{pulos|p} * 2{razão|r} = 21{o 10º termo}
 * calcula com frações exatas (nada de 0,30000000004) e devolve cada linha da resolução
 * na ordem em que se faz no papel: parênteses, potência, multiplicação e divisão, soma e subtração.
 *
 * O resultado nunca é copiado do que foi escrito depois do igual: ele é sempre refeito.
 * O que vem depois do igual serve só para a conferência acusar quando os dois não batem.
 */

export type Rac = { n: number; d: number };
export type Op = "+" | "-" | "*" | "/" | "^";

const mdc = (a: number, b: number): number => (b ? mdc(b, a % b) : Math.abs(a));

export function rac(n: number, d = 1): Rac {
  if (d === 0) throw new Error("divisão por zero");
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = mdc(n, d) || 1;
  return { n: n / g, d: d / g };
}

export const igual = (a: Rac, b: Rac) => a.n === b.n && a.d === b.d;

export function opera(op: Op, a: Rac, b: Rac): Rac {
  switch (op) {
    case "+":
      return rac(a.n * b.d + b.n * a.d, a.d * b.d);
    case "-":
      return rac(a.n * b.d - b.n * a.d, a.d * b.d);
    case "*":
      return rac(a.n * b.n, a.d * b.d);
    case "/":
      return rac(a.n * b.d, a.d * b.n);
    case "^": {
      if (b.d !== 1) throw new Error("expoente quebrado");
      const k = Math.abs(b.n);
      const r = rac(a.n ** k, a.d ** k);
      return b.n < 0 ? rac(r.d, r.n) : r;
    }
  }
}

/** “1.400” é mil e quatrocentos, “0,96” são noventa e seis centésimos e “1/2” colado é fração. */
export function lerNumero(s: string): Rac {
  const t = s.replace(/[\s\u00a0]/g, "").replace("−", "-");
  const f = /^(-?\d+)\/(\d+)$/.exec(t);
  if (f) return rac(+f[1], +f[2]);
  const m = /^(-?)(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d+))?$/.exec(t);
  if (!m) throw new Error(`número ilegível: “${s}”`);
  const dec = m[3] ?? "";
  const v = rac(+(m[2].replace(/\./g, "") + dec), 10 ** dec.length);
  return m[1] ? rac(-v.n, v.d) : v;
}

const milhar = (x: number) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

/** Escreve do jeito do caderno: 1.400, −8, 0,96 e, quando a divisão não fecha (ou com `fr`), 1/3. */
export function fmt(r: Rac, fr = false): string {
  const neg = r.n < 0 ? "−" : "";
  const n = Math.abs(r.n);
  if (r.d === 1) return neg + milhar(n);
  let d = r.d;
  while (d % 2 === 0) d /= 2;
  while (d % 5 === 0) d /= 5;
  if (fr || d !== 1) return `${neg}${n}/${r.d}`;
  const [i, c] = (n / r.d).toFixed(8).replace(/0+$/, "").split(".");
  return `${neg}${milhar(+i)},${c}`;
}

/* ------------------------------------------------------------------ */
/* Leitura                                                             */
/* ------------------------------------------------------------------ */

export type Folha = { k: "n"; id: number; v: Rac; fr?: boolean; rot?: string; c?: string; novo?: boolean };
export type Conta = { k: "op"; id: number; op: Op; a: No; b: No };
export type Par = { k: "par"; id: number; e: No };
export type No = Folha | Conta | Par;

type Ficha = { t: "n" | "o" | "r"; s: string };

function fichas(s: string): Ficha[] {
  const out: Ficha[] = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (ch === "{") {
      const j = s.indexOf("}", i);
      if (j < 0) throw new Error(`rótulo sem fim em “${s}”`);
      out.push({ t: "r", s: s.slice(i + 1, j) });
      i = j + 1;
      continue;
    }
    const m = /^(\d+\/\d+|\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?)/.exec(s.slice(i));
    if (m) {
      out.push({ t: "n", s: m[1] });
      i += m[1].length;
      continue;
    }
    const o = ({ "×": "*", "÷": "/", "−": "-" } as Record<string, string>)[ch] ?? ch;
    if (!"+-*/^()=".includes(o)) throw new Error(`sinal estranho em “${s}”: ${ch}`);
    out.push({ t: "o", s: o });
    i++;
  }
  return out;
}

export function analisar(s: string): { raiz: No; fim?: { v: Rac; rot?: string } } {
  const tk = fichas(s);
  let p = 0;
  let id = 0;
  const e = (x: string) => tk[p]?.t === "o" && tk[p].s === x;
  const numero = (): Folha => {
    const neg = e("-");
    if (neg) p++;
    const t = tk[p++];
    if (!t || t.t !== "n") throw new Error(`faltou um número em “${s}”`);
    const v = lerNumero(t.s);
    const f: Folha = { k: "n", id: id++, v: neg ? rac(-v.n, v.d) : v };
    if (t.s.includes("/")) f.fr = true;
    if (tk[p]?.t === "r") {
      const [rot, c] = tk[p++].s.split("|");
      f.rot = rot;
      if (c) f.c = c;
    }
    return f;
  };
  const base = (): No => {
    if (!e("(")) return numero();
    p++;
    const dentro = soma();
    if (!e(")")) throw new Error(`parêntese aberto em “${s}”`);
    p++;
    return { k: "par", id: id++, e: dentro };
  };
  const fator = (): No => {
    const a = base();
    if (!e("^")) return a;
    p++;
    return { k: "op", id: id++, op: "^", a, b: fator() };
  };
  const termo = (): No => {
    let a = fator();
    while (e("*") || e("/")) a = { k: "op", id: id++, op: tk[p++].s as Op, a, b: fator() };
    return a;
  };
  function soma(): No {
    let a = termo();
    while (e("+") || e("-")) a = { k: "op", id: id++, op: tk[p++].s as Op, a, b: termo() };
    return a;
  }
  const raiz = soma();
  let fim: { v: Rac; rot?: string } | undefined;
  if (e("=")) {
    p++;
    const f = numero();
    fim = { v: f.v, rot: f.rot };
  }
  if (p < tk.length) throw new Error(`sobrou um pedaço sem ler em “${s}”`);
  return { raiz, fim };
}

export const valorDe = (n: No): Rac => (n.k === "n" ? n.v : n.k === "par" ? valorDe(n.e) : opera(n.op, valorDe(n.a), valorDe(n.b)));

export function folhas(n: No, out: Folha[] = []): Folha[] {
  if (n.k === "n") out.push(n);
  else if (n.k === "par") folhas(n.e, out);
  else {
    folhas(n.a, out);
    folhas(n.b, out);
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Resolução, uma linha por vez                                        */
/* ------------------------------------------------------------------ */

export type Linha = {
  no: No;
  /** O pedaço que vai ser resolvido nesta linha. */
  foco?: number;
  /** Por que esse pedaço vem primeiro. */
  motivo?: string;
};

const pronta = (n: No): boolean => n.k === "n" || (n.k === "par" && n.e.k === "n");
const forca = (op: Op) => (op === "^" ? 3 : op === "*" || op === "/" ? 2 : 1);
const aditiva = (op: Op) => op === "+" || op === "-";

/** Percorre da esquerda para a direita, como se lê. */
function percorrer(n: No, f: (x: No, pai: No | null) => void, pai: No | null = null) {
  if (n.k === "op") {
    percorrer(n.a, f, n);
    f(n, pai);
    percorrer(n.b, f, n);
  } else {
    f(n, pai);
    if (n.k === "par") percorrer(n.e, f, n);
  }
}

function trocar(n: No, id: number, novo: No): No {
  if (n.id === id) return novo;
  if (n.k === "n") return n.novo ? { ...n, novo: undefined } : n;
  if (n.k === "par") return { ...n, e: trocar(n.e, id, novo) };
  return { ...n, a: trocar(n.a, id, novo), b: trocar(n.b, id, novo) };
}

/** Parêntese que ficou só com um número não tem mais o que guardar. */
function soltar(n: No): No {
  if (n.k === "n") return n;
  if (n.k === "par") return n.e.k === "n" ? n.e : { ...n, e: soltar(n.e) };
  return { ...n, a: soltar(n.a), b: soltar(n.b) };
}

function operacoes(n: No, out: Op[] = []): Op[] {
  if (n.k === "op") {
    operacoes(n.a, out);
    out.push(n.op);
    operacoes(n.b, out);
  } else if (n.k === "par") operacoes(n.e, out);
  return out;
}

function escolher(raiz: No): { alvo: Conta; dentro: boolean } | null {
  /* 1º: parênteses que ainda têm conta dentro, o mais à esquerda */
  let par: Par | null = null;
  percorrer(raiz, (x) => {
    if (!par && x.k === "par" && x.e.k !== "n") par = x;
  });
  if (par) {
    const r = escolher((par as Par).e);
    return r && { alvo: r.alvo, dentro: true };
  }
  /* 2º: a operação mais forte que já tem os dois lados prontos; no empate, a da esquerda */
  let melhor: Conta | null = null;
  const pais = new Map<number, No | null>();
  percorrer(raiz, (x, pai) => {
    pais.set(x.id, pai);
    if (x.k === "op" && pronta(x.a) && pronta(x.b) && (!melhor || forca(x.op) > forca(melhor.op))) melhor = x;
  });
  if (!melhor) return null;
  /* soma comprida ou produto comprido, só de números prontos, resolve de uma vez */
  let alvo: Conta = melhor;
  for (;;) {
    const pai = pais.get(alvo.id);
    if (!pai || pai.k !== "op" || pai.a !== alvo || !pronta(pai.b)) break;
    const mesma = aditiva(alvo.op) ? aditiva(pai.op) : alvo.op === "*" && pai.op === "*";
    if (!mesma) break;
    alvo = pai;
  }
  return { alvo, dentro: false };
}

function motivoDe(alvo: Conta, raiz: No, dentro: boolean, vez: number): string {
  const fora = operacoes(raiz);
  const meus = operacoes(alvo);
  const agora = vez > 0 ? "agora " : "";
  if (dentro && fora.length > meus.length) return "primeiro o que está dentro dos parênteses";
  if (alvo.op === "^") {
    const a = valorDe(alvo.a);
    const b = valorDe(alvo.b);
    const vezes = b.d === 1 && b.n >= 2 ? `: o ${fmt(a)} multiplicado ${fmt(b)} vezes` : "";
    return fora.length > 1 ? `a potência vem antes${vezes}` : `${agora}faço a potência${vezes}`;
  }
  if (!aditiva(alvo.op)) {
    const nome = alvo.op === "*" ? "a multiplicação" : "a divisão";
    const verbo = meus.length > 1 ? "multiplico tudo" : alvo.op === "*" ? "multiplico" : "divido";
    if (fora.includes("+")) return `${nome} vem antes da soma`;
    if (fora.includes("-")) return `${nome} vem antes da subtração`;
    return fora.length > meus.length ? `${agora}${verbo}, da esquerda para a direita` : `${agora}${verbo}`;
  }
  if (meus.includes("+") && meus.includes("-")) return `${agora}somo e subtraio, da esquerda para a direita`;
  if (meus.length > 1) return `${agora}${meus[0] === "+" ? "somo" : "subtraio"} tudo`;
  return `${agora}${alvo.op === "+" ? "somo" : "subtraio"}`;
}

export function resolver(raiz: No): { linhas: Linha[]; valor: Rac } {
  const linhas: Linha[] = [];
  let atual = soltar(raiz);
  let id = 10000;
  for (let vez = 0; vez < 30 && atual.k !== "n"; vez++) {
    const e = escolher(atual);
    if (!e) break;
    const fr = folhas(e.alvo).some((f) => f.fr);
    linhas.push({ no: atual, foco: e.alvo.id, motivo: motivoDe(e.alvo, atual, e.dentro, vez) });
    const novo: Folha = { k: "n", id: id++, v: valorDe(e.alvo), novo: true };
    if (fr) novo.fr = true;
    atual = soltar(trocar(atual, e.alvo.id, novo));
  }
  linhas.push({ no: atual });
  return { linhas, valor: valorDe(atual) };
}

/** Calcula uma conta escrita e diz se bate com o que foi posto depois do igual. */
export function calcular(s: string): { valor: Rac; texto: string; bate: boolean | null } {
  const { raiz, fim } = analisar(s);
  const valor = valorDe(raiz);
  return { valor, texto: fmt(valor, folhas(raiz).some((f) => f.fr)), bate: fim ? igual(valor, fim.v) : null };
}
