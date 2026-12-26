import { isValidElement, type FunctionComponent, type ReactElement } from "react";
import { fecho } from "../doc/fecho";
import { partes, secao, type ParteInfo, type Secao } from "../doc/indice";
import { P1 } from "../doc/partes/P1";
import { P2 } from "../doc/partes/P2";
import { P3 } from "../doc/partes/P3";
import { P4 } from "../doc/partes/P4";
import { P5 } from "../doc/partes/P5";
import { Bloco, Celula, P6 } from "../doc/partes/P6";
import { P7 } from "../doc/partes/P7";
import { Gabarito, Lista, P8 } from "../doc/partes/P8";
import { numeroDa, type ChaveQ } from "../doc/questoes";
import * as questoesNovas from "../doc/questoesNovas";
import { Questao, RespostasDaParte, Sec } from "../doc/texto";
import { vez } from "../doc/vez";

/*
 * O caderno como dados.
 * Os arquivos de src/doc/partes continuam sendo a única fonte do conteúdo. Aqui eles são lidos, e não copiados:
 * cada parte é uma função que devolve elementos, e deles saem a seção que a tela mostra, a lista de questões e o texto da busca.
 * Uma seção nova ou uma questão nova entra sozinha nas três coisas.
 */

type El = ReactElement<Record<string, unknown>>;
const ehEl = (x: unknown): x is El => isValidElement(x);
const PARTES = [P1, P2, P3, P4, P5, P6, P7, P8];

/* ------------------------------------------------------------------ */
/* Seções                                                              */
/* ------------------------------------------------------------------ */

type ParteLida = { secoes: Map<string, El>; respostas?: El };
const lidas = new Map<number, ParteLida>();

function lerParte(n: number): ParteLida {
  let r = lidas.get(n);
  if (r) return r;
  r = { secoes: new Map() };
  const raiz: unknown = PARTES[n - 1]();
  const filhos = ehEl(raiz) ? raiz.props.children : [];
  for (const f of Array.isArray(filhos) ? filhos.flat() : [filhos]) {
    if (!ehEl(f)) continue;
    if (f.type === Sec) r.secoes.set(f.props.id as string, f);
    else if (f.type === RespostasDaParte) r.respostas = f;
  }
  lidas.set(n, r);
  return r;
}

export type SecaoNoIndice = Secao & { num: string; parte: ParteInfo; i: number };
/** Todas as seções, na ordem do caderno. */
export const secoes: SecaoNoIndice[] = partes.flatMap((parte) => parte.s.map((s, i) => ({ ...s, num: secao(s.id).num, parte, i })));
const porId = new Map(secoes.map((s) => [s.id, s]));
export const acharSecao = (id: string) => porId.get(id);

/** O elemento da seção. É sempre o mesmo objeto, então o React não refaz o texto quando só a moldura muda. */
export const elementoDaSecao = (s: SecaoNoIndice) => lerParte(s.parte.n).secoes.get(s.id);
/** As respostas dos caminhos da 6.3 moram fora da seção: na impressão elas vão junto. */
export const respostasSoltas = (s: SecaoNoIndice) => lerParte(s.parte.n).respostas;

/** Ordem de leitura: a abertura de cada parte e, depois, as seções dela. */
export const roteiro: { id: string; rot: string; t: string }[] = partes.flatMap((p) => [
  { id: p.id, rot: `Parte ${p.n}`, t: p.t },
  ...p.s.map((s) => ({ id: s.id, rot: secao(s.id).num, t: s.t })),
]);

/* ------------------------------------------------------------------ */
/* Questões                                                            */
/* ------------------------------------------------------------------ */

export type QuestaoDoCaderno = {
  /** A mesma chave que a memória usa. */
  chave: string;
  /** Endereço na página: q5 ou t5. */
  alvo: string;
  nome: string;
  fonte: string;
  sec: string;
  certa: number;
  enun: string;
  el: El;
};

/* Componentes que são só um atalho para escrever texto. Nenhum tem estado, então dá para abrir sem desenhar. */
const ATALHOS = new Set<unknown>([...Object.values(questoesNovas), Lista, Gabarito, Celula, Bloco]);
const abrir = (e: El) => (e.type as FunctionComponent<Record<string, unknown>>)(e.props) as unknown;

function acharQuestoes(no: unknown, sec: string, out: QuestaoDoCaderno[]) {
  if (Array.isArray(no)) return no.forEach((x) => acharQuestoes(x, sec, out));
  if (!ehEl(no)) return;
  if (no.type === Questao) {
    const p = no.props;
    const q = p.q as ChaveQ | undefined;
    const n = q ? numeroDa(q) : (p.n as number);
    const enun = limpar((p.enun as string[]).join(" "));
    out.push({ chave: q ?? `t${n}`, alvo: `${q ? "q" : "t"}${n}`, nome: `${q ? "Questão" : "Treino"} ${n}`, fonte: (p.fonte as string) ?? "", sec, certa: p.g as number, enun, el: no });
    return;
  }
  acharQuestoes(ATALHOS.has(no.type) ? abrir(no) : no.props.children, sec, out);
}

let todas: QuestaoDoCaderno[] | null = null;
export function questoes() {
  if (!todas) {
    todas = [];
    for (const s of secoes) if (s.parte.n > 6) acharQuestoes(elementoDaSecao(s), s.id, todas);
  }
  return todas;
}
let mapaChave: Map<string, QuestaoDoCaderno> | null = null;
export const acharQuestao = (chave: string) => (mapaChave ??= new Map(questoes().map((q) => [q.chave, q]))).get(chave);
let mapaAlvo: Map<string, QuestaoDoCaderno> | null = null;
export const questaoNoEndereco = (alvo: string) => (mapaAlvo ??= new Map(questoes().map((q) => [q.alvo, q]))).get(alvo);
export const questoesDaSecao = (id: string) => (acharSecao(id)?.parte.n ?? 0) > 6 ? questoes().filter((q) => q.sec === id) : [];

/* ------------------------------------------------------------------ */
/* Texto da busca                                                      */
/* ------------------------------------------------------------------ */

/** Tira as marcas do texto e deixa o que a pessoa lê na tela. */
export function limpar(s: string): string {
  let t = s;
  for (let k = 0; k < 4 && /@[a-z]\{/.test(t); k++)
    t = t.replace(/@f\{((?:[^{}]|\{[^{}]*\})*)\}\{((?:[^{}]|\{[^{}]*\})*)\}/g, "$1/$2").replace(/@[a-z]\{((?:[^{}]|\{[^{}]*\})*)\}/g, "$1");
  return t
    .replace(/\[\[q:([^\]]+)\]\]/g, (_, q: string) => `questão ${numeroDa(q)}`)
    .replace(/\[\[([^\]]+)\]\]/g, (_, id: string) => secao(id).num)
    .replace(/#([^#]+)#/g, (_, m: string) => m.replace(/\*/g, " × ").replace(/-/g, "−"))
    .replace(/\*\*|==|:[a-z]+:/g, "")
    .replace(/([_^])\{([^}]*)\}/g, "$2")
    .replace(/_(?=[\w])/g, "")
    .replace(/\{([^{}|]+)\|([^{}]+)\}/g, "$1 ($2)")
    .replace(/ \/\/ /g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const PULA = new Set(["className", "id", "q", "cls", "r", "href", "rotulo", "pista", "x", "y"]);

function textoDe(no: unknown): string {
  if (typeof no === "string") return no;
  if (typeof no === "number") return "";
  if (Array.isArray(no)) return no.map(textoDe).filter(Boolean).join(" ");
  if (!ehEl(no)) return "";
  if (typeof no.type === "string") {
    const f = no.props.children;
    return Array.isArray(f) ? f.map((x) => (typeof x === "number" ? String(x) : textoDe(x))).join("") : typeof f === "number" ? String(f) : textoDe(f);
  }
  if (ATALHOS.has(no.type)) return textoDe(abrir(no));
  return Object.entries(no.props)
    .map(([k, v]) => (PULA.has(k) ? "" : textoDe(v)))
    .filter(Boolean)
    .join(" ");
}

/** `t` é o que aparece na lista. `plano` é onde a busca procura, e pode ir além dele: a palavra que só está na resolução acha a questão sem mostrar a conta. */
export type Trecho = { sec: SecaoNoIndice; alvo: string; t: string; plano: string; questao?: string };
/** Sem acento e sem maiúscula, com o mesmo comprimento do original: assim a posição achada vale nos dois. */
export const planar = (s: string) => [...s].map((c) => c.normalize("NFD")[0].toLowerCase()[0] ?? c).join("");

let trechos: Trecho[] | null = null;
/** Montado na primeira busca, e não na abertura da página. */
export function textoDoCaderno(): Trecho[] {
  if (trechos) return trechos;
  const out: Trecho[] = [];
  for (const sec of secoes) {
    const por = (alvo: string, cru: string, questao?: string, escondido = "") => {
      const t = limpar(cru);
      if (t.length > 2) out.push({ sec, alvo, t, plano: planar(`${t} ${limpar(escondido)}`), questao });
    };
    const el = elementoDaSecao(sec);
    const filhos = el?.props.children;
    for (const f of (Array.isArray(filhos) ? filhos.flat() : [filhos]) as unknown[]) {
      const qs: QuestaoDoCaderno[] = [];
      acharQuestoes(f, sec.id, qs);
      if (!qs.length) por(sec.id, textoDe(f));
      /* a chave resume a questão em uma palavra, como “heptagono”, que às vezes só existe no desenho */
      for (const q of qs) por(q.alvo, `${q.fonte ? `${q.fonte}. ` : ""}${textoDe(q.el.props.enun)} ${textoDe(q.el.props.alt)}`, q.nome, `${q.chave.replace("-", " ")} ${textoDe(q.el.props.children)} ${textoDe(q.el.props.conta)}`);
    }
    if (fecho[sec.id]) por(sec.id, fecho[sec.id].join(" "));
    if (vez[sec.id]) por(sec.id, vez[sec.id][0]);
  }
  return (trechos = out);
}
