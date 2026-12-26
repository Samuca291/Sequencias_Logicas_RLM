import { useSyncExternalStore } from "react";
import { partes } from "../doc/indice";
import { acharSecao, questaoNoEndereco, type SecaoNoIndice } from "./acervo";

/*
 * O endereço da página diz o que está na tela: #pa-termo abre a 2.3, #q12 abre a seção da questão 12 e vai até ela.
 * São os mesmos endereços que o caderno já usava, então link salvo continua valendo.
 */

export type Rota =
  | { tela: "inicio" }
  | { tela: "secao"; secao: SecaoNoIndice; alvo?: string }
  | { tela: "parte"; n: number }
  | { tela: "desempenho" }
  | { tela: "simulado" };

export function lerEndereco(hash: string): Rota {
  let id = hash.replace(/^#/, "");
  try {
    id = decodeURIComponent(id);
  } catch {
    /* endereço com % solto: usa como veio */
  }
  if (id === "desempenho" || id === "simulado") return { tela: id };
  const secao = acharSecao(id);
  if (secao) return { tela: "secao", secao };
  const parte = partes.find((p) => p.id === id);
  if (parte) return { tela: "parte", n: parte.n };
  if (/^[qt]\d+$/.test(id)) {
    const q = questaoNoEndereco(id);
    const s = q && acharSecao(q.sec);
    if (s) return { tela: "secao", secao: s, alvo: id };
  }
  return { tela: "inicio" };
}

/** `de` é a seção onde estava a referência que trouxe a pessoa até aqui. `y` é a altura da rolagem. */
type NaHistoria = { k: number; y?: number; de?: string };
export type Lugar = { k: number; rota: Rota; de?: string; y?: number; /** Palavras procuradas, para marcar no texto. */ busca?: string };

const daHistoria = (): NaHistoria | null => {
  const s: unknown = typeof history === "undefined" ? null : history.state;
  return s && typeof s === "object" && typeof (s as NaHistoria).k === "number" ? (s as NaHistoria) : null;
};

let conta = Date.now();
const alturas = new Map<number, number>();
const ouvintes = new Set<() => void>();
const inicial = daHistoria();
let lugar: Lugar = { k: inicial?.k ?? ++conta, rota: lerEndereco(typeof location === "undefined" ? "" : location.hash), de: inicial?.de, y: inicial?.y };

function trocar(novo: Lugar) {
  lugar = novo;
  ouvintes.forEach((f) => f());
}

/* Dentro de um quadro isolado o navegador pode recusar o histórico. A navegação segue funcionando, só sem o botão Voltar dele. */
let comHistoria = true;
function naHistoria(f: () => void) {
  try {
    f();
  } catch {
    comHistoria = false;
  }
}

export function navegar(hash: string, o: { de?: string; busca?: string } = {}) {
  alturas.set(lugar.k, window.scrollY);
  const k = ++conta;
  const id = hash.startsWith("#") ? hash : `#${hash}`;
  naHistoria(() => {
    history.replaceState({ k: lugar.k, y: window.scrollY, de: lugar.de } satisfies NaHistoria, "");
    history.pushState({ k, de: o.de } satisfies NaHistoria, "", id);
  });
  trocar({ k, rota: lerEndereco(id), de: o.de, busca: o.busca });
}

/** Volta à seção de onde a pessoa saiu por uma referência, na mesma altura. */
export function voltarPara(id: string) {
  if (comHistoria && daHistoria()?.de === id) history.back();
  else navegar(id);
}

if (typeof window !== "undefined") {
  naHistoria(() => {
    history.scrollRestoration = "manual";
    history.replaceState({ k: lugar.k, y: lugar.y, de: lugar.de } satisfies NaHistoria, "");
  });
  window.addEventListener("scroll", () => alturas.set(lugar.k, window.scrollY), { passive: true });
  /* Voltar e Avançar do navegador, e também endereço digitado à mão */
  window.addEventListener("popstate", () => {
    const h = daHistoria();
    const k = h?.k ?? ++conta;
    if (!h) naHistoria(() => history.replaceState({ k } satisfies NaHistoria, ""));
    trocar({ k, rota: lerEndereco(location.hash), de: h?.de, y: h ? (alturas.get(k) ?? h.y) : undefined });
  });
  window.addEventListener("pagehide", () => naHistoria(() => history.replaceState({ k: lugar.k, y: window.scrollY, de: lugar.de } satisfies NaHistoria, "")));
}

export const useLugar = () =>
  useSyncExternalStore(
    (f) => {
      ouvintes.add(f);
      return () => void ouvintes.delete(f);
    },
    () => lugar,
    () => lugar,
  );
