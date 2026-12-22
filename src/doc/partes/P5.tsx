import { emblemas } from "../emblemas";
import { BlocosMaisResto, CicloQuadros, SobrepoeQuadros, VoltaAlfabeto } from "../figuras";
import { BlocoCresce, GiraOuEspelha, SemanaParaTras, VaiVolta } from "../figurasNovas";
import { Caixa, Chave, Fila, Folha, Forma, Pos, Seta, Traco, Tx, cor, type NomeForma } from "../svg";
import { Conta, Dupla, Ex, Fig, P, Parte, Sec, Trechos } from "../texto";

const CICLO: NomeForma[] = ["tri", "cir", "qua", "los"];

/* ---------------------------- figuras ---------------------------- */

function Blocos() {
  const bloco = (x: number, ini: number, alvo?: number, resto?: boolean) => (
    <g>
      <rect x={x} y={40} width={116} height={52} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.6} strokeDasharray={resto ? "5 4" : undefined} />
      {CICLO.map((n, i) => {
        const p = ini + i;
        const fora = resto && alvo != null && p > alvo;
        return (
          <g key={i} opacity={fora ? 0.25 : 1}>
            {p === alvo && <rect x={x + 1 + i * 28.6} y={42} width={29} height={48} fill={cor.marca} />}
            <Forma n={n} x={x + 15 + i * 28.6} y={59} r={8.5} />
            <Tx x={x + 15 + i * 28.6} y={85} s={11.5} c={cor.azul}>
              {p}
            </Tx>
          </g>
        );
      })}
    </g>
  );
  return (
    <Folha h={140} r="Blocos de 4 figuras. Depois de 12 blocos completos, a 48ª, a 49ª é triângulo e a 50ª é círculo">
      {bloco(10, 1)}
      {bloco(140, 5)}
      <Tx x={279} y={70} s={20} f>
        …
      </Tx>
      {bloco(302, 45)}
      {bloco(434, 49, 50, true)}
      <Chave x1={10} x2={418} y={102} t="12 blocos completos: 48 figuras" />
      <Chave x1={434} x2={492} y={102} t="resto 2" c={cor.verm} />
    </Folha>
  );
}

function Roda() {
  const cx = 120;
  const cy = 100;
  const R = 58;
  const pos = [0, 1, 2, 3].map((i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 2;
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  });
  const linhas: [string, string, NomeForma][] = [
    ["49 ÷ 4 = 12, resto 1", "1ª do bloco", "tri"],
    ["50 ÷ 4 = 12, resto 2", "2ª do bloco", "cir"],
    ["51 ÷ 4 = 12, resto 3", "3ª do bloco", "qua"],
    ["52 ÷ 4 = 13, resto 0", "a última do bloco", "los"],
  ];
  return (
    <Folha h={200} r="Roda com quatro figuras: resto 1 triângulo, resto 2 círculo, resto 3 quadrado, resto 0 losango">
      <circle cx={cx} cy={cy} r={R} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.6} />
      <Seta x1={cx + 40} y1={cy - 42} x2={cx + 43} y2={cy - 39} />
      {pos.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={19} fill={i === 3 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.6} />
          <Forma n={CICLO[i]} x={x} y={y} r={9} />
          <Tx x={cx + (R - 32) * Math.cos(-Math.PI / 2 + (i * Math.PI) / 2)} y={cy + (R - 32) * Math.sin(-Math.PI / 2 + (i * Math.PI) / 2) + 5} s={15} c={cor.azul}>
            {(i + 1) % 4}
          </Tx>
        </g>
      ))}
      {linhas.map(([a, b, n], i) => (
        <g key={a}>
          {i === 3 && <rect x={232} y={146} width={316} height={28} fill={cor.marca} />}
          <Tx x={240} y={46 + i * 40} a="start" s={14.5} f={i === 3 ? cor.marca : true}>
            {a}
          </Tx>
          <Tx x={404} y={46 + i * 40} a="start" s={13} b={400} f={i === 3 ? cor.marca : true}>
            {b}
          </Tx>
          <Forma n={n} x={534} y={41 + i * 40} r={9} />
        </g>
      ))}
    </Folha>
  );
}

function FalsoCiclo() {
  const f: NomeForma[] = ["tri", "cir", "tri", "qua", "tri", "cir", "tri", "qua"];
  return (
    <Folha h={120} r="Triângulo, círculo, triângulo, quadrado, e tudo de novo: o bloco tem 4 figuras">
      {f.map((n, i) => (
        <g key={i}>
          <Caixa x={60 + i * 56} y={20} w={48} h={40} e={i === 2 ? "alvo" : "normal"} />
          <Forma n={n} x={84 + i * 56} y={40} r={11} />
        </g>
      ))}
      <Chave x1={60} x2={276} y={72} t="bloco inteiro: 4" />
      <Chave x1={284} x2={500} y={72} t="voltou tudo, na mesma ordem" />
    </Folha>
  );
}

function ComecoSolto() {
  return (
    <Folha h={150} r="X e Y não se repetem; depois vem o bloco A, B, C repetido">
      <Fila t={["X", "Y", "A", "B", "C", "A", "B", "C", "…"]} x={18} y={20} w={40} g={20} escuras={[0, 1]} />
      <Chave x1={18} x2={118} y={106} t="fora do ciclo: 2" c={cor.verm} />
      <Chave x1={138} x2={298} y={106} t="bloco de 3" />
      <Chave x1={318} x2={478} y={106} t="bloco de 3" />
    </Folha>
  );
}

function SetaGrossa({ x, y, g, c = cor.tinta, k = 1 }: { x: number; y: number; g: number; c?: string; k?: number }) {
  return <path transform={`translate(${x} ${y}) rotate(${g}) scale(${k})`} d="M0 -14L9 -3H4V13H-4V-3H-9Z" fill={c} />;
}

function Giros() {
  const roda = (cx: number, passo: number, n: number, t: string) => (
    <g>
      <circle cx={cx} cy={106} r={72} fill={cor.papel} stroke={cor.grade} strokeWidth={1.6} />
      {Array.from({ length: n }, (_, i) => {
        const a = ((i * passo - 90) * Math.PI) / 180;
        return (
          <g key={i}>
            <SetaGrossa x={cx + 62 * Math.cos(a)} y={106 + 62 * Math.sin(a)} g={i * passo} k={0.9} />
            <Tx x={cx + 36 * Math.cos(a)} y={106 + 36 * Math.sin(a) + 5} s={14} c={cor.azul}>
              {i + 1}
            </Tx>
          </g>
        );
      })}
      <Tx x={cx} y={206} f>
        {t}
      </Tx>
    </g>
  );
  return (
    <Folha h={220} r="Girando 90 graus por vez, a figura volta ao começo depois de 4; girando 45 graus por vez, depois de 8">
      {roda(140, 90, 4, "90° por vez: 360 ÷ 90 = 4")}
      {roda(420, 45, 8, "45° por vez: 360 ÷ 45 = 8")}
    </Folha>
  );
}

function DuasMudancas() {
  const f: NomeForma[] = ["tri", "cirv", "qua", "triv", "cir", "quav", "tri", "cirv"];
  const so: NomeForma[] = ["tri", "cir", "qua"];
  return (
    <Folha h={200} r="Formas em ciclo de 3 e preenchimento em ciclo de 2, separados em duas linhas">
      {f.map((n, i) => {
        const x = 170 + i * 48;
        return (
          <g key={i}>
            <Caixa x={x - 20} y={16} t="" />
            <Forma n={n} x={x} y={36} r={11} />
            <Pos x={x} y={72} n={i + 1} />
            <path d={so[i % 3] === "tri" ? `M${x} 102L${x + 10} 119H${x - 10}Z` : so[i % 3] === "cir" ? `M${x - 9} 111a9 9 0 1 0 18 0a9 9 0 1 0 -18 0` : `M${x - 8} 103h16v16h-16Z`} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.6} strokeDasharray="3 2" />
            <rect x={x - 12} y={148} width={24} height={16} fill={i % 2 ? cor.papel : cor.tinta} stroke={cor.tinta} strokeWidth={1.6} />
          </g>
        );
      })}
      <Tx x={132} y={41} a="end" f>
        figura
      </Tx>
      <Tx x={132} y={116} a="end" f>
        só a forma
      </Tx>
      <Tx x={132} y={161} a="end" f>
        só a cor
      </Tx>
      <Traco d="M296 98V124M440 98V124" c={cor.verm} e={1.8} />
      <Tx x={226} y={138} s={12.5} c={cor.verm} f>
        volta de 3 em 3
      </Tx>
      <Traco d="M242 142V170M338 142V170M434 142V170" c={cor.verm} e={1.8} />
      <Tx x={226} y={186} s={12.5} c={cor.verm} f>
        volta de 2 em 2
      </Tx>
    </Folha>
  );
}

function Palitos() {
  const L = 40;
  const X = [30, 110, 230, 390];
  const p = (x: number, y: number, dx: number, dy: number, novo: boolean, k: string) => (
    <path key={k} d={`M${x} ${y}l${dx} ${dy}`} stroke={novo ? cor.verm : cor.tinta} strokeWidth={5} strokeLinecap="round" />
  );
  return (
    <Folha h={130} r="1, 2, 3 e 4 quadrados em fila, com 4, 7, 10 e 13 palitos. Cada quadrado novo usa 3 palitos">
      {[1, 2, 3, 4].map((n, k) => (
        <g key={n}>
          {Array.from({ length: n }, (_, i) => {
            const x = X[k] + i * L;
            const novo = i === n - 1 && n > 1;
            return (
              <g key={i}>
                {i === 0 && p(x, 24, 0, L - 8, false, "e")}
                {p(x + 4, 20, L - 8, 0, novo, "c")}
                {p(x + 4, 20 + L, L - 8, 0, novo, "b")}
                {p(x + L, 24, 0, L - 8, novo, "d")}
              </g>
            );
          })}
          <Pos x={X[k] + (n * L) / 2} y={82} n={n} />
          <Tx x={X[k] + (n * L) / 2} y={114} s={16} f>
            {3 * n + 1}
          </Tx>
        </g>
      ))}
    </Folha>
  );
}

function Moldura() {
  const c = 18;
  const X = [70, 206, 370];
  return (
    <Folha h={160} r="Molduras escuras em volta de quadrados brancos de lado 1, 2 e 3: 8, 12 e 16 peças escuras">
      {[1, 2, 3].map((n, k) => {
        const T = n + 2;
        const y0 = 110 - T * c;
        return (
          <g key={n}>
            {Array.from({ length: T * T }, (_, i) => {
              const a = i % T;
              const b = Math.floor(i / T);
              const borda = a === 0 || b === 0 || a === T - 1 || b === T - 1;
              return <rect key={i} x={X[k] + a * c} y={y0 + b * c} width={c} height={c} fill={borda ? cor.tinta : cor.papel} stroke={borda ? cor.papel : cor.tinta} strokeWidth={1.1} />;
            })}
            <Pos x={X[k] + (T * c) / 2} y={126} n={n} />
            <Tx x={X[k] + (T * c) / 2} y={154} s={15} f>
              {4 * n + 4}
            </Tx>
          </g>
        );
      })}
    </Folha>
  );
}

function Alfabeto() {
  const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  return (
    <Folha h={140} r="Alfabeto de 26 letras numerado, com K, W e Y destacados">
      {[...A].map((l, i) => {
        const x = 20 + (i % 13) * 40;
        const y = 10 + Math.floor(i / 13) * 64;
        const kwy = "KWY".includes(l);
        return (
          <g key={l}>
            <Caixa x={x} y={y} w={40} h={34} t={l} s={16} e={kwy ? "vazia" : "normal"} />
            <Tx x={x + 20} y={y + 50} s={13} c={cor.azul} f>
              {i + 1}
            </Tx>
          </g>
        );
      })}
    </Folha>
  );
}

function Semana() {
  const d = ["qua", "qui", "sex", "sáb", "dom", "seg", "ter", "qua", "qui", "sex"];
  return (
    <Folha h={180} r="Contando hoje, quarta, como posição 1 e pulo 0: o pulo 7 cai em quarta de novo e o pulo 9 cai em sexta">
      <Chave x1={110} x2={418} y={26} cima t="7 pulos: volta para quarta" c={cor.verm} />
      {d.map((t, i) => {
        const x = 88 + i * 46;
        return (
          <g key={i}>
            <Caixa x={x} y={40} w={42} h={36} t={t} s={14} e={i === 0 || i === 7 ? "alvo" : "normal"} />
            <Tx x={x + 21} y={106} s={14} c={cor.verm} f>
              {i}
            </Tx>
            <Pos x={x + 21} y={140} n={i + 1} />
          </g>
        );
      })}
      <Tx x={76} y={64} a="end" s={13} f>
        dia
      </Tx>
      <Tx x={76} y={106} a="end" s={13} c={cor.verm} f>
        pulos
      </Tx>
      <Tx x={76} y={145} a="end" s={13} c={cor.azul} f>
        posição
      </Tx>
    </Folha>
  );
}

/* ------------------------------ texto ------------------------------ */

export function P5() {
  return (
    <Parte n={5} emblema={emblemas[4]}>
      <Sec id="ciclo">
        <P>Ciclo é o bloco que se repete inteiro, sempre na mesma ordem. Quando a banca pede uma posição distante, eu não ando figura por figura. Eu descubro quantos blocos passaram e quanto sobrou.</P>
        <Ex>
          <P>Na sequência :tri: :cir: :qua: :los: :tri: :cir: :qua: :los: …, qual é a 50ª figura?</P>
          <P>O bloco tem 4 figuras. Divido a posição pelo tamanho do bloco:</P>
          <Conta l={["50 ÷ 4 = 12, resto @r{2}"]} />
          <Fig>
            <Blocos />
          </Fig>
          <P>O 12 conta os blocos que já passaram completos. O resto 2 diz quantas figuras eu ando no bloco seguinte: :tri: e :cir:. A 50ª é o :cir:.</P>
        </Ex>
        <P>Perceba que eu usei o resto, e não o 12. O 12 só serviria se a pergunta fosse quantas vezes o bloco apareceu. (Se a divisão travou, ela está explicada desde o começo na [[resto]].)</P>
        <h4>E quando o resto é zero?</h4>
        <P>Este é o ponto que merece mais papel. Na 48ª figura, #48 ÷ 4 = 12#, resto 0. O 48 fechou o 12º bloco e não sobrou figura para andar. Então a 48ª é a **última** do bloco, o :los:. Não existe “posição zero” nem “figura antes da primeira”.</P>
        <Fig>
          <Roda />
        </Fig>
        <P>Na roda, o número azul é o resto. Ele vai 1, 2, 3 e, no lugar do 4, vem o 0, pois 4 dividido por 4 não deixa resto.</P>
        <h4>Onde o bloco termina</h4>
        <P>Antes de dividir, eu confiro o tamanho do bloco. Este caso quase engana:</P>
        <Fig>
          <FalsoCiclo />
        </Fig>
        <P>O :tri: já voltou na 3ª posição, e daria vontade de dizer que o bloco tem 2. Porém depois do primeiro :tri: vem :cir:, e depois do segundo vem :qua:. O bloco só acaba quando **tudo** volta na mesma ordem: são 4.</P>
      </Sec>

      <Sec id="vai-volta">
        <P>Este bloco engana na hora de contar o tamanho. A fila vai até o fim, volta pelo mesmo caminho e recomeça.</P>
        <Ex>
          <P>A sequência A, B, C, D, C, B, A, B, C, D, C, B, … segue assim. Qual é a 70ª letra?</P>
          <Fig>
            <VaiVolta />
          </Fig>
          <P>São 4 letras na ida e 4 na volta, e daria vontade de dizer 8. Porém o D serve ao mesmo tempo de fim da ida e começo da volta, e aparece uma vez só. Com o A acontece o mesmo. Tiro essas duas repetições: #4 + 4 - 2 = 6#.</P>
          <Dupla
            ruim={["70 ÷ 8 = 8, resto 6", "Com bloco de 8, contei o A e o D duas vezes. A resposta sairia C."]}
            bom={["70 ÷ 6 = 11, resto 4", "A 4ª letra do bloco A, B, C, D, C, B é D."]}
          />
        </Ex>
        <P>Agora o limite. Se o enunciado mostrasse A, B, C, D, **D**, C, B, A, **A**, B, …, as pontas apareceriam dobradas, e aí o bloco teria mesmo 8. Quem decide é a ponta que está escrita, e não uma fórmula. Eu sublinho a primeira virada antes de contar.</P>
      </Sec>

      <Sec id="comeco">
        <P>Pode haver elementos no começo que não entram na repetição. Eu tiro esses primeiro e divido só o que está dentro do ciclo.</P>
        <Ex>
          <P>Na sequência X, Y, A, B, C, A, B, C, A, B, C, …, qual é a 30ª letra?</P>
          <Fig>
            <ComecoSolto />
          </Fig>
          <Conta l={["30 - 2 = 28 // tiro o X e o Y", "28 ÷ 3 = 9, resto @r{1}"]} />
          <P>Resto 1, primeira letra do bloco: A. Se eu dividisse 30 por 3 direto, daria resto 0 e eu marcaria C. Esses dois do começo deslocam a contagem inteira.</P>
        </Ex>
      </Sec>

      <Sec id="contar">
        <P>Às vezes a pergunta não é quem está na posição, e sim quantas vezes um elemento apareceu até ela.</P>
        <Ex>
          <P>Em :tri: :cir: :tri: :qua: repetido sem parar, quantos :tri: existem nas 50 primeiras figuras?</P>
          <Conta solta l={["50 ÷ 4 = 12, resto 2", "12*2 = 24 // cada bloco tem dois triângulos", "24 + 1 = 25 // no resto, :tri: :cir:, há mais um"]} />
          <Fig>
            <BlocosMaisResto />
          </Fig>
          <P>São 25. Eu conto em duas partes, os blocos inteiros e o pedaço que sobrou, pois o pedaço não tem a mesma composição do bloco.</P>
        </Ex>
        <Ex r="EX.">
          <P>Qual é a soma dos 100 primeiros termos de 3, 1, 4, 3, 1, 4, …?</P>
          <Conta solta l={["3 + 1 + 4 = 8 // soma de um bloco", "100 ÷ 3 = 33, resto 1", "33*8 + 3 = 267 // o 3 é o termo que sobrou"]} />
        </Ex>
        <P>E “da 11ª à 30ª figura”, quantas são? A conta 30 − 11 dá 19, porém a 11ª também conta. São #30 - 11 + 1 = 20#. É o mesmo +1 dos múltiplos de 7: pulos de um lado, termos do outro.</P>
      </Sec>

      <Sec id="blocos-crescem">
        <P>No ciclo, todos os blocos têm o mesmo tamanho. Se cada bloco é maior que o anterior, dividir não funciona. Eu somo os tamanhos até chegar perto da posição.</P>
        <Ex>
          <P>Na sequência 1, 2, 2, 3, 3, 3, 4, 4, 4, 4, …, qual é o 50º termo?</P>
          <Fig>
            <BlocoCresce />
          </Fig>
          <P>Os tamanhos são 1, 2, 3, 4, …, uma PA. Até o fim do bloco do 9 passaram #(1 + 9)*9 ÷ 2 = 45# termos. O bloco do 10 vai da 46ª à 55ª posição. O 50 está lá dentro, então o 50º termo é 10.</P>
        </Ex>
        <P>Repare no que eu procurei: o último total que **não chega** à posição. O 45 diz quantos já ficaram para trás, e #50 - 45 = 5# diz que é o 5º elemento do bloco seguinte. Aqui todos os elementos do bloco são iguais, e esse 5 não fez falta. Quando eles são diferentes, é ele que dá a resposta.</P>
        <P>No limite: o 45º termo ainda é 9, pois ele fecha o bloco. O 46º já é 10.</P>
        <P>{`Em 2023 os blocos tinham 4, 6, 8, 10, … figuras, e a conta foi a mesma: somar as voltas completas e depois andar dentro da última. É a [[q5]].`}</P>
      </Sec>

      <Sec id="giro">
        <P>Figura que gira sempre no mesmo ângulo também é ciclo. O tamanho do bloco é quantos giros fecham a volta de 360°.</P>
        <Fig>
          <Giros />
        </Fig>
        <Ex>
          <P>A seta aponta para cima na 1ª figura e gira 90° no sentido horário a cada figura. Para onde aponta na 23ª?</P>
          <Conta l={["360 ÷ 90 = 4 figuras no bloco", "23 ÷ 4 = 5, resto @r{3}"]} />
          <P>Resto 3: é igual à 3ª figura, que aponta para baixo.</P>
        </Ex>
        <Trechos
          l={[
            ["sentido horário", "O dos ponteiros do relógio: cima, direita, baixo, esquerda."],
            ["sentido anti-horário", "O contrário: cima, esquerda, baixo, direita."],
          ]}
        />
        <P>Girar 270° no sentido horário e girar 90° no anti-horário param no mesmo lugar, pois #270 + 90 = 360#. Quando o ângulo é grande, eu troco pelo menor, no outro sentido.</P>
        <P>E se 360 não for divisível pelo ângulo, como em 135°? Eu vou somando até cair em um múltiplo de 360: 135, 270, 405, 540, 675, 810, 945, 1.080. O 1.080 é três voltas completas e levou 8 giros. O bloco tem 8 figuras.</P>
        <h4>Girou ou foi espelhada?</h4>
        <P>Girar é rodar a folha em cima da mesa. Espelhar é virar a folha do outro lado. As duas mudam a figura, e nenhuma quantidade de giros faz o serviço do espelho:</P>
        <Fig>
          <GiraOuEspelha />
        </Fig>
        <P>O teste eu faço com o próprio caderno de prova: rodo o papel até a figura ficar em pé. Se ela ficou igual à primeira, girou. Se ficou parecida, porém com os braços para o outro lado, foi espelhada.</P>
        <P>Com figura simétrica a diferença some. Uma seta para cima, girada 180°, aponta para baixo. Espelhada de cima para baixo, também. Nesse caso as duas descrições estão certas, e eu sigo a que der menos trabalho.</P>
        <P>{`E quando há duas peças na mesma figura, cada uma girando para um lado? Eu acompanho uma por vez, como se fossem duas sequências. Foi assim com as duas setas do heptágono em 2021, na [[q18]].`}</P>
      </Sec>

      <Sec id="duas-mudancas">
        <P>Quando a forma muda de um jeito e a cor de outro, eu trato como duas sequências separadas e só junto no fim.</P>
        <Fig>
          <DuasMudancas />
        </Fig>
        <Ex>
          <P>Como é a 20ª figura?</P>
          <Conta solta l={["20 ÷ 3 = 6, resto 2 // forma: a 2ª do bloco, :cir:", "20 ÷ 2 = 10, resto 0 // cor: a última do bloco, vazia"]} />
          <P>A 20ª é :cirv:, um círculo vazio.</P>
        </Ex>
        <P>Se eu quiser um bloco único, ele tem 6 figuras: é o primeiro número que está ao mesmo tempo na lista do 3 (3, 6, 9) e na do 2 (2, 4, 6). Esse número é o MMC. Conferindo: #20 ÷ 6 = 3#, resto 2, e a 2ª figura é mesmo :cirv:.</P>
      </Sec>

      <Sec id="sobrepor">
        <P>{`Sobrepor é colocar uma figura exatamente em cima da outra, como folhas transparentes. O que está pintado em qualquer uma delas aparece no resultado. A VUNESP pediu isso ao Escrevente em 2015, em 2018 e em 2021.`}</P>
        <Ex>
          <P>Estas quatro figuras se repetem na mesma ordem. O que se vê ao sobrepor a 21ª e a 38ª?</P>
          <Fig>
            <CicloQuadros />
          </Fig>
          <P>{`São duas tarefas separadas. Primeiro eu descubro **quem** é cada uma, só com o resto:`}</P>
          <Conta solta l={["21 ÷ 4 = 5, resto @r{1} // igual à 1ª", "38 ÷ 4 = 9, resto @r{2} // igual à 2ª"]} />
          <P>{`Depois eu desenho um quadro vazio no rascunho e passo as marcas de cada uma para ele:`}</P>
          <Fig>
            <SobrepoeQuadros />
          </Fig>
        </Ex>
        <Trechos
          l={[
            ["a mesma casa pintada nas duas", "Continua pintada, uma vez só. Sobrepor não soma nem apaga."],
            ["o que fica **sem** marca", "É a pergunta de 2021. Eu junto todas as marcas e procuro o lugar que sobrou vazio."],
            ["figuras 109, 131 e 152", "São três divisões. Resto 0 é a última do bloco, e nas questões de 2018 e de 2021 uma das três caía nele."],
          ]}
        />
      </Sec>

      <Sec id="crescem">
        <P>Se a figura não se repete e vai aumentando, eu conto as peças de cada etapa e passo a trabalhar com os números.</P>
        <Ex>
          <P>Quadrados montados com palitos, em fila:</P>
          <Fig>
            <Palitos />
          </Fig>
          <P>4, 7, 10, 13: PA de razão 3. Por que 3, se um quadrado tem 4 lados? Pois o quadrado novo aproveita o palito do vizinho. Os vermelhos são os que entraram.</P>
          <P>“Quantos palitos são necessários para 30 quadrados?” A posição é 30 e falta o termo:</P>
          <Conta l={["4 + 29*3 = 4 + 87 = 91"]} />
          <P>“Com 100 palitos, quantos quadrados dá para formar?” Agora falta a posição:</P>
          <Conta l={["100 - 4 = 96", "96 ÷ 3 = 32 pulos", "32 + 1 = 33 quadrados"]} />
        </Ex>
        <Ex r="EX.">
          <P>Uma moldura de peças escuras em volta de um quadrado branco:</P>
          <Fig>
            <Moldura />
          </Fig>
          <P>8, 12, 16: PA de razão 4. Cada vez que o lado aumenta 1, entra uma peça em cada um dos quatro lados da moldura. As peças dos cantos já estavam contadas desde o começo.</P>
        </Ex>
        <P>{`Se as etapas crescem cada vez mais, como nos triângulos de pontos da [[quadrados]] (1, 3, 6, 10), a figura leva às diferenças em PA. A 12ª figura desse tipo tem #1 + 2 + 3 + … + 12 = 78# pontos, que é a soma de uma PA: #(1 + 12)*12 ÷ 2#.`}</P>
      </Sec>

      <Sec id="letras">
        <P>Para achar a regra entre letras, eu troco cada uma pelo número dela no alfabeto.</P>
        <Fig>
          <Alfabeto />
        </Fig>
        <P>Essa é a numeração com 26 letras. Se o enunciado disser que o alfabeto não tem K, W e Y, são 23, e tudo depois do J muda de número: o L deixa de ser 12 e passa a ser 11. Por isso eu escrevo a tira no rascunho e risco as que a banca tirou.</P>
        <Ex>
          <P>Qual é a próxima letra de A, C, F, J, O, …, no alfabeto de 26 letras?</P>
          <Fig>
            <Folha h={120} r="A, C, F, J, O valem 1, 3, 6, 10 e 15, com pulos de 2, 3, 4 e 5">
              <Fila t={["A", "C", "F", "J", "O", "?"]} s={["+2", "+3", "+4", "+5", "+6"]} pos={[1, 3, 6, 10, 15, 21]} alvo={[5]} />
            </Folha>
          </Fig>
          <P>Aqui o círculo azul é o número da letra no alfabeto. Os pulos crescem de 1 em 1, então o próximo é +6: #15 + 6 = 21#, que é a letra U.</P>
        </Ex>
        <P>Se a soma passar de 26, a contagem recomeça no A. Cinco letras depois do X: #24 + 5 = 29#, e #29 - 26 = 3#. É o C.</P>
        <Fig>
          <VoltaAlfabeto />
        </Fig>
        <P>Para trás é o contrário. Cinco letras antes do C: #3 - 5 = -2#. Não existe letra −2, então somo 26: #-2 + 26 = 24#, que é o X.</P>
        <Ex r="EX.">
          <P>“A palavra TRIBUNAL foi escrita várias vezes, sem espaço: TRIBUNALTRIBUNALTRI… Qual é a 100ª letra?”</P>
          <P>É um ciclo de 8 letras. #100 ÷ 8 = 12#, resto 4. A 4ª letra de TRIBUNAL é o B.</P>
        </Ex>
        <Ex r="EX.">
          <P>Em S, 20, T, 40, U, 60, …, qual é o 16º termo?</P>
          <P>Letra e número na mesma fila são duas filas misturadas: as letras nas posições ímpares, os números nas pares. O 16 é par, e #16 ÷ 2 = 8#. O 8º número é #8*20 = 160#.</P>
        </Ex>
      </Sec>

      <Sec id="semana">
        <P>Os dias da semana formam um ciclo de 7. A diferença aqui é que a banca costuma falar em dias que passam, ou seja, em pulos.</P>
        <Ex>
          <P>Hoje é quarta-feira. Que dia da semana será **daqui a** 100 dias?</P>
          <Fig>
            <Semana />
          </Fig>
          <P>Cada 7 pulos caem em quarta de novo. Então só interessa o que passar dos grupos de 7:</P>
          <Conta l={["100 ÷ 7 = 14, resto @r{2}"]} />
          <P>Quarta mais 2 dias: sexta-feira.</P>
        </Ex>
        <P>Agora troco poucas palavras: “contando hoje como o **1º dia**, em que dia da semana cai o **100º dia**?” O 100 virou posição. Para chegar à 100ª posição são 99 pulos, e #99 ÷ 7 = 14#, resto 1: quinta-feira.</P>
        <P>{`É a mesma separação de “6 meses depois” e “no 6º mês”, lá da [[pa-depois]]. “Daqui a”, “depois de” e “após” dão pulos. “O 100º dia” dá posição.`}</P>
        <h4>Para trás, e de um ano para o outro</h4>
        <P>{`“Hoje é quarta-feira. Que dia da semana foi **há** 100 dias?” O resto é o mesmo, 2. O que muda é o sentido: eu volto 2 dias.`}</P>
        <Fig>
          <SemanaParaTras />
        </Fig>
        <P>{`E a mesma data no ano seguinte? Um ano comum tem 365 dias, e #365 ÷ 7 = 52#, resto 1. A data anda **um** dia da semana. Se no caminho houver um 29 de fevereiro, são 366 dias, e ela anda dois. A prova de 14/03/2027 cai em um domingo. Em 14/03/2028 será terça-feira, pois 2028 tem 29 de fevereiro.`}</P>
      </Sec>
    </Parte>
  );
}
