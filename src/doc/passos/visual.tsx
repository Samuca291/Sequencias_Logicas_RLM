import type { ReactNode } from "react";
import { Arco, Caixa, Chave, Rico, Seta, Tx, Visto, cor, medir, pedacos, trechos, troca } from "../base";
import { analisar, fmt, folhas, igual, lerNumero, opera, rac, resolver, type Folha, type No, type Op, type Rac } from "./conta";
import type { Parte, Visual } from "./tipos";

/* Os quadros do passo a passo. Todo número que aparece aqui é calculado na hora, e não copiado. */

/** [traço, fundo] de cada papel: azul é lugar, vermelho é o que acontece no pulo, verde confere, amarelo é o que se quer. */
const TONS: Record<string, [string, string]> = { p: [cor.azul, cor.azulF], r: [cor.verm, cor.vermF], v: [cor.verde, cor.verdeF], m: [cor.tinta, cor.marca] };
const tom = (c?: string): [string, string] => TONS[c ?? ""] ?? [cor.tinta, cor.papel];

/** O mesmo texto das notas: **negrito**, @r{}, @p{}, @v{}, índice e expoente. */
export function Texto({ s }: { s: string }) {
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

const semMarca = (s: string) => troca(s.replace(/\*\*|@[rpv]\{|\}/g, ""));

function Tela({ w, h, r, children }: { w: number; h: number; r: string; children: ReactNode }) {
  const W = Math.ceil(w);
  const H = Math.ceil(h);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label={r} className="pp-svg">
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Conta desmontada                                                    */
/* ------------------------------------------------------------------ */

type Atomo = { t: string; x: number; w: number; no?: Folha; sup: boolean; chip: boolean };
const SINAL: Record<Op, string> = { "+": "+", "-": "−", "*": "×", "/": "÷", "^": "" };

/** Põe uma linha da conta no papel e guarda onde cada pedaço começa e termina. */
function dispor(raiz: No, fs: number, rotulos: boolean) {
  const at: Atomo[] = [];
  const ext = new Map<number, [number, number]>();
  let x = 0;
  const sinal = (t: string, sup: boolean) => {
    const w = medir(t, sup ? fs * 0.7 : fs);
    at.push({ t, x, w, sup, chip: false });
    x += w;
  };
  const anda = (n: No, sup: boolean, primeiro: boolean) => {
    const ini = x;
    if (n.k === "n") {
      const cru = fmt(n.v, n.fr);
      const t = n.v.n < 0 && !primeiro ? `(${cru})` : cru;
      const wt = medir(t, sup ? fs * 0.7 : fs);
      const chip = !sup && ((rotulos && !!n.rot) || !!n.novo);
      const w = chip ? Math.max(wt + 18, rotulos && n.rot ? medir(troca(n.rot), 11.5) + 8 : 0, 36) : wt;
      at.push({ t, x, w, no: n, sup, chip });
      x += w;
    } else if (n.k === "par") {
      sinal("(", sup);
      anda(n.e, sup, true);
      sinal(")", sup);
    } else if (n.op === "^") {
      anda(n.a, sup, false);
      x += 1.5;
      anda(n.b, true, true);
    } else {
      anda(n.a, sup, primeiro);
      const g = sup ? 3 : 7;
      x += g;
      sinal(SINAL[n.op], sup);
      x += g;
      anda(n.b, sup, false);
    }
    ext.set(n.id, [ini, x]);
  };
  anda(raiz, false, true);
  return { at, ext, w: x };
}

export function medidasDaConta(e: string) {
  const { raiz, fim } = analisar(e);
  const { linhas, valor } = resolver(raiz);
  return { raiz, fim, linhas, valor, bate: fim ? igual(valor, fim.v) : null };
}

function ContaV({ e }: { e: string }) {
  const { raiz, fim, linhas, valor, bate } = medidasDaConta(e);
  const FS = 17;
  const H = 32;
  const X0 = 10;
  const temRot = folhas(raiz).some((f) => f.rot);
  const disp = linhas.map((l, i) => dispor(l.no, FS, i === 0));
  const pecas: ReactNode[] = [];
  /* o expoente não cabe em uma ficha: a legenda dele vai em cima, e a primeira linha desce para dar lugar */
  let y = disp[0].at.some((a) => a.sup && a.no?.rot) ? 21 : 5;
  let W = 0;
  linhas.forEach((l, i) => {
    const d = disp[i];
    const ultima = i === linhas.length - 1;
    const meio = y + H / 2;
    const foco = l.foco != null ? d.ext.get(l.foco) : undefined;
    if (foco) pecas.push(<rect key={`f${i}`} x={X0 + foco[0] - 5} y={y} width={foco[1] - foco[0] + 10} height={H} rx={8} fill={cor.marca} opacity={0.55} />);
    d.at.forEach((a, j) => {
      const cx = X0 + a.x + a.w / 2;
      const [traco, fundo] = tom(a.no?.c);
      if (a.chip) {
        const final = ultima && a.no?.novo;
        pecas.push(
          <rect
            key={`c${i}-${j}`}
            x={X0 + a.x}
            y={y + 2}
            width={a.w}
            height={H - 4}
            rx={7}
            fill={final ? cor.marca : a.no?.novo ? cor.marcaF : fundo === cor.papel ? cor.claro : fundo}
            stroke={final ? cor.tinta : a.no?.novo ? cor.tinta : traco}
            strokeWidth={final ? 1.9 : 1.4}
          />,
        );
      }
      pecas.push(
        <text key={`t${i}-${j}`} x={cx} y={(a.sup ? meio - 8 : meio) + (a.sup ? FS * 0.7 : FS) * 0.35} fontSize={a.sup ? FS * 0.7 : FS} fontWeight={600} textAnchor="middle" fill={(a.chip && !a.no?.novo) || (a.sup && i === 0) ? traco : cor.tinta}>
          {a.t}
        </text>,
      );
      if (i === 0 && a.sup && a.no?.rot) {
        const nome = troca(a.no.rot);
        const larg = medir(nome, 11.5);
        const xr = Math.max(larg / 2 + 2, cx);
        pecas.push(
          <text key={`e${j}`} x={xr} y={y - 5} fontSize={11.5} fontWeight={600} textAnchor="middle" fill={traco === cor.tinta ? cor.cinza : traco}>
            {nome}
          </text>,
        );
        W = Math.max(W, xr + larg / 2);
      }
      if (i === 0 && a.chip && a.no?.rot)
        pecas.push(
          <text key={`r${j}`} x={cx} y={y + H + 12} fontSize={11.5} fontWeight={600} textAnchor="middle" fill={traco === cor.tinta ? cor.cinza : traco}>
            {troca(a.no.rot)}
          </text>,
        );
    });
    W = Math.max(W, X0 + d.w);
    if (ultima) {
      if (fim?.rot) {
        const xs = X0 + d.w + 10;
        pecas.push(<Seta key="sf" x1={xs + 26} y1={meio} x2={xs} y2={meio} c={cor.tinta} e={1.5} />);
        pecas.push(
          <Rico key="rf" x={xs + 32} y={meio + 4.5} s={13}>
            {`**${fim.rot}**`}
          </Rico>,
        );
        W = Math.max(W, xs + 32 + medir(troca(fim.rot), 13));
      }
      if (bate === false) {
        pecas.push(
          <Rico key="erro" x={X0} y={y + H + 16} s={12.5} c={cor.verm}>
            {`**não bate com o ${fmt(fim!.v)} que foi escrito**`}
          </Rico>,
        );
        y += 20;
      }
      y += H;
      return;
    }
    /* colchete embaixo do pedaço que vai ser resolvido, e a seta até o número novo da linha seguinte */
    const base = y + H + (i === 0 && temRot ? 17 : 0) + 4;
    const x1 = X0 + foco![0] - 2;
    const x2 = X0 + foco![1] + 2;
    const mx = (x1 + x2) / 2;
    const prox = disp[i + 1].at.find((a) => a.no?.novo);
    const nx = prox ? X0 + prox.x + prox.w / 2 : mx;
    const xn = Math.max(mx, nx) + 11;
    /* motivo comprido quebra em duas linhas, perto do meio: assim o quadro cabe na tela estreita sem encolher */
    const motivo = l.motivo ?? "";
    let partes = [motivo];
    if (motivo.length > 24 && xn + medir(motivo, 12.5) > 330) {
      const espacos = [...motivo].flatMap((ch, k) => (ch === " " ? [k] : []));
      const corte = espacos.reduce((a, k) => (Math.abs(k - motivo.length / 2) < Math.abs(a - motivo.length / 2) ? k : a), espacos[0] ?? -1);
      if (corte > 0) partes = [motivo.slice(0, corte), motivo.slice(corte + 1)];
    }
    const yProx = base + 36 + (partes.length - 1) * 14;
    pecas.push(<path key={`b${i}`} d={`M${x1} ${base}v5H${x2}v-5M${mx} ${base + 5}V${base + 15}H${nx}`} fill="none" stroke={cor.tinta} strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" />);
    pecas.push(<Seta key={`s${i}`} x1={nx} y1={base + 15} x2={nx} y2={yProx} c={cor.tinta} e={1.5} />);
    partes.forEach((parte, j) => {
      pecas.push(
        <Rico key={`m${i}-${j}`} x={xn} y={base + 27 + j * 15} s={12.5} c={cor.cinza}>
          {parte}
        </Rico>,
      );
      W = Math.max(W, xn + medir(parte, 12.5));
    });
    y = yProx + 2;
  });
  const escrita = disp[0].at.map((a) => a.t).join(" ");
  return (
    <Tela w={W + 12} h={y + 6} r={`Conta resolvida linha por linha: ${escrita} = ${fmt(valor)}`}>
      {pecas}
    </Tela>
  );
}

/* ------------------------------------------------------------------ */
/* Cadeia de pulos                                                     */
/* ------------------------------------------------------------------ */

const OPS: Record<string, Op> = { "+": "+", "-": "-", "−": "-", "*": "*", "×": "*", "/": "/", "÷": "/" };

export function valoresDaCadeia(ini: string, ops: string[]): Rac[] {
  const v = [lerNumero(ini)];
  for (const o of ops) {
    const op = OPS[o[0]];
    if (!op) throw new Error(`pulo estranho: “${o}”`);
    v.push(opera(op, v[v.length - 1], lerNumero(o.slice(1))));
  }
  return v;
}

function CadeiaV({ ini, ops, alvo, sob }: Extract<Visual, { k: "cadeia" }>) {
  const v = valoresDaCadeia(ini, ops);
  const fr = ini.includes("/") || ops.some((o) => o.slice(1).includes("/"));
  const t = v.map((x) => fmt(x, fr));
  const fs = 16;
  const n = t.length;
  const w = Math.max(42, ...t.map((s) => medir(s, fs) + 18));
  /* a legenda de baixo não pode encostar na vizinha nem sair pela beirada */
  const lsob = (i: number) => (sob?.[i] ? medir(troca(sob[i]!), 11.5) : 0);
  const aperto = Math.max(0, ...t.slice(1).map((_, i) => (lsob(i) + lsob(i + 1)) / 2 - w + 9));
  const g = Math.max(30, Math.min(46, (536 - n * w) / Math.max(1, n - 1)), aperto);
  const X0 = Math.max(6, (lsob(0) - w) / 2 + 4);
  const XF = Math.max(6, (lsob(n - 1) - w) / 2 + 4);
  const yC = 42;
  const h = 36;
  const cx = (i: number) => X0 + i * (w + g) + w / 2;
  const temSob = !!sob?.some(Boolean);
  const marcar = alvo ?? [n - 1];
  return (
    <Tela w={X0 + XF + n * w + (n - 1) * g + 3} h={yC + h + (temSob ? 24 : 8)} r={`De ${t[0]}, aplicando ${ops.join(", ")}: ${t.join(", ")}`}>
      {t.map((s, i) => (
        <Caixa key={i} x={X0 + i * (w + g)} y={yC} w={w} h={h} t={s} s={fs} e={marcar.includes(i) ? "alvo" : "normal"} />
      ))}
      {ops.map((o, i) => (
        <Arco key={i} x1={cx(i) + 4} x2={cx(i + 1) - 4} y={yC - 4} h={15} t={`${SINAL[OPS[o[0]]]}${o.slice(1)}`} s={12.5} />
      ))}
      {sob?.map((k, i) =>
        k ? (
          <Tx key={i} x={cx(i)} y={yC + h + 17} s={11.5} b={400} c={cor.cinza}>
            {k}
          </Tx>
        ) : null,
      )}
    </Tela>
  );
}

/* ------------------------------------------------------------------ */
/* Divisão com resto, em blocos                                        */
/* ------------------------------------------------------------------ */

function DivisaoV({ n, d, q: oQueQ, r: oQueR, un }: Extract<Visual, { k: "div" }>) {
  const q = Math.floor(n / d);
  const r = n - q * d;
  /* em cima: a divisão, com o nome de cada número embaixo dele */
  const fichas: [string, string, string?][] = [
    [fmt(rac(n)), un ?? "o total"],
    [fmt(rac(d)), "cabem em cada bloco"],
    [fmt(rac(q)), oQueQ, "p"],
    [fmt(rac(r)), oQueR, "r"],
  ];
  const sinais = ["÷", "=", "resto"];
  let x = 6;
  const cima: ReactNode[] = [];
  fichas.forEach(([valor, nome, c], i) => {
    const [traco, fundo] = tom(c);
    const w = Math.max(48, medir(valor, 19) + 24, medir(troca(nome), 11.5) + 10);
    cima.push(
      <g key={i}>
        <rect x={x} y={6} width={w} height={36} rx={8} fill={fundo === cor.papel ? cor.claro : fundo} stroke={traco} strokeWidth={1.5} />
        <Tx x={x + w / 2} y={31} s={19} c={traco}>
          {valor}
        </Tx>
        <Tx x={x + w / 2} y={57} s={11.5} c={traco === cor.tinta ? cor.cinza : traco}>
          {nome}
        </Tx>
      </g>,
    );
    x += w;
    if (i < 3) {
      const ws = medir(sinais[i], 16) + 16;
      cima.push(
        <Tx key={`s${i}`} x={x + ws / 2} y={30} s={16} b={i === 2 ? 400 : 600}>
          {sinais[i]}
        </Tx>,
      );
      x += ws;
    }
  });
  let W = x + 6;
  /* embaixo: os blocos inteiros, e o próximo bloco só começado */
  const yB = 106;
  const hB = 34;
  const rotulo = (k: number) => `${fmt(rac(k))}º: até ${fmt(rac(k * d))}`;
  /* o bloco tem a largura do rótulo mais comprido; com rótulo largo, mostro só o primeiro e o último */
  const G = Math.max(84, medir(rotulo(Math.max(q, 1)), 13) + 20);
  const quais: (number | null)[] = q <= 4 ? Array.from({ length: q }, (_, i) => i + 1) : G > 100 ? [1, null, q] : [1, 2, null, q];
  const baixo: ReactNode[] = [];
  let xb = 8;
  for (const k of quais) {
    if (k == null) {
      baixo.push(
        <Tx key="r" x={xb + 17} y={yB + hB / 2 + 5} s={20}>
          …
        </Tx>,
      );
      xb += 34;
      continue;
    }
    const fecha = r === 0 && k === q;
    baixo.push(
      <g key={k}>
        <rect x={xb} y={yB} width={G - 4} height={hB} rx={5} fill={fecha ? cor.marca : cor.azulF} stroke={fecha ? cor.tinta : cor.azul} strokeWidth={1.5} />
        <Tx x={xb + (G - 4) / 2} y={yB + hB / 2 + 4.5} s={13} c={fecha ? cor.tinta : cor.azul}>
          {rotulo(k)}
        </Tx>
      </g>,
    );
    xb += G;
  }
  const fimBlocos = xb - 4;
  if (q > 0) baixo.push(<Chave key="cq" x1={8} x2={fimBlocos} y={yB - 12} cima c={cor.azul} s={12.5} t={`${fmt(rac(q))} ${q === 1 ? "bloco inteiro" : "blocos inteiros"}: ${fmt(rac(q))} * ${fmt(rac(d))} = ${fmt(rac(q * d))}`} />);
  if (r > 0) {
    const wr = Math.max(30, Math.min(G - 4 - 46, ((G - 4) * r) / d));
    baixo.push(
      <g key="resto">
        <rect x={xb} y={yB} width={G + 22} height={hB} rx={5} fill={cor.papel} stroke={cor.cinza} strokeWidth={1.3} strokeDasharray="5 4" />
        <rect x={xb} y={yB} width={wr} height={hB} rx={5} fill={cor.vermF} stroke={cor.verm} strokeWidth={1.5} />
        <Tx x={xb + wr / 2} y={yB + hB / 2 + 4.5} s={13} c={cor.verm}>
          {`+${fmt(rac(r))}`}
        </Tx>
        <Tx x={xb + wr + (G + 22 - wr) / 2} y={yB + hB / 2 + 4} s={11.5} b={400} c={cor.cinza}>
          {d - r === 1 ? "faltou 1" : `faltaram ${fmt(rac(d - r))}`}
        </Tx>
        <Chave x1={xb} x2={xb + wr} y={yB + hB + 12} c={cor.verm} s={12.5} t={`resto ${fmt(rac(r))}: para em ${fmt(rac(n))}`} />
      </g>,
    );
    xb += G + 22;
  }
  W = Math.max(W, xb + 60, fimBlocos + 40);
  const yC = yB + hB + (r > 0 ? 54 : 26);
  const prova = `Conferindo: @p{${fmt(rac(q))}} * ${fmt(rac(d))}${r > 0 ? ` + @r{${fmt(rac(r))}}` : ""} = ${fmt(rac(q * d + r))}${r === 0 ? ". Não sobrou nada: fechou em cima do fim do bloco." : ""}`;
  W = Math.max(W, 34 + medir(semMarca(prova), 13) + 10);
  return (
    <Tela w={W} h={yC + 12} r={`${n} dividido por ${d} dá ${q} e sobra ${r}`}>
      {cima}
      {baixo}
      <Visto x={16} y={yC - 4} ok r={8} />
      <Rico x={31} y={yC} s={13}>
        {prova}
      </Rico>
    </Tela>
  );
}

/* ------------------------------------------------------------------ */
/* Um total e os pedaços dele                                          */
/* ------------------------------------------------------------------ */

export const somaDasPartes = (p: Parte[]) => p.reduce((a, x) => a + x[0], 0);

function PartesV({ total, p, un }: Extract<Visual, { k: "partes" }>) {
  const soma = somaDasPartes(p);
  const L = 500;
  const larg = p.map(([v, nome]) => Math.max((v / (soma || 1)) * L, medir(troca(nome), 11.5) + 12, medir(fmt(rac(v)), 16) + 20, 44));
  const cheio = larg.reduce((a, b) => a + b, 0);
  const k = cheio > 536 ? 536 / cheio : 1;
  const X0 = 6;
  let x = X0;
  const bate = soma === total;
  return (
    <Tela w={X0 * 2 + cheio * k + 2} h={bate ? 96 : 116} r={`${fmt(rac(total))} repartido em ${p.map(([v, nome]) => `${fmt(rac(v))} (${nome})`).join(", ")}`}>
      <Chave x1={X0} x2={X0 + cheio * k} y={22} cima s={13} t={`${fmt(rac(total))}${un ? ` ${un}` : ""}, tudo junto`} />
      {p.map(([v, nome, c], i) => {
        const [traco, fundo] = tom(c);
        const w = larg[i] * k;
        const X = x;
        x += w;
        return (
          <g key={i}>
            <rect x={X} y={34} width={w} height={36} fill={fundo} stroke={cor.tinta} strokeWidth={1.5} />
            <Tx x={X + w / 2} y={57.5} s={16} c={traco}>
              {fmt(rac(v))}
            </Tx>
            <Tx x={X + w / 2} y={86} s={11.5} c={traco === cor.tinta ? cor.cinza : traco}>
              {nome}
            </Tx>
          </g>
        );
      })}
      {!bate && (
        <Rico x={X0} y={108} s={12.5} c={cor.verm}>
          {`**os pedaços somam ${fmt(rac(soma))}, e não ${fmt(rac(total))}**`}
        </Rico>
      )}
    </Tela>
  );
}

/* ------------------------------------------------------------------ */
/* Tira de casas                                                       */
/* ------------------------------------------------------------------ */

function TiraV({ c, pos, alvo = [], claro = [], risca = [], corte = [], sob }: Extract<Visual, { k: "tira" }>) {
  const n = c.length;
  const maior = Math.max(...c.map((s) => medir(troca(s), 15)), ...(sob ?? []).map((s) => (s ? medir(troca(s), 11) - 8 : 0)));
  const w = Math.min(Math.max(30, maior + 14), 536 / n);
  const fs = w < 26 ? 12 : w < 32 ? 13.5 : 15;
  const X0 = 6;
  const y = 8;
  const h = 32;
  const temPos = pos != null;
  const temSob = !!sob?.some(Boolean);
  const rot = (i: number) => (pos === true ? i + 1 : Array.isArray(pos) ? pos[i] : null);
  return (
    <Tela w={X0 * 2 + n * w + 2} h={y + h + (temPos ? 18 : 0) + (temSob ? 18 : 0) + 8} r={`Tira: ${c.join(" ")}`}>
      {c.map((s, i) => {
        const X = X0 + i * w;
        const p = rot(i);
        return (
          <g key={i}>
            <Caixa chata x={X} y={y} w={w} h={h} t={s === "_" ? "" : s} s={fs} e={alvo.includes(i) ? "alvo" : claro.includes(i) ? "clara" : "normal"} />
            {risca.includes(i) && <path d={`M${X + 4} ${y + h - 4}L${X + w - 4} ${y + 4}`} stroke={cor.verm} strokeWidth={2.2} strokeLinecap="round" />}
            {p != null && (
              <Tx x={X + w / 2} y={y + h + 14} s={11.5} c={cor.azul} b={alvo.includes(i) ? 700 : 400}>
                {p}
              </Tx>
            )}
            {sob?.[i] && (
              <Tx x={X + w / 2} y={y + h + (temPos ? 31 : 14)} s={11} b={400} c={cor.cinza}>
                {sob[i]!}
              </Tx>
            )}
          </g>
        );
      })}
      {corte.map((i) => (
        <path key={`k${i}`} d={`M${X0 + (i + 1) * w} ${y - 5}V${y + h + 5}`} stroke={cor.tinta} strokeWidth={3.2} strokeLinecap="round" />
      ))}
    </Tela>
  );
}

/* ------------------------------------------------------------------ */
/* Quadros de texto                                                    */
/* ------------------------------------------------------------------ */

function DueloV({ ruim, bom }: Extract<Visual, { k: "duelo" }>) {
  const lado = (ok: boolean, [conta, frase]: [string, string]) => (
    <div className={ok ? "pp-lado certo" : "pp-lado torto"}>
      <span className="pp-lado-t">
        <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
          <Visto x={10} y={10} ok={ok} r={9} />
        </svg>
        {ok ? "O que serve" : "Se eu fizer assim"}
      </span>
      <b className="pp-lado-c">
        <Texto s={conta} />
      </b>
      <p>
        <Texto s={frase} />
      </p>
    </div>
  );
  return (
    <div className="pp-duelo">
      {lado(false, ruim)}
      {lado(true, bom)}
    </div>
  );
}

function LinhasV({ l }: Extract<Visual, { k: "linhas" }>) {
  return (
    <ol className="pp-linhas">
      {l.map(([conta, nota], i) => (
        <li key={i}>
          <b>
            <Texto s={conta} />
          </b>
          <span>
            <Texto s={nota} />
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Desenha um quadro. Se a conta dele estiver mal escrita, o quadro some em vez de derrubar a página. */
export function Quadro({ v }: { v: Visual }) {
  let corpo: ReactNode = null;
  try {
    corpo = v.k === "conta" ? ContaV(v) : v.k === "cadeia" ? CadeiaV(v) : v.k === "div" ? DivisaoV(v) : v.k === "partes" ? PartesV(v) : v.k === "tira" ? TiraV(v) : v.k === "duelo" ? DueloV(v) : LinhasV(v);
  } catch {
    return null;
  }
  return (
    <div className="pp-quadro">
      {v.leg && (
        <p className="pp-leg">
          <Texto s={v.leg} />
        </p>
      )}
      {corpo}
    </div>
  );
}
