import { c as conta } from "../passos/tipos";
import { Arco, Caixa, Chave, Fila, Pilula, Pos, Tx, Visto, cor } from "../svg";
import { Cena, Fala, N, de, eixo } from "./pecas";
import type { Respostas } from "./tipos";

/* Parte 6: que conta montar. */
export const r5: Respostas = {
  palavras: {
    r: "Quer uma posição: a 19ª fileira, que tem 63 lugares",
    fig: () => {
      const e = eixo(6, 54, 38);
      return (
        <Cena h={204} t="“Mais de 60” começa depois do 60" r="Fileiras com 9, 12, reticências, 57, 60 e 63 lugares, nas posições 1, 2, 17, 18 e 19. O 60 não é mais de 60. A primeira que passa é a 19ª, com 63">
          <rect x={e.c(5) - 40} y={4} width={82} height={122} rx={6} fill={cor.verdeF} />
          <Fila t={[9, 12, "…", 57, 60, 63]} s={["+3", null, null, "+3", "+3"]} pos={[1, 2, null, 17, 18, 19]} w={54} g={38} h={42} y={54} alvo={[5]} />
          <Arco x1={e.c(1) + 4} x2={e.c(2) - 6} y={50} h={16} tracejado />
          <Arco x1={e.c(2) + 6} x2={e.c(3) - 4} y={50} h={16} tracejado />
          <Tx x={e.c(5) - 1} y={18} s={12.5} c={cor.verde}>
            mais de 60
          </Tx>
          <Visto x={e.c(4) + 24} y={114} ok={false} r={8} />
          <Tx x={e.c(4)} y={143} s={12.5} b={400} c={cor.verm} f>
            é 60, não passa
          </Tx>
          <N x={e.c(5) + 51} y={14} n={1} />
          <Chave x1={e.c(0)} x2={e.c(4)} y={158} c={cor.azul} />
          <Fala x={(e.c(0) + e.c(4)) / 2} y={181} n={2} a="middle">
            {"(60 - 9) ÷ 3 = @p{17 pulos}"}
          </Fala>
          <Fala x={e.c(5) + 34} y={181} n={3} a="end">
            {"mais 1: @p{18 pulos}"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Responder primeiro “o que ele quer”",
        s: "Antes de qualquer conta eu separo três trechos. O primeiro diz onde a conta termina, e o último diz se o 60 serve:",
        tre: [
          ["qual é a primeira fileira", "Quer uma posição, e não quantas cadeiras há nela."],
          ["3 a mais em cada fileira", "Soma fixa: PA de razão 3."],
          ["mais de 60", "O próprio 60 fica de fora."],
        ],
      },
      {
        t: "Ver quantos pulos levam até o 60",
        s: "O 60 é a marca. Tiro o ponto de partida e divido pelo pulo.",
        c: ["(60 - 9) ÷ @r{3} = @p{17} // pulos, sem sobra: caio em cima do 60"],
      },
      {
        t: "Atravessar a marca e virar posição",
        s: "Como o 60 não é mais de 60, dou mais um pulo. Depois somo a 1ª fileira, que não pulou. Voltando ao enunciado, ele pediu a fileira, então eu paro no 19.",
        c: ["@p{17} + 1 = @p{18} // pulos: a fileira de 63 lugares", "@p{18} + 1 = @p{19} // a posição dela"],
      },
    ],
    ok: "Olho as duas vizinhas da marca. A 18ª tem #9 + 17*3 = 60# lugares, que ainda não passa. A 19ª tem #9 + 18*3 = 63#.",
    erro: [
      ["Marcou a 18ª?", "Ela tem exatamente 60 lugares. A conta deu certinha, e é aí que a palavra do enunciado decide."],
      ["Respondeu 63?", "Esse é o número de lugares. A pergunta começa com “qual é a fileira”."],
    ],
    muda: [["“com pelo menos 60 lugares”", "Agora o 60 serve, e a resposta volta para a 18ª fileira."]],
  },

  traduzir: {
    r: "A 38ª e a 37ª",
    fig: () => {
      const e = eixo(5, 62, 40);
      const nomes = ["", "trigésima sétima", "antepenúltimo", "penúltimo", "último"];
      return (
        <Cena h={176} t="Contando do fim, o último já ocupa uma vaga" r="Posições 36 a 40. A 40ª é a do último, a 39ª é a do penúltimo e a 38ª é a do antepenúltimo. A 37ª é a trigésima sétima">
          {[36, 37, 38, 39, 40].map((v, i) => (
            <g key={v}>
              <Caixa x={e.c(i) - 31} y={48} w={62} h={42} t={`${v}ª`} s={18} e={i === 1 || i === 2 ? "alvo" : "normal"} />
              <Tx x={e.c(i)} y={i === 1 ? 128 : 111} s={13} b={i === 1 || i === 2 ? 600 : 400} f>
                {nomes[i] || " "}
              </Tx>
            </g>
          ))}
          <path d={`M${e.c(1)} 94V114`} stroke={cor.cinza} strokeWidth={1.2} strokeDasharray="3 3" />
          <Tx x={12} y={74} s={20} f>
            …
          </Tx>
          <Arco x1={e.c(4) - 4} x2={e.c(3) + 4} y={44} h={18} t="−1" c={cor.azul} />
          <Arco x1={e.c(3) - 4} x2={e.c(2) + 4} y={44} h={18} t="−1" c={cor.azul} />
          <Fala x={510} y={160} n={1} a="end">
            {"40 - 2 = @p{38}: voltei duas casas"}
          </Fala>
          <Fala x={40} y={160} n={2}>
            {"30 + 7 = @p{37}"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Contar do fim, com o último já valendo",
        s: "São 40 termos, então o último é o 40º. O **pen**último vem antes dele, no 39º. O **ante**penúltimo vem antes do penúltimo. Repare que eu voltei duas casas, e não três.",
        c: ["40 - 2 = @p{38} // o antepenúltimo"],
      },
      {
        t: "Traduzir a posição por extenso",
        s: "Trigésima é 30ª e sétima é 7ª. Lidas juntas, elas formam uma posição só, e não duas.",
        c: ["30 + 7 = @p{37} // a trigésima sétima"],
      },
    ],
    ok: "Conto quantos termos existem da 38ª em diante: 38, 39 e 40. São três, e “antepenúltimo” é justamente o terceiro de trás para a frente.",
    erro: [["Pôs o antepenúltimo na 37ª?", "Tirou 3 do 40. O próprio último já ocupa a primeira vaga da contagem."]],
    muda: [["“Uma sequência ilimitada”", "Aí não existe último, e a palavra antepenúltimo não faz sentido nenhum. O “tem 40 termos” é o que autoriza a pergunta."]],
  },

  conferir: {
    r: "Dá: todos os termos dessa PA são ímpares, e 200 é par",
    fig: () => {
      const pares = (x: number, n: number, nome: string) => {
        const col = Math.floor(n / 2);
        return (
          <g>
            {de(0, col - 1).map((i) => (
              <g key={i}>
                <circle cx={x + i * 12} cy={26} r={4} fill={cor.tinta} />
                <circle cx={x + i * 12} cy={39} r={4} fill={cor.tinta} />
              </g>
            ))}
            {n % 2 === 1 && <circle cx={x + col * 12} cy={39} r={5} fill={cor.verm} />}
            <Tx x={x + (col * 12) / 2 - 2} y={66} s={16} f>
              {nome}
            </Tx>
          </g>
        );
      };
      const caixas = [
        [196, 195, 32],
        [336, 201, 33],
        [476, 207, 34],
      ];
      return (
        <Cena h={204} t="Entram 6 pontos, e o que sobrava continua sobrando" r="O 9, o 15 e o 21 desenhados em pares de pontos: sempre sobra um. O 200 forma 100 pares e não sobra ninguém. O 33º termo é 201">
          {pares(20, 9, "9")}
          {pares(132, 15, "15")}
          {pares(280, 21, "21")}
          <Pilula x={98} y={33} t="+6" />
          <Pilula x={246} y={33} t="+6" />
          <Fala x={160} y={96} n={1} a="middle">
            {"sobra @r{um} em todos: ímpares"}
          </Fala>
          <path d="M424 10V100" stroke={cor.cinza} strokeWidth={1.3} strokeDasharray="4 4" />
          {de(0, 6).map((i) => (
            <g key={i}>
              <circle cx={442 + i * 12} cy={26} r={4} fill={cor.tinta} />
              <circle cx={442 + i * 12} cy={39} r={4} fill={cor.tinta} />
            </g>
          ))}
          <Tx x={536} y={38} s={18} f>
            …
          </Tx>
          <Tx x={490} y={66} s={16} f>
            200
          </Tx>
          <Fala x={490} y={96} n={2} a="middle">
            {"não sobra: par"}
          </Fala>
          <Arco x1={200} x2={332} y={136} h={14} t="+6" />
          <Arco x1={340} x2={472} y={136} h={14} t="+6" />
          {caixas.map(([x, v, p]) => (
            <g key={v}>
              <Caixa x={x - 27} y={140} w={54} h={34} t={v} s={16} e={v === 201 ? "alvo" : "normal"} />
              <Pos x={x} y={190} n={p} cheio={v === 201} />
            </g>
          ))}
          <Caixa x={246} y={144} w={42} h={26} t={200} s={14} e="fora" />
          <Fala x={16} y={162} n={3}>
            {"o 33º é **201**"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Ver o que a razão faz com o 9",
        s: "O 9 é ímpar: formando pares, sobra um, o ponto vermelho do desenho. O 6 é par e entra só com pares inteiros. Então quem sobrava continua sobrando, e todos os termos da fila são ímpares.",
      },
      {
        t: "Comparar com o 200",
        s: "O 200 se divide em pares e não sobra ninguém. Ele não pode ser o 33º termo, nem termo nenhum dessa PA. E eu ainda não calculei nada.",
      },
      {
        t: "Achar o certo, só para fechar",
        s: "Até a 33ª posição são 32 pulos.",
        v: [conta("9{o 1º termo} + 32{pulos|p} * 6{a razão|r} = 201{o 33º termo}")],
      },
    ],
    ok: "Os três termos dados confirmam a ideia: 9, 15 e 21 são ímpares. Se um deles fosse par, eu não poderia usar esse teste.",
    erro: [["E se alguém tivesse marcado 207?", "Ele é ímpar e passaria. Essa conferência elimina alternativa, porém não prova a certa: o 207 é o 34º."]],
    muda: [["“Na PA 9, 14, 19, …”", "A razão 5 é ímpar, e os termos se alternam: ímpar, par, ímpar, par. Aí o teste é outro: todos terminam em 9 ou em 4."]],
  },
};
