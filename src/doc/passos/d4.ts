import { c, cad, div, lin, tira, type Roteiros } from "./tipos";

/* Roteiros das figuras de figurasPadroes.tsx. */
export const d4: Roteiros = {
  "Tiro pedaços fáceis até sobrar menos que 7": [
    {
      t: "Tirar o primeiro pedaço",
      pq: "Dividir por 7 é descobrir quantos setes cabem. Eu não preciso achar todos de uma vez: tiro um múltiplo de 7 que sei de cabeça e que cabe em 2.026, e continuo com o que sobrou.",
      v: [c("7 * 200 = 1.400{um múltiplo de 7 que cabe}"), c("2.026 - 1.400 = 626{o que sobrou}")],
    },
    {
      t: "Repetir com o que sobrou",
      pq: "O que sobrou ainda é maior que 7, então ainda cabem setes. Eu repito a mesma ideia, com pedaços menores.",
      v: [c("626 - 7 * 80 = 66{o que sobrou depois de tirar 560}"), c("66 - 7 * 9 = 3{o que sobrou depois de tirar 63}")],
    },
    {
      t: "Parar e conferir",
      pq: "Quando o que sobra é menor que 7, não cabe mais nenhum sete: esse é o resto. O quociente é a soma dos pedaços que eu tirei.",
      v: [c("200 + 80 + 9 = 289{o quociente}"), c("289{o quociente|p} * 7 + 3{o resto|r} = 2.026{o número do começo}")],
      ok: "A conferência voltou para 2.026. Se voltasse para outro número, algum pedaço estaria errado.",
    },
  ],
  "A coluna cresce até furar a linha dos 500": [
    {
      t: "Marcar a linha e acumular",
      pq: "A pergunta é sobre o total guardado, e não sobre o depósito da semana. O total de uma semana é o total da anterior mais o depósito novo. Eu marco os 500 e vou subindo até furar.",
      v: [cad(270, "+55 +60 +65", { sob: ["até a 9ª", "10ª semana", "11ª", "12ª"], leg: "O total guardado. O pulo é o depósito da semana." })],
    },
    {
      t: "Testar a 12ª semana",
      pq: "Na 12ª o total chegou a 450. Para furar a linha ainda faltam 50, então ela não serve.",
      v: [c("500{a linha} - 450{o total na 12ª} = 50{ainda falta}")],
    },
    {
      t: "Testar a 13ª semana",
      pq: "O depósito da 13ª é 5 a mais que o da 12ª: 70. Ele cobre os 50 que faltavam, e o total passa da linha pela primeira vez.",
      v: [c("65{depósito da 12ª} + 5{a razão|r} = 70{depósito da 13ª}"), c("450{o total na 12ª} + 70{depósito da 13ª} = 520{o total na 13ª}")],
      cuidado: "A resposta é a semana, 13, e não o valor, 520. Voltando ao enunciado: ele perguntou quando, e não quanto.",
    },
  ],
  "Dois negativos se desfazem": [
    {
      t: "Ver o sinal trocar a cada pulo",
      pq: "Multiplicar por um número negativo troca o sinal. Um pulo deixa negativo. O pulo seguinte multiplica negativo por negativo, e o sinal volta a ser positivo.",
      v: [cad(1, "*-2 *-2 *-2", { alvo: [] })],
    },
    {
      t: "Ler o sinal pela posição",
      pq: "O sinal depende de quantos pulos foram dados. Quantidade par de pulos desfaz todas as trocas. Quantidade ímpar deixa uma troca sobrando. A posição par tem sempre quantidade ímpar de pulos, pois os pulos são a posição menos 1.",
      v: [c("10{a posição|p} - 1{o 1º termo não pulou} = 9{pulos: quantidade ímpar}"), c("1{o 1º termo} * (-2{a razão|r})^9{pulos|p} = -512{o 10º termo}")],
    },
    {
      t: "Conferir de onde a fila parte",
      pq: "A regra “posição par é negativa” saiu de um 1º termo positivo. O sinal de cada termo é o sinal do 1º, trocado uma vez por pulo. Se o 1º for negativo, tudo se inverte.",
      v: [cad("-1", "*-2 *-2 *-2", { leg: "A mesma razão, abrindo em −1", alvo: [] })],
    },
  ],
  "O 333 cai entre duas potências de 2": [
    {
      t: "Cercar o número com potências",
      pq: "O termo é 3 vezes uma potência de 2. Para ele passar de 1.000, a potência precisa passar de 333, pois 3 vezes 333 ainda dá 999. Eu escrevo as potências de 2 até uma passar disso.",
      v: [c("3 * 333 = 999{ainda não chega a 1.000}"), cad(64, "*2 *2 *2", { sob: ["2^6", "2^7", "2^8", "2^9"], leg: "As potências de 2, dobrando até passar de 333" })],
    },
    {
      t: "Escolher a de cima",
      pq: "O número de pulos é inteiro: não existe meio pulo. Entre 256, que não chega, e 512, que passa, eu fico com a que passa. Ela é 2 elevado a 9, ou seja, 9 pulos.",
      v: [c("3 * 256{2 elevado a 8} = 768{não chega a 1.000}"), c("3 * 512{2 elevado a 9} = 1.536{passa de 1.000}")],
    },
    {
      t: "Passar de pulos para posição",
      pq: "9 pulos saindo do 1º termo levam à 10ª posição, pois o 1º termo não pulou.",
      v: [c("9{pulos|p} + 1{o 1º termo não pulou} = 10{a posição}"), c("3{o 1º termo} * 2{a razão|r}^9{pulos|p} = 1.536{o 10º termo}")],
      cuidado: "Responder 9 é entregar os pulos no lugar da posição.",
    },
  ],
  "Três pulos diferentes que voltam na mesma ordem": [
    {
      t: "Escrever todos os pulos",
      pq: "Os pulos não são iguais, então não é PA. Eu escrevo a fila dos pulos e procuro repetição nela. O bloco é o trecho inteiro que volta na mesma ordem.",
      v: [cad(4, "+3 +1 +5 +3 +1 +5", { alvo: [0, 3, 6] })],
      cuidado: "Ver um +3 de novo não fecha o bloco. Eu espero o trio +3, +1, +5 aparecer inteiro pela segunda vez.",
    },
    {
      t: "Somar um bloco",
      pq: "Três pulos seguidos, um de cada tipo, somam sempre o mesmo. Então quem abre cada bloco forma uma PA, e nela eu posso usar o termo geral.",
      v: [c("3 + 1 + 5 = 9{um bloco de pulos}"), cad(4, "+9 +9", { sob: ["abre o 1º bloco", "abre o 2º", "abre o 3º"], alvo: [] })],
    },
  ],
  "49 pulos viram 16 blocos e 1 pulo solto": [
    {
      t: "Contar os pulos e agrupar",
      pq: "Do 1º ao 50º termo são 49 pulos, pois o 1º termo não pulou. Os pulos vêm em blocos de 3, então eu divido 49 por 3.",
      v: [c("50{a posição pedida|p} - 1{o 1º termo não pulou} = 49{pulos}"), div(49, 3, "blocos inteiros", "pulo solto", { un: "pulos" })],
      cuidado: "Dividir 50 por 3 conta um pulo a mais. Quem se divide em blocos são os pulos, e não os termos.",
    },
    {
      t: "Somar os blocos inteiros",
      pq: "Cada bloco inteiro soma 9, que já é o +3, o +1 e o +5 juntos. Dezesseis blocos somam 16 vezes isso.",
      v: [c("16{blocos inteiros|p} * 9{cada bloco|r} = 144{o que os blocos somam}")],
    },
    {
      t: "Somar o pulo solto e fechar",
      pq: "Depois de 16 blocos inteiros, a contagem dos pulos recomeça. O pulo que sobrou é o primeiro da lista, o +3.",
      v: [c("4{o 1º termo} + 144{os 16 blocos} + 3{o pulo solto|r} = 151{o 50º termo}")],
      ok: "Testando em pequeno: o 5º termo tem 4 pulos, ou seja, 1 bloco e 1 pulo solto. 4 + 9 + 3 = 16, que é o 5º da fila.",
    },
  ],
  "Para andar para trás, eu subtraio": [
    {
      t: "Desfazer a soma",
      pq: "A regra para a frente é: um termo é a soma dos dois anteriores. Então o 4º mais o 5º dá o 6º. Se eu tenho o 5º e o 6º, o 4º é o que falta para completar a soma.",
      v: [lin([["4º + 5º = 6º", "a regra, para a frente"], ["4º + 19 = 31", "com os dois termos que eu tenho"]]), c("31{o 6º} - 19{o 5º} = 12{o 4º}")],
    },
    {
      t: "Descer uma casa e repetir",
      pq: "A cada termo novo eu repito a mesma subtração, com os dois que estão mais à esquerda: o da direita menos o do meio.",
      v: [c("19{o 5º} - 12{o 4º} = 7{o 3º}"), c("12{o 4º} - 7{o 3º} = 5{o 2º}"), c("7{o 3º} - 5{o 2º} = 2{o 1º}")],
    },
    {
      t: "Conferir na ida",
      pq: "Andar para trás é onde mais se erra. A conferência é refazer a fila para a frente, com a regra original, e ver se ela chega aos dois termos dados.",
      v: [c("2 + 5 = 7{o 3º}"), c("5 + 7 = 12{o 4º}"), c("7 + 12 = 19{o 5º}"), c("12 + 19 = 31{o 6º}")],
    },
  ],
  "O que está dentro do “dobro”?": [
    {
      t: "Dobro do anterior, menos 3",
      pq: "“O dobro do anterior” pega só o termo anterior. O “menos 3” vem depois, fora do dobro. A multiplicação já vem antes da subtração, então não preciso de parênteses.",
      v: [c("2 * 5{o anterior} - 3 = 7{o próximo termo}")],
    },
    {
      t: "Dobro da diferença",
      pq: "“O dobro da diferença” pega a subtração inteira. Para a subtração acontecer antes da multiplicação, eu a fecho em parênteses.",
      v: [c("2 * (5{o anterior} - 3) = 4{o próximo termo}")],
      cuidado: "As duas frases usam as mesmas palavras, dobro, anterior e 3, e dão 7 e 4. Eu sublinho o que vem logo depois de “dobro de”.",
    },
  ],
  "Quem muda a conta é o número, e não a vez": [
    {
      t: "Anotar o que cada pulo fez",
      pq: "Primeiro eu só registro: de cada termo para o seguinte, o que aconteceu? Às vezes saiu 1, às vezes dividiu por 3. A lista de pulos não tem bloco que se repita, então a regra não depende da vez.",
      v: [cad(56, "-1 -1 /3 /3 /3 -1", { alvo: [] })],
    },
    {
      t: "Procurar o que os divididos têm em comum",
      pq: "Se a vez não explica, o próprio número deve explicar. Eu separo os termos que foram divididos por 3 e pergunto o que só eles têm. Os três são múltiplos de 3.",
      v: [c("54 / 3 = 18{divisão exata}"), c("18 / 3 = 6{divisão exata}"), c("6 / 3 = 2{divisão exata}")],
    },
    {
      t: "Testar nos outros",
      pq: "Uma regra só serve se explicar também os casos do outro lado. Os termos que perderam 1 não podem ser múltiplos de 3.",
      v: [lin([["56", "5 + 6 = 11, que não é múltiplo de 3: tira 1"], ["55", "5 + 5 = 10, que não é múltiplo de 3: tira 1"], ["2", "não é múltiplo de 3: tira 1"]])],
      ok: "A regra ficou assim: se o termo é múltiplo de 3, divido por 3. Se não é, tiro 1. Ela explica os seis pulos.",
    },
  ],
  "Três vizinhos do quadrado, todos na posição 4": [
    {
      t: "Comparar com os quadrados",
      pq: "Quando as diferenças sobem de 2 em 2, a fila é parente dos quadrados 1, 4, 9, 16. Eu escrevo o quadrado da posição e vejo quanto sobrou ou faltou em cada fila.",
      v: [c("4{a posição|p} * 4{a posição|p} = 16{o quadrado}"), c("17 - 16 = 1{sobrou 1 na 1ª fila}"), c("15 - 16 = -1{faltou 1 na 2ª fila}"), c("20 - 16 = 4{sobrou 4 na 3ª fila}")],
    },
    {
      t: "Ler o que sobrou",
      pq: "Se sobra ou falta sempre o mesmo número, a regra é o quadrado mais ou menos esse número. Se o que sobra é a própria posição, sobrou um lado inteiro: o quadrado virou um retângulo de 4 por 5.",
      v: [c("4 * 4 + 1 = 17{quadrado mais 1}"), c("4 * 4 - 1 = 15{quadrado menos 1}"), c("4 * 4 + 4{um lado a mais} = 20{o mesmo que 4 vezes 5}")],
      ok: "Testando a 3ª fila em outra posição: na posição 3, 3 * 4 = 12, e o 3º termo dela é 12.",
    },
  ],
  "Riscando quem tem outro divisor": [
    {
      t: "Começar pelo 2",
      pq: "Primo é o número que tem exatamente dois divisores: o 1 e ele mesmo. Todo par maior que 2 tem também o 2 como divisor, então sai. O 2 fica, pois os divisores dele são só 1 e 2.",
      v: [tira("2 3 4 5 6 7 8 9 10", { risca: [2, 4, 6, 8], alvo: [0] })],
    },
    {
      t: "Passar para o 3 e o 5",
      pq: "O próximo que sobrou é o 3. Ele fica, e os múltiplos dele saem. Cada primo começa a derrubar no quadrado dele, pois os múltiplos menores já caíram por um primo menor.",
      v: [c("3 * 3 = 9{o primeiro que o 3 derruba}"), c("5 * 5 = 25{o primeiro que o 5 derruba}"), c("7 * 7 = 49{passou de 30: o 7 não derruba ninguém}")],
    },
    {
      t: "Ler quem sobrou",
      pq: "Quem não foi riscado não tem divisor além do 1 e dele mesmo. Até 30 sobram dez primos. O 1 fica de fora, pois tem um divisor só.",
      v: [tira("2 3 5 7 11 13 17 19 23 29", { pos: true })],
      cuidado: "O 1 não é primo, e o 2 é. São os dois que mais derrubam em prova.",
    },
  ],
  "Uma fração, duas filas": [
    {
      t: "Ler só os numeradores",
      pq: "Uma sequência de frações são duas sequências empilhadas. Tapando a parte de baixo, sobra 1, 2, 3, 4: cada numerador é a própria posição.",
      v: [cad(1, "+1 +1 +1", { alvo: [] }), c("1{o 1º de cima} + 9{pulos|p} * 1{a razão|r} = 10{o 10º de cima}")],
    },
    {
      t: "Ler só os denominadores",
      pq: "Tapando a parte de cima, sobra 3, 5, 7, 9. É uma PA de razão 2, e o 10º fica a 9 pulos do primeiro.",
      v: [cad(3, "+2 +2 +2", { alvo: [] }), c("3{o 1º de baixo} + 9{pulos|p} * 2{a razão|r} = 21{o 10º de baixo}")],
    },
    {
      t: "Montar a fração",
      pq: "Cada fila foi resolvida sozinha, com a própria razão. No fim eu só empilho os dois resultados: o de cima sobre o de baixo.",
      v: [lin([["10º de cima", "10"], ["10º de baixo", "21"], ["10º termo", "10 sobre 21"]])],
      cuidado: "Somar ou subtrair o de cima com o de baixo não leva a nada. As duas filas não conversam entre si.",
    },
  ],
  "Eu leio o 1211 em voz alta": [
    {
      t: "Agrupar os iguais encostados",
      pq: "A regra descreve o termo anterior, da esquerda para a direita. Só entram no mesmo grupo algarismos iguais que estejam encostados. O 1 do começo e os dois 1 do fim estão separados pelo 2, então são grupos diferentes.",
      v: [tira("1 2 1 1", { corte: [0, 1], sob: ["um 1", "um 2", "dois 1", null] })],
    },
    {
      t: "Falar quantos e qual",
      pq: "Para cada grupo eu digo duas coisas, nesta ordem: quantos algarismos há e qual é o algarismo.",
      v: [lin([["1", "“um 1”"], ["2", "“um 2”"], ["11", "“dois 1”"]])],
    },
    {
      t: "Escrever os números da frase",
      pq: "Cada grupo vira dois algarismos: a quantidade e o algarismo. Colando tudo na ordem, sai o termo seguinte.",
      v: [tira("1 1 1 2 2 1", { corte: [1, 3], sob: ["quantos", "qual", "quantos", "qual", "quantos", "qual"] })],
      ok: "O termo novo tem 3 grupos e, por isso, 3 * 2 = 6 algarismos: 111221.",
    },
  ],
  "Acho onde a linha de cima parou e ando o que falta": [
    {
      t: "Ler o último de cada linha",
      pq: "A 1ª linha tem 1 número, a 2ª tem 2, a 3ª tem 3. O último de cada linha é quantos números foram escritos até ali: 1, 3, 6, 10.",
      v: [cad(1, "+2 +3 +4", { sob: ["fim da 1ª linha", "da 2ª", "da 3ª", "da 4ª"], alvo: [] })],
    },
    {
      t: "Achar o fim da 11ª linha",
      pq: "Para entrar na 12ª linha eu preciso saber onde a 11ª terminou. O último dela é a soma de 1 até 11, uma PA de 11 termos.",
      v: [c("(1{o primeiro} + 11{o último}) * 11{termos|p} / 2 = 66{o último da 11ª linha}")],
      cuidado: "Somar até 12 daria 78, o fim da 12ª linha. Eu quero entrar nela, e não sair dela.",
    },
    {
      t: "Andar dentro da 12ª linha",
      pq: "A 12ª linha começa logo depois do 66. O 1º dela é 67, e o 4º fica 4 casas depois do 66.",
      v: [c("66{o último da 11ª} + 4{a 4ª casa da 12ª} = 70{o número pedido}"), tira("66 67 68 69 70", { corte: [0], alvo: [4], sob: ["fim da 11ª", "1º", "2º", "3º", "4º"] })],
    },
  ],
  "O resto elimina antes da conta": [
    {
      t: "Descobrir a coluna do zero",
      pq: "Em linhas de 3, cada coluna junta as posições com o mesmo resto na divisão por 3. A 1ª coluna tem as posições 1, 4, 7, …, todas de resto 1. Só ela tem números pares, e o zero é par.",
      v: [tira("1 2 3 4 5 6 7", { alvo: [0, 3, 6], sob: ["resto 1", "resto 2", "resto 0", "resto 1", "resto 2", "resto 0", "resto 1"], leg: "As posições, com o resto de cada uma na divisão por 3" })],
    },
    {
      t: "Passar as alternativas pelo resto",
      pq: "Uma posição só pode ser a do zero se deixar resto 1. Para achar o resto por 3 sem dividir, eu somo os algarismos: o resto da soma é o resto do número.",
      v: [
        lin([
          ["292", "2 + 9 + 2 = 13, e 13 deixa resto 1: continua"],
          ["295", "2 + 9 + 5 = 16, e 16 deixa resto 1: continua"],
          ["301", "3 + 0 + 1 = 4, e 4 deixa resto 1: continua"],
          ["323", "3 + 2 + 3 = 8, e 8 deixa resto 2: sai"],
          ["312", "3 + 1 + 2 = 6, e 6 deixa resto 0: sai"],
        ]),
      ],
      ok: "De cinco alternativas sobraram três, sem calcular nenhum termo. A conta de verdade eu faço só nelas.",
    },
  ],
};
