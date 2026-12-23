import type { ReactNode } from "react";
import { emblemas } from "../emblemas";
import { Triangulos } from "../figurasFigurais";
import { DiagonalEscura, HexagonoPecas, MesasCadeiras } from "../figurasProvas";
import { Folha, Pos, Tx, cor } from "../svg";
import { P, Parte, Questao, Sec, rico } from "../texto";

type Item = { e: string[]; a: string[]; g: number; r: string; fig?: ReactNode };

function Hexagonos() {
  const L = 24;
  const w = L * Math.sqrt(3);
  const X = [60, 170, 330];
  const seg = (x1: number, y1: number, x2: number, y2: number, c: string, k: string) => {
    const f = 0.1;
    return <path key={k} d={`M${x1 + (x2 - x1) * f} ${y1 + (y2 - y1) * f}L${x2 - (x2 - x1) * f} ${y2 - (y2 - y1) * f}`} stroke={c} strokeWidth={4} strokeLinecap="round" />;
  };
  return (
    <Folha h={120} r="1, 2 e 3 hexágonos em fila com 6, 11 e 16 palitos">
      {[1, 2, 3].map((n, k) => (
        <g key={n}>
          {Array.from({ length: n }, (_, i) => {
            const cx = X[k] + w / 2 + i * w;
            const cy = 38;
            const v = Array.from({ length: 6 }, (_, j) => {
              const a = -Math.PI / 2 + (j * Math.PI) / 3;
              return [cx + L * Math.cos(a), cy + L * Math.sin(a)];
            });
            const c = i > 0 && i === n - 1 ? cor.verm : cor.tinta;
            return (
              <g key={i}>
                {v.map((p, j) => {
                  if (j === 4 && i > 0) return null;
                  const q = v[(j + 1) % 6];
                  return seg(p[0], p[1], q[0], q[1], c, `${j}`);
                })}
              </g>
            );
          })}
          <Pos x={X[k] + (n * w) / 2} y={80} n={n} />
          <Tx x={X[k] + (n * w) / 2} y={110} s={15} f>
            {5 * n + 1}
          </Tx>
        </g>
      ))}
    </Folha>
  );
}

const pa: Item[] = [
  { e: ["O 30º termo da PA (7, 13, 19, 25, …) é"], a: ["175.", "180.", "181.", "187.", "210."], g: 2, r: "#r = 6# e são 29 pulos: #7 + 29*6 = 181#. O 187 é de quem dá 30 pulos." },
  { e: ["Uma servidora arquivou 12 processos no primeiro dia e, a cada dia, 5 a mais que no dia anterior. No 15º dia, ela arquivou"], a: ["75.", "77.", "87.", "82.", "705."], g: 3, r: "“No 15º dia” é um termo: #12 + 14*5 = 82#." },
  { e: ["Com os dados da questão anterior, o total de processos arquivados nos 15 primeiros dias foi"], a: ["705.", "82.", "690.", "720.", "1.230."], g: 0, r: "Agora é soma. O último termo já está pronto, 82: #(12 + 82)*15 ÷ 2 = 94*15 ÷ 2 = 705#." },
  { e: ["Em uma PA, #a_4 = 19# e #a_{10} = 49#. O primeiro termo é"], a: ["−1.", "4.", "5.", "9.", "14."], g: 1, r: "De 4 a 10 são 6 pulos que somam 30: #r = 5#. Voltando 3 pulos do 19: #19 - 15 = 4#. O 5 é a razão, e não o primeiro termo." },
  { e: ["Quantos múltiplos de 6 são maiores que 50 e menores que 200?"], a: ["22.", "23.", "24.", "33.", "25."], g: 4, r: "O primeiro é 54 e o último é 198. #(198 - 54) ÷ 6 = 24# pulos, então 25 termos." },
  { e: ["Na PA (95, 91, 87, …), o primeiro termo negativo ocupa a posição"], a: ["23ª.", "24ª.", "25ª.", "26ª.", "27ª."], g: 2, r: "#95 ÷ 4 = 23#, resto 3. Com 23 pulos ainda estou em 3; com 24, em −1. São 24 pulos: 25ª posição." },
  { e: ["Os números #x - 3#, #2x# e #5x - 9# formam, nessa ordem, uma PA. A razão dessa PA é"], a: ["3.", "6.", "12.", "9.", "21."], g: 3, r: "O do meio em dobro é a soma dos vizinhos: #4x = 6x - 12#, então #x = 6#. Os termos são 3, 12 e 21, e #r = 9#. O 6 é o #x#, que não foi pedido." },
  { e: ["Um auditório tem 20 fileiras. A primeira tem 14 cadeiras, e cada fileira seguinte tem 2 cadeiras a mais que a da frente. O total de cadeiras do auditório é"], a: ["52.", "660.", "640.", "680.", "1.040."], g: 1, r: "“Total” pede soma, e a soma pede o último termo: #a_{20} = 14 + 19*2 = 52#. Depois #(14 + 52)*10 = 660#." },
  { e: ["O primeiro ônibus de uma linha sai às 6h10, e os seguintes saem de 25 em 25 minutos. O 14º ônibus sai às"], a: ["11h10.", "11h25.", "11h35.", "12h00.", "12h25."], g: 2, r: "13 pulos de 25 minutos são 325 minutos, ou 5h25. #6h10 + 5h25 = 11h35#. Com 14 pulos daria 12h00." },
  { e: ["Uma rua reta de 240 m receberá postes de 15 em 15 metros, com um poste em cada ponta. Uma pista circular de 240 m receberá postes com o mesmo espaçamento. A rua e a pista terão, respectivamente,"], a: ["16 e 16 postes.", "16 e 17 postes.", "15 e 16 postes.", "17 e 17 postes.", "17 e 16 postes."], g: 4, r: "#240 ÷ 15 = 16# vãos nos dois casos. Na rua, um poste a mais que vãos: 17. Na pista, a volta fecha e empata: 16." },
  { e: ["As sequências (3, 8, 13, 18, …) e (4, 10, 16, 22, …) são PAs. O segundo número que aparece nas duas é"], a: ["28.", "34.", "43.", "58.", "88."], g: 3, r: "Escrevendo as duas, o primeiro encontro é 28. O seguinte vem depois do MMC de 5 e 6, que é 30: #28 + 30 = 58#. O 28 é o primeiro, e ele pediu o segundo." },
  { e: ["Uma PA finita tem 20 termos: (17, 24, 31, …, 150). Qual destes números pertence a ela?"], a: ["10.", "82.", "100.", "157.", "94."], g: 4, r: "#94 - 17 = 77# e #77 ÷ 7 = 11# pulos: é o 12º termo. O 10 e o 157 também dão divisão exata. Porém o 10 fica antes do começo, e o 157 seria o 21º termo de uma fila que acaba no 20º." },
  { e: ["Uma vara recebeu 30 recursos em setembro e, a cada mês, 8 a mais que no mês anterior. Em fevereiro do ano seguinte, recebeu"], a: ["62.", "66.", "70.", "78.", "300."], g: 2, r: "Setembro é 9 e fevereiro, depois de dezembro, vira 14: são 5 pulos. #30 + 5*8 = 70#. O 78 é de quem deu 6 pulos, e o 300 é a soma dos seis meses." },
  { e: ["Uma lanchonete encosta mesas quadradas em fila. Uma mesa sozinha recebe 4 cadeiras, duas mesas recebem 6 e três recebem 8, como na figura. Uma fila de 15 mesas receberá"], a: ["60 cadeiras.", "34 cadeiras.", "30 cadeiras.", "32 cadeiras.", "28 cadeiras."], g: 3, r: "4, 6, 8: PA de razão 2. São 14 pulos: #4 + 14*2 = 32#. O 60 é de quem fez #15*4# e esqueceu que mesas encostadas perdem lugares. O 34 é de quem deu 15 pulos.", fig: <MesasCadeiras /> },
];

const pg: Item[] = [
  { e: ["O 9º termo da PG (5, 10, 20, …) é"], a: ["1.280.", "640.", "2.560.", "45.", "90."], g: 0, r: "#q = 2# e são 8 pulos: #5*2^8 = 5*256 = 1280#. O 45 seria o 9º termo de uma PA de razão 5." },
  { e: ["Um boato chegou a 4 pessoas no primeiro dia. A cada dia, chegou ao triplo de pessoas do dia anterior. No 5º dia, chegou a"], a: ["16 pessoas.", "108 pessoas.", "484 pessoas.", "324 pessoas.", "972 pessoas."], g: 3, r: "São 4 pulos: #4*3^4 = 4*81 = 324#. O 484 é a soma dos cinco dias, e a pergunta era só sobre o 5º." },
  { e: ["Em uma PG de termos positivos, o 2º termo é 12 e o 4º é 48. O 6º termo é"], a: ["84.", "96.", "144.", "384.", "192."], g: 4, r: "Do 2º ao 4º são 2 pulos que multiplicam por 4. Do 4º ao 6º são mais 2 pulos, então multiplica por 4 de novo: #48*4 = 192#. Nem precisei achar #q#." },
  { e: ["Um serviço custa R$ 500,00 e aumenta 10% ao mês, sempre sobre o preço do mês anterior. Depois de 3 meses, custará"], a: ["R$ 530,00.", "R$ 665,50.", "R$ 605,00.", "R$ 650,00.", "R$ 732,05."], g: 1, r: "“Depois de 3 meses” são 3 pulos de #*1,1#: 550, 605, 665,50. O 650 é de quem soma R$ 50 três vezes." },
  { e: ["Os números 4, #x# e 25 formam, nessa ordem, uma PG de termos positivos. A razão dessa PG é"], a: ["10.", "6,25.", "2,5.", "14,5.", "10,5."], g: 2, r: "#x^2 = 4*25 = 100#, #x = 10#. A razão é #10 ÷ 4 = 2,5#. O 14,5 seria o termo do meio de uma PA." },
  { e: ["A soma dos 8 primeiros termos da PG (2, 4, 8, …) é"], a: ["254.", "256.", "512.", "510.", "1.022."], g: 3, r: "#2*(2^8 - 1) ÷ (2 - 1) = 2*255 = 510#. O 256 é só o 8º termo." },
  { e: ["Na PG (3, 9, 27, …), o número 2.187 ocupa a posição"], a: ["7ª.", "6ª.", "8ª.", "9ª.", "729ª."], g: 0, r: "#2187 ÷ 3 = 729#, e #729 = 3^6#. São 6 pulos: 7ª posição." },
  { e: ["Uma PA e uma PG, ambas crescentes, começam com 4 e têm o mesmo segundo termo. O terceiro termo da PG é 36. O terceiro termo da PA é"], a: ["12.", "16.", "28.", "36.", "20."], g: 4, r: "Na PG, #x^2 = 4*36 = 144#, então #x = 12#. Na PA: 4, 12, e #r = 8#. O terceiro é 20." },
  { e: ["Na sequência (5; 6; 7; 50; 60; 70; 500; 600; 700; …), o 14º termo é"], a: ["6 000.", "50 000.", "60 000.", "70 000.", "600 000."], g: 2, r: "Três filas, cada uma PG de razão 10. #14 ÷ 3 = 4#, resto 2: 2º número da 5ª linha. São 4 pulos, então o 6 ganha 4 zeros: 60 000." },
  { e: ["O 11º termo da sequência 2, 5, 11, 23, 47, … é"], a: ["1.535.", "3.071.", "3.072.", "3.069.", "6.143."], g: 1, r: "Somando 1 em cada um: 3, 6, 12, 24, 48, uma PG de razão 2. O 11º dela é #3*2^{10} = 3072#, e o da fila é 1 a menos: 3.071. O 3.072 é de quem esqueceu de tirar o 1." },
  { e: ["Um produto de R$ 200,00 subiu 10% em um mês e caiu 10% no mês seguinte. Passou a custar"], a: ["R$ 200,00.", "R$ 198,00.", "R$ 202,00.", "R$ 180,00.", "R$ 220,00."], g: 1, r: "Subiu para #200*1,1 = 220#. A queda é sobre 220: #220*0,9 = 198#. Entraram 20 e saíram 22." },
];

const outras: Item[] = [
  { e: ["O 12º termo da sequência 6, 8, 12, 18, 26, … é"], a: ["36.", "138.", "116.", "132.", "162."], g: 1, r: "As diferenças são 2, 4, 6, 8, uma PA. Até o 12º são 11 diferenças. A 11ª é #2 + 10*2 = 22#, e a soma delas é #(2 + 22)*11 ÷ 2 = 132#. Falta juntar o primeiro termo: #6 + 132 = 138#." },
  { e: ["Na sequência 100, 3, 96, 6, 92, 9, 88, 12, …, a soma do 25º com o 26º termo é"], a: ["83.", "87.", "91.", "94.", "95."], g: 2, r: "25º: #(25 + 1) ÷ 2 = 13º# da primeira fila, #100 - 12*4 = 52#. 26º: #26 ÷ 2 = 13º# da segunda fila, #13*3 = 39#. #52 + 39 = 91#." },
  { e: ["Em uma sequência, cada termo, a partir do segundo, é o triplo do anterior, menos 4. O 4º termo é 56. O 1º termo é"], a: ["2.", "4.", "6.", "8.", "20."], g: 1, r: "Para voltar, somo 4 e divido por 3: #60 ÷ 3 = 20#; #24 ÷ 3 = 8#; #12 ÷ 3 = 4#. Foram três voltas, do 4º ao 1º." },
  { e: ["Na sequência #3/5#; #9/10#; #6/5#; #3/2#; …, o primeiro termo maior que 3 ocupa a posição"], a: ["8ª.", "9ª.", "10ª.", "11ª.", "30ª."], g: 2, r: "Em décimos: 6, 9, 12, 15, e o 3 vira 30. #(30 - 6) ÷ 3 = 8# pulos, exato: o 9º termo é igual a 3. Como ele quer **maior** que 3, é o 10º." },
  { e: ["Na sequência 1, 100, 4, 95, 9, 90, 16, 85, …, o 20º termo menos o 19º termo é igual a"], a: ["−45.", "45.", "−26.", "−66.", "155."], g: 0, r: "19º: #(19 + 1) ÷ 2 = 10º# quadrado, 100. 20º: 10º da outra fila, #100 - 9*5 = 55#. A ordem pedida é 20º menos 19º: #55 - 100 = -45#." },
  { e: ["A palavra ESCREVENTE foi escrita repetidas vezes, sem espaços: ESCREVENTEESCREVENTE… A 2.026ª letra é"], a: ["C.", "R.", "N.", "V.", "T."], g: 3, r: "São 10 letras no bloco. #2026 ÷ 10# deixa resto 6, e a 6ª letra de ESCREVENTE é V." },
  { e: ["As figuras :est: :cirv: :quav: :triv: :losv: se repetem sempre nessa ordem. Entre as 88 primeiras figuras, a quantidade de :quav: é"], a: ["17.", "18.", "19.", "16.", "22."], g: 1, r: "#88 ÷ 5 = 17#, resto 3. São 17 blocos com um quadrado cada, e o resto traz :est: :cirv: :quav:, mais um. Total 18." },
  { e: ["Hexágonos são montados com palitos, lado a lado em fila, e cada hexágono novo aproveita um palito do anterior, como na figura. Com exatamente 96 palitos, a fila terá"], a: ["16 hexágonos.", "18 hexágonos.", "20 hexágonos.", "19 hexágonos.", "21 hexágonos."], g: 3, r: "6, 11, 16: PA de razão 5. #(96 - 6) ÷ 5 = 18# pulos, então 19 hexágonos.", fig: <Hexagonos /> },
  { e: ["Hoje é segunda-feira. Daqui a 200 dias será"], a: ["quarta-feira.", "quinta-feira.", "sábado.", "domingo.", "sexta-feira."], g: 4, r: "“Daqui a” dá os pulos: #200 ÷ 7 = 28#, resto 4. Segunda mais 4 dias é sexta." },
  { e: ["Considerando o alfabeto de 26 letras, a próxima letra da sequência B, D, G, K, P, … é"], a: ["T.", "U.", "V.", "W.", "X."], g: 2, r: "2, 4, 7, 11, 16: os pulos são 2, 3, 4, 5, e o próximo é 6. #16 + 6 = 22#, letra V." },
  { e: ["Uma sequência de figuras repete as seis primeiras, sempre na mesma ordem. Sobrepor a 100ª, a 75ª e a 48ª figuras é o mesmo que sobrepor"], a: ["a 4ª, a 3ª e a 1ª.", "a 4ª, a 3ª e a 6ª.", "a 4ª, a 5ª e a 6ª.", "a 6ª, a 5ª e a 4ª.", "a 2ª, a 3ª e a 6ª."], g: 1, r: "#100 ÷ 6# deixa resto 4, #75 ÷ 6# deixa resto 3 e #48 ÷ 6# deixa resto 0, que é a última do bloco, a 6ª." },
  { e: ["O próximo termo da sequência 3, 3, 6, 18, 72, … é"], a: ["144.", "216.", "288.", "360.", "432."], g: 3, r: "As divisões são 1, 2, 3, 4. A próxima é 5: #72*5 = 360#. O 288 é de quem repetiu o 4." },
  { e: ["Em uma sequência, se o termo é múltiplo de 3, o seguinte é a terça parte dele. Se não é, o seguinte é o termo menos 1. O 1º termo é 110. O 7º termo é"], a: ["12.", "4.", "3.", "1.", "2."], g: 2, r: "110, 109, 108, 36, 12, 4, 3. O 108 é o primeiro múltiplo de 3. Cada termo faz o teste de novo: o 12 passa, o 4 não." },
  { e: ["Na sequência A, B, C, D, E, D, C, B, A, B, C, D, E, D, …, que vai e volta sem parar, a 100ª letra é"], a: ["A.", "B.", "C.", "D.", "E."], g: 3, r: "O A e o E são as pontas e aparecem uma vez por volta: o bloco é A, B, C, D, E, D, C, B, com 8 letras. #100 ÷ 8 = 12#, resto 4: D. Com bloco de 10 o resto seria 0, e a resposta sairia errada." },
  { e: ["Na sequência 1, 2, 2, 3, 3, 3, 4, 4, 4, 4, …, o 80º termo é"], a: ["11.", "12.", "13.", "14.", "16."], g: 2, r: "Até o fim do bloco do 12 são #(1 + 12)*12 ÷ 2 = 78# termos. O 79º já é 13, e o 80º também." },
  { e: ["Os números naturais, a partir do 1, são escritos lado a lado, sem espaço: 123456789101112… O 150º algarismo é"], a: ["7.", "8.", "0.", "9.", "5."], g: 1, r: "Saem as 9 primeiras posições: 141. #141 ÷ 2 = 70#, resto 1: é o 1º algarismo do 71º número de 2 algarismos. Ele é #10 + 70 = 80#, e o 1º algarismo é 8." },
  { e: ["Hoje é terça-feira. Há 150 dias foi"], a: ["sexta-feira.", "sábado.", "domingo.", "quinta-feira.", "segunda-feira."], g: 1, r: "#150 ÷ 7 = 21#, resto 3. “Há” manda voltar: terça menos 3 dias é sábado. A sexta é de quem andou para a frente." },
  { e: ["O 61º termo da sequência 3, 5, 6, 10, 12, 13, 17, 19, 20, … é"], a: ["140.", "143.", "145.", "150.", "420."], g: 1, r: "Os pulos são +2, +1, +4 e voltam na mesma ordem: 7 por bloco. São 60 pulos, #60 ÷ 3 = 20# blocos exatos: #3 + 20*7 = 143#. O 140 é de quem esqueceu o primeiro termo, e o 145, de quem deu um pulo a mais." },
  { e: ["Em um hexágono com os vértices numerados de 1 a 6, o ponto escuro anda 1 vértice por figura e o ponto claro anda 2, os dois no sentido horário. Estas são as três primeiras figuras. Na 15ª figura, o escuro e o claro estarão, respectivamente, nos vértices"], a: ["2 e 3.", "3 e 2.", "3 e 6.", "4 e 4.", "1 e 4."], g: 1, r: "São 14 pulos. Escuro: #14 ÷ 6# deixa resto 2, e do 1 ele vai para o 3. Claro: #14*2 = 28#, e #28 ÷ 6# deixa resto 4; saindo do 4, ele passa por 5, 6, 1 e para no 2. Com 15 pulos os dois cairiam no 4.", fig: <HexagonoPecas /> },
  { e: ["Nos três triângulos, o número do meio foi obtido dos outros três pela mesma regra. No terceiro, o número do meio é"], a: ["10.", "13.", "15.", "24.", "36."], g: 3, r: "O de cima mais o da esquerda, vezes o da direita: #(2 + 5)*3 = 21# e #(4 + 1)*6 = 30#. No terceiro, #(3 + 3)*4 = 24#. O 13 sai de #3*3 + 4#, regra que já falha no primeiro triângulo.", fig: <Triangulos r="Três triângulos. O primeiro tem 2, 5, 3 e 21 no meio. O segundo tem 4, 1, 6 e 30 no meio. O terceiro tem 3, 3, 4 e uma interrogação" d={[[2, 5, 3, 21], [4, 1, 6, 30], [3, 3, 4, "?"]]} /> },
  { e: ["Os números naturais foram escritos em linhas: 1 na 1ª linha; 2 e 3 na 2ª; 4, 5 e 6 na 3ª; e assim por diante, sempre com um número a mais por linha. O maior número da 20ª linha é"], a: ["190.", "200.", "210.", "211.", "400."], g: 2, r: "O último de cada linha é a soma 1 + 2 + 3 + … até ela: #(1 + 20)*20 ÷ 2 = 210#. O 190 fecha a 19ª, e o 211 abre a 21ª." },
  { e: ["Cada figura é um quadrado de peças com uma diagonal escura, como nas três da figura. No quadrado que tem 12 peças de lado, a quantidade de peças brancas é"], a: ["144.", "121.", "120.", "132.", "12."], g: 3, r: "Conto tudo e tiro as escuras: são #12*12 = 144# peças, e a diagonal tem 12. #144 - 12 = 132#. O 144 é o total, e o 12 são só as escuras.", fig: <DiagonalEscura /> },
  { e: ["Na sequência 0, 1, 0, 0, 2, 0, 0, 0, 3, 0, 0, 0, 0, 4, …, o número 12 ocupa a posição"], a: ["77.", "78.", "89.", "90.", "91."], g: 3, r: "Cada número fecha um bloco: 0, 1 tem 2 termos; 0, 0, 2 tem 3. O 12 fecha o 12º bloco, que tem 13. #(2 + 13)*12 ÷ 2 = 90#. O 78 é de quem somou só os zeros." },
  { e: ["Na sequência lei, juiz, fórum, ofício, …, a palavra que mantém o padrão é"], a: ["voto.", "acordo.", "sentença.", "audiência.", "recurso."], g: 4, r: "3, 4, 5 e 6 letras. A próxima tem 7: recurso. “Acordo” tem 6, “sentença” tem 8 e “audiência” tem 9." },
  { e: ["O algarismo das unidades de #7^{2026}# é"], a: ["1.", "3.", "5.", "7.", "9."], g: 4, r: "7, 49, 343 e 2.401 terminam em 7, 9, 3 e 1, e depois volta o 7. #2026 ÷ 4# deixa resto 2: é o 2º do ciclo, 9." },
  { e: ["Na dízima 0,381738173817…, a 50ª casa decimal é"], a: ["1.", "3.", "5.", "7.", "8."], g: 4, r: "O bloco 3817 tem 4 algarismos. #50 ÷ 4 = 12#, resto 2: é o 2º do bloco, 8. O zero antes da vírgula não entra na contagem." },
  { e: ["Um contrato começou em agosto. Contando agosto como o 1º mês, o 30º mês do contrato é"], a: ["dezembro.", "janeiro.", "fevereiro.", "março.", "julho."], g: 1, r: "“30º mês” é posição: são 29 pulos. #29 ÷ 12 = 2#, resto 5. Agosto mais 5 meses é janeiro. Fevereiro é de quem usou 30 pulos." },
];

const Lista = ({ l, ini }: { l: Item[]; ini: number }) => (
  <>
    {l.map((q, i) => (
      <Questao key={i} n={ini + i} rotulo="Treino" enun={q.e} alt={q.a} fig={q.fig} g={q.g} conta={q.r} />
    ))}
  </>
);

export function P8() {
  const todas = [...pa, ...pg, ...outras];
  return (
    <Parte n={8} emblema={emblemas[7]}>
      <Sec id="tr-pa">
        <P>Escolha a alternativa antes de abrir a conta. Antes de calcular, escreva do lado da questão se ela quer termo, posição ou soma. As alternativas erradas não são aleatórias: quase todas saem de um pulo a mais, de um pulo a menos ou de responder outra pergunta.</P>
        <Lista l={pa} ini={1} />
      </Sec>
      <Sec id="tr-pg">
        <Lista l={pg} ini={pa.length + 1} />
      </Sec>
      <Sec id="tr-outras">
        <Lista l={outras} ini={pa.length + pg.length + 1} />
      </Sec>
      <Sec id="tr-gabarito" nova>
        <P>Se a sua resposta não bateu, procure primeiro o número que você marcou dentro da explicação. Muitas vezes ele está lá, com o motivo.</P>
        <ol className="gab">
          {todas.map((q, i) => (
            <li key={i}>
              <b>
                <i>{i + 1}</i>
                {"ABCDE"[q.g]}
              </b>
              {rico(q.r)}
            </li>
          ))}
        </ol>
      </Sec>
    </Parte>
  );
}
