import { c, cad, div, duelo, lin, tira, type Roteiros } from "./tipos";

/* Roteiros das figuras desenhadas dentro das partes 1 e 2, e da figura dos limites. */
export const d5: Roteiros = {
  "O próprio 100 entra ou não entra?": [
    {
      t: "Testar um número de cada lado",
      pq: "Uma expressão como “maior que 100” corta a reta em dois pedaços. O 99 e o 101 mostram qual pedaço serve. Eles não dizem nada sobre o próprio 100, e é nele que a banca prepara a pegadinha.",
      v: [tira("99 100 101", { alvo: [1], sob: ["de um lado", "a fronteira", "do outro lado"] })],
    },
    {
      t: "Decidir a fronteira",
      pq: "A fronteira entra quando a expressão aceita a igualdade. “Pelo menos 100” é 100 ou mais. “No máximo 100” é 100 ou menos. “Maior que” e “menor que” não aceitam ser igual.",
      v: [lin([["“maior que 100”", "101, 102, … O 100 fica de fora."], ["“pelo menos 100”", "100, 101, 102, … O 100 entra."], ["“menor que 100”", "…, 98, 99. O 100 fica de fora."], ["“no máximo 100”", "…, 98, 99, 100. O 100 entra."]])],
      cuidado: "“Não menos que 100” é o mesmo que “pelo menos 100”, e “não mais que 100” é o mesmo que “no máximo 100”.",
    },
  ],

  /* ---------------- parte 1 ---------------- */
  "Mesmas pessoas, outra ordem, outra sequência": [
    {
      t: "Separar termo de posição",
      pq: "Sequência é uma lista em que a ordem importa. Cada elemento é um termo, e o lugar que ele ocupa é a posição. Eu conto a posição a partir do começo da fila, que aqui é o balcão.",
      v: [tira(["Ana", "Bruno", "Carla", "Davi"], { pos: true, alvo: [2] })],
    },
    {
      t: "Trocar a ordem",
      pq: "Um conjunto não muda quando eu troco a ordem dos elementos. Uma sequência muda, pois cada posição passa a guardar outro termo.",
      v: [tira(["Bruno", "Ana", "Carla", "Davi"], { pos: true, alvo: [0, 1], leg: "Depois da troca, o 1º termo é outro" })],
    },
  ],
  "Dois números em cada caixa, com funções diferentes": [
    {
      t: "Ler o número de dentro",
      pq: "O termo é o conteúdo da caixa. É ele que cresce, diminui, entra em soma e em multiplicação.",
      v: [tira(["…", "14", "…"], { alvo: [1], sob: [null, "o termo: o valor", null] })],
    },
    {
      t: "Ler o número de baixo",
      pq: "A posição é o endereço da caixa: 1ª, 2ª, 3ª. A prova escreve só os termos, separados por vírgula. O número da posição sou eu que escrevo embaixo, contando da esquerda.",
      v: [tira(["…", "14", "…"], { pos: [null, 4, null], alvo: [1], sob: [null, "a posição: o lugar", null] })],
    },
    {
      t: "Dizer a frase na ordem certa",
      pq: "Na frase, a posição vem primeiro e o termo vem depois: “o 4º termo é 14”. Invertendo, eu falo de uma caixa que nem está no desenho.",
      v: [duelo(["o 14º termo é 4", "Troquei o endereço pelo conteúdo. Estou falando da 14ª caixa."], ["o 4º termo é 14", "Primeiro o lugar, depois o valor."])],
    },
  ],
  "Como se lê a escrita da prova": [
    {
      t: "Ler a letra",
      pq: "A letra só batiza a sequência, para eu não precisar escrever “a fila” toda vez. Ela não tem valor e não entra em conta.",
      v: [lin([["a_4 = 14", "a fila se chama a"], ["b_4 = 14", "a mesma informação, se a fila se chamasse b"]])],
    },
    {
      t: "Ler o número pequeno",
      pq: "O número escrito embaixo, à direita da letra, é a posição. Ele nunca é o valor do termo.",
      v: [lin([["a_4", "leio primeiro o 4: “na 4ª caixa…”"]])],
    },
    {
      t: "Ler o que vem depois do igual",
      pq: "Depois do igual está o valor guardado naquela posição. A leitura completa junta os dois, na ordem: lugar, depois valor.",
      v: [duelo(["a_{14} = 4", "Diz que a 14ª caixa guarda o 4. É outra caixa."], ["a_4 = 14", "Diz que a 4ª caixa guarda o 14."])],
    },
  ],
  "Dois termos aceitam duas regras. O terceiro escolhe": [
    {
      t: "Ver as duas leituras",
      pq: "Com dois termos só existe um pulo, e um pulo sozinho não mostra repetição. Do 2 ao 4, somar 2 e multiplicar por 2 dão o mesmo resultado.",
      v: [c("2 + 2 = 4{se a regra for somar 2}"), c("2 * 2 = 4{se a regra for dobrar}")],
    },
    {
      t: "Testar com o 8",
      pq: "Na PG, o que se repete é a divisão de um termo pelo anterior. Com o 8, as duas divisões dão 2.",
      v: [c("4 / 2 = 2{1º pulo}"), c("8 / 4 = 2{2º pulo: repetiu}")],
    },
    {
      t: "Testar com o 6",
      pq: "Na PA, o que se repete é a subtração de um termo pelo anterior. Com o 6, as duas subtrações dão 2. A regra só aparece no segundo pulo, e por isso eu confiro sempre três termos.",
      v: [c("4 - 2 = 2{1º pulo}"), c("6 - 4 = 2{2º pulo: repetiu}")],
    },
  ],
  "Uma pergunta por vez, da mais rápida para a mais demorada": [
    {
      t: "Descer até o primeiro sim",
      pq: "As perguntas estão em ordem de custo. As de cima se respondem de olho, e as de baixo pedem conta. Fazendo nessa ordem, eu não gasto tempo com um teste demorado quando um rápido já resolvia.",
    },
    {
      t: "Exigir que a regra sirva para todos",
      pq: "Uma regra que explica os três primeiros termos e falha no quarto não é a regra da fila. Antes de aceitar o sim, eu passo a regra por todos os termos dados, inclusive o último.",
      cuidado: "A banca costuma pôr o termo que quebra a regra fácil justamente no fim da fila.",
    },
  ],

  /* ---------------- parte 2 ---------------- */
  "A mesma diferença em todos os vãos": [
    {
      t: "Subtrair vizinhos na ordem certa",
      pq: "A razão é o que eu somo para ir de um termo ao seguinte. Para achar, eu faço a conta ao contrário: o da direita menos o da esquerda. Nessa ordem, o sinal do resultado já diz se a fila sobe ou desce.",
      v: [c("7{o da direita} - 3{o da esquerda} = 4{o 1º vão}")],
    },
    {
      t: "Repetir em todos os vãos",
      pq: "PA é a fila em que essa diferença é sempre a mesma. Um vão só não prova nada, e um vão diferente já derruba.",
      v: [c("11 - 7 = 4{o 2º vão}"), c("15 - 11 = 4{o 3º vão}")],
    },
    {
      t: "Dar nome ao número que se repetiu",
      pq: "A diferença constante entre vizinhos se chama razão, e a letra dela é r. Com o 1º termo e a razão, a fila inteira está determinada.",
      v: [cad(3, "+4 +4 +4", { alvo: [] })],
    },
  ],
  "Andar para a direita é somar": [
    {
      t: "Contar as casas na reta",
      pq: "Na reta, somar é andar para a direita. Do −9 ao −6 eu ando 3 casas para a direita, então o pulo é +3, mesmo com os dois números sendo negativos.",
      v: [c("-6{o da direita} - (-9{o da esquerda}) = 3{a razão}"), cad("-9", "+3 +3 +3 +3", { alvo: [] })],
    },
    {
      t: "Comparar negativos pela posição",
      pq: "Entre negativos, o que tem o algarismo maior está mais longe do zero, para a esquerda. Mais à esquerda é menor. Então −6 é menor que −3, e a fila está crescendo.",
      v: [tira("−9 −6 −3 0 3", { sob: ["o menor", null, null, null, "o maior"] })],
    },
  ],
  "O sinal da razão é o sentido da escada": [
    {
      t: "Fazer sempre a mesma conta",
      pq: "A razão sai do segundo termo menos o primeiro, em qualquer PA. O sinal do resultado é o sentido: positivo sobe, negativo desce, zero deixa todos iguais.",
      v: [lin([["razão positiva", "cada termo é maior que o anterior: crescente"], ["razão negativa", "cada termo é menor que o anterior: decrescente"], ["razão zero", "todos os termos são iguais: constante"]])],
    },
    {
      t: "Aceitar a razão negativa",
      pq: "Na fila que desce, a conta dá negativo, e é esse número negativo que eu uso. Somar −3 é o mesmo que tirar 3, e a regra continua igual.",
      v: [c("8{o segundo} - 11{o primeiro} = -3{a razão}"), cad(11, "-3 -3", { alvo: [] })],
      cuidado: "Inverter a conta para “dar positivo”, 11 − 8 = 3, cria uma fila que sobe: 11, 14, 17.",
    },
  ],
  "O 3 já estava lá, e cada pulo empilha um 4": [
    {
      t: "Separar o que não é pulo",
      pq: "O 1º termo é o ponto de partida. Ele está em todos os termos, pois todos saíram dele, e não custou pulo nenhum.",
      v: [c("3{o 1º termo} + 0{nenhum pulo|p} * 4{a razão|r} = 3{o 1º termo}")],
    },
    {
      t: "Contar os pulos de cada termo",
      pq: "O 1º termo tem 0 pulos, o 2º tem 1, o 3º tem 2. A quantidade de pulos é sempre a posição menos 1, pois a primeira caixa não pulou.",
      v: [tira("0 1 2 3 4", { pos: true, leg: "Nas casas, os pulos. Embaixo, em azul, a posição." })],
    },
    {
      t: "Escrever a regra",
      pq: "Juntando as duas partes: o termo da posição n é o 1º termo mais (n − 1) pulos, cada um do tamanho da razão.",
      v: [lin([["a_n = a_1 + (n − 1) * r", "o 1º termo, mais os pulos vezes a razão"]]), c("3{o 1º termo} + (5{a posição|p} - 1) * 4{a razão|r} = 19{o 5º termo}")],
    },
  ],
  "Vinte caixas, dezenove vãos": [
    {
      t: "Contar os vãos",
      pq: "Pulo é o vão entre duas caixas vizinhas. Em uma fila de 20 caixas há 19 vãos, pois depois da última caixa não vem vão nenhum.",
      v: [c("20{caixas|p} - 1{a 1ª não pulou} = 19{pulos}")],
    },
    {
      t: "Andar os pulos a partir do 3",
      pq: "Cada pulo soma a razão, 4. Dezenove pulos somam 19 vezes 4. O 3 entra uma vez só, como ponto de partida.",
      v: [c("3{o 1º termo} + 19{pulos|p} * 4{a razão|r} = 79{o 20º termo}")],
    },
    {
      t: "Ver aonde levam 20 pulos",
      pq: "Vinte pulos saindo da 1ª caixa passam da 20ª e param na 21ª. O número está certo, só que para outra pergunta.",
      v: [duelo(["3 + 20 * 4 = 83", "Usei a posição no lugar dos pulos. O 83 é o 21º termo."], ["3 + 19 * 4 = 79", "Usei 20 − 1 = 19 pulos. O 79 é o 20º termo."])],
    },
  ],
  "“No 6º mês” e “6 meses depois” param em caixas diferentes": [
    {
      t: "Ler “no 6º mês”",
      pq: "“No 6º” aponta uma caixa: é posição. Até a 6ª caixa são 5 pulos, pois a primeira não pulou.",
      v: [c("50{janeiro} + (6{a posição|p} - 1) * 10{por mês|r} = 100{junho}")],
    },
    {
      t: "Ler “6 meses depois”",
      pq: "“Depois” conta os vãos andados: já são pulos, e não se tira 1. Seis vãos depois de janeiro é julho, a 7ª caixa.",
      v: [c("50{janeiro} + 6{pulos|p} * 10{por mês|r} = 110{julho}")],
    },
    {
      t: "Apontar com o dedo",
      pq: "O mesmo 6 pode contar caixas ou contar vãos. Se conta caixas, eu tiro 1 para ter os pulos. Se conta vãos, eu uso direto.",
      v: [lin([["“no 6º mês”, “o 6º termo”", "conta caixas: 6 − 1 = 5 pulos"], ["“6 meses depois”, “após 6 aumentos”", "conta vãos: 6 pulos"]])],
    },
  ],
  "Saio de onde eu tenho valor": [
    {
      t: "Escolher o ponto de partida",
      pq: "A regra do termo geral não exige o 1º termo. Ela funciona de qualquer caixa conhecida: o valor de onde saio, mais os pulos vezes a razão.",
      v: [lin([["a_n = a_k + (n − k) * r", "saindo da posição k, que eu conheço"]])],
    },
    {
      t: "Andar para a frente",
      pq: "Entre duas posições, os pulos são a diferença entre elas. Para a frente, cada pulo soma a razão.",
      v: [c("15{aonde vou|p} - 7{de onde saio|p} = 8{pulos}"), c("30{o 7º termo} + 8{pulos|p} * 4{a razão|r} = 62{o 15º termo}")],
    },
    {
      t: "Andar para trás",
      pq: "Para trás, cada pulo desfaz uma soma: tira a razão. O “menos 1” não aparece, pois subtrair duas posições já deu os vãos.",
      v: [c("7{de onde saio|p} - 2{aonde vou|p} = 5{pulos}"), c("30{o 7º termo} - 5{pulos|p} * 4{a razão|r} = 10{o 2º termo}")],
      ok: "Do 2º ao 15º são 13 pulos, e 10 + 13 * 4 = 62. Os dois resultados conversam.",
    },
  ],
  "Distância andada, repartida pelos pulos": [
    {
      t: "Contar os vãos entre as duas caixas",
      pq: "Entre o 3º e o 8º há 4 caixas vazias, porém o que interessa são os vãos. Vãos entre duas posições são a diferença delas.",
      v: [tira("11 _ _ _ _ 36", { pos: [3, 4, 5, 6, 7, 8], alvo: [0, 5] }), c("8{posição final|p} - 3{posição inicial|p} = 5{vãos}")],
    },
    {
      t: "Repartir a distância",
      pq: "A fila subiu de 11 para 36. Esses 25 foram andados em 5 pulos iguais, então cada pulo vale a quinta parte.",
      v: [c("(36{o 8º termo} - 11{o 3º termo}) / 5{vãos|p} = 5{a razão}")],
    },
    {
      t: "Preencher e voltar ao começo",
      pq: "Preencher as caixas vazias confere a razão: o último pulo precisa cair exatamente no 36. Depois, para achar o 1º termo, eu volto 2 pulos a partir do 3º.",
      v: [cad(11, "+5 +5 +5 +5 +5", { alvo: [0, 5] }), c("11{o 3º termo} - 2{pulos para trás|p} * 5{a razão|r} = 1{o 1º termo}")],
    },
  ],
  "O 100 caiu no meio de um pulo": [
    {
      t: "Chegar o mais perto possível",
      pq: "Para saber se o 100 pertence, eu vejo se algum número inteiro de pulos cai nele. Com 31 pulos eu paro no 98.",
      v: [c("5{o 1º termo} + 31{pulos|p} * 3{a razão|r} = 98{ainda antes do 100}")],
    },
    {
      t: "Dar mais um pulo",
      pq: "O pulo seguinte soma 3 e leva ao 101. Não existe pulo pela metade, então a fila nunca para no 100.",
      v: [cad(95, "+3 +3", { sob: ["30 pulos", "31 pulos", "32 pulos"], alvo: [] })],
    },
    {
      t: "Usar o resto como aviso",
      pq: "A distância do 1º termo até o 100 é 95. Se 95 fosse múltiplo de 3, um número inteiro de pulos chegaria lá. Sobrou resto, então o 100 fica entre dois termos.",
      v: [c("100 - 5{o 1º termo} = 95{distância}"), div(95, 3, "pulos inteiros", "o que faltou", { un: "distância" })],
    },
  ],
  "Acho quem abre, quem fecha e conto a fila": [
    {
      t: "Achar o primeiro múltiplo",
      pq: "Os múltiplos de 7 são uma PA de razão 7. Dividindo 100 por 7, o quociente 14 aponta o último múltiplo antes do 100. O primeiro da faixa é o seguinte.",
      v: [div(100, 7, "múltiplos antes do 100", "passou do 98", { un: "começo da faixa" }), c("7 * 15{o seguinte ao 14º|p} = 105{o primeiro da faixa}")],
    },
    {
      t: "Achar o último múltiplo",
      pq: "Dividindo 300 por 7, o quociente 42 aponta o último múltiplo que ainda cabe. Aqui eu não somo 1, pois quero quem está dentro.",
      v: [div(300, 7, "múltiplos até o 300", "sobra até o 300", { un: "fim da faixa" }), c("7 * 42{o último que cabe|p} = 294{o último da faixa}")],
    },
    {
      t: "Contar os termos",
      pq: "De 105 a 294, andando de 7 em 7, são 27 pulos. Termos são pulos mais 1, pois o 105 já estava lá.",
      v: [c("(294{o último} - 105{o primeiro}) / 7{a razão|r} + 1{o 105 não pulou} = 28{múltiplos}"), c("42{o número do último|p} - 14{os que ficaram antes|p} = 28{múltiplos}")],
    },
  ],
  "O pulo que atravessa o zero": [
    {
      t: "Dividir a distância até o zero",
      pq: "A fila sai do 50 e perde 3 por pulo. Dividindo 50 por 3, o quociente diz quantos pulos inteiros cabem antes do zero, e o resto é o número em que eu paro.",
      v: [div(50, 3, "pulos que cabem", "onde eu paro", { un: "distância até o zero" }), c("50{o 1º termo} - 16{pulos|p} * 3{a razão|r} = 2{o 17º termo}")],
    },
    {
      t: "Dar o pulo que atravessa",
      pq: "O 2 ainda é positivo. Tirando 3 dele, o resultado fica negativo pela primeira vez. Foram 17 pulos, e pulos mais 1 dá a posição.",
      v: [c("2 - 3 = -1{o primeiro negativo}"), c("17{pulos|p} + 1{o 1º termo não pulou} = 18{a posição}")],
    },
    {
      t: "Não arredondar para baixo",
      pq: "Em outras questões o resto se joga fora. Aqui a pergunta é pelo primeiro negativo, e ele só aparece no pulo seguinte ao do quociente.",
      v: [lin([["“último termo positivo”", "16 pulos: o 17º termo, que vale 2"], ["“primeiro termo negativo”", "17 pulos: o 18º termo, que vale −1"]])],
    },
  ],
  "O que sobra de um lado completa o outro": [
    {
      t: "Medir a sobra e a falta",
      pq: "Em três termos seguidos de PA, o da direita é o do meio mais a razão, e o da esquerda é o do meio menos a razão. A sobra de um é igual à falta do outro.",
      v: [c("17 - 12{o do meio} = 5{sobra}"), c("12{o do meio} - 7 = 5{falta}")],
    },
    {
      t: "Passar a sobra para o menor",
      pq: "Tirando 5 do maior e dando ao menor, a soma dos três não muda, e os três ficam iguais ao do meio.",
      v: [c("17 - 5 = 12{o maior, depois de ceder}"), c("7 + 5 = 12{o menor, depois de receber}")],
    },
    {
      t: "Tirar a propriedade",
      pq: "Como as duas pontas juntas valem dois termos do meio, o do meio é a metade da soma das pontas. Isso acha o termo central sem saber a razão.",
      v: [c("(7 + 17) / 2 = 12{o termo do meio}")],
    },
  ],
  "Quatro vazias, seis termos, cinco vãos": [
    {
      t: "Contar as caixas",
      pq: "Inserir 4 termos entre 10 e 35 cria 4 caixas novas no meio. Com as duas pontas, a fila fica com 6 termos.",
      v: [tira("10 _ _ _ _ 35", { pos: true, alvo: [0, 5] }), c("4{as vazias} + 2{as pontas} = 6{termos}")],
    },
    {
      t: "Contar os vãos e repartir",
      pq: "Seis caixas têm 5 vãos. A distância entre as pontas, 25, é andada nesses 5 pulos iguais.",
      v: [c("6{termos|p} - 1 = 5{vãos}"), c("(35 - 10) / 5{vãos|p} = 5{a razão}")],
      cuidado: "Dividir por 4, a quantidade de termos inseridos, daria 6,25, e a fila não fecharia no 35.",
    },
    {
      t: "Preencher e conferir a chegada",
      pq: "A prova de que a razão está certa é o último pulo cair exatamente na ponta dada.",
      v: [cad(10, "+5 +5 +5 +5 +5", { alvo: [0, 5] })],
    },
  ],
  "As pontas se encontram ou não?": [
    {
      t: "Dividir para achar os vãos",
      pq: "Dividir o comprimento pela distância entre os postes conta os espaços entre eles, e não os postes.",
      v: [c("60{comprimento} / 12{distância entre postes} = 5{vãos}")],
    },
    {
      t: "Contar postes em linha reta",
      pq: "Na rua, a fila tem começo e fim. Cada vão termina em um poste, e ainda existe o poste que abre a fila.",
      v: [c("5{vãos|p} + 1{o poste do começo} = 6{postes}")],
    },
    {
      t: "Contar postes em volta",
      pq: "Na praça a fila fecha em si mesma. O último vão termina no poste em que a contagem começou, e ele não entra de novo.",
      v: [lin([["em linha: rua, cerca, fila", "postes = vãos + 1"], ["em volta: praça, pista, mesa redonda", "postes = vãos"]])],
    },
  ],
  "A escada e a cópia virada formam um retângulo": [
    {
      t: "Dizer o que eu quero",
      pq: "A soma dos termos é a área da escada: cada coluna tem a altura de um termo.",
      v: [c("2 + 5 + 8 + 11 = 26{a soma, feita na ordem}")],
    },
    {
      t: "Encaixar a cópia virada",
      pq: "Na cópia virada, a coluna mais alta fica em cima da mais baixa. De uma coluna para a seguinte, uma escada sobe 3 e a outra desce 3, então a altura total não muda.",
      v: [c("2 + 11 = 13{1ª coluna}"), c("5 + 8 = 13{2ª coluna}"), c("8 + 5 = 13{3ª coluna}"), c("11 + 2 = 13{4ª coluna}")],
    },
    {
      t: "Tirar a metade do retângulo",
      pq: "O retângulo tem 4 colunas de 13 e contém duas escadas iguais. A soma que eu quero é uma delas.",
      v: [c("(2{o primeiro} + 11{o último}) * 4{termos|p} / 2{são duas escadas} = 26{a soma}")],
    },
  ],
  "Uma coluna ou todas as colunas": [
    {
      t: "Ler “no 10º dia”",
      pq: "“No” aponta um dia só. É um termo, e a conta é a do termo geral, com 9 pulos.",
      v: [c("2{o 1º dia} + 9{pulos|p} * 0,5{a mais por dia|r} = 6,5{km no 10º dia}")],
    },
    {
      t: "Ler “nos 10 primeiros dias”",
      pq: "“Nos” junta todos os dias. É a soma, e ela precisa do primeiro termo, do último e da quantidade.",
      v: [c("(2{o 1º dia} + 6,5{o 10º dia}) * 10{dias|p} / 2 = 42,5{km ao todo}")],
      cuidado: "A soma usa o 6,5 que saiu da primeira conta. Sem o último termo, a soma não começa.",
    },
  ],
  "Para começar no 6º, eu retiro até o 5º": [
    {
      t: "Somar desde o começo",
      pq: "A regra da soma sempre parte do 1º termo. Para chegar ao 15º, eu somo os 15 primeiros, sabendo que veio coisa a mais.",
      v: [tira("1 2 3 4 5 6 … 15", { claro: [0, 1, 2, 3, 4], alvo: [5, 6, 7], leg: "As posições. Em amarelo, o que foi pedido." })],
    },
    {
      t: "Retirar o que veio a mais",
      pq: "O que sobra na frente são as posições 1 a 5, ou seja, S_5. Tirando S_5 de S_{15}, fica exatamente do 6º ao 15º.",
      v: [lin([["S_{15} − S_5", "do 6º ao 15º: o 6º fica"], ["S_{15} − S_6", "do 7º ao 15º: o 6º foi embora"]])],
    },
    {
      t: "Contar quantos ficaram",
      pq: "Quando as duas pontas contam, a quantidade é a diferença mais 1. Pelo outro caminho, dos 15 termos saíram 5.",
      v: [c("15 - 5{os retirados} = 10{termos}"), c("15{o último|p} - 6{o primeiro|p} + 1{as duas pontas contam} = 10{termos}")],
    },
  ],
};
