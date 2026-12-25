import { useEffect, useRef, type KeyboardEvent, type ReactNode } from "react";
import { ROTEIROS } from "./dados";
import type { Passo } from "./tipos";
import { Quadro, Texto } from "./visual";

/*
 * O passo a passo de uma figura, na tela.
 * Fechado, é só o botão. Aberto, mostra um trilho com os passos numerados e o cartão do passo da vez:
 * o que eu faço, a conta desmontada, por que é assim, como conferir e onde costuma dar errado.
 */

const traco = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
export const Icone = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true" className="pp-icone">
    {children}
  </svg>
);
export const icone = {
  degraus: <path d="M2.5 16.5h4.5v-4.2h4.3V8.1h4.3V3.8H18" {...traco} />,
  lapis: <path d="M3.5 16.5l1-4L13.8 3.2l3 3L7.5 15.5zM12 5l3 3" {...traco} />,
  conta: <path d="M4 2.8h12v14.4H4zM6.8 6h6.4M7 10.2h.1M10 10.2h.1M13 10.2h.1M7 13.6h.1M10 13.6h.1M13 13.6h.1" {...traco} />,
  porque: <path d="M7.2 7.4a2.9 2.9 0 1 1 4.3 2.5c-.9.5-1.5 1.1-1.5 2.2M10 15.4v.2M10 1.8a8.2 8.2 0 1 1 0 16.4a8.2 8.2 0 0 1 0-16.4z" {...traco} />,
  confere: <path d="M4 10.6l4 4.1l8-9.4" {...traco} strokeWidth={2.4} />,
  cuidado: <path d="M10 2.6l8 14H2zM10 8v4.2M10 14.6v.2" {...traco} />,
  volta: <path d="M11.5 4.5L6 10l5.5 5.5" {...traco} strokeWidth={2.2} />,
  vai: <path d="M8.5 4.5L14 10l-5.5 5.5" {...traco} strokeWidth={2.2} />,
};

export function Bloco({ tipo, rotulo, i, children }: { tipo: string; rotulo: string; i: ReactNode; children: ReactNode }) {
  return (
    <div className={`pp-bloco ${tipo}`}>
      <span className="pp-rot">
        <Icone>{i}</Icone>
        {rotulo}
      </span>
      <div className="pp-cont">{children}</div>
    </div>
  );
}

function Cartao({ k, de, nota, p }: { k: number; de: number; nota: string; p?: Passo }) {
  const contas = p?.v?.some((v) => v.k === "conta" || v.k === "div" || v.k === "cadeia" || v.k === "partes" || v.k === "linhas");
  return (
    <article className="pp-passo">
      <header className="pp-cab">
        <span className="pp-bola">{k}</span>
        <div>
          <small>
            Passo {k} de {de}
          </small>
          <h5>{p?.t ?? `Passo ${k}`}</h5>
        </div>
      </header>
      <Bloco tipo="faz" rotulo="O que eu faço" i={icone.lapis}>
        <p>
          <Texto s={nota} />
        </p>
      </Bloco>
      {p?.v && p.v.length > 0 && (
        <Bloco tipo="quadros" rotulo={contas ? "A conta, peça por peça" : "No rascunho"} i={icone.conta}>
          {p.v.map((v, i) => (
            <Quadro key={i} v={v} />
          ))}
        </Bloco>
      )}
      {p?.pq && (
        <Bloco tipo="pq" rotulo="Por que é assim" i={icone.porque}>
          <p>
            <Texto s={p.pq} />
          </p>
        </Bloco>
      )}
      {p?.ok && (
        <Bloco tipo="ok" rotulo="Confira" i={icone.confere}>
          <p>
            <Texto s={p.ok} />
          </p>
        </Bloco>
      )}
      {p?.cuidado && (
        <Bloco tipo="cuidado" rotulo="Cuidado" i={icone.cuidado}>
          <p>
            <Texto s={p.cuidado} />
          </p>
        </Bloco>
      )}
    </article>
  );
}

export function PassoAPasso({ titulo, notas, etapa, ir }: { titulo: string; notas: string[]; /** 0 fechado; 1 até a última, um passo; última + 1, todos. */ etapa: number; ir: (n: number) => void }) {
  const de = notas.length;
  const roteiro: Passo[] | undefined = ROTEIROS[titulo];
  /* ao abrir, o foco vai para o painel, e as setas do teclado passam os passos; ao fechar, volta para o botão */
  const painel = useRef<HTMLElement>(null);
  const abrir = useRef<HTMLButtonElement>(null);
  const antes = useRef(etapa);
  useEffect(() => {
    const era = antes.current;
    antes.current = etapa;
    if (era === 0 && etapa > 0) painel.current?.focus({ preventScroll: true });
    if (era > 0 && etapa === 0) abrir.current?.focus({ preventScroll: true });
  }, [etapa]);
  if (etapa === 0)
    return (
      <div className="montar so-tela">
        <button ref={abrir} type="button" className="pp-abrir" onClick={() => ir(1)}>
          <Icone>{icone.degraus}</Icone>
          Montar passo a passo
        </button>
        <span className="pp-quantos">
          {de} passos, cada um com a conta e o motivo
        </span>
      </div>
    );
  const tudo = etapa > de;
  const tecla = (e: KeyboardEvent) => {
    if (e.key === "Escape") ir(0);
    else if (tudo) return;
    else if (e.key === "ArrowRight" && etapa < de) ir(etapa + 1);
    else if (e.key === "ArrowLeft" && etapa > 1) ir(etapa - 1);
    else return;
    e.preventDefault();
  };
  return (
    <section ref={painel} tabIndex={-1} className="pp so-tela" aria-label={`Passo a passo: ${titulo}`} onKeyDown={tecla}>
      <div className="pp-topo">
        <b className="pp-marca">
          <Icone>{icone.degraus}</Icone>
          Passo a passo
        </b>
        <ol className="pp-trilho">
          {notas.map((_, i) => {
            const k = i + 1;
            const estado = tudo || k < etapa ? "feito" : k === etapa ? "agora" : "depois";
            const nome = roteiro?.[i]?.t ?? `Passo ${k}`;
            return (
              <li key={k} className={estado}>
                <button type="button" onClick={() => ir(k)} aria-current={k === etapa ? "step" : undefined} aria-label={`Passo ${k} de ${de}: ${nome}`}>
                  <i className="pp-bola">{estado === "feito" ? <Icone>{icone.confere}</Icone> : k}</i>
                  <b className="pp-nome">{nome}</b>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      <div className="pp-corpo" aria-live="polite">
        {(tudo ? notas.map((_, i) => i) : [etapa - 1]).map((i) => (
          <Cartao key={i} k={i + 1} de={de} nota={notas[i]} p={roteiro?.[i]} />
        ))}
      </div>
      <div className="pp-controles">
        {tudo ? (
          <button type="button" className="pp-ir forte" onClick={() => ir(1)}>
            Do começo
          </button>
        ) : (
          <>
            <button type="button" className="pp-ir" onClick={() => ir(etapa - 1)} disabled={etapa === 1}>
              <Icone>{icone.volta}</Icone>
              Voltar
            </button>
            {etapa < de ? (
              <button type="button" className="pp-ir forte" onClick={() => ir(etapa + 1)}>
                Avançar
                <Icone>{icone.vai}</Icone>
              </button>
            ) : (
              <button type="button" className="pp-ir forte" onClick={() => ir(1)}>
                Do começo
              </button>
            )}
            <span className="pp-onde">
              Passo {etapa} de {de}
            </span>
          </>
        )}
        <span className="pp-resto">
          {!tudo && (
            <button type="button" className="pp-leve" onClick={() => ir(de + 1)}>
              Ver tudo
            </button>
          )}
          <button type="button" className="pp-leve" onClick={() => ir(0)}>
            Fechar
          </button>
        </span>
        {!tudo && etapa < de && <p className="pp-dica">Antes de avançar, tente dizer em voz alta qual é o próximo passo.</p>}
      </div>
    </section>
  );
}
