import type { ReactNode } from "react";
import { Forma, cor } from "./svg";

function E({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 152 104" className="emblema" aria-hidden="true">
      {children}
    </svg>
  );
}

const p = { stroke: cor.tinta, strokeWidth: 2.2, fill: cor.papel };

function pilhas(v: number[], w: number, g: number, u: number, x: number) {
  return v.map((n, i) =>
    Array.from({ length: n }, (_, k) => <rect key={`${i}-${k}`} x={x + i * (w + g)} y={102 - (k + 1) * u} width={w} height={u} {...p} strokeWidth={1.8} fill={k === n - 1 ? cor.tinta : cor.papel} />),
  );
}

const bolhas = (cheias: number[]) =>
  cheias.map((c, l) =>
    Array.from({ length: 5 }, (_, i) => <circle key={`${l}-${i}`} cx={14 + i * 31} cy={16 + l * 36} r={11} {...p} fill={i === c ? cor.tinta : cor.papel} />),
  );

/* Arco vermelho de um topo ao outro: nas aberturas, o pulo já aparece com a cor que tem no caderno. */
const salto = (x1: number, y1: number, x2: number, y2: number, k: string | number) => (
  <g key={k}>
    <path d={y1 === y2 ? `M${x1} ${y1}Q${(x1 + x2) / 2} ${y1 - 18} ${x2 - 2} ${y2 - 3}` : `M${x1} ${y1}Q${x1 + 1} ${y2 - 1} ${x2 - 8} ${y2 - 1}`} fill="none" stroke={cor.verm} strokeWidth={2.4} strokeLinecap="round" />
    <path d={y1 === y2 ? `M${x2 + 1} ${y2}l-7.6 -2l4.2 -5z` : `M${x2 - 2} ${y2 - 1}l-7 -4v8z`} fill={cor.verm} />
  </g>
);

export const emblemas = [
  <E>
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x={2 + i * 38} y={28} width={33} height={33} rx={4} {...p} fill={i === 2 ? cor.tinta : cor.papel} />
        <circle cx={18.5 + i * 38} cy={82} r={10} {...p} stroke={cor.azul} fill={i === 2 ? cor.azul : cor.papel} />
        <text x={18.5 + i * 38} y={86.6} fontSize={13} fontWeight={700} textAnchor="middle" fill={i === 2 ? cor.papel : cor.azul}>
          {i + 1}
        </text>
        {i < 3 && salto(21 + i * 38, 23, 54 + i * 38, 23, `s${i}`)}
      </g>
    ))}
  </E>,
  <E>
    {pilhas([1, 2, 3, 4, 5], 24, 6, 16, 2)}
    {[0, 1, 2, 3].map((i) => salto(13 + i * 30, 82 - i * 16, 43 + i * 30, 66 - i * 16, i))}
  </E>,
  <E>
    {pilhas([1, 2, 4, 8, 14], 22, 9, 6.6, 3)}
    {salto(45, 85, 76, 72, "a")}
    {salto(76, 72, 107, 45, "b")}
    {salto(107, 45, 138, 6, "c")}
  </E>,
  <E>
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect key={i} x={2 + i * 25} y={i % 2 ? 60 : 24} width={22} height={28} rx={3} {...p} fill={i % 2 ? cor.tinta : cor.papel} />
    ))}
    {[0, 1].map((k) => salto(14 + k * 50, 19, 62 + k * 50, 19, k))}
  </E>,
  <E>
    <circle cx={76} cy={52} r={34} fill="none" stroke={cor.tinta} strokeWidth={2.2} strokeDasharray="5 4" />
    {(["tri", "cir", "qua", "los"] as const).map((n, i) => {
      const a = -Math.PI / 2 + (i * Math.PI) / 2;
      const [x, y] = [76 + 34 * Math.cos(a), 52 + 34 * Math.sin(a)];
      return (
        <g key={n}>
          <circle cx={x} cy={y} r={16} {...p} />
          <Forma n={n} x={x} y={y} r={8.5} />
        </g>
      );
    })}
  </E>,
  <E>
    <path d="M4 52H52L92 20H138M52 52L92 84H138" stroke={cor.tinta} strokeWidth={5} fill="none" strokeLinejoin="round" />
    <path d="M150 20l-14 -8v16zM150 84l-14 -8v16z" fill={cor.tinta} />
    <circle cx={52} cy={52} r={16} {...p} strokeWidth={3.4} />
    <text x={52} y={59} fontSize={20} fontWeight={700} textAnchor="middle" fill={cor.tinta}>
      ?
    </text>
  </E>,
  <E>{bolhas([1, 3, 0])}</E>,
  <E>
    {bolhas([-1, -1, -1])}
    <path d="M52 78l58 -58l12 12l-58 58l-16 4z" {...p} strokeLinejoin="round" />
    <path d="M98 32l12 12M52 78l12 12" stroke={cor.tinta} strokeWidth={2.2} />
    <path d="M48 94l3 -9l6 6z" fill={cor.tinta} />
  </E>,
];
