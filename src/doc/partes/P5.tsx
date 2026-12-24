import { emblemas } from "../emblemas";
import { BlocosMaisResto, CicloQuadros, SobrepoeQuadros, VoltaAlfabeto } from "../figuras";
import { Alfabeto, CasasDecimais, CemDiasAtras, ContornoConta, IniciaisMeses, PalavrasEmEscada, PecasAndando, TotalMenos, Triangulos, UltimoAlgarismo } from "../figurasFigurais";
import { BlocoCresce, GiraOuEspelha, VaiVolta } from "../figurasNovas";
import { EmLinhas } from "../figurasPadroes";
import { LetraNumero, SomaFixa } from "../figurasRevisao";
import { MexaPecas } from "../mexer";
import { Arco, Caixa, Chave, Et, Fila, Folha, Forma, Pilula, Pos, Seta, Tx, cor, type NomeForma } from "../svg";
import { Conta, Dupla, Ex, Fig, P, Parte, Sec, Tab, Trechos } from "../texto";

const CICLO: NomeForma[] = ["tri", "cir", "qua", "los"];

/* ---------------------------- figuras ---------------------------- */

function Blocos() {
  const c = 31;
  const bloco = (x: number, ini: number, alvo?: number, resto?: boolean) => (
    <g>
      <rect x={x + 2.6} y={33} width={4 * c} height={58} rx={5} fill={resto ? "none" : cor.sombra} />
      <rect x={x} y={30} width={4 * c} height={58} rx={5} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.7} strokeDasharray={resto ? "5 4" : undefined} />
      {CICLO.map((n, i) => {
        const p = ini + i;
        const fora = resto && alvo != null && p > alvo;
        return (
          <g key={i} opacity={fora ? 0.25 : 1}>
            {p === alvo && <rect x={x + 1.5 + i * c} y={32} width={c - 3} height={54} rx={4} fill={cor.marca} />}
            <Forma n={n} x={x + c / 2 + i * c} y={51} r={9.5} />
            <Tx x={x + c / 2 + i * c} y={80} s={12.5} c={cor.azul}>
              {p}
            </Tx>
          </g>
        );
      })}
    </g>
  );
  return (
    <Folha h={132} t="50 figuras em blocos de 4" n={["Corto a fila em blocos de 4. Cada bloco fecha em um múltiplo de 4: 4, 8, …, 48.", "50 ÷ 4 = 12: até a @p{48ª} os 12 blocos fecharam. A 49 abre um bloco novo.", "O resto 2 manda andar @r{2 figuras} nesse bloco: triângulo, **círculo**. As apagadas ainda não foram usadas."]} r="Blocos de 4 figuras. Depois de 12 blocos completos, a 48ª, a 49ª é triângulo e a 50ª é círculo">
      {bloco(4, 1)}
      {bloco(138, 5)}
      <Tx x={280} y={62} s={20} f>
        …
      </Tx>
      <Et n={2}>
        {bloco(298, 45)}
        <Chave x1={6} x2={420} y={98} t="12 blocos completos: 48 figuras" />
      </Et>
      <Et n={3}>
        {bloco(432, 49, 50, true)}
        <Arco x1={436} x2={446} y={27} h={5} />
        <Arco x1={451} x2={477} y={27} h={9} />
        <Chave x1={434} x2={492} y={98} t="resto 2" c={cor.verm} />
      </Et>
    </Folha>
  );
}

function Roda() {
  const cx = 116;
  const cy = 108;
  const R = 66;
  const pos = [0, 1, 2, 3].map((i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 2;
    return [cx + R * Math.cos(a), cy + R * Math.sin(a), Math.cos(a), Math.sin(a)];
  });
  const linhas: [string, string, NomeForma][] = [
    ["49 ÷ 4 = 12, resto 1", "1ª do bloco", "tri"],
    ["50 ÷ 4 = 12, resto 2", "2ª do bloco", "cir"],
    ["51 ÷ 4 = 12, resto 3", "3ª do bloco", "qua"],
    ["52 ÷ 4 = 13, resto 0", "a última do bloco", "los"],
  ];
  return (
    <Folha h={216} t="O resto zero mora na última casa" n={["Ando na roda a partir de cima: resto 1, 2, 3. São a 1ª, a 2ª e a 3ª do bloco.", "Na 4ª casa a divisão dá exata, e o número que aparece é 0, e não 4. Resto zero quer dizer “acabou de **fechar** o bloco”.", "Por isso 52, 48 e 4 caem no losango. Nenhum deles é o triângulo, que é resto 1."]} r="Roda com quatro figuras: resto 1 triângulo, resto 2 círculo, resto 3 quadrado, resto 0 losango">
      <circle cx={cx} cy={cy} r={R} fill={cor.claro} stroke={cor.tinta} strokeWidth={1.7} />
      {[0, 1, 2, 3].map((i) => {
        const a = -Math.PI / 4 + (i * Math.PI) / 2;
        return <Seta key={i} x1={cx + R * Math.cos(a - 0.06)} y1={cy + R * Math.sin(a - 0.06)} x2={cx + R * Math.cos(a + 0.06)} y2={cy + R * Math.sin(a + 0.06)} />;
      })}
      <Tx x={cx} y={cy - 1} s={12} b={400}>
        resto
      </Tx>
      <Tx x={cx} y={cy + 14} s={12} b={400}>
        por 4
      </Tx>
      {pos.map(([x, y, a, b], i) => (
        <Et key={i} n={i === 3 ? 2 : 1}>
          <circle cx={x} cy={y} r={22} fill={i === 3 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.8} />
          <Forma n={CICLO[i]} x={x} y={y} r={11} />
          <Tx x={cx + (R - 33) * a} y={cy + (R - 33) * b + 6} s={17} c={cor.azul}>
            {(i + 1) % 4}
          </Tx>
        </Et>
      ))}
      {linhas.map(([a, b, n], i) => (
        <Et key={a} n={i === 3 ? 2 : 1}>
          {i === 3 && <rect x={226} y={158} width={326} height={34} rx={6} fill={cor.marca} />}
          <Tx x={236} y={48 + i * 44} a="start" s={15} f={i === 3 ? cor.marca : true}>
            {a}
          </Tx>
          <Tx x={404} y={48 + i * 44} a="start" s={13} b={400} f={i === 3 ? cor.marca : true}>
            {b}
          </Tx>
          <Forma n={n} x={534} y={43 + i * 44} r={10} />
        </Et>
      ))}
    </Folha>
  );
}

function FalsoCiclo() {
  const f: NomeForma[] = ["tri", "cir", "tri", "qua", "tri", "cir", "tri", "qua"];
  const X = (i: number) => 58 + i * 57;
  return (
    <Folha h={164} t="O triângulo voltou, porém o bloco não" n={["O triângulo reaparece na 3ª posição. Antes de dizer “bloco de 2”, olho **quem vem depois** dele.", "Depois do 1º triângulo vem círculo; depois do 2º vem quadrado. Não é a mesma continuação, então o bloco ainda não fechou.", "Na 5ª posição volta triângulo **e** volta círculo, triângulo, quadrado. Agora fechou: 4 figuras."]} r="Triângulo, círculo, triângulo, quadrado, e tudo de novo: o bloco tem 4 figuras">
      {f.map((n, i) => (
        <g key={i}>
          <Caixa x={X(i)} y={42} w={46} h={42} e={i === 2 ? "alvo" : "normal"} />
          <Forma n={n} x={X(i) + 23} y={63} r={12} />
          <Pos x={X(i) + 23} y={102} n={i + 1} />
        </g>
      ))}
      <Et n={2}>
        <Seta x1={X(1) + 23} y1={26} x2={X(1) + 23} y2={39} c={cor.verm} />
        <Pilula x={X(1) + 23} y={16} t="depois do 1º" s={12} />
        <Seta x1={X(3) + 23} y1={26} x2={X(3) + 23} y2={39} c={cor.verm} />
        <Pilula x={X(3) + 23} y={16} t="depois do 2º" s={12} />
      </Et>
      <Et n={3}>
        <Chave x1={X(0)} x2={X(3) + 46} y={122} t="bloco inteiro: 4" />
        <Chave x1={X(4)} x2={X(7) + 46} y={122} t="voltou tudo, na mesma ordem" />
      </Et>
    </Folha>
  );
}

function ComecoSolto() {
  return (
    <Folha h={168} t="Descarto o começo antes de dividir" n={["O X e o Y nunca voltam. Eles ficam fora do ciclo, e eu tiro os 2 da posição: 30 − 2 = 28.", "Dentro do ciclo eu **recomeço a contar**: o A da 3ª posição vira o 1º. Os números de baixo são essa contagem nova.", "28 ÷ 3 = 9, resto @r{1}: a 1ª do bloco, **A**. Sem descartar, 30 ÷ 3 daria resto 0 e a letra C."]} r="X e Y não se repetem; depois vem o bloco A, B, C repetido. A contagem dentro do ciclo começa no A">
      <Fila t={["X", "Y", "A", "B", "C", "A", "B", "C", "…"]} x={26} y={16} w={42} g={18} escuras={[0, 1]} />
      <Chave x1={27} x2={127} y={124} t="fora do ciclo: 2" c={cor.verm} />
      <Et n={2}>
        {[1, 2, 3, 4, 5, 6].map((n, i) => (
          <Tx key={n} x={167 + i * 60} y={106} s={13} c={cor.verm} f>
            {`${n}º`}
          </Tx>
        ))}
        <Tx x={522} y={106} s={12} c={cor.verm} f>
          no ciclo
        </Tx>
        <Chave x1={147} x2={307} y={124} t="bloco de 3" />
        <Chave x1={327} x2={487} y={124} t="bloco de 3" />
      </Et>
    </Folha>
  );
}

function SetaGrossa({ x, y, g, c = cor.tinta, k = 1 }: { x: number; y: number; g: number; c?: string; k?: number }) {
  return <path transform={`translate(${x} ${y}) rotate(${g}) scale(${k})`} d="M0 -14L9 -3H4V13H-4V-3H-9Z" fill={c} strokeLinejoin="round" />;
}

function Giros() {
  const cy = 108;
  const roda = (cx: number, passo: number, n: number, t: string, sub: string) => {
    const rad = (g: number) => ((g - 90) * Math.PI) / 180;
    const p = (r: number, g: number) => `${(cx + r * Math.cos(rad(g))).toFixed(1)} ${(cy + r * Math.sin(rad(g))).toFixed(1)}`;
    return (
      <g>
        <circle cx={cx} cy={cy} r={84} fill={cor.papel} stroke={cor.borda} strokeWidth={1.6} />
        <path d={`M${cx} ${cy}L${p(40, 0)}A40 40 0 0 1 ${p(40, passo)}Z`} fill={cor.vermF} stroke={cor.verm} strokeWidth={1.5} />
        <Tx x={cx + 25 * Math.cos(rad(passo / 2))} y={cy + 25 * Math.sin(rad(passo / 2)) + 4} s={passo === 90 ? 13 : 11} c={cor.verm}>
          {`${passo}°`}
        </Tx>
        {Array.from({ length: n }, (_, i) => {
          const a = rad(i * passo);
          return (
            <g key={i}>
              <SetaGrossa x={cx + 66 * Math.cos(a)} y={cy + 66 * Math.sin(a)} g={i * passo} k={passo === 90 ? 1.05 : 0.9} c={i === 0 ? cor.azul : cor.tinta} />
              <Tx x={cx + 98 * Math.cos(a)} y={cy + 98 * Math.sin(a) + 5} s={14} c={cor.azul} f>
                {i + 1}
              </Tx>
            </g>
          );
        })}
        <Et n={2}>
          <Tx x={cx} y={234} s={14.5} f>
            {t}
          </Tx>
          <Tx x={cx} y={254} s={12.5} b={400} f>
            {sub}
          </Tx>
        </Et>
      </g>
    );
  };
  return (
    <Folha h={264} t="Quantos giros fecham a volta" n={["Cada figura é a anterior rodada pelo mesmo ângulo, a fatia vermelha. A volta inteira tem 360°.", "360 ÷ 90 = 4 fatias, e 360 ÷ 45 = 8. Esse é o tamanho do bloco: a figura seguinte à última cai de novo em cima da @p{1ª}."]} r="Girando 90 graus por vez, a figura volta ao começo depois de 4; girando 45 graus por vez, depois de 8">
      {roda(140, 90, 4, "90° por vez: 360 ÷ 90 = 4", "a 5ª figura é igual à 1ª")}
      {roda(420, 45, 8, "45° por vez: 360 ÷ 45 = 8", "a 9ª figura é igual à 1ª")}
    </Folha>
  );
}

function DuasMudancas() {
  const f: NomeForma[] = ["tri", "cirv", "qua", "triv", "cir", "quav", "tri", "cirv"];
  const so = ["tri", "cir", "qua"];
  const X = (i: number) => 146 + i * 52;
  const contorno = (n: string, x: number, y: number) => (n === "tri" ? `M${x} ${y - 10}L${x + 11} ${y + 9}H${x - 11}Z` : n === "cir" ? `M${x - 10} ${y}a10 10 0 1 0 20 0a10 10 0 1 0 -20 0` : `M${x - 9} ${y - 9}h18v18h-18Z`);
  const bloco = (a: number, b: number, y: number, t?: string) => <Chave key={`${a}-${y}`} x1={X(a) - 17} x2={X(b) + 17} y={y} c={cor.verm} t={t} />;
  return (
    <Folha h={246} t="Uma figura, duas perguntas" n={["Copio só o **contorno**, sem olhar a cor: triângulo, círculo, quadrado. Volta de 3 em 3.", "Copio só a **cor**, sem olhar a forma: escura, clara. Volta de 2 em 2.", "Divido a mesma posição duas vezes, por 3 e por 2, e junto as respostas. A figura inteira só se repete na 7ª, pois 6 serve para os dois."]} r="Formas em ciclo de 3 e preenchimento em ciclo de 2, separados em duas linhas. A figura completa volta de 6 em 6">
      {f.map((n, i) => (
        <g key={i}>
          <Caixa x={X(i) - 21} y={12} w={42} h={42} t="" />
          <Forma n={n} x={X(i)} y={33} r={12} />
          <Pos x={X(i)} y={74} n={i + 1} />
          <Et n={1}>
            <path d={contorno(so[i % 3], X(i), 116)} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.8} strokeDasharray="4 2.5" />
          </Et>
          <Et n={2}>
            <rect x={X(i) - 13} y={184} width={26} height={18} rx={3} fill={i % 2 ? cor.papel : cor.tinta} stroke={cor.tinta} strokeWidth={1.7} />
          </Et>
        </g>
      ))}
      <Et n={1}>
        {bloco(0, 2, 138, "volta de 3 em 3")}
        {bloco(3, 5, 138)}
      </Et>
      <Et n={2}>
        {bloco(0, 1, 213, "de 2 em 2")}
        {bloco(2, 3, 213)}
        {bloco(4, 5, 213)}
        {bloco(6, 7, 213)}
      </Et>
      {["figura", "só a forma", "só a cor"].map((t, i) => (
        <Et key={t} n={i}>
          <Tx x={110} y={[38, 121, 198][i]} a="end" f>
            {t}
          </Tx>
        </Et>
      ))}
    </Folha>
  );
}

function Palitos() {
  const L = 42;
  const X = [16, 94, 214, 376];
  const p = (x: number, y: number, dx: number, dy: number, novo: boolean, k: string) => (
    <g key={k}>
      <path d={`M${x} ${y}l${dx} ${dy}`} stroke={novo ? cor.verm : cor.tinta} strokeWidth={5.5} strokeLinecap="round" />
      <circle cx={x} cy={y} r={3.6} fill={novo ? cor.verm : cor.tinta} />
    </g>
  );
  return (
    <Folha h={168} t="O palito do meio é dos dois quadrados" n={["O 1º quadrado gasta 4 palitos. O 2º encosta nele e já encontra um lado pronto.", "Por isso cada quadrado novo traz só os @r{3} vermelhos. A razão é 3, e não 4.", "Conferindo o 4º: 4 + 3 * 3 = 13. Quem faz 4 * 4 = 16 contou os palitos do meio duas vezes."]} r="1, 2, 3 e 4 quadrados em fila, com 4, 7, 10 e 13 palitos. Cada quadrado novo usa 3 palitos">
      {[1, 2, 3, 4].map((n, k) => (
        <Et key={n} n={n > 2 ? 2 : 1}>
          {Array.from({ length: n }, (_, i) => {
            const x = X[k] + i * L;
            const novo = i === n - 1 && n > 1;
            return (
              <g key={i}>
                {i === 0 && p(x, 29, 0, L - 10, false, "e")}
                {p(x + 5, 24, L - 10, 0, novo, "c")}
                {p(x + 5, 24 + L, L - 10, 0, novo, "b")}
                {p(x + L, 29, 0, L - 10, novo, "d")}
              </g>
            );
          })}
          <Pos x={X[k] + (n * L) / 2} y={92} n={n} />
          <Tx x={X[k] + (n * L) / 2} y={127} s={18} f>
            {3 * n + 1}
          </Tx>
          <Et n={2}>
            <Tx x={X[k] + (n * L) / 2} y={148} s={12.5} b={400} c={cor.verm} f>
              {n === 1 ? "4" : n === 2 ? "4 + 3" : `4 + ${n - 1} * 3`}
            </Tx>
          </Et>
        </Et>
      ))}
    </Folha>
  );
}

function Moldura() {
  const c = 19;
  const X = [54, 206, 380];
  return (
    <Folha h={196} t="Entra uma peça em cada lado, e os cantos já estavam" n={["Em vermelho estão as peças que entraram de uma moldura para a outra: uma em cada lado, @r{4} no total.", "Os 4 cantos existem desde a primeira. Se eu contasse lado por lado, cada canto entraria duas vezes.", "A 1ª tem 8 e cada passo soma 4: 8, 12, 16. A 20ª tem 8 + 19 * 4 = 84."]} r="Molduras escuras em volta de quadrados brancos de lado 1, 2 e 3: 8, 12 e 16 peças escuras. Cada moldura nova ganha uma peça por lado">
      {[1, 2, 3].map((n, k) => {
        const T = n + 2;
        const y0 = 114 - T * c;
        return (
          <g key={n}>
            <rect x={X[k] + 2.6} y={y0 + 2.6} width={T * c} height={T * c} fill={cor.sombra} />
            {Array.from({ length: T * T }, (_, i) => {
              const a = i % T;
              const b = Math.floor(i / T);
              const borda = a === 0 || b === 0 || a === T - 1 || b === T - 1;
              const nova = n > 1 && borda && ((a === T - 2 && (b === 0 || b === T - 1)) || (b === T - 2 && (a === 0 || a === T - 1)));
              return <rect key={i} x={X[k] + a * c} y={y0 + b * c} width={c} height={c} fill={nova ? cor.verm : borda ? cor.tinta : cor.papel} stroke={borda ? cor.papel : cor.tinta} strokeWidth={1.2} />;
            })}
            <Pos x={X[k] + (T * c) / 2} y={134} n={n} />
            <Et n={3}>
              <Tx x={X[k] + (T * c) / 2} y={168} s={18} f>
                {4 * n + 4}
              </Tx>
            </Et>
            <Tx x={X[k] + (T * c) / 2} y={188} s={12.5} b={400} f>
              {`branco de lado ${n}`}
            </Tx>
          </g>
        );
      })}
      <Et n={3}>
        <Pilula x={158} y={164} t="+4" />
        <Pilula x={330} y={164} t="+4" />
      </Et>
    </Folha>
  );
}

function Semana() {
  const d = ["qua", "qui", "sex", "sáb", "dom", "seg", "ter", "qua", "qui", "sex"];
  const x = (i: number) => 76 + i * 48;
  return (
    <Folha h={196} t="Hoje é pulo 0" n={["“Daqui a” conta **pulos**. Hoje não pulou ainda, então quarta é 0, quinta é 1.", "A cada 7 pulos o dia se repete. 100 ÷ 7 = 14, resto @r{2}: as 14 semanas me devolvem à quarta.", "Ando os 2 que sobraram: quinta, **sexta**. Se eu contasse hoje como 1, sobraria um pulo só, e eu pararia na quinta."]} r="Contando hoje, quarta, como posição 1 e pulo 0: o pulo 7 cai em quarta de novo e o pulo 9 cai em sexta">
      <Et n={2}>
        <Chave x1={x(0) + 21} x2={x(7) + 21} y={28} cima t="7 pulos: volta para quarta" c={cor.verm} />
      </Et>
      {d.map((t, i) => (
        <g key={i}>
          <Caixa x={x(i)} y={42} w={42} h={38} t={t} s={14.5} e={i === 0 || i === 7 ? "alvo" : "normal"} />
          <Tx x={x(i) + 21} y={108} s={15} c={cor.verm} f>
            {i}
          </Tx>
          <Pos x={x(i) + 21} y={138} n={i + 1} />
        </g>
      ))}
      <Et n={3}>
        <Arco x1={x(7) + 25} x2={x(8) + 17} y={38} h={11} />
        <Arco x1={x(8) + 25} x2={x(9) + 17} y={38} h={11} />
        <Tx x={x(9) + 21} y={164} s={12.5} c={cor.verm} f>
          resto 2
        </Tx>
      </Et>
      <Tx x={62} y={66} a="end" s={13} f>
        dia
      </Tx>
      <Tx x={62} y={108} a="end" s={13} c={cor.verm} f>
        pulos
      </Tx>
      <Tx x={62} y={143} a="end" s={13} c={cor.azul} f>
        posição
      </Tx>
      <Tx x={76} y={186} a="start" s={12.5} b={400} c={cor.cinza} f>
        a posição está sempre 1 à frente dos pulos
      </Tx>
    </Folha>
  );
}

/** A, C, F, J, O pelos números do alfabeto. */
function LetrasPulos() {
  return (
    <Folha h={156} t="Troco letra por número, ando e volto para letra" n={["Embaixo de cada letra vai o número dela no alfabeto de 26: 1, 3, 6, 10, 15.", "Subtraio os vizinhos: 2, 3, 4, 5. Os pulos crescem de 1 em 1, e o próximo é @r{+6}.", "15 + 6 = @p{21}. Volto para o alfabeto: a 21ª letra é o **U**."]} r="A, C, F, J, O valem 1, 3, 6, 10 e 15, com pulos de 2, 3, 4 e 5. O próximo pulo é 6 e leva ao 21, a letra U">
      <Fila t={["A", "C", "F", "J", "O", "U"]} s={["+2", "+3", "+4", "+5", "+6"]} es={[2, 2, 2, 2, 3]} pos={[1, 3, 6, 10, 15, 21]} alvo={[5]} w={46} g={36} x={52} y={44} rev={{ 5: 3 }} />
      <Tx x={24} y={108} s={12} c={cor.azul} f>
        nº
      </Tx>
      <Tx x={280} y={146} s={12.5} b={400} c={cor.cinza} f>
        aqui o círculo é o número da letra, e não a posição na fila
      </Tx>
    </Folha>
  );
}

/** AZ, BY, CX, DW: uma letra vai, a outra volta. */
function GruposDeLetras() {
  const g = ["AZ", "BY", "CX", "DW", "EV"];
  const x = (i: number) => 60 + i * 96;
  return (
    <Folha h={176} t="Dentro do grupo há duas filas" n={["Leio só a primeira letra de cada grupo: A, B, C, D. Anda 1 para a frente.", "Leio só a segunda: Z, Y, X, W. Anda 1 para trás.", "O próximo grupo junta as duas: E com V. No 10º, a primeira é a 10ª letra, J, e a segunda é a 26 − 9 = 17ª, Q."]} r="Grupos AZ, BY, CX, DW e EV. A primeira letra anda uma casa para a frente e a segunda, uma casa para trás">
      {g.map((t, i) => (
        <Et key={t} n={i === 4 ? 3 : 0}>
          <Caixa x={x(i)} y={58} w={32} t={t[0]} e={i === 4 ? "alvo" : "normal"} />
          <Caixa x={x(i) + 34} y={58} w={32} t={t[1]} e={i === 4 ? "alvo" : "escura"} />
          <Pos x={x(i) + 33} y={156} n={i + 1} cheio={i === 4} />
        </Et>
      ))}
      <Et n={1}>
        {[0, 1, 2, 3].map((i) => (
          <Arco key={i} x1={x(i) + 20} x2={x(i + 1) + 12} y={54} h={20} t="+1" />
        ))}
      </Et>
      <Et n={2}>
        {[0, 1, 2, 3].map((i) => (
          <Arco key={i} x1={x(i) + 54} x2={x(i + 1) + 46} y={103} h={20} t="-1" baixo />
        ))}
      </Et>
    </Folha>
  );
}

/* ------------------------------ texto ------------------------------ */

export function P5() {
  return (
    <Parte n={5} emblema={emblemas[4]}>
      <Sec id="ciclo">
        <P>Ciclo é o bloco que se repete inteiro, sempre na mesma ordem. Quando a banca pede uma posição distante, eu não ando figura por figura. Eu descubro quantos blocos passaram e quanto sobrou.</P>
        <Ex>
          <P>Na sequência :tri: :cir: :qua: :los: :tri: :cir: :qua: :los: …, qual é a 50ª figura?</P>
          <P>O bloco tem 4 figuras. Divido a posição pelo tamanho do bloco:</P>
          <Conta l={["50 ÷ 4 = 12, resto @r{2}"]} />
          <Fig>
            <Blocos />
          </Fig>
          <P>O 12 conta os blocos que já passaram completos. O resto 2 diz quantas figuras eu ando no bloco seguinte: :tri: e :cir:. A 50ª é o :cir:.</P>
        </Ex>
        <P>Perceba que eu usei o resto, e não o 12. O 12 só serviria se a pergunta fosse quantas vezes o bloco apareceu. (Se a divisão travou, ela está explicada desde o começo na [[resto]].)</P>
        <h4>E quando o resto é zero?</h4>
        <P>Este é o ponto que merece mais papel. Na 48ª figura, #48 ÷ 4 = 12#, resto 0. O 48 fechou o 12º bloco e não sobrou figura para andar. Então a 48ª é a **última** do bloco, o :los:. Não existe “posição zero” nem “figura antes da primeira”.</P>
        <Fig>
          <Roda />
        </Fig>
        <P>Na roda, o número azul é o resto. Ele vai 1, 2, 3 e, no lugar do 4, vem o 0, pois 4 dividido por 4 não deixa resto.</P>
        <h4>Onde o bloco termina</h4>
        <P>Antes de dividir, eu confiro o tamanho do bloco. Este caso quase engana:</P>
        <Fig>
          <FalsoCiclo />
        </Fig>
        <P>O :tri: já voltou na 3ª posição, e daria vontade de dizer que o bloco tem 2. Porém depois do primeiro :tri: vem :cir:, e depois do segundo vem :qua:. O bloco só acaba quando **tudo** volta na mesma ordem: são 4.</P>
      </Sec>

      <Sec id="vai-volta">
        <P>Este bloco engana na hora de contar o tamanho. A fila vai até o fim, volta pelo mesmo caminho e recomeça.</P>
        <Ex>
          <P>A sequência A, B, C, D, C, B, A, B, C, D, C, B, … segue assim. Qual é a 70ª letra?</P>
          <Fig>
            <VaiVolta />
          </Fig>
          <P>São 4 letras na ida e 4 na volta, e daria vontade de dizer 8. Porém o D serve ao mesmo tempo de fim da ida e começo da volta, e aparece uma vez só. Com o A acontece o mesmo. Tiro essas duas repetições: #4 + 4 - 2 = 6#.</P>
          <Dupla
            ruim={["70 ÷ 8 = 8, resto 6", "Com bloco de 8, contei o A e o D duas vezes. A resposta sairia C."]}
            bom={["70 ÷ 6 = 11, resto 4", "A 4ª letra do bloco A, B, C, D, C, B é D."]}
          />
        </Ex>
        <P>Agora o limite. Se o enunciado mostrasse A, B, C, D, **D**, C, B, A, **A**, B, …, as pontas apareceriam dobradas, e aí o bloco teria mesmo 8. Quem decide é a ponta que está escrita, e não uma fórmula. Eu sublinho a primeira virada antes de contar.</P>
      </Sec>

      <Sec id="comeco">
        <P>Pode haver elementos no começo que não entram na repetição. Eu tiro esses primeiro e divido só o que está dentro do ciclo.</P>
        <Ex>
          <P>Na sequência X, Y, A, B, C, A, B, C, A, B, C, …, qual é a 30ª letra?</P>
          <Fig>
            <ComecoSolto />
          </Fig>
          <Conta l={["30 - 2 = 28 // tiro o X e o Y", "28 ÷ 3 = 9, resto @r{1}"]} />
          <P>Resto 1, primeira letra do bloco: A. Se eu dividisse 30 por 3 direto, daria resto 0 e eu marcaria C. Esses dois do começo deslocam a contagem inteira.</P>
        </Ex>
      </Sec>

      <Sec id="contar">
        <P>Às vezes a pergunta não é quem está na posição, e sim quantas vezes um elemento apareceu até ela.</P>
        <Ex>
          <P>Em :tri: :cir: :tri: :qua: repetido sem parar, quantos :tri: existem nas 50 primeiras figuras?</P>
          <Conta solta l={["50 ÷ 4 = 12, resto 2", "12*2 = 24 // cada bloco tem dois triângulos", "24 + 1 = 25 // no resto, :tri: :cir:, há mais um"]} />
          <Fig>
            <BlocosMaisResto />
          </Fig>
          <P>São 25. Eu conto em duas partes, os blocos inteiros e o pedaço que sobrou, pois o pedaço não tem a mesma composição do bloco.</P>
        </Ex>
        <Ex r="EX.">
          <P>Qual é a soma dos 100 primeiros termos de 3, 1, 4, 3, 1, 4, …?</P>
          <Conta solta l={["3 + 1 + 4 = 8 // soma de um bloco", "100 ÷ 3 = 33, resto 1", "33*8 + 3 = 267 // o 3 é o termo que sobrou"]} />
        </Ex>
        <P>E “da 11ª à 30ª figura”, quantas são? A conta 30 − 11 dá 19, porém a 11ª também conta. São #30 - 11 + 1 = 20#. É o mesmo +1 dos múltiplos de 7: pulos de um lado, termos do outro.</P>
      </Sec>

      <Sec id="soma-fixa">
        <P>Às vezes a banca não mostra a sequência. Ela dá dois ou três números, deixa os outros lugares vazios e conta uma regra sobre os vizinhos: a soma de três seguidos é sempre a mesma. Parece faltar informação. Não falta, porque essa regra obriga a fila a se repetir.</P>
        <Ex>
          <P>Em uma fila de números, a soma de três vizinhos é sempre 20. O 1º é 8 e o 5º é 5. Qual é o 3º? E o 100º?</P>
          <P>Eu comparo dois trios que se encostam, o que começa na 1ª posição e o que começa na 2ª:</P>
          <Fig>
            <SomaFixa />
          </Fig>
          <P>O 2º e o 3º números estão nos dois trios. De um trio para o outro, só saiu o 1º e só entrou o 4º. O total continuou 20, então quem entrou vale o mesmo que quem saiu: o 4º é 8.</P>
          <P>Isso se repete a cada passo. Cada número é igual ao de três casas antes, e a fila inteira é um **ciclo de 3**. Agora o 5º serve para alguma coisa:</P>
          <Conta solta l={["5 ÷ 3 = 1, resto @r{2} // o 5º é igual ao 2º, então o 2º é 5", "20 - 8 - 5 = 7 // o 3º é o que falta para 20", "100 ÷ 3 = 33, resto @r{1} // o 100º é igual ao 1º: 8"]} />
        </Ex>
        <h4>A quantidade de vizinhos é o tamanho do bloco</h4>
        <Trechos
          l={[
            ["três vizinhos somam 20", "Ciclo de 3. Com dois lugares do bloco conhecidos, a soma entrega o terceiro."],
            ["quatro vizinhos somam 26", "Ciclo de 4. O 5º é igual ao 1º, o 6º é igual ao 2º, e assim por diante."],
            ["o produto de três vizinhos é 60", "Também é ciclo de 3. Para completar o bloco eu divido, no lugar de subtrair."],
          ]}
        />
        <P>{`Um cuidado: dois números dados podem cair no **mesmo** lugar do bloco. O 1º e o 4º, por exemplo, são iguais, e valem por uma informação só. Nesse caso dá para responder sobre a 7ª ou a 10ª posição, e não sobre a 2ª. E pode sobrar informação: na [[q:15-soma-fixa]], um dos dois números dados não entra na conta.`}</P>
      </Sec>

      <Sec id="blocos-crescem">
        <P>No ciclo, todos os blocos têm o mesmo tamanho. Se cada bloco é maior que o anterior, dividir não funciona. Eu somo os tamanhos até chegar perto da posição.</P>
        <Ex>
          <P>Na sequência 1, 2, 2, 3, 3, 3, 4, 4, 4, 4, …, qual é o 50º termo?</P>
          <Fig>
            <BlocoCresce />
          </Fig>
          <P>Os tamanhos são 1, 2, 3, 4, …, uma PA. Até o fim do bloco do 9 passaram #(1 + 9)*9 ÷ 2 = 45# termos. O bloco do 10 vai da 46ª à 55ª posição. O 50 está lá dentro, então o 50º termo é 10.</P>
        </Ex>
        <P>Repare no que eu procurei: o último total que **não chega** à posição. O 45 diz quantos já ficaram para trás, e #50 - 45 = 5# diz que é o 5º elemento do bloco seguinte. Aqui todos os elementos do bloco são iguais, e esse 5 não fez falta. Quando eles são diferentes, é ele que dá a resposta.</P>
        <P>No limite: o 45º termo ainda é 9, pois ele fecha o bloco. O 46º já é 10.</P>
        <P>{`Em 2023 os blocos tinham 4, 6, 8, 10, … figuras, e a conta foi a mesma: somar as voltas completas e depois andar dentro da última. É a [[q:23-bloco-cinza]].`}</P>
        <P>{`O bloco também pode ter um marco que mostra onde ele começa ou termina. Em 1, 3, 1, 1, 6, 1, 1, 1, 9, …, cada múltiplo de 3 **fecha** um bloco. Em 10, 11, 20, 21, 22, 30, 31, 32, 33, …, cada dezena **abre** um. Nas duas filas os tamanhos são 2, 3, 4, e as duas já foram questão: [[q:ilha20-marcas]] e [[q:14-dezenas]].`}</P>
      </Sec>

      <Sec id="giro">
        <P>Figura que gira sempre no mesmo ângulo também é ciclo. O tamanho do bloco é quantos giros fecham a volta de 360°.</P>
        <Fig>
          <Giros />
        </Fig>
        <Ex>
          <P>A seta aponta para cima na 1ª figura e gira 90° no sentido horário a cada figura. Para onde aponta na 23ª?</P>
          <Conta l={["360 ÷ 90 = 4 figuras no bloco // giros até fechar a volta", "23 ÷ 4 = 5, resto @r{3} // 5 voltas completas e mais 3 figuras"]} />
          <P>Resto 3: é igual à 3ª figura, que aponta para baixo.</P>
        </Ex>
        <Trechos
          l={[
            ["sentido horário", "O dos ponteiros do relógio: cima, direita, baixo, esquerda."],
            ["sentido anti-horário", "O contrário: cima, esquerda, baixo, direita."],
          ]}
        />
        <P>Girar 270° no sentido horário e girar 90° no anti-horário param no mesmo lugar, pois #270 + 90 = 360#. Quando o ângulo é grande, eu troco pelo menor, no outro sentido.</P>
        <P>E se 360 não for divisível pelo ângulo, como em 135°? Eu vou somando até cair em um múltiplo de 360: 135, 270, 405, 540, 675, 810, 945, 1.080. O 1.080 é três voltas completas e levou 8 giros. O bloco tem 8 figuras.</P>
        <h4>Girou ou foi espelhada?</h4>
        <P>Girar é rodar a folha em cima da mesa. Espelhar é virar a folha do outro lado. As duas mudam a figura, e nenhuma quantidade de giros faz o serviço do espelho:</P>
        <Fig>
          <GiraOuEspelha />
        </Fig>
        <P>O teste eu faço com o próprio caderno de prova: rodo o papel até a figura ficar em pé. Se ela ficou igual à primeira, girou. Se ficou parecida, porém com os braços para o outro lado, foi espelhada.</P>
        <P>Com figura simétrica a diferença some. Uma seta para cima, girada 180°, aponta para baixo. Espelhada de cima para baixo, também. Nesse caso as duas descrições estão certas, e eu sigo a que der menos trabalho.</P>
        <P>{`E quando há duas peças na mesma figura, cada uma girando para um lado? Eu acompanho uma por vez, como se fossem duas sequências. Foi assim com as duas setas do heptágono em 2021, na [[q:21-heptagono]].`}</P>
      </Sec>

      <Sec id="andam">
        <P>Em vez de mudar de forma, a peça muda de lugar. Ela percorre os cantos ou as casas de uma figura, sempre com passos do mesmo tamanho. Cada lugar em que ela pode parar eu chamo de **casa**, e a primeira coisa que eu faço é numerar as casas no sentido em que a peça anda.</P>
        <Ex>
          <P>Uma peça escura e uma peça clara andam pelas 8 casas em volta de um quadrado, no sentido horário. Estas são as cinco primeiras figuras. Como é a 20ª?</P>
          <Fig>
            <PecasAndando />
          </Fig>
          <P>São duas peças, então são duas perguntas. Eu acompanho uma de cada vez e anoto por quais casas ela passou:</P>
          <Trechos
            l={[
              ["escura: 1, 2, 3, 4, 5", "Sai da casa 1 e anda 1 por figura."],
              ["clara: 4, 6, 8, 2, 4", "Sai da casa 4 e anda 2 por figura. Do 8 ela foi para o 2, pois depois da casa 8 vem a casa 1 de novo."],
            ]}
          />
          <P>Da 1ª à 20ª figura são 19 pulos. Cada pulo da escura vale 1 casa, e cada pulo da clara vale 2. Como o contorno tem 8 casas, andar 8 é voltar ao mesmo lugar, e só interessa o que sobra:</P>
          <Conta solta l={["19*1 = 19 casas // escura", "19 ÷ 8 = 2, resto @r{3} // saindo da casa 1, ando 3", "19*2 = 38 casas // clara", "38 ÷ 8 = 4, resto @r{6} // saindo da casa 4, ando 6"]} />
          <Fig>
            <ContornoConta />
          </Fig>
          <P>Os números vermelhos são os passos que sobraram. Na 20ª figura, a escura está na casa 4 e a clara, na casa 2.</P>
        </Ex>
        <h4>Por que aqui eu uso 19, e não 20?</h4>
        <P>{`Na [[ciclo]] eu dividia a própria posição, pois procurava o lugar dela dentro do bloco. Aqui eu procuro quantas casas a peça **andou**, e na 1ª figura ela ainda não andou nada.`}</P>
        <P>Por isso o resto 0 também muda de sentido. Lá ele era a última do bloco. Aqui ele diz que a peça só deu voltas completas e está na casa **de onde saiu**. Na 9ª figura, com 8 pulos, a escura está na casa 1 outra vez.</P>
        <MexaPecas />
        <h4>Quando a figura inteira se repete</h4>
        <P>A escura leva 8 pulos para voltar ao começo. A clara leva 4, pois #8 ÷ 2 = 4#. As duas voltam juntas no primeiro número que serve para as duas, que é 8. Então a figura inteira é um ciclo de 8, e dá para resolver pela posição: #20 ÷ 8 = 2#, resto 4. A 20ª é igual à 4ª, que já estava desenhada.</P>
        <P>{`Esse segundo caminho é mais curto quando a volta inteira aparece no enunciado. Em 2014 a banca mostrou só cinco figuras de um ciclo de doze, e aí o primeiro é o que resolve. É a [[q:14-cruz]].`}</P>
        <Trechos
          l={[
            ["sentido anti-horário", "A conta é a mesma. Eu só numero as casas para o outro lado."],
            ["vértice, canto, casa", "Tanto faz o nome. O que importa é quantos lugares existem antes de voltar ao primeiro: um pentágono tem 5, um hexágono tem 6."],
          ]}
        />
      </Sec>

      <Sec id="duas-mudancas">
        <P>Quando a forma muda de um jeito e a cor de outro, eu trato como duas sequências separadas e só junto no fim.</P>
        <Fig>
          <DuasMudancas />
        </Fig>
        <Ex>
          <P>Como é a 20ª figura?</P>
          <Conta solta l={["20 ÷ 3 = 6, resto 2 // forma: a 2ª do bloco, :cir:", "20 ÷ 2 = 10, resto 0 // cor: a última do bloco, vazia"]} />
          <P>A 20ª é :cirv:, um círculo vazio.</P>
        </Ex>
        <P>Se eu quiser um bloco único, ele tem 6 figuras: é o primeiro número que está ao mesmo tempo na lista do 3 (3, 6, 9) e na do 2 (2, 4, 6). Esse número é o MMC. Conferindo: #20 ÷ 6 = 3#, resto 2, e a 2ª figura é mesmo :cirv:.</P>
        <h4>Quando as duas mudanças se revezam</h4>
        <Ex>
          <P>Em A, 1, B, 2, C, 1, A, 2, B, 1, C, 2, …, qual é o 50º termo? E o 51º?</P>
          <P>Agora cada casa traz uma coisa só, ora letra, ora número. As letras ocupam as posições ímpares e voltam de 3 em 3. Os números ocupam as pares e voltam de 2 em 2:</P>
          <Fig>
            <LetraNumero t={["A", 1, "B", 2, "C", 1, "A", 2, "B", 1, "C", 2]} a="letras: ciclo de 3" b="números: ciclo de 2" r="A, 1, B, 2, C, 1, A, 2, B, 1, C, 2. As letras estão nas posições ímpares e os números nas pares" />
          </Fig>
          <Conta solta l={["50 ÷ 2 = 25 // par: o 50º termo é o 25º número", "25 ÷ 2 = 12, resto @r{1} // o 1º do ciclo 1, 2: é o 1", "(51 + 1) ÷ 2 = 26 // ímpar: o 51º termo é a 26ª letra", "26 ÷ 3 = 8, resto @r{2} // a 2ª do ciclo A, B, C: é o B"]} />
          <P>São duas divisões para cada termo, e elas fazem trabalhos diferentes. A primeira acha o lugar dentro da fila das letras ou dos números. A segunda acha o lugar dentro do ciclo dessa fila.</P>
        </Ex>
        <P>{`O bloco único também existe. Letra e número juntos voltam ao começo depois de 6 letras e 6 números, que são 12 termos: #50 ÷ 12# deixa resto 2, e o 2º termo é 1. Bateu. A [[q:tjm23-letras]] pede quatro termos seguidos de uma fila desse tipo.`}</P>
      </Sec>

      <Sec id="sobrepor">
        <P>{`Sobrepor é colocar uma figura exatamente em cima da outra, como folhas transparentes. O que está pintado em qualquer uma delas aparece no resultado. A VUNESP pediu isso ao Escrevente em 2015, em 2018 e em 2021, e as três estão resolvidas na [[tj-ciclos]].`}</P>
        <Ex>
          <P>Estas quatro figuras se repetem na mesma ordem. O que se vê ao sobrepor a 21ª e a 38ª?</P>
          <Fig>
            <CicloQuadros />
          </Fig>
          <P>{`São duas tarefas separadas. Primeiro eu descubro **quem** é cada uma, só com o resto:`}</P>
          <Conta solta l={["21 ÷ 4 = 5, resto @r{1} // igual à 1ª", "38 ÷ 4 = 9, resto @r{2} // igual à 2ª"]} />
          <P>{`Depois eu desenho um quadro vazio no rascunho e passo as marcas de cada uma para ele:`}</P>
          <Fig>
            <SobrepoeQuadros />
          </Fig>
        </Ex>
        <Trechos
          l={[
            ["a mesma casa pintada nas duas", "Continua pintada, uma vez só. Sobrepor não soma nem apaga."],
            ["o que fica **sem** marca", "É a pergunta de 2021. Eu junto todas as marcas e procuro o lugar que sobrou vazio."],
            ["figuras 109, 131 e 152", "São três divisões. Resto 0 é a última do bloco, e nas questões de 2018 e de 2021 uma das três caía nele."],
          ]}
        />
      </Sec>

      <Sec id="crescem">
        <P>Se a figura não se repete e vai aumentando, eu conto as peças de cada etapa e passo a trabalhar com os números.</P>
        <Ex>
          <P>Quadrados montados com palitos, em fila:</P>
          <Fig>
            <Palitos />
          </Fig>
          <P>4, 7, 10, 13: PA de razão 3. Por que 3, se um quadrado tem 4 lados? Porque o quadrado novo aproveita o palito do vizinho. Os vermelhos são os que entraram.</P>
          <P>“Quantos palitos são necessários para 30 quadrados?” A posição é 30 e falta o termo:</P>
          <Conta l={["4 + 29*3 = 4 + 87 = 91"]} />
          <P>“Com 100 palitos, quantos quadrados dá para formar?” Agora falta a posição:</P>
          <Conta l={["100 - 4 = 96 // palitos que sobram depois do 1º quadrado", "96 ÷ 3 = 32 pulos // cada quadrado novo gasta 3", "32 + 1 = 33 quadrados // com o primeiro"]} />
        </Ex>
        <Ex r="EX.">
          <P>Uma moldura de peças escuras em volta de um quadrado branco:</P>
          <Fig>
            <Moldura />
          </Fig>
          <P>8, 12, 16: PA de razão 4. Cada vez que o lado aumenta 1, entra uma peça em cada um dos quatro lados da moldura. As peças dos cantos já estavam contadas desde o começo.</P>
        </Ex>
        <h4>Contar só uma cor</h4>
        <P>Quando a figura tem peças de duas cores, pode ser mais fácil contar tudo e tirar a cor que eu não quero. Na 3ª moldura, o quadrado de fora tem lado 5 e o branco de dentro tem lado 3:</P>
        <Fig>
          <TotalMenos />
        </Fig>
        <P>{`Esse caminho vai direto à posição distante. Na 20ª moldura, o quadrado de dentro tem lado 20 e o de fora, 22: #22*22 - 20*20 = 484 - 400 = 84#. Pela PA dá o mesmo, #8 + 19*4 = 84#. Em 2014 a banca pediu os quadradinhos brancos da figura 18, na [[q:14-malha]].`}</P>
        <P>{`Se as etapas crescem cada vez mais, como nos triângulos de pontos da [[quadrados]] (1, 3, 6, 10), a figura leva às diferenças em PA. A 12ª figura desse tipo tem #1 + 2 + 3 + … + 12 = 78# pontos, que é a soma de uma PA: #(1 + 12)*12 ÷ 2#.`}</P>
      </Sec>

      <Sec id="dentro">
        <P>Há questões em que cada figura é uma conta pronta. Os números ficam nos cantos e no meio, e a regra liga uns aos outros **dentro** da mesma figura. As figuras seguintes repetem a regra com números novos.</P>
        <Ex>
          <P>A mesma regra foi usada nos três triângulos. Que número vai no lugar da interrogação?</P>
          <Fig>
            <Triangulos t="O número do meio saiu dos três de fora" n={["Começo pelo maior, o 14, e tento montá-lo com 3, 4 e 2. A regra que eu achar precisa funcionar também no segundo triângulo.", "Só depois de testar nos dois eu uso no terceiro."]} r="Três triângulos. O primeiro tem 3 em cima, 4 à esquerda, 2 à direita e 14 no meio. O segundo tem 5, 2, 6 e 16 no meio. O terceiro tem 4, 6, 1 e uma interrogação" d={[[3, 4, 2, 14], [5, 2, 6, 16], [4, 6, 1, "?"]]} />
          </Fig>
          <P>Eu começo pelo maior número, que costuma ser o resultado, e tento chegar a ele com os outros três. No primeiro triângulo, preciso fazer 14 com 3, 4 e 2:</P>
          <Trechos
            l={[
              ["3 + 4 + 2", "Dá 9. Faltou."],
              ["3 × 4 × 2", "Dá 24. Passou."],
              ["3 × 4 + 2", "Dá 14. Serve para o primeiro."],
            ]}
          />
          <P>Uma figura só não prova nada. O teste é o segundo triângulo, com os números nos **mesmos lugares**: o de cima vezes o da esquerda, mais o da direita. #5*2 + 6 = 16#, que é o número do meio. Agora posso usar no terceiro:</P>
          <Conta l={["4*6 + 1 = 25"]} />
        </Ex>
        <P>Repare que eu falei em lugares, e não em tamanhos. “Os dois maiores multiplicados, mais o menor” também dá 14 no primeiro triângulo. No segundo daria #6*5 + 2 = 32#, e o meio é 16. É por isso que eu testo a segunda figura antes de responder.</P>
        <h4>Quando é um quadro</h4>
        <P>O quadro funciona igual, e cada linha faz o papel de uma figura:</P>
        <Fig>
          <EmLinhas t="Cada linha é uma figura" n={["Procuro o último número com os dois primeiros da **mesma linha**. 2 e 5 fazem 10, falta 1 para 11.", "Testo na linha de baixo antes de usar: 3 * 4 = 12, mais 1, 13. Serviu, então a 3ª linha é 6 * 2 + 1 = 13."]} r="Quadro de três linhas: 2, 5, 11; 3, 4, 13; 6, 2 e uma interrogação" l={[{ v: [2, 5, 11] }, { v: [3, 4, 13] }, { v: [6, 2, "?"], alvo: [2], e: 2 }]} />
        </Fig>
        <P>Na primeira linha, #2*5 + 1 = 11#. Na segunda, #3*4 + 1 = 13#. A terceira segue: #6*2 + 1 = 13#. Se as linhas não mostrarem regra, eu leio as **colunas** antes de desistir.</P>
      </Sec>

      <Sec id="letras">
        <P>Para achar a regra entre letras, eu troco cada uma pelo número dela no alfabeto.</P>
        <Fig>
          <Alfabeto />
        </Fig>
        <P>São duas numerações, e quem escolhe é o enunciado. Em azul está a de 26 letras. Se a banca disser que o alfabeto não tem K, W e Y, vale a vermelha, com 23. Até o J as duas concordam. Do L em diante tudo anda: o L deixa de ser 12 e passa a ser 11, e o Z passa de 26 para 23. Por isso eu escrevo a tira no rascunho e risco as letras que a banca tirou.</P>
        <Ex>
          <P>Qual é a próxima letra de A, C, F, J, O, …, no alfabeto de 26 letras?</P>
          <Fig>
            <LetrasPulos />
          </Fig>
          <P>Aqui o círculo azul é o número da letra no alfabeto. Os pulos crescem de 1 em 1, então o próximo é +6: #15 + 6 = 21#, que é a letra U.</P>
        </Ex>
        <P>Se a soma passar de 26, a contagem recomeça no A. Cinco letras depois do X: #24 + 5 = 29#, e #29 - 26 = 3#. É o C.</P>
        <Fig>
          <VoltaAlfabeto />
        </Fig>
        <P>Para trás é o contrário. Cinco letras antes do C: #3 - 5 = -2#. Não existe letra −2, então somo 26: #-2 + 26 = 24#, que é o X.</P>
        <h4>Quando as letras vêm em grupos</h4>
        <Ex r="EX.">
          <P>Qual é o próximo grupo de AZ, BY, CX, DW, …? E o 10º?</P>
          <Fig>
            <GruposDeLetras />
          </Fig>
          <P>Cada lugar do grupo é uma fila. A primeira letra anda para a frente: A, B, C, D. A segunda anda para trás: Z, Y, X, W. O próximo grupo é EV.</P>
          <Conta solta l={["1 + 9*1 = 10 // a primeira letra do 10º grupo: J", "26 - 9*1 = 17 // a segunda letra do 10º grupo: Q"]} />
          <P>O 10º é JQ. Para conferir, eu somo os números das duas letras, que dão sempre 27: #1 + 26 = 27#, #4 + 23 = 27#, #10 + 17 = 27#.</P>
        </Ex>
        <h4>Palavra repetida e letra misturada com número</h4>
        <Ex r="EX.">
          <P>“A palavra TRIBUNAL foi escrita várias vezes, sem espaço: TRIBUNALTRIBUNALTRI… Qual é a 100ª letra?”</P>
          <P>É um ciclo de 8 letras. #100 ÷ 8 = 12#, resto 4. A 4ª letra de TRIBUNAL é o B.</P>
        </Ex>
        <Ex r="EX.">
          <P>Em S, 20, T, 40, U, 60, …, qual é o 16º termo?</P>
          <P>Letra e número na mesma fila são duas filas misturadas: as letras nas posições ímpares, os números nas pares. O 16 é par, e #16 ÷ 2 = 8#. O 8º número é #8*20 = 160#.</P>
        </Ex>
      </Sec>

      <Sec id="nomes">
        <P>Quando a fila é de palavras, o significado quase nunca importa. O que conta é a escrita: quantas letras a palavra tem, com que letra ela começa, em que lista ela aparece.</P>
        <Ex>
          <P>Na sequência mar, rosa, livro, estudo, …, qual destas palavras continua a fila: caneta, caderno ou concurso?</P>
          <P>Procurar assunto em comum não leva a nada. Eu escrevo cada palavra em quadradinhos, e a regra aparece no tamanho:</P>
          <Fig>
            <PalavrasEmEscada />
          </Fig>
          <P>3, 4, 5, 6 letras. A próxima precisa de 7. “Caneta” tem 6, “concurso” tem 8, e “caderno” tem 7.</P>
        </Ex>
        <P>Esta é a ordem em que eu testo:</P>
        <Tab
          cab={["Eu olho", "O que eu procuro", "Exemplo"]}
          lin={[
            ["o tamanho", "quantidade de letras com regra", "mar, rosa, livro: 3, 4, 5"],
            ["a primeira letra", "ordem do alfabeto ou iniciais de uma lista", "abril, bola, casa: A, B, C"],
            ["a última letra", "a mesma coisa, lendo o fim", "vida, lote, gari: A, E, I"],
            ["uma lista conhecida", "dias, meses, números por extenso", "S, T, Q, Q, S: segunda, terça, quarta, …"],
          ]}
        />
        <Ex r="EX.">
          <P>Qual é a próxima letra de J, F, M, A, M, J, …?</P>
          <P>Trocando pelos números do alfabeto, sai 10, 6, 13, 1, 13, 10, e não há regra nenhuma. Quando isso acontece, eu penso em iniciais:</P>
          <Fig>
            <IniciaisMeses />
          </Fig>
          <P>Depois de junho vem julho, e a letra é J.</P>
        </Ex>
      </Sec>

      <Sec id="semana">
        <P>Os dias da semana formam um ciclo de 7, os meses formam um de 12 e as horas, um de 24. A diferença em relação às figuras é que aqui a banca costuma falar em tempo que passa, ou seja, em pulos.</P>
        <Ex>
          <P>Hoje é quarta-feira. Que dia da semana será **daqui a** 100 dias?</P>
          <Fig>
            <Semana />
          </Fig>
          <P>Cada 7 pulos caem em quarta de novo. Então só interessa o que passar dos grupos de 7:</P>
          <Conta l={["100 ÷ 7 = 14, resto @r{2}"]} />
          <P>Quarta mais 2 dias: sexta-feira.</P>
        </Ex>
        <P>Agora troco poucas palavras: “contando hoje como o **1º dia**, em que dia da semana cai o **100º dia**?” O 100 virou posição. Para chegar à 100ª posição são 99 pulos, e #99 ÷ 7 = 14#, resto 1: quinta-feira.</P>
        <P>{`É a mesma separação de “6 meses depois” e “no 6º mês”, lá da [[pa-depois]]. “Daqui a”, “depois de” e “após” dão pulos. “O 100º dia” dá posição.`}</P>
        <h4>Para trás, e de um ano para o outro</h4>
        <P>{`“Hoje é quarta-feira. Que dia da semana foi **há** 100 dias?” O resto é o mesmo, 2. O que muda é o sentido: eu volto 2 dias.`}</P>
        <Fig>
          <CemDiasAtras />
        </Fig>
        <P>{`E a mesma data no ano seguinte? Um ano comum tem 365 dias, e #365 ÷ 7 = 52#, resto 1. A data anda **um** dia da semana. Se no caminho houver um 29 de fevereiro, são 366 dias, e ela anda dois. A prova de 14/03/2027 cai em um domingo. Em 14/03/2028 será terça-feira, pois 2028 tem 29 de fevereiro.`}</P>
        <h4>Meses e horas</h4>
        <P>É a mesma conta com outro tamanho de bloco:</P>
        <Tab
          cab={["O que volta", "De quanto em quanto", "Daqui a 100"]}
          lin={[
            ["dia da semana", "7 dias", "de quarta: #100 ÷ 7# deixa resto 2, sexta"],
            ["mês", "12 meses", "de outubro: #100 ÷ 12# deixa resto 4, fevereiro"],
            ["hora do dia", "24 horas", "das 15h: #100 ÷ 24# deixa resto 4, 19h"],
          ]}
        />
        <P>O 100 é o mesmo nas três linhas. Quem escolhe o divisor é aquilo que está se repetindo.</P>
      </Sec>

      <Sec id="escondidos">
        <P>Há perguntas com números enormes que ninguém espera que você calcule. O que a banca quer é um **pedaço** da conta, e esse pedaço se repete.</P>
        <h4>Algarismo das unidades de uma potência</h4>
        <Ex>
          <P>{`Qual é o algarismo das unidades de #3^{50}#?`}</P>
          <P>{`O #3^{50}# tem 24 algarismos, e eu não vou escrevê-los. Calculo só as primeiras potências e olho o último algarismo de cada uma:`}</P>
          <Fig l="Em cima, a potência inteira. Na caixa, só o último algarismo. No círculo, o expoente.">
            <UltimoAlgarismo />
          </Fig>
          <P>3, 9, 7, 1 e de novo 3, 9, 7, 1. É um ciclo de 4, e o expoente faz o papel da posição:</P>
          <Conta l={["50 ÷ 4 = 12, resto @r{2}"]} />
          <P>Resto 2, segundo do bloco: o algarismo é 9.</P>
        </Ex>
        <P>Por que o último algarismo se repete? Porque para achar o próximo eu só preciso multiplicar o último por 3. O 27 termina em 7, e #7*3 = 21# termina em 1. O resto do número não mexe na unidade. Quando o 3 reaparece, tudo o que vem depois dele reaparece também.</P>
        <h4>Casa decimal de uma dízima</h4>
        <Ex r="EX.">
          <P>Qual é a 100ª casa decimal de 1/7 = 0,142857142857…?</P>
          <Fig>
            <CasasDecimais />
          </Fig>
          <P>O bloco 142857 tem 6 algarismos. #100 ÷ 6 = 16#, resto 4: é o 4º do bloco, o 8.</P>
          <P>{`O zero antes da vírgula não entra na contagem, pois a pergunta é sobre casa **decimal**. E em 0,8333…, o 8 fica fora do ciclo. É o caso da [[comeco]]: eu tiro a primeira casa e só depois divido.`}</P>
        </Ex>
      </Sec>
    </Parte>
  );
}
