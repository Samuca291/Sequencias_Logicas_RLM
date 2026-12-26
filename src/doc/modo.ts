import { createContext, useContext, useSyncExternalStore } from "react";

/**
 * Para onde o caderno está sendo desenhado.
 *   tela   uma seção por vez. O que só existe no papel (notas embaixo do desenho, resolução fechada) nem é montado.
 *   papel  a seção aberta, na hora de imprimir: sai com as resoluções e com as notas.
 *   tudo   o caderno inteiro em uma página, tela e papel juntos. É o que os scripts usam para gerar o PDF e conferir.
 */
export type Modo = "tela" | "papel" | "tudo";
export const ModoDoCaderno = createContext<Modo>("tela");
export const useModo = () => useContext(ModoDoCaderno);

/**
 * Durante um simulado a questão não corrige nem dá pista: só recebe a marcação.
 * Fora dele o valor é nulo e a questão funciona como no caderno.
 */
export type EmProva = { marcou: number | null; marcar: (i: number) => void };
export const Prova = createContext<EmProva | null>(null);

/** Uma consulta de largura só para todos que perguntam. Antes cada desenho interativo tinha a sua e trocava de tamanho depois de aparecer. */
function consulta(q: string) {
  const m = typeof window === "undefined" || !window.matchMedia ? null : window.matchMedia(q);
  const ouvir = (avisa: () => void) => {
    m?.addEventListener("change", avisa);
    return () => m?.removeEventListener("change", avisa);
  };
  return () => useSyncExternalStore(ouvir, () => m?.matches ?? false, () => false);
}
export const useCelular = consulta("screen and (max-width: 40rem)");
/** Cabe o índice ao lado do texto. É a mesma largura do xl: das classes. */
export const useTelaLarga = consulta("(min-width: 80rem)");
