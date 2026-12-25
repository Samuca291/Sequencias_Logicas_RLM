import { Children, Fragment, isValidElement, useState, type ReactNode } from "react";
import { partes, secao } from "./indice";
import { caiu } from "./caiu";
import { conferencias, variacoes } from "./conferencias";
import { fecho } from "./fecho";
import { numeroDa, type ChaveQ } from "./questoes";
import { vez } from "./vez";
import { Resolvida, SetaDoBotao } from "./respostas/Resolvida";
import { FormaTexto, type NomeForma } from "./svg";

/* ------------------------------------------------------------------ */
/* Matemática em linha                                                 */
/* a_{20}  q^{n-1}  @f{num}{den}  *  -  >=  <=  !=  ->                  */
/* @p{posição}  @r{razão}  @m{marca-texto}                              */
/* ------------------------------------------------------------------ */

function grupo(s: string, i: number): [string, number] {
  let d = 0;
  let j = i;
  for (; j < s.length; j++) {
    if (s[j] === "{") d++;
    if (s[j] === "}" && --d === 0) break;
  }
  return [s.slice(i + 1, j), j + 1];
}

const DUPLAS: Record<string, string> = { ">=": "≥", "<=": "≤", "!=": "≠", "->": "→" };
const LETRAS = /^[A-Za-zÀ-ÖØ-öø-ÿ]+/;
const RESTO = /^[^A-Za-zÀ-ÖØ-öø-ÿ@_^*\-<>!]+/;

export function mat(s: string): ReactNode[] {
  const out: ReactNode[] = [];
  let i = 0;
  const add = (n: ReactNode) => out.push(<Fragment key={out.length}>{n}</Fragment>);
  while (i < s.length) {
    const c = s[i];
    if (c === "@") {
      const tipo = s[i + 1];
      const [a, j] = grupo(s, i + 2);
      if (tipo === "f") {
        const [b, k] = grupo(s, j);
        add(
          <span className="fr">
            <span>{mat(a)}</span>
            <span>{mat(b)}</span>
          </span>,
        );
        i = k;
        continue;
      }
      if (tipo === "p") add(<span className="cp">{mat(a)}</span>);
      else if (tipo === "r") add(<span className="cr">{mat(a)}</span>);
      else add(<mark>{mat(a)}</mark>);
      i = j;
      continue;
    }
    if (c === "_" || c === "^") {
      let a = s[i + 1];
      let j = i + 2;
      if (a === "{") [a, j] = grupo(s, i + 1);
      add(c === "_" ? <sub>{mat(a)}</sub> : <sup>{mat(a)}</sup>);
      i = j;
      continue;
    }
    const dupla = DUPLAS[s.slice(i, i + 2)];
    if (dupla) {
      add(dupla);
      i += 2;
      continue;
    }
    if (c === "*") {
      add("\u00a0×\u00a0");
      i++;
      continue;
    }
    if (c === "-") {
      add("−");
      i++;
      continue;
    }
    const letras = LETRAS.exec(s.slice(i));
    if (letras) {
      /* letra sozinha é variável, menos o “e” que liga duas partes da conta: “31, e sobram 2” */
      const liga = letras[0] === "e" && s[i - 1] === " " && s[i + 1] === " ";
      add(letras[0].length === 1 && !liga ? <i>{letras[0]}</i> : letras[0]);
      i += letras[0].length;
      continue;
    }
    const resto = RESTO.exec(s.slice(i));
    if (resto) {
      add(resto[0]);
      i += resto[0].length;
      continue;
    }
    add(c);
    i++;
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Texto corrido                                                       */
/* **negrito**  ==marca-texto==  #matemática#  [[seção]]  [[q:chave]]   */
/* :forma:                                                              */
/* ------------------------------------------------------------------ */

const PEDACOS = /(\*\*[\s\S]+?\*\*|#[^#]+#|==[\s\S]+?==|\[\[[^\]]+\]\]|:[a-z]+:)/g;

/* “2 048” e “R$ 30” não quebram de linha no meio. */
const junta = (s: string) => s.replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0").replace(/R\$ /g, "R$\u00a0");

export function rico(s: string): ReactNode[] {
  return junta(s).split(PEDACOS).map((p, i) => {
    if (!p) return null;
    if (p.startsWith("**")) return <strong key={i}>{rico(p.slice(2, -2))}</strong>;
    if (p.startsWith("==") && p.endsWith("==") && p.length > 4) return <mark key={i}>{rico(p.slice(2, -2))}</mark>;
    if (p.startsWith("#") && p.endsWith("#") && p.length > 2) {
      const m = p.slice(1, -1);
      return (
        <span key={i} className={m.length > 34 ? "mat mat-longa" : m.length > 18 ? "mat mat-media" : "mat"}>
          {mat(m)}
        </span>
      );
    }
    if (p.startsWith("[[")) {
      const id = p.slice(2, -2);
      if (id.startsWith("q:")) {
        const n = numeroDa(id.slice(2));
        return (
          <a key={i} href={`#q${n}`}>
            {`questão\u00a0${n}`}
          </a>
        );
      }
      return (
        <a key={i} href={`#${id}`}>
          {secao(id).num}
        </a>
      );
    }
    if (/^:[a-z]+:$/.test(p)) return <FormaTexto key={i} nome={p.slice(1, -1) as NomeForma} />;
    return <Fragment key={i}>{p}</Fragment>;
  });
}

/* ------------------------------------------------------------------ */
/* Blocos                                                              */
/* ------------------------------------------------------------------ */

/** Parágrafo. Quando termina em dois-pontos, não se separa do que vem depois. */
export function P({ children, cola }: { children: string; cola?: boolean }) {
  const c = cola || children.trimEnd().endsWith(":");
  return <p className={c ? "cola" : undefined}>{rico(children)}</p>;
}

/** Conta em linhas próprias, alinhada no sinal de igual. " // " abre o comentário ao lado. */
export function Conta({ l, solta }: { l: string[]; solta?: boolean }) {
  return (
    <div className="conta">
      {l.map((linha, i) => {
        const [conta, nota] = linha.split(" // ");
        const m = /^((?:[^=<>!]|[<>!](?!=))*?)\s*((?:[<>!]=|[=<>])[\s\S]*)$/.exec(conta);
        const fim = !solta && i === l.length - 1 ? " fim" : "";
        return (
          <Fragment key={i}>
            {m && !conta.startsWith("@f") && !conta.includes("->") ? (
              <>
                <span className={`e${fim}`}>{mat(m[1])}</span>
                <span className={`d${fim}`}>{mat(m[2])}</span>
              </>
            ) : (
              <span className={`t${fim}`}>{mat(conta)}</span>
            )}
            <span className="n">{nota ? rico(nota) : null}</span>
          </Fragment>
        );
      })}
    </div>
  );
}

/** Trechos retirados do enunciado ou da fórmula, com o comentário ao lado. */
export function Trechos({ l }: { l: [string, string][] }) {
  return (
    <dl className="trechos">
      {l.map(([a, b], i) => (
        <div key={i}>
          <dt>
            <mark>({rico(a)})</mark>
          </dt>
          <dd>{rico(b)}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A regra, em destaque de marca-texto. */
export function Regra({ f, l }: { f: string; l?: string }) {
  return (
    <div className="regra">
      <span className="formula">{mat(f)}</span>
      {l && <span className="leitura">{rico(l)}</span>}
    </div>
  );
}

export function Ex({ children, r = "EXEMPLO" }: { children: ReactNode; r?: string }) {
  return (
    <div className="ex">
      <span className="rot">{r}</span>
      {children}
    </div>
  );
}

export function Fig({ children, l }: { children: ReactNode; l?: string }) {
  return (
    <figure>
      <div className="rolagem">{children}</div>
      {l && <figcaption>{rico(l)}</figcaption>}
    </figure>
  );
}

export function Passos({ l }: { l: string[] }) {
  return (
    <ol className="passos">
      {l.map((t, i) => (
        <li key={i}>{rico(t)}</li>
      ))}
    </ol>
  );
}

export function Tab({ cab, lin, cls }: { cab: string[]; lin: string[][]; cls?: string }) {
  return (
    <div className={lin.length > 11 ? "rolagem" : "rolagem inteira"}>
      <table className={cls}>
        <thead>
          <tr>
            {cab.map((c, i) => (
              <th key={i} scope="col">
                {rico(c)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {lin.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j}>{rico(c)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const LETRA = "ABCDE";

type Escolha = { marcou: number | null; certa?: number; aoMarcar?: (i: number) => void };

/** Na tela cada alternativa é um botão. No papel ela volta a ser texto. */
export function Alternativas({ l, coluna, marcou = null, certa, aoMarcar }: { l: string[]; coluna?: boolean } & Partial<Escolha>) {
  return (
    <ol className={coluna ? "alts coluna" : "alts"}>
      {l.map((t, i) => {
        const conteudo = (
          <>
            <b>({LETRA[i]})</b> {rico(t)}
          </>
        );
        const estado = marcou === i ? (i === certa ? " certa" : " errada") : "";
        return (
          <li key={i}>
            {aoMarcar ? (
              <button type="button" className={`alt${estado}`} aria-pressed={marcou === i} onClick={() => aoMarcar(i)}>
                {conteudo}
              </button>
            ) : (
              conteudo
            )}
          </li>
        );
      })}
    </ol>
  );
}

/**
 * Questão com enunciado, alternativas e resolução.
 * Na tela a resolução fica fechada até a pessoa marcar ou pedir. No papel ela sai inteira.
 */
export function Questao({
  q,
  n = q ? numeroDa(q) : 0,
  rotulo = "Questão",
  fonte,
  enun,
  fig,
  alt,
  coluna,
  children,
  id,
  g,
  pista,
  pistaSoTela,
  conta,
}: {
  /** Chave da questão em questoes.ts. O número sai dela. */
  q?: ChaveQ;
  /** Só para o treino, que tem numeração própria. */
  n?: number;
  rotulo?: string;
  fonte?: string;
  enun: string[];
  fig?: ReactNode;
  alt: string[];
  coluna?: boolean;
  children?: ReactNode;
  id?: string;
  /** Índice da alternativa certa. */
  g?: number;
  /** O que olhar primeiro, sem entregar a resposta. */
  pista?: string;
  /** No treino a pista não sai no papel, para não entregar o caminho embaixo do enunciado. */
  pistaSoTela?: boolean;
  /** Resolução curta, só na tela. No papel ela está no gabarito. */
  conta?: string;
}) {
  const [marcou, setMarcou] = useState<number | null>(null);
  const [comPista, setComPista] = useState(false);
  const [aberta, setAberta] = useState(false);
  const responde = g != null;
  const acertou = marcou === g;
  const visivel = comPista || aberta;
  /* a conferência entra antes do “Se a banca mudar”, que é sempre o último bloco da resolução */
  const blocos = Children.toArray(children);
  const corte = blocos.findIndex((c) => isValidElement(c) && c.type === Mudou);
  const antes = corte < 0 ? blocos : blocos.slice(0, corte);
  const depois = corte < 0 ? [] : blocos.slice(corte);
  const extra = q && variacoes[q];
  const marcar = (i: number) => {
    setMarcou(i);
    if (i === g) setAberta(true);
    else if (pista) setComPista(true);
  };
  return (
    <article className={children ? "questao" : "questao so-enunciado"} id={id ?? (rotulo === "Questão" ? `q${n}` : undefined)}>
      <span className="rot">
        {rotulo} {n}
        {fonte && <small>{fonte}</small>}
      </span>
      <div className="enunciado">
        {enun.map((t, i) => (
          <p key={i}>{rico(t)}</p>
        ))}
        {fig && <div className="rolagem">{fig}</div>}
        {alt.length > 0 ? (
          <Alternativas l={alt} coluna={coluna} {...(responde ? { marcou, certa: g, aoMarcar: marcar } : {})} />
        ) : (
          responde && (
            <div className="so-tela">
              <Alternativas l={["", "", "", "", ""]} marcou={marcou} certa={g} aoMarcar={marcar} />
            </div>
          )
        )}
      </div>
      {responde && (
        <div className="retorno so-tela">
          <p role="status" className="veredito">
            {marcou == null ? "" : acertou ? `(${LETRA[marcou]}) está certa. Confira se o seu caminho foi o mesmo.` : `Não é a (${LETRA[marcou]}). ${aberta ? "Compare com a resolução logo abaixo." : "Dá para tentar outra antes de ver a conta."}`}
          </p>
          {!aberta && (
            <div className="acoes">
              {pista && !comPista && (
                <button type="button" onClick={() => setComPista(true)}>
                  Ver uma pista
                </button>
              )}
              <button type="button" onClick={() => setAberta(true)}>
                Ver a resolução
              </button>
            </div>
          )}
        </div>
      )}
      {pista && (!pistaSoTela || visivel) && (
        <p className={`pista${pistaSoTela ? " so-tela" : visivel ? "" : " so-papel"}`}>
          <strong>Por onde eu entro.</strong> {rico(pista)}
        </p>
      )}
      {conta && aberta && (
        <p className="so-tela conta-curta">
          <strong>({LETRA[g ?? 0]})</strong> {rico(conta)}
        </p>
      )}
      {children && (
        <div className={responde && !aberta ? "resolucao so-papel" : "resolucao"}>
          {antes}
          {q && <Confere t={conferencias[q]} />}
          {depois}
          {extra && <Mudou l={extra} />}
        </div>
      )}
    </article>
  );
}

export function Resposta({ children }: { children: string }) {
  return (
    <p className="resposta">
      <mark>{rico(children)}</mark>
    </p>
  );
}

/** Um segundo caminho para a resposta, que pega o erro mais comum da questão. */
function Confere({ t }: { t: string }) {
  return (
    <div className="mudou confere">
      <span className="rot">Como eu confiro</span>
      <p>{rico(t)}</p>
    </div>
  );
}

export function Sec({ id, nova, children }: { id: string; nova?: boolean; children: ReactNode }) {
  const s = secao(id);
  return (
    <section id={id} className={nova ? "sec pagina-nova" : "sec"}>
      <h3>
        <span className="num">{s.num}</span>
        {s.t}
      </h3>
      {caiu[id] && <Caiu l={caiu[id]} />}
      {children}
      {fecho[id] && <Fecho id={id} />}
      {vez[id] && <Vez id={id} />}
    </section>
  );
}

/** Em que provas a ideia da seção apareceu, com o caminho para a resolução. */
function Caiu({ l }: { l: [string, ChaveQ[]][] }) {
  const anos = l.map(([ano, chaves]) => ({ ano, qs: chaves.map(numeroDa).sort((a, b) => a - b) }));
  return (
    <p className="caiu">
      <b>Na prova:</b>{" "}
      {anos.map(({ ano, qs }, i) => (
        <Fragment key={ano}>
          {i > 0 && ", "}
          {ano} ({qs.length > 1 ? "questões " : "questão "}
          {qs.map((q, k) => (
            <Fragment key={q}>
              {k > 0 && (k === qs.length - 1 ? " e " : ", ")}
              <a href={`#q${q}`}>{q}</a>
            </Fragment>
          ))}
          )
        </Fragment>
      ))}
    </p>
  );
}

const PERGUNTAS = ["Para que serve", "O que me traz até aqui", "Por que funciona", "Se mudar, e como eu confiro"];

/** As quatro perguntas que o leitor precisa responder sozinho antes de seguir. */
function Fecho({ id }: { id: string }) {
  return (
    <aside className="fecho" aria-label="O que fica desta seção">
      <span className="rot">Antes de seguir</span>
      <dl>
        {fecho[id].map((t, i) => (
          <div key={i}>
            <dt>{PERGUNTAS[i]}</dt>
            <dd>{rico(t)}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

/**
 * Pergunta curta no fim da seção.
 * Na tela o botão abre a resposta comentada, com desenho e passos (respostas/). Ela só é montada na primeira vez que abre,
 * para a página não carregar 66 desenhos de uma vez. No papel vai a resposta curta de vez.ts, no fim da parte.
 */
function Vez({ id }: { id: string }) {
  const [q, r] = vez[id];
  const [montada, setMontada] = useState(false);
  return (
    <div className="vez">
      <span className="rot">Sua vez</span>
      <p>{rico(q)}</p>
      <details onToggle={(e) => e.currentTarget.open && setMontada(true)}>
        <summary>
          <SetaDoBotao />
          <span className="ver">Ver a resposta</span>
          <span className="esconder">Esconder a resposta</span>
        </summary>
        {montada && <Resolvida id={id} curta={r} />}
      </details>
    </div>
  );
}

export function RespostasDaParte({ n, children }: { n: number; /** Respostas de outros exercícios da mesma parte. */ children?: ReactNode }) {
  const l = partes[n - 1].s.filter((s) => vez[s.id]);
  if (!l.length) return null;
  return (
    <section className="respostas so-papel">
      <h4>Respostas do “Sua vez”</h4>
      <ol>
        {l.map((s) => (
          <li key={s.id}>
            <b>{secao(s.id).num}</b>
            {rico(vez[s.id][1])}
          </li>
        ))}
      </ol>
      {children}
    </section>
  );
}

/** Enunciado com o que eu marco no papel. {trecho|anotação} põe a anotação embaixo do trecho. */
export function Marcado({ children }: { children: string }) {
  return (
    <p className="marcado">
      {children.split(/(\{[^}]+\})/).map((p, i) => {
        if (!p.startsWith("{")) return <Fragment key={i}>{rico(p)}</Fragment>;
        const [a, b] = p.slice(1, -1).split("|");
        return (
          <span key={i} className="alvo">
            <mark>{rico(a)}</mark>
            <small>{rico(b)}</small>
          </span>
        );
      })}
    </p>
  );
}

/** A conta que escapa e a conta certa, lado a lado. */
export function Dupla({ ruim, bom, porque }: { ruim: [string, string]; bom: [string, string]; porque?: string }) {
  return (
    <div className="dupla">
      <div>
        <span className="titulo">Se eu montar assim</span>
        <span className="conta-dupla riscada">{mat(ruim[0])}</span>
        <p>{rico(ruim[1])}</p>
      </div>
      <div>
        <span className="titulo">O certo</span>
        <span className="conta-dupla">{mat(bom[0])}</span>
        <p>{rico(bom[1])}</p>
      </div>
      {porque && <p className="porque">{rico(porque)}</p>}
    </div>
  );
}

/** Mesma questão com a pergunta trocada. */
export function Mudou({ l }: { l: [string, string][] }) {
  return (
    <div className="mudou">
      <span className="rot">Se a banca mudar</span>
      {l.map(([a, b], i) => (
        <p key={i}>
          <strong>{rico(a)}</strong> {rico(b)}
        </p>
      ))}
    </div>
  );
}

export function Parte({ n, emblema, semRespostas, children }: { n: number; emblema: ReactNode; /** Quando a parte já colocou as respostas em outro ponto. */ semRespostas?: boolean; children: ReactNode }) {
  const p = partes[n - 1];
  return (
    <section className={`parte parte-${n}`} id={p.id}>
      <header className="abertura">
        <div>
          <p className="qual">Parte {n}</p>
          <h2>{p.t}</h2>
          <p className="resumo">{p.r}</p>
        </div>
        {emblema}
      </header>
      {children}
      {!semRespostas && <RespostasDaParte n={n} />}
    </section>
  );
}
