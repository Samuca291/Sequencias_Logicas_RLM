import { r1 } from "./r1";
import { r2 } from "./r2";
import { r3 } from "./r3";
import { r4 } from "./r4";
import { r5 } from "./r5";
import type { Respostas } from "./tipos";

/*
 * A resposta de cada “Sua vez”, pela mesma chave de seção de ../vez.ts.
 *   r1: partes 1 e 2   r2: parte 3   r3: parte 4   r4: parte 5   r5: parte 6
 * scripts/conferir-respostas.mjs acusa pergunta sem resposta comentada e resposta sem pergunta.
 */
export const RESPOSTAS: Respostas = { ...r1, ...r2, ...r3, ...r4, ...r5 };
