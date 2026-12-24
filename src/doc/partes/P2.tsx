import { emblemas } from "../emblemas";
import { Acumula, Esteira, NivelaImpar, TermoZero, TermosComuns, XisTermos } from "../figuras";
import { AntesDoComeco, Encontro, MesesVirada, PassaDecide, SemMeio } from "../figurasNovas";
import { Total500 } from "../figurasPadroes";
import { AntesEDepois } from "../figurasRevisao";
import { MexaProgressao, MexaSoma } from "../mexer";
import { Arco, Caixa, Chave, Colunas, Et, Fila, Folha, Pos, Rico, Seta, Traco, Tx, cor } from "../svg";
import { Conta, Dupla, Ex, Fig, Marcado, P, Parte, Passos, Regra, Sec, Tab, Trechos } from "../texto";

/* ---------------------------- figuras ---------------------------- */

/** As senhas do painel, com a subtração que mostra a razão em cada vão. */
function Senhas() {
  const t = [3, 7, 11, 15, 19];
  return (
    <Folha h={156} t="A mesma diferença em todos os vãos" n={["Subtraio sempre na mesma ordem: o da **direita** menos o da esquerda. 7 − 3 = 4.", "Repito nos outros vãos: 4, 4, 4. Se um só desse 5, a fila não seria PA.", "O número que se repetiu é a razão: @r{r = 4}."]} r="PA 3, 7, 11, 15, 19 com pulos de mais 4. Embaixo, as subtrações 7 menos 3, 11 menos 7, 15 menos 11 e 19 menos 15, todas iguais a 4">
      <Fila t={t} s={["+4", "+4", "+4", "+4"]} es={[1, 2, 2, 2]} x={72} y={44} w={44} g={49} />
      {t.slice(1).map((v, i) => (
        <Et key={v} n={i ? 2 : 1}>
          <Traco d={`M${99 + i * 93} 114v8h83v-8`} c={cor.verm} e={1.4} />
          <Rico x={140.5 + i * 93} y={141} s={13} a="middle" f>
            {`@r{${v} - ${t[i]} = 4}`}
          </Rico>
        </Et>
      ))}
    </Folha>
  );
}

function RetaNegativos() {
  const v = [-9, -6, -3, 0, 3];
  const x = (n: number) => 280 + (n + 3) * 36;
  return (
    <Folha h={146} t="Andar para a direita é somar" n={["Ponho o dedo no −9 e conto as casas até o −6: −8, −7, −6. São @r{3 casas para a direita}, então somei 3.", "−6 parece “maior” que −3 por causa do 6, porém está mais à esquerda, e por isso é menor. A fila sobe de −9 até 3."]} r="Reta numérica com menos 9, menos 6, menos 3, zero e 3, com pulos de 3 para a direita. Do menos 9 ao menos 6 são três casas">
      <Seta x1={16} y1={74} x2={552} y2={74} />
      {Array.from({ length: 14 }, (_, i) => i - 10).map((n) => (
        <g key={n}>
          <Traco d={`M${x(n)} 68v12`} e={1.3} />
          {!v.includes(n) && (
            <Tx x={x(n)} y={97} s={12} b={400} c={cor.cinza} f>
              {n}
            </Tx>
          )}
        </g>
      ))}
      <Et n={1}>
        {[0, 1, 2].map((k) => (
          <Arco key={k} x1={x(-9 + k) + 3} x2={x(-8 + k) - 3} y={104} h={9} baixo />
        ))}
        <Tx x={x(-7.5)} y={134} s={13} c={cor.verm} f>
          3 casas
        </Tx>
      </Et>
      {v.map((n, i) => (
        <g key={n}>
          <circle cx={x(n)} cy={74} r={6.5} fill={n === 0 ? cor.azul : cor.tinta} />
          <Tx x={x(n)} y={98} s={16} f>
            {n}
          </Tx>
          {i < 4 && (
            <Et n={i ? 2 : 1}>
              <Arco x1={x(n) + 5} x2={x(n) + 103} y={65} h={20} t="+3" />
            </Et>
          )}
        </g>
      ))}
      <Et n={2}>
        <Tx x={x(0) + 60} y={130} s={12.5} b={400} c={cor.azul} f>
          o zero separa os negativos
        </Tx>
      </Et>
    </Folha>
  );
}

function TresEscadas() {
  const p: [string, string, string, number[], string | null][] = [
    ["crescente", "r = 3, maior que 0", "5 - 2 = 3", [2, 5, 8, 11], "+3"],
    ["decrescente", "r = −3, menor que 0", "8 - 11 = −3", [11, 8, 5, 2], "-3"],
    ["constante", "r = 0", "6 - 6 = 0", [6, 6, 6, 6], "+0"],
  ];
  const u = 9.5;
  const base = 146;
  return (
    <Folha h={216} t="O sinal da razão é o sentido da escada" n={["Faço a conta sempre igual, o segundo menos o primeiro. Se der positivo, sobe; se der negativo, desce; se der zero, fica parada.", "Na decrescente, eu não inverto para “ficar positivo”: 8 − 11 = −3, e o −3 é a razão."]} r="Três PAs: 2, 5, 8, 11 crescente; 11, 8, 5, 2 decrescente; 6, 6, 6, 6 constante">
      {p.map(([a, b, c, v, pulo], i) => {
        const x0 = 12 + i * 188;
        return (
          <Et key={a} n={i ? 2 : 1}>
            <Colunas v={v} x={x0} base={base} w={32} g={9} u={u} cores={() => cor.papel} fs={14} />
            <Traco d={`M${x0 - 8} ${base}h171`} e={2.2} />
            {pulo && v.slice(1).map((n, k) => (
              <Tx key={k} x={x0 + 36.5 + k * 41} y={base - Math.max(n, v[k]) * u - 26} s={12} c={cor.verm} f>
                {pulo}
              </Tx>
            ))}
            <Tx x={x0 + 77} y={base + 21} s={15} f>
              {a}
            </Tx>
            <Tx x={x0 + 77} y={base + 41} s={13} c={cor.verm} f>
              {b}
            </Tx>
            <Tx x={x0 + 77} y={base + 60} s={12.5} b={400} c={cor.cinza} f>
              {c}
            </Tx>
          </Et>
        );
      })}
    </Folha>
  );
}

function Pilhas() {
  const u = 6.2;
  const base = 172;
  return (
    <Folha h={254} t="O 3 já estava lá, e cada pulo empilha um 4" n={["O bloco branco de baixo, o 3, está em **todas** as pilhas. Ele não é pulo.", "Conto só os blocos vermelhos: 0, 1, 2, 3, 4. Comparo com a @p{posição}: 1, 2, 3, 4, 5. Sempre um a menos.", "Então a pilha da posição n tem o 3 e mais (n − 1) blocos de 4. É a fórmula inteira, só que desenhada."]} r="Cinco pilhas: o primeiro termo tem só o 3; o segundo tem 3 e um 4; o terceiro, 3 e dois 4; o quarto, 3 e três 4; o quinto, 3 e quatro 4. Os pulos são sempre a posição menos 1">
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 62 + i * 102;
        return (
          <g key={i}>
            <rect x={x + 2.6} y={base - 3 * u} width={62} height={3 * u} fill={cor.sombra} />
            <Et n={2}>
              <rect x={x + 2.6} y={base - (3 + 4 * i) * u} width={62} height={4 * i * u} fill={cor.sombra} />
            </Et>
            <rect x={x} y={base - 3 * u} width={62} height={3 * u} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.8} />
            <Tx x={x + 31} y={base - 4.5} s={14}>
              3
            </Tx>
            <Et n={2}>
              {Array.from({ length: i }, (_, k) => (
                <g key={k}>
                  <rect x={x} y={base - 3 * u - (k + 1) * 4 * u} width={62} height={4 * u} fill={cor.vermF} stroke={cor.verm} strokeWidth={1.7} />
                  <Tx x={x + 31} y={base - 3 * u - k * 4 * u - 7.5} s={14} c={cor.verm}>
                    +4
                  </Tx>
                </g>
              ))}
              <Tx x={x + 31} y={base - 3 * u - i * 4 * u - 8} s={17} f>
                {3 + 4 * i}
              </Tx>
              <Tx x={x + 31} y={226} s={13} c={cor.verm} f>
                {i === 0 ? "0 pulo" : i === 1 ? "1 pulo" : `${i} pulos`}
              </Tx>
            </Et>
            <Pos x={x + 31} y={192} n={i + 1} />
            <Et n={3}>
              <Tx x={x + 31} y={246} s={12.5} b={400} c={cor.azul} f>
                {`${i + 1} - 1 = ${i}`}
              </Tx>
            </Et>
          </g>
        );
      })}
      <Traco d={`M48 ${base}H552`} e={2.2} />
      <Tx x={44} y={197} a="end" s={12} c={cor.azul} f>
        posição
      </Tx>
      <Et n={2}>
        <Tx x={44} y={226} a="end" s={12} c={cor.verm} f>
          pulos
        </Tx>
      </Et>
    </Folha>
  );
}

/** 20 caixas, 19 vãos. */
function Vinte() {
  return (
    <Folha h={164} t="Vinte caixas, dezenove vãos" n={["Entre a 1ª e a 20ª caixa eu conto os **vãos**, e não as caixas: 20 − 1 = 19 pulos.", "Os 19 pulos andam 19 * 4 = 76. O 3 já estava na primeira caixa: 3 + 76 = **79**.", "Quem usa 20 pulos chega a 83, que é o 21º termo. Contou caixas no lugar de vãos."]} r="Do 1º ao 20º termo há 19 pulos de 4. O 20º termo é 79">
      <Fila t={[3, 7, 11, "…", 75, 79]} s={["+4", "+4", "+4", "+4", "+4"]} pos={[1, 2, 3, null, 19, 20]} alvo={[5]} x={62} y={44} w={46} g={32} rev={{ 5: 2, 4: 2 }} />
      <Chave x1={85} x2={475} y={128} c={cor.verm} t="do 1º ao 20º: 19 pulos, 19 * 4 = 76" />
    </Folha>
  );
}

function Meses() {
  const m = ["jan", "fev", "mar", "abr", "mai", "jun", "jul"];
  const cx = (i: number) => 40 + i * 80;
  return (
    <Folha h={236} t="“No 6º mês” e “6 meses depois” param em caixas diferentes" n={["“**No** 6º mês” dá a @p{posição}. Junho é a 6ª caixa, e até ela são 6 − 1 = 5 pulos: R$ 100.", "“6 meses **depois**” já dá os @r{pulos}. Saio de janeiro e ando 6 vãos: caio em julho, R$ 110.", "O teste é apontar com o dedo: o número do enunciado conta caixas ou conta vãos?"]} r="De janeiro a julho: o 6º mês é junho, a 5 pulos, com 100 reais; 6 meses depois é julho, a 6 pulos, com 110 reais">
      <Fila t={[50, 60, 70, 80, 90, 100, 110]} s={Array(6).fill("+10")} w={46} g={34} x={17} y={42} fs={15.5} alvo={[5, 6]} />
      {m.map((t, i) => (
        <Tx key={t} x={cx(i)} y={130} s={13.5} b={400} f>
          {t}
        </Tx>
      ))}
      <Et n={1}>
        <Chave x1={cx(0)} x2={cx(5)} y={146} c={cor.verm} t="no 6º mês: 5 pulos, 50 + 5 * 10 = 100" />
      </Et>
      <Et n={2}>
        <Chave x1={cx(0)} x2={cx(6)} y={194} c={cor.verm} t="6 meses depois: 6 pulos, 50 + 6 * 10 = 110" />
      </Et>
    </Folha>
  );
}

function OutroTermo() {
  const x = (p: number) => 36 + (p - 1) * 35;
  return (
    <Folha h={184} t="Saio de onde eu tenho valor" n={["O único valor dado é o da 7ª caixa, então é dela que eu parto. Não preciso voltar ao 1º termo.", "Para a **frente**, de 7 até 15: 15 − 7 = 8 pulos, somando. 30 + 8 * 4 = 62.", "Para **trás**, de 7 até 2: 7 − 2 = 5 pulos, tirando. 30 − 5 * 4 = 10. O “menos 1” não entra: já comparei duas posições."]} r="Saindo da 7ª posição, que vale 30, 8 pulos para a frente chegam à 15ª, que vale 62, e 5 pulos para trás chegam à 2ª, que vale 10">
      <Traco d={`M${x(1)} 122H${x(15)}`} c={cor.azul} e={1.4} />
      <Caixa x={x(7) - 21} y={58} w={42} t={30} />
      <Et n={2}>
        <Arco x1={x(7) + 10} x2={x(15) - 2} y={54} h={32} t="+8 * 4" s={14} />
        <Caixa x={x(15) - 21} y={58} w={42} t={62} e="alvo" />
        <Chave x1={x(7) + 5} x2={x(15)} y={144} c={cor.verm} t="8 pulos para a frente" />
      </Et>
      <Et n={3}>
        <Arco x1={x(7) - 10} x2={x(2) + 2} y={54} h={32} t="-5 * 4" s={14} />
        <Caixa x={x(2) - 21} y={58} w={42} t={10} e="alvo" />
        <Chave x1={x(2)} x2={x(7) - 5} y={144} c={cor.verm} t="5 pulos para trás" />
      </Et>
      {Array.from({ length: 15 }, (_, i) => i + 1).map((p) => (
        <Pos key={p} x={x(p)} y={122} n={p} cheio={[2, 7, 15].includes(p)} />
      ))}
    </Folha>
  );
}

function Distantes() {
  return (
    <Folha h={164} t="Distância andada, repartida pelos pulos" n={["Desenho as caixas vazias entre o 3º e o 8º. São 4 caixas vazias, porém **5 vãos**: 8 − 3 = 5.", "A fila andou 36 − 11 = 25 nesses 5 vãos iguais. Cada um vale 25 ÷ 5 = @r{5}.", "Preencho para conferir: 16, 21, 26, 31, e o próximo pulo cai no 36. Voltando 2 pulos do 11, o 1º termo é 1."]} r="Do 3º termo, 11, ao 8º termo, 36, são 5 pulos que somam 25, então a razão é 5. As caixas do meio são 16, 21, 26 e 31">
      <Fila t={[11, "", "", "", "", 36]} s={Array(5).fill("+r")} pos={[3, 4, 5, 6, 7, 8]} vazias={[1, 2, 3, 4]} w={44} g={38} x={53} y={44} />
      <Et n={3}>
        <Fila t={["", 16, 21, 26, 31, ""]} pos={false} vazias={[1, 2, 3, 4]} w={44} g={38} x={53} y={44} fs={16} />
        <Caixa x={53} y={44} w={44} t={11} />
        <Caixa x={463} y={44} w={44} t={36} />
      </Et>
      <Et n={2}>
        <Chave x1={75} x2={485} y={128} c={cor.verm} t="5 pulos somaram 36 − 11 = 25, 5 em cada" />
      </Et>
    </Folha>
  );
}

function CemNaoPertence() {
  const x = (v: number) => 64 + (v - 94) * 43;
  return (
    <Folha h={166} t="O 100 caiu no meio de um pulo" n={["Com @p{31} pulos eu paro no 98. Faltam 2 para o 100, e um pulo vale 3.", "Com @p{32} pulos eu já estou no 101. A fila passou por cima do 100 sem pisar nele.", "O resto da divisão avisa antes do desenho: 95 ÷ 3 deixa resto @r{2}. Só pertence quem deixa resto zero."]} r="A PA passa em 95, 98, 101 e 104. O número 100 cai entre 98 e 101, com resto 2">
      <Seta x1={36} y1={68} x2={548} y2={68} />
      {Array.from({ length: 12 }, (_, i) => 94 + i).map((v) => (
        <Traco key={v} d={`M${x(v)} 62v12`} e={1.2} />
      ))}
      {[95, 98, 101, 104].map((v, i) => (
        <Et key={v} n={i > 1 ? 2 : 1}>
          <Caixa x={x(v) - 21} y={48} w={42} t={v} s={15.5} />
          <Tx x={x(v)} y={108} s={12.5} b={400} c={cor.azul} f>
            {`${30 + i} pulos`}
          </Tx>
          {i > 0 && <Arco x1={x(v - 3) + 5} x2={x(v) - 5} y={44} h={15} t="+3" />}
        </Et>
      ))}
      <Seta x1={x(100)} y1={126} x2={x(100)} y2={80} c={cor.verm} />
      <circle cx={x(100)} cy={68} r={5} fill={cor.verm} />
      <Tx x={x(100)} y={142} c={cor.verm} s={13.5} f>
        100: nenhum pulo para aqui
      </Tx>
      <Et n={3}>
        <Tx x={x(100)} y={160} s={12.5} b={400} f>
          fica 2 depois do 98 e 1 antes do 101
        </Tx>
      </Et>
    </Folha>
  );
}

function Multiplos() {
  return (
    <Folha h={192} t="Acho quem abre, quem fecha e conto a fila" n={["Quem **abre**: 100 ÷ 7 = 14, resto 2. O 7 * 14 = 98 ficou antes do 100, então abre o 7 * 15 = 105.", "Quem **fecha**: 300 ÷ 7 = 42, resto 6. O 7 * 42 = 294 ainda cabe, e o 301 já passou.", "Do 105 ao 294: (294 − 105) ÷ 7 = 27 pulos, e mais o 105, que não pulou: @p{28} múltiplos. Pelos números de fora dá o mesmo: 42 − 14."]} r="98 fica antes de 100 e 301 fica depois de 300; de 105 a 294 são 27 pulos e 28 termos">
      <rect x={100} y={0} width={360} height={138} fill={cor.verdeF} />
      <Tx x={290} y={22} s={12.5} b={400}>
        entre 100 e 300
      </Tx>
      <Fila t={[98, 105, 112, "…", 294, 301]} s={[null, "+7", null, null, null]} pos={[null, 1, 2, null, 28, null]} vazias={[0, 5]} w={46} g={44} x={32} y={46} fs={15.5} fundo={cor.verdeF} />
      {[
        [55, "7 * 14"],
        [145, "7 * 15"],
        [235, "7 * 16"],
        [415, "7 * 42"],
        [505, "7 * 43"],
      ].map(([x, t], i) => (
        <Tx key={t} x={+x} y={i === 0 || i === 4 ? 106 : 131} s={12.5} b={400} c={i === 0 || i === 4 ? cor.verm : cor.tinta}>
          {t}
        </Tx>
      ))}
      <Traco d="M100 21V138" c={cor.azul} e={2.4} />
      <Tx x={100} y={16} s={14.5} c={cor.azul} f>
        100
      </Tx>
      <Traco d="M460 21V138" c={cor.azul} e={2.4} />
      <Tx x={460} y={16} s={14.5} c={cor.azul} f>
        300
      </Tx>
      <Et n={3}>
        <Chave x1={145} x2={415} y={150} c={cor.verm} t="27 pulos de 7 e o 105, que já estava lá" />
      </Et>
    </Folha>
  );
}

function PassaZero() {
  const v = [8, 5, 2, -1, -4];
  const base = 128;
  return (
    <Folha h={238} t="O pulo que atravessa o zero" n={["50 ÷ 3 = 16, resto 2. Os 16 pulos inteiros param no 2, na 17ª. Esse 2 é o próprio resto.", "Mais um pulo tira 3 de um número que só tem 2: fica −1. Foram @p{17} pulos, então é a **18ª** posição.", "Aqui o resto não arredonda para baixo. Parar em 16 pulos daria o último **positivo**, que é outra pergunta."]} r="Termos 15 a 19 da PA: 8, 5, 2, menos 1 e menos 4. O primeiro abaixo de zero é o 18º">
      <rect x={60} y={base} width={472} height={66} fill={cor.azulF} opacity={0.7} />
      <Colunas v={v} x={96} base={base} w={44} g={46} u={12} fs={16} cores={(i) => (i === 3 ? cor.marca : cor.papel)} />
      <Traco d={`M60 ${base}H532`} e={2.6} />
      <Tx x={54} y={base + 5} a="end" s={14} f>
        zero
      </Tx>
      <Tx x={524} y={base - 10} a="end" s={12.5} b={400} f>
        ainda positivos
      </Tx>
      <Tx x={72} y={base + 56} a="start" s={12.5} b={400}>
        abaixo de zero
      </Tx>
      {v.map((_, i) => (
        <g key={i}>
          <Pos x={118 + i * 90} y={212} n={15 + i} cheio={i === 3} />
          <Tx x={118 + i * 90} y={235} s={11.5} b={400} c={cor.verm} f>
            {`${14 + i} pulos`}
          </Tx>
        </g>
      ))}
      <Et n={2}>
        <Arco x1={316} x2={386} y={104} h={17} t="-3" />
      </Et>
    </Folha>
  );
}

function Nivela() {
  const u = 8.4;
  const base = 172;
  const X = [84, 244, 404];
  const v = [7, 12, 17];
  return (
    <Folha h={218} t="O que sobra de um lado completa o outro" n={["Traço a altura do 12, que é o do meio. O 17 passa @r{5} dela, e o 7 fica @r{5} abaixo.", "Recorto os 5 que sobram e encaixo em cima do 7. As três colunas ficam com 12.", "Então 7 + 17 = 12 + 12. O do meio é a metade da soma dos vizinhos: 24 ÷ 2 = **12**."]} r="Colunas 7, 12 e 17: os 5 que sobram no 17 completam o 7, e as três ficam com 12">
      {v.map((n, i) => (
        <g key={n}>
          <rect x={X[i] + 2.6} y={base - Math.min(n, 12) * u} width={52} height={Math.min(n, 12) * u} fill={cor.sombra} />
          <rect x={X[i]} y={base - Math.min(n, 12) * u} width={52} height={Math.min(n, 12) * u} fill={i === 1 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.8} />
          {Array.from({ length: Math.min(n, 12) - 1 }, (_, k) => (
            <Traco key={k} d={`M${X[i]} ${base - (k + 1) * u}h52`} e={0.5} />
          ))}
          <Tx x={X[i] + 26} y={193} s={18} f>
            {n}
          </Tx>
        </g>
      ))}
      <rect x={X[2]} y={base - 17 * u} width={52} height={5 * u} fill={cor.vermF} stroke={cor.verm} strokeWidth={2.2} />
      <Tx x={X[2] + 26} y={base - 14.5 * u + 5} s={15} c={cor.verm}>
        +5
      </Tx>
      <rect x={X[0]} y={base - 12 * u} width={52} height={5 * u} fill={cor.papel} stroke={cor.verm} strokeWidth={2.2} strokeDasharray="5 4" />
      <Tx x={X[0] + 26} y={base - 9.5 * u + 5} s={15} c={cor.verm}>
        -5
      </Tx>
      <Traco d={`M70 ${base - 12 * u}H478`} tr="5 4" e={1.5} />
      <Tx x={486} y={base - 12 * u + 5} a="start" s={14} f>
        12
      </Tx>
      <Et n={2}>
        <Traco d={`M${X[2] - 5} ${base - 15 * u}Q250 -6 ${X[0] + 58} ${base - 11.6 * u}`} c={cor.verm} e={2} />
        <path d={`M${X[0] + 55} ${base - 11.3 * u}l5.5 -8.4l4.6 6.6z`} fill={cor.verm} />
      </Et>
      <Traco d={`M70 ${base}H478`} e={2.4} />
      <Tx x={X[0] + 26} y={211} s={13} c={cor.verm} f>
        faltam 5
      </Tx>
      <Tx x={X[2] + 26} y={211} s={13} c={cor.verm} f>
        sobram 5
      </Tx>
      <Tx x={X[1] + 26} y={211} s={13} f>
        a média
      </Tx>
    </Folha>
  );
}

/** Pares das pontas. Na PA eles se somam; na PG, `op` troca para o produto. */
export function Pontas({ t, soma, w = 42, g = 38, passo = 26, op = "+", tit, n: notas }: { t: number[]; soma: string; w?: number; g?: number; passo?: number; op?: "+" | "*"; tit: string; n: string[] }) {
  const n = t.length;
  const m = Math.floor(n / 2);
  const x0 = Math.round((560 - n * w - (n - 1) * g) / 2);
  const y = 16 + m * passo;
  const cx = (i: number) => x0 + i * (w + g) + w / 2;
  return (
    <Folha h={y + 76} t={tit} n={notas} r={`Pares das pontas de ${t.join(", ")}: cada par ${op === "+" ? "soma" : "multiplicado dá"} ${soma}`}>
      {Array.from({ length: m }, (_, i) => {
        const a = cx(i);
        const b = cx(n - 1 - i);
        const alt = (m - i) * passo;
        const cheio = b - a > 130;
        return (
          <Et key={i} n={i ? 2 : 1}>
            <path d={`M${a} ${y - 3}V${y - alt + 9}Q${a} ${y - alt} ${a + 9} ${y - alt}H${b - 9}Q${b} ${y - alt} ${b} ${y - alt + 9}V${y - 3}`} fill="none" stroke={cor.tinta} strokeWidth={1.7} />
            <Tx x={(a + b) / 2} y={y - alt + 5} s={14} f={cor.marca}>
              {cheio ? `${t[i]} ${op} ${t[n - 1 - i]} = ${soma}` : soma}
            </Tx>
          </Et>
        );
      })}
      <Fila t={t} y={y} w={w} g={g} x={x0} fs={w < 40 ? 15.5 : 17} />
    </Folha>
  );
}

/** Quatro caixas vazias entre 10 e 35. */
function Inserir() {
  return (
    <Folha h={164} t="Quatro vazias, seis termos, cinco vãos" n={["Desenho as 2 pontas e as 4 vazias: 6 caixas. O 4 do enunciado **não** é a quantidade de pulos nem de termos.", "Entre 6 caixas há 5 vãos. Do 10 ao 35 são 25, e 25 ÷ 5 = @r{5} em cada um.", "Preencho e confiro a chegada: 15, 20, 25, 30, e o próximo pulo cai no 35."]} r="10, quatro caixas vazias e 35: seis termos e cinco pulos de 5. As caixas do meio são 15, 20, 25 e 30">
      <Fila t={[10, "", "", "", "", 35]} s={Array(5).fill("+r")} vazias={[1, 2, 3, 4]} w={44} g={38} x={53} y={44} />
      <Et n={3}>
        <Fila t={["", 15, 20, 25, 30, ""]} pos={false} vazias={[1, 2, 3, 4]} w={44} g={38} x={53} y={44} fs={16} />
        <Caixa x={53} y={44} w={44} t={10} />
        <Caixa x={463} y={44} w={44} t={35} />
      </Et>
      <Et n={2}>
        <Chave x1={75} x2={485} y={128} c={cor.verm} t="5 vãos: (35 − 10) ÷ 5 = 5" />
      </Et>
    </Folha>
  );
}

function RuaPraca() {
  const C = [446, 92];
  const pts = [0, 1, 2, 3, 4].map((i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    return [C[0] + 66 * Math.cos(a), C[1] + 66 * Math.sin(a), C[0] + 45 * Math.cos(a + Math.PI / 5), C[1] + 45 * Math.sin(a + Math.PI / 5)];
  });
  return (
    <Folha h={218} t="As pontas se encontram ou não?" n={["Nos dois casos, 60 ÷ 12 = @r{5 vãos}. A divisão conta vãos, e não postes.", "Na **rua**, cada vão tem um poste no fim, e falta contar o poste do começo: 5 + 1 = 6.", "Na **praça**, o último vão termina no poste 1, que já foi contado: 5 vãos, 5 postes. A palavra que decide é “ao redor”."]} r="Em uma rua de 60 metros há 6 postes e 5 vãos de 12 metros; em uma praça de 60 metros de volta há 5 postes e 5 vãos">
      <Traco d="M326 8V210" c={cor.borda} e={1.2} />
      <Traco d="M14 112H300" e={3} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          <Traco d={`M${24 + i * 53} 112V62`} e={3.2} />
          <path d={`M${24 + i * 53} 62q0 -10 10 -10`} fill="none" stroke={cor.tinta} strokeWidth={3} strokeLinecap="round" />
          <circle cx={35 + i * 53} cy={56} r={6} fill={cor.marca} stroke={cor.tinta} strokeWidth={1.6} />
          <Et n={2}>
            <Pos x={24 + i * 53} y={132} n={i + 1} cheio={i === 0} />
          </Et>
          {i < 5 && (
            <Rico x={50.5 + i * 53} y={102} s={13} a="middle" f>
              {"@r{12 m}"}
            </Rico>
          )}
        </g>
      ))}
      <Tx x={156} y={176} s={13.5} f>
        rua de 60 m, com poste nas pontas
      </Tx>
      <Et n={2}>
        <Tx x={156} y={199} s={15} c={cor.verm} f>
          5 vãos, 6 postes
        </Tx>
      </Et>
      <circle cx={C[0]} cy={C[1]} r={66} fill={cor.papel} stroke={cor.tinta} strokeWidth={3} />
      {pts.map(([x, y, mx, my], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={7} fill={cor.marca} stroke={cor.tinta} strokeWidth={1.6} />
          <Et n={3}>
            <Pos x={x} y={y} n={i + 1} cheio={i === 0} />
          </Et>
          <Tx x={mx} y={my + 4} s={13} c={cor.verm}>
            12 m
          </Tx>
        </g>
      ))}
      <Tx x={C[0]} y={188} s={13.5} f>
        praça com 60 m de volta
      </Tx>
      <Et n={3}>
        <Tx x={C[0]} y={210} s={15} c={cor.verm} f>
          5 vãos, 5 postes
        </Tx>
      </Et>
    </Folha>
  );
}

function DuasEscadas() {
  const v = [2, 5, 8, 11];
  const u = 11.4;
  const base = 176;
  const x2 = 296;
  return (
    <Folha h={218} t="A escada e a cópia virada formam um retângulo" n={["A soma que eu quero é a área da escada clara: 2 + 5 + 8 + 11.", "Copio a escada, viro e encaixo em cima. Toda coluna fecha em 2 + 11 = @r{13}, porque onde uma sobe 3 a outra desce 3.", "São 4 colunas de 13: 52. Isso conta **duas** escadas, então a soma é 52 ÷ 2 = **26**. Daí vem o “÷ 2” da fórmula."]} r="A escada 2, 5, 8, 11 e uma cópia dela virada formam um retângulo de 4 colunas com altura 13. O retângulo vale 52, e a escada vale a metade, 26">
      <Colunas v={v} x={30} base={base} w={42} g={0} u={u} fs={15} cores={() => cor.marcaF} />
      <Tx x={114} y={200} s={13.5} f>
        a soma que eu quero
      </Tx>
      <Seta x1={212} y1={116} x2={278} y2={116} />
      <Et n={2}>
        <rect x={x2 + 3} y={base - 13 * u + 3} width={168} height={13 * u} fill={cor.sombra} />
        <Colunas v={v} x={x2} base={base} w={42} g={0} u={u} topo={false} risco={false} cores={() => cor.marcaF} />
        {v.map((n, i) => {
          const k = 13 - n;
          return (
            <g key={i}>
              <rect x={x2 + i * 42} y={base - 13 * u} width={42} height={k * u} fill={cor.tinta} stroke={cor.papel} strokeWidth={1.4} />
              <Tx x={x2 + 21 + i * 42} y={base - 13 * u + (k * u) / 2 + 6} s={16} c={cor.papel}>
                {k}
              </Tx>
              <Tx x={x2 + 21 + i * 42} y={base - (n * u) / 2 + 6} s={16}>
                {n}
              </Tx>
            </g>
          );
        })}
        <Traco d={`M${x2 + 174} ${base - 13 * u}h7V${base}h-7`} e={1.6} />
        <Tx x={x2 + 188} y={98} a="start" s={14} f>
          2 + 11
        </Tx>
        <Tx x={x2 + 188} y={117} a="start" s={14} f>
          = 13
        </Tx>
      </Et>
      <Et n={3}>
        <Tx x={x2 + 84} y={200} s={14} f>
          4 colunas: 4 * 13 = 52
        </Tx>
      </Et>
    </Folha>
  );
}

function UmOuTodos() {
  const v = Array.from({ length: 10 }, (_, i) => 2 + 0.5 * i);
  const painel = (x: number, cheia: (i: number) => boolean) => (
    <>
      <Colunas v={v} x={x} base={118} w={17} g={7} u={14} risco={false} topo={false} cores={(i) => (cheia(i) ? cor.marca : cor.papel)} />
      <Traco d={`M${x - 8} 118h249`} e={2} />
      {v.map((_, i) => (
        <Tx key={i} x={x + 8.5 + i * 24} y={133} s={11} b={400} c={cor.azul} f>
          {i + 1}
        </Tx>
      ))}
    </>
  );
  return (
    <Folha h={186} t="Uma coluna ou todas as colunas" n={["“**No** 10º dia”: pinto uma coluna só. É um termo, 2 + 9 * 0,5 = 6,5 km.", "“**Nos** 10 primeiros dias”: pinto as dez. É a soma, (2 + 6,5) * 10 ÷ 2 = 42,5 km. Uma letra a mais trocou a fórmula."]} r="À esquerda, só a 10ª coluna está marcada: 6,5 km. À direita, as dez colunas estão marcadas: 42,5 km">
      <Traco d="M280 8V178" c={cor.borda} e={1.2} />
      <Et n={1}>
        {painel(20, (i) => i === 9)}
        <Tx x={244} y={22} s={13} f>
          6,5
        </Tx>
        <Tx x={138} y={155} s={13.5} f>
          no 10º dia
        </Tx>
        <Tx x={138} y={177} s={17} f>
          6,5 km
        </Tx>
      </Et>
      <Et n={2}>
        {painel(308, () => true)}
        <Tx x={426} y={155} s={13.5} f>
          nos 10 primeiros dias
        </Tx>
        <Tx x={426} y={177} s={17} f>
          42,5 km
        </Tx>
      </Et>
    </Folha>
  );
}

function PedacoDaSoma() {
  return (
    <Folha h={150} t="Para começar no 6º, eu retiro até o 5º" n={["Marco o que foi pedido: do 6º ao 15º. A fórmula da soma só sabe começar no 1º, então eu somo os 15.", "Sobrou coisa na frente: as posições 1 a 5. Retiro S_5. Se eu retirasse S_6, o 6º iria embora, e ele foi pedido.", "Ficam 15 − 5 = 10 termos. Para contar pelas pontas: 15 − 6 + 1 = 10, pois as duas contam."]} r="Dos 15 primeiros termos, saem os 5 primeiros e sobram os termos do 6º ao 15º">
      <Chave x1={28} x2={532} y={30} cima t="S_{15}: os quinze" />
      {Array.from({ length: 15 }, (_, i) => (
        <Caixa key={i} chata x={28 + i * 33.6} y={44} w={33.6} h={36} t={i + 1} s={14} e={i < 5 ? "clara" : "alvo"} />
      ))}
      <Et n={2}>
        <Traco d="M31 77L193 47" c={cor.verm} e={2} />
        <Chave x1={30} x2={194} y={96} t="sai o S_5" c={cor.verm} />
      </Et>
      <Et n={3}>
        <Chave x1={198} x2={532} y={96} t="ficam 10 termos: 15 − 6 + 1" />
      </Et>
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
            <Senhas />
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
          <Vinte />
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
            nomes={["posição", "pulos", "andou", "termo"]}
              n={["Ida, para a direita: tiro 1 da posição e tenho os pulos; cada pulo vale 3; no fim eu somo o 5, que já estava lá.", "Volta, para a esquerda: começo pelo fim. Devolvo o 5, reparto por 3 e só então somo 1. Cada operação está embaixo da que ela desfaz.", "O 29 é quantidade de **pulos**. Parar nele é responder uma posição a menos."]}
              r="Ida: posição 30, menos 1 dá 29, vezes 3 dá 87, mais 5 dá 92. Volta: 92, menos 5 dá 87, dividido por 3 dá 29, mais 1 dá 30"
            l={[
              { t: "da posição|ao termo", v: [30, 29, 87, 92], o: ["-1", "*3", "+5"] },
              { t: "do termo|à posição", v: [92, 87, 29, 30], o: ["-5", "÷3", "+1"] },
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
          <Pontas t={[2, 5, 8, 11, 14, 17]} soma="19" tit="Ando para dentro pelos dois lados, e a soma não muda" n={["Junto as pontas: 2 + 17 = 19.", "Dou um passo para dentro de cada lado: o da esquerda ganha 3, o da direita perde 3. A soma continua 19 até o centro.", "Confiro pelas @p{posições}: 1 + 6, 2 + 5 e 3 + 4 dão sempre 7. Se as posições não somam igual, não é par."]} />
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
            <Inserir />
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
          <Pontas t={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]} soma="11" w={34} g={20} passo={24} tit="Dez números viram cinco pares de 11" n={["O primeiro com o último: 1 + 10 = 11.", "Os de dentro repetem o 11: 2 + 9, 3 + 8, 4 + 7, 5 + 6. São 10 ÷ 2 = 5 pares, pois cada par gasta dois números.", "5 pares de 11 dão 5 * 11 = **55**, sem somar um por um."]} />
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
