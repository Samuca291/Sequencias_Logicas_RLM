/**
 * Só o caminho, sem a conta. [enunciado, caminho com o sinal que o entregou].
 * O enunciado não diz o assunto nem destaca palavra nenhuma: descobrir o sinal é o exercício.
 */
export const caminhos: [string, string][] = [
  ["Um serviço custa R$ 1.000 no 1º mês e aumenta R$ 20 por mês. Quanto custará no 18º mês?", "**Termo de PA.** “R$ 20” é quantia fixa, e “no 18º” é posição: 17 pulos. Dá #1000 + 17*20 = 1340#."],
  ["Um serviço custa R$ 1.000 e aumenta 20% por mês, sempre sobre o mês anterior. Quanto custará depois de 3 meses?", "**Termo de PG.** A porcentagem é sobre o anterior, e “depois de” já dá os 3 pulos. Dá #1000*1,2^3 = 1728#."],
  ["5, 80, 9, 74, 13, 68, … Qual é o 33º termo?", "**Duas filas.** Sobe e desce. O 33 é ímpar, 17º da fila que soma 4. Dá #5 + 16*4 = 69#."],
  ["3, 4, 6, 9, 13, … Qual é o 25º termo?", "**Diferenças em PA.** O 3 mais 24 diferenças, de 1 a 24, que somam 300. Dá #3 + 300 = 303#."],
  ["Fichas verde, amarela, azul e azul se repetem nessa ordem. Qual é a cor da 99ª?", "**Ciclo, pelo resto.** #99 ÷ 4# deixa resto 3, a 3ª do bloco: azul."],
  ["Com as mesmas fichas, quantas azuis há entre as 99 primeiras?", "**Contagem em ciclo.** São 24 blocos com 2 azuis, e o resto traz mais uma. Dá #24*2 + 1 = 49#."],
  ["A soma de três números vizinhos de uma fila é sempre 18. O 1º é 4 e o 5º é 11. Qual é o 30º?", "**Soma fixa, que vira ciclo de 3.** O bloco é 4, 11 e #18 - 4 - 11 = 3#. O 30º é o último do bloco: 3."],
  ["Uma dívida é de R$ 900 no 1º mês e cai R$ 40 por mês. Em que mês fica abaixo de R$ 300 pela primeira vez?", "**Primeiro que passa, em fila que desce.** #600 ÷ 40 = 15#, exato, e 300 não é abaixo de 300. São 16 pulos: 17º mês."],
  ["Quanto somam os 20 primeiros múltiplos positivos de 3?", "**Soma de PA.** O último é #20*3 = 60#. Dá #(3 + 60)*20 ÷ 2 = 630#."],
  ["7, 10, 12, 17, 20, 22, 27, … Qual é o 64º termo?", "**Pulos em bloco.** +3, +2, +5 voltam na mesma ordem e somam 10. São 63 pulos, 21 blocos exatos. Dá #7 + 21*10 = 217#."],
  ["1, 2, 2, 3, 3, 3, … Que posição ocupa o último 20?", "**Blocos que crescem.** O último 20 fecha o 20º bloco, então a posição é a soma dos tamanhos. Dá #(1 + 20)*20 ÷ 2 = 210#."],
  ["Em uma PA, o 3º termo é 15 e o 8º é 40. Qual é o 20º?", "**Razão com termos distantes, e depois termo.** #(40 - 15) ÷ 5 = 5#, e do 8º ao 20º são 12 pulos. Dá #40 + 12*5 = 100#."],
];
