import { createContext, useContext, useState, useSyncExternalStore, type ReactNode } from "react";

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

/** O fundo que combina com a cor do traço. */
const fundoDe = (c: string) => (c === cor.verm ? cor.vermF : c === cor.azul ? cor.azulF : c === cor.verde ? cor.verdeF : cor.claro);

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

/* ------------------------------------------------------------------ */
/* Texto com destaque dentro do desenho                                */
/* ------------------------------------------------------------------ */

/*
 * **negrito**, @r{vermelho: o pulo}, @p{azul: a posição}, @v{verde: confere}.
 * As mesmas letras do texto corrido, para a nota do desenho falar a mesma língua da conta.
 */
type Trecho = { t: string; b?: boolean; c?: string };
const CORES: Record<string, string> = { r: cor.verm, p: cor.azul, v: cor.verde };

function trechos(s: string): Trecho[] {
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
function quebrar(s: string, fs: number, larg: number): Trecho[][] {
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

const larguraDe = (l: Trecho[], fs: number) => l.reduce((a, p) => a + medir(p.t, fs) * (p.b ? 1 : 0.97), 0);

function LinhaRica({ l, x, y, s, a = "start", c = cor.tinta }: { l: Trecho[]; x: number; y: number; s: number; a?: "start" | "middle" | "end"; c?: string }) {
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
/* Etapas: a figura se monta na ordem em que eu faria no papel         */
/* ------------------------------------------------------------------ */

/** 0 mostra tudo (é o que vai para o PDF). De 1 em diante, só o que já foi feito. */
const Etapa = createContext(0);

/** Só aparece quando a montagem chega na etapa `n`. */
export function Et({ n, children }: { n: number; children: ReactNode }) {
  const agora = useContext(Etapa);
  return (
    <g className="et" style={agora && n > agora ? { opacity: 0 } : undefined}>
      {children}
    </g>
  );
}

/** O que ocupa o lugar enquanto a etapa `n` não chega. Fora da montagem, não aparece. */
export function Ate({ n, children }: { n: number; children: ReactNode }) {
  const agora = useContext(Etapa);
  return agora && agora < n ? <g>{children}</g> : null;
}

/** Letra que liga um ponto do desenho à nota de baixo. */
export function Selo({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <rect x={x - 8.5} y={y - 8.5} width={17} height={17} rx={4.5} fill={cor.tinta} stroke={cor.papel} strokeWidth={1.4} />
      <text x={x} y={y + 4} fontSize={12} fontWeight={600} textAnchor="middle" fill={cor.papel}>
        {"abcdefgh"[n - 1]}
      </text>
    </g>
  );
}

/* No celular a nota sai de dentro do desenho e vira texto comum embaixo dele: ler não pode exigir arrastar para o lado. */
const tela = typeof window === "undefined" || !window.matchMedia ? null : window.matchMedia("screen and (max-width: 40rem)");
const ouvir = (avisa: () => void) => {
  tela?.addEventListener("change", avisa);
  return () => tela?.removeEventListener("change", avisa);
};
const useCelular = () => useSyncExternalStore(ouvir, () => tela?.matches ?? false, () => false);

/** A mesma nota do desenho, escrita como texto da página. */
function NotaTexto({ s }: { s: string }) {
  return trechos(s).map((p, i) => {
    const dentro = pedacos(p.t).map((q, j) => (q.k === -1 ? <sub key={j}>{q.t}</sub> : q.k === 1 ? <sup key={j}>{q.t}</sup> : q.t));
    return p.b ? (
      <b key={i} style={p.c ? { color: p.c } : undefined}>
        {dentro}
      </b>
    ) : (
      <span key={i}>{dentro}</span>
    );
  });
}

/** Pedaço de folha quadriculada, com título em cima e as notas de leitura embaixo. */
export function Folha({
  w = 560,
  h,
  r,
  lisa,
  cheia,
  t,
  n,
  children,
}: {
  w?: number;
  h: number;
  r: string;
  lisa?: boolean;
  /** Ocupa a largura toda e não rola para o lado. */
  cheia?: boolean;
  /** O que olhar neste desenho. */
  t?: string;
  /** Notas de leitura, na ordem em que eu faria. Duas ou mais viram etapas na tela. */
  n?: string[];
  children: ReactNode;
}) {
  const [etapa, setEtapa] = useState(0);
  const celular = useCelular() && !cheia;
  const B = 12;
  const S = 13;
  const topo = t ? 33 : 0;
  const varias = (n?.length ?? 0) > 1;
  const recuo = varias ? 26 : 2;
  let y = topo + h + 21;
  const notas = (celular ? [] : (n ?? [])).map((s) => {
    const l = quebrar(s, S, w - recuo - 6);
    const ini = y;
    y += l.length * 17 + 7;
    return { l, y: ini };
  });
  const total = notas.length ? y - 6 : topo + h;
  const ultima = n?.length ?? 0;
  return (
    <div className={cheia ? "quadro estreita" : "quadro"} style={cheia ? undefined : { maxWidth: `${(w / 560) * 100}%` }}>
      <svg viewBox={`${-B - 1} -1 ${w + 2 * B + 2} ${total + 2}`} role="img" aria-label={r} className={cheia ? "folha estreita" : "folha"}>
        <rect x={-B} y={0} width={w + 2 * B} height={total} rx={9} fill={cor.papel} />
        {!lisa && (
          <g transform={`translate(0 ${topo})`}>
            <Grade w={w} h={h} />
          </g>
        )}
        {t && (
          <>
            <path d={`M${-B} ${topo}V9a9 9 0 0 1 9 -9H${w + B - 9}a9 9 0 0 1 9 9V${topo}Z`} fill={cor.claro} />
            <path d={`M${-B} ${topo}H${w + B}`} stroke={cor.borda} strokeWidth={1} />
            <text x={2} y={22} fontSize={15.5} fontWeight={700} fill={cor.tinta} className="titulo-fig">
              {troca(t)}
            </text>
          </>
        )}
        <Etapa.Provider value={etapa}>
          <g transform={topo ? `translate(0 ${topo})` : undefined}>{children}</g>
        </Etapa.Provider>
        {notas.length > 0 && <path d={`M${-B} ${topo + h}H${w + B}`} stroke={cor.borda} strokeWidth={1} />}
        {notas.map((k, i) => (
          <g key={i} className="et" style={etapa && i + 1 > etapa ? { opacity: 0 } : undefined}>
            {etapa === i + 1 && <rect x={-4} y={k.y - 15.5} width={w + 8} height={k.l.length * 17 + 5} rx={5} fill={cor.marcaF} />}
            {varias && <Selo x={10} y={k.y - 4.5} n={i + 1} />}
            {k.l.map((l, j) => (
              <LinhaRica key={j} l={l} x={recuo} y={k.y + j * 17} s={S} />
            ))}
          </g>
        ))}
        <rect x={-B} y={0} width={w + 2 * B} height={total} rx={9} fill="none" stroke={cor.borda} strokeWidth={1.3} />
      </svg>
      {celular && n && (
        <ol className={varias ? "notas so-tela" : "notas uma so-tela"}>
          {n.map((s, i) => (
            <li key={i} className={etapa === i + 1 ? "agora" : etapa && i + 1 > etapa ? "depois" : undefined}>
              <NotaTexto s={s} />
            </li>
          ))}
        </ol>
      )}
      {varias && !cheia && (
        <div className="montar so-tela">
          {etapa === 0 ? (
            <button type="button" onClick={() => setEtapa(1)}>
              Montar passo a passo
            </button>
          ) : (
            <>
              <button type="button" onClick={() => setEtapa(etapa - 1)} disabled={etapa === 1}>
                Voltar
              </button>
              <span aria-live="polite">
                Passo {etapa} de {ultima}
              </span>
              {etapa < ultima ? (
                <button type="button" onClick={() => setEtapa(etapa + 1)}>
                  Avançar
                </button>
              ) : (
                <button type="button" onClick={() => setEtapa(1)}>
                  Do começo
                </button>
              )}
              <button type="button" onClick={() => setEtapa(0)}>
                Ver tudo
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Peças                                                               */
/* ------------------------------------------------------------------ */

type Estilo = "normal" | "alvo" | "vazia" | "escura" | "clara" | "certa" | "fora";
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
  es = 0,
  ep = 0,
  rev = {},
  sob,
  fundo,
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
  /** Etapa em que os pulos aparecem: uma para todos ou uma para cada. */
  es?: number | number[];
  /** Etapa em que as posições aparecem. */
  ep?: number;
  /** Caixa que fica com “?” até a etapa dada. */
  rev?: Record<number, number>;
  /** Uma anotação embaixo de cada posição. */
  sob?: (string | null)[];
  /** Cor atrás das reticências, quando a fila fica sobre uma área pintada. */
  fundo?: string;
}) {
  const n = t.length;
  const tot = n * w + (n - 1) * g;
  const x0 = x ?? Math.round((W - tot) / 2 / Q) * Q;
  const cx = (i: number) => x0 + i * (w + g) + w / 2;
  const estilo = (i: number): Estilo => (alvo.includes(i) ? "alvo" : vazias.includes(i) ? "vazia" : escuras.includes(i) ? "escura" : "normal");
  const chata = g < 6;
  return (
    <g>
      {t.map((v, i) => {
        const X = x0 + i * (w + g);
        if (v === "…")
          return (
            <Tx key={i} x={cx(i)} y={y + h / 2 + 5} s={20} f={fundo ?? true}>
              …
            </Tx>
          );
        if (!rev[i]) return <Caixa key={i} x={X} y={y} w={w} h={h} t={v} s={fs} e={estilo(i)} chata={chata} />;
        return (
          <g key={i}>
            <Ate n={rev[i]}>
              <Caixa x={X} y={y} w={w} h={h} t="?" s={fs} e="vazia" chata={chata} />
            </Ate>
            <Et n={rev[i]}>
              <Caixa x={X} y={y} w={w} h={h} t={v} s={fs} e={estilo(i)} chata={chata} />
            </Et>
          </g>
        );
      })}
      {s?.map((r, i) =>
        r == null ? null : (
          <Et key={i} n={Array.isArray(es) ? es[i] : es}>
            <Arco x1={cx(i) + 4} x2={cx(i + 1) - 4} y={y - 4} h={ha} t={r} c={cs} s={sfs} />
          </Et>
        ),
      )}
      {pos && (
        <Et n={ep}>
          {t.map((v, i) => {
            const p = Array.isArray(pos) ? pos[i] : v === "…" ? null : i + 1;
            return p == null ? null : <Pos key={i} x={cx(i)} y={y + h + 18} n={p} cheio={alvo.includes(i)} />;
          })}
        </Et>
      )}
      {sob?.map((k, i) =>
        k == null ? null : (
          <Tx key={i} x={cx(i)} y={y + h + (pos ? 46 : 20)} s={12.5} b={400} f>
            {k}
          </Tx>
        ),
      )}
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
            <rect x={X + 2.4} y={Y + (n < 0 ? 2.4 : 0)} width={w} height={alt} fill={cor.sombra} />
            <rect x={X} y={Y} width={w} height={alt} fill={fundo} stroke={cor.tinta} strokeWidth={1.6} strokeLinejoin="round" />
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
