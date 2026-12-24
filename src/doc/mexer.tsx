import { useEffect, useId, useState } from "react";
import { Tabuleiro } from "./figurasFigurais";
import { Caixa, Chave, Fila, Folha, Tx, cor } from "./svg";
import { mat, rico } from "./texto";

/* Desenhos que a pessoa mexe. Só existem na tela: no PDF ficam as figuras fixas da mesma seção. */

const br = (n: number) => n.toLocaleString("pt-BR", { maximumFractionDigits: 4 }).replace("-", "−");

/** No celular o desenho encolhe para 340 unidades, para caber sem arrastar. */
function useLargura() {
  const [estreita, setEstreita] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(max-width: 40rem)");
    const ler = () => setEstreita(m.matches);
    ler();
    m.addEventListener("change", ler);
    return () => m.removeEventListener("change", ler);
  }, []);
  return estreita ? 340 : 560;
}
/** Com razão 1/2 o termo vira fração. Vai o valor exato, e não uma casa decimal arredondada depois do igual. */
function fracao(a: number, pulos: number) {
  let cima = a;
  let baixo = 2 ** pulos;
  while (cima % 2 === 0 && baixo > 1) {
    cima /= 2;
    baixo /= 2;
  }
  return baixo === 1 ? String(cima) : `${cima}/${baixo}`;
}
const casas = (k: number) => (k === 1 ? "1 casa" : `${k} casas`);
const sobra = (k: number) => (k === 0 ? "não sobra nenhuma" : k === 1 ? "sobra 1" : `sobram ${k}`);
const sinal = (n: number) => (n < 0 ? `(${br(n)})` : br(n));

function Controle({ t, v, min, max, passo = 1, aoMudar, mostra }: { t: string; v: number; min: number; max: number; passo?: number; aoMudar: (n: number) => void; mostra?: string }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>
        {t} <output htmlFor={id}>{mostra ?? br(v)}</output>
      </label>
      <input id={id} type="range" min={min} max={max} step={passo} value={v} onChange={(e) => aoMudar(+e.target.value)} />
    </div>
  );
}

/** Caixas e pulos de uma PA ou de uma PG, com a conta escrita para a posição escolhida. */
export function MexaProgressao({ tipo }: { tipo: "pa" | "pg" }) {
  const pg = tipo === "pg";
  const [a, setA] = useState(3);
  const [r, setR] = useState(pg ? 2 : 4);
  const [n, setN] = useState(5);
  const W = useLargura();
  const termo = (k: number) => (pg ? a * r ** (k - 1) : a + (k - 1) * r);
  const valor = (k: number) => (r === 0.5 ? fracao(a, k - 1) : br(termo(k)));
  const curta = n <= (W < 560 ? 4 : 6);
  const pos: (number | null)[] = curta ? Array.from({ length: n }, (_, i) => i + 1) : W < 560 ? [1, 2, null, n] : [1, 2, 3, null, n - 1, n];
  const t = pos.map((p) => (p == null ? "…" : valor(p)));
  const maior = Math.max(...t.map((x) => x.length));
  const pulo = pg ? `*${r === 0.5 ? "1/2" : sinal(r)}` : r >= 0 ? `+${r}` : br(r);
  const s = pos.slice(1).map((p, i) => (p == null || pos[i] == null ? null : pulo));
  const w = maior > 6 ? 68 : maior > 4 ? 58 : 46;
  const g = pos.length > 1 ? Math.min(44, (W - 10 - pos.length * w) / (pos.length - 1)) : 0;
  const tot = pos.length * w + (pos.length - 1) * g;
  const x = (W - tot) / 2;
  const pulos = n - 1;
  const conta = pg ? `a_{@p{${n}}} = ${a}*@r{${r === 0.5 ? "(1/2)" : sinal(r)}}^{@p{${pulos}}} = ${valor(n)}` : `a_{@p{${n}}} = ${a} + @p{${pulos}}*@r{${sinal(r)}} = ${br(termo(n))}`;
  return (
    <div className="mexa so-tela">
      <span className="rot">Mexa nos números</span>
      <div className="mexa-controles">
        <Controle t="Primeiro termo" v={a} min={1} max={12} aoMudar={setA} />
        {pg ? (
          <fieldset>
            <legend>Razão</legend>
            <div className="opcoes">
              {[2, 3, 0.5, -2].map((q) => (
                <button key={q} type="button" aria-pressed={q === r} onClick={() => setR(q)}>
                  {q === 0.5 ? "1/2" : br(q)}
                </button>
              ))}
            </div>
          </fieldset>
        ) : (
          <Controle t="Razão" v={r} min={-6} max={9} aoMudar={setR} mostra={br(r)} />
        )}
        <Controle t="Posição pedida" v={n} min={1} max={pg ? 9 : 20} aoMudar={setN} mostra={`${n}ª`} />
      </div>
      <div className="rolagem">
        <Folha w={W} cheia h={158} r={`As caixas da ${pg ? "PG" : "PA"} de primeiro termo ${a} e razão ${br(r)}, até a ${n}ª posição`}>
          <Fila t={t} s={s} pos={pos} x={x} y={46} w={w} g={g} fs={maior > 6 ? 13 : maior > 4 ? 15 : 17} alvo={[pos.length - 1]} ha={18} />
          {n > 1 && <Chave x1={x + w / 2} x2={x + tot - w / 2} y={126} c={cor.verm} t={`${n} - 1 = ${pulos} ${pulos > 1 ? "pulos" : "pulo"}`} />}
        </Folha>
      </div>
      <div className="mexa-leitura" aria-live="polite">
        <p className="grande">{mat(conta)}</p>
        <p>
          {n === 1
            ? rico("Na 1ª posição não há pulo: o termo já estava lá.")
            : pg && r === -2
              ? rico(`O sinal troca a cada pulo. A ${n}ª posição ficou ${termo(n) > 0 ? "positiva" : "negativa"}.`)
              : rico(`${n}ª posição, ${pulos} ${pulos > 1 ? "pulos" : "pulo"}: a 1ª caixa não pulou.`)}
        </p>
      </div>
    </div>
  );
}

/** Posição e tamanho do bloco: a grade mostra o quociente e o resto. */
export function MexaResto() {
  const [p, setP] = useState(31);
  const [b, setB] = useState(7);
  const W = useLargura();
  const conta = `${p} ÷ ${b} = ${Math.floor(p / b)}, resto ${p % b}`;
  const c = 34;
  const h = 20;
  const q = Math.floor(p / b);
  const resto = p % b;
  const linhas = Math.ceil(p / b);
  return (
    <div className="mexa so-tela">
      <span className="rot">Mexa nos números</span>
      <div className="mexa-controles">
        <Controle t="Posição" v={p} min={1} max={42} aoMudar={setP} mostra={`${p}ª`} />
        <Controle t="Tamanho do bloco" v={b} min={3} max={8} aoMudar={setB} />
      </div>
      <div className="rolagem">
        <Folha w={W} cheia h={Math.max(156, 40 + Math.ceil(42 / b) * h)} r={`Posições em linhas de ${b}. A ${p}ª está na ${linhas}ª linha, coluna ${resto || b}`}>
          <Tx x={32} y={15} a="end" s={12} c={cor.verm} f>
            resto
          </Tx>
          {Array.from({ length: b }, (_, i) => (
            <Tx key={i} x={36 + i * c + c / 2} y={15} s={12.5} c={i === (resto || b) - 1 ? cor.verm : cor.cinza} f>
              {(i + 1) % b}
            </Tx>
          ))}
          {Array.from({ length: linhas * b }, (_, i) => {
            const k = i + 1;
            return <Caixa key={k} x={36 + (i % b) * c} y={24 + Math.floor(i / b) * h} w={c} h={h} t={k > p ? "" : k} s={11.5} chata e={k === p ? "alvo" : k > p ? "vazia" : Math.floor(i / b) < q ? "clara" : "normal"} />;
          })}
          {W === 560 && (
            <>
              <rect x={326} y={34} width={228} height={106} rx={8} fill={cor.papel} stroke={cor.borda} strokeWidth={1.2} />
              <Tx x={440} y={62} s={18}>
                {conta}
              </Tx>
              <Tx x={440} y={90} s={13.5} b={400}>
                {q === 0 ? "nenhum bloco completo" : q === 1 ? "1 bloco completo, em azul-claro" : `${q} blocos completos, em azul-claro`}
              </Tx>
              <Tx x={440} y={116} s={13.5} c={cor.verm}>
                {resto === 0 ? "não sobrou: é a última do bloco" : `ando ${resto} no bloco seguinte`}
              </Tx>
            </>
          )}
        </Folha>
      </div>
      <div className="mexa-leitura" aria-live="polite">
        {W < 560 && <p className="grande">{conta}</p>}
        <p className="grande">{resto === 0 ? `A ${p}ª é igual à ${b}ª, a última do bloco.` : `A ${p}ª é igual à ${resto}ª do bloco.`}</p>
        <p>{q === 0 ? rico("A posição é menor que o bloco. O resto é ela mesma.") : rico(`#${b}*${q} = ${b * q}#, e de ${b * q} até ${p} ${resto === 1 ? "falta 1" : resto === 0 ? "não falta nada" : `faltam ${resto}`}.`)}</p>
      </div>
    </div>
  );
}

/** Três pulos que se repetem: quantos blocos inteiros cabem e o que sobra. */
export function MexaPulos() {
  const [a, setA] = useState(4);
  const [p, setP] = useState([3, 1, 5]);
  const [n, setN] = useState(50);
  const W = useLargura();
  const soma = p[0] + p[1] + p[2];
  const blocos = Math.floor((n - 1) / 3);
  const sobra = p.slice(0, (n - 1) % 3);
  const termo = (k: number) => a + Math.floor((k - 1) / 3) * soma + p.slice(0, (k - 1) % 3).reduce((x, y) => x + y, 0);
  const mais = (v: number) => (v < 0 ? br(v) : `+${v}`);
  const pos: (number | null)[] = n <= 5 ? [1, 2, 3, 4, 5] : [1, 2, 3, 4, null, n];
  const w = W < 560 ? 42 : 52;
  const g = Math.min(44, (W - 10 - pos.length * w) / (pos.length - 1));
  const x = (W - pos.length * w - (pos.length - 1) * g) / 2;
  const muda = (i: number) => (v: number) => setP(p.map((q, k) => (k === i ? v : q)));
  const conta = `a_{@p{${n}}} = ${a} + ${blocos}*@r{${sinal(soma)}}${sobra.map((s) => ` + ${sinal(s)}`).join("")} = ${br(termo(n))}`;
  return (
    <div className="mexa so-tela">
      <span className="rot">Mexa nos números</span>
      <div className="mexa-controles">
        <Controle t="Primeiro termo" v={a} min={1} max={12} aoMudar={setA} />
        {p.map((v, i) => (
          <Controle key={i} t={`${i + 1}º pulo`} v={v} min={-9} max={9} aoMudar={muda(i)} mostra={mais(v)} />
        ))}
        <Controle t="Posição pedida" v={n} min={1} max={60} aoMudar={setN} mostra={`${n}ª`} />
      </div>
      <div className="rolagem">
        <Folha w={W} cheia h={162} r={`Pulos ${p.map(mais).join(", ")}, que se repetem e somam ${br(soma)}. O ${n}º termo é ${br(termo(n))}`}>
          <Fila t={pos.map((k) => (k == null ? "…" : br(termo(k))))} s={pos.slice(1).map((k, i) => (k == null || pos[i] == null ? null : mais(p[(k - 2) % 3])))} pos={pos} x={x} y={46} w={w} g={g} fs={15} alvo={[n <= 5 ? n - 1 : 5]} ha={18} />
          <Chave x1={x + w / 2} x2={x + 3 * (w + g) + w / 2} y={126} c={cor.verm} t={W < 560 ? `um bloco: ${mais(soma)}` : `um bloco: ${p.map((v, i) => (i ? (v < 0 ? ` − ${-v}` : ` + ${v}`) : br(v))).join("")} = ${br(soma)}`} />
        </Folha>
      </div>
      <div className="mexa-leitura" aria-live="polite">
        <p className="grande">{mat(conta)}</p>
        <p>{n === 1 ? "Na 1ª posição não há pulo: o termo já estava lá." : `${n - 1} ${n === 2 ? "pulo" : "pulos"}: ${blocos} ${blocos === 1 ? "bloco inteiro" : "blocos inteiros"} de 3${sobra.length ? ` e mais ${sobra.length}` : ", sem sobra"}.`}</p>
      </div>
    </div>
  );
}

/** Duas peças em volta do quadrado: cada uma com o próprio passo. */
export function MexaPecas() {
  const [n, setN] = useState(20);
  const [pe, setPe] = useState(1);
  const [pc, setPc] = useState(2);
  const W = useLargura();
  const larga = W === 560;
  const pulos = n - 1;
  const peca = (nome: string, sai: number, passo: number) => {
    const casas = pulos * passo;
    return { nome, sai, passo, casas, resto: casas % 8, casa: ((sai - 1 + casas) % 8) + 1 };
  };
  const e = peca("escura", 1, pe);
  const c = peca("clara", 4, pc);
  return (
    <div className="mexa so-tela">
      <span className="rot">Mexa nos números</span>
      <div className="mexa-controles">
        <Controle t="Figura" v={n} min={1} max={40} aoMudar={setN} mostra={`${n}ª`} />
        <Controle t="Passo da escura" v={pe} min={1} max={7} aoMudar={setPe} />
        <Controle t="Passo da clara" v={pc} min={1} max={7} aoMudar={setPc} />
      </div>
      <div className="rolagem">
        <Folha w={W} cheia h={168} r={`Na ${n}ª figura, a peça escura está na casa ${e.casa} e a clara, na casa ${c.casa}`}>
          <Tabuleiro x={larga ? 40 : 101} y={14} c={46} nums escura={e.casa} clara={c.casa} />
          {larga &&
            [e, c].map((q, i) => (
              <g key={q.nome}>
                <rect x={206} y={16 + i * 70} width={348} height={60} rx={8} fill={cor.papel} stroke={cor.borda} strokeWidth={1.2} />
                <circle cx={226} cy={33 + i * 70} r={7} fill={i ? cor.papel : cor.tinta} stroke={cor.tinta} strokeWidth={1.8} />
                <Tx x={242} y={38 + i * 70} a="start" s={15} f>
                  {`${q.nome}: ${pulos} * ${q.passo} = ${casas(q.casas)}`}
                </Tx>
                <Tx x={242} y={62 + i * 70} a="start" s={13} c={cor.verm} f>
                  {q.casas === 0 ? `ainda não andou: está na casa ${q.sai}` : q.resto ? `${sobra(q.resto)} na divisão por 8, saindo da casa ${q.sai}` : `voltas completas: está na casa ${q.sai}, de onde saiu`}
                </Tx>
              </g>
            ))}
        </Folha>
      </div>
      <div className="mexa-leitura" aria-live="polite">
        <p className="grande">{e.casa === c.casa ? `Na ${n}ª figura as duas estão na casa ${e.casa}.` : `${n}ª figura: escura na casa ${e.casa}, clara na casa ${c.casa}.`}</p>
        <p>{pulos === 0 ? "Na 1ª figura nenhuma peça andou ainda." : `Da 1ª à ${n}ª figura ${pulos === 1 ? "é 1 pulo" : `são ${pulos} pulos`}.${larga ? "" : ` A escura anda ${casas(e.casas)}, e ${sobra(e.resto)}. A clara anda ${casas(c.casas)}, e ${sobra(c.resto)}.`}`}</p>
      </div>
    </div>
  );
}

/** A escada da soma e a cópia virada, para qualquer PA pequena. */
export function MexaSoma() {
  const [a, setA] = useState(2);
  const [r, setR] = useState(3);
  const [n, setN] = useState(6);
  const W = useLargura();
  const v = Array.from({ length: n }, (_, i) => a + i * r);
  const ult = v[n - 1];
  const par = a + ult;
  const u = 170 / par;
  const w = Math.min(44, (W < 560 ? 300 : 380) / n);
  const x = W < 560 ? (340 - n * w) / 2 : 30;
  const base = 196;
  return (
    <div className="mexa so-tela">
      <span className="rot">Mexa nos números</span>
      <div className="mexa-controles">
        <Controle t="Primeiro termo" v={a} min={1} max={8} aoMudar={setA} />
        <Controle t="Razão" v={r} min={0} max={5} aoMudar={setR} />
        <Controle t="Quantos termos" v={n} min={2} max={10} aoMudar={setN} />
      </div>
      <div className="rolagem">
        <Folha w={W} cheia h={222} r={`A PA de ${n} termos, de ${a} até ${ult}, e uma cópia virada em cima. Todas as colunas têm altura ${par}`}>
          {v.map((t, i) => {
            const X = x + i * w;
            const alt = t * u;
            const fs = Math.min(14, w * 0.42);
            return (
              <g key={i}>
                <rect x={X + 2.6} y={base - par * u + 2.6} width={w} height={par * u} fill={cor.sombra} />
                <rect x={X} y={base - par * u} width={w} height={(par - t) * u} fill={cor.tinta} stroke={cor.papel} strokeWidth={1.2} />
                <rect x={X} y={base - alt} width={w} height={alt} fill={cor.marca} stroke={cor.tinta} strokeWidth={1.4} />
                {alt > 15 && (
                  <Tx x={X + w / 2} y={base - alt / 2 + 5} s={fs}>
                    {t}
                  </Tx>
                )}
                {(par - t) * u > 15 && (
                  <Tx x={X + w / 2} y={base - par * u + ((par - t) * u) / 2 + 5} s={fs} c={cor.papel}>
                    {par - t}
                  </Tx>
                )}
              </g>
            );
          })}
          {W === 560 && (
            <g>
              <path d={`M${x + n * w + 9} ${base - par * u}h7V${base}h-7`} fill="none" stroke={cor.tinta} strokeWidth={1.6} />
              <Tx x={x + n * w + 24} y={104} a="start" s={14} f>
                {`altura ${a} + ${ult} = ${par}`}
              </Tx>
              <Tx x={x + n * w + 24} y={126} a="start" s={13} b={400} f>
                escura: a cópia
              </Tx>
            </g>
          )}
          <Tx x={x + (n * w) / 2} y={215} s={13.5} f>
            {W < 560 ? `${n} colunas de altura ${par}` : `${n} colunas`}
          </Tx>
        </Folha>
      </div>
      <div className="mexa-leitura" aria-live="polite">
        <p className="grande">{mat(`S_{${n}} = (${a} + ${ult})*${n} ÷ 2 = ${br((par * n) / 2)}`)}</p>
        <p>{rico(`O retângulo inteiro vale #${par}*${n} = ${br(par * n)}#. A escada amarela é a metade dele.`)}</p>
      </div>
    </div>
  );
}
