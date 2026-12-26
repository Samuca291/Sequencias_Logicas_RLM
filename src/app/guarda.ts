import { useSyncExternalStore } from "react";

/*
 * O que a pessoa fez no caderno, guardado no próprio navegador.
 * Cada questão assina só o próprio pedaço: marcar uma alternativa redesenha aquela questão, e não a página.
 */

const CHAVE = "sequencias-logicas:v1";

export type RespostaQ = {
  /** Última alternativa marcada. */
  m: number | null;
  /** Erradas que já foram tentadas. */
  e: number[];
  /** Pista aberta. */
  p?: boolean;
  /** Resolução aberta. */
  a?: boolean;
  /** Acertou na primeira marcação. Falso quando errou ou abriu a resolução antes. */
  ok?: boolean;
  /** Quando. */
  d: number;
};

export type SimuladoFeito = { d: number; n: number; certas: number; seg: number };

export type SimuladoAberto = {
  ids: string[];
  marcas: (number | null)[];
  duvida: boolean[];
  i: number;
  /** Segundos já gastos. O relógio só anda com a página aberta. */
  gasto: number;
  /** Tempo máximo em segundos. Zero é sem limite. */
  limite: number;
  fim?: boolean;
};

export type Tema = "auto" | "claro" | "escuro";

export type Estado = {
  q: Record<string, RespostaQ>;
  lidas: Record<string, number>;
  guardadas: Record<string, number>;
  notas: Record<string, string>;
  ultima: string;
  tema: Tema;
  letra: number;
  simulados: SimuladoFeito[];
  aberto: SimuladoAberto | null;
};

const VAZIO: Estado = { q: {}, lidas: {}, guardadas: {}, notas: {}, ultima: "", tema: "auto", letra: 1, simulados: [], aberto: null };

const obj = (x: unknown): Record<string, unknown> => (x && typeof x === "object" && !Array.isArray(x) ? (x as Record<string, unknown>) : {});
const alternativa = (x: unknown): x is number => Number.isInteger(x) && (x as number) >= 0 && (x as number) < 5;
const soDoTipo = <T,>(x: unknown, serve: (v: unknown) => v is T) => Object.fromEntries(Object.entries(obj(x)).filter((par): par is [string, T] => serve(par[1])));
const ehNumero = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const ehTexto = (v: unknown): v is string => typeof v === "string";

/** Aceita só o que tem a forma certa: cópia antiga, editada ou quebrada não derruba a página. */
export function arrumar(x: unknown): Estado {
  const o = obj(x);
  const q: Estado["q"] = {};
  for (const [k, v] of Object.entries(obj(o.q))) {
    const r = obj(v);
    q[k] = {
      m: alternativa(r.m) ? r.m : null,
      e: Array.isArray(r.e) ? r.e.filter(alternativa) : [],
      p: r.p === true,
      a: r.a === true,
      ok: typeof r.ok === "boolean" ? r.ok : undefined,
      d: ehNumero(r.d) ? r.d : 0,
    };
  }
  const s = obj(o.aberto);
  const ids = Array.isArray(s.ids) ? s.ids.filter(ehTexto) : [];
  const n = ids.length;
  const marcas = Array.isArray(s.marcas) ? s.marcas : [];
  const duvida = Array.isArray(s.duvida) ? s.duvida : [];
  return {
    q,
    lidas: soDoTipo(o.lidas, ehNumero),
    guardadas: soDoTipo(o.guardadas, ehNumero),
    notas: soDoTipo(o.notas, ehTexto),
    ultima: ehTexto(o.ultima) ? o.ultima : "",
    tema: o.tema === "claro" || o.tema === "escuro" ? o.tema : "auto",
    letra: ehNumero(o.letra) ? Math.min(ESCALAS.length - 1, Math.max(0, Math.round(o.letra))) : 1,
    simulados: (Array.isArray(o.simulados) ? o.simulados : [])
      .map(obj)
      .filter((k) => ehNumero(k.d) && ehNumero(k.n) && ehNumero(k.certas) && ehNumero(k.seg))
      .map((k) => ({ d: k.d as number, n: k.n as number, certas: k.certas as number, seg: k.seg as number }))
      .slice(-50),
    aberto: n
      ? {
          ids,
          marcas: ids.map((_, i) => (alternativa(marcas[i]) ? marcas[i] : null)),
          duvida: ids.map((_, i) => duvida[i] === true),
          i: ehNumero(s.i) ? Math.min(n - 1, Math.max(0, Math.round(s.i))) : 0,
          gasto: ehNumero(s.gasto) ? Math.max(0, s.gasto) : 0,
          limite: ehNumero(s.limite) ? Math.max(0, s.limite) : 0,
          fim: s.fim === true,
        }
      : null,
  };
}

/** Tamanhos da letra, em relação ao normal. */
export const ESCALAS = [0.9, 1, 1.12, 1.25, 1.4];

function ler(): Estado {
  try {
    return arrumar(JSON.parse(localStorage.getItem(CHAVE) ?? "{}"));
  } catch {
    return VAZIO;
  }
}

let estado = ler();
/** Falso quando o navegador bloqueia ou encheu o armazenamento. A página funciona, mas não lembra depois. */
let guardando = true;
let espera = 0;
const ouvintes = new Set<() => void>();
const avisar = () => ouvintes.forEach((f) => f());
const assinar = (f: () => void) => {
  ouvintes.add(f);
  return () => void ouvintes.delete(f);
};

function gravar() {
  clearTimeout(espera);
  espera = 0;
  let deu = true;
  try {
    localStorage.setItem(CHAVE, JSON.stringify(estado));
  } catch {
    deu = false;
  }
  if (deu !== guardando) {
    guardando = deu;
    avisar();
  }
}

if (typeof window !== "undefined") {
  /* fechar a aba ou trocar de aplicativo não pode perder a última resposta */
  window.addEventListener("pagehide", () => espera && gravar());
  document.addEventListener("visibilitychange", () => document.visibilityState === "hidden" && espera && gravar());
  /* duas abas abertas: a que recebe o aviso adota o que a outra gravou */
  window.addEventListener("storage", (e) => {
    if (e.key !== CHAVE) return;
    clearTimeout(espera);
    espera = 0;
    estado = ler();
    avisar();
  });
}

export const pegar = () => estado;

export function mudar(f: (e: Estado) => Partial<Estado>) {
  estado = { ...estado, ...f(estado) };
  avisar();
  clearTimeout(espera);
  espera = window.setTimeout(gravar, 250);
}

/** `ver` precisa devolver um pedaço do estado, e não um objeto novo a cada chamada. */
export function useGuarda<T>(ver: (e: Estado) => T): T {
  return useSyncExternalStore(
    assinar,
    () => ver(estado),
    () => ver(estado),
  );
}
export const useGuardando = () => useSyncExternalStore(assinar, () => guardando, () => true);

/* ------------------------------------------------------------------ */
/* Questões                                                            */
/* ------------------------------------------------------------------ */

const NOVA: RespostaQ = { m: null, e: [], d: 0 };
const naQuestao = (id: string, f: (q: RespostaQ) => RespostaQ) => mudar((e) => ({ q: { ...e.q, [id]: { ...f(e.q[id] ?? NOVA), d: Date.now() } } }));

export function marcar(id: string, i: number, certa: number, temPista: boolean) {
  naQuestao(id, (q) => {
    const acertou = i === certa;
    /* só a primeira marcação conta, e só se a resolução ainda não tinha sido aberta */
    const primeira = q.m == null && !q.a;
    return {
      ...q,
      m: i,
      e: acertou || q.e.includes(i) ? q.e : [...q.e, i],
      ok: primeira ? acertou : q.ok,
      a: q.a || acertou,
      p: q.p || (!acertou && temPista),
    };
  });
}
export const abrirPista = (id: string) => naQuestao(id, (q) => ({ ...q, p: true }));
export const abrirResolucao = (id: string, abre: boolean) => naQuestao(id, (q) => ({ ...q, a: abre, ok: abre && q.m == null ? false : q.ok }));
/** Limpa a marcação para tentar de novo. O resultado antigo vale até a nova resposta, então a questão não some da lista de revisão. */
export const refazer = (id: string) => naQuestao(id, (q) => ({ m: null, e: [], d: 0, ok: q.ok }));

/* ------------------------------------------------------------------ */
/* Seções                                                              */
/* ------------------------------------------------------------------ */

const alternar = (r: Record<string, number>, id: string, liga = !(id in r)) => {
  const { [id]: _antes, ...resto } = r;
  return liga ? { ...resto, [id]: Date.now() } : resto;
};
export const lerSecao = (id: string, liga?: boolean) => mudar((e) => ({ lidas: alternar(e.lidas, id, liga) }));
export const guardar = (id: string) => mudar((e) => ({ guardadas: alternar(e.guardadas, id) }));
export function anotar(id: string, t: string) {
  mudar((e) => {
    const { [id]: _antes, ...resto } = e.notas;
    return { notas: t.trim() ? { ...resto, [id]: t } : resto };
  });
}

/** Apaga o que foi feito e mantém o tema e o tamanho da letra. */
export const apagarTudo = () => mudar((e) => ({ ...VAZIO, tema: e.tema, letra: e.letra }));
export const restaurar = (x: unknown) => mudar(() => arrumar(x));

/* ------------------------------------------------------------------ */
/* Aparência                                                           */
/* ------------------------------------------------------------------ */

const escuroNoSistema = typeof window === "undefined" || !window.matchMedia ? null : window.matchMedia("(prefers-color-scheme: dark)");

/** Liga o tema e o tamanho da letra na página, e acompanha as trocas. Não passa pelo React: nada do texto precisa ser refeito. */
export function ligarAparencia() {
  let antes = "";
  const aplicar = () => {
    const escuro = estado.tema === "escuro" || (estado.tema === "auto" && !!escuroNoSistema?.matches);
    const agora = `${escuro}${estado.letra}`;
    if (agora === antes) return;
    antes = agora;
    const raiz = document.documentElement;
    raiz.dataset.tema = escuro ? "escuro" : "claro";
    raiz.style.setProperty("--escala", String(ESCALAS[estado.letra]));
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", escuro ? "#161924" : "#ffe34d");
  };
  aplicar();
  assinar(aplicar);
  escuroNoSistema?.addEventListener("change", aplicar);
}
