import { memo, useEffect, useRef, useState, type ReactNode } from "react";
import { emblemas } from "../doc/emblemas";
import { ModoDoCaderno } from "../doc/modo";
import { Parte, RespostasDaParte } from "../doc/texto";
import { elementoDaSecao, questoesDaSecao, respostasSoltas, roteiro, secoes, type SecaoNoIndice } from "./acervo";
import { anotar, guardar, lerSecao, mudar, useGuarda } from "./guarda";
import { andamento } from "./Indice";
import { Ic, botao, botaoClaro, plural, type NomeIcone } from "./pecas";

/** O texto da seção. Só muda quando a seção muda: marcar como lida ou anotar não encosta nele. */
const Texto = memo(function Texto({ s, imprimindo }: { s: SecaoNoIndice; imprimindo: boolean }) {
  const solta = s.id === "escolher" ? respostasSoltas(s) : undefined;
  return (
    <ModoDoCaderno.Provider value={imprimindo ? "papel" : "tela"}>
      <div className="doc">
        <section className={`parte parte-${s.parte.n}`}>
          {elementoDaSecao(s)}
          {imprimindo && <RespostasDaParte n={s.parte.n} so={s.id} />}
          {imprimindo && solta && <section className="respostas so-papel">{solta.props.children as ReactNode}</section>}
        </section>
      </div>
    </ModoDoCaderno.Provider>
  );
});

function Acao({ n, t, ligado, cheio, aoClicar }: { n: NomeIcone; t: string; ligado?: boolean; cheio?: boolean; aoClicar: () => void }) {
  return (
    <button type="button" onClick={aoClicar} aria-pressed={ligado} title={t} className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 px-2 font-semibold underline-offset-4 hover:text-azul hover:underline">
      <Ic n={n} t={18} cheio={cheio} />
      <span className="max-sm:sr-only">{t}</span>
    </button>
  );
}

function Anotacoes({ id, aberta }: { id: string; /** Muda a cada pedido para abrir e escrever. */ aberta: number }) {
  const nota = useGuarda((e) => e.notas[id] ?? "");
  const [visivel, setVisivel] = useState(!!nota);
  const campo = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (aberta) setVisivel(true);
  }, [aberta]);
  useEffect(() => {
    if (!aberta || !visivel) return;
    campo.current?.focus({ preventScroll: true });
    campo.current?.scrollIntoView({ block: "center" });
  }, [aberta, visivel]);
  if (!visivel) return null;
  return (
    <div className="mt-5">
      <label htmlFor="anotacao" className="font-titulo font-bold">
        Minhas anotações
      </label>
      <textarea id="anotacao" ref={campo} value={nota} onChange={(e) => anotar(id, e.target.value)} rows={4} placeholder="O que eu errei, o que preciso rever, um exemplo meu" className="mt-1.5 block w-full resize-y border-2 border-tinta bg-papel px-3.5 py-2.5 leading-normal placeholder:text-cinza" />
      <p className="mt-1 text-[0.86rem] text-cinza">Fica guardado neste navegador enquanto você escreve.</p>
    </div>
  );
}

const depoisDe = (id: string, passo: 1 | -1) => roteiro[roteiro.findIndex((x) => x.id === id) + passo] as (typeof roteiro)[number] | undefined;

function Vizinhas({ id, aoSeguir, rotulo = "Seguir" }: { id: string; aoSeguir?: () => void; rotulo?: string }) {
  const antes = depoisDe(id, -1);
  const depois = depoisDe(id, 1);
  const linha = "flex min-h-18 items-center gap-3 px-4 py-3 no-underline";
  return (
    <nav aria-label="Anterior e próxima" className="mt-6 grid gap-3 sm:grid-cols-2">
      {antes ? (
        <a href={`#${antes.id}`} className={`${linha} border-2 border-tinta transition-colors hover:bg-marca max-sm:order-2`}>
          <Ic n="volta" />
          <span className="min-w-0">
            <span className="block text-[0.86rem]">Anterior</span>
            <span className="block font-titulo leading-snug font-bold">
              {antes.rot}. {antes.t}
            </span>
          </span>
        </a>
      ) : (
        <span className="max-sm:hidden" />
      )}
      {depois && (
        <a href={`#${depois.id}`} onClick={aoSeguir} className={`${linha} justify-between border-2 border-tinta bg-tinta text-papel transition-colors hover:border-azul hover:bg-azul`}>
          <span className="min-w-0">
            <span className="block text-[0.86rem]">{rotulo}</span>
            <span className="block font-titulo leading-snug font-bold">
              {depois.rot}. {depois.t}
            </span>
          </span>
          <Ic n="vai" />
        </a>
      )}
    </nav>
  );
}

/** Uma seção do caderno, com o que ajuda a estudar em volta dela. */
export function Leitor({ s, imprimindo }: { s: SecaoNoIndice; imprimindo: boolean }) {
  const lida = useGuarda((e) => s.id in e.lidas);
  const guardada = useGuarda((e) => s.id in e.guardadas);
  const q = useGuarda((e) => e.q);
  const [pedidos, setPedidos] = useState({ id: s.id, n: 0 });
  const qs = questoesDaSecao(s.id);
  const feitas = qs.filter((x) => q[x.chave]?.ok != null);
  const certas = feitas.filter((x) => q[x.chave]?.ok);
  const refazerTodas = () => mudar((e) => ({ q: Object.fromEntries(Object.entries(e.q).filter(([k]) => !qs.some((x) => x.chave === k))) }));

  return (
    <div className="min-w-0">
      <div className="coluna so-tela flex flex-wrap items-center justify-between gap-x-4 pt-4 text-[0.93rem]">
        <p>
          <a href={`#${s.parte.id}`} className="inline-flex min-h-11 items-center font-titulo font-bold underline decoration-azul decoration-2 underline-offset-4 hover:text-azul">
            Parte {s.parte.n}
            <span className="max-sm:sr-only">. {s.parte.t}</span>
          </a>{" "}
          <span className="ml-1 whitespace-nowrap text-cinza">
            {s.i + 1} de {s.parte.s.length}
          </span>
        </p>
        <div className="-mx-2 flex">
          <Acao n="guardar" t={guardada ? "Guardada" : "Guardar"} ligado={guardada} cheio={guardada} aoClicar={() => guardar(s.id)} />
          <Acao n="anotar" t="Anotar" aoClicar={() => setPedidos((p) => ({ id: s.id, n: p.n + 1 }))} />
          <Acao n="imprimir" t="Imprimir" aoClicar={() => window.print()} />
        </div>
      </div>

      <Texto key={s.id} s={s} imprimindo={imprimindo} />

      <div className="coluna so-tela mt-10 pb-20">
        <div className="border-t-2 border-tinta pt-5">
          {qs.length ? (
            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
              <p>
                <b className="font-semibold">
                  {feitas.length} de {plural(qs.length, "questão respondida", "questões respondidas")}
                </b>
                {feitas.length > 0 && `, ${plural(certas.length, "certa", "certas")} de primeira`}
              </p>
              {feitas.length > 0 && (
                <button type="button" className={botaoClaro} onClick={refazerTodas}>
                  Limpar e refazer
                </button>
              )}
            </div>
          ) : (
            <button type="button" aria-pressed={lida} onClick={() => lerSecao(s.id)} className={botaoClaro}>
              <Ic n="lida" />
              {lida ? "Lida" : "Marcar como lida"}
            </button>
          )}
          <Anotacoes key={s.id} id={s.id} aberta={pedidos.id === s.id ? pedidos.n : 0} />
          <Vizinhas id={s.id} rotulo={qs.length || lida ? "Seguir" : "Concluir e seguir"} aoSeguir={qs.length ? undefined : () => lerSecao(s.id, true)} />
        </div>
      </div>
    </div>
  );
}

/** A abertura de uma parte, com as seções dela. */
export function AberturaDaParte({ n }: { n: number }) {
  const q = useGuarda((e) => e.q);
  const lidas = useGuarda((e) => e.lidas);
  const l = secoes.filter((s) => s.parte.n === n).map((s) => ({ s, a: andamento(s, { q, lidas }) }));
  const seguinte = l.find((x) => !x.a.pronta) ?? l[0];
  const comecou = l.some((x) => x.a.pronta || x.a.feitas > 0);
  return (
    <div className="min-w-0">
      <div className="doc">
        <Parte n={n} emblema={emblemas[n - 1]} semRespostas>
          {null}
        </Parte>
      </div>
      <div className="coluna larga so-tela pb-20">
        <a href={`#${seguinte.s.id}`} className={`${botao} mt-5`}>
          {comecou ? "Continuar" : "Começar"} pela {seguinte.s.num}
          <Ic n="vai" t={18} />
        </a>
        <ol className="mt-6 border-t-2 border-tinta">
          {l.map(({ s, a }) => (
            <li key={s.id} className="border-b border-grade">
              <a href={`#${s.id}`} className="grid min-h-13 grid-cols-[2.8rem_1fr_auto] items-center gap-x-2 py-2 leading-snug no-underline hover:bg-claro">
                <span className="font-titulo font-bold text-azul">{s.num}</span>
                <span className="font-semibold">{s.t}</span>
                {a.pronta ? (
                  <span className="inline-flex items-center gap-1 text-[0.86rem] text-verde">
                    <Ic n="lida" t={17} />
                    {a.total ? "feita" : "lida"}
                  </span>
                ) : a.total ? (
                  <span className="text-[0.86rem] text-cinza tabular-nums">
                    {a.feitas} de {a.total}
                  </span>
                ) : null}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
