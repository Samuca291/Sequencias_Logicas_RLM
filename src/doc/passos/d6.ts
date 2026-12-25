import { c, cad, div, duelo, lin, tira, type Roteiros } from "./tipos";

/* Roteiros das figuras desenhadas dentro das partes 3 e 4. */
export const d6: Roteiros = {
  /* ---------------- parte 3 ---------------- */
  "Cada ponto se abre em dois": [
    {
      t: "Multiplicar a linha por 2",
      pq: "Cada pessoa da linha avisa 2. Então a linha de baixo tem o dobro de pontos, qualquer que seja o tamanho da linha de cima.",
      v: [c("3{pontos na linha} * 2{cada um avisa} = 6{pontos na linha de baixo}")],
    },
    {
      t: "Repetir com a linha inteira",
      pq: "Quem multiplica é a linha toda, e não só quem acabou de entrar. Por isso o crescimento acelera.",
      v: [cad(3, "*2 *2 *2", { alvo: [] })],
    },
    {
      t: "Comparar diferença com divisão",
      pq: "Para decidir entre PA e PG eu faço os dois testes. A diferença muda de um pulo para outro. A divisão dá sempre 2. O que se repete é a razão.",
      v: [c("6 - 3 = 3{1ª diferença}"), c("12 - 6 = 6{2ª diferença: mudou}"), c("6 / 3 = 2{1ª divisão}"), c("12 / 6 = 2{2ª divisão: repetiu}")],
    },
  ],
  "A razão é o que fica, e não o que entrou ou saiu": [
    {
      t: "Aumento: somar ao 100%",
      pq: "Aumentar 20% é ficar com os 100% que já havia e mais 20%. O multiplicador é o total que fica, escrito como número decimal.",
      v: [c("(100{o que já havia} + 20{o aumento}) / 100 = 1,2{a razão}")],
    },
    {
      t: "Perda: tirar do 100%",
      pq: "Perder 20% é ficar com 80%. O multiplicador é o que ficou. O 0,20 calcula só o pedaço que saiu.",
      v: [c("(100{o que havia} - 20{a perda}) / 100 = 0,8{a razão}"), duelo(["500 * 0,20 = 100", "Achei quanto saiu, e não quanto ficou."], ["500 * 0,80 = 400", "Achei o valor depois da perda."])],
    },
  ],
  "No 2º mês empatam, no 3º se separam": [
    {
      t: "Somar R$ 50 por mês",
      pq: "Um valor fixo em reais entra igual todo mês. Somar sempre o mesmo é PA.",
      v: [cad(100, "+50 +50", { sob: ["1º mês", "2º mês", "3º mês"], alvo: [] })],
    },
    {
      t: "Somar 50% por mês",
      pq: "Uma porcentagem é calculada sobre o valor do mês anterior, que já cresceu. O pedaço que entra aumenta junto. Multiplicar sempre pelo mesmo é PG.",
      v: [cad(100, "*1,5 *1,5", { sob: ["1º mês", "2º mês", "3º mês"], alvo: [] }), c("0,5{os 50%} * 150{o 2º mês} = 75{o que entra no 3º mês}")],
    },
    {
      t: "Testar até o 3º termo",
      pq: "No 2º mês as duas contas dão 150, pois 50% de 100 é exatamente 50. A diferença só aparece no pulo seguinte.",
      v: [c("150 + 50 = 200{o 3º mês, com R$ 50}"), c("150 * 1,5 = 225{o 3º mês, com 50%}")],
    },
  ],
  "Comparo a razão com 1, e olho o sinal": [
    {
      t: "Comparar com 1",
      pq: "Multiplicar por 1 não muda nada. Acima de 1 o termo cresce. Entre 0 e 1 ele encolhe, porém uma parte de um número positivo continua positiva: a fila se aproxima de zero sem chegar.",
      v: [cad(8, "*2 *2", { leg: "Razão 2: cresce", alvo: [] }), cad(8, "*1/2 *1/2", { leg: "Razão 1/2: encolhe", alvo: [] })],
    },
    {
      t: "Olhar o sinal",
      pq: "Razão negativa troca o sinal em todo pulo, e os termos se alternam entre positivos e negativos. O tamanho deles continua seguindo a comparação com 1.",
      v: [cad(8, "*-2 *-2", { leg: "Razão −2: alterna o sinal e cresce em tamanho", alvo: [] })],
    },
  ],
  "O expoente conta os pulos": [
    {
      t: "Separar o 1º termo",
      pq: "O 1º termo é o ponto de partida e aparece uma vez em cada termo. Os pulos é que se repetem, e só eles entram na potência.",
      v: [lin([["3", "1º termo: nenhum pulo"], ["3 * 2", "2º termo: um pulo"], ["3 * 2 * 2", "3º termo: dois pulos"]])],
    },
    {
      t: "Contar os pulos",
      pq: "Cada pulo multiplica por 2 mais uma vez. A quantidade de vezes é a posição menos 1, e multiplicar o mesmo número várias vezes é uma potência.",
      v: [c("5{a posição|p} - 1{o 1º termo não pulou} = 4{pulos: o expoente}")],
    },
    {
      t: "Fazer a potência antes",
      pq: "O expoente pertence só ao 2. Primeiro eu resolvo a potência, e depois multiplico pelo 3.",
      v: [c("3{o 1º termo} * 2{a razão|r}^4{pulos|p} = 48{o 5º termo}"), duelo(["(3 * 2)^{4} = 1.296", "Multipliquei antes e elevei o 6. O expoente pegou o 3 junto."], ["3 * 2^{4} = 48", "Elevei só o 2 e depois multipliquei."])],
    },
  ],
  "Divido o tempo, e o que sai já são os pulos": [
    {
      t: "Transformar tempo em pulos",
      pq: "Cada dobra leva 20 minutos. Em 120 minutos cabem 6 dobras. Esse número já é a quantidade de pulos.",
      v: [c("120{minutos ao todo} / 20{minutos por dobra} = 6{pulos}")],
    },
    {
      t: "Andar os 6 pulos",
      pq: "A quantidade inicial é 5, e cada pulo dobra. Seis dobras multiplicam por 2 seis vezes.",
      v: [c("5{no minuto 0} * 2{a razão|r}^6{pulos|p} = 320{no minuto 120}")],
    },
    {
      t: "Não tirar 1",
      pq: "O “menos 1” transforma posição em pulos. Aqui o enunciado já deu pulos, pelo tempo. O minuto 0 é a 1ª caixa, e o minuto 120 é a 7ª.",
      v: [c("6{pulos|p} + 1{a caixa do minuto 0} = 7{a posição do 320}")],
      cuidado: "Tirar 1 do 6 daria 5 * 2^{5} = 160, que é a quantidade aos 100 minutos.",
    },
  ],
  "A perda também encolhe": [
    {
      t: "Achar o multiplicador",
      pq: "Perder 20% é ficar com 80%. Todo ano o valor é multiplicado por 0,8.",
      v: [c("10.000{valor inicial} * 0,8{fica com 80%|r} = 8.000{depois de 1 ano}")],
    },
    {
      t: "Ver a perda diminuir",
      pq: "Os 20% saem do valor do começo de cada ano. Como o valor vai caindo, o pedaço que sai também cai.",
      v: [c("0,2 * 10.000 = 2.000{perda no 1º ano}"), c("0,2 * 8.000 = 1.600{perda no 2º ano}"), c("0,2 * 6.400 = 1.280{perda no 3º ano}")],
    },
    {
      t: "Contar os pulos e fechar",
      pq: "“Depois de 3 anos” já são 3 pulos. O valor inicial é multiplicado por 0,8 três vezes.",
      v: [c("10.000{valor inicial} * 0,8{a razão|r}^3{anos|p} = 5.120{depois de 3 anos}"), duelo(["10.000 * 0,4 = 4.000", "Somei 20% três vezes e tirei 60% de uma vez só."], ["10.000 * 0,8^{3} = 5.120", "Tirei 20% do que havia em cada ano."])],
    },
  ],
  "Divido as pontas e procuro quem, três vezes, dá aquilo": [
    {
      t: "Contar os pulos",
      pq: "Entre a 2ª e a 5ª posição, os pulos são a diferença das posições.",
      v: [tira("6 _ _ 162", { pos: [2, 3, 4, 5], alvo: [0, 3] }), c("5{posição final|p} - 2{posição inicial|p} = 3{pulos}")],
    },
    {
      t: "Dividir as pontas",
      pq: "Na PG os pulos multiplicam. Para saber por quanto os 3 pulos juntos multiplicaram, eu divido a ponta final pela inicial.",
      v: [c("162{o 5º termo} / 6{o 2º termo} = 27{os 3 pulos juntos}")],
      cuidado: "Subtrair, 162 − 6 = 156, e repartir por 3 trata a fila como PA.",
    },
    {
      t: "Achar o número que se repete",
      pq: "A razão é o número que, usado 3 vezes na multiplicação, dá 27. Eu testo os pequenos e depois preencho as vazias para conferir.",
      v: [c("3 * 3 * 3 = 27{achei: a razão é 3}"), cad(6, "*3 *3 *3", { alvo: [0, 3] })],
    },
  ],
  "Divido até chegar a 1 e conto as divisões": [
    {
      t: "Dividir por 2 e contar os arcos",
      pq: "Para saber qual potência de 2 é o 512, eu divido por 2 até chegar em 1. Cada divisão desfaz uma multiplicação por 2, então o número de divisões é o expoente.",
      v: [cad(512, "/2 /2 /2 /2", { alvo: [], leg: "As quatro primeiras divisões. Faltam mais cinco até o 1." })],
    },
    {
      t: "Ler o resultado",
      pq: "Foram 9 divisões exatas até o 1. Então o 512 é o 2 multiplicado por ele mesmo 9 vezes.",
      v: [c("2^9{as divisões que eu contei|p} = 512{nove fatores 2}")],
    },
    {
      t: "Saber quando não é potência",
      pq: "Se alguma divisão deixasse resto antes de chegar em 1, o número teria outro fator além do 2. Ele não seria potência de 2 e não estaria na PG.",
      v: [cad(48, "/2 /2 /2 /2", { leg: "Um que não é: o 48 para no 3, que é ímpar" })],
    },
  ],
  "A mesma quantidade de quadradinhos em duas formas": [
    {
      t: "Ver o que cada vizinho fez",
      pq: "Em três termos seguidos de PG, o da esquerda é o do meio dividido pela razão, e o da direita é o do meio multiplicado por ela.",
      v: [c("12{o do meio} / 3{a razão|r} = 4{o da esquerda}"), c("12{o do meio} * 3{a razão|r} = 36{o da direita}")],
    },
    {
      t: "Comparar as duas áreas",
      pq: "Dividir um lado por 3 e multiplicar o outro por 3 não muda a área. O retângulo dos vizinhos e o quadrado do meio têm a mesma quantidade de quadradinhos.",
      v: [c("4 * 36 = 144{o retângulo}"), c("12 * 12 = 144{o quadrado}")],
    },
    {
      t: "Achar o do meio pelos vizinhos",
      pq: "Se eu só tenho os vizinhos, multiplico os dois e procuro o número que, vezes ele mesmo, dá esse produto. É a raiz quadrada.",
      v: [lin([["meio * meio = 4 * 36", "o quadrado do meio é o produto dos vizinhos"], ["meio * meio = 144", "fiz a multiplicação"], ["meio = 12", "pois 12 * 12 = 144"]])],
    },
  ],
  "Três vazias, quatro vãos, quatro vezes a mesma razão": [
    {
      t: "Contar caixas e vãos",
      pq: "Três termos inseridos e as duas pontas formam 5 caixas. Entre 5 caixas há 4 vãos.",
      v: [tira("2 _ _ _ 162", { pos: true, alvo: [0, 4] }), c("3{as vazias} + 2{as pontas} - 1 = 4{vãos}")],
    },
    {
      t: "Achar a razão",
      pq: "Os 4 pulos juntos multiplicam por 81. A razão é o número que, usado 4 vezes na multiplicação, dá esse resultado.",
      v: [c("162 / 2 = 81{os 4 pulos juntos}"), c("3 * 3 * 3 * 3 = 81{a razão é 3}")],
    },
    {
      t: "Preencher e ler a palavra “positivos”",
      pq: "Com quantidade par de pulos, o −3 também daria 81, pois os sinais se cancelam dois a dois. A palavra “positivos” no enunciado tira essa segunda resposta.",
      v: [cad(2, "*3 *3 *3 *3", { alvo: [0, 4] }), c("(-3)^4 = 81{o −3 também serviria}")],
    },
  ],
  "Multiplico tudo por 2 e quase tudo se cancela": [
    {
      t: "Escrever a soma dobrada embaixo",
      pq: "Multiplicar a soma pela razão transforma cada termo no seguinte. Alinhando termo igual embaixo de termo igual, a linha de baixo fica deslocada uma casa.",
      v: [lin([["S = 3 + 6 + 12 + 24 + 48", "a soma que eu quero"], ["2S = 6 + 12 + 24 + 48 + 96", "cada termo dobrado"]])],
    },
    {
      t: "Subtrair uma da outra",
      pq: "O 6, o 12, o 24 e o 48 aparecem nas duas linhas e se cancelam. Sobram o 96, que só existe embaixo, e o 3, que só existe em cima.",
      v: [lin([["2S − S = 96 − 3", "ficou só o que não tem par"]])],
    },
    {
      t: "Ler o resultado",
      pq: "2S menos S é um S só. O 96 é o termo que viria depois do último, e por isso a regra da soma usa o expoente n, e não n − 1.",
      v: [c("96{o termo depois do último} - 3{o 1º termo} = 93{a soma}"), c("3{o 1º termo} * 2{a razão|r}^5{cinco termos somados|p} = 96{o termo depois do último}")],
      ok: "Somando na ordem: 3 + 6 + 12 + 24 + 48 = 93.",
    },
  ],
  "A soma encosta e não passa": [
    {
      t: "Pintar metade do que falta",
      pq: "Cada pedaço pintado é metade do que ainda está em branco. Depois de pintar, sempre sobra a outra metade. O total pintado cresce, chega cada vez mais perto do inteiro e nunca passa.",
      v: [cad("1/2", "+1/4 +1/8 +1/16", { leg: "O total pintado do quadrado, depois de cada pedaço", alvo: [] })],
    },
    {
      t: "Andar metade da distância",
      pq: "Na reta, os pulos são 12, 6, 3 e 1,5. Cada um anda metade do que falta para o 24, então sempre resta a outra metade por andar.",
      v: [cad(0, "+12 +6 +3 +1,5", { alvo: [] })],
    },
    {
      t: "Usar a regra do limite",
      pq: "Quando a razão fica entre −1 e 1, a soma de infinitos termos tem um limite: o 1º termo dividido por 1 menos a razão.",
      v: [c("12{o 1º termo} / (1 - 0,5{a razão|r}) = 24{o limite da soma}")],
    },
  ],
  "Começo pela fila que tem mais coisa preenchida": [
    {
      t: "Escolher por onde começar",
      pq: "Uma fila com duas pontas conhecidas me deixa achar o que está no meio. Uma fila só com o começo não deixa. Eu resolvo primeiro a que tem mais dados.",
      v: [lin([["PG: 2, x, 18", "duas pontas conhecidas: dá para achar o x"], ["PA: 2, x, …", "só o começo: preciso do x primeiro"]])],
    },
    {
      t: "Achar o x na PG",
      pq: "Em três termos de PG, o do meio vezes ele mesmo é o produto dos vizinhos.",
      v: [c("2 * 18 = 36{o x vezes o x}"), c("6 * 6 = 36{então o x é 6}")],
      cuidado: "O −6 vezes ele mesmo também dá 36. Como os termos são positivos, fica só o 6.",
    },
    {
      t: "Levar o x para a PA",
      pq: "Com o x, a PA passa a ter dois termos seguidos, 2 e 6. A diferença deles é a razão, e o 3º termo é mais um pulo.",
      v: [c("6{o x} - 2{o 1º termo} = 4{a razão da PA}"), c("6{o x} + 4{a razão|r} = 10{o 3º termo da PA}")],
    },
  ],

  /* ---------------- parte 4 ---------------- */
  "Um pulo em cima, outro embaixo": [
    {
      t: "Anotar os pulos de baixo",
      pq: "A fila sobe muito e desce pouco, alternando. Quando dois tipos de pulo se revezam, eu escrevo um tipo de cada lado para não misturar.",
      v: [c("6 - 1 = 5{o 3º termo}"), c("10 - 1 = 9{o 5º termo}"), c("18 - 1 = 17{o 7º termo}")],
    },
    {
      t: "Anotar os pulos de cima",
      pq: "Os outros pulos são sempre o dobro. Separadas, as duas regras são simples.",
      v: [c("3 * 2 = 6{o 2º termo}"), c("5 * 2 = 10{o 4º termo}"), c("9 * 2 = 18{o 6º termo}")],
    },
    {
      t: "Ver de quem é a vez",
      pq: "Os pulos se revezam: dobra, tira 1, dobra, tira 1. O último pulo escrito foi “tira 1”, então o próximo é “dobra”.",
      v: [cad(9, "*2 -1 *2", { leg: "O fim da fila, com os pulos se revezando" })],
    },
  ],
  "Separo as filas e dou um lugar novo a cada termo": [
    {
      t: "Pintar uma posição sim, uma não",
      pq: "Uma fila que sobe e desce sem parar costuma ser duas filas encaixadas. Separando pelas posições ímpares e pares, cada uma mostra a sua regra.",
      v: [tira("2 50 5 45 8 40", { pos: true, alvo: [1, 3, 5] })],
    },
    {
      t: "Ler a fila clara",
      pq: "Nas posições ímpares estão 2, 5, 8: PA de razão 3. Dentro dessa fila, cada termo ganha um lugar novo: 1º, 2º, 3º.",
      v: [cad(2, "+3 +3", { sob: ["1º da fila", "2º da fila", "3º da fila"], alvo: [] }), c("(5{posição na sequência|p} + 1) / 2 = 3{lugar na fila clara}")],
    },
    {
      t: "Ler a fila escura",
      pq: "Nas posições pares estão 50, 45, 40: PA de razão −5. Na conta do termo geral entra o lugar do termo dentro da fila dele, e não a posição na sequência toda.",
      v: [cad(50, "-5 -5", { sob: ["1º da fila", "2º da fila", "3º da fila"], alvo: [] }), c("6{posição na sequência|p} / 2 = 3{lugar na fila escura}")],
    },
  ],
  "Em linhas de 3, cada coluna é uma fila": [
    {
      t: "Escrever as posições em linhas",
      pq: "Quando três filas se revezam, as posições 1, 4, 7, … são de uma, as 2, 5, 8, … de outra, e as 3, 6, 9, … da terceira. Em linhas de 3, cada coluna é uma fila.",
      v: [tira("1 2 3 4 5 6 7 8 9", { corte: [2, 5], alvo: [2, 5, 8], leg: "Cada trio é uma linha. Em amarelo, quem fecha a linha: os múltiplos de 3." })],
    },
    {
      t: "Dividir a posição por 3",
      pq: "O quociente conta as linhas que já fecharam, e o resto diz quantas casas eu ando na linha seguinte.",
      v: [div(40, 3, "linhas fechadas", "é a 1ª coluna", { un: "a posição" })],
    },
    {
      t: "Dar o lugar novo",
      pq: "Com resto, a posição está na linha seguinte às que fecharam. O número dessa linha é o lugar do termo dentro da coluna dele.",
      v: [c("13{linhas fechadas|p} + 1{a linha em que entrou} = 14{o lugar na 1ª coluna}")],
    },
  ],
  "Os dois da esquerda fazem o da direita": [
    {
      t: "Somar os dois de trás",
      pq: "Aqui o pulo não é fixo: cada termo é a soma dos dois anteriores. Por isso a fila precisa de dois termos dados para começar.",
      v: [c("1{o 1º} + 1{o 2º} = 2{o 3º}"), c("1{o 2º} + 2{o 3º} = 3{o 4º}")],
    },
    {
      t: "Escorregar uma casa",
      pq: "A mesma conta anda uma casa por vez. O par que soma é sempre o dos dois últimos termos escritos.",
      v: [c("5 + 8 = 13{o último escrito}"), c("8{o penúltimo} + 13{o último} = 21{o próximo}")],
    },
  ],
  "Na volta, a última operação é desfeita primeiro": [
    {
      t: "Escrever a ida",
      pq: "A regra faz duas coisas com o termo, em ordem: dobra e depois tira 3. Eu anoto a ordem, pois a volta depende dela.",
      v: [cad(11, "*2 -3", { sob: ["o termo", "dobrou", "tirou 3"] })],
    },
    {
      t: "Desfazer de trás para a frente",
      pq: "Para voltar, eu desfaço primeiro o que foi feito por último. O contrário de tirar 3 é somar 3, e o contrário de dobrar é dividir por 2.",
      v: [cad(19, "+3 /2", { sob: ["o termo dado", "devolvi o 3", "desfiz o dobro"] })],
    },
    {
      t: "Ver o erro de trocar a ordem",
      pq: "O número do meio do caminho, 22, precisa aparecer na ida e na volta. Se ele não aparece, a ordem está trocada.",
      v: [duelo(["19 ÷ 2 = 9,5", "Desfiz o dobro antes de devolver o 3. O 9,5 nem está no caminho."], ["(19 + 3) ÷ 2 = 11", "Devolvi o 3 e só depois dividi."])],
    },
  ],
  "O que entra em cada etapa": [
    {
      t: "Contar o que entra nos quadrados",
      pq: "Para passar de um quadrado ao seguinte entram uma coluna e uma linha novas, que dividem o ponto do canto. Por isso o que entra é sempre ímpar: 3, 5, 7.",
      v: [cad(1, "+3 +5 +7", { sob: ["1 por 1", "2 por 2", "3 por 3", "4 por 4"], alvo: [] }), c("2{a coluna nova} + 2{a linha nova} + 1{o canto, uma vez só} = 5{o que entra no 3 por 3}")],
    },
    {
      t: "Contar o que entra nos triangulares",
      pq: "No triângulo entra uma linha embaixo, com um ponto a mais que a linha anterior. O número triangular é a soma 1 + 2 + 3 + … até a posição.",
      v: [cad(1, "+2 +3 +4", { alvo: [] }), c("(1 + 4) * 4{parcelas|p} / 2 = 10{o 4º triangular}")],
    },
  ],
  "Mesma divisão para todos, e a regra aparece": [
    {
      t: "Notar o que os denominadores escondem",
      pq: "Frações com denominadores diferentes estão cortadas em pedaços de tamanhos diferentes. Enquanto os pedaços não forem iguais, eu não consigo comparar uma com a outra.",
      v: [lin([["1/4, 1/2, 3/4, 1", "como a banca escreveu: frações simplificadas"], ["1/4, 2/4, 3/4, 4/4", "as mesmas, todas em quartos"]])],
    },
    {
      t: "Contar as partes pintadas",
      pq: "Com todas em quartos, basta ler os numeradores: 1, 2, 3, 4. É uma PA, e cada pulo é um quarto.",
      v: [cad("1/4", "+1/4 +1/4 +1/4 +1/4", { leg: "A fila, de um quarto em um quarto" })],
      ok: "Meio é o mesmo que dois quartos, e 1 inteiro é o mesmo que quatro quartos. Por isso a fila da banca e a minha são a mesma.",
    },
  ],
};
