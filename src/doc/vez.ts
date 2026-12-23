/** Pergunta curta no fim de cada seção: [pergunta, resposta com a conta]. */
export const vez: Record<string, [string, string]> = {
  /* parte 1 */
  termo: ["Na sequência 6, 9, 12, 15, 18, quanto vale #a_2#? E que posição ocupa o 18?", "#a_2 = 9#, pois o número pequeno é o lugar. O 18 ocupa a 5ª posição. Se você respondeu 2 na primeira, leu o lugar como se fosse o valor."],
  regra: ["Uma sequência é dada por #a_n = 5n - 2#. Quais são o 1º e o 6º termos?", "Troco o #n# pela posição: #5*1 - 2 = 3# e #5*6 - 2 = 28#."],
  procurar: ["Qual é o próximo termo de 5, 6, 8, 11, 15, …?", "As diferenças são 1, 2, 3, 4. A próxima é 5, e #15 + 5 = 20#."],
  dois: ["Uma progressão começa com 3 e 9. Qual é o 3º termo se ela for aritmética? E se for geométrica?", "Aritmética: soma 6, e o 3º é 15. Geométrica: multiplica por 3, e o 3º é 27."],

  resto: ["Quais são os restos de 158 e de 90 na divisão por 15?", "#15*10 = 150#, e de 150 até 158 sobram 8. Já #15*6 = 90# fecha a conta: resto 0. Na calculadora o primeiro daria 10,53…, e o resto não é 5 nem 53."],

  /* parte 2 */
  "pa-razao": ["Qual é a razão da PA 14, 9, 4, −1, …?", "#9 - 14 = -5#. Se deu 5, a subtração começou pelo termo que veio antes."],
  "pa-tipos": ["A PA −20, −14, −8, … é crescente ou decrescente?", "Crescente. A razão é #-14 - (-20) = 6#, positiva. Os termos são negativos, porém sobem."],
  "pa-termo": ["Na PA 8, 15, 22, …, qual é o 31º termo?", "São 30 pulos de 7: #8 + 30*7 = 218#. Quem usa 31 pulos chega a 225, que é o 32º."],
  "pa-depois": ["Uma vara recebeu 40 processos em março e, a cada mês, 6 a mais que no anterior. Quantos recebeu 5 meses depois de março?", "“5 meses depois” já são os pulos: #40 + 5*6 = 70#. O 5º mês, contando março como o 1º, teria 4 pulos: 64."],
  "pa-outro": ["Em uma PA de razão −3, o 10º termo é 12. Qual é o 4º?", "Do 10º ao 4º eu volto 6 pulos. Voltar em fila que desce faz subir: #12 - 6*(-3) = 12 + 18 = 30#."],
  "pa-distantes": ["Em uma PA, #a_5 = 23# e #a_{12} = 65#. Qual é a razão?", "Andou #65 - 23 = 42# em #12 - 5 = 7# pulos. #r = 42 ÷ 7 = 6#."],
  "pa-posicao": ["Na PA 4, 10, 16, …, que posição ocupa o 118? E o 120 pertence a ela?", "#(118 - 4) ÷ 6 = 19# pulos, então 20ª posição. Já #(120 - 4) ÷ 6 = 19#, com resto 2: o 120 não pertence."],
  "pa-multiplos": ["Quantos múltiplos de 4 existem de 50 a 150?", "O primeiro é 52 e o último é 148. #(148 - 52) ÷ 4 = 24# pulos, 25 múltiplos."],
  "pa-passa": ["Na PA 60, 54, 48, …, que posição ocupa o primeiro termo negativo?", "#60 ÷ 6 = 10#, exato: com 10 pulos caio no zero, que não é negativo. Com 11 pulos chego a −6, na 12ª posição."],
  "pa-meio": ["Os números 5, #x# e 21 formam, nessa ordem, uma PA. Quanto vale #x#?", "É a média dos vizinhos: #(5 + 21) ÷ 2 = 13#."],
  "pa-pontas": ["Em uma PA de 20 termos, o primeiro mais o último dá 90. Quanto dá o 5º mais o 16º?", "Também 90, pois #5 + 16 = 21# e #1 + 20 = 21#."],
  "pa-inserir": ["Inserindo 5 meios aritméticos entre 8 e 50, qual é a razão?", "5 caixas vazias e 2 pontas são 7 termos e 6 pulos. #(50 - 8) ÷ 6 = 7#."],
  "pa-soma": ["Qual é a soma dos 12 primeiros termos de 3, 8, 13, …?", "Primeiro o último termo: #a_{12} = 3 + 11*5 = 58#. Depois os pares: #(3 + 58)*6 = 366#."],
  "pa-termo-soma": ["Um estagiário digitou 10 páginas no 1º dia e, a cada dia, 2 a mais. Quantas digitou no 7º dia? E até o 7º dia?", "No 7º dia: #10 + 6*2 = 22#. Até o 7º dia: #(10 + 22)*7 ÷ 2 = 112#."],
  "pa-falta-n": ["A soma dos #n# primeiros termos de uma PA é #S_n = 2n^2 + n#. Qual é o 2º termo?", "#S_2 = 8 + 2 = 10# e #S_1 = 2 + 1 = 3#. O 2º termo é o que entrou entre uma soma e a outra: #10 - 3 = 7#."],
  "pa-duas": ["A PA 5, 9, 13, … e a PA 50, 47, 44, … começam no mesmo dia. Em que posição a segunda deixa de ser maior que a primeira pela primeira vez?", "A diferença é 45 e encolhe 7 por pulo: #45 ÷ 7 = 6#, resto 3. Com 6 pulos ainda sobra 3; com 7, a primeira passa na frente. É a 8ª posição: 33 contra 29."],

  /* parte 3 */
  "pg-razao": ["Qual é a razão da PG 80, 40, 20, …?", "#40 ÷ 80 = 1/2#. Se deu 2, a divisão começou pelo termo de antes."],
  "pg-palavras": ["Um preço cai 15% por mês, sempre sobre o mês anterior. Por quanto eu multiplico a cada mês?", "Ficam 85%, então #q = 0,85#. Multiplicar por 0,15 daria só o desconto."],
  "pg-tipos": ["A PG de razão 1/3 que começa em 54 sobe ou desce? Quais são os 4 primeiros termos?", "Desce, pois a razão está entre 0 e 1: 54, 18, 6, 2."],
  "pg-termo": ["Na PG 2, 6, 18, …, qual é o 6º termo?", "São 5 pulos: #2*3^5 = 2*243 = 486#."],
  "pg-tempo": ["Um boato atinge 10 pessoas e triplica a cada 2 dias. Quantas atinge depois de 8 dias?", "#8 ÷ 2 = 4# pulos: #10*3^4 = 810#."],
  "pg-distantes": ["Em uma PG de termos positivos, #a_3 = 20# e #a_6 = 160#. Qual é a razão?", "3 pulos multiplicaram por #160 ÷ 20 = 8#. Quem, três vezes, dá 8? #q = 2#."],
  "pg-posicao": ["Na PG 5, 10, 20, …, que posição ocupa o 640?", "#640 ÷ 5 = 128 = 2^7#. São 7 pulos: 8ª posição."],
  "pg-meio": ["Os números 3, #x# e 48 formam, nessa ordem, uma PG de termos positivos. Quanto vale #x#?", "#x^2 = 3*48 = 144#, então #x = 12#. Quem fez a média achou 25,5, que é a conta da PA."],
  "pg-inserir": ["Inserindo 2 meios geométricos entre 5 e 40, quais números entram?", "4 termos, 3 pulos: #40 ÷ 5 = 8 = 2^3#. A razão é 2 e entram 10 e 20."],
  "pg-soma": ["Qual é a soma dos 6 primeiros termos de 5, 10, 20, …?", "#5*(2^6 - 1) ÷ (2 - 1) = 5*63 = 315#."],
  "pg-escondida": ["Qual é o 10º termo de 1, 3, 7, 15, 31, …?", "Somando 1 em cada um aparece 2, 4, 8, 16, 32. O 10º da PG é #2^{10} = 1024#, e o da fila é #1024 - 1 = 1023#."],
  "pg-infinita": ["Quanto vale a soma sem fim 9 + 3 + 1 + 1/3 + …?", "#q = 1/3#. #1 - 1/3 = 2/3#. Dividir por 2/3 é multiplicar por 3 e dividir por 2: #9*3 ÷ 2 = 13,5#."],
  "pg-pa": ["Salário A: começa em R$ 2.000 e aumenta R$ 200 por ano. Salário B: começa em R$ 2.000 e aumenta 10% por ano. Depois de 2 anos, qual é maior?", "A é PA: 2.400. B é PG: #2000*1,1*1,1 = 2420#. O B já passou, pois o segundo aumento incidiu sobre 2.200."],

  /* parte 4 */
  "dif-pa": ["Qual é o 10º termo de 1, 4, 9, 16 se eu não reconhecer os quadrados e usar as diferenças?", "As diferenças são 3, 5, 7, … Até o 10º são 9 diferenças, e a última é #3 + 8*2 = 19#. A soma é #(3 + 19)*9 ÷ 2 = 99#, e #1 + 99 = 100#."],
  "dif-pg": ["Qual é o próximo termo de 4, 5, 8, 17, 44, …?", "As diferenças são 1, 3, 9, 27, uma PG de razão 3. A próxima é 81, e #44 + 81 = 125#."],
  fatores: ["Qual é o próximo termo de 1, 2, 6, 24, 120, …?", "As divisões são 2, 3, 4, 5. A próxima é 6: #120*6 = 720#."],
  revezam: ["Qual é o próximo termo de 2, 6, 7, 21, 22, 66, …?", "Vezes 3, mais 1, vezes 3, mais 1, vezes 3. Agora é a vez do “mais 1”: 67."],
  filas: ["Na sequência 10, 1, 12, 3, 14, 5, …, qual é o 21º termo?", "21 é ímpar: #(21 + 1) ÷ 2 = 11º# da primeira fila. #10 + 10*2 = 30#."],
  anteriores: ["Cada termo, a partir do terceiro, é a soma dos dois anteriores. O 3º é 9 e o 4º é 14. Qual é o 1º?", "#a_2 = 14 - 9 = 5# e #a_1 = 9 - 5 = 4#. Conferindo: 4, 5, 9, 14."],
  "ida-volta": ["Cada termo é o triplo do anterior, mais 2. O 3º termo é 53. Qual é o 1º?", "Desfaço de trás para a frente: #(53 - 2) ÷ 3 = 17# e #(17 - 2) ÷ 3 = 5#."],
  teste: ["Se o termo é múltiplo de 5, o seguinte é a quinta parte dele. Se não é, o seguinte é o termo menos 1. Começando em 102, qual é o 5º termo?", "102, 101, 100, 20, 4. O 5º é 4. O 100 é o primeiro que passa no teste."],
  quadrados: ["Qual é o 12º termo de 3, 6, 11, 18, 27, …?", "Cada um é um quadrado mais 2. #12*12 + 2 = 146#."],
  fracoes: ["Qual é o próximo termo de 1/6, 1/3, 1/2, 2/3, …?", "Em sextos: 1/6, 2/6, 3/6, 4/6. O próximo é 5/6, que não simplifica."],
  algarismos: ["Qual é o próximo termo de 21, 24, 30, 33, 39, …, se cada um é o anterior mais a soma dos algarismos dele?", "#3 + 9 = 12#, e #39 + 12 = 51#."],

  "pulos-bloco": ["Qual é o 40º termo de 5, 8, 9, 14, 17, 18, 23, …?", "Os pulos +3, +1, +5 voltam na mesma ordem e somam 9. São 39 pulos: #39 ÷ 3 = 13# blocos, sem sobra. #5 + 13*9 = 122#."],
  tabela: ["Os números naturais estão em linhas: 1; 2 e 3; 4, 5 e 6; e assim por diante. Em que linha está o 50, e em que lugar dela?", "Até a 9ª linha são #(1 + 9)*9 ÷ 2 = 45# números. O 50 está na 10ª, e #50 - 45 = 5#: é o 5º dela."],

  /* parte 5 */
  ciclo: ["Um ciclo tem 6 figuras. A 90ª figura é igual a qual das seis?", "#90 ÷ 6 = 15#, resto 0. É a última do bloco, a 6ª."],
  "vai-volta": ["Em 1, 2, 3, 2, 1, 2, 3, 2, 1, …, qual é o 50º termo?", "O bloco é 1, 2, 3, 2, com 4 termos: o 1 e o 3 são as pontas. #50 ÷ 4 = 12#, resto 2: o 50º é 2."],
  comeco: ["Na sequência P, Q, R, 1, 2, 3, 4, 1, 2, 3, 4, …, qual é o 45º elemento?", "Tiro os 3 do começo: 42. #42 ÷ 4 = 10#, resto 2. É o 2."],
  contar: ["Em A, B, A, C, D repetido, quantos A existem nos 48 primeiros?", "#48 ÷ 5 = 9#, resto 3. São #9*2 = 18# nos blocos, e o resto A, B, A traz mais 2. Total 20."],
  "soma-fixa": ["Em uma fila, a soma de quatro números vizinhos é sempre 30. O 1º é 5, o 2º é 9 e o 7º é 4. Quanto vale o 8º?", "Ciclo de 4. #7 ÷ 4# deixa resto 3, então o 3º é igual ao 7º: 4. O 4º é #30 - 5 - 9 - 4 = 12#, e o 8º é igual a ele: 12."],
  "blocos-crescem": ["Em A, B, B, C, C, C, D, D, D, D, …, qual é a 30ª letra?", "#1 + 2 + 3 + 4 + 5 + 6 + 7 = 28#. Depois da 28ª começa o bloco da 8ª letra, então a 30ª é H."],
  giro: ["Uma figura gira 60° por vez, no sentido horário. A 40ª é igual a qual das primeiras?", "#360 ÷ 60 = 6# no bloco. #40 ÷ 6 = 6#, resto 4: igual à 4ª."],
  "duas-mudancas": ["As formas seguem o ciclo :tri: :cir: :qua: :los: e as cores se alternam, escura e clara. Como é a 23ª figura?", "Forma: #23 ÷ 4 = 5#, resto 3, :qua:. Cor: 23 é ímpar, escura. É um :qua: escuro."],
  sobrepor: ["No ciclo de 4 quadros desta seção, que casas ficam pintadas ao sobrepor a 12ª e a 15ª figuras?", "#12 ÷ 4# deixa resto 0, igual à 4ª. #15 ÷ 4# deixa resto 3, igual à 3ª. Ficam pintadas as duas casas de baixo."],
  crescem: ["Triângulos com palitos, em fila, usam 3, 5, 7, … palitos. Quantos triângulos dá para formar com 41 palitos?", "#(41 - 3) ÷ 2 = 19# pulos: 20 triângulos."],
  letras: ["Qual é a próxima letra de C, F, I, L, …, no alfabeto de 26 letras?", "3, 6, 9, 12: soma 3. O próximo é 15, a letra O."],
  semana: ["Hoje é sexta-feira. Que dia da semana será daqui a 45 dias?", "#45 ÷ 7 = 6#, resto 3. Sexta mais 3 dias: segunda-feira."],

  andam: ["Em um contorno de 8 casas, uma peça sai da casa 1 e anda 3 por figura. Em que casa ela está na 11ª figura?", "São 10 pulos de 3: 30 casas. #30 ÷ 8 = 3#, resto 6. Saindo da casa 1, ando 6: casa 7."],
  dentro: ["Em três triângulos, os cantos são 6, 2, 3 com 15 no meio, 4, 5, 1 com 21 no meio e 7, 3, 2 com o meio vazio. Que número vai no meio do terceiro?", "#6*2 + 3 = 15#, e o segundo confirma: #4*5 + 1 = 21#. No terceiro, #7*3 + 2 = 23#."],
  nomes: ["Qual é a próxima letra de S, T, Q, Q, S, …?", "São as iniciais de segunda, terça, quarta, quinta e sexta. A próxima é a de sábado: S."],
  escondidos: ["Qual é o algarismo das unidades de #2^{30}#?", "2, 4, 8 e 16 terminam em 2, 4, 8 e 6, e o 32 volta ao 2. #30 ÷ 4 = 7#, resto 2: é o 4."],

  /* parte 6 */
  palavras: ["“Uma fila de cadeiras tem 9 lugares na 1ª fileira e 3 a mais em cada fileira seguinte. Qual é a primeira fileira com mais de 60 lugares?” O que ele quer, e qual é a resposta?", "Quer uma posição. #(60 - 9) ÷ 3 = 17#, exato: com 17 pulos dá 60, que não é mais de 60. Com 18 pulos, 63, na 19ª fileira."],
  traduzir: ["Uma sequência tem 40 termos. Em que posição está o antepenúltimo? E que posição é a “trigésima sétima”?", "O último é o 40º, o penúltimo é o 39º e o antepenúltimo é o 38º. Trigésima sétima é a 37ª, uma casa antes dele."],
  conferir: ["Na PA 9, 15, 21, …, alguém marcou 200 como o 33º termo. Dá para saber que está errado sem fazer a conta?", "Dá. Saio de 9, que é ímpar, e somo 6, que é par: todos os termos são ímpares. O 200 é par. O certo é #9 + 32*6 = 201#."],
};
