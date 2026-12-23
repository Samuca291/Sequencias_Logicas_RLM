import { Arco, Caixa, Chave, Fila, Folha, Pos, Seta, Traco, Tx, cor } from "./svg";

/* Figuras dos padrões de número: pulos em bloco, tabelas e passos que antes ficavam só no texto. */

/* ------------------------------ peças ------------------------------ */

type LinhaTab = null | { t?: string; v: (string | number)[]; n?: string; alvo?: number[] };

/** Números escritos em linhas. Em cima, quanto cada coluna soma; à direita, um comentário por linha. */
export function EmLinhas({ cab, l, r, w = 64, nota }: { cab?: string[]; l: LinhaTab[]; r: string; w?: number; nota?: string }) {
  const k = Math.max(...l.map((x) => x?.v.length ?? 0));
  const comNota = l.some((x) => x?.n);
  const x0 = Math.round((560 - k * w) / 40) * 20 - (comNota ? 20 : 0);
  const y0 = cab || nota ? 26 : 12;
  return (
    <Folha h={y0 + l.length * 33 + 6} r={r}>
      {cab?.map((t, j) => (
        <Tx key={j} x={x0 + (j + 0.5) * w} y={18} s={13.5} c={cor.verm} f>
          {t}
        </Tx>
      ))}
      {nota && (
        <Tx x={x0 + k * w + 18} y={18} a="start" s={13} c={cor.azul} f>
          {nota}
        </Tx>
      )}
      {l.map((linha, i) => {
        const y = y0 + i * 33;
        if (!linha)
          return (
            <Tx key={i} x={x0 + (k * w) / 2} y={y + 18} s={18} f>
              …
            </Tx>
          );
        return (
          <g key={i}>
            {linha.t && (
              <Tx x={x0 - 16} y={y + 20} a="end" s={13} b={400} f>
                {linha.t}
              </Tx>
            )}
            {linha.v.map((v, j) => (
              <Caixa key={j} x={x0 + j * w} y={y} w={w} h={30} t={v} s={15} e={linha.alvo?.includes(j) ? "alvo" : "normal"} />
            ))}
            {linha.n && (
              <Tx x={x0 + k * w + 18} y={y + 20} a="start" s={13} c={cor.azul} f>
                {linha.n}
              </Tx>
            )}
          </g>
        );
      })}
    </Folha>
  );
}

/** Uma operação dentro da pílula vermelha. */
function Pilula({ x, y, w = 64, t }: { x: number; y: number; w?: number; t: string }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 15} width={w} height={30} rx={15} fill={cor.papel} stroke={cor.verm} strokeWidth={1.7} />
      <Tx x={x} y={y + 5} s={14} c={cor.verm}>
        {t}
      </Tx>
    </g>
  );
}

/* ------------------------------ resto ------------------------------ */

export function TiraPedacos() {
  const v = ["2.026", "626", "66", "3"];
  const o: [string, string][] = [
    ["-1.400", "7 * 200"],
    ["-560", "7 * 80"],
    ["-63", "7 * 9"],
  ];
  const x = (i: number) => 24 + i * 152;
  return (
    <Folha h={128} r="De 2026 saem 1400, depois 560, depois 63, todos múltiplos de 7. Sobra 3, que é o resto">
      {v.map((t, i) => (
        <Caixa key={t} x={x(i)} y={24} w={56} t={t} s={15.5} e={i === 3 ? "alvo" : "normal"} />
      ))}
      {o.map(([a, b], i) => (
        <g key={a}>
          <Seta x1={x(i) + 58} y1={44} x2={x(i + 1) - 2} y2={44} e={1.4} />
          <Pilula x={x(i) + 104} y={44} w={68} t={a} />
          <Tx x={x(i) + 104} y={80} s={13} c={cor.verm} f>
            {b}
          </Tx>
        </g>
      ))}
      <Tx x={x(3) + 28} y={84} s={13} f>
        o resto
      </Tx>
      <Tx x={260} y={112} s={13} b={400} f>
        tirar grupos completos de 7 não mexe no que sobra
      </Tx>
    </Folha>
  );
}

/* ------------------------------ PA ------------------------------ */

/** O total de cada semana e a linha dos 500. */
export function Total500() {
  const d = [55, 60, 65, 70];
  const u = 0.3;
  const base = 190;
  let tot = 270;
  return (
    <Folha h={226} r="Totais guardados: 325 na 10ª semana, 385 na 11ª, 450 na 12ª e 520 na 13ª, que é a primeira a passar da linha dos 500">
      <Traco d={`M96 ${base - 150}H520`} c={cor.azul} e={2} tr="5 4" />
      {d.map((n, i) => {
        const antes = tot;
        tot += n;
        const x = 124 + i * 96;
        return (
          <g key={n}>
            <rect x={x} y={base - antes * u} width={60} height={antes * u} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.6} />
            <rect x={x} y={base - tot * u} width={60} height={n * u} fill={cor.marca} stroke={cor.tinta} strokeWidth={1.6} />
            <Tx x={x + 30} y={base - antes * u - (n * u) / 2 + 4.5} s={12.5}>
              {`+${n}`}
            </Tx>
            <Tx x={x + 30} y={base - 34} s={16}>
              {tot}
            </Tx>
            <Pos x={x + 30} y={base + 18} n={10 + i} cheio={i === 3} />
          </g>
        );
      })}
      <Tx x={88} y={base - 145} a="end" s={14} c={cor.azul} f>
        500
      </Tx>
      <Tx x={104} y={base - 34} a="end" s={13} b={400} f>
        total
      </Tx>
      <Tx x={104} y={base + 23} a="end" s={13} c={cor.azul} f>
        semana
      </Tx>
    </Folha>
  );
}

/* ------------------------------ PG ------------------------------ */

export function SinalPelaPosicao() {
  return (
    <Folha h={156} r="PG 1, menos 2, 4, menos 8, 16, menos 32. As posições ímpares são positivas e as pares, negativas">
      <Fila t={[1, -2, 4, -8, 16, -32]} s={Array(5).fill("*(-2)")} x={48} y={44} w={44} g={40} escuras={[1, 3, 5]} ha={18} />
      <Caixa x={96} y={124} w={16} h={16} />
      <Tx x={120} y={137} a="start" s={13} f>
        posição ímpar: positivo
      </Tx>
      <Caixa x={312} y={124} w={16} h={16} e="escura" />
      <Tx x={336} y={137} a="start" s={13} f>
        posição par: negativo
      </Tx>
    </Folha>
  );
}

/** Entre que potências de 2 cai o 333. */
export function PotenciaPassa() {
  const x = (i: number) => 62 + i * 96;
  return (
    <Folha h={134} r="Potências de 2: 64, 128 e 256 ficam abaixo de 333; 512 é a primeira que passa">
      {[6, 7, 8, 9, 10].map((e, i) => (
        <g key={e}>
          <Tx x={x(i) + 26} y={26} s={15} f>
            {`2^{${e}}`}
          </Tx>
          <Caixa x={x(i)} y={38} w={52} t={(2 ** e).toLocaleString("pt-BR")} s={15.5} e={e === 9 ? "alvo" : i < 3 ? "clara" : "normal"} />
        </g>
      ))}
      <Traco d="M328 32V90" c={cor.azul} e={2.4} />
      <Tx x={328} y={26} s={13.5} c={cor.azul} f>
        333
      </Tx>
      <Chave x1={62} x2={306} y={96} t="ainda não chegam a 333" />
      <Tx x={376} y={113} s={13} c={cor.verm} f>
        9 pulos: passou
      </Tx>
    </Folha>
  );
}

/* ------------------------------ pulos em bloco ------------------------------ */

export function PulosEmBloco() {
  const cx = (i: number) => 28 + i * 72;
  return (
    <Folha h={160} r="4, 7, 8, 13, 16, 17, 22: os pulos são mais 3, mais 1, mais 5 e voltam na mesma ordem. A cada três pulos a fila sobe 9">
      <Fila t={[4, 7, 8, 13, 16, 17, 22, "…"]} s={["+3", "+1", "+5", "+3", "+1", "+5", null]} x={6} y={40} w={44} g={28} alvo={[0, 3, 6]} ha={18} />
      <Chave x1={cx(0)} x2={cx(3) - 4} y={122} c={cor.verm} t="um bloco: 3 + 1 + 5 = 9" />
      <Chave x1={cx(3) + 4} x2={cx(6)} y={122} c={cor.verm} t="outro bloco: 9" />
    </Folha>
  );
}

/** Do 1º ao 50º termo: 16 blocos inteiros e um pulo solto. */
export function VoltasMaisResto() {
  return (
    <Folha h={128} r="Do 1º termo, 4, ao 50º são 49 pulos: 16 blocos que somam 144 e mais um pulo de 3. O 50º termo é 151">
      <Tx x={41} y={22} s={13} b={400} f>
        1º termo
      </Tx>
      <Caixa x={16} y={32} w={50} t={4} />
      <rect x={76} y={32} width={330} height={40} fill={cor.papel} stroke={cor.verm} strokeWidth={1.7} />
      {Array.from({ length: 15 }, (_, i) => (
        <Traco key={i} d={`M${76 + ((i + 1) * 330) / 16} 32v40`} c={cor.verm} e={0.7} />
      ))}
      <Tx x={241} y={57} s={15} c={cor.verm} f>
        16 blocos de +9 = +144
      </Tx>
      <rect x={406} y={32} width={54} height={40} fill={cor.papel} stroke={cor.verm} strokeWidth={1.7} />
      <Tx x={433} y={57} s={15} c={cor.verm}>
        +3
      </Tx>
      <Seta x1={462} y1={52} x2={486} y2={52} />
      <Caixa x={488} y={32} w={56} t={151} e="alvo" />
      <Tx x={516} y={22} s={13} b={400} f>
        50º termo
      </Tx>
      <Chave x1={78} x2={404} y={84} c={cor.verm} t="48 pulos" />
      <Chave x1={409} x2={460} y={84} c={cor.verm} t="1 pulo" />
    </Folha>
  );
}

/* ------------------------------ outras sequências ------------------------------ */

/** Na soma dos anteriores, voltar é subtrair. */
export function VoltaSoma() {
  const cx = (i: number) => 60 + i * 88;
  const conta = ["7 - 5", "12 - 7", "19 - 12", "31 - 19"];
  return (
    <Folha h={146} r="Do 19 e do 31 eu volto: 31 menos 19 dá 12, 19 menos 12 dá 7, 12 menos 7 dá 5 e 7 menos 5 dá 2">
      <Fila t={[2, 5, 7, 12, 19, 31]} x={38} y={42} w={44} g={44} vazias={[0, 1, 2, 3]} />
      {conta.map((t, i) => (
        <g key={t}>
          <Arco x1={cx(i + 1) - 3} x2={cx(i) + 3} y={39} h={15} />
          <Tx x={cx(i)} y={134} s={13} c={cor.verm} f>
            {t}
          </Tx>
        </g>
      ))}
      <Tx x={cx(4) + 44} y={134} s={13} b={400} f>
        os dois que foram dados
      </Tx>
    </Folha>
  );
}

/** As mesmas operações em ordem trocada. */
export function DuasOrdens() {
  const linha = (y: number, frase: string, v: number[], o: string[]) => (
    <g key={frase}>
      <Tx x={90} y={y - 10} a="start" s={13.5} f>
        {frase}
      </Tx>
      {v.map((n, i) => (
        <Caixa key={i} x={90 + i * 160} y={y} w={56} t={n} e={i === 2 ? "alvo" : "normal"} />
      ))}
      {o.map((t, i) => (
        <g key={i}>
          <Seta x1={90 + i * 160 + 58} y1={y + 20} x2={90 + (i + 1) * 160 - 2} y2={y + 20} e={1.4} />
          <Pilula x={90 + i * 160 + 107} y={y + 20} t={t} />
        </g>
      ))}
    </g>
  );
  return (
    <Folha h={184} r="Saindo de 5: o dobro do anterior, menos 3, passa por 10 e chega a 7. O dobro da diferença entre o anterior e 3 passa por 2 e chega a 4">
      {linha(36, "o dobro do anterior, menos 3", [5, 10, 7], ["*2", "-3"])}
      {linha(126, "o dobro da diferença entre o anterior e 3", [5, 2, 4], ["-3", "*2"])}
    </Folha>
  );
}

export function TesteEscondido() {
  return (
    <Folha h={150} r="56 e 55 tiraram 1; 54, 18 e 6, que são múltiplos de 3, foram divididos por 3; o 2 tirou 1">
      <Fila t={[56, 55, 54, 18, 6, 2, 1]} s={["-1", "-1", "÷3", "÷3", "÷3", "-1"]} x={30} y={40} w={44} g={32} alvo={[2, 3, 4]} ha={18} />
      <Chave x1={30} x2={150} y={116} t="tirou 1" />
      <Chave x1={182} x2={378} y={116} c={cor.verm} t="múltiplos de 3: dividiu por 3" />
      <Chave x1={410} x2={454} y={116} t="tirou 1" />
    </Folha>
  );
}

/** Quadrado mais um ponto, menos um ponto e mais uma coluna, todos com n = 4. */
export function QuaseQuadrados() {
  const c = 17;
  const X = [62, 249, 430];
  const ponto = (x: number, y: number, novo: boolean, some: boolean, k: string) => <circle key={k} cx={x} cy={y} r={6} fill={novo ? cor.tinta : cor.papel} stroke={some ? cor.verm : cor.tinta} strokeWidth={1.4} strokeDasharray={some ? "2.5 2.5" : undefined} />;
  const leg: [number, string, string][] = [
    [96, "16 + 1 = 17", "n * n + 1"],
    [275, "16 - 1 = 15", "n * n - 1"],
    [464, "4 * 5 = 20", "n * (n + 1)"],
  ];
  return (
    <Folha h={148} r="Na posição 4: um quadrado de 16 pontos com mais 1 dá 17; com menos 1 dá 15; com mais uma coluna de 4 dá 20, que é 4 vezes 5">
      {X.map((x0, p) => (
        <g key={p}>
          {Array.from({ length: 16 }, (_, i) => ponto(x0 + (i % 4) * c, 26 + Math.floor(i / 4) * c, false, p === 1 && i === 3, `${i}`))}
          {p === 0 && ponto(x0 + 4 * c, 26 + 3 * c, true, false, "a")}
          {p === 2 && [0, 1, 2, 3].map((j) => ponto(x0 + 4 * c, 26 + j * c, true, false, `c${j}`))}
        </g>
      ))}
      {leg.map(([x, a, b]) => (
        <g key={a}>
          <Tx x={x} y={110} s={15} f>
            {a}
          </Tx>
          <Tx x={x} y={132} s={13} c={cor.verm} f>
            {b}
          </Tx>
        </g>
      ))}
    </Folha>
  );
}

const PRIMOS = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];

export function Crivo() {
  return (
    <Folha h={154} r="Os números de 1 a 30. Ficam os primos: 2, 3, 5, 7, 11, 13, 17, 19, 23 e 29. Os outros estão riscados porque têm mais de dois divisores, e o 1 fica de fora porque só tem um">
      {Array.from({ length: 30 }, (_, i) => {
        const n = i + 1;
        const x = 30 + (i % 10) * 50;
        const y = 10 + Math.floor(i / 10) * 38;
        const p = PRIMOS.includes(n);
        return (
          <g key={n}>
            <Caixa x={x + 2} y={y} w={46} h={32} t={n} s={15} e={p ? "alvo" : n === 1 ? "vazia" : "clara"} />
            {!p && n > 1 && <Traco d={`M${x + 8} ${y + 27}L${x + 42} ${y + 5}`} c={cor.verm} e={1.5} />}
          </g>
        );
      })}
      <Tx x={280} y={144} s={13} f>
        riscado: tem outro divisor além do 1 e dele mesmo
      </Tx>
    </Folha>
  );
}

/** Quando o denominador também anda: uma PA em cima e outra embaixo. */
export function NumeradorDenominador() {
  const cx = (i: number) => 120 + i * 80;
  return (
    <Folha h={204} r="Frações 1 terço, 2 quintos, 3 sétimos e 4 nonos. Em cima soma 1, embaixo soma 2. A décima é 10 sobre 21">
      <Fila t={[1, 2, 3, 4, "…", 10]} s={["+1", "+1", "+1", null, null]} x={100} y={40} pos={false} alvo={[5]} ha={16} />
      <Fila t={[3, 5, 7, 9, "…", 21]} x={100} y={96} pos={false} alvo={[5]} />
      {[0, 1, 2, 3, 5].map((i) => (
        <g key={i}>
          <Traco d={`M${cx(i) - 26} 88h52`} e={2.4} />
          <Pos x={cx(i)} y={186} n={i === 5 ? 10 : i + 1} />
        </g>
      ))}
      {[0, 1, 2].map((i) => (
        <Arco key={i} x1={cx(i) + 3} x2={cx(i + 1) - 3} y={139} h={16} t="+2" baixo />
      ))}
      <Tx x={84} y={65} a="end" s={13} f>
        em cima
      </Tx>
      <Tx x={84} y={121} a="end" s={13} f>
        embaixo
      </Tx>
    </Folha>
  );
}

/** Cada termo descreve o anterior: 1211 lido em voz alta vira 111221. */
export function LeOAnterior() {
  const g: [number, number[], string, number[]][] = [
    [170, [1], "um 1", [1, 1]],
    [280, [2], "um 2", [1, 2]],
    [400, [1, 1], "dois 1", [2, 1]],
  ];
  return (
    <Folha h={172} r="1211 lido em voz alta: um 1, um 2, dois 1. Escrevendo os números, sai 111221">
      {g.map(([x, de, t, para]) => (
        <g key={t}>
          {de.map((n, i) => (
            <Caixa key={i} x={x - de.length * 20 + i * 40} y={16} t={n} />
          ))}
          <Seta x1={x} y1={60} x2={x} y2={114} c={cor.verm} e={1.3} />
          <Tx x={x} y={90} s={14} c={cor.verm} f>
            {t}
          </Tx>
          {para.map((n, i) => (
            <Caixa key={i} x={x - 40 + i * 40} y={118} t={n} e="alvo" />
          ))}
        </g>
      ))}
      <Tx x={112} y={41} a="end" s={13} f>
        o termo
      </Tx>
      <Tx x={112} y={143} a="end" s={13} f>
        o seguinte
      </Tx>
    </Folha>
  );
}

/* ------------------------------ tabelas ------------------------------ */

/** 1 na primeira linha, 2 e 3 na segunda, 4, 5 e 6 na terceira. */
export function TrianguloNumeros() {
  const L: (null | [string, (number | string)[], string])[] = [
    ["1ª linha", [1], "1"],
    ["2ª linha", [2, 3], "1 + 2 = 3"],
    ["3ª linha", [4, 5, 6], "1 + 2 + 3 = 6"],
    ["4ª linha", [7, 8, 9, 10], "1 + 2 + 3 + 4 = 10"],
    null,
    ["11ª linha", [56, 57, "…", 66], "1 + 2 + … + 11 = 66"],
    ["12ª linha", [67, 68, 69, 70, "…"], "66 + 4 = 70"],
  ];
  return (
    <Folha h={256} r="Linhas que crescem um número por vez. O último da 4ª linha é 10, o da 11ª é 66, e o 4º número da 12ª é 70">
      <Tx x={364} y={18} a="start" s={13} c={cor.azul} f>
        o último da linha
      </Tx>
      {L.map((l, i) => {
        const y = 26 + i * 32;
        if (!l)
          return (
            <Tx key={i} x={200} y={y + 18} s={18} f>
              …
            </Tx>
          );
        return (
          <g key={i}>
            <Tx x={104} y={y + 19} a="end" s={13} b={400} f>
              {l[0]}
            </Tx>
            {l[1].map((v, k) =>
              v === "…" ? (
                <Tx key={k} x={120 + k * 44 + 22} y={y + 18} s={17} f>
                  …
                </Tx>
              ) : (
                <Caixa key={k} x={120 + k * 44} y={y} w={44} h={28} t={v} s={14.5} e={v === 70 ? "alvo" : i < 6 && k === l[1].length - 1 ? "clara" : "normal"} />
              ),
            )}
            <Tx x={364} y={y + 19} a="start" s={13} c={i === 6 ? cor.verm : cor.azul} f>
              {l[2]}
            </Tx>
          </g>
        );
      })}
    </Folha>
  );
}

/* ------------------------------ conferência ------------------------------ */

/** As cinco alternativas de 2025 separadas pelo resto na divisão por 3. */
export function QuemPassa() {
  const col: [string, string, number[], boolean][] = [
    ["resto 1", "coluna dos pares", [292, 295, 301], true],
    ["resto 2", "coluna de ímpares", [323], false],
    ["resto 0", "coluna de ímpares", [312], false],
  ];
  return (
    <Folha h={126} r="292, 295 e 301 deixam resto 1 e continuam. 323 deixa resto 2 e 312 deixa resto 0: os dois saem, pois essas colunas só têm ímpares">
      {col.map(([a, b, v, passa], i) => {
        const m = 112 + i * 178 + (i ? 12 : 0);
        return (
          <g key={a}>
            <Tx x={m} y={26} s={15} c={passa ? cor.tinta : cor.verm} f>
              {a}
            </Tx>
            <Tx x={m} y={45} s={13} b={400} f>
              {b}
            </Tx>
            {v.map((n, k) => {
              const x = m - (v.length * 58) / 2 + k * 58 + 3;
              return (
                <g key={n}>
                  <Caixa x={x} y={58} w={52} h={36} t={n} s={15} e={passa ? "normal" : "clara"} />
                  {!passa && <Traco d={`M${x - 4} 96L${x + 56} 56`} c={cor.verm} e={1.8} />}
                </g>
              );
            })}
            <Tx x={m} y={116} s={13} c={passa ? cor.tinta : cor.verm} f>
              {passa ? "continuam" : "sai"}
            </Tx>
          </g>
        );
      })}
    </Folha>
  );
}
