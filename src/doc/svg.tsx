import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { Arco, Caixa, Grade, LinhaRica, Pos, Q, Tx, cor, pedacos, corNoTexto, quebrar, trechos, troca, type Estilo } from "./base";
import { useCelular, useModo } from "./modo";
import { PassoAPasso } from "./passos/Painel";

/* As peças de desenho moram em ./base. Quem importava daqui continua importando daqui. */
export * from "./base";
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

/**
 * Marca que liga um ponto do desenho ao passo dele.
 * No papel é a letra da nota. Na tela é o número do passo, e só aparece durante a montagem
 * (ou sempre, com `sempre`, quando a figura não tem botão).
 */
export function Selo({ x, y, n, sempre }: { x: number; y: number; n: number; sempre?: boolean }) {
  const agora = useContext(Etapa);
  const naTela = useModo() === "tela";
  if (naTela && !sempre && !agora) return null;
  return (
    <g>
      {!naTela && (
        <g className="so-papel-svg">
          <rect x={x - 8.5} y={y - 8.5} width={17} height={17} rx={4.5} fill={cor.tinta} stroke={cor.papel} strokeWidth={1.4} />
          <text x={x} y={y + 4} fontSize={12} fontWeight={600} textAnchor="middle" fill={cor.papel}>
            {"abcdefgh"[n - 1]}
          </text>
        </g>
      )}
      {(sempre || agora > 0) && (
        <g className="so-tela-svg">
          {agora === n && <circle cx={x} cy={y} r={13.5} fill={cor.marca} stroke={cor.tinta} strokeWidth={1.2} />}
          <circle cx={x} cy={y} r={9.5} fill={cor.tinta} stroke={cor.papel} strokeWidth={1.4} />
          <text x={x} y={y + 4.2} fontSize={12} fontWeight={700} textAnchor="middle" fill={cor.papel}>
            {n}
          </text>
        </g>
      )}
    </g>
  );
}

/* No celular a nota sai de dentro do desenho e vira texto comum embaixo dele: ler não pode exigir arrastar para o lado. */

/** A mesma nota do desenho, escrita como texto da página. */
function NotaTexto({ s }: { s: string }) {
  return trechos(s).map((p, i) => {
    const dentro = pedacos(p.t).map((q, j) => (q.k === -1 ? <sub key={j}>{q.t}</sub> : q.k === 1 ? <sup key={j}>{q.t}</sup> : q.t));
    return p.b ? (
      <b key={i} style={corNoTexto(p.c)}>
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
  /** Notas de leitura, na ordem em que eu faria. Duas ou mais viram o passo a passo da tela. */
  n?: string[];
  children: ReactNode;
}) {
  /* 0: fechado, com a figura inteira. 1 até a última: um passo por vez. Última + 1: todos os passos abertos. */
  const [etapa, setEtapa] = useState(0);
  const celular = useCelular() && !cheia;
  const B = 12;
  const S = 13;
  const topo = t ? 33 : 0;
  const varias = (n?.length ?? 0) > 1;
  /*
   * Com duas notas ou mais a figura é montável: na tela as notas ficam guardadas até o botão ser apertado
   * e aparecem no painel de passo a passo. No papel elas continuam embaixo do desenho, com as letras.
   */
  const podeMontar = varias && !cheia;
  const modo = useModo();
  /* só a montável com papel junto precisa das duas molduras e do corte; na tela o desenho já nasce no tamanho certo */
  const montavel = podeMontar && modo !== "tela";
  const recuo = varias ? 26 : 2;
  const semNotas = podeMontar ? modo === "tela" : celular;
  /* medir e quebrar as notas é a parte cara da figura: só quando elas mudam, e não a cada passo */
  const { notas, total } = useMemo(() => {
    let y = topo + h + 21;
    const notas = (semNotas ? [] : (n ?? [])).map((s) => {
      const l = quebrar(s, S, w - recuo - 6);
      const ini = y;
      y += l.length * 17 + 7;
      return { l, y: ini };
    });
    return { notas, total: notas.length ? y - 6 : topo + h };
  }, [semNotas, n, topo, h, w, recuo]);
  const naTela = montavel ? topo + h : total;
  const papel = montavel ? "so-papel-svg" : undefined;
  return (
    <div className={cheia ? "quadro estreita" : "quadro"}>
      <div className={montavel ? "recorte corta" : "recorte"} style={{ maxWidth: cheia ? undefined : `${(w / 560) * 100}%`, aspectRatio: montavel ? `${w + 2 * B + 2} / ${naTela + 2}` : undefined }}>
        <svg viewBox={`${-B - 1} -1 ${w + 2 * B + 2} ${total + 2}`} role="img" aria-label={r} className={cheia ? "folha estreita" : "folha"}>
          <rect x={-B} y={0} width={w + 2 * B} height={total} rx={9} fill={cor.papel} className={papel} />
          {montavel && <rect x={-B} y={0} width={w + 2 * B} height={naTela} rx={9} fill={cor.papel} className="so-tela-svg" />}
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
          <Etapa.Provider value={modo === "papel" ? 0 : etapa}>
            <g transform={topo ? `translate(0 ${topo})` : undefined}>{children}</g>
          </Etapa.Provider>
          {notas.length > 0 && (
            <g className={papel}>
              <path d={`M${-B} ${topo + h}H${w + B}`} stroke={cor.borda} strokeWidth={1} />
              {notas.map((k, i) => (
                <g key={i}>
                  {varias && <Selo x={10} y={k.y - 4.5} n={i + 1} sempre={!podeMontar} />}
                  {k.l.map((l, j) => (
                    <LinhaRica key={j} l={l} x={recuo} y={k.y + j * 17} s={S} />
                  ))}
                </g>
              ))}
            </g>
          )}
          <rect x={-B} y={0} width={w + 2 * B} height={total} rx={9} fill="none" stroke={cor.borda} strokeWidth={1.3} className={papel} />
          {montavel && <rect x={-B} y={0} width={w + 2 * B} height={naTela} rx={9} fill="none" stroke={cor.borda} strokeWidth={1.3} className="so-tela-svg" />}
        </svg>
      </div>
      {celular && n && !podeMontar && (
        <ol className="notas uma so-tela">
          {n.map((s, i) => (
            <li key={i}>
              <NotaTexto s={s} />
            </li>
          ))}
        </ol>
      )}
      {podeMontar && n && <PassoAPasso titulo={t ?? r} notas={n} etapa={etapa} ir={setEtapa} />}
    </div>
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
