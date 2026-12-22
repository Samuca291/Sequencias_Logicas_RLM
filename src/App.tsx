import { useEffect, useRef, useState } from "react";
import info from "./assets/pdf-info.json";
import pdfDados from "./assets/sequencias-logicas-tjsp.pdf?url";
import { Crescimento } from "./doc/Capa";
import { Documento } from "./doc/Documento";
import { partes } from "./doc/indice";

const NOME_ARQUIVO = "sequencias-logicas-tjsp.pdf";

/** O PDF viaja dentro da página. Aqui ele vira um arquivo de verdade para baixar ou abrir. */
function usePdf() {
  const [url, setUrl] = useState(pdfDados);
  useEffect(() => {
    if (!pdfDados.startsWith("data:")) return;
    const texto = atob(pdfDados.slice(pdfDados.indexOf(",") + 1));
    const bytes = Uint8Array.from(texto, (c) => c.charCodeAt(0));
    const u = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, []);
  return url;
}

/** Seção que está sendo lida, para marcar no índice. */
function useSecaoAtiva() {
  const [ativa, setAtiva] = useState("");
  useEffect(() => {
    const alvos = document.querySelectorAll<HTMLElement>(".sec, .abertura");
    const obs = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) setAtiva((e.target.id || e.target.parentElement?.id) ?? "");
      },
      { rootMargin: "-18% 0px -76% 0px" },
    );
    alvos.forEach((a) => obs.observe(a));
    return () => obs.disconnect();
  }, []);
  return ativa;
}

function Indice({ ativa, aoEscolher }: { ativa: string; aoEscolher?: () => void }) {
  return (
    <ol className="space-y-1">
      {partes.map((p) => {
        const aberta = p.id === ativa || p.s.some((s) => s.id === ativa);
        return (
          <li key={p.id}>
            <a
              href={`#${p.id}`}
              onClick={aoEscolher}
              aria-current={p.id === ativa || undefined}
              className={`block py-1.5 font-titulo text-[0.95rem] leading-snug font-bold underline-offset-4 hover:underline ${aberta ? "text-azul" : "text-tinta"}`}
            >
              {p.n}. {p.t}
            </a>
            {(aberta || aoEscolher) && (
              <ol className="mb-3">
                {p.s.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      onClick={aoEscolher}
                      aria-current={s.id === ativa || undefined}
                      className={`grid grid-cols-[2.4rem_1fr] py-1 text-[0.88rem] leading-snug underline-offset-4 hover:underline ${s.id === ativa ? "font-semibold text-tinta" : "text-cinza"}`}
                    >
                      <span className="text-azul">
                        {p.n}.{i + 1}
                      </span>
                      <span>{s.t}</span>
                    </a>
                  </li>
                ))}
              </ol>
            )}
          </li>
        );
      })}
    </ol>
  );
}

const botao = "inline-flex min-h-11 items-center justify-center bg-tinta px-5 font-titulo font-bold text-white transition-colors hover:bg-azul active:bg-azul";

export default function App() {
  const pdf = usePdf();
  const ativa = useSecaoAtiva();
  const menu = useRef<HTMLDetailsElement>(null);
  const fechar = () => menu.current?.removeAttribute("open");

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && fechar();
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, []);

  return (
    <>
      <header className="so-tela sticky top-0 z-20 bg-white shadow-[0_1px_0_var(--color-grade)]">
        <div className="mx-auto flex max-w-[82rem] items-center justify-between gap-3 px-5 py-2 lg:px-8">
          <a href="#topo" className="font-titulo text-[1.05rem] font-bold">
            Sequências lógicas
          </a>
          <div className="flex items-center gap-2">
            <details ref={menu} className="group xl:hidden">
              <summary className="flex min-h-11 cursor-pointer list-none items-center px-3 font-titulo font-bold underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">Índice</summary>
              <nav aria-label="Índice" className="fixed inset-x-0 top-[3.75rem] bottom-0 overflow-y-auto overscroll-contain bg-white px-5 pt-3 pb-16 lg:px-8">
                <Indice ativa={ativa} aoEscolher={fechar} />
              </nav>
            </details>
            <a href={pdf} download={NOME_ARQUIVO} className={botao}>
              Baixar PDF
            </a>
          </div>
        </div>
      </header>

      <main id="topo">
        <div className="so-tela hero relative overflow-hidden bg-marca">
          <div className="hero-larga absolute inset-0 hidden md:block">
            <Crescimento w={660} h={292} base={272} x0={456} passo={32} u={4} l={12} anexo="xMaxYMax slice" />
          </div>
          <div className="relative mx-auto max-w-[82rem] px-5 pt-10 pb-8 md:pt-16 md:pb-20 lg:px-8">
            <h1 className="font-titulo text-[clamp(3rem,8.4vw,6.4rem)] leading-[0.94] font-extrabold tracking-[-0.025em]">
              Sequências{" "}
              <br />
              lógicas
            </h1>
            <p className="mt-6 max-w-[27rem] text-[1.2rem] leading-snug md:text-[1.32rem]">PA, PG e os outros padrões que a VUNESP cobra, com cada conta explicada.</p>
            <p className="mt-4 font-titulo font-bold">Escrevente Técnico Judiciário do TJSP</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a href={pdf} download={NOME_ARQUIVO} className={`${botao} px-6 py-3 text-[1.1rem]`}>
                Baixar o PDF
              </a>
              <a href={pdf} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-4 hover:text-azul">
                Abrir em outra aba
              </a>
            </div>
            <p className="mt-4 max-w-[27rem] text-[0.95rem]">
              {info.paginas} páginas em A4, {(info.kb / 1024).toFixed(1).replace(".", ",")} MB. Aqui embaixo está o mesmo texto, com questões para responder na tela e desenhos que você mexe.
              <span className="sm:hidden"> As figuras largas correm para o lado: arraste com o dedo.</span>
            </p>
          </div>
          <div className="md:hidden">
            <Crescimento w={150} h={152} base={136} x0={10} passo={22.5} u={2} l={8.5} malha={4} anexo="xMidYMax meet" />
          </div>
        </div>

        <div className="moldura mx-auto max-w-[82rem] px-5 pb-24 lg:px-8 xl:grid xl:grid-cols-[15.5rem_1fr] xl:gap-12">
          <nav aria-label="Índice do caderno" className="so-tela hidden xl:block">
            <div className="sticky top-[3.75rem] max-h-[calc(100vh-3.75rem)] overflow-y-auto pt-12 pb-10">
              <Indice ativa={ativa} />
            </div>
          </nav>
          <Documento />
        </div>
      </main>
    </>
  );
}
