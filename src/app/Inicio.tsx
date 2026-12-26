import info from "../assets/pdf-info.json";
import { Crescimento } from "../doc/Capa";
import { partes } from "../doc/indice";
import { acharSecao } from "./acervo";
import { useGuarda } from "./guarda";
import { prontas } from "./Indice";
import { Ic, Medida, botao, type NomeIcone } from "./pecas";
import type { usePdf } from "./pdf";

function Ferramenta({ n, t, d, ...ir }: { n: NomeIcone; t: string; d: string; href?: string; onClick?: () => void }) {
  const dentro = (
    <>
      <Ic n={n} t={24} />
      <span>
        <span className="block font-titulo leading-snug font-bold">{t}</span>
        <span className="block text-[0.92rem] leading-snug text-cinza">{d}</span>
      </span>
    </>
  );
  const cls = "flex w-full cursor-pointer items-start gap-3 py-3.5 text-left no-underline hover:text-azul";
  return ir.href ? (
    <a href={ir.href} className={cls}>
      {dentro}
    </a>
  ) : (
    <button type="button" onClick={ir.onClick} className={cls}>
      {dentro}
    </button>
  );
}

export function Inicio({ pdf, abrir }: { pdf: ReturnType<typeof usePdf>; abrir: (j: "busca" | "formulas") => void }) {
  const q = useGuarda((e) => e.q);
  const lidas = useGuarda((e) => e.lidas);
  const ultima = useGuarda((e) => e.ultima);
  const aberto = useGuarda((e) => e.aberto);
  const emAndamento = !!aberto && !aberto.fim;
  const onde = acharSecao(ultima);
  return (
    <>
      <div className="hero claro-fixo relative overflow-hidden bg-marca">
        <div className="hero-larga absolute inset-0 hidden md:block">
          <Crescimento w={660} h={292} base={272} x0={456} passo={32} u={4} l={12} anexo="xMaxYMax slice" />
        </div>
        <div className="relative mx-auto max-w-[82rem] px-5 pt-10 pb-8 md:pt-16 md:pb-20 lg:px-8">
          <h1 className="font-titulo text-[clamp(3rem,8.4vw,6.4rem)] leading-[0.94] font-extrabold tracking-[-0.025em]">
            Sequências <br />
            lógicas
          </h1>
          <p className="mt-6 max-w-[27rem] text-[1.2rem] leading-snug md:text-[1.32rem]">PA, PG e os outros padrões que a VUNESP cobra, com cada conta explicada.</p>
          <p className="mt-4 font-titulo font-bold">Escrevente Técnico Judiciário do TJSP</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href={onde ? `#${onde.id}` : `#${partes[0].id}`} className={`${botao} min-h-13 px-7 text-[1.1rem]`}>
              {onde ? `Continuar na ${onde.num}` : "Começar a ler"}
              <Ic n="vai" />
            </a>
            <button type="button" onClick={pdf.baixar} disabled={pdf.estado === "preparando"} className="inline-flex min-h-11 cursor-pointer items-center font-semibold underline decoration-2 underline-offset-4 hover:text-azul">
              {pdf.estado === "preparando" ? "Preparando o PDF…" : "Baixar o PDF"}
            </button>
            <button type="button" onClick={pdf.abrir} className="inline-flex min-h-11 cursor-pointer items-center font-semibold underline decoration-2 underline-offset-4 hover:text-azul">
              Abrir em outra aba
            </button>
          </div>
          <p className="mt-4 max-w-[27rem] text-[0.95rem]">
            {onde && (
              <span className="mb-1.5 block">
                Você parou em <b className="font-semibold">{onde.t}</b>.
              </span>
            )}
            O PDF tem {info.paginas} páginas em A4, {(info.kb / 1024).toFixed(1).replace(".", ",")} MB. Aqui está o mesmo texto, com questões para responder na tela e desenhos que você mexe.
            <span className="sm:hidden"> As figuras largas correm para o lado: arraste com o dedo.</span>
          </p>
          {pdf.estado === "falhou" && (
            <p role="alert" className="mt-2 font-semibold">
              O navegador não conseguiu montar o arquivo. Tente de novo.
            </p>
          )}
        </div>
        <div className="md:hidden">
          <Crescimento w={150} h={152} base={136} x0={10} passo={22.5} u={2} l={8.5} malha={4} anexo="xMidYMax meet" />
        </div>
      </div>

      <div className="mx-auto grid max-w-[82rem] gap-x-14 gap-y-10 px-5 pt-10 pb-16 lg:grid-cols-[1fr_19rem] lg:px-8 lg:pt-14">
        <section aria-labelledby="partes">
          <h2 id="partes" className="font-titulo text-[1.7rem] font-extrabold tracking-tight">
            As oito partes
          </h2>
          <ol className="mt-4 border-t-2 border-tinta">
            {partes.map((p) => {
              const { n, de } = prontas({ q, lidas }, p.n);
              return (
                <li key={p.id} className="border-b border-grade">
                  <a href={`#${p.id}`} className="group grid grid-cols-[2.6rem_1fr] gap-x-3 py-4 no-underline hover:bg-claro sm:grid-cols-[3.2rem_1fr_8.5rem] sm:items-center">
                    <span className="font-titulo text-[2.1rem] leading-none font-extrabold text-azul sm:text-[2.5rem]">{p.n}</span>
                    <span>
                      <span className="block font-titulo text-[1.2rem] leading-snug font-bold underline-offset-4 group-hover:underline">{p.t}</span>
                      <span className="block leading-snug text-cinza">{p.r}</span>
                    </span>
                    <span className="max-sm:col-start-2 max-sm:mt-2.5">
                      <span className="mb-1.5 block text-[0.86rem] text-cinza tabular-nums">
                        {n} de {de} seções
                      </span>
                      <Medida v={n} de={de} rotulo={`${n} de ${de} seções concluídas`} />
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
        </section>

        <section aria-labelledby="ferramentas">
          <h2 id="ferramentas" className="font-titulo text-[1.7rem] font-extrabold tracking-tight">
            Para estudar
          </h2>
          <ul className="mt-4 divide-y divide-grade border-t-2 border-tinta">
            <li>
              <Ferramenta n="simulado" t={emAndamento ? "Continuar o simulado" : "Simulado"} d={emAndamento ? `Você parou na questão ${aberto.i + 1} de ${aberto.ids.length}.` : "Questões sorteadas, com relógio e correção só no fim."} href="#simulado" />
            </li>
            <li>
              <Ferramenta n="busca" t="Buscar" d="Por assunto, palavra do enunciado ou número." onClick={() => abrir("busca")} />
            </li>
            <li>
              <Ferramenta n="formulas" t="Folha de fórmulas" d="Abre por cima de qualquer página, sem perder o lugar." onClick={() => abrir("formulas")} />
            </li>
            <li>
              <Ferramenta n="desempenho" t="Meu desempenho" d="O que falta, o que você errou e o que guardou." href="#desempenho" />
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
