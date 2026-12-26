import { useEffect, useMemo, useRef, useState } from "react";
import { Prova } from "../doc/modo";
import { acharQuestao, questoes, type QuestaoDoCaderno } from "./acervo";
import { mudar, pegar, useGuarda, type Estado, type SimuladoAberto } from "./guarda";
import { Ic, botao, botaoClaro, plural, relogio } from "./pecas";

/* Um simulado com as questões que já estão no caderno. Nada é corrigido até o fim, como na prova. */

const ORIGENS = [
  { id: "todas", t: "Todas" },
  { id: "prova", t: "De prova" },
  { id: "treino", t: "Do treino" },
] as const;
const FILTROS = [
  { id: "todas", t: "Qualquer uma" },
  { id: "novas", t: "Que não respondi" },
  { id: "rever", t: "Que errei" },
] as const;
const ASSUNTOS = [
  { id: "pa", t: "PA", secs: ["tj-pa", "tr-pa"] },
  { id: "pg", t: "PG", secs: ["tj-pg", "tr-pg"] },
  { id: "outras", t: "Outras e ciclos", secs: ["tj-quadrados", "tj-ciclos", "tr-outras"] },
  { id: "misto", t: "Misturadas", secs: ["tj-outros", "tr-misto"] },
];
const QUANTAS = [5, 7, 10, 20];
const TEMPOS = [
  { id: 0, t: "Sem limite" },
  { id: 2, t: "2 min cada" },
  { id: 3, t: "3 min cada" },
  { id: 4, t: "4 min cada" },
];

type Escolhas = { origem: (typeof ORIGENS)[number]["id"]; filtro: (typeof FILTROS)[number]["id"]; assuntos: string[]; quantas: number; tempo: number };

const filtrar = (o: Escolhas, q: Estado["q"]) => {
  const secs = ASSUNTOS.filter((a) => o.assuntos.includes(a.id)).flatMap((a) => a.secs);
  return questoes().filter((x) => {
    if (!secs.includes(x.sec)) return false;
    if (o.origem !== "todas" && x.alvo.startsWith("q") !== (o.origem === "prova")) return false;
    const ok = q[x.chave]?.ok;
    return o.filtro === "todas" || (o.filtro === "novas" ? ok == null : ok === false);
  });
};

/** Sorteio sem repetição, com a mesma chance para todas. */
function sortear<T>(l: T[], n: number) {
  const c = [...l];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c.slice(0, n);
}

function Opcoes<T extends string | number>({ titulo, l, v, varias, aoEscolher }: { titulo: string; l: readonly { id: T; t: string }[]; v: T | T[]; varias?: boolean; aoEscolher: (x: T) => void }) {
  return (
    <fieldset className="mt-6">
      <legend className="font-titulo font-bold">{titulo}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {l.map((o) => {
          const sim = Array.isArray(v) ? v.includes(o.id) : v === o.id;
          return (
            <label key={o.id} className="opcao">
              <input type={varias ? "checkbox" : "radio"} name={titulo} checked={sim} onChange={() => aoEscolher(o.id)} className="sr-only" />
              {o.t}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function Preparar() {
  const q = useGuarda((e) => e.q);
  const [o, setO] = useState<Escolhas>({ origem: "todas", filtro: "todas", assuntos: ASSUNTOS.map((a) => a.id), quantas: 7, tempo: 0 });
  const serve = useMemo(() => filtrar(o, q), [o, q]);
  const n = Math.min(o.quantas, serve.length);
  const comecar = () => {
    const ids = sortear(serve, n).map((x) => x.chave);
    mudar(() => ({ aberto: { ids, marcas: ids.map(() => null), duvida: ids.map(() => false), i: 0, gasto: 0, limite: o.tempo * 60 * n } }));
    window.scrollTo(0, 0);
  };
  return (
    <>
      <h1 className="font-titulo text-[2.1rem] leading-tight font-extrabold tracking-tight">Simulado</h1>
      <p className="mt-2 max-w-[36rem]">Questões do caderno, em ordem sorteada e sem correção até o fim. O que você errar vai para a lista de revisão.</p>
      <Opcoes titulo="Quantas questões" l={QUANTAS.map((x) => ({ id: x, t: String(x) }))} v={o.quantas} aoEscolher={(quantas) => setO({ ...o, quantas })} />
      <Opcoes titulo="De onde" l={ORIGENS} v={o.origem} aoEscolher={(origem) => setO({ ...o, origem })} />
      <Opcoes titulo="Assuntos" l={ASSUNTOS} v={o.assuntos} varias aoEscolher={(x) => setO({ ...o, assuntos: o.assuntos.includes(x) ? o.assuntos.filter((y) => y !== x) : [...o.assuntos, x] })} />
      <Opcoes titulo="Quais" l={FILTROS} v={o.filtro} aoEscolher={(filtro) => setO({ ...o, filtro })} />
      <Opcoes titulo="Tempo" l={TEMPOS} v={o.tempo} aoEscolher={(tempo) => setO({ ...o, tempo })} />
      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
        <button type="button" className={`${botao} min-h-13 px-7 text-[1.08rem]`} disabled={!n} onClick={comecar}>
          Começar
        </button>
        <p role="status" className="text-cinza">
          {!o.assuntos.length ? "Escolha pelo menos um assunto." : !n ? "Nenhuma questão com esse filtro." : n < o.quantas ? `Só há ${plural(n, "questão", "questões")} com esse filtro.` : `${plural(n, "questão", "questões")} de ${serve.length} possíveis${o.tempo ? `, em ${o.tempo * n} minutos` : ""}.`}
        </p>
      </div>
    </>
  );
}

const noAberto = (f: (a: SimuladoAberto) => Partial<SimuladoAberto>) => mudar((e) => (e.aberto ? { aberto: { ...e.aberto, ...f(e.aberto) } } : {}));

function encerrar(gasto: number) {
  mudar((e) => {
    const a = e.aberto;
    if (!a || a.fim) return {};
    const q = { ...e.q };
    let certas = 0;
    a.ids.forEach((id, i) => {
      const x = acharQuestao(id);
      const m = a.marcas[i];
      if (!x || m == null) return;
      const ok = m === x.certa;
      if (ok) certas++;
      q[id] = { m, e: ok ? [] : [m], a: true, ok, d: Date.now() };
    });
    return { q, aberto: { ...a, gasto, fim: true }, simulados: [...e.simulados, { d: Date.now(), n: a.ids.length, certas, seg: Math.round(gasto) }].slice(-50) };
  });
  window.scrollTo(0, 0);
}

function Fazendo({ a }: { a: SimuladoAberto }) {
  const x = acharQuestao(a.ids[a.i]) as QuestaoDoCaderno;
  const [gasto, setGasto] = useState(a.gasto);
  const relogioRef = useRef(a.gasto);
  const [sair, setSair] = useState(false);
  const topo = useRef<HTMLDivElement>(null);
  const primeira = useRef(true);

  /* o relógio anda com a página à vista; o valor vai para a memória de tempos em tempos e ao sair */
  useEffect(() => {
    const salvar = () => !pegar().aberto?.fim && noAberto(() => ({ gasto: relogioRef.current }));
    let voltas = 0;
    let antes = performance.now();
    const id = setInterval(() => {
      const agora = performance.now();
      const passou = (agora - antes) / 1000;
      antes = agora;
      if (document.visibilityState !== "visible") return;
      relogioRef.current += Math.min(passou, 2);
      setGasto(relogioRef.current);
      if (++voltas % 15 === 0) salvar();
    }, 1000);
    const escondeu = () => document.visibilityState === "hidden" && salvar();
    document.addEventListener("visibilitychange", escondeu);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", escondeu);
      salvar();
    };
  }, []);

  const resta = a.limite - gasto;
  const acabou = a.limite > 0 && resta <= 0;
  useEffect(() => {
    if (acabou) encerrar(a.limite);
  }, [acabou, a.limite]);

  const irPara = (i: number) => {
    if (i < 0 || i >= a.ids.length) return;
    setSair(false);
    noAberto(() => ({ i, gasto: relogioRef.current }));
  };
  const marcar = (m: number) => noAberto((s) => ({ marcas: s.marcas.map((v, i) => (i === s.i ? (v === m ? null : m) : v)) }));

  useEffect(() => {
    if (primeira.current) {
      primeira.current = false;
      return;
    }
    window.scrollTo(0, 0);
    topo.current?.focus({ preventScroll: true });
  }, [a.i]);

  /* A a E marcam, setas passam: dá para fazer sem tirar a mão do teclado */
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      const el = e.target as Element | null;
      if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented || el?.closest?.("input, textarea, dialog")) return;
      const m = "abcde".indexOf(e.key.toLowerCase());
      if (e.key.length === 1 && m >= 0) marcar(m);
      else if (e.key === "ArrowRight") irPara(a.i + 1);
      else if (e.key === "ArrowLeft") irPara(a.i - 1);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  });

  const prova = useMemo(() => ({ marcou: a.marcas[a.i], marcar }), [a.marcas, a.i]);
  const feitas = a.marcas.filter((m) => m != null).length;
  const faltam = a.ids.length - feitas;
  const ultima = a.i === a.ids.length - 1;

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
        <h1 className="font-titulo text-[1.35rem] font-bold">
          Questão {a.i + 1} de {a.ids.length}
        </h1>
        <p className={`font-titulo text-[1.2rem] font-bold tabular-nums ${a.limite && resta < 60 ? "text-verm" : ""}`}>
          <span className="sr-only">{a.limite ? "Tempo que falta: " : "Tempo gasto: "}</span>
          {relogio(a.limite ? resta : gasto)}
        </p>
      </div>
      <ol className="mt-3 flex flex-wrap gap-1.5" aria-label="Questões do simulado">
        {a.ids.map((id, i) => (
          <li key={id}>
            <button
              type="button"
              onClick={() => irPara(i)}
              aria-current={i === a.i ? "step" : undefined}
              aria-label={`Questão ${i + 1}, ${a.marcas[i] == null ? "em branco" : "marcada"}${a.duvida[i] ? ", para rever" : ""}`}
              className={`relative grid size-11 cursor-pointer place-items-center border-2 border-tinta font-titulo font-bold tabular-nums ${a.marcas[i] != null ? "bg-tinta text-papel" : "bg-papel"} ${i === a.i ? "outline-3 outline-offset-2 outline-azul" : ""}`}
            >
              {i + 1}
              {a.duvida[i] && <span aria-hidden="true" className="absolute -top-1.5 -right-1.5 size-3.5 rounded-full border-2 border-papel bg-verm" />}
            </button>
          </li>
        ))}
      </ol>
      <div ref={topo} tabIndex={-1} className="doc em-prova outline-none">
        <Prova.Provider value={prova}>
          <div key={x.chave}>{x.el}</div>
        </Prova.Provider>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <button type="button" className={botaoClaro} disabled={a.i === 0} onClick={() => irPara(a.i - 1)}>
          <Ic n="volta" t={18} />
          Anterior
        </button>
        {!ultima && (
          <button type="button" className={botao} onClick={() => irPara(a.i + 1)}>
            Próxima
            <Ic n="vai" t={18} />
          </button>
        )}
        <button type="button" className={botaoClaro} aria-pressed={a.duvida[a.i]} onClick={() => noAberto((s) => ({ duvida: s.duvida.map((v, i) => (i === s.i ? !v : v)) }))}>
          Rever depois
        </button>
        <button type="button" className={ultima ? botao : `${botaoClaro} sm:ml-auto`} onClick={() => (faltam ? setSair(true) : encerrar(relogioRef.current))}>
          Encerrar e corrigir
        </button>
      </div>
      {sair && (
        <div role="alert" className="mt-4 border-2 border-tinta bg-marca px-4 py-3.5">
          <p className="font-semibold">{plural(faltam, "questão ainda está em branco.", "questões ainda estão em branco.")}</p>
          <div className="mt-2.5 flex flex-wrap gap-2.5">
            <button type="button" className={botao} onClick={() => irPara(a.marcas.indexOf(null))}>
              Ir para a primeira em branco
            </button>
            <button type="button" className={botaoClaro} onClick={() => encerrar(relogioRef.current)}>
              Encerrar assim mesmo
            </button>
          </div>
        </div>
      )}
      <p className="mt-6 text-[0.86rem] text-cinza max-lg:hidden">No teclado, as letras de A a E marcam a alternativa e as setas trocam de questão. O tempo para quando você sai desta página.</p>
    </>
  );
}

function Resultado({ a }: { a: SimuladoAberto }) {
  const l = a.ids.map((id, i) => {
    const x = acharQuestao(id) as QuestaoDoCaderno;
    return { x, m: a.marcas[i], ok: a.marcas[i] === x.certa };
  });
  const certas = l.filter((k) => k.ok).length;
  const [so, setSo] = useState(false);
  const [vistas, setVistas] = useState<Record<string, boolean>>({});
  const erradas = l.length - certas;
  return (
    <>
      <h1 className="font-titulo text-[2.1rem] leading-tight font-extrabold tracking-tight">
        {certas} de {plural(l.length, "certa", "certas")}
      </h1>
      <p className="mt-1.5">
        Tempo: {relogio(a.gasto)}, em média {relogio(a.gasto / l.length)} por questão.
      </p>
      <div className="mt-5 flex flex-wrap gap-2.5">
        <button type="button" className={botao} onClick={() => mudar(() => ({ aberto: null }))}>
          Fazer outro
        </button>
        {erradas > 0 && certas > 0 && (
          <button type="button" className={botaoClaro} aria-pressed={so} onClick={() => setSo(!so)}>
            Só as que errei
          </button>
        )}
      </div>
      <ol className="mt-6 border-t-2 border-tinta">
        {l.map(({ x, m, ok }, i) =>
          so && ok ? null : (
            <li key={x.chave} className="border-b border-grade">
              <details onToggle={(e) => e.currentTarget.open && setVistas((v) => ({ ...v, [x.chave]: true }))} className="resultado">
                <summary className="grid cursor-pointer list-none grid-cols-[2rem_1fr_auto] items-start gap-x-3 py-3 leading-snug hover:bg-claro [&::-webkit-details-marker]:hidden">
                  <b className="font-titulo text-azul">{i + 1}</b>
                  <span>
                    <span className="block font-semibold">
                      {x.nome}
                      {x.fonte && <span className="font-normal text-cinza">, {x.fonte}</span>}
                    </span>
                    <span className="mt-0.5 line-clamp-2 text-[0.92rem] text-cinza">{x.enun}</span>
                  </span>
                  <span className={`font-titulo font-bold ${ok ? "text-verde" : "text-verm"}`}>{ok ? "Certa" : m == null ? "Em branco" : "Errada"}</span>
                </summary>
                {vistas[x.chave] && <div className="doc em-prova pb-4">{x.el}</div>}
              </details>
            </li>
          ),
        )}
      </ol>
    </>
  );
}

export function Simulado() {
  const a = useGuarda((e) => e.aberto);
  /* cópia antiga pode citar questão que não existe mais */
  const inteiro = a && a.ids.every((id) => acharQuestao(id));
  useEffect(() => {
    if (a && !inteiro) mudar(() => ({ aberto: null }));
  }, [a, inteiro]);
  return <div className="coluna larga pt-8 pb-10">{!a || !inteiro ? <Preparar /> : a.fim ? <Resultado a={a} /> : <Fazendo a={a} />}</div>;
}
