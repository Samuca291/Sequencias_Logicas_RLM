import { c, cad, div, duelo, lin, type Roteiros } from "./tipos";

/*
 * Roteiros das figuras que recebem o título e as notas por parâmetro (a mesma figura serve a mais de um exemplo).
 * A varredura do código não enxerga esses títulos: quem confere a cobertura deles é a parte do script que abre a página.
 */
export const d8: Roteiros = {
  "Escrevo as diferenças em cima e procuro regra nelas": [
    {
      t: "Escrever as diferenças nos vãos",
      pq: "Quando a fila não mostra a regra de cara, eu subo um andar: escrevo em cada vão o da direita menos o da esquerda. Cinco termos têm 4 vãos.",
      v: [cad(4, "+3 +5 +7 +9", { alvo: [] })],
    },
    {
      t: "Procurar regra no andar de cima",
      pq: "As diferenças mudam, então não é PA. Só que elas próprias formam uma PA de razão 2. A regra existe, um andar acima.",
      v: [cad(3, "+2 +2 +2", { leg: "A fila das diferenças", alvo: [] })],
    },
    {
      t: "Descer de volta para o termo",
      pq: "Primeiro eu continuo a fila das diferenças. Depois somo a diferença nova ao último termo.",
      v: [c("9{a última diferença} + 2{o pulo das diferenças|r} = 11{a próxima diferença}"), c("28{o último termo} + 11{a próxima diferença|r} = 39{o próximo termo}")],
    },
  ],
  "A volta desfaz a ida, da última operação para a primeira": [
    {
      t: "Escrever a ida",
      pq: "Para achar um termo pela posição eu faço três coisas, nesta ordem: tiro 1 da posição, multiplico pela razão e somo o 1º termo.",
      v: [c("(30{a posição|p} - 1) * 3{a razão|r} + 5{o 1º termo} = 92{o termo}")],
    },
    {
      t: "Fazer a volta",
      pq: "Para achar a posição pelo termo eu desfaço as três, da última para a primeira: tiro o 5, divido por 3 e somo 1.",
      v: [c("(92{o termo} - 5{o 1º termo}) / 3{a razão|r} + 1{a 1ª caixa não pulou} = 30{a posição}")],
    },
    {
      t: "Não parar nos pulos",
      pq: "A divisão entrega a quantidade de pulos. A pergunta é pela posição, e a posição é sempre um a mais que os pulos.",
      v: [duelo(["(92 − 5) ÷ 3 = 29", "Parei nos pulos. Respondi uma posição a menos."], ["29 + 1 = 30", "Somei a 1ª caixa, que não pulou."])],
    },
  ],
  "Ando para dentro pelos dois lados, e a soma não muda": [
    {
      t: "Somar as pontas",
      pq: "Em uma PA, o primeiro e o último formam um par. A soma desse par vai servir de régua para os outros.",
      v: [c("2{o primeiro} + 17{o último} = 19{a soma das pontas}")],
    },
    {
      t: "Dar um passo para dentro",
      pq: "Andando para dentro, o da esquerda ganha a razão e o da direita perde a razão. O que um ganha o outro perde, e a soma fica igual.",
      v: [c("5 + 14 = 19{o 2º com o 5º}"), c("8 + 11 = 19{o 3º com o 4º}")],
    },
    {
      t: "Conferir pelas posições",
      pq: "Dois termos formam par quando estão à mesma distância das pontas. O sinal disso é a soma das posições deles ser sempre a mesma.",
      v: [c("1{a 1ª|p} + 6{a 6ª|p} = 7{soma das posições}"), c("2{a 2ª|p} + 5{a 5ª|p} = 7{a mesma soma}")],
    },
  ],
  "Dez números viram cinco pares de 11": [
    {
      t: "Juntar o primeiro com o último",
      pq: "Somar de 1 a 10 um por um dá trabalho. Juntando as pontas, aparece um número que vai se repetir.",
      v: [c("1 + 10 = 11{o 1º par}")],
    },
    {
      t: "Contar os pares",
      pq: "Os de dentro repetem o 11, pois é uma PA. Cada par usa dois números, então dez números formam cinco pares.",
      v: [c("2 + 9 = 11{o 2º par: repetiu}"), c("10{números} / 2{em cada par} = 5{pares}")],
    },
    {
      t: "Multiplicar",
      pq: "Somar cinco vezes o mesmo número é multiplicar. Daqui sai a regra da soma da PA: a soma das pontas, vezes a quantidade de termos, dividida por 2.",
      v: [c("(1{o primeiro} + 10{o último}) * 10{termos|p} / 2 = 55{a soma}")],
    },
  ],
  "Na PG, os pares das pontas se multiplicam": [
    {
      t: "Multiplicar as pontas",
      pq: "Na PG os pulos multiplicam, então o que se conserva de par em par é o produto, e não a soma.",
      v: [c("2{o primeiro} * 54{o último} = 108{o produto das pontas}")],
    },
    {
      t: "Dar um passo para dentro",
      pq: "O da esquerda é multiplicado pela razão e o da direita é dividido por ela. Uma coisa desfaz a outra, e o produto não muda.",
      v: [c("6 * 18 = 108{o par de dentro}")],
    },
    {
      t: "Ver que a soma não serve",
      pq: "Na PA, pares assim têm a mesma soma. Na PG a soma muda de par para par, e por isso eu não uso.",
      v: [c("2 + 54 = 56{soma das pontas}"), c("6 + 18 = 24{soma dos de dentro}")],
    },
  ],
  "Dois pares de 8, e o produto é 8 vezes 8": [
    {
      t: "Multiplicar as pontas",
      pq: "O produto das pontas é o mesmo de qualquer par à mesma distância delas.",
      v: [c("1{o primeiro} * 8{o último} = 8{o produto do par}")],
    },
    {
      t: "Contar os pares e multiplicar",
      pq: "Quatro termos formam 2 pares, cada um com produto 8. O produto de todos os termos é o produto de um par, repetido uma vez para cada par.",
      v: [c("2 * 4 = 8{o par de dentro}"), c("4{termos|p} / 2 = 2{pares}"), c("8{o produto de um par}^2{pares|p} = 64{o produto dos quatro termos}")],
      ok: "Multiplicando na ordem: 1 * 2 * 4 * 8 = 64.",
    },
  ],
  "As diferenças sobem de 1 em 1": [
    {
      t: "Subtrair os vizinhos",
      pq: "Eu escrevo em cada arco o da direita menos o da esquerda. As diferenças são o que a fila anda em cada pulo.",
      v: [cad(3, "+2 +3 +4 +5 +6", { alvo: [] })],
    },
    {
      t: "Ler a fila das diferenças",
      pq: "As diferenças não se repetem, então não é PA. Elas formam a própria PA, de razão 1.",
      v: [cad(2, "+1 +1 +1 +1", { leg: "A fila das diferenças", alvo: [] })],
    },
    {
      t: "Somar a diferença nova ao termo",
      pq: "A próxima diferença continua a PA das diferenças. Ela é o tamanho do próximo pulo, e eu somo ao último termo.",
      v: [c("6{a última diferença} + 1{o pulo das diferenças|r} = 7{a próxima diferença}"), c("23{o último termo} + 7{a próxima diferença|r} = 30{o próximo termo}")],
      cuidado: "O 7 é o pulo, e não a resposta. A pergunta é pelo termo.",
    },
  ],
  "Do 1º ao 20º termo, eu junto todas as diferenças": [
    {
      t: "Contar as diferenças",
      pq: "Cada vão guarda uma diferença. Até a 20ª caixa são 19 vãos.",
      v: [c("20{a posição pedida|p} - 1{a 1ª caixa não pulou} = 19{diferenças}")],
    },
    {
      t: "Achar a última diferença",
      pq: "As diferenças formam uma PA que começa em 2 e sobe 1. A 19ª delas fica a 18 pulos da primeira.",
      v: [c("2{a 1ª diferença} + 18{pulos entre diferenças|p} * 1{a razão delas|r} = 20{a 19ª diferença}")],
    },
    {
      t: "Somar as diferenças e juntar o 1º termo",
      pq: "O 20º termo é o 1º mais tudo o que a fila andou, ou seja, mais a soma das 19 diferenças. Essa soma é a de uma PA.",
      v: [c("(2{a 1ª diferença} + 20{a 19ª diferença}) * 19{diferenças|p} / 2 = 209{tudo o que a fila andou}"), c("3{o 1º termo} + 209{a soma das diferenças} = 212{o 20º termo}")],
    },
  ],
  "Quem dobra são as diferenças, e não os termos": [
    {
      t: "Testar os termos e descer",
      pq: "A fila cresce cada vez mais rápido, então eu testo PG nos termos. As divisões não se repetem. Aí eu escrevo as diferenças.",
      v: [c("7 / 5 = 1,4{a 1ª divisão: não vai se repetir}"), cad(5, "+2 +4 +8 +16", { alvo: [] })],
    },
    {
      t: "Reconhecer a PG nos pulos",
      pq: "As diferenças dobram. A PG não está nos termos, e sim no tamanho dos pulos.",
      v: [cad(2, "*2 *2 *2", { leg: "A fila das diferenças", alvo: [] })],
    },
    {
      t: "Dobrar a diferença e somar",
      pq: "Primeiro eu continuo a PG das diferenças. Depois somo o resultado ao último termo.",
      v: [c("16{a última diferença} * 2{a razão delas|r} = 32{a próxima diferença}"), c("35{o último termo} + 32{a próxima diferença} = 67{o próximo termo}")],
    },
  ],
  "Do 1º ao 12º termo, eu junto todas as diferenças": [
    {
      t: "Contar as diferenças",
      pq: "Até a 12ª caixa são 11 vãos, e cada vão guarda uma diferença. É esse 11 que entra na soma.",
      v: [c("12{a posição pedida|p} - 1{a 1ª caixa não pulou} = 11{diferenças}")],
    },
    {
      t: "Achar a última diferença",
      pq: "As diferenças são a PG 2, 4, 8, … A 11ª fica a 10 pulos da primeira.",
      v: [c("2{a 1ª diferença} * 2{a razão delas|r}^10{pulos entre diferenças|p} = 2.048{a 11ª diferença}")],
    },
    {
      t: "Somar as diferenças e juntar o 1º termo",
      pq: "A soma de uma PG de razão 2 é o termo que viria depois do último, menos o primeiro. Depois do 2.048 viria o dobro dele.",
      v: [c("2.048{a 11ª diferença} * 2 - 2{a 1ª diferença} = 4.094{a soma das 11 diferenças}"), c("5{o 1º termo} + 4.094{a soma das diferenças} = 4.099{o 12º termo}")],
    },
  ],
  "A mesma fila em linhas de 3": [
    {
      t: "Cortar a fila de 3 em 3",
      pq: "Os pulos se repetem de 3 em 3 e somam 9 por bloco. Em linhas de 3, descer uma linha é andar um bloco inteiro: cada coluna vira uma PA de razão 9.",
      v: [cad(4, "+9 +9", { leg: "1ª coluna", alvo: [] }), cad(7, "+9 +9", { leg: "2ª coluna", alvo: [] })],
    },
    {
      t: "Achar a linha e a coluna do 50º",
      pq: "Aqui eu divido a posição, pois estou contando termos em linhas, e não pulos. O quociente dá as linhas completas, e o resto dá a coluna na linha seguinte.",
      v: [div(50, 3, "linhas completas", "é a 2ª coluna", { un: "a posição" }), c("7{quem abre a 2ª coluna} + 16{linhas abaixo|p} * 9{por linha|r} = 151{o 50º termo}")],
    },
  ],
  "A pergunta é sobre a soma, então eu olho a soma": [
    {
      t: "Somar cada linha",
      pq: "A pergunta pede a soma da linha, e não os três números dela. Então eu escrevo a soma de cada linha e vejo se ela tem regra própria.",
      v: [c("3 + 4 + 5 = 12{a 1ª linha}"), c("6 + 8 + 10 = 24{a 2ª linha}")],
    },
    {
      t: "Tratar a soma como uma fila",
      pq: "As somas são 12, 24, 36: os múltiplos de 12. A soma da linha é 12 vezes o número da linha.",
      v: [c("45{a linha|p} * 12{a soma da 1ª linha} = 540{a soma da 45ª linha}")],
    },
    {
      t: "Conferir pelo caminho comprido",
      pq: "Achando os três números da 45ª linha e somando, o resultado precisa ser o mesmo. Deu, e com três contas a mais.",
      v: [c("45 * 3 + 45 * 4 + 45 * 5 = 540{os três números da 45ª linha, somados}")],
    },
  ],
  "O número da linha é o pulo dentro dela": [
    {
      t: "Ler na horizontal",
      pq: "Dentro de cada linha o pulo é constante, e ele é igual ao número da linha.",
      v: [cad(2, "+1 +1", { leg: "1ª linha", alvo: [] }), cad(5, "+2 +2", { leg: "2ª linha", alvo: [] }), cad(8, "+3 +3", { leg: "3ª linha", alvo: [] })],
    },
    {
      t: "Ler a 1ª coluna na vertical",
      pq: "Quem abre cada linha forma uma PA de razão 3. Até a 10ª linha são 9 pulos.",
      v: [c("2{quem abre a 1ª linha} + 9{linhas abaixo|p} * 3{por linha|r} = 29{quem abre a 10ª linha}")],
    },
    {
      t: "Andar dentro da 10ª linha",
      pq: "Na 10ª linha o pulo é 10. Saindo de quem abre, eu ando dois pulos e tenho a linha inteira.",
      v: [cad(29, "+10 +10", { alvo: [] })],
    },
  ],
  "O número do meio saiu dos três de fora": [
    {
      t: "Tentar montar o número do meio",
      pq: "Eu começo pelo triângulo que tem o maior número no meio, pois números grandes costumam vir de multiplicação. Testo combinações simples dos três de fora e anoto as que dão certo. Pode haver mais de uma.",
      cuidado: "Uma regra que funciona em um triângulo só ainda é palpite.",
    },
    {
      t: "Testar antes de usar",
      pq: "A regra certa é a que funciona em todos os triângulos completos. Só depois de passar pelos dois primeiros eu aplico no terceiro, que é o da pergunta.",
      v: [lin([["1º", "acho uma regra no 1º triângulo"], ["2º", "testo a mesma regra no 2º"], ["3º", "se passou, aplico no 3º"]])],
    },
  ],
  "Cada linha é uma figura": [
    {
      t: "Achar a regra na 1ª linha",
      pq: "Em tabelas assim, o último número da linha costuma sair dos outros dois. O produto de 2 e 5 dá 10, e falta 1 para 11.",
      v: [c("2 * 5 + 1 = 11{o último da 1ª linha}")],
    },
    {
      t: "Testar na 2ª e usar na 3ª",
      pq: "A regra achada em uma linha só vale depois de funcionar em outra. Passou na segunda, então eu uso na terceira.",
      v: [c("3 * 4 + 1 = 13{o último da 2ª linha: confere}"), c("6 * 2 + 1 = 13{o último da 3ª linha}")],
    },
  ],
  "As diferenças dobram até o último termo dado": [
    {
      t: "Escrever todas as diferenças",
      pq: "Eu escrevo a diferença de cada vão, até o último termo dado. Conferir só as primeiras deixa passar uma quebra de regra no fim.",
      v: [cad(1, "*2 *2 *2 *2 *2 *2", { leg: "As sete diferenças", alvo: [] })],
    },
    {
      t: "Reconhecer a PG",
      pq: "Cada diferença é o dobro da anterior. A regra da fila está nos pulos.",
      v: [c("64{a última diferença} / 32{a anterior} = 2{a razão das diferenças}")],
    },
    {
      t: "Dobrar e somar",
      pq: "A próxima diferença continua a PG. Somada ao último termo, dá o termo seguinte.",
      v: [c("64{a última diferença} * 2{a razão delas|r} = 128{a próxima diferença}"), c("129{o último termo} + 128{a próxima diferença} = 257{o próximo termo}")],
    },
  ],
  "Olho só quem abre cada bloco": [
    {
      t: "Medir o salto entre os blocos",
      pq: "Dentro de um bloco os números são seguidos, e isso não ajuda. A regra está em quem abre cada bloco.",
      v: [cad(1, "+5 +15 +45", { sob: ["abre o 1º bloco", "abre o 2º", "abre o 3º", "abre o 4º"], alvo: [] })],
    },
    {
      t: "Ler os saltos",
      pq: "Os saltos são 5, 15, 45. Cada um é o triplo do anterior: PG de razão 3.",
      v: [cad(5, "*3 *3", { leg: "A fila dos saltos", alvo: [] })],
    },
    {
      t: "Achar quem abre o 5º bloco",
      pq: "O próximo salto continua a PG, e ele parte de quem abre o 4º bloco.",
      v: [c("45{o último salto} * 3{a razão|r} = 135{o próximo salto}"), c("66{quem abre o 4º bloco} + 135{o próximo salto} = 201{quem abre o 5º bloco}")],
      cuidado: "O 201 é só quem abre o bloco. O número pedido ainda depende do lugar dele dentro do bloco.",
    },
  ],
  "Cada par começa no quadrado de um ímpar": [
    {
      t: "Reconhecer os quadrados",
      pq: "1, 9, 25, 49 são quadrados, porém só os de lado ímpar: 1, 3, 5, 7. Entre um e outro o lado pula de 2 em 2.",
      v: [c("7{o lado} * 7{o lado} = 49{o 4º das posições ímpares}")],
    },
    {
      t: "Ligar o de baixo ao de cima",
      pq: "O segundo número de cada par é o quadrado mais o lado mais 1. Eu testo a regra em um par conhecido e depois uso no lado 31.",
      v: [c("49{o quadrado} + 7{o lado} + 1 = 57{o par dele}"), c("31{o lado} * 31{o lado} + 31{o lado} + 1 = 993{o par do quadrado de 31}")],
    },
    {
      t: "Avançar para o lado seguinte",
      pq: "Os lados são só os ímpares, então depois do 31 vem o 33.",
      v: [c("31{o lado atual} + 2{só os ímpares} = 33{o próximo lado}"), c("33 * 33 = 1.089{o próximo quadrado}")],
      cuidado: "Usar 32 como próximo lado esquece que os pares ficaram de fora.",
    },
  ],
  "O quadrado em cima, o quadrado mais o lado embaixo": [
    {
      t: "Ler cada par",
      pq: "Em cima está o quadrado do lado. Embaixo, o mesmo quadrado mais o lado. O lado diminui 1 de um par para o seguinte.",
      v: [c("20{o lado} * 20{o lado} = 400{o de cima}"), c("400{o de cima} + 20{o lado} = 420{o de baixo}")],
    },
    {
      t: "Achar o lado do 10º par",
      pq: "Os lados formam uma PA que sai de 20 e perde 1 por par. Até o 10º par são 9 pulos.",
      v: [c("20{o lado do 1º par} - 9{pulos até o 10º|p} * 1{desce por par|r} = 11{o lado do 10º par}"), c("11 * 11 + 11{o lado} = 132{o de baixo, no 10º par}")],
      cuidado: "O lado do 10º par é 11, e não 10. Quem tira 10 contou o 1º par como pulo.",
    },
  ],
  "Dois números dados bastam para encher a fila": [
    {
      t: "Trazer o 9º para o começo",
      pq: "Com soma fixa de três vizinhos, a fila se repete de 3 em 3. O 9º espaço deixa resto 0 na divisão por 3, então é igual ao 3º.",
      v: [div(9, 3, "voltas completas", "igual à 3ª", { un: "a posição do i" })],
    },
    {
      t: "Completar o trio",
      pq: "Os três primeiros somam 15. Conhecendo dois deles, o terceiro é o que falta.",
      v: [c("15{a soma fixa} - 6{o 1º} - 5{o 3º} = 4{o 2º}")],
    },
    {
      t: "Ler qualquer espaço pelo resto",
      pq: "Agora o bloco 6, 4, 5 está completo. Qualquer espaço sai da divisão da posição dele por 3.",
      v: [div(7, 3, "voltas completas", "igual à 1ª", { un: "a posição do g" })],
    },
  ],
  "Todo termo é um produto de vizinhos": [
    {
      t: "Desmontar cada termo",
      pq: "Os termos crescem rápido e não são PG. Escrevendo cada um como produto de dois vizinhos, aparece uma fila simples no primeiro fator: 1, 3, 5.",
      v: [c("1 * 2 = 2{o 1º termo}"), c("3 * 4 = 12{o 2º termo}"), c("5 * 6 = 30{o 3º termo}")],
    },
    {
      t: "Achar os fatores do 99º",
      pq: "O primeiro fator é uma PA de razão 2. O segundo é sempre ele mais 1. Eu acho um e ganho o outro.",
      v: [c("1{o 1º fator do 1º termo} + 98{pulos|p} * 2{a razão|r} = 197{o 1º fator do 99º}"), c("197{o 1º fator} * 198{o vizinho dele} = 39.006{o 99º termo}")],
    },
  ],
  "O pulo dentro da linha é o número dela": [
    {
      t: "Ler na horizontal",
      pq: "Dentro de cada linha o pulo é constante e igual ao número da linha.",
      v: [cad(2, "+1 +1", { leg: "1ª linha", alvo: [] }), cad(5, "+2 +2", { leg: "2ª linha", alvo: [] })],
    },
    {
      t: "Transformar cada pedido em linha e coluna",
      pq: "Em linhas de 3, o quociente conta as linhas completas e o resto dá a coluna. Sem resto, a posição fecha a linha do quociente. Com resto, ela está na linha seguinte.",
      v: [div(24, 3, "é a própria linha", "nada sobra", { un: "a posição" }), div(28, 3, "linhas completas", "é a 1ª coluna", { un: "a posição" }), div(35, 3, "linhas completas", "é a 2ª coluna", { un: "a posição" })],
    },
  ],
};
