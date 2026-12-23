import { emblemas } from "../emblemas";
import { Acumula, Esteira, NivelaImpar, TermoZero, TermosComuns, XisTermos } from "../figuras";
import { AntesDoComeco, Encontro, MesesVirada, PassaDecide, SemMeio } from "../figurasNovas";
import { Total500 } from "../figurasPadroes";
import { AntesEDepois } from "../figurasRevisao";
import { MexaProgressao, MexaSoma } from "../mexer";
import { Arco, Caixa, Chave, Colunas, Fila, Folha, Pos, Seta, Traco, Tx, cor } from "../svg";
import { Conta, Dupla, Ex, Fig, Marcado, P, Parte, Passos, Regra, Sec, Tab, Trechos } from "../texto";

/* ---------------------------- figuras ---------------------------- */

function RetaNegativos() {
  const v = [-9, -6, -3, 0, 3];
  const x = (n: number) => 280 + (n + 3) * 34;
  return (
    <Folha h={100} r="Reta numérica com menos 9, menos 6, menos 3, zero e 3, com pulos de 3 para a direita">
      <Traco d="M40 60H526" />
      {Array.from({ length: 14 }, (_, i) => i - 10).map((n) => (
        <Traco key={n} d={`M${x(n)} 55v10`} e={1.2} />
      ))}
      {v.map((n, i) => (
        <g key={n}>
          <circle cx={x(n)} cy={60} r={5} fill={cor.tinta} />
          <Tx x={x(n)} y={86} s={15} f>
            {n}
          </Tx>
          {i < 4 && <Arco x1={x(n) + 2} x2={x(n) + 100} y={54} h={16} t="+3" />}
        </g>
      ))}
    </Folha>
  );
}

function TresEscadas() {
  const p: [string, string, number[]][] = [
    ["crescente", "r = 3", [2, 5, 8, 11]],
    ["decrescente", "r = −3", [11, 8, 5, 2]],
    ["constante", "r = 0", [6, 6, 6, 6]],
  ];
  return (
    <Folha h={180} r="Três PAs: 2, 5, 8, 11 crescente; 11, 8, 5, 2 decrescente; 6, 6, 6, 6 constante">
      {p.map(([a, b, v], i) => (
        <g key={a}>
          <Colunas v={v} x={20 + i * 190} base={140} w={30} g={10} u={10} />
          <Tx x={95 + i * 190} y={160} s={14} f>
            {a}
          </Tx>
          <Tx x={95 + i * 190} y={176} s={13} c={cor.verm} f>
            {b}
          </Tx>
        </g>
      ))}
    </Folha>
  );
}

function Pilhas() {
  const u = 6;
  const base = 160;
  return (
    <Folha h={220} r="Cinco pilhas: o primeiro termo tem só o 3; o segundo tem 3 e um 4; o terceiro, 3 e dois 4; o quarto, 3 e três 4; o quinto, 3 e quatro 4">
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 30 + i * 108;
        return (
          <g key={i}>
            <rect x={x} y={base - 3 * u} width={64} height={3 * u} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.6} />
            <Tx x={x + 32} y={base - 4} s={14}>
              3
            </Tx>
            {Array.from({ length: i }, (_, k) => (
              <g key={k}>
                <rect x={x} y={base - 3 * u - (k + 1) * 4 * u} width={64} height={4 * u} fill={cor.papel} stroke={cor.verm} strokeWidth={1.6} />
                <Tx x={x + 32} y={base - 3 * u - k * 4 * u - 7} s={14} c={cor.verm}>
                  +4
                </Tx>
              </g>
            ))}
            <Tx x={x + 32} y={base - 3 * u - i * 4 * u - 7} s={16} f>
              {3 + 4 * i}
            </Tx>
            <Pos x={x + 32} y={177} n={i + 1} />
            <Tx x={x + 32} y={206} s={13} c={cor.verm} f>
              {i === 0 ? "nenhum pulo" : i === 1 ? "1 pulo" : `${i} pulos`}
            </Tx>
          </g>
        );
      })}
    </Folha>
  );
}

function Meses() {
  const m = ["jan", "fev", "mar", "abr", "mai", "jun", "jul"];
  const cx = (i: number) => 40 + i * 80;
  return (
    <Folha h={220} r="De janeiro a julho: o 6º mês é junho, a 5 pulos; 6 meses depois é julho, a 6 pulos">
      <Fila t={[50, 60, 70, 80, 90, 100, 110]} s={Array(6).fill("+10")} w={44} g={36} x={18} fs={15} alvo={[5, 6]} />
      {m.map((t, i) => (
        <Tx key={t} x={cx(i)} y={124} s={13} b={400} f>
          {t}
        </Tx>
      ))}
      <Chave x1={cx(0)} x2={cx(5)} y={144} c={cor.verm} t="no 6º mês: 5 pulos, 50 + 5 * 10 = 100" />
      <Chave x1={cx(0)} x2={cx(6)} y={184} c={cor.verm} t="6 meses depois: 6 pulos, 50 + 6 * 10 = 110" />
    </Folha>
  );
}

function OutroTermo() {
  const x = (p: number) => 40 + (p - 1) * 34;
  return (
    <Folha h={172} r="Saindo da 7ª posição, 8 pulos para a frente chegam à 15ª e 5 pulos para trás chegam à 2ª">
      <Arco x1={x(7) + 8} x2={x(15) - 2} y={53} h={30} t="+8 * 4" s={14} />
      <Arco x1={x(7) - 8} x2={x(2) + 2} y={53} h={30} t="-5 * 4" s={14} />
      <Caixa x={x(2) - 20} y={56} t={10} e="alvo" />
      <Caixa x={x(7) - 20} y={56} t={30} />
      <Caixa x={x(15) - 20} y={56} t={62} e="alvo" />
      {Array.from({ length: 15 }, (_, i) => i + 1).map((p) => (
        <Pos key={p} x={x(p)} y={114} n={p} cheio={[2, 7, 15].includes(p)} />
      ))}
      <Chave x1={x(2)} x2={x(7) - 4} y={136} c={cor.verm} t="5 pulos para trás" />
      <Chave x1={x(7) + 4} x2={x(15)} y={136} c={cor.verm} t="8 pulos para a frente" />
    </Folha>
  );
}

function Distantes() {
  return (
    <Folha h={150} r="Do 3º termo, 11, ao 8º termo, 36, são 5 pulos que somam 25">
      <Fila t={[11, "", "", "", "", 36]} s={Array(5).fill("+r")} pos={[3, 4, 5, 6, 7, 8]} vazias={[1, 2, 3, 4]} />
      <Chave x1={60} x2={460} y={122} c={cor.verm} t="5 pulos somaram 36 − 11 = 25" />
    </Folha>
  );
}

function CemNaoPertence() {
  const x = (v: number) => 90 + (v - 95) * 42;
  return (
    <Folha h={140} r="A PA para em 95, 98, 101 e 104. O número 100 cai entre 98 e 101">
      <Traco d="M50 60H510" />
      {Array.from({ length: 10 }, (_, i) => 95 + i).map((v) => (
        <Traco key={v} d={`M${x(v)} 55v10`} e={1.2} />
      ))}
      {[95, 98, 101, 104].map((v, i) => (
        <g key={v}>
          <Caixa x={x(v) - 20} y={40} t={v} s={15} />
          <Pos x={x(v)} y={98} n={31 + i} />
        </g>
      ))}
      <Seta x1={x(100)} y1={118} x2={x(100)} y2={70} c={cor.verm} />
      <Tx x={x(100)} y={134} c={cor.verm} s={13} f>
        100: nenhum pulo para aqui
      </Tx>
    </Folha>
  );
}

function Multiplos() {
  return (
    <Folha h={160} r="98 fica antes de 100 e 301 fica depois de 300; de 105 a 294 são 27 pulos e 28 termos">
      <rect x={100} y={0} width={360} height={118} fill={cor.claro} />
      <Fila t={[98, 105, 112, "…", 294, 301]} s={[null, "+7", null, null, null]} pos={[null, 1, 2, null, 28, null]} vazias={[0, 5]} w={46} g={44} x={32} fs={15} />
      <Traco d="M100 14V118" c={cor.azul} e={2} />
      <Tx x={100} y={12} s={14} c={cor.azul} f>
        100
      </Tx>
      <Traco d="M460 14V118" c={cor.azul} e={2} />
      <Tx x={460} y={12} s={14} c={cor.azul} f>
        300
      </Tx>
      <Chave x1={145} x2={415} y={126} c={cor.verm} t="27 pulos de 7 e o 105, que já estava lá" />
    </Folha>
  );
}

function PassaZero() {
  const v = [8, 5, 2, -1, -4];
  return (
    <Folha h={220} r="Termos 15 a 19 da PA: 8, 5, 2, menos 1 e menos 4. O primeiro abaixo de zero é o 18º">
      <Colunas v={v} x={100} base={120} w={40} g={40} u={12} fs={15} cores={(i) => (i === 3 ? cor.marca : cor.papel)} />
      <Traco d="M60 120H500" e={2.4} />
      <Tx x={54} y={125} a="end" s={14} f>
        zero
      </Tx>
      {v.map((_, i) => (
        <Pos key={i} x={120 + i * 80} y={202} n={15 + i} cheio={i === 3} />
      ))}
    </Folha>
  );
}

function Nivela() {
  return (
    <Folha h={200} r="Colunas 7, 12 e 17: os 5 que sobram no 17 completam o 7, e as três ficam com 12">
      <Colunas v={[7, 12, 17]} x={100} base={160} w={40} g={120} u={8} topo={false} cores={(i) => (i === 1 ? cor.marca : cor.papel)} />
      <rect x={420} y={24} width={40} height={40} fill={cor.papel} stroke={cor.verm} strokeWidth={2} />
      <Tx x={440} y={50} c={cor.verm}>
        5
      </Tx>
      <rect x={100} y={64} width={40} height={40} fill={cor.papel} stroke={cor.verm} strokeWidth={2} strokeDasharray="5 4" />
      <Traco d="M94 64H470" tr="3 4" e={1.2} />
      <Traco d="M418 38Q280 0 146 70" c={cor.verm} e={1.8} />
      <path d="M144 72l9 -1l-5 -7z" fill={cor.verm} />
      {[7, 12, 17].map((n, i) => (
        <Tx key={n} x={120 + i * 160} y={178} s={17} f>
          {n}
        </Tx>
      ))}
      <Tx x={120} y={195} s={12.5} c={cor.verm} f>
        faltam 5
      </Tx>
      <Tx x={440} y={195} s={12.5} c={cor.verm} f>
        sobram 5
      </Tx>
      <Tx x={280} y={195} s={12.5} f>
        a média
      </Tx>
    </Folha>
  );
}

export function Pontas({ t, soma, w = 40, g = 40, passo = 24 }: { t: number[]; soma: string; w?: number; g?: number; passo?: number }) {
  const n = t.length;
  const m = Math.floor(n / 2);
  const x0 = Math.round((560 - n * w - (n - 1) * g) / 2 / 20) * 20;
  const y = 20 + m * passo;
  const cx = (i: number) => x0 + i * (w + g) + w / 2;
  return (
    <Folha h={y + 80} r={`Pares das pontas de ${t.join(", ")}: cada par soma ${soma}`}>
      {Array.from({ length: m }, (_, i) => {
        const a = cx(i);
        const b = cx(n - 1 - i);
        const alt = (m - i) * passo;
        return (
          <g key={i}>
            <path d={`M${a} ${y - 2}V${y - alt + 8}Q${a} ${y - alt} ${a + 8} ${y - alt}H${b - 8}Q${b} ${y - alt} ${b} ${y - alt + 8}V${y - 2}`} fill="none" stroke={cor.tinta} strokeWidth={1.5} />
            <Tx x={(a + b) / 2} y={y - alt + 5} s={14} f={cor.marca}>
              {soma}
            </Tx>
          </g>
        );
      })}
      <Fila t={t} y={y} w={w} g={g} x={x0} fs={w < 40 ? 15 : 17} />
    </Folha>
  );
}

function RuaPraca() {
  const pts = [0, 1, 2, 3, 4].map((i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    return [440 + 62 * Math.cos(a), 88 + 62 * Math.sin(a), 440 + 40 * Math.cos(a + Math.PI / 5), 88 + 40 * Math.sin(a + Math.PI / 5)];
  });
  return (
    <Folha h={200} r="Em uma rua de 60 metros há 6 postes e 5 vãos de 12 metros; em uma praça de 60 metros de volta há 5 postes e 5 vãos">
      <Traco d="M30 100H290" e={2.4} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          <Traco d={`M${30 + i * 52} 100V58`} e={3} />
          <circle cx={30 + i * 52} cy={54} r={6} fill={cor.marca} stroke={cor.tinta} strokeWidth={1.6} />
          <Pos x={30 + i * 52} y={118} n={i + 1} />
          {i < 5 && (
            <Tx x={56 + i * 52} y={94} s={13} c={cor.verm} f>
              12
            </Tx>
          )}
        </g>
      ))}
      <Tx x={160} y={166} f>
        rua de 60 m, com poste nas pontas
      </Tx>
      <Tx x={160} y={186} c={cor.verm} f>
        5 vãos, 6 postes
      </Tx>
      <circle cx={440} cy={88} r={62} fill={cor.papel} stroke={cor.tinta} strokeWidth={2.4} />
      {pts.map(([x, y, mx, my], i) => (
        <g key={i}>
          <Pos x={x} y={y} n={i + 1} />
          <Tx x={mx} y={my + 4} s={13} c={cor.verm}>
            12
          </Tx>
        </g>
      ))}
      <Tx x={440} y={174} f>
        praça com 60 m de volta
      </Tx>
      <Tx x={440} y={192} c={cor.verm} f>
        5 vãos, 5 postes
      </Tx>
    </Folha>
  );
}

function DuasEscadas() {
  const v = [2, 5, 8, 11];
  const u = 11;
  const base = 170;
  return (
    <Folha h={210} r="A escada 2, 5, 8, 11 e uma cópia dela virada formam um retângulo de 4 colunas com altura 13">
      <Colunas v={v} x={40} base={base} w={40} g={0} u={u} fs={14} />
      <Tx x={120} y={190} f>
        a soma que eu quero
      </Tx>
      <Seta x1={222} y1={110} x2={270} y2={110} />
      <Colunas v={v} x={300} base={base} w={40} g={0} u={u} topo={false} />
      {v.map((n, i) => {
        const k = 13 - n;
        return (
          <g key={i}>
            <rect x={300 + i * 40} y={base - 13 * u} width={40} height={k * u} fill={cor.tinta} stroke={cor.papel} strokeWidth={1.2} />
            <Tx x={320 + i * 40} y={base - 13 * u + (k * u) / 2 + 6} s={15} c={cor.papel}>
              {k}
            </Tx>
            <Tx x={320 + i * 40} y={base - (n * u) / 2 + 6} s={15}>
              {n}
            </Tx>
          </g>
        );
      })}
      <Traco d={`M468 ${base - 13 * u}h6V${base}h-6`} e={1.4} />
      <Tx x={480} y={96} a="start" s={14} f>
        2 + 11
      </Tx>
      <Tx x={480} y={114} a="start" s={14} f>
        = 13
      </Tx>
      <Tx x={380} y={190} f>
        4 colunas de 13 = 52
      </Tx>
    </Folha>
  );
}

function UmOuTodos() {
  const v = Array.from({ length: 10 }, (_, i) => 2 + 0.5 * i);
  const painel = (x: number, cheia: (i: number) => boolean) => <Colunas v={v} x={x} base={110} w={16} g={7} u={13} risco={false} topo={false} cores={(i) => (cheia(i) ? cor.marca : cor.papel)} />;
  return (
    <Folha h={160} r="À esquerda, só a 10ª coluna está marcada: 6,5 km. À direita, as dez colunas estão marcadas: 42,5 km">
      {painel(20, (i) => i === 9)}
      {painel(312, () => true)}
      <Tx x={132} y={132} f>
        no 10º dia
      </Tx>
      <Tx x={132} y={151} c={cor.tinta} s={16} f>
        6,5 km
      </Tx>
      <Tx x={424} y={132} f>
        nos 10 primeiros dias
      </Tx>
      <Tx x={424} y={151} s={16} f>
        42,5 km
      </Tx>
    </Folha>
  );
}

function PedacoDaSoma() {
  return (
    <Folha h={140} r="Dos 15 primeiros termos, saem os 5 primeiros e sobram os termos do 6º ao 15º">
      <Chave x1={40} x2={520} y={26} cima t="S_{15}: os quinze" />
      {Array.from({ length: 15 }, (_, i) => (
        <Caixa key={i} x={40 + i * 32} y={40} w={32} h={34} t={i + 1} s={13} e={i < 5 ? "clara" : "alvo"} />
      ))}
      <Chave x1={42} x2={198} y={92} t="sai o S_5" c={cor.verm} />
      <Chave x1={202} x2={520} y={92} t="ficam 10 termos: 15 − 6 + 1" />
    </Folha>
  );
}

/* ------------------------------ texto ------------------------------ */

export function P2() {
  return (
    <Parte n={2} emblema={emblemas[1]}>
      <Sec id="pa-razao">
        <P>Quando cada termo, a partir do segundo, é o anterior somado com **sempre o mesmo número**, temos uma progressão aritmética, a PA. O número que se repete se chama **razão**, e na prova ele aparece com a letra #r#.</P>
        <Ex>
          <P>O painel do balcão preferencial chama estas senhas:</P>
          <Fig>
            <Folha h={120} r="PA 3, 7, 11, 15, 19 com pulos de mais 4">
              <Fila t={[3, 7, 11, 15, 19]} s={["+4", "+4", "+4", "+4"]} />
            </Folha>
          </Fig>
          <P>De 3 para 7 somou 4. De 7 para 11, 4 de novo. É esse 4 repetido nos arcos que faz a fila ser uma PA, e ele é a razão.</P>
        </Ex>
        <P>No papel, eu acho a razão escolhendo um termo e tirando dele o que veio **antes**:</P>
        <Conta l={["r = a_2 - a_1 // quem chegou, menos quem estava antes", "r = 7 - 3", "r = @r{4} // cada senha é 4 a mais que a anterior"]} />
        <Dupla
          ruim={["3 - 7 = -4", "Comecei por quem estava antes. O sinal de menos diz que a fila desce, e ela está subindo."]}
          bom={["7 - 3 = 4", "Comecei por quem chegou. O termo da direita vem primeiro na conta."]}
        />
        <P>Agora um caso que quase serve: 3, 7, 11, 16. As diferenças são 4, 4 e 5. As duas primeiras concordam e a última não. Faltou o “sempre o mesmo número”, então não é PA. Uma diferença só que fuja já derruba a sequência inteira.</P>
        <h4>Quando os números são negativos</h4>
        <P>Na PA −9, −6, −3, 0, 3, a conta fica assim:</P>
        <Conta l={["r = a_2 - a_1", "r = -6 - (-9) // tirar um número negativo é somar", "r = -6 + 9", "r = @r{3} // positiva: a fila sobe"]} />
        <P>Calma com esses dois sinais juntos. Na reta dá para enxergar sem a regra: para sair do −9 e chegar ao −6, eu ando 3 casas para a direita. Andar para a direita é somar.</P>
        <Fig>
          <RetaNegativos />
        </Fig>
        <P>{`A razão também pode ser quebrada. Em 0,5; 0,8; 1,1; 1,4, a razão é 0,3. Com fração vale o mesmo, só que a conta pede denominadores iguais. Eu deixei esse caso para a [[fracoes]], pois ele caiu em 2024.`}</P>
      </Sec>

      <Sec id="pa-tipos">
        <P>O sinal da razão diz para que lado a fila anda.</P>
        <Fig>
          <TresEscadas />
        </Fig>
        <Trechos
          l={[
            ["#r > 0#", "Cada degrau sobe: PA crescente."],
            ["#r < 0#", "Cada degrau desce: PA decrescente. Somar −3 é o mesmo que tirar 3."],
            ["#r = 0#", "O zero é o limite entre os dois. A fila não sobe nem desce, e a PA se chama constante. Ela continua sendo PA, pois soma sempre o mesmo número, que no caso é 0."],
          ]}
        />
        <P>Repare que quem decide é o sinal da **razão**, e não o dos termos. A fila −9, −6, −3 só tem números negativos e é crescente, pois #r = 3#.</P>
      </Sec>

      <Sec id="pa-termo">
        <P>Na PA 3, 7, 11, 15, …, qual é o 20º termo? Escrever os vinte resolveria, porém a posição pode ser 200. Então eu conto pulos no lugar de escrever termos.</P>
        <Fig>
          <Pilhas />
        </Fig>
        <P>Olhe a linha de baixo. O 1º termo não deu pulo nenhum: ele já estava lá, valendo 3. O 2º deu um pulo de 4. O 5º deu quatro. A quantidade de pulos é sempre a posição **menos 1**, e esse 1 que falta é o primeiro termo, que chegou sem pular.</P>
        <P>Para o 20º termo, então, são 19 pulos:</P>
        <Fig>
          <Folha h={150} r="Do 1º ao 20º termo há 19 pulos de 4">
            <Fila t={[3, 7, 11, "…", "?"]} s={["+4", "+4", "+4", "+4"]} pos={[1, 2, 3, null, 20]} alvo={[4]} x={100} />
            <Chave x1={120} x2={440} y={122} c={cor.verm} t="do 1º ao 20º: 19 pulos" />
          </Folha>
        </Fig>
        <Conta l={["a_{@p{20}} = 3 + @p{19}*@r{4} // sai do 3 e dá 19 pulos de 4", "a_{20} = 3 + 76 // a multiplicação vem antes da soma", "a_{20} = 79 // o valor da 20ª caixa"]} />
        <P>Por que multiplicar antes de somar? Compare:</P>
        <Dupla
          ruim={["(3 + 19)*4 = 88", "O 3 entrou na multiplicação e foi contado quatro vezes."]}
          bom={["3 + 19*4 = 79", "O 3 entra uma vez só, no começo. Quem se repete é o pulo."]}
        />
        <P>Escrevendo isso para qualquer posição, temos o **termo geral** da PA:</P>
        <Regra f="a_n = a_1 + (@p{n - 1})*@r{r}" />
        <Trechos
          l={[
            ["#a_n#", "O termo que eu quero achar."],
            ["#a_1#", "De onde eu saio."],
            ["#n - 1#", "Quantos pulos eu dou até a posição #n#."],
            ["#r#", "O tamanho de cada pulo."],
          ]}
        />
        <P>Se eu usasse 20 pulos, pararia no 21º termo, que é 83. Para saber se o #n - 1# entrou certo, eu testo a conta com um termo que já está na lista: #a_4 = 3 + 3*4 = 15#. O 15 está mesmo na 4ª caixa.</P>
        <MexaProgressao tipo="pa" />
        <Ex r="Com outras palavras">
          <P>Este é o mesmo problema, agora escrito como a banca escreve. Embaixo de cada trecho está o que eu anoto no caderno de prova:</P>
          <Marcado>{`Uma unidade digitalizou {3 processos|de onde saio} no {primeiro dia|posição 1} de um mutirão. {A cada dia|o pulo se repete}, digitalizou {4 a mais|soma: razão 4} que no dia anterior. Quantos processos digitalizou {no 20º dia|quer um termo: 19 pulos}?`}</Marcado>
          <P>{`“A mais” pede soma, e “a cada dia” diz que ela se repete. “No 20º dia” pergunta sobre um dia só, e não sobre o total dos vinte. Os números são os mesmos, a conta também: 79 processos.`}</P>
        </Ex>
        <P>A banca pode entregar a PA já arrumada, no formato #a_n = 4n - 1#. É a mesma fila: #4*1 - 1 = 3#, #4*2 - 1 = 7#, #4*3 - 1 = 11#. Nesse formato, o número que multiplica o #n# é a razão, pois cada vez que o #n# sobe 1, o termo sobe 4. Já o −1 não é o primeiro termo. O primeiro termo só aparece quando eu troco #n# por 1.</P>
        <P>{`E de onde saiu esse −1? Eu dou um pulo **para trás** a partir do 3 e paro em −1, em uma posição 0 que não existe na fila:`}</P>
        <Fig>
          <TermoZero />
        </Fig>
        <P>{`Saindo dessa posição 0, chegar à posição #n# custa #n# pulos, sem tirar 1. É por isso que #4n - 1# e #3 + (n - 1)*4# dão sempre o mesmo resultado: uma sai do zero, a outra sai do primeiro.`}</P>
      </Sec>

      <Sec id="pa-depois">
        <P>Este é o trecho que eu sublinho primeiro em problema de texto, pois ele muda o número de pulos.</P>
        <Ex>
          <P>Rita guardou R$ 50 em janeiro. A cada mês, guarda R$ 10 a mais que no mês anterior.</P>
          <Fig>
            <Meses />
          </Fig>
          <P>“Quanto ela guarda **no 6º mês**?” O 6º mês é uma posição. Para virar pulo, tiro 1: são 5 pulos, e a resposta é R$ 100.</P>
          <P>“Quanto ela guarda **6 meses depois** de janeiro?” Aqui o 6 já conta os pulos. Não tiro nada: são 6 pulos, e a resposta é R$ 110.</P>
        </Ex>
        <Trechos
          l={[
            ["no 6º mês, na 6ª semana, o 6º termo", "Deu a **posição**. Pulos = 6 − 1."],
            ["6 meses depois, após 6 semanas, passados 6 dias", "Deu os **pulos**. Uso o 6 direto."],
          ]}
        />
        <h4>Quando a banca dá o nome do mês</h4>
        <P>{`O enunciado pode dizer só “em julho”. Aí eu numero os meses antes de contar: janeiro é 1, julho é 7, e de um ao outro são #7 - 1 = 6# pulos. Se o período atravessa dezembro, eu continuo a numeração, em vez de voltar para o 1:`}</P>
        <Fig>
          <MesesVirada />
        </Fig>
        <P>{`De outubro, 10, a março, 15, são 5 pulos. Quem usa o 3 de março monta #3 - 10#, e a conta não diz nada.`}</P>
        <P>{`E “de outubro a março, **inclusive**”? Agora ele quer a quantidade de meses, e as duas pontas contam: são 6. Os 5 pulos servem para achar o valor de março. Os 6 meses servem para somar tudo.`}</P>
      </Sec>

      <Sec id="pa-outro">
        <P>Nem sempre a banca dá o primeiro termo. Isso não atrapalha, pois eu posso sair de qualquer caixa conhecida. A quantidade de pulos é a posição de chegada menos a posição de saída.</P>
        <Ex>
          <P>Em uma PA de razão 4, o 7º termo é 30. Quais são o 15º e o 2º?</P>
          <Fig>
            <OutroTermo />
          </Fig>
          <P>Para a frente, de 7 até 15:</P>
          <Conta l={["15 - 7 = @p{8} pulos // chegada menos saída", "a_{15} = 30 + @p{8}*@r{4} // sai do 30, que é o 7º", "a_{15} = 62"]} />
          <P>Para trás, de 7 até 2:</P>
          <Conta l={["2 - 7 = @p{-5} pulos // o sinal de menos avisa que estou voltando", "a_2 = 30 - @p{5}*@r{4} // cada pulo para trás tira 4", "a_2 = 10"]} />
        </Ex>
        <Regra f="a_n = a_k + (@p{n - k})*@r{r}" l="#a_k# é o termo que eu já conheço, e #k# é o lugar dele. Quando #k = 1#, voltamos à fórmula anterior." />
      </Sec>

      <Sec id="pa-distantes">
        <P>Às vezes a razão não vem, e os dois termos conhecidos não são vizinhos.</P>
        <Ex>
          <P>Em uma PA, #a_3 = 11# e #a_8 = 36#. Qual é a razão? E o primeiro termo?</P>
          <Fig>
            <Distantes />
          </Fig>
          <P>Eu desenho as caixas vazias entre os dois antes de calcular. Do 3º ao 8º são 5 pulos, e nesses 5 pulos a fila andou 25.</P>
          <Conta l={["36 - 11 = 25 // quanto andou", "8 - 3 = 5 // em quantos pulos", "r = 25 ÷ 5 = @r{5}"]} />
          <P>Por que 5, e não 6? Se eu contar as caixas da 3ª até a 8ª, dá 6. Porém quem soma a razão é o pulo que fica **entre** as caixas, e entre 6 caixas cabem 5 pulos.</P>
          <P>Para o primeiro termo, volto 2 pulos a partir do 11: #11 - 2*5 = 1#. A fila é 1, 6, 11, 16, 21, 26, 31, 36, e o 36 caiu mesmo na 8ª caixa.</P>
        </Ex>
        <P>{`Se a fila desce, a ordem da subtração cuida do sinal. Com #a_2 = 40# e #a_6 = 12#, a conta é #12 - 40 = -28# em #6 - 2 = 4# pulos, e #r = -28 ÷ 4 = -7#. O que eu não posso é começar pelo 6º em cima e pelo 2º embaixo. As duas subtrações começam pelo mesmo termo.`}</P>
      </Sec>

      <Sec id="pa-posicao">
        <P>Agora a pergunta vem ao contrário. O valor é conhecido e falta o lugar dele.</P>
        <Ex>
          <P>Na PA 5, 8, 11, …, que posição ocupa o número 92?</P>
          <Conta l={["92 - 5 = 87 // distância até o 92", "87 ÷ 3 = 29 // quantos pulos de 3 cabem nela", "n = 29 + 1 = @p{30}"]} />
          <P>O 29 parece a resposta, e ele pode estar entre as alternativas. Porém 29 é a quantidade de pulos. Quem sai da 1ª caixa e dá 29 pulos para na 30ª. Voltando ao enunciado, ele pediu a posição, então eu somo o 1.</P>
        </Ex>
        <P>Dá para usar a fórmula e chegar ao mesmo lugar: #92 = 5 + (n - 1)*3#. Passando o 5 para o outro lado, #87 = (n - 1)*3#. Dividindo por 3, #29 = n - 1#. É a mesma conta, com o “somar 1” escondido no último passo.</P>
        <P>Colocando a ida em cima e a volta embaixo, dá para ver que eu só desfaço cada operação, da última para a primeira:</P>
        <Fig>
          <Esteira
            r="Ida: posição 30, menos 1 dá 29, vezes 3 dá 87, mais 5 dá 92. Volta: 92, menos 5 dá 87, dividido por 3 dá 29, mais 1 dá 30"
            l={[
              { t: "da posição|ao termo", v: [30, 29, 87, 92], o: ["-1", "*3", "+5"], alvo: 3 },
              { t: "do termo|à posição", v: [92, 87, 29, 30], o: ["-5", "÷3", "+1"], alvo: 3 },
            ]}
          />
        </Fig>
        <Ex r="EX.">
          <P>E o número 100, pertence a essa PA?</P>
          <Conta l={["100 - 5 = 95 // distância até o 100", "95 ÷ 3 = 31, e sobram 2 // 31 pulos inteiros não alcançam o 100"]} />
          <P>Não existe pedaço de pulo. Com 31 pulos eu estou em 98; com 32, em 101. O 100 fica no vão entre os dois, e por isso não é termo da PA.</P>
          <Fig>
            <CemNaoPertence />
          </Fig>
        </Ex>
        <h4>Divisão exata ainda não basta</h4>
        <P>{`Agora teste o 2 na mesma PA 5, 8, 11, … A conta é #2 - 5 = -3# e #-3 ÷ 3 = -1#. Deu exata, sem resto. Porém o sinal de menos diz que o pulo foi **para trás**, e antes do 5 não existe caixa:`}</P>
        <Fig>
          <AntesDoComeco />
        </Fig>
        <P>Então são três perguntas para dizer que um número pertence à PA:</P>
        <Trechos
          l={[
            ["a divisão deu exata?", "Sobrou resto, não pertence. É o caso do 100."],
            ["os pulos são zero ou mais?", "Deu negativo, o número ficou antes do começo. É o caso do 2."],
            ["a fila tem fim?", "Em uma PA de 20 termos, a posição não passa de 20. O 92 é o 30º, então nessa fila curta ele não entraria."],
          ]}
        />
      </Sec>

      <Sec id="pa-multiplos">
        <P>Os múltiplos de 7 formam uma PA de razão 7. Contar quantos existem em um intervalo é achar a posição do último.</P>
        <Ex>
          <P>Quantos múltiplos de 7 existem entre 100 e 300?</P>
          <Fig>
            <Multiplos />
          </Fig>
          <P>Primeiro eu procuro quem abre e quem fecha a fila. A divisão mostra os dois:</P>
          <Conta solta l={["100 ÷ 7 = 14, resto 2 // #14*7 = 98# ficou antes do 100", "15*7 = 105 // o primeiro que entra", "300 ÷ 7 = 42, resto 6 // ainda cabe o 42", "42*7 = 294 // o último que entra"]} />
          <P>Agora é a conta de posição da seção anterior:</P>
          <Conta l={["294 - 105 = 189 // distância do primeiro ao último", "189 ÷ 7 = 27 pulos // quantas vezes andei 7", "27 + 1 = 28 múltiplos"]} />
          <P>O +1 é o próprio 105, que já estava na fila antes do primeiro pulo.</P>
        </Ex>
        <P>Nesse exemplo os limites, 100 e 300, não são múltiplos de 7, então não importa se eles entram. Caso fossem, a palavra do enunciado decidiria. Veja com 105 e 294:</P>
        <Trechos
          l={[
            ["de 105 a 294, inclusive", "Os dois entram: 28 múltiplos."],
            ["maiores que 105 e menores que 294", "Os dois saem: 28 − 2 = 26 múltiplos."],
            ["maiores que 105, até 294", "O 105 sai e o 294 fica: 27 múltiplos."],
          ]}
        />
        <P>{`Quando a banca escreve só “entre”, eu procuro outra palavra que decida, como “inclusive” ou “excluindo os extremos”. Se não houver nenhuma, “entre” quer dizer do lado de dentro, sem as pontas.`}</P>
      </Sec>

      <Sec id="pa-passa">
        <P>“Qual é o primeiro termo negativo?” e “qual é o primeiro termo maior que 100?” são a mesma pergunta: em que pulo eu atravesso a marca.</P>
        <Ex>
          <P>Na PA 50, 47, 44, …, que posição ocupa o primeiro termo negativo?</P>
          <P>Negativo quer dizer **menor que zero**. Então eu conto quantos pulos de 3 cabem em 50 antes de atravessar o zero:</P>
          <Conta l={["50 ÷ 3 = 16, resto 2"]} />
          <P>Com 16 pulos eu paro no 2, que ainda é positivo. O próximo pulo atravessa. São 17 pulos, 18ª posição:</P>
          <Conta l={["a_{@p{18}} = 50 - 17*3 // sai do 50 e desce 17 vezes", "a_{18} = 50 - 51", "a_{18} = -1 // o primeiro abaixo de zero"]} />
          <Fig>
            <PassaZero />
          </Fig>
        </Ex>
        <h4>Sobrou resto ou deu exato</h4>
        <P>Vamos testar o limite. Na PA 48, 45, 42, …, a divisão é exata: #48 ÷ 3 = 16#. Com 16 pulos eu caio em cima do zero. O zero é negativo? Não, ele não é nem positivo nem negativo. Então o primeiro negativo é o seguinte, −3, na 18ª posição. Caso a pergunta fosse “primeiro termo **não positivo**”, o zero serviria, e a resposta seria a 17ª.</P>
        <Ex r="EX.">
          <P>{`Na PA 2, 9, 16, …, qual é o primeiro termo maior que 100? A distância é 98, e #98 ÷ 7 = 14# dá certinho, então #a_{@p{15}} = 100#.`}</P>
          <Trechos
            l={[
              ["maior que 100", "O 100 não é maior que ele mesmo. Fica de fora, e a resposta é o próximo: 107, na 16ª posição."],
              ["pelo menos 100", "O 100 serve. A resposta é 100, na 15ª posição."],
              ["maior ou igual a 100", "Diz o mesmo que “pelo menos”: 15ª posição."],
            ]}
          />
          <P>Só trocou a palavra, e a posição andou uma casa. Por isso, quando a divisão dá exata, eu paro e releio o enunciado.</P>
        </Ex>
        <Fig>
          <PassaDecide />
        </Fig>
        <h4>O último antes de passar</h4>
        <P>A banca também pergunta pelo outro lado da marca: “qual é o maior termo **menor** que 100?”, “qual é o **último** mês em que ainda…?”. Na mesma PA 2, 9, 16, …, eu escrevo os vizinhos do 100:</P>
        <Fig>
          <AntesEDepois />
        </Fig>
        <Trechos
          l={[
            ["maior termo menor que 100", "O 100 não é menor que ele mesmo. Fico um pulo antes: 93, na 14ª posição."],
            ["maior termo que não passa de 100", "O 100 não passa dele mesmo. Ele serve: 15ª posição."],
          ]}
        />
        <P>São duas decisões, e eu tomo uma de cada vez. Ele quer o primeiro que passa ou o último que ainda não passou? E, se a conta parar em cima da marca, a marca serve?</P>
        <Tab
          cab={["A pergunta", "Sobrou resto", "Exata, e a marca não serve", "Exata, e a marca serve"]}
          lin={[
            ["o **primeiro** que passa", "quociente + 1", "quociente + 1", "o quociente"],
            ["o **último** antes de passar", "o quociente", "quociente − 1", "o quociente"],
          ]}
        />
        <P>A marca serve com “pelo menos”, “no mínimo”, “no máximo”, “até” e “não passa de”. Ela não serve com “maior que”, “menor que”, “mais de”, “abaixo de” e “negativo”. Em fila que desce a tabela é a mesma, só que ali passar é ficar abaixo.</P>
        <P>{`Cuidado com uma coisa: essa tabela dá **pulos**. Para virar posição, ainda somo 1. São dois “mais 1” com motivos diferentes, e às vezes eu preciso dos dois. No 50, 47, 44, … foi assim: a divisão deu 16, precisei de 17 pulos para atravessar, e 17 pulos param na 18ª posição.`}</P>
      </Sec>

      <Sec id="pa-meio">
        <P>Em três termos seguidos de uma PA, o do meio é a **média** dos vizinhos: soma os dois e divide por 2.</P>
        <Ex>
          <P>Os termos 7, 12, 17 têm razão 5.</P>
          <Fig>
            <Nivela />
          </Fig>
          <P>O 7 está 5 abaixo do 12, e o 17 está 5 acima. O que sobra em um completa o outro, e os dois juntos valem dois 12.</P>
          <Conta l={["@f{7 + 17}{2} = @f{24}{2} = 12"]} />
        </Ex>
        <P>Essa ideia serve quando a banca esconde os termos atrás de um #x#.</P>
        <Ex r="EX.">
          <P>“Os números #x + 1#, #3x# e #4x + 2# formam, nessa ordem, uma PA. Qual é a razão?”</P>
          <P>“Nessa ordem” diz que #3x# é o do meio. Então o dobro dele é a soma dos vizinhos:</P>
          <Conta l={["2*3x = (x + 1) + (4x + 2) // o dobro do meio é a soma dos vizinhos", "6x = 5x + 3 // juntei os x e juntei os números", "x = 3 // é o #x#, e ainda não a razão"]} />
          <Fig>
            <XisTermos />
          </Fig>
          <P>A conta ainda não acabou, pois a pergunta era a razão, e o 3 é o #x#. Troco o #x# por 3 e escrevo os três termos: 4, 9, 14. A razão é #9 - 4 = 5#.</P>
        </Ex>
        <P>Quando a questão dá a **soma** dos três, o do meio sai na primeira linha. “Três irmãos têm idades em PA que somam 45 anos, e o mais velho tem 8 anos a mais que o mais novo.” Os vizinhos se equilibram em volta do meio, então a soma é três vezes ele:</P>
        <Conta solta l={["45 ÷ 3 = 15 // idade do irmão do meio", "8 ÷ 2 = 4 // do mais novo ao mais velho são 2 pulos", "11, 15 e 19 // 15 − 4, 15 e 15 + 4"]} />
        <P>Com cinco termos em PA, a mesma ideia: a soma dividida por 5 dá o do meio. E com quatro? Aí não existe um termo no meio:</P>
        <Fig>
          <SemMeio />
        </Fig>
        <P>{`A soma de 3, 7, 11, 15 é 36, e #36 ÷ 4 = 9#. O 9 não está na fila. Ele é a metade do caminho entre os dois centrais. Então, com quantidade **par** de termos, a média serve para fazer conta, porém eu não posso responder que ela é um dos termos.`}</P>
      </Sec>

      <Sec id="pa-pontas">
        <P>Em uma PA, o primeiro com o último somam o mesmo que o segundo com o penúltimo, e assim por diante até o centro. Esses pares são chamados de **termos equidistantes** dos extremos, ou seja, à mesma distância das pontas.</P>
        <Fig>
          <Pontas t={[2, 5, 8, 11, 14, 17]} soma="19" />
        </Fig>
        <P>Do 2 para o 5 ganhei 3. Do 17 para o 14 perdi 3. Um compensa o outro, e a soma fica parada em 19.</P>
        <P>Dá para reconhecer o par sem desenhar: somo as **posições**. #1 + 6 = 7#, #2 + 5 = 7#, #3 + 4 = 7#. Posições com a mesma soma, termos com a mesma soma.</P>
        <Ex r="EX.">
          <P>{`“Em uma PA, #a_3 + a_{10} = 40#. Quanto vale #a_5 + a_8#?”`}</P>
          <P>Não dá para achar cada termo, e nem precisa. Sabendo que as posições 3 e 10 somam 13, eu olho se o outro par também soma: #5 + 8 = 13#. Então #a_5 + a_8 = 40#.</P>
          <P>{`Já #a_4 + a_8# não serve, pois #4 + 8 = 12#. E #a_{13}# sozinho também não: a igualdade é entre pares, com dois termos de cada lado.`}</P>
        </Ex>
      </Sec>

      <Sec id="pa-inserir">
        <P>Inserir, ou **interpolar**, é colocar termos entre dois números dados para que a fila inteira vire uma PA.</P>
        <Ex>
          <P>Inserir 4 meios aritméticos entre 10 e 35.</P>
          <Fig>
            <Folha h={120} r="10, quatro caixas vazias e 35: seis termos e cinco pulos">
              <Fila t={[10, "", "", "", "", 35]} s={Array(5).fill("+r")} vazias={[1, 2, 3, 4]} />
            </Folha>
          </Fig>
          <P>Eu desenho as caixas antes da conta. São 4 vazias mais as 2 pontas: 6 termos. Entre 6 termos cabem 5 pulos.</P>
          <Conta l={["35 - 10 = 25 // quanto a fila anda ao todo", "r = 25 ÷ 5 = @r{5} // repartido em 5 pulos iguais"]} />
          <P>A fila completa ficará dessa forma: 10, 15, 20, 25, 30, 35. O número que a banca deu, 4, era o de caixas vazias. Os pulos são sempre um a mais que ele.</P>
        </Ex>
        <P>Na prova isso aparece com postes, árvores e placas. A dúvida que resta é se as pontas contam.</P>
        <Fig>
          <RuaPraca />
        </Fig>
        <P>Na rua, com poste nas duas pontas, há um poste a mais que vãos. Na praça, a volta se fecha: o último poste é vizinho do primeiro, e postes e vãos empatam. A palavra que eu procuro no enunciado é “ao redor de”, “em volta de” ou “pista circular”.</P>
      </Sec>

      <Sec id="pa-soma">
        <P>Para somar 1 + 2 + 3 + … + 10, eu junto o primeiro com o último, o segundo com o penúltimo, e assim por diante.</P>
        <Fig>
          <Pontas t={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]} soma="11" w={32} g={20} passo={22} />
        </Fig>
        <P>São os pares da seção anterior, todos valendo 11. Dez números formam 5 pares, pois cada par gasta dois números.</P>
        <Conta l={["5*11 = 55"]} />
        <P>É dessa divisão em pares que sai a fórmula da soma dos #n# primeiros termos:</P>
        <Regra f="S_n = @f{(a_1 + a_n)*n}{2}" />
        <Trechos
          l={[
            ["#a_1 + a_n#", "Quanto vale cada par."],
            ["#n#", "Quantos termos eu estou somando."],
            ["dividido por 2", "Cada par usa dois termos, então a quantidade de pares é a metade de #n#."],
          ]}
        />
        <P>Também dá para ver a fórmula em um desenho. Eu faço uma cópia da escada, viro de cabeça para baixo e encaixo em cima. Vira um retângulo, e a soma que eu quero é a metade dele.</P>
        <Fig>
          <DuasEscadas />
        </Fig>
        <P>#52 ÷ 2 = 26#, e #2 + 5 + 8 + 11 = 26#. Bateu.</P>
        <MexaSoma />
        <Ex>
          <P>Qual é a soma dos 20 primeiros termos de 4, 7, 10, …?</P>
          <P>A fórmula pede o último termo, #a_n#, e ele não foi dado. Então a primeira conta não é a soma. É o 20º termo:</P>
          <Conta l={["a_{@p{20}} = 4 + 19*@r{3} // 19 pulos até o último que eu somo", "a_{20} = 4 + 57 = 61"]} />
          <P>Agora sim, a soma:</P>
          <Conta l={["S_{20} = @f{(4 + 61)*20}{2} // cada par vale 65", "S_{20} = 65*10 // para facilitar, dividi o 20 por 2 antes de multiplicar: são 10 pares", "S_{20} = 650 // os 20 termos juntos"]} />
        </Ex>
        <P>E quando a quantidade é ímpar, quem fica sem par? Em 4, 7, 10, 13, 16, os pares são 4 com 16 e 7 com 13, e o 10 sobra no centro. Cada par vale 20, ou seja, dois 10. No fim, é como se fossem cinco 10:</P>
        <Fig>
          <NivelaImpar />
        </Fig>
        <Conta l={["S_5 = 5*10 = 50 // quantidade vezes o termo do meio"]} />
        <P>A fórmula dá o mesmo: #(4 + 16)*5 ÷ 2 = 50#. O atalho do termo do meio só existe quando há um termo no meio, ou seja, com quantidade ímpar.</P>
      </Sec>

      <Sec id="pa-termo-soma">
        <P>Os dados podem ser iguais e a pergunta pedir contas diferentes. Quem separa é uma palavra curta.</P>
        <Ex>
          <P>Um corredor fez 2 km no primeiro dia de treino e aumentou 0,5 km por dia.</P>
          <Fig>
            <UmOuTodos />
          </Fig>
          <Conta solta l={["a_{@p{10}} = 2 + 9*0,5 = 6,5 // no 10º dia: uma coluna", "S_{10} = (2 + 6,5)*5 = 42,5 // nos 10 primeiros dias: todas"]} />
        </Ex>
        <Tab
          cab={["O enunciado diz", "Eu calculo"]}
          lin={[
            ["**no** 12º dia, **na** 12ª fileira", "um termo: #a_{12}#"],
            ["**nos** 12 primeiros dias, **até** o 12º dia", "a soma: #S_{12}#, com o 12º incluído"],
            ["**antes do** 12º dia", "a soma até o 11º: #S_{11}#, pois o 12º fica de fora"],
            ["ao todo, no total, acumulado, juntou", "a soma"],
            ["do 6º ao 15º dia", "um pedaço da soma, com o 6º e o 15º dentro, como no exemplo abaixo"],
          ]}
        />
        <Ex r="EX.">
          <P>Na PA 4, 7, 10, …, qual é a soma do 6º ao 15º termo?</P>
          <Fig>
            <PedacoDaSoma />
          </Fig>
          <P>Eu somo os 15 primeiros e retiro os que não foram pedidos. Por que retiro #S_5#, e não #S_6#? Porque o 6º tem de ficar. Se eu tirasse os seis primeiros, ele iria embora junto.</P>
          <Conta l={["a_{15} = 4 + 14*3 = 46 // o último que entra na soma", "S_{15} = (4 + 46)*15 ÷ 2 = 375 // os 15 primeiros juntos", "S_5 = 50 // os 5 primeiros, já calculados na seção anterior", "375 - 50 = 325 // ficam os do 6º ao 15º"]} />
          <P>{`Outro caminho: tratar o 6º como se fosse o primeiro. #a_6 = 19#, #a_{15} = 46#, e são 10 termos, pois #15 - 6 + 1 = 10#. A soma é #(19 + 46)*5 = 325#.`}</P>
        </Ex>
      </Sec>

      <Sec id="pa-falta-n">
        <P>Quando o enunciado dá a soma e pergunta quantos termos foram usados, o #n# aparece duas vezes na fórmula: uma sozinho e outra dentro do #a_n#. Dá equação do 2º grau. Com alternativas na frente, eu prefiro testar.</P>
        <Ex>
          <P>“Rafael guardou R$ 10 na primeira semana e, a cada semana, R$ 5 a mais que na anterior. Em quantas semanas juntou R$ 325?” (A) 8 (B) 9 (C) 10 (D) 11 (E) 12</P>
          <P>Começo pela alternativa do meio. Se der menos que 325, subo; se der mais, desço.</P>
          <Conta l={["a_{10} = 10 + 9*5 = 55 // o depósito da 10ª semana", "S_{10} = (10 + 55)*5 = 325 // tudo o que juntou até ela"]} />
          <P>Bateu de primeira: 10 semanas. Se eu tivesse testado 9, daria #(10 + 50)*9 ÷ 2 = 270#. Faltariam 55, que é justamente o depósito da 10ª semana.</P>
          <P>Sem alternativas, a equação é #(10 + 5n + 5)*n ÷ 2 = 325#, que arruma em #n^2 + 3n = 130#. Escrevendo como #n*(n + 3) = 130#, eu procuro dois números com distância 3 e produto 130: 10 e 13.</P>
        </Ex>
        <h4>Quando o total passa de um valor</h4>
        <P>{`Rafael continua guardando 10, 15, 20, … Em que semana o **total** passa pela primeira vez de R$ 500? Aqui eu escrevo o acumulado perto do valor e olho onde ele atravessa:`}</P>
        <Tab
          cls="numeros"
          cab={["Semana", "10ª", "11ª", "12ª", "13ª"]}
          lin={[
            ["Depósito", "55", "60", "65", "70"],
            ["Total", "325", "385", "450", "==520=="],
          ]}
        />
        <Fig>
          <Total500 />
        </Fig>
        <P>{`Cada total é o anterior mais o depósito novo, que é o pedaço amarelo: #325 + 60 = 385#. Na 12ª semana a coluna ainda está embaixo da linha. A 13ª é a primeira que passa de 500.`}</P>
        <P>{`Trocando uma palavra, “em que semana o **depósito** passa de R$ 50?”, a pergunta volta a ser sobre um termo: #(50 - 10) ÷ 5 = 8# pulos dão exatamente 50, que não passa de 50. Mais um pulo, 9, e a resposta é a 10ª semana.`}</P>
        <h4>Quando a soma vem em fórmula</h4>
        <P>“A soma dos #n# primeiros termos de uma PA é #S_n = n^2 + 4n#. Qual é a razão?”</P>
        <Passos
          l={[
            "Troco #n# por 1: #S_1 = 1 + 4 = 5#. A soma de um termo só é o próprio primeiro termo, então #a_1 = 5#.",
            "Troco #n# por 2: #S_2 = 4 + 8 = 12#. Esse 12 **não** é o segundo termo. É o primeiro mais o segundo.",
            "Retiro o primeiro: #a_2 = 12 - 5 = 7#.",
            "Agora a razão: #r = 7 - 5 = 2#.",
          ]}
        />
        <Fig>
          <Acumula />
        </Fig>
        <P>{`O passo que decide é o segundo. A parte amarela é o que entrou por último. O #S# acumula, e para achar um termo só eu preciso tirar o acumulado anterior: #a_n = S_n - S_{n-1}#.`}</P>
      </Sec>

      <Sec id="pa-duas">
        <P>{`A banca pode colocar duas PAs lado a lado, como fez em 2023. Existem três perguntas possíveis, e cada uma tem um começo próprio.`}</P>
        <h4>Quando as duas ficam iguais?</h4>
        <Ex>
          <P>A seção X tem 10 processos e recebe 4 por dia. A seção Y tem 100 e baixa 6 por dia. Em que dia as duas têm a mesma quantidade?</P>
          <P>Eu escrevo uma embaixo da outra e crio uma terceira linha, a **diferença**:</P>
          <Tab
            cls="numeros"
            cab={["Dia", "1º", "2º", "3º", "…", "10º"]}
            lin={[
              ["X", "10", "14", "18", "…", "46"],
              ["Y", "100", "94", "88", "…", "46"],
              ["Y − X", "90", "80", "70", "…", "==0=="],
            ]}
          />
          <Fig>
            <Encontro />
          </Fig>
          <P>{`A terceira linha é uma PA de razão −10. Por que 10? Porque em um dia X sobe 4 e Y desce 6, e a distância encolhe pelos dois lados. Agora é uma fila só:`}</P>
          <Conta l={["90 ÷ 10 = 9 pulos // a distância encolhe 10 por dia", "9 + 1 = 10º dia // o 1º dia não pulou"]} />
          <P>{`E se as duas subissem? Com X subindo 4 e Y subindo 1, a distância encolheria só 3 por dia. Sentidos contrários somam, mesmo sentido subtrai.`}</P>
        </Ex>
        <h4>Quando a diferença é a menor?</h4>
        <P>{`É a mesma terceira linha. Se ela não parar no zero, eu olho o último valor de um lado e o primeiro do outro, e comparo sem o sinal. Foi essa a questão de 2023, resolvida na [[tj-pa]].`}</P>
        <h4>Que números aparecem nas duas?</h4>
        <Ex r="EX.">
          <P>Que termos são comuns às PAs 2, 5, 8, 11, … e 3, 7, 11, 15, …?</P>
          <Fig>
            <TermosComuns />
          </Fig>
          <P>{`O primeiro encontro eu acho escrevendo as duas: é o 11. O próximo só acontece quando uma quantidade inteira de pulos de 3 empata com uma quantidade inteira de pulos de 4. O primeiro número que serve para os dois é 12. Ele se chama **MMC** de 3 e 4, o mínimo múltiplo comum.`}</P>
          <P>{`Então os termos comuns formam outra PA: 11, 23, 35, …, com razão 12. O 10º termo comum é #11 + 9*12 = 119#.`}</P>
          <P>{`Repare que aqui “mesmo número” não quer dizer “mesma posição”. O 11 é o 4º termo de uma e o 3º da outra. No exemplo das seções, o 46 estava na mesma posição, pois a pergunta era sobre o mesmo dia.`}</P>
        </Ex>
      </Sec>
    </Parte>
  );
}
