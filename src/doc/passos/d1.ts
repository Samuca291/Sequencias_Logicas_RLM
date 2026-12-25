import { c, cad, div, duelo, lin, partes, tira, type Roteiros } from "./tipos";

/* Roteiros das figuras de figuras.tsx. A chave é o título da figura. */
export const d1: Roteiros = {
  "Onde as 7 questões estão dentro das 70": [
    {
      t: "Achar o bloco das 7",
      pq: "A prova tem três blocos: 16 de Português, 30 de Direito e 24 de conhecimentos gerais. Raciocínio Lógico não é um bloco à parte, pois as 7 questões dele fecham o terceiro bloco.",
      v: [partes(70, [[16, "Português"], [30, "Direito"], [17, "gerais, sem RL"], [7, "Raciocínio Lógico", "m"]], { un: "questões" }), c("70{a última da prova} - 7{as de RL|p} + 1{a 64 também conta} = 64{a primeira de RL}")],
      ok: "Contando nos dedos: 64, 65, 66, 67, 68, 69, 70. São 7.",
      cuidado: "70 − 7 = 63, porém a 63 ainda não é de Raciocínio Lógico. Quando eu conto de trás para a frente, a última já ocupa uma vaga, e por isso entra o + 1.",
    },
    {
      t: "Marcar as de sequência",
      pq: "Sequência lógica é um dos assuntos de Raciocínio Lógico. Em 2025 ela ficou com 2 das 7 questões, ou seja, quase um terço do bloco saiu de um assunto só.",
      v: [tira("64 65 66 67 68 69 70", { alvo: [1, 5], sob: [null, "sequência", null, null, null, "sequência", null] }), partes(7, [[2, "de sequência", "m"], [5, "outros assuntos"]], { un: "questões de RL" })],
      ok: "2 + 5 = 7. Nenhuma questão ficou fora da conta.",
    },
  ],
  "Quantas eram de sequência em cada prova": [
    {
      t: "Olhar linha por linha",
      pq: "“Pelo menos 2” quer dizer 2 ou mais. Eu procuro a linha com menos quadrados escuros, e a menor quantidade que aparece é 2. Algumas provas tiveram 3.",
      v: [tira("2 3 2 3 2 3 2 2 2 3", { sob: ["2025", "2024", "2024", "2023", "2023", "2021", "2018", "2017", "2015", "2014"], leg: "Quantas de sequência, prova por prova" })],
      ok: "Das dez provas, seis tiveram 2 e quatro tiveram 3. Nenhuma teve 1 ou zero.",
    },
    {
      t: "Somar as dez provas",
      pq: "Uma prova sozinha pode ser acaso. Dez provas juntas mostram um costume da banca. Por isso eu somo tudo antes de comparar.",
      v: [c("6{provas com 2|p} * 2 + 4{provas com 3|p} * 3 = 24{de sequência}"), c("7{a prova de 2025} + 9{as outras provas|p} * 10 = 97{de Raciocínio Lógico}"), c("97 / 4 = 24,25{uma em cada quatro seria isto}")],
      ok: "24 fica um fio abaixo de 24,25. Por isso eu digo “quase” uma em cada quatro.",
    },
  ],
  "Dois caminhos até o 10º termo": [
    {
      t: "Ir de pulo em pulo",
      pq: "A regra “o anterior mais 2” só sabe dar o próximo. Para chegar ao 10º eu preciso do 9º, e para ter o 9º preciso do 8º. Do 1º ao 10º são 10 − 1 = 9 pulos, pois o 1º termo já estava lá e não pulou.",
      v: [cad(5, "+2 +2 +2 +2 +2", { sob: ["1º", "2º", "3º", "4º", "5º", "6º"], alvo: [], leg: "Os primeiros pulos. Faltam mais quatro até o 10º." }), c("5{o 1º termo} + 9{pulos|p} * 2{cada pulo|r} = 23{o 10º termo}")],
      cuidado: "Com 10 pulos eu passaria do ponto e cairia no 11º termo: 5 + 10 * 2 = 25.",
    },
    {
      t: "Trocar o n pela posição",
      pq: "Na regra com n, a entrada é a posição, e não o termo anterior. Cada termo sai direto, sem depender de nenhum outro.",
      v: [lin([["a_n = 2n + 3", "a regra, com a posição no lugar do n"], ["a_{10} = 2 * @p{10} + 3", "troquei só o n por 10"]]), c("2 * 10{a posição|p} + 3 = 23{o 10º termo}")],
      ok: "Os dois caminhos deram 23. Testando a regra no 1º termo: 2 * 1 + 3 = 5, que é onde a fila começa.",
    },
  ],
  "De onde sai o −1 de 4n − 1": [
    {
      t: "Dar um pulo para trás",
      pq: "Andar para a frente é somar a razão. Andar para trás é desfazer isso, ou seja, tirar a razão. O número que aparece antes do 1º termo é o que ocuparia a posição zero.",
      v: [c("3{o 1º termo} - 4{a razão|r} = -1{a caixa da posição 0}"), cad("-1", "+4 +4 +4 +4", { sob: ["posição 0", "1ª", "2ª", "3ª", "4ª"], alvo: [0] })],
      ok: "Voltando para a frente: −1 + 4 = 3. Caiu no 1º termo, então o pulo para trás está certo.",
    },
    {
      t: "Contar os pulos saindo do −1",
      pq: "Da posição 0 até a posição 4 são 4 pulos. Quando eu começo a contar do zero, o número de pulos é igual ao número da posição. É por isso que a regra 4n − 1 usa o n inteiro, sem tirar 1.",
      v: [c("-1{a caixa da posição 0} + 4{pulos|p} * 4{a razão|r} = 15{o 4º termo}")],
    },
    {
      t: "Contar os pulos saindo do 3",
      pq: "O 3 já está na posição 1. Dele até a posição 4 são só 4 − 1 = 3 pulos. A caixa de chegada é a mesma, e muda apenas de onde eu saí.",
      v: [c("3{o 1º termo} + (4{a posição|p} - 1) * 4{a razão|r} = 15{o 4º termo}"), duelo(["3 + 4 * 4 = 19", "Saí do 3 e usei 4 pulos. Fui parar no 5º termo."], ["3 + 3 * 4 = 15", "Saí do 3 e usei 3 pulos. Parei no 4º."])],
      ok: "−1 + 4 * 4 = 15 e 3 + 3 * 4 = 15. As duas contas são a mesma fila, lida de dois pontos de partida.",
    },
  ],
  "O x é um degrau da conta, e não a resposta": [
    {
      t: "Dobrar o termo do meio",
      pq: "Em três termos seguidos de uma PA, o do meio fica à mesma distância dos dois vizinhos. Então ele é a média deles, e o dobro dele é igual à soma dos outros dois.",
      v: [lin([["2 * 3x = (x + 1) + (4x + 2)", "o dobro do meio é a soma dos vizinhos"], ["6x = 5x + 3", "juntei x com 4x, e 1 com 2"], ["6x − 5x = 3", "tirei 5x dos dois lados"], ["x = 3", "sobrou um x só"]])],
      ok: "Com números: na PA 4, 9, 14, o dobro do meio é 2 * 9 = 18, e os vizinhos somam 4 + 14 = 18.",
    },
    {
      t: "Trocar o x em cada caixa",
      pq: "O x é só o número escondido dentro das três expressões. Enquanto eu não trocar, não sei quanto vale nenhum termo.",
      v: [c("3{o x} + 1 = 4{o 1º termo}"), c("3 * 3{o x} = 9{o 2º termo}"), c("4 * 3{o x} + 2 = 14{o 3º termo}")],
    },
    {
      t: "Responder o que foi pedido",
      pq: "A razão é o que acontece de um termo para o seguinte. Para achar, eu tiro um termo do vizinho da direita dele.",
      v: [c("9{o 2º termo} - 4{o 1º termo} = 5{a razão}"), c("14{o 3º termo} - 9{o 2º termo} = 5{a mesma razão}")],
      cuidado: "O 3 costuma estar entre as alternativas, justamente para quem para no x. Voltando ao enunciado: ele pediu a razão, que é 5.",
    },
  ],
  "Com quantidade ímpar, tudo se nivela pelo termo do meio": [
    {
      t: "Nivelar as duas pontas",
      pq: "Na PA, o que um termo tem a mais que o do meio é exatamente o que o termo espelhado tem a menos. Passando a sobra de um para o outro, os dois ficam com a altura do meio.",
      v: [c("16{o maior} - 10{o do meio} = 6{sobra no 16}"), c("10{o do meio} - 4{o menor} = 6{falta no 4}"), c("16 + 4 = 20{o mesmo que duas colunas de 10}")],
    },
    {
      t: "Nivelar os dois de dentro",
      pq: "O 13 e o 7 estão a um pulo do meio, um de cada lado. A distância é a razão, 3, e o acerto é o mesmo de antes.",
      v: [c("13 - 10{o do meio} = 3{sobra no 13}"), c("10{o do meio} - 7 = 3{falta no 7}"), c("13 + 7 = 20{o mesmo que duas colunas de 10}")],
    },
    {
      t: "Contar colunas iguais",
      pq: "Depois de nivelar, somar virou multiplicar: são 5 colunas, todas com a altura do termo do meio.",
      v: [c("5{quantos termos|p} * 10{o termo do meio} = 50{a soma}")],
      ok: "Somando na ordem: 4 + 7 + 10 + 13 + 16 = 50.",
      cuidado: "Isso vale com quantidade ímpar de termos, pois só aí existe um termo no meio. Com quantidade par, a média cai no vão entre dois termos.",
    },
  ],
  "Cada S guarda tudo o que veio antes": [
    {
      t: "Ler o S como um acumulado",
      pq: "S_2 é a soma dos 2 primeiros termos, e não o 2º termo. O número pequeno diz quantos termos entraram na soma.",
      v: [c("5{o 1º termo} + 7{o 2º termo} = 12{o S dos 2 primeiros}")],
      cuidado: "Quem lê S_2 = 12 e escreve “o 2º termo é 12” trocou acumulado por termo.",
    },
    {
      t: "Tirar o acumulado anterior",
      pq: "S_3 guarda os três primeiros termos, e S_2 guarda os dois primeiros. O que um tem e o outro não tem é só o 3º termo.",
      v: [c("12{o S dos 2 primeiros} - 5{o S do 1º} = 7{o 2º termo}"), c("21{o S dos 3 primeiros} - 12{o S dos 2 primeiros} = 9{o 3º termo}")],
    },
    {
      t: "Achar a razão nos termos",
      pq: "A razão mora na sequência dos termos, 5, 7, 9, e não na dos acumulados, 5, 12, 21.",
      v: [c("7 - 5 = 2{a razão}"), c("9 - 7 = 2{a mesma razão}"), duelo(["12 − 5 = 7 e 21 − 12 = 9", "Subtraindo os S eu acho termos, e não a razão. E 7 é diferente de 9."], ["7 − 5 = 2 e 9 − 7 = 2", "Subtraindo os termos, a diferença se repete. Essa é a razão."])],
    },
  ],
  "Onde as duas PAs pisam no mesmo número": [
    {
      t: "Escrever as duas até o primeiro encontro",
      pq: "Não existe regra pronta para o primeiro número comum. Eu escrevo as duas filas e procuro o primeiro que aparece nas duas.",
      v: [cad(2, "+3 +3 +3", { leg: "A fila A, de 3 em 3" }), cad(3, "+4 +4", { leg: "A fila B, de 4 em 4" })],
    },
    {
      t: "Achar quando elas empatam de novo",
      pq: "Para as duas pisarem no mesmo número outra vez, as duas precisam andar a mesma distância. A anda de 3 em 3 e B de 4 em 4, então a distância tem de ser múltiplo de 3 e de 4 ao mesmo tempo. O menor é 12.",
      v: [c("4{pulos de A|p} * 3{razão de A|r} = 12{distância}"), c("3{pulos de B|p} * 4{razão de B|r} = 12{a mesma distância}"), c("11{o 1º comum} + 12 = 23{o 2º comum}")],
    },
    {
      t: "Montar a PA dos comuns",
      pq: "Os números comuns andam sempre 12, que é o MMC de 3 e 4. Então eles formam uma PA nova, e nela eu uso tudo o que sei de PA.",
      v: [cad(11, "+12 +12 +12", { alvo: [] })],
      ok: "23 está em A, pois 23 − 2 = 21 e 21 ÷ 3 = 7 pulos. E está em B, pois 23 − 3 = 20 e 20 ÷ 4 = 5 pulos.",
      cuidado: "A razão dos comuns é o MMC, e não o produto. Aqui os dois dão 12, porém com razões 4 e 6 o MMC seria 12 e o produto, 24.",
    },
  ],
  "Pulos que somam eu divido. Pulos que multiplicam, não": [
    {
      t: "Repartir o que foi somado",
      pq: "Na PA, cada pulo soma a mesma quantidade. Se 5 pulos iguais juntaram 25, cada um juntou a quinta parte.",
      v: [c("25{o que os pulos juntaram} / 5{pulos|p} = 5{a razão}")],
      ok: "5 + 5 + 5 + 5 + 5 = 25.",
    },
    {
      t: "Ver por que repartir não serve na PG",
      pq: "Na PG os pulos não se somam: eles se multiplicam. Dividir por 3 desfaz uma soma de três partes iguais, e aqui não houve soma nenhuma.",
      v: [duelo(["27 ÷ 3 = 9", "Testando o 9 como razão: 9 * 9 * 9 = 729, e não 27."], ["3 * 3 * 3 = 27", "O número certo, usado 3 vezes na multiplicação, tem de dar 27."])],
    },
    {
      t: "Achar o número que se repete",
      pq: "Eu procuro o número que, multiplicado por ele mesmo 3 vezes, dá 27. Isso é a raiz cúbica. Na prova eu testo os pequenos, em ordem.",
      v: [c("2 * 2 * 2 = 8{pouco}"), c("3 * 3 * 3 = 27{é este}"), c("4 * 4 * 4 = 64{passou}")],
      ok: "Com a razão 3, três pulos multiplicam por 27. Saindo do 2, por exemplo: 2, 6, 18, 54, e 54 ÷ 2 = 27.",
    },
  ],
  "Por que a soma usa expoente n, e não n − 1": [
    {
      t: "Localizar o último termo somado",
      pq: "O 48 é o 5º termo. Do 1º ao 5º são 5 − 1 = 4 pulos, e por isso o termo geral usa o expoente n − 1.",
      v: [cad(3, "*2 *2 *2 *2", { sob: ["1º", "2º", "3º", "4º", "5º"] }), c("3{o 1º termo} * 2{a razão|r}^4{pulos|p} = 48{o 5º termo}")],
    },
    {
      t: "Ver quem sobra na subtração",
      pq: "Para somar a PG eu multiplico a soma inteira pela razão e tiro dela a soma original. Quase tudo se cancela. Sobram o termo que vem depois do último e o 1º termo. Esse termo de depois é o 6º, a 5 pulos do 3: o expoente é 5, igual à quantidade de termos somados.",
      v: [
        lin([
          ["S = 3 + 6 + 12 + 24 + 48", "a soma que eu quero"],
          ["2S = 6 + 12 + 24 + 48 + 96", "tudo vezes a razão: cada termo virou o seguinte"],
          ["2S − S = 96 − 3", "o 6, o 12, o 24 e o 48 se cancelam"],
          ["S = 93", "pois 2S − S é um S só"],
        ]),
        c("3{o 1º termo} * 2{a razão|r}^5{quantos termos|p} = 96{o termo seguinte}"),
      ],
      ok: "3 + 6 + 12 + 24 + 48 = 93, o mesmo que 96 − 3.",
    },
  ],
  "Tiro o 1, trabalho na PG e devolvo o 1": [
    {
      t: "Notar o 1 que sempre falta",
      pq: "Eu testo o dobro, pois a fila quase dobra. O dobro de 3 é 6, e veio 5. O dobro de 5 é 10, e veio 9. A falta é sempre 1, e uma falta que se repete é sinal de PG escondida, deslocada de 1.",
      v: [c("2 * 3 - 1 = 5{o 2º termo}"), c("2 * 5 - 1 = 9{o 3º termo}"), c("2 * 9 - 1 = 17{o 4º termo}")],
    },
    {
      t: "Trabalhar na fila de baixo",
      pq: "Tirando 1 de cada termo aparece 2, 4, 8, 16, 32. Essa é uma PG de razão 2, e nela o termo geral funciona. Até o 9º são 9 − 1 = 8 pulos.",
      v: [cad(2, "*2 *2 *2 *2", { sob: ["3 − 1", "5 − 1", "9 − 1", "17 − 1", "33 − 1"], alvo: [] }), c("2{o 1º de baixo} * 2{a razão|r}^8{pulos|p} = 512{o 9º de baixo}")],
    },
    {
      t: "Devolver o 1",
      pq: "O 512 pertence à fila que eu criei. A pergunta é sobre a fila original, e cada termo dela é o de baixo mais 1.",
      v: [c("512{o 9º de baixo} + 1{o que eu tinha tirado} = 513{o 9º de cima}")],
      ok: "Testando o caminho em um termo que eu já conheço: o 5º de baixo é 32, e 32 + 1 = 33, que é o 5º de cima.",
      cuidado: "O 512 costuma aparecer entre as alternativas. Quem esquece de devolver o 1 marca essa.",
    },
  ],
  "Em linhas de 4, cada coluna é uma PG de razão 10": [
    {
      t: "Descer uma linha",
      pq: "Multiplicar por 10 empurra todos os algarismos uma casa para a esquerda e põe um zero no fim. O número ganha exatamente um algarismo. Então cada linha tem um algarismo a mais que a linha de cima.",
      v: [cad(13, "*10 *10 *10 *10", { sob: ["2 algarismos", "3", "4", "5", "6 algarismos"], leg: "A última coluna, descendo de linha em linha" })],
    },
    {
      t: "Fechar a linha dos 6 algarismos",
      pq: "Dentro de uma linha os números crescem da esquerda para a direita. O maior da linha é o último dela, o da 4ª coluna. A linha dos 2 algarismos é a 1ª, então a dos 6 fica 6 − 2 = 4 linhas abaixo.",
      v: [c("13{o último da 1ª linha} * 10{a razão|r}^4{linhas abaixo|p} = 130.000{o último da linha dos 6}")],
      cuidado: "999.999 é o maior número de 6 algarismos que existe, porém ele não está na sequência. A pergunta é sobre os termos da fila.",
    },
    {
      t: "Abrir a linha seguinte",
      pq: "O menor de uma linha é o primeiro dela, o da 1ª coluna. A linha dos 7 algarismos vem logo depois da linha dos 6, então o último de uma e o primeiro da outra são vizinhos na fila.",
      v: [c("10{o primeiro da 1ª linha} * 10{a razão|r}^5{linhas abaixo|p} = 1.000.000{o primeiro da linha dos 7}"), tira(["100.000", "110.000", "120.000", "130.000", "1.000.000"], { alvo: [3, 4], corte: [3], leg: "O fim de uma linha e o começo da outra" })],
    },
  ],
  "O próprio número diz o tamanho do pulo dele": [
    {
      t: "Somar os algarismos de cada termo",
      pq: "Os pulos são 4, 8, 7, 5, 10, e não têm padrão entre eles. Quando o pulo não tem regra própria, eu procuro a regra dentro do termo: os algarismos dele.",
      v: [c("1 + 3 = 4{algarismos do 13}"), c("1 + 7 = 8{algarismos do 17}"), c("2 + 5 = 7{algarismos do 25}")],
    },
    {
      t: "Comparar com o pulo que sai dele",
      pq: "A soma dos algarismos de um termo é exatamente o que eu somo para chegar ao seguinte. Uma regra só serve se explicar todos os pulos, então eu testo em todos.",
      v: [cad(13, "+4 +8 +7 +5 +10", { alvo: [] })],
      ok: "32 tem 3 + 2 = 5, e 32 + 5 = 37. 37 tem 3 + 7 = 10, e 37 + 10 = 47. Fechou em todos.",
    },
    {
      t: "Aplicar no último",
      pq: "A regra é a mesma, e muda só o termo de onde eu saio. Primeiro eu acho o pulo, depois o termo.",
      v: [c("4 + 7 = 11{algarismos do 47}"), c("47{o último termo} + 11{o pulo dele|r} = 58{o próximo}")],
      cuidado: "Somar os algarismos não é somar o número: do 47 saem 4 + 7 = 11, e não 47.",
    },
  ],
  "Passou do Z, a contagem recomeça no A": [
    {
      t: "Fazer a conta como se não houvesse fim",
      pq: "Trocar letra por número transforma “andar 5 letras” em uma soma. O X é a 24ª, e 5 depois dá 29. Como só existem 26 letras, o 29 avisa que eu passei do fim.",
      v: [c("24{a posição do X|p} + 5{letras para a frente|r} = 29{passou de 26}"), tira("V W X Y Z A B C", { pos: [22, 23, 24, 25, 26, 1, 2, 3], alvo: [2, 7], corte: [4] })],
    },
    {
      t: "Tirar uma volta inteira",
      pq: "Uma volta completa no alfabeto tem 26 letras e me devolve à mesma letra. Tirar 26 não muda a letra. Muda só o número, que volta a caber na tira.",
      v: [c("29{onde a conta parou} - 26{uma volta inteira|p} = 3{a 3ª letra}")],
      ok: "Nos dedos, a partir do X: Y, Z, A, B, C. São 5 letras, e a última é o C.",
    },
  ],
  "Conto os blocos inteiros e depois o pedaço": [
    {
      t: "Contar nos blocos inteiros",
      pq: "O bloco triângulo, círculo, triângulo, quadrado tem 4 figuras, e 2 delas são triângulos. Em 50 figuras cabem 12 blocos inteiros, e cada um traz os seus 2 triângulos.",
      v: [div(50, 4, "blocos inteiros", "figuras soltas", { un: "figuras" }), c("12{blocos inteiros|p} * 2{triângulos em cada um} = 24{triângulos}")],
    },
    {
      t: "Olhar o pedaço que sobrou",
      pq: "As 2 figuras que sobraram são as 2 primeiras de um bloco novo: triângulo e círculo. Só uma delas é triângulo.",
      v: [tira(["triângulo", "círculo", "triângulo", "quadrado"], { alvo: [0], claro: [1], risca: [2, 3], sob: ["a 49ª", "a 50ª", "não chegou", "não chegou"] }), c("24{dos blocos inteiros} + 1{do pedaço} = 25{triângulos}")],
    },
    {
      t: "Testar com outro resto",
      pq: "O bloco não é “metade triângulo” em qualquer pedaço dele. As 3 primeiras figuras do bloco têm 2 triângulos, e não um e meio. Por isso o resto eu não divido: eu olho.",
      v: [tira(["triângulo", "círculo", "triângulo", "quadrado"], { alvo: [0, 2], claro: [1], risca: [3], leg: "Se o resto fosse 3" }), c("24 + 2 = 26{triângulos, se o resto fosse 3}")],
      cuidado: "A conta “metade do resto” daria 3 ÷ 2 = 1,5 triângulo, e isso não existe.",
    },
  ],
  "Sobrepor é juntar as marcas no mesmo quadro": [
    {
      t: "Descobrir quem é a 21ª",
      pq: "As figuras se repetem de 4 em 4. Tirando as voltas completas, a 21ª cai na mesma figura que a 1ª. Sobrepor é passar a marca dela para um quadro vazio, sem mudar a marca de lugar.",
      v: [div(21, 4, "voltas completas", "igual à 1ª", { un: "a posição" })],
    },
    {
      t: "Fazer o mesmo com a 38ª",
      pq: "A 38ª cai na mesma figura que a 2ª. A marca dela vai para o mesmo quadro, no lugar dela. Sobrepor não troca nem apaga: as duas marcas ficam juntas.",
      v: [div(38, 4, "voltas completas", "igual à 2ª", { un: "a posição" })],
      cuidado: "Sobrepor não é somar posições. Eu não junto 21 com 38: cada figura entrega só a marca dela.",
    },
  ],
  "Duas perguntas, um cruzamento": [
    {
      t: "Perguntar o que acontece em cada pulo",
      pq: "A conta muda conforme o pulo. Se cada pulo soma o mesmo número, é PA. Se cada pulo multiplica pelo mesmo número, é PG. Eu descubro isso antes de pensar em qualquer regra.",
      v: [cad(3, "+4 +4 +4", { leg: "“Aumenta 4”: soma sempre o mesmo. É PA.", alvo: [] }), cad(3, "*2 *2 *2", { leg: "“Dobra”: multiplica sempre pelo mesmo. É PG.", alvo: [] })],
    },
    {
      t: "Perguntar o que ele quer",
      pq: "Com a mesma fila, a banca pode pedir um termo, uma posição ou a soma de vários. Cada pedido tem uma conta diferente, e é a palavra do enunciado que escolhe.",
      v: [lin([["“o 8º termo”", "quer um termo: eu parto da posição e acho o valor"], ["“em que posição está”", "quer uma posição: eu parto do valor e acho os pulos"], ["“ao todo”, “no total”", "quer tudo junto: eu somo os termos"]])],
    },
    {
      t: "Ler a conta no cruzamento",
      pq: "A coluna diz se eu somo ou multiplico, e a linha diz o que eu procuro. No cruzamento de “PA” com “um termo” está o primeiro termo mais os pulos vezes a razão. No de “PG”, o primeiro termo vezes a razão elevada aos pulos.",
      v: [c("3{o 1º termo} + 7{pulos até o 8º|p} * 4{a razão|r} = 31{o 8º termo, se for PA}"), c("3{o 1º termo} * 2{a razão|r}^7{pulos até o 8º|p} = 384{o 8º termo, se for PG}")],
    },
  ],
  "Contando do fim: o próprio último já ocupa uma vaga": [
    {
      t: "Achar o penúltimo",
      pq: "O último ocupa a posição igual à quantidade de termos, 21. O penúltimo é o vizinho da esquerda dele, a 1 casa de distância.",
      v: [tira(["…", "18º", "19º", "20º", "21º"], { alvo: [3], sob: [null, null, null, "penúltimo", "último"] }), c("21{o último|p} - 1{uma casa para trás} = 20{o penúltimo}")],
    },
    {
      t: "Achar o antepenúltimo",
      pq: "Antepenúltimo é o que vem antes do penúltimo. Contando de trás para a frente ele é o terceiro, porém do último até ele são só 2 casas, pois o próprio último já é o primeiro da contagem.",
      v: [tira(["…", "18º", "19º", "20º", "21º"], { alvo: [2], sob: [null, null, "antepenúltimo", "penúltimo", "último"] }), c("21{o último|p} - 2{duas casas para trás} = 19{o antepenúltimo}"), duelo(["21 − 3 = 18", "Tirei 3 porque ele é o 3º de trás para a frente. Caí uma casa antes."], ["21 − 2 = 19", "Do último até ele são 2 casas: 21, 20, 19."])],
      ok: "Nos dedos: último 21, penúltimo 20, antepenúltimo 19.",
    },
  ],
  "Cada figura entrega um lugar": [
    {
      t: "Achar cada figura pelo resto",
      pq: "O ciclo tem 8 figuras. O resto diz quantas casas eu ando dentro de um ciclo novo. Quando não sobra nada, eu não entrei em ciclo novo: parei na última figura do ciclo anterior, a 8ª.",
      v: [div(109, 8, "ciclos inteiros", "igual à 5ª", { un: "a posição" }), div(131, 8, "ciclos inteiros", "igual à 3ª", { un: "a posição" }), div(152, 8, "ciclos inteiros", "igual à 8ª", { un: "a posição" })],
      cuidado: "Resto 0 não é “figura zero” nem a 1ª. A 8ª, a 16ª e a 152ª fecham um ciclo, e todas são iguais à 8ª.",
    },
    {
      t: "Copiar os três lugares",
      pq: "Cada figura tem uma marca em um lugar só. Sobrepor é passar as três marcas para o mesmo quadro, cada uma no lugar onde ela estava.",
      v: [lin([["109ª", "é igual à 5ª do ciclo e entrega a marca dela"], ["131ª", "é igual à 3ª do ciclo e entrega a marca dela"], ["152ª", "é igual à 8ª do ciclo e entrega a marca dela"]])],
      ok: "O quadro final precisa ter exatamente 3 marcas, uma de cada figura. Se aparecerem 2, duas caíram no mesmo lugar e eu confiro os restos.",
    },
  ],
  "As peças entram de três em três": [
    {
      t: "Contar as peças e agrupar",
      pq: "Cada figura tem uma peça a mais que a anterior, e a 1ª tem 1. Então o número da figura é o número de peças. As peças entram em grupos de 3: uma sombreada e duas com diagonais.",
      v: [div(34, 3, "grupos completos", "peça solta", { un: "peças" })],
    },
    {
      t: "Descobrir a cor da peça solta",
      pq: "A peça que sobrou começa um grupo novo. Todo grupo começa pela sombreada, então a solta é sombreada.",
      v: [tira(["sombreada", "diagonais", "diagonais"], { alvo: [0], risca: [1, 2], sob: ["a 34ª peça", "não chegou", "não chegou"], leg: "O 12º grupo, só começado" })],
    },
    {
      t: "Contar cada tipo e comparar",
      pq: "Cada um dos 11 grupos tem 1 sombreada e 2 com diagonais. A peça solta entra só na conta das sombreadas.",
      v: [c("11{grupos|p} * 1 + 1{a solta} = 12{sombreadas}"), c("11{grupos|p} * 2 = 22{com diagonais}"), c("22{com diagonais} - 12{sombreadas} = 10{a diferença}")],
      ok: "12 + 22 = 34, o total de peças da 34ª figura.",
    },
  ],
  "Quem abre a linha entrega os outros cinco": [
    {
      t: "Arrumar em linhas de 6",
      pq: "Os pulos se repetem de 6 em 6, então em linhas de 6 cada coluna vira uma PA. A primeira coluna, de quem abre a linha, sobe 18 por linha. Os outros cinco ficam sempre à mesma distância de quem abre.",
      v: [cad(1, "+18 +18", { sob: ["abre a 1ª linha", "abre a 2ª", "abre a 3ª"], alvo: [] }), cad(1, "+3 +3 +1 +3 +3", { sob: ["quem abre", "abre + 3", "abre + 6", "abre + 7", "abre + 10", "abre + 13"], alvo: [4], leg: "A 1ª linha por dentro. O 5º fica sempre 10 depois de quem abre." })],
    },
    {
      t: "Achar quem abre e andar na linha",
      pq: "Dividindo a posição por 6, o quociente diz quantas linhas completas ficaram para trás, e o resto diz a coluna. Cada linha completa soma 18 ao primeiro da fila.",
      v: [div(11111, 6, "linhas completas", "é o 5º da linha", { un: "a posição" }), c("1{quem abre a 1ª linha} + 1.851{linhas completas|p} * 18{sobe por linha|r} = 33.319{quem abre a linha dele}"), c("33.319{quem abre} + 10{distância do 5º} = 33.329{o termo pedido}")],
    },
  ],
  "As duas filas andam para trás de jeitos diferentes": [
    {
      t: "Voltar na fila das posições pares",
      pq: "Nas posições pares aparecem 31 e 39, vizinhos nessa fila. A diferença é 8, e ela é a razão de uma PA. Para andar para trás em uma PA, eu tiro a razão.",
      v: [c("39 - 31 = 8{a razão da fila par}"), cad(39, "-8 -8 -8", { alvo: [2, 3], leg: "Do que eu tenho para trás" })],
    },
    {
      t: "Tirar 1 para enxergar a PG",
      pq: "Na fila ímpar, de 129 para 513 a diferença é 384, que não diz nada. Os dois números ficam a 1 de potências de 2: 128 e 512. Tirando 1, a divisão dá um número redondo, e esse número é a razão de uma PG.",
      v: [c("129 - 1 = 128{potência de 2}"), c("513 - 1 = 512{potência de 2}"), c("512 / 128 = 4{a razão da fila escura}")],
    },
    {
      t: "Voltar dividindo e devolver o 1",
      pq: "Para andar para trás em uma PG, eu desfaço a multiplicação: divido pela razão. O 1 que eu tirei volta só no fim, pois ele não faz parte da PG.",
      v: [cad(128, "/4 /4 /4", { leg: "A fila escura, do 128 para trás" }), c("2{o primeiro da fila escura} + 1{o que eu tinha tirado} = 3{o 1º termo}")],
      ok: "Indo para a frente a partir do 2: 2 * 4 = 8, 8 * 4 = 32 e 32 * 4 = 128. Devolvendo o 1 no último, 128 + 1 = 129, que é o termo que eu tinha.",
    },
  ],
};
