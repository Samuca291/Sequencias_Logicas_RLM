import { Arco, Caixa, Chave, Fila, Folha, Pos, Seta, Tx, cor } from "./svg";

/* Figuras redesenhadas das provas de 2014 e 2015, das questões de outros cargos e do treino. */

const CINZA = "#a9afbc";

/* ------------------------------ 2014, malha ------------------------------ */

function Malha({ x, y, c, n }: { x: number; y: number; c: number; n: number }) {
  const col = 2 * n + 1;
  return (
    <g>
      {Array.from({ length: col * 3 }, (_, i) => {
        const a = i % col;
        const b = Math.floor(i / col);
        return <rect key={i} x={x + a * c} y={y + b * c} width={c} height={c} fill={b === 1 && a % 2 ? cor.tinta : cor.papel} stroke={cor.tinta} strokeWidth={1.1} />;
      })}
    </g>
  );
}

export function MalhaTres() {
  const X = [76, 192, 348];
  return (
    <Folha h={98} lisa r="Três figuras em malha de 3 linhas. A primeira tem 3 colunas e 1 quadradinho preto, a segunda tem 5 colunas e 2 pretos, a terceira tem 7 colunas e 3 pretos">
      {[1, 2, 3].map((n, k) => (
        <g key={n}>
          <Malha x={X[k]} y={8} c={20} n={n} />
          <Tx x={X[k] + (2 * n + 1) * 10} y={90} s={13} b={400}>
            {`Figura ${n}`}
          </Tx>
        </g>
      ))}
    </Folha>
  );
}

/** De onde vem o +5 e a conta direta da figura 18. */
export function MalhaConta() {
  const c = 28;
  const x = 34;
  const y = 40;
  const g = [
    [0, 3],
    [3, 2],
    [5, 2],
  ];
  return (
    <Folha h={156} r="Na figura 3, as três primeiras colunas têm 8 brancos, e cada par de colunas que entra traz 5 brancos e 1 preto. Na figura 18 são 37 colunas e 111 quadradinhos; menos 18 pretos, 93 brancos">
      <Malha x={x} y={y} c={c} n={3} />
      {g.map(([a, w], i) => (
        <g key={i}>
          <rect x={x + a * c + 1.5} y={y + 1.5} width={w * c - 3} height={3 * c - 3} fill="none" stroke={i ? cor.verm : cor.azul} strokeWidth={3} />
          <Tx x={x + (a + w / 2) * c} y={y - 10} s={14} c={i ? cor.verm : cor.azul} f>
            {i ? "+5" : "8 brancos"}
          </Tx>
        </g>
      ))}
      <Tx x={x + 3.5 * c} y={y + 3 * c + 20} s={13} b={400} f>
        figura 3
      </Tx>
      <Tx x={292} y={46} a="start" s={13} b={400} f>
        na figura 18, contando tudo:
      </Tx>
      <Tx x={292} y={72} a="start" s={14.5} f>
        2 * 18 + 1 = 37 colunas
      </Tx>
      <Tx x={292} y={98} a="start" s={14.5} f>
        37 * 3 = 111 quadradinhos
      </Tx>
      <Tx x={292} y={124} a="start" s={14.5} f={cor.marca}>
        111 - 18 = 93 brancos
      </Tx>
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
    <Folha h={224} r="Uma linha por dezena: 10 e 11; 20 a 22; 30 a 33; até 70 a 77 são 35 números. Na linha do 80, o terceiro é 82, na posição 38">
      <Tx x={92} y={17} a="end" s={12.5} b={400} f>
        tamanho
      </Tx>
      <Tx x={446} y={17} a="start" s={12.5} b={400} f>
        até aqui
      </Tx>
      {L.map((d, i) => {
        const y = 26 + i * 33;
        if (d == null)
          return (
            <Tx key={i} x={250} y={y + 18} s={18} f>
              …
            </Tx>
          );
        return (
          <g key={d}>
            <Tx x={92} y={y + 19} a="end" s={13} f>
              {`${d + 1} números`}
            </Tx>
            {Array.from({ length: d + 1 }, (_, k) => (
              <Caixa key={k} x={106 + k * 36} y={y} w={36} h={28} t={d * 10 + k} s={14} e={d === 8 && k === 2 ? "alvo" : "normal"} />
            ))}
            <Tx x={446} y={y + 19} a="start" s={13} c={cor.azul} f>
              {nota[d]}
            </Tx>
          </g>
        );
      })}
    </Folha>
  );
}

/** 1, 3 / 1, 1, 6 / 1, 1, 1, 9: cada múltiplo de 3 fecha um bloco. */
export function EscadaMarcas() {
  const L: (number | null)[] = [1, 2, 3, 4, null, 9];
  return (
    <Folha h={224} r="Cada bloco termina em um múltiplo de 3 e tem um número a mais que o anterior. O 9º bloco tem nove números 1 e o 27, que ocupa a posição 54">
      <Tx x={446} y={17} a="start" s={12.5} b={400} f>
        até aqui
      </Tx>
      {L.map((k, i) => {
        const y = 26 + i * 33;
        if (k == null)
          return (
            <Tx key={i} x={250} y={y + 18} s={18} f>
              …
            </Tx>
          );
        return (
          <g key={k}>
            <Tx x={100} y={y + 19} a="end" s={13} f>
              {`${k}º bloco`}
            </Tx>
            {Array.from({ length: k + 1 }, (_, j) => (
              <Caixa key={j} x={116 + j * 31} y={y} w={31} h={28} t={j === k ? 3 * k : 1} s={14} e={j === k ? (k === 9 ? "alvo" : "escura") : "normal"} />
            ))}
            <Tx x={446} y={y + 19} a="start" s={13} c={cor.azul} f>
              {`${ate(k)}ª posição`}
            </Tx>
          </g>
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
      <path d={"M" + p.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join("L") + "Z"} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.4} />
      {branco != null && <circle cx={p[branco - 1][0]} cy={p[branco - 1][1]} r={r} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.5} />}
      {preto != null && <circle cx={p[preto - 1][0]} cy={p[preto - 1][1]} r={r} fill={cor.tinta} stroke={cor.tinta} strokeWidth={1.5} />}
    </g>
  );
}

export function CruzCinco() {
  const alt: [number, number][] = [[9, 6], [11, 4], [10, 8], [8, 2], [7, 10]];
  return (
    <Folha h={196} lisa r="Cinco cruzes com um ponto preto e um branco. O preto anda um canto por figura e o branco anda dois, no sentido anti-horário. Embaixo, as cinco alternativas">
      {[0, 1, 2, 3, 4].map((k) => (
        <g key={k}>
          <Cruz x={28 + k * 111} y={12} S={58} preto={1 + k} branco={2 + 2 * k} />
          <Tx x={57 + k * 111} y={94} s={12} b={400}>
            {`${k + 1}ª`}
          </Tx>
        </g>
      ))}
      {alt.map(([p, b], i) => (
        <g key={i}>
          <Tx x={24 + i * 111} y={160} s={13.5}>
            {`(${"ABCDE"[i]})`}
          </Tx>
          <Cruz x={44 + i * 111} y={128} S={54} preto={p} branco={b} />
        </g>
      ))}
    </Folha>
  );
}

/** Os cantos numerados e a 10ª figura pronta. */
export function CruzNumerada() {
  const S = 128;
  return (
    <Folha h={204} r="Os 12 cantos da cruz numerados no sentido anti-horário. Na 10ª figura, o ponto preto está no canto 10 e o branco no canto 8">
      <Cruz x={70} y={22} S={S} />
      {cantos(S).map(([a, b], i) => (
        <Pos key={i} x={70 + a} y={22 + b} n={i + 1} />
      ))}
      <Tx x={134} y={186} s={13} f>
        12 cantos, no sentido dos pontos
      </Tx>
      <Seta x1={246} y1={86} x2={318} y2={86} />
      <Tx x={282} y={76} s={13} c={cor.verm} f>
        9 pulos
      </Tx>
      <Cruz x={362} y={22} S={S} preto={10} branco={8} r={9} />
      <Tx x={362 + S + 16} y={22 + 0.76 * S + 5} a="start" s={13} c={cor.azul} f>
        10
      </Tx>
      <Tx x={362 + 0.76 * S + 16} y={22 + S + 7} a="start" s={13} c={cor.azul} f>
        8
      </Tx>
      <Tx x={426} y={186} s={13} f>
        a 10ª figura
      </Tx>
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
      <path d={`M${[0, 1, 2, 3, 4].map(p).join("L")}Z`} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.3} strokeLinejoin="round" />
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
    <Folha h={204} lisa r="Cinco pentágonos com um triângulo cinza que muda de lugar: em cima à esquerda, em cima à direita, à direita embaixo, embaixo e à esquerda embaixo. Na segunda linha, as cinco alternativas">
      {[1, 2, 3, 4, 5].map((k, i) => (
        <g key={k}>
          <Penta x={58 + i * 111} y={42} R={36} t={[k]} />
          <Tx x={58 + i * 111} y={94} s={12} b={400}>
            {`Transparência ${k}`}
          </Tx>
        </g>
      ))}
      {alt.map((t, i) => (
        <g key={i}>
          <Tx x={22 + i * 111} y={162} s={13.5}>
            {`(${"ABCDE"[i]})`}
          </Tx>
          <Penta x={70 + i * 111} y={160} R={33} t={t} />
        </g>
      ))}
    </Folha>
  );
}

export function SobrepoeTransparencias() {
  const it: [string, number[]][] = [
    ["113: igual à 3", [3]],
    ["206: igual à 1", [1]],
    ["as duas juntas", [1, 3]],
  ];
  return (
    <Folha h={134} r="O triângulo da transparência 3, à direita embaixo, e o da transparência 1, em cima à esquerda, aparecem juntos">
      {it.map(([t, v], i) => (
        <g key={t}>
          <Penta x={100 + i * 180} y={56} R={44} t={v} />
          <Tx x={100 + i * 180} y={122} s={13} f>
            {t}
          </Tx>
          {i < 2 && (
            <Tx x={190 + i * 180} y={62} s={20} f>
              {i ? "=" : "+"}
            </Tx>
          )}
        </g>
      ))}
    </Folha>
  );
}

/* ------------------------------ 2015, Estatístico ------------------------------ */

export function SaltosVinte() {
  const p = [7, 10, 1, 2, 7, 10, 1, 2, 7, 10];
  const x = (i: number) => 40 + i * 48;
  const g: [number, number, string][] = [
    [0, 2, "17"],
    [2, 6, "um bloco: 20"],
    [6, 10, "outro bloco: 20"],
  ];
  return (
    <Folha h={226} r="O bloco de pulos mais 1, mais 2, mais 7, mais 10 soma 20. Do 343º ao 353º há 10 pulos: mais 7 e mais 10, que somam 17, e dois blocos de 20">
      <Fila t={[12, 13, 15, 22, 32]} s={["+1", "+2", "+7", "+10"]} x={100} y={36} pos={false} alvo={[0, 4]} ha={16} />
      <Chave x1={120} x2={440} y={86} c={cor.verm} t="um bloco de pulos soma 20" />
      {p.map((v, i) => (
        <Arco key={i} x1={x(i) + 4} x2={x(i + 1) - 4} y={156} h={14} t={`+${v}`} s={12} />
      ))}
      {Array.from({ length: 11 }, (_, i) => (
        <Pos key={i} x={x(i)} y={170} n={343 + i} cheio={i === 0 || i === 10} />
      ))}
      {g.map(([a, b, t]) => (
        <Chave key={t} x1={x(a) + 4} x2={x(b) - 4} y={194} c={cor.verm} t={t} />
      ))}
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
            <path d={"M" + v.map(([a, b]) => `${(x + a * R).toFixed(1)} ${(y + b * R).toFixed(1)}`).join("L") + "Z"} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.6} />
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
  const cad = (x: number, cy: number, k: string) => <rect key={k} x={x - 7} y={cy - 7} width={14} height={14} rx={4} fill={cor.tinta} />;
  return (
    <Folha h={142} r="Uma mesa com 4 cadeiras, duas mesas encostadas com 6 e três mesas encostadas com 8">
      {[1, 2, 3].map((n, k) => {
        const x = X[k];
        return (
          <g key={n}>
            {Array.from({ length: n }, (_, i) => (
              <g key={i}>
                <rect x={x + i * L} y={y} width={L} height={L} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.6} />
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
