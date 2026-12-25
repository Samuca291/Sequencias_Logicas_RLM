import { c as conta } from "../passos/tipos";
import { Arco, Caixa, Chave, Forma, Pilula, Pos, Seta, Traco, Tx, cor, type NomeForma } from "../svg";
import { Casas, Cena, Contorno, Fala, N, de } from "./pecas";
import type { Respostas } from "./tipos";

/** Reticências entre um bloco e outro. */
const Pontos = ({ x, y }: { x: number; y: number }) => (
  <Tx x={x} y={y} s={20} f>
    …
  </Tx>
);

/** Os quatro quadros da seção 5.10: a casa pintada anda no sentido horário. */
function Quadro({ x, y, c, p }: { x: number; y: number; c: number; p: number[] }) {
  return (
    <g>
      {[[0, 0], [1, 0], [1, 1], [0, 1]].map(([a, b], i) => (
        <rect key={i} x={x + a * c} y={y + b * c} width={c} height={c} fill={p.includes(i) ? cor.tinta : cor.papel} stroke={cor.tinta} strokeWidth={1.6} />
      ))}
    </g>
  );
}

/* Parte 5: figuras, letras e ciclos. */
export const r4: Respostas = {
  ciclo: {
    r: "À 6ª, a última do bloco",
    fig: () => (
      <Cena h={176} t="A 90ª fecha o 15º bloco" r="O primeiro bloco vai da 1ª à 6ª figura. O 15º bloco vai da 85ª à 90ª, e a 90ª ocupa a última casa dele. A 91ª já abre outro bloco">
        <Casas x={10} y={42} w={34} c={["1ª", "2ª", "3ª", "4ª", "5ª", "6ª"]} pos={de(1, 6)} fs={14} />
        <Chave x1={10} x2={214} y={30} cima t="1º bloco" />
        <Pontos x={238} y={64} />
        <Casas x={262} y={42} w={34} c={["1ª", "2ª", "3ª", "4ª", "5ª", "6ª"]} pos={de(85, 90)} fs={14} e={(i) => (i === 5 ? "alvo" : "normal")} />
        <Chave x1={262} x2={466} y={30} cima t="15º bloco" />
        <Casas x={474} y={42} w={34} c={["1ª"]} pos={[91]} fs={14} e={() => "vazia"} />
        <Pontos x={530} y={64} />
        <Fala x={112} y={126} n={1} a="middle">
          {"90 ÷ 6 = @p{15 blocos}"}
        </Fala>
        <Seta x1={449} y1={118} x2={449} y2={97} />
        <Fala x={430} y={134} n={2} a="middle">
          {"resto @r{0}: o bloco fechou aqui"}
        </Fala>
        <Fala x={430} y={160} a="middle" c={cor.cinza}>
          {"a 91ª abre outro, com resto 1"}
        </Fala>
      </Cena>
    ),
    p: [
      {
        t: "Dividir a posição pelo tamanho do bloco",
        s: "A cada 6 figuras tudo recomeça. A divisão conta quantos blocos passaram inteiros e quanto eu ainda ando no seguinte.",
        c: ["@p{90} ÷ 6 = 15, resto @r{0} // 15 blocos, e nenhuma figura sobrando"],
      },
      {
        t: "Ler o resto zero",
        s: "Este é o ponto que engana. Se não sobrou ninguém, a 90ª não começou bloco nenhum: ela fechou o 15º. Quem fecha é a última, a 6ª. Não existe figura de número zero.",
      },
    ],
    ok: "Testo onde dá para ver. A própria 6ª figura deixa resto 0, e ela é a 6ª. A 12ª e a 18ª, idem.",
    erro: [
      ["Marcou a 1ª?", "Leu o 0 como começo. Quem abre bloco deixa resto 1, e essa é a 91ª."],
      ["Quis marcar a 15ª?", "O 15 conta blocos, e as figuras são só seis."],
    ],
    muda: [["“a 92ª figura”", "Aí sobram duas: #92 ÷ 6 = 15#, resto 2, e ela é igual à 2ª."]],
  },

  "vai-volta": {
    r: "2",
    fig: () => {
      const v = [1, 2, 3, 2, 1, 2, 3, 2, 1];
      const X = (i: number) => 32 + i * 41;
      const Y = (n: number) => 118 - (n - 1) * 32;
      const bola = (x: number, n: number, k: number, alvo?: boolean) => (
        <g key={k}>
          <circle cx={x} cy={Y(n)} r={15} fill={alvo ? cor.marca : n === 3 || (n === 1 && k < 9) ? cor.azulF : cor.papel} stroke={cor.tinta} strokeWidth={1.7} />
          <Tx x={x} y={Y(n) + 5.5} s={16}>
            {n}
          </Tx>
          <Tx x={x} y={155} s={12} c={cor.azul} b={alvo ? 700 : 400} f>
            {k}
          </Tx>
        </g>
      );
      return (
        <Cena h={214} t="As pontas aparecem uma vez só" r="A fila sobe de 1 a 3 e desce até 1. O bloco é 1, 2, 3, 2, com quatro termos. A 49ª posição é 1 e a 50ª é 2">
          <rect x={12} y={10} width={163} height={150} rx={7} fill="none" stroke={cor.azul} strokeWidth={1.5} strokeDasharray="5 4" />
          <rect x={177} y={10} width={163} height={150} rx={7} fill="none" stroke={cor.azul} strokeWidth={1.5} strokeDasharray="5 4" />
          <path d={`M${v.map((n, i) => `${X(i)} ${Y(n)}`).join("L")}`} fill="none" stroke={cor.cinza} strokeWidth={2} />
          {v.map((n, i) => bola(X(i), n, i + 1))}
          <Pontos x={404} y={104} />
          <path d={`M448 ${Y(1)}L492 ${Y(2)}`} stroke={cor.cinza} strokeWidth={2} />
          {bola(448, 1, 49)}
          {bola(492, 2, 50, true)}
          <Tx x={93} y={178} s={12.5} b={400} c={cor.azul} f>
            1º bloco
          </Tx>
          <Tx x={258} y={178} s={12.5} b={400} c={cor.azul} f>
            2º bloco
          </Tx>
          <Tx x={470} y={178} s={12.5} b={400} c={cor.azul} f>
            13º bloco
          </Tx>
          <Fala x={16} y={204} n={1}>
            {"bloco 1, 2, 3, 2: são **4** termos"}
          </Fala>
          <Fala x={552} y={204} n={2} a="end">
            {"50 ÷ 4 deixa resto @r{2}"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Achar onde o bloco acaba",
        s: "Siga a linha do desenho: a fila sobe até o 3 e desce de novo. O 3 é a ponta e aparece uma vez só. E o 1 da descida? Ele já é o começo da próxima subida. Tirando essas duas repetições, sobra o bloco 1, 2, 3, 2.",
        c: ["3 + 3 - 2 = 4 // ida, volta, menos as duas pontas"],
      },
      {
        t: "Dividir por 4 e andar o resto",
        s: "Com o tamanho certo, a conta é a de sempre. O resto diz em que casa do bloco eu paro.",
        c: ["@p{50} ÷ 4 = 12, resto @r{2} // a 2ª casa do bloco"],
        d: "No bloco 1, **2**, 3, 2, a segunda casa é o 2.",
      },
    ],
    ok: "#4*12 = 48#, então a 48ª fecha um bloco. A 49ª abre outro, com 1, e a 50ª é o 2.",
    erro: [["Deu 1?", "Usou o bloco 1, 2, 3, 2, 1, com 5 termos. Esse último 1 já é o primeiro do bloco seguinte."]],
    muda: [["“1, 2, 3, 3, 2, 1, 1, 2, …”", "Aqui as pontas estão escritas duas vezes, e o bloco tem 6. Quem decide é o que está escrito na virada."]],
  },

  comeco: {
    r: "2",
    fig: () => {
      const w = 31;
      const c4 = [1, 2, 3, 4];
      return (
        <Cena h={188} t="Risco o que não volta e conto de novo" r="P, Q e R ocupam as três primeiras casas e não voltam. Sem eles, a 45ª casa vira a 42ª, que cai no 2">
          <Tx x={66} y={95} s={12} a="end" b={400} c={cor.azul} f>
            lugar
          </Tx>
          <Tx x={66} y={118} s={12} a="end" b={400} c={cor.verm} f>
            lugar novo
          </Tx>
          <Casas x={74} y={44} w={w} c={["P", "Q", "R"]} pos={[1, 2, 3]} e={() => "clara"} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${74 + i * w + 4} 74L${74 + (i + 1) * w - 4} 48`} stroke={cor.verm} strokeWidth={1.8} strokeLinecap="round" opacity={0.85} />
          ))}
          <Casas x={175} y={44} w={w} c={c4} pos={de(4, 7)} />
          <Pontos x={321} y={66} />
          <Casas x={343} y={44} w={w} c={c4} pos={de(40, 43)} />
          <Casas x={475} y={44} w={w} c={[1, 2]} pos={[44, 45]} e={(i) => (i === 1 ? "alvo" : "normal")} />
          {[175, 206, 237, 268].map((x, i) => (
            <Tx key={x} x={x + w / 2} y={118} s={12.5} c={cor.verm} f>
              {i + 1}
            </Tx>
          ))}
          {[343, 374, 405, 436, 475, 506].map((x, i) => (
            <Tx key={x} x={x + w / 2} y={118} s={12.5} c={cor.verm} f>
              {37 + i}
            </Tx>
          ))}
          <Chave x1={175} x2={299} y={32} cima t="1º bloco" />
          <Chave x1={343} x2={467} y={32} cima t="10º bloco" />
          <N x={120} y={26} n={1} />
          <Fala x={74} y={154} n={1}>
            {"45 - 3 = @r{42}"}
          </Fala>
          <Fala x={300} y={154} n={2}>
            {"42 ÷ 4 = 10, resto @r{2}: é o 2"}
          </Fala>
          <Fala x={300} y={178} c={cor.cinza}>
            {"conto depois do 10º bloco: 1, **2**"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Separar o que não volta",
        s: "O P, o Q e o R aparecem uma vez e somem. A repetição só começa no 1. Eu risco os três e conto de novo a partir dali, para o primeiro do bloco voltar a ser o número 1.",
        c: ["@p{45} - 3 = 42 // o lugar novo do 45º"],
      },
      {
        t: "Dividir só o que está no ciclo",
        s: "Agora a divisão pode usar o tamanho do bloco, que é 4.",
        c: ["42 ÷ 4 = 10, resto @r{2} // 10 blocos e mais duas casas"],
        d: "No bloco 1, **2**, 3, 4, a segunda casa é o 2.",
      },
    ],
    ok: "Confiro com o primeiro 1 da fila. Ele está na 4ª posição, e #4 - 3 = 1#: no ciclo, ele é mesmo o primeiro.",
    erro: [["Deu 1?", "Dividiu 45 por 4 direto e achou resto 1. As três letras do começo empurram a fila inteira."]],
    muda: [["“Qual é o 3º elemento?”", "Ele ainda está no começo, antes do ciclo. É o R, sem divisão nenhuma."]],
  },

  contar: {
    r: "20",
    fig: () => {
      const w = 31;
      const b = ["A", "B", "A", "C", "D"];
      const e = (i: number) => (b[i] === "A" ? ("alvo" as const) : ("normal" as const));
      return (
        <Cena h={182} t="Conto os blocos inteiros e depois o pedaço" r="Nove blocos de A, B, A, C, D ocupam 45 lugares, com dois A em cada um. O pedaço que sobra é A, B, A, com mais dois A">
          <Casas x={14} y={44} w={w} c={b} pos={de(1, 5)} e={e} />
          <Chave x1={14} x2={169} y={32} cima t="1º bloco" />
          <Pontos x={192} y={66} />
          <Casas x={215} y={44} w={w} c={b} pos={de(41, 45)} e={e} />
          <Chave x1={215} x2={370} y={32} cima t="9º bloco" />
          <Casas x={386} y={44} w={w} c={["A", "B", "A"]} pos={[46, 47, 48]} e={e} />
          <Casas x={386 + 3 * w} y={44} w={w} c={["C", "D"]} e={() => "vazia"} />
          <Chave x1={386} x2={386 + 3 * w} y={32} cima t="o pedaço" />
          <Pilula x={91} y={114} t="2 A" c={cor.verde} />
          <Pilula x={292} y={114} t="2 A" c={cor.verde} />
          <Pilula x={432} y={114} t="2 A" c={cor.verde} />
          <Fala x={192} y={148} n={1} a="middle">
            {"48 ÷ 5 = @p{9 blocos}, resto @r{3}"}
          </Fala>
          <Fala x={280} y={173} n={2} a="middle">
            {"@p{9} × 2 A nos blocos, mais 2 A no pedaço: **20**"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Ver quantos blocos cabem em 48",
        s: "O bloco A, B, A, C, D tem 5 letras. Aqui eu uso os dois números da divisão: o quociente conta blocos, e o resto diz o tamanho do pedaço.",
        c: ["48 ÷ 5 = @p{9}, resto @r{3} // 9 blocos e 3 letras soltas"],
      },
      {
        t: "Contar os A em cada parte",
        s: "Todo bloco inteiro tem dois A. Já o pedaço eu conto olhando para ele, pois não é um bloco inteiro: são só as três primeiras letras, A, B, A.",
        c: ["@p{9}*2 = 18 // nos blocos inteiros", "18 + 2 = 20 // com os dois do pedaço"],
      },
    ],
    ok: "Conto as outras letras e vejo se tudo fecha em 48. São 10 letras B, 9 C e 9 D: #20 + 10 + 9 + 9 = 48#.",
    erro: [
      ["Deu 18?", "Parou nos blocos inteiros e deixou o pedaço de fora."],
      ["Deu 21?", "Somou o resto 3 como se fossem três A. No meio do pedaço há um B."],
    ],
    muda: [["“nos 50 primeiros”", "#50 ÷ 5 = 10# blocos exatos, sem pedaço: 20 de novo. As duas letras que entraram são o C e o D."]],
  },

  "soma-fixa": {
    r: "12",
    fig: () => {
      const cx = (i: number) => 150 + i * 88;
      const caixa = (i: number, y: number, t: number, p: number, e: "escura" | "vazia" | "alvo") => (
        <g key={p}>
          <Caixa x={cx(i) - 29} y={y} w={58} h={42} t={t} e={e} s={18} />
          <Pos x={cx(i) - 29} y={y} n={p} cheio={e === "alvo"} />
        </g>
      );
      return (
        <Cena h={214} t="De 4 em 4 casas, o número é o mesmo" r="Em duas linhas de quatro: 5, 9, 4, 12 e de novo 5, 9, 4, 12. O 7º está embaixo do 3º, e o 8º, embaixo do 4º. Cada linha soma 30">
          <Tx x={96} y={52} s={12.5} a="end" b={400} c={cor.cinza} f>
            1º ao 4º
          </Tx>
          <Tx x={96} y={144} s={12.5} a="end" b={400} c={cor.cinza} f>
            5º ao 8º
          </Tx>
          {caixa(0, 26, 5, 1, "escura")}
          {caixa(1, 26, 9, 2, "escura")}
          {caixa(2, 26, 4, 3, "vazia")}
          {caixa(3, 26, 12, 4, "vazia")}
          {caixa(0, 118, 5, 5, "vazia")}
          {caixa(1, 118, 9, 6, "vazia")}
          {caixa(2, 118, 4, 7, "escura")}
          {caixa(3, 118, 12, 8, "alvo")}
          <Seta x1={cx(2)} y1={113} x2={cx(2)} y2={74} c={cor.azul} />
          <Seta x1={cx(3)} y1={73} x2={cx(3)} y2={112} c={cor.azul} />
          <Fala x={cx(2) - 10} y={98} n={2} a="end">
            {"sobe igual"}
          </Fala>
          <Fala x={cx(3) + 12} y={98} n={3}>
            {"desce igual"}
          </Fala>
          <Tx x={cx(3) + 40} y={52} s={14} a="start" c={cor.verde} f>
            somam 30
          </Tx>
          <Fala x={280} y={194} n={1} a="middle">
            {"quem entra vale o mesmo que quem saiu: a fila volta de 4 em 4"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Ver que a soma fixa obriga a repetição",
        s: "Comparo o grupo do 1º ao 4º com o grupo do 2º ao 5º. Só saiu o 1º e só entrou o 5º, e o total continuou 30. Então o 5º é igual ao 1º. Isso vale em qualquer ponto: cada número é igual ao de quatro casas antes.",
      },
      {
        t: "Levar o 7º para o primeiro grupo",
        s: "O 7º parecia longe demais para servir. Voltando quatro casas, ele me entrega o 3º.",
        c: ["@p{7} - 4 = @p{3} // o 3º também é 4"],
      },
      {
        t: "Completar os 30 e descer para o 8º",
        s: "Já temos três números do primeiro grupo. O que falta para 30 é o 4º, e o 8º fica quatro casas depois dele, logo abaixo no desenho.",
        c: ["30 - 5 - 9 - 4 = 12 // o 4º, e também o 8º"],
      },
    ],
    ok: "Escrevo as oito casas, 5, 9, 4, 12, 5, 9, 4, 12, e somo um grupo que começa em outro lugar. Do 3º ao 6º: #4 + 12 + 5 + 9 = 30#.",
    erro: [["Deu 16?", "Fez #30 - 5 - 9# e parou. Faltou tirar o 3º, que vem do 7º."]],
    muda: [["Se a banca desse o 5º no lugar do 7º", "Não ajudaria. O 5º e o 1º ocupam a mesma casa do bloco, e seriam uma informação só."]],
  },

  "blocos-crescem": {
    r: "H",
    fig: () => {
      const fim = [1, 3, 6, 10, 15, 21, 28, 36];
      return (
        <Cena h={236} t="Uma linha para cada letra, e o total ao lado" r="Linhas de A a H, com 1 a 8 letras. Elas acabam nas posições 1, 3, 6, 10, 15, 21, 28 e 36. A 30ª é a segunda casa da linha do H">
          {fim.map((f, i) => {
            const n = i + 1;
            const y = 8 + i * 25;
            const letra = "ABCDEFGH"[i];
            return (
              <g key={letra}>
                {de(0, i).map((k) => (
                  <Caixa key={k} chata x={34 + k * 32} y={y} w={32} h={22} t={letra} s={13} e={n === 8 ? (k === 1 ? "alvo" : "normal") : k === i ? "clara" : "normal"} />
                ))}
                <Tx x={34 + n * 32 + 10} y={y + 16} s={12.5} a="start" b={n >= 7 ? 600 : 400} c={n >= 7 ? cor.tinta : cor.cinza} f>
                  {`acaba na ${f}ª`}
                </Tx>
              </g>
            );
          })}
          <N x={228} y={69} n={1} />
          <N x={362} y={169} n={2} />
          <Tx x={50} y={222} s={12.5} b={400} c={cor.azul} f>
            29
          </Tx>
          <Tx x={82} y={222} s={12.5} b={700} c={cor.azul} f>
            30
          </Tx>
          <Fala x={118} y={225} n={3}>
            {"30 - 28 = **2**: o segundo H"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Anotar onde cada letra acaba",
        s: "O A ocupa 1 lugar, o B ocupa 2, o C ocupa 3. Os blocos não têm o mesmo tamanho, então dividir não funciona aqui. Eu vou somando os tamanhos: 1, 3, 6, 10, 15, 21.",
      },
      {
        t: "Parar no último total antes do 30",
        s: "Procuro o maior total que ainda não chegou à posição pedida, e o seguinte, que já passou dela.",
        c: ["1 + 2 + … + 7 = 28 // fim da 7ª letra, o G", "28 + 8 = 36 // fim da 8ª letra, o H"],
        solta: true,
      },
      {
        t: "Ver em que bloco o 30 caiu",
        s: "Ele está depois do 28 e antes do 36, dentro do bloco da 8ª letra. A, B, C, D, E, F, G, **H**.",
      },
    ],
    ok: "O 28 também sai pela soma da PA: #(1 + 7)*7 ÷ 2 = 28#. E a 30ª fica só duas casas depois dele.",
    erro: [["Marcou G?", "O último G é o 28º. A 29ª e a 30ª já são H."]],
    muda: [["“a 28ª letra”", "É o limite: ela fecha o bloco do G e ainda pertence a ele."]],
  },

  giro: {
    r: "À 4ª",
    fig: () => {
      const cx = (i: number) => 50 + i * 92;
      return (
        <Cena h={178} t="Seis giros de 60° fecham a volta" r="Seis mostradores com o ponteiro girando 60 graus por vez, no sentido horário. A 40ª figura é igual à 4ª, com o ponteiro para baixo">
          {de(0, 5).map((i) => {
            const a = (i * Math.PI) / 3;
            const [sx, cy] = [Math.sin(a), Math.cos(a)];
            return (
              <g key={i}>
                <circle cx={cx(i)} cy={52} r={32} fill={i === 3 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.8} />
                {de(0, 5).map((k) => (
                  <circle key={k} cx={cx(i) + 27 * Math.sin((k * Math.PI) / 3)} cy={52 - 27 * Math.cos((k * Math.PI) / 3)} r={1.6} fill={cor.cinza} />
                ))}
                <Seta x1={cx(i) - 9 * sx} y1={52 + 9 * cy} x2={cx(i) + 23 * sx} y2={52 - 23 * cy} e={3.2} />
                <circle cx={cx(i)} cy={52} r={3.4} fill={cor.tinta} />
                <Pos x={cx(i)} y={103} n={i + 1} cheio={i === 3} />
                {i < 5 && (
                  <Tx x={cx(i) + 46} y={15} s={12} c={cor.verm} f>
                    +60°
                  </Tx>
                )}
              </g>
            );
          })}
          <Tx x={cx(3)} y={131} s={13} c={cor.azul} f>
            a 40ª cai aqui
          </Tx>
          <Fala x={140} y={163} n={1} a="middle">
            {"360 ÷ 60 = **6** figuras no bloco"}
          </Fala>
          <Fala x={420} y={163} n={2} a="middle">
            {"40 ÷ 6 = 6 voltas, resto @r{4}"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Ver quantos giros fecham a volta",
        s: "A figura só repete a posição depois de uma volta inteira, que tem 360°. Esse número de giros é o tamanho do bloco.",
        c: ["360 ÷ 60 = 6 // figuras no bloco"],
      },
      {
        t: "Dividir a posição por 6",
        s: "Daqui em diante é ciclo comum. As voltas completas não mudam nada, e o resto diz com qual das primeiras ela combina.",
        c: ["@p{40} ÷ 6 = 6, resto @r{4} // 6 voltas, e a 4ª do bloco"],
      },
    ],
    ok: "Pelos giros: da 1ª à 40ª são 39, e da 1ª à 4ª são 3. A diferença é #39 - 3 = 36#, que são 6 voltas exatas. As duas estão na mesma posição.",
    erro: [
      ["Marcou a 6ª?", "Leu o quociente. Nesta conta o 6 aparece duas vezes, como tamanho do bloco e como número de voltas, e nenhum dos dois diz o lugar."],
      ["Marcou a 3ª?", "Dividiu os 39 giros. O resto 3 quer dizer três giros **depois** da 1ª, e isso é a 4ª."],
    ],
    muda: [["“no sentido anti-horário”", "O bloco continua com 6, e a 40ª continua igual à 4ª. O que muda é para onde a 2ª e a 3ª apontam."]],
  },

  "duas-mudancas": {
    r: "Um :qua: escuro",
    fig: () => {
      const f: NomeForma[] = ["tri", "cir", "qua", "los"];
      const pos = [1, 2, 3, 4, null, 21, 22, 23];
      const X = (i: number) => 104 + i * 60;
      return (
        <Cena h={214} t="Uma linha para a forma, outra para a cor" r="Na linha da forma, triângulo, círculo, quadrado, losango. Na linha da cor, escura e clara. Na 23ª posição, as duas linhas dão quadrado e escura">
          <rect x={X(7) - 27} y={6} width={54} height={196} rx={6} fill={cor.marcaF} stroke={cor.marca} strokeWidth={2} />
          <Fala x={2} y={36} n={2}>
            {"forma"}
          </Fala>
          <Fala x={2} y={86} n={3}>
            {"cor"}
          </Fala>
          <Fala x={2} y={142} n={1}>
            {"figura"}
          </Fala>
          <Traco d={`M${X(0) - 26} 108H${X(7) + 26}`} c={cor.cinza} e={1.2} tr="4 4" />
          {pos.map((p, i) =>
            p == null ? (
              <g key={i}>
                <Pontos x={X(i)} y={36} />
                <Pontos x={X(i)} y={86} />
                <Pontos x={X(i)} y={142} />
              </g>
            ) : (
              <g key={i}>
                <Contorno n={f[(p - 1) % 4] as "tri" | "cir" | "qua" | "los"} x={X(i)} y={31} r={13} c="#8f98ab" />
                <rect x={X(i) - 18} y={70} width={36} height={22} rx={4} fill={p % 2 ? cor.tinta : cor.papel} stroke={cor.tinta} strokeWidth={1.7} />
                <Forma n={(p % 2 ? f[(p - 1) % 4] : `${f[(p - 1) % 4]}v`) as NomeForma} x={X(i)} y={137} r={16} />
                <Pos x={X(i)} y={182} n={p} cheio={p === 23} />
              </g>
            ),
          )}
          <Tx x={X(1) + 30} y={62} s={12} b={400} c={cor.cinza} f>
            volta de 4 em 4
          </Tx>
          <Tx x={X(1) + 30} y={104} s={12} b={400} c={cor.cinza} f>
            volta de 2 em 2
          </Tx>
        </Cena>
      );
    },
    p: [
      {
        t: "Separar as duas mudanças",
        s: "A forma volta de 4 em 4 e a cor volta de 2 em 2. São tamanhos diferentes, então eu trato como duas filas: resolvo uma, esqueço dela, resolvo a outra e só junto no fim.",
      },
      {
        t: "Resolver a forma",
        s: "O ciclo é :tri: :cir: :qua: :los:, com quatro casas.",
        c: ["@p{23} ÷ 4 = 5, resto @r{3} // a 3ª do ciclo, o quadrado"],
      },
      {
        t: "Resolver a cor",
        s: "A primeira é escura e a segunda é clara. De duas em duas, basta ver se o número é ímpar ou par.",
        c: ["@p{23} ÷ 2 = 11, resto @r{1} // a 1ª do par, escura"],
      },
    ],
    ok: "As duas voltam juntas de 4 em 4, pois 4 já é par. Então a 23ª tem de ser igual à 3ª. A 3ª é um :qua:, e escuro. Bateu.",
    erro: [["Respondeu quadrado claro?", "A forma está certa. A cor escorregou: a 1ª é escura, então todas as ímpares são."]],
    muda: [["“a 24ª figura”", "#24 ÷ 4 = 6#, resto 0: a última forma, o losango. E 24 é par: fica :losv:, claro."]],
  },

  sobrepor: {
    r: "As duas casas de baixo",
    fig: () => (
      <Cena h={226} t="Primeiro descubro quem é cada uma, depois junto" r="Os quatro quadros do ciclo. A 12ª figura é igual à 4ª, com a casa de baixo à esquerda. A 15ª é igual à 3ª, com a de baixo à direita. Juntas, ficam pintadas as duas de baixo">
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <Quadro x={96 + i * 106} y={10} c={20} p={[i]} />
            <Tx x={116 + i * 106} y={67} s={12.5} c={cor.azul} f>
              {`${i + 1}ª`}
            </Tx>
          </g>
        ))}
        <Tx x={60} y={35} s={12.5} b={400} c={cor.cinza} f>
          o ciclo
        </Tx>
        <Traco d="M20 84H540" c={cor.cinza} e={1.2} tr="4 4" />
        <Quadro x={62} y={102} c={32} p={[3]} />
        <Quadro x={232} y={102} c={32} p={[2]} />
        <Tx x={179} y={143} s={26} f>
          +
        </Tx>
        <Tx x={349} y={143} s={26} f>
          =
        </Tx>
        <rect x={394} y={94} width={80} height={80} rx={6} fill={cor.marca} />
        <Quadro x={402} y={102} c={32} p={[2, 3]} />
        <Fala x={94} y={190} n={1} a="middle">
          {"12ª: resto @r{0}"}
        </Fala>
        <Tx x={94} y={211} s={12.5} b={400} c={cor.azul} f>
          igual à 4ª
        </Tx>
        <Fala x={264} y={190} n={1} a="middle">
          {"15ª: resto @r{3}"}
        </Fala>
        <Tx x={264} y={211} s={12.5} b={400} c={cor.azul} f>
          igual à 3ª
        </Tx>
        <Fala x={434} y={196} n={2} a="middle">
          {"as duas marcas"}
        </Fala>
      </Cena>
    ),
    p: [
      {
        t: "Descobrir quem é cada figura",
        s: "Eu ainda não penso em sobrepor. São duas perguntas de ciclo, com bloco de 4, e uma delas cai no resto 0.",
        c: ["@p{12} ÷ 4 = 3, resto @r{0} // fechou o bloco: igual à 4ª", "@p{15} ÷ 4 = 3, resto @r{3} // igual à 3ª"],
        solta: true,
      },
      {
        t: "Passar as marcas para um quadro só",
        s: "A 4ª tem pintada a casa de baixo, à esquerda. A 3ª, a de baixo, à direita. Desenho um quadro vazio e copio as duas marcas, como se as figuras fossem folhas transparentes. O que está pintado em uma delas aparece.",
      },
    ],
    ok: "Conto as marcas antes de olhar as alternativas. Cada figura trouxe uma, em casas diferentes, então o resultado tem de ter duas.",
    erro: [["Pintou a de cima, à esquerda?", "Leu o resto 0 da 12ª como se fosse a 1ª figura. Resto 0 é a última do bloco."]],
    muda: [["“a 12ª e a 16ª”", "As duas deixam resto 0 e são o mesmo quadro. Fica uma casa pintada só: sobrepor não soma nem apaga."]],
  },

  crescem: {
    r: "20 triângulos",
    fig: () => {
      const L = 46;
      const H = 40;
      const y = 74;
      const palito = (x1: number, y1: number, x2: number, y2: number, novo: boolean) => {
        const c = novo ? cor.verm : cor.tinta;
        return (
          <g key={`${x1}-${y1}-${x2}-${y2}`}>
            <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke={c} strokeWidth={3.2} strokeLinecap="round" />
            <circle cx={x2} cy={y2} r={3.4} fill={c} />
          </g>
        );
      };
      const p = (x: number, k: number): [number, number] => [x + (k * L) / 2, k % 2 ? y - H : y];
      const fila = (x: number, n: number) => (
        <g>
          {palito(...p(x, 0), ...p(x, 1), false)}
          {palito(...p(x, 1), ...p(x, 2), false)}
          {palito(...p(x, 0), ...p(x, 2), false)}
          {de(2, n).flatMap((t) => [palito(...p(x, t), ...p(x, t + 1), true), palito(...p(x, t - 1), ...p(x, t + 1), true)])}
        </g>
      );
      return (
        <Cena h={214} t="Cada triângulo novo aproveita um palito do vizinho" r="Um triângulo usa 3 palitos, dois usam 5 e três usam 7. Os palitos novos são sempre 2. Com 41 palitos, o 3 inicial e mais 19 pares de 2">
          {fila(40, 1)}
          {fila(160, 2)}
          {fila(312, 3)}
          <Tx x={450} y={62} s={20} f>
            …
          </Tx>
          <Pos x={63} y={98} n={1} />
          <Pos x={194} y={98} n={2} />
          <Pos x={358} y={98} n={3} />
          <Tx x={92} y={103} s={14} a="start" f>
            3
          </Tx>
          <Tx x={212} y={103} s={14} a="start" f>
            3 + 2
          </Tx>
          <Tx x={376} y={103} s={14} a="start" f>
            3 + 2 + 2
          </Tx>
          <Fala x={184} y={22} n={1}>
            {"entram só @r{2}"}
          </Fala>
          <rect x={26} y={130} width={36} height={30} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.5} />
          <Tx x={44} y={150} s={14}>
            3
          </Tx>
          {de(0, 18).map((i) => (
            <g key={i}>
              <rect x={62 + i * 24.6} y={130} width={24.6} height={30} fill={cor.vermF} stroke={cor.verm} strokeWidth={1.2} />
              <Tx x={74.3 + i * 24.6} y={150} s={13} c={cor.verm}>
                2
              </Tx>
            </g>
          ))}
          <Tx x={44} y={178} s={12} c={cor.azul} f>
            o 1º
          </Tx>
          <Chave x1={62} x2={62 + 19 * 24.6} y={170} c={cor.azul} />
          <Fala x={296} y={194} n={2} a="middle">
            {"41 - 3 = 38, e 38 ÷ 2 = @p{19 triângulos novos}"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Ver quantos palitos cada triângulo novo gasta",
        s: "O primeiro usa 3. Do segundo em diante, um lado já está pronto, emprestado do vizinho, e entram só 2, os vermelhos do desenho. É uma PA que começa em 3 e tem razão 2.",
      },
      {
        t: "Contar os triângulos que cabem em 41 palitos",
        s: "Repare no que a banca entregou: o 41 é o valor, e a quantidade de triângulos é o lugar. Tiro o primeiro, reparto o resto de 2 em 2 e devolvo o primeiro no fim.",
        c: ["41 - 3 = 38 // palitos que sobram depois do 1º", "38 ÷ @r{2} = @p{19} // triângulos novos", "@p{19} + 1 = @p{20} // com o primeiro"],
      },
    ],
    ok: "Refaço a ida com 20 triângulos: #3 + 19*2 = 41#. Usou todos os palitos, sem sobra.",
    erro: [
      ["Deu 19?", "Esqueceu o primeiro triângulo, que não é um pulo."],
      ["Deu 13?", "Dividiu 41 por 3, como se cada triângulo fosse solto. Eles dividem um lado."],
    ],
    muda: [["“com 42 palitos”", "Sobram 39 depois do primeiro, e #39 ÷ 2 = 19#, resto 1. Continuam 20 triângulos, e um palito fica na caixa."]],
  },

  letras: {
    r: "O",
    fig: () => {
      const w = 35;
      const X = (i: number) => 18 + i * w + w / 2;
      const dadas = [2, 5, 8, 11];
      return (
        <Cena h={156} t="Letra vira número, e o número volta a ser letra" r="Alfabeto de A a O com os números de 1 a 15. C é 3, F é 6, I é 9, L é 12 e O é 15, de 3 em 3">
          <Casas x={18} y={48} w={w} h={36} c={[..."ABCDEFGHIJKLMNO"]} pos={de(1, 15)} fs={16} e={(i) => (i === 14 ? "alvo" : dadas.includes(i) ? "escura" : "normal")} />
          {[2, 5, 8, 11].map((i) => (
            <Arco key={i} x1={X(i) + 4} x2={X(i + 3) - 4} y={44} h={20} t="+3" />
          ))}
          <Fala x={18} y={130} n={1}>
            {"C, F, I, L são 3, 6, 9, 12"}
          </Fala>
          <Fala x={543} y={130} n={2} a="end">
            {"12 + @r{3} = **15**, a letra O"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Trocar cada letra pelo número dela",
        s: "Olhando só as letras eu não vejo regra. Escrevo a tira do alfabeto e o lugar de cada uma: C é a 3ª, F é a 6ª, I é a 9ª e L é a 12ª. “Alfabeto de 26 letras” avisa que o K entra na contagem.",
      },
      {
        t: "Continuar com números e voltar para letra",
        s: "3, 6, 9, 12: soma 3. Achado o número, leio na tira qual letra mora ali.",
        c: ["12 + @r{3} = 15 // a 15ª letra: L, M, N, **O**"],
      },
    ],
    ok: "Entre uma letra e a próxima eu pulo sempre duas: C (D, E) F (G, H) I (J, K) L (M, N) O.",
    erro: [["Marcou N?", "Contou o próprio L como o primeiro dos três. Andar 3 a partir dele é M, N, O."]],
    muda: [["“no alfabeto de 23 letras”", "Sem o K, o L vira a 11ª, e 3, 6, 9, 11 deixa de ter o mesmo pulo. Por isso eu leio qual é o alfabeto antes de tudo."]],
  },

  semana: {
    r: "Segunda-feira",
    fig: () => {
      const dias = ["sex", "sáb", "dom", "seg", "ter", "qua", "qui"];
      const w = 58;
      const linha = (y: number, a: number, alvo?: boolean) => <Casas x={78} y={y} w={w} h={26} c={de(a, a + 6)} fs={14} e={(i) => (alvo && i === 3 ? "alvo" : alvo && i > 3 ? "vazia" : i === 0 ? "clara" : "normal")} />;
      return (
        <Cena h={196} t="De 7 em 7 dias, volta a sexta" r="Calendário que começa na sexta, com os dias 0 a 6, 7 a 13 e, depois de seis semanas, 42 a 48. O 45 cai na coluna da segunda">
          {dias.map((d, i) => (
            <Tx key={d} x={78 + i * w + w / 2} y={20} s={14} c={i === 3 ? cor.tinta : i === 0 ? cor.azul : cor.cinza} f>
              {d}
            </Tx>
          ))}
          {linha(30, 0)}
          {linha(56, 7)}
          <Tx x={78 + w / 2} y={101} s={20} f>
            …
          </Tx>
          {linha(112, 42, true)}
          <Tx x={70} y={48} s={12.5} a="end" b={400} c={cor.cinza} f>
            hoje é 0
          </Tx>
          <Fala x={70} y={130} n={1} a="end">
            {"@p{42}"}
          </Fala>
          {[1, 2, 3].map((k) => (
            <Arco key={k} x1={78 + (k - 0.5) * w + 4} x2={78 + (k + 0.5) * w - 4} y={142} h={14} t={`+${k}`} baixo s={12} />
          ))}
          <N x={78 + 4 * w + 8} y={158} n={2} />
          <Fala x={280} y={188} a="middle">
            {"6 semanas são 42 dias, e é sexta outra vez. Faltam @r{3}"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Tirar as semanas inteiras",
        s: "Se você descer a coluna da sexta no desenho, os dias são 0, 7, 14, até 42. A cada 7 dias cai no mesmo dia da semana. Então semana inteira não muda nada, e só interessa o que passar delas.",
        c: ["45 ÷ 7 = 6, resto @r{3} // 6 semanas e mais 3 dias"],
      },
      {
        t: "Andar os 3 dias que sobraram",
        s: "“Daqui a” conta a partir de amanhã. A sexta de hoje é o zero, sábado é 1, domingo é 2 e **segunda** é 3.",
      },
    ],
    ok: "Paro no dia 42, que é #6*7 = 42#: sexta. Então o 43 é sábado, o 44 é domingo e o 45 é segunda.",
    erro: [["Deu domingo?", "Contou a sexta de hoje como 1. Hoje é de onde eu saio, e não o primeiro passo."]],
    muda: [["“contando hoje como o 1º dia, em que dia cai o 45º?”", "O 45 virou lugar, e até ele são 44 dias: #44 ÷ 7 = 6#, resto 2. Aí sim, domingo."]],
  },

  andam: {
    r: "Na casa 7",
    fig: () => {
      const c = 48;
      const lugar = [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [1, 2], [0, 2], [0, 1]];
      const [X, Y] = [24, 18];
      const passo: Record<number, number> = { 2: 1, 3: 2, 4: 3, 5: 4, 6: 5 };
      return (
        <Cena h={186} t="Três voltas não contam. Ando só as 6 que sobraram" r="Contorno de 8 casas numeradas no sentido horário. A peça sai da casa 1 e, com 30 casas andadas, dá três voltas e anda mais 6, parando na casa 7">
          {lugar.map(([a, b], i) => (
            <g key={i}>
              <rect x={X + a * c} y={Y + b * c} width={c} height={c} fill={i === 6 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.7} />
              <Tx x={X + a * c + 9} y={Y + b * c + 14} s={12} c={cor.azul}>
                {i + 1}
              </Tx>
              {passo[i + 1] && (
                <Tx x={X + a * c + c / 2 + 3} y={Y + b * c + c / 2 + 9} s={17} c={cor.verm}>
                  {passo[i + 1]}
                </Tx>
              )}
            </g>
          ))}
          <circle cx={X + c / 2 + 3} cy={Y + c / 2 + 3} r={13} fill="none" stroke={cor.cinza} strokeWidth={1.7} strokeDasharray="3 3" />
          <circle cx={X + c / 2 + 3} cy={Y + 2.5 * c + 3} r={14} fill={cor.tinta} />
          <Tx x={X + c / 2 + 3} y={Y + 2.5 * c + 8.5} s={15} c={cor.papel}>
            6
          </Tx>
          <Tx x={X + 1.5 * c} y={Y + 1.5 * c} s={14} c={cor.cinza}>
            8
          </Tx>
          <Tx x={X + 1.5 * c} y={Y + 1.5 * c + 14} s={12} b={400} c={cor.cinza}>
            casas
          </Tx>
          <Fala x={206} y={36} n={1}>
            {"@p{10 pulos} de @r{3} = 30 casas andadas"}
          </Fala>
          {[8, 8, 8, 6].map((v, i) => (
            <g key={i}>
              <rect x={206 + i * 88} y={54} width={v * 11} height={32} fill={i < 3 ? cor.claro : cor.vermF} stroke={i < 3 ? cor.cinza : cor.verm} strokeWidth={1.5} />
              <Tx x={206 + i * 88 + v * 5.5} y={75} s={13.5} c={i < 3 ? cor.cinza : cor.verm}>
                {i < 3 ? `volta ${i + 1}` : "6"}
              </Tx>
            </g>
          ))}
          <Fala x={206} y={114} n={2}>
            {"30 ÷ 8 = 3 voltas, resto @r{6}"}
          </Fala>
          <Fala x={206} y={148} n={3}>
            {"saio da casa 1 e ando 6: **casa 7**"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Contar quantas casas ela andou",
        s: "Na 1ª figura a peça está parada na casa 1. Ela só começa a andar da 1ª para a 2ª, então até a 11ª são 10 pulos. Cada pulo vale 3 casas.",
        c: ["@p{11} - 1 = @p{10} // pulos", "@p{10}*@r{3} = 30 // casas andadas ao todo"],
        solta: true,
      },
      {
        t: "Jogar fora as voltas completas",
        s: "O contorno tem 8 casas. Andar 8 é parar no mesmo lugar, então só o que sobra muda a posição.",
        c: ["30 ÷ 8 = 3, resto @r{6} // 3 voltas e mais 6 casas"],
      },
      {
        t: "Andar as 6 a partir da casa 1",
        s: "A casa de saída não conta como passo. No desenho, os números vermelhos são os passos: ando 2, 3, 4, 5, 6, **7**, e foram seis.",
        c: ["1 + @r{6} = 7 // a casa de chegada"],
      },
    ],
    ok: "Escrevo a casa em cada figura, de 3 em 3: 1, 4, 7, 2, 5, 8, 3, 6, 1, 4, **7**. O décimo primeiro número é o 7.",
    erro: [
      ["Deu casa 6?", "Leu o resto como se fosse a casa. Aqui ele diz quanto andar depois da saída."],
      ["Deu casa 2?", "Usou 11 pulos. A 1ª figura ainda não andou nada."],
    ],
    muda: [["“na 9ª figura”", "São 8 pulos e 24 casas, com resto 0. Só voltas completas: a peça está na casa 1 outra vez."]],
  },

  dentro: {
    r: "23",
    fig: () => {
      const tri = (cx: number, [a, b, d]: number[], m: number, i: number) => (
        <g key={cx}>
          <path d={`M${cx} 34L${cx - 66} 138H${cx + 66}Z`} fill={cor.papel} stroke={cor.tinta} strokeWidth={2} strokeLinejoin="round" />
          <Pilula x={cx - 35} y={84} t="×" s={14} />
          <Pilula x={cx + 35} y={84} t="+" s={14} />
          {[
            [cx, 28, a],
            [cx - 66, 138, b],
            [cx + 66, 138, d],
          ].map(([x, y, v]) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r={17} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.8} />
              <Tx x={x} y={y + 6} s={17}>
                {v}
              </Tx>
            </g>
          ))}
          <Caixa x={cx - 21} y={92} w={42} h={32} t={m} e={i === 3 ? "alvo" : "clara"} s={17} />
          <Fala x={cx} y={181} n={i} a="middle">
            {i === 3 ? `${a} × ${b} + ${d} = **${m}**` : `${a} × ${b} + ${d} = ${m}`}
          </Fala>
        </g>
      );
      return (
        <Cena h={196} t="Cima vezes esquerda, mais direita" r="Três triângulos. 6 vezes 2 mais 3 dá 15, 4 vezes 5 mais 1 dá 21 e 7 vezes 3 mais 2 dá 23">
          {tri(98, [6, 2, 3], 15, 1)}
          {tri(280, [4, 5, 1], 21, 2)}
          {tri(462, [7, 3, 2], 23, 3)}
        </Cena>
      );
    },
    p: [
      {
        t: "Tentar chegar ao 15 com o 6, o 2 e o 3",
        s: "O número do meio é o maior, e costuma ser o resultado. Testo contas curtas até uma dar certo:",
        tre: [
          ["6 + 2 + 3", "Dá 11. Faltou."],
          ["6 × 2 × 3", "Dá 36. Passou."],
          ["6 × 2 + 3", "Dá 15. Serve para o primeiro."],
        ],
      },
      {
        t: "Cobrar a mesma conta do segundo",
        s: "Um triângulo só não prova nada. No segundo eu uso os mesmos lugares: o de cima vezes o da esquerda, mais o da direita.",
        c: ["4*5 + 1 = 21 // é o número do meio: a regra vale"],
      },
      {
        t: "Usar no terceiro",
        s: "Agora sim eu posso confiar nela.",
        v: [conta("7{o de cima} * 3{o da esquerda} + 2{o da direita} = 23{o do meio}")],
      },
    ],
    ok: "A regra fala de lugares, e não de tamanhos. “Os dois maiores multiplicados, mais o menor” daria #6*3 + 2 = 20# no primeiro triângulo, e o meio dele é 15.",
    erro: [
      ["Deu 13?", "Multiplicou o par errado: #7 + 3*2 = 13#."],
      ["Deu 12?", "Somou os três. No primeiro triângulo isso já não funcionava."],
    ],
  },

  nomes: {
    r: "S, de sábado",
    fig: () => {
      const d = ["segunda", "terça", "quarta", "quinta", "sexta", "sábado", "domingo"];
      const w = 72;
      const X = (i: number) => 28 + i * w + w / 2;
      const n = [19, 20, 17, 17, 19];
      return (
        <Cena h={176} t="Os números não mostram regra, as iniciais mostram" r="As letras S, T, Q, Q, S são as iniciais de segunda, terça, quarta, quinta e sexta. A próxima é S, de sábado">
          {n.map((v, i) => (
            <Tx key={i} x={X(i)} y={27} s={13} b={400} c={cor.cinza} f>
              {v}
            </Tx>
          ))}
          <Fala x={X(5) - 26} y={27} n={1}>
            {"sem regra nenhuma"}
          </Fala>
          {d.map((t, i) => (
            <g key={t}>
              <Caixa x={X(i) - 25} y={42} w={50} h={42} t={t[0].toUpperCase()} s={20} e={i === 5 ? "alvo" : i === 6 ? "vazia" : "normal"} />
              <Tx x={X(i)} y={105} s={13} c={i === 6 ? cor.cinza : cor.tinta} b={i === 5 ? 700 : 400} f>
                {t}
              </Tx>
            </g>
          ))}
          <Chave x1={X(2) - 25} x2={X(3) + 25} y={116} c={cor.azul} />
          <Fala x={(X(2) + X(3)) / 2} y={140} n={2} a="middle">
            {"dois Q seguidos: @p{quarta e quinta}"}
          </Fala>
          <Tx x={(X(2) + X(3)) / 2} y={164} s={12.5} b={400} c={cor.cinza} f>
            a lista encaixa nas cinco letras
          </Tx>
        </Cena>
      );
    },
    p: [
      {
        t: "Testar como número e desistir",
        s: "O primeiro teste com letras é o lugar no alfabeto. Aqui dá 19, 20, 17, 17, 19: sobe, desce, repete. Sem regra de número, as letras devem ser iniciais de uma lista conhecida.",
      },
      {
        t: "Achar a lista que encaixa em todas",
        s: "Duas letras Q seguidas são a pista: **q**uarta e **q**uinta. Começando em segunda, os dias da semana batem com as cinco letras. Depois de sexta vem **s**ábado.",
      },
    ],
    ok: "Leio cada letra com a palavra dela: segunda, terça, quarta, quinta, sexta. Cinco de cinco. Se uma falhasse, a lista seria outra.",
    erro: [
      ["Marcou D?", "Foi de sexta direto para domingo e pulou o sábado."],
      ["Marcou T?", "Achou que S, T recomeçava ali. Os dias são sete, e a volta só vem depois do domingo."],
    ],
    muda: [["“D, S, T, Q, Q, S, …”", "É a mesma lista, agora começando no domingo. A próxima continua sendo S."]],
  },

  escondidos: {
    r: "4",
    fig: () => {
      const w = 44;
      const u = ["2", "4", "8", "6"];
      const linha = (x: number, pot: string[], a: number, alvo?: boolean) => (
        <g>
          {pot.map((t, i) => (
            <Tx key={i} x={x + i * w + w / 2} y={34} s={12.5} b={400} c={cor.cinza} f>
              {t}
            </Tx>
          ))}
          <Casas x={x} y={44} w={w} h={36} c={u.slice(0, alvo ? 2 : 4)} pos={de(a, a + (alvo ? 1 : 3))} fs={18} e={(i) => (alvo && i === 1 ? "alvo" : "normal")} />
        </g>
      );
      return (
        <Cena h={176} t="O último algarismo dá voltas de 4 em 4" r="As potências de 2 terminam em 2, 4, 8 e 6, e recomeçam. O expoente 30 cai na segunda casa do ciclo, que é o 4">
          {linha(14, ["2", "4", "8", "16"], 1)}
          {linha(202, ["32", "64", "128", "256"], 5)}
          <Pontos x={406} y={68} />
          {linha(430, ["", ""], 29, true)}
          <Casas x={518} y={44} w={36} h={36} c={["8"]} e={() => "vazia"} fs={16} />
          <Tx x={474} y={34} s={12.5} b={400} c={cor.cinza} f>
            sem escrever
          </Tx>
          <Fala x={202} y={126} n={1} a="middle">
            {"o 32 termina em 2: @p{voltou ao começo}"}
          </Fala>
          <Fala x={390} y={160} n={2} a="middle">
            {"30 ÷ 4 = 7 voltas, resto @r{2}: a 2ª casa, **4**"}
          </Fala>
          <Tx x={118} y={160} s={12.5} b={400} c={cor.azul} f>
            em azul, o expoente
          </Tx>
        </Cena>
      );
    },
    p: [
      {
        t: "Seguir só o último algarismo",
        s: "O #2^{30}# tem dez algarismos, e ninguém espera que eu o escreva. Para saber como a próxima potência termina, basta o final da anterior. Calculo as primeiras até a unidade voltar.",
        c: ["2^1 = 2 // termina em 2", "2^2 = 4 // termina em 4", "2^3 = 8 // termina em 8", "2^4 = 16 // termina em 6", "2^5 = 32 // termina em 2: recomeçou"],
        solta: true,
      },
      {
        t: "Usar o expoente como posição",
        s: "O ciclo 2, 4, 8, 6 tem quatro casas, e o expoente diz em qual delas eu paro.",
        c: ["@p{30} ÷ 4 = 7, resto @r{2} // a 2ª casa do ciclo"],
        d: "Em 2, **4**, 8, 6, a segunda casa é o 4.",
      },
    ],
    ok: "Testo com um expoente pequeno que também deixa resto 2. #2^6 = 64#, e ele termina mesmo em 4.",
    erro: [
      ["Deu 2?", "Parou no resto. O 2 é o lugar no ciclo, e ainda falta ler quem mora nele."],
      ["Deu 0?", "Fez 2 vezes 30, que é 60. Expoente conta quantas vezes o 2 se multiplica."],
    ],
    muda: [["“as unidades de #2^{32}#”", "#32 ÷ 4 = 8#, resto 0: é a última casa do ciclo, o 6."]],
  },
};
