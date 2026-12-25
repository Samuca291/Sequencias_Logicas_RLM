import { d1 } from "./d1";
import { d2 } from "./d2";
import { d3 } from "./d3";
import { d4 } from "./d4";
import { d5 } from "./d5";
import { d6 } from "./d6";
import { d7 } from "./d7";
import { d8 } from "./d8";
import type { Roteiros } from "./tipos";

/*
 * O roteiro de cada figura, pela mesma chave do título que aparece em cima dela.
 *   d1 a d4: figuras dos arquivos figuras*.tsx
 *   d5 a d7: figuras desenhadas dentro das partes (P1 a P7) e das questões novas
 *   d8: figuras que recebem título e notas por parâmetro
 * scripts/conferir-passos.mjs acusa figura sem roteiro, roteiro sem figura e número de passos diferente do de notas.
 */
export const ROTEIROS: Roteiros = { ...d1, ...d2, ...d3, ...d4, ...d5, ...d6, ...d7, ...d8 };
