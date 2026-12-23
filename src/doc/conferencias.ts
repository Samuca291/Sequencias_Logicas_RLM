import type { ChaveQ } from "./questoes";

/**
 * Um segundo caminho para cada questão resolvida: outra conta, ou a mesma regra usada
 * em um termo que o enunciado já mostrou. O tipo obriga a existir uma para cada questão.
 */
export const conferencias: Record<ChaveQ, string> = {
  /* PA escondida */
  "25-zero": "Testo a alternativa ao contrário. A posição 301 deixa resto 1 na divisão por 3, então é da coluna dos pares. Antes dela há #300 ÷ 3 = 100# linhas, e #200 - 100*2 = 0#.",
  "25-algarismos": "Conto até o fim do 280. São #3 + 60 + 61*3 = 246# posições, então a 246ª é o 0, último algarismo dele. A 245ª é a de antes: 8.",
  "24-fracoes": "Escrevo os dois vizinhos do 4 em 28 avos: a 14ª é #16 + 13*7 = 107#, e a 15ª é 114. O 112 ficou entre as duas. Uma ainda não passou, e a outra passou.",
  "23-pareadas": "Calculo os dois termos da posição 26 sem usar a diferença. Em A, os pulos +1, +2, +3, +2 somam 8. São 25 pulos: #1 + 6*8 + 1 = 50#. Em B, os pulos somam −8: #100 - 6*8 - 3 = 49#. A distância é mesmo 1.",
  "23-bloco-cinza": "Uso a mesma soma no começo. As voltas de A e de AB têm #4 + 6 = 10# figuras, então a 10ª deve ser a última com AB, e a 11ª abre o ABC. É o que está desenhado no enunciado.",
  "23-klmn": "Testo a regra em uma linha dada. O 80 abre a 4ª linha, e a conta diria #4*5 = 20# e #4*4 = 16#. São os dois números que vêm depois do 80 no enunciado.",
  "21-duas-filas": "Uso a mesma conta em uma posição conhecida. A 17 é ímpar, #(17 + 1) ÷ 2 = 9#, e o 9º da fila branca é 49. É o último termo que o enunciado mostrou.",
  "23-cadeias": "Os dois tipos juntos têm de dar o total de peças: #12 + 22 = 34#. E na 4ª figura do desenho a regra diz um grupo e mais uma sombreada, ou seja, 2 sombreadas e 2 com diagonais. Bate com o desenho.",
  "15-sinais": "Todos os termos dados são ímpares, e as duas filas somam número par. Então A e D, que trazem números pares, saem sem conta. Entre as que restam, só uma continua as duas filas.",
  "14-malha": "Uso a conta na figura 3, que está desenhada: #8 + 2*5 = 18# brancos. Contando no desenho, são 7 colunas de 3, ou 21 quadradinhos, menos 3 pretos: 18.",
  "14-dezenas": "O 35º tem de ser o último da linha do 70, que é o 77. Dali em diante eu conto nos dedos: o 36º é 80, o 37º é 81 e o 38º é 82.",

  /* PG escondida */
  "17-dobram": "As duas leituras deram 257. E do segundo termo em diante todos são uma potência de 2 mais 1: 3, 5, 9, 17. O 257 segue o molde, pois #256 + 1 = 257#.",
  "18-saltos": "O último termo dado, o 68, é o 12º e fecha o 4º bloco. Então o 13º abre o 5º bloco, e o 14º é o segundo dele. A posição está certa, e o valor é #66 + 135 + 1 = 202#.",
  "14-por-dez": "Os dois números precisam ser vizinhos na sequência. O 130 000 fecha a 5ª linha, na posição #5*4 = 20#, e o 1 000 000 abre a 6ª, na 21ª. Nenhum termo ficou entre eles.",
  "12-lado-area": "Dou um valor ao lado. Se o 2º quadrado tem lado 10, o 3º tem lado 5. As áreas são 100 e 25, e #25 ÷ 100 = 1/4#.",

  /* quadrados e regra própria */
  "23-impares": "Testo a regra em um trecho dado: depois do #5*5 = 25# vem #25 + 6 = 31#, e é o que está no enunciado. E o 1.000 fica entre 993 e 1.089, que são vizinhos.",
  "24-quadrados": "A sequência termina em 0, 0. São 21 quadrados, de 20 até 0, então o último está na posição 41. Pela minha conta, #(41 + 1) ÷ 2 = 21#, e #20 - 20 = 0#. As posições fecham.",
  "24-teste": "O enunciado diz que são 21 termos. A minha fila termina em 8 na 21ª posição, e os 11 primeiros são os que a banca deu. Aqui vale a pena contar os termos, porque um a mais troca o último.",

  /* ciclos */
  "24-abcde": "O bloco de 4 é o de 5 que veio antes, lido de trás para a frente e sem a última letra. De B C D E A sai A E D C, sem o B. É o que aparece no 2º par do enunciado.",
  "24-jkln": "Conto pelo outro caminho, desde o começo. Até a 158ª são 10 blocos e 8 letras: #10*3 + 1 = 31#. Até a 98ª são 6 blocos e 8 letras: #6*3 + 1 = 19#. No trecho, #31 - 19 = 12#.",
  "21-heptagono": "Seis setas em seis vértices diferentes deixam exatamente um vazio, e o enunciado fala em “único vértice”. Se duas setas caíssem no mesmo lugar, sobrariam dois, e eu saberia que errei um resto.",
  "21-vogais": "O fim da sequência está escrito: E98I99O100. Pela regra, #98 ÷ 5# deixa resto 3, vogal I, e #99 ÷ 5# deixa resto 4, vogal O. É o que vem depois do 98 e do 99.",
  "18-paus": "O enunciado afirma que a figura 17 é igual à 1, e #17 ÷ 8# deixa resto 1. E o símbolo está em três casas diferentes nas três figuras, então o resultado tem de mostrar três símbolos.",
  "17-simbolos": "O enunciado deu três pontos de controle: o 1º, o 8º e o 15º. A minha numeração acerta os três, e o 9º fica logo depois do 8º.",
  "15-transparencias": "O enunciado diz que a 8 é igual à 3, e #8 ÷ 5# deixa resto 3. A mesma divisão vale para 113 e 206. E duas figuras diferentes, sobrepostas, têm de mostrar dois triângulos.",
  "15-soma-fixa": "Completo a fila inteira com o bloco 6, 4, 5: a é 6, b é 4, c é 5, e assim por diante. O 5 cai no espaço i, onde a banca o colocou, e qualquer trio soma #6 + 4 + 5 = 15#.",
  "14-cruz": "Levo a conta à 5ª figura, que está desenhada. São 4 pulos: o preto em #1 + 4 = 5#, e o branco em #2 + 4*2 = 10#. É onde os dois estão no enunciado.",

  /* mesma banca, outros cargos */
  "of23-onze-mil": "Uso a mesma conta no 13º termo, que foi dado. #13 ÷ 6 = 2#, resto 1: ele abre a 3ª linha, e #1 + 2*18 = 37#. É o 37 do enunciado.",
  "est15-saltos": "Procuro um trecho igual que esteja escrito. O 343º é o 3º de um bloco, como o 3º termo da sequência. Dele ao 13º também são 10 pulos: #72 - 15 = 57#.",
  "of24-nonagesimo": "A mesma regra no 6º termo: o primeiro fator é #1 + 5*2 = 11#, e #11*12 = 132#. É o último número do enunciado.",
  "ilha20-marcas": "No enunciado, o 12 está na 14ª posição. Pela conta, ele fecha o 4º bloco: #(2 + 5)*4 ÷ 2 = 14#. Bate.",
  "pinda23-tras": "Refaço a ida com os dois números que achei. Nas pares, 15, 23, 31. Nas ímpares, 3, 9, 33, 129. Cheguei aos números do enunciado, cada um na posição dele.",
  "campinas23-pa-pg": "Escrevo o trecho: 60, 65, 64, 70. O 65 e o 64 são vizinhos, nas posições 17 e 18. Dali em diante a coluna que dobra dispara, e as distâncias só aumentam.",
  "mp16-fatores": "O 10º termo é o 7º multiplicado por #4*4,5*5 = 90#. Então a soma pedida vale 91 vezes o 7º: #91*315 = 28665#.",
  "tjm23-letras": "Letra e número juntos voltam ao começo depois de 12 letras e 12 números, que são 24 termos. #158 ÷ 24 = 6#, resto 14. No enunciado, o 14º, o 15º, o 16º e o 17º termos são 2, B, 1 e C.",
  "unesp25-linhas": "Leio a 3ª coluna de cima para baixo: 9, 12, 16, 21, 27, 34. As diferenças são 3, 4, 5, 6 e 7, e as próximas são 8 e 9. O último da 8ª linha é #34 + 8 + 9 = 51#, o mesmo F.",
};

/** Perguntas trocadas das questões que ainda não tinham nenhuma. */
export const variacoes: Partial<Record<ChaveQ, [string, string][]>> = {
  "of23-onze-mil": [["“Que posição ocupa o número 361?”", "#(361 - 1) ÷ 18 = 20#, exato: ele abre a 21ª linha. Antes dela há #20*6 = 120# posições, então é a 121ª."]],
  "ilha20-marcas": [["“Que número ocupa a 100ª posição?”", "Até o 12º bloco são #(2 + 13)*12 ÷ 2 = 90# termos, e o 13º bloco tem 14. A 100ª posição é a 10ª dele. Como não é a última, o número é 1."]],
  "of24-nonagesimo": [["“O número 930 pertence à sequência?”", "#930 = 30*31#, que são vizinhos. Porém o primeiro fator tem de ser ímpar, e 30 é par. Não pertence."]],
  "pinda23-tras": [["“Qual é o 15º termo?”", "Ímpar: #(15 + 1) ÷ 2 = 8º# da fila 3, 9, 33, … A PG escondida é 2, 8, 32, …, e o 8º dela é #2*4^7 = 32768#. Com o 1 de volta, 32 769."]],
  "mp16-fatores": [["“Qual é o 11º termo?”", "O próximo multiplicador é 5,5: #28350*5,5 = 155925#."]],
};
