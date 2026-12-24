import { Arco, Caixa, Chave, Et, Fila, Folha, Pos, Rico, Seta, Traco, Tx, Visto, cor } from "./svg";

/* Figuras de sequência figural: peças que andam, números dentro da figura, palavras e ciclos escondidos. */

/* ------------------------------ peças que andam ------------------------------ */

/** Coluna e linha de cada casa em volta do quadrado, da 1 à 8, no sentido horário. */
const CASAS: [number, number][] = [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [1, 2], [0, 2], [0, 1]];

/** As 8 casas em volta de um quadrado, com uma peça escura e uma clara. */
export function Tabuleiro({
  x,
  y,
  c = 24,
  escura,
  clara,
  nums,
  passos = {},
  alvo,
  saida,
}: {
  x: number;
  y: number;
  c?: number;
  escura?: number;
  clara?: number;
  nums?: boolean;
  /** Número do passo escrito em cada casa por onde a peça passou. */
  passos?: Record<number, number>;
  alvo?: number;
  /** Casa de onde a peça saiu: ganha um círculo tracejado. */
  saida?: number;
}) {
  const juntas = escura != null && escura === clara;
  const r = c * (juntas ? 0.19 : 0.27);
  const centro = (casa: number, lado: number) => {
    const [a, b] = CASAS[casa - 1];
    return { cx: x + (a + 0.5) * c + (juntas ? lado * c * 0.22 : 0), cy: y + (b + 0.5) * c + (nums ? c * 0.08 : 0) };
  };
  return (
    <g>
      <rect x={x + 2.4} y={y + 2.6} width={3 * c} height={3 * c} fill={cor.sombra} />
      <rect x={x + c} y={y + c} width={c} height={c} fill={cor.grade} />
      {CASAS.map(([a, b], i) => (
        <g key={i}>
          <rect x={x + a * c} y={y + b * c} width={c} height={c} fill={alvo === i + 1 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.3} />
          {nums && (
            <Tx x={x + a * c + 9} y={y + b * c + 13} s={11} c={cor.azul}>
              {i + 1}
            </Tx>
          )}
          {passos[i + 1] != null && alvo !== i + 1 && (
            <Tx x={x + (a + 0.5) * c + 3} y={y + (b + 0.5) * c + 9} s={14} c={cor.verm}>
              {passos[i + 1]}
            </Tx>
          )}
        </g>
      ))}
      {saida != null && <circle {...centro(saida, 0)} r={r} fill="none" stroke={cor.cinza} strokeWidth={1.5} strokeDasharray="3 3" />}
      {escura != null && <circle {...centro(escura, -1)} r={r} fill={cor.tinta} stroke={cor.tinta} strokeWidth={1.6} />}
      {clara != null && <circle {...centro(clara, 1)} r={r} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.8} />}
    </g>
  );
}

const casa = (sai: number, passo: number, pulos: number) => ((sai - 1 + passo * pulos) % 8) + 1;

export function PecasAndando() {
  return (
    <Folha h={178} t="Numero as casas antes de seguir as peças" n={["À esquerda eu dou número às 8 casas, no sentido em que as peças andam.", "Sigo só a escura: 1, 2, 3, 4, 5. Anda @r{1} casa por figura.", "Volto e sigo só a clara: 4, 6, 8, 2, 4. Anda @r{2}. Do 8 ela vai para o 2, porque a contagem dá a volta."]} r="À esquerda, as 8 casas numeradas no sentido horário. À direita, cinco figuras: a peça escura está nas casas 1, 2, 3, 4 e 5, e a clara nas casas 4, 6, 8, 2 e 4">
      <Seta x1={20} y1={14} x2={118} y2={14} c={cor.verm} />
      <Tabuleiro x={8} y={24} c={40} nums />
      <Tx x={68} y={166} s={13} f>
        as 8 casas
      </Tx>
      {[0, 1, 2, 3, 4].map((k) => (
        <g key={k}>
          <Tabuleiro x={160 + k * 80} y={24} c={24} escura={casa(1, 1, k)} clara={casa(4, 2, k)} />
          <Pos x={196 + k * 80} y={114} n={k + 1} />
          <Et n={2}>
            <circle cx={184 + k * 80} cy={141} r={5} fill={cor.tinta} />
            <Tx x={194 + k * 80} y={146} a="start" s={12.5} f>
              {`casa ${casa(1, 1, k)}`}
            </Tx>
          </Et>
          <Et n={3}>
            <circle cx={184 + k * 80} cy={161} r={5} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.6} />
            <Tx x={194 + k * 80} y={166} a="start" s={12.5} f>
              {`casa ${casa(4, 2, k)}`}
            </Tx>
          </Et>
        </g>
      ))}
    </Folha>
  );
}

/** O que sobra depois das voltas completas, passo a passo no contorno. */
export function ContornoConta() {
  const p: [number, string, number, number, string, string[]][] = [
    [12, "escura", 1, 3, "e", ["19 casas = 2 voltas", "e sobram 3", "para na casa 4"]],
    [294, "clara", 4, 6, "c", ["38 casas = 4 voltas", "e sobram 6", "para na casa 2"]],
  ];
  return (
    <Folha h={172} t="Descarto as voltas e ando só o que sobrou" n={["O círculo tracejado é de onde a peça **saiu**. Ele não conta como passo.", "A escura anda os 3 que sobraram: casas 2, 3 e 4. Ela para na 4.", "A clara sai da 4 e anda 6: 5, 6, 7, 8, 1 e 2. Quem passa do 8 volta para o 1."]} r="A escura sai da casa 1 e anda 3: para na 4. A clara sai da casa 4 e anda 6, passando por 5, 6, 7, 8 e 1: para na 2">
      {p.map(([x, nome, sai, n, tipo, txt], j) => {
        const passos: Record<number, number> = {};
        for (let k = 1; k <= n; k++) passos[casa(sai, 1, k)] = k;
        const fim = casa(sai, 1, n);
        return (
          <g key={nome}>
            <Tabuleiro x={x} y={14} c={48} nums saida={sai} />
            <Et n={j + 2}>
              <Tabuleiro x={x} y={14} c={48} nums passos={passos} alvo={fim} saida={sai} {...(tipo === "e" ? { escura: fim } : { clara: fim })} />
            </Et>
            <Tx x={x + 156} y={44} a="start" s={15.5} f>
              {nome}
            </Tx>
            {txt.map((t, i) => (
              <Tx key={t} x={x + 156} y={74 + i * 26} a="start" s={13} b={i ? 600 : 400} c={i === 1 ? cor.verm : cor.tinta} f={i === 2 ? cor.marca : true}>
                {t}
              </Tx>
            ))}
          </g>
        );
      })}
    </Folha>
  );
}

/* ------------------------------ contar uma cor só ------------------------------ */

export function TotalMenos() {
  const c = 23;
  const grade = (x: number, y: number, n: number, pinta: (a: number, b: number) => string) => (
    <>
      <rect x={x + 2.6} y={y + 2.6} width={n * c} height={n * c} fill={cor.sombra} />
      {Array.from({ length: n * n }, (_, i) => {
        const a = i % n;
        const b = Math.floor(i / n);
        return <rect key={`${x}-${i}`} x={x + a * c} y={y + b * c} width={c} height={c} fill={pinta(a, b)} stroke={cor.tinta} strokeWidth={1.2} />;
      })}
    </>
  );
  const borda = (a: number, b: number) => a === 0 || b === 0 || a === 4 || b === 4;
  return (
    <Folha h={184} t="Conto tudo e tiro a cor que não quero" n={["O quadrado de fora tem lado 5: 25 peças, de qualquer cor.", "O branco de dentro tem lado 3, pois a moldura come uma peça de cada lado: 5 − 2 = 3. São 9.", "O que sobra é a moldura: 25 − 9 = 16. Não contei peça por peça, e nenhum canto entrou duas vezes."]} r="Um quadrado de 25 peças, menos o quadrado de dentro, com 9, deixa a moldura de 16 peças escuras">
      {grade(28, 28, 5, () => cor.claro)}
      <Tx x={85} y={18} s={13} f>
        lado 5
      </Tx>
      <Tx x={176} y={94} s={26} f>
        -
      </Tx>
      <Et n={2}>
        {grade(214, 51, 3, () => cor.papel)}
        <Tx x={248} y={41} s={13} f>
          lado 3
        </Tx>
        <Tx x={248} y={168} s={14} f>
          3 * 3 = 9 brancas
        </Tx>
      </Et>
      <Tx x={326} y={94} s={24} f>
        =
      </Tx>
      <Et n={3}>
        {grade(376, 28, 5, (a, b) => (borda(a, b) ? cor.tinta : cor.papel))}
        <Tx x={433} y={18} s={13} f>
          a moldura
        </Tx>
        <Tx x={433} y={168} s={14} f={cor.marca}>
          25 - 9 = 16 escuras
        </Tx>
      </Et>
      <Tx x={85} y={168} s={14} f>
        5 * 5 = 25 ao todo
      </Tx>
    </Folha>
  );
}

/* ------------------------------ números dentro da figura ------------------------------ */

/** [em cima, à esquerda, à direita, no meio] */
export function Triangulos({ d, r, t, n }: { d: [number, number, number, number | string][]; r: string; t?: string; n?: string[] }) {
  return (
    <Folha h={158} r={r} t={t} n={n}>
      {d.map(([a, b, c, m], i) => {
        const x = 98 + i * 182;
        const v: [number, number, number][] = [[x, 28, a], [x - 58, 124, b], [x + 58, 124, c]];
        return (
          <g key={i}>
            <path d={`M${x} 28L${x - 58} 124H${x + 58}Z`} fill={cor.sombra} transform="translate(2.6 3)" />
            <path d={`M${x} 28L${x - 58} 124H${x + 58}Z`} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.9} strokeLinejoin="round" />
            <circle cx={x} cy={90} r={18} fill={m === "?" ? cor.marca : cor.claro} />
            <Tx x={x} y={97} s={20}>
              {m}
            </Tx>
            {v.map(([cx, cy, n], k) => (
              <g key={k}>
                <circle cx={cx} cy={cy} r={17} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.7} />
                <Tx x={cx} y={cy + 5.5} s={16}>
                  {n}
                </Tx>
              </g>
            ))}
          </g>
        );
      })}
    </Folha>
  );
}

/* ------------------------------ palavras ------------------------------ */

export function PalavrasEmEscada() {
  const p = ["mar", "rosa", "livro", "estudo"];
  const c = 31;
  const op: [string, boolean][] = [
    ["caneta: 6", false],
    ["caderno: 7", true],
    ["concurso: 8", false],
  ];
  return (
    <Folha h={228} t="Uma letra por casa, e a regra vira escada" n={["Escrevo cada palavra em quadradinhos. O sentido não tem padrão, porém o tamanho sobe 1 por vez: 3, 4, 5, 6.", "A próxima linha precisa de 7 casas. Conto as letras das três opções, e só “caderno” cabe exatamente."]} r="Mar tem 3 letras, rosa tem 4, livro tem 5 e estudo tem 6. A próxima palavra precisa de 7 letras. Caneta tem 6, caderno tem 7 e concurso tem 8">
      {p.map((t, i) => (
        <g key={t}>
          <Tx x={128} y={32 + i * 36} a="end" s={14} c={cor.azul} f>
            {`${t.length} letras`}
          </Tx>
          {[...t].map((l, k) => (
            <Caixa key={k} chata x={144 + k * c} y={12 + i * 36} w={c} h={30} t={l} s={16} e={k === t.length - 1 ? "clara" : "normal"} />
          ))}
        </g>
      ))}
      <Tx x={128} y={32 + 4 * 36} a="end" s={14} c={cor.verm} f>
        7 letras
      </Tx>
      {[..."caderno"].map((l, k) => (
        <g key={k}>
          <Caixa chata x={144 + k * c} y={12 + 4 * 36} w={c} h={30} e="vazia" />
          <Et n={2}>
            <Caixa chata x={144 + k * c} y={12 + 4 * 36} w={c} h={30} t={l} s={16} e="alvo" />
          </Et>
        </g>
      ))}
      <Et n={2}>
        {op.map(([t, ok], i) => (
          <g key={t}>
            <Visto x={102 + i * 140} y={212} ok={ok} />
            <Tx x={117 + i * 140} y={217} a="start" s={13.5} b={ok ? 600 : 400} f>
              {t}
            </Tx>
          </g>
        ))}
      </Et>
    </Folha>
  );
}

export function IniciaisMeses() {
  const m = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho"];
  return (
    <Folha h={128} t="Sem regra nos números, procuro iniciais" n={["10, 6, 13, 1, 13, 10 não tem regra. Então eu tento listas que todo mundo sabe de cor: meses, dias da semana, números por extenso.", "J, F, M, A, M, J bate com os meses até junho. O seguinte é **julho**: J."]} r="J, F, M, A, M, J são as iniciais de janeiro, fevereiro, março, abril, maio e junho. A seguinte é J, de julho">
      <Fila t={["J", "F", "M", "A", "M", "J", "J"]} x={20} y={12} pos={false} alvo={[6]} rev={{ 6: 2 }} />
      {m.map((t, i) => (
        <Et key={t} n={2}>
          <Rico x={40 + i * 80} y={78} s={13.5} a="middle" f>
            {`**${t[0]}**${t.slice(1)}`}
          </Rico>
          <Pos x={40 + i * 80} y={104} n={i + 1} cheio={i === 6} />
        </Et>
      ))}
    </Folha>
  );
}

/** Tira do alfabeto com as duas numerações: 26 letras e 23, sem K, W e Y. */
export function Alfabeto() {
  const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const sem = [...A].filter((l) => !"KWY".includes(l));
  const L = 38;
  const lugar = (i: number) => [62 + (i % 13) * L, 12 + Math.floor(i / 13) * 94] as const;
  return (
    <Folha h={194} t="A tira que eu escrevo no rascunho" n={["Em @p{azul}, o número com 26 letras. É esse que vale quando o enunciado não fala nada ou diz “26 letras”.", "Em @r{vermelho}, sem K, W e Y. Risco as três e continuo contando: até o J nada muda; do L ao V o número cai 1; no X cai 2; no Z cai 3."]} r="Alfabeto numerado de duas formas. Com 26 letras, o L é 12 e o Z é 26. Sem K, W e Y, o L passa a ser 11 e o Z, 23">
      {[0, 1].map((f) => (
        <g key={f}>
          <Tx x={52} y={66 + f * 94} a="end" s={12.5} c={cor.azul} f>
            com 26
          </Tx>
          <Et n={2}>
            <Tx x={52} y={84 + f * 94} a="end" s={12.5} c={cor.verm} f>
              com 23
            </Tx>
          </Et>
        </g>
      ))}
      {[...A].map((l, i) => {
        const [x, y] = lugar(i);
        const fora = "KWY".includes(l);
        return (
          <g key={l}>
            <Caixa chata x={x} y={y} w={L} h={36} t={l} s={17} e={fora ? "clara" : "normal"} />
            <Tx x={x + L / 2} y={y + 54} s={13} c={cor.azul} f>
              {i + 1}
            </Tx>
            <Et n={2}>
              <Tx x={x + L / 2} y={y + 72} s={13} c={cor.verm} f>
                {fora ? "–" : sem.indexOf(l) + 1}
              </Tx>
              {fora && <Traco d={`M${x + 5} ${y + 31}L${x + L - 5} ${y + 5}`} c={cor.verm} e={2} />}
            </Et>
          </g>
        );
      })}
    </Folha>
  );
}

/* ------------------------------ dias ------------------------------ */

/** 100 dias para trás: primeiro as semanas certas, depois os 2 dias que sobram. */
export function CemDiasAtras() {
  const d: [number, string, string][] = [
    [30, "seg", "há 100 dias"],
    [124, "ter", "há 99"],
    [218, "qua", "há 98"],
    [470, "qua", "hoje"],
  ];
  return (
    <Folha h={138} t="Primeiro o salto que não muda o dia" n={["100 ÷ 7 = 14, resto 2. Volto as 14 semanas de uma vez: são 98 dias, e continua sendo quarta.", "Faltam os 2 que sobraram, para trás: terça, depois **segunda**. Para a frente seriam quinta e sexta."]} r="Hoje é quarta. Voltando 98 dias, que são 14 semanas certas, é quarta de novo. Mais 2 dias para trás: terça e segunda">
      <Et n={1}>
        <Arco x1={490} x2={250} y={50} h={22} t="-98: 14 semanas certas" />
      </Et>
      <Et n={2}>
        <Arco x1={236} x2={154} y={50} h={16} t="-1" />
        <Arco x1={142} x2={60} y={50} h={16} t="-1" />
      </Et>
      {d.map(([x, t, s], i) => (
        <Et key={i} n={i < 2 ? 2 : i === 2 ? 1 : 0}>
          <Caixa x={x} y={54} w={52} h={40} t={t} s={16} e={i === 0 ? "alvo" : i === 2 ? "clara" : "normal"} />
          <Tx x={x + 26} y={117} s={13} c={i === 0 ? cor.verm : cor.tinta} b={i === 0 || i === 3 ? 600 : 400} f>
            {s}
          </Tx>
        </Et>
      ))}
      <Tx x={370} y={82} s={20} f>
        …
      </Tx>
    </Folha>
  );
}

/* ------------------------------ ciclos escondidos ------------------------------ */

export function UltimoAlgarismo() {
  const cx = (i: number) => 42 + i * 68;
  return (
    <Folha h={166} t="Só o último algarismo interessa, e ele dá voltas" n={["Faço as primeiras potências e copio só a unidade: 3, 9, 7, 1, 3, 9, 7, 1.", "Chegou no 1, a volta fecha: 1 * 3 = 3, e tudo recomeça. O ciclo tem 4.", "O expoente é a posição: 50 ÷ 4 = 12, resto @p{2}. É a 2ª do bloco, em amarelo: **9**."]} r="As potências de 3 de expoente 1 a 8 terminam em 3, 9, 7, 1 e de novo 3, 9, 7, 1">
      {Array.from({ length: 8 }, (_, i) => {
        const v = 3 ** (i + 1);
        const txt = v.toLocaleString("pt-BR");
        return (
          <g key={i}>
            <Rico x={cx(i)} y={24} s={14} a="middle" f>
              {`${txt.slice(0, -1)}@r{${txt.slice(-1)}}`}
            </Rico>
            <Caixa x={cx(i) - 21} y={36} w={42} t={v % 10} e={i % 4 === 1 ? "alvo" : "normal"} />
            <Pos x={cx(i)} y={96} n={i + 1} />
          </g>
        );
      })}
      <Et n={2}>
        <Chave x1={cx(0) - 20} x2={cx(3) + 20} y={122} t="bloco de 4" />
        <Chave x1={cx(4) - 20} x2={cx(7) + 20} y={122} t="voltou tudo, na mesma ordem" />
      </Et>
    </Folha>
  );
}

export function CasasDecimais() {
  return (
    <Folha h={148} t="As casas depois da vírgula são posições" n={["A contagem começa **depois** da vírgula. O 0 da frente não ocupa posição.", "O bloco 142857 tem 6 algarismos. 100 ÷ 6 = 16, resto @p{4}: o 4º do bloco, que é o **8**."]} r="0,142857142857: o bloco 1, 4, 2, 8, 5, 7 tem 6 algarismos e se repete. A 4ª casa e a 10ª são 8">
      <Tx x={62} y={51} a="end" s={24} f>
        0,
      </Tx>
      <Fila t={[1, 4, 2, 8, 5, 7, 1, 4, 2, 8, 5, 7]} x={74} y={22} w={33} g={6} fs={17} alvo={[3, 9]} />
      <Et n={2}>
        <Chave x1={75} x2={301} y={106} t="bloco de 6" />
        <Chave x1={309} x2={535} y={106} t="começa outro" />
      </Et>
    </Folha>
  );
}
