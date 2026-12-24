import { Arco, Caixa, Chave, Et, Fila, Folha, Pilula, Pos, Rico, Seta, Traco, Tx, cor } from "./svg";

/* Figuras dos padrões de número: pulos em bloco, tabelas e passos que antes ficavam só no texto. */

/* ------------------------------ peças ------------------------------ */

type LinhaTab = null | { t?: string; v: (string | number)[]; n?: string; alvo?: number[]; /** Etapa em que a linha aparece. */ e?: number };

/** Números escritos em linhas. Em cima, quanto cada coluna soma; à direita, um comentário por linha. */
export function EmLinhas({ cab, l, r, w = 66, nota, t, n }: { cab?: string[]; l: LinhaTab[]; r: string; w?: number; nota?: string; t?: string; n?: string[] }) {
  const k = Math.max(...l.map((x) => x?.v.length ?? 0));
  const comNota = l.some((x) => x?.n);
  const x0 = Math.round((560 - k * w) / 40) * 20 - (comNota ? 20 : 0);
  const y0 = cab || nota ? 36 : 14;
  return (
    <Folha h={y0 + l.length * 35 + 4} r={r} t={t} n={n}>
      {cab?.map((c, j) => (
        <g key={j}>
          <Pilula x={x0 + (j + 0.5) * w} y={17} t={c} />
        </g>
      ))}
      {nota && (
        <Tx x={x0 + k * w + 18} y={22} a="start" s={13} c={cor.azul} f>
          {nota}
        </Tx>
      )}
      <rect x={x0 + 3} y={y0 + 3} width={k * w} height={l.length * 35 - 5} fill={cor.sombra} opacity={l.includes(null) ? 0 : 1} />
      {l.map((linha, i) => {
        const y = y0 + i * 35;
        if (!linha)
          return (
            <Tx key={i} x={x0 + (k * w) / 2} y={y + 18} s={18} f>
              …
            </Tx>
          );
        return (
          <Et key={i} n={linha.e ?? 0}>
            {linha.t && (
              <Tx x={x0 - 14} y={y + 21} a="end" s={13} b={400} f>
                {linha.t}
              </Tx>
            )}
            {linha.v.map((v, j) => (
              <Caixa key={j} chata x={x0 + j * w} y={y} w={w} h={31} t={v} s={15.5} e={linha.alvo?.includes(j) ? "alvo" : i % 2 ? "clara" : "normal"} />
            ))}
            {linha.n && (
              <Tx x={x0 + k * w + 18} y={y + 21} a="start" s={13} c={cor.azul} f>
                {linha.n}
              </Tx>
            )}
          </Et>
        );
      })}
    </Folha>
  );
}

/* ------------------------------ resto ------------------------------ */

export function TiraPedacos() {
  const v = ["2.026", "626", "66", "3"];
  const o: [string, string][] = [
    ["-1.400", "7 * 200"],
    ["-560", "7 * 80"],
    ["-63", "7 * 9"],
  ];
  const x = (i: number) => 14 + i * 157;
  return (
    <Folha h={128} t="Tiro pedaços fáceis até sobrar menos que 7" n={["Escolho um múltiplo de 7 que eu sei de cabeça e que cabe: 7 * 200 = 1.400. Sobram 626.", "Repito com o que sobrou: 7 * 80 = 560, depois 7 * 9 = 63.", "Parei no @r{3} porque ele é menor que 7. Conferindo: 200 + 80 + 9 = 289, e 289 * 7 + 3 = 2.026."]} r="De 2026 saem 1400, depois 560, depois 63, todos múltiplos de 7. Sobra 3, que é o resto. 289 vezes 7 mais 3 dá 2026">
      <Caixa x={x(0)} y={22} w={60} t={v[0]} s={16} />
      {o.map(([a, b], i) => (
        <Et key={a} n={i ? 2 : 1}>
          <Seta x1={x(i) + 65} y1={52} x2={x(i + 1) - 4} y2={52} c={cor.verm} />
          <Pilula x={x(i) + 108} y={33} t={a} />
          <Tx x={x(i) + 108} y={75} s={13} c={cor.verm} f>
            {b}
          </Tx>
          <Caixa x={x(i + 1)} y={22} w={60} t={v[i + 1]} s={16} e={i === 2 ? "alvo" : "normal"} />
        </Et>
      ))}
      <Et n={2}>
        <Tx x={x(3) + 30} y={86} s={13} f>
          o resto
        </Tx>
      </Et>
      <Tx x={250} y={114} s={12.5} b={400} c={cor.cinza} f>
        tirar grupos completos de 7 não mexe no que sobra
      </Tx>
    </Folha>
  );
}

/* ------------------------------ PA ------------------------------ */

/** O total de cada semana e a linha dos 500. */
export function Total500() {
  const d = [55, 60, 65, 70];
  const u = 0.31;
  const base = 192;
  let tot = 270;
  return (
    <Folha h={234} t="A coluna cresce até furar a linha dos 500" n={["Marco a linha dos 500 e testo semana por semana. O amarelo é o depósito novo; o branco já estava guardado.", "Na 12ª são 450. Faltam 50 para a linha: ainda não serve.", "Na 13ª são 450 + 70 = 520. É a **primeira** que passa, e a resposta é a semana, @p{13}, e não o valor."]} r="Totais guardados: 325 na 10ª semana, 385 na 11ª, 450 na 12ª e 520 na 13ª, que é a primeira a passar da linha dos 500">
      <rect x={96} y={12} width={440} height={base - 155 - 12} fill={cor.verdeF} opacity={0.75} />
      <Tx x={104} y={27} a="start" s={12.5} b={400}>
        passou de 500
      </Tx>
      <Traco d={`M96 ${base - 155}H536`} c={cor.azul} e={2.2} tr="6 4" />
      {d.map((n, i) => {
        const antes = tot;
        tot += n;
        const x = 122 + i * 106;
        return (
          <Et key={n} n={i === 3 ? 3 : 1}>
            <rect x={x + 2.4} y={base - tot * u} width={66} height={tot * u} fill={cor.sombra} />
            <rect x={x} y={base - antes * u} width={66} height={antes * u} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.7} />
            <rect x={x} y={base - tot * u} width={66} height={n * u} fill={cor.marca} stroke={cor.tinta} strokeWidth={1.7} />
            <Tx x={x + 33} y={base - antes * u - (n * u) / 2 + 4.5} s={13}>
              {`+${n}`}
            </Tx>
            <Tx x={x + 33} y={base - 40} s={18}>
              {tot}
            </Tx>
            <Tx x={x + 33} y={base - 18} s={12} b={400} c={cor.cinza}>
              {`${antes} + ${n}`}
            </Tx>
            <Pos x={x + 33} y={base + 20} n={10 + i} cheio={i === 3} />
          </Et>
        );
      })}
      <Tx x={88} y={base - 150} a="end" s={15} c={cor.azul} f>
        500
      </Tx>
      <Et n={2}>
        <Traco d={`M408 ${base - 450 * u}V${base - 155}`} c={cor.azul} e={1.8} />
        <Tx x={404} y={base - 144} a="end" s={12} c={cor.azul}>
          faltam 50
        </Tx>
      </Et>
      <Traco d={`M96 ${base}H536`} e={2.2} />
      <Tx x={88} y={base - 36} a="end" s={13} b={400} f>
        total
      </Tx>
      <Tx x={88} y={base + 25} a="end" s={13} c={cor.azul} f>
        semana
      </Tx>
    </Folha>
  );
}

/* ------------------------------ PG ------------------------------ */

export function SinalPelaPosicao() {
  const cx = (i: number) => 70 + i * 84;
  return (
    <Folha h={176} t="Dois negativos se desfazem" n={["Cada pulo troca o sinal. Com 1 pulo ficou negativo, com 2 voltou a ser positivo.", "Leio pela posição: @p{par} teve quantidade ímpar de pulos e ficou negativa. O 10º tem 9 pulos: −512.", "Isso depende do primeiro. Se a fila abrisse em −1, eu trocaria tudo: ímpares negativas, pares positivas."]} r="PG 1, menos 2, 4, menos 8, 16, menos 32. As posições ímpares são positivas e as pares, negativas">
      <Fila t={[1, -2, 4, -8, 16, -32]} s={Array(5).fill("*(-2)")} x={48} y={44} w={44} g={40} escuras={[1, 3, 5]} ha={18} />
      <Et n={2}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Tx key={i} x={cx(i)} y={132} s={12} b={400} c={i % 2 ? cor.verm : cor.tinta} f>
            {i === 0 ? "0 pulo" : i === 1 ? "1 pulo" : `${i} pulos`}
          </Tx>
        ))}
        <Caixa x={78} y={148} w={18} h={16} />
        <Tx x={106} y={161} a="start" s={13} f>
          posição ímpar: positivo
        </Tx>
        <Caixa x={310} y={148} w={18} h={16} e="escura" />
        <Tx x={338} y={161} a="start" s={13} f>
          posição par: negativo
        </Tx>
      </Et>
    </Folha>
  );
}

/** Entre que potências de 2 cai o 333. */
export function PotenciaPassa() {
  const x = (i: number) => 40 + i * 104;
  return (
    <Folha h={150} t="O 333 cai entre duas potências de 2" n={["Escrevo as potências até passar de 333. O 256 fica abaixo, e o 512 é a primeira que passa.", "Não existe expoente quebrado: pulo é inteiro. Pego o de cima, @p{9} pulos.", "9 pulos levam à 10ª posição, e o termo é 3 * 512 = 1.536. O anterior seria 768, que ainda não chega a 1.000."]} r="Potências de 2: 64, 128 e 256 ficam abaixo de 333; 512 é a primeira que passa">
      <rect x={342} y={8} width={214} height={134} rx={8} fill={cor.verdeF} />
      {[6, 7, 8, 9, 10].map((e, i) => (
        <g key={e}>
          <Rico x={x(i) + 29} y={34} s={16} a="middle" f={i > 2 ? cor.verdeF : true}>
            {`**2^{${e}}**`}
          </Rico>
          <Caixa x={x(i)} y={46} w={58} t={(2 ** e).toLocaleString("pt-BR")} s={16} e={e === 9 ? "alvo" : i < 3 ? "clara" : "normal"} />
        </g>
      ))}
      <Traco d="M342 26V142" c={cor.azul} e={2.6} />
      <Pilula x={342} y={18} t="333" c={cor.azul} cheia />
      <Chave x1={42} x2={304} y={106} t="ainda não chegam a 333" />
      <Et n={2}>
        <Tx x={381} y={112} s={13} c={cor.verm}>
          9 pulos:
        </Tx>
        <Tx x={381} y={129} s={13} c={cor.verm}>
          passou
        </Tx>
      </Et>
    </Folha>
  );
}

/* ------------------------------ pulos em bloco ------------------------------ */

export function PulosEmBloco() {
  const cx = (i: number) => 32 + i * 72;
  return (
    <Folha h={162} t="Três pulos diferentes que voltam na mesma ordem" n={["Escrevo todos os pulos: +3, +1, +5, +3, +1, +5. O bloco termina quando o **trio inteiro** volta, e não quando um +3 aparece de novo.", "Somo o bloco: 3 + 1 + 5 = @r{9}. Quem abre cada bloco, em amarelo, sobe sempre 9: 4, 13, 22."]} r="4, 7, 8, 13, 16, 17, 22: os pulos são mais 3, mais 1, mais 5 e voltam na mesma ordem. A cada três pulos a fila sobe 9">
      <Fila t={[4, 7, 8, 13, 16, 17, 22, "…"]} s={["+3", "+1", "+5", "+3", "+1", "+5", null]} x={10} y={42} w={44} g={28} alvo={[0, 3, 6]} ha={18} />
      <Et n={2}>
        <Chave x1={cx(0)} x2={cx(3) - 5} y={122} c={cor.verm} t="um bloco: 3 + 1 + 5 = 9" />
        <Chave x1={cx(3) + 5} x2={cx(6)} y={122} c={cor.verm} t="outro bloco: 9" />
      </Et>
    </Folha>
  );
}

/** Do 1º ao 50º termo: 16 blocos inteiros e um pulo solto. */
export function VoltasMaisResto() {
  return (
    <Folha h={126} t="49 pulos viram 16 blocos e 1 pulo solto" n={["Do 1º ao 50º são 49 pulos, e não 50. Em blocos de 3: 49 ÷ 3 = 16, resto @r{1}.", "Os 16 blocos valem 16 * 9 = 144. Cada um já traz os três pulos juntos.", "O pulo que sobrou é o **primeiro** do bloco, o +3, porque a contagem recomeçou. 4 + 144 + 3 = 151."]} r="Do 1º termo, 4, ao 50º são 49 pulos: 16 blocos que somam 144 e mais um pulo de 3. O 50º termo é 151">
      <Tx x={39} y={22} s={13} b={400} f>
        1º termo
      </Tx>
      <Caixa x={12} y={32} w={54} t={4} />
      {Array.from({ length: 16 }, (_, i) => (
        <rect key={i} x={78 + i * 20.5} y={32} width={20.5} height={40} fill={i % 2 ? cor.papel : cor.vermF} stroke={cor.verm} strokeWidth={1.2} />
      ))}
      <Et n={2}>
        <rect x={140} y={39} width={204} height={26} rx={13} fill={cor.papel} stroke={cor.verm} strokeWidth={1.6} />
        <Tx x={242} y={57} s={15} c={cor.verm}>
          16 blocos: 16 * 9 = 144
        </Tx>
      </Et>
      <Chave x1={80} x2={404} y={84} c={cor.verm} t="48 pulos" />
      <rect x={406} y={32} width={42} height={40} fill={cor.papel} stroke={cor.verm} strokeWidth={1.8} strokeDasharray="5 4" />
      <Et n={3}>
        <Tx x={427} y={57} s={16} c={cor.verm}>
          +3
        </Tx>
        <Seta x1={454} y1={52} x2={482} y2={52} />
        <Caixa x={488} y={32} w={58} t={151} e="alvo" />
        <Tx x={517} y={22} s={13} b={400} f>
          50º termo
        </Tx>
      </Et>
      <Chave x1={408} x2={447} y={84} c={cor.verm} t="1 pulo" />
    </Folha>
  );
}

/* ------------------------------ outras sequências ------------------------------ */

/** Na soma dos anteriores, voltar é subtrair. */
export function VoltaSoma() {
  const cx = (i: number) => 52 + i * 90;
  const conta = ["7 - 5", "12 - 7", "19 - 12", "31 - 19"];
  return (
    <Folha h={156} t="Para andar para trás, eu subtraio" n={["Tenho o 5º e o 6º. Como 4º + 5º = 6º, o 4º é 31 − 19 = 12: o **último menos o do meio**.", "Desço uma casa e repito com os dois da ponta esquerda: 19 − 12 = 7, 12 − 7 = 5, 7 − 5 = 2.", "Confiro na ida: 2 + 5 = 7, 5 + 7 = 12, 7 + 12 = 19, 12 + 19 = 31. Bateu."]} r="Do 19 e do 31 eu volto: 31 menos 19 dá 12, 19 menos 12 dá 7, 12 menos 7 dá 5 e 7 menos 5 dá 2">
      <Fila t={[2, 5, 7, 12, 19, 31]} x={30} y={44} w={44} g={46} vazias={[1, 2, 3]} alvo={[0]} rev={{ 0: 2, 1: 2, 2: 2, 3: 1 }} />
      {conta.map((t, i) => (
        <Et key={t} n={i === 3 ? 1 : 2}>
          <Arco x1={cx(i + 1) - 4} x2={cx(i) + 4} y={40} h={16} />
          <Rico x={cx(i)} y={138} s={13.5} a="middle" f>
            {`@r{${t}}`}
          </Rico>
        </Et>
      ))}
      <Chave x1={cx(4) - 22} x2={cx(5) + 22} y={122} t="os dois dados" />
    </Folha>
  );
}

/** As mesmas operações em ordem trocada. */
export function DuasOrdens() {
  const linha = (y: number, frase: string, v: number[], o: string[], ob: string) => (
    <g key={frase}>
      <Rico x={24} y={y - 12} s={14} f>
        {frase}
      </Rico>
      {v.map((n, i) => (
        <Caixa key={i} x={24 + i * 142} y={y} w={56} t={n} e={i === 2 ? "alvo" : "normal"} />
      ))}
      {o.map((t, i) => (
        <g key={i}>
          <Seta x1={24 + i * 142 + 62} y1={y + 20} x2={24 + (i + 1) * 142 - 4} y2={y + 20} c={cor.verm} />
          <Pilula x={24 + i * 142 + 97} y={y + 20} t={t} />
        </g>
      ))}
      <Tx x={384} y={y + 25} a="start" s={14.5} f>
        {ob}
      </Tx>
    </g>
  );
  return (
    <Folha h={192} t="O que está dentro do “dobro”?" n={["Dobro **do anterior**: só o 5 está dentro. Dobro primeiro e tiro 3 depois.", "Dobro **da diferença**: a subtração inteira está dentro. Resolvo os parênteses primeiro: 5 − 3 = 2, e o dobro é 4."]} r="Saindo de 5: o dobro do anterior, menos 3, passa por 10 e chega a 7. O dobro da diferença entre o anterior e 3 passa por 2 e chega a 4">
      <Et n={1}>{linha(38, "o **dobro do anterior**, menos 3", [5, 10, 7], ["*2", "-3"], "2 * 5 - 3 = 7")}</Et>
      <Et n={2}>
        <Traco d="M0 98H560" c={cor.borda} e={1} />
        {linha(138, "o **dobro da diferença** entre o anterior e 3", [5, 2, 4], ["-3", "*2"], "2 * (5 - 3) = 4")}
      </Et>
    </Folha>
  );
}

export function TesteEscondido() {
  return (
    <Folha h={156} t="Quem muda a conta é o número, e não a vez" n={["Marco por onde cada pulo passou: −1, −1, ÷3, ÷3, ÷3, −1. Não há bloco que se repita.", "Procuro o que os três do meio têm em comum e os outros não têm: 54, 18 e 6 são **múltiplos de 3**.", "Testo nos que tiraram 1: 56, 55 e 2 não são. A regra explica todos os pulos, então ela serve."]} r="56 e 55 tiraram 1; 54, 18 e 6, que são múltiplos de 3, foram divididos por 3; o 2 tirou 1">
      <Fila t={[56, 55, 54, 18, 6, 2, 1]} s={["-1", "-1", "÷3", "÷3", "÷3", "-1"]} x={23} y={42} w={46} g={32} alvo={[2, 3, 4]} ha={18} />
      <Et n={2}>
        <Chave x1={181} x2={381} y={118} c={cor.verm} t="múltiplos de 3: dividiu por 3" />
      </Et>
      <Et n={3}>
        <Chave x1={25} x2={145} y={118} t="não são: tirou 1" />
        <Chave x1={413} x2={459} y={118} t="não é: tirou 1" />
      </Et>
    </Folha>
  );
}

/** Quadrado mais um ponto, menos um ponto e mais uma coluna, todos com n = 4. */
export function QuaseQuadrados() {
  const c = 19;
  const X = [44, 238, 424];
  const ponto = (x: number, y: number, novo: boolean, some: boolean, k: string) => <circle key={k} cx={x} cy={y} r={7} fill={novo ? cor.tinta : some ? cor.vermF : cor.papel} stroke={some ? cor.verm : cor.tinta} strokeWidth={1.6} strokeDasharray={some ? "3 2.5" : undefined} />;
  const leg: [number, string, string, string][] = [
    [82, "16 + 1 = 17", "n * n + 1", "2, 5, 10, 17"],
    [266, "16 - 1 = 15", "n * n - 1", "0, 3, 8, 15"],
    [462, "4 * 5 = 20", "n * (n + 1)", "2, 6, 12, 20"],
  ];
  return (
    <Folha h={176} t="Três vizinhos do quadrado, todos na posição 4" n={["Se a fila “quase” é de quadrados, eu comparo com 1, 4, 9, 16 e vejo o que sobrou ou faltou em cada termo.", "Sobrou ou faltou sempre 1: somo ou tiro 1. Se o que sobra cresce junto com a posição, é um lado a mais: 4 * 5."]} r="Na posição 4: um quadrado de 16 pontos com mais 1 dá 17; com menos 1 dá 15; com mais uma coluna de 4 dá 20, que é 4 vezes 5">
      {X.map((x0, p) => (
        <Et key={p} n={p === 2 ? 2 : 1}>
          <rect x={x0 - 11} y={11} width={4 * c + 3} height={4 * c + 3} rx={5} fill={cor.claro} />
          {Array.from({ length: 16 }, (_, i) => ponto(x0 + (i % 4) * c, 22 + Math.floor(i / 4) * c, false, p === 1 && i === 3, `${i}`))}
          {p === 0 && ponto(x0 + 4 * c + 4, 22 + 3 * c, true, false, "a")}
          {p === 2 && [0, 1, 2, 3].map((j) => ponto(x0 + 4 * c, 22 + j * c, true, false, `c${j}`))}
        </Et>
      ))}
      {leg.map(([x, a, b, f], p) => (
        <Et key={a} n={p === 2 ? 2 : 1}>
          <Tx x={x} y={118} s={16} f>
            {a}
          </Tx>
          <Tx x={x} y={140} s={14} c={cor.verm} f>
            {b}
          </Tx>
          <Tx x={x} y={161} s={12.5} b={400} c={cor.cinza} f>
            {`a fila: ${f}`}
          </Tx>
        </Et>
      ))}
    </Folha>
  );
}

const PRIMOS = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];

export function Crivo() {
  const cor2 = (n: number) => (n % 2 === 0 ? 2 : n % 3 === 0 ? 3 : 5);
  return (
    <Folha h={178} t="Riscando quem tem outro divisor" n={["Começo pelo 2: ele fica, e eu risco os outros pares. O pequeno número vermelho diz **quem derrubou** cada um.", "Passo para o 3 e risco 9, 15, 21, 27. Depois o 5, que ainda derruba o 25. O 7 só derrubaria o 49, fora da tira.", "Quem sobrou é primo. O 1 fica tracejado: ele só tem um divisor, e primo precisa de exatamente dois."]} r="Os números de 1 a 30. Ficam os primos: 2, 3, 5, 7, 11, 13, 17, 19, 23 e 29. Os outros estão riscados porque têm mais de dois divisores, e o 1 fica de fora porque só tem um">
      {Array.from({ length: 30 }, (_, i) => {
        const n = i + 1;
        const x = 12 + (i % 10) * 54;
        const y = 10 + Math.floor(i / 10) * 55;
        const p = PRIMOS.includes(n);
        const q = cor2(n);
        return (
          <g key={n}>
            <Caixa x={x} y={y} w={48} h={34} t={n} s={16} e={p ? "alvo" : n === 1 ? "vazia" : "clara"} />
            {!p && n > 1 && (
              <Et n={q === 2 ? 1 : 2}>
                <Traco d={`M${x + 7} ${y + 29}L${x + 41} ${y + 5}`} c={cor.verm} e={1.7} />
                <Tx x={x + 24} y={y + 48} s={12} c={cor.verm} f>
                  {`÷${q}`}
                </Tx>
              </Et>
            )}
          </g>
        );
      })}
    </Folha>
  );
}

/** Quando o denominador também anda: uma PA em cima e outra embaixo. */
export function NumeradorDenominador() {
  const cx = (i: number) => 124 + i * 80;
  return (
    <Folha h={216} t="Uma fração, duas filas" n={["Leio só em cima: 1, 2, 3, 4. PA de razão 1, então o 10º é 10.", "Leio só embaixo: 3, 5, 7, 9. PA de razão 2, então o 10º é 3 + @p{9} * @r{2} = 21.", "Junto as duas no fim. Eu não somo nem comparo o de cima com o de baixo: cada um anda na própria fila."]} r="Frações 1 terço, 2 quintos, 3 sétimos e 4 nonos. Em cima soma 1, embaixo soma 2. A décima é 10 sobre 21">
      <Et n={1}>
        <Fila t={[1, 2, 3, 4, "…", 10]} s={["+1", "+1", "+1", null, null]} x={102} y={40} w={44} g={36} pos={false} alvo={[5]} ha={16} rev={{ 5: 1 }} />
      </Et>
      <Fila t={[3, 5, 7, 9, "…", 21]} x={102} y={98} w={44} g={36} pos={false} alvo={[5]} rev={{ 5: 2 }} />
      {[0, 1, 2, 3, 5].map((i) => (
        <g key={i}>
          <Traco d={`M${cx(i) - 28} 90h56`} e={2.8} />
          <Pos x={cx(i)} y={196} n={i === 5 ? 10 : i + 1} cheio={i === 5} />
        </g>
      ))}
      <Et n={2}>
        {[0, 1, 2].map((i) => (
          <Arco key={i} x1={cx(i) + 4} x2={cx(i + 1) - 4} y={144} h={17} t="+2" baixo />
        ))}
      </Et>
      <Tx x={84} y={65} a="end" s={13} f>
        em cima
      </Tx>
      <Tx x={84} y={123} a="end" s={13} f>
        embaixo
      </Tx>
      <Tx x={84} y={201} a="end" s={13} c={cor.azul} f>
        posição
      </Tx>
    </Folha>
  );
}

/** Cada termo descreve o anterior: 1211 lido em voz alta vira 111221. */
export function LeOAnterior() {
  const g: [number, number[], string, number[]][] = [
    [160, [1], "um 1", [1, 1]],
    [290, [2], "um 2", [1, 2]],
    [430, [1, 1], "dois 1", [2, 1]],
  ];
  return (
    <Folha h={192} t="Eu leio o 1211 em voz alta" n={["Junto os algarismos **iguais e encostados**. O primeiro 1 está sozinho, o 2 está sozinho, e no fim há dois 1.", "Falo quantos são e depois qual é: “um 1, um 2, dois 1”.", "Escrevo só os números da frase: 11, 12, 21. Colados, dão 111221, que é o termo seguinte."]} r="1211 lido em voz alta: um 1, um 2, dois 1. Escrevendo os números, sai 111221">
      {g.map(([x, de, t, para]) => (
        <g key={t}>
          <rect x={x - de.length * 21 - 8} y={8} width={de.length * 42 + 16} height={56} rx={8} fill={cor.claro} stroke={cor.borda} strokeWidth={1.2} />
          {de.map((n, i) => (
            <Caixa key={i} x={x - de.length * 21 + i * 42 + 1} y={16} t={n} />
          ))}
          <Et n={2}>
            <Seta x1={x} y1={68} x2={x} y2={122} c={cor.verm} />
            <Pilula x={x} y={92} t={t} s={14} />
          </Et>
          <Et n={3}>
            {para.map((n, i) => (
              <Caixa key={i} x={x - 41 + i * 42} y={128} t={n} e="alvo" />
            ))}
            <Tx x={x - 21} y={182} s={11.5} b={400} c={cor.cinza} f>
              quantos
            </Tx>
            <Tx x={x + 21} y={182} s={11.5} b={400} c={cor.cinza} f>
              qual
            </Tx>
          </Et>
        </g>
      ))}
      <Tx x={92} y={41} a="end" s={13} f>
        o termo
      </Tx>
      <Tx x={92} y={153} a="end" s={13} f>
        o seguinte
      </Tx>
    </Folha>
  );
}

/* ------------------------------ tabelas ------------------------------ */

/** 1 na primeira linha, 2 e 3 na segunda, 4, 5 e 6 na terceira. */
export function TrianguloNumeros() {
  const L: (null | [string, (number | string)[], string])[] = [
    ["1ª linha", [1], "1"],
    ["2ª linha", [2, 3], "1 + 2 = 3"],
    ["3ª linha", [4, 5, 6], "1 + 2 + 3 = 6"],
    ["4ª linha", [7, 8, 9, 10], "1 + 2 + 3 + 4 = 10"],
    null,
    ["11ª linha", [56, 57, "…", 66], "1 + 2 + … + 11 = 66"],
    ["12ª linha", [67, 68, 69, 70, "…"], "66 + 4 = 70"],
  ];
  return (
    <Folha h={264} t="Acho onde a linha de cima parou e ando o que falta" n={["O **último** número de cada linha, em azul-claro, diz quantos números já foram escritos até ali.", "A 11ª linha termina em (1 + 11) * 11 ÷ 2 = 66. Eu paro na 11ª, e não na 12ª, porque quero entrar na linha, e não passar dela.", "O 4º da 12ª fica 4 casas depois do 66: 67, 68, 69, **70**."]} r="Linhas que crescem um número por vez. O último da 4ª linha é 10, o da 11ª é 66, e o 4º número da 12ª é 70">
      <Tx x={352} y={20} a="start" s={13} c={cor.azul} f>
        o último da linha
      </Tx>
      {L.map((l, i) => {
        const y = 30 + i * 33;
        if (!l)
          return (
            <Tx key={i} x={196} y={y + 18} s={18} f>
              …
            </Tx>
          );
        return (
          <Et key={i} n={i === 6 ? 3 : i === 5 ? 2 : 1}>
            <Tx x={92} y={y + 20} a="end" s={13} b={400} f>
              {l[0]}
            </Tx>
            {l[1].map((v, k) =>
              v === "…" ? (
                <Tx key={k} x={106 + k * 46 + 23} y={y + 18} s={17} f>
                  …
                </Tx>
              ) : (
                <Caixa key={k} chata x={106 + k * 46} y={y} w={46} h={29} t={v} s={15} e={v === 70 ? "alvo" : i < 6 && k === l[1].length - 1 ? "clara" : "normal"} />
              ),
            )}
            <Tx x={352} y={y + 20} a="start" s={13.5} c={i === 6 ? cor.verm : cor.azul} f>
              {l[2]}
            </Tx>
          </Et>
        );
      })}
    </Folha>
  );
}

/* ------------------------------ conferência ------------------------------ */

/** As cinco alternativas de 2025 separadas pelo resto na divisão por 3. */
export function QuemPassa() {
  const col: [string, string, number[], boolean][] = [
    ["resto 1", "1ª coluna, só pares", [292, 295, 301], true],
    ["resto 2", "2ª coluna, só ímpares", [323], false],
    ["resto 0", "3ª coluna, só ímpares", [312], false],
  ];
  return (
    <Folha h={138} t="O resto elimina antes da conta" n={["O zero é par, então ele só pode estar na 1ª coluna, e toda posição dela deixa resto 1 na divisão por 3.", "Divido as cinco alternativas: 323 deixa resto 2 e 312 deixa resto 0. As duas saem. As outras três continuam, e aí sim eu faço a conta."]} r="292, 295 e 301 deixam resto 1 e continuam. 323 deixa resto 2 e 312 deixa resto 0: os dois saem, pois essas colunas só têm ímpares">
      {col.map(([a, b, v, passa], i) => {
        const x0 = [4, 230, 398][i];
        const w = [214, 156, 158][i];
        const m = x0 + w / 2;
        return (
          <g key={a}>
            <rect x={x0} y={8} width={w} height={122} rx={8} fill={passa ? cor.verdeF : cor.papel} stroke={cor.borda} strokeWidth={1.2} />
            <Tx x={m} y={29} s={15}>
              {a}
            </Tx>
            <Tx x={m} y={47} s={12.5} b={400}>
              {b}
            </Tx>
            {v.map((n, k) => {
              const x = m - (v.length * 60) / 2 + k * 60 + 3;
              return (
                <g key={n}>
                  <Caixa x={x} y={58} w={54} h={36} t={n} s={16} e={passa ? "normal" : "clara"} />
                  {!passa && (
                    <Et n={2}>
                      <Traco d={`M${x - 4} 97L${x + 58} 55`} c={cor.verm} e={2} />
                    </Et>
                  )}
                </g>
              );
            })}
            <Et n={2}>
              <Tx x={m} y={119} s={13.5} c={passa ? cor.verde : cor.verm}>
                {passa ? "continuam" : "sai"}
              </Tx>
            </Et>
          </g>
        );
      })}
    </Folha>
  );
}
