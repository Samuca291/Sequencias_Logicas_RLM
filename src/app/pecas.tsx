import { useEffect, useRef, type ReactNode } from "react";

/* Peças da moldura: ícones, botões e janelas. O traço é o mesmo dos ícones do passo a passo. */

const traco = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const DESENHOS = {
  indice: "M3 5h2M8 5h9M3 10h2M8 10h9M3 15h2M8 15h9",
  busca: "M9 3.2a5.8 5.8 0 1 1 0 11.6a5.8 5.8 0 0 1 0-11.6zM13.3 13.3L17.2 17.2",
  formulas: "M15.5 4.2V3H4.6l5.6 7l-5.6 7h10.9v-1.3",
  desempenho: "M3 17h14M5.2 17v-5M10 17V8M14.8 17V3.5",
  simulado: "M10 5.2a6.4 6.4 0 1 1 0 12.8a6.4 6.4 0 0 1 0-12.8zM10 8.4v3.4l2.2 1.6M8 2.2h4",
  ajustes: "M3 6h8M15 6h2M3 14h2M9 14h8M13 4v4M7 12v4",
  fechar: "M5 5l10 10M15 5L5 15",
  volta: "M11.5 4.5L6 10l5.5 5.5",
  vai: "M8.5 4.5L14 10l-5.5 5.5",
  abre: "M4.5 7.5L10 13l5.5-5.5",
  lida: "M4 10.6l4 4.1l8-9.4",
  guardar: "M5.5 3h9v14L10 13.4L5.5 17z",
  anotar: "M3.5 16.5l1-4L13.8 3.2l3 3L7.5 15.5zM12 5l3 3",
  imprimir: "M6 7V3h8v4M6 14H3.5V7h13v7H14M6 11.8h8V17H6z",
  baixar: "M10 3v9.5M6 9l4 4l4-4M3.5 16.8h13",
} as const;
export type NomeIcone = keyof typeof DESENHOS;

export const Ic = ({ n, t = 20, cheio }: { n: NomeIcone; t?: number; cheio?: boolean }) => (
  <svg viewBox="0 0 20 20" width={t} height={t} aria-hidden="true" className="flex-none">
    <path d={DESENHOS[n]} {...traco} fill={cheio ? "currentColor" : "none"} />
  </svg>
);

export const botao =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 bg-tinta px-5 font-titulo font-bold text-papel no-underline transition-colors hover:bg-azul active:bg-azul disabled:cursor-default disabled:opacity-45 disabled:hover:bg-tinta";
export const botaoClaro =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 border-2 border-tinta bg-papel px-4 font-titulo font-bold text-tinta no-underline transition-colors hover:bg-marca aria-pressed:bg-tinta aria-pressed:text-papel disabled:cursor-default disabled:opacity-45 disabled:hover:bg-papel";
export const linque = "inline-flex min-h-11 cursor-pointer items-center gap-1.5 font-semibold underline decoration-azul decoration-2 underline-offset-4 hover:text-azul";

/**
 * Janela por cima da página. Usa o <dialog> do navegador: ele prende o foco, fecha com Esc,
 * tira o resto da página do alcance do teclado e devolve o foco a quem abriu.
 */
export function Janela({ aberta, aoFechar, titulo, lado = "direita", topo, children }: { aberta: boolean; aoFechar: () => void; titulo: string; lado?: "direita" | "esquerda" | "alto"; /** Troca o cabeçalho com o título. */ topo?: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (aberta && !d.open) d.showModal();
    if (!aberta && d.open) d.close();
  }, [aberta]);
  return (
    <dialog ref={ref} aria-label={titulo} className={`janela so-tela ${lado}`} onClose={() => aberta && aoFechar()} onClick={(e) => e.target === e.currentTarget && aoFechar()}>
      {aberta && (
        <div className="janela-dentro">
          {topo ?? (
            <div className="flex flex-none items-center justify-between gap-3 border-b-2 border-tinta py-1.5 pr-2 pl-5">
              <h2 className="font-titulo text-[1.15rem] font-bold">{titulo}</h2>
              <button type="button" onClick={aoFechar} aria-label={`Fechar ${titulo}`} className="grid size-11 cursor-pointer place-items-center hover:text-azul">
                <Ic n="fechar" />
              </button>
            </div>
          )}
          <div className="janela-corpo">{children}</div>
        </div>
      )}
    </dialog>
  );
}

/** Barra fina de quanto já foi feito. */
export const Medida = ({ v, de, rotulo }: { v: number; de: number; rotulo: string }) => (
  <span role="img" aria-label={rotulo} className="block h-1.5 w-full bg-grade">
    <span className="block h-full bg-azul" style={{ width: `${de ? Math.min(100, (v / de) * 100) : 0}%` }} />
  </span>
);

export const plural = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`;
export const relogio = (s: number) => {
  const t = Math.max(0, Math.round(s));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  return `${h ? `${h}:` : ""}${h ? String(m).padStart(2, "0") : m}:${String(t % 60).padStart(2, "0")}`;
};
