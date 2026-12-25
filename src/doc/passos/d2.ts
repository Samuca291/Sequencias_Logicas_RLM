import { c, cad, div, lin, partes, tira, type Roteiros } from "./tipos";

/* Roteiros das figuras de figurasFigurais.tsx, figurasProvas.tsx e figurasRevisao.tsx. */
export const d2: Roteiros = {
  /* ---------------- figurasFigurais ---------------- */
  "Numero as casas antes de seguir as peças": [
    {
      t: "Dar número às casas",
      pq: "Sem número, a figura é só um desenho, e eu dependo do olho. Com as casas numeradas, “a peça andou” vira “o número aumentou”, e eu posso fazer conta.",
      v: [tira("1 2 3 4 5 6 7 8 1 2", { corte: [7], claro: [8, 9], leg: "As 8 casas em volta do quadrado, esticadas em uma tira. Depois da 8 vem a 1 de novo." })],
    },
    {
      t: "Seguir só a peça escura",
      pq: "Com duas peças no mesmo desenho, o olho mistura os dois movimentos. Eu sigo uma por vez e escrevo a casa dela em cada figura. A diferença entre duas casas seguidas é o passo da peça.",
      v: [cad(1, "+1 +1 +1 +1", { sob: ["1ª figura", "2ª", "3ª", "4ª", "5ª"], alvo: [] }), c("2{casa na 2ª figura} - 1{casa na 1ª figura} = 1{o passo da escura}")],
    },
    {
      t: "Seguir só a peça clara",
      pq: "A clara anda 2 casas por figura. Da casa 8 a conta dá 10, e a casa 10 não existe. Como são 8 casas, tirar 8 é tirar uma volta inteira: a peça cai na casa 2.",
      v: [cad(4, "+2 +2", { sob: ["1ª figura", "2ª", "3ª"], alvo: [] }), c("8{casa na 3ª figura} + 2{o passo|r} = 10{passou de 8}"), c("10 - 8{uma volta inteira|p} = 2{casa na 4ª figura}")],
      ok: "Da casa 2 ela segue normal: 2 + 2 = 4, que é a casa da 5ª figura.",
    },
  ],
  "Descarto as voltas e ando só o que sobrou": [
    {
      t: "Marcar a casa de saída",
      pq: "Andar 3 casas é chegar à terceira casa depois da saída. A casa onde a peça já estava não é um passo, do mesmo jeito que o 1º termo de uma fila não é um pulo.",
      v: [cad(1, "+1 +1 +1", { sob: ["saída", "1º passo", "2º passo", "3º passo"], leg: "A escura sai da casa 1 e anda 3" })],
      cuidado: "Quem conta a casa de saída como primeiro passo para uma casa antes: na 3, e não na 4.",
    },
    {
      t: "Andar o resto da escura",
      pq: "A escura andou 19 casas ao todo, 1 por pulo. Cada 8 casas são uma volta completa, que devolve a peça ao mesmo lugar. Só o resto muda a posição dela.",
      v: [div(19, 8, "voltas completas", "casas que valem", { un: "casas andadas" }), c("1{casa de saída} + 3{o resto|r} = 4{casa de chegada}")],
    },
    {
      t: "Andar o resto da clara",
      pq: "A clara anda 2 casas por pulo, então nos mesmos 19 pulos são 38 casas. Tirando as voltas, sobram 6. Saindo da 4, a conta dá 10, que passa de 8: tiro mais uma volta.",
      v: [c("19{pulos|p} * 2{casas por pulo|r} = 38{casas andadas}"), div(38, 8, "voltas completas", "casas que valem", { un: "casas andadas" }), c("4{casa de saída} + 6{o resto|r} - 8{passou: tiro uma volta|p} = 2{casa de chegada}")],
      ok: "Nos dedos, saindo da 4: 5, 6, 7, 8, 1, 2. São 6 passos, e o último é a casa 2.",
    },
  ],
  "Conto tudo e tiro a cor que não quero": [
    {
      t: "Contar o quadrado inteiro",
      pq: "Contar a moldura peça por peça é onde se erra, pois cada canto pertence a dois lados. O quadrado inteiro é fácil: lado vezes lado.",
      v: [c("5{o lado} * 5{o lado} = 25{peças, de qualquer cor}")],
    },
    {
      t: "Contar o miolo branco",
      pq: "A moldura tem uma peça de espessura. Ela come uma peça de cada lado, a da esquerda e a da direita. O lado de dentro perde 2.",
      v: [c("5{o lado de fora} - 2{uma de cada lado} = 3{o lado de dentro}"), c("3 * 3 = 9{peças brancas}")],
      cuidado: "Tirar só 1 do lado é o erro comum. A moldura passa pelos dois lados em cada direção.",
    },
    {
      t: "Tirar o miolo do total",
      pq: "Tudo o que não é miolo é moldura. Em vez de contar a parte difícil, eu conto o todo e a parte fácil, e subtraio.",
      v: [partes(25, [[9, "miolo branco"], [16, "moldura", "m"]], { un: "peças" }), c("25{o quadrado inteiro} - 9{o miolo} = 16{a moldura}")],
      ok: "Pelo outro caminho: 4 lados de 5 dariam 20, porém cada um dos 4 cantos foi contado duas vezes. 20 − 4 = 16.",
    },
  ],
  "Uma letra por casa, e a regra vira escada": [
    {
      t: "Contar as letras de cada palavra",
      pq: "Quando o sentido das palavras não tem padrão, eu olho para o que dá para contar: a quantidade de letras. Escrevendo uma letra por casa, o tamanho aparece no desenho.",
      v: [cad(3, "+1 +1 +1 +1", { sob: ["1ª palavra", "2ª", "3ª", "4ª", "a próxima"], leg: "O número de letras de cada palavra" })],
    },
    {
      t: "Procurar a palavra de 7 letras",
      pq: "A regra é do tamanho, e não do assunto. Então serve qualquer palavra com exatamente 7 letras, e só ela.",
      v: [tira("c a d e r n o", { pos: true, alvo: [6] })],
      cuidado: "Contar letras exige soletrar. De olho, palavra de 6 e palavra de 7 parecem do mesmo tamanho.",
    },
  ],
  "Sem regra nos números, procuro iniciais": [
    {
      t: "Testar a posição das letras",
      pq: "O primeiro teste com letras é trocar cada uma pela posição dela no alfabeto. Aqui sai 10, 6, 13, 1, 13, 10: desce, sobe, repete. Sem regra de número, as letras devem ser iniciais de uma lista conhecida.",
      v: [tira("J F M A M J", { pos: [10, 6, 13, 1, 13, 10], leg: "Embaixo, a posição de cada letra no alfabeto" })],
    },
    {
      t: "Encaixar em uma lista decorada",
      pq: "Meses, dias da semana e números por extenso são as listas que mais aparecem. Eu testo a lista inteira, letra por letra, e ela precisa bater em todas.",
      v: [tira("J F M A M J J", { alvo: [6], sob: ["jan", "fev", "mar", "abr", "mai", "jun", "jul"] })],
      ok: "Dias da semana não servem: começariam por D, S, T. A lista dos meses bate nas seis letras.",
    },
  ],
  "A tira que eu escrevo no rascunho": [
    {
      t: "Numerar as 26 letras",
      pq: "Com 26 letras, o K, o W e o Y entram na contagem. É a tira que vale quando o enunciado não fala nada ou diz “alfabeto de 26 letras”.",
      v: [tira("I J K L M", { pos: [9, 10, 11, 12, 13], alvo: [2], leg: "Um pedaço da tira, com o K contado" })],
      ok: "Três letras para conferir a tira inteira: J é a 10ª, T é a 20ª e Z é a 26ª.",
    },
    {
      t: "Riscar K, W e Y e renumerar",
      pq: "Cada letra riscada puxa todas as seguintes uma posição para trás. Até o J nada muda. Depois do K cai 1, depois do W cai 2 e depois do Y cai 3.",
      v: [tira("I J K L M", { pos: [9, 10, null, 11, 12], risca: [2], leg: "O mesmo pedaço, sem o K: o L e o M perdem 1" }), c("26{letras ao todo} - 3{K, W e Y} = 23{letras na tira curta}"), c("24{o X na tira de 26|p} - 2{K e W, riscadas antes dele} = 22{o X na tira curta}")],
      ok: "O Z, que era a 26ª, passa a ser a 23ª e continua sendo a última: 26 − 3 = 23.",
    },
  ],
  "Primeiro o salto que não muda o dia": [
    {
      t: "Separar as semanas inteiras",
      pq: "A cada 7 dias o dia da semana se repete. Então semanas inteiras não mudam nada, para a frente ou para trás. Eu tiro todas de uma vez e fico só com o resto.",
      v: [div(100, 7, "semanas inteiras", "dias que valem", { un: "dias" })],
    },
    {
      t: "Andar os dias que sobraram",
      pq: "Só os 2 dias do resto mexem no dia da semana. Como a pergunta é “atrás”, eu ando para a esquerda na tira.",
      v: [tira("seg ter qua qui sex", { alvo: [0], claro: [2], sob: ["2 atrás", "1 atrás", "hoje", "1 à frente", "2 à frente"] })],
      cuidado: "A direção importa só no resto. Para a frente, os mesmos 2 dias levariam à sexta.",
    },
  ],
  "Só o último algarismo interessa, e ele dá voltas": [
    {
      t: "Copiar só a unidade",
      pq: "O último algarismo de um produto depende só dos últimos algarismos dos fatores. Então eu não preciso do número inteiro: multiplico a unidade por 3 e guardo só a unidade do resultado.",
      v: [lin([["3^{1} = 3", "unidade 3"], ["3^{2} = 9", "unidade 9"], ["3^{3} = 27", "unidade 7"], ["3^{4} = 81", "unidade 1"]]), c("7{unidade do 27} * 3 = 21{guardo só o 1}")],
    },
    {
      t: "Fechar a volta",
      pq: "Quando a unidade volta a ser 1, multiplicar por 3 dá 3 de novo, que é onde tudo começou. Daí em diante a fila só se repete: 3, 9, 7, 1.",
      v: [c("1{unidade do 81} * 3 = 3{a mesma do começo}"), tira("3 9 7 1 3 9 7 1", { pos: true, corte: [3], claro: [4, 5, 6, 7] })],
    },
    {
      t: "Achar o expoente dentro do ciclo",
      pq: "O expoente é a posição na fila das unidades. Com ciclo de 4, eu divido o expoente por 4. O quociente são voltas completas, que não mudam nada, e o resto diz em que casa do bloco eu paro.",
      v: [div(50, 4, "voltas completas", "a 2ª do bloco", { un: "o expoente" }), tira("3 9 7 1", { pos: true, alvo: [1] })],
      cuidado: "Se o resto fosse 0, a unidade seria a última do bloco, o 1, e não a primeira.",
    },
  ],
  "As casas depois da vírgula são posições": [
    {
      t: "Começar a contar depois da vírgula",
      pq: "“Casa decimal” é o que vem depois da vírgula. O zero da frente é a parte inteira e não entra na fila. A 1ª posição é o 1.",
      v: [tira("0, 1 4 2 8 5 7 1 4", { pos: [null, 1, 2, 3, 4, 5, 6, 7, 8], claro: [0], corte: [6] })],
    },
    {
      t: "Dividir a posição pelo tamanho do bloco",
      pq: "O bloco 142857 se repete sem parar e tem 6 algarismos. Dividindo a posição por 6, o resto diz em que casa do bloco eu paro.",
      v: [div(100, 6, "blocos inteiros", "a 4ª do bloco", { un: "a posição" }), tira("1 4 2 8 5 7", { pos: true, alvo: [3] })],
      ok: "16 blocos inteiros ocupam 16 * 6 = 96 casas. Da 97ª à 100ª eu ando 4: 1, 4, 2, 8.",
    },
  ],

  /* ---------------- figurasProvas ---------------- */
  "De onde vêm os 5 brancos novos": [
    {
      t: "Separar o que já estava na 1ª figura",
      pq: "A 1ª figura é o ponto de partida da PA. Ela tem 3 colunas de 3 quadradinhos: 9 ao todo, 1 preto e 8 brancos. O 8 é o 1º termo.",
      v: [c("3{colunas} * 3{em cada coluna} = 9{quadradinhos}"), c("9{quadradinhos} - 1{o preto} = 8{brancos na 1ª figura}")],
    },
    {
      t: "Contar o que cada figura nova traz",
      pq: "A razão é o que entra de uma figura para a outra. Entram 2 colunas, ou seja, 6 quadradinhos, porém 1 deles é preto. Brancos novos são 5.",
      v: [c("2{colunas novas} * 3{em cada coluna} - 1{o preto novo} = 5{brancos novos: a razão}"), c("8{brancos na 1ª} + 17{pulos até a 18ª|p} * 5{a razão|r} = 93{brancos na 18ª}")],
      cuidado: "Usar 6 como razão conta os pretos junto. A pergunta é só dos brancos.",
    },
    {
      t: "Conferir por outro caminho",
      pq: "Uma segunda conta, feita de outro jeito, pega o erro que repetir a primeira não pega. Aqui eu conto todos os quadradinhos da figura 18 e tiro os pretos, que são um por figura.",
      v: [c("3{colunas da 1ª} + 17{pulos|p} * 2{colunas por pulo|r} = 37{colunas na 18ª}"), c("37{colunas} * 3{em cada coluna} - 18{pretos} = 93{brancos na 18ª}")],
    },
  ],
  "Uma linha por dezena, cada uma com um número a mais": [
    {
      t: "Escrever uma linha por dezena",
      pq: "Cada dezena aparece com um número a mais que a anterior. Em linhas a regra fica à vista, e somando os tamanhos eu sei em que posição cada linha termina.",
      v: [cad(2, "+3 +4 +5 +6 +7 +8", { sob: ["fim do 10", "fim do 20", "fim do 30", "fim do 40", "fim do 50", "fim do 60", "fim do 70"], leg: "A posição em que cada linha termina. O pulo é o tamanho da linha seguinte." })],
    },
    {
      t: "Achar a linha do 38º",
      pq: "A linha do 70 termina na 35ª posição, e 35 ainda não chega a 38. A linha do 80 tem 9 números e vai até a 44ª. O 38 está entre 35 e 44.",
      v: [c("35{fim da linha do 70|p} + 9{tamanho da linha do 80} = 44{fim da linha do 80}"), tira(["35ª", "36ª", "37ª", "38ª", "…", "44ª"], { alvo: [3], corte: [0], sob: ["fim do 70", "80", "81", "82", null, "88"] })],
    },
    {
      t: "Andar dentro da linha",
      pq: "Tirando da posição pedida tudo o que ficou nas linhas de cima, sobra a posição dentro da linha. O primeiro da linha é o 80, então o terceiro é 80 mais 2.",
      v: [c("38{a posição pedida|p} - 35{o que ficou para trás|p} = 3{é o 3º da linha}"), c("80{o 1º da linha} + 2{duas casas depois} = 82{o 38º termo}")],
      cuidado: "O 3º da linha é 82, e não 83. O 80 já é o 1º, então eu ando só 3 − 1 = 2.",
    },
  ],
  "Cada múltiplo de 3 fecha um bloco": [
    {
      t: "Cortar depois de cada múltiplo de 3",
      pq: "Os múltiplos de 3 aparecem em ordem e cada vez mais longe um do outro. Cortando logo depois de cada um, os blocos ficam com 2, 3, 4, 5 números: uma PA de razão 1.",
      v: [tira("1 3 1 1 6 1 1 1 9", { corte: [1, 4, 8], alvo: [1, 4, 8], sob: ["bloco 1", null, "bloco 2", null, null, "bloco 3", null, null, null] })],
    },
    {
      t: "Achar o bloco do 27",
      pq: "O 1º bloco fecha no 3, o 2º no 6, o 3º no 9. Cada bloco fecha no triplo do número dele, e tem essa mesma quantidade de números 1 antes do múltiplo.",
      v: [c("27 / 3 = 9{é o 9º bloco}"), c("9{os números 1} + 1{o próprio 27} = 10{números no 9º bloco}")],
    },
    {
      t: "Somar os tamanhos dos 9 blocos",
      pq: "A posição do 27 é quantos números foram escritos até ele. Como ele fecha o 9º bloco, basta somar os tamanhos dos 9 blocos, que formam a PA 2, 3, …, 10.",
      v: [c("(2{o 1º bloco} + 10{o 9º bloco}) * 9{blocos|p} / 2 = 54{a posição do 27}")],
      ok: "Somando um por um: 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 + 10 = 54.",
    },
  ],
  "Com os cantos numerados, a figura vira conta": [
    {
      t: "Numerar os 12 cantos",
      pq: "A cruz tem 12 cantos, e os pontos andam de canto em canto. Numerando no sentido do movimento, cada passo vira “mais 1” no número do canto.",
      v: [tira("1 2 3 4 5 6 7 8 9 10 11 12 1", { corte: [11], claro: [12], leg: "Os cantos esticados em uma tira. Depois do 12 vem o 1." })],
    },
    {
      t: "Levar o preto até a 10ª figura",
      pq: "Da 1ª à 10ª figura são 10 − 1 = 9 pulos. O preto anda 1 canto por pulo e sai do canto 1.",
      v: [c("1{canto de saída} + 9{pulos|p} * 1{canto por pulo|r} = 10{canto do preto}")],
    },
    {
      t: "Levar o branco e tirar a volta",
      pq: "O branco anda 2 cantos por pulo e sai do canto 2. A conta dá 20, e só existem 12 cantos. Tirar 12 é tirar uma volta inteira, que não muda o lugar.",
      v: [c("2{canto de saída} + 9{pulos|p} * 2{cantos por pulo|r} = 20{passou de 12}"), c("20 - 12{uma volta inteira|p} = 8{canto do branco}")],
    },
  ],
  "Dois triângulos, cada um no próprio lugar": [
    {
      t: "Achar as duas figuras pelo resto",
      pq: "O ciclo tem 5 figuras. Tirando os ciclos inteiros, a 113ª é igual à 3ª e a 206ª é igual à 1ª.",
      v: [div(113, 5, "ciclos inteiros", "igual à 3ª", { un: "a posição" }), div(206, 5, "ciclos inteiros", "igual à 1ª", { un: "a posição" })],
      ok: "Atalho para dividir por 5: o resto depende só do último algarismo. O 3 de 113 deixa resto 3, e o 6 de 206 deixa 6 − 5 = 1.",
    },
    {
      t: "Copiar os dois triângulos",
      pq: "Em folha transparente, o que está pintado em uma continua aparecendo quando a outra vem por cima. Cada triângulo fica no lugar em que estava.",
      cuidado: "Se os dois triângulos caíssem no mesmo lugar, apareceria um só. Por isso eu acho as duas figuras antes de desenhar.",
    },
  ],
  "Conto só os pulos entre um termo e outro": [
    {
      t: "Achar o bloco de pulos",
      pq: "Os pulos se repetem de 4 em 4. Um bloco inteiro de pulos soma sempre o mesmo, então a cada 4 pulos o termo sobe 20.",
      v: [cad(12, "+1 +2 +7 +10", { alvo: [0, 4] }), c("1 + 2 + 7 + 10 = 20{um bloco de pulos}")],
    },
    {
      t: "Descobrir onde o 343º está no bloco",
      pq: "O resto da divisão por 4 diz se o termo é o 1º, o 2º, o 3º ou o 4º do bloco dele. Do 3º termo de um bloco, o pulo que sai é o terceiro da lista: +7.",
      v: [div(343, 4, "blocos inteiros", "é o 3º do bloco", { un: "a posição" }), tira(["+1", "+2", "+7", "+10"], { alvo: [2], sob: ["sai do 1º", "sai do 2º", "sai do 3º", "sai do 4º"] })],
    },
    {
      t: "Somar os 10 pulos",
      pq: "Entre os dois termos da pergunta há 10 pulos. Os dois primeiros terminam o bloco começado, e os 8 seguintes são 2 blocos inteiros. A diferença entre os termos é a soma dos pulos, e eu não preciso calcular nenhum dos dois termos.",
      v: [c("7 + 10 = 17{os 2 pulos que fecham o bloco}"), c("17{o fim do bloco} + 2{blocos inteiros|p} * 20{cada bloco|r} = 57{a diferença}")],
      ok: "Contando os pulos: 2 do fim do bloco e 2 * 4 = 8 dos blocos inteiros. 2 + 8 = 10.",
    },
  ],

  /* ---------------- figurasRevisao ---------------- */
  "Cada cor tem um papel só, no desenho e na conta": [
    {
      t: "Ler o vermelho",
      pq: "Vermelho é a mudança de um termo para o seguinte, ou seja, a razão. Na PA ela é o número que se soma em todo pulo.",
      v: [cad(3, "+4 +4 +4", { alvo: [] })],
    },
    {
      t: "Ler o azul",
      pq: "Azul é lugar. Pode ser a posição de uma caixa, 1ª, 2ª, 3ª, ou a quantidade de pulos entre duas caixas. Da 1ª à 4ª são 3 pulos.",
      v: [c("4{a posição pedida|p} - 1{a 1ª caixa não pulou} = 3{pulos}")],
    },
    {
      t: "Ler o amarelo e montar a conta",
      pq: "Amarelo é a resposta, o que a pergunta quer. Na conta, cada número mantém a cor do papel dele, e assim eu não troco pulo por razão.",
      v: [c("3{o 1º termo} + 3{pulos|p} * 4{a razão|r} = 15{o 4º termo}")],
      cuidado: "Os dois 3 da conta não são a mesma coisa. Um é o 1º termo, e o outro é a quantidade de pulos.",
    },
  ],
  "O 100 separa o último de antes e o primeiro de depois": [
    {
      t: "Ver se a PA pisa no 100",
      pq: "Do 1º termo, 2, até o 100 a distância é 98. Se 98 for múltiplo da razão, a PA cai exatamente no 100. Deu 14 pulos exatos, e 14 pulos levam à 15ª posição.",
      v: [c("100 - 2{o 1º termo} = 98{distância}"), c("98{distância} / 7{a razão|r} = 14{pulos}"), c("14{pulos|p} + 1{a 1ª não pulou} = 15{a posição do 100}")],
    },
    {
      t: "Voltar um termo",
      pq: "“Menor que 100” deixa o próprio 100 de fora. O maior termo que ainda serve é o vizinho da esquerda dele.",
      v: [cad(100, "-7", { sob: ["não entra", "o maior que serve"] })],
    },
    {
      t: "Avançar um termo",
      pq: "“Maior que 100” também deixa o 100 de fora, agora pelo outro lado. O primeiro que serve é o vizinho da direita.",
      v: [cad(93, "+7 +7", { sob: ["menor que 100", "o próprio 100", "maior que 100"] })],
      cuidado: "Com “no máximo 100” ou “pelo menos 100”, o 100 entra, e a resposta das duas perguntas seria ele mesmo.",
    },
  ],
  "Dois trios que dividem as casas do meio": [
    {
      t: "Escrever os dois trios",
      pq: "A regra diz que três vizinhos somam sempre 20. O trio das casas 1, 2 e 3 e o trio das casas 2, 3 e 4 têm duas casas em comum.",
      v: [lin([["1ª + 2ª + 3ª = 20", "o primeiro trio"], ["2ª + 3ª + 4ª = 20", "o trio seguinte, uma casa adiante"]])],
    },
    {
      t: "Comparar quem saiu com quem entrou",
      pq: "As duas somas são iguais, e as casas do meio são as mesmas. Então o que sobra de um lado é igual ao que sobra do outro: a 4ª vale o mesmo que a 1ª.",
      v: [c("20{a soma fixa} - 8{a 1ª casa} = 12{a 2ª e a 3ª juntas}"), c("20{a soma fixa} - 12{a 2ª e a 3ª juntas} = 8{a 4ª casa}")],
    },
    {
      t: "Enxergar o ciclo de 3",
      pq: "O mesmo raciocínio vale para qualquer trio e o trio seguinte. Cada casa é igual à que está 3 casas antes, e a fila inteira se repete de 3 em 3.",
      v: [tira("8 _ _ 8 _ _ 8", { pos: true, alvo: [0, 3, 6] })],
      ok: "Para saber quem ocupa uma posição qualquer, eu divido por 3. A 7ª deixa resto 1 e é igual à 1ª.",
    },
  ],
  "O lado cai pela metade, e a área cai duas vezes": [
    {
      t: "Contar quantos cabem dentro",
      pq: "O 3º quadrado tem lado 2, metade do lado do 2º. Na largura do 2º cabem 2 deles, e na altura cabem mais 2. São 4 quadrados pequenos dentro do grande.",
      v: [c("4{lado do 2º} / 2{lado do 3º} = 2{cabem em cada direção}"), c("2{na largura} * 2{na altura} = 4{quadrados pequenos}")],
    },
    {
      t: "Passar do lado para a área",
      pq: "A área é lado vezes lado. Se cada lado foi multiplicado por 1/2, a área leva o 1/2 duas vezes, uma para cada lado.",
      v: [c("1/2{um lado|r} * 1/2{o outro lado|r} = 1/4{a razão da área}"), c("4 * 4 = 16{área do 2º}"), c("16{área do 2º} * 1/4{a razão da área|r} = 4{área do 3º}")],
      ok: "Direto pelo lado: o 3º quadrado tem área 2 * 2 = 4.",
    },
    {
      t: "Escolher a razão pela pergunta",
      pq: "A mesma figura tem duas PGs: a dos lados, de razão 1/2, e a das áreas, de razão 1/4. A palavra do enunciado, “lado” ou “área”, diz qual das duas usar.",
      v: [cad(8, "*1/2 *1/2", { leg: "Os lados", alvo: [] }), cad(64, "*1/4 *1/4", { leg: "As áreas", alvo: [] })],
      cuidado: "Quem usa 1/2 em uma pergunta de área respondeu sobre o lado.",
    },
  ],
  "Uma fila em cima, outra embaixo, e o dobro ligando as duas": [
    {
      t: "Separar em duas filas",
      pq: "Olhando termo a termo não há regra. Separando as posições ímpares das pares, cada fila mostra a sua: em cima 3, 5, 9, 17, e embaixo sempre o dobro do de cima.",
      v: [tira("3 6 5 10 9 18 17 34", { pos: true, alvo: [0, 2, 4, 6], leg: "A fila original. Em amarelo, as posições ímpares." }), c("2 * 3{o 1º de cima} = 6{o 1º de baixo}")],
    },
    {
      t: "Localizar o 20º",
      pq: "Cada par de caixas, uma em cima e uma embaixo, gasta 2 posições. O 20º é par, então ele é a caixa de baixo do 10º par.",
      v: [c("20{a posição pedida|p} / 2{posições por par} = 10{é o 10º par}")],
    },
    {
      t: "Achar o de cima e dobrar",
      pq: "A fila de cima é uma PG mais 1: tirando 1 dá 2, 4, 8, 16. O 10º dela fica a 9 pulos do primeiro. Depois eu devolvo o 1 e só então dobro, pois o de baixo é o dobro do de cima inteiro.",
      v: [c("2{o 1º, sem o 1} * 2{a razão|r}^9{pulos|p} + 1{devolvo o 1} = 1.025{o 10º de cima}"), c("2 * 1.025{o 10º de cima} = 2.050{o 20º termo}")],
      cuidado: "Dobrar antes de devolver o 1 dá 2 * 1.024 + 1 = 2.049. A ordem muda a resposta.",
    },
  ],
  "Duas filas encaixadas, cada uma com o próprio ciclo": [
    {
      t: "Separar letras e números",
      pq: "Letra e número se revezam, então cada tipo ocupa uma posição sim, uma não. Lendo só as ímpares eu vejo uma fila, e lendo só as pares, outra. Misturadas, nenhuma das duas regras aparece.",
      v: [lin([["posições ímpares", "só letras: uma fila, com o ciclo dela"], ["posições pares", "só números: outra fila, com outro ciclo"]]), c("20{uma posição par da fila toda|p} / 2{posições por par} = 10{é o 10º da fila dos pares}", "Um exemplo de como achar a posição dentro da fila separada")],
    },
    {
      t: "Achar a volta de cada fila",
      pq: "Cada fila tem o próprio bloco que se repete, e os dois blocos podem ter tamanhos diferentes. Por isso são duas divisões separadas, cada uma com a posição dentro da própria fila.",
      v: [lin([["1º", "acho a posição dentro da fila separada"], ["2º", "divido essa posição pelo tamanho do bloco daquela fila"], ["3º", "o resto diz a casa do bloco, e resto zero é a última"]])],
      cuidado: "Dividir a posição da fila toda pelo tamanho do bloco de uma das filas mistura as duas contagens.",
    },
  ],
};
