import { emblemas } from "../emblemas";
import { Esteira, MaisUm, SomaOuProduto, TermoSeguinte } from "../figuras";
import { SobeDesce } from "../figurasNovas";
import { PotenciaPassa, SinalPelaPosicao } from "../figurasPadroes";
import { LadoArea } from "../figurasRevisao";
import { MexaProgressao } from "../mexer";
import { Arco, Ate, Caixa, Chave, Colunas, Et, Fila, Folha, Grade, Pilula, Pos, Rico, Seta, Traco, Tx, cor } from "../svg";
import { Conta, Dupla, Ex, Fig, Marcado, P, Parte, Regra, Sec, Tab, Trechos } from "../texto";
import { Pontas } from "./P2";

/* ---------------------------- figuras ---------------------------- */

function Arvore() {
  const niveis = [3, 6, 12, 24];
  const x = (n: number, i: number) => 112 + ((i + 0.5) * 440) / n;
  const y = (k: number) => 26 + k * 52;
  return (
    <Folha h={208} t="Cada ponto se abre em dois" n={["Conto os pontos da linha: 3. Cada um avisa 2, e a linha de baixo tem 3 * 2 = 6.", "Todos os 6 avisam mais 2, e não só os que entraram por último em um dos lados: 6 * 2 = 12, depois 24.", "De uma linha para a outra entraram 3, 6 e 12 pessoas. A **diferença** muda, e a **multiplicação** não: é PG, com @r{q = 2}."]} r="Três pessoas no começo; cada uma avisa duas; as linhas têm 3, 6, 12 e 24 pontos">
      {niveis.map((n, k) =>
        k === 3 ? null : (
          <Et key={k} n={k ? 2 : 1}>
            {Array.from({ length: n * 2 }, (_, i) => (
              <Traco key={i} d={`M${x(n, Math.floor(i / 2))} ${y(k)}L${x(n * 2, i)} ${y(k + 1)}`} e={1.4} c={cor.verm} />
            ))}
          </Et>
        ),
      )}
      {niveis.map((n, k) => (
        <Et key={k} n={k > 1 ? 2 : k}>
          {Array.from({ length: n }, (_, i) => (
            <circle key={i} cx={x(n, i)} cy={y(k)} r={k === 3 ? 6.5 : 9} fill={k ? cor.papel : cor.tinta} stroke={cor.tinta} strokeWidth={2} />
          ))}
          <Caixa x={16} y={y(k) - 17} w={48} h={34} t={n} s={17} />
        </Et>
      ))}
      {[0, 1, 2].map((k) => (
        <Et key={k} n={k ? 2 : 1}>
          <Pilula x={40} y={y(k) + 26} t="*2" s={12} />
        </Et>
      ))}
    </Folha>
  );
}

function Porcento() {
  const L = 210;
  const x0 = 118;
  const linha = (y: number, titulo: string, sobe: boolean, conta: string, total: string, fator: string) => {
    const e = L / 5;
    const fim = sobe ? L : L - e;
    return (
      <g>
        <Tx x={4} y={y + 27} a="start" f>
          {titulo}
        </Tx>
        <rect x={x0 + 2.6} y={y + 3} width={sobe ? L + e : fim} height={42} fill={cor.sombra} />
        <rect x={x0} y={y} width={fim} height={42} fill={sobe ? cor.papel : cor.marca} stroke={cor.tinta} strokeWidth={1.8} />
        {Array.from({ length: sobe ? 4 : 3 }, (_, i) => (
          <Traco key={i} d={`M${x0 + (i + 1) * e} ${y}v42`} e={0.7} tr="3 3" />
        ))}
        <Tx x={x0 + fim / 2} y={y + 27} s={15} f={sobe ? true : cor.marca}>
          {sobe ? "100%" : "fica 80%"}
        </Tx>
        <rect x={x0 + fim} y={y} width={e} height={42} fill={sobe ? cor.vermF : cor.papel} stroke={cor.verm} strokeWidth={1.9} strokeDasharray={sobe ? undefined : "5 4"} />
        <Tx x={x0 + fim + e / 2} y={y + 26} s={13} c={cor.verm}>
          {sobe ? "+20%" : "−20%"}
        </Tx>
        <Tx x={x0 + (sobe ? L + e : L) / 2} y={y + 62} s={12.5} b={400} c={cor.cinza} f>
          {conta}
        </Tx>
        <Seta x1={382} y1={y + 21} x2={412} y2={y + 21} />
        <Tx x={420} y={y + 17} a="start" f>
          {total}
        </Tx>
        <Tx x={420} y={y + 38} a="start" c={cor.verm} s={16} f>
          {fator}
        </Tx>
      </g>
    );
  };
  return (
    <Folha h={184} t="A razão é o que fica, e não o que entrou ou saiu" n={["No aumento, o valor antigo continua lá inteiro. Multiplico por 120%, que é 120 ÷ 100 = @r{1,20}.", "Na perda, um pedaço vai embora. Multiplico pelo que **ficou**: 80%, ou @r{0,80}. Quem multiplica por 0,20 acha só o pedaço."]} r="Aumentar 20% deixa 120%, fator 1,20. Diminuir 20% deixa 80%, fator 0,80">
      <Et n={1}>{linha(16, "aumenta 20%", true, "100% + 20% = 120%", "120 ÷ 100", "q = 1,20")}</Et>
      <Et n={2}>{linha(106, "diminui 20%", false, "100% − 20% = 80%", "80 ÷ 100", "q = 0,80")}</Et>
    </Folha>
  );
}

function RealOuPorcento() {
  const u = 0.42;
  const base = 172;
  const painel = (x: number, v: number[], pulos: string[], t: string, sub: string) => (
    <g>
      <Colunas v={v} x={x} base={base} w={42} g={16} u={u} risco={false} topo={v.map((n) => String(n).replace(".", ","))} cores={(i) => (i === 1 ? cor.marca : cor.papel)} fs={14} />
      {v.slice(1).map((n, i) => (
        <g key={i}>
          <rect x={x + (i + 1) * 58} y={base - n * u} width={42} height={(n - v[i]) * u} fill={cor.vermF} stroke={cor.verm} strokeWidth={1.6} />
          <Tx x={x + (i + 1) * 58 + 21} y={base - ((n + v[i]) / 2) * u + 4.5} s={12} c={cor.verm}>
            {pulos[i]}
          </Tx>
        </g>
      ))}
      <Traco d={`M${x - 8} ${base}h232`} e={2.2} />
      <Tx x={x + 108} y={194} s={13.5} f>
        {t}
      </Tx>
      <Tx x={x + 108} y={214} s={14} c={cor.verm} f>
        {sub}
      </Tx>
    </g>
  );
  return (
    <Folha h={224} t="No 2º mês empatam, no 3º se separam" n={["O pedaço vermelho é o que entrou no mês. Com **R$ 50**, ele tem sempre o mesmo tamanho: PA.", "Com **50%**, ele é metade da coluna anterior, que já cresceu: 50, 75, 112,5. É PG, e a razão é @r{1,50}.", "Os dois valem 150 no 2º mês. Quem testa só até aí não percebe a diferença entre R$ 50 e 50%."]} r="Somando 50 reais por mês: 100, 150, 200, 250. Aumentando 50% por mês: 100, 150, 225, 337,5">
      <Traco d="M280 10V216" c={cor.borda} e={1.2} />
      <Et n={1}>{painel(26, [100, 150, 200, 250], ["+50", "+50", "+50"], "aumenta R$ 50 por mês", "PA: +50")}</Et>
      <Et n={2}>{painel(312, [100, 150, 225, 337.5], ["+50", "+75", "+112,5"], "aumenta 50% por mês", "PG: *1,50")}</Et>
    </Folha>
  );
}

function QuatroTipos() {
  const p: [string, string, string, number[]][] = [
    ["crescente", "q = 2", "maior que 1", [1, 2, 4, 8]],
    ["decrescente", "q = 1/2", "entre 0 e 1", [8, 4, 2, 1]],
    ["constante", "q = 1", "vezes 1 não muda", [4, 4, 4, 4]],
    ["alternante", "q = −2", "menor que 0", [1, -2, 4, -8]],
  ];
  return (
    <Folha h={222} t="Comparo a razão com 1, e olho o sinal" n={["Multiplicar por mais que 1 aumenta. Por um número entre 0 e 1, diminui, e nunca chega a zero nem fica negativo.", "Razão negativa troca o sinal a cada pulo: a coluna pula de um lado para o outro da linha do zero. (Aqui o 1º termo é positivo.)"]} r="PG crescente 1, 2, 4, 8; decrescente 8, 4, 2, 1; constante 4, 4, 4, 4; alternante 1, menos 2, 4, menos 8">
      {p.map(([a, b, c, v], i) => (
        <Et key={a} n={i === 3 ? 2 : 1}>
          {i > 0 && <Traco d={`M${i * 140} 10V214`} c={cor.borda} e={1.2} />}
          <Colunas v={v} x={i * 140 + 13} base={86} w={25} g={5} u={7} fs={13} cores={(k) => (v[k] < 0 ? cor.vermF : cor.papel)} />
          <Traco d={`M${i * 140 + 7} 86h126`} e={2.2} />
          <Tx x={i * 140 + 70} y={176} s={14.5} f>
            {a}
          </Tx>
          <Tx x={i * 140 + 70} y={195} s={13.5} c={cor.verm} f>
            {b}
          </Tx>
          <Tx x={i * 140 + 70} y={213} s={12} b={400} c={cor.cinza} f>
            {c}
          </Tx>
        </Et>
      ))}
    </Folha>
  );
}

function Corrente() {
  return (
    <Folha h={236} t="O expoente conta os pulos" n={["O 3 aparece uma vez em **todas** as linhas. Ele não é pulo, e por isso não entra na potência.", "Conto os quadros vermelhos: 0, 1, 2, 3, 4. É a posição menos 1, e é esse número que vira @p{expoente}.", "No 5º termo: 3 * 2^4 = 3 * 16 = 48. Primeiro a potência, depois o 3. Fazer 3 * 2 = 6 e elevar 6 à quarta daria 1.296."]} r="Cada termo da PG 3, 6, 12, 24, 48 escrito como 3 vezes uma quantidade de fatores 2. A quantidade de fatores é a posição menos 1">
      <Tx x={24} y={18} s={12} c={cor.azul} f>
        posição
      </Tx>
      <Tx x={494} y={18} a="start" s={12} c={cor.verm} f>
        pulos
      </Tx>
      <Tx x={392} y={18} a="start" s={12} f>
        em potência
      </Tx>
      {[0, 1, 2, 3, 4].map((i) => {
        const y = 28 + i * 41;
        return (
          <g key={i}>
            {i % 2 === 0 && <rect x={-4} y={y - 4} width={568} height={41} rx={5} fill={cor.claro} />}
            <Pos x={24} y={y + 16} n={i + 1} />
            <Caixa x={56} y={y} w={40} h={32} t={3} s={16} />
            {Array.from({ length: i }, (_, k) => (
              <g key={k}>
                <rect x={104 + k * 48} y={y} width={40} height={32} rx={5} fill={cor.vermF} stroke={cor.verm} strokeWidth={1.7} />
                <Tx x={124 + k * 48} y={y + 21.5} s={16} c={cor.verm}>
                  *2
                </Tx>
              </g>
            ))}
            <Tx x={318} y={y + 21.5} s={16}>
              =
            </Tx>
            <Tx x={334} y={y + 21.5} a="start" s={16.5}>
              {3 * 2 ** i}
            </Tx>
            <Et n={2}>
              <Tx x={510} y={y + 21.5} s={16} c={cor.verm}>
                {i}
              </Tx>
              <Rico x={400} y={y + 21.5} s={15.5}>
                {`3 * 2^{${i}}`}
              </Rico>
            </Et>
          </g>
        );
      })}
    </Folha>
  );
}

function Relogio() {
  const cx = (i: number) => 38 + i * 80.5;
  return (
    <Folha h={194} t="Divido o tempo, e o que sai já são os pulos" n={["A cultura dobra a cada 20 minutos, então cada arco vale 20 minutos: 120 ÷ 20 = @p{6} pulos.", "Ando 6 arcos a partir do 5: 10, 20, 40, 80, 160, **320**. Ou direto: 5 * 2^6 = 5 * 64 = 320.", "O 320 está na 7ª caixa, porque o minuto 0 também tem uma. Tempo dá pulos; posição eu ainda teria de tirar 1."]} r="De 0 a 120 minutos, de 20 em 20: 5, 10, 20, 40, 80, 160 e 320 bactérias, em 6 pulos">
      <Fila t={[5, 10, 20, 40, 80, 160, 320]} s={Array(6).fill("*2")} w={46} g={34.5} x={15} y={42} fs={16} alvo={[6]} rev={{ 1: 2, 2: 2, 3: 2, 4: 2, 5: 2, 6: 2 }} ep={3} />
      <Traco d={`M${cx(0)} 126H${cx(6)}`} e={1.6} />
      {[0, 20, 40, 60, 80, 100, 120].map((t, i) => (
        <g key={t}>
          <Traco d={`M${cx(i)} 121v10`} e={1.6} />
          <Tx x={cx(i)} y={147} s={13} b={400} f>
            {`${t} min`}
          </Tx>
        </g>
      ))}
      <Chave x1={cx(0)} x2={cx(6)} y={158} c={cor.verm} t="120 ÷ 20 = 6 pulos" />
    </Folha>
  );
}

function Desvaloriza() {
  const v = [10000, 8000, 6400, 5120];
  const u = 0.0136;
  const base = 158;
  return (
    <Folha h={204} t="A perda também encolhe" n={["Perde 20%, então fica com 80%. Cada seta multiplica por @r{0,8}.", "O tracejado é o que saiu no ano: 2.000, depois 1.600, depois 1.280. A porcentagem é a mesma, porém de um valor cada vez menor.", "“Depois de 3 anos” são 3 pulos: 10.000 * 0,8^3 = **5.120**. Tirar 60% de uma vez daria 4.000."]} r="Equipamento de 10.000 reais que perde 20% ao ano: 8.000, 6.400 e 5.120 depois de 3 anos">
      {v.map((n, i) => {
        const x = 26 + i * 144;
        return (
          <Et key={n} n={i > 1 ? 2 : i}>
            {i > 0 && (
              <>
                <rect x={x} y={base - v[i - 1] * u} width={74} height={(v[i - 1] - n) * u} fill={cor.vermF} stroke={cor.verm} strokeWidth={1.6} strokeDasharray="5 4" />
                <Tx x={x + 37} y={base - ((v[i - 1] + n) / 2) * u + 4.5} s={12} c={cor.verm}>
                  {`-${(v[i - 1] - n).toLocaleString("pt-BR")}`}
                </Tx>
              </>
            )}
            <rect x={x + 2.6} y={base - n * u} width={74} height={n * u} fill={cor.sombra} />
            <rect x={x} y={base - n * u} width={74} height={n * u} fill={i === 3 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.8} />
            <Tx x={x + 37} y={base - 12} s={15.5}>
              {n.toLocaleString("pt-BR")}
            </Tx>
            {i > 0 && (
              <>
                <Seta x1={x - 65} y1={124} x2={x - 6} y2={124} c={cor.verm} />
                <Pilula x={x - 37} y={106} t="*0,8" />
              </>
            )}
            <Tx x={x + 37} y={base + 20} s={13} f>
              {i === 0 ? "novo" : i === 1 ? "depois de 1 ano" : `depois de ${i}`}
            </Tx>
            <Tx x={x + 37} y={base + 38} s={12} b={400} c={cor.verm} f>
              {i === 0 ? "0 pulo" : i === 1 ? "1 pulo" : `${i} pulos`}
            </Tx>
          </Et>
        );
      })}
      <Traco d={`M14 ${base}H546`} e={2.2} />
    </Folha>
  );
}

/** Do 2º ao 5º termo: três pulos que se multiplicam. */
function DistantesPG() {
  return (
    <Folha h={166} t="Divido as pontas e procuro quem, três vezes, dá aquilo" n={["Do 2º ao 5º são 5 − 2 = @p{3} pulos. Duas caixas vazias, três vãos.", "Os 3 pulos juntos multiplicaram por 162 ÷ 6 = 27. Subtrair as pontas aqui não serve: PG não soma.", "Procuro o número: 2 * 2 * 2 = 8, pouco. 3 * 3 * 3 = 27, achei. Preencho 18 e 54 e confiro: 54 * 3 = 162."]} r="Do 2º termo, 6, ao 5º termo, 162, são 3 pulos que juntos multiplicam por 27, então a razão é 3. As caixas do meio são 18 e 54">
      <Fila t={[6, "", "", 162]} s={["*q", "*q", "*q"]} pos={[2, 3, 4, 5]} vazias={[1, 2]} x={76} y={44} w={50} g={69} />
      <Et n={3}>
        <Fila t={["", 18, 54, ""]} pos={false} vazias={[1, 2]} x={76} y={44} w={50} g={69} />
        <Caixa x={76} y={44} w={50} t={6} />
        <Caixa x={433} y={44} w={50} t={162} />
      </Et>
      <Et n={2}>
        <Chave x1={101} x2={458} y={128} c={cor.verm} t="os 3 pulos juntos: 162 ÷ 6 = 27" />
      </Et>
    </Folha>
  );
}

/** 512 dividido por 2 até chegar a 1. */
function ContoDivisoes() {
  const v = [512, 256, 128, 64, 32, 16, 8, 4, 2, 1];
  const cx = (i: number) => 28 + i * 56;
  return (
    <Folha h={138} t="Divido até chegar a 1 e conto as divisões" n={["Conto os **arcos**, e não os números. São 10 números na fila e 9 divisões.", "Chegou exatamente em 1: o 512 é feito só de fatores 2, nove deles. 512 = 2^9.", "Se aparecesse resto em alguma divisão, o número não seria potência de 2, e aquele termo não estaria na PG."]} r="512 dividido por 2 nove vezes até chegar a 1">
      <Fila t={v} s={["1ª", "2ª", "3ª", "4ª", "5ª", "6ª", "7ª", "8ª", "9ª"]} w={40} g={16} x={8} y={44} fs={15} pos={false} sfs={12.5} ha={18} />
      {v.slice(1).map((_, i) => (
        <Tx key={i} x={cx(i) + 28} y={102} s={12} b={400} c={cor.verm} f>
          ÷2
        </Tx>
      ))}
      <Et n={2}>
        <Tx x={280} y={129} s={14} c={cor.verm} f>
          9 divisões por 2, então 512 = 2^9
        </Tx>
      </Et>
    </Folha>
  );
}

function RetanguloQuadrado() {
  const u = 10;
  return (
    <Folha h={194} t="A mesma quantidade de quadradinhos em duas formas" n={["Os vizinhos do 12 são 4 e 36. O 4 é 12 **÷ 3**, e o 36 é 12 **× 3**: um encolheu o que o outro esticou.", "Por isso o retângulo de 4 por 36 tem os mesmos quadradinhos do quadrado de 12 por 12: 144.", "Então o do meio, vezes ele mesmo, é o produto dos vizinhos. Se eu só tenho 4 e 36: 4 * 36 = 144, e quem multiplicado por si dá 144 é o **12**."]} r="Um retângulo de 4 por 36 e um quadrado de 12 por 12 têm, os dois, 144 quadradinhos">
      <rect x={34 + 2.6} y={70 + 2.6} width={360} height={40} fill={cor.sombra} />
      <rect x={34} y={70} width={360} height={40} fill={cor.papel} />
      {[0, 1, 2].map((k) => (
        <rect key={k} x={34 + k * 120} y={70} width={120} height={40} fill={[cor.vermF, cor.papel, cor.azulF][k]} />
      ))}
      <Grade x={34} y={70} w={360} h={40} passo={u} c={cor.cinza} e={0.6} />
      <rect x={34} y={70} width={360} height={40} fill="none" stroke={cor.tinta} strokeWidth={2.2} />
      <Tx x={214} y={60} s={16} f>
        36
      </Tx>
      <Tx x={20} y={95} s={16} f>
        4
      </Tx>
      <Et n={2}>
        <Tx x={214} y={136} s={14.5} f>
          4 * 36 = 144 quadradinhos
        </Tx>
        <Tx x={214} y={158} s={12.5} b={400} c={cor.cinza} f>
          corto em 3 pedaços de 12 e empilho: vira o quadrado
        </Tx>
        <rect x={430 + 2.6} y={36 + 2.6} width={120} height={120} fill={cor.sombra} />
        {[0, 1, 2].map((k) => (
          <rect key={k} x={430} y={36 + k * 40} width={120} height={40} fill={[cor.vermF, cor.papel, cor.azulF][k]} />
        ))}
        <Grade x={430} y={36} w={120} h={120} passo={u} c={cor.cinza} e={0.6} />
        <rect x={430} y={36} width={120} height={120} fill="none" stroke={cor.tinta} strokeWidth={2.2} />
        <Tx x={490} y={26} s={16} f>
          12
        </Tx>
        <Tx x={416} y={101} s={16} f>
          12
        </Tx>
        <Tx x={490} y={180} s={14.5} f>
          12 * 12 = 144
        </Tx>
      </Et>
    </Folha>
  );
}

/** Três vazias entre 2 e 162. */
function InserirPG() {
  return (
    <Folha h={164} t="Três vazias, quatro vãos, quatro vezes a mesma razão" n={["2 pontas e 3 vazias são 5 caixas, com 4 vãos entre elas.", "Os 4 vãos juntos multiplicam por 162 ÷ 2 = 81. Procuro quem, quatro vezes, dá 81: 3 * 3 * 3 * 3. A razão é @r{3}.", "Preencho 6, 18, 54, e o próximo pulo cai no 162. O “positivos” do enunciado descarta o −3, que também daria 81."]} r="2, três caixas vazias e 162: cinco termos e quatro pulos de vezes 3. As caixas do meio são 6, 18 e 54">
      <Fila t={[2, "", "", "", 162]} s={Array(4).fill("*q")} vazias={[1, 2, 3]} x={64} y={44} w={48} g={48} />
      <Et n={3}>
        <Fila t={["", 6, 18, 54, ""]} pos={false} vazias={[1, 2, 3]} x={64} y={44} w={48} g={48} />
        <Caixa x={64} y={44} w={48} t={2} />
        <Caixa x={448} y={44} w={48} t={162} />
      </Et>
      <Et n={2}>
        <Chave x1={88} x2={472} y={128} c={cor.verm} t="4 vãos: 162 ÷ 2 = 81 = 3^4" />
      </Et>
    </Folha>
  );
}

function Desloca() {
  const a = [3, 6, 12, 24, 48];
  const cx = (i: number) => 108 + i * 76;
  return (
    <Folha h={218} t="Multiplico tudo por 2 e quase tudo se cancela" n={["Embaixo está a mesma soma com cada termo dobrado. Escrevo o 6 debaixo do 6, o 12 debaixo do 12: a linha inteira anda uma casa.", "Subtraio uma da outra. Tudo que tem par some, e sobram as duas pontas: @r{96}, só embaixo, e **3**, só em cima.", "2S − S é um S só: 96 − 3 = **93**. O 96 é 3 * 2^5, o termo que viria depois do último."]} r="A linha S tem 3, 6, 12, 24, 48. A linha 2S tem 6, 12, 24, 48, 96. Os iguais se cancelam e sobram 96 e 3">
      <Tx x={46} y={70} s={19} f>
        S =
      </Tx>
      <Tx x={42} y={144} s={19} f>
        2S =
      </Tx>
      {a.map((n, i) => (
        <g key={n}>
          <Caixa x={cx(i) - 24} y={44} w={48} h={38} t={n} s={17} e={i === 0 ? "alvo" : "clara"} />
          <Caixa x={cx(i + 1) - 24} y={118} w={48} h={38} t={n * 2} s={17} e={i === 4 ? "alvo" : "clara"} />
          <Seta x1={cx(i) + 20} y1={86} x2={cx(i + 1) - 18} y2={114} c={cor.verm} e={1.3} />
          {i > 0 && (
            <Et n={2}>
              <Traco d={`M${cx(i) - 28} 86L${cx(i) + 28} 40M${cx(i) - 28} 160L${cx(i) + 28} 114`} c={cor.verm} e={2} />
            </Et>
          )}
        </g>
      ))}
      <Pilula x={cx(0) + 26} y={103} t="*2" s={12} />
      <Et n={2}>
        <Tx x={cx(0)} y={32} s={13} f>
          sobra
        </Tx>
        <Tx x={cx(5)} y={106} s={13} f>
          sobra
        </Tx>
      </Et>
      <Et n={3}>
        <Tx x={298} y={200} s={17} f={cor.marca}>
          2S − S = 96 − 3 = 93
        </Tx>
      </Et>
    </Folha>
  );
}

function Metades() {
  const L = 168;
  const r: [number, number, number, number, string][] = [];
  let x = 20;
  let y = 16;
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
  const X = (v: number) => 228 + v * 13;
  const s = [0, 12, 18, 21, 22.5];
  const F = [cor.marca, cor.vermF, cor.azulF, cor.verdeF, cor.claro, cor.papel, cor.claro];
  return (
    <Folha h={216} t="A soma encosta e não passa" n={["Pinto metade do quadrado, depois metade do que sobrou, e assim por diante. Sempre resta um pedaço em branco para cortar, então o total chega perto de 1 e não passa.", "Na reta é igual: do 0 pulo 12, depois 6, 3, 1,5. Cada pulo anda **metade da distância que falta** até o 24.", "Pela fórmula: 12 ÷ (1 − 0,5) = 12 ÷ 0,5 = @p{24}."]} r="Um quadrado cortado em metades sucessivas, e a soma 12 mais 6 mais 3 mais 1,5 chegando perto de 24">
      <rect x={22.6} y={19} width={L} height={L} fill={cor.sombra} />
      <rect x={x} y={y} width={w} height={h} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.6} />
      {r.map(([a, b, c, d, t], i) => (
        <g key={i}>
          <rect x={a} y={b} width={c} height={d} fill={F[i]} stroke={cor.tinta} strokeWidth={1.6} />
          {i < 4 && (
            <Tx x={a + c / 2} y={b + d / 2 + 5} s={i < 2 ? 17 : 14}>
              {t}
            </Tx>
          )}
        </g>
      ))}
      <Tx x={104} y={206} s={13} f>
        os pedaços enchem 1 quadrado
      </Tx>
      <Et n={2}>
        <Seta x1={X(0) - 6} y1={112} x2={X(24) + 16} y2={112} />
        {s.slice(1).map((v, i) => (
          <Arco key={v} x1={X(s[i]) + 2} x2={X(v) - 1} y={106} h={[40, 30, 21, 13][i]} t={i < 3 ? `+${v - s[i]}` : undefined} s={12.5} />
        ))}
        {[0, 12, 18, 21].map((v) => (
          <g key={v}>
            <Traco d={`M${X(v)} 107v10`} e={1.5} />
            <Tx x={X(v)} y={133} s={14} f>
              {v}
            </Tx>
          </g>
        ))}
        <Traco d={`M${X(24)} 66V124`} c={cor.azul} e={2.8} />
        <Tx x={X(24)} y={59} s={16} c={cor.azul} f>
          24
        </Tx>
        <Traco d={`M${X(12)} 142v6H${X(24)}v-6`} c={cor.azul} e={1.3} />
        <Tx x={X(18)} y={165} s={12.5} b={400} c={cor.azul} f>
          faltavam 12
        </Tx>
        <Tx x={386} y={192} s={13.5} f>
          12 + 6 + 3 + 1,5 + … encosta em 24
        </Tx>
      </Et>
    </Folha>
  );
}

/** PG e PA com o mesmo segundo termo. */
function MesmoSegundo() {
  const linha = (y: number, nome: string, op: string, fim: number | string, alvo: boolean, e: number) => (
    <g>
      <Tx x={44} y={y + 26} s={17} f>
        {nome}
      </Tx>
      <Ate n={e}>
        <Caixa x={96 + 126} y={y} w={56} t="x" e="vazia" />
      </Ate>
      <Fila t={[2, "x = 6", fim]} s={[op, op]} pos={false} x={96} y={y} w={56} g={70} ha={13} fs={16} alvo={alvo ? [2] : []} rev={alvo ? { 1: e, 2: e } : { 1: e }} />
    </g>
  );
  return (
    <Folha h={198} t="Começo pela fila que tem mais coisa preenchida" n={["A PG tem as duas pontas, 2 e 18. A PA só tem o começo. Então eu resolvo a PG primeiro.", "O x é o do meio da PG: x * x = 2 * 18 = 36, e x = **6**. Os termos são positivos, por isso não uso −6.", "Desço o 6 para a PA: @r{r} = 6 − 2 = 4, e o 3º termo é 6 + 4 = **10**."]} r="PG: 2, 6, 18. PA: 2, 6, 10. O segundo termo é o mesmo">
      {linha(36, "PG", "*q", 18, false, 2)}
      {linha(136, "PA", "+r", 10, true, 3)}
      <Seta x1={250} y1={82} x2={250} y2={131} c={cor.azul} tracejada />
      <Tx x={420} y={50} a="start" s={13.5} f>
        2 e 18: duas pontas
      </Tx>
      <Tx x={420} y={102} a="start" s={13} c={cor.azul} f>
        o x é o mesmo
      </Tx>
      <Tx x={420} y={120} a="start" s={13} c={cor.azul} f>
        nas duas filas
      </Tx>
      <Tx x={420} y={164} a="start" s={13.5} f>
        só o começo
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
            <DistantesPG />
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
            <ContoDivisoes />
          </Fig>
          <Conta l={["2^{n - 1} = 2^9 // bases iguais, então os expoentes são iguais", "n - 1 = 9 // a quantidade de pulos", "n = @p{10} // a posição"]} />
          <P>De novo, 9 é a quantidade de pulos, e a posição é 10. É o mesmo caminho de volta da PA, com a divisão no lugar da subtração:</P>
          <Fig>
            <Esteira
              nomes={["posição", "pulos", "multiplicou", "termo"]}
              n={["Ida: a posição perde 1 e vira pulos; os pulos viram expoente; no fim eu multiplico pelo 3, que já estava lá.", "Volta: tiro o 3 do caminho com uma divisão, conto quantos 2 há no 512 e só então somo 1.", "O 9 é o expoente, ou seja, **pulos**. A posição pedida é 10."]}
              r="Ida: 9 pulos, 2 elevado a 9 é 512, vezes 3 é 1536. Volta: 1536, dividido por 3 é 512, contando as divisões por 2 são 9, mais 1 é 10"
              l={[
                { t: "da posição|ao termo", v: [10, 9, 512, 1536], o: ["-1", "2^9", "*3"] },
                { t: "do termo|à posição", v: [1536, 512, 9, 10], o: ["÷3", "conto ÷2", "+1"] },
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
          <Pontas t={[2, 6, 18, 54]} soma="108" w={48} g={50} op="*" tit="Na PG, os pares das pontas se multiplicam" n={["Multiplico as pontas: 2 * 54 = 108.", "Dou um passo para dentro: o da esquerda triplica, o da direita cai para a terça parte. O produto continua 108.", "Se eu somasse, daria 56 e 24. A soma igual é da PA, e aqui não serve."]} />
        </Fig>
        <P>{`#2*54 = 108# e #6*18 = 108#. A conferência pelas posições continua igual: #1 + 4 = 2 + 3#. Então, se uma questão disser #a_2*a_7 = 50#, eu já sei que #a_4*a_5 = 50#, pois #2 + 7 = 4 + 5#.`}</P>
      </Sec>

      <Sec id="pg-inserir">
        <P>Inserir meios geométricos é completar as caixas vazias para a fila virar uma PG.</P>
        <Ex>
          <P>Inserir 3 meios geométricos positivos entre 2 e 162.</P>
          <Fig>
            <InserirPG />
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
          <Pontas t={[1, 2, 4, 8]} soma="8" w={48} g={50} op="*" tit="Dois pares de 8, e o produto é 8 vezes 8" n={["As pontas dão 1 * 8 = 8.", "Os de dentro dão 2 * 4 = 8. Quatro termos formam 4 ÷ 2 = 2 pares: 8 * 8 = **64**. É o expoente n ÷ 2 da fórmula."]} />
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
            <MesmoSegundo />
          </Fig>
          <P>A PG tem duas pontas conhecidas, então começo por ela, com o termo do meio: #x^2 = 2*18 = 36#, e #x = 6#, pois os termos são positivos. Agora o 6 vai para a PA: #r = 6 - 2 = 4#, e o terceiro termo é #6 + 4 = 10#.</P>
        </Ex>
      </Sec>
    </Parte>
  );
}
