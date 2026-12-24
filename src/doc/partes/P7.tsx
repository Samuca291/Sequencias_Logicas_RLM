import { emblemas } from "../emblemas";
import { QCadeias, QCruz, QDezenas, QDoisDoze, QFatores, QLadoArea, QLetraNumero, QMalha, QMarcas, QMenosTres, QOnzeMil, QPaComPg, QParaTras, QPaus, QPorDez, QPuloDaLinha, QSaltosVinte, QSomaFixa, QTransparencias, QVinte } from "../questoesNovas";
import { Arco, Caixa, Chave, Colunas, Et, Fila, Folha, Pilula, Pos, Seta, Traco, Tx, cor } from "../svg";
import { Conta, Fig, Mudou, P, Parte, Questao, Resposta, Sec, Trechos } from "../texto";
import { DoisNiveis } from "./P4";

/* ---------------------------- figuras ---------------------------- */

function Algarismos() {
  const a = [1, 4, 7, 10, 13, 16];
  let x = 74;
  let p = 0;
  return (
    <Folha h={194} t="B pega cada número de A e separa os algarismos" n={["Os três primeiros têm um algarismo só: ocupam **uma** posição em B cada um.", "Do 10 em diante, cada número de A gasta **duas** posições em B. O 10 vira 1 e 0, nas posições 4 e 5.", "Por isso o 4º número de A não está na 4ª posição de B. Eu conto posições por tamanho, e não por número."]} r="Os números 1, 4, 7, 10, 13 e 16 de A viram os algarismos 1, 4, 7, 1, 0, 1, 3, 1, 6 em B">
      <Tx x={40} y={43} s={19} f>
        A
      </Tx>
      <Tx x={40} y={133} s={19} f>
        B
      </Tx>
      {a.map((n) => {
        const d = String(n).split("");
        const x0 = x;
        const w = d.length * 42 + (d.length - 1) * 5;
        x += w + 14;
        return (
          <Et key={n} n={d.length}>
            <Caixa x={x0} y={16} w={w} t={n} s={18} />
            {d.map((c, i) => {
              const cx = x0 + i * 47 + 21;
              p += 1;
              return (
                <g key={i}>
                  <Seta x1={cx} y1={62} x2={cx} y2={102} c={cor.verm} />
                  <Caixa x={cx - 21} y={106} w={42} t={c} s={18} e={d.length > 1 ? "alvo" : "normal"} />
                  <Pos x={cx} y={168} n={p} />
                </g>
              );
            })}
          </Et>
        );
      })}
    </Folha>
  );
}

function Fatias() {
  const f: [string, string, string, number, boolean][] = [
    ["1 algarismo", "3", "3 números", 78, false],
    ["2 algarismos: 10 a 97", "60 posições", "30 números de 2", 200, false],
    ["3 algarismos: do 100 em diante", "faltam 182 posições", "182 ÷ 3 = 60, resto 2", 276, true],
  ];
  let x = 3;
  return (
    <Folha h={128} t="Reparto as posições de B por tamanho de número" n={["Junto as duas primeiras fatias: 3 + 60 = 63 posições já gastas.", "O que falta eu divido por 3, que é o tamanho dos números da última fatia. O quociente conta números inteiros e o resto diz **qual algarismo** do seguinte."]} r="Posições de B: 3 de um algarismo, 60 de dois algarismos e 182 de três algarismos">
      {f.map(([a, b, c, w, m], i) => {
        const x0 = x;
        x += w;
        return (
          <Et key={a} n={i === 2 ? 2 : 1}>
            <rect x={x0} y={34} width={w} height={58} fill={m ? cor.marca : i ? cor.claro : cor.papel} stroke={cor.tinta} strokeWidth={1.7} />
            <Tx x={x0 + w / 2} y={60} s={14.5}>
              {b}
            </Tx>
            <Tx x={x0 + w / 2} y={81} s={12.5} b={400}>
              {c}
            </Tx>
            <Tx x={x0 + w / 2} y={24} s={12.5} f>
              {a}
            </Tx>
          </Et>
        );
      })}
      <Traco d="M281 98v10" c={cor.azul} e={1.8} />
      <Tx x={281} y={122} s={13} c={cor.azul} f>
        até a 63ª
      </Tx>
    </Folha>
  );
}

function TresColunas() {
  const L: (null | [string, string[], string])[] = [
    ["1ª linha", ["200", "207", "209"], "1, 2, 3"],
    ["2ª linha", ["198", "205", "207"], "4, 5, 6"],
    ["3ª linha", ["196", "203", "205"], "7, 8, 9"],
    null,
    ["100ª linha", ["2", "9", "11"], "298, 299, 300"],
    ["101ª linha", ["0", "7", "9"], "301, 302, 303"],
  ];
  return (
    <Folha h={240} t="Só a coluna dos pares passa pelo zero" n={["Leio cada coluna de cima para baixo: 200, 198, 196. As três descem @r{2} por linha.", "207 e 209 são ímpares e nunca param no 0. A 1ª coluna sai do 200 e precisa de 200 ÷ 2 = 100 pulos: linha 101.", "Cem linhas completas gastam 300 posições. O zero abre a linha seguinte: @p{301ª}."]} r="A sequência em linhas de 3. Cada coluna desce 2. O zero abre a 101ª linha, na posição 301">
      {[0, 1, 2].map((k) => (
        <Pilula key={k} x={212 + k * 66} y={17} t="-2" />
      ))}
      <Tx x={394} y={22} a="start" s={13} c={cor.azul} f>
        posições
      </Tx>
      {L.map((l, i) => {
        const y = 32 + i * 34;
        if (!l)
          return (
            <Tx key={i} x={278} y={y + 18} s={18} f>
              …
            </Tx>
          );
        return (
          <Et key={i} n={i > 3 ? 2 : 1}>
            <Tx x={164} y={y + 21} a="end" s={13} b={400} f>
              {l[0]}
            </Tx>
            {l[1].map((t, k) => (
              <Caixa key={k} chata x={179 + k * 66} y={y} w={66} h={31} t={t} s={15.5} e={t === "0" ? "alvo" : k === 0 ? "clara" : "normal"} />
            ))}
            <Tx x={394} y={y + 21} a="start" s={13} c={cor.azul} f>
              {l[2]}
            </Tx>
          </Et>
        );
      })}
    </Folha>
  );
}

function VinteOito() {
  const de: [string, string][] = [
    ["4/7", "*4"],
    ["23/28", "*1"],
    ["15/14", "*2"],
    ["37/28", "*1"],
    ["11/7", "*4"],
  ];
  const cx = (i: number) => 130 + i * 92;
  return (
    <Folha h={210} t="Com o mesmo denominador, a PA aparece" n={["Denominadores 7, 28, 14, 28, 7: todos cabem no 28. Multiplico em cima e embaixo pelo **mesmo** número: 4/7 vira 16/28.", "Agora eu leio só os de cima: 16, 23, 30, 37, 44. Sobem @r{7} por vez."]} r="As frações com denominador 28 têm numeradores 16, 23, 30, 37 e 44, que crescem de 7 em 7">
      {de.map(([t, f], i) => (
        <g key={t}>
          <Caixa x={cx(i) - 29} y={8} w={58} h={34} t={t} s={15.5} e="clara" />
          <Seta x1={cx(i)} y1={46} x2={cx(i)} y2={92} />
          <Tx x={cx(i)} y={70} s={12.5} b={400} f>
            {f}
          </Tx>
        </g>
      ))}
      <Et n={2}>
        {[0, 1, 2, 3].map((i) => (
          <Arco key={i} x1={cx(i) + 6} x2={cx(i + 1) - 6} y={140} h={17} t="+7" baixo />
        ))}
      </Et>
      <Fila t={["16/28", "23/28", "30/28", "37/28", "44/28"]} x={101} y={96} w={58} g={34} fs={15} pos={false} />
      {[1, 2, 3, 4, 5].map((n, i) => (
        <Pos key={n} x={cx(i)} y={191} n={n} />
      ))}
      <Tx x={84} y={30} a="end" s={12.5} b={400} f>
        dadas
      </Tx>
      <Tx x={84} y={121} a="end" s={12.5} b={400} f>
        em 28 avos
      </Tx>
    </Folha>
  );
}

function PertoDeZero() {
  const v = [11, 7, 3, -1, -5];
  const base = 126;
  return (
    <Folha h={240} t="Mais perto de zero, dos dois lados" n={["Com 24 pulos a diferença é 3, ainda positiva. Um pulo a mais e ela vira −1: atravessou.", "“Menor diferença” é o menor **tamanho**, sem olhar o sinal. Comparo 3, 1 e 5: o menor é 1, na @p{26ª}.", "Quem para no último positivo marca 25. O vizinho do outro lado do zero sempre precisa ser testado."]} r="Diferenças nas posições 23 a 27: 11, 7, 3, menos 1 e menos 5. A mais perto de zero está na 26ª">
      <rect x={60} y={base} width={472} height={66} fill={cor.azulF} opacity={0.7} />
      <Colunas v={v} x={96} base={base} w={44} g={46} u={9} fs={16} cores={(i) => (i === 3 ? cor.marca : cor.papel)} />
      <Traco d={`M60 ${base}H532`} e={2.6} />
      <Tx x={54} y={base + 5} a="end" s={14} f>
        zero
      </Tx>
      <Et n={2}>
        {[
          [2, "tamanho 3"],
          [3, "tamanho 1"],
          [4, "tamanho 5"],
        ].map(([i, t]) => (
          <Tx key={t} x={118 + +i * 90} y={232} s={12} b={i === 3 ? 600 : 400} c={cor.verm} f>
            {t}
          </Tx>
        ))}
      </Et>
      {v.map((_, i) => (
        <Pos key={i} x={118 + i * 90} y={208} n={23 + i} cheio={i === 3} />
      ))}
    </Folha>
  );
}

/** Bloco cinza que dá a volta: direita, por cima voltando, esquerda, por baixo indo. */
function Volta({ n, k, x, y, c = 17 }: { n: number; k: number; x: number; y: number; c?: number }) {
  const L = "ABCDEFGHI";
  let bx: number;
  let by: number;
  if (k === 1) [bx, by] = [n, 0];
  else if (k <= n + 1) [bx, by] = [n + 1 - k, -1];
  else if (k === n + 2) [bx, by] = [-1, 0];
  else [bx, by] = [k - n - 3, 1];
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <Caixa key={i} chata x={x + i * c} y={y} w={c} h={c} t={L[i]} s={c * 0.72} />
      ))}
      <rect x={x + bx * c} y={y + by * c} width={c} height={c} fill="#7d8494" stroke={cor.tinta} strokeWidth={1.7} />
    </g>
  );
}

function BlocosCinza() {
  const l1: [number, number][] = [[1, 1], [1, 2], [1, 3], [1, 4], [2, 1], [2, 2], [2, 3], [2, 4]];
  const l2: [number, number][] = [[2, 5], [2, 6], [3, 1], [3, 2], [3, 3], [3, 4]];
  return (
    <Folha h={252} lisa r="As 14 primeiras figuras: um bloco cinza dando a volta em A, depois em AB, depois em ABC">
      {l1.map(([n, k], i) => (
        <g key={i}>
          <Volta n={n} k={k} x={22 + i * 69} y={34} />
          <Tx x={22 + i * 69 + (n * 17) / 2} y={86} s={12} b={400}>
            {`${i + 1}ª`}
          </Tx>
        </g>
      ))}
      {l2.map(([n, k], i) => (
        <g key={i}>
          <Volta n={n} k={k} x={22 + i * 90} y={134} />
          <Tx x={22 + i * 90 + (n * 17) / 2} y={186} s={12} b={400}>
            {`${i + 9}ª`}
          </Tx>
        </g>
      ))}
      <Tx x={2} y={221} a="start" s={13} b={400}>
        Figura pedida:
      </Tx>
      <Volta n={9} k={14} x={112} y={207} />
    </Folha>
  );
}

function CaminhoCinza() {
  const c = 41;
  const x0 = 96;
  const y0 = 66;
  const cel = (a: number, b: number, t: number) => (
    <g key={t}>
      <rect x={x0 + a * c} y={y0 + b * c} width={c} height={c} fill={t === 14 ? cor.marca : t > 14 ? cor.papel : cor.azulF} stroke={t === 14 ? cor.tinta : cor.cinza} strokeWidth={t === 14 ? 2.2 : 1} strokeDasharray={t === 14 ? undefined : "4 3"} />
      <Tx x={x0 + a * c + c / 2} y={y0 + b * c + 26} s={16} c={t === 14 ? cor.tinta : cor.azul}>
        {t}
      </Tx>
    </g>
  );
  return (
    <Folha h={194} t="Numero o caminho do bloco em volta das 9 letras" n={["Começo à direita do I, como em todas as voltas anteriores, e sigo por cima, da direita para a esquerda: 2 a 10.", "Passo pela esquerda, 11, e volto por baixo: 12 embaixo do A, 13 do B, **14 do C**. É a figura pedida.", "Antes desta volta passaram 88 figuras: 88 + 14 = @p{102}."]} r="Ordem do bloco cinza em volta de nove letras: 1 à direita, 2 a 10 por cima, 11 à esquerda, 12 a 20 por baixo. Embaixo do C é a 14ª">
      {[..."ABCDEFGHI"].map((l, i) => (
        <Caixa key={l} chata x={x0 + i * c} y={y0} w={c} h={c} t={l} s={18} e="normal" />
      ))}
      <Et n={1}>
        {cel(9, 0, 1)}
        {Array.from({ length: 9 }, (_, i) => cel(8 - i, -1, i + 2))}
        <Seta x1={458} y1={13} x2={104} y2={13} c={cor.verm} />
      </Et>
      <Et n={2}>
        {cel(-1, 0, 11)}
        {Array.from({ length: 9 }, (_, i) => cel(i, 1, i + 12))}
        <Seta x1={104} y1={162} x2={214} y2={162} c={cor.verm} />
        <Tx x={224} y={167} a="start" s={13} c={cor.verm} f>
          parou embaixo do C
        </Tx>
      </Et>
    </Folha>
  );
}

function VinteCincoQuatro() {
  const L: (null | [string, string, string, string])[] = [
    ["1ª linha", "20", "5", "4"],
    ["2ª linha", "40", "10", "8"],
    ["3ª linha", "60", "15", "12"],
    null,
    ["9ª linha", "180", "K", "L"],
    null,
    ["13ª linha", "260", "M", "N"],
  ];
  return (
    <Folha h={248} t="O número dado diz a linha das letras" n={["Cada coluna é uma tabuada: a do 20, a do 5 e a do 4. O número da **linha** é quanto eu multiplico.", "180 ÷ 20 = 9: K e L estão na 9ª linha. K = 5 * 9 = 45 e L = 4 * 9 = 36.", "260 ÷ 20 = 13: M = 5 * 13 = 65 e N = 4 * 13 = 52. Não precisei contar posição nenhuma."]} r="Linhas de 3: a primeira coluna soma 20, a segunda soma 5 e a terceira soma 4. O 180 está na 9ª linha e o 260 na 13ª">
      {["+20", "+5", "+4"].map((t, k) => (
        <Pilula key={t} x={212 + k * 66} y={16} t={t} />
      ))}
      {L.map((l, i) => {
        const y = 30 + i * 30.5;
        return l ? (
          <Et key={i} n={i === 6 ? 3 : i === 4 ? 2 : 1}>
            <Tx x={164} y={y + 19} a="end" s={13} b={400} f>
              {l[0]}
            </Tx>
            {l.slice(1).map((t, k) => (
              <Caixa key={k} chata x={179 + k * 66} y={y} w={66} h={28} t={t} s={15} e={/[KLMN]/.test(t) ? "alvo" : k === 0 ? "clara" : "normal"} />
            ))}
            {i > 3 && (
              <Tx x={390} y={y + 19} a="start" s={13} c={cor.verm} f>
                {i === 4 ? "180 ÷ 20 = 9" : "260 ÷ 20 = 13"}
              </Tx>
            )}
          </Et>
        ) : (
          <Tx key={i} x={278} y={y + 16} s={17} f>
            …
          </Tx>
        );
      })}
    </Folha>
  );
}

function DuasLinhas2021() {
  const v = [45, 42, 40, 39, 39, 40, 42, 45, 49, 54, 60];
  const s = ["-3", "-2", "-1", "0", "+1", "+2", "+3", "+4", "+5", "+6"];
  const cx = (i: number) => 28 + i * 50.4;
  return (
    <Folha h={222} t="Resolvo uma fila e ganho a outra de graça" n={["Fila branca, posições ímpares: os pulos sobem de 1 em 1, −3, −2, −1, 0, +1. Continuo a mesma escada até onde preciso.", "Fila escura, posições pares: comparo com a de cima. 45 e 41, 42 e 38: sempre @r{4 a menos}."]} r="Fila das posições ímpares: 45, 42, 40, 39, 39, 40, 42, 45, 49, 54, 60. Fila das pares: cada um é 4 a menos">
      <Fila t={v} s={s} x={9} y={42} w={38} g={12.4} fs={16} pos={false} alvo={[10]} ha={18} sfs={12} />
      {v.map((n, i) => (
        <g key={i}>
          <Et n={2}>
            <Seta x1={cx(i)} y1={86} x2={cx(i)} y2={118} c={cor.verm} />
            {i % 2 === 0 && <Pilula x={cx(i)} y={99} t="-4" s={11.5} />}
            <Caixa x={cx(i) - 19} y={122} w={38} h={38} t={n - 4} s={16} e="escura" />
          </Et>
          <Tx x={cx(i)} y={185} s={13} c={cor.azul} f>
            {`${i + 1}º`}
          </Tx>
        </g>
      ))}
      <Tx x={280} y={210} s={12.5} b={400} f>
        o número azul é o lugar dentro de cada fila, e não a posição na sequência
      </Tx>
    </Folha>
  );
}

export function Pares({ h, r, t, n }: { h: ([string, number | string, string, number | string, boolean?, boolean?] | null)[]; r: string; t: string; n: string[] }) {
  const w = 560 / h.length;
  const salto = h.indexOf(null);
  return (
    <Folha h={176} r={r} t={t} n={n}>
      {h.map((c, i) => {
        const x = w * i + w / 2;
        return c ? (
          <Et key={i} n={i > salto ? n.length : 1}>
            <Tx x={x} y={20} s={13.5} f>
              {c[0]}
            </Tx>
            <Caixa x={x - 29} y={32} w={58} h={38} t={c[1]} s={String(c[1]).length > 6 ? 13 : 16} e={c[4] ? "alvo" : "normal"} />
            <Et n={n.length > 2 ? 2 : 1}>
              <Seta x1={x} y1={75} x2={x} y2={120} c={cor.verm} />
              <Pilula x={x} y={94} t={c[2]} />
              <Caixa x={x - 29} y={124} w={58} h={38} t={c[3]} s={String(c[3]).length > 5 ? 15 : 16} e={c[5] ? "alvo" : "escura"} />
            </Et>
          </Et>
        ) : (
          <Tx key={i} x={x} y={101} s={20} f>
            …
          </Tx>
        );
      })}
    </Folha>
  );
}

function PorSeis() {
  return (
    <Folha h={262} t="Cada termo responde de novo: dá para dividir por 6?" n={["1.851 é ímpar: não dá, tira 1. O 1.850 é par, porém 1 + 8 + 5 + 0 = 14 não é múltiplo de 3: tira 1 de novo.", "1.848 é par e soma 21: dá. 1.848 ÷ 6 = 308. O 307 desce um e vira 306, que também dá: 306 ÷ 6 = 51.", "Sigo até a @p{21ª}, sem pular posição, pois o teste não tem ciclo. O antepenúltimo é a 19ª, **49**, e o último é **8**."]} r="De 1851 na 10ª posição até 8 na 21ª: tira 1 enquanto não dá para dividir por 6; quando dá, divide">
      <Fila t={[1851, 1850, 1849, 1848, 308, 307]} s={["-1", "-1", "-1", "÷6", "-1"]} es={[1, 1, 1, 2, 2]} pos={[10, 11, 12, 13, 14, 15]} w={54} g={33} x={10} fs={16} y={44} />
      <Et n={2}>
        <Traco d="M504 64H534V146H37V168" c={cor.verm} e={1.8} />
        <Seta x1={37} y1={160} x2={37} y2={174} c={cor.verm} />
        <Pilula x={286} y={146} t="-1, e segue embaixo" />
      </Et>
      <Fila t={[306, 51, 50, 49, 48, 8]} s={["÷6", "-1", "-1", "-1", "÷6"]} es={[2, 3, 3, 3, 3]} pos={[16, 17, 18, 19, 20, 21]} w={54} g={33} x={10} y={186} fs={16} alvo={[3, 5]} ha={14} />
    </Folha>
  );
}

function ParesDeBlocos() {
  const L: (null | [string, string, string, string])[] = [
    ["1º par", "ABCDE", "EDCB", "1 a 9"],
    ["2º par", "BCDEA", "AEDC", "10 a 18"],
    ["3º par", "CDEAB", "BAED", "19 a 27"],
    null,
    ["6º par", "ABCDE", "EDCB", "46 a 54"],
    ["7º par", "BCDEA", "AEDC", "55 a 63"],
  ];
  return (
    <Folha h={236} t="Um bloco que vai, um bloco que volta" n={["Junto dois blocos em um **par**: 5 letras indo e 4 voltando. São 9 posições por linha.", "Cada par abre uma letra adiante: A, B, C, D, E. No 6º par volta a abrir em A.", "60 ÷ 9 = 6, resto 6: o 60º é o 6º do 7º par. Ele abre em B, e o pedaço amarelo vai da 60ª à 63ª: **A, E, D, C**."]} r="Cada par tem um bloco de 5 letras e um de 4. O 7º par ocupa as posições 55 a 63, e as quatro últimas são A, E, D, C">
      <Seta x1={114} y1={18} x2={278} y2={18} c={cor.verm} />
      <Pilula x={196} y={18} t="vai: 5" />
      <Seta x1={300} y1={18} x2={430} y2={18} c={cor.verm} />
      <Pilula x={364} y={18} t="volta: 4" />
      <Tx x={450} y={23} a="start" s={13} c={cor.azul} f>
        posições
      </Tx>
      {L.map((l, i) => {
        const y = 34 + i * 33;
        if (!l)
          return (
            <Tx key={i} x={272} y={y + 18} s={18} f>
              …
            </Tx>
          );
        return (
          <Et key={i} n={i > 3 ? 3 : i ? 2 : 1}>
            <Tx x={96} y={y + 20} a="end" s={13} b={400} f>
              {l[0]}
            </Tx>
            {[...l[1]].map((t, k) => (
              <Caixa key={`a${k}`} chata x={110 + k * 35} y={y} w={35} h={30} t={t} s={15} e={k === 0 ? "clara" : "normal"} />
            ))}
            {[...l[2]].map((t, k) => (
              <Caixa key={`b${k}`} chata x={296 + k * 35} y={y} w={35} h={30} t={t} s={15} e={i === 5 ? "alvo" : "normal"} />
            ))}
            <Tx x={450} y={y + 20} a="start" s={13} c={cor.azul} f>
              {l[3]}
            </Tx>
          </Et>
        );
      })}
    </Folha>
  );
}

function Quinze() {
  const s = "JKLNJKMNJLMNKLM";
  return (
    <Folha h={138} t="O J K volta cedo, o J K L N só na 16ª" n={["Marco o começo: J K L N. O J K da 5ª posição é seguido de **M**, então ali o bloco não recomeçou.", "Depois da 15ª letra vem J K L N inteiro. O bloco tem 15, e nele o M aparece 3 vezes: nas posições 7, 11 e 15."]} r="O bloco de 15 letras: J K L, N J K, M N J, L M N, K L M. A letra M aparece 3 vezes">
      <Et n={1}>
        <path d="M10 28V18H150V28M154 28V18H258V28" fill="none" stroke={cor.verm} strokeWidth={1.7} />
        <Pilula x={80} y={17} t="J K L N" s={12.5} />
        <Pilula x={206} y={17} t="J K M: não" s={12.5} />
      </Et>
      {[...s].map((l, i) => (
        <g key={i}>
          <Caixa chata x={10 + i * 36} y={32} w={36} h={38} t={l} s={17} e={l === "M" ? "alvo" : "normal"} />
          <Tx x={28 + i * 36} y={88} s={12.5} c={cor.azul} f>
            {i + 1}
          </Tx>
        </g>
      ))}
      <Et n={2}>
        <Chave x1={10} x2={550} y={100} t="bloco de 15: depois dele vem J K L N de novo" />
      </Et>
    </Folha>
  );
}

const V7 = Array.from({ length: 7 }, (_, i) => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / 7;
  return [Math.cos(a), Math.sin(a), a];
});

function Hepta({ x, y, R, e, c, dentro = true }: { x: number; y: number; R: number; e: number[]; c: number[]; dentro?: boolean }) {
  const seta = (v: number, cheia: boolean, longe = 0, k = "") => {
    const [cx, cy, a] = V7[v];
    const d = R + 13 + longe;
    return (
      <path
        key={k}
        transform={`translate(${x + cx * d} ${y + cy * d}) rotate(${(a * 180) / Math.PI + 180})`}
        d="M9 0L0 -7V-3.4H-8V3.4H0V7Z"
        fill={cheia ? cor.tinta : cor.papel}
        stroke={cor.tinta}
        strokeWidth={1.3}
      />
    );
  };
  return (
    <g>
      <path d={"M" + V7.map(([a, b]) => `${(x + a * R).toFixed(1)} ${(y + b * R).toFixed(1)}`).join("L") + "Z"} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.7} strokeLinejoin="round" />
      {dentro && <path transform={`translate(${x} ${y - R * 0.45})`} d="M0 -9L9 0H4.5V8H-4.5V0H-9Z" fill={cor.papel} stroke={cor.tinta} strokeWidth={1.2} />}
      {e.map((v, i) => seta(v, true, 0, `e${i}`))}
      {c.map((v, i) => seta(v, false, e.includes(v) ? 18 : 0, `c${i}`))}
    </g>
  );
}

function SeteHeptagonos() {
  return (
    <Folha h={136} lisa r="Sete heptágonos. A seta escura anda um vértice no sentido horário a cada figura, e a seta clara anda um vértice no sentido anti-horário">
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <g key={i}>
          <Hepta x={42 + i * 79} y={74} R={24} e={[i]} c={[(7 - i) % 7]} />
          <Tx x={42 + i * 79} y={129} s={12} b={400}>
            {`${i + 1}ª`}
          </Tx>
        </g>
      ))}
    </Folha>
  );
}

function Sobrepostos() {
  const it: [string, string, number][] = [
    ["10º", "igual à 3ª", 2],
    ["18º", "igual à 4ª", 3],
    ["42º", "igual à 7ª", 6],
  ];
  return (
    <Folha h={176} t="Seis setas em sete vértices" n={["Cada figura traz duas setas, uma escura e uma clara. São 3 figuras, então 6 setas.", "Passo todas para um heptágono só. Se cada uma cai em um vértice diferente, sobra exatamente um: o do **topo**."]} r="As figuras 3, 4 e 7 lado a lado e sobrepostas. Só o vértice de cima fica sem seta">
      {it.map(([a, b, i], k) => (
        <g key={a}>
          <Hepta x={58 + k * 126} y={78} R={31} e={[i]} c={[(7 - i) % 7]} />
          <Tx x={58 + k * 126} y={148} s={13.5} f>
            {a}
          </Tx>
          <Tx x={58 + k * 126} y={166} s={12.5} b={400} f>
            {b}
          </Tx>
          {k < 2 && (
            <Tx x={121 + k * 126} y={84} s={20} f>
              +
            </Tx>
          )}
        </g>
      ))}
      <Tx x={376} y={84} s={20} f>
        =
      </Tx>
      <Et n={2}>
        <Hepta x={470} y={88} R={43} e={[2, 3, 6]} c={[5, 4, 1]} />
        <circle cx={470} cy={45} r={9.5} fill={cor.marca} stroke={cor.tinta} strokeWidth={1.8} />
        <Tx x={470} y={26} s={13.5} f>
          nenhuma seta
        </Tx>
        <Tx x={470} y={166} s={13.5} f>
          os três juntos
        </Tx>
      </Et>
    </Folha>
  );
}

/** As cinco vogais e o resto por 5 de cada uma. */
function Vogais() {
  const u: [string, string][] = [
    ["41", "resto 1"],
    ["67", "resto 2"],
    ["", ""],
    ["59 e 69", "resto 4"],
    ["35", "resto 0"],
  ];
  return (
    <Folha h={164} t="O número de antes diz qual é a vogal" n={["1 é A, 2 é E, 3 é I. O número é a posição da vogal, em um ciclo de 5. O U é a última: resto @p{0}.", "Divido cada número do enunciado por 5, olho só o resto e procuro a caixa. O último traço vem **antes** do 70, então quem manda é o 69: resto 4, e não 0."]} r="Resto 1 é A, resto 2 é E, resto 3 é I, resto 4 é O, resto 0 é U. O 41 cai no A, o 67 no E, o 59 e o 69 no O e o 35 no U">
      <Fila t={["A", "E", "I", "O", "U"]} pos={[1, 2, 3, 4, 0]} y={16} x={144} w={46} g={36} />
      <Tx x={124} y={79} a="end" s={13} c={cor.azul} f>
        resto por 5
      </Tx>
      <Et n={2}>
        {u.map(([a, b], i) =>
          a ? (
            <g key={a}>
              <Seta x1={167 + i * 82} y1={118} x2={167 + i * 82} y2={92} c={cor.azul} />
              <Tx x={167 + i * 82} y={136} s={15} f>
                {a}
              </Tx>
              <Tx x={167 + i * 82} y={154} s={12} b={400} c={cor.azul} f>
                {b}
              </Tx>
            </g>
          ) : null,
        )}
        <Tx x={124} y={136} a="end" s={13} f>
          do enunciado
        </Tx>
      </Et>
    </Folha>
  );
}

/* ------------------------------ texto ------------------------------ */

export function P7() {
  return (
    <Parte n={7} emblema={emblemas[6]}>
      <Sec id="tj-pa">
        <P>{`Em nenhuma destas a banca escreveu “progressão aritmética”. Em todas, a conta que resolve é a da Parte 2. Tente cada uma antes de ler a resolução. Se travar, a linha “Por onde eu entro” diz o que olhar primeiro, sem entregar a conta. No fim de cada uma, “Como eu confiro” mostra um segundo caminho para a mesma resposta.`}</P>
        <p className="fonte">As contas de todas as questões foram refeitas por um segundo caminho, e os resultados batem com as alternativas indicadas. Os enunciados de 2014, 2015, 2017 e de 2021 a 2025 foram conferidos nos cadernos da VUNESP, e as respostas de 2024 e 2025, também nos gabaritos oficiais. A 70 de 2015, as de 2012 e 2018 e as de outras provas vieram de sites que reproduzem os cadernos. As figuras foram redesenhadas a partir dos originais. A ordem das alternativas muda conforme a versão do caderno.</p>

        <Questao
          q="25-zero"
          g={3}
          pista="Escreva as diferenças. Elas se repetem de 3 em 3, então a sequência pede linhas de 3."
          fonte="TJSP 2025, questão 69"
          enun={["Considere a sequência 200, 207, 209, 198, 205, 207, 196, 203, 205, 194, … Essa sequência tem alguns elementos que se repetem, como, por exemplo, o 205, que está nas posições 5 e 9, e alguns elementos que ocorrem apenas uma vez, como o 0 (zero), que se encontra na posição"]}
          alt={["312.", "292.", "295.", "301.", "323."]}
        >
          <P>As diferenças são +7, +2, −11, +7, +2, −11. O bloco de pulos tem 3, então eu escrevo a sequência em linhas de 3:</P>
          <Fig>
            <TresColunas />
          </Fig>
          <P>Cada coluna é uma PA de razão −2. Qual delas chega ao zero? O 200 é par e, tirando de 2 em 2, passa por todos os pares até o 0. O 207 e o 209 são ímpares: vão passar pelo 1 e pelo −1, sem parar no 0. Só a primeira coluna interessa.</P>
          <Conta solta l={["200 ÷ 2 = 100 pulos // para o 200 virar 0", "100 + 1 = 101ª linha // pulos mais 1"]} />
          <P>O 0 abre a 101ª linha. Antes dela há 100 linhas completas, com 3 números cada: 300 posições. O próximo lugar é o 301.</P>
          <P>{`Pelo lado dos pulos, como na [[pulos-bloco]], dá no mesmo. O bloco +7, +2, −11 soma −2, então são 100 blocos para descer 200. Cada bloco tem 3 pulos, e 300 pulos a partir da 1ª posição param na 301ª.`}</P>
          <Resposta>Alternativa D.</Resposta>
          <Mudou l={[["“O número 1 aparece em que posições?”", "Agora interessam as colunas ímpares. O 207 vira 1 com 103 pulos: 104ª linha, 2º lugar, posição #103*3 + 2 = 311#. O 209 vira 1 com 104 pulos: posição #104*3 + 3 = 315#. São duas posições. Já o 0, que é par, aparece uma vez só, como diz o enunciado."], ["“Qual é o 245º termo?”", "#245 ÷ 3 = 81#, resto 2: 82ª linha, 2ª coluna. #207 - 81*2 = 45#."]]} />
        </Questao>

        <Questao
          q="25-algarismos"
          g={0}
          pista="Compare A com B em volta do 10. O que era uma caixa em A virou duas em B."
          fonte="TJSP 2025, questão 65"
          enun={["Considere a sequência A = (1, 4, 7, 10, 13, 16, 19, …), formada a partir de um padrão lógico. A partir da sequência A, foi formada a sequência B = (1, 4, 7, 1, 0, 1, 3, 1, 6, 1, 9, …). O 245º termo da sequência B é"]}
          alt={["8.", "4.", "0.", "5.", "7."]}
        >
          <P>Comparo as duas. Em A, o 10 está em uma caixa só. Em B, há um 1 e depois um 0. Ou seja, B pega cada número de A e separa os algarismos.</P>
          <Fig>
            <Algarismos />
          </Fig>
          <P>A é uma PA de razão 3. Um número de 1 algarismo ocupa uma posição em B, um de 2 ocupa duas, um de 3 ocupa três. Então eu conto por tamanho:</P>
          <Fig>
            <Fatias />
          </Fig>
          <P>De onde vieram os 30 números de 2 algarismos? O primeiro é 10. O último é 97, pois #97 + 3 = 100# já tem três. É a conta de posição: #(97 - 10) ÷ 3 = 29# pulos, 30 números. Eles ocupam 60 posições, que com as 3 primeiras dão 63.</P>
          <Conta l={["245 - 63 = 182 // posições que faltam, agora de 3 em 3", "182 ÷ 3 = 60, resto @r{2}"]} />
          <P>Passaram 60 números inteiros de 3 algarismos, e o resto 2 pede o **2º algarismo do número seguinte**, o 61º. O primeiro deles é o 100, e para o 61º são 60 pulos:</P>
          <Conta l={["100 + 60*3 = 280"]} />
          <P>Algarismos do 280: 2, 8, 0. O segundo é 8.</P>
          <Resposta>Alternativa A.</Resposta>
          <Mudou l={[["“O 100º termo de B é”", "#100 - 63 = 37#, e #37 ÷ 3 = 12#, resto 1. É o 1º algarismo do 13º número de três algarismos, #100 + 12*3 = 136#. Resposta: 1."]]} />
        </Questao>

        <Questao
          q="24-fracoes"
          g={1}
          pista="Passe todas as frações, e também o 4, para o mesmo denominador."
          fonte="TJSP 2024 (capital, reaplicação), questão 94"
          enun={["Considere a sequência de números racionais criada com um padrão lógico:", "#@f{4}{7}; @f{23}{28}; @f{15}{14}; @f{37}{28}; @f{11}{7}; …#", "Nessa sequência, o primeiro termo que é maior do que 4 ocupa a posição"]}
          alt={["16ª.", "15ª.", "14ª.", "20ª.", "21ª."]}
        >
          <P>Os denominadores são 7, 28, 14, 28 e 7. Todos cabem no 28, então eu escrevo tudo em 28 avos. O 4/7 vira 16/28, pois multipliquei em cima e embaixo por 4. O 15/14 vira 30/28.</P>
          <Fig>
            <VinteOito />
          </Fig>
          <P>Apareceu a PA: os numeradores sobem de 7 em 7. O 4 também precisa virar 28 avos: #4*28 = 112#, ou seja, 112/28. Agora a pergunta é qual o primeiro numerador **maior que 112**.</P>
          <Conta l={["112 - 16 = 96 // distância do 4/7 até o 4, em 28 avos", "96 ÷ 7 = 13, resto 5 // 13 pulos inteiros ainda não chegam"]} />
          <P>Com 13 pulos paro em 107, antes do 112. Com 14 pulos, em 114, que já passou. São 14 pulos: 15ª posição.</P>
          <P>A alternativa C é o 14, a quantidade de pulos. Voltando ao enunciado, ele pediu a posição.</P>
          <Resposta>Alternativa B.</Resposta>
          <Mudou l={[["“O primeiro termo maior do que 5”", "5 é 140/28. #(140 - 16) ÷ 7 = 17#, resto 5. Com 18 pulos passa: 19ª posição."]]} />
        </Questao>

        <Questao
          q="23-pareadas"
          g={4}
          pista="O enunciado já deu duas diferenças, 99 e 75. Faça as que estão entre elas."
          fonte="TJSP 2023 (capital), questão 100"
          enun={[
            "Considere duas sequências, A e B, cada uma criada com o próprio padrão lógico. Na sequência A, o primeiro termo apresentado é o 1, e o último termo é o 97.",
            "A = (1, 2, 4, 7, 9, 10, 12, 15, 17, 18, 20, 23, 25, …, 97)",
            "Na sequência B, o primeiro termo apresentado é o 100, e o último termo é o 4.",
            "B = (100, 97, 95, 94, 92, 89, 87, 86, 84, 81, 79, 78, 76, …, 4)",
            "Observe os exemplos a seguir. A diferença, em valor absoluto, entre os números do par formado pelos primeiros termos de cada sequência, o 1 e o 100, é igual a 99 (100 – 1). A diferença, em valor absoluto, entre os números do par formado pelos sétimos termos de cada sequência, o 12 e o 87, é igual a 75 (87 – 12).",
            "O par de termos de cada sequência que, pareados conforme os exemplos anteriores, apresenta a menor diferença absoluta entre seus termos está localizado na posição",
          ]}
          alt={["24.", "25.", "23.", "27.", "26."]}
        >
          <P>O enunciado é comprido, porém ele já mostrou a conta: 99 na 1ª posição e 75 na 7ª. Eu faço as diferenças que faltam entre essas duas, usando os termos dados:</P>
          <Conta solta l={["99, 95, 91, 87, 83, 79, 75 // #100 - 1#, #97 - 2#, #95 - 4#, #94 - 7#, …"]} />
          <P>As duas sequências têm pulos irregulares, e a **diferença entre elas** cai sempre 4. Virou uma PA de razão −4. “Menor diferença absoluta” quer dizer a mais perto do zero, sem olhar o sinal.</P>
          <Conta l={["99 ÷ 4 = 24, resto 3"]} />
          <P>Com 24 pulos, na 25ª posição, a diferença é 3. Mais um pulo e ela vira #3 - 4 = -1#. Em valor absoluto, 1. Eu preciso comparar os dois lados do zero antes de responder:</P>
          <Fig>
            <PertoDeZero />
          </Fig>
          <P>3 na 25ª, 1 na 26ª, 5 na 27ª. A menor é a da 26ª. O 25 está entre as alternativas para quem para no último valor positivo.</P>
          <Resposta>Alternativa E.</Resposta>
          <Mudou l={[["“Qual é a diferença entre os termos da posição 20?”", "É só o 20º termo da PA das diferenças: #99 - 19*4 = 23#."]]} />
        </Questao>

        <Questao
          q="23-bloco-cinza"
          g={2}
          pista="Conte quantas figuras existem em cada volta: com A, com AB, com ABC."
          fonte="TJSP 2023 (capital), questão 92"
          enun={["Estão, a seguir, as 14 primeiras figuras de uma sequência figural ilimitada, criada com um padrão lógico. A figura pedida ocupa a posição:"]}
          fig={<BlocosCinza />}
          alt={["100ª.", "103ª.", "102ª.", "99ª.", "101ª."]}
        >
          <P>O bloco cinza dá a volta nas letras: começa à direita, passa por cima da última letra até a primeira, vai para a esquerda e passa por baixo da primeira até a última. Quando a volta acaba, entra uma letra nova.</P>
          <P>Quantas figuras tem cada volta? Com A são 4. Com AB, 6. Com ABC, 8. É uma PA de razão 2, e a pergunta “em que posição está” pede a **soma** das voltas anteriores.</P>
          <P>A figura pedida tem 9 letras. Antes dela passaram as voltas de 1 a 8 letras, que são 8 voltas:</P>
          <Conta l={["a_8 = 4 + 7*2 = 18 // figuras na volta de 8 letras", "S_8 = (4 + 18)*8 ÷ 2 = 88 // figuras nas 8 voltas juntas"]} />
          <P>Falta o lugar dentro da volta de 9 letras. Eu numero o caminho do bloco:</P>
          <Fig>
            <CaminhoCinza />
          </Fig>
          <P>Embaixo do C é a 14ª figura dessa volta. #88 + 14 = 102#.</P>
          <Resposta>Alternativa C.</Resposta>
          <Mudou l={[["“Como é a 100ª figura?”", "#100 - 88 = 12#. É a 12ª da volta de nove letras, com o bloco embaixo do A."]]} />
        </Questao>

        <Questao
          q="23-klmn"
          g={3}
          pista="O número grande só volta depois de três casas. São três filas."
          fonte="TJSP 2023 (Grande SP), questão 94"
          enun={["A sequência a seguir é ilimitada e foi criada com um padrão lógico: 20, 5, 4, 40, 10, 8, 60, 15, 12, 80, 20, 16, …, 180, **K**, **L**, …, 260, **M**, **N**, …", "O valor de K + L + M + N é"]}
          alt={["192.", "202.", "186.", "198.", "208."]}
        >
          <P>20 desce para 5 e 4, depois sobe para 40. De 3 em 3 o número grande volta, então são três filas. Escrevo em linhas de 3:</P>
          <Fig>
            <VinteCincoQuatro />
          </Fig>
          <P>Em que linha está o 180? A primeira coluna é 20, 40, 60, …, os múltiplos de 20: #180 ÷ 20 = 9#, 9ª linha. A segunda coluna é múltipla de 5 e a terceira, de 4:</P>
          <Conta solta l={["K = 9*5 = 45 // 9ª linha", "L = 9*4 = 36 // a mesma linha, 3ª coluna", "M = 13*5 = 65 // #260 ÷ 20 = 13#, 13ª linha", "N = 13*4 = 52 // a mesma linha, 3ª coluna"]} />
          <P>Somando: #45 + 36 + 65 + 52 = 198#. Aqui não precisei tirar 1 da linha, pois a coluna começa no próprio 20, e múltiplo já conta a partir do primeiro.</P>
          <Resposta>Alternativa D.</Resposta>
          <Mudou l={[["“Qual é o 50º termo?”", "#50 ÷ 3 = 16#, resto 2: 17ª linha, 2ª coluna. #17*5 = 85#."]]} />
        </Questao>

        <Questao
          q="21-duas-filas"
          g={4}
          pista="Os números descem e sobem. Separe as posições ímpares das pares."
          fonte="TJSP 2021, questão 96"
          enun={["Na sequência a seguir (45, 41, 42, 38, 40, 36, 39, 35, 39, 35, 40, 36, 42, 38, 45, 41, 49, …), a soma entre o elemento da posição 21 e o elemento da posição 26 é igual a"]}
          alt={["129.", "134.", "138.", "143.", "131."]}
        >
          <P>Os números descem e sobem, então separo as posições ímpares das pares.</P>
          <Fig>
            <DuasLinhas2021 />
          </Fig>
          <P>Na fila branca, as diferenças são −3, −2, −1, 0, 1, 2, 3, 4: sobem de 1 em 1, e eu continuo com +5 e +6. Na fila escura, cada número é o da branca menos 4: 45 e 41, 42 e 38, 40 e 36. Isso poupa metade do trabalho.</P>
          <P>**Posição 21.** Ímpar, fila branca: #(21 + 1) ÷ 2 = 11#. O 11º da fila branca é 60.</P>
          <P>**Posição 26.** Par, fila escura: #26 ÷ 2 = 13#. Preciso do 13º da branca e depois tiro 4. A branca segue com +7 e +8: #60 + 7 = 67#, #67 + 8 = 75#. Então o 13º da escura é #75 - 4 = 71#.</P>
          <Conta l={["60 + 71 = 131"]} />
          <Resposta>Alternativa E.</Resposta>
          <Mudou l={[["“O elemento da posição 24”", "Par: #24 ÷ 2 = 12º# da fila escura. O 12º da branca é 67, então a resposta é #67 - 4 = 63#."]]} />
        </Questao>

        <QCadeias />
        <QMenosTres />
        <QMalha />
        <QDezenas />
      </Sec>

      <Sec id="tj-pg">
        <P>{`Nas duas primeiras, a PG não está nos termos. Está nos saltos entre eles. Na terceira, ela está nas colunas. Na quarta, está no lado de um quadrado, e a pergunta é sobre a área.`}</P>
        <Questao
          q="17-dobram"
          g={1}
          pista="Escreva as diferenças e olhe de uma para a outra, e não de um termo para o outro."
          fonte="TJSP 2017, questão 99"
          enun={["Na sequência numérica 2, 3, 5, 9, 17, 33, 65, 129, …, mantida a ordem preestabelecida, o próximo elemento é"]}
          alt={["273.", "257.", "249.", "281.", "265."]}
        >
          <Fig>
            <DoisNiveis t={[2, 3, 5, 9, 17, 33, 65, 129, 257]} s={["+1", "+2", "+4", "+8", "+16", "+32", "+64", "+128"]} s2={Array(7).fill("*2")} alvo={[8]} w={42} g={21} fs={16} tit="As diferenças dobram até o último termo dado" n={["Escrevo as sete diferenças: 1, 2, 4, 8, 16, 32, 64. Confiro todas, e não só as três primeiras.", "Cada uma é o dobro da anterior. A PG está nos pulos.", "A próxima é 64 * 2 = @r{128}, e o termo é 129 + 128 = **257**."]} r="2, 3, 5, 9, 17, 33, 65, 129 com diferenças 1, 2, 4, 8, 16, 32 e 64, que dobram. A próxima é 128, e o termo é 257" />
          </Fig>
          <P>As diferenças são 1, 2, 4, 8, 16, 32, 64. Dobram: PG de razão 2. A próxima é 128.</P>
          <Conta l={["129 + 128 = 257"]} />
          <P>Outra leitura: cada termo é o dobro do anterior menos 1. #2*129 - 1 = 257#. As duas concordam.</P>
          <Resposta>Alternativa B.</Resposta>
          <Mudou l={[["“Qual é o 10º termo?”", "Do 1º ao 10º são 9 diferenças: 1, 2, 4, …, 256. A soma é #2^9 - 1 = 511#, e #2 + 511 = 513#."]]} />
        </Questao>

        <Questao
          q="18-saltos"
          g={4}
          pista="São três números seguidos e um salto. Olhe só quem abre cada grupo de três."
          fonte="TJSP 2018 (interior), questão 92"
          enun={["Na sequência numérica 1, 2, 3, 6, 7, 8, 21, 22, 23, 66, 67, 68, …, os termos se sucedem segundo um padrão. Mantido o padrão, o décimo quarto termo é o número"]}
          alt={["229.", "308.", "282.", "255.", "202."]}
        >
          <P>Os números andam de 1 em 1 por três casas e depois saltam: 1, 2, 3; 6, 7, 8; 21, 22, 23. Eu olho só quem abre cada bloco:</P>
          <Fig>
            <DoisNiveis t={[1, 6, 21, 66, 201]} s={["+5", "+15", "+45", "+135"]} s2={["*3", "*3", "*3"]} alvo={[4]} w={46} g={58} tit="Olho só quem abre cada bloco" n={["Dentro do bloco os números andam de 1 em 1. O que importa é o salto de um bloco para o outro: 5, 15, 45.", "Os saltos triplicam. É uma PG de razão @r{3}.", "O próximo salto é 45 * 3 = 135, e o 5º bloco abre em 66 + 135 = **201**. O número pedido ainda depende do lugar dele dentro do bloco."]} r="Os primeiros de cada bloco: 1, 6, 21, 66, com saltos 5, 15 e 45, que triplicam. O próximo salto é 135, e o 5º bloco abre em 201" />
          </Fig>
          <P>Os saltos 5, 15, 45 formam uma PG de razão 3. O próximo é 135, e o 5º bloco começa em #66 + 135 = 201#.</P>
          <P>Há outro jeito de achar quem abre cada bloco: ele é a soma dos três números de antes. #1 + 2 + 3 = 6#, #6 + 7 + 8 = 21#, #21 + 22 + 23 = 66#. O 5º abre em #66 + 67 + 68 = 201#, o mesmo número.</P>
          <P>Agora a posição. #14 ÷ 3 = 4#, resto 2: passaram 4 blocos e o 14º termo é o 2º do 5º bloco. O bloco é 201, 202, 203.</P>
          <Resposta>202, alternativa E.</Resposta>
          <Mudou l={[["“O vigésimo termo”", "#20 ÷ 3 = 6#, resto 2: 2º número do 7º bloco. Os blocos abrem em 201, #201 + 405 = 606# e #606 + 1215 = 1821#. O 2º é 1.822."]]} />
        </Questao>

        <QPorDez />
        <QLadoArea />
      </Sec>

      <Sec id="tj-quadrados">
        <Questao
          q="23-impares"
          g={3}
          pista="Leia só as posições ímpares: 1, 9, 25, 49."
          fonte="TJSP 2023 (capital), questão 94"
          enun={["A sequência a seguir foi criada com um padrão lógico: 1, 3, 9, 13, 25, 31, 49, 57, …", "Nessa sequência, a diferença entre o menor termo maior que 1 000 e o maior termo menor que 1 000 é"]}
          alt={["119.", "108.", "87.", "96.", "128."]}
        >
          <P>As diferenças são 2, 6, 4, 12, 6, 18, 8. Não ajudam de imediato. Separando as posições ímpares, aparece 1, 9, 25, 49, que são quadrados: #1*1#, #3*3#, #5*5#, #7*7#. E cada termo par sai do quadrado que está antes dele:</P>
          <Fig>
            <Pares
              t="Cada par começa no quadrado de um ímpar"
              n={["Nas posições ímpares: 1, 9, 25, 49. São 1 * 1, 3 * 3, 5 * 5, 7 * 7, só os lados **ímpares**.", "O par de baixo é o quadrado mais o lado mais 1: 49 + 8 = 57. No 31, entra 32: 961 + 32 = **993**.", "Depois do 31 o próximo lado é 33, e não 32: 33 * 33 = **1.089**."]}
              r="Quadrados dos ímpares e o termo seguinte: 1 e 3, 9 e 13, 25 e 31, 49 e 57, até 961 e 993 e depois 1089"
              h={[["1 * 1", 1, "+2", 3], ["3 * 3", 9, "+4", 13], ["5 * 5", 25, "+6", 31], ["7 * 7", 49, "+8", 57], null, ["31 * 31", 961, "+32", 993, false, true], ["33 * 33", "1.089", "+34", "1.123", true]]}
            />
          </Fig>
          <P>O número que entra é sempre o lado do quadrado mais 1: no 7, entra 8; no 31, entra 32.</P>
          <P>Agora procuro quem fica perto de 1.000. #31*31 = 961# e #33*33 = 1089#. Logo após o 961, antes do próximo quadrado, ainda vem um termo: #961 + 32 = 993#. A ordem é 961, 993, 1.089. O maior abaixo de 1.000 é 993, e o menor acima é 1.089.</P>
          <Conta l={["1089 - 993 = 96"]} />
          <P>Quem esquece o 993 faz #1089 - 961 = 128#, que é a alternativa E.</P>
          <Resposta>Alternativa D.</Resposta>
          <Mudou l={[["“Qual é o 15º termo?”", "15 é ímpar: #(15 + 1) ÷ 2 = 8º# quadrado de ímpar. O 8º ímpar é 15, e #15*15 = 225#."]]} />
        </Questao>

        <Questao
          q="24-quadrados"
          g={1}
          pista="Comece pelo fim da sequência, onde os números são pequenos: 9, 4, 1, 0."
          fonte="TJSP 2024 (interior), questão 99"
          enun={["Considere a sequência de números a seguir: 400, 420, 361, 380, 324, 342, 289, …, 9, 12, 4, 6, 1, 2, 0, 0.", "Seguindo o mesmo padrão lógico de formação, o décimo nono termo menos o vigésimo quarto termo é igual a"]}
          alt={["34.", "31.", "25.", "37.", "28."]}
        >
          <P>O fim da sequência entrega a regra: 9, 4, 1, 0 são quadrados. No começo, 400 é #20*20#, 361 é #19*19# e 324 é #18*18#. Na outra fila, 420 é 400 + 20, 380 é 361 + 19 e, lá no fim, 12 é 9 + 3. É o quadrado mais o próprio número.</P>
          <Fig>
            <Pares
              t="O quadrado em cima, o quadrado mais o lado embaixo"
              n={["Em cima estão 20 * 20, 19 * 19, 18 * 18: o lado desce 1 por par. Embaixo, soma-se o próprio lado: 400 + 20 = 420.", "No 1º par o lado é 20, no 2º é 19. No 10º par o lado é 20 − 9 = 11. Não é 10: até lá são @p{9} pulos."]}
              r="Quadrados de 20, 19 e 18 com 420, 380 e 342; o quadrado de 11 é 121 e está no 10º lugar; 90 está no 12º lugar"
              h={[["20 * 20", 400, "+20", 420], ["19 * 19", 361, "+19", 380], ["18 * 18", 324, "+18", 342], null, ["11 * 11", 121, "+11", 132, true], ["10 * 10", 100, "+10", 110], ["9 * 9", 81, "+9", 90, false, true]]}
            />
          </Fig>
          <P>**19º termo.** Ímpar, fila dos quadrados: #(19 + 1) ÷ 2 = 10#. Preciso do 10º número da lista 20, 19, 18, …. São 9 pulos para baixo: #20 - 9 = 11#. O termo é #11*11 = 121#.</P>
          <P>**24º termo.** Par, a outra fila: #24 ÷ 2 = 12#. São 11 pulos para baixo: #20 - 11 = 9#. O termo é #81 + 9 = 90#.</P>
          <Conta l={["121 - 90 = 31"]} />
          <Resposta>Alternativa B.</Resposta>
          <Mudou l={[["“O décimo termo”", "Par: 5º da fila de baixo. O número da vez é #20 - 4 = 16#, e o termo é #16*16 + 16 = 272#."]]} />
        </Questao>

        <Questao
          q="24-teste"
          g={1}
          pista="Separe os pulos em dois tipos: os que dividiram e os que tiraram 1."
          fonte="TJSP 2024 (capital, reaplicação), questão 92"
          enun={[
            "O padrão lógico de formação de uma sequência de números inteiros, cujo primeiro elemento é um inteiro aleatório, é definido por uma regra específica, aplicada a todos os seus termos, para a determinação do termo seguinte. Essa regra estabelece, conforme sua satisfação ou violação, qual operação deve ser realizada no termo atual para determinar o termo seguinte.",
            "Os primeiros 11 termos de uma sequência, que possui 21 termos e que segue esse padrão, são: 400002, 66667, 66666, 11111, 11110, 11109, 11108, 11107, 11106, 1851, 1850, …",
            "Nessa sequência, a diferença entre o antepenúltimo e o último termos é igual a",
          ]}
          alt={["40.", "41.", "42.", "38.", "39."]}
        >
          <P>“Conforme sua satisfação ou violação” quer dizer: há um teste. Se o número passa, faz uma conta; se não passa, faz outra. Vamos achar o teste pelos termos.</P>
          <Trechos
            l={[
              ["400002 para 66667", "Caiu para um sexto: #400002 ÷ 6 = 66667#."],
              ["66667 para 66666", "Tirou 1. O 66667 não se divide por 6."],
              ["66666 para 11111", "Dividiu por 6 de novo."],
              ["11111 até 11106", "Foi tirando 1 até chegar a um número que se divide por 6."],
            ]}
          />
          <P>A regra é: se dá para dividir por 6, divide; se não dá, tira 1. Para testar o 6 sem fazer a conta, o número precisa ser par e a soma dos algarismos precisa ser múltipla de 3. O 1.848 passa: é par e #1 + 8 + 4 + 8 = 21#. O 1.850 não passa, pois soma 14.</P>
          <Fig>
            <PorSeis />
          </Fig>
          <P>Último é o 21º, penúltimo o 20º, **antepenúltimo** o 19º. #49 - 8 = 41#.</P>
          <Resposta>Alternativa B.</Resposta>
          <Mudou l={[["“E se o primeiro termo fosse 100?”", "100 não divide por 6, então tira 1 até 96: 100, 99, 98, 97, 96. O 96 divide, e o 6º termo é 16."]]} />
        </Questao>
      </Sec>

      <Sec id="tj-ciclos">
        <Questao
          q="24-abcde"
          g={0}
          pista="Um bloco de 5 letras e um de 4 se revezam. Juntos, quantas letras eles têm?"
          fonte="TJSP 2024 (interior), questão 93"
          enun={["A sequência de letras a seguir foi criada com um padrão lógico de formação e utiliza apenas as cinco primeiras letras do alfabeto.", "ABCDE EDCB BCDEA AEDC CDEAB BAED DEABC …", "As quatro letras que ocupam as posições de 60ª a 63ª são, nesta ordem,"]}
          alt={["A E D C", "B A E D", "C B A E", "D C B A", "E D C B"]}
        >
          <P>Os blocos se revezam: um de 5 letras indo para a frente, um de 4 voltando. Juntos, um par tem 9 letras. E cada par começa uma letra adiante do anterior: A, B, C, D, …</P>
          <Fig>
            <ParesDeBlocos />
          </Fig>
          <Conta l={["60 ÷ 9 = 6, resto @r{6}"]} />
          <P>Passaram 6 pares, 54 letras. O resto 6 cai na 6ª letra do 7º par, que é a primeira do bloco de 4. Então as posições 60 a 63 são esse bloco inteiro.</P>
          <P>Com que letra começa o 7º par? São cinco letras, então o 6º par volta a começar com A, e o 7º começa com B: B C D E A, A E D C.</P>
          <Resposta>A E D C, alternativa A.</Resposta>
          <Mudou l={[["“Qual é a 100ª letra?”", "#100 ÷ 9 = 11#, resto 1: 1ª letra do 12º par. Os pares abrem em A, B, C, D, E, A, …, e #12 ÷ 5# deixa resto 2. É o B."]]} />
        </Questao>

        <Questao
          q="24-jkln"
          g={4}
          pista="Procure onde J K L N volta inteiro, e não só o J K."
          fonte="TJSP 2024 (capital, reaplicação), questão 100"
          enun={["Considere a sequência de letras, criada com cinco letras e um único padrão lógico: J K L N J K M N J L M N K L M J K L N J K M N J L M N K L M J K L N…", "Considerando da 99ª letra da sequência até a 158ª, a quantidade de vezes que aparece a letra M é igual a"]}
          alt={["11.", "9.", "10.", "13.", "12."]}
        >
          <P>O começo é J K L N. Eu procuro onde ele volta **com tudo na mesma ordem**. J K aparece de novo na 5ª posição, porém seguido de M, e não de L. O J K L N completo só volta na 16ª. O bloco tem 15 letras.</P>
          <Fig>
            <Quinze />
          </Fig>
          <P>O bloco tem 3 letras M. Agora, quantas letras há da 99ª até a 158ª? As duas pontas contam:</P>
          <Conta l={["158 - 99 + 1 = 60 // letras no trecho, com as duas pontas", "60 ÷ 15 = 4 // resto 0, quatro blocos exatos", "4*3 = 12 // três letras M em cada bloco"]} />
          <P>A 99ª não abre um bloco. Isso atrapalha? Não, pois 60 letras seguidas dão exatamente quatro voltas no ciclo, e cada volta passa pelas 3 letras M, não importa de onde eu saia.</P>
          <Resposta>Alternativa E.</Resposta>
          <Mudou l={[["“Quantas letras M há nas 100 primeiras?”", "#100 ÷ 15 = 6#, resto 10. São #6*3 = 18# nos blocos, e as 10 primeiras letras do bloco, J K L N J K M N J L, têm mais uma. Total 19."]]} />
        </Questao>

        <Questao
          q="21-heptagono"
          g={3}
          pista="O enunciado já disse o tamanho do ciclo. Falta o resto de cada posição."
          fonte="TJSP 2021, questão 97"
          enun={["A sequência das figuras a seguir é infinita e seus sete primeiros termos se repetem, sempre na mesma ordem e com o mesmo padrão de formação.", "Se forem sobrepostos, um exatamente sobre o outro, o 10º, o 18º e o 42º termos, o único vértice da figura resultante que ficará sem ter uma seta apontando para ele é"]}
          fig={<SeteHeptagonos />}
          alt={["o da esquerda.", "o de baixo, à direita.", "o de cima, à esquerda.", "o do topo.", "o da direita."]}
        >
          <P>(Na prova, as alternativas eram desenhos. Eu passei para palavras.)</P>
          <P>O enunciado já disse o tamanho do bloco: “sete primeiros termos se repetem”. Divido cada posição por 7:</P>
          <Conta solta l={["10 ÷ 7 = 1, resto 3 // igual à 3ª", "18 ÷ 7 = 2, resto 4 // igual à 4ª", "42 ÷ 7 = 6, resto 0 // igual à última, a 7ª"]} />
          <P>Agora junto as setas das três figuras em um desenho só. São 6 setas em 6 vértices diferentes:</P>
          <Fig>
            <Sobrepostos />
          </Fig>
          <Resposta>O do topo, alternativa D.</Resposta>
          <Mudou l={[["“Se forem sobrepostos o 14º e o 15º termos…”", "#14 ÷ 7# deixa resto 0, igual à 7ª. #15 ÷ 7# deixa resto 1, igual à 1ª, que tem as duas setas no vértice do topo."]]} />
        </Questao>

        <Questao
          q="21-vogais"
          g={0}
          pista="As vogais são um ciclo de 5. No último espaço, repare de que lado do número está o traço."
          fonte="TJSP 2021, questão 98"
          enun={["A sequência a seguir foi criada com um padrão. Os números seguidos por um espaço tracejado são antecedidos por uma vogal, e o número antecedido por um espaço tracejado é seguido por uma vogal.", "1A2E3I4O5U6A7E8I9O10U11A12E … 35_ … 41_ … 59_ … 67_ … _70 … E98I99O100", "As letras que ocuparão os espaços tracejados, na ordem em que aparecem, são"]}
          alt={["UAOEO", "UAIEO", "EAIUO", "UAEIO", "AUIEI"]}
        >
          <P>Depois do 1 vem A, depois do 2 vem E, depois do 3 vem I. As vogais formam um ciclo de 5, e o número que vem **antes** da vogal diz a posição dela.</P>
          <Fig>
            <Vogais />
          </Fig>
          <Conta solta l={["35 -> resto 0 // U", "41 -> resto 1 // A", "59 -> resto 4 // O", "67 -> resto 2 // E"]} />
          <P>No último, o traço está **antes** do 70: “_70”. A vogal que vem antes do 70 é a que vem depois do 69. #69 ÷ 5# deixa resto 4: O. Se eu usasse o 70, daria U.</P>
          <Resposta>U A O E O, alternativa A.</Resposta>
          <Mudou l={[["“E o traço de 100_?”", "O número vem antes do traço, então uso o próprio 100: resto 0, vogal U."]]} />
        </Questao>

        <QPaus />
        <QVinte />
        <QTransparencias />
        <QSomaFixa />
        <QCruz />
      </Sec>

      <Sec id="tj-outros">
        <P>{`Estas nove são da VUNESP, porém não são da prova de Escrevente do TJSP. Três são do próprio tribunal, duas para Oficial de Justiça e uma para Estatístico. As outras são de prefeituras, do Ministério Público, da UNESP e do TJM-SP, o Tribunal de Justiça Militar. Eu as deixei aqui porque são um degrau mais difíceis e usam só o que já vimos.`}</P>
        <QOnzeMil />
        <QSaltosVinte />
        <QDoisDoze />
        <QMarcas />
        <QParaTras />
        <QPaComPg />
        <QFatores />
        <QLetraNumero />
        <QPuloDaLinha />
      </Sec>
    </Parte>
  );
}
