import type { ReactNode } from "react";
import type { Visual } from "../passos/tipos";

/*
 * A resposta que abre no botão “Ver a resposta” do “Sua vez”.
 *
 * O texto curto, que sai no fim de cada parte do PDF, continua em ../vez.ts.
 * Aqui mora a versão da tela: a resposta, um desenho feito para aquela questão e o caminho em passos.
 * Os selos numerados do desenho são os passos escritos embaixo dele, com o mesmo número.
 *
 * Marcação do texto, a mesma do resto do caderno (ver ../texto.tsx):
 *   **negrito**   #conta#   [[seção]]   :forma:   e, dentro da conta, @p{azul: lugar ou pulos}  @r{vermelho: o pulo}
 *
 * Nem toda questão usa todos os campos. Questão curta fica com um bom comentário; a difícil se abre em partes.
 * scripts/conferir-respostas.mjs refaz as contas, resolve cada questão por simulação e mede os desenhos.
 */

export type PassoR = {
  /** O que eu faço neste passo, com as palavras daquela questão. */
  t: string;
  /** O comentário: que informação autorizou o passo. */
  s?: string;
  /** Trechos tirados do enunciado, com o que cada um manda fazer. */
  tre?: [string, string][];
  /** Contas em linhas próprias. “conta // o que acabei de achar”. */
  c?: string[];
  /** As linhas são contas separadas: a última não ganha destaque de resultado final. */
  solta?: boolean;
  /** Conta desmontada, com o nome de cada número. Os valores são calculados pelo motor de ../passos/conta.ts. */
  v?: Visual[];
  /** Uma frase depois da conta. */
  d?: string;
};

export type Resposta = {
  /** A resposta, para comparar antes de ler o caminho. */
  r: string;
  fig: () => ReactNode;
  p: PassoR[];
  /** Um segundo caminho para chegar ao mesmo lugar. */
  ok?: string;
  /** [o que a pessoa respondeu, de onde isso veio]. */
  erro?: [string, string][];
  /** [a palavra trocada, o que muda]. */
  muda?: [string, string][];
};

export type Respostas = Record<string, Resposta>;
