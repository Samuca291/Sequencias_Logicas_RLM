import type { ChaveQ } from "./questoes";

/**
 * Onde a ideia de cada seção apareceu nas provas de Escrevente.
 * [ano, questões resolvidas na Parte 7]
 */
export const caiu: Record<string, [string, ChaveQ[]][]> = {
  resto: [
    ["2025", ["25-algarismos"]],
    ["2024", ["24-abcde", "24-jkln"]],
    ["2023", ["23-cadeias"]],
    ["2021", ["21-heptagono", "21-vogais"]],
    ["2018", ["18-saltos", "18-paus"]],
    ["2017", ["17-simbolos"]],
    ["2015", ["15-transparencias", "15-soma-fixa"]],
    ["2014", ["14-cruz"]],
  ],
  "pa-termo": [["2014", ["14-malha"]]],
  "pa-posicao": [["2025", ["25-zero", "25-algarismos"]], ["2024", ["24-fracoes"]]],
  "pa-multiplos": [["2023", ["23-klmn"]]],
  "pa-passa": [["2024", ["24-fracoes"]]],
  "pa-soma": [["2023", ["23-bloco-cinza"]], ["2014", ["14-dezenas"]]],
  "pa-duas": [["2023", ["23-pareadas"]]],
  "pg-escondida": [["2017", ["17-dobram"]], ["2014", ["14-por-dez"]], ["2012", ["12-lado-area"]]],
  "dif-pa": [["2021", ["21-duas-filas"]]],
  "dif-pg": [["2018", ["18-saltos"]], ["2017", ["17-dobram"]]],
  "pulos-bloco": [["2025", ["25-zero"]]],
  filas: [
    ["2025", ["25-zero"]],
    ["2024", ["24-quadrados"]],
    ["2023", ["23-klmn", "23-impares"]],
    ["2021", ["21-duas-filas"]],
    ["2015", ["15-sinais"]],
    ["2014", ["14-por-dez"]],
  ],
  teste: [["2024", ["24-teste"]]],
  quadrados: [["2024", ["24-quadrados"]], ["2023", ["23-impares"]]],
  fracoes: [["2024", ["24-fracoes"]]],
  algarismos: [["2025", ["25-algarismos"]], ["2014", ["14-dezenas"]]],
  ciclo: [["2024", ["24-abcde", "24-jkln"]], ["2021", ["21-vogais"]], ["2017", ["17-simbolos"]]],
  contar: [["2024", ["24-jkln"]], ["2023", ["23-cadeias"]]],
  "soma-fixa": [["2015", ["15-soma-fixa"]]],
  "blocos-crescem": [["2023", ["23-bloco-cinza"]], ["2014", ["14-dezenas"]]],
  giro: [["2021", ["21-heptagono"]]],
  andam: [["2021", ["21-heptagono"]], ["2014", ["14-cruz"]]],
  sobrepor: [["2021", ["21-heptagono"]], ["2018", ["18-paus"]], ["2015", ["15-transparencias"]]],
  crescem: [["2023", ["23-cadeias"]], ["2014", ["14-malha"]]],
  letras: [["2024", ["24-abcde"]]],
  traduzir: [["2024", ["24-quadrados", "24-teste"]]],
};
