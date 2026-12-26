import { useEffect, useRef, useState } from "react";
import { partes } from "../doc/indice";
import { questoesDaSecao, secoes, type SecaoNoIndice } from "./acervo";
import { useGuarda, type Estado } from "./guarda";
import { Ic } from "./pecas";

/** Quanto da seção já foi feito. Seção de questões conta pelas respostas; as outras, pela marca de lida. */
export function andamento(s: SecaoNoIndice, e: Pick<Estado, "q" | "lidas">) {
  const qs = questoesDaSecao(s.id);
  const feitas = qs.filter((q) => e.q[q.chave]?.ok != null).length;
  return { total: qs.length, feitas, pronta: qs.length ? feitas === qs.length : s.id in e.lidas };
}

/** Seções prontas de uma parte, ou do caderno inteiro. */
export function prontas(e: Pick<Estado, "q" | "lidas">, parte?: number) {
  const l = secoes.filter((s) => !parte || s.parte.n === parte);
  return { de: l.length, n: l.filter((s) => andamento(s, e).pronta).length };
}

export function Indice({ secao, parte }: { /** Seção aberta. */ secao?: string; /** Parte aberta. */ parte?: number }) {
  const q = useGuarda((e) => e.q);
  const lidas = useGuarda((e) => e.lidas);
  const e = { q, lidas };
  /* a parte que está sendo lida já vem aberta; as outras abrem quando a pessoa pede */
  const [abertas, setAbertas] = useState<Record<number, boolean>>({});
  const lista = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const marca = lista.current?.querySelector<HTMLElement>('[aria-current="page"]');
    const caixa = marca?.closest<HTMLElement>(".corre");
    if (!marca || !caixa) return;
    const m = marca.getBoundingClientRect();
    const c = caixa.getBoundingClientRect();
    if (m.top < c.top + 40 || m.bottom > c.bottom - 40) caixa.scrollTop += m.top - c.top - c.height / 3;
  }, [secao, parte]);

  return (
    <ol ref={lista}>
      {partes.map((p) => {
        const aqui = p.n === parte;
        const aberta = abertas[p.n] ?? aqui;
        const { n, de } = prontas(e, p.n);
        return (
          <li key={p.id} className="border-b border-grade last:border-0">
            <div className="flex items-start gap-1">
              <a href={`#${p.id}`} aria-current={aqui && !secao ? "page" : undefined} className={`min-w-0 flex-1 py-2.5 font-titulo text-[0.97rem] leading-snug font-bold underline-offset-4 hover:underline ${aqui ? "text-azul" : ""}`}>
                {p.n}. {p.t}
                <span className="block text-[0.8rem] font-medium text-cinza">
                  {n} de {de}
                </span>
              </a>
              <button
                type="button"
                aria-expanded={aberta}
                aria-label={`${aberta ? "Recolher" : "Mostrar"} as seções da parte ${p.n}`}
                onClick={() => setAbertas({ ...abertas, [p.n]: !aberta })}
                className="grid size-11 flex-none cursor-pointer place-items-center hover:text-azul"
              >
                <span className={`transition-transform ${aberta ? "rotate-180" : ""}`}>
                  <Ic n="abre" t={18} />
                </span>
              </button>
            </div>
            {aberta && (
              <ol className="pb-3">
                {secoes
                  .filter((s) => s.parte === p)
                  .map((s) => {
                    const a = andamento(s, e);
                    const atual = s.id === secao;
                    return (
                      <li key={s.id}>
                        <a
                          href={`#${s.id}`}
                          aria-current={atual ? "page" : undefined}
                          className={`grid min-h-9 grid-cols-[2.4rem_1fr_auto] items-start gap-x-1 px-1.5 py-1.5 text-[0.9rem] leading-snug underline-offset-4 hover:underline ${atual ? "bg-marca font-semibold" : ""}`}
                        >
                          <span className="text-azul">{s.num}</span>
                          <span>{s.t}</span>
                          {a.pronta ? (
                            <span className="text-verde">
                              <Ic n="lida" t={17} />
                              <span className="sr-only">{a.total ? "respondida" : "lida"}</span>
                            </span>
                          ) : a.total ? (
                            <span className="text-[0.8rem] text-cinza tabular-nums">
                              {a.feitas}/{a.total}
                            </span>
                          ) : null}
                        </a>
                      </li>
                    );
                  })}
              </ol>
            )}
          </li>
        );
      })}
    </ol>
  );
}
