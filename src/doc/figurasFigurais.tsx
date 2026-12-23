import { Arco, Caixa, Chave, Fila, Folha, Pos, Seta, Traco, Tx, cor } from "./svg";

/* Figuras de sequência figural: peças que andam, números dentro da figura, palavras e ciclos escondidos. */

/* ------------------------------ peças que andam ------------------------------ */

/** Coluna e linha de cada casa em volta do quadrado, da 1 à 8, no sentido horário. */
const CASAS: [number, number][] = [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [1, 2], [0, 2], [0, 1]];

/** As 8 casas em volta de um quadrado, com uma peça escura e uma clara. */
export function Tabuleiro({
  x,
  y,
  c = 24,
  escura,
  clara,
  nums,
  passos = {},
  alvo,
  saida,
}: {
  x: number;
  y: number;
  c?: number;
  escura?: number;
  clara?: number;
  nums?: boolean;
  /** Número do passo escrito em cada casa por onde a peça passou. */
  passos?: Record<number, number>;
  alvo?: number;
  /** Casa de onde a peça saiu: ganha um círculo tracejado. */
  saida?: number;
}) {
  const juntas = escura != null && escura === clara;
  const r = c * (juntas ? 0.19 : 0.27);
  const centro = (casa: number, lado: number) => {
    const [a, b] = CASAS[casa - 1];
    return { cx: x + (a + 0.5) * c + (juntas ? lado * c * 0.22 : 0), cy: y + (b + 0.5) * c + (nums ? c * 0.08 : 0) };
  };
  return (
    <g>
      <rect x={x + c} y={y + c} width={c} height={c} fill={cor.grade} />
      {CASAS.map(([a, b], i) => (
        <g key={i}>
          <rect x={x + a * c} y={y + b * c} width={c} height={c} fill={alvo === i + 1 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.3} />
          {nums && (
            <Tx x={x + a * c + 9} y={y + b * c + 13} s={11} c={cor.azul}>
              {i + 1}
            </Tx>
          )}
          {passos[i + 1] != null && alvo !== i + 1 && (
            <Tx x={x + (a + 0.5) * c + 3} y={y + (b + 0.5) * c + 9} s={14} c={cor.verm}>
              {passos[i + 1]}
            </Tx>
          )}
        </g>
      ))}
      {saida != null && <circle {...centro(saida, 0)} r={r} fill="none" stroke={cor.cinza} strokeWidth={1.5} strokeDasharray="3 3" />}
      {escura != null && <circle {...centro(escura, -1)} r={r} fill={cor.tinta} stroke={cor.tinta} strokeWidth={1.6} />}
      {clara != null && <circle {...centro(clara, 1)} r={r} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.8} />}
    </g>
  );
}

const casa = (sai: number, passo: number, pulos: number) => ((sai - 1 + passo * pulos) % 8) + 1;

export function PecasAndando() {
  return (
    <Folha h={168} r="À esquerda, as 8 casas numeradas no sentido horário. À direita, cinco figuras: a peça escura está nas casas 1, 2, 3, 4 e 5, e a clara nas casas 4, 6, 8, 2 e 4">
      <Seta x1={24} y1={14} x2={128} y2={14} c={cor.verm} />
      <Tabuleiro x={16} y={22} c={40} nums />
      <Tx x={76} y={161} s={13} f>
        as 8 casas
      </Tx>
      {[0, 1, 2, 3, 4].map((k) => (
        <g key={k}>
          <Tabuleiro x={166 + k * 78} y={46} c={24} escura={casa(1, 1, k)} clara={casa(4, 2, k)} />
          <Pos x={202 + k * 78} y={138} n={k + 1} />
        </g>
      ))}
    </Folha>
  );
}

/** O que sobra depois das voltas completas, passo a passo no contorno. */
export function ContornoConta() {
  const p: [number, string, number, number, string, string[]][] = [
    [24, "escura", 1, 3, "e", ["sai da casa 1", "sobram 3 casas", "para na 4"]],
    [300, "clara", 4, 6, "c", ["sai da casa 4", "sobram 6 casas", "para na 2"]],
  ];
  return (
    <Folha h={176} r="A escura sai da casa 1 e anda 3: para na 4. A clara sai da casa 4 e anda 6, passando por 5, 6, 7, 8 e 1: para na 2">
      {p.map(([x, nome, sai, n, tipo, txt]) => {
        const passos: Record<number, number> = {};
        for (let k = 1; k <= n; k++) passos[casa(sai, 1, k)] = k;
        const fim = casa(sai, 1, n);
        return (
          <g key={nome}>
            <Tabuleiro x={x} y={20} c={46} nums passos={passos} alvo={fim} saida={sai} {...(tipo === "e" ? { escura: fim } : { clara: fim })} />
            <Tx x={x + 152} y={50} a="start" s={14.5} f>
              {nome}
            </Tx>
            {txt.map((t, i) => (
              <Tx key={t} x={x + 152} y={76 + i * 22} a="start" s={13} b={i === 2 ? 600 : 400} c={i === 1 ? cor.verm : cor.tinta} f={i === 2 ? cor.marca : true}>
                {t}
              </Tx>
            ))}
          </g>
        );
      })}
    </Folha>
  );
}

/* ------------------------------ contar uma cor só ------------------------------ */

export function TotalMenos() {
  const c = 22;
  const grade = (x: number, y: number, n: number, pinta: (a: number, b: number) => string) =>
    Array.from({ length: n * n }, (_, i) => {
      const a = i % n;
      const b = Math.floor(i / n);
      return <rect key={`${x}-${i}`} x={x + a * c} y={y + b * c} width={c} height={c} fill={pinta(a, b)} stroke={cor.tinta} strokeWidth={1.1} />;
    });
  const borda = (a: number, b: number) => a === 0 || b === 0 || a === 4 || b === 4;
  return (
    <Folha h={156} r="Um quadrado de 25 peças, menos o quadrado de dentro, com 9, deixa a moldura de 16 peças escuras">
      {grade(44, 14, 5, () => cor.claro)}
      <Tx x={190} y={76} s={22} f>
        -
      </Tx>
      {grade(226, 36, 3, () => cor.papel)}
      <Tx x={332} y={76} s={20} f>
        =
      </Tx>
      {grade(376, 14, 5, (a, b) => (borda(a, b) ? cor.tinta : cor.papel))}
      <Tx x={99} y={145} s={13} f>
        5 * 5 = 25 ao todo
      </Tx>
      <Tx x={259} y={145} s={13} f>
        3 * 3 = 9 brancas
      </Tx>
      <Tx x={431} y={145} s={13} f>
        25 - 9 = 16 escuras
      </Tx>
    </Folha>
  );
}

/* ------------------------------ números dentro da figura ------------------------------ */

/** [em cima, à esquerda, à direita, no meio] */
export function Triangulos({ d, r }: { d: [number, number, number, number | string][]; r: string }) {
  return (
    <Folha h={156} r={r}>
      {d.map(([a, b, c, m], i) => {
        const x = 98 + i * 182;
        const v: [number, number, number][] = [[x, 28, a], [x - 58, 124, b], [x + 58, 124, c]];
        return (
          <g key={i}>
            <path d={`M${x} 28L${x - 58} 124H${x + 58}Z`} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.7} strokeLinejoin="round" />
            <Tx x={x} y={97} s={19} f={m === "?" ? cor.marca : undefined}>
              {m}
            </Tx>
            {v.map(([cx, cy, n], k) => (
              <g key={k}>
                <circle cx={cx} cy={cy} r={17} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.7} />
                <Tx x={cx} y={cy + 5.5} s={16}>
                  {n}
                </Tx>
              </g>
            ))}
          </g>
        );
      })}
    </Folha>
  );
}

/* ------------------------------ palavras ------------------------------ */

export function PalavrasEmEscada() {
  const p = ["mar", "rosa", "livro", "estudo"];
  const c = 30;
  return (
    <Folha h={184} r="Mar tem 3 letras, rosa tem 4, livro tem 5 e estudo tem 6. A próxima palavra precisa de 7 letras">
      {p.map((t, i) => (
        <g key={t}>
          <Tx x={152} y={29 + i * 34} a="end" s={13.5} c={cor.azul} f>
            {`${t.length} letras`}
          </Tx>
          {[...t].map((l, k) => (
            <Caixa key={k} x={170 + k * c} y={10 + i * 34} w={c} h={28} t={l} s={15.5} />
          ))}
        </g>
      ))}
      <Tx x={152} y={29 + 4 * 34} a="end" s={13.5} c={cor.verm} f>
        7 letras
      </Tx>
      {Array.from({ length: 7 }, (_, k) => (
        <Caixa key={k} x={170 + k * c} y={10 + 4 * 34} w={c} h={28} e="vazia" />
      ))}
    </Folha>
  );
}

export function IniciaisMeses() {
  const m = ["jan", "fev", "mar", "abr", "mai", "jun", "?"];
  return (
    <Folha h={92} r="J, F, M, A, M, J são as iniciais de janeiro, fevereiro, março, abril, maio e junho">
      <Fila t={["J", "F", "M", "A", "M", "J", "?"]} x={20} y={14} pos={false} alvo={[6]} />
      {m.map((t, i) => (
        <Tx key={i} x={40 + i * 80} y={75} s={13} b={400} f>
          {t}
        </Tx>
      ))}
    </Folha>
  );
}

/** Tira do alfabeto com as duas numerações: 26 letras e 23, sem K, W e Y. */
export function Alfabeto() {
  const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const sem = [...A].filter((l) => !"KWY".includes(l));
  const L = 37;
  const lugar = (i: number) => [70 + (i % 13) * L, 10 + Math.floor(i / 13) * 88] as const;
  return (
    <Folha h={176} r="Alfabeto numerado de duas formas. Com 26 letras, o L é 12 e o Z é 26. Sem K, W e Y, o L passa a ser 11 e o Z, 23">
      {[0, 1].map((f) => (
        <g key={f}>
          <Tx x={62} y={60 + f * 88} a="end" s={12.5} c={cor.azul} f>
            com 26
          </Tx>
          <Tx x={62} y={78 + f * 88} a="end" s={12.5} c={cor.verm} f>
            com 23
          </Tx>
        </g>
      ))}
      {[...A].map((l, i) => {
        const [x, y] = lugar(i);
        const fora = "KWY".includes(l);
        return (
          <g key={l}>
            <Caixa x={x} y={y} w={L} h={34} t={l} s={16} e={fora ? "clara" : "normal"} />
            <Tx x={x + L / 2} y={y + 50} s={13} c={cor.azul} f>
              {i + 1}
            </Tx>
            <Tx x={x + L / 2} y={y + 68} s={13} c={cor.verm} f>
              {fora ? "–" : sem.indexOf(l) + 1}
            </Tx>
          </g>
        );
      })}
      {[...A].map((l, i) => {
        if (!"KWY".includes(l)) return null;
        const [x, y] = lugar(i);
        return <Traco key={l} d={`M${x + 4} ${y + 30}L${x + L - 4} ${y + 4}`} c={cor.verm} e={1.8} />;
      })}
    </Folha>
  );
}

/* ------------------------------ dias ------------------------------ */

/** 100 dias para trás: primeiro as semanas certas, depois os 2 dias que sobram. */
export function CemDiasAtras() {
  const d: [number, string, string][] = [
    [40, "seg", "há 100 dias"],
    [128, "ter", "há 99"],
    [216, "qua", "há 98"],
    [464, "qua", "hoje"],
  ];
  return (
    <Folha h={126} r="Hoje é quarta. Voltando 98 dias, que são 14 semanas certas, é quarta de novo. Mais 2 dias para trás: terça e segunda">
      <Arco x1={485} x2={243} y={45} h={20} t="-98: 14 semanas certas" />
      <Arco x1={237} x2={155} y={45} h={15} t="-1" />
      <Arco x1={149} x2={67} y={45} h={15} t="-1" />
      {d.map(([x, t, s], i) => (
        <g key={i}>
          <Caixa x={x} y={48} w={48} h={38} t={t} s={15} e={i === 0 ? "alvo" : i === 2 ? "clara" : "normal"} />
          <Tx x={x + 24} y={108} s={13} c={i === 0 ? cor.verm : cor.tinta} b={i === 0 || i === 3 ? 600 : 400} f>
            {s}
          </Tx>
        </g>
      ))}
      <Tx x={364} y={74} s={20} f>
        …
      </Tx>
    </Folha>
  );
}

/* ------------------------------ ciclos escondidos ------------------------------ */

export function UltimoAlgarismo() {
  const cx = (i: number) => 56 + i * 64;
  return (
    <Folha h={150} r="As potências de 3 de expoente 1 a 8 terminam em 3, 9, 7, 1 e de novo 3, 9, 7, 1">
      {Array.from({ length: 8 }, (_, i) => {
        const v = 3 ** (i + 1);
        return (
          <g key={i}>
            <Tx x={cx(i)} y={22} s={13} b={400} f>
              {v.toLocaleString("pt-BR")}
            </Tx>
            <Caixa x={cx(i) - 20} y={32} t={v % 10} e={i % 4 === 1 ? "alvo" : "normal"} />
            <Pos x={cx(i)} y={89} n={i + 1} />
          </g>
        );
      })}
      <Chave x1={cx(0) - 20} x2={cx(3) + 20} y={114} t="bloco de 4" />
      <Chave x1={cx(4) - 20} x2={cx(7) + 20} y={114} t="voltou tudo, na mesma ordem" />
    </Folha>
  );
}

export function CasasDecimais() {
  return (
    <Folha h={138} r="0,142857142857: o bloco 1, 4, 2, 8, 5, 7 tem 6 algarismos e se repete. A 4ª casa e a 10ª são 8">
      <Tx x={62} y={49} a="end" s={22} f>
        0,
      </Tx>
      <Fila t={[1, 4, 2, 8, 5, 7, 1, 4, 2, 8, 5, 7]} x={74} y={22} w={34} g={4} fs={16} alvo={[3, 9]} />
      <Chave x1={74} x2={298} y={102} t="bloco de 6" />
      <Chave x1={302} x2={526} y={102} t="começa outro" />
    </Folha>
  );
}
