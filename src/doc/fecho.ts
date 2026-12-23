/**
 * As quatro perguntas que o leitor precisa responder sozinho ao sair de cada seção:
 * [para que serve, que sinal do enunciado traz até aqui, por que funciona, o que muda e como conferir].
 * Seção de estudo sem registro aqui faz scripts/conferir.mjs falhar.
 */
export type Fecho = [string, string, string, string];

export const fecho: Record<string, Fecho> = {
  /* ------------------------------ parte 1 ------------------------------ */
  termo: [
    "Ler qualquer pergunta de sequência sem trocar o lugar pelo valor.",
    "“O 5º termo”, “a 26ª posição” e #a_5# dão o lugar. “Que posição ocupa o número 17” dá o valor.",
    "Cada caixa guarda duas informações. Como a ordem da fila é fixa, saber uma delas determina a outra.",
    "Se trocarem o índice pelo valor, a pergunta se inverte. Confiro lendo em voz alta: “na caixa tal mora o número tal”.",
  ],
  regra: [
    "Transformar a regra, venha como vier, em uma conta que eu consigo repetir.",
    "“Cada termo, a partir do segundo” e #a_{n+1}# avisam que preciso do termo anterior. #a_n = 2n + 3# avisa que posso ir direto.",
    "Na regra passo a passo, o resultado de uma conta é a entrada da seguinte. Na regra com #n#, a entrada é a posição, e nenhum termo depende do outro.",
    "Se a numeração começar em 0, tudo anda uma casa. Confiro calculando os dois primeiros termos e comparando com os que a banca deu.",
  ],
  procurar: [
    "Descobrir a regra quando o enunciado só mostra os números.",
    "“Mantida a regularidade”, “padrão lógico”, “segue o mesmo padrão”, e nenhuma regra escrita.",
    "Cada teste elimina um tipo de sequência. O primeiro que vale para **todos** os termos dados mostra a regra.",
    "Se a regra falhar em um termo só, passo para o teste seguinte. Confiro refazendo o último termo dado antes de calcular o que foi pedido.",
  ],
  dois: [
    "Não responder por impulso quando há poucos termos.",
    "Só dois números na fila, ou a palavra “aritmética” ou “geométrica” ao lado deles.",
    "Por dois números passam muitas regras. O terceiro termo, ou o nome da progressão, deixa só uma de pé.",
    "Se trocarem o nome, refaço com a outra operação. Confiro aplicando a regra duas vezes seguidas, e não uma só.",
  ],
  resto: [
    "Saber quem está em uma posição distante sem andar figura por figura.",
    "Algo que se repete em grupos do mesmo tamanho: figuras, colunas, pulos, dias.",
    "Grupos completos voltam sempre ao mesmo ponto. Por isso só o que sobrou decide o lugar. O quociente conta os grupos.",
    "Se pedirem quantos grupos, uso o quociente. Se pedirem quem é, uso o resto. Confiro com divisor vezes quociente, mais o resto: tem de voltar ao número.",
  ],

  /* ------------------------------ parte 2 ------------------------------ */
  "pa-razao": [
    "Saber se a fila é uma PA e de quanto em quanto ela anda.",
    "Subtrações entre vizinhos que dão sempre o mesmo número, ou “a mais”, “a menos”, “aumenta R$ 30”.",
    "A razão é o que falta ao termo da esquerda para virar o da direita. Por isso quem chegou vem primeiro na conta.",
    "Com negativos, frações ou vírgulas, a subtração é a mesma. Confiro somando a razão ao 1º termo e depois ao 2º: têm de sair o 2º e o 3º.",
  ],
  "pa-tipos": [
    "Prever se a resposta será maior ou menor que o primeiro termo.",
    "O sinal da razão, que aparece já na primeira subtração.",
    "Somar um positivo anda para a direita na reta, e somar um negativo anda para a esquerda. Os termos podem ser negativos nos dois casos.",
    "Se a fila desce e a minha conta subiu, perdi um sinal. Confiro pelo sentido: em PA decrescente, um termo distante é menor que o primeiro.",
  ],
  "pa-termo": [
    "Achar um termo distante sem escrever os que vêm antes.",
    "Uma quantia fixa que se repete e uma posição pedida: “no 20º dia”, “a 15ª fileira”.",
    "O 1º termo não pulou, então até a posição #n# são #n - 1# pulos. A multiplicação junta todos eles, e o primeiro termo entra uma vez só.",
    "Se pedirem a posição, desfaço a conta ([[pa-posicao]]). Se pedirem o total, é soma ([[pa-soma]]). Confiro usando a mesma conta em um termo que já está escrito.",
  ],
  "pa-depois": [
    "Não errar por um pulo em problema com dia, mês ou fileira.",
    "“No 6º mês” é posição. “6 meses depois”, “após 6 meses” e “daqui a 6 meses” já são pulos.",
    "Posição conta as caixas, e pulo conta os espaços entre elas. Da 1ª à 6ª caixa há 5 espaços.",
    "Se derem só os nomes dos meses, numero e subtraio. Confiro com um caso pequeno: “no 2º mês” tem de dar 1 pulo.",
  ],
  "pa-outro": [
    "Calcular um termo sem precisar achar o primeiro.",
    "O enunciado dá a razão e um termo que não é o 1º.",
    "A razão é a mesma em qualquer trecho. O que conta é a distância entre as posições: chegada menos saída.",
    "Se a posição pedida vier antes, os pulos saem negativos, e eu volto. Confiro pelo caminho contrário, da resposta até o termo dado.",
  ],
  "pa-distantes": [
    "Descobrir a razão quando faltam termos no meio.",
    "Dois termos com as posições deles, e nenhuma razão.",
    "Os pulos entre os dois são todos iguais. Então cada um vale a distância total dividida pela quantidade de pulos.",
    "Se a fila descer, a divisão já sai negativa, desde que as duas subtrações comecem pelo mesmo termo. Confiro saindo do primeiro dado e pulando até o segundo.",
  ],
  "pa-posicao": [
    "Dizer em que lugar um valor aparece, ou se ele nem aparece.",
    "“Que posição ocupa”, “em que mês será”, “quantos termos tem”.",
    "A subtração tira o ponto de partida, e a divisão conta os pulos. O 1 no fim devolve a primeira caixa, que não pulou.",
    "Sobrou resto ou deu pulo negativo: o número não pertence à fila. Confiro calculando o termo da posição que achei.",
  ],
  "pa-multiplos": [
    "Contar quantos números de um tipo cabem em um intervalo.",
    "“Quantos múltiplos”, “de 7 em 7”, “entre 100 e 300”.",
    "Os múltiplos formam uma PA. A posição do último, contada a partir do primeiro que entra, é a quantidade.",
    "Se “inclusive” virar “maiores que”, as pontas saem da conta. Confiro com um intervalo pequeno, em que dá para contar nos dedos.",
  ],
  "pa-passa": [
    "Achar onde a fila atravessa um valor, ou quem é o último antes disso.",
    "“Primeiro termo maior que”, “primeiro negativo”, “último mês em que ainda”.",
    "A divisão diz quantos pulos cabem até a marca. Sobrou resto, parei antes dela. Deu exata, parei em cima, e a palavra do enunciado decide.",
    "Se pedirem o último, em vez do primeiro, fico do lado de cá da marca. Confiro escrevendo os vizinhos dela: um tem de estar de cada lado.",
  ],
  "pa-meio": [
    "Achar um termo pelos vizinhos, inclusive quando há um #x#.",
    "Três termos “nessa ordem” em PA, ou a soma de uma quantidade ímpar de termos.",
    "Ao vizinho da esquerda falta uma razão, e no da direita sobra uma. Uma compensa a outra, e a média cai no meio.",
    "Se pedirem a razão, o #x# ainda não é a resposta. Confiro trocando o #x# e vendo se as duas diferenças são iguais.",
  ],
  "pa-pontas": [
    "Somar dois termos sem conhecer nenhum deles.",
    "A questão dá a soma de dois termos e pede a soma de outros dois.",
    "Andar um pulo para dentro ganha a razão de um lado e perde a mesma razão do outro. A soma fica parada.",
    "Só vale para pares cujas posições têm a mesma soma. É isso que eu confiro antes de responder: #3 + 10 = 5 + 8#.",
  ],
  "pa-inserir": [
    "Espaçar termos, postes ou placas em partes iguais.",
    "“Inserir”, “interpolar”, “igualmente espaçados”, “de 15 em 15 metros”.",
    "Quem divide a distância é o vão. Com objeto nas duas pontas, há um vão a menos que objetos. Em volta fechada, os dois empatam.",
    "Se a rua virar pista circular, o “mais 1” desaparece. Confiro desenhando um caso com três objetos.",
  ],
  "pa-soma": [
    "Somar muitos termos sem fazer uma adição de cada vez.",
    "“Ao todo”, “no total”, “nos 20 primeiros dias”, com uma quantia fixa entrando.",
    "Os pares das pontas têm a mesma soma. A fórmula é o valor de um par vezes a quantidade de pares, que é a metade de #n#.",
    "Se o último termo não vier, ele é a primeira conta. Confiro pela média: o total dividido por #n# tem de cair entre o primeiro e o último.",
  ],
  "pa-termo-soma": [
    "Decidir entre uma coluna só e todas as colunas.",
    "“No 12º dia” pede um termo. “Até o 12º”, “nos 12 primeiros” e “ao todo” pedem a soma.",
    "O termo é o que entrou naquele dia. A soma é tudo o que entrou até ele, com ele dentro.",
    "Em “antes do 12º” ou “do 6º ao 15º”, tiro o que não foi pedido. Confiro pelo tamanho: o total de muitos dias não pode ser parecido com um dia só.",
  ],
  "pa-falta-n": [
    "Achar quantos termos foram somados, ou tirar um termo de dentro de uma soma.",
    "O total já vem pronto, como “juntou R$ 325”, ou vem em fórmula, como #S_n = n^2 + 4n#.",
    "O acumulado cresce a cada termo. A diferença entre um acumulado e o anterior é exatamente o termo que entrou.",
    "Se perguntarem quando o total passa de um valor, escrevo os acumulados vizinhos dele. Confiro refazendo a soma com o #n# que achei.",
  ],
  "pa-duas": [
    "Comparar duas filas que andam ao mesmo tempo.",
    "Duas situações com quantias fixas diferentes, ou duas sequências escritas uma embaixo da outra.",
    "A diferença entre duas PAs também é uma PA. Duas filas viram uma só, e a pergunta passa a ser quando ela chega a zero.",
    "Se a diferença não parar no zero, comparo os dois valores em volta dele. Confiro calculando os dois termos da posição que achei.",
  ],

  /* ------------------------------ parte 3 ------------------------------ */
  "pg-razao": [
    "Saber se a fila é uma PG e por quanto ela multiplica.",
    "Divisões entre vizinhos que dão sempre o mesmo resultado, ou cada pessoa que avisa outras duas.",
    "Quem chegou, dividido por quem estava antes, diz por quanto a linha inteira foi multiplicada.",
    "Uma divisão só engana, pois 3 e 6 também começam uma PA. Confiro multiplicando o 2º termo pela razão: tem de sair o 3º.",
  ],
  "pg-palavras": [
    "Tirar a razão de dentro da frase antes de montar qualquer conta.",
    "“O dobro”, “a terça parte”, “aumenta 20% sobre o mês anterior”.",
    "Multiplicar pelo que **fica** atualiza o valor inteiro de uma vez: 100% mais 20% são 120%, ou 1,20.",
    "Se a porcentagem for sobre o valor inicial, a quantia é fixa, e a fila é PA. Confiro fazendo o primeiro mês com R$ 100.",
  ],
  "pg-tipos": [
    "Prever se a resposta será maior, menor ou de sinal trocado.",
    "O tamanho da razão comparado com 1, e o sinal dela.",
    "Multiplicar por 1 não muda nada. Acima disso o número cresce, entre 0 e 1 ele encolhe, e uma razão negativa troca o sinal a cada pulo.",
    "Se o primeiro termo for negativo, o sentido se inverte. Confiro escrevendo os três primeiros termos antes de ir à posição distante.",
  ],
  "pg-termo": [
    "Achar um termo distante de uma fila que multiplica.",
    "Uma multiplicação que se repete e uma posição pedida: “no 8º dia, sempre o dobro do dia anterior”.",
    "São #n - 1# pulos, e cada pulo é o mesmo fator. Fator repetido se escreve em potência, e o primeiro termo entra uma vez só.",
    "Se “o dobro” virar “2 a mais”, volto à PA. Confiro usando a conta no 2º ou no 3º termo, que já estão escritos.",
  ],
  "pg-tempo": [
    "Resolver crescimento e perda de valor ao longo do tempo.",
    "“A cada 20 minutos” dá o tamanho do pulo. “Depois de 2 horas” dá o tempo total.",
    "O tempo total dividido pelo tempo de um pulo é a quantidade de pulos. Ninguém deu posição, então não tiro 1.",
    "As duas medidas precisam estar na mesma unidade, minutos com minutos. Confiro dando os pulos um a um, quando são poucos.",
  ],
  "pg-distantes": [
    "Descobrir a razão, ou outro termo, a partir de dois termos separados.",
    "Dois termos de uma PG com as posições deles.",
    "Os pulos se multiplicam. Por isso procuro o número que, repetido tantas vezes na multiplicação, dá o resultado da divisão.",
    "Com quantidade par de pulos há duas razões possíveis, e o enunciado escolhe. Confiro saindo do primeiro dado e multiplicando até o segundo.",
  ],
  "pg-posicao": [
    "Dizer em que lugar um valor aparece na PG, ou quem é o primeiro a passar de um limite.",
    "O valor vem pronto, e a pergunta é “que posição”, “em que dia” ou “o primeiro maior que”.",
    "Dividir pelo primeiro termo deixa só os pulos. Contar quantos fatores iguais à razão sobraram é contar os pulos.",
    "Se as divisões não terminarem em 1, o número não pertence à PG. Confiro refazendo a ida: primeiro termo vezes a potência que achei.",
  ],
  "pg-meio": [
    "Achar um termo pelos vizinhos, ou o produto de um par pelo de outro.",
    "Três termos “nessa ordem” em PG, ou o produto de dois termos.",
    "Um vizinho é o do meio dividido pela razão, e o outro é o do meio multiplicado por ela. No produto dos dois, a razão se cancela.",
    "Se a fila for PA, a conta é a média, e não o produto. Confiro dividindo o 2º pelo 1º e o 3º pelo 2º: tem de dar igual.",
  ],
  "pg-inserir": [
    "Completar uma PG quando só as pontas são conhecidas.",
    "“Inserir meios geométricos”, com a quantidade de termos que faltam.",
    "As caixas vazias mais as duas pontas são os termos, e os pulos são um a menos. A divisão das pontas é a razão repetida nesses pulos.",
    "Com pulos em quantidade par, procuro a palavra “positivos”. Confiro escrevendo a fila inteira, da primeira à última caixa.",
  ],
  "pg-soma": [
    "Somar muitos termos de uma fila que multiplica.",
    "“Ao todo” ou “nos 6 primeiros dias”, com dobro, triplo ou porcentagem.",
    "Multiplicar a soma pela razão empurra a fila uma casa. Na subtração quase tudo se cancela, e sobram só as duas pontas.",
    "Na soma o expoente é #n#, e no termo é #n - 1#. Confiro com #n = 2#: a fórmula tem de dar o 1º mais o 2º.",
  ],
  "pg-escondida": [
    "Reconhecer uma PG que veio com um número somado, em colunas ou dentro de uma medida.",
    "Termos que **quase** dobram ou triplicam, zeros que aumentam de linha em linha, lado que cai pela metade.",
    "O número somado é igual em todos os termos. Sem ele, a multiplicação aparece limpa. Na área, a razão do lado entra duas vezes.",
    "Se a razão não for 2, a primeira diferença precisa ser dividida pela razão menos 1. Confiro devolvendo o número somado ao 2º termo.",
  ],
  "pg-infinita": [
    "Somar uma PG que não acaba, ou multiplicar os termos de uma PG.",
    "“Infinitos termos”, reticências no fim de uma soma, dízima periódica.",
    "Cada termo é uma fração do anterior, então o que falta para o limite encolhe sem parar. A soma encosta nele e não passa.",
    "Se a razão não estiver entre −1 e 1, essa soma não existe. Confiro, com termos positivos, somando os quatro primeiros: o total fica perto do limite e abaixo dele.",
  ],
  "pg-pa": [
    "Escolher entre somar e multiplicar antes de montar a conta.",
    "Quantia fixa em reais ou em unidades é PA. Dobro, triplo e porcentagem sobre o anterior são PG.",
    "As duas contam os pulos do mesmo jeito. Só muda o que cada pulo faz.",
    "Se as filas começam iguais, é o 3º termo que as separa. Confiro testando as duas operações em todos os termos dados.",
  ],

  /* ------------------------------ parte 4 ------------------------------ */
  "dif-pa": [
    "Continuar uma fila em que o aumento também aumenta.",
    "As diferenças mudam, e de uma diferença para a outra soma sempre o mesmo número.",
    "Cada termo é o primeiro mais todas as diferenças do caminho. Se elas formam uma PA, eu já sei somar.",
    "São duas contagens: #n - 1# diferenças no caminho, e #n - 2# pulos até a última delas. Confiro a montagem com um termo que está na lista.",
  ],
  "dif-pg": [
    "Continuar uma fila que dispara sem ser PG.",
    "As divisões entre os termos falham, porém as diferenças dobram ou triplicam.",
    "O termo distante é o primeiro mais a soma das diferenças, e essa soma é a de uma PG.",
    "Se pedirem só o próximo termo, basta a diferença seguinte. Confiro com a outra leitura, como “o dobro do anterior, menos 3”.",
  ],
  fatores: [
    "Continuar uma fila que cresce depressa e não é PG.",
    "As diferenças não mostram nada, e as divisões sobem em ordem: 2, 3, 4, 5. Dois termos iguais no começo avisam um “vezes 1”.",
    "Cada multiplicador é um pulo. A regra não está nos termos, está na fila dos multiplicadores.",
    "Para um termo distante, continuo um por um. Confiro a vez do último multiplicador: do 9º para o 10º termo é o 9º pulo.",
  ],
  revezam: [
    "Continuar uma fila em que duas contas trabalham uma de cada vez.",
    "Uma diferença que volta um sim, um não, como o −1, enquanto a outra vai mudando.",
    "Cada tipo de pulo tem a regra dele. Olhando um tipo por vez, a confusão vira duas regras simples.",
    "Para uma posição distante, separo as ímpares das pares. Confiro de quem é a vez: se o último pulo foi “tira 1”, o próximo é “dobra”.",
  ],
  "pulos-bloco": [
    "Achar um termo distante quando os pulos são diferentes e se repetem.",
    "Pulos como +3, +1, +5, +3, +1, +5: o grupo inteiro volta na mesma ordem.",
    "Cada bloco soma sempre a mesma quantia. Os blocos inteiros viram uma multiplicação, e o resto diz quantos pulos soltos eu ainda dou.",
    "Se eu dividir os pulos, penso em blocos. Se dividir a posição, penso em linhas. Não misturo as duas. Confiro com um termo que já está escrito.",
  ],
  filas: [
    "Abrir uma sequência confusa em duas ou três filas simples.",
    "Os números sobem e descem, ou um número grande reaparece de três em três casas.",
    "Cada coluna tem regra própria. O quociente leva à linha, que é o lugar dentro da coluna, e o resto diz qual é a coluna.",
    "Com resto 0, a linha é o próprio quociente. Confiro com uma posição da lista: a 7ª é a 4ª da fila das ímpares.",
  ],
  anteriores: [
    "Andar para a frente e para trás em uma fila que se alimenta dos termos anteriores.",
    "“É a soma dos dois anteriores”, ou um terceiro termo igual à soma dos dois primeiros.",
    "Se dois termos somam o seguinte, o que falta sai por subtração. É a mesma conta lida ao contrário.",
    "Se a soma de dois quase der certo, testo com três. Confiro lendo a fila desde o começo e somando de novo.",
  ],
  "ida-volta": [
    "Transformar uma frase em conta, e desfazer a conta quando falta o começo.",
    "“O dobro do anterior, menos 3” ou “o dobro da diferença”, com um termo mais adiante já conhecido.",
    "A última operação da ida é a primeira da volta, porque foi a última a mexer no número.",
    "Se “diferença” ou “soma” estiver dentro do dobro, a conta tem parênteses. Confiro fazendo a ida com o número que achei.",
  ],
  teste: [
    "Seguir uma regra que muda conforme o número.",
    "“Se for par… se não for”, “conforme sua satisfação ou violação”, ou uma fila que desce de 1 em 1 e despenca.",
    "Cada termo responde o teste de novo. Para descobrir qual é o teste, comparo os que dividiram com os que não dividiram.",
    "Se mudar o primeiro termo, a regra é a mesma, e a fila é outra. Confiro o teste nos termos que **não** dividiram.",
  ],
  quadrados: [
    "Reconhecer filas conhecidas, puras ou deslocadas.",
    "Diferenças 3, 5, 7, 9, ou números que ficam perto de 1, 4, 9, 16, 25.",
    "O termo depende da própria posição, como em #n*n + 1#. Por isso vou direto à posição pedida.",
    "Se os quadrados estiverem em uma fila separada, acho primeiro o lugar dentro dela. Confiro a regra em três termos, e não em um só.",
  ],
  fracoes: [
    "Enxergar a regra que as frações simplificadas escondem.",
    "Denominadores diferentes na mesma fila, ou a comparação com um inteiro, como “maior que 4”.",
    "Multiplicar em cima e embaixo pelo mesmo número não muda o valor. Com denominadores iguais, só os numeradores andam.",
    "Se o denominador também andar, leio duas filas. Confiro simplificando o termo que achei e vendo se ele combina com os que foram dados.",
  ],
  algarismos: [
    "Resolver quando a regra está na escrita do número.",
    "Diferenças que parecem soltas, um número partido em várias posições, ou “o 100º algarismo”.",
    "Cada número gasta tantas posições quantos algarismos tem. Contando por tamanho, sei em qual número a posição cai.",
    "Se a fila pular números, conto só os que existem nela. Confiro com uma posição pequena, escrevendo os primeiros à mão.",
  ],
  tabela: [
    "Achar quem está em certa linha e em certo lugar de um quadro.",
    "“Distribuídos em linhas”, “na 45ª linha”, “o 4º número da 12ª linha”.",
    "Em linhas que crescem, o último número de cada uma conta quantos já foram escritos. Em linhas do mesmo tamanho, cada coluna tem a própria regra.",
    "Se o pulo dentro da linha também mudar, preciso de quem abre a linha e do pulo dela. Confiro com uma linha que já está desenhada.",
  ],

  /* ------------------------------ parte 5 ------------------------------ */
  ciclo: [
    "Dizer quem está na posição 50, 500 ou 5.000 de algo que se repete.",
    "“Repetem-se sempre na mesma ordem”, “correspondem, respectivamente, às figuras 1, 2, 3”.",
    "Cada bloco completo devolve a fila ao começo. O resto diz quanto andei depois do último bloco completo.",
    "Se pedirem quantas vezes o bloco apareceu, uso o quociente. Confiro com uma posição visível: em um ciclo de 4, a 5ª é igual à 1ª.",
  ],
  "vai-volta": [
    "Acertar o tamanho do bloco quando a fila volta pelo mesmo caminho.",
    "Uma fila que chega à ponta e retorna: A, B, C, D, C, B, A.",
    "A ponta é ao mesmo tempo fim da ida e começo da volta, e por isso aparece uma vez só. O bloco fica menor que o dobro.",
    "Se a ponta vier escrita duas vezes, ela conta duas vezes. Confiro escrevendo o bloco e vendo se logo depois dele vem o primeiro elemento.",
  ],
  comeco: [
    "Lidar com elementos que só aparecem no início.",
    "Os primeiros elementos não voltam mais, e a repetição começa depois deles.",
    "A divisão só vale dentro do ciclo. Tirando os soltos, a contagem recomeça do 1 no primeiro elemento do bloco.",
    "O mesmo acontece em dízima e em regra com teste. Confiro a primeira posição do ciclo: ela tem de deixar resto 1.",
  ],
  contar: [
    "Saber quantas vezes um elemento aparece, ou quanto somam os termos de um ciclo.",
    "“Quantos”, “quantas vezes aparece”, “da 99ª à 158ª”.",
    "Todo bloco tem a mesma composição, então ele se conta por multiplicação. O pedaço que sobrou eu conto à mão.",
    "Se o trecho não começar na 1ª posição, conto até o fim e tiro o que ficou antes. Confiro o tamanho do trecho com o “mais 1”.",
  ],
  "soma-fixa": [
    "Preencher uma fila a partir de poucos números e de uma soma que não muda.",
    "“A soma de três espaços consecutivos é sempre igual a 15”, com letras ou espaços vazios.",
    "Dois trios que se encostam têm dois números em comum. Se o total é o mesmo, quem entrou é igual a quem saiu, e a fila vira um ciclo.",
    "Se forem quatro vizinhos, o bloco tem 4. Confiro somando dois grupos que começam em lugares diferentes.",
  ],
  "blocos-crescem": [
    "Achar uma posição quando cada bloco é maior que o anterior.",
    "1, 2, 2, 3, 3, 3, ou um marco que aparece cada vez mais longe.",
    "A posição em que um bloco termina é a soma dos tamanhos até ele, e os tamanhos formam uma PA.",
    "Se o elemento pedido for o último do bloco, o total já é a resposta. Confiro com o fim do 3º bloco, que dá para contar no enunciado.",
  ],
  giro: [
    "Dizer para onde uma figura aponta depois de muitos giros.",
    "“Gira 90° no sentido horário a cada figura”, ou uma figura igual que só muda de posição.",
    "Quando os giros somam 360°, ou um múltiplo de 360°, a figura volta. A quantidade de giros até lá é o tamanho do bloco.",
    "Se trocarem o sentido, a ordem das posições se inverte. Confiro rodando o papel, para saber se a figura girou ou foi espelhada.",
  ],
  andam: [
    "Saber onde uma peça está depois de muitas figuras.",
    "Um ponto ou uma casa pintada que muda de lugar sempre com o mesmo passo.",
    "Pulos vezes passo dá as casas andadas. Uma volta completa não muda nada, então só o resto conta, a partir da casa de saída.",
    "Aqui o resto 0 é a casa de saída, e não a última. Confiro levando a peça à 2ª e à 3ª figuras com a mesma conta.",
  ],
  "duas-mudancas": [
    "Resolver figuras ou filas em que duas coisas mudam em ritmos diferentes.",
    "Forma e cor, ou letra e número, cada uma com o próprio tamanho de repetição.",
    "Uma mudança não interfere na outra. Separadas, são dois ciclos simples, e a resposta junta os dois restos.",
    "Se as mudanças se revezarem, uma em cada casa, separo antes as ímpares das pares. Confiro com o bloco único, que sai do MMC.",
  ],
  sobrepor: [
    "Montar a figura que resulta de folhas transparentes empilhadas.",
    "“Sobrepondo-se as figuras 109, 131 e 152”, “um exatamente sobre o outro”.",
    "O resto diz quem é cada figura. Juntar as marcas não soma nem apaga: a que está em uma delas aparece no resultado.",
    "Se pedirem o lugar que ficou vazio, marco tudo e leio o que sobrou. Confiro contando as marcas antes de olhar as alternativas.",
  ],
  crescem: [
    "Trocar desenhos que aumentam por uma fila de números.",
    "Palitos, pontos, peças ou cadeiras que entram a cada figura.",
    "A razão é só o que entra de novo. O que já estava na figura continua lá e já foi contado.",
    "Se pedirem uma cor só, conto tudo e tiro a outra. Confiro a regra na figura 3, que está desenhada.",
  ],
  dentro: [
    "Achar o número que falta dentro de uma figura ou de um quadro.",
    "Números nos cantos e no meio, com a mesma disposição em todas as figuras.",
    "A regra liga lugares, e não tamanhos. Uma figura sugere a regra, e a segunda confirma ou derruba.",
    "Se as linhas do quadro não mostrarem nada, leio as colunas. Confiro a regra em todas as figuras completas antes de usar na incompleta.",
  ],
  letras: [
    "Transformar letras em números e usar neles tudo o que já aprendi.",
    "Letras soltas, grupos de letras, ou uma palavra repetida sem espaço.",
    "Cada letra tem um lugar fixo no alfabeto. Uma regra entre letras é uma regra entre esses lugares.",
    "Com o alfabeto de 23 letras, os números mudam do L em diante. Confiro trocando cada número de volta por letra, inclusive nas que foram dadas.",
  ],
  nomes: [
    "Continuar uma fila de palavras ou de iniciais.",
    "Palavras sem assunto em comum, ou letras que não seguem o alfabeto.",
    "A regra está na escrita: tamanho, primeira ou última letra, lista conhecida. O significado só distrai.",
    "Se duas alternativas servirem, procuro uma segunda regra, como tamanho e inicial ao mesmo tempo. Confiro em todas as palavras dadas.",
  ],
  semana: [
    "Avançar ou voltar dias, meses e horas sem calendário.",
    "“Daqui a 100 dias”, “há 100 dias”, “o 100º dia”, “a mesma data no ano seguinte”.",
    "O calendário é um ciclo de 7 dias, de 12 meses ou de 24 horas. Só o que passa dos blocos completos muda a resposta.",
    "Se hoje contar como o 1º dia, tiro 1 antes de dividir. Confiro com 7 dias: tem de cair no mesmo dia da semana.",
  ],
  escondidos: [
    "Achar um pedaço de uma conta enorme sem fazer a conta.",
    "“O algarismo das unidades de”, “a 100ª casa decimal de”.",
    "O último algarismo de uma potência só depende do último da anterior. Quando ele volta, tudo o que vem depois volta também.",
    "Se houver casas fora da repetição, tiro essas antes de dividir. Confiro com um expoente pequeno: #3^6 = 729#, o 6 deixa resto 2, e a unidade é mesmo 9.",
  ],

  /* ------------------------------ parte 6 ------------------------------ */
  palavras: [
    "Montar a conta a partir da frase, e não da fórmula que eu lembrar primeiro.",
    "Quatro respostas no rascunho: o que ele quer, de onde sai, o que acontece em cada pulo, quantos pulos são.",
    "O que acontece em cada pulo escolhe entre PA e PG. O que foi pedido escolhe entre termo, posição e soma. São duas decisões separadas.",
    "Se uma palavra mudar, uma das quatro respostas muda. Confiro lendo a pergunta outra vez, com a minha resposta no lugar da lacuna.",
  ],
  traduzir: [
    "Não perder a questão na leitura depois de já ter achado a regra.",
    "Posição por extenso, “antepenúltimo”, “em valor absoluto”, “respectivamente”.",
    "Cada expressão mexe em uma coisa da conta: na posição, na ordem ou no sinal.",
    "Se a expressão aceitar duas leituras, testo nos termos dados. Confiro reescrevendo a pergunta com números no lugar das palavras.",
  ],
  conferir: [
    "Pegar o erro antes de marcar, por um caminho diferente da conta.",
    "A resposta está pronta, e há alternativas parecidas com ela.",
    "Cada conferência olha para algo que a conta não olhou: se o termo é par, se o tamanho faz sentido, o que foi pedido. Repetir a mesma conta repete o mesmo engano.",
    "Se a conferência falhar, volto só ao passo que ela testa. Com pouco tempo, faço pelo menos uma: “foi isso que ele pediu?”.",
  ],
};
