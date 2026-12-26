import { emblemas } from "../emblemas";
import { misto, type ItemMisto } from "../misto";
import { P, Parte, Questao, Sec, rico } from "../texto";
import { outras, pa, pg, type Item } from "../treino";

type Qualquer = Item | ItemMisto;
const ehMisto = (q: Qualquer): q is ItemMisto => "rever" in q;

export const Lista = ({ l, ini }: { l: Qualquer[]; ini: number }) => (
  <>
    {l.map((q, i) => (
      <Questao
        key={i}
        n={ini + i}
        rotulo="Treino"
        enun={q.e}
        alt={q.a}
        fig={"fig" in q ? q.fig : undefined}
        g={q.g}
        pista={q.s}
        pistaSoTela
        conta={ehMisto(q) ? `${q.r} **Confiro.** ${q.c} Para rever: [[${q.rever}]].` : q.r}
      />
    ))}
  </>
);

/** Primeiro o que decide o caminho, depois a conta. Nas misturadas vêm também a conferência e a seção para rever. */
export const Gabarito = ({ l, ini }: { l: Qualquer[]; ini: number }) => (
  <>
    {l.map((q, i) => (
      <li key={i}>
        <b>
          <i>{ini + i}</i>
          {"ABCDE"[q.g]}
        </b>
        <span className="linha menor">{rico(`**O que decide.** ${q.s}`)}</span>
        <span className="linha">{rico(q.r)}</span>
        {ehMisto(q) && <span className="linha menor">{rico(`**Confiro.** ${q.c} **Para rever:** [[${q.rever}]].`)}</span>}
      </li>
    ))}
  </>
);

export function P8() {
  const iPg = pa.length + 1;
  const iOutras = iPg + pg.length;
  const iMisto = iOutras + outras.length;
  return (
    <Parte n={8} emblema={emblemas[7]}>
      <Sec id="tr-pa">
        <P>Escolha a alternativa antes de abrir a conta. Antes de calcular, escreva do lado da questão se ela quer termo, posição ou soma. As alternativas erradas não são aleatórias: quase todas saem de um pulo a mais, de um pulo a menos ou de responder outra pergunta.</P>
        <Lista l={pa} ini={1} />
      </Sec>
      <Sec id="tr-pg">
        <Lista l={pg} ini={iPg} />
      </Sec>
      <Sec id="tr-outras">
        <Lista l={outras} ini={iOutras} />
      </Sec>
      <Sec id="tr-misto">
        <P>{`Nas três seções anteriores o título já dizia o assunto. Aqui não, e essa é a parte que mais se parece com a prova. Antes de calcular, escreva duas coisas ao lado da questão: o que ela quer e que pedaço do enunciado fez você escolher o caminho.`}</P>
        <P>{`No gabarito, compare primeiro o caminho e só depois o número. Acertou o caminho e errou a conta: refaça a conta. Errou o caminho: volte à seção indicada, mesmo que a alternativa tenha saído certa.`}</P>
        <Lista l={misto} ini={iMisto} />
      </Sec>
      <Sec id="tr-gabarito" nova>
        <P>Cada resposta começa pelo pedaço do enunciado que decide o caminho. Se a sua não bateu, procure depois o número que você marcou dentro da explicação. Muitas vezes ele está lá, com o motivo.</P>
        <ol className="gab">
          <Gabarito l={pa} ini={1} />
          <Gabarito l={pg} ini={iPg} />
          <Gabarito l={outras} ini={iOutras} />
          <Gabarito l={misto} ini={iMisto} />
        </ol>
      </Sec>
    </Parte>
  );
}
