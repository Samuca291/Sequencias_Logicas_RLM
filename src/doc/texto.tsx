import { Fragment, type ReactNode } from "react";
import { partes, secao } from "./indice";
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
      add("\u202f·\u202f");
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
      add(letras[0].length === 1 ? <i>{letras[0]}</i> : letras[0]);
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
/* **negrito**  ==marca-texto==  #matemática#  [[seção]]  :forma:       */
/* ------------------------------------------------------------------ */

const PEDACOS = /(\*\*[\s\S]+?\*\*|#[^#]+#|==[\s\S]+?==|\[\[[^\]]+\]\]|:[a-z]+:)/g;

export function rico(s: string): ReactNode[] {
  return s.split(PEDACOS).map((p, i) => {
    if (!p) return null;
    if (p.startsWith("**")) return <strong key={i}>{rico(p.slice(2, -2))}</strong>;
    if (p.startsWith("==") && p.endsWith("==") && p.length > 4) return <mark key={i}>{rico(p.slice(2, -2))}</mark>;
    if (p.startsWith("#") && p.endsWith("#") && p.length > 2) {
      const m = p.slice(1, -1);
      return (
        <span key={i} className={m.length > 34 ? "mat mat-longa" : "mat"}>
          {mat(m)}
        </span>
      );
    }
    if (p.startsWith("[[")) {
      const id = p.slice(2, -2);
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
    <div className="rolagem">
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

export function Alternativas({ l, coluna }: { l: string[]; coluna?: boolean }) {
  return (
    <ol className={coluna ? "alts coluna" : "alts"}>
      {l.map((t, i) => (
        <li key={i}>
          <b>({LETRA[i]})</b> {rico(t)}
        </li>
      ))}
    </ol>
  );
}

/** Questão com enunciado, alternativas e, opcionalmente, a resolução. */
export function Questao({
  n,
  rotulo = "Questão",
  fonte,
  enun,
  fig,
  alt,
  coluna,
  children,
  id,
}: {
  n: number;
  rotulo?: string;
  fonte?: string;
  enun: string[];
  fig?: ReactNode;
  alt: string[];
  coluna?: boolean;
  children?: ReactNode;
  id?: string;
}) {
  return (
    <article className={children ? "questao" : "questao so-enunciado"} id={id}>
      <span className="rot">
        {rotulo} {n}
        {fonte && <small>{fonte}</small>}
      </span>
      <div className="enunciado">
        {enun.map((t, i) => (
          <p key={i}>{rico(t)}</p>
        ))}
        {fig && <div className="rolagem">{fig}</div>}
        <Alternativas l={alt} coluna={coluna} />
      </div>
      {children}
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

export function Sec({ id, nova, children }: { id: string; nova?: boolean; children: ReactNode }) {
  const s = secao(id);
  return (
    <section id={id} className={nova ? "sec pagina-nova" : "sec"}>
      <h3>
        <span className="num">{s.num}</span>
        {s.t}
      </h3>
      {children}
    </section>
  );
}

export function Parte({ n, emblema, children }: { n: number; emblema: ReactNode; children: ReactNode }) {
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
    </section>
  );
}
