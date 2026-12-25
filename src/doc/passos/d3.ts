import { c, cad, div, duelo, lin, partes, tira, type Roteiros } from "./tipos";

/* Roteiros das figuras de figurasNovas.tsx. */
export const d3: Roteiros = {
  "Os 35 acertos da nota 5, um quadrado para cada": [
    {
      t: "Somar os mínimos de cada bloco",
      pq: "O primeiro corte olha cada bloco separado: 8 em Português e 15 em Direito. Somando os dois, eu vejo quantos acertos esse corte já traz.",
      v: [c("8{mínimo de Português} + 15{mínimo de Direito} = 23{acertos que o 1º corte garante}")],
      ok: "8 é metade das 16 de Português, e 15 é metade das 30 de Direito.",
    },
    {
      t: "Ver quanto falta para o corte geral",
      pq: "O segundo corte olha a prova inteira: metade das 70. Os mínimos dos blocos somam só 23, então cumprir o primeiro corte ainda não basta. A diferença precisa vir de algum lugar, e as 7 de Raciocínio Lógico cobrem mais da metade dela.",
      v: [c("70{questões da prova} / 2 = 35{a nota 5}"), partes(35, [[8, "Português"], [15, "Direito"], [12, "ainda faltam", "m"]], { un: "acertos" }), c("35{a nota 5} - 23{o que os mínimos dão} = 12{acertos que faltam}")],
      ok: "8 + 15 + 12 = 35.",
    },
  ],
  "O que foi preciso fazer primeiro em cada questão": [
    {
      t: "Somar as duas linhas maiores",
      pq: "Em 27 questões, duas ferramentas abriram quase dois terços delas. Por isso, diante de uma questão nova, os dois primeiros testes são esses: separar em filas e procurar ciclo.",
      v: [partes(27, [[8, "separar em filas"], [9, "ciclo e resto"], [5, "contar por partes"], [5, "outras cinco"]], { un: "questões" }), c("8{separar em filas} + 9{ciclo e resto} = 17{das 27}")],
      ok: "8 + 9 + 5 + 5 = 27. As cinco últimas linhas têm 1 questão cada.",
    },
    {
      t: "Notar o que não é primeiro passo",
      pq: "A regra da PA resolve uma fila que já está limpa. Na prova, a fila quase nunca vem limpa: primeiro eu separo, corto ou agrupo, e só depois a regra tem onde entrar.",
      v: [lin([["1º", "separar: achar a fila ou o bloco que tem regra"], ["2º", "reconhecer: é soma, multiplicação ou ciclo?"], ["3º", "só então a conta: termo geral, soma ou divisão com resto"]])],
    },
  ],
  "50 em grupos de 4: até onde a tabuada cabe": [
    {
      t: "Subir a tabuada do 4",
      pq: "Dividir 50 por 4 é perguntar quantos grupos inteiros de 4 cabem em 50. Eu subo a tabuada até o último resultado que ainda não passa de 50.",
      v: [div(50, 4, "grupos inteiros", "o que sobra", { un: "o total" })],
    },
    {
      t: "Contar o que falta até o 50",
      pq: "O resto é a distância entre o fim do último grupo completo e o número dividido. Ele sempre é menor que o tamanho do grupo, senão caberia mais um grupo.",
      v: [c("50{o total} - 48{onde o 12º grupo para} = 2{o resto}")],
      ok: "O resto, 2, é menor que 4. Se desse 4 ou mais, eu teria parado a tabuada cedo demais.",
    },
    {
      t: "Ver por que não são 13",
      pq: "Um grupo só conta no quociente quando está completo. O 13º grupo precisaria chegar a 52, e só existem 50.",
      v: [c("13{grupos|p} * 4{em cada grupo} = 52{passou de 50}"), duelo(["50 ÷ 4 = 13", "Contei o grupo que só começou. 13 * 4 = 52, e 52 é mais que 50."], ["50 ÷ 4 = 12, resto 2", "12 grupos completos e 2 soltos: 12 * 4 + 2 = 50."])],
    },
  ],
  "A conta deu exata, porém para o lado errado": [
    {
      t: "Marcar onde a PA começa",
      pq: "Uma PA dada pelo 1º termo só existe dele em diante. O 5 é a 1ª caixa, e à esquerda dele não há posição.",
      v: [cad(5, "+3 +3 +3", { sob: ["1ª", "2ª", "3ª", "4ª"], alvo: [0] })],
    },
    {
      t: "Fazer o teste de pertencer",
      pq: "Para saber se um número pertence, eu vejo a distância dele até o 1º termo e divido pela razão. Aqui a distância saiu negativa: o 2 está antes do 5. A divisão foi exata, porém o número de pulos é −1, um pulo para trás.",
      v: [c("2{o número testado} - 5{o 1º termo} = -3{distância}"), c("-3{distância} / 3{a razão|r} = -1{pulos}")],
    },
    {
      t: "Fazer a segunda pergunta",
      pq: "Resto zero diz só que o número está na mesma grade da PA. Falta saber se ele está do lado que existe. Pulos negativos apontam para antes da 1ª posição.",
      v: [lin([["1ª pergunta", "a distância dividida pela razão deu exata? Aqui, sim."], ["2ª pergunta", "o número de pulos é zero ou positivo? Aqui, não: deu −1."]]), cad(2, "+3", { sob: ["posição 0: não existe", "1ª"], alvo: [] })],
      cuidado: "O 2 costuma aparecer como alternativa. Ele passa no primeiro teste e cai no segundo.",
    },
  ],
  "Sobrou resto ou deu exato? Muda quem passa primeiro": [
    {
      t: "Caso em que sobra resto",
      pq: "O quociente diz quantos pulos inteiros cabem antes da marca. Com resto, o último pulo que cabe para antes do zero, em cima do próprio resto. O pulo seguinte atravessa, com qualquer palavra do enunciado.",
      v: [div(50, 3, "pulos que cabem", "onde eu paro", { un: "distância até o zero" }), cad(5, "-3 -3", { sob: ["15 pulos", "16 pulos", "17 pulos"] }), c("16{pulos que cabem|p} + 1{o que atravessa} = 17{pulos até passar do zero}")],
    },
    {
      t: "Caso em que dá exato",
      pq: "Sem resto, o último pulo cai exatamente em cima da marca. Aí a palavra decide. “Menor que zero” não aceita o zero e pede mais um pulo. “Não positivo” aceita o zero, e o próprio 16º pulo já serve.",
      v: [div(48, 3, "pulos que cabem", "nada sobra", { un: "distância até o zero" }), cad(3, "-3 -3", { sob: ["15 pulos", "16 pulos", "17 pulos"], alvo: [1] }), lin([["“menor que zero”", "o zero não entra: 16 + 1 = 17 pulos"], ["“não positivo”", "o zero entra: bastam 16 pulos"]])],
      cuidado: "Pulo não é posição. Depois de 16 pulos eu estou no 17º termo, pois o 1º termo não pulou.",
    },
  ],
  "Quantidade par: a média cai no vão": [
    {
      t: "Procurar o termo do meio",
      pq: "Com 4 termos, dois ficam de cada lado, e o centro da fila cai entre o 2º e o 3º. Não há caixa ali.",
      v: [tira("3 7 11 15", { pos: true, corte: [1], leg: "O corte grosso marca o centro: ele cai entre duas caixas" })],
    },
    {
      t: "Calcular a média mesmo assim",
      pq: "A média existe mesmo sem termo no meio: é o total dividido pela quantidade. Ela fica na metade do caminho entre os dois termos centrais e serve para somar, pois 4 termos de média 9 somam 4 vezes 9.",
      v: [c("3 + 7 + 11 + 15 = 36{a soma}"), c("36{a soma} / 4{termos|p} = 9{a média}"), c("(7{o 2º} + 11{o 3º}) / 2 = 9{o meio do vão}")],
      cuidado: "O 9 não pertence à PA 3, 7, 11, 15. Se a pergunta for pelo termo central, com quantidade par ele não existe.",
    },
  ],
  "Depois do 12 vem o 13, e não o 1": [
    {
      t: "Continuar a numeração",
      pq: "A conta de pulos só funciona se os números crescerem sem voltar. Se janeiro voltasse a ser 1, a subtração daria negativa. Então eu sigo contando depois de dezembro.",
      v: [tira("out nov dez jan fev mar", { pos: [10, 11, 12, 13, 14, 15], alvo: [0, 5], corte: [2] }), c("3{março, no calendário} + 12{um ano inteiro|p} = 15{março, na minha numeração}")],
    },
    {
      t: "Subtrair para achar os pulos",
      pq: "Com a numeração seguida, a quantidade de pulos entre dois meses é a diferença entre os números deles.",
      v: [c("15{março} - 10{outubro} = 5{pulos}"), duelo(["3 − 10 = −7", "Usei março como 3. A conta ficou negativa, e não existe quantidade negativa de pulos."], ["15 − 10 = 5", "Usei março como 15, pois ele vem depois de dezembro."])],
      ok: "Nos dedos, saindo de outubro: nov, dez, jan, fev, mar. São 5.",
    },
  ],
  "Os dois se mexem, e a distância encolhe 10 por dia": [
    {
      t: "Olhar só a distância",
      pq: "Acompanhar duas filas ao mesmo tempo dá trabalho. A pergunta é quando elas se encontram, ou seja, quando a distância entre elas chega a zero. Então eu escrevo só a distância, dia por dia.",
      v: [c("100{Y no 1º dia} - 10{X no 1º dia} = 90{distância no 1º dia}"), c("94{Y no 2º dia} - 14{X no 2º dia} = 80{distância no 2º dia}"), cad(90, "-10 -10", { sob: ["1º dia", "2º dia", "3º dia"], alvo: [] })],
    },
    {
      t: "Explicar o 10",
      pq: "X sobe 4 e se aproxima de Y. Y desce 6 e se aproxima de X. Os dois movimentos encurtam a mesma distância, e por isso se somam.",
      v: [c("4{X sobe} + 6{Y desce} = 10{a distância encolhe por dia}")],
      cuidado: "Subtrair, 6 − 4 = 2, valeria se os dois andassem para o mesmo lado, um fugindo e o outro atrás.",
    },
    {
      t: "Contar os pulos até o zero",
      pq: "A distância é uma PA que sai de 90 e perde 10 por pulo. Ela zera depois de 9 pulos, e 9 pulos depois do 1º dia é o 10º dia.",
      v: [c("90{distância inicial} / 10{encolhe por dia|r} = 9{pulos}"), c("9{pulos|p} + 1{o 1º dia não pulou} = 10{o dia do encontro}"), c("10{X no 1º dia} + 9{pulos|p} * 4{X sobe|r} = 46{X no 10º dia}"), c("100{Y no 1º dia} - 9{pulos|p} * 6{Y desce|r} = 46{Y no 10º dia}")],
      ok: "Os dois deram 46. Se dessem números diferentes, o dia estaria errado.",
    },
  ],
  "+20% e depois −20% não voltam ao começo": [
    {
      t: "Fazer a subida",
      pq: "Porcentagem é sempre de alguma coisa. Na subida, os 20% são do valor inicial, 100.",
      v: [c("0,20{os 20%} * 100{o valor inicial} = 20{o que entra}"), c("100 + 20 = 120{depois da subida}")],
    },
    {
      t: "Fazer a descida sobre o valor novo",
      pq: "A descida acontece depois da subida, então os 20% agora são de 120. A porcentagem é a mesma, e o número de onde ela sai ficou maior. O pedaço que sai é maior que o que entrou.",
      v: [c("0,20{os 20%} * 120{o valor depois da subida} = 24{o que sai}"), c("120 - 24 = 96{depois da descida}")],
      cuidado: "Tirar 20 de novo, e voltar para 100, é calcular a descida sobre o valor antigo.",
    },
    {
      t: "Juntar os dois em uma multiplicação",
      pq: "Subir 20% é multiplicar por 1,2. Descer 20% é multiplicar por 0,8. Duas mudanças seguidas multiplicam os fatores, e o resultado ficou menor que 1.",
      v: [c("1,20{subir 20%|r} * 0,80{descer 20%|r} = 0,96{o que sobra do valor}"), c("100{o valor inicial} * 0,96 = 96{o valor final}")],
      ok: "Entraram 20 e saíram 24. A perda é 24 − 20 = 4, e 100 − 4 = 96.",
    },
  ],
  "Três vizinhas na mesma linha, com contas diferentes": [
    {
      t: "Posição que deixa resto",
      pq: "O quociente conta as linhas completas que ficaram para trás. Se sobrou resto, a posição já entrou na linha seguinte, e o resto diz a coluna.",
      v: [div(40, 3, "linhas completas", "é a 1ª coluna", { un: "a posição" }), c("13{linhas completas|p} + 1{a linha em que entrou} = 14{a linha do 40}")],
      ok: "O 41 dá o mesmo: 41 ÷ 3 = 13, resto 2. Linha 14, 2ª coluna.",
    },
    {
      t: "Posição que fecha a linha",
      pq: "Sem resto, a posição é a última da linha, e o quociente já é o número dessa linha. Somar 1 me jogaria para uma linha que ainda nem começou.",
      v: [div(42, 3, "é a própria linha", "nada sobra", { un: "a posição" }), duelo(["14 + 1 = 15", "Somei 1 por costume. A 15ª linha só começa na posição 43."], ["42 ÷ 3 = 14", "Deu exato: a 42 fecha a 14ª linha, na última coluna."])],
    },
  ],
  "Separo por tamanho antes de contar posição": [
    {
      t: "Medir a faixa dos números de 2 algarismos",
      pq: "Números de tamanhos diferentes gastam quantidades diferentes de posições. De 1 a 9, cada um gasta 1. De 10 a 99, cada um gasta 2. Eu descubro onde cada faixa termina.",
      v: [c("99 - 9{os de 1 algarismo} = 90{números de 10 a 99}"), c("90{números|p} * 2{algarismos em cada um} = 180{posições da faixa}"), c("9{posições da 1ª faixa} + 180{posições da 2ª faixa} = 189{onde a 2ª faixa termina}")],
    },
    {
      t: "Localizar a 100ª posição",
      pq: "A 100ª é maior que 9 e menor que 189, então ela está na faixa dos números de 2 algarismos. Tirando as 9 posições da primeira faixa, sobra a posição dentro da segunda.",
      v: [partes(100, [[9, "de 1 a 9"], [91, "dentro da faixa de 2 algarismos", "m"]], { un: "posições" }), c("100{a posição pedida|p} - 9{a 1ª faixa} = 91{posição dentro da 2ª faixa}")],
    },
    {
      t: "Transformar posições em números",
      pq: "Na segunda faixa cada número ocupa 2 posições. Dividindo por 2, o quociente diz quantos números inteiros passaram, e o resto diz em que algarismo do número seguinte eu parei.",
      v: [div(91, 2, "números inteiros", "1º algarismo do próximo", { un: "posições" }), c("10{o primeiro da faixa} + 45{números que passaram|p} = 55{o número em que eu estou}")],
      ok: "Os 45 números que passaram vão do 10 ao 54, pois 54 − 10 + 1 = 45. O seguinte é o 55, e o 1º algarismo dele é 5.",
    },
  ],
  "Todo resultado volta para a mesma pergunta": [
    {
      t: "Passar o 22 pelo teste",
      pq: "A regra tem uma pergunta dentro: o termo é par? Se for, eu divido por 2. Se não for, eu tiro 1. Quem escolhe a conta é o próprio número.",
      v: [c("22{é par} / 2 = 11{o próximo termo}")],
    },
    {
      t: "Devolver o resultado para o começo",
      pq: "O 11 que saiu vira a entrada da vez seguinte e passa pela mesma pergunta. Ele é ímpar, então o caminho agora é o outro.",
      v: [c("11{é ímpar} - 1 = 10{o próximo termo}")],
    },
    {
      t: "Repetir até onde a questão pedir",
      pq: "Não existe atalho com n, pois a conta muda conforme o número que aparece. Eu sigo de termo em termo, perguntando a cada vez.",
      v: [cad(22, "/2 -1 /2 -1 /2 /2", { alvo: [1, 3, 6], leg: "Em amarelo, os ímpares: são eles que perdem 1" })],
      ok: "Depois de um ímpar sempre vem um par, pois ímpar menos 1 é par. Por isso nunca há dois “menos 1” seguidos.",
    },
  ],
  "O A e o D ficam nas viradas e aparecem uma vez só": [
    {
      t: "Escrever até recomeçar de verdade",
      pq: "Um bloco só termina quando a fila volta ao começo e repete o que fez. Ver o A de novo não basta: eu preciso ver o A e, depois dele, o B.",
      v: [tira("A B C D C B A B", { pos: true, corte: [5], claro: [6, 7] })],
    },
    {
      t: "Separar a ida da volta",
      pq: "Na ida aparecem A, B, C, D. Na volta a fila desce do D sem repeti-lo e passa por C e B. O A seguinte já é o começo da próxima ida.",
      v: [tira("A B C D C B", { sob: ["ida", "ida", "ida", "virada", "volta", "volta"], alvo: [3] })],
    },
    {
      t: "Contar o tamanho do bloco",
      pq: "A ida, de A até D, tem 4 letras, e a volta, de D até A, também tem 4. Só que o D é o fim da ida e o começo da volta, e o A é o fim da volta e o começo da ida seguinte. Cada ponta foi contada duas vezes.",
      v: [c("4{letras na ida} + 4{letras na volta} - 2{as pontas, contadas duas vezes} = 6{o tamanho do bloco}")],
      cuidado: "Usar 8 ou 4 como tamanho do bloco desloca todos os restos. Conferindo: a 7ª letra precisa ser A, pois 7 ÷ 6 deixa resto 1.",
    },
  ],
  "Uma linha para cada bloco, com o total ao lado": [
    {
      t: "Somar os tamanhos",
      pq: "O número 1 aparece 1 vez, o 2 aparece 2 vezes, o 3 aparece 3 vezes. A soma dos tamanhos até um bloco diz em que posição ele termina.",
      v: [cad(1, "+2 +3 +4", { sob: ["fim do bloco do 1", "do 2", "do 3", "do 4"], alvo: [] })],
    },
    {
      t: "Cercar a 50ª posição",
      pq: "Eu procuro o primeiro bloco cujo fim chega a 50 ou passa. O do 9 termina na 45ª, ainda antes. O do 10 termina na 55ª, depois. A 50ª ficou entre os dois.",
      v: [c("(1 + 9) * 9{blocos|p} / 2 = 45{fim do bloco do 9}"), c("45{fim do bloco do 9|p} + 10{tamanho do bloco do 10} = 55{fim do bloco do 10}")],
    },
    {
      t: "Ler o valor do bloco",
      pq: "Dentro de um bloco todas as casas têm o mesmo número. Saber a casa exata serve para confirmar que a 50ª está mesmo dentro do bloco do 10.",
      v: [c("50{a posição pedida|p} - 45{o que ficou para trás|p} = 5{é a 5ª casa do bloco}"), tira("9 10 10 10 10 10 10", { pos: [45, 46, 47, 48, 49, 50, 51], alvo: [5], corte: [0] })],
      ok: "O bloco do 10 tem 10 casas, da 46ª à 55ª. A 5ª casa cabe nele.",
    },
  ],
  "Rode o papel até a figura ficar em pé": [
    {
      t: "Escolher um ponto para seguir",
      pq: "Giro e espelho deixam a figura com o mesmo tamanho e as mesmas partes. Para separar um do outro eu marco um detalhe que não seja simétrico, como a ponta do braço comprido, e sigo só ele.",
      v: [lin([["giro", "a figura roda inteira, e a ordem das partes em volta dela não muda"], ["espelho", "a figura vira do avesso, e o que estava à direita passa para a esquerda"]])],
    },
    {
      t: "Rodar o papel e comparar",
      pq: "Se eu rodar o papel até a haste ficar em pé, todo giro vira a mesma figura. A que continuar diferente, com os braços trocados de lado, não foi girada: foi espelhada.",
      cuidado: "Nenhuma quantidade de giros desfaz um espelho. Se depois de rodar ainda sobrar diferença, não adianta rodar mais.",
    },
  ],
  "Uma divisão, duas respostas": [
    {
      t: "Usar o quociente",
      pq: "O quociente conta quantos blocos completos cabem antes da posição. Ele responde perguntas de quantidade: quantas vezes o bloco apareceu, em que linha a posição está.",
      v: [div(50, 4, "blocos completos", "casas no bloco seguinte", { un: "a posição" })],
    },
    {
      t: "Usar o resto",
      pq: "O resto diz quantas casas eu ando dentro do bloco seguinte. Ele responde perguntas de identidade: qual é a figura daquela posição.",
      v: [tira(["triângulo", "círculo", "quadrado", "losango"], { pos: true, alvo: [1], sob: ["resto 1", "resto 2", "resto 3", "resto 0"] })],
      cuidado: "Responder 12 quando a pergunta é “qual figura” é entregar o quociente no lugar do resto.",
    },
  ],
  "Duas colunas somam 10, a terceira dobra": [
    {
      t: "Arrumar em linhas de 3",
      pq: "O número pequeno reaparece de 3 em 3, sinal de que são três filas encaixadas. Em linhas de 3, cada coluna é uma fila: a 1ª e a 2ª somam 10 por linha, e a 3ª dobra.",
      v: [cad(10, "+10 +10", { leg: "1ª coluna: PA", alvo: [] }), cad(15, "+10 +10", { leg: "2ª coluna: PA", alvo: [] }), cad(2, "*2 *2", { leg: "3ª coluna: PG", alvo: [] })],
    },
    {
      t: "Medir a distância entre os vizinhos",
      pq: "A 2ª e a 3ª coluna da mesma linha são vizinhas na sequência. A distância entre elas é uma subtração, feita linha por linha.",
      v: [c("15 - 2 = 13{distância na 1ª linha}"), c("25 - 4 = 21{na 2ª linha}"), c("35 - 8 = 27{na 3ª linha}")],
    },
    {
      t: "Seguir até a distância mínima",
      pq: "A PA sobe 10 por linha, sempre igual. A PG dobra, e cada dobra é maior que a anterior. No começo a PA ganha distância, depois a PG dispara e encosta.",
      v: [c("15{a 1ª da PA} + 5{pulos até a 6ª linha|p} * 10{a razão|r} = 65{a PA na 6ª linha}"), c("2{a 1ª da PG} * 2{a razão|r}^5{pulos até a 6ª linha|p} = 64{a PG na 6ª linha}"), c("65 - 64 = 1{a distância na 6ª linha}")],
      ok: "Linha por linha, a distância é 13, 21, 27, 29, 23, 1. Ela sobe até a 4ª linha e depois cai.",
    },
  ],
  "Os multiplicadores também andam em fila": [
    {
      t: "Dividir cada termo pelo anterior",
      pq: "A fila cresce cada vez mais rápido, então eu testo multiplicação. Para saber por quanto um termo foi multiplicado, eu divido o seguinte por ele.",
      v: [c("4 / 4 = 1{1º multiplicador}"), c("6 / 4 = 1,5{2º multiplicador}"), c("12 / 6 = 2{3º multiplicador}")],
    },
    {
      t: "Ler a fila dos multiplicadores",
      pq: "Os multiplicadores não são iguais, então não é PG. Porém eles formam uma PA: sobem 0,5 por vez. O próximo multiplicador sai dessa PA, e o próximo termo sai dele.",
      v: [cad(1, "+0,5 +0,5 +0,5 +0,5 +0,5", { leg: "A fila dos multiplicadores" }), c("90{o último termo} * 3,5{o próximo multiplicador|r} = 315{o próximo termo}")],
      ok: "Conferindo os que eu já tenho: 12 * 2,5 = 30 e 30 * 3 = 90.",
    },
  ],
  "Quando dispara, eu escrevo as divisões": [
    {
      t: "Escrever o multiplicador de cada pulo",
      pq: "As diferenças são 2, 8, 36, 192, e não ajudam. Quando a fila dispara assim, eu divido cada termo pelo anterior e anoto o resultado em cima do pulo.",
      v: [c("4 / 2 = 2{1º pulo}"), c("12 / 4 = 3{2º pulo}"), c("48 / 12 = 4{3º pulo}"), c("240 / 48 = 5{4º pulo}")],
    },
    {
      t: "Achar o próximo multiplicador",
      pq: "Os multiplicadores 2, 3, 4, 5 sobem de 1 em 1. É uma PA escondida dentro dos pulos.",
      v: [cad(2, "+1 +1 +1 +1", { leg: "A fila dos multiplicadores" })],
    },
    {
      t: "Multiplicar o último termo",
      pq: "O multiplicador novo age sobre o último termo da fila, 240. Ele não se multiplica com o multiplicador anterior.",
      v: [c("240{o último termo} * 6{o próximo multiplicador|r} = 1.440{o próximo termo}"), duelo(["5 * 6 = 30", "Multipliquei os dois multiplicadores. O 30 não é termo de nada."], ["240 * 6 = 1.440", "O multiplicador age sobre o termo."])],
    },
  ],
};
