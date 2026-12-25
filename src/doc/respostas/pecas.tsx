import type { ReactNode } from "react";
import { Arco, Caixa, Fila, Folha, Rico, Tx, cor, larguraDe, trechos, type Estilo } from "../svg";

/* Peças dos desenhos das respostas. O que é geral continua em ../base e ../svg. */

/** Folha quadriculada da resposta. Sem notas embaixo: quem comenta são os passos do texto. */
export function Cena({ h, t, r, w, lisa, children }: { h: number; t: string; r: string; w?: number; lisa?: boolean; children: ReactNode }) {
  return (
    <Folha w={w} h={h} t={t} r={r} lisa={lisa}>
      {children}
    </Folha>
  );
}

/** Selo de passo. É quadrado para ninguém confundir com a posição, que é sempre um círculo azul. */
export function N({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g className={`rv-n rv-n${n}`}>
      <rect x={x - 9} y={y - 9} width={18} height={18} rx={4.5} fill={cor.tinta} stroke={cor.papel} strokeWidth={1.6} />
      <text x={x} y={y + 4.4} fontSize={12.5} fontWeight={700} textAnchor="middle" fill={cor.papel}>
        {n}
      </text>
    </g>
  );
}

/** Comentário dentro do desenho, com ou sem o selo do passo na frente. `f` é a cor que apaga a grade atrás dele. */
export function Fala({ x, y, n, s = 13, a = "start", c, f = cor.papel, children }: { x: number; y: number; n?: number; s?: number; a?: "start" | "middle" | "end"; c?: string; f?: string; children: string }) {
  const L = larguraDe(trechos(children), s);
  const selo = n ? 25 : 0;
  const x0 = a === "middle" ? x - (L + selo) / 2 : a === "end" ? x - L - selo : x;
  return (
    <g>
      <rect x={x0 - 4} y={y - s * 0.98} width={L + selo + 8} height={s * 1.42} rx={4} fill={f} />
      {n ? <N x={x0 + 9} y={y - s * 0.34} n={n} /> : null}
      <Rico x={x0 + selo} y={y} s={s} c={c}>
        {children}
      </Rico>
    </g>
  );
}

/** Onde caem as caixas de uma <Fila> com as mesmas medidas: `c` é o centro da caixa e `v`, o do vão depois dela. */
export function eixo(n: number, w: number, g: number, x?: number) {
  const tot = n * w + (n - 1) * g;
  const x0 = x ?? Math.round((560 - tot) / 2 / 20) * 20;
  return { x0, fim: x0 + tot, c: (i: number) => x0 + i * (w + g) + w / 2, v: (i: number) => x0 + i * (w + g) + w + g / 2 };
}

/** Casas encostadas, como em uma fita, com o lugar de cada uma em azul embaixo. */
export function Casas({ x, y, w = 34, h = 34, c, e, pos, fs = 15 }: { x: number; y: number; w?: number; h?: number; c: (string | number | null)[]; e?: (i: number) => Estilo; pos?: (string | number | null)[]; fs?: number }) {
  return (
    <g>
      {c.map((v, i) => (
        <g key={i}>
          <Caixa chata x={x + i * w} y={y} w={w} h={h} t={v} s={fs} e={e?.(i) ?? "normal"} />
          {pos?.[i] != null && (
            <Tx x={x + i * w + w / 2} y={y + h + 15} s={12} c={cor.azul} b={e?.(i) === "alvo" ? 700 : 400} f>
              {pos[i]!}
            </Tx>
          )}
        </g>
      ))}
    </g>
  );
}

/** A fila em cima e, embaixo, a fila dos pulos, que é onde a regra aparece. O último de cada uma é o que se procura. */
export function DuasLinhas({ t, r, termos, pulos, embaixo, nome, passo }: { t: string; r: string; termos: (number | string)[]; pulos: string[]; embaixo: (number | string)[]; nome: string; passo: string }) {
  const e = eixo(6, 46, 40);
  const ult = embaixo.length - 1;
  return (
    <Cena h={204} t={t} r={r}>
      <Fila t={termos} s={pulos} w={46} g={40} h={42} y={46} fs={16} alvo={[5]} />
      <N x={e.v(0) - 30} y={22} n={1} />
      <Fala x={-6} y={158} n={2} s={12.5}>
        {nome}
      </Fala>
      {embaixo.map((v, i) => (
        <g key={i}>
          <path d={`M${e.v(i)} 33V${137}`} stroke={cor.verm} strokeWidth={1.2} strokeDasharray="2 4" />
          <rect x={e.v(i) - 18} y={140} width={36} height={27} rx={5} fill={i === ult ? cor.marca : cor.vermF} stroke={i === ult ? cor.tinta : cor.verm} strokeWidth={1.5} />
          <Tx x={e.v(i)} y={159} s={15} c={i === ult ? cor.tinta : cor.verm}>
            {v}
          </Tx>
          {i < ult && <Arco x1={e.v(i) + 6} x2={e.v(i + 1) - 6} y={170} h={13} t={passo} baixo s={11.5} />}
        </g>
      ))}
      <N x={e.c(5) + 36} y={67} n={3} />
    </Cena>
  );
}

/** Forma cheia em uma cor qualquer, para mostrar a forma sem falar da cor. */
export function Contorno({ n, x, y, r = 11, c }: { n: "tri" | "cir" | "qua" | "los"; x: number; y: number; r?: number; c: string }) {
  if (n === "cir") return <circle cx={x} cy={y} r={r * 0.92} fill={c} />;
  if (n === "qua") return <rect x={x - r * 0.85} y={y - r * 0.85} width={r * 1.7} height={r * 1.7} fill={c} />;
  const p = n === "tri" ? [[0, -0.95], [1, 0.8], [-1, 0.8]] : [[0, -1.1], [0.85, 0], [0, 1.1], [-0.85, 0]];
  return <path d={`M${p.map(([a, b]) => `${x + a * r} ${y + b * r}`).join("L")}Z`} fill={c} />;
}

/** Repete um valor: os pulos iguais de uma fila. */
export const rep = (v: string, n: number) => Array.from({ length: n }, () => v);
export const de = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
