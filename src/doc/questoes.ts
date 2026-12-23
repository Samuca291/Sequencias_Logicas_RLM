/**
 * Ordem das questões resolvidas na Parte 7. O número de cada uma sai daqui,
 * então incluir uma questão ou trocar de lugar não quebra nenhuma referência do texto.
 * A chave é o ano da prova e uma palavra que lembra a questão.
 * No texto corrido, [[q:25-zero]] vira o link “questão 1”.
 */
const ordem = [
  /* PA escondida */
  "25-zero",
  "25-algarismos",
  "24-fracoes",
  "23-pareadas",
  "23-bloco-cinza",
  "23-klmn",
  "21-duas-filas",
  "23-cadeias",
  "15-sinais",
  "14-malha",
  "14-dezenas",
  /* PG escondida */
  "17-dobram",
  "18-saltos",
  "14-por-dez",
  "12-lado-area",
  /* quadrados e regra própria */
  "23-impares",
  "24-quadrados",
  "24-teste",
  /* ciclos */
  "24-abcde",
  "24-jkln",
  "21-heptagono",
  "21-vogais",
  "18-paus",
  "17-simbolos",
  "15-transparencias",
  "15-soma-fixa",
  "14-cruz",
  /* mesma banca, outras provas */
  "of23-onze-mil",
  "est15-saltos",
  "of24-nonagesimo",
  "ilha20-marcas",
  "pinda23-tras",
  "campinas23-pa-pg",
  "mp16-fatores",
  "tjm23-letras",
  "unesp25-linhas",
] as const;

export type ChaveQ = (typeof ordem)[number];

const numeros = new Map<string, number>(ordem.map((k, i) => [k, i + 1]));

export function numeroDa(k: string) {
  const n = numeros.get(k);
  if (!n) throw new Error(`Questão sem registro em questoes.ts: ${k}`);
  return n;
}
