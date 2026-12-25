import { c as conta } from "../passos/tipos";
import { Arco, Caixa, Chave, Colunas, Fila, Pilula, Pos, Seta, Traco, Tx, Visto, cor } from "../svg";
import { Cena, DuasLinhas, Fala, N, de, eixo, rep } from "./pecas";
import type { Respostas } from "./tipos";

/* Partes 1 e 2: a leitura da sequência e a PA. */
export const r1: Respostas = {
  /* ------------------------------ parte 1 ------------------------------ */
  termo: {
    r: "#a_2 = 9#, e o 18 ocupa a 5ª posição",
    fig: () => {
      const e = eixo(5, 52, 40);
      return (
        <Cena h={188} t="Duas perguntas, dois sentidos" r="Fila 6, 9, 12, 15, 18 com as posições embaixo. Para a_2, entro pela posição 2 e saio com o valor 9. Para o 18, entro pelo valor e saio com a posição 5">
          <Fila t={[6, 9, 12, 15, 18]} w={52} g={40} h={44} y={60} alvo={[1, 4]} />
          <Seta x1={e.c(1)} y1={157} x2={e.c(1)} y2={137} c={cor.azul} />
          <Fala x={e.c(1)} y={175} n={1} a="middle">
            {"entro pelo @p{lugar 2}"}
          </Fala>
          <Seta x1={e.c(1)} y1={57} x2={e.c(1)} y2={36} />
          <Fala x={e.c(1)} y={27} a="middle">
            {"saio com o **valor 9**"}
          </Fala>
          <Fala x={e.c(4)} y={27} n={2} a="middle">
            {"entro pelo **valor 18**"}
          </Fala>
          <Seta x1={e.c(4)} y1={36} x2={e.c(4)} y2={57} />
          <Seta x1={e.c(4)} y1={137} x2={e.c(4)} y2={157} c={cor.azul} />
          <Fala x={e.c(4)} y={175} a="middle">
            {"saio com o @p{lugar 5}"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "O 2 de #a_2# é o lugar",
        s: "O número pequeno, embaixo da letra, diz em que caixa eu entro. Ele não diz quanto ela vale. Então eu conto as caixas a partir da esquerda, 1ª, 2ª, e leio o que está dentro da segunda.",
        c: ["a_{@p{2}} = 9 // na 2ª caixa mora o 9"],
      },
      {
        t: "“Que posição” manda entrar pelo valor",
        s: "Agora a banca entregou o 18, que é um valor, e escondeu o lugar. Eu faço o caminho contrário: procuro o 18 dentro das caixas e leio o número azul que está embaixo dele.",
        c: ["a_{@p{5}} = 18 // o 18 é o 5º da fila"],
      },
    ],
    ok: "Leio as duas em voz alta, sempre com a palavra “caixa”: na caixa 2 mora o 9, na caixa 5 mora o 18. Se a frase soar trocada, eu troquei lugar e valor.",
    erro: [["Respondeu 2 na primeira?", "O 2 já estava na pergunta. Ele é o endereço, e a banca queria saber quem mora nele."]],
    muda: [["“Que posição ocupa o 9?”", "É o mesmo 9, agora dado como valor. A resposta vira 2ª. Os números não mudaram, só o que veio pronto."]],
  },

  regra: {
    r: "O 1º é 3 e o 6º é 28",
    fig: () => (
      <Cena h={172} t="A regra é uma máquina: entra a posição, sai o termo" r="Entra a posição 1, multiplica por 5, dá 5, tira 2 e sai 3. Entra a posição 6, multiplica por 5, dá 30, tira 2 e sai 28">
        <rect x={112} y={30} width={272} height={130} rx={8} fill={cor.claro} stroke={cor.borda} strokeWidth={1.3} />
        <Fala x={248} y={20} n={1} a="middle">
          {"**5n - 2**: vezes 5, depois menos 2"}
        </Fala>
        <Fala x={52} y={20} n={2} a="middle">
          {"**entra**"}
        </Fala>
        <Fala x={450} y={20} a="middle">
          {"**sai**"}
        </Fala>
        {[
          [1, 5, 3],
          [6, 30, 28],
        ].map(([n, m, v], i) => {
          const y = 64 + i * 62;
          return (
            <g key={n}>
              <circle cx={52} cy={y} r={18} fill={cor.azulF} stroke={cor.azul} strokeWidth={1.7} />
              <Tx x={52} y={y + 6} s={17} c={cor.azul}>
                {n}
              </Tx>
              <Seta x1={76} y1={y} x2={120} y2={y} />
              <Caixa x={124} y={y - 18} w={58} h={36} t="×5" e="escura" />
              <Seta x1={187} y1={y} x2={217} y2={y} />
              <Caixa x={221} y={y - 18} w={52} h={36} t={m} />
              <Seta x1={278} y1={y} x2={308} y2={y} />
              <Caixa x={312} y={y - 18} w={58} h={36} t="−2" e="escura" />
              <Seta x1={375} y1={y} x2={418} y2={y} />
              <Caixa x={422} y={y - 20} w={56} h={40} t={v} e="alvo" s={19} />
              <Tx x={488} y={y + 5} s={13} a="start" c={cor.cinza} b={400} f>
                {`${n}º termo`}
              </Tx>
            </g>
          );
        })}
      </Cena>
    ),
    p: [
      {
        t: "Ler o #5n - 2# em português",
        s: "O #n# está guardando lugar para uma posição, e o 5 colado nele é multiplicação. Ou seja, a regra diz: pegue a posição, multiplique por 5 e só depois tire 2.",
      },
      {
        t: "Pôr a posição no lugar do #n#",
        s: "Para o 1º termo entra o 1. Para o 6º entra o 6. A regra é a mesma nas duas linhas, só mudou o que entrou.",
        c: ["5*@p{1} - 2 = 3 // o 1º termo", "5*@p{6} - 2 = 28 // o 6º termo"],
        solta: true,
        d: "Perceba que eu não passei pelo 5º para chegar ao 6º. Com a regra em #n#, cada termo depende só do próprio lugar.",
      },
    ],
    ok: "Do 1º ao 2º a fila sobe 5, pois #5*2 - 2 = 8#. Então do 1º ao 6º são 5 subidas de 5: #3 + 5*5 = 28#. Bateu.",
    erro: [
      ["Deu 20 no 6º?", "Você fez #6 - 2 = 4# antes de multiplicar. Sem parênteses, o 5 pega só o #n#."],
      ["Deu 54?", "Leu o #5n# como 56. Número colado em letra é multiplicação, e não dezena."],
    ],
    muda: [["“com #n# a partir de 0”", "O primeiro número a entrar passa a ser o 0, e o 1º termo vira #5*0 - 2 = -2#. O 3 cai para o segundo lugar."]],
  },

  procurar: {
    r: "20",
    fig: () => <DuasLinhas t="A regra está na fila dos pulos" r="Fila 5, 6, 8, 11, 15 e 20. Os pulos são 1, 2, 3, 4 e 5, e eles crescem de 1 em 1" termos={[5, 6, 8, 11, 15, 20]} pulos={["+1", "+2", "+3", "+4", "+5"]} embaixo={[1, 2, 3, 4, 5]} nome="os pulos" passo="+1" />,
    p: [
      {
        t: "Escrever quanto somou em cada pulo",
        s: "A banca não disse a regra, então quem procura somos nós. Eu copio a fila com espaço e anoto, em cima, cada número menos o anterior: #6 - 5 = 1#, #8 - 6 = 2#, #11 - 8 = 3# e #15 - 11 = 4#.",
      },
      {
        t: "Olhar só para os pulos",
        s: "Se você olhar a linha de baixo do desenho, os pulos são 1, 2, 3, 4. Eles não são iguais, porém sobem de 1 em 1. É aí que mora a regra, e não nos termos. Como ela serviu para os quatro pulos dados, posso continuar.",
        c: ["4 + 1 = @r{5} // o próximo pulo"],
      },
      {
        t: "Subir de volta para a fila",
        s: "O 5 ainda não é a resposta. Ele é quanto falta somar ao último termo.",
        c: ["15 + @r{5} = 20 // o próximo termo"],
      },
    ],
    ok: "Refaço a fila desde o começo. Saio do 5 e somo 1, depois 2, 3, 4 e 5. Ela fica dessa forma: 5, 6, 8, 11, 15, 20. Nenhum número dado ficou de fora.",
    erro: [
      ["Deu 19?", "Repetiu o último pulo, +4. Os pulos estão crescendo, então o seguinte é maior."],
      ["Parou no 5?", "Achou o pulo e esqueceu de somar ao 15."],
    ],
  },

  dois: {
    r: "Se for aritmética, 15. Se for geométrica, 27",
    fig: () => {
      const linha = (y: number, nome: string, op: string, fim: number, n: number) => (
        <g>
          <Tx x={6} y={y + 25} s={15} a="start" f>
            {nome}
          </Tx>
          <Fila x={170} y={y} w={56} g={66} h={40} t={[3, 9, fim]} s={[op, op]} pos={false} alvo={[2]} />
          <N x={492} y={y + 20} n={n} />
        </g>
      );
      return (
        <Cena h={226} t="Os dois primeiros não escolhem. A palavra escolhe" r="Na linha da aritmética, 3, 9 e 15, somando 6. Na linha da geométrica, 3, 9 e 27, multiplicando por 3. O 3 e o 9 são iguais nas duas">
          <rect x={158} y={8} width={202} height={186} rx={8} fill={cor.claro} stroke={cor.cinza} strokeWidth={1.3} strokeDasharray="5 4" />
          {linha(48, "aritmética", "+6", 15, 2)}
          {linha(142, "geométrica", "×3", 27, 3)}
          <Fala x={259} y={214} n={1} a="middle">
            {"o 3 e o 9 servem para as duas"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Ver as duas contas que levam do 3 ao 9",
        s: "Do 3 para o 9 eu posso ter somado 6 ou multiplicado por 3. Os dois jeitos chegam ao 9, e só com esses números não dá para decidir.",
        c: ["9 - 3 = @r{6} // se foi soma", "9 ÷ 3 = @r{3} // se foi multiplicação"],
        solta: true,
      },
      {
        t: "“Aritmética”: repito a soma",
        s: "Quem decide é a palavra, então eu a circulo antes de calcular. Aritmética soma sempre o mesmo número.",
        c: ["9 + @r{6} = 15 // o 3º termo da PA"],
      },
      {
        t: "“Geométrica”: repito a multiplicação",
        s: "Trocou só a palavra, e o mesmo 9 agora é multiplicado.",
        c: ["9*@r{3} = 27 // o 3º termo da PG"],
      },
    ],
    ok: "Leio cada fila inteira. Em 3, 9, 15 a diferença é 6 nos dois pulos. Em 3, 9, 27 a divisão dá 3 nos dois.",
    erro: [["Respondeu os dois trocados?", "Na PA a razão sai de uma subtração, e a fila soma. Na PG ela sai de uma divisão, e a fila multiplica."]],
    muda: [["Se ela começasse com 9 e 3", "A aritmética iria para #3 - 6 = -3#. A geométrica, que agora divide por 3, iria para 1."]],
  },

  resto: {
    r: "O 158 deixa resto 8. O 90 deixa resto 0",
    fig: () => {
      const reta = (y: number, v0: number, k: number) => (
        <g>
          <Seta x1={20} y1={y} x2={548} y2={y} />
          {de(0, 30).map((i) => (
            <path key={i} d={`M${40 + i * 16} ${y - (i % 15 ? 3 : 8)}v${i % 15 ? 6 : 16}`} stroke={i % 15 ? cor.cinza : cor.tinta} strokeWidth={i % 15 ? 1 : 2.2} />
          ))}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <Tx x={40 + i * 240} y={y + 25} s={14.5} f>
                {v0 + i * 15}
              </Tx>
              <Tx x={40 + i * 240} y={y + 41} s={12} b={400} c={cor.cinza} f>
                {`15 × ${k + i}`}
              </Tx>
            </g>
          ))}
        </g>
      );
      return (
        <Cena h={246} t="Até onde a tabuada do 15 cabe" r="Na reta de cima, 158 fica 8 casas depois de 150, que é 15 vezes 10. Na de baixo, 90 cai em cima de 15 vezes 6 e não sobra nada">
          {reta(76, 135, 9)}
          {de(1, 8).map((k) => (
            <g key={k}>
              <rect x={264 + k * 16} y={47} width={16} height={19} fill={cor.vermF} stroke={cor.verm} strokeWidth={1.1} />
              <Tx x={272 + k * 16} y={61} s={11} c={cor.verm}>
                {k}
              </Tx>
            </g>
          ))}
          <Traco d="M408 37V76" />
          <Caixa x={385} y={9} w={46} h={28} t={158} e="alvo" s={15} />
          <Fala x={374} y={28} n={1} a="end">
            {"sobram @r{8}"}
          </Fala>
          {reta(194, 75, 5)}
          <Traco d="M280 158V194" />
          <Caixa x={257} y={130} w={46} h={28} t={90} e="alvo" s={15} />
          <Fala x={316} y={149} n={2}>
            {"caiu em cima: sobra @r{0}"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Achar o último múltiplo de 15 que cabe no 158",
        s: "Vou pela tabuada do 15 até chegar perto. O #15*10 = 150# cabe. O #15*11 = 165# já passou. Fico com o 10 e conto quanto falta para o 158: são as casinhas vermelhas do desenho.",
        c: ["158 - 150 = @r{8} // ficaram sem grupo: é o resto"],
      },
      {
        t: "Fazer o mesmo com o 90",
        s: "Aqui a tabuada cai em cima do número: #15*6 = 90#. Não ficou ninguém sem grupo.",
        c: ["90 - 90 = @r{0} // a conta fechou"],
      },
    ],
    ok: "Volto pela multiplicação e devolvo o resto: #15*10 + 8 = 158# e #15*6 + 0 = 90#. E olho o tamanho: o resto precisa ser menor que 15. O 8 é.",
    erro: [
      ["Achou 5 ou 53?", "Veio da calculadora, que mostra 10,53… O que está depois da vírgula é pedaço de grupo, e não quantos sobraram."],
      ["Respondeu 10?", "O 10 é o quociente, a quantidade de grupos. A pergunta era o que ficou de fora deles."],
    ],
    muda: [["“Em 158 dias, quantos períodos completos de 15 dias existem?”", "Agora ele quer os grupos inteiros. A divisão é a mesma, e a resposta passa a ser o quociente: 10."]],
  },

  /* ------------------------------ parte 2 ------------------------------ */
  "pa-razao": {
    r: "−5",
    fig: () => {
      const e = eixo(4, 56, 56);
      return (
        <Cena h={180} t="Quem chegou vem primeiro na conta" r="Fila 14, 9, 4, −1 com pulos de −5. O 9 chegou e o 14 estava antes, então a conta é 9 menos 14">
          <Fila t={[14, 9, 4, -1]} s={rep("−5", 3)} w={56} g={56} h={42} y={46} pos={false} />
          <Tx x={e.c(0)} y={107} s={12.5} b={400} c={cor.cinza} f>
            estava antes
          </Tx>
          <Tx x={e.c(1)} y={107} s={12.5} b={400} c={cor.cinza} f>
            chegou
          </Tx>
          <Seta x1={e.c(1) - 8} y1={114} x2={150} y2={145} />
          <Seta x1={e.c(0) + 8} y1={114} x2={180} y2={145} c={cor.cinza} />
          <Fala x={116} y={165} n={1} s={18}>
            {"**9 - 14 = @r{−5}**".replace(/\*\*/g, "")}
          </Fala>
          <Fala x={312} y={164} n={2}>
            {"o @r{−5} se repete nos outros"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Escolher dois vizinhos e ver quem chegou",
        s: "Eu pego os dois primeiros, o 14 e o 9. O 9 chegou depois, então ele vem na frente da conta. O 14 estava antes, e é ele que eu tiro.",
        c: ["r = 9 - 14", "r = @r{-5} // cada termo é 5 a menos que o anterior"],
      },
      {
        t: "Ver se o −5 se repete",
        s: "Uma diferença só não prova que a fila é PA. Testo nos outros dois pares, inclusive no que passa pelo zero.",
        c: ["4 - 9 = @r{-5}", "-1 - 4 = @r{-5} // já devia 1 e desci mais 4"],
        solta: true,
      },
    ],
    ok: "Somo a razão e vejo se a fila volta: #14 + (-5) = 9#, #9 + (-5) = 4# e #4 + (-5) = -1#.",
    erro: [
      ["Deu 5?", "A subtração começou pelo 14, que veio antes. Com razão 5 a fila seria 14, 19, 24, e ela está descendo."],
      ["Deu −3 no último par?", "Perdeu o sinal do −1 e fez #1 - 4#."],
    ],
  },

  "pa-tipos": {
    r: "Crescente",
    fig: () => {
      const X = (v: number) => 40 + (v + 22) * 20;
      return (
        <Cena h={160} t="Os termos são negativos, e mesmo assim sobem" r="Reta numérica de −22 a 2. Os pulos de 6 vão de −20 para −14, para −8 e para −2, sempre para a direita">
          <Seta x1={16} y1={96} x2={552} y2={96} />
          {de(-11, 1).map((k) => (
            <path key={k} d={`M${X(2 * k)} 92v8`} stroke={cor.cinza} strokeWidth={1} />
          ))}
          <path d={`M${X(0)} 82v28`} stroke={cor.tinta} strokeWidth={2.4} />
          <Tx x={X(0)} y={126} s={15} f>
            0
          </Tx>
          <Arco x1={X(-20) + 6} x2={X(-14) - 6} y={86} h={24} t="+6" />
          <Arco x1={X(-14) + 6} x2={X(-8) - 6} y={86} h={24} t="+6" />
          <Arco x1={X(-8) + 6} x2={X(-2) - 6} y={86} h={24} t="+6" tracejado />
          {[-20, -14, -8, -2].map((v, i) => (
            <g key={v}>
              <circle cx={X(v)} cy={96} r={7} fill={i < 3 ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.7} strokeDasharray={i < 3 ? undefined : "3 2.4"} />
              <Tx x={X(v)} y={126} s={15} c={i < 3 ? cor.tinta : cor.cinza} f>
                {v}
              </Tx>
            </g>
          ))}
          <Fala x={70} y={28} n={1}>
            {"-14 - (-20) = @r{+6}"}
          </Fala>
          <Fala x={280} y={151} n={2} a="middle">
            {"cada pulo vai para a **direita**, e lá os números são maiores"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Achar a razão, com cuidado nos dois sinais",
        s: "Quem chegou é o −14 e quem estava antes é o −20. Tirar um número negativo é somar, então os dois sinais juntos viram um só, de mais.",
        c: ["r = -14 - (-20) // quem chegou, menos quem estava antes", "r = -14 + 20 // tirar −20 é somar 20", "r = @r{6} // positiva"],
      },
      {
        t: "Deixar o sinal da razão decidir",
        s: "Razão positiva: a fila sobe. Os três termos são negativos, porém cada um é maior que o anterior. Se ajudar, pense em dívida: dever R$ 14 é melhor que dever R$ 20.",
      },
    ],
    ok: "Continuo a fila: #-8 + 6 = -2# e #-2 + 6 = 4#. Ela passa pelo zero e fica positiva. Só fila que sobe faz isso.",
    erro: [
      ["Marcou decrescente?", "Olhou 20, 14, 8 sem os sinais. Sem o menos eles diminuem. Com o menos, aumentam."],
      ["Deu −34 na razão?", "Esqueceu os parênteses e fez #-14 - 20 = -34#."],
    ],
    muda: [["“A PA 20, 14, 8, …”", "Sumiram os sinais de menos. Agora #14 - 20 = -6#, e ela é decrescente."]],
  },

  "pa-termo": {
    r: "218",
    fig: () => {
      const e = eixo(5, 56, 40);
      return (
        <Cena h={222} t="O 8 entra uma vez, o 7 entra trinta" r="Fila 8, 15, 22, reticências, 218 na 31ª posição. Embaixo, uma barra com 8 e 30 vezes 7, que somam 218">
          <Fila t={[8, 15, 22, "…", 218]} s={["+7", "+7", null, null]} pos={[1, 2, 3, null, 31]} w={56} g={40} h={42} y={46} alvo={[4]} />
          <Arco x1={e.c(2) + 4} x2={e.c(3) - 6} y={42} tracejado />
          <Arco x1={e.c(3) + 6} x2={e.c(4) - 4} y={42} tracejado />
          <N x={e.v(0) - 30} y={22} n={2} />
          <Chave x1={e.c(0)} x2={e.c(4)} y={131} c={cor.azul} />
          <Fala x={280} y={154} n={1} a="middle">
            {"31 - 1 = @p{30 pulos}"}
          </Fala>
          <N x={38} y={191} n={3} />
          <rect x={56} y={174} width={46} height={34} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.5} />
          <Tx x={79} y={196.5} s={16}>
            8
          </Tx>
          <rect x={102} y={174} width={352} height={34} fill={cor.vermF} stroke={cor.tinta} strokeWidth={1.5} />
          <Tx x={278} y={196.5} s={16} c={cor.verm}>
            30 × 7 = 210
          </Tx>
          <Tx x={466} y={197} s={18} a="start" f>
            = 218
          </Tx>
        </Cena>
      );
    },
    p: [
      {
        t: "Passar “31º termo” para pulos",
        s: "31º é um lugar. O 1º termo já estava na fila sem ter pulado, então até a 31ª caixa eu dou um pulo a menos.",
        c: ["@p{31} - 1 = @p{30} // pulos"],
      },
      {
        t: "Achar o tamanho do pulo",
        s: "Tiro o 1º do 2º, e confiro no par seguinte: 22 menos 15 também dá 7.",
        c: ["15 - 8 = @r{7} // a razão"],
      },
      {
        t: "Sair do 8 e dar os 30 pulos",
        s: "Se você olhar a barra do desenho, o 8 aparece uma vez só. Ele é o ponto de partida, por isso fica fora da multiplicação. Quem se repete é o 7.",
        v: [conta("8{o 1º termo} + 30{pulos|p} * 7{a razão|r} = 218{o 31º termo}")],
      },
    ],
    ok: "Uso a mesma conta em um termo que já está escrito. O 3º tem 2 pulos: #8 + 2*7 = 22#. Está na fila, então os pulos estão certos.",
    erro: [
      ["Deu 225?", "Deu 31 pulos. Esse é o 32º termo."],
      ["Deu 266?", "Somou #8 + 30 = 38# antes de multiplicar, e o 8 acabou contado sete vezes."],
    ],
    muda: [["“Quanto o 31º termo é maior que o 1º?”", "Ele quer só o caminho entre os dois: #30*7 = 210#. O 8 nem entra na conta."]],
  },

  "pa-depois": {
    r: "70 processos, em agosto",
    fig: () => {
      const e = eixo(6, 50, 38);
      return (
        <Cena h={188} t="“5 meses depois” conta os pulos, e março é o zero" r="Meses de março a agosto com 40, 46, 52, 58, 64 e 70 processos. Embaixo, a quantidade de pulos, de 0 em março a 5 em agosto">
          <Fila t={[40, 46, 52, 58, 64, 70]} s={rep("+6", 5)} pos={de(0, 5)} sob={["março", "abril", "maio", "junho", "julho", "agosto"]} w={50} g={38} h={42} y={46} alvo={[5]} />
          <N x={e.c(0) - 38} y={67} n={1} />
          <Chave x1={e.c(0)} x2={e.c(5)} y={148} c={cor.azul} />
          <Fala x={280} y={172} n={2} a="middle">
            {"@p{5 pulos} de @r{6}, saindo do 40"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Marcar os três trechos que mandam na conta",
        s: "Antes de calcular, eu sublinho e anoto do lado:",
        tre: [
          ["40 processos em março", "É de onde eu saio."],
          ["6 a mais que no anterior", "Soma fixa: PA de razão 6."],
          ["5 meses depois de março", "Tempo que passou. Já são os pulos."],
        ],
      },
      {
        t: "Usar o 5 direto, sem tirar 1",
        s: "Março é onde eu estou parado, então ele não conta. Abril é o primeiro passo, maio é o segundo, e o quinto cai em agosto.",
        v: [conta("40{março} + 5{pulos|p} * 6{por mês|r} = 70{agosto}")],
      },
    ],
    ok: "São poucos meses, dá para escrever todos: 40, 46, 52, 58, 64, 70. O 70 ficou embaixo de agosto, cinco passos depois de março.",
    erro: [["Deu 64?", "Tirou 1 do 5 e parou em julho. O “menos 1” é para quando o enunciado dá o lugar."]],
    muda: [["“Quantos recebeu no 5º mês, contando março como o 1º?”", "Agora o 5 é um lugar, e até ele são 4 pulos: #40 + 4*6 = 64#. O 64, que era erro, vira a resposta."]],
  },

  "pa-outro": {
    r: "30",
    fig: () => {
      const e = eixo(7, 46, 32);
      return (
        <Cena h={172} t="Voltar em uma fila que desce é subir" r="Da 10ª posição, que vale 12, até a 4ª, voltando 6 pulos de mais 3: 15, 18, 21, 24, 27 e 30">
          <Fila t={[30, 27, 24, 21, 18, 15, 12]} pos={de(4, 10)} w={46} g={32} h={42} y={48} alvo={[0]} escuras={[6]} />
          {[5, 4, 3, 2, 1, 0].map((i) => (
            <Arco key={i} x1={e.c(i + 1) - 4} x2={e.c(i) + 4} y={44} h={18} t="+3" s={12} />
          ))}
          <N x={e.c(6) + 4} y={22} n={2} />
          <N x={e.c(0) - 36} y={69} n={3} />
          <Chave x1={e.c(0)} x2={e.c(6)} y={133} c={cor.azul} />
          <Fala x={280} y={156} n={1} a="middle">
            {"4 - 10 = @p{−6}: seis pulos para trás"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Contar os pulos da 10ª até a 4ª",
        s: "Eu não tenho o 1º termo, e não faz falta: saio da caixa que conheço, a 10ª. Os pulos são sempre chegada menos saída.",
        c: ["@p{4} - @p{10} = @p{-6} // o menos avisa que estou voltando"],
      },
      {
        t: "Ver o que um pulo de volta faz",
        s: "Para a frente, cada pulo tira 3. Para trás eu desfaço isso, então cada pulo devolve 3. A fila desce, e quem volta em uma descida sobe.",
      },
      {
        t: "Devolver o 3 seis vezes",
        s: "Na conta aparecem dois sinais de menos, o da volta e o da razão. Juntos, eles viram soma.",
        v: [conta("12{o 10º termo} - 6{pulos de volta|p} * (-3{a razão|r}) = 30{o 4º termo}")],
      },
    ],
    ok: "Faço a ida: saio do 30, na 4ª caixa, e dou 6 pulos de −3. #30 - 18 = 12#, que é o 10º termo do enunciado.",
    erro: [
      ["Deu −6?", "Continuou descendo: #12 - 18 = -6#. Isso é andar para a frente, até a 16ª caixa."],
      ["Deu 33?", "Contou as caixas da 4ª à 10ª, que são 7. Entre 7 caixas cabem 6 pulos."],
    ],
    muda: [["“Qual é o 1º termo?”", "Muda só a distância. Do 10º ao 1º são 9 pulos de volta: #12 + 9*3 = 39#."]],
  },

  "pa-distantes": {
    r: "6",
    fig: () => {
      const e = eixo(8, 44, 24);
      return (
        <Cena h={176} t="42 de distância, repartidos em 7 pulos iguais" r="Da 5ª posição, que vale 23, à 12ª, que vale 65, há 7 pulos iguais. A distância é 42, e cada pulo vale 6">
          <Fila t={[23, 29, 35, 41, 47, 53, 59, 65]} s={rep("r", 7)} pos={de(5, 12)} vazias={de(1, 6)} w={44} g={24} h={40} y={44} sfs={12.5} />
          <Chave x1={e.c(0)} x2={e.c(7)} y={128} />
          <Fala x={98} y={160} n={1} a="middle">
            {"65 - 23 = **42**"}
          </Fala>
          <Fala x={270} y={160} n={2} a="middle">
            {"12 - 5 = @p{7 pulos}"}
          </Fala>
          <Fala x={448} y={160} n={3} a="middle">
            {"42 ÷ 7 = @r{6} cada um"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Ver quanto a fila andou",
        s: "Eu não conheço ninguém do meio, porém sei de onde a fila saiu e aonde chegou. A diferença entre as pontas é a soma de todos os pulos do caminho.",
        c: ["65 - 23 = 42 // andou do 5º ao 12º termo"],
      },
      {
        t: "Ver em quantos pulos",
        s: "Faço a mesma subtração com os lugares, na mesma ordem: chegada menos saída.",
        c: ["@p{12} - @p{5} = @p{7} // pulos"],
      },
      {
        t: "Repartir por igual",
        s: "Em uma PA todos os pulos têm o mesmo tamanho. É isso que me deixa dividir.",
        c: ["r = 42 ÷ @p{7}", "r = @r{6} // o tamanho de cada pulo"],
      },
    ],
    ok: "Saio do 23 e pulo 7 vezes: 29, 35, 41, 47, 53, 59, 65. Caí no 12º termo.",
    erro: [
      ["Deu 5,25?", "Dividiu por 8, que é a quantidade de caixas da 5ª à 12ª. Quem soma a razão é o vão entre elas."],
      ["Deu −6?", "Uma subtração começou pelo 12º e a outra pelo 5º. As duas precisam começar pelo mesmo termo."],
    ],
    muda: [["“Qual é o 1º termo?”", "Com a razão na mão, volto 4 pulos a partir do 5º: #23 - 4*6 = -1#."]],
  },

  "pa-posicao": {
    r: "O 118 é o 20º termo. O 120 não pertence",
    fig: () => (
      <Cena h={194} t="O 118 está na fila. O 120 cai no vão" r="Termos 4, 10, reticências, 112, 118 e 124, nas posições 1, 2, 19, 20 e 21. O 120 fica entre o 118 e o 124, fora da fila">
        <Tx x={182} y={73} s={20} f>
          …
        </Tx>
        <Arco x1={49} x2={121} y={42} t="+6" />
        <Arco x1={129} x2={176} y={42} h={14} tracejado />
        <Arco x1={188} x2={235} y={42} h={14} tracejado />
        <Arco x1={243} x2={315} y={42} t="+6" />
        <Arco x1={323} x2={479} y={42} h={22} t="+6" />
        {[
          [45, 4, 1],
          [125, 10, 2],
          [239, 112, 19],
          [319, 118, 20],
          [483, 124, 21],
        ].map(([x, v, p]) => (
          <g key={v}>
            <Caixa x={x - 25} y={46} w={50} h={42} t={v} e={v === 118 ? "alvo" : "normal"} />
            <Pos x={x} y={106} n={p} cheio={v === 118} />
          </g>
        ))}
        <Caixa x={353} y={52} w={42} h={30} t={120} e="fora" s={15} />
        <Visto x={374} y={101} ok={false} />
        <Chave x1={45} x2={319} y={130} c={cor.azul} />
        <Fala x={182} y={153} n={1} a="middle">
          {"118 - 4 = **114** de distância"}
        </Fala>
        <Fala x={182} y={179} n={2} a="middle">
          {"114 ÷ 6 = @p{19 pulos}: 20ª caixa"}
        </Fala>
        <Fala x={440} y={153} n={3} a="middle">
          {"116 ÷ 6 deixa **resto 2**"}
        </Fala>
      </Cena>
    ),
    p: [
      {
        t: "Tirar o ponto de partida",
        s: "Agora o valor veio pronto e falta o lugar. Eu ando de costas na conta do termo geral. A última coisa que ela fez foi somar o 4, então é o 4 que sai primeiro.",
        c: ["118 - 4 = 114 // tudo o que os pulos somaram"],
      },
      {
        t: "Contar os pulos e virar posição",
        s: "Cada pulo vale 6. A divisão responde quantos pulos foram, e o enunciado pediu a posição. Por isso devolvo a 1ª caixa, que não pulou.",
        c: ["114 ÷ @r{6} = @p{19} // pulos", "@p{19} + 1 = @p{20} // a posição"],
      },
      {
        t: "Repetir com o 120",
        s: "A distância agora é #120 - 4 = 116#. A divisão não fecha, e não existe pedaço de pulo. Com 19 pulos eu paro no 118, com 20 já estou no 124. O 120 ficou entre as duas caixas.",
        c: ["116 ÷ @r{6} = 19, resto 2 // sobrou, então não pertence"],
      },
    ],
    ok: "Faço a ida com os 19 pulos: #4 + 19*6 = 118#.",
    erro: [["Deu 19?", "Essa é a quantidade de pulos. Faltou somar a caixa de onde a fila saiu."]],
    muda: [["“O −2 pertence a essa PA?”", "A conta #(-2 - 4) ÷ 6 = -1# dá exata, sem resto. Porém o pulo é para trás, e antes do 4 não existe caixa. Não pertence."]],
  },

  "pa-multiplos": {
    r: "25 múltiplos",
    fig: () => (
      <Cena h={204} t="Primeiro quem abre e quem fecha, depois a contagem" r="Entre 50 e 150 entram os múltiplos de 4 de 52 a 148. O 48 e o 152 ficam de fora. São 24 pulos de 4 e 25 múltiplos">
        <rect x={84} y={14} width={372} height={112} fill={cor.azulF} />
        <path d="M84 14V126M456 14V126" stroke={cor.azul} strokeWidth={2} strokeDasharray="5 4" />
        <Arco x1={134} x2={202} y={54} h={17} t="+4" />
        <Arco x1={210} x2={260} y={54} h={13} tracejado />
        <Arco x1={276} x2={326} y={54} h={13} tracejado />
        <Arco x1={334} x2={402} y={54} h={17} t="+4" />
        <Pilula x={84} y={14} t="50" c={cor.azul} />
        <Pilula x={456} y={14} t="150" c={cor.azul} />
        <Tx x={268} y={84} s={20} f={cor.azulF}>
          …
        </Tx>
        {(
          [
            [36, 48, "fora"],
            [130, 52, "certa"],
            [206, 56, "normal"],
            [330, 144, "normal"],
            [406, 148, "certa"],
            [508, 152, "fora"],
          ] as const
        ).map(([x, v, e]) => (
          <Caixa key={v} x={x - 23} y={58} w={46} h={38} t={v} e={e} s={16} />
        ))}
        <Tx x={36} y={115} s={12.5} b={400} c={cor.verm} f>
          fora
        </Tx>
        <Tx x={508} y={115} s={12.5} b={400} c={cor.verm} f>
          fora
        </Tx>
        <Fala x={130} y={116} n={1} a="middle" f={cor.azulF}>
          {"abre"}
        </Fala>
        <Fala x={406} y={116} n={2} a="middle" f={cor.azulF}>
          {"fecha"}
        </Fala>
        <Chave x1={130} x2={406} y={140} c={cor.azul} />
        <Fala x={268} y={163} n={3} a="middle">
          {"(148 - 52) ÷ 4 = @p{24 pulos}"}
        </Fala>
        <Fala x={268} y={188} a="middle">
          {"24 + 1 = **25**, contando o próprio 52"}
        </Fala>
      </Cena>
    ),
    p: [
      {
        t: "Achar quem abre a fila",
        s: "O 50 não é múltiplo de 4. Procuro na tabuada o último que fica antes dele e subo um.",
        c: ["4*12 = 48 // ficou antes do 50", "4*13 = 52 // o primeiro que entra"],
        solta: true,
      },
      {
        t: "Achar quem fecha",
        s: "Faço o mesmo perto do 150, só que agora fico com o último que ainda cabe.",
        c: ["4*37 = 148 // o último que entra", "4*38 = 152 // já passou do 150"],
        solta: true,
      },
      {
        t: "Contar do 52 ao 148",
        s: "Os múltiplos de 4 formam uma PA de razão 4. A divisão conta os pulos, e o +1 é o próprio 52, que já estava lá antes do primeiro pulo.",
        v: [conta("(148{o último} - 52{o primeiro}) / 4{a razão|r} + 1{o próprio 52} = 25{múltiplos}")],
      },
    ],
    ok: "Pela tabuada: o 52 é o 13º múltiplo de 4 e o 148 é o 37º. Do 13 ao 37, com as duas pontas, são #37 - 13 + 1 = 25#.",
    erro: [
      ["Deu 24?", "Contou os pulos e esqueceu o 52."],
      ["Deu 26?", "Fez #100 ÷ 4 + 1#, usando o 50 e o 150 como se fossem múltiplos. Nenhum dos dois é."],
    ],
    muda: [["“de 52 a 148, sem contar os extremos”", "Os dois saem da fila: #25 - 2 = 23#."]],
  },

  "pa-passa": {
    r: "12ª posição, com o termo −6",
    fig: () => (
      <Cena h={216} t="O zero ainda não é negativo: falta um pulo" r="A fila desce de 60 até 6, cai em cima do zero na 11ª posição e só fica negativa na 12ª, com −6">
        <Traco d="M4 134H552" e={2} />
        <Tx x={548} y={128} s={12.5} a="end" b={400} c={cor.cinza} f>
          linha do zero
        </Tx>
        <Caixa x={30} y={32} w={50} h={32} t={60} s={16} />
        <Pos x={55} y={17} n={1} />
        <Seta x1={83} y1={52} x2={103} y2={62} c={cor.verm} />
        <Caixa x={106} y={50} w={50} h={32} t={54} s={16} />
        <Pos x={131} y={35} n={2} />
        <Tx x={188} y={93} s={20} f>
          …
        </Tx>
        <Caixa x={218} y={86} w={50} h={32} t={6} s={16} />
        <Pos x={243} y={71} n={10} />
        <Seta x1={271} y1={108} x2={317} y2={127} c={cor.verm} />
        <Pilula x={297} y={102} t="−6" />
        <Caixa x={320} y={118} w={50} h={32} t={0} s={16} />
        <Pos x={345} y={103} n={11} />
        <Seta x1={373} y1={142} x2={429} y2={164} c={cor.verm} />
        <Pilula x={406} y={139} t="−6" />
        <Caixa x={432} y={150} w={50} h={32} t={-6} e="alvo" s={16} />
        <Pos x={457} y={198} n={12} cheio />
        <Fala x={345} y={83} n={1} a="middle">
          {"o zero não é negativo"}
        </Fala>
        <Fala x={14} y={118} n={2}>
          {"60 ÷ 6 = @p{10 pulos}"}
        </Fala>
        <Fala x={420} y={186} n={3} a="end">
          {"mais @p{1 pulo} atravessa"}
        </Fala>
      </Cena>
    ),
    p: [
      {
        t: "Traduzir “negativo”",
        s: "Negativo é menor que zero. E o próprio zero, serve? Não: ele não é nem negativo nem positivo. Anoto isso agora, pois é o que vai decidir a questão no último passo.",
      },
      {
        t: "Ver quantos pulos levam até o zero",
        s: "A fila desce 6 por vez. Quantos 6 cabem em 60?",
        c: ["60 ÷ @r{6} = @p{10} // pulos, sem sobra: caio em cima do zero"],
      },
      {
        t: "Atravessar e virar posição",
        s: "Como o zero não serve, dou mais um pulo. E, como o 1º termo não pulou, somo mais um para achar o lugar. São dois “mais 1”, cada um com o próprio motivo.",
        c: ["@p{10} + 1 = @p{11} // pulos: agora passei do zero", "@p{11} + 1 = @p{12} // a posição"],
      },
    ],
    ok: "Escrevo os dois vizinhos da marca: #60 - 10*6 = 0#, na 11ª, e #60 - 11*6 = -6#, na 12ª. O primeiro negativo é mesmo o segundo deles.",
    erro: [
      ["Marcou a 11ª?", "É onde mora o zero."],
      ["Marcou a 10ª?", "Ali o termo é 6, ainda positivo. O 10 era a quantidade de pulos."],
    ],
    muda: [
      ["“o primeiro termo menor ou igual a zero”", "Agora o zero serve: 11ª posição."],
      ["“o último termo positivo”", "Fico um pulo antes da marca: 6, na 10ª posição."],
    ],
  },

  "pa-meio": {
    r: "#x = 13#",
    fig: () => {
      const B = 176;
      const u = 6.2;
      const n = B - 13 * u;
      return (
        <Cena h={206} t="O que falta no 5 é o que sobra no 21" r="Colunas de altura 5, 13 e 21. Os 8 que sobram no 21 passam para o 5, e as duas pontas ficam da altura do meio, 13">
          <path d={`M44 ${n}H516`} stroke={cor.azul} strokeWidth={1.6} strokeDasharray="6 4" />
          <rect x={80} y={B - 5 * u} width={70} height={5 * u} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.7} />
          <rect x={80} y={n} width={70} height={8 * u} fill={cor.papel} stroke={cor.verm} strokeWidth={1.7} strokeDasharray="5 4" />
          <Tx x={115} y={B - 11} s={16}>
            5
          </Tx>
          <Tx x={115} y={n + 34} s={13.5} c={cor.verm}>
            faltam 8
          </Tx>
          <rect x={245} y={n} width={70} height={13 * u} fill={cor.marca} stroke={cor.tinta} strokeWidth={1.9} />
          <Tx x={280} y={n + 47} s={21}>
            13
          </Tx>
          <rect x={410} y={n} width={70} height={13 * u} fill={cor.papel} stroke={cor.tinta} strokeWidth={1.7} />
          <rect x={410} y={n - 8 * u} width={70} height={8 * u} fill={cor.vermF} stroke={cor.verm} strokeWidth={1.7} />
          <Tx x={445} y={n + 47} s={16}>
            13
          </Tx>
          <Tx x={445} y={n - 20} s={13.5} c={cor.verm}>
            sobram 8
          </Tx>
          <Seta x1={404} y1={56} x2={154} y2={106} c={cor.verm} />
          <Fala x={262} y={40} n={2} a="middle">
            {"os @r{8} que sobram passam para o outro lado"}
          </Fala>
          <Traco d={`M44 ${B}H516`} e={2} />
          <Tx x={115} y={196} s={15} f>
            5
          </Tx>
          <Fala x={280} y={196} n={1} s={15} a="middle">
            {"**x**"}
          </Fala>
          <Tx x={445} y={196} s={15} f>
            21
          </Tx>
        </Cena>
      );
    },
    p: [
      {
        t: "“Nessa ordem” põe o #x# no meio",
        s: "O 5 vem antes e o 21 vem depois. Em uma PA, a distância do 5 até o #x# é a mesma do #x# até o 21.",
      },
      {
        t: "Nivelar os dois vizinhos",
        s: "No desenho, os 8 que sobram na coluna do 21 são os 8 que faltam na do 5. Então eu junto as duas e reparto em partes iguais: cada parte fica do tamanho do meio.",
        v: [conta("(5{vem antes} + 21{vem depois}) / 2 = 13{o do meio}")],
      },
    ],
    ok: "Troco o #x# por 13 e olho as duas diferenças: #13 - 5 = 8# e #21 - 13 = 8#. Iguais, então é PA.",
    erro: [
      ["Deu 26?", "Somou os vizinhos e esqueceu de repartir por 2."],
      ["Deu 16 ou 8?", "O 16 é a distância entre as pontas, e o 8 é a razão. Nenhum dos dois é o termo."],
    ],
    muda: [["“Qual é a razão dessa PA?”", "O 13 vira um degrau da conta, e a resposta é #13 - 5 = 8#."]],
  },

  "pa-pontas": {
    r: "90",
    fig: () => (
      <Cena h={210} t="Um lado ganha o que o outro perde" r="Os termos 1 e 20 somam 90. Andando 4 casas para dentro de cada lado chego aos termos 5 e 16, que também somam 90">
        <Arco x1={54} x2={506} y={88} h={66} t="90" c={cor.tinta} s={14} />
        <Arco x1={194} x2={366} y={88} h={32} t="90" c={cor.tinta} s={14} />
        {(
          [
            [50, "a_1", 1],
            [190, "a_5", 5],
            [370, "a_{16}", 16],
            [510, "a_{20}", 20],
          ] as const
        ).map(([x, t, p]) => (
          <g key={p}>
            <Caixa x={x - 27} y={92} w={54} h={40} t={t} e={p === 5 || p === 16 ? "alvo" : "normal"} />
            <Pos x={x} y={150} n={p} cheio={p === 5 || p === 16} />
          </g>
        ))}
        {[120, 280, 440].map((x) => (
          <Tx key={x} x={x} y={118} s={20} f>
            …
          </Tx>
        ))}
        <Fala x={280} y={155} n={1} a="middle">
          {"@p{1 + 20} = @p{5 + 16}"}
        </Fala>
        <Seta x1={50} y1={175} x2={186} y2={175} c={cor.verm} />
        <Seta x1={510} y1={175} x2={374} y2={175} c={cor.verm} />
        <Tx x={118} y={195} s={13} c={cor.verm} f>
          +4 razões
        </Tx>
        <Tx x={442} y={195} s={13} c={cor.verm} f>
          −4 razões
        </Tx>
        <Fala x={280} y={195} n={2} a="middle">
          {"a soma não muda"}
        </Fala>
      </Cena>
    ),
    p: [
      {
        t: "Somar os lugares de cada par",
        s: "Eu não conheço nenhum desses termos, e nem preciso. O que me autoriza a comparar os pares são as posições: se elas dão a mesma soma, os termos também dão.",
        c: ["@p{1} + @p{20} = 21 // o par que a questão deu", "@p{5} + @p{16} = 21 // o par que ela quer"],
        solta: true,
      },
      {
        t: "Entender por que a soma fica parada",
        s: "Do 1º ao 5º ando 4 pulos para a frente e ganho 4 razões. Do 20º ao 16º ando 4 para trás e perco 4 razões. O que entrou de um lado saiu do outro, e o total continua 90.",
      },
    ],
    ok: "Testo em uma fila pequena, em que dá para ver tudo. Em 2, 5, 8, 11, as pontas somam #2 + 11 = 13# e o par de dentro, #5 + 8 = 13#.",
    erro: [["Travou porque faltava a razão?", "Ela some da conta. Seja qual for, quatro a mais de um lado e quatro a menos do outro dão zero."]],
    muda: [["“o 5º mais o 15º”", "As posições somam 20, e não 21. Os pares não combinam, e só com o 90 não dá para responder."]],
  },

  "pa-inserir": {
    r: "7",
    fig: () => {
      const e = eixo(7, 46, 32);
      return (
        <Cena h={176} t="Cinco caixas no meio fazem seis vãos" r="Entre 8 e 50 entram cinco termos: 15, 22, 29, 36 e 43. São seis pulos de 7">
          <Fila t={[8, 15, 22, 29, 36, 43, 50]} s={rep("+7", 6)} vazias={de(1, 5)} pos={false} w={46} g={32} h={42} y={46} />
          {de(0, 5).map((i) => (
            <Pos key={i} x={e.v(i)} y={67} n={i + 1} />
          ))}
          <Chave x1={e.c(1) - 23} x2={e.c(5) + 23} y={103} />
          <Fala x={280} y={126} n={1} a="middle">
            {"5 que entram, e as 2 pontas: @p{6 pulos}"}
          </Fala>
          <Fala x={280} y={157} n={2} a="middle">
            {"50 - 8 = 42, repartido por 6, dá @r{7}"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Desenhar as caixas antes de dividir",
        s: "“Inserir 5 meios” é pôr 5 termos entre os dois que já existem. Temos então 5 caixas vazias e 2 pontas. Quem vai dividir a distância são os vãos entre elas, os círculos azuis do desenho.",
        c: ["5 + 2 = 7 // caixas ao todo", "7 - 1 = @p{6} // pulos entre elas"],
        solta: true,
      },
      {
        t: "Repartir a distância pelos pulos",
        s: "A fila sai do 8 e precisa cair no 50. Essa distância é dividida em 6 pulos do mesmo tamanho.",
        v: [conta("(50{a chegada} - 8{a saída}) / 6{pulos|p} = 7{a razão}")],
      },
    ],
    ok: "Preencho a fila: 8, **15, 22, 29, 36, 43**, 50. Entraram cinco números, e o sexto pulo caiu no 50.",
    erro: [
      ["Deu 8,4?", "Dividiu 42 por 5, a quantidade de caixas vazias. Cinco caixas no meio fazem seis vãos."],
      ["Deu 6?", "Dividiu por 7, contando as caixas no lugar dos vãos."],
    ],
    muda: [["“5 placas entre as que já existem no km 8 e no km 50, igualmente espaçadas”", "É a mesma questão com outra roupa: uma placa a cada 7 km."]],
  },

  "pa-soma": {
    r: "366",
    fig: () => {
      const cx = (i: number) => 92 + i * 74;
      const cima = [3, 8, 13, 18, 23, 28];
      const baixo = [58, 53, 48, 43, 38, 33];
      return (
        <Cena h={220} t="Dobro a fila ao meio, e toda coluna dá 61" r="Os doze termos em duas linhas de seis. Em cima, de 3 a 28. Embaixo, de 58 a 33. Cada coluna soma 61, e são seis colunas">
          {cima.map((v, i) => (
            <g key={v}>
              <Pos x={cx(i)} y={17} n={i + 1} />
              <Caixa x={cx(i) - 27} y={33} w={54} h={34} t={v} s={16} />
              <Tx x={cx(i)} y={84} s={16} f>
                +
              </Tx>
              <Caixa x={cx(i) - 27} y={90} w={54} h={34} t={baixo[i]} s={16} />
              <Pos x={cx(i)} y={140} n={12 - i} />
              <Pilula x={cx(i)} y={168} t="61" c={cor.verde} s={14} />
            </g>
          ))}
          <Tx x={502} y={55} s={12.5} a="start" c={cor.verm} f>
            soma 5
          </Tx>
          <Tx x={502} y={112} s={12.5} a="start" c={cor.verm} f>
            tira 5
          </Tx>
          <N x={46} y={107} n={1} />
          <N x={46} y={168} n={2} />
          <Chave x1={65} x2={489} y={184} c={cor.verde} />
          <Fala x={277} y={207} n={3} a="middle">
            {"6 pares de 61 = **366**"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Achar o último que entra na soma",
        s: "Para juntar as pontas eu preciso do 12º termo, e ele não foi dado. Então a primeira conta desta questão não é a soma.",
        c: ["a_{@p{12}} = 3 + @p{11}*@r{5}", "a_{@p{12}} = 58 // saí do 3 e dei 11 pulos de 5"],
      },
      {
        t: "Dobrar a fila ao meio",
        s: "Ponho o 1º em cima do 12º, o 2º em cima do 11º, e assim por diante. Se você andar uma coluna para a direita, em cima soma 5 e embaixo tira 5. Por isso todas valem o mesmo.",
        c: ["3 + 58 = 61 // quanto vale cada par", "12 ÷ 2 = 6 // quantos pares se formam"],
        solta: true,
      },
      {
        t: "Juntar os pares",
        s: "Seis colunas iguais viram uma multiplicação só.",
        v: [conta("(3{o primeiro} + 58{o último}) * 6{pares} = 366{a soma}")],
      },
    ],
    ok: "Pelo tamanho: os termos vão de 3 a 58, então a média fica perto de 30. Doze números de uns 30 dão perto de 360. O 366 faz sentido.",
    erro: [
      ["Deu 732?", "Fez #61*12# e não dividiu por 2. Cada par gasta dois dos 12 termos."],
      ["Deu 396?", "Usou 12 pulos e somou até o 63, que é o 13º termo."],
    ],
    muda: [["“Qual é o 12º termo?”", "Ele quer só a última caixa: 58."]],
  },

  "pa-termo-soma": {
    r: "No 7º dia, 22. Até o 7º dia, 112",
    fig: () => (
      <Cena h={214} t="Uma coluna só, ou todas elas" r="Colunas de 10, 12, 14, 16, 18, 20 e 22 páginas. A sétima, sozinha, vale 22. As sete juntas somam 112">
        <Colunas v={[10, 12, 14, 16, 18, 20, 22]} x={60} base={146} w={44} g={22} u={4.6} risco={false} cores={(i) => (i === 6 ? cor.marca : cor.papel)} fs={14} />
        {de(1, 7).map((i) => (
          <Pos key={i} x={16 + i * 66} y={163} n={i} cheio={i === 7} />
        ))}
        <Fala x={60} y={20} n={1}>
          {"a palavra escolhe quantas colunas"}
        </Fala>
        <Fala x={500} y={20} n={2} a="end">
          {"**no** 7º dia: só esta"}
        </Fala>
        <Chave x1={60} x2={500} y={181} />
        <Fala x={280} y={204} n={3} a="middle">
          {"**até** o 7º dia: todas juntas, 112"}
        </Fala>
      </Cena>
    ),
    p: [
      {
        t: "Ver a palavra que separa as duas perguntas",
        s: "Os dados são os mesmos. Só mudou a palavrinha da frente:",
        tre: [
          ["no 7º dia", "Um dia só. Quer uma coluna: é um termo."],
          ["até o 7º dia", "Tudo o que entrou, com o 7º dentro. Quer todas: é a soma."],
        ],
      },
      {
        t: "Achar o termo",
        s: "“No 7º dia” dá um lugar, e até ele são 6 pulos de 2.",
        v: [conta("10{1º dia} + 6{pulos|p} * 2{a mais por dia|r} = 22{no 7º dia}")],
      },
      {
        t: "Achar a soma",
        s: "Junto a primeira coluna com a última, multiplico pelos 7 dias e divido por 2, pois cada par usa dois dias.",
        v: [conta("(10{1º dia} + 22{7º dia}) * 7{dias} / 2 = 112{até o 7º dia}")],
      },
    ],
    ok: "São só sete parcelas, então somo uma por uma: #10 + 12 + 14 + 16 + 18 + 20 + 22 = 112#.",
    erro: [["Respondeu 112 para “no 7º dia”?", "Quem digitou 20 páginas no 6º dia não digita 112 no seguinte. O tamanho do número já denuncia a troca."]],
    muda: [["“antes do 7º dia”", "O 7º fica de fora da soma: #112 - 22 = 90#."]],
  },

  "pa-falta-n": {
    r: "7",
    fig: () => {
      const X = 84;
      const U = 20;
      const linha = (y: number, nome: string, partes: number[], total: number) => {
        let x = X;
        return (
          <g>
            <Tx x={74} y={y + 23} s={16} a="end" f>
              {nome}
            </Tx>
            {partes.map((v, i) => {
              const x0 = x;
              x += v * U;
              const nova = i === partes.length - 1 && i > 0;
              return (
                <g key={i}>
                  <rect x={x0} y={y} width={v * U} height={34} fill={nova && total === 10 ? cor.marca : nova ? cor.claro : cor.papel} stroke={cor.tinta} strokeWidth={1.6} strokeDasharray={total === 21 && nova ? "5 4" : undefined} />
                  <Tx x={x0 + (v * U) / 2} y={y + 23} s={16}>
                    {v}
                  </Tx>
                </g>
              );
            })}
          </g>
        );
      };
      return (
        <Cena h={204} t="Cada S guarda tudo o que veio antes" r="S1 é uma barra de 3. S2 é uma barra de 10, feita do 3 e de mais 7. S3 é uma barra de 21, feita de 3, 7 e 11">
          {linha(20, "S_1", [3], 3)}
          {linha(88, "S_2", [3, 7], 10)}
          {linha(152, "S_3", [3, 7, 11], 21)}
          <path d="M144 56V88" stroke={cor.cinza} strokeWidth={1.4} strokeDasharray="3 4" />
          <N x={28} y={37} n={2} />
          <Fala x={156} y={42}>
            {"só o 1º termo"}
          </Fala>
          <Fala x={214} y={79} n={3} a="middle">
            {"o que entrou depois: 10 - 3 = **7**"}
          </Fala>
          <Fala x={298} y={110} n={1}>
            {"**10** é o 1º e o 2º juntos"}
          </Fala>
          <Fala x={394} y={146} a="middle" c={cor.cinza}>
            {"para conferir: 21 - 10 = 11"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Ler o que o #S_n# guarda",
        s: "Ele não é um termo. É o total acumulado até ali. Então #S_2# é o primeiro **mais** o segundo, e eu ainda vou ter de separar os dois.",
      },
      {
        t: "Trocar o #n# por 1 e por 2",
        s: "O expoente está só no #n#, então primeiro elevo ao quadrado e depois multiplico por 2.",
        c: ["S_{@p{1}} = 2*1^2 + 1 = 3 // só o 1º termo", "S_{@p{2}} = 2*2^2 + 2 = 10 // o 1º e o 2º juntos"],
        solta: true,
      },
      {
        t: "Tirar o que já estava lá",
        s: "O que faz o total passar de 3 para 10 é o termo que entrou por último, o pedaço amarelo do desenho.",
        c: ["a_{@p{2}} = 10 - 3", "a_{@p{2}} = 7 // o 2º termo"],
      },
    ],
    ok: "Se o 1º é 3 e o 2º é 7, a razão é 4 e o 3º tem de ser 11. Pela fórmula, #S_3 = 2*9 + 3 = 21#, e #21 - 10 = 11#. Bateu.",
    erro: [
      ["Deu 10?", "Esse é o total dos dois primeiros, e não o segundo sozinho."],
      ["Achou 18 no lugar do 10?", "Fez #2*2 = 4# e elevou o 4. O quadrado é só do #n#."],
    ],
    muda: [["“Qual é o 10º termo?”", "O truque é o mesmo, com os vizinhos do 10: #S_{10} = 210# e #S_9 = 171#, e a diferença é #210 - 171 = 39#."]],
  },

  "pa-duas": {
    r: "Na 8ª posição: 33 contra 29",
    fig: () => {
      const A = [5, 9, 13, 17, 21, 25, 29, 33];
      const B = [50, 47, 44, 41, 38, 35, 32, 29];
      const X = (i: number) => 74 + i * 62;
      const Y = (v: number) => 158 - (v - 5) * 2.75;
      const linha = (l: number[]) => `M${l.map((v, i) => `${X(i)} ${Y(v)}`).join("L")}`;
      return (
        <Cena h={270} t="As duas se aproximam 7 por pulo, até trocar de lugar" r="Gráfico das duas PAs. A primeira sobe de 5 a 33, a segunda desce de 50 a 29. A distância vai de 45 a 3 na 7ª posição e se inverte na 8ª">
          <rect x={X(7) - 30} y={6} width={60} height={236} fill={cor.marcaF} />
          {A.map((v, i) => (
            <path key={i} d={`M${X(i)} ${Y(v)}V${Y(B[i])}`} stroke={cor.verm} strokeWidth={1.6} strokeDasharray="3 4" />
          ))}
          <path d={linha(A)} fill="none" stroke={cor.azul} strokeWidth={2.2} />
          <path d={linha(B)} fill="none" stroke={cor.tinta} strokeWidth={2.2} />
          {A.map((v, i) => (
            <g key={i}>
              <circle cx={X(i)} cy={Y(v)} r={4.6} fill={cor.azul} />
              <circle cx={X(i)} cy={Y(B[i])} r={4.6} fill={cor.tinta} />
              <Tx x={X(i)} y={i < 7 ? Y(v) + 18 : Y(v) - 9} s={12.5} c={cor.azul} f={i < 7 || cor.marcaF}>
                {v}
              </Tx>
              <Tx x={X(i)} y={i < 7 ? Y(B[i]) - 9 : Y(B[i]) + 18} s={12.5} f={i < 7 || cor.marcaF}>
                {B[i]}
              </Tx>
              <Caixa chata x={X(i) - 22} y={184} w={44} h={26} t={B[i] - v} e={i === 7 ? "alvo" : "normal"} s={14} />
              <Pos x={X(i)} y={227} n={i + 1} cheio={i === 7} />
            </g>
          ))}
          <Tx x={300} y={30} s={12.5} b={400} f>
            a segunda desce 3
          </Tx>
          <Tx x={330} y={152} s={12.5} b={400} c={cor.azul} f>
            a primeira sobe 4
          </Tx>
          <Tx x={48} y={201} s={12} a="end" b={400} c={cor.verm} f>
            distância
          </Tx>
          <N x={54} y={96} n={1} />
          <N x={X(7)} y={22} n={3} />
          <Fala x={250} y={262} n={2} a="middle">
            {"a distância encolhe @r{4 + 3 = 7} em cada pulo"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Trocar duas filas por uma só",
        s: "Em vez de cuidar das duas, eu olho a distância entre elas. No começo, a segunda está bem na frente.",
        c: ["50 - 5 = 45 // a distância na 1ª posição"],
      },
      {
        t: "Ver quanto a distância encolhe",
        s: "A primeira sobe 4 e a segunda desce 3. Uma vai ao encontro da outra, então a distância diminui pelos dois lados. No desenho, são os tracinhos vermelhos que vão encurtando.",
        c: ["4 + 3 = @r{7} // a cada pulo"],
      },
      {
        t: "Ver quando ela acaba",
        s: "Com 6 pulos ainda sobram 3 para a segunda. No pulo seguinte a primeira passa. E pulo não é posição, então somo 1 no fim.",
        c: ["45 ÷ @r{7} = @p{6}, resto 3 // a segunda ainda ganha por 3", "@p{6} + 1 = @p{7} // pulos para trocar de lugar", "@p{7} + 1 = @p{8} // a posição"],
      },
    ],
    ok: "Calculo as duas em volta da troca. Na 7ª posição, 29 contra 32: a segunda ainda é maior. Na 8ª, 33 contra 29: trocou.",
    erro: [["Marcou a 7ª?", "O 7 é a quantidade de pulos. Na 7ª posição a segunda ainda está 3 na frente."]],
    muda: [["Se as duas subissem, uma de 4 em 4 e a outra de 3 em 3", "A distância encolheria só #4 - 3 = 1# por pulo. Sentidos contrários somam, mesmo sentido subtrai."]],
  },
};
