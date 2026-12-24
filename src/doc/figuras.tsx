import type { ReactNode } from "react";
import { Arco, Caixa, Chave, Et, Fila, Folha, Forma, Pilula, Pos, Rico, Selo, Seta, Traco, Tx, Visto, cor, type NomeForma } from "./svg";

/* Figuras usadas em mais de uma parte ou que explicam um passo escondido. */

/* ------------------------------ prova ------------------------------ */

export function Prova70() {
  const c = 13.4;
  const X = 154;
  const l: [string, string, number][] = [
    ["Português", "16 questões", 16],
    ["Direito", "30 questões", 30],
    ["Conhecimentos gerais", "24 questões", 24],
  ];
  return (
    <Folha h={164} lisa t="Onde as 7 questões estão dentro das 70" n={["As 7 de Raciocínio Lógico ficam dentro das 24 de conhecimentos gerais. Em 2025 foram da 64 à 70.", "As escuras, a **65** e a **69**, eram de sequência: 2 das 7."]} r="As 70 questões da prova em três blocos: 16 de Português, 30 de Direito e 24 de conhecimentos gerais. As de 64 a 70 são de Raciocínio Lógico, e entre elas a 65 e a 69 eram de sequência em 2025">
      {l.map(([a, b, n], i) => {
        const y = 12 + i * 45;
        return (
          <g key={a}>
            <Tx x={2} y={y + 9} a="start" s={13.5}>
              {a}
            </Tx>
            <Tx x={2} y={y + 25} a="start" s={12} b={400} c={cor.cinza}>
              {b}
            </Tx>
            {Array.from({ length: n }, (_, k) => (
              <rect key={k} x={X + k * c} y={y} width={c} height={24} fill={i === 2 && k >= 17 ? cor.marca : i === 1 ? cor.claro : cor.papel} stroke={cor.tinta} strokeWidth={1.1} />
            ))}
          </g>
        );
      })}
      <Chave x1={X + 17 * c} x2={X + 24 * c} y={134} t="7 de Raciocínio Lógico" />
      <Et n={2}>
        {[18, 22].map((k) => (
          <g key={k}>
            <rect x={X + k * c} y={102} width={c} height={24} fill={cor.tinta} />
            <Tx x={X + (k + 0.5) * c} y={117.5} s={10} c={cor.papel}>
              {47 + k}
            </Tx>
          </g>
        ))}
      </Et>
    </Folha>
  );
}

export function Incidencia() {
  const l: [string, number, number][] = [
    ["2025", 7, 2],
    ["2024, capital", 10, 3],
    ["2024, interior", 10, 2],
    ["2023, capital", 10, 3],
    ["2023, Grande SP", 10, 2],
    ["2021", 10, 3],
    ["2018, interior", 10, 2],
    ["2017", 10, 2],
    ["2015", 10, 2],
    ["2014", 10, 3],
  ];
  const soma = (k: 1 | 2) => l.reduce((a, x) => a + x[k], 0);
  return (
    <Folha h={312} lisa t="Quantas eram de sequência em cada prova" n={["Nenhuma linha ficou sem quadrado escuro: em toda prova caíram pelo menos 2.", `Somando as dez, são **${soma(2)} de ${soma(1)}**. É quase uma em cada quatro.`]} r="Questões de sequência em cada prova, dentro de Raciocínio Lógico: 2 em 2025, 3 e 2 em 2024, 3 e 2 em 2023, 3 em 2021, 2 em 2018, 2 em 2017, 2 em 2015 e 3 em 2014. No total, 24 de 97">
      {l.map(([t, tot, s], i) => {
        const y = 12 + i * 27;
        return (
          <g key={t}>
            {i % 2 === 0 && <rect x={-4} y={y - 4} width={568} height={27} rx={4} fill={cor.claro} />}
            <Tx x={126} y={y + 14.5} a="end" s={13.5} b={400}>
              {t}
            </Tx>
            {Array.from({ length: tot }, (_, k) => (
              <rect key={k} x={140 + k * 31} y={y} width={27} height={19} rx={3} fill={k < s ? cor.tinta : cor.papel} stroke={cor.tinta} strokeWidth={1.3} />
            ))}
            <Tx x={466} y={y + 14.5} a="start" s={13.5}>
              {`${s} de ${tot}`}
            </Tx>
          </g>
        );
      })}
      <Et n={2}>
        <Traco d="M140 285H548" />
        <Tx x={126} y={303} a="end" s={13.5}>
          as dez juntas
        </Tx>
        <Tx x={466} y={303} a="start" s={14.5}>
          {`${soma(2)} de ${soma(1)}`}
        </Tx>
      </Et>
    </Folha>
  );
}

/* ------------------------------ máquinas ------------------------------ */

type Linha = { t: string; v: (string | number)[]; o: string[] };

/**
 * Duas pistas com as mesmas quatro paradas. A ida corre para a direita e a volta corre para a esquerda,
 * de modo que cada operação fica exatamente embaixo daquela que ela desfaz.
 */
export function Esteira({ l, nomes, n, r }: { l: [Linha, Linha]; nomes: [string, string, string, string]; n: string[]; r: string }) {
  const [ida, volta] = l;
  const w = 62;
  const X = (j: number) => 92 + j * 134;
  const meio = (j: number) => X(j) + w + 36;
  const casa = (y: number, v: string | number, j: number, alvo: boolean) => <Caixa key={j} x={X(j)} y={y} w={w} t={v} s={16} e={alvo ? "alvo" : "normal"} />;
  const rotulo = (y: number, t: string) =>
    t.split("|").map((x, j) => (
      <Tx key={x} x={78} y={y + j * 16} a="end" s={13} f>
        {x}
      </Tx>
    ));
  return (
    <Folha h={196} t="A volta desfaz a ida, da última operação para a primeira" n={n} r={r}>
      <Et n={1}>
        {rotulo(44, ida.t)}
        {ida.v.map((v, j) => casa(28, v, j, j === 3))}
        {ida.o.map((o, j) => (
          <g key={j}>
            <Seta x1={X(j) + w + 5} y1={58} x2={X(j + 1) - 3} y2={58} c={cor.verm} />
            <Pilula x={meio(j)} y={38} t={o} />
          </g>
        ))}
      </Et>
      {nomes.map((t, j) => (
        <Tx key={t} x={X(j) + w / 2} y={102} s={12.5} b={400} c={cor.cinza} f>
          {t}
        </Tx>
      ))}
      <Et n={2}>
        {rotulo(146, volta.t)}
        {[...volta.v].reverse().map((v, j) => casa(130, v, j, j === 0))}
        {[...volta.o].reverse().map((o, j) => (
          <g key={j}>
            <Seta x1={X(j + 1) - 5} y1={140} x2={X(j) + w + 3} y2={140} c={cor.verm} />
            <Pilula x={meio(j)} y={161} t={o} />
            <Traco d={`M${meio(j)} 66V132`} tr="2 4" e={1.2} c={cor.cinza} />
          </g>
        ))}
      </Et>
    </Folha>
  );
}

/** Passar por todos ou ir direto. */
export function PassoOuDireto() {
  return (
    <Folha h={226} t="Dois caminhos até o 10º termo" n={["Com “o anterior mais 2” eu preciso de cada termo para achar o seguinte. São 9 pulos até o 10º.", "Com 2n + 3 eu troco o n pela posição, e só. O 9º termo nem foi calculado."]} r="Com a regra em palavras, passo por 7, 9, 11 até chegar ao 23, em 9 pulos. Com a regra em n, a posição 10 leva direto ao 23: 2 vezes 10 dá 20, mais 3 dá 23">
      <Et n={1}>
        <Rico x={4} y={22} s={13.5} f>
          {"regra em palavras: @r{“o anterior mais 2”}"}
        </Rico>
        <Fila t={[5, 7, 9, 11, "…", 21, 23]} s={["+2", "+2", "+2", "+2", "+2", "+2"]} y={62} x={20} w={42} g={36} pos={[1, 2, 3, 4, null, 9, 10]} alvo={[6]} ha={17} />
      </Et>
      <Et n={2}>
        <Traco d="M0 146H560" c={cor.borda} e={1} />
        <Rico x={4} y={170} s={13.5} f>
          {"regra com n: **2n + 3**"}
        </Rico>
        <Pos x={41} y={200} n={10} cheio />
        <Seta x1={56} y1={200} x2={196} y2={200} c={cor.verm} />
        <Pilula x={122} y={200} t="*2" />
        <Caixa x={200} y={180} w={42} t={20} />
        <Seta x1={248} y1={200} x2={482} y2={200} c={cor.verm} />
        <Pilula x={362} y={200} t="+3" />
        <Caixa x={488} y={180} w={42} t={23} e="alvo" />
      </Et>
    </Folha>
  );
}

/* ------------------------------ PA ------------------------------ */

export function TermoZero() {
  return (
    <Folha h={196} t="De onde sai o −1 de 4n − 1" n={["Dou um pulo para trás do 3: 3 − 4 = −1. Essa caixa é tracejada, pois ela não existe na PA. Eu a uso só para contar.", "Saindo do −1, a 4ª caixa fica a @p{4} pulos, o mesmo número da posição. Não preciso tirar 1.", "Saindo do 3, a mesma caixa fica a @p{3} pulos. Aí o “menos 1” é obrigatório. Os dois caminhos dão 15."]} r="Um pulo para trás do 3 dá menos 1, na posição zero. Dali até a 4ª posição são 4 pulos de 4: 4 vezes 4 menos 1 dá 15. Saindo do 3 são 3 pulos: 3 mais 3 vezes 4 também dá 15">
      <Fila t={[3, 7, 11, 15]} s={["+4", "+4", "+4"]} pos={[1, 2, 3, 4]} alvo={[3]} x={180} />
      <Et n={1}>
        <Fila t={[-1]} pos={[0]} vazias={[0]} x={100} />
        <Arco x1={196} x2={124} y={36} t="-4" tracejado />
      </Et>
      <Et n={2}>
        <Chave x1={120} x2={440} y={122} c={cor.verm} t="do −1: 4 * 4 − 1 = 15" />
      </Et>
      <Et n={3}>
        <Chave x1={200} x2={440} y={162} c={cor.verm} t="do 3: 3 + 3 * 4 = 15" />
      </Et>
    </Folha>
  );
}

export function XisTermos() {
  const x = [60, 220, 380];
  return (
    <Folha h={226} t="O x é um degrau da conta, e não a resposta" n={["“Nessa ordem” coloca o **3x** no meio. Por isso eu dobro o 3x, e não um dos outros: 2 * 3x = (x + 1) + (4x + 2).", "A conta deu x = 3. Agora eu troco o x em cada caixa e aparecem os três termos.", "A pergunta era a razão: 9 − 4 = @r{5}. Quem para no x marca 3."]} r="As caixas x mais 1, 3x e 4x mais 2 viram 4, 9 e 14 quando x vale 3. A razão é 5">
      {["x + 1", "3x", "4x + 2"].map((t, i) => (
        <Caixa key={t} x={x[i]} y={38} w={110} t={t} e={i === 1 ? "alvo" : "normal"} />
      ))}
      <Arco x1={176} x2={214} y={58} h={12} t="+r" />
      <Arco x1={336} x2={374} y={58} h={12} t="+r" />
      <Tx x={275} y={26} s={12.5} b={400} f>
        o do meio
      </Tx>
      <Et n={2}>
        {["3 + 1", "3 * 3", "4 * 3 + 2"].map((t, i) => (
          <g key={t}>
            <Seta x1={x[i] + 55} y1={84} x2={x[i] + 55} y2={140} />
            <Tx x={x[i] + 55} y={114} s={13.5} f>
              {t}
            </Tx>
            <Caixa x={x[i]} y={144} w={110} t={[4, 9, 14][i]} />
          </g>
        ))}
        <Tx x={516} y={112} s={13} f>
          x = 3
        </Tx>
      </Et>
      <Et n={3}>
        <Arco x1={116} x2={274} y={190} h={15} t="+5" baixo />
        <Arco x1={278} x2={434} y={190} h={15} t="+5" baixo />
      </Et>
    </Folha>
  );
}

export function NivelaImpar() {
  const u = 8;
  const base = 188;
  const v = [4, 7, 10, 13, 16];
  const lin = base - 10 * u;
  const X = (i: number) => 90 + i * 84;
  const sobra = (i: number, k: string) => (
    <g key={k}>
      <rect x={X(i)} y={base - v[i] * u} width={44} height={(v[i] - 10) * u} fill={cor.vermF} stroke={cor.verm} strokeWidth={1.8} />
      <Tx x={X(i) + 22} y={(base - v[i] * u + lin) / 2 + 5} s={13} c={cor.verm}>
        {`+${v[i] - 10}`}
      </Tx>
      <rect x={X(4 - i)} y={lin} width={44} height={(10 - v[4 - i]) * u} fill={cor.vermF} stroke={cor.verm} strokeWidth={1.8} strokeDasharray="5 4" />
      <Tx x={X(4 - i) + 22} y={lin + ((10 - v[4 - i]) * u) / 2 + 5} s={13} c={cor.verm}>
        {`-${10 - v[4 - i]}`}
      </Tx>
    </g>
  );
  return (
    <Folha h={218} t="Com quantidade ímpar, tudo se nivela pelo termo do meio" n={["Traço a altura do termo do meio, o 10. O 16 tem 6 a mais e o 4 tem 6 a menos: um completa o outro.", "Com o 13 e o 7 acontece o mesmo, agora com 3.", "O 10 não precisou de par. Ficam cinco colunas de 10, e a soma é 5 * 10 = 50."]} r="Colunas 4, 7, 10, 13 e 16. O que passa do 10 completa o que falta, e viram cinco colunas de 10">
      {v.map((n, i) => (
        <g key={n}>
          <rect x={X(i)} y={base - Math.min(n, 10) * u} width={44} height={Math.min(n, 10) * u} fill={i === 2 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.7} />
          <Tx x={X(i) + 22} y={208} s={16} f>
            {n}
          </Tx>
        </g>
      ))}
      <Et n={1}>
        {sobra(4, "a")}
        <Traco d={`M${X(4) + 22} ${base - 16 * u - 4}Q280 -34 ${X(0) + 22} ${lin - 6}`} c={cor.verm} e={1.7} />
        <path d={`M${X(0) + 22} ${lin - 3}l-2.5 -9l8.5 3.4z`} fill={cor.verm} />
      </Et>
      <Et n={2}>
        {sobra(3, "b")}
        <Traco d={`M${X(3) + 22} ${base - 13 * u - 4}Q280 36 ${X(1) + 22} ${lin - 6}`} c={cor.verm} e={1.7} />
        <path d={`M${X(1) + 22} ${lin - 3}l-1 -9.4l8 4.8z`} fill={cor.verm} />
      </Et>
      <Traco d={`M72 ${lin}H496`} tr="5 4" />
      <Tx x={504} y={lin + 5} a="start" s={14} f>
        10
      </Tx>
      <Traco d={`M72 ${base}H496`} e={2.2} />
    </Folha>
  );
}

export function Acumula() {
  const u = 6.6;
  const base = 164;
  const t = [5, 7, 9];
  return (
    <Folha h={206} t="Cada S guarda tudo o que veio antes" n={["O S_2 vale 12 porque tem o 5 e o 7. Ele não é o 2º termo.", "Para achar um termo só, tiro o acumulado anterior: o pedaço amarelo é o que entrou por último.", "A sequência de verdade é a dos amarelos: 5, 7, 9. É ela que tem a razão, @r{2}."]} r="S1 tem só o 5. S2 tem o 5 e o 7, total 12. S3 tem o 5, o 7 e o 9, total 21. A diferença entre dois acumulados é o termo novo">
      {[1, 2, 3].map((n, i) => {
        let y = base;
        const x = 22 + i * 186;
        const tot = t.slice(0, n).reduce((a, b) => a + b, 0);
        const ant = tot - t[n - 1];
        return (
          <g key={n}>
            {t.slice(0, n).map((v, k) => {
              y -= v * u;
              return (
                <g key={k}>
                  <rect x={x + 2.4} y={y} width={74} height={v * u} fill={cor.sombra} />
                  <rect x={x} y={y} width={74} height={v * u} fill={k === n - 1 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.7} />
                  <Tx x={x + 37} y={y + (v * u) / 2 + 5} s={16}>
                    {v}
                  </Tx>
                </g>
              );
            })}
            <Rico x={x + 37} y={188} s={15} a="middle" f>
              {`**S_${n} = ${tot}**`}
            </Rico>
            <Et n={2}>
              <Rico x={x + 83} y={y + (t[n - 1] * u) / 2 + 5} s={13} f>
                {n === 1 ? "@r{a_1 = 5}" : `@r{a_${n} = ${tot} - ${ant}}`}
              </Rico>
            </Et>
            {n > 1 && (
              <Rico x={x + 83} y={base - (ant * u) / 2 + 5} s={12.5} c={cor.cinza} f>
                {`já era S_${n - 1} = ${ant}`}
              </Rico>
            )}
          </g>
        );
      })}
      <Traco d={`M10 ${base}H548`} e={2.2} />
    </Folha>
  );
}

export function TermosComuns() {
  const x = (v: number) => 38 + v * 14.4;
  const A = Array.from({ length: 12 }, (_, i) => 2 + 3 * i);
  const B = Array.from({ length: 9 }, (_, i) => 3 + 4 * i);
  const comum = [11, 23, 35];
  return (
    <Folha h={172} t="Onde as duas PAs pisam no mesmo número" n={["Escrevo as duas na mesma reta. A anda de @r{3 em 3} e B anda de @r{4 em 4}. O primeiro número com bolinha dos dois lados é o 11.", "Do 11 em diante, 4 pulos de A valem 4 * 3 = 12, e 3 pulos de B valem 3 * 4 = 12. Só aí elas empatam de novo.", "Os comuns formam outra PA: 11, 23, 35, …, de razão @r{12}, o MMC de 3 e 4."]} r="Na reta, os termos 2, 5, 8 e os termos 3, 7, 11 coincidem em 11, 23 e 35, de 12 em 12">
      {comum.map((v) => (
        <rect key={v} x={x(v) - 12} y={42} width={24} height={112} rx={6} fill={cor.marca} />
      ))}
      <Traco d="M24 98H552" e={2} />
      {Array.from({ length: 35 }, (_, i) => (
        <Traco key={i} d={`M${x(i + 1)} 94v8`} e={0.9} />
      ))}
      {A.map((v) => (
        <g key={v}>
          <circle cx={x(v)} cy={78} r={5.4} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.8} />
          <Tx x={x(v)} y={62} s={12.5} b={comum.includes(v) ? 600 : 400}>
            {v}
          </Tx>
        </g>
      ))}
      {B.map((v) => (
        <g key={v}>
          <circle cx={x(v)} cy={118} r={5.4} fill={cor.tinta} />
          <Tx x={x(v)} y={143} s={12.5} b={comum.includes(v) ? 600 : 400}>
            {v}
          </Tx>
        </g>
      ))}
      <Tx x={10} y={83} s={15} f>
        A
      </Tx>
      <Tx x={10} y={123} s={15} f>
        B
      </Tx>
      <Et n={2}>
        <Arco x1={x(11) + 3} x2={x(23) - 3} y={38} h={16} t="+12" />
        <Arco x1={x(23) + 3} x2={x(35) - 3} y={38} h={16} t="+12" />
      </Et>
    </Folha>
  );
}

/* ------------------------------ PG ------------------------------ */

export function SomaOuProduto() {
  return (
    <Folha h={274} t="Pulos que somam eu divido. Pulos que multiplicam, não" n={["Na PA, 5 pulos iguais juntaram 25. Reparto: 25 ÷ 5 = @r{5} para cada um.", "Na PG, 3 pulos juntos multiplicaram por 27. Repartir daria 9, e 9 * 9 * 9 = 729. Não serve.", "Eu procuro o número que, usado 3 vezes na multiplicação, dá 27. É o @r{3}."]} r="Na PA, cinco pulos de 5 somam 25. Na PG, três pulos de vezes 3 multiplicam por 27">
      <Et n={1}>
        <Tx x={34} y={65} s={18} f>
          PA
        </Tx>
        <Fila t={[11, 16, 21, 26, 31, 36]} s={Array(5).fill("+5")} x={78} y={40} w={42} g={38} pos={false} ha={16} vazias={[1, 2, 3, 4]} />
        <Chave x1={100} x2={498} y={92} c={cor.verm} t="36 − 11 = 25, repartido em 5 pulos" />
      </Et>
      <Et n={2}>
        <Traco d="M0 134H560" c={cor.borda} e={1} />
        <Tx x={34} y={199} s={18} f>
          PG
        </Tx>
        <Fila t={[6, "", "", 162]} x={78} y={174} w={42} g={91.3} pos={false} vazias={[1, 2]} />
        <Chave x1={100} x2={498} y={226} c={cor.verm} t="162 ÷ 6 = 27, multiplicado em 3 pulos" />
      </Et>
      <Et n={3}>
        <Fila t={[6, 18, 54, 162]} s={Array(3).fill("*3")} x={78} y={174} w={42} g={91.3} pos={false} ha={16} vazias={[1, 2]} />
      </Et>
    </Folha>
  );
}

export function TermoSeguinte() {
  return (
    <Folha h={176} t="Por que a soma usa expoente n, e não n − 1" n={["Eu somei 5 termos, do 3 ao 48. O 48 é o 5º e está a @p{4} pulos do 3.", "Na subtração sobrou o 96, que vem depois do último somado. Ele é o 6º e está a @p{5} pulos: o mesmo número da quantidade de termos."]} r="Somei 5 termos, de 3 a 48. O termo seguinte é 96, com 5 pulos: 3 vezes 2 à quinta">
      <Fila t={[3, 6, 12, 24, 48]} s={Array(4).fill("*2")} x={60} />
      <Chave x1={60} x2={380} y={124} t="os 5 que eu somei" />
      <Et n={2}>
        <Fila t={[96]} pos={[6]} x={460} vazias={[0]} />
        <Arco x1={404} x2={476} y={36} t="*2" />
        <Chave x1={420} x2={540} y={124} c={cor.verm} t="o seguinte" />
        <Rico x={480} y={164} s={15} a="middle" f>
          {"@r{3 * 2^5 = 96}"}
        </Rico>
      </Et>
    </Folha>
  );
}

export function MaisUm() {
  const a = [2, 4, 8, 16, 32];
  const cx = (i: number) => 124 + i * 66;
  return (
    <Folha h={234} t="Tiro o 1, trabalho na PG e devolvo o 1" n={["De 3 para 5, de 5 para 9, de 9 para 17: sempre falta 1 para dobrar. Esse 1 repetido manda tirar 1 de todos.", "Embaixo apareceu a PG 2, 4, 8, 16, 32. Nela o 9º termo é 2 * 2^8 = 512.", "O 512 é da fila de baixo. A pergunta é sobre a de cima, então eu devolvo o 1: 513."]} r="Tirando 1 de 3, 5, 9, 17 e 33 aparecem 2, 4, 8, 16 e 32, uma PG de razão 2. O 9º termo dela é 512, e o da fila dada é 513">
      <Tx x={84} y={45} a="end" s={13} f>
        a fila dada
      </Tx>
      <Fila t={[3, 5, 9, 17, 33, "…"]} x={102} y={20} w={44} g={22} pos={false} />
      {a.map((_, i) => (
        <g key={i}>
          <Seta x1={cx(i)} y1={68} x2={cx(i)} y2={118} c={cor.verm} />
          <Pilula x={cx(i)} y={90} t="-1" />
        </g>
      ))}
      <Et n={2}>
        <Tx x={84} y={147} a="end" s={13} f>
          a PG
        </Tx>
        <Fila t={[...a, "…", 512]} x={102} y={122} w={44} g={22} pos={[1, 2, 3, 4, 5, null, 9]} escuras={[0, 1, 2, 3, 4, 6]} fs={16} />
        {[0, 1, 2, 3].map((i) => (
          <Arco key={i} x1={cx(i) + 5} x2={cx(i + 1) - 5} y={194} h={13} t="*2" baixo />
        ))}
      </Et>
      <Et n={3}>
        <Seta x1={cx(6)} y1={118} x2={cx(6)} y2={68} c={cor.verm} />
        <Pilula x={cx(6)} y={95} t="+1" />
        <Caixa x={cx(6) - 22} y={20} w={44} t={513} s={16} e="alvo" />
      </Et>
    </Folha>
  );
}

export function PorDez() {
  const L = ["10", "100", "1 000", "10 000", "100 000", "1 000 000"];
  const f = ["0", "1", "2", "3"];
  return (
    <Folha h={246} lisa t="Em linhas de 4, cada coluna é uma PG de razão 10" n={["Descer uma linha é multiplicar por 10. Isso acrescenta um zero, ou seja, um algarismo.", "“O maior de 6 algarismos” fecha a linha dos 6: **130 000**. O 999 999 é maior, porém não está na sequência.", "“O menor de 7 algarismos” abre a linha seguinte: **1 000 000**. Os dois são vizinhos na fila."]} r="A sequência em linhas de 4. Cada linha é a de cima vezes 10. O último da linha de 6 algarismos é 130 000 e o primeiro da linha de 7 é 1 000 000">
      {L.map((l, i) => (
        <g key={i}>
          {f.map((k, j) => (
            <Caixa key={j} chata x={46 + j * 98} y={10 + i * 38} w={98} h={31} t={j === 0 ? l : l.replace("0", k)} s={14.5} e={i % 2 ? "clara" : "normal"} />
          ))}
          <Tx x={452} y={30 + i * 38} a="start" s={13} c={cor.azul} b={i > 3 ? 600 : 400}>
            {`${i + 2} algarismos`}
          </Tx>
          {i < 5 && (
            <>
              <Traco d={`M42 ${33 + i * 38}H28V${57 + i * 38}`} c={cor.verm} e={1.5} />
              <Seta x1={28} y1={57 + i * 38} x2={44} y2={57 + i * 38} c={cor.verm} e={1.5} />
              <Pilula x={14} y={45 + i * 38} t="*10" s={12} />
            </>
          )}
        </g>
      ))}
      <Et n={2}>
        <Caixa chata x={46 + 3 * 98} y={10 + 4 * 38} w={98} h={31} t="130 000" s={14.5} e="alvo" />
      </Et>
      <Et n={3}>
        <Caixa chata x={46} y={10 + 5 * 38} w={98} h={31} t="1 000 000" s={14.5} e="alvo" />
      </Et>
    </Folha>
  );
}

/* ------------------------------ outras ------------------------------ */

/** O termo distante é o primeiro mais todas as diferenças do caminho. */
export function TodasDiferencas({
  t = [3, 5, 8, 12],
  s = ["+2", "+3", "+4"],
  ult = "+20",
  pos = 20,
  valor = "212",
  soma = "19 diferenças: 2 + 3 + 4 + … + 20 = 209",
  n = ["Da 1ª à 20ª caixa há 19 vãos, então são 19 diferenças. A 20ª diferença já levaria ao 21º termo.", "As diferenças formam uma PA que começa em 2. A 19ª delas é 2 + 18 * 1 = @r{20}.", "Somo as 19 e junto o 3, que já estava na primeira caixa: 3 + 209 = 212."],
  r = "Do 1º ao 20º termo há 19 diferenças: 2, 3, 4, até 20. O 20º é o 3 mais todas elas, 212",
}: {
  t?: number[];
  s?: string[];
  ult?: string;
  pos?: number;
  valor?: string;
  soma?: string;
  n?: string[];
  r?: string;
}) {
  return (
    <Folha h={166} t={`Do 1º ao ${pos}º termo, eu junto todas as diferenças`} n={n} r={r}>
      <Fila t={[...t, "…", valor]} s={[...s, null, null]} pos={[1, 2, 3, 4, null, pos]} alvo={[5]} w={50} g={34} x={45} y={42} fs={16} rev={{ 5: 3 }} />
      <Et n={2}>
        <Arco x1={410} x2={486} y={38} t={ult} />
      </Et>
      <Et n={3}>
        <Chave x1={70} x2={490} y={128} c={cor.verm} t={soma} />
      </Et>
    </Folha>
  );
}

export function SomaAlgarismos() {
  const t = [13, 17, 25, 32, 37, 47, 58];
  const p = t.slice(0, 6).map((v) => [...String(v)].map(Number));
  return (
    <Folha h={152} t="O próprio número diz o tamanho do pulo dele" n={["Embaixo de cada termo eu somo os algarismos: no 13, 1 + 3 = 4.", "Comparo com o pulo que sai dele: é o mesmo número. 13 + 4 = 17, 17 + 8 = 25. A regra serviu para todos.", "No 47, 4 + 7 = 11, e o próximo é 47 + 11 = 58."]} r="Cada pulo é a soma dos algarismos do número de onde ele sai: 13 pula 4, 17 pula 8, 25 pula 7. O 47 pula 11 e chega a 58">
      <Fila t={t} s={p.map(([a, b]) => `+${a + b}`)} es={[2, 2, 2, 2, 2, 3]} pos={false} w={46} g={34} x={17} y={44} alvo={[6]} rev={{ 6: 3 }} />
      {p.map(([a, b], i) => (
        <g key={i}>
          <Traco d={`M${31 + i * 80} 90l5 15M${49 + i * 80} 90l-5 15`} c={cor.verm} e={1.3} />
          <Rico x={40 + i * 80} y={121} s={13} a="middle" f>
            {`@r{${a} + ${b} = ${a + b}}`}
          </Rico>
        </g>
      ))}
      <Tx x={520} y={121} s={12.5} b={400} f>
        próximo
      </Tx>
      <Tx x={240} y={144} s={12} b={400} c={cor.cinza} f>
        a soma de baixo é o pulo de cima
      </Tx>
    </Folha>
  );
}

export function VoltaAlfabeto() {
  return (
    <Folha h={156} t="Passou do Z, a contagem recomeça no A" n={["O X é a 24ª letra. Cinco letras depois, a conta dá 24 + 5 = 29. Só que o alfabeto acaba em 26.", "O que passou de 26 eu conto a partir do A: 29 − 26 = @p{3}, a letra C."]} r="Do X, que é 24, cinco pulos levam a 29. Como o alfabeto acaba em 26, no Z, o 27 é A, o 28 é B e o 29 é C">
      <rect x={280} y={14} width={268} height={134} rx={8} fill={cor.azulF} />
      <Traco d="M280 14V148" c={cor.azul} e={2.4} />
      <Fila t={["X", "Y", "Z", "A", "B", "C"]} s={Array(5).fill("+1")} pos={[24, 25, 26, 27, 28, 29]} alvo={[5]} y={42} />
      <Tx x={270} y={140} a="end" s={12.5} f>
        o alfabeto acaba no Z
      </Tx>
      <Et n={2}>
        {[1, 2, 3].map((n, i) => (
          <Tx key={n} x={324 + i * 80} y={140} s={12.5} c={cor.azul}>
            {`${26 + n} - 26 = ${n}`}
          </Tx>
        ))}
      </Et>
    </Folha>
  );
}

export function BlocosMaisResto() {
  const f: NomeForma[] = ["tri", "cir", "tri", "qua"];
  const bloco = (x: number, ate: number, nums: [number, number], k: string) => (
    <g key={k}>
      {f.map((n, i) => (
        <g key={i} opacity={i < ate ? 1 : 0.22}>
          <Caixa chata x={x + i * 30} y={16} w={30} h={34} e={n === "tri" && i < ate ? "alvo" : "normal"} />
          <Forma n={n} x={x + 15 + i * 30} y={33} r={8.5} />
          {n === "tri" && i < ate && (
            <Tx x={x + 15 + i * 30} y={65} s={12.5} f>
              {nums[i / 2]}
            </Tx>
          )}
        </g>
      ))}
    </g>
  );
  return (
    <Folha h={112} t="Conto os blocos inteiros e depois o pedaço" n={["Numero só os triângulos. Cada bloco completo tem 2, e 12 blocos dão 24.", "No pedaço que sobrou eu olho figura por figura: triângulo e círculo. Entra só mais 1, e o total é 25.", "Se o resto fosse 3, entrariam dois triângulos. Por isso eu não divido o resto no meio: eu olho."]} r="Doze blocos com dois triângulos cada, 24, e um resto de duas figuras com mais um triângulo">
      {bloco(6, 4, [1, 2], "a")}
      {bloco(138, 4, [3, 4], "b")}
      <Tx x={278} y={40} s={20} f>
        …
      </Tx>
      {bloco(298, 4, [23, 24], "c")}
      <Chave x1={6} x2={418} y={76} t="12 blocos: 12 * 2 = 24 triângulos" />
      <Et n={2}>
        {bloco(434, 2, [25, 26], "d")}
        <Chave x1={434} x2={494} y={76} t="resto 2: mais 1" c={cor.verm} />
      </Et>
    </Folha>
  );
}

/** Quadro 2 por 2 com casas pintadas. */
function Quadro2({ x, y, c = 26, p }: { x: number; y: number; c?: number; p: number[] }) {
  const lugar = [[0, 0], [1, 0], [1, 1], [0, 1]];
  return (
    <g>
      {lugar.map(([a, b], i) => (
        <rect key={i} x={x + a * c} y={y + b * c} width={c} height={c} fill={p.includes(i) ? cor.tinta : cor.papel} stroke={cor.tinta} strokeWidth={1.5} />
      ))}
    </g>
  );
}

export function CicloQuadros() {
  return (
    <Folha h={136} t="A casa pintada anda, e a 5ª figura repete a 1ª" r="Quatro quadros. A casa pintada anda: canto de cima à esquerda, de cima à direita, de baixo à direita, de baixo à esquerda. A 5ª figura repete a 1ª">
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Quadro2 x={30 + i * 106} y={16} c={29} p={[i]} />
          <Pos x={59 + i * 106} y={92} n={i + 1} />
          <Tx x={59 + i * 106} y={122} s={12.5} b={400} c={cor.azul} f>
            {i === 3 ? "resto 0" : `resto ${i + 1}`}
          </Tx>
          <Seta x1={94 + i * 106} y1={45} x2={128 + i * 106} y2={45} e={1.4} />
        </g>
      ))}
      <g opacity={0.4}>
        <Quadro2 x={454} y={16} c={29} p={[0]} />
      </g>
      <Pos x={483} y={92} n={5} />
      <Tx x={483} y={122} s={12.5} b={400} c={cor.azul} f>
        igual à 1ª
      </Tx>
      <Tx x={538} y={50} s={20} f>
        …
      </Tx>
    </Folha>
  );
}

export function SobrepoeQuadros() {
  return (
    <Folha h={122} t="Sobrepor é juntar as marcas no mesmo quadro" n={["Passo para um quadro vazio a marca da 21ª, que é igual à 1ª: canto de cima, à esquerda.", "Passo a marca da 38ª, igual à 2ª: canto de cima, à direita. Nada se apaga, e as duas ficam."]} r="A 21ª é igual à 1ª, a 38ª é igual à 2ª. Sobrepostas, ficam pintadas as duas casas de cima">
      <Quadro2 x={60} y={14} c={32} p={[0]} />
      <Tx x={92} y={100} s={13} f>
        21ª, igual à 1ª
      </Tx>
      <Tx x={174} y={52} s={22} f>
        +
      </Tx>
      <Quadro2 x={226} y={14} c={32} p={[1]} />
      <Tx x={258} y={100} s={13} f>
        38ª, igual à 2ª
      </Tx>
      <Tx x={342} y={52} s={22} f>
        =
      </Tx>
      <Quadro2 x={396} y={14} c={32} p={[]} />
      <Et n={1}>
        <rect x={396} y={14} width={32} height={32} fill={cor.tinta} stroke={cor.tinta} strokeWidth={1.5} />
        <Selo x={412} y={30} n={1} />
      </Et>
      <Et n={2}>
        <rect x={428} y={14} width={32} height={32} fill={cor.tinta} stroke={cor.papel} strokeWidth={1} />
        <Selo x={444} y={30} n={2} />
      </Et>
      <Tx x={428} y={100} s={13} f>
        as duas marcas ficam
      </Tx>
    </Folha>
  );
}

/* ------------------------------ leitura ------------------------------ */

export function Limites() {
  const painel = (x: number, y: number, t: string, dir: 1 | -1, entra: boolean) => {
    const c = x + 130;
    return (
      <g key={t}>
        <rect x={x} y={y} width={260} height={112} rx={8} fill={cor.papel} stroke={cor.borda} strokeWidth={1.2} />
        <Tx x={c} y={y + 21} s={14.5}>
          {t}
        </Tx>
        <Traco d={`M${x + 16} ${y + 48}H${x + 244}`} e={1.3} />
        <Seta x1={c} y1={y + 48} x2={c + dir * 112} y2={y + 48} e={5} c={cor.azul} />
        <circle cx={c} cy={y + 48} r={7.5} fill={entra ? cor.azul : cor.papel} stroke={cor.azul} strokeWidth={2.6} />
        {[-1, 0, 1].map((k) => {
          const serve = k === 0 ? entra : k === dir;
          return (
            <g key={k}>
              {k !== 0 && <Traco d={`M${c + k * 72} ${y + 42}v12`} e={1.2} />}
              <Tx x={c + k * 72} y={y + 74} s={14} b={k === 0 ? 600 : 400}>
                {100 + k}
              </Tx>
              <Et n={k === 0 ? 2 : 1}>
                <Visto x={c + k * 72} y={y + 94} ok={serve} r={8} />
              </Et>
            </g>
          );
        })}
      </g>
    );
  };
  return (
    <Folha h={256} t="O próprio 100 entra ou não entra?" n={["Eu testo três números: o 99, o 100 e o 101. O 99 e o 101 só mostram para que lado a seta vai.", "Quem decide é o do meio. **“Maior que”** e **“menor que”** deixam o 100 de fora. **“Pelo menos”** e **“no máximo”** deixam o 100 entrar."]} r="Maior que 100: bolinha vazia no 100, só o 101 serve. Pelo menos 100: bolinha cheia, 100 e 101 servem. Menor que 100: vazia, só o 99 serve. No máximo 100: cheia, 99 e 100 servem">
      {painel(10, 10, "maior que 100", 1, false)}
      {painel(290, 10, "pelo menos 100", 1, true)}
      {painel(10, 134, "menor que 100", -1, false)}
      {painel(290, 134, "no máximo 100", -1, true)}
    </Folha>
  );
}

export function Quadro() {
  const col: [string, string, string][] = [
    ["soma sempre o mesmo", "PA", "3, 7, 11, 15, …"],
    ["multiplica pelo mesmo", "PG", "3, 6, 12, 24, …"],
  ];
  const lin: [string, string, [string, string], [string, string]][] = [
    ["um termo", "“no 8º mês”", ["a_1 + 7 * r", "3 + 7 * 4 = 31"], ["a_1 * q^7", "3 * 2^7 = 384"]],
    ["uma posição", "“em que mês?”", ["distância ÷ r, mais 1", "28 ÷ 4 = 7, e 7 + 1 = 8º"], ["conto as divisões, mais 1", "384 ÷ 3 = 2^7, e 7 + 1 = 8º"]],
    ["tudo junto", "“ao todo”", ["(a_1 + a_n) * n ÷ 2", "(3 + 31) * 8 ÷ 2 = 136"], ["a_1 * (q^n - 1) ÷ (q - 1)", "3 * (2^8 - 1) ÷ 1 = 765"]],
  ];
  const w = 208;
  return (
    <Folha h={304} lisa t="Duas perguntas, um cruzamento" n={["Primeiro a coluna: o que acontece em cada pulo? “Aumenta 4” é PA. “Dobra” é PG.", "Depois a linha: o que ele quer? Eu sublinho a palavra e marco “um termo”, “uma posição” ou “tudo junto”.", "A conta está no cruzamento. Em cinza, a mesma fila do topo resolvida até o 8º termo."]} r="Quadro com duas perguntas. Na coluna, o que acontece em cada pulo. Na linha, o que o enunciado quer. O cruzamento dá a conta, com um exemplo de PA de razão 4 e outro de PG de razão 2">
      <Et n={1}>
        {col.map(([a, b, c], j) => (
          <g key={a}>
            <rect x={140 + j * w} y={8} width={w} height={72} fill={cor.marca} stroke={cor.tinta} strokeWidth={1.5} />
            <Tx x={140 + (j + 0.5) * w} y={27} s={13} b={400}>
              {a}
            </Tx>
            <Tx x={140 + (j + 0.5) * w} y={49} s={19}>
              {b}
            </Tx>
            <Tx x={140 + (j + 0.5) * w} y={69} s={13} b={400}>
              {c}
            </Tx>
          </g>
        ))}
        <Selo x={150} y={18} n={1} />
      </Et>
      {lin.map(([a, b, c, d], i) => {
        const y = 80 + i * 72;
        return (
          <g key={a}>
            <Et n={2}>
              <rect x={4} y={y} width={136} height={72} fill={cor.claro} stroke={cor.tinta} strokeWidth={1.5} />
              <Tx x={72} y={y + 32} s={15}>
                {a}
              </Tx>
              <Tx x={72} y={y + 52} s={13} b={400}>
                {b}
              </Tx>
              {i === 0 && <Selo x={14} y={y + 10} n={2} />}
            </Et>
            <Et n={3}>
              {[c, d].map(([t, ex], j) => (
                <g key={j}>
                  <rect x={140 + j * w} y={y} width={w} height={72} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.5} />
                  <Rico x={140 + (j + 0.5) * w} y={y + 32} s={t.length > 21 ? 14.5 : 16} a="middle">
                    {`**${t.replace(/\*/g, "×")}**`}
                  </Rico>
                  <Tx x={140 + (j + 0.5) * w} y={y + 55} s={13} b={400} c={cor.cinza}>
                    {ex}
                  </Tx>
                  {i === 0 && j === 0 && <Selo x={150} y={y + 10} n={3} />}
                </g>
              ))}
            </Et>
          </g>
        );
      })}
    </Folha>
  );
}

export function DoFim() {
  return (
    <Folha h={164} t="Contando do fim: o próprio último já ocupa uma vaga" n={["A sequência tem 21 termos, então o **último** é o 21º. O **penúltimo** fica 1 antes dele: 21 − 1 = @p{20}.", "O **antepenúltimo** é o terceiro de trás para a frente, porém fica só a 2 casas do último: 21 − 2 = @p{19}. Tirar 3 cairia no 18º."]} r="Em uma sequência de 21 termos, o último é o 21º, o penúltimo é o 20º e o antepenúltimo é o 19º">
      <Fila t={["…", 50, 49, 48, 8]} pos={[null, 18, 19, 20, 21]} x={34} y={44} w={50} g={62} alvo={[2]} />
      {["antepenúltimo", "penúltimo", "último"].map((t, i) => (
        <g key={t}>
          <Tx x={283 + i * 112} y={136} s={13} f>
            {t}
          </Tx>
          <Tx x={283 + i * 112} y={154} s={12.5} b={400} c={cor.azul} f>
            {i === 2 ? "21" : `21 - ${2 - i}`}
          </Tx>
        </g>
      ))}
      <Et n={1}>
        <Arco x1={503} x2={399} y={40} h={16} t="-1" c={cor.azul} />
      </Et>
      <Et n={2}>
        <Arco x1={391} x2={287} y={40} h={16} t="-1" c={cor.azul} />
      </Et>
    </Folha>
  );
}

/* ------------------------------ questões novas ------------------------------ */

/** Quadro 3 por 3 com o centro preto. Lugares de 0 a 8, da esquerda para a direita e de cima para baixo. */
export function Quadro3({ x, y, c = 18, p }: { x: number; y: number; c?: number; p: number[] }) {
  return (
    <g>
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={x + (i % 3) * c} y={y + Math.floor(i / 3) * c} width={c} height={c} fill={i === 4 ? cor.tinta : cor.papel} stroke={cor.tinta} strokeWidth={1.1} />
      ))}
      {p.map((i) => (
        <Forma key={i} n="pau" x={x + ((i % 3) + 0.5) * c} y={y + (Math.floor(i / 3) + 0.5) * c} r={c * 0.38} />
      ))}
    </g>
  );
}

const PAUS = [0, 2, 8, 6, 1, 5, 7, 3];

export function OitoPaus() {
  const alt = [[1, 6, 8], [0, 3, 5], [1, 3, 8], [0, 3, 8], [1, 6, 7]];
  return (
    <Folha h={182} lisa r="Oito quadros com um símbolo de paus que muda de casa: primeiro os quatro cantos, depois o meio de cada lado. Embaixo, as cinco alternativas">
      {PAUS.map((p, i) => (
        <g key={i}>
          <Quadro3 x={4 + i * 70} y={10} p={[p]} />
          <Tx x={31 + i * 70} y={82} s={12} b={400}>
            {i + 1}
          </Tx>
        </g>
      ))}
      {alt.map((p, i) => (
        <g key={i}>
          <Tx x={26 + i * 112} y={146} s={13.5}>
            {`(${"ABCDE"[i]})`}
          </Tx>
          <Quadro3 x={44 + i * 112} y={110} c={20} p={p} />
        </g>
      ))}
    </Folha>
  );
}

export function SobrepoePaus() {
  const it: [string, string, number][] = [
    ["109ª", "resto 5: igual à 5", 1],
    ["131ª", "resto 3: igual à 3", 8],
    ["152ª", "resto 0: igual à 8", 3],
  ];
  return (
    <Folha h={136} t="Cada figura entrega um lugar" n={["Do resto sai qual das 8 figuras é. Resto 0 é a **última** do ciclo, a 8, e não a 1.", "Copio os três lugares para um quadro só: em cima, à esquerda e no canto de baixo à direita."]} r="As figuras 5, 3 e 8 sobrepostas deixam o símbolo em cima, no canto de baixo à direita e à esquerda">
      {it.map(([a, b, p], i) => (
        <g key={a}>
          <Quadro3 x={26 + i * 138} y={12} c={25} p={[p]} />
          <Tx x={63.5 + i * 138} y={108} s={13.5} f>
            {a}
          </Tx>
          <Tx x={63.5 + i * 138} y={126} s={12} b={400} c={i === 2 ? cor.verm : cor.tinta} f>
            {b}
          </Tx>
          <Tx x={132.5 + i * 138} y={56} s={20} f>
            {i < 2 ? "+" : "="}
          </Tx>
        </g>
      ))}
      <Et n={2}>
        <rect x={432} y={6} width={99} height={87} rx={6} fill={cor.marca} />
        <Quadro3 x={444} y={12} c={25} p={[1, 3, 8]} />
        <Tx x={481.5} y={112} s={13.5} f>
          as três juntas
        </Tx>
      </Et>
    </Folha>
  );
}

const NAIPES: NomeForma[] = ["pau", "our", "cop", "esp", "cir", "our", "pau", "cop", "esp", "cir", "pau", "our", "esp", "cop", "cir", "cir", "our", "cop", "esp", "pau"];

export function VinteSimbolos({ alvo, numeros }: { alvo?: number; numeros?: boolean }) {
  return (
    <Folha h={numeros ? 96 : 76} lisa t={numeros ? "Numero os símbolos sem parar de uma figura para a outra" : undefined} n={numeros ? ["Cada figura tem 5 símbolos, então a contagem corre: a 2ª figura começa no 6. O ciclo inteiro tem 20."] : undefined} r="Quatro figuras com cinco símbolos cada: paus, ouros, copas, espadas, círculo; ouros, paus, copas, espadas, círculo; paus, ouros, espadas, copas, círculo; círculo, ouros, copas, espadas, paus">
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <rect x={2 + k * 140} y={6} width={136} height={38} rx={5} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.6} />
          {[0, 1, 2, 3, 4].map((i) => {
            const n = k * 5 + i;
            const x = 18 + k * 140 + i * 26;
            return (
              <g key={i}>
                {n + 1 === alvo && <rect x={x - 12.5} y={8} width={25} height={34} rx={4} fill={cor.marca} />}
                <Forma n={NAIPES[n]} x={x} y={25} r={9.5} />
                {numeros && (
                  <Tx x={x} y={60} s={12.5} c={cor.azul}>
                    {n + 1}
                  </Tx>
                )}
              </g>
            );
          })}
          <Tx x={70 + k * 140} y={numeros ? 82 : 64} s={12.5} b={400}>
            {`Figura ${k + 1}`}
          </Tx>
        </g>
      ))}
    </Folha>
  );
}

function Cadeia({ n, x, y, c }: { n: number; x: number; y: number; c: number }) {
  const out: ReactNode[] = [];
  for (let k = 1; k <= n; k++) {
    const g = Math.floor((k - 1) / 3);
    const t = (k - 1) % 3;
    const X = x + (2 * g + (t ? 1 : 0)) * c;
    const Y = y + (t === 1 ? c : t === 2 ? -c : 0);
    out.push(
      <g key={k}>
        <rect x={X} y={Y} width={c} height={c} fill={t ? cor.papel : "#7d8494"} stroke={cor.tinta} strokeWidth={1.2} />
        {t > 0 && <path d={`M${X} ${Y}l${c} ${c}M${X + c} ${Y}l${-c} ${c}`} stroke={cor.tinta} strokeWidth={1} />}
      </g>,
    );
  }
  return <g>{out}</g>;
}

export function OitoCadeias() {
  const c = 15;
  const col = [1, 2, 2, 3, 4, 4, 5, 6];
  let x = 6;
  return (
    <Folha h={84} lisa r="Oito figuras: cada uma tem uma peça a mais que a anterior, na ordem sombreado, com diagonais embaixo, com diagonais em cima">
      {col.map((w, i) => {
        const X = x;
        x += w * c + 20;
        return (
          <g key={i}>
            <Cadeia n={i + 1} x={X} y={22} c={c} />
            <Tx x={X + (w * c) / 2} y={74} s={12.5} b={400}>
              {`${i + 1}ª`}
            </Tx>
          </g>
        );
      })}
    </Folha>
  );
}

export function GrupoDeTres() {
  const c = 27;
  return (
    <Folha h={156} t="As peças entram de três em três" n={["Uma figura tem uma peça a mais que a anterior. Então a 34ª tem 34 peças: 11 grupos de 3 e 1 peça solta.", "A solta é a primeira de um grupo novo, ou seja, uma **sombreada**.", "Sombreadas: 11 + 1 = 12. Com diagonais: 11 * 2 = 22. A diferença é 22 − 12 = 10."]} r="Cada grupo de três peças tem uma sombreada e duas com diagonais. Em 34 peças há 11 grupos e sobra uma sombreada">
      {[
        [34, "1º grupo"],
        [142, "2º grupo"],
        [306, "11º grupo"],
      ].map(([x, t]) => (
        <g key={t}>
          <Cadeia n={3} x={+x} y={40} c={c} />
          <Tx x={+x + 27} y={114} s={13} f>
            {t}
          </Tx>
        </g>
      ))}
      <Tx x={250} y={58} s={22} f>
        …
      </Tx>
      <Chave x1={34} x2={360} y={124} t="33 peças: 11 sombreadas e 22 com diagonais" />
      <Et n={2}>
        <rect x={434} y={32} width={43} height={43} rx={6} fill={cor.marca} />
        <Cadeia n={1} x={442} y={40} c={c} />
        <Tx x={455.5} y={114} s={13} c={cor.verm} f>
          a 34ª peça
        </Tx>
        <Chave x1={420} x2={491} y={124} c={cor.verm} t="+1 sombreada" />
      </Et>
    </Folha>
  );
}

export function LinhasDeSeis() {
  const L: (null | [string, number[]])[] = [["1ª linha", [1, 4, 7, 8, 11, 14]], ["2ª linha", [19, 22, 25, 26, 29, 32]], ["3ª linha", [37, 40, 43, 44, 47, 50]], null, ["1.852ª linha", [33319, 33322, 33325, 33326, 33329, 33332]]];
  return (
    <Folha h={222} t="Quem abre a linha entrega os outros cinco" n={["Em linhas de 6, a primeira coluna sobe @r{18} por linha: 1, 19, 37. O resto da linha é sempre quem abre mais 3, 6, 7, 10 e 13.", "Acho primeiro quem abre: 1 + 1.851 * 18 = 33.319. O 5º da linha é ele mais 10: **33.329**."]} r="Linhas de 6. A primeira coluna sobe 18 por linha. Na linha 1852, o quinto número é 33329">
      {["", "+3", "+6", "+7", "+10", "+13"].map((t, i) =>
        t ? (
          <Pilula key={i} x={162 + i * 70} y={18} t={t} />
        ) : (
          <Tx key={i} x={162} y={23} s={13} f>
            abre
          </Tx>
        ),
      )}
      {L.map((l, i) => {
        const y = 34 + i * 36;
        return l ? (
          <Et key={i} n={i === 4 ? 2 : 1}>
            <Tx x={112} y={y + 20} a="end" s={13} b={400} f>
              {l[0]}
            </Tx>
            {l[1].map((n, k) => (
              <Caixa key={k} chata x={127 + k * 70} y={y} w={70} h={31} t={n} s={14.5} e={n === 33329 ? "alvo" : k === 0 ? "clara" : "normal"} />
            ))}
          </Et>
        ) : (
          <Tx key={i} x={337} y={y + 18} s={18} f>
            …
          </Tx>
        );
      })}
    </Folha>
  );
}

export function DuasFilasPara() {
  return (
    <Folha h={308} t="As duas filas andam para trás de jeitos diferentes" n={["Separo as posições. Nas pares os dois que eu tenho são 31 e 39: razão @r{8}. Voltando, 31 − 8 = 23 e 23 − 8 = 15.", "Nas ímpares, do 129 para o 513 a diferença não ajuda. Tiro 1 de cada um: 128 e 512, uma PG de razão @r{4}.", "Volto dividindo por 4 na fila escura, 128, 32, 8, 2, e só no fim devolvo o 1: o primeiro é 3."]} r="Fila das posições pares: 15, 23, 31, 39, 47, de 8 em 8. Fila das ímpares: 3, 9, 33, 129, 513, que são 2, 8, 32, 128 e 512 mais 1">
      <Tx x={88} y={65} a="end" s={13} f>
        pares
      </Tx>
      <Fila t={[15, 23, 31, 39, 47]} s={Array(4).fill("+8")} pos={[2, 4, 6, 8, 10]} x={106} y={40} w={52} g={36} vazias={[1]} alvo={[0]} ha={15} />
      <Tx x={88} y={171} a="end" s={13} f>
        ímpares
      </Tx>
      <Fila t={[3, 9, 33, 129, 513]} pos={false} x={106} y={146} w={52} g={36} vazias={[1, 2]} alvo={[0]} />
      <Et n={2}>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <Seta x1={132 + i * 88} y1={191} x2={132 + i * 88} y2={222} c={cor.verm} />
            <Pilula x={148 + i * 88} y={205} t="-1" s={12} />
          </g>
        ))}
        <Tx x={88} y={248} a="end" s={13} f>
          menos 1
        </Tx>
        <Fila t={[2, 8, 32, 128, 512]} pos={[1, 3, 5, 7, 9]} x={106} y={226} w={52} g={36} h={36} escuras={[0, 1, 2, 3, 4]} />
        {[0, 1, 2, 3].map((i) => (
          <Pilula key={i} x={176 + i * 88} y={244} t="*4" s={12.5} />
        ))}
      </Et>
    </Folha>
  );
}
