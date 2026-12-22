import { DuasFilasPara, GrupoDeTres, LinhasDeSeis, OitoCadeias, OitoPaus, PorDez, SobrepoePaus, VinteSimbolos } from "./figuras";
import { DezQuinzeDois, FatoresEmPA } from "./figurasNovas";
import { Fila, Folha } from "./svg";
import { Conta, Fig, Mudou, P, Questao, Resposta, Tab, Trechos } from "./texto";
import { Pares } from "./partes/P7";

type N = { n: number };

/* ------------------------------ PA ------------------------------ */

export function QCadeias({ n }: N) {
  return (
    <Questao
      n={n} g={2} pista="Quantas peças entram de uma figura para a seguinte? E em que ordem elas entram?"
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

export function QMenosTres({ n }: N) {
  return (
    <Questao n={n} g={1} pista="O sinal troca a cada termo. Leia só os negativos, depois só os positivos." fonte="TJSP 2015, questão 93" enun={["Mantendo-se a regularidade da sequência numérica −3, 1, −5, 3, −7, 5, …, os dois próximos elementos dessa sequência serão, respectivamente,"]} alt={["−10 e 6.", "−9 e 7.", "−11 e 5.", "−12 e 4.", "−13 e 3."]}>
      <P>{`Negativo, positivo, negativo, positivo. O sinal que vai e volta é a pista de duas filas.`}</P>
      <Fig>
        <Folha h={120} r="−3, 1, −5, 3, −7, 5 com as posições ímpares claras e as pares escuras; os próximos são −9 e 7">
          <Fila t={[-3, 1, -5, 3, -7, 5, "?", "?"]} x={18} y={20} w={42} g={26} escuras={[1, 3, 5]} alvo={[6, 7]} />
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

/* ------------------------------ PG ------------------------------ */

export function QPorDez({ n }: N) {
  return (
    <Questao
      n={n} g={3} pista="Escreva em linhas de 4 e leia uma coluna de cima para baixo."
      fonte="TJSP 2014"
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

/* ------------------------------ ciclos ------------------------------ */

export function QPaus({ n }: N) {
  return (
    <Questao
      n={n} g={2} pista="O ciclo tem 8 figuras. Para as três posições, só o resto interessa."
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
      <P>{`A prova de 2015 trouxe a mesma ideia com transparências: bloco de 5, sobrepor a 113 e a 206. #113 ÷ 5# deixa resto 3 e #206 ÷ 5# deixa resto 1, então era juntar a 3ª com a 1ª.`}</P>
      <Mudou l={[["“Sobrepondo-se as figuras 100 e 200…”", "#100 ÷ 8# deixa resto 4, canto de baixo à esquerda. #200 ÷ 8# deixa resto 0, figura 8, meio da esquerda."]]} />
    </Questao>
  );
}

export function QVinte({ n }: N) {
  return (
    <Questao
      n={n} g={1} pista="A pergunta é sobre símbolos, e não sobre figuras. Quantos símbolos passam antes de tudo se repetir?"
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

/* ------------------------------ outros cargos ------------------------------ */

export function QOnzeMil({ n }: N) {
  return (
    <Questao
      n={n} g={3} pista="As diferenças se repetem de 6 em 6. Quanto elas somam juntas?"
      fonte="TJSP 2023, Oficial de Justiça"
      enun={["Na sequência numérica 1, 4, 7, 8, 11, 14, 19, 22, 25, 26, 29, 32, 37, …, o 1º elemento é o número 1. Mantida a regularidade, o 11 111º elemento é o número"]}
      alt={["33 332.", "31 111.", "33 115.", "33 329.", "32 228."]}
    >
      <P>{`As diferenças são 3, 3, 1, 3, 3, 5, 3, 3, 1, 3, 3, 5. Elas formam um ciclo de 6. É o mesmo desenho da questão de 2025 com três colunas, agora com seis:`}</P>
      <Fig>
        <LinhasDeSeis />
      </Fig>
      <P>{`Quanto sobe de uma linha para a outra? A soma do bloco: #3 + 3 + 1 + 3 + 3 + 5 = 18#. A primeira coluna, 1, 19, 37, é uma PA de razão 18.`}</P>
      <Conta l={["11111 ÷ 6 = 1851, resto @r{5} // 5º número da 1.852ª linha", "1 + 1851*18 = 33319 // quem abre essa linha", "33319 + 10 = 33329 // o 5º da linha é o que abre, mais 10"]} />
      <Resposta>Alternativa D.</Resposta>
    </Questao>
  );
}

export function QDoisDoze({ n }: N) {
  return (
    <Questao
      n={n} g={0} pista="Tente escrever cada termo como produto de dois vizinhos: #1*2#, #3*4#, …"
      fonte="TJSP 2024, Oficial de Justiça"
      enun={["Na sequência 2, 12, 30, 56, 90, 132, …, o número 2 é o primeiro elemento. Mantendo-se a regularidade, o nonagésimo nono elemento dessa sequência é o número"]}
      alt={["39 006.", "38 904.", "38 804.", "39 108.", "38 700."]}
    >
      <P>{`Nonagésimo nono é o 99º. As diferenças são 10, 18, 26, 34, 42, uma PA de razão 8. Dá para somar 98 delas, porém há um caminho mais curto: esses números são produtos de vizinhos.`}</P>
      <Fig>
        <Pares r="1 vezes 2 é 2, 3 vezes 4 é 12, 5 vezes 6 é 30, 7 vezes 8 é 56; na posição 99, 197 vezes 198" h={[["1ª", "1 * 2", "=", 2], ["2ª", "3 * 4", "=", 12], ["3ª", "5 * 6", "=", 30], ["4ª", "7 * 8", "=", 56], null, ["99ª", "?", "=", "?", true, true]]} />
      </Fig>
      <P>{`O primeiro fator é 1, 3, 5, 7, uma PA de razão 2. O 99º é #1 + 98*2 = 197#, e o vizinho dele é 198.`}</P>
      <Conta l={["197*198 = 197*200 - 197*2 // para facilitar, multiplico por 200 e tiro dois 197", "39400 - 394 = 39006"]} />
      <Resposta>Alternativa A.</Resposta>
      <P>{`Pelo outro caminho dá o mesmo: a 98ª diferença é #10 + 97*8 = 786#, a soma delas é #(10 + 786)*49 = 39004#, e #2 + 39004 = 39006#.`}</P>
    </Questao>
  );
}

export function QParaTras({ n }: N) {
  return (
    <Questao
      n={n} g={3} pista="“Do sexto termo em diante” entrega a posição do 31. Separe pares e ímpares a partir dela."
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

export function QPaComPg({ n }: N) {
  return (
    <Questao
      n={n}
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

export function QFatores({ n }: N) {
  return (
    <Questao
      n={n}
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
      <Conta solta l={["a_7 = 90*3,5 = 315", "a_8 = 315*4 = 1260", "a_9 = 1260*4,5 = 5670 // #1260*4 = 5040#, mais a metade de 1260", "a_{10} = 5670*5 = 28350"]} />
      <Conta l={["315 + 28350 = 28665"]} />
      <Resposta>28 665, alternativa D.</Resposta>
      <P>{`Confira o último multiplicador antes de fechar. Do 9º para o 10º é o 9º pulo, e a PA 1; 1,5; 2; … no 9º lugar vale #1 + 8*0,5 = 5#. Bateu.`}</P>
    </Questao>
  );
}
