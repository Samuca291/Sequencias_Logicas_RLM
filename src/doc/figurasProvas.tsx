import { Arco, Caixa, Chave, Et, Fila, Folha, Pilula, Pos, Seta, Tx, cor } from "./svg";

/* Figuras redesenhadas das provas de 2014 e 2015, das questões de outros cargos e do treino. */

const CINZA = "#a9afbc";

/* ------------------------------ 2014, malha ------------------------------ */

function Malha({ x, y, c, n }: { x: number; y: number; c: number; n: number }) {
  const col = 2 * n + 1;
  return (
    <g>
      <rect x={x + 2.6} y={y + 2.6} width={col * c} height={3 * c} fill={cor.sombra} />
      {Array.from({ length: col * 3 }, (_, i) => {
        const a = i % col;
        const b = Math.floor(i / col);
        return <rect key={i} x={x + a * c} y={y + b * c} width={c} height={c} fill={b === 1 && a % 2 ? cor.tinta : cor.papel} stroke={cor.tinta} strokeWidth={1.1} />;
      })}
    </g>
  );
}

export function MalhaTres() {
  const X = [58, 182, 346];
  return (
    <Folha h={106} lisa r="Três figuras em malha de 3 linhas. A primeira tem 3 colunas e 1 quadradinho preto, a segunda tem 5 colunas e 2 pretos, a terceira tem 7 colunas e 3 pretos">
      {[1, 2, 3].map((n, k) => (
        <g key={n}>
          <Malha x={X[k]} y={12} c={22} n={n} />
          <Tx x={X[k] + (2 * n + 1) * 11} y={98} s={13} b={400}>
            {`Figura ${n}`}
          </Tx>
        </g>
      ))}
    </Folha>
  );
}

/** De onde vem o +5 e a conta direta da figura 18. */
export function MalhaConta() {
  const c = 29;
  const x = 14;
  const y = 40;
  const g = [
    [0, 3],
    [3, 2],
    [5, 2],
  ];
  return (
    <Folha h={164} t="De onde vêm os 5 brancos novos" n={["A 1ª figura já tinha 3 colunas e 8 brancos. É a parte de contorno azul.", "Cada figura nova encosta 2 colunas: 6 quadradinhos, 1 preto e @r{5} brancos. Por isso a razão é 5, e não 6.", "Do outro jeito: conto todos os da figura 18 e tiro os 18 pretos. Deu 93 pelos dois caminhos."]} r="Na figura 3, as três primeiras colunas têm 8 brancos, e cada par de colunas que entra traz 5 brancos e 1 preto. Na figura 18 são 37 colunas e 111 quadradinhos; menos 18 pretos, 93 brancos">
      <Malha x={x} y={y} c={c} n={3} />
      {g.map(([a, w], i) => (
        <Et key={i} n={i ? 2 : 1}>
          <rect x={x + a * c + 2} y={y + 2} width={w * c - 4} height={3 * c - 4} rx={3} fill="none" stroke={i ? cor.verm : cor.azul} strokeWidth={3.2} />
          <Pilula x={x + (a + w / 2) * c} y={y - 17} t={i ? "+5" : "8 brancos"} c={i ? cor.verm : cor.azul} />
        </Et>
      ))}
      <Tx x={x + 3.5 * c} y={y + 3 * c + 22} s={13} b={400} f>
        figura 3
      </Tx>
      <Et n={3}>
        <Tx x={256} y={36} a="start" s={13} b={400} f>
          na figura 18, contando tudo:
        </Tx>
        <Tx x={256} y={65} a="start" s={14.5} f>
          2 * 18 + 1 = 37 colunas
        </Tx>
        <Tx x={256} y={94} a="start" s={14.5} f>
          37 * 3 = 111 quadradinhos
        </Tx>
        <Tx x={256} y={123} a="start" s={14.5} f={cor.marca}>
          111 - 18 = 93 brancos
        </Tx>
      </Et>
    </Folha>
  );
}

/* ------------------------------ 2014, dezenas ------------------------------ */

/** Total depois de d blocos de tamanho 2, 3, 4, … */
const ate = (d: number) => (d * (d + 3)) / 2;

export function EscadaDezenas() {
  const L: (number | null)[] = [1, 2, 3, null, 7, 8];
  const nota: Record<number, string> = { 1: "2", 2: "2 + 3 = 5", 3: "2 + 3 + 4 = 9", 7: "35", 8: "44: passou" };
  return (
    <Folha h={236} t="Uma linha por dezena, cada uma com um número a mais" n={["A linha do 10 tem 2 números, a do 20 tem 3, a do 30 tem 4. À direita vai a @p{posição} em que cada uma termina.", "A linha do 70 termina na 35ª, e a do 80 já passaria da 38ª. Então o 38º está na linha do 80.", "38 − 35 = 3: o terceiro dela. 80 é o primeiro, 81 o segundo, **82** o terceiro."]} r="Uma linha por dezena: 10 e 11; 20 a 22; 30 a 33; até 70 a 77 são 35 números. Na linha do 80, o terceiro é 82, na posição 38">
      <Tx x={84} y={20} a="end" s={12.5} b={400} f>
        tamanho
      </Tx>
      <Tx x={440} y={20} a="start" s={12.5} b={400} f>
        até aqui
      </Tx>
      {L.map((d, i) => {
        const y = 30 + i * 34;
        if (d == null)
          return (
            <Tx key={i} x={250} y={y + 18} s={18} f>
              …
            </Tx>
          );
        return (
          <Et key={d} n={i > 3 ? 2 : 1}>
            <Tx x={84} y={y + 20} a="end" s={13} f>
              {`${d + 1} números`}
            </Tx>
            {Array.from({ length: d + 1 }, (_, k) => (
              <Caixa key={k} chata x={98 + k * 37} y={y} w={37} h={29} t={d * 10 + k} s={14.5} e={d === 8 && k === 2 ? "alvo" : d < 8 && k === d ? "clara" : "normal"} />
            ))}
            <Tx x={440} y={y + 20} a="start" s={13} c={cor.azul} f>
              {nota[d]}
            </Tx>
          </Et>
        );
      })}
    </Folha>
  );
}

/** 1, 3 / 1, 1, 6 / 1, 1, 1, 9: cada múltiplo de 3 fecha um bloco. */
export function EscadaMarcas() {
  const L: (number | null)[] = [1, 2, 3, 4, null, 9];
  return (
    <Folha h={236} t="Cada múltiplo de 3 fecha um bloco" n={["Corto a fila logo **depois** de cada múltiplo de 3. Os blocos têm 2, 3, 4, 5 números: um a mais por vez.", "27 = 9 * 3, então ele fecha o 9º bloco, que tem nove 1 e o 27: 10 números.", "Somo os tamanhos: (2 + 10) * 9 ÷ 2 = @p{54}. Como o 27 é o último do bloco, o total já é a posição dele."]} r="Cada bloco termina em um múltiplo de 3 e tem um número a mais que o anterior. O 9º bloco tem nove números 1 e o 27, que ocupa a posição 54">
      <Tx x={446} y={20} a="start" s={12.5} b={400} f>
        até aqui
      </Tx>
      {L.map((k, i) => {
        const y = 30 + i * 34;
        if (k == null)
          return (
            <Tx key={i} x={250} y={y + 18} s={18} f>
              …
            </Tx>
          );
        return (
          <Et key={k} n={k === 9 ? 2 : 1}>
            <Tx x={92} y={y + 20} a="end" s={13} f>
              {`${k}º bloco`}
            </Tx>
            {Array.from({ length: k + 1 }, (_, j) => (
              <Caixa key={j} chata x={106 + j * 32} y={y} w={32} h={29} t={j === k ? 3 * k : 1} s={14.5} e={j === k ? (k === 9 ? "alvo" : "escura") : "normal"} />
            ))}
            <Tx x={446} y={y + 20} a="start" s={13} c={cor.azul} f>
              {`${ate(k)}ª posição`}
            </Tx>
          </Et>
        );
      })}
    </Folha>
  );
}

/* ------------------------------ 2014, cruz ------------------------------ */

/** Os 12 cantos da cruz no sentido anti-horário, a partir do canto de cima à direita. */
const cantos = (S: number): [number, number][] => {
  const o = 0.24 * S;
  const f = S - o;
  return [[f, 0], [o, 0], [o, o], [0, o], [0, f], [o, f], [o, S], [f, S], [f, f], [S, f], [S, o], [f, o]];
};

function Cruz({ x, y, S, preto, branco, r = 5 }: { x: number; y: number; S: number; preto?: number; branco?: number; r?: number }) {
  const p = cantos(S).map(([a, b]) => [x + a, y + b]);
  return (
    <g>
      <path d={"M" + p.map(([a, b]) => `${(a + 2.2).toFixed(1)} ${(b + 2.4).toFixed(1)}`).join("L") + "Z"} fill={cor.sombra} />
      <path d={"M" + p.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join("L") + "Z"} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.6} strokeLinejoin="round" />
      {branco != null && <circle cx={p[branco - 1][0]} cy={p[branco - 1][1]} r={r} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.5} />}
      {preto != null && <circle cx={p[preto - 1][0]} cy={p[preto - 1][1]} r={r} fill={cor.tinta} stroke={cor.tinta} strokeWidth={1.5} />}
    </g>
  );
}

export function CruzCinco() {
  const alt: [number, number][] = [[9, 6], [11, 4], [10, 8], [8, 2], [7, 10]];
  return (
    <Folha h={208} lisa r="Cinco cruzes com um ponto preto e um branco. O preto anda um canto por figura e o branco anda dois, no sentido anti-horário. Embaixo, as cinco alternativas">
      {[0, 1, 2, 3, 4].map((k) => (
        <g key={k}>
          <Cruz x={28 + k * 111} y={18} S={58} preto={1 + k} branco={2 + 2 * k} />
          <Tx x={57 + k * 111} y={100} s={12} b={400}>
            {`${k + 1}ª`}
          </Tx>
        </g>
      ))}
      {alt.map(([p, b], i) => (
        <g key={i}>
          <Tx x={24 + i * 111} y={167} s={13.5}>
            {`(${"ABCDE"[i]})`}
          </Tx>
          <Cruz x={44 + i * 111} y={135} S={54} preto={p} branco={b} />
        </g>
      ))}
    </Folha>
  );
}

/** Os cantos numerados e a 10ª figura pronta. */
export function CruzNumerada() {
  const S = 132;
  return (
    <Folha h={208} t="Com os cantos numerados, a figura vira conta" n={["Numero os 12 cantos no sentido em que os pontos andam, começando onde o preto está na 1ª figura.", "Até a 10ª são @p{9} pulos. O preto anda 1 por vez: 1 + 9 = **10**.", "O branco sai do 2 e anda 2 por vez: 2 + 18 = 20. Passou de 12, e 20 − 12 = **8**."]} r="Os 12 cantos da cruz numerados no sentido anti-horário. Na 10ª figura, o ponto preto está no canto 10 e o branco no canto 8">
      <Cruz x={48} y={22} S={S} />
      {cantos(S).map(([a, b], i) => (
        <Pos key={i} x={48 + a} y={22 + b} n={i + 1} />
      ))}
      <path d="M140 88A26 26 0 1 0 114 114" fill="none" stroke={cor.verm} strokeWidth={2} strokeDasharray="5 4" />
      <path d="M123 114l-10 -5v10z" fill={cor.verm} />
      <Tx x={114} y={192} s={13} f>
        12 cantos, no sentido dos pontos
      </Tx>
      <Seta x1={236} y1={88} x2={322} y2={88} />
      <Pilula x={277} y={70} t="9 pulos" />
      <Et n={2}>
        <Cruz x={362} y={22} S={S} preto={10} r={9.5} />
        <Pos x={362 + S + 24} y={22 + 0.76 * S} n={10} cheio />
        <Tx x={428} y={192} s={13} f>
          a 10ª figura
        </Tx>
      </Et>
      <Et n={3}>
        <Cruz x={362} y={22} S={S} preto={10} branco={8} r={9.5} />
        <Pos x={362 + 0.76 * S + 24} y={22 + S} n={8} />
      </Et>
    </Folha>
  );
}

/* ------------------------------ 2015, transparências ------------------------------ */

const PENTA = Array.from({ length: 5 }, (_, i) => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
  return [Math.cos(a), Math.sin(a)];
});
/** Os dois cantos que cada triângulo liga ao centro. */
const TRI = [[4, 0], [0, 1], [1, 2], [2, 3], [3, 4]];

function Penta({ x, y, R, t }: { x: number; y: number; R: number; t: number[] }) {
  const p = (i: number) => `${(x + PENTA[i][0] * R).toFixed(1)} ${(y + PENTA[i][1] * R).toFixed(1)}`;
  return (
    <g>
      <path d={`M${[0, 1, 2, 3, 4].map(p).join("L")}Z`} fill={cor.sombra} transform="translate(2 2.4)" />
      <path d={`M${[0, 1, 2, 3, 4].map(p).join("L")}Z`} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.6} strokeLinejoin="round" />
      {t.map((k) => (
        <path key={k} d={`M${x} ${y}L${p(TRI[k - 1][0])}L${p(TRI[k - 1][1])}Z`} fill={CINZA} stroke={cor.tinta} strokeWidth={1.2} strokeLinejoin="round" />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={x + PENTA[i][0] * R} cy={y + PENTA[i][1] * R} r={2.6} fill={cor.tinta} />
      ))}
      <circle cx={x} cy={y} r={2.6} fill={cor.tinta} />
    </g>
  );
}

export function CincoTransparencias() {
  const alt = [[2, 5], [3, 5], [1, 4], [2, 4], [1, 3]];
  return (
    <Folha h={216} lisa r="Cinco pentágonos com um triângulo cinza que muda de lugar: em cima à esquerda, em cima à direita, à direita embaixo, embaixo e à esquerda embaixo. Na segunda linha, as cinco alternativas">
      {[1, 2, 3, 4, 5].map((k, i) => (
        <g key={k}>
          <Penta x={58 + i * 111} y={50} R={36} t={[k]} />
          <Tx x={58 + i * 111} y={102} s={12} b={400}>
            {`Transparência ${k}`}
          </Tx>
        </g>
      ))}
      {alt.map((t, i) => (
        <g key={i}>
          <Tx x={22 + i * 111} y={172} s={13.5}>
            {`(${"ABCDE"[i]})`}
          </Tx>
          <Penta x={70 + i * 111} y={170} R={33} t={t} />
        </g>
      ))}
    </Folha>
  );
}

export function SobrepoeTransparencias() {
  const it: [string, string, number[]][] = [
    ["113ª", "resto 3: igual à 3", [3]],
    ["206ª", "resto 1: igual à 1", [1]],
    ["as duas juntas", "", [1, 3]],
  ];
  return (
    <Folha h={146} t="Dois triângulos, cada um no próprio lugar" n={["O ciclo tem 5. 113 ÷ 5 deixa resto 3, e 206 ÷ 5 deixa resto 1. Isso diz quais são as duas figuras.", "Copio os dois triângulos para o mesmo pentágono. Eles não se encostam por um lado, então aparecem separados."]} r="O triângulo da transparência 3, à direita embaixo, e o da transparência 1, em cima à esquerda, aparecem juntos">
      {it.map(([a, b, v], i) => (
        <Et key={a} n={i === 2 ? 2 : 1}>
          {i === 2 && <rect x={404} y={6} width={112} height={100} rx={8} fill={cor.marca} />}
          <Penta x={100 + i * 180} y={60} R={46} t={v} />
          <Tx x={100 + i * 180} y={122} s={13.5} f>
            {a}
          </Tx>
          {b && (
            <Tx x={100 + i * 180} y={139} s={12.5} b={400} f>
              {b}
            </Tx>
          )}
          {i > 0 && (
            <Tx x={10 + i * 180} y={66} s={22} f>
              {i === 2 ? "=" : "+"}
            </Tx>
          )}
        </Et>
      ))}
    </Folha>
  );
}

/* ------------------------------ 2015, Estatístico ------------------------------ */

export function SaltosVinte() {
  const p = [7, 10, 1, 2, 7, 10, 1, 2, 7, 10];
  const x = (i: number) => 30 + i * 50;
  const g: [number, number, string][] = [
    [0, 2, "17"],
    [2, 6, "um bloco: 20"],
    [6, 10, "outro bloco: 20"],
  ];
  return (
    <Folha h={242} t="Conto só os pulos entre um termo e outro" n={["Do 12 ao 32 passam os quatro pulos, +1, +2, +7, +10, que somam @r{20}. É o bloco.", "343 ÷ 4 deixa resto 3: o 343º é o **3º** do bloco dele. Por isso o próximo pulo é +7, e não +1.", "São 10 pulos: 7 + 10 = 17 e mais dois blocos de 20. A diferença é 57, sem calcular nenhum dos dois termos."]} r="O bloco de pulos mais 1, mais 2, mais 7, mais 10 soma 20. Do 343º ao 353º há 10 pulos: mais 7 e mais 10, que somam 17, e dois blocos de 20">
      <Fila t={[12, 13, 15, 22, 32]} s={["+1", "+2", "+7", "+10"]} x={98} y={38} w={42} g={38} pos={false} alvo={[0, 4]} ha={16} />
      <Chave x1={120} x2={440} y={90} c={cor.verm} t="um bloco de pulos soma 20" />
      <Et n={2}>
        <Tx x={x(0) - 22} y={138} a="start" s={12.5} b={400} f>
          do 343º ao 353º:
        </Tx>
        {p.map((v, i) => (
          <Arco key={i} x1={x(i) + 5} x2={x(i + 1) - 5} y={172} h={14} t={`+${v}`} s={12.5} />
        ))}
        {Array.from({ length: 11 }, (_, i) => (
          <Pos key={i} x={x(i)} y={187} n={343 + i} cheio={i === 0 || i === 10} />
        ))}
      </Et>
      <Et n={3}>
        {g.map(([a, b, t]) => (
          <Chave key={t} x1={x(a) + 5} x2={x(b) - 5} y={209} c={cor.verm} t={t} />
        ))}
      </Et>
    </Folha>
  );
}

/* ------------------------------ treino ------------------------------ */

/** Hexágono com um ponto escuro que anda 1 vértice e um claro que anda 2. */
export function HexagonoPecas() {
  const R = 40;
  const v = Array.from({ length: 6 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 3;
    return [Math.cos(a), Math.sin(a)];
  });
  return (
    <Folha h={168} r="Três hexágonos com vértices de 1 a 6. O ponto escuro está nos vértices 1, 2 e 3, e o claro nos vértices 4, 6 e 2">
      {[0, 1, 2].map((k) => {
        const x = 100 + k * 180;
        const y = 70;
        const e = k % 6;
        const c = (3 + 2 * k) % 6;
        return (
          <g key={k}>
            <path d={"M" + v.map(([a, b]) => `${(x + a * R).toFixed(1)} ${(y + b * R).toFixed(1)}`).join("L") + "Z"} fill={cor.sombra} transform="translate(2.4 2.8)" />
            <path d={"M" + v.map(([a, b]) => `${(x + a * R).toFixed(1)} ${(y + b * R).toFixed(1)}`).join("L") + "Z"} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.8} strokeLinejoin="round" />
            {v.map(([a, b], i) => (
              <Tx key={i} x={x + a * (R + 17)} y={y + b * (R + 17) + 4} s={12} c={cor.azul} f>
                {i + 1}
              </Tx>
            ))}
            <circle cx={x + v[e][0] * R} cy={y + v[e][1] * R} r={6.5} fill={cor.tinta} />
            <circle cx={x + v[c][0] * R} cy={y + v[c][1] * R} r={6.5} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.8} />
            <Tx x={x} y={156} s={13} b={400} f>
              {`${k + 1}ª figura`}
            </Tx>
          </g>
        );
      })}
    </Folha>
  );
}

export function MesasCadeiras() {
  const L = 34;
  const X = [70, 190, 354];
  const y = 36;
  const cad = (x: number, cy: number, k: string) => (
    <g key={k}>
      <rect x={x - 8} y={cy - 8} width={16} height={16} rx={5} fill={cor.azulF} stroke={cor.tinta} strokeWidth={1.5} />
      <circle cx={x} cy={cy} r={2.4} fill={cor.tinta} />
    </g>
  );
  return (
    <Folha h={142} r="Uma mesa com 4 cadeiras, duas mesas encostadas com 6 e três mesas encostadas com 8">
      {[1, 2, 3].map((n, k) => {
        const x = X[k];
        return (
          <g key={n}>
            {Array.from({ length: n }, (_, i) => (
              <g key={i}>
                <rect x={x + i * L} y={y} width={L} height={L} rx={2} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.8} />
                {cad(x + (i + 0.5) * L, y - 13, "c")}
                {cad(x + (i + 0.5) * L, y + L + 13, "b")}
              </g>
            ))}
            {cad(x - 13, y + L / 2, "e")}
            {cad(x + n * L + 13, y + L / 2, "d")}
            <Tx x={x + (n * L) / 2} y={112} s={13} b={400} f>
              {n > 1 ? `${n} mesas` : "1 mesa"}
            </Tx>
            <Tx x={x + (n * L) / 2} y={131} s={14} f>
              {`${2 * n + 2} cadeiras`}
            </Tx>
          </g>
        );
      })}
    </Folha>
  );
}

export function DiagonalEscura() {
  const c = 18;
  const X = [90, 214, 364];
  return (
    <Folha h={138} r="Quadrados de lado 3, 4 e 5, cada um com a diagonal escura">
      {[3, 4, 5].map((n, k) => (
        <g key={n}>
          <rect x={X[k] + 2.6} y={104 - n * c + 2.6} width={n * c} height={n * c} fill={cor.sombra} />
          {Array.from({ length: n * n }, (_, i) => {
            const a = i % n;
            const b = Math.floor(i / n);
            return <rect key={i} x={X[k] + a * c} y={104 - (n - b) * c} width={c} height={c} fill={a === b ? cor.tinta : cor.papel} stroke={cor.tinta} strokeWidth={1.1} />;
          })}
          <Tx x={X[k] + (n * c) / 2} y={125} s={13} f>
            {`lado ${n}`}
          </Tx>
        </g>
      ))}
    </Folha>
  );
}
