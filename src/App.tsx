import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ModoDoCaderno, useTelaLarga } from "./doc/modo";
import { partes } from "./doc/indice";
import { Ajustes } from "./app/Ajustes";
import { Busca } from "./app/Busca";
import { Desempenho } from "./app/Desempenho";
import { Indice } from "./app/Indice";
import { Inicio } from "./app/Inicio";
import { AberturaDaParte, Leitor } from "./app/Leitor";
import { Simulado } from "./app/Simulado";
import { acharSecao, elementoDaSecao, roteiro } from "./app/acervo";
import { mudar, pegar } from "./app/guarda";
import { Ic, Janela, botao, type NomeIcone } from "./app/pecas";
import { usePdf } from "./app/pdf";
import { limparMarcas, marcarNoTexto, type Achado } from "./app/procura";
import { navegar, useLugar, voltarPara, type Lugar } from "./app/rota";

type NomeJanela = "indice" | "busca" | "formulas" | "ajustes";
const NOME = "Sequências lógicas para Escrevente do TJSP";

function tituloDe({ rota }: Lugar) {
  if (rota.tela === "secao") return `${rota.secao.num} ${rota.secao.t}`;
  if (rota.tela === "parte") return `Parte ${rota.n}. ${partes[rota.n - 1].t}`;
  if (rota.tela === "simulado") return "Simulado";
  if (rota.tela === "desempenho") return "Meu desempenho";
  return "";
}

/** Leva a página ao ponto certo depois de cada troca: a altura de antes, a questão pedida, a palavra procurada ou o topo. */
function useRolagem(lugar: Lugar) {
  const { k } = lugar;
  const primeira = useRef(true);
  useLayoutEffect(() => {
    limparMarcas();
    const ir = () => {
      const { rota, y, busca } = lugar;
      const alvo = rota.tela === "secao" && rota.alvo ? document.getElementById(rota.alvo) : null;
      if (y != null) return window.scrollTo(0, y);
      const raiz = alvo ?? document.querySelector("#conteudo .doc");
      const achado = busca && raiz ? marcarNoTexto(raiz, busca) : null;
      if (achado) {
        const r = achado.getBoundingClientRect();
        return window.scrollTo(0, r.top + window.scrollY - window.innerHeight * 0.3);
      }
      if (alvo) return alvo.scrollIntoView();
      window.scrollTo(0, 0);
    };
    ir();
    if (!primeira.current) return;
    primeira.current = false;
    /* na abertura as letras ainda estão chegando e o texto muda de altura: acerto uma vez, se a pessoa não rolou */
    if (window.scrollY === 0) return;
    const antes = window.scrollY;
    void document.fonts?.ready.then(() => window.scrollY === antes && ir());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [k]);

  const abriu = useRef(k);
  useEffect(() => {
    if (abriu.current === k) return;
    abriu.current = k;
    const { rota } = lugar;
    const alvo = (rota.tela === "secao" && rota.alvo ? document.getElementById(rota.alvo) : null) ?? document.querySelector<HTMLElement>("#conteudo :is(h1, h2, h3)");
    if (!alvo) return;
    /* quem usa leitor de tela ou teclado continua do título novo, e não do link que sumiu */
    if (!alvo.hasAttribute("tabindex")) alvo.tabIndex = -1;
    alvo.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [k]);
}

/** Antes de imprimir, a seção aberta ganha as resoluções e as notas das figuras. Depois volta ao que era. */
function useImpressao() {
  const [imprimindo, setImprimindo] = useState(false);
  useEffect(() => {
    const antes = () => flushSync(() => setImprimindo(true));
    const depois = () => setImprimindo(false);
    window.addEventListener("beforeprint", antes);
    window.addEventListener("afterprint", depois);
    return () => {
      window.removeEventListener("beforeprint", antes);
      window.removeEventListener("afterprint", depois);
    };
  }, []);
  return imprimindo;
}

/** Em cima destes, a seta do teclado já tem outro trabalho. */
const COM_SETA = "input, textarea, select, button, a, summary, dialog, .pp, .rolagem, [contenteditable]";

export default function App() {
  const lugar = useLugar();
  const { rota, de } = lugar;
  const [janela, setJanela] = useState<NomeJanela | null>(null);
  const fechar = useCallback(() => setJanela(null), []);
  const pdf = usePdf();
  const imprimindo = useImpressao();
  const larga = useTelaLarga();
  const secao = rota.tela === "secao" ? rota.secao : undefined;
  const parte = secao ? secao.parte.n : rota.tela === "parte" ? rota.n : undefined;
  const noCaderno = parte != null;
  const aqui = secao?.id ?? (parte ? partes[parte - 1].id : "");

  useRolagem(lugar);

  useEffect(() => {
    const t = tituloDe(lugar);
    document.title = t ? `${t} | Sequências lógicas` : NOME;
  }, [lugar]);

  useEffect(() => {
    if (secao && pegar().ultima !== secao.id) mudar(() => ({ ultima: secao.id }));
  }, [secao]);

  /* todo link interno passa por aqui, inclusive as referências dentro do texto, que continuam sendo links comuns */
  useEffect(() => {
    const clique = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
      const hash = a?.getAttribute("href");
      if (!a || !hash) return;
      e.preventDefault();
      if (hash === "#conteudo") {
        const c = document.getElementById("conteudo");
        c?.focus();
        return;
      }
      setJanela(null);
      navegar(hash, { de: a.closest(".doc") && secao ? secao.id : undefined });
    };
    document.addEventListener("click", clique);
    return () => document.removeEventListener("click", clique);
  }, [secao]);

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      const el = e.target instanceof Element ? e.target : null;
      const escrevendo = !!el?.closest("input:not([type=range]), textarea, select");
      if ((e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !escrevendo && !e.ctrlKey && !e.metaKey && !e.altKey)) {
        e.preventDefault();
        setJanela("busca");
        return;
      }
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || !noCaderno || el?.closest(COM_SETA)) return;
      const passo = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      const vizinha = passo && roteiro[roteiro.findIndex((x) => x.id === aqui) + passo];
      if (vizinha) navegar(vizinha.id);
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [aqui, noCaderno]);

  const aoAchar = (a: Achado) => {
    setJanela(null);
    navegar(a.alvo, { busca: a.marcar });
  };

  const naTopo = "inline-flex min-h-11 cursor-pointer items-center gap-2 px-2.5 font-titulo font-bold no-underline hover:text-azul";
  const itemBarra = (n: NomeIcone, t: string, o: { href?: string; j?: NomeJanela; ligado?: boolean }) => {
    const cls = `flex min-h-14 w-full cursor-pointer flex-col items-center justify-center gap-0.5 font-titulo text-[0.76rem] font-bold no-underline ${o.ligado ? "text-azul" : ""}`;
    const dentro = (
      <>
        <Ic n={n} t={21} />
        {t}
      </>
    );
    return (
      <li key={t} className="flex-1">
        {o.href ? (
          <a href={o.href} className={cls} aria-current={o.ligado ? "page" : undefined}>
            {dentro}
          </a>
        ) : (
          <button type="button" className={cls} aria-haspopup="dialog" onClick={() => setJanela(o.j ?? null)}>
            {dentro}
          </button>
        )}
      </li>
    );
  };
  const origem = de ? acharSecao(de) : undefined;
  const folha = acharSecao("formulas");

  return (
    <>
      <a href="#conteudo" className="so-tela pular">
        Ir para o texto
      </a>
      <header className="so-tela sticky top-0 z-20 bg-papel shadow-[0_1px_0_var(--color-grade)]">
        <div className="mx-auto flex h-[3.75rem] max-w-[82rem] items-center gap-1.5 px-5 lg:px-8">
          <a href="#topo" className="mr-auto flex min-h-11 items-center font-titulo text-[1.05rem] font-bold whitespace-nowrap no-underline hover:text-azul">
            Sequências lógicas
          </a>
          <button type="button" onClick={() => setJanela("busca")} aria-haspopup="dialog" className="mr-1.5 flex min-h-11 w-40 min-w-0 cursor-pointer items-center gap-2 border-2 border-tinta px-3 text-left text-cinza hover:text-tinta max-lg:hidden xl:w-64">
            <Ic n="busca" t={18} />
            <span className="flex-1">Buscar</span>
            <kbd className="font-titulo text-[0.8rem] font-medium max-xl:hidden">Ctrl K</kbd>
          </button>
          {noCaderno && (
            <button type="button" onClick={() => setJanela("indice")} aria-haspopup="dialog" className={`${naTopo} max-lg:hidden xl:hidden`}>
              Índice
            </button>
          )}
          <button type="button" onClick={() => setJanela("formulas")} aria-haspopup="dialog" className={`${naTopo} max-lg:hidden`}>
            Fórmulas
          </button>
          <a href="#simulado" aria-current={rota.tela === "simulado" ? "page" : undefined} className={`${naTopo} max-md:hidden aria-[current]:text-azul`}>
            Simulado
          </a>
          <a href="#desempenho" aria-current={rota.tela === "desempenho" ? "page" : undefined} className={`${naTopo} max-lg:hidden aria-[current]:text-azul`}>
            Desempenho
          </a>
          <button type="button" onClick={() => setJanela("ajustes")} aria-haspopup="dialog" aria-label="Ajustes de leitura" title="Ajustes de leitura" className={`${naTopo} max-lg:hidden`}>
            <Ic n="ajustes" />
          </button>
          <button type="button" onClick={pdf.baixar} disabled={pdf.estado === "preparando"} className={`${botao} px-4 whitespace-nowrap`}>
            {pdf.estado === "preparando" ? (
              "Preparando…"
            ) : (
              <>
                <Ic n="baixar" t={18} />
                <span>
                  <span className="max-sm:sr-only">Baixar </span>PDF
                </span>
              </>
            )}
          </button>
        </div>
        {noCaderno && <div className="lido" aria-hidden="true" />}
      </header>

      <main id="conteudo" tabIndex={-1} className="outline-none">
        {noCaderno ? (
          <div className="moldura mx-auto max-w-[82rem] px-5 lg:px-8 xl:grid xl:grid-cols-[15.5rem_1fr] xl:gap-12">
            {larga && (
              <nav aria-label="Índice do caderno" className="so-tela">
                <div className="corre sticky top-[3.75rem] max-h-[calc(100dvh-3.75rem)] overflow-y-auto overscroll-contain pt-7 pr-2 pb-10">
                  <Indice secao={secao?.id} parte={parte} />
                </div>
              </nav>
            )}
            {secao ? <Leitor s={secao} imprimindo={imprimindo} /> : parte ? <AberturaDaParte n={parte} /> : null}
          </div>
        ) : rota.tela === "inicio" ? (
          <Inicio pdf={pdf} abrir={setJanela} />
        ) : (
          <div className="mx-auto max-w-[46rem] px-5 pb-10">{rota.tela === "simulado" ? <Simulado /> : <Desempenho />}</div>
        )}
      </main>

      {origem && origem !== secao && (
        <button type="button" onClick={() => voltarPara(origem.id)} className="voltar so-tela">
          <Ic n="volta" t={18} />
          Voltar para a {origem.num}
        </button>
      )}

      <nav aria-label="Atalhos" className="barra so-tela lg:hidden">
        <ul className="flex">
          {itemBarra("indice", "Índice", { j: "indice" })}
          {itemBarra("busca", "Buscar", { j: "busca" })}
          {itemBarra("formulas", "Fórmulas", { j: "formulas" })}
          {itemBarra("desempenho", "Desempenho", { href: "#desempenho", ligado: rota.tela === "desempenho" })}
          {itemBarra("ajustes", "Ajustes", { j: "ajustes" })}
        </ul>
      </nav>

      <Janela aberta={janela === "indice"} aoFechar={fechar} titulo="Índice" lado="esquerda">
        <div className="px-5 pt-2 pb-8">
          <Indice secao={secao?.id} parte={parte} />
          <a href="#simulado" className="mt-3 inline-flex min-h-11 items-center gap-2 font-titulo font-bold no-underline hover:text-azul">
            <Ic n="simulado" />
            Simulado
          </a>
        </div>
      </Janela>
      <Janela aberta={janela === "formulas"} aoFechar={fechar} titulo="Folha de fórmulas">
        <ModoDoCaderno.Provider value="tela">
          <div className="doc consulta px-5 pt-4 pb-10">{folha && janela === "formulas" ? (elementoDaSecao(folha)?.props.children as React.ReactNode) : null}</div>
        </ModoDoCaderno.Provider>
      </Janela>
      <Ajustes aberta={janela === "ajustes"} aoFechar={fechar} />
      <Busca aberta={janela === "busca"} aoFechar={fechar} aoIr={aoAchar} />
    </>
  );
}
