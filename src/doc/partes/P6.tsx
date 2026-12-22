import { emblemas } from "../emblemas";
import { Conta, Ex, P, Parte, Passos, Sec, Tab, mat, rico } from "../texto";

const pares: [string, string][] = [
  ["PA 4, 9, 14, … Qual é o ==12º termo==? // **59.** #4 + 11*5#", "PA 4, 9, 14, … Qual é a ==soma dos 12 primeiros==? // **378.** #(4 + 59)*6#"],
  ["Custa R$ 100 e aumenta ==R$ 20== por mês. Preço depois de 3 meses? // **R$ 160.** #100 + 3*20#", "Custa R$ 100 e aumenta ==20%== por mês. Preço depois de 3 meses? // **R$ 172,80.** #100*1,2^3#"],
  ["PG 2, 6, 18, … por dia. Quanto ==no 5º dia==? // **162.** São 4 pulos: #2*3^4#", "PG 2, 6, 18, … por dia. Quanto ==5 dias depois do primeiro==? // **486.** São 5 pulos: #2*3^5#"],
  ["PA 6, 10, 14, … Primeiro termo ==maior que 50==? // **54, na 13ª.** O 50 é termo e não serve", "PA 6, 10, 14, … Primeiro termo ==maior ou igual a 50==? // **50, na 12ª.** O 50 serve"],
  ["Múltiplos de 5 ==maiores que 20 e menores que 60==? // **7.** De 25 a 55", "Múltiplos de 5 ==de 20 a 60, inclusive==? // **9.** O 20 e o 60 entram"],
  ["Placas a cada 10 m em ==uma rua de 100 m, com placa nas duas pontas==? // **11.** 10 vãos e mais uma", "Placas a cada 10 m em ==uma pista circular de 100 m==? // **10.** A última é vizinha da primeira"],
  ["Começa em 4 e cada termo é ==o triplo do== anterior. // 4, **12**, 36: PG", "Começa em 4 e cada termo é ==3 a mais que o== anterior. // 4, **7**, 10: PA"],
  ["Sai de 3; cada termo é o dobro do anterior, ==mais 1==. // 3, **7**, 15", "Sai de 3; cada termo é o dobro ==da soma do anterior com 1==. // 3, **8**, 18"],
];

const Celula = ({ t }: { t: string }) => {
  const [a, b] = t.split(" // ");
  return (
    <div>
      <p>{rico(a)}</p>
      <p>{rico(b)}</p>
    </div>
  );
};

type Item = [string, string, string?];
const fPA: Item[] = [
  ["Razão", "r = a_2 - a_1"],
  ["Termo geral", "a_n = a_1 + (@p{n - 1})*@r{r}"],
  ["Saindo de outro termo", "a_n = a_k + (@p{n - k})*@r{r}"],
  ["Razão com termos distantes", "r = @f{a_n - a_k}{n - k}"],
  ["Termo do meio, em #a, b, c#", "b = @f{a + c}{2}"],
  ["Soma dos #n# primeiros", "S_n = @f{(a_1 + a_n)*n}{2}"],
];
const fPG: Item[] = [
  ["Razão", "q = a_2 ÷ a_1"],
  ["Termo geral", "a_n = a_1*@r{q}^{@p{n - 1}}"],
  ["Saindo de outro termo", "a_n = a_k*@r{q}^{@p{n - k}}"],
  ["Razão com termos distantes", "q^{n - k} = @f{a_n}{a_k}"],
  ["Termo do meio, em #a, b, c#", "b^2 = a*c"],
  ["Soma dos #n# primeiros", "S_n = @f{a_1*(q^n - 1)}{q - 1}"],
];
const fContagem: Item[] = [
  ["Posição virando pulo", "pulos = chegada - saída", "Do 1º ao 20º: 19 pulos."],
  ["Pulo virando posição", "posição = pulos + 1", "Quando saio do 1º termo."],
  ["Quantos termos, da 99ª à 158ª", "158 - 99 + 1 = 60", "As duas pontas contam."],
  ["Porcentagem", "+20% -> *1,20    -20% -> *0,80", "Multiplico pelo que fica."],
];
const fCiclo: Item[] = [
  ["Ciclo", "posição ÷ tamanho do bloco", "O resto diz o lugar no bloco. Resto 0 é o último."],
  ["Duas filas", "par: n ÷ 2    ímpar: (n + 1) ÷ 2", "É o lugar dentro da própria fila."],
  ["Diferenças em PA ou PG", "a_n = a_1 + soma das n - 1 diferenças"],
  ["Somas prontas", "1 + 2 + … + n = @f{n*(n + 1)}{2}", "Os #n# primeiros ímpares somam #n*n#."],
];

function Bloco({ t, l }: { t: string; l: Item[] }) {
  return (
    <div className="ficha">
      <h4>{t}</h4>
      <dl>
        {l.map(([a, b, c]) => (
          <div key={a}>
            <dt>{rico(a)}</dt>
            <dd>{b.split("    ").map((p, i) => (
              <span key={i} className="mat">{mat(p)}</span>
            ))}</dd>
            {c && <dd className="obs">{rico(c)}</dd>}
          </div>
        ))}
      </dl>
    </div>
  );
}

export function P6() {
  return (
    <Parte n={6} emblema={emblemas[5]}>
      <Sec id="palavras">
        <P>Saber a fórmula não diz qual fórmula usar. Quem diz é o enunciado, em pedaços curtos. Esta é a lista que eu montei resolvendo questão:</P>
        <Tab
          cab={["Pedaço do enunciado", "O que ele me diz", "O que eu faço"]}
          lin={[
            ["a mais que o anterior; aumenta R$ 30", "entra uma quantia fixa", "PA, soma a razão"],
            ["a menos que o anterior; diminui 3 por dia", "sai uma quantia fixa", "PA de razão negativa"],
            ["o dobro, o triplo, a metade do anterior", "multiplica sempre", "PG"],
            ["aumenta 10% em relação ao mês anterior", "multiplica por 1,10", "PG"],
            ["no 8º dia; na 8ª fila", "deu a posição", "pulos = 8 − 1"],
            ["após 8 dias; 8 dias depois; daqui a 8 dias", "deu os pulos", "uso o 8 direto"],
            ["ao todo; no total; nos 8 primeiros; até o 8º", "quer tudo acumulado", "soma"],
            ["mais de 100; maior que 100", "o 100 fica fora", "se cair no 100, ando mais um"],
            ["pelo menos 100; no mínimo 100", "o 100 entra", "se cair no 100, parei"],
            ["no máximo 100; não passa de 100", "o 100 entra, e nada acima dele", "o último que não ultrapassa"],
            ["a partir do terceiro", "os dois primeiros são dados", "a regra começa no 3º"],
            ["formam, nessa ordem, uma PA (ou PG)", "o segundo é o do meio", "termo do meio"],
            ["se repetem, sempre na mesma ordem", "é ciclo", "divido e olho o resto"],
            ["da 99ª à 158ª", "as duas pontas contam", "#158 - 99 + 1#"],
          ]}
        />
        <P>Agora com um enunciado inteiro. Eu escrevo quatro coisas no rascunho, nesta ordem, antes da primeira conta:</P>
        <Ex>
          <P>“Um setor recebeu 120 pedidos em janeiro. A cada mês, recebeu 15 pedidos a mais que no mês anterior. Quantos pedidos recebeu, no total, de janeiro a junho?”</P>
          <Passos
            l={[
              "**O que ele quer.** “No total” pede soma. Anoto “quer soma”.",
              "**De onde sai.** “120 em janeiro” é o #a_1#.",
              "**O que acontece em cada pulo.** “15 a mais que no mês anterior” é uma soma fixa: PA com #r = 15#.",
              "**Quantos termos.** De janeiro a junho são 6 meses, contando os dois: #n = 6#. Pulos, 5.",
            ]}
          />
          <P>Só agora a conta. Para somar eu preciso do último termo:</P>
          <Conta l={["a_6 = 120 + 5*15 = 195", "S_6 = (120 + 195)*3 = 945 // 6 termos, 3 pares"]} />
          <P>Voltando ao enunciado: ele queria o total, e 945 é o total. Se eu parasse no 195, teria respondido “quantos em junho”.</P>
        </Ex>
        <Ex>
          <P>“Um arquivo digital ocupa 3 GB e triplica de tamanho a cada 2 meses. Quantos GB ocupará depois de 10 meses?”</P>
          <Passos
            l={[
              "**O que ele quer.** Um valor em um momento só. Anoto “quer termo”.",
              "**De onde sai.** 3 GB.",
              "**O que acontece em cada pulo.** “Triplica” multiplica por 3: PG. E o pulo não é de 1 mês, é de 2.",
              "**Quantos pulos.** “Depois de 10 meses” é tempo que passou: #10 ÷ 2 = 5# pulos. Não tiro 1, pois ninguém falou em posição.",
            ]}
          />
          <Conta l={["3*3^5 = 3*243 = 729 // GB"]} />
          <P>Duas palavras mudaram a conta em relação ao exemplo anterior: “triplica” no lugar de “a mais”, e “depois de” no lugar de “no total”.</P>
        </Ex>
      </Sec>

      <Sec id="quase-iguais" nova>
        <P>Leia cada linha da esquerda para a direita. Os números são os mesmos, só o pedaço marcado mudou, e a resposta também.</P>
        <div className="pares">
          {pares.map(([a, b], i) => (
            <div key={i}>
              <Celula t={a} />
              <Celula t={b} />
            </div>
          ))}
        </div>
        <P>Para treinar, eu tampo as respostas com a mão, leio só o pedaço marcado e digo em voz alta que conta ele pede. Depois confiro.</P>
      </Sec>

      <Sec id="formulas" nova>
        <P>Uma página para reler na véspera. Azul conta posição ou pulo; vermelho é a razão.</P>
        <div className="fichas">
          <Bloco t="PA: soma sempre o mesmo" l={fPA} />
          <Bloco t="PG: multiplica sempre pelo mesmo" l={fPG} />
          <Bloco t="Contagem" l={fContagem} />
          <Bloco t="Ciclos, filas e diferenças" l={fCiclo} />
        </div>
      </Sec>
    </Parte>
  );
}
