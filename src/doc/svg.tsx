import type { ReactNode } from "react";

/* Folha quadriculada: 1 quadrado = 20 unidades = 5 mm no papel. */
export const Q = 20;
export const cor = {
  tinta: "#1b1e2b",
  azul: "#1f47c9",
  verm: "#c42b2b",
  marca: "#ffe34d",
  grade: "#d3e1f1",
  cinza: "#565c6c",
  papel: "#ffffff",
  claro: "#eef3fa",
};

/* Largura das letras da Atkinson 600, em em. Serve para recortar a grade atrás do rótulo. */
const LARG: Record<string, number> = {};
const reg = (w: number, s: string) => [...s].forEach((c) => (LARG[c] = w));
reg(0.27, " .,:;·ijíl'");
reg(0.35, "()ftrªº/I");
reg(0.45, "1zcsy");
reg(0.52, "vx7?JLç");
reg(0.58, "Fehnuéêú2oóôõ9g3ETbdpqkaãáà5+−÷=×–→≠≥≤<>");
reg(0.65, "ZS468PBVYRCK0AX");
reg(0.72, "DUHGNwOQ…");
reg(0.88, "MmW%");

export function medir(s: string, fs: number) {
  let t = 0;
  let mini = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === "_" || c === "^") {
      mini = s[i + 1] === "{" ? s.indexOf("}", i) - i - 2 : 1;
      if (s[i + 1] === "{") i++;
      continue;
    }
    if (c === "}") continue;
    t += (LARG[c] ?? 0.58) * (mini > 0 ? 0.68 : 1);
    if (mini > 0) mini--;
  }
  return t * fs;
}

/* Texto com índice e expoente: a_4, a_{20}, 2^{7}. Letra sozinha fica em itálico quando `m`. */
type Pedaco = { t: string; k: 0 | -1 | 1 };
function pedacos(s: string): Pedaco[] {
  const out: Pedaco[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === "_" || c === "^") {
      let a = s[i + 1];
      let j = i + 2;
      if (a === "{") {
        const f = s.indexOf("}", i);
        a = s.slice(i + 2, f);
        j = f + 1;
      }
      out.push({ t: a, k: c === "_" ? -1 : 1 });
      i = j;
    } else {
      let j = i;
      while (j < s.length && s[j] !== "_" && s[j] !== "^") j++;
      out.push({ t: s.slice(i, j), k: 0 });
      i = j;
    }
  }
  return out;
}

const troca = (s: string) => s.replace(/(?<![a-zà-ú])-|-(?![a-zà-ú])/gi, "−").replace(/\*/g, "×");

export function Tx({
  x,
  y,
  s = 14,
  c = cor.tinta,
  a = "middle",
  b = 600,
  f,
  m,
  children,
}: {
  x: number;
  y: number;
  s?: number;
  c?: string;
  a?: "start" | "middle" | "end";
  b?: number;
  f?: boolean | string;
  m?: boolean;
  children: string | number;
}) {
  const t = troca(String(children));
  const ps = pedacos(t);
  const L = medir(t, s);
  const x0 = a === "middle" ? x - L / 2 : a === "end" ? x - L : x;
  let nivel = 0;
  return (
    <>
      {f && <rect x={x0 - 3} y={y - s * 0.84} width={L + 6} height={s * 1.14} fill={typeof f === "string" ? f : cor.papel} />}
      <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} fontWeight={b}>
        {ps.length === 1 && !m
          ? ps[0].t
          : ps.map((p, i) => {
              const alvo = p.k === -1 ? 0.22 * s : p.k === 1 ? -0.36 * s : 0;
              const dy = alvo - nivel;
              nivel = alvo;
              return (
                <tspan
                  key={i}
                  dy={dy || undefined}
                  fontSize={p.k ? s * 0.68 : undefined}
                  fontStyle={/^[a-zS]$/.test(p.t.trim()) ? "italic" : undefined}
                >
                  {p.t}
                </tspan>
              );
            })}
      </text>
    </>
  );
}

export function Grade({ w, h, x = 0, y = 0, passo = Q, c = cor.grade, e = 0.8 }: { w: number; h: number; x?: number; y?: number; passo?: number; c?: string; e?: number }) {
  let d = "";
  for (let i = 0; i <= w + 0.01; i += passo) d += `M${x + i} ${y}v${h}`;
  for (let j = 0; j <= h + 0.01; j += passo) d += `M${x} ${y + j}h${w}`;
  return <path d={d} stroke={c} strokeWidth={e} fill="none" />;
}

/** Pedaço de folha quadriculada. */
export function Folha({ w = 560, h, r, lisa, cheia, children }: { w?: number; h: number; r: string; lisa?: boolean; /** Ocupa a largura toda e não rola para o lado. */ cheia?: boolean; children: ReactNode }) {
  return (
    <svg viewBox={`-1 -1 ${w + 2} ${h + 2}`} role="img" aria-label={r} className={cheia ? "folha estreita" : "folha"} style={cheia ? undefined : { maxWidth: `${(w / 560) * 100}%` }}>
      {!lisa && <Grade w={w} h={h} />}
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Peças                                                               */
/* ------------------------------------------------------------------ */

type Estilo = "normal" | "alvo" | "vazia" | "escura" | "clara";

export function Caixa({ x, y, w = 40, h = 40, t, e = "normal", s = 17 }: { x: number; y: number; w?: number; h?: number; t?: string | number | null; e?: Estilo; s?: number }) {
  const fundo = e === "alvo" ? cor.marca : e === "escura" ? cor.tinta : e === "clara" ? cor.claro : cor.papel;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={fundo} stroke={cor.tinta} strokeWidth={1.6} strokeDasharray={e === "vazia" ? "5 4" : undefined} />
      {t != null && t !== "" && (
        <Tx x={x + w / 2} y={y + h / 2 + s * 0.35} s={s} c={e === "escura" ? cor.papel : cor.tinta}>
          {t}
        </Tx>
      )}
    </g>
  );
}

/** Posição: sempre azul e dentro de um círculo. */
export function Pos({ x, y, n, cheio }: { x: number; y: number; n: number | string; cheio?: boolean }) {
  const s = String(n).length > 2 ? 9.5 : 11.5;
  return (
    <g>
      <circle cx={x} cy={y} r={10} fill={cheio ? cor.azul : cor.papel} stroke={cor.azul} strokeWidth={1.4} />
      <Tx x={x} y={y + s * 0.36} s={s} c={cheio ? cor.papel : cor.azul}>
        {n}
      </Tx>
    </g>
  );
}

function ponta(x: number, y: number, ang: number, c: string, L = 7.5) {
  const f = (d: number) => `${(x - L * Math.cos(ang + d)).toFixed(1)} ${(y - L * Math.sin(ang + d)).toFixed(1)}`;
  return <path d={`M${x} ${y}L${f(0.45)}L${f(-0.45)}Z`} fill={c} />;
}

/** Pulo de um termo para o outro: sempre vermelho, pois é a razão. */
export function Arco({ x1, x2, y, h = 20, t, c = cor.verm, baixo, s = 13, tracejado }: { x1: number; x2: number; y: number; h?: number; t?: string; c?: string; baixo?: boolean; s?: number; tracejado?: boolean }) {
  const m = (x1 + x2) / 2;
  const k = baixo ? 1 : -1;
  const cy = y + k * 2 * h;
  const ang = Math.atan2(y - cy, x2 - m);
  return (
    <g>
      <path d={`M${x1} ${y}Q${m} ${cy} ${x2} ${y}`} fill="none" stroke={c} strokeWidth={1.7} strokeDasharray={tracejado ? "4 3" : undefined} />
      {ponta(x2, y, ang, c)}
      {t && (
        <Tx x={m} y={y + k * h + s * 0.36} s={s} c={c} f>
          {t}
        </Tx>
      )}
    </g>
  );
}

export function Seta({ x1, y1, x2, y2, c = cor.tinta, e = 1.6, tracejada, dupla }: { x1: number; y1: number; x2: number; y2: number; c?: string; e?: number; tracejada?: boolean; dupla?: boolean }) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  return (
    <g>
      <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke={c} strokeWidth={e} fill="none" strokeDasharray={tracejada ? "4 3" : undefined} />
      {ponta(x2, y2, ang, c)}
      {dupla && ponta(x1, y1, ang + Math.PI, c)}
    </g>
  );
}

export function Traco({ d, c = cor.tinta, e = 1.6, tr, f = "none" }: { d: string; c?: string; e?: number; tr?: string; f?: string }) {
  return <path d={d} stroke={c} strokeWidth={e} fill={f} strokeDasharray={tr} strokeLinejoin="round" />;
}

/** Colchete horizontal com rótulo. `cima` abre para baixo (fica acima do desenho). */
export function Chave({ x1, x2, y, t, cima, c = cor.tinta, s = 13 }: { x1: number; x2: number; y: number; t?: string; cima?: boolean; c?: string; s?: number }) {
  const k = cima ? 1 : -1;
  return (
    <g>
      <path d={`M${x1} ${y + 6 * k}V${y}H${x2}V${y + 6 * k}`} fill="none" stroke={c} strokeWidth={1.4} />
      {t && (
        <Tx x={(x1 + x2) / 2} y={cima ? y - 6 : y + s + 4} s={s} c={c} f>
          {t}
        </Tx>
      )}
    </g>
  );
}

/** Fila de caixas com pulos em cima e posições embaixo. */
export function Fila({
  t,
  s,
  pos = true,
  alvo = [],
  vazias = [],
  escuras = [],
  w = 40,
  g = 40,
  h = 40,
  x,
  y = 40,
  W = 560,
  fs = 17,
  ha = 20,
  cs,
  sfs = 13,
}: {
  t: (string | number | null)[];
  s?: (string | null)[];
  pos?: boolean | (number | string | null)[];
  alvo?: number[];
  vazias?: number[];
  escuras?: number[];
  w?: number;
  g?: number;
  h?: number;
  x?: number;
  y?: number;
  W?: number;
  fs?: number;
  ha?: number;
  cs?: string;
  sfs?: number;
}) {
  const n = t.length;
  const tot = n * w + (n - 1) * g;
  const x0 = x ?? Math.round((W - tot) / 2 / Q) * Q;
  const cx = (i: number) => x0 + i * (w + g) + w / 2;
  return (
    <g>
      {t.map((v, i) =>
        v === "…" ? (
          <Tx key={i} x={cx(i)} y={y + h / 2 + 5} s={20} f>
            …
          </Tx>
        ) : (
          <Caixa key={i} x={x0 + i * (w + g)} y={y} w={w} h={h} t={v} s={fs} e={alvo.includes(i) ? "alvo" : vazias.includes(i) ? "vazia" : escuras.includes(i) ? "escura" : "normal"} />
        ),
      )}
      {s?.map((r, i) => (r == null ? null : <Arco key={i} x1={cx(i) + 3} x2={cx(i + 1) - 3} y={y - 3} h={ha} t={r} c={cs} s={sfs} />))}
      {pos &&
        t.map((v, i) => {
          const p = Array.isArray(pos) ? pos[i] : v === "…" ? null : i + 1;
          return p == null ? null : <Pos key={i} x={cx(i)} y={y + h + 17} n={p} />;
        })}
    </g>
  );
}

/** Colunas de quadradinhos: cada unidade do valor vira um pedaço de altura `u`. */
export function Colunas({
  v,
  x,
  base,
  w = 20,
  g = 20,
  u = 10,
  cheia,
  cores,
  topo = true,
  risco = true,
  fs = 13,
}: {
  v: number[];
  x: number;
  base: number;
  w?: number;
  g?: number;
  u?: number;
  cheia?: (i: number) => boolean;
  cores?: (i: number) => string;
  topo?: boolean | string[];
  risco?: boolean;
  fs?: number;
}) {
  return (
    <g>
      {v.map((n, i) => {
        const X = x + i * (w + g);
        const alt = Math.abs(n) * u;
        const Y = n >= 0 ? base - alt : base;
        const fundo = cores ? cores(i) : cheia?.(i) ? cor.tinta : cor.papel;
        let d = "";
        if (risco) for (let k = 1; k < Math.abs(n); k++) d += `M${X} ${Y + k * u}h${w}`;
        const rot = Array.isArray(topo) ? topo[i] : troca(String(n));
        return (
          <g key={i}>
            <rect x={X} y={Y} width={w} height={alt} fill={fundo} stroke={cor.tinta} strokeWidth={1.5} />
            {d && <path d={d} stroke={fundo === cor.tinta ? cor.papel : cor.tinta} strokeWidth={0.6} opacity={0.65} />}
            {topo && (
              <Tx x={X + w / 2} y={n >= 0 ? Y - 5 : Y + alt + fs + 2} s={fs} f>
                {rot}
              </Tx>
            )}
          </g>
        );
      })}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Formas dos ciclos                                                   */
/* ------------------------------------------------------------------ */

export type NomeForma = "tri" | "cir" | "qua" | "los" | "est" | "triv" | "cirv" | "quav" | "losv" | "estv" | "pau" | "our" | "cop" | "esp";

/* Naipes desenhados em um quadrado de 20 por 20, com centro no zero. */
const bola = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const NAIPE: Record<string, string> = {
  pau: `${bola(0, -5, 4.7)}${bola(-5.2, 2.4, 4.7)}${bola(5.2, 2.4, 4.7)}M-1.8 -4L-1.6 3L-3.2 10H3.2L1.6 3L1.8 -4Z`,
  our: "M0 -10.5L7.6 0L0 10.5L-7.6 0Z",
  cop: "M0 9.5C-4 5 -10 1.5 -10 -4C-10 -7.6 -7.6 -9.4 -5 -9.4C-2.6 -9.4 -0.9 -7.8 0 -5.6C0.9 -7.8 2.6 -9.4 5 -9.4C7.6 -9.4 10 -7.6 10 -4C10 1.5 4 5 0 9.5Z",
  esp: "M0 -10.5C4 -5.5 9.8 -1.5 9.8 3.2C9.8 6.2 7.6 7.8 5.2 7.8C3.4 7.8 1.9 7 1.2 5.6L3 10.2H-3L-1.2 5.6C-1.9 7 -3.4 7.8 -5.2 7.8C-7.6 7.8 -9.8 6.2 -9.8 3.2C-9.8 -1.5 -4 -5.5 0 -10.5Z",
};

export function Forma({ n, x, y, r = 9 }: { n: NomeForma; x: number; y: number; r?: number }) {
  if (n in NAIPE) return <path d={NAIPE[n]} transform={`translate(${x} ${y}) scale(${r / 10})`} fill={cor.tinta} />;
  const vazia = n.endsWith("v");
  const base = vazia ? n.slice(0, -1) : n;
  const p = { fill: vazia ? cor.papel : cor.tinta, stroke: cor.tinta, strokeWidth: 1.7, strokeLinejoin: "round" as const };
  if (base === "cir") return <circle cx={x} cy={y} r={r * 0.92} {...p} />;
  if (base === "qua") return <rect x={x - r * 0.85} y={y - r * 0.85} width={r * 1.7} height={r * 1.7} {...p} />;
  let pts: [number, number][] = [];
  if (base === "tri") pts = [[0, -0.95], [1, 0.8], [-1, 0.8]];
  if (base === "los") pts = [[0, -1.1], [0.85, 0], [0, 1.1], [-0.85, 0]];
  if (base === "est")
    pts = Array.from({ length: 10 }, (_, i) => {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const k = i % 2 ? 0.45 : 1.1;
      return [k * Math.cos(a), k * Math.sin(a)];
    });
  return <path d={"M" + pts.map(([a, b]) => `${(x + a * r).toFixed(1)} ${(y + b * r).toFixed(1)}`).join("L") + "Z"} {...p} />;
}

const NOMES: Record<string, string> = { tri: "triângulo", cir: "círculo", qua: "quadrado", los: "losango", est: "estrela", pau: "paus", our: "ouros", cop: "copas", esp: "espadas" };

export function FormaTexto({ nome }: { nome: NomeForma }) {
  const v = nome.endsWith("v");
  return (
    <svg viewBox="-12 -12 24 24" className="forma" role="img" aria-label={NOMES[v ? nome.slice(0, -1) : nome] + (v ? " vazio" : "")}>
      <Forma n={nome} x={0} y={0} r={9} />
    </svg>
  );
}
