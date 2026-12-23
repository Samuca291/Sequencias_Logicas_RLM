import { Caixa, Chave, Fila, Folha, Grade, Pos, Seta, Traco, Tx, cor } from "./svg";

/* Figuras das seções e questões que entraram na revisão. */

/** As três cores do caderno em uma fila só. */
export function Legenda() {
  return (
    <Folha h={136} r="Fila 3, 7, 11, 15. Nos arcos vermelhos, o pulo de mais 4. Nos círculos azuis, as posições de 1 a 4. Em amarelo, a caixa que a pergunta quer">
      <Fila t={[3, 7, 11, 15]} s={["+4", "+4", "+4"]} x={140} y={48} alvo={[3]} />
      <Tx x={126} y={26} a="end" s={13} c={cor.verm} f>
        vermelho: o pulo
      </Tx>
      <Tx x={126} y={110} a="end" s={13} c={cor.azul} f>
        azul: a posição
      </Tx>
      <Tx x={434} y={64} a="start" s={13} f>
        amarelo: o que
      </Tx>
      <Tx x={434} y={81} a="start" s={13} f>
        a pergunta quer
      </Tx>
    </Folha>
  );
}

/** Em volta do limite: quem ainda não passou, o próprio limite e quem já passou. */
export function AntesEDepois() {
  const leg: [number, string, string, string][] = [
    [200, "o último", "menor que 100", cor.tinta],
    [340, "o limite:", "a palavra decide", cor.azul],
    [480, "o primeiro", "maior que 100", cor.tinta],
  ];
  return (
    <Folha h={150} r="Termos 86, 93, 100 e 107 nas posições 13 a 16. O 93 é o último menor que 100, e o 107 é o primeiro maior que 100">
      <Fila t={[86, 93, 100, 107]} s={["+7", "+7", "+7"]} pos={[13, 14, 15, 16]} x={36} y={34} w={48} g={92} alvo={[1, 3]} ha={16} />
      {leg.map(([x, a, b, c]) => (
        <g key={x}>
          <Tx x={x} y={122} s={13} c={c} f>
            {a}
          </Tx>
          <Tx x={x} y={139} s={13} c={c} f>
            {b}
          </Tx>
        </g>
      ))}
    </Folha>
  );
}

/** Dois trios que se encostam: saiu o 1º, entrou o 4º, e o total não mudou. */
export function SomaFixa() {
  const x = (i: number) => 40 + i * 64;
  const v: [string, "normal" | "clara" | "alvo"][] = [
    ["8", "normal"],
    ["", "clara"],
    ["", "clara"],
    ["?", "alvo"],
  ];
  return (
    <Folha h={176} r="Quatro números vizinhos. O 1º é 8. O trio do 1º ao 3º soma 20, e o trio do 2º ao 4º também soma 20. O 2º e o 3º estão nos dois trios, então o 4º é igual ao 1º">
      <Chave x1={x(0)} x2={x(2) + 44} y={34} cima c={cor.verm} t="um trio: soma 20" />
      {v.map(([t, e], i) => (
        <g key={i}>
          <Caixa x={x(i)} y={46} w={44} t={t} e={e} />
          <Pos x={x(i) + 22} y={104} n={i + 1} />
        </g>
      ))}
      <Chave x1={x(1)} x2={x(3) + 44} y={126} c={cor.verm} t="o trio seguinte: soma 20" />
      <Tx x={314} y={62} a="start" s={13.5} f>
        saiu o 1º, entrou o 4º
      </Tx>
      <Tx x={314} y={84} a="start" s={13.5} b={400} f>
        o 2º e o 3º continuam
      </Tx>
      <Tx x={314} y={106} a="start" s={13.5} f={cor.marca}>
        mesmo total: o 4º também é 8
      </Tx>
    </Folha>
  );
}

const LETRAS = "abcdefghij";
const TRIO = [6, 4, 5];

/** Os dez espaços da questão de 2015. Com `cheia`, a fila completa e os blocos de 3. */
export function EspacosLetras({ cheia }: { cheia?: boolean }) {
  const x = (i: number) => 26 + i * 52;
  return (
    <Folha
      h={cheia ? 116 : 78}
      lisa={!cheia}
      r={cheia ? "Os dez espaços preenchidos: 6, 4, 5, 6, 4, 5, 6, 4, 5, 6. O espaço g é o primeiro do terceiro bloco e vale 6" : "Dez espaços com as letras de a até j. O espaço a tem o número 6, o espaço i tem o número 5, e os outros estão vazios"}
    >
      {[...LETRAS].map((l, i) => {
        const dado = i === 0 || i === 8;
        return (
          <g key={l}>
            <Caixa x={x(i)} y={8} t={cheia || dado ? TRIO[i % 3] : ""} e={cheia && i === 6 ? "alvo" : dado ? "normal" : "vazia"} />
            <Tx x={x(i) + 20} y={67} s={15} m f={cheia}>
              {l}
            </Tx>
          </g>
        );
      })}
      {cheia && [0, 3, 6].map((i) => <Chave key={i} x1={x(i) + 2} x2={x(i + 2) + 38} y={80} c={cor.verm} t="6 + 4 + 5 = 15" />)}
    </Folha>
  );
}

/** O enunciado de 2012: cada lado é a metade do anterior. */
export function QuadradosMetade() {
  const s = [88, 44, 22, 11];
  const x = [70, 220, 330, 420];
  return (
    <Folha h={128} lisa r="Quatro quadrados em fila. O lado de cada um é a metade do lado do anterior">
      {s.map((n, i) => (
        <g key={n}>
          <rect x={x[i]} y={98 - n} width={n} height={n} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.6} />
          <Tx x={x[i] + n / 2} y={118} s={13} b={400}>
            {`${i + 1}º`}
          </Tx>
        </g>
      ))}
      <Tx x={478} y={96} s={20}>
        …
      </Tx>
    </Folha>
  );
}

/** Lados 8, 4, 2, 1 e as áreas contadas em quadradinhos. */
export function LadoArea() {
  const u = 14;
  const q: [number, number][] = [
    [8, 40],
    [4, 232],
    [2, 366],
    [1, 472],
  ];
  const c = (i: number) => q[i][1] + (q[i][0] * u) / 2;
  return (
    <Folha h={186} r="Quadrados de lado 8, 4, 2 e 1, com 64, 16, 4 e 1 quadradinhos. O lado é multiplicado por 1/2 e a área por 1/4">
      {q.map(([n, x], i) => (
        <g key={n}>
          <rect x={x} y={126 - n * u} width={n * u} height={n * u} fill={i === 1 ? cor.marca : cor.papel} />
          <Grade x={x} y={126 - n * u} w={n * u} h={n * u} passo={u} c={cor.cinza} e={0.6} />
          <rect x={x} y={126 - n * u} width={n * u} height={n * u} fill="none" stroke={cor.tinta} strokeWidth={1.8} />
          <Tx x={c(i)} y={148} s={13.5} f>
            {`lado ${n}`}
          </Tx>
          <Tx x={c(i)} y={172} s={13.5} f>
            {`área ${n * n}`}
          </Tx>
          {i > 0 && (
            <>
              <Tx x={(c(i - 1) + c(i)) / 2} y={148} s={13} c={cor.verm} f>
                *1/2
              </Tx>
              <Tx x={(c(i - 1) + c(i)) / 2} y={172} s={13} c={cor.verm} f>
                *1/4
              </Tx>
            </>
          )}
        </g>
      ))}
    </Folha>
  );
}

/** 3, 6, 5, 10, 9, 18, 17, 34 com as posições ímpares em cima e as pares embaixo. */
export function RevezamFilas() {
  const cima = [3, 5, 9, 17, "…", 1025];
  const baixo = [6, 10, 18, 34, "…", 2050];
  const x = (i: number) => 104 + i * 76;
  return (
    <Folha h={200} r="Posições ímpares: 3, 5, 9, 17 até 1025 na 19ª. Posições pares: 6, 10, 18, 34 até 2050 na 20ª. Cada par é o dobro do ímpar de cima">
      {cima.map((t, i) =>
        t === "…" ? (
          <g key={i}>
            <Tx x={x(i) + 26} y={59} s={20} f>
              …
            </Tx>
            <Tx x={x(i) + 26} y={147} s={20} f>
              …
            </Tx>
          </g>
        ) : (
          <g key={i}>
            <Pos x={x(i) + 26} y={18} n={i === 5 ? 19 : 2 * i + 1} />
            <Caixa x={x(i)} y={34} w={52} t={t} s={15.5} />
            <Seta x1={x(i) + 26} y1={78} x2={x(i) + 26} y2={118} c={cor.verm} e={1.4} />
            <Tx x={x(i) + 26} y={102} s={13} c={cor.verm} f>
              *2
            </Tx>
            <Caixa x={x(i)} y={122} w={52} t={baixo[i]} s={15.5} e={i === 5 ? "alvo" : "escura"} />
            <Pos x={x(i) + 26} y={180} n={i === 5 ? 20 : 2 * i + 2} cheio={i === 5} />
          </g>
        ),
      )}
      <Tx x={88} y={59} a="end" s={13} f>
        ímpares
      </Tx>
      <Tx x={88} y={147} a="end" s={13} f>
        pares
      </Tx>
    </Folha>
  );
}

/** Letras nas posições ímpares, números nas pares, cada um com o próprio ciclo. */
export function LetraNumero({ t, a, b, r }: { t: (string | number)[]; a: string; b: string; r: string }) {
  const w = 36;
  const g = 8;
  const x0 = Math.round((560 - t.length * w - (t.length - 1) * g) / 2);
  return (
    <Folha h={112} r={r}>
      <Fila t={t} x={x0} y={10} w={w} g={g} fs={16} escuras={t.map((_, i) => i).filter((i) => i % 2)} />
      <Caixa x={70} y={86} w={14} h={14} />
      <Tx x={92} y={98} a="start" s={13} f>
        {a}
      </Tx>
      <Caixa x={310} y={86} w={14} h={14} e="escura" />
      <Tx x={332} y={98} a="start" s={13} f>
        {b}
      </Tx>
      <Traco d={`M${x0} 78H${x0 + t.length * w + (t.length - 1) * g}`} c={cor.grade} e={0.1} />
    </Folha>
  );
}
