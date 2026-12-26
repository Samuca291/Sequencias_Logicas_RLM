/* Tinta, medidas e peças de desenho. Tudo o que um SVG do caderno usa e que não depende da folha nem das etapas. */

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
  verde: "#17703f",
  /* fundos claros: um para cada cor que fala */
  vermF: "#fdeae8",
  azulF: "#e6edfd",
  marcaF: "#fff7c9",
  verdeF: "#e2f4e8",
  sombra: "#d5dfec",
  borda: "#c4d2e6",
};

/** Dentro do SVG a cor é fixa, pois a folha é sempre branca. No texto da página ela acompanha o tema. */
const NO_TEXTO: Record<string, string> = { [cor.verm]: "var(--color-verm)", [cor.azul]: "var(--color-azul)", [cor.verde]: "var(--color-verde)" };
export const corNoTexto = (c?: string) => (c ? { color: NO_TEXTO[c] ?? c } : undefined);

/** O fundo que combina com a cor do traço. */
export const fundoDe = (c: string) => (c === cor.verm ? cor.vermF : c === cor.azul ? cor.azulF : c === cor.verde ? cor.verdeF : cor.claro);

/* Largura das letras da Atkinson 600, em em. Serve para recortar a grade atrás do rótulo. */
const LARG: Record<string, number> = {};
const reg = (w: number, s: string) => [...s].forEach((c) => (LARG[c] = w));
reg(0.27, " \u00a0.,:;·ijíl'");
reg(0.35, "()ftrªº/I");
reg(0.45, "1zcsy");
reg(0.52, "vx7?JLç");
reg(0.58, "Fehnuéêú2oóôõ9g3ETbdpqkaãáà5+−÷=×–→≠≥≤<>");
reg(0.65, "ZS468PBVYRCK0AX");
reg(0.72, "DUHGNwOQ…");
reg(0.88, "MmW%");
reg(0.45, "“”");
reg(0.24, "‘’!|");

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
export type Pedaco = { t: string; k: 0 | -1 | 1 };
export function pedacos(s: string): Pedaco[] {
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

export const troca = (s: string) => s.replace(/(?<![a-zà-ú])-|-(?![a-zà-ú])/gi, "−").replace(/\*/g, "×");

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

/* ------------------------------------------------------------------ */
/* Texto com destaque dentro do desenho                                */
/* ------------------------------------------------------------------ */

/*
 * **negrito**, @r{vermelho: o pulo}, @p{azul: a posição}, @v{verde: confere}.
 * As mesmas letras do texto corrido, para a nota do desenho falar a mesma língua da conta.
 */
export type Trecho = { t: string; b?: boolean; c?: string };
const CORES: Record<string, string> = { r: cor.verm, p: cor.azul, v: cor.verde };

export function trechos(s: string): Trecho[] {
  const out: Trecho[] = [];
  const re = /\*\*(.+?)\*\*|@([rpv])\{((?:[^{}]|\{[^{}]*\})*)\}/g;
  let i = 0;
  for (const m of s.matchAll(re)) {
    if (m.index > i) out.push({ t: troca(s.slice(i, m.index)) });
    out.push(m[1] != null ? { t: troca(m[1]), b: true } : { t: troca(m[3]), b: true, c: CORES[m[2]] });
    i = m.index + m[0].length;
  }
  if (i < s.length) out.push({ t: troca(s.slice(i)) });
  return out;
}

/** Quebra em linhas pela largura medida. Palavra colada em pontuação não se separa dela. */
export function quebrar(s: string, fs: number, larg: number): Trecho[][] {
  const palavras: Trecho[][] = [[]];
  for (const p of trechos(s))
    /* conta curta não se parte: o igual e os sinais seguram o que está dos dois lados */
    p.t.replace(/ ([=×÷+−]) /g, "\u00a0$1\u00a0").replace(/ ([=×÷+−])$/, "\u00a0$1").replace(/R\$ /g, "R$\u00a0").split(" ").forEach((x, i) => {
      if (i) palavras.push([]);
      if (x) palavras[palavras.length - 1].push({ ...p, t: x });
    });
  const mede = (w: Trecho[]) => w.reduce((a, p) => a + medir(p.t, fs) * (p.b ? 1 : 0.97), 0);
  const linhas: Trecho[][] = [[]];
  let ocupado = 0;
  for (const w of palavras) {
    if (!w.length) continue;
    const m = mede(w);
    const linha = linhas[linhas.length - 1];
    if (linha.length && ocupado + 0.27 * fs + m > larg) {
      linhas.push([...w]);
      ocupado = m;
    } else {
      if (linha.length) {
        ocupado += 0.27 * fs;
        linha.push({ ...w[0], t: " " + w[0].t }, ...w.slice(1));
      } else linha.push(...w);
      ocupado += m;
    }
  }
  return linhas;
}

export const larguraDe = (l: Trecho[], fs: number) => l.reduce((a, p) => a + medir(p.t, fs) * (p.b ? 1 : 0.97), 0);

export function LinhaRica({ l, x, y, s, a = "start", c = cor.tinta }: { l: Trecho[]; x: number; y: number; s: number; a?: "start" | "middle" | "end"; c?: string }) {
  let nivel = 0;
  return (
    <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} fontWeight={400} xmlSpace="preserve">
      {l.flatMap((p, i) =>
        pedacos(p.t).map((q, j) => {
          const alvo = q.k === -1 ? 0.22 * s : q.k === 1 ? -0.36 * s : 0;
          const dy = alvo - nivel;
          nivel = alvo;
          return (
            <tspan key={`${i}-${j}`} dy={dy || undefined} fontSize={q.k ? s * 0.68 : undefined} fontWeight={p.b ? 600 : undefined} fill={p.c}>
              {q.t}
            </tspan>
          );
        }),
      )}
    </text>
  );
}

/** Uma linha de comentário com destaque. `f` apaga a grade atrás dela. */
export function Rico({ x, y, s = 13, a = "start", c, f, children }: { x: number; y: number; s?: number; a?: "start" | "middle" | "end"; c?: string; f?: boolean | string; children: string }) {
  const l = trechos(children);
  const L = larguraDe(l, s);
  const x0 = a === "middle" ? x - L / 2 : a === "end" ? x - L : x;
  return (
    <>
      {f && <rect x={x0 - 4} y={y - s * 0.95} width={L + 8} height={s * 1.36} rx={4} fill={typeof f === "string" ? f : cor.papel} />}
      <LinhaRica l={l} x={x} y={y} s={s} a={a} c={c} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Peças                                                               */
/* ------------------------------------------------------------------ */

export type Estilo = "normal" | "alvo" | "vazia" | "escura" | "clara" | "certa" | "fora";
const FUNDO: Record<Estilo, string> = { normal: cor.papel, alvo: cor.marca, vazia: cor.papel, escura: cor.tinta, clara: cor.claro, certa: cor.verdeF, fora: cor.vermF };

export function Caixa({ x, y, w = 40, h = 40, t, e = "normal", s = 17, chata }: { x: number; y: number; w?: number; h?: number; t?: string | number | null; e?: Estilo; s?: number; /** Casa de tabela: sem canto redondo e sem sombra. */ chata?: boolean }) {
  const traco = e === "certa" ? cor.verde : e === "fora" ? cor.verm : cor.tinta;
  return (
    <g>
      {!chata && e !== "vazia" && <rect x={x + 2.6} y={y + 2.8} width={w} height={h} rx={5} fill={cor.sombra} />}
      <rect x={x} y={y} width={w} height={h} rx={chata ? 0 : 5} fill={FUNDO[e]} stroke={traco} strokeWidth={chata ? 1.3 : 1.7} strokeDasharray={e === "vazia" ? "5 4" : undefined} />
      {t != null && t !== "" && (
        <Tx x={x + w / 2} y={y + h / 2 + s * 0.35} s={s} c={e === "escura" ? cor.papel : e === "fora" ? cor.verm : cor.tinta}>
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
      <circle cx={x} cy={y} r={10.5} fill={cheio ? cor.azul : cor.azulF} stroke={cor.azul} strokeWidth={1.5} />
      <Tx x={x} y={y + s * 0.36} s={s} c={cheio ? cor.papel : cor.azul}>
        {n}
      </Tx>
    </g>
  );
}

function ponta(x: number, y: number, ang: number, c: string, L = 8.5) {
  const f = (d: number, k = L) => `${(x - k * Math.cos(ang + d)).toFixed(1)} ${(y - k * Math.sin(ang + d)).toFixed(1)}`;
  return <path d={`M${x} ${y}L${f(0.42)}L${f(0, L * 0.68)}L${f(-0.42)}Z`} fill={c} stroke={c} strokeWidth={0.6} strokeLinejoin="round" />;
}

/** Etiqueta arredondada, com a cor de quem ela fala. */
export function Pilula({ x, y, t, c = cor.verm, s = 13, w, cheia }: { x: number; y: number; t: string; c?: string; s?: number; w?: number; cheia?: boolean }) {
  const L = w ?? medir(troca(t), s) + s * 0.95;
  const A = s * 1.42;
  return (
    <g>
      <rect x={x - L / 2} y={y - A / 2} width={L} height={A} rx={A / 2} fill={cheia ? c : fundoDe(c)} stroke={w ? c : cor.papel} strokeWidth={1.5} />
      <Tx x={x} y={y + s * 0.355} s={s} c={cheia ? cor.papel : c}>
        {t}
      </Tx>
    </g>
  );
}

/** Pulo de um termo para o outro: sempre vermelho, pois é a razão. */
export function Arco({ x1, x2, y, h = 20, t, c = cor.verm, baixo, s = 13, tracejado }: { x1: number; x2: number; y: number; h?: number; t?: string; c?: string; baixo?: boolean; s?: number; tracejado?: boolean }) {
  const m = (x1 + x2) / 2;
  const k = baixo ? 1 : -1;
  const cy = y + k * 2 * h;
  const ang = Math.atan2(y - cy, x2 - m);
  return (
    <g>
      <path d={`M${x1} ${y}Q${m} ${cy} ${x2} ${y}`} fill="none" stroke={c} strokeWidth={1.9} strokeLinecap="round" strokeDasharray={tracejado ? "4 4" : undefined} />
      <circle cx={x1} cy={y} r={2.3} fill={c} />
      {ponta(x2, y, ang, c)}
      {t && <Pilula x={m} y={y + k * h} t={t} c={c} s={s} />}
    </g>
  );
}

export function Seta({ x1, y1, x2, y2, c = cor.tinta, e = 1.7, tracejada, dupla }: { x1: number; y1: number; x2: number; y2: number; c?: string; e?: number; tracejada?: boolean; dupla?: boolean }) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const k = Math.min(5, Math.hypot(x2 - x1, y2 - y1) / 3);
  return (
    <g>
      <path d={`M${x1} ${y1}L${(x2 - k * Math.cos(ang)).toFixed(1)} ${(y2 - k * Math.sin(ang)).toFixed(1)}`} stroke={c} strokeWidth={e} fill="none" strokeLinecap="round" strokeDasharray={tracejada ? "4 4" : undefined} />
      {ponta(x2, y2, ang, c)}
      {dupla && ponta(x1, y1, ang + Math.PI, c)}
    </g>
  );
}

export function Traco({ d, c = cor.tinta, e = 1.6, tr, f = "none" }: { d: string; c?: string; e?: number; tr?: string; f?: string }) {
  return <path d={d} stroke={c} strokeWidth={e} fill={f} strokeDasharray={tr} strokeLinejoin="round" strokeLinecap={tr ? undefined : "round"} />;
}

/** Colchete horizontal com rótulo. `cima` abre para baixo (fica acima do desenho). */
export function Chave({ x1, x2, y, t, cima, c = cor.tinta, s = 13, fundo = cor.papel }: { x1: number; x2: number; y: number; t?: string; cima?: boolean; c?: string; s?: number; /** Cor atrás do rótulo, quando ele fica sobre uma área pintada. */ fundo?: string }) {
  const k = cima ? 1 : -1;
  const m = (x1 + x2) / 2;
  const q = Math.min(5, (x2 - x1) / 4);
  return (
    <g>
      <path d={`M${x1} ${y + 7 * k}Q${x1} ${y} ${x1 + q} ${y}H${m - q}Q${m} ${y} ${m} ${y - 4 * k}Q${m} ${y} ${m + q} ${y}H${x2 - q}Q${x2} ${y} ${x2} ${y + 7 * k}`} fill="none" stroke={c} strokeWidth={1.7} strokeLinecap="round" />
      {t && (
        <Rico x={m} y={cima ? y - 9 : y + s + 6} s={s} c={c} a="middle" f={fundo}>
          {`**${t.replace(/\*/g, "×")}**`}
        </Rico>
      )}
    </g>
  );
}

/** Serve ou não serve. */
export function Visto({ x, y, ok, r = 8.5 }: { x: number; y: number; ok: boolean; r?: number }) {
  const k = r / 8.5;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={ok ? cor.verde : cor.verm} />
      <path d={ok ? `M${x - 4 * k} ${y + 0.4 * k}l${2.8 * k} ${3 * k}l${5 * k} ${-6 * k}` : `M${x - 3 * k} ${y - 3 * k}l${6 * k} ${6 * k}M${x + 3 * k} ${y - 3 * k}l${-6 * k} ${6 * k}`} stroke={cor.papel} strokeWidth={2 * k} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}
