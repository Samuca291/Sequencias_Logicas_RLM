import { emblemas } from "../emblemas";
import { Esteira, MaisUm, SomaOuProduto, TermoSeguinte } from "../figuras";
import { SobeDesce } from "../figurasNovas";
import { PotenciaPassa, SinalPelaPosicao } from "../figurasPadroes";
import { LadoArea } from "../figurasRevisao";
import { MexaProgressao } from "../mexer";
import { Arco, Caixa, Chave, Colunas, Fila, Folha, Grade, Seta, Traco, Tx, cor } from "../svg";
import { Conta, Dupla, Ex, Fig, Marcado, P, Parte, Regra, Sec, Tab, Trechos } from "../texto";
import { Pontas } from "./P2";

/* ---------------------------- figuras ---------------------------- */

function Arvore() {
  const niveis = [3, 6, 12, 24];
  const x = (n: number, i: number) => 100 + ((i + 0.5) * 440) / n;
  const y = (k: number) => 26 + k * 50;
  return (
    <Folha h={200} r="Três pessoas no começo; cada uma avisa duas; as linhas têm 3, 6, 12 e 24 pontos">
      {niveis.map((n, k) =>
        k === 3
          ? null
          : Array.from({ length: n * 2 }, (_, i) => <Traco key={`${k}-${i}`} d={`M${x(n, Math.floor(i / 2))} ${y(k)}L${x(n * 2, i)} ${y(k + 1)}`} e={1.1} c={cor.verm} />),
      )}
      {niveis.map((n, k) => (
        <g key={k}>
          {Array.from({ length: n }, (_, i) => (
            <circle key={i} cx={x(n, i)} cy={y(k)} r={k === 3 ? 5.5 : 7.5} fill={cor.tinta} />
          ))}
          <Caixa x={20} y={y(k) - 15} w={40} h={30} t={n} s={16} />
        </g>
      ))}
      {[0, 1, 2].map((k) => (
        <Tx key={k} x={40} y={y(k) + 30} s={12.5} c={cor.verm} f>
          *2
        </Tx>
      ))}
    </Folha>
  );
}

function Porcento() {
  const linha = (y: number, titulo: string, extra: number, total: string, fator: string) => {
    const L = 200;
    const e = Math.abs(extra) * L;
    return (
      <g>
        <Tx x={14} y={y + 26} a="start" f>
          {titulo}
        </Tx>
        <rect x={140} y={y} width={extra > 0 ? L : L - e} height={40} fill={extra > 0 ? cor.papel : cor.marca} stroke={cor.tinta} strokeWidth={1.6} />
        <Tx x={140 + (extra > 0 ? L : L - e) / 2} y={y + 26}>
          {extra > 0 ? "100%" : "fica 80%"}
        </Tx>
        <rect x={140 + (extra > 0 ? L : L - e)} y={y} width={e} height={40} fill={cor.papel} stroke={cor.verm} strokeWidth={1.8} strokeDasharray={extra > 0 ? undefined : "5 4"} />
        <Tx x={140 + (extra > 0 ? L : L - e) + e / 2} y={y + 25} s={12} c={cor.verm}>
          {extra > 0 ? "+20%" : "−20%"}
        </Tx>
        <Seta x1={392} y1={y + 20} x2={418} y2={y + 20} />
        <Tx x={426} y={y + 17} a="start" f>
          {total}
        </Tx>
        <Tx x={426} y={y + 36} a="start" c={cor.verm} s={15} f>
          {fator}
        </Tx>
      </g>
    );
  };
  return (
    <Folha h={140} r="Aumentar 20% deixa 120%, fator 1,20. Diminuir 20% deixa 80%, fator 0,80">
      {linha(20, "aumenta 20%", 0.2, "120 ÷ 100", "q = 1,20")}
      {linha(80, "diminui 20%", -0.2, "80 ÷ 100", "q = 0,80")}
    </Folha>
  );
}

function RealOuPorcento() {
  const painel = (x: number, v: number[], t: string, sub: string) => (
    <g>
      <Colunas v={v} x={x} base={170} w={40} g={16} u={0.42} risco={false} topo={v.map((n) => String(n).replace(".", ","))} cores={(i) => (i === 1 ? cor.marca : cor.papel)} />
      <Tx x={x + 104} y={190} f>
        {t}
      </Tx>
      <Tx x={x + 104} y={207} s={13} c={cor.verm} f>
        {sub}
      </Tx>
    </g>
  );
  return (
    <Folha h={220} r="Somando 50 reais por mês: 100, 150, 200, 250. Aumentando 50% por mês: 100, 150, 225, 337,5">
      {painel(40, [100, 150, 200, 250], "aumenta R$ 50 por mês", "PA: +50")}
      {painel(312, [100, 150, 225, 337.5], "aumenta 50% por mês", "PG: *1,50")}
    </Folha>
  );
}

function QuatroTipos() {
  const p: [string, string, number[]][] = [
    ["crescente", "q = 2", [1, 2, 4, 8]],
    ["decrescente", "q = 1/2", [8, 4, 2, 1]],
    ["constante", "q = 1", [4, 4, 4, 4]],
    ["alternante", "q = −2", [1, -2, 4, -8]],
  ];
  return (
    <Folha h={194} r="PG crescente 1, 2, 4, 8; decrescente 8, 4, 2, 1; constante 4, 4, 4, 4; alternante 1, menos 2, 4, menos 8">
      {p.map(([a, b, v], i) => (
        <g key={a}>
          {i > 0 && <Traco d={`M${i * 140} 10V186`} c={cor.cinza} e={0.9} tr="3 4" />}
          <Colunas v={v} x={i * 140 + 14} base={80} w={24} g={5} u={6.5} fs={12.5} />
          <Traco d={`M${i * 140 + 8} 80h124`} e={2} />
          <Tx x={i * 140 + 70} y={168} s={13.5} f>
            {a}
          </Tx>
          <Tx x={i * 140 + 70} y={185} s={13} c={cor.verm} f>
            {b}
          </Tx>
        </g>
      ))}
    </Folha>
  );
}

function Corrente() {
  return (
    <Folha h={200} r="Cada termo da PG 3, 6, 12, 24, 48 escrito como 3 vezes uma quantidade de fatores 2">
      {[0, 1, 2, 3, 4].map((i) => {
        const y = 8 + i * 38;
        return (
          <g key={i}>
            <Tx x={34} y={y + 21} s={16} f m>
              {`a_${i + 1}`}
            </Tx>
            <Tx x={58} y={y + 21} s={15} f>
              =
            </Tx>
            <Caixa x={76} y={y} w={36} h={30} t={3} s={15} />
            {Array.from({ length: i }, (_, k) => (
              <g key={k}>
                <rect x={118 + k * 42} y={y} width={36} height={30} fill={cor.papel} stroke={cor.verm} strokeWidth={1.6} />
                <Tx x={136 + k * 42} y={y + 20} s={15} c={cor.verm}>
                  *2
                </Tx>
              </g>
            ))}
            <Tx x={306} y={y + 21} a="start" s={14.5} f>
              {i === 0 ? "= 3" : i === 1 ? "= 3 * 2 = 6" : `= 3 * 2^${i} = ${3 * 2 ** i}`}
            </Tx>
            <Tx x={442} y={y + 21} a="start" s={13} c={cor.verm} f>
              {i === 0 ? "nenhum pulo" : i === 1 ? "1 pulo" : `${i} pulos`}
            </Tx>
          </g>
        );
      })}
    </Folha>
  );
}

function Relogio() {
  const cx = (i: number) => 40 + i * 80;
  return (
    <Folha h={180} r="De 0 a 120 minutos, de 20 em 20: 5, 10, 20, 40, 80, 160 e 320 bactérias, em 6 pulos">
      <Fila t={[5, 10, 20, 40, 80, 160, 320]} s={Array(6).fill("*2")} w={44} g={36} x={18} fs={15} alvo={[6]} />
      {[0, 20, 40, 60, 80, 100, 120].map((t, i) => (
        <Tx key={t} x={cx(i)} y={124} s={13} b={400} f>
          {`${t} min`}
        </Tx>
      ))}
      <Chave x1={cx(0)} x2={cx(6)} y={142} c={cor.verm} t="120 ÷ 20 = 6 pulos" />
    </Folha>
  );
}

function Desvaloriza() {
  const v = [10000, 8000, 6400, 5120];
  const u = 0.012;
  return (
    <Folha h={180} r="Equipamento de 10.000 reais que perde 20% ao ano: 8.000, 6.400 e 5.120 depois de 3 anos">
      {v.map((n, i) => {
        const x = 60 + i * 124;
        return (
          <g key={n}>
            {i > 0 && <rect x={x} y={144 - v[i - 1] * u} width={64} height={(v[i - 1] - n) * u} fill={cor.papel} stroke={cor.verm} strokeWidth={1.4} strokeDasharray="4 3" />}
            <rect x={x} y={144 - n * u} width={64} height={n * u} fill={i === 3 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.6} />
            <Tx x={x + 32} y={138} s={14}>
              {n.toLocaleString("pt-BR")}
            </Tx>
            {i > 0 && (
              <>
                <Seta x1={x - 54} y1={110} x2={x - 6} y2={110} c={cor.verm} />
                <Tx x={x - 31} y={103} s={13} c={cor.verm} f>
                  *0,8
                </Tx>
              </>
            )}
            <Tx x={x + 32} y={163} s={13} b={400} f>
              {i === 0 ? "novo" : i === 1 ? "depois de 1 ano" : `depois de ${i}`}
            </Tx>
          </g>
        );
      })}
    </Folha>
  );
}

function RetanguloQuadrado() {
  return (
    <Folha h={172} r="Um retângulo de 4 por 36 e um quadrado de 12 por 12 têm, os dois, 144 quadradinhos">
      <rect x={40} y={60} width={360} height={40} fill={cor.papel} />
      <Grade x={40} y={60} w={360} h={40} passo={10} c={cor.cinza} e={0.6} />
      <rect x={40} y={60} width={360} height={40} fill="none" stroke={cor.tinta} strokeWidth={2} />
      <Tx x={220} y={52} s={15} f>
        36
      </Tx>
      <Tx x={28} y={85} s={15} f>
        4
      </Tx>
      <Tx x={220} y={124} f>
        4 * 36 = 144 quadradinhos
      </Tx>
      <rect x={424} y={20} width={120} height={120} fill={cor.marca} />
      <Grade x={424} y={20} w={120} h={120} passo={10} c={cor.cinza} e={0.6} />
      <rect x={424} y={20} width={120} height={120} fill="none" stroke={cor.tinta} strokeWidth={2} />
      <Tx x={484} y={14} s={15} f>
        12
      </Tx>
      <Tx x={412} y={34} s={15} f>
        12
      </Tx>
      <Tx x={484} y={160} f>
        12 * 12 = 144
      </Tx>
    </Folha>
  );
}

function Desloca() {
  const a = [3, 6, 12, 24, 48];
  const cx = (i: number) => 110 + i * 72;
  return (
    <Folha h={200} r="A linha S tem 3, 6, 12, 24, 48. A linha 2S tem 6, 12, 24, 48, 96. Os iguais se cancelam e sobram 96 e 3">
      <Tx x={52} y={66} s={18} f>
        S =
      </Tx>
      <Tx x={48} y={136} s={18} f>
        2S =
      </Tx>
      {a.map((n, i) => (
        <g key={n}>
          <Caixa x={cx(i) - 22} y={42} w={44} h={36} t={n} s={16} e={i === 0 ? "alvo" : "clara"} />
          <Caixa x={cx(i + 1) - 22} y={112} w={44} h={36} t={n * 2} s={16} e={i === 4 ? "alvo" : "clara"} />
          {i > 0 && <Traco d={`M${cx(i) - 26} 82L${cx(i) + 26} 38M${cx(i) - 26} 152L${cx(i) + 26} 108`} c={cor.verm} e={1.6} />}
          {i > 0 && <Traco d={`M${cx(i)} 80V110`} c={cor.verm} e={1.2} tr="3 3" />}
        </g>
      ))}
      <Tx x={cx(0)} y={30} s={13} f>
        sobra
      </Tx>
      <Tx x={cx(5)} y={100} s={13} f>
        sobra
      </Tx>
      <Tx x={290} y={184} s={15} f>
        2S − S = 96 − 3 = 93
      </Tx>
    </Folha>
  );
}

function Metades() {
  const L = 160;
  const r: [number, number, number, number, string][] = [];
  let x = 40;
  let y = 20;
  let w = L;
  let h = L;
  for (let k = 1; k <= 7; k++) {
    if (k % 2) {
      r.push([x, y, w / 2, h, `1/${2 ** k}`]);
      x += w / 2;
      w /= 2;
    } else {
      r.push([x, y, w, h / 2, `1/${2 ** k}`]);
      y += h / 2;
      h /= 2;
    }
  }
  const X = (v: number) => 244 + v * 12.4;
  const s = [0, 12, 18, 21, 22.5];
  return (
    <Folha h={200} r="Um quadrado cortado em metades sucessivas, e a soma 12 mais 6 mais 3 mais 1,5 chegando perto de 24">
      {r.map(([a, b, c, d, t], i) => (
        <g key={i}>
          <rect x={a} y={b} width={c} height={d} fill={i % 2 ? cor.claro : cor.papel} stroke={cor.tinta} strokeWidth={1.4} />
          {i < 4 && (
            <Tx x={a + c / 2} y={b + d / 2 + 5} s={i < 3 ? 15 : 11}>
              {t}
            </Tx>
          )}
        </g>
      ))}
      <Tx x={120} y={196} s={13} f>
        os pedaços enchem 1 quadrado
      </Tx>
      <Traco d={`M${X(0)} 110H${X(24) + 8}`} e={2} />
      {s.slice(1).map((v, i) => (
        <Arco key={v} x1={X(s[i])} x2={X(v)} y={107} h={i === 0 ? 34 : i === 1 ? 24 : i === 2 ? 16 : 10} t={i < 3 ? `+${v - s[i]}` : undefined} s={12} />
      ))}
      {[0, 12, 18, 21].map((v) => (
        <Tx key={v} x={X(v)} y={128} s={13} f>
          {v}
        </Tx>
      ))}
      <Traco d={`M${X(24)} 84V116`} c={cor.azul} e={2.4} />
      <Tx x={X(24)} y={78} s={14} c={cor.azul} f>
        24
      </Tx>
      <Tx x={392} y={160} s={13} f>
        12 + 6 + 3 + 1,5 + … encosta em 24
      </Tx>
      <Tx x={392} y={177} s={13} f>
        e não passa dele
      </Tx>
    </Folha>
  );
}

/* ------------------------------ texto ------------------------------ */

export function P3() {
  return (
    <Parte n={3} emblema={emblemas[2]}>
      <Sec id="pg-razao">
        <P>Quando cada termo, a partir do segundo, é o anterior **multiplicado** sempre pelo mesmo número, temos uma progressão geométrica, a PG. Esse número também se chama razão. Aqui a letra é #q#, de quociente, que é o nome do resultado de uma divisão.</P>
        <Ex>
          <P>Três servidores receberam um aviso. Cada um repassou a 2 colegas que ainda não sabiam, e cada colega fez o mesmo.</P>
          <Fig>
            <Arvore />
          </Fig>
          <P>Conte os pontos de cada linha: 3, 6, 12, 24. Cada ponto se abre em dois na linha seguinte. Não entrou uma quantia fixa de pessoas; a linha inteira foi multiplicada por 2. O 2 é a razão.</P>
        </Ex>
        <P>No papel, eu acho a razão dividindo um termo pelo que veio **antes**:</P>
        <Conta l={["q = a_2 ÷ a_1 // quem chegou, dividido por quem estava antes", "q = 6 ÷ 3", "q = @r{2} // cada linha é o dobro da anterior"]} />
        <P>Se eu inverter e fizer 3 ÷ 6, dá 1/2. Isso diria que cada linha é a metade da anterior, ou seja, eu estaria lendo a fila de trás para a frente. Vale o mesmo cuidado da PA: quem chegou, dividido por quem estava antes.</P>
        <P>Dois casos que quase servem:</P>
        <Trechos
          l={[
            ["3, 6, 12, 20", "As divisões dão 2, 2 e 1,66… A última fugiu, então não é PG."],
            ["3, 6, 9, 12", "A primeira divisão dá 2 e engana. A segunda dá 1,5. Já a diferença é sempre 3: é PA."],
          ]}
        />
        <P>Repare que as duas filas começam com 3 e 6. Por isso eu divido pelo menos dois pares antes de escrever “PG” do lado da questão.</P>
        <P>Nas questões, os termos da PG são diferentes de zero. Se aparecesse um zero, todos os seguintes seriam zero também, e não daria para achar a razão, pois não existe divisão por zero.</P>
      </Sec>

      <Sec id="pg-palavras">
        <P>Em problema de texto, a razão vem dentro de uma palavra. Esta é a troca que eu faço antes de montar a conta:</P>
        <Tab
          cab={["O enunciado diz", "A razão é"]}
          lin={[
            ["dobra, duplica, é o dobro do anterior", "#q = 2#"],
            ["triplica, é o triplo do anterior", "#q = 3#"],
            ["cai pela metade", "#q = 1/2#, ou 0,5"],
            ["reduz-se à terça parte", "#q = 1/3#"],
            ["aumenta 20%", "#q = 1,20#"],
            ["diminui 20%", "#q = 0,80#"],
          ]}
        />
        <P>De onde saíram o 1,20 e o 0,80?</P>
        <Fig>
          <Porcento />
        </Fig>
        <P>No aumento, o valor antigo continua lá, inteiro: são 100%. Entram mais 20%, e ficam 120%, que é o mesmo que 1,20. Se eu multiplicasse por 0,20, acharia só o pedaço que entrou.</P>
        <P>Na queda, sai 20% e **ficam** 80%. Eu multiplico pelo que fica, e não pelo que sai.</P>
        <Dupla
          ruim={["100*0,20 = 20", "Achei só o aumento. O preço não caiu para 20."]}
          bom={["100*1,20 = 120", "O 1 guarda o valor antigo, e o 0,20 é o que entrou."]}
        />
        <P>Agora uma palavrinha que muda tudo:</P>
        <Trechos
          l={[
            ["aumentou 100%", "Entrou outro tanto igual: 100% + 100% = 200%. É dobrar, #q = 2#."],
            ["aumentou 200%", "100% + 200% = 300%. É triplicar, #q = 3#."],
            ["aumentou **para** 200%", "O 200% já é o total. É dobrar, #q = 2#."],
          ]}
        />
        <h4>Aumenta 20% e depois diminui 20%</h4>
        <P>Parece que volta ao começo. Não volta, pois os 20% da descida são tirados de um valor que já cresceu:</P>
        <Fig>
          <SobeDesce />
        </Fig>
        <P>{`Entraram 20 e saíram 24. Porcentagens seguidas se **multiplicam**: #1,20*0,80 = 0,96#, ou seja, sobraram 96% do começo. Pelo mesmo motivo, três aumentos seguidos de 10% não dão 30%. Dão #1,1*1,1*1,1 = 1,331#, um aumento de 33,1%.`}</P>
        <h4>Aumenta R$ 50 ou aumenta 50%?</h4>
        <Fig>
          <RealOuPorcento />
        </Fig>
        <P>Os dois preços começam em 100 e, no 2º mês, os dois valem 150. No 3º mês eles se separam. À direita, os 50% são calculados sobre 150, e não mais sobre 100, e entram 75.</P>
        <P>Quantia fixa soma: é PA. Porcentagem sobre o valor **anterior** multiplica: é PG. Caso o enunciado diga “todo mês aumenta 50% do valor **inicial**”, a quantia é sempre a mesma, 50, e voltamos à PA. É assim que funcionam os juros simples.</P>
      </Sec>

      <Sec id="pg-tipos">
        <P>Na PA eu comparo a razão com 0. Na PG eu comparo com 1, pois multiplicar por 1 é o que não muda nada.</P>
        <Fig>
          <QuatroTipos />
        </Fig>
        <Trechos
          l={[
            ["#q > 1#", "Cada termo fica maior: crescente."],
            ["#q# entre 0 e 1", "Cada termo fica menor: decrescente. Multiplicar por 1/2 é dividir por 2."],
            ["#q = 1#", "Todos iguais: constante."],
            ["#q < 0#", "O sinal troca a cada pulo: alternante. Positivo vezes negativo dá negativo, e na vez seguinte volta a ser positivo."],
          ]}
        />
        <P>{`Na alternante, a posição já entrega o sinal. Em 1, −2, 4, −8, 16, as posições ímpares são positivas e as pares são negativas. O 10º termo tem 9 pulos, #2^9 = 512#, e a posição é par: −512.`}</P>
        <Fig>
          <SinalPelaPosicao />
        </Fig>
        <P>{`Isso vale porque o primeiro termo é positivo. Em −1, 2, −4, 8, com a mesma razão −2, a troca é ao contrário: as ímpares ficaram negativas. Então eu olho o sinal do 1º termo antes de responder pela posição.`}</P>
        <P>O 1/2 é positivo, e mesmo assim a fila cai. Razão positiva não garante crescimento; o que garante é passar de 1.</P>
        <P>Os dois primeiros casos supõem o primeiro termo positivo, como quase sempre acontece em problema com pessoas ou dinheiro. Com termo negativo, o sentido inverte: em −3, −6, −12, a razão é 2 e a fila desce, pois −6 é menor que −3.</P>
      </Sec>

      <Sec id="pg-termo">
        <P>Na PG 3, 6, 12, 24, …, qual é o 8º termo? O raciocínio dos pulos é o mesmo da PA. Só muda o que cada pulo faz: agora ele multiplica.</P>
        <Fig>
          <Corrente />
        </Fig>
        <P>Olhe a coluna da direita. O 5º termo levou quatro fatores 2. De novo a quantidade de pulos é a posição menos 1, e o primeiro termo chegou sem pular. Como o 2 aparece multiplicado por ele mesmo várias vezes, eu escrevo em potência, e a quantidade de pulos vira o **expoente**, o número pequeno de cima.</P>
        <Regra f="a_n = a_1*@r{q}^{@p{n - 1}}" />
        <P>Para o 8º termo são 7 pulos:</P>
        <Conta l={["a_{@p{8}} = 3*@r{2}^{@p{7}} // sai do 3 e dobra 7 vezes", "a_8 = 3*128 // a potência vem antes da multiplicação", "a_8 = 384 // o valor da 8ª caixa"]} />
        <P>Por que a potência vem antes? Olhe em quem o expoente está encostado:</P>
        <Dupla
          ruim={["(3*2)^7 = 279936", "O 3 foi repetido sete vezes junto com o 2."]}
          bom={["3*2^7 = 384", "O expoente está só no 2. O 3 entra uma vez, no começo."]}
        />
        <MexaProgressao tipo="pg" />
        <P>{`Para achar #2^7# no papel, eu não uso fórmula: vou dobrando e contando nos dedos. 2, 4, 8, 16, 32, 64, 128. Sete números, parei. Vale a pena chegar à prova com esta tabela na cabeça:`}</P>
        <Tab
          cls="numeros"
          cab={["Expoente", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]}
          lin={[
            ["Base 2", "2", "4", "8", "16", "32", "64", "128", "256", "512", "1.024"],
            ["Base 3", "3", "9", "27", "81", "243", "729", "2.187", "", "", ""],
            ["Base 5", "5", "25", "125", "625", "3.125", "", "", "", "", ""],
          ]}
        />
        <Ex r="Com outras palavras">
          <Marcado>{`Um vídeo teve {3 compartilhamentos|de onde saio} no {primeiro dia|posição 1}. {A partir do segundo dia|onde a regra começa}, teve sempre {o dobro|multiplica: razão 2} {do dia anterior|acumula: é PG}. Quantos compartilhamentos teve {no 8º dia|quer um termo: 7 pulos}?`}</Marcado>
          <P>{`O “do dia anterior” merece atenção. Se fosse sempre o dobro **do primeiro dia**, daria 6 todos os dias, e não haveria PG nenhuma.`}</P>
          <P>É a conta que acabamos de fazer: 384. Caso o texto dissesse “2 a mais que no dia anterior”, seria PA, e o 8º dia teria #3 + 7*2 = 17#.</P>
        </Ex>
      </Sec>

      <Sec id="pg-tempo">
        <P>Quando o enunciado dá um tempo que passou, ele já está dando os pulos. Aqui o #n - 1# não entra.</P>
        <Ex>
          <P>Uma cultura começa com 5 bactérias e dobra a cada 20 minutos. Quantas haverá depois de 2 horas?</P>
          <Trechos
            l={[
              ["a cada 20 minutos", "É o tempo de um pulo."],
              ["depois de 2 horas", "É o tempo total. Passo para minutos, pois o pulo está em minutos: 120."],
            ]}
          />
          <Conta l={["120 ÷ 20 = @p{6} pulos // quantas vezes a quantidade dobrou", "5*@r{2}^{@p{6}} = 5*64 // seis dobras seguidas multiplicam por 64", "5*64 = 320 // bactérias depois das 2 horas"]} />
          <Fig>
            <Relogio />
          </Fig>
          <P>Por que o expoente é 6, e não 5? O #n - 1# serve para transformar posição em pulos, e aqui ninguém deu posição. Se você olhar os círculos azuis, 320 é o 7º termo, e #7 - 1 = 6#. Os dois caminhos se encontram.</P>
        </Ex>
        <Ex r="EX.">
          <P>Um equipamento de R$ 10.000 perde 20% do valor a cada ano. Quanto vale depois de 3 anos?</P>
          <Fig>
            <Desvaloriza />
          </Fig>
          <P>Perde 20%, então fica com 80%: #q = 0,8#. São 3 pulos: 8.000, 6.400 e 5.120. Perceba que a perda de cada ano é menor que a do ano anterior, pois os 20% são tirados de um valor que já encolheu. Quem tira 20% três vezes não tira 60%.</P>
        </Ex>
      </Sec>

      <Sec id="pg-distantes">
        <P>Assim como na PA, dá para sair de qualquer termo conhecido. Cada pulo para a frente multiplica por #q#, e cada pulo para trás divide.</P>
        <Regra f="a_n = a_k*@r{q}^{@p{n - k}}" />
        <Ex>
          <P>Em uma PG de razão 2, o 4º termo é 40. Quais são o 7º e o 2º?</P>
          <Conta solta l={["a_7 = 40*2^3 = 40*8 = 320 // 3 pulos para a frente", "a_2 = 40 ÷ 2^2 = 40 ÷ 4 = 10 // 2 pulos para trás"]} />
        </Ex>
        <h4>Quando a razão não foi dada</h4>
        <Ex>
          <P>{`Em uma PG, #a_2 = 6# e #a_5 = 162#. Qual é a razão?`}</P>
          <Fig>
            <Folha h={150} r="Do 2º termo, 6, ao 5º termo, 162, são 3 pulos que juntos multiplicam por 27">
              <Fila t={[6, "", "", 162]} s={["*q", "*q", "*q"]} pos={[2, 3, 4, 5]} vazias={[1, 2]} w={48} g={52} />
              <Chave x1={124} x2={424} y={122} c={cor.verm} t="os 3 pulos juntos: 162 ÷ 6 = 27" />
            </Folha>
          </Fig>
          <P>Os três pulos juntos multiplicaram o 6 por 27. Então eu procuro o número que, usado três vezes na multiplicação, dá 27:</P>
          <Conta l={["@r{q}*@r{q}*@r{q} = 27 // os três pulos juntos", "q^{@p{3}} = 27", "q = @r{3} // #3*3*3 = 27#"]} />
          <P>E por que não dividi 27 por 3 pulos, como na PA? Na PA os pulos se somam, e 5 pulos iguais somando 25 são 5 cada um. Na PG eles se multiplicam. Se cada pulo valesse 9, os três dariam #9*9*9 = 729#, e não 27.</P>
          <Fig>
            <SomaOuProduto />
          </Fig>
        </Ex>
        <P>Com quantidade **par** de pulos aparecem duas respostas. Se #a_1 = 5# e #a_3 = 45#, então #q^2 = 9#, e #q# pode ser 3 ou −3:</P>
        <Trechos
          l={[
            ["#q = 3#", "5, 15, 45"],
            ["#q = -3#", "5, −15, 45. O segundo termo ficou negativo, e o terceiro voltou a ser 45."],
          ]}
        />
        <P>Quem elimina uma delas é o enunciado: “PG crescente” ou “PG de termos positivos” joga fora o −3. Quando a questão fala de pessoas, processos ou dinheiro, o negativo também não faz sentido.</P>
      </Sec>

      <Sec id="pg-posicao">
        <P>O valor é conhecido e falta o lugar. Na PA eu tirava o primeiro termo; na PG eu **divido** por ele.</P>
        <Ex>
          <P>Na PG 3, 6, 12, …, que posição ocupa o 1.536?</P>
          <Conta solta l={["1536 ÷ 3 = 512 // tudo o que os pulos multiplicaram"]} />
          <P>Agora falta saber quantos fatores 2 existem dentro do 512. Eu vou dividindo por 2 até chegar a 1, e conto as divisões:</P>
          <Fig>
            <Folha h={120} r="512 dividido por 2 nove vezes até chegar a 1">
              <Fila t={[512, 256, 128, 64, 32, 16, 8, 4, 2, 1]} s={["1ª", "2ª", "3ª", "4ª", "5ª", "6ª", "7ª", "8ª", "9ª"]} w={38} g={18} x={10} fs={14} pos={false} sfs={12} />
              <Tx x={280} y={105} c={cor.verm} f>
                9 divisões por 2, então 512 = 2^9
              </Tx>
            </Folha>
          </Fig>
          <Conta l={["2^{n - 1} = 2^9 // bases iguais, então os expoentes são iguais", "n - 1 = 9 // a quantidade de pulos", "n = @p{10} // a posição"]} />
          <P>De novo, 9 é a quantidade de pulos, e a posição é 10. É o mesmo caminho de volta da PA, com a divisão no lugar da subtração:</P>
          <Fig>
            <Esteira
              r="Ida: 9 pulos, 2 elevado a 9 é 512, vezes 3 é 1536. Volta: 1536, dividido por 3 é 512, contando as divisões por 2 são 9, mais 1 é 10"
              l={[
                { t: "da posição|ao termo", v: [10, 9, 512, 1536], o: ["-1", "2^9", "*3"], alvo: 3 },
                { t: "do termo|à posição", v: [1536, 512, 9, 10], o: ["÷3", "conto ÷2", "+1"], alvo: 3 },
              ]}
            />
          </Fig>
        </Ex>
        <P>E o 60, pertence? #60 ÷ 3 = 20#. Dividindo por 2: 20, 10, 5, e parou, pois 5 não é divisível por 2. Não cheguei a 1, então 20 não é potência de 2, e o 60 não está na PG. Se já na primeira divisão sobrar resto, como em 100 ÷ 3, nem preciso continuar.</P>
        <P>{`E o 1,5? #1,5 ÷ 3 = 0,5#, que é metade. Isso é um pulo **para trás** a partir do 3, e antes do primeiro termo não existe caixa. Vale o mesmo cuidado da PA: o número precisa estar do primeiro termo em diante.`}</P>
        <h4>O primeiro termo que passa</h4>
        <P>{`“Qual é o primeiro termo maior que 1.000?” Eu tiro o 3 do caminho, #1000 ÷ 3 = 333# e sobra 1, e procuro a primeira potência de 2 que passa de 333:`}</P>
        <Fig>
          <PotenciaPassa />
        </Fig>
        <P>{`O 256 ainda fica abaixo, e o 512 passa. #512 = 2^9#, então são 9 pulos: 10ª posição, valendo 1.536.`}</P>
        <P>{`No limite vale o mesmo cuidado da PA. Em “maior que 768”, a conta é exata: #768 ÷ 3 = 256 = 2^8#. O 768 é o 9º termo, e ele não é maior que ele mesmo. A resposta passa para o 10º. Com “pelo menos 768”, o 9º serviria.`}</P>
      </Sec>

      <Sec id="pg-meio">
        <P>Em três termos seguidos de uma PG, o do meio **multiplicado por ele mesmo** dá o produto dos vizinhos.</P>
        <Ex>
          <P>Em 4, 12, 36, a razão é 3.</P>
          <Fig>
            <RetanguloQuadrado />
          </Fig>
          <P>O 4 é o 12 dividido por 3, e o 36 é o 12 multiplicado por 3. Quando eu multiplico os vizinhos, o “dividido por 3” e o “vezes 3” se cancelam, e sobram dois 12.</P>
        </Ex>
        <Regra f="b^2 = a*c" l="para #a, b, c# em PG, nessa ordem. O #b# também se chama média geométrica de #a# e #c#." />
        <Ex r="EX.">
          <P>“Os números 2, #x# e 50 formam, nessa ordem, uma PG de termos positivos. Qual é o valor de #x#?”</P>
          <Conta l={["x^2 = 2*50 = 100", "x = 10 // −10 também dá 100, porém o enunciado quer termos positivos"]} />
        </Ex>
        <Ex r="EX.">
          <P>“Os números #x#, #x + 6# e #x + 18# formam, nessa ordem, uma PG. Qual é a razão?”</P>
          <Conta l={["(x + 6)^2 = x*(x + 18) // o do meio ao quadrado é o produto dos vizinhos", "x^2 + 12x + 36 = x^2 + 18x // os dois #x^2# se cancelam", "36 = 6x", "x = 6 // é o 1º termo, e não a razão"]} />
          <P>Os termos são 6, 12 e 24. A pergunta era a razão: #12 ÷ 6 = 2#.</P>
          <P>{`O #(x + 6)^2# é #(x + 6)*(x + 6)#. Abrindo, aparecem #x*x#, depois #6x# duas vezes, e #6*6#. É do “duas vezes” que sai o #12x#.`}</P>
        </Ex>
        <P>Os pares das pontas também existem na PG. Na PA eles tinham a mesma soma; aqui têm o mesmo **produto**:</P>
        <Fig>
          <Pontas t={[2, 6, 18, 54]} soma="108" passo={26} />
        </Fig>
        <P>{`#2*54 = 108# e #6*18 = 108#. A conferência pelas posições continua igual: #1 + 4 = 2 + 3#. Então, se uma questão disser #a_2*a_7 = 50#, eu já sei que #a_4*a_5 = 50#, pois #2 + 7 = 4 + 5#.`}</P>
      </Sec>

      <Sec id="pg-inserir">
        <P>Inserir meios geométricos é completar as caixas vazias para a fila virar uma PG.</P>
        <Ex>
          <P>Inserir 3 meios geométricos positivos entre 2 e 162.</P>
          <Fig>
            <Folha h={120} r="2, três caixas vazias e 162: cinco termos e quatro pulos">
              <Fila t={[2, "", "", "", 162]} s={Array(4).fill("*q")} vazias={[1, 2, 3]} w={48} g={42} />
            </Folha>
          </Fig>
          <P>Três vazias mais duas pontas: 5 termos, 4 pulos.</P>
          <Conta l={["162 ÷ 2 = 81 // quanto os 4 pulos multiplicam juntos", "q^{@p{4}} = 81", "q = @r{3} // #3*3*3*3 = 81#"]} />
          <P>Entram 6, 18 e 54. São 4 pulos, quantidade par, então −3 também funcionaria. A palavra “positivos” eliminou.</P>
        </Ex>
      </Sec>

      <Sec id="pg-soma">
        <P>Com poucos termos eu somo direto: 3 + 6 + 12 + 24 + 48 = 93. A fórmula compensa quando são muitos. Para ela não virar decoreba, vamos ver de onde sai, usando essa mesma soma.</P>
        <P>Eu chamo o total de #S#. Embaixo, escrevo tudo multiplicado pela razão, que é 2, e deixo cada número debaixo do igual a ele:</P>
        <Fig>
          <Desloca />
        </Fig>
        <P>Quase tudo aparece nas duas linhas e se cancela na subtração. Sobram duas pontas: o 96, que só existe embaixo, e o 3, que só existe em cima. O 93 saiu de uma subtração, e não de quatro somas.</P>
        <Regra f="S_n = @f{a_1*(@r{q}^{@p{n}} - 1)}{@r{q} - 1}" />
        <Conta l={["S_5 = @f{3*(2^5 - 1)}{2 - 1} // cinco termos, expoente 5", "S_5 = 3*31", "S_5 = 93 // o mesmo total da soma direta"]} />
        <P>Calma com o expoente. No termo geral era #n - 1#, e na soma é #n#. Por quê? O 96 da figura é o termo que viria **depois** do último somado. Eu somei 5 termos, e o 96 é o 6º: #3*2^5#. A soma usa esse termo seguinte, por isso o expoente tem um a mais.</P>
        <Fig>
          <TermoSeguinte />
        </Fig>
        <Ex r="Com outras palavras">
          <Marcado>{`Uma campanha arrecadou {R$ 2 mil|#a_1 = 2#} no primeiro dia e, a cada dia, {o triplo|#q = 3#} do dia anterior. Quanto arrecadou {ao todo|quer soma} {nos 6 primeiros dias|#n = 6#}?`}</Marcado>
          <P>“Ao todo” pede soma, e na soma o expoente é o próprio 6:</P>
          <Conta l={["S_6 = @f{2*(3^6 - 1)}{3 - 1} // seis dias, expoente 6", "S_6 = @f{2*728}{2} // #3^6 = 729#", "S_6 = 728 // em milhares de reais"]} />
          <P>R$ 728 mil. Caso a pergunta fosse “no 6º dia”, seria um termo só: #2*3^5 = 486#, ou seja, R$ 486 mil.</P>
        </Ex>
        <P>Quando a PG desce, eu somo de trás para a frente. Em 48 + 24 + 12 + 6, a razão é 1/2, e a fórmula traz fração. Lendo ao contrário, 6 + 12 + 24 + 48, a razão é 2 e a soma é a mesma: #6*(2^4 - 1) = 90#.</P>
        <P>E se #q = 1#? A fórmula teria divisão por zero. Porém, nesse caso, todos os termos são iguais, e a soma é a quantidade vezes o termo: 5 + 5 + 5 + 5 = #4*5#.</P>
      </Sec>

      <Sec id="pg-escondida">
        <P>{`Nas provas do Escrevente, a PG quase nunca vem limpa. Ela aparece com um número somado em cada termo, dividida em colunas, na medida de uma figura ou dentro dos saltos. As três primeiras formas estão aqui; a dos saltos está na [[dif-pg]].`}</P>
        <h4>Um número a mais em cada termo</h4>
        <Ex>
          <P>Qual é o 9º termo de 3, 5, 9, 17, 33, …?</P>
          <P>{`#5 ÷ 3# e #9 ÷ 5# não dão o mesmo resultado, então não é PG. Porém os termos **quase** dobram: o dobro de 5 é 10, e veio 9; o dobro de 9 é 18, e veio 17. Quando quase dobra, eu tiro ou ponho 1 em todos e olho de novo:`}</P>
          <Fig>
            <MaisUm />
          </Fig>
          <P>{`A fila de baixo é PG, com #a_1 = 2# e #q = 2#. Faço a conta nela e só no fim devolvo o 1:`}</P>
          <Conta l={["2*2^8 = 512 // o 9º da PG, com 8 pulos", "512 + 1 = 513 // o 9º da fila dada"]} />
        </Ex>
        <P>{`Como saber que número tirar? As diferenças respondem: 2, 4, 8, 16. Elas dobram, então a PG escondida tem razão 2. E, quando a razão é 2, a primeira diferença é igual ao primeiro termo da PG, pois sair de 2 e dobrar é somar mais 2. A PG começa em 2 e a fila dada começa em 3. Sobra 1, e sobra 1 em todos: 5 é #4 + 1#, 9 é #8 + 1#.`}</P>
        <h4>Quando a razão não é 2</h4>
        <Ex>
          <P>Qual é o 8º termo de 5, 13, 37, 109, …?</P>
          <P>{`As diferenças são 8, 24 e 72. Triplicam, então a razão é 3. Só que agora a primeira diferença não é o primeiro termo. Triplicar é ficar com 3 vezes o número, e ele já valia 1 vez: entraram **2 vezes** o primeiro termo. Por isso eu divido a diferença por 2:`}</P>
          <Conta solta l={["8 ÷ (3 - 1) = 4 // o 1º termo da PG escondida", "5 - 4 = 1 // o número somado em todos", "4*3^7 = 8748 // o 8º da PG, com 7 pulos", "8748 + 1 = 8749 // o 8º da fila dada"]} />
          <P>{`Confiro no 2º termo antes de confiar no 8º: #4*3 + 1 = 13#. Está na fila.`}</P>
        </Ex>
        <h4>PG de razão 10</h4>
        <P>{`Multiplicar por 10 acrescenta um zero. Então, em uma PG como 7, 70, 700, 7 000, a quantidade de zeros é a quantidade de pulos, e nem preciso de potência. O 6º termo tem 5 zeros: 700 000.`}</P>
        <P>{`A banca usou isso em 2014 com quatro filas misturadas: 10, 11, 12, 13, 100, 110, 120, 130, 1 000. A pista é a quantidade de **algarismos** subir a cada quatro termos. A questão está resolvida na [[tj-pg]].`}</P>
        <h4>A razão é do lado, e a pergunta é da área</h4>
        <P>{`Uma fila de quadrados tem lados 8, 4, 2 e 1. O lado cai pela metade, então é uma PG de razão 1/2. E a área? Eu conto os quadradinhos:`}</P>
        <Fig>
          <LadoArea />
        </Fig>
        <P>{`64, 16, 4, 1. Também é PG, só que de razão 1/4. A área é lado vezes lado, e cada um dos dois lados caiu pela metade. A metade entra duas vezes: #1/2*1/2 = 1/4#.`}</P>
        <P>{`Vale para qualquer razão. Se o lado triplica, a área fica #3*3 = 9# vezes maior. Já o perímetro é uma soma de lados, então ele acompanha o lado: se o lado cai pela metade, o perímetro também cai pela metade. A VUNESP cobrou essa troca em 2012, na [[q:12-lado-area]].`}</P>
      </Sec>

      <Sec id="pg-infinita">
        <P>Quando a razão fica entre −1 e 1, cada termo é menor que o anterior em tamanho, e a soma de todos, mesmo sem fim, encosta em um número.</P>
        <Fig>
          <Metades />
        </Fig>
        <P>No quadrado da esquerda, cada corte pega metade do que sobrou. A soma 1/2 + 1/4 + 1/8 + … enche o quadrado, que vale 1. À direita, 12 + 6 + 3 + 1,5 + … vai encostando em 24.</P>
        <Regra f="S = @f{a_1}{1 - q}" l="só quando #q# está entre −1 e 1." />
        <Conta l={["S = @f{12}{1 - 0,5} // começa em 12 e cai pela metade", "S = @f{12}{0,5}", "S = 24 // dividir por 0,5 é multiplicar por 2"]} />
        <P>Testando o limite: com #q = 1#, a soma 5 + 5 + 5 + … cresce sem parar, e com #q = 2# cresce mais ainda. Nos dois casos a fórmula não serve. É por isso que eu olho a razão antes de escrever a conta.</P>
        <P>Uma aplicação que aparece em livro: a dízima 0,777… é 0,7 + 0,07 + 0,007 + …, uma PG com #a_1 = 0,7# e #q = 0,1#. A soma é #0,7 ÷ 0,9 = 7/9#.</P>
        <h4>Produto dos termos</h4>
        <P>{`Para multiplicar todos os termos de uma PG positiva, eu uso os pares das pontas, que têm o mesmo produto. Em 1, 2, 4, 8 são dois pares de 8, e #8*8 = 64#. Escrito para qualquer quantidade: #P_n = (a_1*a_n)^{n ÷ 2}#.`}</P>
        <Fig>
          <Pontas t={[1, 2, 4, 8]} soma="8" passo={26} />
        </Fig>
        <P>{`Nenhuma das 27 questões de Escrevente da [[tjsp]] pediu soma infinita nem produto. Os dois estão aqui porque fazem parte de PG. Se o tempo estiver curto, comece pelo termo geral e pela soma.`}</P>
      </Sec>

      <Sec id="pg-pa">
        <P>As duas progressões fazem as mesmas perguntas. O que muda é a operação.</P>
        <Tab
          cab={["", "PA", "PG"]}
          lin={[
            ["De um termo para o seguinte", "soma #r#", "multiplica por #q#"],
            ["Achar a razão", "#a_2 - a_1#", "#a_2 ÷ a_1#"],
            ["Dar 5 pulos", "soma #5*r#", "multiplica por #q^5#"],
            ["Voltar 1 pulo", "tira #r#", "divide por #q#"],
            ["Termo geral", "#a_1 + (n - 1)*r#", "#a_1*q^{n - 1}#"],
            ["Razão com termos distantes", "diferença dividida pelos pulos", "divisão, e depois a raiz"],
            ["Termo do meio", "metade da soma dos vizinhos", "ao quadrado, dá o produto dos vizinhos"],
            ["Pares das pontas", "mesma soma", "mesmo produto"],
            ["Não muda nada quando", "#r = 0#", "#q = 1#"],
            ["Palavras", "a mais, a menos, aumenta R$ 50", "dobro, triplo, metade, aumenta 50%"],
          ]}
        />
        <P>Existe fila que é PA e PG ao mesmo tempo? Existe: a constante. Em 5, 5, 5, 5, a razão da PA é 0 e a da PG é 1.</P>
        <Ex>
          <P>“Uma PA e uma PG de termos positivos começam com 2 e têm o mesmo segundo termo. O terceiro termo da PG é 18. Qual é o terceiro termo da PA?”</P>
          <P>Eu escrevo as duas filas, uma embaixo da outra, e preencho o que sei:</P>
          <Fig>
            <Folha h={180} r="PG: 2, 6, 18. PA: 2, 6, interrogação. O segundo termo é o mesmo">
              <Tx x={60} y={66} s={16} f>
                PG
              </Tx>
              <Tx x={60} y={146} s={16} f>
                PA
              </Tx>
              <Fila t={[2, "x", 18]} s={["*q", "*q"]} pos={false} x={120} y={40} g={80} ha={12} />
              <Fila t={[2, "x", "?"]} s={["+r", "+r"]} pos={false} x={120} y={120} g={80} alvo={[2]} ha={12} />
              <Traco d="M260 82V116" c={cor.azul} e={2} tr="4 3" />
              <Tx x={420} y={96} a="start" s={13} c={cor.azul} f>
                o x é o mesmo
              </Tx>
              <Tx x={420} y={113} a="start" s={13} c={cor.azul} f>
                nas duas filas
              </Tx>
            </Folha>
          </Fig>
          <P>A PG tem duas pontas conhecidas, então começo por ela, com o termo do meio: #x^2 = 2*18 = 36#, e #x = 6#, pois os termos são positivos. Agora o 6 vai para a PA: #r = 6 - 2 = 4#, e o terceiro termo é #6 + 4 = 10#.</P>
        </Ex>
      </Sec>
    </Parte>
  );
}
