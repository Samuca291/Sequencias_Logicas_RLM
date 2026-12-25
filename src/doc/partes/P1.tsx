import { emblemas } from "../emblemas";
import { Incidencia, PassoOuDireto, Prova70 } from "../figuras";
import { Corte, DozeGrupos, Ferramentas, QuocienteResto, Silhuetas } from "../figurasNovas";
import { TiraPedacos } from "../figurasPadroes";
import { Legenda } from "../figurasRevisao";
import { secao } from "../indice";
import { MexaResto } from "../mexer";
import { Et, Fila, Folha, Pilula, Seta, Traco, Tx, cor } from "../svg";
import { Conta, Dupla, Ex, Fig, P, Parte, Passos, Sec, Tab, Trechos } from "../texto";
import { DoisNiveis } from "./P4";

/** A fila do balcão antes e depois de Ana e Bruno trocarem de lugar. */
function FilaBalcao() {
  const linha = (y: number, t: string[], alvo: number[]) => <Fila t={t} w={92} g={20} y={y} h={36} fs={16} alvo={alvo} x={100} />;
  return (
    <Folha h={204} t="Mesmas pessoas, outra ordem, outra sequência" n={["O balcão fica à esquerda, e eu conto a partir dele. **Carla** é o termo. O @p{3} embaixo dela é a posição.", "Ana e Bruno trocaram de lugar. Ninguém entrou e ninguém saiu, porém o 1º termo agora é Bruno: é outra sequência."]} r="Fila com Ana na 1ª posição, Bruno na 2ª, Carla na 3ª e Davi na 4ª. Embaixo, a mesma fila com Bruno na 1ª e Ana na 2ª">
      <rect x={6} y={14} width={62} height={178} rx={6} fill={cor.sombra} />
      <rect x={4} y={12} width={62} height={178} rx={6} fill={cor.claro} stroke={cor.tinta} strokeWidth={1.6} />
      <Tx x={35} y={105} s={13.5}>
        balcão
      </Tx>
      {linha(16, ["Ana", "Bruno", "Carla", "Davi"], [2])}
      <Et n={2}>
        {linha(124, ["Bruno", "Ana", "Carla", "Davi"], [])}
        <Seta x1={148} y1={88} x2={252} y2={119} c={cor.verm} />
        <Seta x1={256} y1={88} x2={152} y2={119} c={cor.verm} />
        <Tx x={292} y={108} a="start" s={13} c={cor.verm} f>
          trocaram de lugar
        </Tx>
      </Et>
    </Folha>
  );
}

/** O número de dentro e o de baixo, com a caixa pedida marcada. */
function DentroEmbaixo() {
  return (
    <Folha h={142} t="Dois números em cada caixa, com funções diferentes" n={["**Dentro** está o termo, o valor. É com ele que eu faço conta.", "@p{Embaixo} está a posição, o lugar. Ela não aparece escrita na prova: sou eu que numero.", "Na caixa marcada, o 14 está dentro e o 4 embaixo. “O 4º termo é 14”, e não “o 14º termo é 4”."]} r="Sequência 5, 8, 11, 14, 17 com as posições de 1 a 5 embaixo. O 4º termo é 14">
      <Fila t={[5, 8, 11, 14, 17]} x={150} y={22} w={42} g={38} alvo={[3]} ep={2} />
      <Tx x={132} y={47} a="end" f>
        termo
      </Tx>
      <Et n={2}>
        <Tx x={132} y={85} a="end" c={cor.azul} f>
          posição
        </Tx>
      </Et>
      <Et n={3}>
        <rect x={383} y={14} width={56} height={86} rx={9} fill="none" stroke={cor.tinta} strokeWidth={1.8} strokeDasharray="5 4" />
        <Tx x={411} y={122} s={13} f>
          o 4º termo é 14
        </Tx>
      </Et>
    </Folha>
  );
}

function Desmonta() {
  return (
    <Folha h={212} t="Como se lê a escrita da prova" n={["O “a” é só o nome da fila. Poderia ser b ou x, e a leitura não mudaria.", "O número pequeno é o @p{lugar}. Leio primeiro ele: “na 4ª caixa…”.", "O que vem depois do igual é o **valor**: “…está o 14”. Trocar os dois fala de outra caixa, a 14ª, que guardaria o 4."]} r="A escrita a índice 4 igual a 14, com cada parte identificada. Ao lado, a escrita trocada, a índice 14 igual a 4, que fala de outra caixa">
      <rect x={162.6} y={22.8} width={210} height={88} rx={8} fill={cor.sombra} />
      <rect x={160} y={20} width={210} height={88} rx={8} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.8} />
      <text x={194} y={80} fontSize={54} fontStyle="italic" fontWeight={600} fill={cor.tinta}>
        a
      </text>
      <text x={224} y={92} fontSize={33} fontWeight={600} fill={cor.azul}>
        4
      </text>
      <text x={256} y={78} fontSize={44} fontWeight={600} fill={cor.tinta}>
        =
      </text>
      <rect x={294} y={36} width={64} height={56} rx={6} fill={cor.marca} />
      <text x={300} y={80} fontSize={48} fontWeight={600} fill={cor.tinta}>
        14
      </text>
      <Seta x1={126} y1={54} x2={186} y2={62} />
      <Tx x={120} y={48} a="end" f>
        nome da
      </Tx>
      <Tx x={120} y={66} a="end" f>
        sequência
      </Tx>
      <Et n={2}>
        <Seta x1={234} y1={128} x2={234} y2={100} c={cor.azul} />
        <Tx x={246} y={134} a="start" c={cor.azul} f>
          índice: é a posição
        </Tx>
      </Et>
      <Et n={3}>
        <Seta x1={404} y1={54} x2={364} y2={60} />
        <Tx x={410} y={48} a="start" f>
          termo: o valor que
        </Tx>
        <Tx x={410} y={66} a="start" f>
          está na 4ª caixa
        </Tx>
        <Traco d="M0 154H560" c={cor.borda} e={1} />
        <Tx x={150} y={186} s={20} f m>
          {"a_4 = 14"}
        </Tx>
        <Tx x={215} y={186} a="start" s={13} b={400} f>
          4ª caixa, valor 14
        </Tx>
        <Tx x={390} y={186} s={20} c={cor.verm} f m>
          {"a_{14} = 4"}
        </Tx>
        <Tx x={437} y={186} a="start" s={13} b={400} f>
          14ª caixa, valor 4
        </Tx>
      </Et>
    </Folha>
  );
}

function Bifurca() {
  return (
    <Folha h={236} t="Dois termos aceitam duas regras. O terceiro escolhe" n={["Do 2 ao 4 cabem duas leituras: somou 2 ou multiplicou por 2. Com 2 e 4 na mão, eu ainda não sei qual.", "Se vier **8**, a divisão se repete: 4 ÷ 2 = 2 e 8 ÷ 4 = 2. É PG.", "Se vier **6**, a subtração se repete: 4 − 2 = 2 e 6 − 4 = 2. É PA. Por isso eu confiro sempre três termos."]} r="Depois de 2 e 4, a sequência pode seguir para 6, 8, 10 somando 2 ou para 8, 16, 32 multiplicando por 2">
      <Fila t={[2, 4]} s={["?"]} x={14} y={102} g={44} pos={false} />
      <Et n={2}>
        <Seta x1={144} y1={112} x2={208} y2={66} c={cor.verm} />
        <Pilula x={166} y={76} t="*2" s={14} />
        <Fila t={[8, 16, 32]} s={["*2", "*2"]} x={214} y={42} pos={false} alvo={[0]} />
        <Tx x={428} y={57} a="start" s={16} f>
          PG
        </Tx>
        <Tx x={428} y={77} a="start" s={13} b={400} f>
          8 ÷ 4 = 2, dobrou
        </Tx>
      </Et>
      <Et n={3}>
        <Seta x1={144} y1={132} x2={208} y2={178} c={cor.verm} />
        <Pilula x={166} y={170} t="+2" s={14} />
        <Fila t={[6, 8, 10]} s={["+2", "+2"]} x={214} y={166} pos={false} alvo={[0]} />
        <Tx x={428} y={181} a="start" s={16} f>
          PA
        </Tx>
        <Tx x={428} y={201} a="start" s={13} b={400} f>
          6 - 4 = 2, somou 2
        </Tx>
      </Et>
      <Tx x={234} y={128} s={12.5} b={400} c={cor.cinza} f>
        o 3º termo decide
      </Tx>
    </Folha>
  );
}

const num = (id: string) => secao(id).num;
/** As duas linhas da pergunta, para onde ir e um começo de fila que responde “sim”. */
const testes: [string, string, string, string][] = [
  ["A diferença entre vizinhos", "dá sempre o mesmo número?", "PA: Parte 2", "3, 7, 11, 15"],
  ["A divisão entre vizinhos", "dá sempre o mesmo número?", "PG: Parte 3", "3, 6, 12, 24"],
  ["As diferenças formam", "uma PA ou uma PG?", `Some as diferenças: ${num("dif-pa")} e ${num("dif-pg")}`, "3, 5, 8, 12"],
  ["As diferenças voltam", "na mesma ordem, em bloco?", `Some o bloco de pulos: ${num("pulos-bloco")}`, "4, 7, 8, 13, 16, 17"],
  ["As divisões mudam", "seguindo uma regra?", `Escreva as divisões: ${num("fatores")}`, "2, 4, 12, 48"],
  ["Os números sobem, descem", "e voltam a subir?", `Separe as filas: ${num("filas")}`, "2, 50, 5, 45, 8"],
  ["Cada termo é a soma", "dos que vêm antes?", `Some os anteriores: ${num("anteriores")}`, "1, 1, 2, 3, 5, 8"],
  ["Um pedaço inteiro", "volta na mesma ordem?", `Ciclo e resto: ${num("ciclo")}`, "A, B, C, A, B, C"],
  ["Desce de 1 em 1", "e de repente despenca?", `Regra com teste: ${num("teste")}`, "56, 55, 54, 18, 6"],
];

function Mapa() {
  const P0 = 66;
  return (
    <Folha h={testes.length * P0 + 14} lisa t="Uma pergunta por vez, da mais rápida para a mais demorada" n={["Eu desço enquanto a resposta for **não** e saio para a direita no primeiro **sim**. Dentro do amarelo há uma fila que sairia naquela linha.", "“Sim” só vale se a regra servir para **todos** os termos dados. Se falhar no último, a resposta é não, e eu continuo descendo."]} r="Mapa de testes, na ordem: diferença, divisão, diferenças das diferenças, diferenças que voltam em bloco, divisões que mudam, filas, soma dos anteriores, ciclo e regra com teste">
      {testes.map(([a, b, c, ex], i) => {
        const y = 10 + i * P0;
        return (
          <g key={i}>
            <rect x={6.6} y={y + 2.8} width={248} height={44} rx={6} fill={cor.sombra} />
            <rect x={4} y={y} width={248} height={44} rx={6} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.7} />
            <circle cx={27} cy={y + 22} r={12.5} fill={cor.tinta} />
            <Tx x={27} y={y + 27} c={cor.papel} s={14}>
              {i + 1}
            </Tx>
            <Tx x={49} y={y + 18.5} a="start" s={13.5}>
              {a}
            </Tx>
            <Tx x={49} y={y + 35.5} a="start" s={13.5}>
              {b}
            </Tx>
            <Seta x1={258} y1={y + 22} x2={322} y2={y + 22} c={cor.verde} />
            <Pilula x={286} y={y + 22} t="sim" s={12.5} c={cor.verde} />
            <rect x={326} y={y} width={230} height={44} rx={6} fill={cor.marca} />
            <Tx x={338} y={y + 19} a="start" s={14}>
              {c}
            </Tx>
            <Tx x={338} y={y + 36} a="start" s={12.5} b={400}>
              {ex}
            </Tx>
            {i < testes.length - 1 && (
              <>
                <Seta x1={128} y1={y + 48} x2={128} y2={y + P0 - 1} />
                <Tx x={138} y={y + 60} a="start" s={12.5} b={400}>
                  não
                </Tx>
              </>
            )}
          </g>
        );
      })}
      <Traco d={`M128 ${testes.length * P0 - 10}v18`} tr="3 3" />
      <Tx x={138} y={testes.length * P0 + 5} a="start" s={12.5} b={400}>
        {`não: compare com quadrados, olhe os algarismos (${num("quadrados")} a ${num("algarismos")})`}
      </Tx>
    </Folha>
  );
}

export function P1() {
  return (
    <Parte n={1} emblema={emblemas[0]}>
      <Sec id="como-usar">
        <P>{`Este caderno foi feito para você chegar à prova resolvendo sozinho. Em cada seção eu resolvo um caso, digo de onde veio cada conta e mostro o que muda quando a pergunta muda.`}</P>
        <h4>Quatro perguntas no fim de cada seção</h4>
        <P>{`Toda explicação termina com um quadro chamado “Antes de seguir”. Tampe o quadro, tente responder em voz alta e só depois leia:`}</P>
        <Passos
          l={[
            "**Para que serve?** O que eu consigo resolver agora e não conseguia antes.",
            "**O que me traz até aqui?** Que pedaço do enunciado me faria escolher esse caminho sem ninguém dizer o nome dele.",
            "**Por que funciona?** De onde vem a conta e o que significa cada resultado no meio dela.",
            "**Se mudar, e como eu confiro?** O que eu faço se trocarem os números ou a pergunta, e que teste rápido pega o meu erro.",
          ]}
        />
        <P>{`Se travar em uma delas, volte ao desenho da seção antes de voltar à fórmula. Depois faça o “Sua vez”, que vem logo embaixo. As respostas dele estão no fim de cada parte.`}</P>
        <h4>O que as cores dizem</h4>
        <Fig>
          <Legenda />
        </Fig>
        <div className="so-tela">
          <P>{`Embaixo de cada figura que se resolve em mais de um passo há o botão “Montar passo a passo”. Ele abre os passos numerados, um por vez, na ordem em que eu faria no papel. Cada passo traz o que eu faço, a conta desmontada peça por peça, o motivo e, quando cabe, como conferir e onde costuma dar errado. O desenho acompanha: só aparece nele o que já foi feito até ali. Antes de avançar, tente dizer o que vem.`}</P>
        </div>
        <div className="so-papel">
          <P>{`As letras pretas embaixo de cada figura, a, b, c, seguem a ordem em que eu faria no papel. Na tela, o botão “Montar passo a passo” mostra uma etapa por vez: antes de avançar, tente dizer o que vem. No PDF, cubra as notas com a mão e faça o mesmo.`}</P>
        </div>
        <P>{`Vermelho é o que acontece de um termo para o outro: somar 4, dobrar, tirar 3. Azul é lugar: posição, ou quantidade de pulos dentro de uma conta. Se você misturar os dois na hora de montar, a cor avisa.`}</P>
        <h4>Por onde passar</h4>
        <Tab
          cab={["Se você", "Faça assim"]}
          lin={[
            ["está começando", "As partes 1 a 6 na ordem, com cada “Sua vez”. Depois as questões da Parte 7."],
            ["tem pouco tempo", "A ordem que está no fim da [[caiu]]."],
            ["já estudou e quer testar", "A [[escolher]] e a [[tr-misto]]. Nelas nenhuma questão diz o assunto. O que você errar mostra a seção para rever."],
            ["está na véspera", "A [[quase-iguais]] e a [[formulas]]."],
          ]}
        />
      </Sec>

      <Sec id="edital">
        <P cola>Dentro de Raciocínio Lógico, o edital do Escrevente traz este trecho sobre sequências:</P>
        <p className="edital">
          “Identificação das <mark>regularidades</mark> de uma sequência, <mark>numérica ou figural</mark>, de modo a indicar qual é o <mark>elemento de uma dada posição</mark>.”
        </p>
        <p className="fonte">Edital de Abertura nº 02/2026, Anexo VIII, Diário Eletrônico da Justiça de 19/10/2026. Os editais de 2021, 2023, 2024 e 2025 pedem o mesmo com outra redação: “Visa também avaliar se o(a) candidato(a) identifica as regularidades de uma sequência…”.</p>
        <P cola>Eu marquei três pedaços, pois cada um vira uma tarefa no papel.</P>
        <Trechos
          l={[
            ["regularidades", "É a regra que se repete de um elemento para o outro: somar 3, dobrar, girar, trocar de cor. Descobrir essa regra é a primeira tarefa."],
            ["numérica ou figural", "A fila pode ser de números ou de figuras. Letras também aparecem, e eu trato cada letra como um elemento que tem lugar na fila."],
            ["elemento de uma dada posição", "É a pergunta. A banca dá o lugar, por exemplo a 26ª posição, e quer saber quem está nele. Às vezes ela inverte: dá o elemento e pede a posição."],
          ]}
        />
        <P>{`O item termina com a lista de áreas: “estruturas lógicas, lógicas de argumentação, diagramas lógicos, sequências”. Este caderno cuida só da última. Perceba que o edital não separa número, figura, letra, PA ou ciclo. Tudo entra pela palavra “sequência”, e por isso está tudo aqui.`}</P>
        <h4>Quanto isso pesa na prova</h4>
        <P>{`A prova de 2025 teve 70 questões, e o edital de 2026 repete o formato: 16 de Português, 30 de Direito e 24 de conhecimentos gerais. Dentro dessas 24 estão as 7 de Raciocínio Lógico.`}</P>
        <Fig>
          <Prova70 />
        </Fig>
        <P>{`Na prova objetiva existem dois cortes, e o segundo costuma passar despercebido. O primeiro é por bloco: metade de Português, 8 acertos, e metade de Direito, 15. O segundo é a nota final, que precisa ser 5 ou mais no conjunto das 70. Nota 5 é a metade da prova, ou seja, 35 acertos.`}</P>
        <Fig>
          <Corte />
        </Fig>
        <P>{`Quem faz só o mínimo dos dois primeiros blocos soma #8 + 15 = 23#. Faltam 12 para chegar aos 35, e esses 12 podem vir de qualquer matéria. Então as 7 de Raciocínio Lógico não eliminam ninguém sozinhas, porém ajudam a passar do segundo corte e contam na classificação.`}</P>
        <p className="fonte">Regras do Edital nº 02/2026, publicado em 19/10/2026, para as circunscrições da 2ª à 10ª região, com prova marcada para 14/03/2027. A redação é no mesmo dia e tem corte próprio: 24 dos 40 pontos, ou 19,2 nas vagas reservadas. Confira datas e retificações na página da VUNESP.</p>
      </Sec>

      <Sec id="caiu">
        <P>{`Nas provas de Escrevente que eu consegui abrir, Raciocínio Lógico aparece como matéria a partir de 2014, e desde então sequência nunca ficou de fora. Contei 27 questões: 24 nessa matéria e mais 3 que vieram dentro de Matemática. Aqui cada quadrado é uma questão de Raciocínio Lógico, e os escuros são de sequência:`}</P>
        <Fig>
          <Incidencia />
        </Fig>
        <p className="fonte">O desenho tem as 24. As de Matemática são a 37 de 2012, a 38 de 2014 e a 70 de 2015. Em 2024 a prova da capital foi anulada e aplicada de novo em 24/11/2024. Nos sites de questões ela aparece com o nome “reaplicação”.</p>
        <P>{`Perceba que o edital não escreve PA nem PG. Porém, quando eu resolvi as provas, as duas estavam lá, dentro de sequências maiores. Veja o que caiu e o que resolveu cada questão:`}</P>
        <Tab
          cab={["Prova", "Começo da sequência", "O que resolveu", "Resolvida na"]}
          lin={[
["2025", "1, 4, 7, 1, 0, 1, 3, 1, 6, …", "**PA** de razão 3, contada por algarismos", "[[q:25-algarismos]]"],
            ["2025", "200, 207, 209, 198, 205, …", "três filas, cada uma **PA** de razão −2", "[[q:25-zero]]"],
            ["2024", "4/7; 23/28; 15/14; 37/28; …", "**PA** de razão 1/4", "[[q:24-fracoes]]"],
            ["2024", "400, 420, 361, 380, 324, …", "quadrados em duas filas", "[[q:24-quadrados]]"],
            ["2024", "400002, 66667, 66666, …", "regra que muda conforme o número", "[[q:24-teste]]"],
            ["2024", "ABCDE EDCB BCDEA …", "blocos de letras", "[[q:24-abcde]]"],
            ["2024", "J K L N J K M N J L M N …", "ciclo de 15 letras", "[[q:24-jkln]]"],
            ["2023", "1, 2, 4, 7, 9, … e 100, 97, 95, …", "a diferença entre as duas é **PA** de razão −4", "[[q:23-pareadas]]"],
            ["2023", "letras com um bloco cinza", "soma dos termos de uma **PA**", "[[q:23-bloco-cinza]]"],
            ["2023", "20, 5, 4, 40, 10, 8, …", "três filas, cada uma **PA**", "[[q:23-klmn]]"],
            ["2023", "quadrados sombreados e com diagonais", "grupos de 3 peças, contados por **PA**", "[[q:23-cadeias]]"],
            ["2023", "1, 3, 9, 13, 25, 31, …", "quadrados dos ímpares", "[[q:23-impares]]"],
            ["2021", "45, 41, 42, 38, 40, 36, …", "duas filas com diferenças em **PA**", "[[q:21-duas-filas]]"],
            ["2021", "heptágono com setas", "ciclo de 7 figuras", "[[q:21-heptagono]]"],
            ["2021", "1A2E3I4O5U6A …", "ciclo de 5 vogais", "[[q:21-vogais]]"],
            ["2018", "1, 2, 3, 6, 7, 8, 21, …", "blocos com saltos em **PG** de razão 3", "[[q:18-saltos]]"],
            ["2018", "símbolo que muda de casa", "ciclo de 8 figuras, sobrepostas", "[[q:18-paus]]"],
            ["2017", "2, 3, 5, 9, 17, 33, …", "diferenças em **PG** de razão 2", "[[q:17-dobram]]"],
            ["2017", "4 figuras com 5 símbolos", "ciclo de 20 símbolos", "[[q:17-simbolos]]"],
            ["2015", "−3, 1, −5, 3, −7, 5, …", "duas filas, cada uma **PA**", "[[q:15-sinais]]"],
            ["2015", "pentágono com um triângulo pintado", "ciclo de 5 figuras, sobrepostas", "[[q:15-transparencias]]"],
            ["2015", "6, __, __, __, __, __, __, __, 5, __", "três vizinhos somam 15: ciclo de 3", "[[q:15-soma-fixa]]"],
            ["2014", "malha com quadradinhos pretos", "**PA** de razão 5", "[[q:14-malha]]"],
            ["2014", "10; 11; 20; 21; 22; 30; …", "blocos de 2, 3, 4 números: soma de **PA**", "[[q:14-dezenas]]"],
            ["2014", "cruz com dois pontos que andam", "ciclo de 12 cantos", "[[q:14-cruz]]"],
            ["2014", "10; 11; 12; 13; 100; 110; …", "quatro filas, cada uma **PG** de razão 10", "[[q:14-por-dez]]"],
            ["2012", "quadrados, cada lado a metade do anterior", "**PG** no lado, e a pergunta é da área", "[[q:12-lado-area]]"],
          ]}
        />
        <P>{`Das 27, onze dependem de PA e quatro de PG. É por isso que as duas ocupam boa parte deste caderno.`}</P>
        <h4>O primeiro passo de cada uma</h4>
        <P>{`Agora a mesma lista por outro lado. Antes de usar PA ou PG, o que foi preciso fazer **primeiro**?`}</P>
        <Fig>
          <Ferramentas />
        </Fig>
        <P>{`Oito pediam separar a sequência em filas, e outras nove pediam achar um ciclo e usar o resto da divisão. São 17 das 27. A PA costuma aparecer depois, já dentro de cada fila. Ou seja, saber a fórmula não basta se eu não enxergar onde a PA está escondida.`}</P>
        <P>{`Se o tempo estiver curto, eu faria nesta ordem: [[resto]], [[pa-termo]], [[pa-posicao]], [[filas]], [[ciclo]] e [[pulos-bloco]]. As duas de PA vêm antes das filas porque, depois de separar cada fila, a conta que sobra é quase sempre a delas. Com mais tempo, eu voltaria para o resto do caderno.`}</P>
        <p className="fonte">Essa divisão por primeiro passo é minha, feita questão por questão. A banca não publica o assunto de cada uma.</p>
      </Sec>

      <Sec id="termo">
        <P>Sequência é uma fila em que a ordem importa. Cada elemento da fila se chama **termo**, e o lugar que ele ocupa é a **posição**.</P>
        <Ex>
          <P>No balcão de atendimento, a fila está assim:</P>
          <Fig>
            <FilaBalcao />
          </Fig>
          <P>Carla é o termo. O 3 embaixo dela é a posição. Se Ana e Bruno trocarem de lugar, temos as mesmas quatro pessoas e outra sequência, pois a ordem mudou.</P>
        </Ex>
        <P>Com números é a mesma fila. Só que agora tem um número dentro da caixa e outro embaixo dela, e é aqui que a leitura costuma embolar:</P>
        <Fig>
          <DentroEmbaixo />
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
        <P>A regra que liga os termos também se chama **lei de formação**. Ela chega de quatro jeitos, e cada um pede um começo diferente no papel.</P>
        <h4>Escondida nos números</h4>
        <P>“Considere a sequência 3, 7, 11, 15, … Mantida essa regularidade, …” Aqui ninguém disse a regra. Quem descobre somos nós, comparando os vizinhos. A próxima seção mostra como.</P>
        <h4>Dita em palavras</h4>
        <P>“O primeiro termo é 3 e cada termo, a partir do segundo, é o anterior mais 4.” A regra veio pronta: somar 4.</P>
        <P>Por que “a partir do segundo”? Porque o primeiro não tem ninguém antes dele. Ele precisa ser dado. O 2º já segue a regra: 3 + 4 = 7. O 1º não segue, ele é o ponto de partida.</P>
        <Ex r="EX.">
          <P>“Os dois primeiros termos são 2 e 5. Cada termo, a partir do **terceiro**, é a soma dos dois anteriores.”</P>
          <Conta solta l={["a_3 = 2 + 5 = 7 // o 3º é o primeiro que segue a regra", "a_4 = 5 + 7 = 12 // o 2º mais o 3º", "a_5 = 7 + 12 = 19 // o 3º mais o 4º"]} />
          <P>Trocou “segundo” por “terceiro”, e agora são dois termos dados. A palavra avisa quantos números a banca tem de entregar antes de a regra começar.</P>
        </Ex>
        <h4>Escrita com o termo anterior</h4>
        <P>{`A mesma frase pode vir em símbolos: #a_1 = 3# e #a_{n+1} = a_n + 4#. O #a_n# é um termo qualquer, e o #a_{n+1}# é o que vem logo depois dele. Eu leio assim: “o próximo é o atual mais 4”.`}</P>
        <Conta solta l={["a_2 = a_1 + 4 = 3 + 4 = 7 // aqui o #n# vale 1", "a_3 = a_2 + 4 = 7 + 4 = 11 // aqui o #n# vale 2"]} />
        <P>{`Repare onde o +1 está. Em #a_{n+1}#, ele fica no índice e fala de **posição**: a caixa seguinte. Em #a_n + 1#, ele fica fora e fala de **valor**: o termo mais 1. E #a_n = a_{n-1} + 4# é a mesma regra lida do outro lado: “o atual é o anterior mais 4”.`}</P>
        <h4>Escrita com n</h4>
        <P>“A sequência é dada por #a_n = 2n + 3#, com #n# natural a partir de 1.” Aqui eu troco o #n# pela posição que me interessa:</P>
        <Conta solta l={["a_{@p{1}} = 2*@p{1} + 3 = 5 // o 1º termo", "a_{@p{2}} = 2*@p{2} + 3 = 7 // o 2º termo", "a_{@p{10}} = 2*@p{10} + 3 = 23 // fui direto ao 10º"]} />
        <P>Perceba que eu não passei pelo 9º para chegar ao 10º. Com a regra em palavras, um termo depende do anterior. Com a regra em #n#, cada termo depende só da própria posição.</P>
        <Fig>
          <PassoOuDireto />
        </Fig>
        <P>{`O “n natural a partir de 1” também tem função. Ele diz qual é o primeiro número que entra no lugar do #n#. Caso fosse “a partir de 0”, o primeiro termo seria #2*0 + 3 = 3#, e o 5 passaria a ser o segundo.`}</P>
        <h4>Três avisos de escrita</h4>
        <P>{`O sinal #*# é o de vezes, no caderno inteiro. O #x# inclinado, quando aparecer, é um número que falta achar. E número colado em letra também é multiplicação: #2n# quer dizer #2*n#.`}</P>
        <P>{`A VUNESP imprime mil como 1 000, com espaço. Aqui você vai ver 1 000 e também 1.000. É o mesmo número.`}</P>
        <P>{`“Ilimitada” e “infinita” dizem que a fila não acaba. Então qualquer posição existe, até a 11.111ª, que a banca já pediu. Em “uma sequência que possui 21 termos” é o contrário: existe um último, e só por isso dá para falar em antepenúltimo.`}</P>
      </Sec>

      <Sec id="procurar">
        <P>Antes da primeira conta, eu olho o contorno da fila: ela sobe sempre? Sobe e desce? Dispara? Cada tipo de sequência tem um desenho próprio.</P>
        <Fig>
          <Silhuetas />
        </Fig>
        <P>O contorno não prova nada, ele só diz por qual teste começar. A prova vem dos números. Eu copio a sequência deixando espaço entre eles e escrevo, em cima, quanto somou de cada um para o seguinte.</P>
        <Ex>
          <P>Qual é o próximo termo de 4, 7, 12, 19, 28, …?</P>
          <Fig>
            <DoisNiveis
              t={[4, 7, 12, 19, 28, 39]}
              s={["+3", "+5", "+7", "+9", "+11"]}
              s2={["+2", "+2", "+2", "+2"]}
              alvo={[5]}
              tit="Escrevo as diferenças em cima e procuro regra nelas"
              n={["São 5 termos dados e só 4 vãos entre eles. Em cada vão eu escrevo o da direita menos o da esquerda: 3, 5, 7, 9.", "As diferenças não são iguais, e por isso não é PA. Só que elas sobem de @r{2 em 2}: a regra está nesse andar de cima.", "A próxima diferença é 9 + 2 = 11, e o termo é 28 + 11 = **39**."]}
              r="4, 7, 12, 19, 28 com as diferenças mais 3, mais 5, mais 7 e mais 9, que sobem de 2 em 2. A próxima é mais 11, e o termo é 39"
            />
          </Fig>
          <P>Temos 5 termos dados e só 4 diferenças entre eles, pois cada diferença liga dois vizinhos. As diferenças não são iguais, porém elas têm uma regra própria: 3, 5, 7, 9 sobem de 2 em 2. A seguinte é 11.</P>
          <Conta l={["28 + 11 = 39"]} />
        </Ex>
        <P>A regra que eu achar precisa servir para **todos** os termos dados. Veja 2, 4, 8, 14: do 2 para o 4 dobrou, do 4 para o 8 dobrou, e do 8 para o 14 não. A ideia de dobrar morre no último número. Já as diferenças são 2, 4 e 6, e servem até o fim.</P>
        <P>Quando a subtração não mostra nada, eu passo para o teste seguinte. A ordem é esta, do teste mais rápido para o mais demorado:</P>
        <Fig>
          <Mapa />
        </Fig>
        <Ex r="Passando pelo mapa">
          <P>Qual é o próximo termo de 3, 10, 5, 9, 7, 8, …? Eu respondo cada teste até um dizer sim:</P>
          <Trechos
            l={[
              ["diferença igual?", "+7, −5, +4, −2, +1. Não."],
              ["divisão igual?", "10 ÷ 3 não dá exato e 5 ÷ 10 dá 0,5. Não."],
              ["diferenças em PA ou PG?", "7, −5, 4, −2, 1 não têm soma nem multiplicação fixa. Não."],
              ["diferenças em bloco?", "Nenhum pedaço de +7, −5, +4, −2, +1 volta igual. Não."],
              ["divisões com regra?", "3,33…; 0,5; 1,8; 0,77…; 1,14… Não seguem regra nenhuma."],
              ["sobe, desce, sobe?", "Sim. Separo as filas: 3, 5, 7 nas posições ímpares e 10, 9, 8 nas pares."],
            ]}
          />
          <P>O próximo ocupa a 7ª posição, que é ímpar, então ele é da fila 3, 5, 7: é o 9. Quem parasse no último número e continuasse a fila das pares escreveria 7.</P>
        </Ex>
        <P>{`Esse mapa é para quando a banca **esconde** a regra. Se ela dita a regra em palavras, eu não procuro nada, eu aplico. “O dobro do anterior, menos 3” está na [[ida-volta]], “se for par” está na [[teste]], e “a soma de três vizinhos é sempre a mesma” está na [[soma-fixa]].`}</P>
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

      <Sec id="resto">
        <P>Quase toda questão de posição distante acaba em uma divisão com resto. A conta é curta, porém ela tem um tropeço logo no começo, e ele não é de sequência: é da própria divisão.</P>
        <Ex>
          <P>Qual é o resto de 50 dividido por 4?</P>
          <P>Eu procuro na tabuada do 4 o maior número que **não passa** de 50. O #4*12 = 48# cabe. O #4*13 = 52# já passou. Fico com o 12, e o resto é o que falta para chegar ao 50:</P>
          <Conta l={["4*12 = 48 // o último da tabuada que ainda cabe", "50 - 48 = @r{2} // o resto"]} />
          <Fig>
            <DozeGrupos />
          </Fig>
        </Ex>
        <P>Agora o tropeço. Quem continua a divisão encontra 12,5 e fica com um 5 na mão:</P>
        <Dupla
          ruim={["50 ÷ 4 = 12,5", "O 5 depois da vírgula não é o resto. Ele diz que sobrou **meio** grupo, e meio grupo de 4 são 2."]}
          bom={["50 ÷ 4 = 12, resto 2", "Paro no número inteiro e vejo quantos ficaram sem grupo."]}
          porque="Se você já fez a conta com vírgula, dá para voltar: pegue só a parte inteira, multiplique pelo divisor e tire do número. #12*4 = 48#, e #50 - 48 = 2#."
        />
        <h4>O que cada número responde</h4>
        <P>A mesma divisão entrega dois números. O resultado inteiro se chama **quociente**, e o que sobrou é o **resto**. Eles respondem perguntas diferentes:</P>
        <Fig>
          <QuocienteResto />
        </Fig>
        <h4>Os limites do resto</h4>
        <Trechos
          l={[
            ["o resto é menor que o divisor", "Dividindo por 4, só existem os restos 0, 1, 2 e 3. Se deu 5, ainda cabia mais um grupo."],
            ["resto 0", "A conta fechou. Na sequência, a posição caiu no **último** lugar do bloco, e não no primeiro."],
            ["3 ÷ 4", "Nenhum grupo se completa: dá 0, e o 3 sobra inteiro. Se a posição é menor que o bloco, ela já diz o lugar."],
          ]}
        />
        <MexaResto />
        <h4>Quando o número é grande</h4>
        <P>{`Para achar o resto de 2.026 por 7, eu vou tirando pedaços fáceis. O #7*200 = 1400# cabe, e sobram 626. O #7*80 = 560# cabe, e sobram 66. O #7*9 = 63# cabe, e sobra 3. O resto é 3.`}</P>
        <Fig>
          <TiraPedacos />
        </Fig>
        <P>Por que isso funciona? Porque tirar grupos completos não mexe no que ficou sem grupo. E perceba que eu nem precisei montar a divisão inteira.</P>
      </Sec>
    </Parte>
  );
}
