import { Bloco, Icone, icone } from "../passos/Painel";
import { Quadro } from "../passos/visual";
import { Conta, Trechos, rico } from "../texto";
import { RESPOSTAS } from "./dados";
import type { PassoR } from "./tipos";

/*
 * O que abre no botão “Ver a resposta”.
 * De cima para baixo: a resposta, para comparar; o desenho da questão; o caminho em passos; e, no fim,
 * como conferir, de onde saem as respostas erradas mais comuns e o que muda se a banca trocar uma palavra.
 * A troca de palavra fica fechada: primeiro a pessoa tenta responder, depois abre.
 */

function Passo({ p }: { p: PassoR }) {
  return (
    <li>
      <h4>{rico(p.t)}</h4>
      {p.s && <p>{rico(p.s)}</p>}
      {p.tre && <Trechos l={p.tre} />}
      {p.c && <Conta l={p.c} solta={p.solta} />}
      {p.v?.map((v, i) => <Quadro key={i} v={v} />)}
      {p.d && <p>{rico(p.d)}</p>}
    </li>
  );
}

/** [o que a pessoa respondeu, de onde veio], um par por linha. */
const Erros = ({ l }: { l: [string, string][] }) => (
  <>
    {l.map(([a, b], i) => (
      <p key={i}>
        <strong>{rico(a)}</strong> {rico(b)}
      </p>
    ))}
  </>
);

/** [a palavra trocada, o que muda]. Mostra a troca e guarda o comentário. */
const Trocas = ({ l }: { l: [string, string][] }) => (
  <>
    <p className="rv-tente">Pense no que muda antes de abrir.</p>
    {l.map(([a, b], i) => (
      <details key={i} className="rv-troca">
        <summary>
          <SetaDoBotao />
          <span>{rico(a)}</span>
        </summary>
        <p>{rico(b)}</p>
      </details>
    ))}
  </>
);

export function Resolvida({ id, curta }: { id: string; /** Resposta de uma linha, para quando a seção ainda não tem a comentada. */ curta: string }) {
  const a = RESPOSTAS[id];
  if (!a) return <p className="rv">{rico(curta)}</p>;
  return (
    <div className="rv">
      <p className="rv-r">
        <span>Resposta</span>
        <mark>{rico(a.r)}</mark>
      </p>
      <figure>
        <div className="rolagem">{a.fig()}</div>
      </figure>
      <p className="rv-legenda">
        <span className="rv-arraste">Arraste o desenho para o lado e veja o resto.</span>
        Cada quadradinho numerado do desenho é o passo de mesmo número aqui embaixo.
      </p>
      <ol className="rv-passos">
        {a.p.map((p, i) => (
          <Passo key={i} p={p} />
        ))}
      </ol>
      {a.ok && (
        <Bloco tipo="ok" rotulo="Como eu confiro" i={icone.confere}>
          <p>{rico(a.ok)}</p>
        </Bloco>
      )}
      {a.erro && (
        <Bloco tipo="cuidado" rotulo="Se a sua deu diferente" i={icone.cuidado}>
          <Erros l={a.erro} />
        </Bloco>
      )}
      {a.muda && (
        <Bloco tipo="muda" rotulo="Se a banca mudar" i={icone.lapis}>
          <Trocas l={a.muda} />
        </Bloco>
      )}
    </div>
  );
}

/** A seta do botão: aponta para baixo fechado e para cima aberto. */
export const SetaDoBotao = () => (
  <Icone>
    <path d="M4.5 7.5L10 13l5.5-5.5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
  </Icone>
);
