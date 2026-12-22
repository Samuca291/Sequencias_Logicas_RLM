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

export const emblemas = [
  <E>
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x={2 + i * 38} y={22} width={34} height={34} {...p} fill={i === 2 ? cor.tinta : cor.papel} />
        <circle cx={19 + i * 38} cy={80} r={9} {...p} stroke={cor.azul} fill={i === 2 ? cor.azul : cor.papel} />
      </g>
    ))}
  </E>,
  <E>{pilhas([1, 2, 3, 4, 5, 6], 20, 5, 16, 2)}</E>,
  <E>{pilhas([1, 2, 4, 8, 16], 22, 9, 6.25, 3)}</E>,
  <E>
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect key={i} x={2 + i * 25} y={i % 2 ? 56 : 14} width={22} height={30} {...p} fill={i % 2 ? cor.tinta : cor.papel} />
    ))}
  </E>,
  <E>
    {(["tri", "cir", "qua", "tri", "cir", "qua"] as const).map((n, i) => (
      <Forma key={i} n={n} x={25 + (i % 3) * 50} y={28 + Math.floor(i / 3) * 50} r={18} />
    ))}
  </E>,
  <E>
    <path d="M4 52H52L92 20H146M52 52L92 84H146" stroke={cor.tinta} strokeWidth={5} fill="none" strokeLinejoin="round" />
    <circle cx={52} cy={52} r={10} {...p} strokeWidth={4} />
  </E>,
  <E>{bolhas([1, 3, 0])}</E>,
  <E>{bolhas([-1, -1, -1])}</E>,
];
