import { emblemas } from "../emblemas";
import { Incidencia, PassoOuDireto, Prova70 } from "../figuras";
import { Fila, Folha, Seta, Traco, Tx, cor } from "../svg";
import { Conta, Ex, Fig, P, Parte, Sec, Tab, Trechos } from "../texto";

function Desmonta() {
  return (
    <Folha h={140} r="A escrita a índice 4 igual a 14, com cada parte identificada">
      <rect x={180} y={20} width={200} height={80} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.6} />
      <text x={214} y={74} fontSize={48} fontStyle="italic" fontWeight={600} fill={cor.tinta}>
        a
      </text>
      <text x={241} y={86} fontSize={30} fontWeight={600} fill={cor.azul}>
        4
      </text>
      <text x={272} y={74} fontSize={42} fontWeight={600} fill={cor.tinta}>
        =
      </text>
      <text x={312} y={74} fontSize={46} fontWeight={600} fill={cor.tinta}>
        14
      </text>
      <Seta x1={150} y1={46} x2={206} y2={58} />
      <Tx x={144} y={44} a="end" f>
        nome da
      </Tx>
      <Tx x={144} y={61} a="end" f>
        sequência
      </Tx>
      <Seta x1={250} y1={120} x2={250} y2={92} c={cor.azul} />
      <Tx x={262} y={126} a="start" c={cor.azul} f>
        índice: é a posição
      </Tx>
      <Seta x1={410} y1={46} x2={366} y2={58} />
      <Tx x={416} y={44} a="start" f>
        termo: o valor que
      </Tx>
      <Tx x={416} y={61} a="start" f>
        está na 4ª caixa
      </Tx>
    </Folha>
  );
}

function Bifurca() {
  return (
    <Folha h={220} r="Depois de 2 e 4, a sequência pode seguir para 6, 8, 10 somando 2 ou para 8, 16, 32 multiplicando por 2">
      <Fila t={[2, 4]} x={20} y={100} g={40} pos={false} />
      <Seta x1={142} y1={112} x2={216} y2={64} c={cor.verm} />
      <Tx x={166} y={74} c={cor.verm} s={15} f>
        *2
      </Tx>
      <Seta x1={142} y1={128} x2={216} y2={176} c={cor.verm} />
      <Tx x={166} y={172} c={cor.verm} s={15} f>
        +2
      </Tx>
      <Fila t={[8, 16, 32]} s={["*2", "*2"]} x={220} y={40} pos={false} alvo={[0]} />
      <Fila t={[6, 8, 10]} s={["+2", "+2"]} x={220} y={160} pos={false} alvo={[0]} />
      <Tx x={470} y={58} a="start" s={15} f>
        PG
      </Tx>
      <Tx x={470} y={76} a="start" s={12.5} b={400} f>
        dobra sempre
      </Tx>
      <Tx x={470} y={178} a="start" s={15} f>
        PA
      </Tx>
      <Tx x={470} y={196} a="start" s={12.5} b={400} f>
        soma 2 sempre
      </Tx>
    </Folha>
  );
}

const testes: [string, string, string][] = [
  ["A diferença entre vizinhos", "dá sempre o mesmo número?", "PA: Parte 2"],
  ["A divisão entre vizinhos", "dá sempre o mesmo número?", "PG: Parte 3"],
  ["As diferenças formam", "uma PA ou uma PG?", "Some as diferenças: 4.1 e 4.2"],
  ["Os números sobem, descem", "e voltam a subir?", "Separe as filas: 4.4"],
  ["Cada termo é a soma", "dos que vêm antes?", "Some os anteriores: 4.5"],
  ["Um pedaço inteiro", "volta na mesma ordem?", "Ciclo e resto: 5.1"],
];

function Mapa() {
  return (
    <Folha h={386} lisa r="Mapa de testes: diferença, divisão, diferenças das diferenças, filas, soma dos anteriores e ciclo">
      {testes.map(([a, b, c], i) => {
        const y = 3 + i * 63;
        return (
          <g key={i}>
            <rect x={2} y={y} width={246} height={42} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.6} />
            <circle cx={26} cy={y + 21} r={12} fill={cor.azul} />
            <Tx x={26} y={y + 26} c={cor.papel} s={14}>
              {i + 1}
            </Tx>
            <Tx x={48} y={y + 17.5} a="start" s={13.5}>
              {a}
            </Tx>
            <Tx x={48} y={y + 33.5} a="start" s={13.5}>
              {b}
            </Tx>
            <Seta x1={250} y1={y + 21} x2={326} y2={y + 21} />
            <Tx x={286} y={y + 14} s={12.5} b={400}>
              sim
            </Tx>
            <rect x={330} y={y + 2} width={228} height={38} fill={cor.marca} />
            <Tx x={344} y={y + 26} a="start" s={14}>
              {c}
            </Tx>
            {i < 5 && (
              <>
                <Seta x1={125} y1={y + 43} x2={125} y2={y + 62} />
                <Tx x={134} y={y + 57} a="start" s={12.5} b={400}>
                  não
                </Tx>
              </>
            )}
          </g>
        );
      })}
      <Traco d="M125 361V380" tr="3 3" />
      <Tx x={134} y={378} a="start" s={12.5} b={400}>
        não: compare com quadrados, leia os números em voz alta (4.7 a 4.9)
      </Tx>
    </Folha>
  );
}

export function P1() {
  return (
    <Parte n={1} emblema={emblemas[0]}>
      <Sec id="edital">
        <P cola>Dentro de Raciocínio Lógico, o edital do Escrevente traz este trecho sobre sequências:</P>
        <p className="edital">
          “Visa também avaliar se o(a) candidato(a) identifica as <mark>regularidades</mark> de uma sequência, <mark>numérica ou figural</mark>, de modo a indicar qual é o <mark>elemento de uma dada posição</mark>.”
        </p>
        <p className="fonte">Edital de Abertura nº 02/2025, Diário Eletrônico da Justiça de 01/08/2025. O mesmo item está nos editais de 2021, 2023, 2024 e 2026.</p>
        <P cola>Eu marquei três pedaços, pois cada um vira uma tarefa no papel.</P>
        <Trechos
          l={[
            ["regularidades", "É a regra que se repete de um elemento para o outro: somar 3, dobrar, girar, trocar de cor. Descobrir essa regra é a primeira tarefa."],
            ["numérica ou figural", "A fila pode ser de números ou de figuras. Letras também aparecem, e eu trato cada letra como um elemento que tem lugar na fila."],
            ["elemento de uma dada posição", "É a pergunta. A banca dá o lugar, por exemplo a 26ª posição, e quer saber quem está nele. Às vezes ela inverte: dá o elemento e pede a posição."],
          ]}
        />
        <h4>Quanto isso pesa na prova</h4>
        <P>{`A prova de 2025 teve 70 questões, e o edital de 2026 repete o formato: 16 de Português, 30 de Direito e 24 de conhecimentos gerais. Dentro dessas 24 estão as 7 de Raciocínio Lógico.`}</P>
        <Fig>
          <Prova70 />
        </Fig>
        <P>{`Esse último bloco não elimina ninguém sozinho, porém conta na nota final e na classificação. E sequência apareceu em todas as provas que eu consegui localizar desde 2017.`}</P>
        <P>{`Aqui cada quadrado é uma questão de Raciocínio Lógico, e os escuros são de sequência:`}</P>
        <Fig>
          <Incidencia />
        </Fig>
        <p className="fonte">O edital vigente é o de nº 02/2026, para as circunscrições da 2ª à 10ª região, com prova marcada para 14/03/2027. Confira datas e retificações na página da VUNESP.</p>
        <h4>O que caiu de verdade</h4>
        <P>{`Perceba que o edital não escreve PA nem PG. Porém, quando eu resolvi as provas, as duas estavam lá, dentro de sequências maiores. Veja o que caiu e o que resolveu cada questão:`}</P>
        <Tab
          cab={["Prova", "Começo da sequência", "O que resolveu"]}
          lin={[
            ["2025", "1, 4, 7, 1, 0, 1, 3, 1, 6, …", "**PA** de razão 3, contada por algarismos"],
            ["2025", "200, 207, 209, 198, 205, …", "três filas, cada uma **PA** de razão −2"],
            ["2024", "4/7; 23/28; 15/14; 37/28; …", "**PA** de razão 1/4"],
            ["2024", "400, 420, 361, 380, 324, …", "quadrados em duas filas"],
            ["2024", "400002, 66667, 66666, …", "regra que muda conforme o número"],
            ["2024", "ABCDE EDCB BCDEA …", "blocos de letras"],
            ["2024", "J K L N J K M N J L M N …", "ciclo de 15 letras"],
            ["2023", "1, 2, 4, 7, 9, … e 100, 97, 95, …", "a diferença entre as duas é **PA** de razão −4"],
            ["2023", "letras com um bloco cinza", "soma dos termos de uma **PA**"],
            ["2023", "20, 5, 4, 40, 10, 8, …", "três filas, cada uma **PA**"],
            ["2023", "quadrados sombreados e com diagonais", "grupos de 3 peças, contados por **PA**"],
            ["2023", "1, 3, 9, 13, 25, 31, …", "quadrados dos ímpares"],
            ["2021", "45, 41, 42, 38, 40, 36, …", "duas filas com diferenças em **PA**"],
            ["2021", "heptágono com setas", "ciclo de 7 figuras"],
            ["2021", "1A2E3I4O5U6A …", "ciclo de 5 vogais"],
            ["2018", "1, 2, 3, 6, 7, 8, 21, …", "blocos com saltos em **PG** de razão 3"],
            ["2018", "símbolo que muda de casa", "ciclo de 8 figuras, sobrepostas"],
            ["2017", "2, 3, 5, 9, 17, 33, …", "diferenças em **PG** de razão 2"],
            ["2017", "4 figuras com 5 símbolos", "ciclo de 20 símbolos"],
            ["2015", "−3, 1, −5, 3, −7, 5, …", "duas filas, cada uma **PA**"],
            ["2014", "10; 11; 12; 13; 100; 110; …", "quatro filas, cada uma **PG** de razão 10"],
          ]}
        />
        <P>{`Das 21, nove dependem de PA e três de PG. É por isso que as duas ocupam a maior parte deste caderno. Eu resolvi as 21, linha por linha, na [[tjsp]].`}</P>
      </Sec>

      <Sec id="termo">
        <P>Sequência é uma fila em que a ordem importa. Cada elemento da fila se chama **termo**, e o lugar que ele ocupa é a **posição**.</P>
        <Ex>
          <P>No balcão de atendimento, a fila está assim:</P>
          <Fig>
            <Folha h={100} r="Fila com Ana na 1ª posição, Bruno na 2ª, Carla na 3ª e Davi na 4ª">
              <Fila t={["Ana", "Bruno", "Carla", "Davi"]} w={100} g={20} y={20} fs={16} alvo={[2]} x={40} />
            </Folha>
          </Fig>
          <P>Carla é o termo. O 3 embaixo dela é a posição. Se Ana e Bruno trocarem de lugar, temos as mesmas quatro pessoas e outra sequência, pois a ordem mudou.</P>
        </Ex>
        <P>Com números é a mesma fila. Só que agora tem um número dentro da caixa e outro embaixo dela, e é aqui que a leitura costuma embolar:</P>
        <Fig>
          <Folha h={100} r="Sequência 5, 8, 11, 14, 17 com as posições de 1 a 5 embaixo">
            <Fila t={[5, 8, 11, 14, 17]} x={140} y={20} alvo={[3]} />
            <Tx x={124} y={45} a="end" f>
              termo
            </Tx>
            <Tx x={124} y={82} a="end" c={cor.azul} f>
              posição
            </Tx>
          </Folha>
        </Fig>
        <P>Se você olhar a caixa marcada, o 14 está dentro e o 4 está embaixo. Na prova, essa caixa aparece escrita assim:</P>
        <Fig>
          <Desmonta />
        </Fig>
        <P>{`E se eu trocar os dois números de lugar? #a_{14} = 4# diz que a 14ª caixa guarda o 4. É outra informação, de outra caixa. Por isso eu leio sempre na mesma ordem: primeiro o número pequeno, que é o lugar, depois o que vem após o igual, que é o valor.`}</P>
        <P>Agora vamos usar isso para ler a pergunta. As duas frases abaixo falam da mesma sequência:</P>
        <Trechos
          l={[
            ["Qual é o 5º termo?", "Deu o lugar, quer o valor. A resposta é 17."],
            ["Que posição ocupa o número 17?", "Deu o valor, quer o lugar. A resposta é 5."],
          ]}
        />
        <P>Antes de qualquer conta, eu anoto do lado da questão “quer termo” ou “quer posição”. No fim, essa anotação serve para conferir se a conta parou no lugar certo.</P>
        <P>Falta uma letra: o #n#. Quando a banca escreve #a_n#, o #n# está guardando lugar para uma posição qualquer. Se #n# for 3, #a_n# vira #a_3#, ou seja, 11.</P>
      </Sec>

      <Sec id="regra">
        <P>A regra que liga os termos também se chama **lei de formação**. Ela chega de três jeitos, e cada um pede um começo diferente no papel.</P>
        <h4>Escondida nos números</h4>
        <P>“Considere a sequência 3, 7, 11, 15, … Mantida essa regularidade, …” Aqui ninguém disse a regra. Quem descobre somos nós, comparando os vizinhos. A próxima seção mostra como.</P>
        <h4>Dita em palavras</h4>
        <P>“O primeiro termo é 3 e cada termo, a partir do segundo, é o anterior mais 4.” A regra veio pronta: somar 4.</P>
        <P>Por que “a partir do segundo”? Pois o primeiro não tem ninguém antes dele. Ele precisa ser dado. O 2º já segue a regra: 3 + 4 = 7. O 1º não segue, ele é o ponto de partida.</P>
        <Ex r="EX.">
          <P>“Os dois primeiros termos são 2 e 5. Cada termo, a partir do **terceiro**, é a soma dos dois anteriores.”</P>
          <Conta solta l={["a_3 = 2 + 5 = 7 // o 3º é o primeiro que segue a regra", "a_4 = 5 + 7 = 12", "a_5 = 7 + 12 = 19"]} />
          <P>Trocou “segundo” por “terceiro”, e agora são dois termos dados. A palavra avisa quantos números a banca tem de entregar antes de a regra começar.</P>
        </Ex>
        <h4>Escrita com n</h4>
        <P>“A sequência é dada por #a_n = 2n + 3#, com #n# natural a partir de 1.” Aqui eu troco o #n# pela posição que me interessa:</P>
        <Conta solta l={["a_{@p{1}} = 2*@p{1} + 3 = 5", "a_{@p{2}} = 2*@p{2} + 3 = 7", "a_{@p{10}} = 2*@p{10} + 3 = 23 // fui direto ao 10º"]} />
        <P>Perceba que eu não passei pelo 9º para chegar ao 10º. Com a regra em palavras, um termo depende do anterior. Com a regra em #n#, cada termo depende só da própria posição.</P>
        <Fig>
          <PassoOuDireto />
        </Fig>
        <P>{`O “n natural a partir de 1” também tem função. Ele diz qual é o primeiro número que entra no lugar do #n#. Caso fosse “a partir de 0”, o primeiro termo seria #2*0 + 3 = 3#, e o 5 passaria a ser o segundo.`}</P>
        <P>(O ponto no meio da linha, em #2*10#, é o sinal de vezes. Vou usar esse ponto no caderno inteiro, para o “vezes” não se confundir com a letra x.)</P>
      </Sec>

      <Sec id="procurar">
        <P>Eu copio a sequência deixando espaço entre os números e escrevo, em cima, quanto somou de cada um para o seguinte.</P>
        <Ex>
          <P>Qual é o próximo termo de 4, 7, 12, 19, 28, …?</P>
          <Fig>
            <Folha h={120} r="4, 7, 12, 19, 28 com as diferenças mais 3, mais 5, mais 7 e mais 9">
              <Fila t={[4, 7, 12, 19, 28, "?"]} s={["+3", "+5", "+7", "+9", "+11"]} alvo={[5]} />
            </Folha>
          </Fig>
          <P>Temos 5 termos dados e só 4 diferenças entre eles, pois cada diferença liga dois vizinhos. As diferenças não são iguais, porém elas têm uma regra própria: 3, 5, 7, 9 sobem de 2 em 2. A seguinte é 11.</P>
          <Conta l={["28 + 11 = 39"]} />
        </Ex>
        <P>A regra que eu achar precisa servir para **todos** os termos dados. Veja 2, 4, 8, 14: do 2 para o 4 dobrou, do 4 para o 8 dobrou, e do 8 para o 14 não. A ideia de dobrar morre no último número. Já as diferenças são 2, 4 e 6, e servem até o fim.</P>
        <P>Quando a subtração não mostra nada, eu passo para o teste seguinte. A ordem é esta, do que resolve mais questões para o que resolve menos:</P>
        <Fig>
          <Mapa />
        </Fig>
      </Sec>

      <Sec id="dois">
        <P>A questão mostra só 2, 4, … Que número vem depois? Ainda não dá para saber.</P>
        <Fig>
          <Bifurca />
        </Fig>
        <P>Somando 2, vem 6. Dobrando, vem 8. As duas regras explicam o 2 e o 4, e é o terceiro termo que separa uma da outra.</P>
        <P>Quando a banca dá só dois números e escreve “progressão aritmética” ou “progressão geométrica”, essa expressão vale por um terceiro termo. É ela que autoriza a conta, então eu a circulo primeiro.</P>
        <Ex r="EX.">
          <P>“O 1º e o 2º termos de uma **progressão geométrica** são 2 e 4. Qual é o 3º?” A palavra “geométrica” manda multiplicar: #4*2 = 8#. Trocando só a palavra por “aritmética”, com os mesmos números: #4 + 2 = 6#.</P>
        </Ex>
      </Sec>
    </Parte>
  );
}
