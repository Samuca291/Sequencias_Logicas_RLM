import { Arco, Caixa, Chave, Colunas, Fila, Folha, Forma, Pos, Seta, Traco, Tx, cor, type NomeForma } from "./svg";

/* Figuras dos passos que costumam ser feitos de cabeça. */

/* ------------------------------ prova ------------------------------ */

/** Os 35 acertos da nota 5, com o que os dois primeiros blocos obrigam. */
export function Corte() {
  const c = 16;
  const grupos: [number, string, string, string][] = [
    [8, cor.claro, "8 de Português", "metade das 16"],
    [15, cor.papel, "15 de Direito", "metade das 30"],
    [12, cor.marca, "faltam 12", "de qualquer matéria"],
  ];
  let k = 0;
  return (
    <Folha h={104} lisa r="São 35 acertos para a nota 5: 8 de Português, 15 de Direito e mais 12 de qualquer matéria">
      <Tx x={0} y={14} a="start" s={13}>
        35 acertos dão nota 5
      </Tx>
      {grupos.map(([n, f, a, b]) => {
        const ini = k;
        k += n;
        return (
          <g key={a}>
            {Array.from({ length: n }, (_, i) => (
              <rect key={i} x={(ini + i) * c} y={24} width={c} height={24} fill={f} stroke={cor.tinta} strokeWidth={1.2} />
            ))}
            <Chave x1={ini * c + 3} x2={k * c - 3} y={56} />
            <Tx x={((ini + k) / 2) * c} y={78} s={13.5}>
              {a}
            </Tx>
            <Tx x={((ini + k) / 2) * c} y={96} s={12.5} b={400}>
              {b}
            </Tx>
          </g>
        );
      })}
    </Folha>
  );
}

export function Ferramentas() {
  const l: [string, number][] = [
    ["separar em filas ou em linhas", 8],
    ["ciclo e resto da divisão", 6],
    ["contar por partes", 3],
    ["diferença entre vizinhos", 1],
    ["duas PAs lado a lado", 1],
    ["mesmo denominador", 1],
    ["regra com teste", 1],
  ];
  return (
    <Folha h={204} lisa r="O primeiro passo de cada uma das 21 questões: 8 pediam separar em filas, 6 ciclo e resto, 3 contar por partes, e 1 cada para diferença, duas PAs, mesmo denominador e regra com teste">
      {l.map(([t, n], i) => {
        const y = 4 + i * 29;
        return (
          <g key={t}>
            <Tx x={236} y={y + 16} a="end" s={14} b={i < 2 ? 600 : 400}>
              {t}
            </Tx>
            {Array.from({ length: n }, (_, k) => (
              <rect key={k} x={250 + k * 30} y={y} width={26} height={22} fill={i < 2 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.4} />
            ))}
            <Tx x={250 + n * 30 + 8} y={y + 16} a="start" s={14}>
              {n}
            </Tx>
          </g>
        );
      })}
    </Folha>
  );
}

/* ------------------------------ o contorno da fila ------------------------------ */

export function Silhuetas() {
  const p: [string, string, number[], number][] = [
    ["PA", "degraus iguais", [2, 4, 6, 8, 10, 12, 14], 6],
    ["PG", "dispara", [1, 2, 4, 8, 16, 32], 2.7],
    ["diferenças em PA", "degraus que crescem aos poucos", [1, 2, 4, 7, 11, 16, 22], 3.9],
    ["duas filas", "sobe, desce, sobe", [3, 14, 5, 12, 7, 10, 9, 8], 6],
    ["ciclo", "o mesmo desenho volta", [5, 12, 8, 5, 12, 8, 5, 12], 7],
    ["regra com teste", "desce de leve e despenca", [29, 28, 27, 9, 3, 1], 3],
  ];
  return (
    <Folha h={312} r="Seis contornos: PA sobe em degraus iguais, PG dispara, diferenças em PA crescem aos poucos, duas filas sobem e descem, ciclo repete o desenho, regra com teste desce de leve e despenca">
      {p.map(([a, b, v, u], i) => {
        const cx = 95 + (i % 3) * 185;
        const base = 110 + Math.floor(i / 3) * 156;
        const w = 14;
        const g = 4;
        return (
          <g key={a}>
            <Colunas v={v} x={cx - (v.length * (w + g) - g) / 2} base={base} w={w} g={g} u={u} topo={false} risco={false} cores={(k) => (a === "duas filas" && k % 2 ? cor.tinta : a === "ciclo" && k % 3 === 0 ? cor.marca : cor.papel)} />
            <Tx x={cx} y={base + 17} s={14} f>
              {a}
            </Tx>
            <Tx x={cx} y={base + 34} s={12} b={400} f>
              {b}
            </Tx>
          </g>
        );
      })}
    </Folha>
  );
}

/* ------------------------------ resto ------------------------------ */

export function DozeGrupos() {
  const c = 13;
  const bloco = (x: number, y: number, k: string, cheias = 4) => (
    <g key={k}>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={x + i * c} y={y} width={c} height={16} fill={cheias < 4 ? (i < cheias ? cor.marca : cor.papel) : cor.papel} stroke={cor.tinta} strokeWidth={1.2} strokeDasharray={i < cheias ? undefined : "3 2"} />
      ))}
    </g>
  );
  return (
    <Folha h={140} r="Cinquenta quadradinhos em grupos de 4: doze grupos completos, 48, e sobram 2 de um grupo que não se completou">
      {Array.from({ length: 12 }, (_, k) => bloco(20 + (k % 6) * 64, 22 + Math.floor(k / 6) * 28, `${k}`))}
      {bloco(440, 50, "r", 2)}
      <Chave x1={20} x2={392} y={78} t="12 grupos completos: 12 * 4 = 48" />
      <Chave x1={440} x2={466} y={78} c={cor.verm} />
      <Tx x={453} y={97} s={13} c={cor.verm} f>
        sobram 2
      </Tx>
      <Tx x={466} y={124} s={12.5} b={400} f>
        metade de um grupo
      </Tx>
    </Folha>
  );
}

/* ------------------------------ PA ------------------------------ */

export function AntesDoComeco() {
  return (
    <Folha h={160} r="Voltando do 5 aparecem 2 e menos 1, nas posições 0 e menos 1, que não existem. A PA começa no 5">
      <Fila t={[-1, 2, 5, 8, 11]} s={["+3", "+3", "+3", "+3"]} x={100} pos={["−1", "0", 1, 2, 3]} vazias={[0, 1]} alvo={[2]} />
      <Traco d="M240 42V150" c={cor.azul} e={2.2} />
      <Chave x1={100} x2={220} y={122} c={cor.verm} t="antes do começo" />
      <Chave x1={260} x2={460} y={122} t="a PA que foi dada" />
    </Folha>
  );
}

/** Sobrou resto ou deu exato: onde o pulo para em relação à marca. */
export function PassaDecide() {
  const linha = (y: number, v: number[], marca: number, conta: string, a: string, b: string) => {
    const x = (i: number) => 60 + i * 100;
    return (
      <g key={conta}>
        <Traco d={`M${marca} ${y - 4}V${y + 62}`} c={cor.azul} e={2.4} />
        <Tx x={marca} y={y + 76} s={13} c={cor.azul} f>
          zero
        </Tx>
        {v.map((n, i) => (
          <Caixa key={n} x={x(i) - 22} y={y} w={44} t={n} e={i === 2 ? "alvo" : "normal"} />
        ))}
        {[0, 1].map((i) => (
          <Arco key={i} x1={x(i) + 3} x2={x(i + 1) - 3} y={y - 3} h={15} t="-3" />
        ))}
        <Tx x={316} y={y + 4} a="start" s={14.5} f>
          {conta}
        </Tx>
        <Tx x={316} y={y + 25} a="start" s={13} b={400} f>
          {a}
        </Tx>
        <Tx x={316} y={y + 43} a="start" s={13} b={400} f>
          {b}
        </Tx>
      </g>
    );
  };
  return (
    <Folha h={270} r="Na PA que começa em 50, os 16 pulos param no 2 e o seguinte atravessa o zero. Na que começa em 48, os 16 pulos param exatamente no zero">
      {linha(44, [5, 2, -1], 227, "50 ÷ 3 = 16, resto 2", "Parei antes da marca.", "O pulo seguinte passa.")}
      {linha(176, [3, 0, -3], 160, "48 ÷ 3 = 16, resto 0", "Parei em cima da marca.", "Quem decide é a palavra.")}
    </Folha>
  );
}

export function SemMeio() {
  return (
    <Folha h={150} r="Os termos 3, 7, 11 e 15 têm média 9, que cai no vão entre o 7 e o 11">
      <Fila t={[3, 7, 11, 15]} s={["+4", "+4", "+4"]} />
      <Traco d="M280 58V112" c={cor.verm} e={2.4} />
      <Tx x={280} y={132} s={14} c={cor.verm} f>
        9: a média cai no vão e não é termo
      </Tx>
    </Folha>
  );
}

export function MesesVirada() {
  return (
    <Folha h={136} r="De outubro a março, numerando de 10 a 15, são 5 pulos. Depois de dezembro, 12, janeiro vira 13">
      <Fila t={["out", "nov", "dez", "jan", "fev", "mar"]} s={Array(5).fill("+1")} pos={[10, 11, 12, 13, 14, 15]} w={48} g={36} x={46} fs={15} alvo={[0, 5]} />
      <Traco d="M280 42V118" c={cor.azul} e={2} tr="4 3" />
      <Tx x={280} y={132} s={12.5} c={cor.azul} f>
        virou o ano
      </Tx>
    </Folha>
  );
}

export function Encontro() {
  const X = (v: number) => 96 + v * 4;
  const l: ([string, number, number] | null)[] = [["1º dia", 10, 100], ["2º dia", 14, 94], ["3º dia", 18, 88], null, ["9º dia", 42, 52], ["10º dia", 46, 46]];
  return (
    <Folha h={230} r="A cada dia X anda 4 para a direita e Y anda 6 para a esquerda. A distância cai de 90 para 80, 70, até 10 e zero no 10º dia">
      {l.map((d, i) => {
        const y = 30 + i * 34;
        if (!d)
          return (
            <Tx key={i} x={X(50)} y={y + 6} s={18} f>
              …
            </Tx>
          );
        const [t, a, b] = d;
        return (
          <g key={t}>
            <Tx x={78} y={y + 5} a="end" s={13} f>
              {t}
            </Tx>
            {b > a && <Traco d={`M${X(a)} ${y}H${X(b)}`} c={cor.verm} e={3} />}
            {b - a > 15 && (
              <Tx x={X((a + b) / 2)} y={y + 5} s={13} c={cor.verm} f>
                {`distância ${b - a}`}
              </Tx>
            )}
            <circle cx={X(a)} cy={y} r={7} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.8} />
            <circle cx={X(b)} cy={y} r={a === b ? 11 : 7} fill={a === b ? cor.marca : cor.tinta} stroke={cor.tinta} strokeWidth={1.8} />
            <Tx x={X(a) - (a === b ? 18 : 13)} y={y + 5} a="end" s={12.5} f>
              {a}
            </Tx>
            {a !== b && (
              <Tx x={X(b) + 13} y={y + 5} a="start" s={12.5} f>
                {b}
              </Tx>
            )}
            {b - a === 10 && (
              <Tx x={X(b) + 44} y={y + 5} a="start" s={13} c={cor.verm} f>
                distância 10
              </Tx>
            )}
          </g>
        );
      })}
    </Folha>
  );
}

/* ------------------------------ PG ------------------------------ */

export function SobeDesce() {
  const v = [100, 120, 96];
  const u = 0.95;
  const op = ["*1,20", "*0,80"];
  return (
    <Folha h={176} r="100 aumenta 20% e vira 120; 120 diminui 20% e vira 96, porque os 20% da volta foram tirados do 120">
      {v.map((n, i) => {
        const x = 90 + i * 150;
        return (
          <g key={n}>
            <rect x={x} y={140 - n * u} width={70} height={n * u} fill={i === 2 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.6} />
            <Tx x={x + 35} y={134} s={16}>
              {n}
            </Tx>
            {i > 0 && (
              <>
                <Seta x1={x - 76} y1={92} x2={x - 6} y2={92} c={cor.verm} />
                <Tx x={x - 42} y={84} s={14} c={cor.verm} f>
                  {op[i - 1]}
                </Tx>
              </>
            )}
          </g>
        );
      })}
      <Traco d={`M90 ${140 - 100 * u}H500`} tr="4 3" e={1.2} />
      <Tx x={125} y={160} s={13} b={400} f>
        começo
      </Tx>
      <Tx x={275} y={160} s={13} b={400} f>
        entraram 20
      </Tx>
      <Tx x={425} y={160} s={13} b={400} f>
        saíram 24
      </Tx>
    </Folha>
  );
}

/* ------------------------------ outras ------------------------------ */

/** Da posição para a linha e a coluna, com os três restos possíveis. */
export function LinhaColuna() {
  const p: [number, string, string, string][] = [
    [40, "40 ÷ 3 = 13, resto 1", "14ª linha, 1ª coluna", "13 + 1"],
    [41, "41 ÷ 3 = 13, resto 2", "14ª linha, 2ª coluna", "13 + 1"],
    [42, "42 ÷ 3 = 14, resto 0", "14ª linha, última", "não somo 1"],
  ];
  return (
    <Folha h={170} r="A posição 40 é a primeira da 14ª linha, a 41 é a segunda e a 42 é a última da mesma 14ª linha, com resto zero">
      {p.map(([n, c, l, s], i) => {
        const x = 34 + i * 180;
        return (
          <g key={n}>
            <Tx x={x + 66} y={20} s={13.5} f>
              {c}
            </Tx>
            {[37, 38, 39, 40, 41, 42].map((k, j) => (
              <Caixa key={k} x={x + (j % 3) * 44} y={34 + Math.floor(j / 3) * 32} w={44} h={30} t={k} s={14} e={k === n ? "alvo" : j < 3 ? "clara" : "normal"} />
            ))}
            <Tx x={x + 66} y={120} s={13.5} f>
              {l}
            </Tx>
            <Tx x={x + 66} y={140} s={13} c={cor.verm} f>
              {s}
            </Tx>
          </g>
        );
      })}
      <Tx x={280} y={162} s={12.5} b={400} f>
        em cima, a 13ª linha; embaixo, a 14ª
      </Tx>
    </Folha>
  );
}

export function FaixasAlgarismos() {
  const f: [string, string, string, number, string][] = [
    ["1 a 9", "9 números", "9 posições", 124, "até a 9ª"],
    ["10 a 99", "90 números de 2", "180 posições", 176, "até a 189ª"],
    ["100 a 999", "900 números de 3", "2.700 posições", 220, "até a 2.889ª"],
  ];
  let x = 20;
  return (
    <Folha h={140} r="De 1 a 9 são 9 posições; de 10 a 99 são 90 números e 180 posições; de 100 a 999 são 900 números e 2700 posições">
      {f.map(([a, b, c, w, d], i) => {
        const x0 = x;
        x += w;
        return (
          <g key={a}>
            <Tx x={x0 + w / 2} y={18} s={14.5} f>
              {a}
            </Tx>
            <rect x={x0} y={30} width={w} height={60} fill={i === 1 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.6} />
            <Tx x={x0 + w / 2} y={55} s={13}>
              {b}
            </Tx>
            <Tx x={x0 + w / 2} y={76} s={13} b={400}>
              {c}
            </Tx>
            <Seta x1={x0 + w} y1={108} x2={x0 + w} y2={94} c={cor.azul} />
            <Tx x={x0 + w} y={124} a="end" s={13} c={cor.azul} f>
              {d}
            </Tx>
          </g>
        );
      })}
    </Folha>
  );
}

export function Desvio() {
  return (
    <Folha h={270} r="Um teste: o número é par? Se sim, divide por 2. Se não, tira 1. Saindo de 22: 11, 10, 5, 4, 2">
      <Caixa x={30} y={50} w={76} t="o termo" s={14} />
      <Seta x1={108} y1={70} x2={156} y2={70} />
      <path d="M220 28L282 70L220 112L158 70Z" fill={cor.marca} stroke={cor.tinta} strokeWidth={1.8} />
      <Tx x={220} y={75} s={16}>
        é par?
      </Tx>
      <Seta x1={266} y1={56} x2={352} y2={36} />
      <Tx x={306} y={38} s={13} f>
        sim
      </Tx>
      <Seta x1={266} y1={84} x2={352} y2={106} />
      <Tx x={306} y={110} s={13} f>
        não
      </Tx>
      <rect x={356} y={18} width={150} height={36} rx={18} fill={cor.papel} stroke={cor.verm} strokeWidth={1.8} />
      <Tx x={431} y={41} s={15} c={cor.verm}>
        divide por 2
      </Tx>
      <rect x={356} y={88} width={150} height={36} rx={18} fill={cor.papel} stroke={cor.verm} strokeWidth={1.8} />
      <Tx x={431} y={111} s={15} c={cor.verm}>
        tira 1
      </Tx>
      <Fila t={[22, 11, 10, 5, 4, 2]} s={["÷2", "-1", "÷2", "-1", "÷2"]} y={186} escuras={[1, 3]} />
    </Folha>
  );
}

/* ------------------------------ ciclos ------------------------------ */

export function VaiVolta() {
  return (
    <Folha h={176} r="A B C D C B e de novo A B C D C B. O bloco tem 6 letras, porque o A e o D aparecem uma vez só em cada volta">
      <Fila t={["A", "B", "C", "D", "C", "B", "A", "B", "C", "D", "C", "B"]} x={20} y={40} w={36} g={8} fs={16} alvo={[0, 3, 6, 9]} />
      <Seta x1={26} y1={24} x2={164} y2={24} c={cor.verm} />
      <Tx x={92} y={18} s={12.5} c={cor.verm} f>
        vai
      </Tx>
      <Seta x1={190} y1={24} x2={250} y2={24} c={cor.verm} />
      <Tx x={222} y={18} s={12.5} c={cor.verm} f>
        volta
      </Tx>
      <Chave x1={20} x2={276} y={120} t="bloco de 6" />
      <Chave x1={284} x2={540} y={120} t="começa outro" />
      <Tx x={280} y={166} s={13} f>
        o A e o D, das pontas, aparecem uma vez por volta
      </Tx>
    </Folha>
  );
}

export function BlocoCresce() {
  const l: (number | null)[] = [1, 2, 3, 4, null, 9, 10];
  const c = 26;
  return (
    <Folha h={256} r="Um 1, dois 2, três 3, quatro 4. Até o fim do bloco do 9 são 45 termos, e até o fim do bloco do 10 são 55. O 50º está no bloco do 10">
      <Tx x={92} y={18} a="end" s={12.5} b={400} f>
        o bloco
      </Tx>
      <Tx x={402} y={18} a="start" s={12.5} b={400} f>
        quantos já passaram
      </Tx>
      {l.map((n, i) => {
        const y = 28 + i * 32;
        if (n == null)
          return (
            <Tx key={i} x={230} y={y + 18} s={18} f>
              …
            </Tx>
          );
        return (
          <g key={n}>
            <Tx x={92} y={y + 18} a="end" s={13.5} f>
              {`${n} ${n > 1 ? "vezes" : "vez"}`}
            </Tx>
            {Array.from({ length: n }, (_, k) => (
              <Caixa key={k} x={106 + k * c} y={y} w={c} h={c} t={n} s={13} e={n === 10 && k === 4 ? "alvo" : "normal"} />
            ))}
            <Tx x={402} y={y + 18} a="start" s={13.5} c={cor.azul} f>
              {n < 5 ? `${Array.from({ length: n }, (_, k) => k + 1).join(" + ")}${n > 1 ? ` = ${(n * (n + 1)) / 2}` : ""}` : `${(n * (n + 1)) / 2}${n === 9 ? ", ainda não é 50" : ", já passou de 50"}`}
            </Tx>
          </g>
        );
      })}
    </Folha>
  );
}

const EFE = "M-13 20V-20H14V-11H-3V-3H9V6H-3V20Z";

export function GiraOuEspelha() {
  const p: [number, string, string, string][] = [
    [80, "", "a figura", ""],
    [210, "rotate(90)", "girou 90°", "sentido horário"],
    [340, "rotate(180)", "girou 180°", "ficou de ponta-cabeça"],
    [480, "scale(-1 1)", "espelhada", "nenhum giro dá isto"],
  ];
  return (
    <Folha h={136} r="A letra F girada 90 graus, girada 180 graus e espelhada. Só a espelhada tem os braços para a esquerda com a haste em pé">
      <Traco d="M410 16V84" c={cor.azul} e={2} tr="4 3" />
      {p.map(([x, tr, a, b], i) => (
        <g key={a}>
          <path d={EFE} transform={`translate(${x} 50) ${tr}`} fill={i === 3 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.8} />
          <Tx x={x} y={102} s={13.5} f>
            {a}
          </Tx>
          {b && (
            <Tx x={x} y={120} s={12.5} b={400} f>
              {b}
            </Tx>
          )}
        </g>
      ))}
    </Folha>
  );
}

/** A mesma posição lida pelo quociente e pelo resto. */
export function QuocienteResto() {
  const c: NomeForma[] = ["tri", "cir", "qua", "los"];
  return (
    <Folha h={150} r="50 dividido por 4 dá 12 e resto 2. O 12 diz quantos blocos passaram. O resto 2 diz qual figura do bloco é">
      <Tx x={280} y={44} s={26} f>
        50 ÷ 4 = 12, resto 2
      </Tx>
      <Seta x1={268} y1={54} x2={164} y2={84} c={cor.azul} />
      <Tx x={150} y={106} s={14} c={cor.azul} f>
        quantos blocos passaram
      </Tx>
      <Tx x={150} y={126} s={13} b={400} f>
        serve para contar
      </Tx>
      <Seta x1={392} y1={54} x2={410} y2={80} c={cor.verm} />
      {c.map((n, i) => (
        <g key={n}>
          <rect x={350 + i * 34} y={84} width={34} height={30} fill={i === 1 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.4} />
          <Forma n={n} x={367 + i * 34} y={99} r={8.5} />
        </g>
      ))}
      <Tx x={418} y={134} s={13} b={400} f>
        qual figura do bloco é
      </Tx>
    </Folha>
  );
}

/* ------------------------------ questões de outros cargos ------------------------------ */

export function DezQuinzeDois() {
  const L: ([string, string[]] | null)[] = [
    ["1ª linha", ["10", "15", "2"]],
    ["2ª linha", ["20", "25", "4"]],
    ["3ª linha", ["30", "35", "8"]],
    ["4ª linha", ["40", "45", "16"]],
    ["5ª linha", ["50", "55", "32"]],
    ["6ª linha", ["60", "65", "64"]],
  ];
  return (
    <Folha h={220} r="Linhas de 3: a primeira e a segunda colunas somam 10, a terceira dobra. Na 6ª linha estão 60, 65 e 64">
      {["+10", "+10", "*2"].map((t, k) => (
        <Tx key={k} x={232 + k * 64} y={17} s={13.5} c={cor.verm} f>
          {t}
        </Tx>
      ))}
      {L.map((l, i) => {
        const y = 24 + i * 31;
        return l ? (
          <g key={i}>
            <Tx x={184} y={y + 19} a="end" s={13} b={400} f>
              {l[0]}
            </Tx>
            {l[1].map((t, k) => (
              <Caixa key={k} x={200 + k * 64} y={y} w={64} h={29} t={t} s={15} e={i === 5 && k > 0 ? "alvo" : "normal"} />
            ))}
          </g>
        ) : null;
      })}
      <Tx x={408} y={36} a="start" s={13} f>
        PA, PA e PG
      </Tx>
      <Tx x={408} y={198} a="start" s={13} c={cor.verm} f>
        65 e 64: distância 1
      </Tx>
    </Folha>
  );
}

export function FatoresEmPA() {
  const f = ["*1", "*1,5", "*2", "*2,5", "*3"];
  const x = (i: number) => 20 + i * 96;
  const m = (i: number) => x(i) + 70;
  return (
    <Folha h={180} r="4, 4, 6, 12, 30, 90: os multiplicadores são 1, 1 e meio, 2, 2 e meio e 3, que crescem de meio em meio">
      {[0, 1, 2, 3].map((i) => (
        <Arco key={i} x1={m(i) + 4} x2={m(i + 1) - 4} y={58} h={18} t="+0,5" c={cor.tinta} />
      ))}
      <Fila t={[4, 4, 6, 12, 30, 90]} s={f} x={20} y={100} w={44} g={52} pos={[1, 2, 3, 4, 5, 6]} />
    </Folha>
  );
}

export function FatoresInteiros() {
  const m = (i: number) => 60 + i * 80 + 60;
  return (
    <Folha h={180} r="2, 4, 12, 48, 240: os multiplicadores são 2, 3, 4 e 5, que crescem de 1 em 1. O próximo é vezes 6, e dá 1440">
      {[0, 1, 2, 3].map((i) => (
        <Arco key={i} x1={m(i) + 4} x2={m(i + 1) - 4} y={58} h={18} t="+1" c={cor.tinta} />
      ))}
      <Fila t={[2, 4, 12, 48, 240, "?"]} s={["*2", "*3", "*4", "*5", "*6"]} x={40} y={100} w={44} g={36} alvo={[5]} />
    </Folha>
  );
}

/** O dia de hoje e os dias para trás. */
export function SemanaParaTras() {
  const d = ["seg", "ter", "qua"];
  return (
    <Folha h={120} r="Hoje é quarta. Voltando 2 dias: terça e segunda">
      {d.map((t, i) => (
        <g key={t}>
          <Caixa x={180 + i * 84} y={44} w={48} h={38} t={t} s={15} e={i === 0 ? "alvo" : "normal"} />
          {i > 0 && <Arco x1={180 + i * 84 + 20} x2={180 + (i - 1) * 84 + 28} y={41} h={16} t="-1" />}
        </g>
      ))}
      <Tx x={372} y={104} s={13} f>
        hoje
      </Tx>
      <Tx x={204} y={104} s={13} c={cor.verm} f>
        2 dias antes
      </Tx>
      <Pos x={450} y={62} n="2" />
      <Tx x={468} y={67} a="start" s={13} c={cor.azul} f>
        o resto
      </Tx>
    </Folha>
  );
}
