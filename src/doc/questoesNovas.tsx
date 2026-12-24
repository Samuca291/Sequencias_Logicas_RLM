import { DuasFilasPara, GrupoDeTres, LinhasDeSeis, OitoCadeias, OitoPaus, PorDez, SobrepoePaus, VinteSimbolos } from "./figuras";
import { DezQuinzeDois, FatoresEmPA } from "./figurasNovas";
import { EmLinhas } from "./figurasPadroes";
import { CincoTransparencias, CruzCinco, CruzNumerada, EscadaDezenas, EscadaMarcas, MalhaConta, MalhaTres, SaltosVinte, SobrepoeTransparencias } from "./figurasProvas";
import { EspacosLetras, LadoArea, LetraNumero, QuadradosMetade } from "./figurasRevisao";
import { Arco, Et, Fila, Folha } from "./svg";
import { Conta, Fig, Mudou, P, Questao, Resposta, Tab, Trechos } from "./texto";
import { Pares } from "./partes/P7";

/* ------------------------------ PA ------------------------------ */

export function QCadeias() {
  return (
    <Questao
      q="23-cadeias" g={2} pista="Quantas peças entram de uma figura para a seguinte? E em que ordem elas entram?"
      fonte="TJSP 2023 (Grande SP), questão 91"
      enun={["A seguir estão desenhadas as oito primeiras figuras de uma sequência ilimitada com um padrão lógico.", "Na 34ª figura dessa sequência, a diferença entre o número de quadriláteros que tem as diagonais traçadas e o número de quadriláteros sombreados é igual a"]}
      fig={<OitoCadeias />}
      alt={["9.", "13.", "10.", "12.", "11."]}
    >
      <P>{`Eu comparo cada figura com a anterior e anoto só a peça que entrou: sombreada, com diagonais, com diagonais, sombreada, com diagonais, com diagonais. Entra **uma peça por figura**, então a 34ª tem 34 peças.`}</P>
      <P>{`E os quadrados brancos do meio? Eles são só o espaço que sobrou entre as peças. A banca não perguntou deles, e contá-los estraga a conta.`}</P>
      <P>{`As peças entram em grupos de 3: uma sombreada e duas com diagonais.`}</P>
      <Fig>
        <GrupoDeTres />
      </Fig>
      <Conta
        l={["34 ÷ 3 = 11, resto @r{1} // 11 grupos completos e a primeira peça do seguinte", "11 + 1 = 12 // sombreadas: a que sobrou é sombreada", "11*2 = 22 // com diagonais", "22 - 12 = 10"]}
      />
      <Resposta>Alternativa C.</Resposta>
      <Mudou l={[["“Na 50ª figura, quantos são os sombreados?”", "#50 ÷ 3 = 16#, resto 2. São 16 dos grupos e mais 1 do resto: 17."]]} />
    </Questao>
  );
}

export function QMenosTres() {
  return (
    <Questao q="15-sinais" g={1} pista="O sinal troca a cada termo. Leia só os negativos, depois só os positivos." fonte="TJSP 2015, questão 93" enun={["Mantendo-se a regularidade da sequência numérica −3, 1, −5, 3, −7, 5, …, os dois próximos elementos dessa sequência serão, respectivamente,"]} alt={["−10 e 6.", "−9 e 7.", "−11 e 5.", "−12 e 4.", "−13 e 3."]}>
      <P>{`Negativo, positivo, negativo, positivo. O sinal que vai e volta é a pista de duas filas.`}</P>
      <Fig>
        <Folha h={158} t="O sinal separa as filas" n={["Pinto os positivos. Os negativos ficam nas @p{ímpares} e os positivos nas @p{pares}.", "Claras: −3, −5, −7. Descem 2, porque −5 está à esquerda do −3 na reta. A próxima é **−9**.", "Escuras: 1, 3, 5. Sobem 2. A próxima é **7**. “Respectivamente” manda responder nessa ordem."]} r="−3, 1, −5, 3, −7, 5 com as posições ímpares claras e as pares escuras; os próximos são −9 e 7">
          <Fila t={[-3, 1, -5, 3, -7, 5, -9, 7]} x={18} y={40} w={44} g={24} escuras={[1, 3, 5]} alvo={[6, 7]} rev={{ 6: 2, 7: 3 }} />
          <Et n={2}>
            {[0, 2, 4].map((i) => (
              <Arco key={i} x1={44 + i * 68} x2={36 + (i + 2) * 68} y={36} h={15} t="-2" />
            ))}
          </Et>
          <Et n={3}>
            {[1, 3, 5].map((i) => (
              <Arco key={i} x1={44 + i * 68} x2={36 + (i + 2) * 68} y={115} h={18} t="+2" baixo />
            ))}
          </Et>
        </Folha>
      </Fig>
      <Trechos
        l={[
          ["−3, −5, −7", "As claras: PA de razão −2. A próxima é −9."],
          ["1, 3, 5", "As escuras: PA de razão 2. A próxima é 7."],
        ]}
      />
      <P>{`“Respectivamente” quer dizer na mesma ordem em que foram pedidos: primeiro o 7º termo, −9, depois o 8º, 7.`}</P>
      <Resposta>Alternativa B.</Resposta>
      <Mudou
        l={[
          ["“Qual é o 20º termo?”", "20 é par: #20 ÷ 2 = 10º# das escuras. #1 + 9*2 = 19#."],
          ["“E o 21º?”", "#(21 + 1) ÷ 2 = 11º# das claras. #-3 + 10*(-2) = -23#."],
        ]}
      />
    </Questao>
  );
}

export function QMalha() {
  return (
    <Questao
      q="14-malha" g={3} pista="Conte os brancos das três figuras. Depois veja quantos entram de uma para a outra."
      fonte="TJSP 2014, questão 38, em Matemática"
      enun={["Observe a sequência de figuras feitas em uma malha quadriculada, sendo cada figura composta por quadradinhos brancos e pretos.", "De acordo com a lei de formação dessa sequência, o número de quadradinhos brancos na figura 18 será igual a"]}
      fig={<MalhaTres />}
      alt={["113.", "103.", "108.", "93.", "98."]}
    >
      <P>{`Conto os brancos: 8, 13, 18. De uma figura para a outra entram sempre 5. É uma PA de razão 5, e a figura 18 é o 18º termo:`}</P>
      <Conta l={["a_{@p{18}} = 8 + @p{17}*@r{5} // sai de 8 e dá 17 pulos de 5", "a_{18} = 8 + 85 = 93"]} />
      <P>{`De onde sai esse 5? Cada figura nova ganha duas colunas de 3, ou seja, 6 quadradinhos. Um deles é preto, e os outros 5 são brancos.`}</P>
      <Fig>
        <MalhaConta />
      </Fig>
      <P>{`À direita está a conferência por outro caminho: conto tudo e tiro os pretos. São duas colunas para cada preto e mais uma, 37 colunas de 3. Deu 93 de novo.`}</P>
      <Resposta>Alternativa D.</Resposta>
      <P>{`A alternativa E, 98, é de quem deu 18 pulos em vez de 17.`}</P>
      <Mudou l={[["“Em que figura há 63 quadradinhos brancos?”", "Agora falta a posição: #63 - 8 = 55# e #55 ÷ 5 = 11# pulos. É a figura 12."]]} />
    </Questao>
  );
}

export function QDezenas() {
  return (
    <Questao
      q="14-dezenas" g={1} pista="Escreva uma linha para cada dezena e conte quantos números ela tem."
      fonte="TJSP 2014, questão 55"
      enun={["Observe as regularidades da sequência a seguir:", "(10; 11; 20; 21; 22; 30; 31; 32; 33; 40; … ; 98; 99).", "Pode-se afirmar corretamente que a soma dos algarismos que compõem o 38º elemento é"]}
      alt={["7.", "10.", "9.", "6.", "8."]}
    >
      <P>{`Do 11 a fila pula para o 20, e do 22 ela pula para o 30. Em cada dezena entram só alguns números, então eu escrevo uma linha por dezena:`}</P>
      <Fig>
        <EscadaDezenas />
      </Fig>
      <P>{`O algarismo das unidades nunca passa do das dezenas: a linha do 10 para no 11, a do 20 para no 22, a do 30 para no 33. Os tamanhos são 2, 3, 4, …, uma PA. Vou somando até chegar perto de 38:`}</P>
      <Conta solta l={["(2 + 8)*7 ÷ 2 = 35 // as 7 linhas, da do 10 à do 70", "38 - 35 = 3 // falta andar 3 na linha do 80"]} />
      <P>{`A linha do 80 começa no próprio 80: 80, 81, 82. O 38º elemento é o 82. Voltando ao enunciado, ele não pediu o número. Pediu a **soma dos algarismos** dele:`}</P>
      <Conta l={["8 + 2 = 10"]} />
      <Resposta>Alternativa B.</Resposta>
      <Mudou l={[["“Que posição ocupa o 75?”", "Até a linha do 60 são #(2 + 7)*6 ÷ 2 = 27# números. O 75 é o 6º da linha do 70: posição 33."]]} />
    </Questao>
  );
}

/* ------------------------------ PG ------------------------------ */

export function QPorDez() {
  return (
    <Questao
      q="14-por-dez" g={3} pista="Escreva em linhas de 4 e leia uma coluna de cima para baixo."
      fonte="TJSP 2014, questão 64"
      enun={["Na sequência (10; 11; 12; 13; 100; 110; 120; 130; 1 000; 1 100; 1 200; 1 300; 10 000; …), a diferença entre o menor número de 7 algarismos e o maior número de 6 algarismos é igual a"]}
      alt={["97 000.", "970 000.", "87 000.", "870 000.", "1 130 000."]}
    >
      <P>{`Depois do 13 vem 100, e depois do 130 vem 1 000. O padrão de quatro em quatro muda de tamanho, então eu escrevo em linhas de 4:`}</P>
      <Fig>
        <PorDez />
      </Fig>
      <P>{`Leia uma **coluna** de cima para baixo: 10, 100, 1 000. É uma PG de razão 10. As quatro colunas são quatro PGs com a mesma razão, e multiplicar por 10 acrescenta um zero, ou seja, um algarismo.`}</P>
      <P>{`Agora o enunciado: “menor de 7 algarismos” é quem abre a linha dos 7 algarismos. “Maior de 6 algarismos” é quem fecha a linha dos 6. O cuidado é não trocar por 999 999, que é o maior número de 6 algarismos que existe, porém não está **na sequência**.`}</P>
      <Conta l={["1 000 000 - 130 000 = 870 000"]} />
      <Resposta>870 000, alternativa D.</Resposta>
      <Mudou l={[["“Qual é o 14º termo?”", "#14 ÷ 4 = 3#, resto 2: 2º número da 4ª linha. A 4ª linha começa em 10 000, e o segundo é 11 000."]]} />
    </Questao>
  );
}

export function QLadoArea() {
  return (
    <Questao
      q="12-lado-area" g={0} pista="A regra que o enunciado dá é sobre o lado. A pergunta é sobre outra medida."
      fonte="TJSP 2012, questão 37, em Matemática"
      enun={["Observe a sequência de quadrados, em que a medida do lado de cada quadrado, a partir do segundo, é igual à metade da medida do lado do quadrado imediatamente anterior.", "Nessas condições, é correto afirmar que a razão entre a área do 3º quadrado e a área do 2º quadrado, nessa ordem, é"]}
      fig={<QuadradosMetade />}
      alt={["1/4.", "1/12.", "1/10.", "1/8.", "1/2."]}
    >
      <P>{`“Razão entre” aqui é divisão, e “nessa ordem” diz quem vai em cima: a área do 3º dividida pela área do 2º. Do 2º para o 3º é um pulo só, então a pergunta é por quanto a área foi multiplicada nesse pulo.`}</P>
      <P>{`O lado foi multiplicado por 1/2. A área é lado vezes lado, e a metade entra duas vezes:`}</P>
      <Conta l={["1/2*1/2 = 1/4"]} />
      <Fig>
        <LadoArea />
      </Fig>
      <P>{`Olhe o quadrado amarelo, que é o 2º. Cabem nele quatro quadrados iguais ao 3º. O enunciado não deu nenhuma medida, e nem precisava: a razão é a mesma com qualquer lado.`}</P>
      <Resposta>Alternativa A.</Resposta>
      <P>{`A alternativa E, 1/2, é a razão entre os lados. É a resposta de quem parou antes de ler “área”.`}</P>
      <Mudou
        l={[
          ["“A razão entre a área do 5º e a do 2º”", "São 3 pulos de 1/4: #1/4*1/4*1/4 = 1/64#."],
          ["“A razão entre os perímetros do 3º e do 2º”", "Perímetro é soma de lados, então ele cai como o lado: 1/2."],
        ]}
      />
    </Questao>
  );
}

/* ------------------------------ ciclos ------------------------------ */

export function QSomaFixa() {
  return (
    <Questao
      q="15-soma-fixa" g={1} pista="Compare a soma de a, b, c com a soma de b, c, d. O que saiu e o que entrou?"
      fonte="TJSP 2015, questão 70, em Matemática"
      enun={["Observe a sequência de espaços identificados por letras.", "Cada espaço vazio deverá ser preenchido por um número inteiro e positivo, de modo que a soma dos números de três espaços consecutivos seja sempre igual a 15. Nessas condições, no espaço identificado pela letra g deverá ser escrito o número"]}
      fig={<EspacosLetras />}
      alt={["5.", "6.", "4.", "7.", "3."]}
    >
      <P>{`A soma de a, b, c é 15. A soma de b, c, d também é 15. O b e o c estão nas duas contas, então, para o total não mudar, o d tem de ser igual ao a: 6.`}</P>
      <P>{`O mesmo vale para todos os trios seguintes. Cada espaço repete o número de três casas antes, ou seja, a fila é um ciclo de 3. O g é a 7ª letra:`}</P>
      <Conta l={["7 ÷ 3 = 2, resto @r{1} // igual ao 1º espaço, o a"]} />
      <Fig>
        <EspacosLetras cheia />
      </Fig>
      <Resposta>É o 6, alternativa B.</Resposta>
      <P>{`E o 5, que o enunciado deu no i? Ele não entrou nessa conta. O i é a 9ª letra, com resto 0, então o 5 é o terceiro número do bloco. Com ele, o b também sai: #15 - 6 - 5 = 4#. Nem todo dado do enunciado serve para a pergunta que foi feita.`}</P>
      <Mudou
        l={[
          ["“E no espaço h?”", "#8 ÷ 3# deixa resto 2, igual ao b: 4."],
          ["“Se a soma de três espaços fosse 20”", "O g continua sendo 6, pois ele só depende do ciclo. Quem muda é o b: #20 - 6 - 5 = 9#."],
        ]}
      />
    </Questao>
  );
}

export function QPaus() {
  return (
    <Questao
      q="18-paus" g={2} pista="O ciclo tem 8 figuras. Para as três posições, só o resto interessa."
      fonte="TJSP 2018 (interior), questão 91"
      enun={["Considere os primeiros 8 elementos da sequência de figuras a seguir. Nesta sequência, as figuras 9, 10, 11, 12, 13, 14, 15 e 16 correspondem, respectivamente, às figuras 1, 2, 3, 4, 5, 6, 7, 8, assim como as figuras 17, 18, 19, 20, 21, 22, 23 e 24, e assim segue, mantendo-se esta correspondência.", "Sobrepondo-se as figuras 109, 131 e 152, obtém-se a figura"]}
      fig={<OitoPaus />}
      alt={[]}
    >
      <P>{`O enunciado gasta quatro linhas para dizer uma coisa só: a 9ª é igual à 1ª, então o bloco tem **8** figuras. Repare que o :pau: não dá a volta casa por casa: ele passa pelos quatro cantos e depois pelo meio dos quatro lados. Por isso eu não adivinho onde ele está, eu olho a figura.`}</P>
      <Conta solta l={["109 ÷ 8 = 13, resto @r{5} // igual à figura 5", "131 ÷ 8 = 16, resto @r{3} // igual à figura 3", "152 ÷ 8 = 19, resto @r{0} // igual à última, a figura 8"]} />
      <Fig>
        <SobrepoePaus />
      </Fig>
      <P>{`E se eu lesse o resto 0 como figura 1? O :pau: iria para o canto de cima à esquerda, e sairia um desenho que não está em nenhuma alternativa. Quando isso acontece, o primeiro lugar que eu reviso é o resto zero.`}</P>
      <Resposta>Alternativa C.</Resposta>
      <P>{`A prova de 2015 trouxe a mesma ideia com transparências. Ela é a [[q:15-transparencias]].`}</P>
      <Mudou l={[["“Sobrepondo-se as figuras 100 e 200…”", "#100 ÷ 8# deixa resto 4, canto de baixo à esquerda. #200 ÷ 8# deixa resto 0, figura 8, meio da esquerda."]]} />
    </Questao>
  );
}

export function QVinte() {
  return (
    <Questao
      q="17-simbolos" g={1} pista="A pergunta é sobre símbolos, e não sobre figuras. Quantos símbolos passam antes de tudo se repetir?"
      fonte="TJSP 2017, questão 100"
      enun={["Observe as 4 primeiras figuras de uma sequência, em que cada figura contém 5 símbolos:", "Nessa sequência, as figuras 5, 6, 7 e 8 correspondem, respectivamente, às figuras 1, 2, 3 e 4, assim como as figuras 9, 10, 11 e 12, e assim por diante, mantendo-se essa correspondência. Com relação à ordem dos símbolos, o 1º dessa sequência é :pau:, o 8º é :cop:, o 15º é :cir:, e assim por diante. Nestas condições, o 189º símbolo é"]}
      fig={<VinteSimbolos />}
      alt={[":cir:", ":esp:", ":our:", ":pau:", ":cop:"]}
    >
      <P>{`Há duas contagens misturadas: a de **figuras**, que se repete de 4 em 4, e a de **símbolos**, que é a que ele pergunta. Quem divide 189 por 4 responde sobre figuras. Quem divide por 5 supõe que toda figura é igual, e elas não são.`}</P>
      <P>{`O bloco que se repete inteiro tem #4*5 = 20# símbolos. Eu numero os vinte:`}</P>
      <Fig>
        <VinteSimbolos numeros alvo={9} />
      </Fig>
      <P>{`Antes de usar, confiro com o que o enunciado deu: o 8º é :cop: e o 15º é :cir:. Bateu, a contagem está certa.`}</P>
      <Conta l={["189 ÷ 20 = 9, resto @r{9}"]} />
      <P>{`O 9º símbolo é :esp:. Aqui o 9 apareceu duas vezes, como resultado e como resto. Quem interessa é o resto.`}</P>
      <Resposta>Alternativa B.</Resposta>
      <Mudou l={[["“O 200º símbolo é”", "#200 ÷ 20 = 10#, resto 0: o último dos vinte, :pau:."]]} />
    </Questao>
  );
}

export function QTransparencias() {
  return (
    <Questao
      q="15-transparencias" g={4} pista="A transparência 6 é igual à 1. Isso diz o tamanho do bloco."
      fonte="TJSP 2015, questão 94"
      enun={["Considere as seguintes figuras de uma sequência de transparências, todas enumeradas:", "Na referida sequência, a transparência 6 tem a mesma figura da transparência 1, a transparência 7 tem a mesma figura da transparência 2, a transparência 8 tem a mesma figura da transparência 3, e assim por diante, obedecendo sempre essa regularidade. Dessa forma, sobrepondo-se as transparências 113 e 206, tem-se a figura"]}
      fig={<CincoTransparencias />}
      alt={[]}
    >
      <P>{`“A transparência 6 tem a mesma figura da 1” é o jeito comprido de dizer que o bloco tem 5. Divido as duas posições por 5:`}</P>
      <Conta solta l={["113 ÷ 5 = 22, resto @r{3} // igual à 3", "206 ÷ 5 = 41, resto @r{1} // igual à 1"]} />
      <P>{`Transparência é folha de plástico: o que está pintado em uma aparece através da outra. Então os dois triângulos ficam, cada um no lugar dele.`}</P>
      <Fig>
        <SobrepoeTransparencias />
      </Fig>
      <Resposta>Alternativa E.</Resposta>
      <Mudou l={[["“Sobrepondo-se as transparências 100 e 52…”", "#100 ÷ 5# deixa resto 0, igual à 5. #52 ÷ 5# deixa resto 2, igual à 2. Sairia a figura da alternativa A."]]} />
    </Questao>
  );
}

export function QCruz() {
  return (
    <Questao
      q="14-cruz" g={2} pista="Acompanhe um ponto por vez. Quantos cantos cada um anda de uma figura para a outra?"
      fonte="TJSP 2014, questão 57"
      enun={["Observe os cinco primeiros elementos da sequência figural ilimitada a seguir. Observando a regularidade apresentada pelos pontos em destaque em cada figura, conclui-se que a 10ª figura é:"]}
      fig={<CruzCinco />}
      alt={[]}
    >
      <P>{`A cruz é sempre a mesma. O que muda é o lugar dos pontos, e os dois andam no sentido anti-horário. Eu numero os cantos nesse sentido, começando por onde o preto está na 1ª figura. São 12, contando os cantos de dentro:`}</P>
      <Fig>
        <CruzNumerada />
      </Fig>
      <Trechos
        l={[
          ["preto: 1, 2, 3, 4, 5", "Anda 1 canto por figura."],
          ["branco: 2, 4, 6, 8, 10", "Anda 2 cantos por figura."],
        ]}
      />
      <P>{`Da 1ª à 10ª figura são 9 pulos:`}</P>
      <Conta solta l={["1 + 9*1 = 10 // preto no canto 10", "2 + 9*2 = 20 // branco: passou de 12, então deu a volta", "20 - 12 = 8 // branco no canto 8"]} />
      <P>{`Só uma alternativa tem o preto embaixo, no braço da direita, e o branco à direita, no braço de baixo.`}</P>
      <Resposta>Alternativa C.</Resposta>
      <P>{`Dá para seguir o desenho até a 10ª, pois faltam só cinco figuras. O risco é pular um canto de dentro, e é isso que a numeração evita.`}</P>
      <Mudou l={[["“E a 13ª figura?”", "São 12 pulos. O preto anda 12 cantos e o branco anda 24. Os dois completam voltas e param onde saíram: a 13ª é igual à 1ª."]]} />
    </Questao>
  );
}

/* ------------------------------ outros cargos ------------------------------ */

export function QOnzeMil() {
  return (
    <Questao
      q="of23-onze-mil" g={3} pista="As diferenças se repetem de 6 em 6. Quanto elas somam juntas?"
      fonte="TJSP 2023, Oficial de Justiça"
      enun={["Na sequência numérica 1, 4, 7, 8, 11, 14, 19, 22, 25, 26, 29, 32, 37, …, o 1º elemento é o número 1. Mantida a regularidade, o 11 111º elemento é o número"]}
      alt={["33 332.", "31 111.", "33 115.", "33 329.", "32 228."]}
    >
      <P>{`As diferenças são 3, 3, 1, 3, 3, 5, 3, 3, 1, 3, 3, 5. É um bloco de 6 pulos, como os da [[pulos-bloco]]. Escrevo em linhas de 6, no mesmo desenho da questão de 2025, que tinha três colunas:`}</P>
      <Fig>
        <LinhasDeSeis />
      </Fig>
      <P>{`Quanto sobe de uma linha para a outra? A soma do bloco: #3 + 3 + 1 + 3 + 3 + 5 = 18#. A primeira coluna, 1, 19, 37, é uma PA de razão 18.`}</P>
      <Conta l={["11111 ÷ 6 = 1851, resto @r{5} // 5º número da 1.852ª linha", "1 + 1851*18 = 33319 // quem abre essa linha", "33319 + 10 = 33329 // o 5º da linha é o que abre, mais 10"]} />
      <Resposta>Alternativa D.</Resposta>
    </Questao>
  );
}

export function QSaltosVinte() {
  return (
    <Questao
      q="est15-saltos" g={3} pista="Não calcule os dois termos. Conte os pulos que existem entre eles."
      fonte="TJSP 2015, Estatístico Judiciário"
      enun={["Considere a sequência: (12; 13; 15; 22; 32; 33; 35; 42; 52; 53; 55; 62; 72; 73; …). Essa sequência, criada com um padrão lógico, é ilimitada. Dessa forma, é possível determinar que a diferença entre o 353º e o 343º termos da sequência é igual a"]}
      alt={["43.", "49.", "51.", "57.", "60."]}
    >
      <P>{`Os pulos são +1, +2, +7, +10 e voltam na mesma ordem. É um bloco de 4 pulos que soma 20. Dá para ver em quem abre cada bloco: 12, 32, 52, 72.`}</P>
      <Fig>
        <SaltosVinte />
      </Fig>
      <P>{`Do 343º ao 353º são 10 pulos. Cabem 2 blocos inteiros, que gastam 8, e sobram 2. Quais são esses dois? Depende de onde eu saio:`}</P>
      <Conta solta l={["343 ÷ 4 = 85, resto @r{3} // o 343º é o 3º de um bloco", "7 + 10 = 17 // do 3º para o 4º é +7, e do 4º para o seguinte é +10", "2*20 + 17 = 57"]} />
      <Resposta>Alternativa D.</Resposta>
      <P>{`Se eu calculasse os termos, daria 1.715 e 1.772. A diferença é a mesma, com o dobro do trabalho.`}</P>
      <Mudou l={[["“Qual é o 100º termo?”", "São 99 pulos: #99 ÷ 4 = 24#, resto 3. São 24 blocos e os três primeiros pulos: #12 + 24*20 + 10 = 502#."]]} />
    </Questao>
  );
}

export function QMarcas() {
  return (
    <Questao
      q="ilha20-marcas" g={3} pista="Feche um bloco em cada múltiplo de 3 e compare os tamanhos."
      fonte="VUNESP 2020, Prefeitura de Ilhabela"
      enun={["A sequência a seguir foi criada com um padrão.", "1, 3, 1, 1, 6, 1, 1, 1, 9, 1, 1, 1, 1, 12, 1, …", "O número 27 faz parte dessa sequência e ocupa a posição de número"]}
      alt={["44.", "47.", "51.", "54.", "58."]}
    >
      <P>{`Os múltiplos de 3 funcionam como marcos, e entre eles há cada vez mais números 1. Eu fecho um bloco em cada marco:`}</P>
      <Fig>
        <EscadaMarcas />
      </Fig>
      <P>{`O 3 fecha o 1º bloco, o 6 fecha o 2º, o 9 fecha o 3º. O 27 é #9*3#, então ele fecha o 9º. Os tamanhos são 2, 3, 4, …, e o 9º bloco tem 10 números: nove 1 e o próprio 27.`}</P>
      <Conta l={["(2 + 10)*9 ÷ 2 = 54 // soma dos tamanhos dos 9 blocos"]} />
      <P>{`Como o 27 é o **último** do bloco dele, o total já é a posição. Se a pergunta fosse sobre o primeiro 1 do 9º bloco, eu somaria só 8 blocos e andaria 1: #(2 + 9)*8 ÷ 2 + 1 = 45#.`}</P>
      <Resposta>Alternativa D.</Resposta>
    </Questao>
  );
}

export function QDoisDoze() {
  return (
    <Questao
      q="of24-nonagesimo" g={0} pista="Tente escrever cada termo como produto de dois vizinhos: #1*2#, #3*4#, …"
      fonte="TJSP 2024, Oficial de Justiça"
      enun={["Na sequência 2, 12, 30, 56, 90, 132, …, o número 2 é o primeiro elemento. Mantendo-se a regularidade, o nonagésimo nono elemento dessa sequência é o número"]}
      alt={["39 006.", "38 904.", "38 804.", "39 108.", "38 700."]}
    >
      <P>{`Nonagésimo nono é o 99º. As diferenças são 10, 18, 26, 34, 42, uma PA de razão 8. Dá para somar 98 delas, porém há um caminho mais curto: esses números são produtos de vizinhos.`}</P>
      <Fig>
        <Pares t="Todo termo é um produto de vizinhos" n={["2 = 1 * 2, 12 = 3 * 4, 30 = 5 * 6. O primeiro fator é ímpar, e o segundo é ele mais 1.", "Acho só o primeiro fator da 99ª: 1 + @p{98} * @r{2} = 197. O outro é 198, e o termo é 197 * 198 = **39.006**."]} r="1 vezes 2 é 2, 3 vezes 4 é 12, 5 vezes 6 é 30, 7 vezes 8 é 56; na posição 99, 197 vezes 198" h={[["1ª", "1 * 2", "=", 2], ["2ª", "3 * 4", "=", 12], ["3ª", "5 * 6", "=", 30], ["4ª", "7 * 8", "=", 56], null, ["99ª", "197*198", "=", "39.006", true, true]]} />
      </Fig>
      <P>{`O primeiro fator é 1, 3, 5, 7, uma PA de razão 2. O 99º é #1 + 98*2 = 197#, e o vizinho dele é 198.`}</P>
      <Conta l={["197*198 = 197*200 - 197*2 // para facilitar, multiplico por 200 e tiro dois 197", "39400 - 394 = 39006"]} />
      <Resposta>Alternativa A.</Resposta>
      <P>{`Pelo outro caminho dá o mesmo: a 98ª diferença é #10 + 97*8 = 786#, a soma delas é #(10 + 786)*49 = 39004#, e #2 + 39004 = 39006#.`}</P>
    </Questao>
  );
}

export function QParaTras() {
  return (
    <Questao
      q="pinda23-tras" g={3} pista="“Do sexto termo em diante” entrega a posição do 31. Separe pares e ímpares a partir dela."
      fonte="VUNESP 2023, Prefeitura de Pindamonhangaba"
      enun={["Os elementos de uma sequência numérica, do sexto termo em diante, são 31, 129, 39, 513, 47, 2 049, 55, 8 193, …, e o padrão utilizado nos cinco primeiros elementos é o mesmo que é utilizado no restante da sequência. Adicionando-se os dois primeiros elementos dessa sequência, tem-se, como resultado,"]}
      alt={["24.", "22.", "20.", "18.", "16."]}
    >
      <P>{`Esta entrou porque junta quase tudo o que está no caderno: duas filas, uma PA, uma PG disfarçada e o caminho de volta.`}</P>
      <P>{`“Do sexto termo em diante” avisa que o 31 está na posição 6. Então 31, 39, 47, 55 estão nas pares e 129, 513, 2 049, 8 193 nas ímpares, a partir da 7ª.`}</P>
      <Trechos
        l={[
          ["31, 39, 47, 55", "Soma 8. PA de razão 8."],
          ["129, 513, 2 049", "#129 = 128 + 1#, #513 = 512 + 1#. Tirando 1, fica 128, 512, 2 048: PG de razão 4."],
        ]}
      />
      <P>{`Agora volto: nas pares eu tiro 8, nas ímpares eu tiro o 1, divido por 4 e devolvo o 1. As caixas tracejadas são as que a banca não mostrou.`}</P>
      <Fig>
        <DuasFilasPara />
      </Fig>
      <Tab cab={["Posição", "Conta de volta", "Valor"]} lin={[["2ª", "#31 - 2*8#, da 6ª para a 2ª são 2 pulos na fila", "15"], ["1ª", "#128 ÷ 4 ÷ 4 ÷ 4 + 1#, da 7ª para a 1ª são 3 pulos na fila", "3"]]} />
      <Conta l={["3 + 15 = 18"]} />
      <Resposta>Alternativa D.</Resposta>
    </Questao>
  );
}

export function QPaComPg() {
  return (
    <Questao
      q="campinas23-pa-pg"
      g={4}
      pista="Escreva em linhas de 3. Uma das colunas não soma, multiplica."
      fonte="VUNESP 2023, Prefeitura de Campinas"
      enun={["Considere a sequência ilimitada: 10, 15, 2, 20, 25, 4, 30, 35, 8, 40, … Nessa sequência, criada por meio de um padrão, há a situação na qual a diferença entre um de seus termos e o termo seguinte é igual a 1. Em relação a esses dois termos, sua soma é igual a"]}
      alt={["119.", "113.", "123.", "127.", "129."]}
    >
      <P>{`O 15 cai para 2, o 25 cai para 4, o 35 cai para 8. O número pequeno volta de 3 em 3, então são três filas:`}</P>
      <Fig>
        <DezQuinzeDois />
      </Fig>
      <P>{`Aqui PA e PG dividem a mesma sequência, sem disfarce. As duas primeiras colunas somam 10. A terceira dobra.`}</P>
      <P>{`Agora a frase que decide: “um de seus termos **e o termo seguinte**”. São vizinhos na sequência, e não na coluna. A 1ª e a 2ª colunas andam juntas, sempre com distância 5, então nunca vão dar 1. Só a PG pode encostar, pois ela começa atrás e cresce mais depressa. Comparo a 2ª coluna com a 3ª, linha por linha:`}</P>
      <Trechos
        l={[
          ["da 1ª à 5ª linha", "As distâncias são 13, 21, 27, 29 e 23. Nenhuma é 1."],
          ["6ª linha", "#65 - 64 = 1#. Achei."],
        ]}
      />
      <Conta l={["65 + 64 = 129"]} />
      <Resposta>Alternativa E.</Resposta>
      <Mudou l={[["“Qual é o 30º termo?”", "#30 ÷ 3 = 10#, resto 0: último da 10ª linha, na coluna que dobra. #2^{10} = 1024#."]]} />
    </Questao>
  );
}

export function QFatores() {
  return (
    <Questao
      q="mp16-fatores"
      g={3}
      pista="Divida cada termo pelo anterior e compare os resultados."
      fonte="VUNESP 2016, Ministério Público de SP"
      enun={["Na sequência (4; 4; 6; 12; 30; 90; …), a partir do 2º termo, cada termo é obtido por meio de uma operação, ou operações, aplicada(s) ao termo imediatamente anterior. O 7º termo somado ao 10º termo, ambos dessa sequência, resultam em"]}
      alt={["5 445.", "7 020.", "27 035.", "28 665.", "29 610."]}
    >
      <P>{`As diferenças são 0, 2, 6, 18, 60. Elas triplicam por dois pulos e depois não. Como a fila dispara, eu passo para as divisões: 1; 1,5; 2; 2,5; 3.`}</P>
      <Fig>
        <FatoresEmPA />
      </Fig>
      <P>{`Os multiplicadores são uma PA de razão 0,5. Não há atalho para pular direto ao 10º, então eu continuo um por um. São só quatro contas:`}</P>
      <Conta solta l={["a_7 = 90*3,5 = 315 // o 6º pulo", "a_8 = 315*4 = 1260 // o 7º pulo", "a_9 = 1260*4,5 = 5670 // #1260*4 = 5040#, mais a metade de 1260", "a_{10} = 5670*5 = 28350 // o 9º pulo"]} />
      <Conta l={["315 + 28350 = 28665"]} />
      <Resposta>28 665, alternativa D.</Resposta>
      <P>{`Confira o último multiplicador antes de fechar. Do 9º para o 10º é o 9º pulo, e a PA 1; 1,5; 2; … no 9º lugar vale #1 + 8*0,5 = 5#. Bateu.`}</P>
    </Questao>
  );
}

export function QLetraNumero() {
  return (
    <Questao
      q="tjm23-letras"
      g={3}
      pista="São duas filas, e cada uma tem o próprio ciclo. A primeira posição pedida é par."
      fonte="VUNESP 2023, TJM-SP, Escrevente"
      enun={["A sequência a seguir foi criada com um padrão lógico e sempre alterna letra e número:", "A 4 B 3 C 2 A 1 B 4 C 3 A 2 B 1 C 4 A 3 B 2 C 1 A 4 B 3 C 2 …", "Os termos que formam essa sequência nas posições 158, 159, 160 e 161 são, nesta ordem:"]}
      alt={["3 C 2 A.", "1 B 4 C.", "3 A 2 B.", "2 B 1 C.", "4 C 3 A."]}
    >
      <P>{`As letras estão nas posições ímpares e voltam de 3 em 3: A, B, C. Os números estão nas pares e voltam de 4 em 4: 4, 3, 2, 1. É o caso da [[duas-mudancas]], com ciclos de tamanhos diferentes:`}</P>
      <Fig>
        <LetraNumero t={["A", 4, "B", 3, "C", 2, "A", 1, "B", 4, "C", 3]} a="letras: ciclo de 3" b="números: ciclo de 4" r="A, 4, B, 3, C, 2, A, 1, B, 4, C, 3. As letras voltam de 3 em 3 e os números de 4 em 4" />
      </Fig>
      <P>{`Começo pela posição 158, que é par, e depois pela 159, que é ímpar:`}</P>
      <Conta solta l={["158 ÷ 2 = 79 // o 158º termo é o 79º número", "79 ÷ 4 = 19, resto @r{3} // o 3º do ciclo 4, 3, 2, 1: é o 2", "(159 + 1) ÷ 2 = 80 // o 159º termo é a 80ª letra", "80 ÷ 3 = 26, resto @r{2} // a 2ª do ciclo A, B, C: é o B"]} />
      <P>{`Os outros dois saem sem divisão. Depois do 2 vem o 1, e depois do B vem o C. O trecho é 2, B, 1, C.`}</P>
      <Resposta>Alternativa D.</Resposta>
      <Mudou l={[["“Qual é o 200º termo?”", "Par: é o 100º número. #100 ÷ 4 = 25#, resto 0, então é o último do ciclo: 1."]]} />
    </Questao>
  );
}

export function QPuloDaLinha() {
  return (
    <Questao
      q="unesp25-linhas"
      g={4}
      pista="Escreva em linhas de 3 e olhe de quanto é o pulo dentro de cada linha."
      fonte="VUNESP 2025, UNESP, Psicólogo"
      enun={["A sequência numérica a seguir foi criada com um padrão lógico aritmético.", "7, 8, 9, 8, 10, 12, 10, 13, 16, 13, 17, 21, 17, 22, 27, 22, 28, 34, …", "Seja F o 24º elemento, G o 28º elemento e H o 35º elemento. O resultado da expressão numérica F + G − H é igual a"]}
      alt={["30.", "29.", "25.", "21.", "18."]}
    >
      <P>{`7, 8, 9 sobe de 1 em 1. 8, 10, 12 sobe de 2 em 2. 10, 13, 16 sobe de 3 em 3. São linhas de 3 em que o pulo é o número da linha, como na [[tabela]]:`}</P>
      <Fig>
        <EmLinhas
          t="O pulo dentro da linha é o número dela"
          n={["Leio na horizontal: a 1ª linha sobe 1, a 2ª sobe 2, a 3ª sobe 3.", "Cada pedido vira linha e coluna: 24 ÷ 3 = 8, resto 0, fecha a 8ª; 28 ÷ 3 = 9, resto 1, abre a 10ª; 35 ÷ 3 = 11, resto 2, é a 2ª da 12ª."]}
          r="Linhas de três números. A 8ª linha é 35, 43, 51, a 10ª é 52, 62, 72 e a 12ª é 73, 85, 97"
          nota="pulo da linha"
          l={[{ t: "1ª linha", v: [7, 8, 9], n: "+1" }, { t: "2ª linha", v: [8, 10, 12], n: "+2" }, { t: "3ª linha", v: [10, 13, 16], n: "+3" }, null, { t: "8ª linha", v: [35, 43, 51], n: "+8", alvo: [2], e: 2 }, { t: "10ª linha", v: [52, 62, 72], n: "+10", alvo: [0], e: 2 }, { t: "12ª linha", v: [73, 85, 97], n: "+12", alvo: [1], e: 2 }]}
        />
      </Fig>
      <P>{`Falta saber quem abre cada linha: 7, 8, 10, 13, 17, 22. As diferenças são 1, 2, 3, 4, 5, então é o caso da [[dif-pa]]. Quem abre uma linha é o 7 mais todas as diferenças até ela.`}</P>
      <Conta solta l={["24 ÷ 3 = 8, resto @r{0} // F fecha a 8ª linha", "7 + (1 + 7)*7 ÷ 2 = 35 // quem abre a 8ª: 7 diferenças, de 1 a 7", "35 + 2*8 = 51 // F: mais dois pulos de 8"]} />
      <Conta solta l={["28 ÷ 3 = 9, resto @r{1} // G abre a 10ª linha", "7 + (1 + 9)*9 ÷ 2 = 52 // G: 9 diferenças, de 1 a 9"]} />
      <Conta solta l={["35 ÷ 3 = 11, resto @r{2} // H é o 2º da 12ª linha", "7 + (1 + 11)*11 ÷ 2 = 73 // quem abre a 12ª", "73 + 12 = 85 // H: mais um pulo de 12"]} />
      <Conta l={["51 + 52 - 85 = 18"]} />
      <Resposta>Alternativa E.</Resposta>
      <Mudou l={[["“Qual é o 50º elemento?”", "#50 ÷ 3 = 16#, resto 2: 2º da 17ª linha. Ela abre em #7 + (1 + 16)*16 ÷ 2 = 143#, e o segundo é #143 + 17 = 160#."]]} />
    </Questao>
  );
}
