import { c, cad, div, duelo, lin, tira, type Roteiros } from "./tipos";

/* Roteiros das figuras desenhadas dentro das partes 5 e 7, e da figura das questões novas. */
export const d7: Roteiros = {
  /* ---------------- parte 5 ---------------- */
  "50 figuras em blocos de 4": [
    {
      t: "Cortar em blocos de 4",
      pq: "A fila repete as mesmas 4 figuras. Cortando de 4 em 4, cada bloco é igual ao primeiro, e o fim de cada bloco cai em um múltiplo de 4.",
      v: [cad(4, "+4 +4", { sob: ["fim do 1º bloco", "fim do 2º", "fim do 3º"], alvo: [] })],
    },
    {
      t: "Ver até onde os blocos fecham",
      pq: "O quociente da divisão conta os blocos completos. Doze blocos ocupam 48 posições, e a 49ª abre um bloco novo, igual aos outros.",
      v: [div(50, 4, "blocos fechados", "figuras no bloco novo", { un: "a posição" })],
    },
    {
      t: "Andar o resto",
      pq: "O resto diz quantas figuras eu ando dentro do bloco novo. Com resto 2, eu paro na 2ª figura do bloco.",
      v: [tira(["triângulo", "círculo", "quadrado", "losango"], { pos: [49, 50, 51, 52], alvo: [1], risca: [2, 3] })],
    },
  ],
  "O resto zero mora na última casa": [
    {
      t: "Andar pelos restos 1, 2 e 3",
      pq: "Dentro de um bloco de 4, a 1ª figura é de quem deixa resto 1, a 2ª de quem deixa resto 2 e a 3ª de quem deixa resto 3.",
      v: [tira(["triângulo", "círculo", "quadrado", "losango"], { sob: ["resto 1", "resto 2", "resto 3", "resto 0"], alvo: [3] })],
    },
    {
      t: "Entender o resto zero",
      pq: "A 4ª figura fecha o bloco. Nela a divisão por 4 é exata, e o resto é 0. Não existe resto 4, pois 4 já formaria mais um bloco inteiro.",
      v: [div(48, 4, "blocos, todos fechados", "nada sobra", { un: "a posição" })],
    },
    {
      t: "Testar com 52, 48 e 4",
      pq: "Todo múltiplo de 4 fecha um bloco, então cai na última figura. O triângulo é a 1ª do bloco, e fica para quem deixa resto 1.",
      v: [lin([["4 ÷ 4 = 1", "exato: fecha o 1º bloco, losango"], ["48 ÷ 4 = 12", "exato: fecha o 12º bloco, losango"], ["52 ÷ 4 = 13", "exato: fecha o 13º bloco, losango"]])],
      cuidado: "Resto zero não é a 1ª figura. É a última.",
    },
  ],
  "O triângulo voltou, porém o bloco não": [
    {
      t: "Desconfiar da primeira repetição",
      pq: "Uma figura pode aparecer mais de uma vez dentro do mesmo bloco. Ver o triângulo de novo não prova que o bloco recomeçou.",
      v: [tira(["triângulo", "círculo", "triângulo", "quadrado"], { pos: true, alvo: [0, 2] })],
    },
    {
      t: "Olhar o que vem depois",
      pq: "O bloco só recomeça se a continuação também se repetir. Depois do 1º triângulo vem círculo. Depois do 2º vem quadrado. As continuações são diferentes.",
      v: [lin([["1ª posição", "triângulo, e depois círculo"], ["3ª posição", "triângulo, e depois quadrado: não é recomeço"]])],
    },
    {
      t: "Achar o recomeço de verdade",
      pq: "Na 5ª posição volta o triângulo e, depois dele, volta tudo na mesma ordem. O bloco tem as 4 figuras que vieram antes.",
      v: [c("5{onde recomeçou|p} - 1 = 4{o tamanho do bloco}")],
      cuidado: "Com bloco de 2 no lugar de 4, todos os restos saem errados.",
    },
  ],
  "Descarto o começo antes de dividir": [
    {
      t: "Tirar o que não se repete",
      pq: "O ciclo só começa depois do X e do Y. Essas 2 posições não fazem parte de bloco nenhum, e eu tiro as duas antes de dividir.",
      v: [c("30{a posição pedida|p} - 2{o X e o Y} = 28{posição dentro do ciclo}")],
    },
    {
      t: "Recomeçar a contagem",
      pq: "Dentro do ciclo a contagem é outra: o A que está na 3ª posição da fila é o 1º do ciclo.",
      v: [tira("X Y A B C A B", { pos: [null, null, 1, 2, 3, 4, 5], claro: [0, 1], corte: [1, 4] })],
    },
    {
      t: "Dividir a posição nova",
      pq: "Agora a divisão é a de sempre: posição dentro do ciclo, dividida pelo tamanho do bloco.",
      v: [div(28, 3, "blocos inteiros", "a 1ª do bloco", { un: "posição no ciclo" }), duelo(["30 ÷ 3 = 10", "Dividi sem descartar. Resto 0 apontaria a última do bloco, o C."], ["28 ÷ 3 = 9, resto 1", "Descartei o X e o Y. Resto 1 é a 1ª do bloco, o A."])],
    },
  ],
  "Quantos giros fecham a volta": [
    {
      t: "Medir o giro",
      pq: "Se cada figura é a anterior rodada pelo mesmo ângulo, depois de alguns giros a figura dá a volta inteira, de 360°, e volta à posição inicial.",
    },
    {
      t: "Dividir a volta pelo giro",
      pq: "A quantidade de giros que cabem em 360° é a quantidade de figuras diferentes. Esse é o tamanho do bloco.",
      v: [c("360{a volta inteira} / 90{cada giro} = 4{figuras no bloco}"), c("360{a volta inteira} / 45{cada giro} = 8{figuras no bloco}")],
    },
  ],
  "Uma figura, duas perguntas": [
    {
      t: "Seguir só o contorno",
      pq: "Uma figura com duas características pode ter dois ciclos de tamanhos diferentes. Olhando só o contorno, eu ignoro a cor por enquanto.",
      v: [tira(["triângulo", "círculo", "quadrado", "triângulo", "círculo", "quadrado"], { pos: true, corte: [2] })],
    },
    {
      t: "Seguir só a cor",
      pq: "Agora eu ignoro o contorno e leio só a cor. Ela alterna: escura, clara.",
      v: [tira(["escura", "clara", "escura", "clara", "escura", "clara"], { pos: true, corte: [1, 3] })],
    },
    {
      t: "Juntar as duas respostas",
      pq: "Para uma posição qualquer eu faço duas divisões: por 3, para o contorno, e por 2, para a cor. A figura inteira só se repete quando os dois ciclos fecham juntos, a cada 6 posições, pois 6 é o menor número que é múltiplo de 3 e de 2.",
      v: [c("3{ciclo do contorno} * 2{ciclo da cor} = 6{posições até fechar os dois}"), c("1{a 1ª figura|p} + 6{um ciclo completo dos dois} = 7{onde ela se repete inteira}")],
    },
  ],
  "O palito do meio é dos dois quadrados": [
    {
      t: "Contar o 1º quadrado",
      pq: "O 1º quadrado está sozinho e precisa dos 4 lados.",
      v: [c("4{lados do quadrado} * 1{palito em cada lado} = 4{palitos no 1º}")],
    },
    {
      t: "Contar o que cada quadrado novo traz",
      pq: "O quadrado novo encosta no anterior e usa o lado que já estava lá. Faltam só 3 palitos.",
      v: [c("4{lados do quadrado} - 1{o lado que já existe} = 3{palitos novos: a razão}")],
    },
    {
      t: "Conferir no 4º",
      pq: "Até o 4º quadrado são 3 pulos, cada um de 3 palitos.",
      v: [c("4{o 1º quadrado} + 3{pulos|p} * 3{palitos por pulo|r} = 13{palitos no 4º}"), duelo(["4 * 4 = 16", "Dei 4 palitos a cada quadrado. Os 3 do meio entraram duas vezes."], ["4 + 3 * 3 = 13", "O 1º com 4, e cada novo com 3."])],
      ok: "16 − 3 = 13: tirando os 3 palitos contados em dobro, as duas contas se encontram.",
    },
  ],
  "Entra uma peça em cada lado, e os cantos já estavam": [
    {
      t: "Contar o que entrou",
      pq: "De uma moldura para a seguinte, cada um dos 4 lados fica uma peça mais comprido.",
      v: [c("4{lados} * 1{peça nova em cada lado} = 4{a razão}")],
    },
    {
      t: "Deixar os cantos de fora",
      pq: "Os cantos pertencem a dois lados ao mesmo tempo. Eles já estão na 1ª moldura e não entram de novo.",
      v: [c("12 - 8 = 4{da 1ª para a 2ª}"), c("16 - 12 = 4{da 2ª para a 3ª: repetiu}")],
    },
    {
      t: "Levar até a 20ª",
      pq: "A 1ª moldura tem 8 peças, e até a 20ª são 19 pulos de 4 peças.",
      v: [c("8{a 1ª moldura} + 19{pulos|p} * 4{a razão|r} = 84{peças na 20ª}")],
    },
  ],
  "Hoje é pulo 0": [
    {
      t: "Numerar a partir do zero",
      pq: "“Daqui a 100 dias” conta dias andados, ou seja, pulos. Hoje eu ainda não andei nada, então hoje é o pulo 0.",
      v: [tira("qua qui sex sáb dom seg ter qua", { pos: [0, 1, 2, 3, 4, 5, 6, 7], alvo: [0, 7] })],
    },
    {
      t: "Tirar as semanas inteiras",
      pq: "A cada 7 pulos o dia da semana volta a ser o mesmo. As semanas inteiras não mudam nada.",
      v: [div(100, 7, "semanas inteiras", "pulos que valem", { un: "pulos" })],
    },
    {
      t: "Andar o resto",
      pq: "Só os 2 pulos do resto mudam o dia. Saindo da quarta, que é o pulo 0, eu ando 2.",
      v: [tira("qua qui sex", { pos: [0, 1, 2], alvo: [2] })],
      cuidado: "Contar hoje como 1 gasta um pulo sem andar, e a resposta sai um dia antes: quinta.",
    },
  ],
  "Troco letra por número, ando e volto para letra": [
    {
      t: "Trocar cada letra pelo número dela",
      pq: "Com letras eu não consigo subtrair. Com a posição de cada uma no alfabeto de 26 letras, a fila vira uma fila de números.",
      v: [tira("A C F J O", { pos: [1, 3, 6, 10, 15] })],
    },
    {
      t: "Subtrair os vizinhos",
      pq: "As diferenças não são iguais, porém crescem de 1 em 1. A regra está nos pulos.",
      v: [cad(1, "+2 +3 +4 +5", { alvo: [] })],
    },
    {
      t: "Dar o próximo pulo e voltar para letra",
      pq: "O próximo pulo é +6. Somando ao último número, sai a posição da letra seguinte, que eu procuro na tira do alfabeto.",
      v: [c("15{a posição do O|p} + 6{o próximo pulo|r} = 21{a posição da letra}"), tira("R S T U V", { pos: [18, 19, 20, 21, 22], alvo: [3] })],
    },
  ],
  "Dentro do grupo há duas filas": [
    {
      t: "Ler só a primeira letra",
      pq: "Cada grupo tem duas letras, e cada letra segue a própria regra. As primeiras andam uma letra para a frente por grupo.",
      v: [tira("A B C D E", { pos: [1, 2, 3, 4, 5], alvo: [4] })],
    },
    {
      t: "Ler só a segunda letra",
      pq: "As segundas letras andam uma para trás por grupo, saindo do Z, a 26ª.",
      v: [tira("Z Y X W V", { pos: [26, 25, 24, 23, 22], alvo: [4] })],
    },
    {
      t: "Ir direto ao 10º grupo",
      pq: "As duas filas são PAs de posições. A primeira sai do 1 e soma 1 por pulo. A segunda sai do 26 e perde 1 por pulo. Até o 10º grupo são 9 pulos.",
      v: [c("1{a posição do A|p} + 9{pulos|p} * 1 = 10{a 10ª letra: J}"), c("26{a posição do Z|p} - 9{pulos|p} * 1 = 17{a 17ª letra: Q}")],
    },
  ],

  /* ---------------- parte 7 ---------------- */
  "B pega cada número de A e separa os algarismos": [
    {
      t: "Contar os de um algarismo",
      pq: "A fila B escreve os algarismos de A um por um. Um número de um algarismo ocupa uma posição só.",
      v: [tira("1 4 7 1 0 1 3", { pos: true, corte: [0, 1, 2, 4], sob: ["do 1", "do 4", "do 7", "do 10", "do 10", "do 13", "do 13"], leg: "A fila B. Embaixo, de que número de A veio cada algarismo." })],
    },
    {
      t: "Contar os de dois algarismos",
      pq: "A partir do 10, cada número de A se parte em dois algarismos e ocupa duas posições de B.",
      v: [c("3{os de um algarismo|p} + 1 = 4{onde o 10 começa}"), c("3{os de um algarismo|p} + 2{os algarismos do 10} = 5{onde o 10 termina}")],
    },
    {
      t: "Separar número de posição",
      pq: "A posição em B depende de quantos algarismos já foram escritos, e não de quantos números. Por isso eu conto por faixas de tamanho.",
      v: [lin([["o 4º número de A", "é o 10"], ["a 4ª posição de B", "é o 1, só o primeiro algarismo do 10"]])],
    },
  ],
  "Reparto as posições de B por tamanho de número": [
    {
      t: "Somar as faixas já gastas",
      pq: "Os 3 números de um algarismo gastam 3 posições. Os 30 números de dois algarismos gastam 2 cada um.",
      v: [c("3{números de 1 algarismo} * 1 + 30{números de 2 algarismos} * 2 = 63{posições já gastas}")],
    },
    {
      t: "Dividir o que falta por 3",
      pq: "Depois da 63ª posição, cada número tem 3 algarismos. Tirando 63 da posição pedida e dividindo por 3, o quociente conta os números inteiros que passaram, e o resto diz em qual algarismo do número seguinte eu paro.",
      v: [lin([["resto 1", "1º algarismo do número seguinte"], ["resto 2", "2º algarismo do número seguinte"], ["resto 0", "último algarismo do número em que a conta fechou"]])],
    },
  ],
  "Só a coluna dos pares passa pelo zero": [
    {
      t: "Ler coluna por coluna",
      pq: "Em linhas de 3, cada coluna é uma PA. As três perdem 2 por linha, e o que muda é de onde cada uma sai.",
      v: [cad(200, "-2 -2", { leg: "A 1ª coluna, de cima para baixo", alvo: [] })],
    },
    {
      t: "Achar a coluna que chega ao zero",
      pq: "Tirando 2 de um número ímpar, o resultado continua ímpar. Só uma coluna que sai de um número par pode parar no 0. A do 200 precisa de 100 pulos, e 100 pulos depois da 1ª linha é a linha 101.",
      v: [c("200{de onde a coluna sai} / 2{perde por linha|r} = 100{pulos até o zero}"), c("100{pulos|p} + 1{a 1ª linha não pulou} = 101{a linha do zero}")],
    },
    {
      t: "Passar de linha para posição",
      pq: "Antes da linha 101 há 100 linhas completas, com 3 posições cada. O zero é o primeiro da linha seguinte.",
      v: [c("100{linhas completas|p} * 3{posições por linha} + 1{o zero abre a linha} = 301{a posição do zero}")],
    },
  ],
  "Com o mesmo denominador, a PA aparece": [
    {
      t: "Levar todas ao denominador 28",
      pq: "O 28 é múltiplo de 7 e de 14. Multiplicando em cima e embaixo pelo mesmo número, a fração muda de cara e continua valendo o mesmo.",
      v: [c("4 * 4 = 16{o numerador novo de 4/7}"), c("15 * 2 = 30{o numerador novo de 15/14}"), c("11 * 4 = 44{o numerador novo de 11/7}")],
    },
    {
      t: "Ler só os numeradores",
      pq: "Com o denominador igual em todas, a fila é a dos numeradores. A diferença entre vizinhos é sempre 7.",
      v: [cad(16, "+7 +7 +7 +7", { alvo: [] })],
      ok: "A razão da PA de frações é 7 sobre 28, que simplificada dá um quarto.",
    },
  ],
  "Mais perto de zero, dos dois lados": [
    {
      t: "Achar onde a diferença atravessa o zero",
      pq: "A diferença entre as duas filas diminui 4 por pulo. Com 24 pulos ela ainda é 3. No pulo seguinte ela passa para o lado negativo.",
      v: [cad(3, "-4 -4", { sob: ["25ª posição", "26ª", "27ª"], alvo: [1] })],
    },
    {
      t: "Comparar tamanhos, sem o sinal",
      pq: "“Menor diferença” pergunta qual par de termos está mais perto um do outro. Estar 1 acima ou 1 abaixo é a mesma distância. Então eu comparo os tamanhos.",
      v: [tira("3 1 5", { sob: ["25ª", "26ª", "27ª"], alvo: [1], leg: "O tamanho de cada diferença" })],
    },
    {
      t: "Testar o vizinho do outro lado",
      pq: "O último positivo, 3, parece o mais perto do zero. Só que o primeiro negativo pode estar mais perto ainda, e aqui está.",
      cuidado: "Quem para no último positivo marca a 25ª. A resposta é a 26ª.",
    },
  ],
  "Numero o caminho do bloco em volta das 9 letras": [
    {
      t: "Numerar por cima",
      pq: "Cada volta começa no mesmo lugar e segue no mesmo sentido. Numerando o caminho, a figura pedida vira uma posição dentro da volta.",
    },
    {
      t: "Numerar por baixo",
      pq: "Depois da virada pela esquerda, a contagem continua por baixo das letras, uma casa por letra.",
      v: [tira("A B C", { pos: [12, 13, 14], alvo: [2] })],
    },
    {
      t: "Somar o que veio antes",
      pq: "A posição na sequência toda é o que já passou nas voltas anteriores mais a posição dentro desta volta.",
      v: [c("88{figuras das voltas anteriores} + 14{posição nesta volta|p} = 102{a posição pedida}")],
    },
  ],
  "O número dado diz a linha das letras": [
    {
      t: "Reconhecer as tabuadas",
      pq: "Em linhas de 3, a 1ª coluna é a tabuada do 20, a 2ª a do 5 e a 3ª a do 4. O número da linha é o fator comum às três.",
      v: [cad(20, "+20 +20", { leg: "1ª coluna", alvo: [] }), cad(5, "+5 +5", { leg: "2ª coluna", alvo: [] }), cad(4, "+4 +4", { leg: "3ª coluna", alvo: [] })],
    },
    {
      t: "Achar a linha do 180",
      pq: "Dividindo o número da 1ª coluna por 20, sai a linha. Os outros dois da mesma linha são 5 e 4 vezes esse número.",
      v: [c("180 / 20 = 9{a linha}"), c("5 * 9{a linha|p} = 45{o K}"), c("4 * 9{a linha|p} = 36{o L}")],
    },
    {
      t: "Repetir com o 260",
      pq: "A mesma divisão localiza a outra linha, sem contar posição nenhuma.",
      v: [c("260 / 20 = 13{a linha}"), c("5 * 13{a linha|p} = 65{o M}"), c("4 * 13{a linha|p} = 52{o N}")],
    },
  ],
  "Resolvo uma fila e ganho a outra de graça": [
    {
      t: "Seguir a escada dos pulos",
      pq: "Na fila das posições ímpares os pulos não são iguais, porém sobem de 1 em 1. Eu continuo a mesma escada.",
      v: [cad(45, "-3 -2 -1 +0 +1", { alvo: [] })],
    },
    {
      t: "Comparar as duas filas",
      pq: "Cada termo escuro é o branco que vem logo antes dele, menos 4. Então basta resolver a fila branca e tirar 4.",
      v: [c("45{um branco} - 4 = 41{o escuro ao lado}"), c("42{o branco seguinte} - 4 = 38{o escuro ao lado}")],
    },
  ],
  "Cada termo responde de novo: dá para dividir por 6?": [
    {
      t: "Testar o 1.851 e o 1.850",
      pq: "Um número se divide por 6 quando é par e também múltiplo de 3. Eu testo as duas coisas: o último algarismo diz se é par, e a soma dos algarismos diz se é múltiplo de 3.",
      v: [lin([["1.851", "termina em 1: é ímpar. Não dá, tira 1."], ["1.850", "é par, porém 1 + 8 + 5 + 0 = 14, que não é múltiplo de 3. Tira 1."]])],
    },
    {
      t: "Dividir quando dá",
      pq: "O 1.848 passa nos dois testes, e a divisão é exata. O resultado volta para a mesma pergunta.",
      v: [c("1 + 8 + 4 + 8 = 21{múltiplo de 3}"), c("1.848 / 6 = 308{o próximo termo}"), c("306 / 6 = 51{duas posições adiante}")],
    },
    {
      t: "Seguir sem atalho",
      pq: "A conta de cada termo depende do termo anterior, e não da posição. Não há ciclo para dividir, então eu escrevo a fila inteira, posição por posição, numerando para não pular nenhuma.",
      v: [tira(["…", "19ª", "20ª", "21ª"], { alvo: [1, 3], sob: [null, "antepenúltimo", "penúltimo", "último"] })],
    },
  ],
  "Um bloco que vai, um bloco que volta": [
    {
      t: "Juntar dois blocos em um par",
      pq: "Os blocos se alternam: um com 5 letras indo e outro com 4 voltando. Sozinhos eles são diferentes. Juntos formam uma linha que se repete.",
      v: [c("5{letras indo} + 4{letras voltando} = 9{posições por par}")],
    },
    {
      t: "Ver quem abre cada par",
      pq: "Cada par começa uma letra depois do anterior: A, B, C, D, E. São 5 letras, então o 6º par volta a abrir em A, e o 7º abre em B.",
      v: [tira("A B C D E A B", { pos: true, alvo: [6], corte: [4], leg: "A letra que abre cada par. Embaixo, o número do par." })],
    },
    {
      t: "Localizar a 60ª posição",
      pq: "Dividindo por 9, o quociente conta os pares completos, e o resto diz a casa dentro do par seguinte.",
      v: [div(60, 9, "pares completos", "casa dentro do 7º par", { un: "a posição" })],
    },
  ],
  "O J K volta cedo, o J K L N só na 16ª": [
    {
      t: "Marcar o começo e desconfiar",
      pq: "O bloco começa com J K L N. Na 5ª posição aparece J K de novo, porém seguido de M. A continuação é outra, então o bloco não recomeçou ali.",
      v: [lin([["1ª posição", "J K L N …"], ["5ª posição", "J K M …: começa igual e continua diferente"]])],
    },
    {
      t: "Achar o recomeço inteiro",
      pq: "Só depois da 15ª letra o começo volta completo, J K L N. O bloco tem 15 letras, e dentro dele eu conto quantas vezes cada letra aparece.",
      v: [c("16{onde recomeça|p} - 1 = 15{o tamanho do bloco}"), tira("7 11 15", { sob: ["1º M", "2º M", "3º M"], leg: "As posições do M dentro do bloco" })],
    },
  ],
  "Seis setas em sete vértices": [
    {
      t: "Contar as setas",
      pq: "Cada figura tem 2 setas, e são 3 figuras para sobrepor.",
      v: [c("3{figuras} * 2{setas em cada uma} = 6{setas}")],
    },
    {
      t: "Contar o vértice que sobra",
      pq: "O heptágono tem 7 vértices. Se as 6 setas caem em vértices diferentes, fica exatamente 1 vazio.",
      v: [c("7{vértices} - 6{setas, uma em cada vértice} = 1{vértice vazio}")],
      cuidado: "A conta só vale se nenhuma seta cair em cima de outra. Por isso eu passo uma por uma para o mesmo desenho.",
    },
  ],
  "O número de antes diz qual é a vogal": [
    {
      t: "Ligar o número à vogal",
      pq: "As vogais se repetem de 5 em 5: A, E, I, O, U. O número escrito antes da vogal é a posição dela nessa contagem, e o resto da divisão por 5 diz qual é.",
      v: [tira("A E I O U", { sob: ["resto 1", "resto 2", "resto 3", "resto 4", "resto 0"] })],
    },
    {
      t: "Escolher o número que manda",
      pq: "A vogal vem depois do número dela. O traço que fica antes do 70 pertence ao número anterior, o 69.",
      v: [div(69, 5, "voltas completas", "é a 4ª vogal", { un: "o número de antes" }), tira("A E I O U", { pos: true, alvo: [3] })],
      cuidado: "Dividir o 70 daria resto 0 e a vogal U. Quem manda é o número que vem antes do traço.",
    },
  ],

  /* ---------------- questões novas ---------------- */
  "O sinal separa as filas": [
    {
      t: "Separar pelo sinal",
      pq: "Os sinais se alternam, e isso costuma indicar duas filas encaixadas: uma só de negativos e outra só de positivos.",
      v: [tira("−3 1 −5 3 −7 5", { pos: true, alvo: [1, 3, 5] })],
    },
    {
      t: "Ler a fila dos negativos",
      pq: "De −3 para −5 a fila anda para a esquerda na reta, ou seja, perde 2. A razão é −2.",
      v: [cad("-3", "-2 -2 -2", { leg: "As posições ímpares" })],
    },
    {
      t: "Ler a fila dos positivos",
      pq: "Os positivos sobem 2 por vez. “Respectivamente” pede as respostas na ordem em que os termos aparecem na sequência: primeiro o negativo, depois o positivo.",
      v: [cad(1, "+2 +2 +2", { leg: "As posições pares" })],
    },
  ],
};
