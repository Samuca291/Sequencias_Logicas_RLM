import { Arco, Caixa, Chave, Colunas, Et, Fila, Folha, Forma, Pilula, Rico, Seta, Traco, Tx, Visto, cor, type NomeForma } from "./svg";

/* Figuras dos passos que costumam ser feitos de cabeça. */

/* ------------------------------ prova ------------------------------ */

/** Os 35 acertos da nota 5, com o que os dois primeiros blocos obrigam. */
export function Corte() {
  const c = 16;
  const grupos: [number, string, string, string][] = [
    [8, cor.claro, "8 de Português", "metade das 16"],
    [15, cor.papel, "15 de Direito", "metade das 30"],
    [12, cor.marca, "faltam 12", "de qualquer matéria"],
  ];
  let k = 0;
  return (
    <Folha h={138} lisa t="Os 35 acertos da nota 5, um quadrado para cada" n={["**Primeiro corte, por bloco:** 8 de Português e 15 de Direito. Quem faz só isso soma 23.", "**Segundo corte, na prova inteira:** 35 das 70. Faltam 35 − 23 = 12, e é aqui que as 7 de Raciocínio Lógico ajudam."]} r="São 35 acertos para a nota 5: 8 de Português, 15 de Direito e mais 12 de qualquer matéria">
      {grupos.map(([n, f, a, b], g) => {
        const ini = k;
        k += n;
        return (
          <Et key={a} n={g === 2 ? 2 : 1}>
            {Array.from({ length: n }, (_, i) => (
              <g key={i}>
                <rect x={(ini + i) * c} y={36} width={c} height={26} fill={f} stroke={cor.tinta} strokeWidth={1.2} />
                <Tx x={(ini + i + 0.5) * c} y={53} s={9.5} b={400}>
                  {ini + i + 1}
                </Tx>
              </g>
            ))}
            <Chave x1={ini * c + 3} x2={k * c - 3} y={72} />
            <Tx x={((ini + k) / 2) * c} y={96} s={14}>
              {a}
            </Tx>
            <Tx x={((ini + k) / 2) * c} y={115} s={12.5} b={400}>
              {b}
            </Tx>
          </Et>
        );
      })}
      <Chave x1={3} x2={23 * c - 3} y={26} cima t="23: o mínimo dos dois blocos" />
    </Folha>
  );
}

export function Ferramentas() {
  const l: [string, number][] = [
    ["separar em filas ou em linhas", 8],
    ["ciclo e resto da divisão", 9],
    ["contar por partes", 5],
    ["diferença entre vizinhos", 1],
    ["duas PAs lado a lado", 1],
    ["mesmo denominador", 1],
    ["regra com teste", 1],
    ["do lado para a área", 1],
  ];
  return (
    <Folha h={l.length * 29 + 12} lisa t="O que foi preciso fazer primeiro em cada questão" n={["As duas primeiras linhas somam 8 + 9 = **17 das 27**. É por elas que eu começo a olhar uma questão nova.", "Repare que “usar a fórmula da PA” não aparece como primeiro passo. A fórmula vem depois, dentro da fila que eu separei."]} r="O primeiro passo de cada uma das 27 questões: 8 pediam separar em filas, 9 ciclo e resto, 5 contar por partes, e 1 cada para diferença, duas PAs, mesmo denominador, regra com teste e passar do lado para a área">
      {l.map(([t, n], i) => {
        const y = 10 + i * 29;
        return (
          <Et key={t} n={i < 2 ? 1 : 2}>
            <Tx x={228} y={y + 16} a="end" s={14} b={i < 2 ? 600 : 400}>
              {t}
            </Tx>
            {Array.from({ length: n }, (_, k) => (
              <rect key={k} x={242 + k * 27} y={y} width={23} height={22} rx={3} fill={i < 2 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.4} />
            ))}
            <Tx x={242 + n * 27 + 8} y={y + 16} a="start" s={14}>
              {n}
            </Tx>
          </Et>
        );
      })}
      <Traco d="M512 12h6V59h-6" />
      <Tx x={524} y={33} a="start" s={14}>
        17
      </Tx>
      <Tx x={524} y={49} a="start" s={12} b={400}>
        de 27
      </Tx>
    </Folha>
  );
}

/* ------------------------------ o contorno da fila ------------------------------ */

export function Silhuetas() {
  const p: [string, string, number[], number, string, string][] = [
    ["PA", "degraus iguais", [2, 4, 6, 8, 10, 12, 14], 5.2, "2, 4, 6, 8", "subtraia os vizinhos"],
    ["PG", "dispara", [1, 2, 4, 8, 16, 32], 2.3, "1, 2, 4, 8", "divida os vizinhos"],
    ["diferenças em PA", "degraus que crescem", [1, 2, 4, 7, 11, 16, 22], 3.3, "1, 2, 4, 7", "subtraia duas vezes"],
    ["regra com teste", "desce e despenca", [29, 28, 27, 9, 3, 1], 2.5, "29, 28, 27, 9", "veja onde despencou"],
    ["duas filas", "sobe, desce, sobe", [3, 14, 5, 12, 7, 10, 9, 8], 5.2, "3, 14, 5, 12", "leia um sim, um não"],
    ["pulos em bloco", "sobe, sobe, recua", [5, 9, 11, 7, 11, 13, 9, 13], 5.6, "5, 9, 11, 7", "escreva os pulos"],
    ["ciclo", "o mesmo desenho volta", [5, 12, 8, 5, 12, 8, 5, 12], 6, "5, 12, 8, 5", "ache onde tudo volta"],
    ["blocos que crescem", "patamares maiores", [1, 2, 2, 3, 3, 3, 4, 4], 18, "1, 2, 2, 3", "conte cada patamar"],
  ];
  const pinta = (nome: string, k: number) => (nome === "duas filas" && k % 2 ? cor.tinta : (nome === "ciclo" || nome === "pulos em bloco") && k % 3 === 0 ? cor.marca : cor.papel);
  return (
    <Folha h={372} t="O contorno escolhe o primeiro teste" n={["Leia cada quadro assim: o desenho, o nome, um começo de fila com esse contorno e, em vermelho, o teste que eu faço primeiro."]} r="Oito contornos: PA sobe em degraus iguais, PG dispara, diferenças em PA crescem aos poucos, regra com teste desce de leve e despenca, duas filas sobem e descem, pulos em bloco sobem duas vezes e recuam, ciclo repete o desenho, blocos que crescem formam patamares cada vez maiores. Embaixo de cada um, o primeiro teste a fazer">
      {p.map(([a, b, v, u, ex, teste], i) => {
        const x0 = 4 + (i % 4) * 139;
        const y0 = 8 + Math.floor(i / 4) * 182;
        const cx = x0 + 67.5;
        const base = y0 + 88;
        const w = 11;
        const g = 3.5;
        return (
          <g key={a}>
            <rect x={x0} y={y0} width={135} height={174} rx={8} fill={cor.papel} stroke={cor.borda} strokeWidth={1.2} />
            <Colunas v={v} x={cx - (v.length * (w + g) - g) / 2} base={base} w={w} g={g} u={u} topo={false} risco={false} cores={(k) => pinta(a, k)} />
            <Traco d={`M${x0 + 10} ${base}h115`} e={1.8} />
            <Tx x={cx} y={base + 19} s={13.5}>
              {a}
            </Tx>
            <Tx x={cx} y={base + 35} s={12} b={400}>
              {b}
            </Tx>
            <Tx x={cx} y={base + 54} s={12.5} b={400} c={cor.cinza}>
              {ex}
            </Tx>
            <Tx x={cx} y={base + 74} s={12} c={cor.verm}>
              {teste}
            </Tx>
          </g>
        );
      })}
    </Folha>
  );
}

/* ------------------------------ resto ------------------------------ */

export function DozeGrupos() {
  const c = 14;
  const grupo = (x: number, y: number, k: number, cheias = 4) => (
    <g key={k}>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={x + i * c} y={y} width={c} height={18} fill={cheias < 4 && i < cheias ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.2} strokeDasharray={i < cheias ? undefined : "3 2"} />
      ))}
      <Tx x={x + 2 * c} y={y + 33} s={12} b={400} c={cheias < 4 ? cor.verm : cor.cinza} f>
        {cheias < 4 ? "50" : 4 * (k + 1)}
      </Tx>
    </g>
  );
  return (
    <Folha h={146} t="50 em grupos de 4: até onde a tabuada cabe" n={["Embaixo de cada grupo está a tabuada do 4: 4, 8, 12, … O último grupo completo é o 12º, que para em @p{48}.", "Do 48 ao 50 faltam 2. Eles começam um 13º grupo e não o completam: são o @r{resto}.", "O 13º grupo só fecharia em 52, e 52 já passou de 50. Por isso o quociente é 12, e não 13."]} r="Cinquenta quadradinhos em grupos de 4: doze grupos completos, 48, e sobram 2 de um grupo que não se completou">
      {Array.from({ length: 12 }, (_, k) => grupo(8 + (k % 6) * 68, 10 + Math.floor(k / 6) * 44, k))}
      <Chave x1={8} x2={404} y={102} t="12 grupos completos: 12 * 4 = 48" />
      <Et n={2}>
        {grupo(444, 54, 12, 2)}
        <Chave x1={444} x2={472} y={102} c={cor.verm} t="sobram 2" />
      </Et>
    </Folha>
  );
}

/* ------------------------------ PA ------------------------------ */

export function AntesDoComeco() {
  return (
    <Folha h={164} t="A conta deu exata, porém para o lado errado" n={["A PA dada começa no 5. É dele para a direita que existem caixas.", "−3 ÷ 3 = −1 manda dar um pulo **para trás**. Ele cai no 2, em uma posição 0 que não existe.", "Então o 2 não pertence. Resto zero é só a primeira pergunta. A segunda é se o número de pulos saiu negativo."]} r="Voltando do 5 aparecem 2 e menos 1, nas posições 0 e menos 1, que não existem. A PA começa no 5">
      <rect x={240} y={14} width={316} height={142} rx={8} fill={cor.verdeF} />
      <Fila t={[5, 8, 11, "…"]} s={["+3", "+3", "+3"]} x={260} pos={[1, 2, 3, null]} fundo={cor.verdeF} />
      <Traco d="M240 14V156" c={cor.azul} e={2.4} />
      <Chave x1={262} x2={458} y={122} t="a PA que foi dada" fundo={cor.verdeF} />
      <Et n={2}>
        <Fila t={[-1, 2]} x={100} pos={["−1", "0"]} vazias={[0, 1]} />
        <Arco x1={272} x2={204} y={36} t="-3" tracejado />
        <Arco x1={192} x2={124} y={36} t="-3" tracejado />
        <Chave x1={102} x2={218} y={122} c={cor.verm} t="antes do começo" />
      </Et>
      <Et n={3}>
        <Visto x={216} y={42} ok={false} />
        <Visto x={136} y={42} ok={false} />
      </Et>
    </Folha>
  );
}

/** Sobrou resto ou deu exato: onde o pulo para em relação à marca. */
export function PassaDecide() {
  const linha = (y: number, v: number[], marca: number, conta: string, a: string, b: string, titulo: string) => {
    const x = (i: number) => 52 + i * 100;
    return (
      <g key={conta}>
        <Rico x={4} y={y - 40} s={13.5} f>
          {titulo}
        </Rico>
        <rect x={marca} y={y - 8} width={x(2) + 30 - marca} height={64} fill={cor.azulF} opacity={0.7} />
        <Traco d={`M${marca} ${y - 8}V${y + 56}`} c={cor.azul} e={2.6} />
        <Tx x={marca} y={y + 72} s={13} c={cor.azul} f>
          zero
        </Tx>
        {v.map((n, i) => (
          <Caixa key={n} x={x(i) - 22} y={y} w={44} t={n} e={i === 2 ? "alvo" : "normal"} />
        ))}
        {[0, 1].map((i) => (
          <Arco key={i} x1={x(i) + 4} x2={x(i + 1) - 4} y={y - 4} h={14} t="-3" />
        ))}
        <Tx x={308} y={y + 5} a="start" s={15} f>
          {conta}
        </Tx>
        <Rico x={308} y={y + 27} s={13} f>
          {a}
        </Rico>
        <Rico x={308} y={y + 46} s={13} f>
          {b}
        </Rico>
      </g>
    );
  };
  return (
    <Folha h={284} t="Sobrou resto ou deu exato? Muda quem passa primeiro" n={["**Sobrou resto.** Com 16 pulos eu paro no 2, antes da marca. O 17º pulo atravessa, e a palavra do enunciado não muda isso.", "**Deu exato.** Com 16 pulos eu caio em cima do zero. “Menor que zero” pede mais um pulo. “Não positivo” já aceita o próprio zero."]} r="Na PA que começa em 50, os 16 pulos param no 2 e o seguinte atravessa o zero. Na que começa em 48, os 16 pulos param exatamente no zero">
      <Et n={1}>{linha(62, [5, 2, -1], 202, "50 ÷ 3 = 16, resto 2", "Parei **antes** da marca, no 2.", "Pulos até passar: 16 + 1 = @r{17}.", "saindo do 50, de 3 em 3")}</Et>
      <Et n={2}>
        <Traco d="M0 146H560" c={cor.borda} e={1} />
        {linha(208, [3, 0, -3], 152, "48 ÷ 3 = 16, resto 0", "Parei **em cima** da marca.", "Quem decide é a palavra.", "saindo do 48, de 3 em 3")}
      </Et>
    </Folha>
  );
}

export function SemMeio() {
  return (
    <Folha h={164} t="Quantidade par: a média cai no vão" n={["São 4 termos. Dois ficam de um lado e dois do outro, e ninguém ocupa o centro.", "36 ÷ 4 = 9. O @r{9} está na metade do pulo de 7 para 11: serve para somar, 4 * 9 = 36, porém não é termo."]} r="Os termos 3, 7, 11 e 15 têm média 9, que cai no vão entre o 7 e o 11">
      <Fila t={[3, 7, 11, 15]} s={["+4", "+4", "+4"]} />
      <Chave x1={122} x2={238} y={122} t="dois deste lado" />
      <Chave x1={322} x2={438} y={122} t="dois deste lado" />
      <Et n={2}>
        <Traco d="M280 36V108" c={cor.verm} e={2.4} tr="5 4" />
        <circle cx={280} cy={60} r={15} fill={cor.vermF} stroke={cor.verm} strokeWidth={1.8} />
        <Tx x={280} y={66} s={16} c={cor.verm}>
          9
        </Tx>
        <Tx x={280} y={123} s={13} c={cor.verm} f>
          média
        </Tx>
      </Et>
    </Folha>
  );
}

export function MesesVirada() {
  return (
    <Folha h={188} t="Depois do 12 vem o 13, e não o 1" n={["Numero os meses sem voltar para o 1: dezembro é 12, então janeiro é 13, fevereiro é 14 e março é 15.", "Agora a conta de pulos funciona: 15 − 10 = @r{5}. Pelos dedos dá o mesmo: nov, dez, jan, fev, mar."]} r="De outubro a março, numerando de 10 a 15, são 5 pulos. Depois de dezembro, 12, janeiro vira 13">
      <rect x={280} y={14} width={264} height={126} rx={8} fill={cor.azulF} />
      <Traco d="M280 14V140" c={cor.azul} e={2.4} />
      <Fila t={["out", "nov", "dez", "jan", "fev", "mar"]} s={Array(5).fill("+1")} pos={[10, 11, 12, 13, 14, 15]} w={50} g={36} x={40} fs={15.5} alvo={[0, 5]} es={2} />
      <Tx x={534} y={130} a="end" s={12.5} c={cor.azul}>
        ano seguinte
      </Tx>
      <Et n={2}>
        <Chave x1={65} x2={495} y={150} c={cor.verm} t="15 − 10 = 5 pulos" />
      </Et>
    </Folha>
  );
}

export function Encontro() {
  const X = (v: number) => 92 + v * 3.9;
  const l: ([string, number, number] | null)[] = [["1º dia", 10, 100], ["2º dia", 14, 94], ["3º dia", 18, 88], null, ["9º dia", 42, 52], ["10º dia", 46, 46]];
  return (
    <Folha h={236} t="Os dois se mexem, e a distância encolhe 10 por dia" n={["Em vez de cuidar de X e de Y, eu olho só o que está **entre** eles: 90, 80, 70. É uma fila só, uma PA de razão @r{−10}.", "Por que 10? Porque X sobe 4 e Y desce 6, e cada um tira o seu pedaço da distância: 4 + 6.", "Do 90 ao zero são 90 ÷ 10 = 9 pulos. O encontro é na @p{10ª} posição, e os dois valem 46."]} r="A cada dia X anda 4 para a direita e Y anda 6 para a esquerda. A distância cai de 90 para 80, 70, até 10 e zero no 10º dia">
      {l.map((d, i) => {
        const y = 28 + i * 36;
        if (!d)
          return (
            <Tx key={i} x={X(50)} y={y + 6} s={18} f>
              …
            </Tx>
          );
        const [t, a, b] = d;
        const juntos = a === b;
        return (
          <Et key={t} n={i > 3 ? 3 : 1}>
            <Tx x={70} y={y + 5} a="end" s={13} f>
              {t}
            </Tx>
            {!juntos && <Traco d={`M${X(a) + 8} ${y}H${X(b) - 8}`} c={cor.verm} e={3} />}
            {b - a > 15 && <Pilula x={X((a + b) / 2)} y={y} t={`distância ${b - a}`} />}
            <circle cx={X(a)} cy={y} r={8} fill={cor.papel} stroke={cor.tinta} strokeWidth={2} />
            <circle cx={X(b)} cy={y} r={juntos ? 12 : 8} fill={juntos ? cor.marca : cor.tinta} stroke={cor.tinta} strokeWidth={2} />
            <Tx x={X(a) - (juntos ? 19 : 14)} y={y + 5} a="end" s={13} f>
              {a}
            </Tx>
            {!juntos && (
              <Tx x={X(b) + 14} y={y + 5} a="start" s={13} f>
                {b}
              </Tx>
            )}
            {b - a === 10 && <Pilula x={X(b) + 88} y={y} t="distância 10" />}
            {juntos && <Pilula x={X(b) + 80} y={y} t="distância 0" />}
            {i < 2 && (
              <Et n={2}>
                <Seta x1={X(a) + 1} y1={y + 12} x2={X(a) + 13} y2={y + 24} e={1.3} />
                <Tx x={X(a) + 26} y={y + 25} s={12} b={400} f>
                  +4
                </Tx>
                <Seta x1={X(b) - 2} y1={y + 12} x2={X(b) - 20} y2={y + 24} e={1.3} />
                <Tx x={X(b) - 33} y={y + 25} s={12} b={400} f>
                  -6
                </Tx>
              </Et>
            )}
          </Et>
        );
      })}
      <Tx x={X(10)} y={12} s={12.5} f>
        X
      </Tx>
      <Tx x={X(100)} y={12} s={12.5} f>
        Y
      </Tx>
    </Folha>
  );
}

/* ------------------------------ PG ------------------------------ */

export function SobeDesce() {
  const v = [100, 120, 96];
  const u = 0.95;
  const base = 146;
  const X = (i: number) => 56 + i * 176;
  return (
    <Folha h={196} t="+20% e depois −20% não voltam ao começo" n={["Na subida, os 20% são de 100: entram 20.", "Na descida, os 20% são de **120**: saem 24. A porcentagem é a mesma, e o valor de onde ela sai é outro.", "Saiu mais do que entrou. Ficaram 96, porque 1,20 * 0,80 = 0,96."]} r="100 aumenta 20% e vira 120; 120 diminui 20% e vira 96, porque os 20% da volta foram tirados do 120">
      {v.map((n, i) => (
        <Et key={n} n={i}>
          <rect x={X(i) + 2.4} y={base - n * u} width={76} height={n * u} fill={cor.sombra} />
          <rect x={X(i)} y={base - n * u} width={76} height={n * u} fill={i === 2 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.7} />
          {i === 1 && (
            <>
              <rect x={X(1)} y={base - 120 * u} width={76} height={20 * u} fill={cor.vermF} stroke={cor.verm} strokeWidth={1.8} />
              <Tx x={X(1) + 38} y={base - 110 * u + 5} s={13} c={cor.verm}>
                +20
              </Tx>
            </>
          )}
          {i === 2 && (
            <>
              <rect x={X(2)} y={base - 120 * u} width={76} height={24 * u} fill={cor.vermF} stroke={cor.verm} strokeWidth={1.8} strokeDasharray="5 4" />
              <Tx x={X(2) + 38} y={base - 108 * u + 5} s={13} c={cor.verm}>
                -24
              </Tx>
            </>
          )}
          <Tx x={X(i) + 38} y={base - 14} s={18}>
            {n}
          </Tx>
          {i > 0 && (
            <>
              <Seta x1={X(i) - 94} y1={108} x2={X(i) - 8} y2={108} c={cor.verm} />
              <Pilula x={X(i) - 51} y={86} t={i === 1 ? "*1,20" : "*0,80"} />
            </>
          )}
          <Tx x={X(i) + 38} y={base + 18} s={13} f>
            {["começo", "20% de 100 = 20", "20% de 120 = 24"][i]}
          </Tx>
        </Et>
      ))}
      <Traco d={`M44 ${base - 100 * u}H520`} tr="5 4" e={1.3} c={cor.azul} />
      <Tx x={526} y={base - 100 * u + 5} a="start" s={13} c={cor.azul} f>
        100
      </Tx>
      <Traco d={`M44 ${base}H520`} e={2.2} />
      <Tx x={280} y={186} s={12.5} b={400} c={cor.cinza} f>
        a linha azul é o valor do começo: o último ficou embaixo dela
      </Tx>
    </Folha>
  );
}

/* ------------------------------ outras ------------------------------ */

/** Da posição para a linha e a coluna, com os três restos possíveis. */
export function LinhaColuna() {
  const p: [number, string, string, string, string][] = [
    [40, "40 ÷ 3 = 13, resto 1", "1ª coluna", "linha 13 + 1 = 14", "sobrou: entra na próxima"],
    [41, "41 ÷ 3 = 13, resto 2", "2ª coluna", "linha 13 + 1 = 14", "sobrou: entra na próxima"],
    [42, "42 ÷ 3 = 14, resto 0", "última coluna", "linha 14, sem somar", "não sobrou: já fechou"],
  ];
  return (
    <Folha h={186} t="Três vizinhas na mesma linha, com contas diferentes" n={["Com resto, a posição entrou em uma linha nova. O quociente conta as completas, e eu somo 1.", "Com resto zero, a posição **fechou** a linha do quociente. Se eu somar 1, vou parar na 15ª, que ainda nem começou."]} r="A posição 40 é a primeira da 14ª linha, a 41 é a segunda e a 42 é a última da mesma 14ª linha, com resto zero">
      {p.map(([n, c, col, lin, por], i) => {
        const x = 8 + i * 186;
        return (
          <Et key={n} n={i === 2 ? 2 : 1}>
            <rect x={x} y={8} width={172} height={170} rx={8} fill={i === 2 ? cor.marcaF : cor.papel} stroke={cor.borda} strokeWidth={1.2} />
            <Tx x={x + 86} y={30} s={14}>
              {c}
            </Tx>
            {[37, 38, 39, 40, 41, 42].map((k, j) => (
              <Caixa key={k} chata x={x + 36 + (j % 3) * 42} y={42 + Math.floor(j / 3) * 31} w={42} h={29} t={k} s={14} e={k === n ? "alvo" : j < 3 ? "clara" : "normal"} />
            ))}
            {["13ª", "14ª"].map((t, j) => (
              <Tx key={t} x={x + 30} y={61 + j * 31} a="end" s={12} b={400}>
                {t}
              </Tx>
            ))}
            <Tx x={x + 86} y={125} s={14}>
              {col}
            </Tx>
            <Tx x={x + 86} y={145} s={13} c={cor.verm}>
              {lin}
            </Tx>
            <Tx x={x + 86} y={165} s={12} b={400}>
              {por}
            </Tx>
          </Et>
        );
      })}
    </Folha>
  );
}

export function FaixasAlgarismos() {
  const f: [string, string, string, number, string][] = [
    ["1 a 9", "9 números de 1", "9 posições", 130, "até a 9ª"],
    ["10 a 99", "90 números de 2", "180 posições", 176, "até a 189ª"],
    ["100 a 999", "900 números de 3", "2.700 posições", 220, "até a 2.889ª"],
  ];
  let x = 17;
  return (
    <Folha h={166} t="Separo por tamanho antes de contar posição" n={["De 10 a 99 são 99 − 9 = 90 números, e cada um gasta 2 posições: 180. Com as 9 primeiras, a faixa vai até a 189ª.", "A 100ª passa da 9ª e não chega à 189ª. Tiro as 9 da primeira faixa: 100 − 9 = 91 posições dentro da faixa amarela.", "91 ÷ 2 = 45, resto 1. Passaram 45 números, do 10 ao 54, e o resto 1 é o **primeiro** algarismo do seguinte, 55: é o 5."]} r="De 1 a 9 são 9 posições; de 10 a 99 são 90 números e 180 posições; de 100 a 999 são 900 números e 2700 posições. A 100ª posição cai na faixa do meio">
      {f.map(([a, b, c, w, d], i) => {
        const x0 = x;
        x += w;
        return (
          <g key={a}>
            <Tx x={x0 + w / 2} y={20} s={15} f>
              {a}
            </Tx>
            <rect x={x0} y={32} width={w} height={62} fill={i === 1 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.7} />
            <Tx x={x0 + w / 2} y={57} s={13.5}>
              {b}
            </Tx>
            <Tx x={x0 + w / 2} y={79} s={13} b={400}>
              {c}
            </Tx>
            <Seta x1={x0 + w} y1={114} x2={x0 + w} y2={98} c={cor.azul} />
            <Tx x={x0 + w} y={130} a="end" s={13} c={cor.azul} f>
              {d}
            </Tx>
          </g>
        );
      })}
      <Et n={2}>
        <Seta x1={232} y1={142} x2={232} y2={98} c={cor.verm} />
        <Tx x={232} y={157} s={13} c={cor.verm} f>
          a 100ª cai aqui
        </Tx>
      </Et>
    </Folha>
  );
}

export function Desvio() {
  return (
    <Folha h={300} t="Todo resultado volta para a mesma pergunta" n={["O 22 é par: sai pelo caminho de cima e vira 11.", "O 11 volta para o começo e responde de novo. É ímpar, sai por baixo e vira 10.", "Sigo assim até onde a questão pedir. As caixas escuras são os ímpares, os únicos que perdem 1."]} r="Um teste: o número é par? Se sim, divide por 2. Se não, tira 1. O resultado volta para o teste. Saindo de 22: 11, 10, 5, 4, 2">
      <Caixa x={24} y={60} w={86} t="o termo" s={14.5} />
      <Seta x1={114} y1={80} x2={152} y2={80} />
      <path d="M222 36L290 80L222 124L154 80Z" fill={cor.sombra} transform="translate(2.6 2.8)" />
      <path d="M222 36L290 80L222 124L154 80Z" fill={cor.marca} stroke={cor.tinta} strokeWidth={1.8} strokeLinejoin="round" />
      <Tx x={222} y={86} s={17}>
        é par?
      </Tx>
      <Et n={1}>
        <Traco d="M256 58Q290 34 348 34" />
        <Seta x1={340} y1={34} x2={356} y2={34} />
        <Pilula x={302} y={38} t="sim" c={cor.verde} />
        <Pilula x={432} y={34} w={144} s={15} t="divide por 2" />
      </Et>
      <Et n={2}>
        <Traco d="M256 102Q290 126 348 126" />
        <Seta x1={340} y1={126} x2={356} y2={126} />
        <Pilula x={302} y={122} t="não" c={cor.verde} />
        <Pilula x={432} y={126} w={144} s={15} t="tira 1" />
        <Traco d="M508 34H530V152H67V112" c={cor.azul} tr="5 4" />
        <Traco d="M508 126H530" c={cor.azul} tr="5 4" />
        <Seta x1={67} y1={118} x2={67} y2={104} c={cor.azul} />
        <Tx x={300} y={157} s={12.5} c={cor.azul} f>
          o resultado vira o novo termo
        </Tx>
      </Et>
      <Fila t={[22, 11, 10, 5, 4, 2]} s={["÷2", "-1", "÷2", "-1", "÷2"]} es={[1, 2, 3, 3, 3]} y={212} escuras={[1, 3]} rev={{ 2: 2, 3: 3, 4: 3, 5: 3 }} />
    </Folha>
  );
}

/* ------------------------------ ciclos ------------------------------ */

export function VaiVolta() {
  return (
    <Folha h={176} t="O A e o D ficam nas viradas e aparecem uma vez só" n={["Escrevo até a fila voltar ao A **e** seguir para o B. Só aí tudo recomeçou.", "Vai: A, B, C, D. Volta: C, B. O D não se repete na virada, e o A já pertence ao bloco seguinte.", "O bloco tem 6. São 4 da ida e 4 da volta, menos as 2 pontas, que eu teria contado duas vezes."]} r="A B C D C B e de novo A B C D C B. O bloco tem 6 letras, porque o A e o D aparecem uma vez só em cada volta">
      <rect x={16} y={42} width={262} height={82} rx={8} fill={cor.claro} />
      <Fila t={["A", "B", "C", "D", "C", "B", "A", "B", "C", "D", "C", "B"]} x={20} y={50} w={36} g={8} fs={16.5} alvo={[0, 3, 6, 9]} />
      <Et n={2}>
        <Seta x1={26} y1={30} x2={176} y2={30} c={cor.verm} />
        <Pilula x={96} y={30} t="vai: 4" />
        <Seta x1={196} y1={30} x2={270} y2={30} c={cor.verm} />
        <Pilula x={230} y={30} t="volta: 2" />
      </Et>
      <Chave x1={20} x2={276} y={134} t="bloco de 6" />
      <Chave x1={284} x2={540} y={134} t="começa outro" />
    </Folha>
  );
}

export function BlocoCresce() {
  const l: (number | null)[] = [1, 2, 3, 4, null, 9, 10];
  const c = 27;
  return (
    <Folha h={262} t="Uma linha para cada bloco, com o total ao lado" n={["À direita eu vou somando os tamanhos: 1, 1 + 2, 1 + 2 + 3. O total diz em que @p{posição} cada bloco termina.", "O bloco do 9 termina na 45ª, que ainda não chega à 50ª. O do 10 vai até a 55ª e já passou.", "Então a 50ª está no bloco do 10: 50 − 45 = 5, a 5ª casa. Todas as casas desse bloco valem 10."]} r="Um 1, dois 2, três 3, quatro 4. Até o fim do bloco do 9 são 45 termos, e até o fim do bloco do 10 são 55. O 50º está no bloco do 10">
      <Tx x={84} y={18} a="end" s={12.5} b={400} f>
        o bloco
      </Tx>
      <Tx x={388} y={18} a="start" s={12.5} b={400} f>
        termina na posição
      </Tx>
      {l.map((n, i) => {
        const y = 28 + i * 33;
        if (n == null)
          return (
            <Tx key={i} x={230} y={y + 18} s={18} f>
              …
            </Tx>
          );
        return (
          <Et key={n} n={n > 8 ? 2 : 1}>
            <Tx x={84} y={y + 19} a="end" s={13.5} f>
              {`${n} ${n > 1 ? "vezes" : "vez"}`}
            </Tx>
            {Array.from({ length: n }, (_, k) => (
              <Caixa key={k} chata x={98 + k * c} y={y} w={c} h={c} t={n} s={13.5} e={n === 10 && k === 4 ? "alvo" : k === n - 1 ? "clara" : "normal"} />
            ))}
            <Tx x={388} y={y + 19} a="start" s={13.5} c={cor.azul} f>
              {n < 5 ? `${Array.from({ length: n }, (_, k) => k + 1).join(" + ")}${n > 1 ? ` = ${(n * (n + 1)) / 2}` : ""}` : `${(n * (n + 1)) / 2}${n === 9 ? ", ainda não é 50" : ", já passou de 50"}`}
            </Tx>
          </Et>
        );
      })}
    </Folha>
  );
}

const EFE = "M-13 20V-20H14V-11H-3V-3H9V6H-3V20Z";

export function GiraOuEspelha() {
  const p: [number, string, string, string][] = [
    [66, "", "a figura", "braços à direita"],
    [196, "rotate(90)", "girou 90°", "sentido horário"],
    [326, "rotate(180)", "girou 180°", "de ponta-cabeça"],
    [482, "scale(-1 1)", "espelhada", "braços à esquerda"],
  ];
  return (
    <Folha h={168} t="Rode o papel até a figura ficar em pé" n={["O ponto vermelho marca a ponta do braço comprido. Nos giros, ele roda junto com a haste.", "Rodando o papel, as três primeiras ficam iguais. A última fica em pé com os braços do outro lado: foi **espelhada**."]} r="A letra F girada 90 graus, girada 180 graus e espelhada. Só a espelhada tem os braços para a esquerda com a haste em pé">
      <Traco d="M405 12V156" c={cor.azul} e={2} tr="5 4" />
      <Tx x={398} y={24} a="end" s={12} b={400} c={cor.azul} f>
        gira
      </Tx>
      <Tx x={412} y={24} a="start" s={12} b={400} c={cor.azul} f>
        vira a folha
      </Tx>
      {p.map(([x, tr, a, b], i) => (
        <Et key={a} n={i === 3 ? 2 : 1}>
          <path d={EFE} transform={`translate(${x + 2.4} 74.6) scale(1.15) ${tr}`} fill={cor.sombra} />
          <g transform={`translate(${x} 72) scale(1.15) ${tr}`}>
            <path d={EFE} fill={i === 3 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.6} strokeLinejoin="round" />
            <circle cx={10} cy={-15.5} r={2.8} fill={cor.verm} />
          </g>
          {(i === 1 || i === 2) && (
            <>
              <path d={i === 1 ? `M${x - 4} 40A32 32 0 0 1 ${x + 27} 58` : `M${x + 4} 40A32 32 0 0 1 ${x + 8} 104`} fill="none" stroke={cor.verm} strokeWidth={1.6} strokeDasharray="4 3" />
              <path d={i === 1 ? `M${x + 29} 64l-6 -6l7 -2z` : `M${x + 1} 105l7 -5l1.6 7z`} fill={cor.verm} />
            </>
          )}
          <Tx x={x} y={128} s={14} f>
            {a}
          </Tx>
          <Tx x={x} y={147} s={12.5} b={400} f>
            {b}
          </Tx>
        </Et>
      ))}
    </Folha>
  );
}

/** A mesma posição lida pelo quociente e pelo resto. */
export function QuocienteResto() {
  const c: NomeForma[] = ["tri", "cir", "qua", "los"];
  return (
    <Folha h={186} t="Uma divisão, duas respostas" n={["O **quociente** conta blocos completos. Eu uso quando a pergunta é “quantas vezes o bloco apareceu” ou “em que linha está”.", "O **resto** anda dentro do bloco seguinte: 1ª figura, 2ª figura. Resto 2 parou na segunda, o círculo."]} r="50 dividido por 4 dá 12 e resto 2. O 12 diz quantos blocos passaram. O resto 2 diz qual figura do bloco é">
      <Tx x={110} y={42} s={24} f>
        50 ÷ 4 =
      </Tx>
      <Caixa x={176} y={14} w={54} h={42} t={12} s={24} e="clara" />
      <Tx x={278} y={42} s={24} f>
        resto
      </Tx>
      <Caixa x={322} y={14} w={42} h={42} t={2} s={24} e="alvo" />
      <Et n={1}>
        <Seta x1={196} y1={62} x2={150} y2={90} c={cor.azul} />
        {[0, 1, 2, 3, 4].map((k) => (
          <g key={k}>
            {k === 3 ? (
              <Tx x={36 + k * 46} y={118} s={18} f>
                …
              </Tx>
            ) : (
              <>
                <rect x={14 + k * 46} y={98} width={40} height={28} rx={4} fill={cor.azulF} stroke={cor.azul} strokeWidth={1.5} />
                <Tx x={34 + k * 46} y={117} s={13} c={cor.azul}>
                  {["1º", "2º", "3º", "", "12º"][k]}
                </Tx>
              </>
            )}
          </g>
        ))}
        <Tx x={126} y={148} s={14} c={cor.azul} f>
          quantos blocos passaram
        </Tx>
        <Tx x={126} y={168} s={12.5} b={400} f>
          serve para contar
        </Tx>
      </Et>
      <Et n={2}>
        <Seta x1={366} y1={60} x2={392} y2={76} c={cor.verm} />
        {c.map((n, i) => (
          <g key={n}>
            <rect x={334 + i * 44} y={96} width={44} height={36} fill={i === 1 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.5} />
            <Forma n={n} x={356 + i * 44} y={114} r={10} />
          </g>
        ))}
        <Arco x1={340} x2={354} y={92} h={6} />
        <Arco x1={360} x2={398} y={92} h={9} />
        <Tx x={422} y={152} s={14} c={cor.verm} f>
          qual figura do bloco é
        </Tx>
        <Tx x={422} y={171} s={12.5} b={400} f>
          serve para localizar
        </Tx>
      </Et>
    </Folha>
  );
}

/* ------------------------------ questões de outros cargos ------------------------------ */

export function DezQuinzeDois() {
  const L = [1, 2, 3, 4, 5, 6].map((k) => [10 * k, 10 * k + 5, 2 ** k]);
  return (
    <Folha h={238} t="Duas colunas somam 10, a terceira dobra" n={["O número pequeno volta de 3 em 3. Em linhas de 3, cada coluna mostra a própria regra: PA, PA e PG.", "Vizinhos na sequência são a 2ª e a 3ª coluna da **mesma linha**. Em vermelho está a distância entre eles.", "Ela sobe e depois despenca, pois a PG começa atrás e dispara. Na 6ª linha, 65 e 64: distância 1."]} r="Linhas de 3: a primeira e a segunda colunas somam 10, a terceira dobra. As distâncias entre a 2ª e a 3ª colunas são 13, 21, 27, 29, 23 e 1. Na 6ª linha estão 60, 65 e 64">
      {["+10", "+10", "*2"].map((t, k) => (
        <Pilula key={k} x={162 + k * 66} y={17} t={t} />
      ))}
      {L.map((l, i) => {
        const y = 32 + i * 33;
        return (
          <g key={i}>
            <Tx x={114} y={y + 20} a="end" s={13} b={400} f>
              {`${i + 1}ª linha`}
            </Tx>
            {l.map((t, k) => (
              <Caixa key={k} chata x={129 + k * 66} y={y} w={66} h={30} t={t} s={15} e={i === 5 && k > 0 ? "alvo" : "normal"} />
            ))}
            <Et n={i === 5 ? 3 : 2}>
              <Tx x={346} y={y + 20} a="start" s={13.5} c={cor.verm} b={i === 5 ? 600 : 400} f>
                {`${l[1]} - ${l[2]} = ${l[1] - l[2]}`}
              </Tx>
              {i === 5 && <Visto x={446} y={y + 15} ok />}
            </Et>
          </g>
        );
      })}
    </Folha>
  );
}

export function FatoresEmPA() {
  const f = ["*1", "*1,5", "*2", "*2,5", "*3"];
  const x = (i: number) => 16 + i * 97;
  const m = (i: number) => x(i) + 70.5;
  return (
    <Folha h={192} t="Os multiplicadores também andam em fila" n={["Divido cada termo pelo anterior e escrevo o resultado no arco: 4 ÷ 4 = 1, 6 ÷ 4 = 1,5, 12 ÷ 6 = 2.", "Agora eu leio só os arcos vermelhos: 1; 1,5; 2; 2,5; 3. É uma PA de razão 0,5, e o próximo multiplicador é @r{3,5}."]} r="4, 4, 6, 12, 30, 90: os multiplicadores são 1, 1 e meio, 2, 2 e meio e 3, que crescem de meio em meio">
      <Fila t={[4, 4, 6, 12, 30, 90]} s={f} x={x(0)} y={108} w={44} g={53} />
      <Et n={2}>
        {[0, 1, 2, 3].map((i) => (
          <Arco key={i} x1={m(i) + 5} x2={m(i + 1) - 5} y={64} h={19} t="+0,5" c={cor.tinta} />
        ))}
        <Tx x={6} y={20} a="start" s={12.5} b={400} f>
          a regra dos multiplicadores
        </Tx>
      </Et>
    </Folha>
  );
}

export function FatoresInteiros() {
  const m = (i: number) => 50 + i * 88 + 66;
  return (
    <Folha h={192} t="Quando dispara, eu escrevo as divisões" n={["No arco vai quanto o termo da esquerda foi multiplicado: 4 ÷ 2 = 2, 12 ÷ 4 = 3, 48 ÷ 12 = 4, 240 ÷ 48 = 5.", "Os multiplicadores sobem de 1 em 1. O próximo é @r{6}.", "240 * 6 = 1.440. Perceba que o 6 multiplica o termo, e não o multiplicador anterior."]} r="2, 4, 12, 48, 240: os multiplicadores são 2, 3, 4 e 5, que crescem de 1 em 1. O próximo é vezes 6, e dá 1440">
      <Fila t={[2, 4, 12, 48, 240, "1.440"]} s={["*2", "*3", "*4", "*5", "*6"]} es={[1, 1, 1, 1, 3]} x={46} y={108} w={52} g={36} fs={16} alvo={[5]} rev={{ 5: 3 }} />
      <Et n={2}>
        {[0, 1, 2, 3].map((i) => (
          <Arco key={i} x1={m(i) + 5} x2={m(i + 1) - 5} y={64} h={18} t="+1" c={cor.tinta} />
        ))}
        <Tx x={6} y={20} a="start" s={12.5} b={400} f>
          a regra dos multiplicadores
        </Tx>
      </Et>
    </Folha>
  );
}
