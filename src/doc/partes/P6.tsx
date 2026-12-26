import { emblemas } from "../emblemas";
import { caminhos } from "../escolher";
import { DoFim, Limites, Quadro } from "../figuras";
import { QuemPassa } from "../figurasPadroes";
import { secao } from "../indice";
import { Conta, Ex, Fig, Marcado, P, Parte, Passos, RespostasDaParte, Sec, Tab, Trechos, mat, rico } from "../texto";

const pares: [string, string][] = [
  ["PA 4, 9, 14, … Qual é o ==12º termo==? // **59.** #4 + 11*5#", "PA 4, 9, 14, … Qual é a ==soma dos 12 primeiros==? // **378.** #(4 + 59)*6#"],
  ["PA 4, 9, 14, … Soma ==até o 10º== termo? // **265.** O 10º entra: #(4 + 49)*5#", "PA 4, 9, 14, … Soma dos termos ==antes do 10º==? // **216.** São 9 termos: #(4 + 44)*9 ÷ 2#"],
  ["Custa R$ 100 e aumenta ==R$ 20== por mês. Preço depois de 3 meses? // **R$ 160.** #100 + 3*20#", "Custa R$ 100 e aumenta ==20%== por mês. Preço depois de 3 meses? // **R$ 172,80.** #100*1,2^3#"],
  ["PG 2, 6, 18, … por dia. Quanto ==no 5º dia==? // **162.** São 4 pulos: #2*3^4#", "PG 2, 6, 18, … por dia. Quanto ==5 dias depois do primeiro==? // **486.** São 5 pulos: #2*3^5#"],
  ["PA 6, 10, 14, … Primeiro termo ==maior que 50==? // **54, na 13ª.** O 50 é termo e não serve", "PA 6, 10, 14, … Primeiro termo ==maior ou igual a 50==? // **50, na 12ª.** O 50 serve"],
  ["PA 2, 9, 16, … ==Primeiro termo maior== que 100? // **107, na 16ª.** O 100 é termo e não serve", "PA 2, 9, 16, … ==Último termo menor== que 100? // **93, na 14ª.** Paro um pulo antes do 100"],
  ["Múltiplos de 5 ==maiores que 20 e menores que 60==? // **7.** De 25 a 55", "Múltiplos de 5 ==de 20 a 60, inclusive==? // **9.** O 20 e o 60 entram"],
  ["Placas a cada 10 m em ==uma rua de 100 m, com placa nas duas pontas==? // **11.** 10 vãos e mais uma", "Placas a cada 10 m em ==uma pista circular de 100 m==? // **10.** A última é vizinha da primeira"],
  ["Começa em 4 e cada termo é ==o triplo do== anterior. // 4, **12**, 36: PG", "Começa em 4 e cada termo é ==3 a mais que o== anterior. // 4, **7**, 10: PA"],
  ["Sai de 3; cada termo é o dobro do anterior, ==mais 1==. // 3, **7**, 15", "Sai de 3; cada termo é o dobro ==da soma do anterior com 1==. // 3, **8**, 18"],
  ["Pulos +2, +5, +2, +5, …, saindo de 1. Qual é o ==7º== termo? // **22.** 6 pulos, 3 blocos: #1 + 3*7#", "Pulos +2, +5, +2, +5, …, saindo de 1. Qual é o ==8º== termo? // **24.** 7 pulos: 3 blocos e mais um +2"],
  ["O lado do quadrado dobra a cada figura. ==O lado== da 4ª é quantas vezes o da 1ª? // **8.** São 3 pulos: #2^3#", "O lado do quadrado dobra a cada figura. ==A área== da 4ª é quantas vezes a da 1ª? // **64.** O lado entra duas vezes: #8*8#"],
  ["Cinco figuras se repetem. ==Que figura== é a 40ª? // **A 5ª, a última.** Divido a posição: resto 0", "Uma peça sai da casa 1 e anda por 5 casas, 1 por figura. ==Onde está== na 41ª? // **Na casa 1.** Divido os 40 pulos: resto 0"],
];

export const Celula = ({ t }: { t: string }) => {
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
  ["Primeiro que passa", "quociente + 1 pulo", "Exata, e a marca serve: só o quociente."],
  ["Porcentagem", "+20% -> *1,20    -20% -> *0,80", "Multiplico pelo que fica."],
  ["Contar só uma cor", "total - outra cor", "Quando a outra é mais fácil de contar."],
  ["Somas prontas", "1 + 2 + … + n = @f{n*(n + 1)}{2}", "Os #n# primeiros ímpares somam #n*n#."],
];
const fCiclo: Item[] = [
  ["Ciclo", "posição ÷ tamanho do bloco", "O resto diz o lugar no bloco. Resto 0 é o último."],
  ["Soma fixa de #k# vizinhos", "ciclo de k", "O que falta no bloco sai por subtração."],
  ["Pulos em bloco", "a_1 + blocos*soma + sobra", "Reparto os #n - 1# pulos em blocos."],
  ["Peça que anda", "casas = (n - 1)*passo", "Divido pelo número de casas. Resto 0 é a casa de saída."],
  ["Duas filas", "par: n ÷ 2    ímpar: (n + 1) ÷ 2", "É o lugar dentro da própria fila."],
  ["Linha, em filas de 3", "quociente + 1", "Com resto 0, é o próprio quociente."],
  ["Diferenças em PA ou PG", "a_n = a_1 + soma das n - 1 diferenças"],
];

export function Bloco({ t, l }: { t: string; l: Item[] }) {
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
    <Parte n={6} emblema={emblemas[5]} semRespostas>
      <Sec id="palavras">
        <P>{`Quase toda questão de PA ou PG se resolve com duas perguntas. O que acontece em cada pulo? E o que ele quer que eu ache? A conta está no cruzamento das respostas:`}</P>
        <Fig>
          <Quadro />
        </Fig>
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
            ["antes do 8º", "o 8º fica fora", "soma até o 7º"],
            ["o primeiro maior que 100; mais de 100", "o 100 fica fora", "se cair no 100, ando mais um"],
            ["o maior termo menor que 100; ainda menos de 100", "o 100 fica fora", "se cair no 100, fico no anterior"],
            ["em fila que desce: menor que 100", "o 100 fica fora, e passar é ficar abaixo", "se cair no 100, ando mais um"],
            ["pelo menos 100; no mínimo 100", "o 100 entra", "se cair no 100, parei"],
            ["no máximo 100; não passa de 100", "o 100 entra, e nada acima dele", "em fila que sobe, o último que não ultrapassa"],
            ["a partir do terceiro", "os dois primeiros são dados", "a regra começa no 3º"],
            ["formam, nessa ordem, uma PA (ou PG)", "o segundo é o do meio", "termo do meio"],
            ["se repetem, sempre na mesma ordem", "é ciclo", "divido e olho o resto"],
            ["da 99ª à 158ª", "as duas pontas contam", "#158 - 99 + 1#"],
          ]}
        />
        <P>{`Várias dessas expressões falam de limite, e o que decide é se o próprio 100 entra. Eu desenho a bolinha: cheia quando ele entra, vazia quando não entra.`}</P>
        <Fig>
          <Limites />
        </Fig>
        <P>Agora com um enunciado inteiro. Eu escrevo quatro coisas no rascunho, nesta ordem, antes da primeira conta:</P>
        <Ex>
          <Marcado>{`Um setor recebeu {120 pedidos em janeiro|#a_1#}. A cada mês, recebeu {15 pedidos a mais|#r = 15#: PA} que no mês anterior. Quantos pedidos recebeu, {no total|quer soma}, {de janeiro a junho|#n = 6#}?`}</Marcado>
          <Passos
            l={[
              "**O que ele quer.** “No total” pede soma. Anoto “quer soma”.",
              "**De onde sai.** “120 em janeiro” é o #a_1#.",
              "**O que acontece em cada pulo.** “15 a mais que no mês anterior” é uma soma fixa: PA com #r = 15#.",
              "**Quantos termos.** De janeiro a junho são 6 meses, contando os dois: #n = 6#. Pulos, 5.",
            ]}
          />
          <P>Só agora a conta. Para somar eu preciso do último termo:</P>
          <Conta l={["a_6 = 120 + 5*15 = 195 // os pedidos de junho", "S_6 = (120 + 195)*3 = 945 // 6 termos, 3 pares"]} />
          <P>Voltando ao enunciado: ele queria o total, e 945 é o total. Se eu parasse no 195, teria respondido “quantos em junho”.</P>
        </Ex>
        <Ex>
          <Marcado>{`Um arquivo digital ocupa {3 GB|de onde saio} e {triplica|#q = 3#: PG} de tamanho {a cada 2 meses|tamanho do pulo}. Quantos GB ocupará {depois de 10 meses|10 ÷ 2 = 5 pulos}?`}</Marcado>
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

      <Sec id="traduzir">
        <P>{`Às vezes a sequência está resolvida e o ponto se perde na leitura. Estas são as palavras das provas do TJSP que eu precisei traduzir antes de fazer conta.`}</P>
        <h4>Posição escrita por extenso</h4>
        <P>{`Em 2024 a banca escreveu “décimo nono” e “vigésimo quarto” no lugar de 19º e 24º. Eu passo para número na hora:`}</P>
        <Tab
          cls="numeros"
          cab={["Dezena", "10º", "20º", "30º", "40º", "50º"]}
          lin={[["Nome", "décimo", "vigésimo", "trigésimo", "quadragésimo", "quinquagésimo"]]}
        />
        <Tab
          cls="numeros"
          cab={["Dezena", "60º", "70º", "80º", "90º", "100º"]}
          lin={[["Nome", "sexagésimo", "septuagésimo", "octogésimo", "nonagésimo", "centésimo"]]}
        />
        <P>{`Junto a dezena com a unidade: nonagésimo nono é #90 + 9#, o 99º. “Décimo segundo” é o 12º, uma posição só, e não o 10º e o 2º.`}</P>
        <h4>Contando a partir do fim</h4>
        <Fig>
          <DoFim />
        </Fig>
        <P>{`“Antepenúltimo” é o que vem antes do penúltimo. Em uma sequência de 21 termos, ele é o 19º, pois tiro 2 do último, e não 3.`}</P>
        <h4>Palavras com mais de uma leitura</h4>
        <Trechos
          l={[
            ["razão", "Dentro de PA e PG é o tamanho do pulo. Em “a razão entre #x# e #y#”, fora de progressão, é a divisão #x ÷ y#."],
            ["diferença entre", "Sem outra indicação, é o maior menos o menor. Se vier “o 19º **menos** o 24º”, vale a ordem escrita, e o resultado pode ser negativo."],
            ["em valor absoluto", "Sem o sinal. A diferença −1 conta como 1. Se a pergunta for pela **menor** diferença, −1 vence 3, pois 1 é menor que 3."],
            ["o menor termo maior que 1 000", "Leio de trás para a frente. Primeiro separo os maiores que 1 000, depois pego o menor deles: é o primeiro que passa."],
            ["o maior termo menor que 1 000", "O último antes de passar. Os dois são vizinhos na fila, se a sequência for crescente."],
            ["respectivamente, nessa ordem", "A primeira resposta é da primeira pergunta. A alternativa com os mesmos números trocados está errada."],
            ["três vezes mais, três vezes maior", "No uso comum, vale como o triplo. Ao pé da letra, daria para entender o valor e **mais** três dele, ou seja, o quádruplo. Eu testo nos termos dados. Se não houver termo para testar, fico com o triplo."],
            ["entre 100 e 300", "Sem a palavra “inclusive”, conto só o que está do lado de dentro. Isso só faz diferença quando o próprio 100 ou o 300 serviriam."],
            ["a partir do 6º", "O 6º já entra. “Depois do 6º” começa no 7º."],
            ["excede em 5, supera em 5", "É “5 a mais que”: soma. Não é “5 vezes mais”."],
            ["mantida a regularidade", "É a banca dizendo que a regra achada nos termos dados continua valendo até o fim."],
          ]}
        />
        <h4>Palavras das questões de figura</h4>
        <Trechos
          l={[
            ["sequência figural", "Feita de figuras. A pergunta continua sendo quem está em certa posição."],
            ["ilimitada, infinita", "Não acaba. Qualquer posição existe."],
            ["corresponde, respectivamente", "É igual, na mesma ordem: a 9ª é igual à 1ª, a 10ª é igual à 2ª. Isso já entrega o tamanho do bloco, #9 - 1 = 8#."],
            ["sobrepostos, um exatamente sobre o outro", "Junto as marcas de todas em um desenho só."],
            ["vértice", "É o canto da figura. Um pentágono tem 5, um heptágono tem 7."],
            ["quadrilátero com as diagonais traçadas", "Um quadradinho com um X de canto a canto."],
            ["sombreado", "Pintado de cinza. Eu conto separado dos brancos."],
          ]}
        />
      </Sec>

      <Sec id="escolher">
        <P>{`Até aqui, o título da seção já dizia o assunto. Na prova ele não existe. Leia cada linha e diga em voz alta só o caminho: o que ele quer, o que acontece em cada pulo e que pedaço da frase contou isso a você. Não precisa fazer a conta.`}</P>
        <ol className="caminhos">
          {caminhos.map(([e, c], i) => (
            <li key={i}>
              <p>{rico(e)}</p>
              <details className="so-tela">
                <summary>Ver o caminho</summary>
                <p>{rico(c)}</p>
              </details>
            </li>
          ))}
        </ol>
        <P>{`Se você errou o caminho de alguma, o problema não está na conta. Volte ao quadro da [[palavras]] e procure qual das quatro respostas faltou no rascunho.`}</P>
      </Sec>

      <Sec id="conferir">
        <P>Refazer a conta inteira gasta tempo, e a tendência é repetir o mesmo engano. Estas conferências vão por outro caminho, e cada uma pega um tipo de erro.</P>
        <Trechos
          l={[
            ["serve para o 2º termo?", "Antes de usar a conta na posição 20, eu testo na 2. Se #3 + (n - 1)*4# dá 7 quando #n = 2#, os pulos estão certos. Pega o “menos 1” esquecido."],
            ["combina com a razão?", "Em 3, 7, 11, … eu saio de ímpar e somo par, então todos os termos são ímpares. Em 5, 10, 15, … todos terminam em 0 ou 5. Alternativa que foge disso sai sem conta."],
            ["o tamanho faz sentido?", "O 20º termo de uma PA de razão 4 fica perto de #20*4 = 80#. Se deu 820, provavelmente eu somei todos em vez de achar um."],
            ["foi isso que ele pediu?", "Volto à anotação do lado da questão: termo, posição ou soma. Pega a conta certa que respondeu outra pergunta."],
            ["o vizinho está nas alternativas?", "Marquei a 15ª e também existem a 14ª e a 16ª? A banca contou com o erro de um pulo. Releio só esse passo."],
          ]}
        />
        <Ex r="Na prova de 2025">
          <P>{`Em 200, 207, 209, 198, 205, 207, …, o zero estava em uma destas posições: 312, 292, 295, 301 ou 323. São três filas, e só a primeira tem números pares. Ela ocupa as posições 1, 4, 7, 10, …, e todas deixam **resto 1** na divisão por 3.`}</P>
          <Fig>
            <QuemPassa />
          </Fig>
          <P>{`Duas alternativas foram embora sem eu achar o termo. Isso não substitui a conta, porém confere: se a minha resposta fosse 312, eu saberia na hora que errei a linha. A resolução completa é a [[q:25-zero]].`}</P>
        </Ex>
      </Sec>

      <RespostasDaParte n={6}>
        <h4>Respostas da {secao("escolher").num}</h4>
        <ol>
          {caminhos.map(([, c], i) => (
            <li key={i}>
              <b>{i + 1}</b>
              {rico(c)}
            </li>
          ))}
        </ol>
      </RespostasDaParte>

      <Sec id="quase-iguais">
        <P>Leia cada linha da esquerda para a direita. Os números são os mesmos, só o pedaço marcado mudou, e a resposta também. Para treinar, eu tampo as respostas com a mão, leio só o pedaço marcado e digo em voz alta que conta ele pede.</P>
        <div className="pares">
          {pares.map(([a, b], i) => (
            <div key={i}>
              <Celula t={a} />
              <Celula t={b} />
            </div>
          ))}
        </div>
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
