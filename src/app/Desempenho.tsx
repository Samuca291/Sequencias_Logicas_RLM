import { useRef, useState } from "react";
import { acharQuestao, acharSecao, questoes, questoesDaSecao, secoes } from "./acervo";
import { apagarTudo, pegar, restaurar, useGuarda, useGuardando } from "./guarda";
import { prontas } from "./Indice";
import { Medida, botao, botaoClaro, plural, relogio } from "./pecas";

const DE_QUESTOES = secoes.filter((s) => questoesDaSecao(s.id).length > 0);

/** Salvar e trazer de volta o que foi feito: trocar de aparelho não pode custar o progresso. */
function Copia() {
  const arquivo = useRef<HTMLInputElement>(null);
  const [aviso, setAviso] = useState("");
  const [certeza, setCerteza] = useState(false);
  const guardando = useGuardando();
  const salvar = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(pegar())], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `sequencias-logicas-progresso-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setAviso("Cópia salva na pasta de downloads.");
  };
  const trazer = async (f?: File) => {
    if (!f) return;
    try {
      const x: unknown = JSON.parse(await f.text());
      if (!x || typeof x !== "object" || !("q" in x)) throw new Error();
      restaurar(x);
      setAviso("Cópia restaurada.");
    } catch {
      setAviso("Este arquivo não é uma cópia do caderno. Nada foi trocado.");
    }
  };
  return (
    <section className="mt-12">
      <h2 className="font-titulo text-[1.35rem] font-bold">Cópia do progresso</h2>
      <p className="mt-1 max-w-[38rem]">
        {guardando ? "Tudo fica guardado só neste navegador. Para estudar em outro aparelho, salve uma cópia aqui e restaure lá." : "Este navegador não está deixando guardar nada, o que é comum em janela anônima. Salve uma cópia antes de fechar."}
      </p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        <button type="button" className={botaoClaro} onClick={salvar}>
          Salvar cópia
        </button>
        <button type="button" className={botaoClaro} onClick={() => arquivo.current?.click()}>
          Restaurar cópia
        </button>
        <input
          ref={arquivo}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={(e) => {
            void trazer(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
        {certeza ? (
          <>
            <button
              type="button"
              className={`${botao} bg-verm`}
              onClick={() => {
                apagarTudo();
                setCerteza(false);
                setAviso("Progresso apagado.");
              }}
            >
              Apagar respostas, marcas e anotações
            </button>
            <button type="button" className={botaoClaro} onClick={() => setCerteza(false)}>
              Cancelar
            </button>
          </>
        ) : (
          <button type="button" className={botaoClaro} onClick={() => setCerteza(true)}>
            Apagar tudo
          </button>
        )}
      </div>
      <p role="status" className="mt-2 min-h-6 text-[0.93rem]">
        {aviso}
      </p>
    </section>
  );
}

export function Desempenho() {
  const q = useGuarda((e) => e.q);
  const lidas = useGuarda((e) => e.lidas);
  const guardadas = useGuarda((e) => e.guardadas);
  const notas = useGuarda((e) => e.notas);
  const simulados = useGuarda((e) => e.simulados);
  const todas = questoes();
  const feitas = todas.filter((x) => q[x.chave]?.ok != null);
  const certas = feitas.filter((x) => q[x.chave].ok);
  const rever = feitas.filter((x) => !q[x.chave].ok);
  const sec = prontas({ q, lidas });
  const marcadas = Object.entries(guardadas)
    .sort((a, b) => b[1] - a[1])
    .flatMap(([id]) => {
      const s = acharSecao(id);
      if (s) return [{ alvo: s.id, num: s.num, t: s.t, sub: "" }];
      const x = acharQuestao(id);
      return x ? [{ alvo: x.alvo, num: acharSecao(x.sec)?.num ?? "", t: x.nome, sub: x.enun }] : [];
    });
  const comNota = secoes.filter((s) => notas[s.id]);
  const numeros = [
    [`${sec.n}/${sec.de}`, "seções concluídas"],
    [`${feitas.length}/${todas.length}`, "questões respondidas"],
    ...(feitas.length ? [[`${Math.round((certas.length / feitas.length) * 100)}%`, "de acerto na primeira"]] : []),
  ];

  return (
    <div className="coluna larga pt-8 pb-10">
      <h1 className="font-titulo text-[2.1rem] leading-tight font-extrabold tracking-tight">Meu desempenho</h1>
      <dl className="mt-5 grid grid-cols-3 gap-4 border-y-2 border-tinta py-4">
        {numeros.map(([n, t]) => (
          <div key={t} className="flex flex-col-reverse justify-end">
            <dt className="text-[0.9rem] leading-snug text-cinza">{t}</dt>
            <dd className="font-titulo text-[clamp(1.4rem,5vw,2.2rem)] leading-tight font-extrabold tabular-nums">{n}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-10">
        <h2 className="font-titulo text-[1.35rem] font-bold">Para rever</h2>
        {rever.length ? (
          <>
            <p className="mt-1">{plural(rever.length, "questão que você errou", "questões que você errou")} na primeira ou abriu antes de responder. Acertou ao refazer, ela sai daqui.</p>
            <ul className="mt-3 border-t border-grade">
              {rever.map((x) => (
                <li key={x.chave} className="border-b border-grade">
                  <a href={`#${x.alvo}`} className="grid min-h-13 grid-cols-[6.6rem_1fr] items-center gap-x-3 py-2 leading-snug no-underline hover:bg-claro max-sm:grid-cols-1">
                    <span className="font-titulo font-bold">{x.nome}</span>
                    <span className="line-clamp-2 text-[0.93rem] text-cinza">{x.enun}</span>
                  </a>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="mt-1">{feitas.length ? "Nada por aqui: você acertou de primeira tudo o que respondeu." : "As questões que você errar aparecem aqui, com o caminho de volta para cada uma."}</p>
        )}
      </section>

      <section className="mt-10">
        <h2 className="font-titulo text-[1.35rem] font-bold">Por assunto</h2>
        <ul className="mt-1">
          {DE_QUESTOES.map((s) => {
            const l = questoesDaSecao(s.id);
            const f = l.filter((x) => q[x.chave]?.ok != null).length;
            const c = l.filter((x) => q[x.chave]?.ok).length;
            return (
              <li key={s.id}>
                <a href={`#${s.id}`} className="grid min-h-14 grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 py-2.5 leading-snug no-underline hover:bg-claro">
                  <span className="font-semibold">
                    <span className="mr-2 font-titulo font-bold text-azul">{s.num}</span>
                    {s.t}
                  </span>
                  <span className="text-[0.9rem] text-cinza tabular-nums">
                    {f} de {l.length}
                    {f > 0 && `, ${plural(c, "certa", "certas")}`}
                  </span>
                  <span className="col-span-2">
                    <Medida v={f} de={l.length} rotulo={`${f} de ${l.length} respondidas`} />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      {marcadas.length > 0 && (
        <section className="mt-10">
          <h2 className="font-titulo text-[1.35rem] font-bold">Guardadas</h2>
          <ul className="mt-3 border-t border-grade">
            {marcadas.map((x) => (
              <li key={x.alvo} className="border-b border-grade">
                <a href={`#${x.alvo}`} className="grid min-h-13 grid-cols-[2.8rem_1fr] items-center gap-x-2 py-2 leading-snug no-underline hover:bg-claro">
                  <span className="font-titulo font-bold text-azul">{x.num}</span>
                  <span>
                    <span className="font-semibold">{x.t}</span>
                    {x.sub && <span className="line-clamp-1 text-[0.92rem] text-cinza">{x.sub}</span>}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {comNota.length > 0 && (
        <section className="mt-10">
          <h2 className="font-titulo text-[1.35rem] font-bold">Minhas anotações</h2>
          <ul className="mt-3 border-t border-grade">
            {comNota.map((s) => (
              <li key={s.id} className="border-b border-grade">
                <a href={`#${s.id}`} className="block py-2.5 leading-snug no-underline hover:bg-claro">
                  <span className="font-semibold">
                    <span className="mr-2 font-titulo font-bold text-azul">{s.num}</span>
                    {s.t}
                  </span>
                  <span className="mt-0.5 block text-[0.95rem] break-words whitespace-pre-line">{notas[s.id]}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-10">
        <h2 className="font-titulo text-[1.35rem] font-bold">Simulados</h2>
        {simulados.length > 0 && (
          <ul className="mt-3 border-t border-grade">
            {[...simulados].reverse().map((s) => (
              <li key={s.d} className="flex flex-wrap justify-between gap-x-5 border-b border-grade py-2.5 tabular-nums">
                <span>{new Date(s.d).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" })}</span>
                <span className="font-semibold">
                  {s.certas} de {s.n}
                </span>
                <span className="text-cinza">{relogio(s.seg)}</span>
              </li>
            ))}
          </ul>
        )}
        <a href="#simulado" className={`${botao} mt-4`}>
          {simulados.length ? "Fazer outro simulado" : "Fazer um simulado"}
        </a>
      </section>

      <Copia />
    </div>
  );
}
