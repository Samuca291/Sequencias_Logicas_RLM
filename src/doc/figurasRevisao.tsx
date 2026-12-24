import { Caixa, Chave, Et, Fila, Folha, Grade, Pilula, Pos, Seta, Traco, Tx, cor } from "./svg";

/* Figuras das seções e questões que entraram na revisão. */

/** As três cores do caderno em uma fila só, e a mesma fila virando conta. */
export function Legenda() {
  const conta: [number, string, string, string][] = [
    [150, "15", cor.tinta, "o que pediram"],
    [264, "3", cor.tinta, "o 1º termo"],
    [360, "3", cor.azul, "os pulos"],
    [446, "4", cor.verm, "a razão"],
  ];
  return (
    <Folha h={226} t="Cada cor tem um papel só, no desenho e na conta" n={["@r{Vermelho} é o que acontece entre um termo e outro. Aqui, somar 4.", "@p{Azul} é lugar: a posição da caixa ou a quantidade de pulos.", "**Amarelo** é o que a pergunta quer: o 4º termo. Embaixo, a mesma fila escrita como conta, com as mesmas cores."]} r="Fila 3, 7, 11, 15. Nos arcos vermelhos, o pulo de mais 4. Nos círculos azuis, as posições de 1 a 4. Em amarelo, a caixa que a pergunta quer. Embaixo, a conta 15 igual a 3 mais 3 vezes 4, com as mesmas cores">
      <Fila t={[3, 7, 11, 15]} s={["+4", "+4", "+4"]} x={146} y={46} alvo={[3]} es={1} ep={2} />
      <Et n={1}>
        <Tx x={124} y={32} a="end" s={13} c={cor.verm} f>
          vermelho: o pulo
        </Tx>
      </Et>
      <Et n={2}>
        <Tx x={124} y={109} a="end" s={13} c={cor.azul} f>
          azul: a posição
        </Tx>
      </Et>
      <Et n={3}>
        <Tx x={440} y={63} a="start" s={13} f>
          amarelo: o que
        </Tx>
        <Tx x={440} y={80} a="start" s={13} f>
          a pergunta quer
        </Tx>
        <Traco d="M0 136H560" c={cor.borda} e={1} />
        <rect x={120} y={150} width={60} height={42} rx={6} fill={cor.marca} />
        {conta.map(([x, t, c, l]) => (
          <g key={l}>
            <Tx x={x} y={181} s={28} c={c} f={x === 150 ? cor.marca : true}>
              {t}
            </Tx>
            <Tx x={x} y={211} s={12.5} b={400} c={c} f>
              {l}
            </Tx>
          </g>
        ))}
        {[
          [207, "="],
          [312, "+"],
          [403, "*"],
        ].map(([x, t]) => (
          <Tx key={t} x={+x} y={180} s={24} b={400} f>
            {t}
          </Tx>
        ))}
      </Et>
    </Folha>
  );
}

/** Em volta do limite: quem ainda não passou, o próprio limite e quem já passou. */
export function AntesEDepois() {
  const leg: [number, string, string, string][] = [
    [200, "o último", "menor que 100", cor.tinta],
    [342, "o limite:", "a palavra decide", cor.azul],
    [484, "o primeiro", "maior que 100", cor.tinta],
  ];
  return (
    <Folha h={164} t="O 100 separa o último de antes e o primeiro de depois" n={["98 ÷ 7 = 14 pulos, exato: a PA pisa no 100, na @p{15ª} posição. Escrevo um vizinho de cada lado.", "“Maior termo **menor que** 100”: o 100 não entra, e eu volto um: 93.", "“Primeiro **maior que** 100”: também não entra, e eu avanço um: 107. Com “no máximo” ou “pelo menos”, a resposta seria o próprio 100."]} r="Termos 86, 93, 100 e 107 nas posições 13 a 16. O 93 é o último menor que 100, e o 107 é o primeiro maior que 100">
      <rect x={300} y={12} width={84} height={144} rx={8} fill={cor.azulF} />
      <Fila t={[86, 93, 100, 107]} s={["+7", "+7", "+7"]} pos={[13, 14, 15, 16]} x={34} y={40} w={50} g={92} alvo={[1, 3]} ha={16} />
      {leg.map(([x, a, b, c], i) => (
        <Et key={x} n={[2, 1, 3][i]}>
          <Tx x={x} y={132} s={13} c={c} f={i === 1 ? cor.azulF : true}>
            {a}
          </Tx>
          <Tx x={x} y={149} s={13} b={400} c={c} f={i === 1 ? undefined : true}>
            {b}
          </Tx>
        </Et>
      ))}
    </Folha>
  );
}

/** Dois trios que se encostam: saiu o 1º, entrou o 4º, e o total não mudou. */
export function SomaFixa() {
  const x = (i: number) => 28 + i * 66;
  return (
    <Folha h={184} t="Dois trios que dividem as casas do meio" n={["O 1º trio tem o 8 e as duas do meio. O trio seguinte tem **as mesmas duas** e o 4º número.", "Os dois somam 20. O meio não mudou, então quem entrou vale o mesmo que quem saiu: o 4º é 8.", "Isso acontece a cada 3 casas: 1º, 4º, 7º, … A soma fixa de três vizinhos esconde um ciclo de 3."]} r="Quatro números vizinhos. O 1º é 8. O trio do 1º ao 3º soma 20, e o trio do 2º ao 4º também soma 20. O 2º e o 3º estão nos dois trios, então o 4º é igual ao 1º">
      <rect x={x(1) - 7} y={44} width={124} height={86} rx={8} fill={cor.azulF} />
      <Chave x1={x(0)} x2={x(2) + 46} y={32} cima c={cor.verm} t="um trio: soma 20" />
      {["8", "", "", "8"].map((t, i) =>
        i === 3 ? (
          <Fila key={i} t={[8]} pos={false} x={x(3)} y={52} w={46} h={42} alvo={[0]} rev={{ 0: 2 }} />
        ) : (
          <Caixa key={i} x={x(i)} y={52} w={46} h={42} t={t} e={i ? "vazia" : "normal"} />
        ),
      )}
      {[0, 1, 2, 3].map((i) => (
        <Pos key={i} x={x(i) + 23} y={112} n={i + 1} />
      ))}
      <Chave x1={x(1)} x2={x(3) + 46} y={142} c={cor.verm} t="o trio seguinte: soma 20" />
      <Tx x={330} y={52} a="start" s={14} f>
        1º trio: 8 + (meio) = 20
      </Tx>
      <Tx x={330} y={78} a="start" s={14} f>
        2º trio: (meio) + ? = 20
      </Tx>
      <Et n={2}>
        <Tx x={330} y={110} a="start" s={13.5} b={400} f>
          saiu o 1º, entrou o 4º
        </Tx>
        <Tx x={330} y={134} a="start" s={14} f={cor.marca}>
          mesmo total: ? = 8
        </Tx>
      </Et>
    </Folha>
  );
}

const LETRAS = "abcdefghij";
const TRIO = [6, 4, 5];

/** Os dez espaços da questão de 2015. Com `cheia`, a fila completa e os blocos de 3. */
export function EspacosLetras({ cheia }: { cheia?: boolean }) {
  const x = (i: number) => 26 + i * 52;
  return (
    <Folha
      h={cheia ? 124 : 82}
      lisa={!cheia}
      t={cheia ? "Dois números dados bastam para encher a fila" : undefined}
      n={cheia ? ["O espaço i é o 9º. 9 ÷ 3 deixa resto 0, então ele repete o 3º: o 5 vai no c, no f e no i.", "Com 6 no 1º e 5 no 3º, o 2º é o que falta para 15: 15 − 6 − 5 = 4.", "O espaço g é o 7º. 7 ÷ 3 deixa resto 1: igual ao 1º, que é 6."] : undefined}
      r={cheia ? "Os dez espaços preenchidos: 6, 4, 5, 6, 4, 5, 6, 4, 5, 6. O espaço g é o primeiro do terceiro bloco e vale 6" : "Dez espaços com as letras de a até j. O espaço a tem o número 6, o espaço i tem o número 5, e os outros estão vazios"}
    >
      {[...LETRAS].map((l, i) => {
        const dado = i === 0 || i === 8;
        const etapa = dado ? 0 : i % 3 === 2 ? 1 : i % 3 === 1 ? 2 : 3;
        return (
          <g key={l}>
            <Caixa x={x(i)} y={10} t={dado ? TRIO[i % 3] : ""} e={dado ? "normal" : "vazia"} />
            {cheia && !dado && (
              <Et n={etapa}>
                <Caixa x={x(i)} y={10} t={TRIO[i % 3]} e={i === 6 ? "alvo" : "vazia"} />
              </Et>
            )}
            <Tx x={x(i) + 20} y={71} s={15.5} m f={cheia}>
              {l}
            </Tx>
          </g>
        );
      })}
      {cheia && (
        <Et n={3}>
          {[0, 3, 6].map((i) => (
            <Chave key={i} x1={x(i) + 2} x2={x(i + 2) + 38} y={84} c={cor.verm} t="6 + 4 + 5 = 15" />
          ))}
        </Et>
      )}
    </Folha>
  );
}

/** O enunciado de 2012: cada lado é a metade do anterior. */
export function QuadradosMetade() {
  const s = [96, 48, 24, 12];
  const x = [62, 216, 328, 418];
  return (
    <Folha h={136} lisa r="Quatro quadrados em fila. O lado de cada um é a metade do lado do anterior">
      {s.map((n, i) => (
        <g key={n}>
          <rect x={x[i] + 2.4} y={108 - n + 2.4} width={n} height={n} fill={cor.sombra} />
          <rect x={x[i]} y={108 - n} width={n} height={n} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.7} />
          <Tx x={x[i] + n / 2} y={128} s={13} b={400}>
            {`${i + 1}º`}
          </Tx>
        </g>
      ))}
      <Tx x={478} y={106} s={20}>
        …
      </Tx>
    </Folha>
  );
}

/** Lados 8, 4, 2, 1 e as áreas contadas em quadradinhos. */
export function LadoArea() {
  const u = 15;
  const q: [number, number][] = [
    [8, 24],
    [4, 232],
    [2, 376],
    [1, 488],
  ];
  const c = (i: number) => q[i][1] + (q[i][0] * u) / 2;
  return (
    <Folha h={210} t="O lado cai pela metade, e a área cai duas vezes" n={["No 2º quadrado o lado é 4. Dentro dele cabem quatro quadrados iguais ao 3º: dois na largura e dois na altura.", "O lado foi multiplicado por @r{1/2} uma vez. A área é lado vezes lado, então o 1/2 entra duas vezes: 1/2 * 1/2 = @r{1/4}.", "Se a pergunta for de área, a razão é 1/4. Quem usa 1/2 respondeu sobre o lado."]} r="Quadrados de lado 8, 4, 2 e 1, com 64, 16, 4 e 1 quadradinhos. O lado é multiplicado por 1/2 e a área por 1/4">
      {q.map(([n, x], i) => (
        <g key={n}>
          <rect x={x + 2.6} y={134 - n * u + 2.6} width={n * u} height={n * u} fill={cor.sombra} />
          <rect x={x} y={134 - n * u} width={n * u} height={n * u} fill={i === 1 ? cor.marca : cor.papel} />
          <Grade x={x} y={134 - n * u} w={n * u} h={n * u} passo={u} c={cor.cinza} e={0.7} />
          <rect x={x} y={134 - n * u} width={n * u} height={n * u} fill="none" stroke={cor.tinta} strokeWidth={1.9} />
          <Tx x={c(i)} y={158} s={14} f>
            {`lado ${n}`}
          </Tx>
          <Et n={2}>
            <Tx x={c(i)} y={190} s={14} f>
              {`área ${n * n}`}
            </Tx>
            {i > 0 && (
              <>
                <Pilula x={(c(i - 1) + c(i)) / 2} y={153} t="*1/2" s={12.5} />
                <Pilula x={(c(i - 1) + c(i)) / 2} y={186} t="*1/4" s={12.5} />
              </>
            )}
          </Et>
        </g>
      ))}
      <Et n={1}>
        <path d={`M${q[1][1] + 2 * u} ${134 - 4 * u}V134M${q[1][1]} ${134 - 2 * u}h${4 * u}`} stroke={cor.verm} strokeWidth={2.4} />
      </Et>
    </Folha>
  );
}

/** 3, 6, 5, 10, 9, 18, 17, 34 com as posições ímpares em cima e as pares embaixo. */
export function RevezamFilas() {
  const cima = [3, 5, 9, 17, "…", 1025];
  const baixo = [6, 10, 18, 34, "…", 2050];
  const x = (i: number) => 104 + i * 76;
  return (
    <Folha h={214} t="Uma fila em cima, outra embaixo, e o dobro ligando as duas" n={["Em cima estão as posições @p{ímpares}: 3, 5, 9, 17. Embaixo, as @p{pares}, sempre o dobro da de cima.", "O 20º é par: 20 ÷ 2 = 10, o 10º par de caixas. Então preciso do 10º de cima.", "De cima: 2 * 2^9 = 1.024, mais 1, dá 1.025. O dobro é **2.050**."]} r="Posições ímpares: 3, 5, 9, 17 até 1025 na 19ª. Posições pares: 6, 10, 18, 34 até 2050 na 20ª. Cada par é o dobro do ímpar de cima">
      <Et n={2}>
        <rect x={x(5) - 8} y={2} width={70} height={206} rx={8} fill={cor.marcaF} />
      </Et>
      {cima.map((t, i) =>
        t === "…" ? (
          <g key={i}>
            <Tx x={x(i) + 27} y={65} s={20} f>
              …
            </Tx>
            <Tx x={x(i) + 27} y={157} s={20} f>
              …
            </Tx>
          </g>
        ) : (
          <Et key={i} n={i === 5 ? 3 : 1}>
            <Pos x={x(i) + 27} y={20} n={i === 5 ? 19 : 2 * i + 1} />
            <Caixa x={x(i)} y={38} w={54} t={typeof t === "number" ? t.toLocaleString("pt-BR") : t} s={16} />
            <Seta x1={x(i) + 27} y1={84} x2={x(i) + 27} y2={126} c={cor.verm} />
            <Pilula x={x(i) + 27} y={102} t="*2" />
            <Caixa x={x(i)} y={130} w={54} t={baixo[i].toLocaleString("pt-BR")} s={16} e={i === 5 ? "alvo" : "escura"} />
            <Pos x={x(i) + 27} y={190} n={i === 5 ? 20 : 2 * i + 2} cheio={i === 5} />
          </Et>
        ),
      )}
      <Tx x={86} y={63} a="end" s={13} f>
        ímpares
      </Tx>
      <Tx x={86} y={155} a="end" s={13} f>
        pares
      </Tx>
    </Folha>
  );
}

/** Letras nas posições ímpares, números nas pares, cada um com o próprio ciclo. */
export function LetraNumero({ t, a, b, r }: { t: (string | number)[]; a: string; b: string; r: string }) {
  const w = 36;
  const g = 8;
  const x0 = Math.round((560 - t.length * w - (t.length - 1) * g) / 2);
  const cx = (i: number) => x0 + i * (w + g) + w / 2;
  /* quando a primeira letra e o primeiro número voltam, um ciclo se fechou */
  const volta = (k: number) => {
    for (let i = k + 2; i < t.length; i += 2) if (t[i] === t[k]) return i;
    return k;
  };
  return (
    <Folha h={166} t="Duas filas encaixadas, cada uma com o próprio ciclo" n={["Separo pelas posições: as letras estão nas @p{ímpares} e os números nas @p{pares}. Uso a caixa escura para não misturar.", "Dentro de cada fila eu procuro a primeira volta completa. Os ciclos podem ter tamanhos diferentes, então são duas divisões."]} r={r}>
      <Fila t={t} x={x0} y={36} w={w} g={g} fs={16.5} escuras={t.map((_, i) => i).filter((i) => i % 2)} />
      <Et n={2}>
        <Traco d={`M${cx(0)} 32V20H${cx(volta(0))}V28`} e={1.7} />
        <Tx x={(cx(0) + cx(volta(0))) / 2} y={24.5} s={12.5} f>
          {a.replace("letras: ", "")}
        </Tx>
        <Traco d={`M${cx(1)} 108V122H${cx(volta(1))}V110`} e={1.7} />
        <Tx x={(cx(1) + cx(volta(1))) / 2} y={126.5} s={12.5} f>
          {b.replace("números: ", "")}
        </Tx>
      </Et>
      <Caixa x={86} y={142} w={16} h={15} />
      <Tx x={112} y={154} a="start" s={13} f>
        {a}
      </Tx>
      <Caixa x={316} y={142} w={16} h={15} e="escura" />
      <Tx x={342} y={154} a="start" s={13} f>
        {b}
      </Tx>
    </Folha>
  );
}
