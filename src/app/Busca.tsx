import { useDeferredValue, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { buscar, pedacos, type Achado } from "./procura";
import { Ic, Janela, plural } from "./pecas";

const Destaque = ({ t, q }: { t: string; q: string }) => pedacos(t, q).map((p, i) => (p.m ? <mark key={i}>{p.t}</mark> : <span key={i}>{p.t}</span>));

export function Busca({ aberta, aoFechar, aoIr }: { aberta: boolean; aoFechar: () => void; aoIr: (a: Achado) => void }) {
  const [q, setQ] = useState("");
  /* a digitação vem primeiro: a lista se atualiza logo depois, sem segurar a tecla */
  const depois = useDeferredValue(q);
  const achados = useMemo(() => (aberta ? buscar(depois) : []), [aberta, depois]);
  const [ativo, setAtivo] = useState(0);
  const lista = useRef<HTMLUListElement>(null);
  const i = Math.min(ativo, Math.max(0, achados.length - 1));

  useEffect(() => {
    lista.current?.children[i]?.scrollIntoView({ block: "nearest" });
  }, [i, achados]);

  const tecla = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") setAtivo(Math.min(i + 1, achados.length - 1));
    else if (e.key === "ArrowUp") setAtivo(Math.max(i - 1, 0));
    else if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      /* Enter logo depois de digitar usa o que está escrito, e não a lista atrasada */
      const l = depois === q ? achados : buscar(q);
      const alvo = l[depois === q ? i : 0];
      if (alvo) aoIr(alvo);
    } else return;
    e.preventDefault();
  };

  return (
    <Janela
      aberta={aberta}
      aoFechar={aoFechar}
      titulo="Buscar no caderno"
      lado="alto"
      topo={
        <div className="flex flex-none items-center gap-3 border-b-2 border-tinta pr-2 pl-4 focus-within:border-azul">
          <Ic n="busca" />
          <input
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setAtivo(0);
            }}
            onKeyDown={tecla}
            onFocus={(e) => e.target.select()}
            placeholder="Assunto, palavra do enunciado ou número da questão"
            aria-label="Buscar no caderno"
            role="combobox"
            aria-expanded={achados.length > 0}
            aria-controls="achados"
            aria-activedescendant={achados.length ? `achado-${i}` : undefined}
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="go"
            className="min-h-14 w-full min-w-0 bg-transparent text-[1.05rem] outline-none placeholder:text-cinza"
          />
          <button type="button" onClick={aoFechar} aria-label="Fechar a busca" className="grid size-11 flex-none cursor-pointer place-items-center hover:text-azul">
            <Ic n="fechar" />
          </button>
        </div>
      }
    >
      <p role="status" className={achados.length || !depois.trim() ? "sr-only" : "px-5 py-6"}>
        {!depois.trim() ? "" : achados.length ? plural(achados.length, "resultado", "resultados") : `Nada com “${depois.trim()}”. Tente uma palavra só, ou uma que esteja no enunciado.`}
      </p>
      {!depois.trim() && (
        <div className="px-5 py-5 text-[0.95rem] leading-relaxed text-cinza">
          <p>
            Procure por assunto, como <b className="text-tinta">termo do meio</b>, ou por um pedaço do enunciado, como <b className="text-tinta">heptágono</b>.
          </p>
          <p className="mt-2">
            O número também serve: <b className="text-tinta">2.9</b> abre a seção, e <b className="text-tinta">questão 12</b> ou <b className="text-tinta">treino 40</b> abre a questão.
          </p>
        </div>
      )}
      <ul ref={lista} id="achados" role="listbox" aria-label="Resultados" className={depois === q ? "" : "opacity-60"}>
        {achados.map((a, k) => (
          <li key={`${a.alvo}-${k}`} id={`achado-${k}`} role="option" aria-selected={k === i} onClick={() => aoIr(a)} onPointerMove={() => k !== i && setAtivo(k)} className={`cursor-pointer border-b border-grade px-5 py-3 last:border-0 ${k === i ? "bg-claro" : ""}`}>
            <p className="font-titulo leading-snug font-bold">
              <span className="mr-2 text-azul">{a.num}</span>
              <Destaque t={a.titulo} q={depois} />
              {a.questao && <span className="ml-2 font-medium text-cinza">{a.questao}</span>}
            </p>
            {a.trecho && (
              <p className="mt-0.5 text-[0.92rem] leading-snug text-cinza">
                <Destaque t={a.trecho} q={depois} />
              </p>
            )}
          </li>
        ))}
      </ul>
    </Janela>
  );
}
