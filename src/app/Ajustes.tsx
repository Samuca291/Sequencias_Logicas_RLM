import { ESCALAS, mudar, useGuarda, type Tema } from "./guarda";
import { Janela, botaoClaro } from "./pecas";

const TEMAS: { id: Tema; t: string }[] = [
  { id: "auto", t: "Automático" },
  { id: "claro", t: "Claro" },
  { id: "escuro", t: "Escuro" },
];
const ATALHOS = [
  ["/ ou Ctrl K", "buscar"],
  ["→ e ←", "próxima seção e anterior"],
  ["Esc", "fechar a janela aberta"],
  ["A a E", "marcar a alternativa, no simulado"],
];

export function Ajustes({ aberta, aoFechar }: { aberta: boolean; aoFechar: () => void }) {
  const tema = useGuarda((e) => e.tema);
  const letra = useGuarda((e) => e.letra);
  const mudarLetra = (n: number) => mudar(() => ({ letra: Math.min(ESCALAS.length - 1, Math.max(0, n)) }));
  return (
    <Janela aberta={aberta} aoFechar={aoFechar} titulo="Ajustes de leitura">
      <div className="px-5 py-5">
        <fieldset>
          <legend className="font-titulo font-bold">Fundo</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {TEMAS.map((t) => (
              <label key={t.id} className="opcao">
                <input type="radio" name="tema" checked={tema === t.id} onChange={() => mudar(() => ({ tema: t.id }))} className="sr-only" />
                {t.t}
              </label>
            ))}
          </div>
          <p className="mt-2 text-[0.9rem] text-cinza">No escuro, os desenhos continuam em folha branca: as cores deles fazem parte da explicação.</p>
        </fieldset>
        <div className="mt-7">
          <p id="tamanho" className="font-titulo font-bold">
            Tamanho da letra
          </p>
          <div role="group" aria-labelledby="tamanho" className="mt-2 flex items-center gap-2">
            <button type="button" className={`${botaoClaro} size-11 px-0`} disabled={letra === 0} onClick={() => mudarLetra(letra - 1)} aria-label="Diminuir a letra">
              A−
            </button>
            <output className="min-w-16 text-center font-semibold tabular-nums">{Math.round(ESCALAS[letra] * 100)}%</output>
            <button type="button" className={`${botaoClaro} size-11 px-0 text-[1.15rem]`} disabled={letra === ESCALAS.length - 1} onClick={() => mudarLetra(letra + 1)} aria-label="Aumentar a letra">
              A+
            </button>
          </div>
        </div>
        <div className="mt-8 max-lg:hidden">
          <p className="font-titulo font-bold">No teclado</p>
          <dl className="mt-1.5">
            {ATALHOS.map(([k, d]) => (
              <div key={k} className="grid grid-cols-[7.5rem_1fr] border-b border-grade py-2 text-[0.93rem]">
                <dt className="font-semibold">{k}</dt>
                <dd>{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Janela>
  );
}
