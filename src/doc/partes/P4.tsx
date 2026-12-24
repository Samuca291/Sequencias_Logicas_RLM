import { emblemas } from "../emblemas";
import { SomaAlgarismos, TodasDiferencas } from "../figuras";
import { Desvio, FaixasAlgarismos, FatoresEmPA, FatoresInteiros, LinhaColuna } from "../figurasNovas";
import { Crivo, DuasOrdens, EmLinhas, LeOAnterior, NumeradorDenominador, PulosEmBloco, QuaseQuadrados, TesteEscondido, TrianguloNumeros, VoltaSoma, VoltasMaisResto } from "../figurasPadroes";
import { RevezamFilas } from "../figurasRevisao";
import { MexaPulos } from "../mexer";
import { Arco, Caixa, Et, Fila, Folha, Pilula, Pos, Seta, Traco, Tx, cor } from "../svg";
import { Conta, Ex, Fig, P, Parte, Passos, Sec, Tab, Trechos } from "../texto";

/* ---------------------------- figuras ---------------------------- */

/** Sequência embaixo, diferenças em vermelho e a regra das diferenças em cima. A última caixa pedida só se revela no fim. */
export function DoisNiveis({ t, s, s2, alvo, w = 42, g = 38, r, fs, tit, n: notas }: { t: (number | string)[]; s: string[]; s2: string[]; alvo?: number[]; w?: number; g?: number; r: string; fs?: number; tit: string; n: string[] }) {
  const n = t.length;
  const x0 = Math.round((560 - n * w - (n - 1) * g) / 2);
  const meio = (i: number) => x0 + i * (w + g) + w + g / 2;
  const pede = alvo?.includes(n - 1);
  return (
    <Folha h={186} t={tit} n={notas} r={r}>
      <Et n={2}>
        {s2.map((v, i) => (
          <Arco key={i} x1={meio(i) + 5} x2={meio(i + 1) - 5} y={64} h={18} t={v} c={cor.tinta} s={g < 24 ? 12 : 13} />
        ))}
      </Et>
      <Fila t={t} s={s} es={s.map((_, i) => (pede && i === s.length - 1 ? 3 : 1))} y={106} w={w} g={g} x={x0} alvo={alvo} fs={fs} sfs={g < 24 ? 12 : 13} rev={pede ? { [n - 1]: 3 } : undefined} />
    </Folha>
  );
}

function Revezam() {
  const t = [3, 6, 5, 10, 9, 18, 17, 34];
  const cx = (i: number) => 56 + i * 64;
  return (
    <Folha h={132} t="Um pulo em cima, outro embaixo" n={["Escrevo os pulos alternados em lados diferentes. Embaixo, sempre @r{−1}.", "Em cima, 3 para 6, 5 para 10, 9 para 18: sempre @r{×2}. Agora são duas regras simples no lugar de uma confusa.", "O último pulo escrito foi o de baixo, do 18 para o 17. Então a vez é do de cima: 17 * 2 = **34**."]} r="3, 6, 5, 10, 9, 18, 17: em cima, multiplica por 2; embaixo, tira 1. O próximo é 34">
      <Fila t={t} pos={false} x={34} y={44} w={44} g={20} alvo={[7]} rev={{ 7: 3 }} />
      <Et n={1}>
        {[1, 3, 5].map((i) => (
          <Arco key={i} x1={cx(i) + 4} x2={cx(i + 1) - 4} y={91} h={18} t="-1" baixo />
        ))}
      </Et>
      {[0, 2, 4, 6].map((i) => (
        <Et key={i} n={i === 6 ? 3 : 2}>
          <Arco x1={cx(i) + 4} x2={cx(i + 1) - 4} y={40} h={18} t="*2" />
        </Et>
      ))}
    </Folha>
  );
}

function DuasFilas() {
  const t = [2, 50, 5, 45, 8, 40, 11, 35];
  const cx = (i: number) => 118 + i * 58;
  const lugar = ["1º", "2º", "3º", "4º"];
  return (
    <Folha h={330} t="Separo as filas e dou um lugar novo a cada termo" n={["Os números sobem e descem: 2, 50, 5, 45. Pinto um sim, um não, usando a @p{posição}.", "Claras: PA de razão @r{3}. O 8 é o 5º da sequência toda, porém é o **3º da fila dele**.", "Escuras: PA de razão @r{−5}. O 40 é o 6º da sequência e também o 3º da fila dele. É esse lugar novo que entra na conta."]} r="2, 50, 5, 45, 8, 40, 11, 35 separados em duas filas: 2, 5, 8, 11 nas posições ímpares e 50, 45, 40, 35 nas pares">
      <Tx x={84} y={45} a="end" f>
        misturadas
      </Tx>
      {t.map((v, i) => (
        <g key={i}>
          <Caixa x={cx(i) - 21} y={18} w={42} t={v} e={i % 2 ? "escura" : "normal"} />
          <Pos x={cx(i)} y={76} n={i + 1} />
        </g>
      ))}
      {/* os fios descem antes das filas, para nenhum passar por cima de um pulo */}
      {t.map((_, i) => (
        <Et key={i} n={(i % 2) + 2}>
          <Traco d={`M${cx(i)} 90V${134 + (i % 2) * 112}`} tr="2 5" c={cor.azul} e={1.1} />
        </Et>
      ))}
      {[0, 1].map((f) => (
        <Et key={f} n={f + 2}>
          <Tx x={84} y={150 + f * 112} a="end" f>
            posições
          </Tx>
          <Tx x={84} y={167 + f * 112} a="end" f>
            {f ? "pares" : "ímpares"}
          </Tx>
          {[0, 1, 2, 3].map((k) => {
            const i = k * 2 + f;
            return (
              <g key={k}>
                <Caixa x={cx(i) - 21} y={136 + f * 112} w={42} t={t[i]} e={f ? "escura" : "normal"} />
                <Tx x={cx(i)} y={196 + f * 112} s={13.5} c={cor.azul} f>
                  {`${lugar[k]} da fila`}
                </Tx>
                {k < 3 && <Arco x1={cx(i) + 5} x2={cx(i + 2) - 5} y={132 + f * 112} h={16} t={f ? "-5" : "+3"} />}
              </g>
            );
          })}
        </Et>
      ))}
    </Folha>
  );
}

function Linhas({ alvo = 40 }: { alvo?: number }) {
  const L: (number[] | null)[] = [[1, 2, 3], [4, 5, 6], [7, 8, 9], null, [37, 38, 39], [40, 41, 42]];
  const rot = ["1ª linha", "2ª linha", "3ª linha", "", "13ª linha", "14ª linha"];
  return (
    <Folha h={228} t="Em linhas de 3, cada coluna é uma fila" n={["Escrevo as **posições**, e não os termos, em linhas de 3. Quem fecha cada linha é múltiplo de 3: 3, 6, 9, …, 39.", "40 ÷ 3 = 13, resto 1. O 13 são as linhas que já fecharam, e elas param na posição 39.", "O resto 1 manda andar 1 casa na linha seguinte. O 40 abre a 14ª linha: é o @p{14º} termo da 1ª coluna."]} r="Posições escritas em linhas de 3. A posição 40 abre a 14ª linha, depois de 13 linhas completas">
      {["1ª fila", "2ª fila", "3ª fila"].map((c, k) => (
        <Tx key={c} x={190 + k * 62} y={20} s={12.5} b={400} f>
          {c}
        </Tx>
      ))}
      {L.map((l, i) => (
        <Et key={i} n={i === 5 ? 3 : 1}>
          {l ? (
            <>
              <Tx x={146} y={48 + i * 33} a="end" s={13} b={400} f>
                {rot[i]}
              </Tx>
              {l.map((n, k) => (
                <Caixa key={n} chata x={159 + k * 62} y={29 + i * 33} w={62} h={29} t={n} s={14.5} e={n === alvo ? "alvo" : k === 2 ? "clara" : "normal"} />
              ))}
            </>
          ) : (
            <Tx x={252} y={47 + i * 33} s={18} f>
              …
            </Tx>
          )}
        </Et>
      ))}
      <Et n={2}>
        <Traco d="M353 30q8 0 8 8V104q0 8 8 8q-8 0 -8 8V182q0 8 -8 8" />
        <Tx x={378} y={108} a="start" s={13} f>
          13 linhas completas:
        </Tx>
        <Tx x={378} y={127} a="start" s={13} f>
          13 * 3 = 39 posições
        </Tx>
      </Et>
      <Et n={3}>
        <Seta x1={400} y1={209} x2={350} y2={209} c={cor.verm} />
        <Tx x={408} y={214} a="start" s={13} c={cor.verm} f>
          resto 1: a 1ª da linha
        </Tx>
      </Et>
    </Folha>
  );
}

function Alimentam() {
  const cx = (i: number) => 60 + i * 63;
  const soma = (i: number, n: number) => (
    <Et key={i} n={n}>
      <Traco d={`M${cx(i - 2)} 88V${118}H${cx(i)}M${cx(i - 1)} 88V118`} c={cor.verm} e={1.8} />
      <Seta x1={cx(i)} y1={118} x2={cx(i)} y2={88} c={cor.verm} />
      <circle cx={(cx(i - 2) + cx(i - 1)) / 2} cy={118} r={9.5} fill={cor.vermF} stroke={cor.verm} strokeWidth={1.4} />
      <Tx x={(cx(i - 2) + cx(i - 1)) / 2} y={123} s={15} c={cor.verm}>
        +
      </Tx>
    </Et>
  );
  return (
    <Folha h={150} t="Os dois da esquerda fazem o da direita" n={["Os dois primeiros são dados. Do terceiro em diante, cada termo nasce dos **dois** vizinhos de trás: 1 + 1 = 2.", "O mesmo desenho escorrega uma casa por vez. Com 8 e 13 na mão, o próximo é 8 + 13 = **21**."]} r="1, 1, 2, 3, 5, 8, 13: o 1 e o 1 formam o 2; o 8 e o 13 se somam e formam o próximo termo, 21">
      <Fila t={[1, 1, 2, 3, 5, 8, 13, 21]} x={39} y={20} w={42} g={21} pos={false} alvo={[7]} rev={{ 7: 2 }} />
      {[1, 2, 3, 4, 5, 6, 7, 8].map((n, i) => (
        <Tx key={n} x={cx(i) - 14} y={76} s={11} b={400} c={cor.azul} f>
          {`${n}º`}
        </Tx>
      ))}
      {soma(2, 1)}
      {soma(7, 2)}
      <Tx x={cx(2)} y={141} s={13} c={cor.verm} f>
        1 + 1 = 2
      </Tx>
      <Et n={2}>
        <Tx x={cx(6)} y={141} s={13} c={cor.verm} f>
          8 + 13 = 21
        </Tx>
      </Et>
    </Folha>
  );
}

function Maquina() {
  const parada = (x: number, y: number, v: number, alvo?: boolean) => <Caixa key={v} x={x} y={y} w={56} t={v} e={alvo ? "alvo" : "normal"} />;
  const X = [96, 294, 492];
  return (
    <Folha h={196} t="Na volta, a última operação é desfeita primeiro" n={["Ida: 11 dobra e vira 22, tira 3 e vira 19. A última coisa que a máquina fez foi tirar 3.", "Volta: eu começo por aí. Devolvo o 3, 19 + 3 = 22, e só depois desfaço o dobro, 22 ÷ 2 = **11**.", "O 22 aparece nas duas linhas. Se eu dividisse o 19 primeiro, daria 9,5, que nem está no caminho."]} r="Na ida: 11 vezes 2, menos 3, dá 19. Na volta: 19 mais 3, dividido por 2, dá 11">
      <Et n={1}>
        <Tx x={44} y={45} s={16} f>
          ida
        </Tx>
        {[11, 22, 19].map((v, i) => parada(X[i], 20, v, i === 2))}
        <Seta x1={X[0] + 62} y1={40} x2={X[1] - 5} y2={40} c={cor.verm} />
        <Seta x1={X[1] + 62} y1={40} x2={X[2] - 5} y2={40} c={cor.verm} />
        <Pilula x={225} y={40} w={64} s={15} t="*2" />
        <Pilula x={423} y={40} w={64} s={15} t="-3" />
      </Et>
      <Et n={2}>
        <Tx x={44} y={161} s={16} f>
          volta
        </Tx>
        {[11, 22, 19].map((v, i) => parada(X[i], 136, v, i === 0))}
        <Seta x1={X[1] - 6} y1={156} x2={X[0] + 61} y2={156} c={cor.verm} />
        <Seta x1={X[2] - 6} y1={156} x2={X[1] + 61} y2={156} c={cor.verm} />
        <Pilula x={225} y={156} w={64} s={15} t="÷2" />
        <Pilula x={423} y={156} w={64} s={15} t="+3" />
        <Traco d="M225 56V140M423 56V140" tr="3 5" e={1.4} c={cor.cinza} />
        <Tx x={225} y={101} s={12.5} b={400} f>
          2º a desfazer
        </Tx>
        <Tx x={423} y={101} s={12.5} b={400} f>
          1º a desfazer
        </Tx>
      </Et>
    </Folha>
  );
}

export function Pontinhos() {
  const c = 18;
  const X = [128, 206, 304, 424];
  return (
    <Folha h={282} t="O que entra em cada etapa" n={["Nos **quadrados**, entra uma coluna e uma linha que dividem o canto: 3, 5, 7. São os ímpares, porque o canto só conta uma vez.", "Nos **triangulares**, entra uma linha de baixo com um ponto a mais que a anterior: 2, 3, 4. O 4º é 1 + 2 + 3 + 4 = 10."]} r="Quadrados de pontos com 1, 4, 9 e 16 e triângulos de pontos com 1, 3, 6 e 10. Os pontos novos estão escuros">
      <Tx x={92} y={70} a="end" f>
        quadrados
      </Tx>
      <Tx x={92} y={200} a="end" f>
        triangulares
      </Tx>
      <Traco d="M0 142H560" c={cor.borda} e={1} />
      {[1, 2, 3, 4].map((n, k) => (
        <g key={n}>
          {Array.from({ length: n * n }, (_, i) => {
            const a = i % n;
            const b = Math.floor(i / n);
            return <circle key={i} cx={X[k] + a * c} cy={88 - b * c} r={7} fill={a === n - 1 || b === n - 1 ? cor.tinta : cor.papel} stroke={cor.tinta} strokeWidth={1.6} />;
          })}
          <Tx x={X[k] + ((n - 1) * c) / 2} y={118} s={17} f>
            {n * n}
          </Tx>
          <Tx x={X[k] + ((n - 1) * c) / 2} y={135} s={12.5} b={400} c={cor.cinza} f>
            {`${n} * ${n}`}
          </Tx>
          <Et n={2}>
            {Array.from({ length: n }, (_, l) =>
              Array.from({ length: l + 1 }, (_, i) => <circle key={`${l}-${i}`} cx={X[k] + ((n - 1) * c) / 2 - (l * c) / 2 + i * c} cy={222 - (n - 1 - l) * c} r={7} fill={l === n - 1 ? cor.tinta : cor.papel} stroke={cor.tinta} strokeWidth={1.6} />),
            )}
            <Tx x={X[k] + ((n - 1) * c) / 2} y={253} s={17} f>
              {(n * (n + 1)) / 2}
            </Tx>
            <Tx x={X[k] + ((n - 1) * c) / 2} y={271} s={12.5} b={400} c={cor.cinza} f>
              {Array.from({ length: n }, (_, i) => i + 1).join(" + ")}
            </Tx>
          </Et>
          {k > 0 && (
            <>
              <Pilula x={X[k] - (k === 1 ? 38 : 31)} y={113} t={`+${2 * n - 1}`} />
              <Et n={2}>
                <Pilula x={X[k] - (k === 1 ? 38 : 31)} y={248} t={`+${n}`} />
              </Et>
            </>
          )}
        </g>
      ))}
    </Folha>
  );
}

function Quartos() {
  return (
    <Folha h={146} t="Mesma divisão para todos, e a regra aparece" n={["Em cima está o que a banca escreveu: 1/4, 1/2, 3/4, 1. Com denominadores diferentes não dá para ver o pulo.", "Corto todas as barras em 4 partes e conto as pintadas: 1, 2, 3, 4. O pulo é sempre @r{1/4}, e o próximo é 5/4."]} r="Barras divididas em quatro partes, com 1, 2, 3 e 4 partes pintadas: 1 quarto, 2 quartos, 3 quartos e 4 quartos">
      {[1, 2, 3, 4].map((n, k) => {
        const x = 10 + k * 142;
        const nome = ["1/4", "1/2", "3/4", "1"][k];
        return (
          <g key={n}>
            <rect x={x + 2.6} y={42.8} width={114} height={38} fill={cor.sombra} />
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={x + i * 28.5} y={40} width={28.5} height={38} fill={i < n ? cor.tinta : cor.papel} />
            ))}
            <Et n={2}>
              {[1, 2, 3].map((i) => (
                <Traco key={i} d={`M${x + i * 28.5} 40v38`} c={i < n ? cor.papel : cor.tinta} e={1.4} />
              ))}
              <Tx x={x + 57} y={104} s={17} c={cor.verm} f>
                {`${n}/4`}
              </Tx>
              {k < 3 && <Arco x1={x + 78} x2={x + 178} y={112} h={12} t="+1/4" s={12.5} baixo />}
            </Et>
            <rect x={x} y={40} width={114} height={38} fill="none" stroke={cor.tinta} strokeWidth={1.9} />
            <Tx x={x + 57} y={28} s={17} f>
              {nome}
            </Tx>
          </g>
        );
      })}
    </Folha>
  );
}

/* ------------------------------ texto ------------------------------ */

export function P4() {
  return (
    <Parte n={4} emblema={emblemas[3]}>
      <Sec id="dif-pa">
        <P>Quando a diferença entre vizinhos muda, eu escrevo as diferenças em uma linha e trato essa linha como uma sequência nova.</P>
        <Ex>
          <P>Qual é o próximo termo de 3, 5, 8, 12, 17, 23, …? E o 20º?</P>
          <Fig>
            <DoisNiveis
              t={[3, 5, 8, 12, 17, 23, 30]}
              s={["+2", "+3", "+4", "+5", "+6", "+7"]}
              s2={["+1", "+1", "+1", "+1", "+1"]}
              alvo={[6]}
              w={42}
              g={34}
              tit="As diferenças sobem de 1 em 1"
              n={["Subtraio os vizinhos e escrevo no arco: 5 − 3 = 2, 8 − 5 = 3, 12 − 8 = 4.", "As diferenças não repetem, porém andam em PA: 2, 3, 4, 5, 6. O pulo **delas** é 1.", "A próxima diferença é @r{7}, e o próximo termo é 23 + 7 = **30**. O 7 entra no termo, e não na diferença."]}
              r="3, 5, 8, 12, 17, 23 com diferenças 2, 3, 4, 5, 6, que crescem de 1 em 1. A próxima é 7, e o termo é 30"
            />
          </Fig>
          <P>Em vermelho estão as diferenças: 2, 3, 4, 5, 6. Elas crescem sempre 1, então formam uma PA. A próxima diferença é 7, e o próximo termo é #23 + 7 = 30#.</P>
          <P>Para o 20º termo eu saio do 3 e vou juntando diferenças. Da 1ª à 20ª caixa são 19 diferenças. Preciso da última delas e depois da soma de todas:</P>
          <Fig>
            <TodasDiferencas />
          </Fig>
          <Conta l={["d_{19} = 2 + 18*1 = 20 // a 19ª diferença", "S_{19} = (2 + 20)*19 ÷ 2 = 209 // as 19 juntas", "a_{20} = 3 + 209 = 212"]} />
          <P>Por que 19 em uma linha e 18 na outra? São duas contagens encaixadas. Entre 20 termos há 19 diferenças. E para chegar à 19ª diferença, saindo da primeira, são 18 pulos.</P>
          <P>Eu confiro a montagem com um termo que já tenho. Para o 6º são 5 diferenças, de 2 a 6, que somam 20, e #3 + 20 = 23#. Está na lista.</P>
        </Ex>
      </Sec>

      <Sec id="dif-pg">
        <P>As diferenças também podem dobrar ou triplicar.</P>
        <Ex>
          <P>Qual é o próximo termo de 5, 7, 11, 19, 35, …?</P>
          <Fig>
            <DoisNiveis
              t={[5, 7, 11, 19, 35, 67]}
              s={["+2", "+4", "+8", "+16", "+32"]}
              s2={["*2", "*2", "*2", "*2"]}
              alvo={[5]}
              tit="Quem dobra são as diferenças, e não os termos"
              n={["Testo os termos primeiro: 7 ÷ 5 = 1,4 e 11 ÷ 7 passa de 1,5. Não é PG. Então eu desço para as diferenças: 2, 4, 8, 16.", "Agora sim, elas dobram. A PG está no andar dos pulos.", "A próxima diferença é 16 * 2 = @r{32}, e o termo é 35 + 32 = **67**."]}
              r="5, 7, 11, 19, 35 com diferenças 2, 4, 8, 16, que dobram. A próxima é 32, e o termo é 67"
            />
          </Fig>
          <P>A sequência não é PG: #7 ÷ 5# dá 1,4 e #11 ÷ 7# dá mais de 1,5. Quem está em PG são as diferenças: 2, 4, 8, 16. A seguinte é 32, e o termo é #35 + 32 = 67#.</P>
        </Ex>
        <P>Há outra leitura para essa mesma fila: o dobro do anterior, menos 3. Teste: #2*5 - 3 = 7#, #2*7 - 3 = 11#, #2*11 - 3 = 19#. Também explica todos os termos e também chega a 67. Quando duas regras servem para a fila inteira, eu fico com a que dá menos conta.</P>
        <P>{`Para uma posição distante, a segunda leitura não ajuda, pois ela obriga a passar por todos os termos. Aí eu somo as diferenças. O 12º termo de 5, 7, 11, 19, … é o 5 mais 11 diferenças em PG, 2, 4, 8, …, que somam #2*(2^{11} - 1) = 4094#. O 12º termo é #5 + 4094 = 4099#.`}</P>
        <Fig>
          <TodasDiferencas
            t={[5, 7, 11, 19]}
            s={["+2", "+4", "+8"]}
            ult="+2.048"
            pos={12}
            valor="4.099"
            soma="11 diferenças: 2 + 4 + 8 + … + 2.048 = 4.094"
            n={["Do 1º ao 12º são 11 vãos, então são 11 diferenças. O expoente da soma é 11, e não 12.", "A última diferença é a 11ª da PG 2, 4, 8, …: 2 * 2^{10} = @r{2.048}.", "Somo as 11 pela fórmula da PG e junto o 5 da primeira caixa: 5 + 4.094 = 4.099."]}
            r="Do 1º ao 12º termo há 11 diferenças que dobram, de 2 até 2048. Juntas somam 4094, e o 12º termo é 4099"
          />
        </Fig>
      </Sec>

      <Sec id="fatores">
        <P>Nas duas seções anteriores era a **soma** que mudava, seguindo uma regra. A multiplicação também pode mudar, e aí nem a diferença nem a divisão ficam paradas.</P>
        <Ex>
          <P>Qual é o próximo termo de 2, 4, 12, 48, 240, …?</P>
          <P>As diferenças são 2, 8, 36 e 192. Elas não formam PA, e também não formam PG, pois #8 ÷ 2 = 4# e #36 ÷ 8 = 4,5#. Quando a fila cresce depressa assim, eu largo as diferenças e escrevo as **divisões**:</P>
          <Conta solta l={["4 ÷ 2 = 2 // do 1º para o 2º termo", "12 ÷ 4 = 3 // do 2º para o 3º", "48 ÷ 12 = 4 // do 3º para o 4º", "240 ÷ 48 = 5 // do 4º para o 5º"]} />
          <Fig>
            <FatoresInteiros />
          </Fig>
          <P>Em vermelho está por quanto cada termo foi multiplicado: 2, 3, 4, 5. O próximo é 6, e o termo é #240*6 = 1440#.</P>
        </Ex>
        <P>Isso é PG? Não. Na PG o multiplicador é **sempre o mesmo**. Aqui quem anda certinho é a fila dos multiplicadores, e ela é uma PA de razão 1.</P>
        <h4>Quando o multiplicador tem vírgula</h4>
        <P>{`A VUNESP já usou 4, 4, 6, 12, 30, 90. Os dois primeiros termos são iguais, e isso é uma pista: alguém foi multiplicado por **1**. As divisões seguintes são 1,5; 2; 2,5 e 3.`}</P>
        <Fig>
          <FatoresEmPA />
        </Fig>
        <P>{`Os multiplicadores sobem de 0,5 em 0,5. O próximo é 3,5. Para multiplicar por 3,5 sem armar a conta, faço o triplo e junto a metade: #90*3 = 270#, a metade de 90 é 45, e #270 + 45 = 315#. A questão inteira está resolvida como [[q:mp16-fatores]].`}</P>
      </Sec>

      <Sec id="revezam">
        <P>Às vezes são duas regras trabalhando uma de cada vez.</P>
        <Ex>
          <P>Qual é o próximo termo de 3, 6, 5, 10, 9, 18, 17, …?</P>
          <P>As diferenças são +3, −1, +5, −1, +9, −1. Elas não formam PA nem PG. Porém o −1 volta sempre, um sim, um não. Ele é a pista: se um pulo é “tira 1”, o outro pulo tem a regra dele.</P>
          <Fig>
            <Revezam />
          </Fig>
          <P>Olhando só os pulos de cima: 3 para 6, 5 para 10, 9 para 18. Dobrou nos três. Do 17 sai um pulo de cima, então o próximo é #17*2 = 34#.</P>
        </Ex>
        <P>Antes de responder, eu confiro de quem é a vez. Se o último pulo dado foi “tira 1”, o próximo é “dobra”. Sem esse cuidado, eu poderia escrever 16.</P>
        <h4>Para uma posição distante</h4>
        <P>{`E o 20º termo dessa mesma fila? De pulo em pulo daria muito trabalho. Eu separo as posições ímpares das pares e procuro a regra de cada grupo, como na [[filas]]:`}</P>
        <Fig>
          <RevezamFilas />
        </Fig>
        <P>{`Em cima estão 3, 5, 9 e 17, que são 2, 4, 8 e 16 mais 1: é a PG disfarçada da [[pg-escondida]]. Embaixo, cada número é o dobro do que está em cima dele. O 20º é o 10º de baixo, então eu acho primeiro o 10º de cima:`}</P>
        <Conta solta l={["2^{10} + 1 = 1025 // o 10º de cima, na posição 19", "1025*2 = 2050 // o 10º de baixo, na posição 20"]} />
      </Sec>

      <Sec id="pulos-bloco">
        <P>Quando os pulos não são iguais, porém voltam sempre na mesma ordem, eles formam um **bloco de pulos**. A VUNESP usou esse formato no Escrevente de 2025 e no Oficial de Justiça de 2023. A conta é curta: quanto a fila anda em um bloco inteiro e quantos blocos cabem até a posição pedida.</P>
        <Ex>
          <P>Na sequência 4, 7, 8, 13, 16, 17, 22, …, qual é o 50º termo?</P>
          <P>Eu escrevo os pulos em cima: +3, +1, +5, +3, +1, +5. Eles não são iguais, então não é PA. Porém o trio +3, +1, +5 volta inteiro, e é ele o bloco:</P>
          <Fig>
            <PulosEmBloco />
          </Fig>
          <P>Se você olhar só as caixas amarelas, 4, 13 e 22, a fila sobe 9 a cada três pulos. O 9 é a **soma do bloco**.</P>
          <P>Agora a posição. Do 1º ao 50º são 49 pulos, e eu reparto esses 49 em blocos de 3:</P>
          <Conta solta l={["50 - 1 = 49 pulos", "49 ÷ 3 = 16, resto @r{1} // 16 blocos inteiros e mais um pulo", "16*9 = 144 // o que os blocos inteiros somaram", "4 + 144 + 3 = 151 // o pulo que sobrou é o primeiro do bloco, +3"]} />
          <Fig>
            <VoltasMaisResto />
          </Fig>
          <P>Por que o pulo que sobrou vale 3, e não 9 nem 1? Porque depois de um bloco inteiro a contagem recomeça, e o primeiro pulo do bloco é o +3. Se o resto fosse 2, eu somaria os dois primeiros: #3 + 1 = 4#.</P>
        </Ex>
        <MexaPulos />
        <h4>O mesmo termo, contado em linhas</h4>
        <P>Também dá para escrever a fila em linhas de 3. Cada linha abre com uma caixa amarela da figura anterior, e cada coluna sobe 9:</P>
        <Fig>
          <EmLinhas
            t="A mesma fila em linhas de 3"
              n={["Corto a fila a cada 3 termos. Cada coluna sobe a **soma do bloco**, 9, e as posições correm ao lado.", "50 ÷ 3 = 16, resto 2: passaram 16 linhas, e o 50º é o 2º da 17ª. Aqui eu divido a posição, 50, e não os 49 pulos."]}
              r="A mesma sequência em linhas de 3. Cada coluna soma 9. A 17ª linha é 148, 151, 152, e o 151 está na posição 50"
            cab={["+9", "+9", "+9"]}
            nota="posições"
            l={[{ t: "1ª linha", v: [4, 7, 8], n: "1, 2, 3" }, { t: "2ª linha", v: [13, 16, 17], n: "4, 5, 6" }, { t: "3ª linha", v: [22, 25, 26], n: "7, 8, 9" }, null, { t: "17ª linha", v: [148, 151, 152], n: "49, 50, 51", alvo: [1], e: 2 }]}
          />
        </Fig>
        <P>#50 ÷ 3 = 16#, resto 2: 17ª linha, 2ª coluna. A linha abre em #4 + 16*9 = 148#, e o segundo número é #148 + 3 = 151#. Bateu.</P>
        <P>Repare que os restos foram diferentes, 1 em uma conta e 2 na outra. Não é erro. Na primeira eu dividi **pulos**, 49. Na segunda, dividi **posição**, 50. O que eu não posso é começar com uma e terminar com a outra.</P>
        <h4>Três cuidados</h4>
        <Trechos
          l={[
            ["resto 0", "Só houve blocos inteiros, e eu não somo mais nada. O 49º termo tem 48 pulos, 16 blocos exatos: #4 + 144 = 148#."],
            ["um pulo que desce", "Entra na soma com o sinal dele. Em 200, 207, 209, 198, o bloco é #7 + 2 - 11 = -2#. A fila sobe duas vezes e, no balanço, desce 2."],
            ["onde o bloco acaba", "Em 1, 2, 3, 4, 6, 7, 8, 9, 11, o pulo +1 aparece três vezes seguidas e só depois vem +2. O bloco é +1, +1, +1, +2: são 4 pulos que somam 5. Eu só fecho o bloco quando ele volta **inteiro**."],
          ]}
        />
        <h4>Distância entre dois termos</h4>
        <P>“Quanto o 57º termo é maior que o 50º?” Aqui eu nem preciso dos dois termos. Conto os pulos entre eles e olho quais são. São 7: dois blocos inteiros, que somam 18, e mais um.</P>
        <P>E quanto vale esse um? Depende de onde eu saio. O 50º é o segundo da linha dele, então o próximo pulo é o +1. A diferença é #18 + 1 = 19#. O TJSP pediu isso em 2015, com o 353º e o 343º, na [[q:est15-saltos]].</P>
      </Sec>

      <Sec id="filas">
        <P>Quando os números sobem, descem e voltam a subir, eu separo as posições ímpares das pares. Cada grupo costuma ser uma sequência completa, com regra própria.</P>
        <Ex>
          <P>Na sequência 2, 50, 5, 45, 8, 40, 11, 35, …, quais são o 30º e o 31º termos?</P>
          <Fig>
            <DuasFilas />
          </Fig>
          <P>As caixas brancas formam uma PA de razão 3, e as escuras, uma PA de razão −5. Agora vem a parte que decide a questão: em que lugar **da própria fila** cada um está?</P>
          <P>**30º termo.** O 30 é par, então está na fila escura. Os pares são 2, 4, 6, 8, …; dividindo por 2, viram 1º, 2º, 3º, 4º. O 30 é o 15º da fila escura.</P>
          <Conta l={["30 ÷ 2 = @p{15} // o lugar dele dentro da fila escura", "50 + @p{14}*(@r{-5}) = 50 - 70 // sai do 50 e dá 14 pulos de −5", "50 - 70 = -20"]} />
          <P>**31º termo.** O 31 é ímpar, fila branca. Dividir 31 por 2 não dá inteiro. Eu somo 1 antes: o 1 vira 1º, o 3 vira 2º, o 5 vira 3º.</P>
          <Conta l={["(31 + 1) ÷ 2 = @p{16} // o lugar dele dentro da fila branca", "2 + @p{15}*@r{3} = 47 // sai do 2 e dá 15 pulos de 3"]} />
          <P>Para não decorar qual das duas soma 1, eu testo com o desenho. O 11 está na 7ª posição e é o 4º da fila branca: #(7 + 1) ÷ 2 = 4#. Bateu.</P>
        </Ex>
        <h4>Quando são três filas</h4>
        <P>O TJSP cobrou assim em 2023 e em 2025. Eu escrevo a sequência em linhas de 3, e cada coluna é uma fila. Para achar a linha de uma posição, divido por 3.</P>
        <Fig>
          <Linhas />
        </Fig>
        <P>Para a posição 40: #40 ÷ 3 = 13#, resto 1. Passaram 13 linhas completas, e o resto 1 diz que o 40 é o **primeiro** da linha seguinte, a 14ª. Então é o 14º termo da primeira coluna. Com resto 2, seria a segunda coluna. Com resto 0, a posição fecha a linha: a 39 é a última da 13ª.</P>
        <h4>O quociente vira linha, o resto vira coluna</h4>
        <P>É aqui que a conta certa costuma parar no lugar errado, pois o “mais 1” da linha às vezes entra e às vezes não. Veja três posições vizinhas:</P>
        <Fig>
          <LinhaColuna />
        </Fig>
        <Tab
          cab={["O resto deu", "A linha é", "A coluna é"]}
          lin={[
            ["1", "quociente + 1", "a 1ª"],
            ["2", "quociente + 1", "a 2ª"],
            ["0", "**o próprio quociente**", "a última"],
          ]}
        />
        <P>Por que com resto 0 eu não somo 1? O +1 existe porque sobrou alguém, e quem sobrou começou uma linha nova. Se não sobrou ninguém, a última linha fechou ali mesmo.</P>
        <P>E como eu sei quantas filas são? Olho de quantos em quantos termos o desenho volta. Se é sobe, desce, sobe, desce, são duas. Se o número grande só reaparece depois de três casas, são três. Na dúvida, escrevo em linhas e confiro se **todas** as colunas têm regra.</P>
      </Sec>

      <Sec id="anteriores">
        <P>Na sequência 1, 1, 2, 3, 5, 8, 13, …, cada termo, a partir do terceiro, é a soma dos **dois** que vêm antes. É a sequência de Fibonacci.</P>
        <Fig>
          <Alimentam />
        </Fig>
        <P>A banca troca os dois primeiros números e mantém a regra: 2, 5, 7, 12, 19, 31. A pista é que o terceiro é a soma dos dois primeiros.</P>
        <Ex>
          <P>“Cada termo, a partir do terceiro, é a soma dos dois anteriores. O 5º termo é 19 e o 6º é 31. Qual é o 1º?”</P>
          <P>Aqui a fila precisa andar para trás. Se o 4º mais o 5º dá o 6º, então o 4º é o 6º menos o 5º. Para voltar, eu subtraio:</P>
          <Fig>
            <VoltaSoma />
          </Fig>
          <Conta l={["a_4 = 31 - 19 = 12 // o 6º menos o 5º", "a_3 = 19 - 12 = 7 // o 5º menos o 4º", "a_2 = 12 - 7 = 5 // o 4º menos o 3º", "a_1 = 7 - 5 = 2 // o 3º menos o 2º"]} />
          <P>Depois leio de cima para baixo para conferir: 2, 5, 7, 12, 19, 31. Cada um é a soma dos dois anteriores.</P>
        </Ex>
        <P>E se forem três? Em 1, 1, 2, 4, 7, 13, 24, cada termo, a partir do **quarto**, é a soma dos três anteriores. A pista está no 4: ele não é #1 + 2#, é #1 + 1 + 2#. Quando a soma de dois quase dá certo e falta um pouco, eu testo com três.</P>
      </Sec>

      <Sec id="ida-volta">
        <P>Quando a regra vem em palavras, eu a transformo em uma conta curta antes de usar os números. A ordem das palavras dá a ordem das operações.</P>
        <Trechos
          l={[
            ["o dobro do anterior, menos 3", "Primeiro dobra, depois tira 3. Saindo de 5: #2*5 - 3 = 7#."],
            ["o dobro da diferença entre o anterior e 3", "Primeiro tira 3, depois dobra. Saindo de 5: #2*(5 - 3) = 4#."],
          ]}
        />
        <Fig>
          <DuasOrdens />
        </Fig>
        <P>As palavras são quase as mesmas, e os resultados são 7 e 4. O que muda é quem está dentro do “dobro”.</P>
        <Ex>
          <P>“Cada termo, a partir do segundo, é o dobro do anterior, menos 3. O 4º termo é 19. Qual é o 3º?”</P>
          <P>Vamos lá: na ida, a máquina multiplica por 2 e depois tira 3. Para voltar, eu desfaço a última coisa que ela fez, e só depois a primeira. É como calçar meia e sapato: para tirar, o sapato sai antes.</P>
          <Fig>
            <Maquina />
          </Fig>
          <Conta l={["19 + 3 = 22 // devolvo o 3", "22 ÷ 2 = 11 // desfaço o dobro"]} />
          <P>Conferindo na ida: #2*11 - 3 = 19#. Se eu tivesse dividido antes, daria #19 ÷ 2 = 9,5#, e o 9,5 já avisaria que a ordem estava trocada.</P>
        </Ex>
      </Sec>

      <Sec id="teste">
        <P>Em 2024 a banca avisou que havia uma regra e não disse qual. O enunciado falava em “satisfação ou violação” da regra. Traduzindo: existe um **teste**. O número que passa no teste sofre uma conta. O que não passa sofre outra.</P>
        <Ex>
          <P>“Se o termo é par, o seguinte é a metade dele. Se é ímpar, o seguinte é ele menos 1.” Começando em 22, quais são os próximos?</P>
          <Fig>
            <Desvio />
          </Fig>
          <P>Cada resultado volta para o começo do desenho e responde o teste **de novo**. O 22 é par e vai para 11. O 11 é ímpar e vai para 10. A conta que eu usei no termo anterior não importa mais.</P>
        </Ex>
        <h4>Quando a banca esconde o teste</h4>
        <P>Aí o caminho é o contrário: olho o que aconteceu e descubro a pergunta.</P>
        <Ex>
          <P>Qual é a regra de 56, 55, 54, 18, 6, 2, 1?</P>
          <Passos
            l={[
              "Escrevo o que houve em cada pulo: tirou 1, tirou 1, dividiu por 3, dividiu por 3, dividiu por 3, tirou 1.",
              "Junto os que **dividiram**: 54, 18 e 6. O que eles têm em comum? São múltiplos de 3. Também são pares.",
              "Confiro com os que **não** dividiram: 56, 55 e 2. O 56 é par e não dividiu, então o teste não é “ser par”. Nenhum deles é múltiplo de 3. Sobrou uma regra só.",
            ]}
          />
          <Fig>
            <TesteEscondido />
          </Fig>
          <P>A regra é: se é múltiplo de 3, divide por 3; se não é, tira 1. O terceiro passo é o que decide. Quem para no segundo pode ficar com a pergunta errada.</P>
        </Ex>
        <P>Para não armar divisão a cada termo, eu testo pelo jeito do número:</P>
        <Tab
          cab={["Dá para dividir por", "quando"]}
          lin={[
            ["2", "termina em 0, 2, 4, 6 ou 8"],
            ["3", "a soma dos algarismos é múltipla de 3: 1.848 dá #1 + 8 + 4 + 8 = 21#, então dá"],
            ["4", "os dois últimos algarismos formam um múltiplo de 4: em 1.848, o 48"],
            ["5", "termina em 0 ou 5"],
            ["6", "passa no teste do 2 **e** no do 3"],
            ["9", "a soma dos algarismos é múltipla de 9"],
          ]}
        />
      </Sec>

      <Sec id="quadrados">
        <P>Algumas filas a banca espera que você reconheça de vista. Estas são as que eu deixo escritas na contracapa:</P>
        <Tab
          cls="numeros"
          cab={["Posição n", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]}
          lin={[
            ["Quadrados: #n*n#", "1", "4", "9", "16", "25", "36", "49", "64", "81", "100"],
            ["Cubos: #n*n*n#", "1", "8", "27", "64", "125", "216", "343", "512", "729", "1.000"],
            ["Triangulares", "1", "3", "6", "10", "15", "21", "28", "36", "45", "55"],
            ["#n*(n + 1)#", "2", "6", "12", "20", "30", "42", "56", "72", "90", "110"],
            ["Primos", "2", "3", "5", "7", "11", "13", "17", "19", "23", "29"],
          ]}
        />
        <P>Os quadrados e os triangulares recebem esse nome porque dá para montar a figura com pontos. Os pontos escuros são os que entraram na última etapa:</P>
        <Fig>
          <Pontinhos />
        </Fig>
        <P>Nos quadrados, as diferenças são 3, 5, 7, …, os ímpares. Por isso a soma dos primeiros ímpares dá sempre um quadrado: #1 + 3 + 5 + 7 = 16 = 4*4#. Nos triangulares, as diferenças são 2, 3, 4, …, e cada número é a soma 1 + 2 + 3 + … até a posição dele.</P>
        <h4>Quase quadrados</h4>
        <P>A banca desloca a fila para ela não ficar na cara. Eu comparo cada termo com o quadrado mais próximo:</P>
        <Trechos
          l={[
            ["2, 5, 10, 17, 26", "Cada um é um quadrado mais 1: #n*n + 1#."],
            ["0, 3, 8, 15, 24", "Cada um é um quadrado menos 1: #n*n - 1#."],
            ["2, 6, 12, 20, 30", "Quadrado mais o próprio número: #1 + 1#, #4 + 2#, #9 + 3#, #16 + 4#. É o mesmo que #n*(n + 1)#."],
          ]}
        />
        <P>Também dá para ver com pontos. Estes são os três casos na posição 4:</P>
        <Fig>
          <QuaseQuadrados />
        </Fig>
        <h4>Primos</h4>
        <P>Número primo tem **exatamente dois** divisores: o 1 e ele mesmo. Testando os limites: o 1 fica de fora, pois só tem um divisor. O 2 entra, e é o único par, pois todo par maior que ele também se divide por 2. O 9 quase serve por ser ímpar, porém 3 divide 9.</P>
        <Fig>
          <Crivo />
        </Fig>
        <P>Repare que os vãos entre os primos não seguem regra: 1, 2, 2, 4, 2, 4, 2, 4, 6. Então não adianta procurar PA. Se as diferenças parecem quase regulares e falham, eu testo os primos.</P>
      </Sec>

      <Sec id="fracoes">
        <P>Fração simplificada esconde a regra. O primeiro teste é escrever todas com o mesmo denominador.</P>
        <Ex>
          <P>Qual é a regra de 1/4, 1/2, 3/4, 1, …?</P>
          <Fig>
            <Quartos />
          </Fig>
          <P>Em quartos, a fila é 1/4, 2/4, 3/4, 4/4. Agora se vê uma PA de razão 1/4, e o próximo termo é 5/4. A banca tinha simplificado 2/4 para 1/2 e 4/4 para 1.</P>
        </Ex>
        <P>Com o mesmo denominador, eu trabalho só com os números de cima. O décimo termo tem numerador #1 + 9*1 = 10#: é 10/4, que simplifica para 5/2.</P>
        <h4>Como achar o denominador comum</h4>
        <P>{`Em 2024 os denominadores eram 7, 28, 14, 28 e 7. Eu começo pelo maior e pergunto se os outros cabem nele: #28 ÷ 7 = 4# e #28 ÷ 14 = 2#. Cabem, então é o 28. Se não coubessem, eu testaria o dobro, 56, depois o triplo.`}</P>
        <P>Agora multiplico em cima e embaixo pelo mesmo número, para a fração não mudar de valor:</P>
        <Conta solta l={["@f{4}{7} = @f{4*4}{7*4} = @f{16}{28} // o 7 cabe 4 vezes no 28", "@f{15}{14} = @f{15*2}{14*2} = @f{30}{28} // o 14 cabe 2 vezes no 28", "4 = @f{4*28}{28} = @f{112}{28} // número inteiro também entra na conta"]} />
        <P>Essa última linha resolve o “maior que 4”. Com tudo em 28 avos, comparar com 4 virou comparar o número de cima com 112.</P>
        <P>Se igualar os denominadores não mostrar nada, o segundo teste é ler as duas linhas em separado:</P>
        <Ex r="EX.">
          <P>1/3, 2/5, 3/7, 4/9, …</P>
          <Trechos
            l={[
              ["1, 2, 3, 4", "Em cima: PA de razão 1. O 10º é 10."],
              ["3, 5, 7, 9", "Embaixo: PA de razão 2. O 10º é #3 + 9*2 = 21#."],
            ]}
          />
          <Fig>
            <NumeradorDenominador />
          </Fig>
          <P>O 10º termo é 10/21.</P>
        </Ex>
      </Sec>

      <Sec id="algarismos">
        <P>Quando nenhuma conta entre vizinhos funciona, a regra pode estar dentro do próprio número.</P>
        <Ex>
          <P>Qual é o próximo termo de 13, 17, 25, 32, 37, 47, …?</P>
          <P>As diferenças são 4, 8, 7, 5, 10. Parecem soltas. Eu olho para os algarismos de cada termo: no 13, #1 + 3 = 4#. No 17, #1 + 7 = 8#. No 25, #2 + 5 = 7#. São exatamente as diferenças.</P>
          <Fig>
            <SomaAlgarismos />
          </Fig>
          <P>Cada termo é o anterior mais a soma dos algarismos dele. No 47, #4 + 7 = 11#, e o próximo é #47 + 11 = 58#.</P>
        </Ex>
        <Ex r="EX.">
          <P>2, 10, 12, 16, 17, 18, 19, …</P>
          <P>Nenhuma conta explica o salto do 2 para o 10. Lendo em voz alta: dois, dez, doze, dezesseis, dezessete, dezoito, dezenove. Todos começam com a letra D. O próximo número que começa com D é duzentos: 200.</P>
        </Ex>
        <h4>Contar algarismos</h4>
        <P>{`Em 2025 os números foram escritos um algarismo por posição. A posição distante não cai mais no número de mesmo lugar, pois um número de 2 algarismos gasta **duas** posições. Eu conto por tamanho:`}</P>
        <Ex>
          <P>Os números 1, 2, 3, 4, … são escritos sem espaço: 123456789101112… Qual é o 100º algarismo?</P>
          <Fig>
            <FaixasAlgarismos />
          </Fig>
          <P>Os 9 primeiros números gastam 9 posições. A 100ª está depois da 9ª e antes da 189ª, então ela cai em um número de 2 algarismos:</P>
          <Conta solta l={["100 - 9 = 91 // posições que faltam, agora de 2 em 2", "91 ÷ 2 = 45, resto @r{1} // passaram 45 números inteiros", "10 + 45 = 55 // o 46º número de 2 algarismos: saio do 10 e dou 45 pulos"]} />
          <P>O resto 1 pede o 1º algarismo do 55: é 5. E se o resto fosse 0? Nenhum número novo teria começado, e a resposta seria o **último** algarismo do 45º, que é o 54.</P>
          <P>De onde vieram os 90 números de 10 a 99? #99 - 10 + 1 = 90#. As duas pontas contam. Quem faz só #99 - 10# perde um número, e a contagem inteira escorrega duas posições.</P>
        </Ex>
        <h4>Ler o termo de antes</h4>
        <Ex r="EX.">
          <P>Qual é o próximo termo de 1, 11, 21, 1211, 111221, …?</P>
          <P>Os números disparam, e nenhuma conta explica. Eu leio cada um em voz alta, juntando os algarismos iguais que estão lado a lado. O 1211 é “um 1, um 2, dois 1”. Escrevendo só os números dessa frase, sai o termo seguinte:</P>
          <Fig>
            <LeOAnterior />
          </Fig>
          <P>Agora leio o 111221: “três 1, dois 2, um 1”. O próximo é 312211.</P>
        </Ex>
        <P>{`Eu deixo essas ideias para o fim da lista de testes. Na dúvida, volto ao mapa da [[procurar]] e recomeço pela diferença.`}</P>
      </Sec>

      <Sec id="tabela">
        <P>Às vezes a sequência não vem em uma fila só. Os números são distribuídos em linhas, e a banca pergunta quem está em certa linha, em certo lugar dela. Eu procuro duas coisas: quantos números cabem em cada linha e qual é o **último** de cada uma.</P>
        <h4>Linhas que crescem</h4>
        <Ex>
          <P>Os números naturais foram escritos assim: 1 na primeira linha, 2 e 3 na segunda, 4, 5 e 6 na terceira, e assim por diante. Qual é o 4º número da 12ª linha?</P>
          <P>A linha 1 tem um número, a 2 tem dois, a 3 tem três. Então o último de cada linha é a soma 1 + 2 + 3 + … até ela:</P>
          <Fig>
            <TrianguloNumeros />
          </Fig>
          <P>Para entrar na 12ª linha eu preciso saber onde a 11ª parou. É a soma de uma PA:</P>
          <Conta l={["(1 + 11)*11 ÷ 2 = 66 // último da 11ª linha", "66 + 4 = 70 // ando 4 na linha seguinte"]} />
        </Ex>
        <P>{`E ao contrário, em que linha está o 100? Eu procuro o último total que não passa de 100. Até a 13ª linha são #(1 + 13)*13 ÷ 2 = 91# números, e até a 14ª são 105. O 100 está na 14ª, e #100 - 91 = 9#: é o 9º número dela.`}</P>
        <P>No limite: o 91 ainda é da 13ª linha, pois é ele que fecha. O 92 abre a 14ª.</P>
        <h4>Linhas do mesmo tamanho</h4>
        <Ex r="EX.">
          <P>“A 1ª linha é 3, 4, 5. A 2ª é 6, 8, 10. A 3ª é 9, 12, 15. Mantido o padrão, quanto somam os números da 45ª linha?”</P>
          <Fig>
            <EmLinhas
              t="A pergunta é sobre a soma, então eu olho a soma"
              n={["Cada coluna tem o próprio pulo: 3, 4 e 5. Somando a linha: 12, 24, 36.", "A soma também é uma fila, os múltiplos de 12. Na 45ª linha ela vale 45 * 12 = 540, sem achar os três números.", "Conferindo pelo caminho comprido: 135 + 180 + 225 = 540."]}
              r="A primeira linha é 3, 4, 5 e soma 12; a segunda soma 24; a terceira soma 36. A 45ª linha é 135, 180, 225 e soma 540"
              cab={["+3", "+4", "+5"]}
              nota="soma da linha"
              l={[{ t: "1ª linha", v: [3, 4, 5], n: "12" }, { t: "2ª linha", v: [6, 8, 10], n: "24" }, { t: "3ª linha", v: [9, 12, 15], n: "36" }, null, { t: "45ª linha", v: [135, 180, 225], n: "45 * 12 = 540", alvo: [0, 1, 2], e: 2 }]}
            />
          </Fig>
          <P>Lendo cada coluna de cima para baixo, aparecem os múltiplos de 3, de 4 e de 5. Dava para achar os três números da 45ª linha e somar. Porém a pergunta é só sobre a soma, e as somas também têm regra: 12, 24, 36. São os múltiplos de 12, e #45*12 = 540#.</P>
          <P>Por que aqui eu não tirei 1 da posição? Porque a coluna começa no próprio 12. A 1ª linha é #1*12#, a 2ª é #2*12#, e a 45ª é #45*12#.</P>
        </Ex>
        <h4>Linhas em que o pulo também muda</h4>
        <Ex r="EX.">
          <P>“A 1ª linha é 2, 3, 4. A 2ª é 5, 7, 9. A 3ª é 8, 11, 14. A 4ª é 11, 15, 19. Mantido o padrão, qual é o 3º número da 10ª linha?”</P>
          <Fig>
            <EmLinhas
              t="O número da linha é o pulo dentro dela"
              n={["Leio na horizontal: a 1ª linha sobe 1, a 2ª sobe 2, a 3ª sobe 3. O pulo tem o mesmo número da linha.", "Leio a 1ª coluna na vertical: 2, 5, 8, 11, de 3 em 3. A 10ª linha abre em 2 + 9 * 3 = 29.", "Na 10ª linha o pulo é 10: 29, 39, **49**."]}
              r="Quatro linhas de três números. O pulo dentro da linha é 1 na primeira, 2 na segunda, 3 na terceira e 4 na quarta. A 10ª linha é 29, 39, 49"
              cab={["+3", "+4", "+5"]}
              nota="pulo da linha"
              l={[{ t: "1ª linha", v: [2, 3, 4], n: "+1" }, { t: "2ª linha", v: [5, 7, 9], n: "+2" }, { t: "3ª linha", v: [8, 11, 14], n: "+3" }, { t: "4ª linha", v: [11, 15, 19], n: "+4" }, null, { t: "10ª linha", v: [29, 39, 49], n: "+10", alvo: [2], e: 3 }]}
            />
          </Fig>
          <P>Dentro de cada linha há uma PA curta, e o pulo dela é o número da linha. Então eu preciso de duas informações: quem abre a 10ª linha e de quanto é o pulo nela.</P>
          <Conta solta l={["2 + 9*3 = 29 // quem abre a 10ª linha: a 1ª coluna soma 3", "29 + 2*10 = 49 // dois pulos de 10 até o 3º número"]} />
          <P>{`Dá para conferir pela coluna: 4, 9, 14, 19 é uma PA de razão 5, e #4 + 9*5 = 49#. A VUNESP usou linhas assim em 2025, sem avisar que eram linhas, na [[q:unesp25-linhas]].`}</P>
        </Ex>
      </Sec>
    </Parte>
  );
}
