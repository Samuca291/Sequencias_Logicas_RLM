import type { ReactNode } from "react";
import { Arco, Caixa, Chave, Fila, Folha, Forma, Pos, Seta, Traco, Tx, cor, medir, type NomeForma } from "./svg";

/* Figuras usadas em mais de uma parte ou que explicam um passo escondido. */

/* ------------------------------ prova ------------------------------ */

export function Prova70() {
  const c = 16;
  const x = (n: number) => ((n - 1) % 35) * c;
  return (
    <Folha h={114} lisa r="As 70 questões da prova. As de 64 a 70 são de Raciocínio Lógico, e entre elas a 65 e a 69 eram de sequência em 2025">
      {Array.from({ length: 70 }, (_, i) => i + 1).map((n) => {
        const rl = n >= 64;
        const seq = n === 65 || n === 69;
        return <rect key={n} x={x(n)} y={n <= 35 ? 26 : 46} width={c} height={18} fill={seq ? cor.tinta : rl ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.1} />;
      })}
      <Tx x={0} y={16} a="start" s={13}>
        70 questões
      </Tx>
      <Chave x1={x(64)} x2={x(70) + c} y={72} />
      <Tx x={560} y={90} a="end" s={13}>
        7 de Raciocínio Lógico
      </Tx>
      <Tx x={560} y={108} a="end" s={13} b={400}>
        as duas escuras, a 65 e a 69, eram de sequência
      </Tx>
    </Folha>
  );
}

export function Incidencia() {
  const l: [string, number, number][] = [
    ["2025", 7, 2],
    ["2024, capital", 10, 3],
    ["2024, interior", 10, 2],
    ["2023, capital", 10, 3],
    ["2023, Grande SP", 10, 2],
    ["2021", 10, 3],
    ["2018, interior", 10, 2],
    ["2017", 10, 2],
    ["2015", 10, 2],
    ["2014", 10, 3],
  ];
  return (
    <Folha h={276} lisa r="Questões de sequência em cada prova, dentro de Raciocínio Lógico: 2 em 2025, 3 e 2 em 2024, 3 e 2 em 2023, 3 em 2021, 2 em 2018, 2 em 2017, 2 em 2015 e 3 em 2014">
      {l.map(([t, tot, s], i) => {
        const y = 6 + i * 27;
        return (
          <g key={t}>
            <Tx x={134} y={y + 15} a="end" s={13.5} b={400}>
              {t}
            </Tx>
            {Array.from({ length: tot }, (_, k) => (
              <rect key={k} x={148 + k * 30} y={y} width={26} height={20} fill={k < s ? cor.tinta : cor.papel} stroke={cor.tinta} strokeWidth={1.3} />
            ))}
            <Tx x={462} y={y + 15} a="start" s={13.5}>
              {`${s} de ${tot}`}
            </Tx>
          </g>
        );
      })}
    </Folha>
  );
}

/* ------------------------------ máquinas ------------------------------ */

type Linha = { t: string; v: (string | number)[]; o: string[]; alvo?: number };

/** Uma conta por linha: o número entra na caixa, passa pela operação e sai na caixa seguinte. */
export function Esteira({ l, r }: { l: Linha[]; r: string }) {
  return (
    <Folha h={l.length * 80} r={r}>
      {l.map((linha, i) => {
        const y = 20 + i * 80;
        /* cada vão tem a largura da pílula que mora nele, para a etiqueta nunca cobrir uma caixa */
        const larg = linha.o.map((op) => Math.max(44, medir(op, 14) + 22));
        const folga = (560 - 90 - 20 - linha.v.length * 56 - larg.reduce((a, b) => a + b, 0)) / linha.o.length;
        const X = linha.v.map((_, j) => 90 + j * (56 + folga) + larg.slice(0, j).reduce((a, b) => a + b, 0));
        return (
          <g key={i}>
            {linha.t.split("|").map((t, j) => (
              <Tx key={j} x={78} y={y + 17 + j * 17} a="end" s={13} f>
                {t}
              </Tx>
            ))}
            {linha.o.map((op, j) => {
              const w = larg[j];
              const m = X[j] + 56 + (folga + w) / 2;
              return (
                <g key={j}>
                  <Seta x1={X[j] + 58} y1={y + 20} x2={X[j + 1] - 2} y2={y + 20} e={1.4} />
                  <rect x={m - w / 2} y={y + 5} width={w} height={30} rx={15} fill={cor.papel} stroke={cor.verm} strokeWidth={1.7} />
                  <Tx x={m} y={y + 25} s={14} c={cor.verm}>
                    {op}
                  </Tx>
                </g>
              );
            })}
            {linha.v.map((v, j) => (
              <Caixa key={j} x={X[j]} y={y} w={56} t={v} s={16} e={j === linha.alvo ? "alvo" : "normal"} />
            ))}
          </g>
        );
      })}
    </Folha>
  );
}

/** Passar por todos ou ir direto. */
export function PassoOuDireto() {
  return (
    <Folha h={240} r="Com a regra em palavras, passo por 7, 9, 11 até chegar ao 23. Com a regra em n, a posição 10 leva direto ao 23">
      <Tx x={20} y={26} a="start" s={13.5} f>
        regra em palavras: “o anterior mais 2”
      </Tx>
      <Fila t={[5, 7, 9, 11, "…", 21, 23]} s={["+2", "+2", "+2", null, null, "+2"]} y={64} x={20} w={40} g={36} pos={[1, 2, 3, 4, null, 9, 10]} alvo={[6]} ha={16} />
      <Tx x={20} y={164} a="start" s={13.5} f>
        regra com n: a_n = 2n + 3
      </Tx>
      <Pos x={40} y={202} n={10} cheio />
      <Seta x1={56} y1={202} x2={472} y2={202} c={cor.verm} />
      <Tx x={264} y={207} s={14} c={cor.verm} f>
        2 * 10 + 3
      </Tx>
      <Caixa x={476} y={182} t={23} e="alvo" />
    </Folha>
  );
}

/* ------------------------------ PA ------------------------------ */

export function TermoZero() {
  return (
    <Folha h={160} r="Um pulo para trás do 3 dá menos 1, na posição zero. Dali até a posição n são n pulos de 4">
      <Fila t={[-1, 3, 7, 11, 15]} s={["+4", "+4", "+4", "+4"]} pos={[0, 1, 2, 3, 4]} vazias={[0]} alvo={[1]} />
      <Chave x1={120} x2={440} y={124} c={cor.verm} t="da posição 0 até a 4ª: 4 pulos, sem tirar 1" />
    </Folha>
  );
}

export function XisTermos() {
  const x = [70, 230, 390];
  return (
    <Folha h={200} r="As caixas x mais 1, 3x e 4x mais 2 viram 4, 9 e 14 quando x vale 3">
      {["x + 1", "3x", "4x + 2"].map((t, i) => (
        <g key={t}>
          <Caixa x={x[i]} y={40} w={100} t={t} e={i === 1 ? "alvo" : "normal"} />
          <Seta x1={x[i] + 50} y1={84} x2={x[i] + 50} y2={126} e={1.3} />
          <Caixa x={x[i]} y={130} w={100} t={[4, 9, 14][i]} e={i === 1 ? "alvo" : "normal"} />
        </g>
      ))}
      <Arco x1={172} x2={228} y={37} h={16} t="+r" />
      <Arco x1={332} x2={388} y={37} h={16} t="+r" />
      <Tx x={280} y={110} s={13} f>
        x = 3
      </Tx>
      <Tx x={200} y={155} s={14} c={cor.verm} f>
        +5
      </Tx>
      <Tx x={360} y={155} s={14} c={cor.verm} f>
        +5
      </Tx>
    </Folha>
  );
}

export function NivelaImpar() {
  const u = 8;
  const base = 160;
  const v = [4, 7, 10, 13, 16];
  return (
    <Folha h={200} r="Colunas 4, 7, 10, 13 e 16. O que passa do 10 completa o que falta, e viram cinco colunas de 10">
      {v.map((n, i) => {
        const x = 100 + i * 80;
        const m = Math.min(n, 10);
        return (
          <g key={n}>
            <rect x={x} y={base - m * u} width={40} height={m * u} fill={i === 2 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.6} />
            {n < 10 && <rect x={x} y={base - 10 * u} width={40} height={(10 - n) * u} fill={cor.papel} stroke={cor.verm} strokeWidth={1.7} strokeDasharray="4 3" />}
            {n > 10 && <rect x={x} y={base - n * u} width={40} height={(n - 10) * u} fill={cor.papel} stroke={cor.verm} strokeWidth={1.7} />}
            {n !== 10 && (
              <Tx x={x + 20} y={n < 10 ? base - (10 * u + n * u) / 2 + 5 : base - (10 * u + n * u) / 2 + 5} s={13} c={cor.verm}>
                {n < 10 ? `-${10 - n}` : `+${n - 10}`}
              </Tx>
            )}
            <Tx x={x + 20} y={180} s={16} f>
              {n}
            </Tx>
          </g>
        );
      })}
      <Traco d={`M84 ${base - 10 * u}H476`} tr="4 3" />
      <Tx x={484} y={base - 10 * u + 5} a="start" s={14} f>
        10
      </Tx>
    </Folha>
  );
}

export function Acumula() {
  const u = 6;
  const base = 160;
  const t = [5, 7, 9];
  return (
    <Folha h={200} r="S1 tem só o 5. S2 tem o 5 e o 7, total 12. S3 tem o 5, o 7 e o 9, total 21. A diferença entre dois acumulados é o termo novo">
      {[1, 2, 3].map((n, i) => {
        let y = base;
        const x = 60 + i * 160;
        const tot = t.slice(0, n).reduce((a, b) => a + b, 0);
        return (
          <g key={n}>
            {t.slice(0, n).map((v, k) => {
              y -= v * u;
              return (
                <g key={k}>
                  <rect x={x} y={y} width={70} height={v * u} fill={k === n - 1 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.6} />
                  <Tx x={x + 35} y={y + (v * u) / 2 + 5} s={15}>
                    {v}
                  </Tx>
                </g>
              );
            })}
            <Tx x={x + 35} y={182} s={15} f>
              {`S_${n} = ${tot}`}
            </Tx>
            <Tx x={x + 78} y={y + (t[n - 1] * u) / 2 + 5} a="start" s={13} c={cor.verm} f>
              {n === 1 ? "a_1" : `a_${n} = ${tot} - ${tot - t[n - 1]}`}
            </Tx>
          </g>
        );
      })}
    </Folha>
  );
}

export function TermosComuns() {
  const x = (v: number) => 44 + v * 14;
  const A = Array.from({ length: 12 }, (_, i) => 2 + 3 * i);
  const B = Array.from({ length: 9 }, (_, i) => 3 + 4 * i);
  return (
    <Folha h={180} r="Na reta, os termos 2, 5, 8 e os termos 3, 7, 11 coincidem em 11, 23 e 35, de 12 em 12">
      {[11, 23, 35].map((v) => (
        <rect key={v} x={x(v) - 9} y={62} width={18} height={66} fill={cor.marca} />
      ))}
      <Traco d="M30 95H554" />
      {Array.from({ length: 36 }, (_, i) => (
        <Traco key={i} d={`M${x(i)} 91v8`} e={0.9} />
      ))}
      {A.map((v) => (
        <circle key={v} cx={x(v)} cy={76} r={5} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.7} />
      ))}
      {B.map((v) => (
        <circle key={v} cx={x(v)} cy={114} r={5} fill={cor.tinta} />
      ))}
      <Tx x={22} y={81} s={14} f>
        A
      </Tx>
      <Tx x={22} y={119} s={14} f>
        B
      </Tx>
      {[11, 23, 35].map((v) => (
        <Tx key={v} x={x(v)} y={148} s={15} f>
          {v}
        </Tx>
      ))}
      <Arco x1={x(11) + 3} x2={x(23) - 3} y={58} h={20} t="+12" />
      <Arco x1={x(23) + 3} x2={x(35) - 3} y={58} h={20} t="+12" />
      <Tx x={130} y={34} s={13} f>
        A: de 3 em 3
      </Tx>
      <Tx x={110} y={168} s={13} f>
        B: de 4 em 4
      </Tx>
    </Folha>
  );
}

/* ------------------------------ PG ------------------------------ */

export function SomaOuProduto() {
  return (
    <Folha h={280} r="Na PA, cinco pulos de 5 somam 25. Na PG, três pulos de vezes 3 multiplicam por 27">
      <Tx x={48} y={65} s={16} f>
        PA
      </Tx>
      <Fila t={[11, 16, 21, 26, 31, 36]} s={Array(5).fill("+5")} x={90} y={40} w={40} g={36} pos={false} ha={16} />
      <Chave x1={110} x2={490} y={90} c={cor.verm} t="5 + 5 + 5 + 5 + 5 = 25: divido por 5" />
      <Tx x={48} y={205} s={16} f>
        PG
      </Tx>
      <Fila t={[6, 18, 54, 162]} s={Array(3).fill("*3")} x={90} y={180} w={40} g={86.6} pos={false} ha={16} />
      <Chave x1={110} x2={490} y={230} c={cor.verm} t="3 * 3 * 3 = 27: procuro quem, três vezes, dá 27" />
    </Folha>
  );
}

export function TermoSeguinte() {
  return (
    <Folha h={180} r="Somei 5 termos, de 3 a 48. O termo seguinte é 96, com 5 pulos: 3 vezes 2 à quinta">
      <Fila t={[3, 6, 12, 24, 48, 96]} s={Array(5).fill("*2")} vazias={[5]} />
      <Chave x1={60} x2={380} y={124} t="os 5 que eu somei" />
      <Tx x={460} y={138} s={13} c={cor.verm} f>
        o seguinte: 5 pulos
      </Tx>
      <Tx x={460} y={158} s={15} c={cor.verm} f>
        3 * 2^5 = 96
      </Tx>
    </Folha>
  );
}

export function MaisUm() {
  const a = [2, 4, 8, 16, 32];
  return (
    <Folha h={200} r="Tirando 1 de 3, 5, 9, 17 e 33 aparecem 2, 4, 8, 16 e 32, uma PG de razão 2">
      <Tx x={96} y={65} a="end" s={13} f>
        a fila dada
      </Tx>
      <Fila t={[3, 5, 9, 17, 33]} x={120} y={40} g={40} pos={false} />
      {a.map((_, i) => (
        <g key={i}>
          <Seta x1={140 + i * 80} y1={84} x2={140 + i * 80} y2={136} c={cor.verm} e={1.3} />
          <Tx x={140 + i * 80} y={112} s={13} c={cor.verm} f>
            -1
          </Tx>
        </g>
      ))}
      <Fila t={a} x={120} y={140} g={40} pos={false} escuras={[0, 1, 2, 3, 4]} />
      {[0, 1, 2, 3].map((i) => (
        <Tx key={i} x={180 + i * 80} y={165} s={14} c={cor.verm} f>
          *2
        </Tx>
      ))}
      <Tx x={96} y={165} a="end" s={13} f>
        a PG
      </Tx>
    </Folha>
  );
}

export function PorDez() {
  const L = ["10", "100", "1 000", "10 000", "100 000", "1 000 000"];
  const f = ["0", "1", "2", "3"];
  return (
    <Folha h={260} lisa r="A sequência em linhas de 4. Cada linha é a de cima vezes 10. O último da linha de 6 algarismos é 130 000 e o primeiro da linha de 7 é 1 000 000">
      {L.map((l, i) =>
        f.map((k, j) => {
          const t = j === 0 ? l : l.replace("0", k);
          return <Caixa key={`${i}-${j}`} x={44 + j * 96} y={6 + i * 41} w={96} h={32} t={t} s={14.5} e={(i === 4 && j === 3) || (i === 5 && j === 0) ? "alvo" : "normal"} />;
        }),
      )}
      {L.map((_, i) => (
        <g key={i}>
          <Tx x={442} y={27 + i * 41} a="start" s={13} b={400}>
            {`${i + 2} algarismos`}
          </Tx>
          {i < 5 && (
            <Tx x={24} y={48 + i * 41} s={13} c={cor.verm}>
              *10
            </Tx>
          )}
        </g>
      ))}
    </Folha>
  );
}

/* ------------------------------ outras ------------------------------ */

/** O termo distante é o primeiro mais todas as diferenças do caminho. */
export function TodasDiferencas({
  t = [3, 5, 8, 12],
  s = ["+2", "+3", "+4"],
  ult = "+20",
  n = 20,
  soma = "19 diferenças: 2 + 3 + 4 + … + 20 = 209",
  r = "Do 1º ao 20º termo há 19 diferenças: 2, 3, 4, até 20. O 20º é o 3 mais todas elas",
}: {
  t?: number[];
  s?: string[];
  ult?: string;
  n?: number;
  soma?: string;
  r?: string;
}) {
  return (
    <Folha h={160} r={r}>
      <Fila t={[...t, "…", "?"]} s={[...s, null, ult]} pos={[1, 2, 3, 4, null, n]} alvo={[5]} />
      <Chave x1={80} x2={480} y={124} c={cor.verm} t={soma} />
    </Folha>
  );
}

export function SomaAlgarismos() {
  const t = [13, 17, 25, 32, 37, 47, "?"];
  return (
    <Folha h={140} r="Cada pulo é a soma dos algarismos do número de onde ele sai: 13 pula 4, 17 pula 8, 25 pula 7">
      <Fila t={t} s={["+4", "+8", "+7", "+5", "+10", "+11"]} pos={false} w={44} g={36} x={18} alvo={[6]} />
      {["1 + 3", "1 + 7", "2 + 5", "3 + 2", "3 + 7", "4 + 7"].map((s, i) => (
        <Tx key={s + i} x={40 + i * 80} y={104} s={13} c={cor.verm} f>
          {s}
        </Tx>
      ))}
      <Tx x={280} y={128} s={13} f>
        a soma embaixo é o pulo em cima
      </Tx>
    </Folha>
  );
}

export function VoltaAlfabeto() {
  return (
    <Folha h={150} r="Do X, que é 24, cinco pulos levam a 29. Como o alfabeto acaba em 26, no Z, o 27 é A, o 28 é B e o 29 é C">
      <Fila t={["X", "Y", "Z", "A", "B", "C"]} s={Array(5).fill("+1")} pos={[24, 25, 26, 27, 28, 29]} alvo={[5]} />
      <Traco d="M280 42V142" c={cor.azul} e={2.4} />
      <Tx x={268} y={134} a="end" s={13} f>
        o alfabeto acaba no Z
      </Tx>
      {[1, 2, 3].map((n, i) => (
        <Tx key={n} x={324 + i * 80} y={134} s={12} c={cor.azul} f>
          {`${26 + n} - 26 = ${n}`}
        </Tx>
      ))}
    </Folha>
  );
}

export function BlocosMaisResto() {
  const f: NomeForma[] = ["tri", "cir", "tri", "qua"];
  const bloco = (x: number, ate: number, k: string) => (
    <g key={k}>
      {f.map((n, i) => (
        <g key={i} opacity={i < ate ? 1 : 0.2}>
          <Caixa x={x + i * 30} y={20} w={30} h={34} e={n === "tri" && i < ate ? "alvo" : "normal"} />
          <Forma n={n} x={x + 15 + i * 30} y={37} r={8} />
        </g>
      ))}
    </g>
  );
  return (
    <Folha h={110} r="Doze blocos com dois triângulos cada, 24, e um resto de duas figuras com mais um triângulo">
      {bloco(20, 4, "a")}
      {bloco(150, 4, "b")}
      <Tx x={296} y={44} s={20} f>
        …
      </Tx>
      {bloco(400, 2, "c")}
      <Chave x1={20} x2={320} y={64} t="12 blocos: 12 * 2 = 24 triângulos" />
      <Chave x1={400} x2={460} y={64} t="resto 2: mais 1" c={cor.verm} />
    </Folha>
  );
}

/** Quadro 2 por 2 com casas pintadas. */
function Quadro2({ x, y, c = 26, p }: { x: number; y: number; c?: number; p: number[] }) {
  const lugar = [[0, 0], [1, 0], [1, 1], [0, 1]];
  return (
    <g>
      {lugar.map(([a, b], i) => (
        <rect key={i} x={x + a * c} y={y + b * c} width={c} height={c} fill={p.includes(i) ? cor.tinta : cor.papel} stroke={cor.tinta} strokeWidth={1.5} />
      ))}
    </g>
  );
}

export function CicloQuadros() {
  return (
    <Folha h={110} r="Quatro quadros. A casa pintada anda: canto de cima à esquerda, de cima à direita, de baixo à direita, de baixo à esquerda">
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Quadro2 x={60 + i * 120} y={18} p={[i]} />
          <Pos x={86 + i * 120} y={90} n={i + 1} />
        </g>
      ))}
      <Tx x={530} y={52} s={20} f>
        …
      </Tx>
    </Folha>
  );
}

export function SobrepoeQuadros() {
  return (
    <Folha h={120} r="A 21ª é igual à 1ª, a 38ª é igual à 2ª. Sobrepostas, ficam pintadas as duas casas de cima">
      <Quadro2 x={70} y={20} p={[0]} />
      <Tx x={96} y={96} s={13} f>
        21ª, igual à 1ª
      </Tx>
      <Tx x={174} y={52} s={20} f>
        +
      </Tx>
      <Quadro2 x={226} y={20} p={[1]} />
      <Tx x={252} y={96} s={13} f>
        38ª, igual à 2ª
      </Tx>
      <Tx x={332} y={52} s={20} f>
        =
      </Tx>
      <Quadro2 x={394} y={20} p={[0, 1]} />
      <Tx x={420} y={96} s={13} f>
        as duas marcas ficam
      </Tx>
    </Folha>
  );
}

/* ------------------------------ leitura ------------------------------ */

export function Limites() {
  const linha = (x: number, y: number, t: string, dir: 1 | -1, entra: boolean) => {
    const c = x + 120;
    return (
      <g key={t}>
        <Tx x={c} y={y} s={14} f>
          {t}
        </Tx>
        <Traco d={`M${x + 14} ${y + 26}H${x + 226}`} e={1.2} />
        {[-2, -1, 0, 1, 2].map((k) => (
          <g key={k}>
            <Traco d={`M${c + k * 42} ${y + 21}v10`} e={1} />
            <Tx x={c + k * 42} y={y + 52} s={13} b={k === 0 ? 600 : 400} f>
              {100 + k}
            </Tx>
          </g>
        ))}
        <Seta x1={c} y1={y + 26} x2={c + dir * 108} y2={y + 26} e={5} c={cor.azul} />
        <circle cx={c} cy={y + 26} r={7} fill={entra ? cor.azul : cor.papel} stroke={cor.azul} strokeWidth={2.4} />
      </g>
    );
  };
  return (
    <Folha h={180} r="Maior que 100: bolinha vazia no 100. Pelo menos 100: bolinha cheia. Menor que 100: vazia. No máximo 100: cheia">
      {linha(20, 26, "maior que 100", 1, false)}
      {linha(300, 26, "pelo menos 100", 1, true)}
      {linha(20, 112, "menor que 100", -1, false)}
      {linha(300, 112, "no máximo 100", -1, true)}
    </Folha>
  );
}

export function Quadro() {
  const col: [string, string][] = [
    ["soma sempre o mesmo", "PA"],
    ["multiplica pelo mesmo", "PG"],
  ];
  const lin: [string, string, string, string][] = [
    ["um termo", "“no 8º mês”", "a_1 + 7 * r", "a_1 * q^7"],
    ["uma posição", "“em que mês?”", "distância ÷ r, mais 1", "conto as divisões, mais 1"],
    ["tudo junto", "“ao todo”", "(a_1 + a_n) * n ÷ 2", "a_1 * (q^n - 1) ÷ (q - 1)"],
  ];
  return (
    <Folha h={262} lisa r="Quadro com duas perguntas. Na coluna, o que acontece em cada pulo. Na linha, o que o enunciado quer. O cruzamento dá a conta">
      {col.map(([a, b], j) => (
        <g key={a}>
          <rect x={150 + j * 205} y={2} width={205} height={50} fill={cor.marca} stroke={cor.tinta} strokeWidth={1.5} />
          <Tx x={252 + j * 205} y={22} s={13} b={400}>
            {a}
          </Tx>
          <Tx x={252 + j * 205} y={43} s={18}>
            {b}
          </Tx>
        </g>
      ))}
      {lin.map(([a, b, c, d], i) => {
        const y = 52 + i * 68;
        return (
          <g key={a}>
            <rect x={2} y={y} width={148} height={68} fill={cor.claro} stroke={cor.tinta} strokeWidth={1.5} />
            <Tx x={76} y={y + 30} s={15}>
              {a}
            </Tx>
            <Tx x={76} y={y + 50} s={12.5} b={400}>
              {b}
            </Tx>
            {[c, d].map((t, j) => (
              <g key={j}>
                <rect x={150 + j * 205} y={y} width={205} height={68} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.5} />
                <Tx x={252 + j * 205} y={y + 40} s={t.length > 21 ? 14 : 15.5}>
                  {t}
                </Tx>
              </g>
            ))}
          </g>
        );
      })}
    </Folha>
  );
}

export function DoFim() {
  return (
    <Folha h={128} r="Em uma sequência de 21 termos, o último é o 21º, o penúltimo é o 20º e o antepenúltimo é o 19º">
      <Fila t={["…", 50, 49, 48, 8]} pos={[null, 18, 19, 20, 21]} x={60} y={20} w={48} g={56} alvo={[2]} />
      {["antepenúltimo", "penúltimo", "último"].map((t, i) => (
        <Tx key={t} x={292 + i * 104} y={114} s={13} f>
          {t}
        </Tx>
      ))}
    </Folha>
  );
}

/* ------------------------------ questões novas ------------------------------ */

/** Quadro 3 por 3 com o centro preto. Lugares de 0 a 8, da esquerda para a direita e de cima para baixo. */
export function Quadro3({ x, y, c = 18, p }: { x: number; y: number; c?: number; p: number[] }) {
  return (
    <g>
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={x + (i % 3) * c} y={y + Math.floor(i / 3) * c} width={c} height={c} fill={i === 4 ? cor.tinta : cor.papel} stroke={cor.tinta} strokeWidth={1.1} />
      ))}
      {p.map((i) => (
        <Forma key={i} n="pau" x={x + ((i % 3) + 0.5) * c} y={y + (Math.floor(i / 3) + 0.5) * c} r={c * 0.38} />
      ))}
    </g>
  );
}

const PAUS = [0, 2, 8, 6, 1, 5, 7, 3];

export function OitoPaus() {
  const alt = [[1, 6, 8], [0, 3, 5], [1, 3, 8], [0, 3, 8], [1, 6, 7]];
  return (
    <Folha h={172} lisa r="Oito quadros com um símbolo de paus que muda de casa: primeiro os quatro cantos, depois o meio de cada lado. Embaixo, as cinco alternativas">
      {PAUS.map((p, i) => (
        <g key={i}>
          <Quadro3 x={4 + i * 70} y={4} p={[p]} />
          <Tx x={31 + i * 70} y={76} s={12} b={400}>
            {i + 1}
          </Tx>
        </g>
      ))}
      {alt.map((p, i) => (
        <g key={i}>
          <Tx x={26 + i * 112} y={142} s={13.5}>
            {`(${"ABCDE"[i]})`}
          </Tx>
          <Quadro3 x={44 + i * 112} y={106} c={20} p={p} />
        </g>
      ))}
    </Folha>
  );
}

export function SobrepoePaus() {
  const it: [string, number][] = [
    ["109: igual à 5", 1],
    ["131: igual à 3", 8],
    ["152: igual à 8", 3],
  ];
  return (
    <Folha h={130} r="As figuras 5, 3 e 8 sobrepostas deixam o símbolo em cima, no canto de baixo à direita e à esquerda">
      {it.map(([t, p], i) => (
        <g key={t}>
          <Quadro3 x={30 + i * 134} y={14} c={24} p={[p]} />
          <Tx x={66 + i * 134} y={112} s={13} f>
            {t}
          </Tx>
          <Tx x={133 + i * 134} y={56} s={18} f>
            {i < 2 ? "+" : "="}
          </Tx>
        </g>
      ))}
      <Quadro3 x={440} y={14} c={24} p={[1, 3, 8]} />
      <Tx x={476} y={112} s={13} f>
        as três juntas
      </Tx>
    </Folha>
  );
}

const NAIPES: NomeForma[] = ["pau", "our", "cop", "esp", "cir", "our", "pau", "cop", "esp", "cir", "pau", "our", "esp", "cop", "cir", "cir", "our", "cop", "esp", "pau"];

export function VinteSimbolos({ alvo, numeros }: { alvo?: number; numeros?: boolean }) {
  return (
    <Folha h={numeros ? 96 : 76} lisa r="Quatro figuras com cinco símbolos cada: paus, ouros, copas, espadas, círculo; ouros, paus, copas, espadas, círculo; paus, ouros, espadas, copas, círculo; círculo, ouros, copas, espadas, paus">
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <rect x={2 + k * 140} y={4} width={136} height={38} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.5} />
          {[0, 1, 2, 3, 4].map((i) => {
            const n = k * 5 + i;
            const x = 18 + k * 140 + i * 26;
            return (
              <g key={i}>
                {n + 1 === alvo && <rect x={x - 12} y={6} width={24} height={34} fill={cor.marca} />}
                <Forma n={NAIPES[n]} x={x} y={23} r={9} />
                {numeros && (
                  <Tx x={x} y={58} s={12} c={cor.azul}>
                    {n + 1}
                  </Tx>
                )}
              </g>
            );
          })}
          <Tx x={70 + k * 140} y={numeros ? 82 : 64} s={12.5} b={400}>
            {`Figura ${k + 1}`}
          </Tx>
        </g>
      ))}
    </Folha>
  );
}

function Cadeia({ n, x, y, c }: { n: number; x: number; y: number; c: number }) {
  const out: ReactNode[] = [];
  for (let k = 1; k <= n; k++) {
    const g = Math.floor((k - 1) / 3);
    const t = (k - 1) % 3;
    const X = x + (2 * g + (t ? 1 : 0)) * c;
    const Y = y + (t === 1 ? c : t === 2 ? -c : 0);
    out.push(
      <g key={k}>
        <rect x={X} y={Y} width={c} height={c} fill={t ? cor.papel : "#7d8494"} stroke={cor.tinta} strokeWidth={1.2} />
        {t > 0 && <path d={`M${X} ${Y}l${c} ${c}M${X + c} ${Y}l${-c} ${c}`} stroke={cor.tinta} strokeWidth={1} />}
      </g>,
    );
  }
  return <g>{out}</g>;
}

export function OitoCadeias() {
  const c = 15;
  const col = [1, 2, 2, 3, 4, 4, 5, 6];
  let x = 6;
  return (
    <Folha h={84} lisa r="Oito figuras: cada uma tem uma peça a mais que a anterior, na ordem sombreado, com diagonais embaixo, com diagonais em cima">
      {col.map((w, i) => {
        const X = x;
        x += w * c + 20;
        return (
          <g key={i}>
            <Cadeia n={i + 1} x={X} y={22} c={c} />
            <Tx x={X + (w * c) / 2} y={74} s={12.5} b={400}>
              {`${i + 1}ª`}
            </Tx>
          </g>
        );
      })}
    </Folha>
  );
}

export function GrupoDeTres() {
  const c = 26;
  return (
    <Folha h={150} r="Cada grupo de três peças tem uma sombreada e duas com diagonais. Em 34 peças há 11 grupos e sobra uma sombreada">
      <Cadeia n={3} x={40} y={46} c={c} />
      <Tx x={66} y={118} s={13} f>
        1º grupo
      </Tx>
      <g>
        <Cadeia n={3} x={150} y={46} c={c} />
        <Tx x={176} y={118} s={13} f>
          2º grupo
        </Tx>
      </g>
      <Tx x={262} y={64} s={20} f>
        …
      </Tx>
      <Cadeia n={3} x={320} y={46} c={c} />
      <Tx x={346} y={118} s={13} f>
        11º grupo
      </Tx>
      <Cadeia n={1} x={450} y={46} c={c} />
      <Tx x={463} y={118} s={13} c={cor.verm} f>
        resto 1
      </Tx>
      <Tx x={206} y={140} s={13} f>
        33 peças: 11 sombreadas e 22 com diagonais
      </Tx>
      <Tx x={463} y={140} s={13} c={cor.verm} f>
        + 1 sombreada
      </Tx>
    </Folha>
  );
}

export function LinhasDeSeis() {
  const L: (null | [string, number[]])[] = [["1ª linha", [1, 4, 7, 8, 11, 14]], ["2ª linha", [19, 22, 25, 26, 29, 32]], ["3ª linha", [37, 40, 43, 44, 47, 50]], null, ["1.852ª linha", [33319, 33322, 33325, 33326, 33329, 33332]]];
  return (
    <Folha h={210} r="Linhas de 6. A primeira coluna sobe 18 por linha. Na linha 1852, o quinto número é 33329">
      {["", "+3", "+6", "+7", "+10", "+13"].map((t, i) => (
        <Tx key={i} x={160 + i * 68} y={20} s={13} c={cor.verm} f>
          {t || "abre"}
        </Tx>
      ))}
      {L.map((l, i) => {
        const y = 32 + i * 34;
        return l ? (
          <g key={i}>
            <Tx x={112} y={y + 20} a="end" s={13} b={400} f>
              {l[0]}
            </Tx>
            {l[1].map((n, k) => (
              <Caixa key={k} x={126 + k * 68} y={y} w={68} h={30} t={n} s={14.5} e={n === 33329 ? "alvo" : "normal"} />
            ))}
          </g>
        ) : (
          <Tx key={i} x={330} y={y + 18} s={18} f>
            …
          </Tx>
        );
      })}
    </Folha>
  );
}

export function DuasFilasPara() {
  return (
    <Folha h={300} r="Fila das posições pares: 15, 23, 31, 39, 47, de 8 em 8. Fila das ímpares: 3, 9, 33, 129, 513, que são 2, 8, 32, 128 e 512 mais 1">
      <Tx x={88} y={65} a="end" s={13} f>
        pares
      </Tx>
      <Fila t={[15, 23, 31, 39, 47]} s={Array(4).fill("+8")} pos={[2, 4, 6, 8, 10]} x={110} y={40} w={48} g={36} vazias={[0, 1]} alvo={[0]} ha={15} />
      <Tx x={88} y={185} a="end" s={13} f>
        ímpares
      </Tx>
      <Fila t={[3, 9, 33, 129, 513]} pos={[1, 3, 5, 7, 9]} x={110} y={160} w={48} g={36} vazias={[1, 2]} alvo={[0]} />
      <Tx x={88} y={261} a="end" s={13} f>
        menos 1
      </Tx>
      <Fila t={[2, 8, 32, 128, 512]} pos={false} x={110} y={240} w={48} g={36} h={34} escuras={[0, 1, 2, 3, 4]} />
      {[0, 1, 2, 3].map((i) => (
        <Tx key={i} x={176 + i * 84} y={262} s={13} c={cor.verm} f>
          *4
        </Tx>
      ))}
    </Folha>
  );
}
