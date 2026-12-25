import { c as conta } from "../passos/tipos";
import { Arco, Caixa, Chave, Fila, Grade, Pilula, Pos, Seta, Traco, Tx, cor } from "../svg";
import { Cena, Fala, N, de, eixo, rep } from "./pecas";
import type { Respostas } from "./tipos";

/* Parte 3: a PG. */
export const r2: Respostas = {
  "pg-razao": {
    r: "#1/2#, ou 0,5",
    fig: () => {
      const B = 158;
      const u = 1.5;
      const x = [40, 140, 240];
      return (
        <Cena h={204} t="Cada coluna tem metade da altura da anterior" r="Colunas de altura 80, 40 e 20. Cada uma é metade da anterior. 40 dividido por 80 e 20 dividido por 40 dão um meio">
          {[80, 40, 20].map((v, i) => (
            <g key={v}>
              {i > 0 && <rect x={x[i]} y={B - 2 * v * u} width={64} height={v * u} fill="none" stroke={cor.cinza} strokeWidth={1.4} strokeDasharray="4 4" />}
              <rect x={x[i]} y={B - v * u} width={64} height={v * u} fill={i === 0 ? cor.papel : cor.azulF} stroke={cor.tinta} strokeWidth={1.7} />
              <Tx x={x[i] + 32} y={B - (v * u) / 2 + 6} s={17}>
                {v}
              </Tx>
              {i < 2 && <Arco x1={x[i] + 36} x2={x[i + 1] + 28} y={B + 5} h={20} t="×1/2" baixo />}
            </g>
          ))}
          <Traco d={`M24 ${B}H320`} e={2} />
          <Tx x={72} y={30} s={12.5} b={400} c={cor.cinza} f>
            estava antes
          </Tx>
          <Tx x={172} y={30} s={12.5} b={400} c={cor.cinza} f>
            chegou
          </Tx>
          <Fala x={344} y={70} n={1} s={17}>
            {"40 ÷ 80 = @r{1/2}"}
          </Fala>
          <Fala x={369} y={90} s={12.5} c={cor.cinza}>
            {"quem chegou ÷ quem estava"}
          </Fala>
          <Fala x={344} y={130} n={2} s={17}>
            {"20 ÷ 40 = @r{1/2}"}
          </Fala>
          <Fala x={369} y={150} s={12.5} c={cor.cinza}>
            {"o mesmo resultado: é PG"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Dividir quem chegou por quem estava antes",
        s: "Na PG eu não pergunto quanto somou. Pergunto por quanto multiplicou, e isso eu descubro dividindo. O 40 chegou, o 80 estava antes.",
        c: ["q = 40 ÷ 80", "q = @r{@f{1}{2}} // cada termo é metade do anterior"],
        d: "Dividi um número menor por um maior, então o resultado é menor que 1. Está certo assim, não precisa inverter a conta.",
      },
      {
        t: "Conferir no par seguinte",
        s: "Uma divisão só engana. Se a segunda repetir o resultado, é PG.",
        c: ["20 ÷ 40 = @r{@f{1}{2}}"],
      },
    ],
    ok: "Multiplico pela razão e vejo a fila voltar: #80*1/2 = 40# e #40*1/2 = 20#.",
    erro: [
      ["Deu 2?", "A conta começou pelo 80, que veio antes. O 2 diz que a fila dobra, e ela está caindo pela metade."],
      ["Deu −40?", "Subtraiu. Esse é o teste da PA, e nem lá ele serviria: o pulo seguinte é −20, e não −40."],
    ],
    muda: [["“A PG 20, 40, 80, …”", "Virou a fila, virou a divisão: #40 ÷ 20 = 2#."]],
  },

  "pg-palavras": {
    r: "0,85",
    fig: () => {
      const X = 86;
      const barra = (y: number, nome: string, fica: number, sai: number, txt: string, txtSai: string) => (
        <g>
          <Tx x={76} y={y + 23} s={13} a="end" f>
            {nome}
          </Tx>
          <rect x={X} y={y} width={fica * 4} height={36} fill={sai ? cor.marca : cor.papel} stroke={cor.tinta} strokeWidth={1.7} />
          <Tx x={X + fica * 2} y={y + 24} s={15}>
            {txt}
          </Tx>
          {sai > 0 && (
            <>
              <rect x={X + fica * 4} y={y} width={sai * 4} height={36} fill={cor.vermF} stroke={cor.verm} strokeWidth={1.5} strokeDasharray="5 4" />
              <Tx x={X + fica * 4 + sai * 2} y={y + 23} s={12.5} c={cor.verm}>
                {txtSai}
              </Tx>
            </>
          )}
        </g>
      );
      return (
        <Cena h={206} t="A razão é o que fica, e não o que sai" r="Barra de 100 por cento. Depois de um mês ficam 85 e saem 15. Depois de dois meses ficam 72,25 e saem 12,75">
          {barra(16, "hoje", 100, 0, "100% do preço", "")}
          {barra(80, "1 mês", 85, 15, "ficam 85%", "−15")}
          {barra(144, "2 meses", 72.25, 12.75, "85% de 85 = 72,25", "−12,75")}
          <Seta x1={526} y1={36} x2={526} y2={96} c={cor.verm} />
          <Pilula x={526} y={65} t="×0,85" s={12.5} />
          <Seta x1={526} y1={102} x2={526} y2={160} c={cor.verm} />
          <Pilula x={526} y={130} t="×0,85" s={12.5} />
          <N x={456} y={128} n={1} />
          <N x={256} y={128} n={2} />
        </Cena>
      );
    },
    p: [
      {
        t: "Separar o que sai do que fica",
        s: "O preço inteiro é 100%. “Cai 15%” retira 15 dessas 100 partes, o pedaço tracejado do desenho. O preço do mês seguinte é o que ficou, em amarelo, e é ele que eu quero.",
        c: ["100% - 15% = 85% // é o preço do mês seguinte"],
      },
      {
        t: "Escrever 85% como número",
        s: "Por cento é “dividido por 100”. É esse número que multiplica o preço a cada mês.",
        c: ["85 ÷ 100 = @r{0,85} // a razão da PG"],
        d: "“Sempre sobre o mês anterior” é o que autoriza a PG: cada 15% sai do valor já reduzido, e não do primeiro preço.",
      },
    ],
    ok: "Faço com R$ 100, que é fácil de ver. #100*0,85 = 85#: saíram 15. No outro mês, #85*0,85 = 72,25#: agora saíram 12,75, pois 15% de 85 é menos.",
    erro: [
      ["Usou 0,15?", "Isso acha só o desconto. Em um preço de R$ 100, #100*0,15 = 15#, e ele não caiu para R$ 15."],
      ["Usou 1,15?", "Esse é o número de quem sobe 15%."],
    ],
    muda: [
      ["“sobe 15% por mês”", "O valor antigo continua inteiro e entram mais 15 partes: 115%, ou seja, 1,15."],
      ["“cai 15% do valor inicial”", "A quantia passa a ser sempre a mesma, e a fila vira PA."],
    ],
  },

  "pg-tipos": {
    r: "Desce: 54, 18, 6, 2",
    fig: () => {
      const e = eixo(4, 54, 62);
      return (
        <Cena h={206} t="Primeiro comparo a razão com 1, depois dou os pulos" r="Na régua da razão, 1/3 fica entre 0 e 1, a região em que a fila encolhe. Embaixo, 54, 18, 6 e 2, multiplicando por 1/3">
          <rect x={100} y={20} width={240} height={30} fill={cor.azulF} stroke={cor.azul} strokeWidth={1.4} />
          <rect x={340} y={20} width={190} height={30} fill={cor.papel} stroke={cor.cinza} strokeWidth={1.4} />
          <Tx x={262} y={40} s={13.5} c={cor.azul}>
            a fila encolhe
          </Tx>
          <Tx x={435} y={40} s={13.5} c={cor.cinza}>
            a fila cresce
          </Tx>
          <circle cx={180} cy={35} r={8} fill={cor.marca} stroke={cor.tinta} strokeWidth={1.8} />
          <path d="M100 14V56M340 14V56" stroke={cor.tinta} strokeWidth={2.4} />
          <Tx x={100} y={72} s={14} f>
            0
          </Tx>
          <Tx x={180} y={72} s={14} f>
            1/3
          </Tx>
          <Tx x={340} y={72} s={14} f>
            1
          </Tx>
          <Fala x={14} y={40} n={1}>
            {"razão"}
          </Fala>
          <Fila t={[54, 18, 6, 2]} s={rep("×1/3", 3)} w={54} g={62} h={42} y={128} />
          <N x={e.c(0) - 42} y={149} n={2} />
        </Cena>
      );
    },
    p: [
      {
        t: "Comparar a razão com 1",
        s: "Na PG o ponto neutro é o 1, pois multiplicar por 1 não muda nada. O 1/3 é positivo e menor que 1, então cada termo é só um pedaço do anterior. Saindo de um número positivo, como o 54, a fila desce.",
      },
      {
        t: "Dar os três pulos",
        s: "Multiplicar por 1/3 é o mesmo que dividir por 3. Quatro termos pedem três pulos.",
        c: ["54 ÷ 3 = 18 // o 2º termo", "18 ÷ 3 = 6 // o 3º", "6 ÷ 3 = 2 // o 4º"],
        solta: true,
      },
    ],
    ok: "Volto do último para o primeiro, agora multiplicando por 3: 2, 6, 18, 54. Cheguei ao termo que a questão deu.",
    erro: [
      ["Marcou “sobe” porque 1/3 é positivo?", "Comparar com zero é teste de PA. Na PG o limite é o 1."],
      ["Escreveu 54, 162, …?", "Multiplicou por 3, que é a razão virada de cabeça para baixo."],
    ],
    muda: [["“de razão −1/3”", "Os tamanhos são os mesmos, e o sinal troca a cada pulo: 54, −18, 6, −2. Ela não sobe nem desce, alterna."]],
  },

  "pg-termo": {
    r: "486",
    fig: () => {
      const e = eixo(6, 54, 34);
      return (
        <Cena h={186} t="Cinco pulos, cinco vezes o 3" r="Fila 2, 6, 18, 54, 162 e 486, com cinco pulos de vezes 3, da 1ª à 6ª posição">
          <Fila t={[2, 6, 18, 54, 162, 486]} s={rep("×3", 5)} w={54} g={34} h={42} y={46} alvo={[5]} />
          <Chave x1={e.c(0)} x2={e.c(5)} y={130} c={cor.azul} />
          <Fala x={280} y={152} n={1} a="middle">
            {"6 - 1 = @p{5 pulos}"}
          </Fala>
          <Fala x={280} y={177} n={2} a="middle">
            {"2 × @r{3 × 3 × 3 × 3 × 3} = 2 × 243 = **486**"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Juntar as duas informações da conta",
        s: "Preciso saber por quanto a fila multiplica e quantas vezes ela faz isso. O 1º termo chegou sem pular, então são 5 pulos, e não 6.",
        c: ["6 ÷ 2 = @r{3} // a razão, e 18 ÷ 6 também dá 3", "@p{6} - 1 = @p{5} // os pulos"],
        solta: true,
      },
      {
        t: "Multiplicar o 2 por 3, cinco vezes",
        s: "Fator repetido vira potência, e o expoente conta os pulos. Ele está encostado só no 3. O 2 entra uma vez, no começo.",
        v: [conta("2{o 1º termo} * 3{a razão|r} ^ 5{pulos|p} = 486{o 6º termo}")],
      },
    ],
    ok: "Seis termos dá para escrever: 2, 6, 18, 54, 162, 486. O 486 caiu na 6ª caixa.",
    erro: [
      ["Deu 1.458?", "Usou expoente 6 e foi parar no 7º termo."],
      ["Deu 7.776?", "Fez #2*3 = 6# antes da potência e elevou o 6."],
    ],
    muda: [["“Na PA 2, 6, 10, …”", "Uma letra trocada, e o pulo passa a somar 4: #2 + 5*4 = 22#. Os pulos continuam sendo 5."]],
  },

  "pg-tempo": {
    r: "810 pessoas",
    fig: () => {
      const e = eixo(5, 60, 50);
      const d = (k: number) => e.c(0) + k * 55;
      return (
        <Cena h={200} t="Cada pulo gasta 2 dias" r="De 10 pessoas no dia 0 a 810 no dia 8, triplicando a cada 2 dias: 10, 30, 90, 270 e 810">
          <Fila t={[10, 30, 90, 270, 810]} s={rep("×3", 4)} pos={false} w={60} g={50} h={42} y={46} alvo={[4]} />
          {de(0, 3).map((i) => (
            <Pos key={i} x={e.v(i)} y={67} n={i + 1} />
          ))}
          <rect x={d(0)} y={113} width={110} height={16} fill={cor.vermF} />
          <Traco d={`M${d(0)} 121H${d(8)}`} e={2} />
          {de(0, 8).map((k) => (
            <g key={k}>
              <path d={`M${d(k)} ${k % 2 ? 116 : 111}V${k % 2 ? 126 : 131}`} stroke={cor.tinta} strokeWidth={k % 2 ? 1.3 : 2.2} />
              <Tx x={d(k)} y={146} s={k % 2 ? 11.5 : 14} b={k % 2 ? 400 : 600} c={k % 2 ? cor.cinza : cor.tinta} f>
                {k}
              </Tx>
              {k % 2 === 0 && <path d={`M${d(k)} 91V108`} stroke={cor.cinza} strokeWidth={1.2} strokeDasharray="3 3" />}
            </g>
          ))}
          <Tx x={30} y={146} s={12.5} b={400} c={cor.cinza} a="middle" f>
            dia
          </Tx>
          <Fala x={d(1)} y={178} n={1} a="middle">
            {"@r{1 pulo = 2 dias}"}
          </Fala>
          <Fala x={d(6)} y={178} n={2} a="middle">
            {"8 ÷ 2 = @p{4 pulos}"}
          </Fala>
          <N x={556} y={67} n={3} />
        </Cena>
      );
    },
    p: [
      {
        t: "Dar uma função a cada trecho",
        s: "Há dois tempos no enunciado, e eles fazem trabalhos diferentes:",
        tre: [
          ["triplica", "Multiplica por 3: PG de razão 3."],
          ["a cada 2 dias", "É quanto dura um pulo."],
          ["depois de 8 dias", "É o tempo que passou ao todo."],
        ],
      },
      {
        t: "Trocar dias por pulos",
        s: "Se cada pulo gasta 2 dias, eu vejo quantas vezes o 2 cabe no 8. Aqui eu não tiro 1, pois ninguém falou em posição.",
        c: ["8 ÷ 2 = @p{4} // pulos"],
      },
      {
        t: "Triplicar quatro vezes",
        s: "Saio das 10 pessoas e aplico os 4 pulos.",
        v: [conta("10{no começo} * 3{triplica|r} ^ 4{pulos|p} = 810{depois de 8 dias}")],
      },
    ],
    ok: "Escrevo a fila com o dia embaixo: 10 no dia 0, 30 no dia 2, 90 no dia 4, 270 no dia 6 e 810 no dia 8.",
    erro: [
      ["Deu 65.610?", "Usou expoente 8, um pulo por dia. O boato só triplica de dois em dois."],
      ["Deu 270?", "Tirou 1 dos pulos e parou no dia 6."],
    ],
    muda: [["“dobra a cada 2 dias”", "O tempo é o mesmo, então são 4 pulos. Só a razão vira 2: #10*2^4 = 160#."]],
  },

  "pg-distantes": {
    r: "2",
    fig: () => {
      const e = eixo(4, 60, 72);
      return (
        <Cena h={196} t="Três pulos iguais multiplicaram o 20 por 8" r="Do 3º termo, 20, ao 6º, 160, são três pulos. Eles multiplicam juntos por 8, então cada um multiplica por 2">
          <Fila t={[20, 40, 80, 160]} s={rep("×q", 3)} pos={[3, 4, 5, 6]} vazias={[1, 2]} w={60} g={72} h={42} y={46} />
          <Chave x1={e.c(0)} x2={e.c(3)} y={131} />
          <Fala x={280} y={154} n={1} a="middle">
            {"160 ÷ 20 = **8**, os três pulos juntos"}
          </Fala>
          <N x={e.v(0) - 30} y={22} n={2} />
          <Fala x={280} y={182} n={3} a="middle">
            {"@r{2 × 2 × 2} = 8, então cada pulo é @r{×2}"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Ver por quanto o caminho multiplicou",
        s: "Na PG, a distância entre dois termos não é uma subtração. É uma divisão.",
        c: ["160 ÷ 20 = 8 // os pulos juntos multiplicaram por 8"],
      },
      {
        t: "Contar os pulos",
        s: "Os lugares eu continuo subtraindo, do mesmo jeito que na PA.",
        c: ["@p{6} - @p{3} = @p{3} // pulos"],
      },
      {
        t: "Procurar quem, três vezes, dá 8",
        s: "Por que eu não divido 8 por 3? Porque os pulos se multiplicam entre si. O número que eu procuro é aquele que, repetido três vezes na multiplicação, chega a 8.",
        c: ["q*q*q = 8 // três pulos iguais", "2*2*2 = 8 // o 2 serve", "q = @r{2}"],
      },
    ],
    ok: "Saio do 20 e vou multiplicando por 2: 40, 80, 160. Foram três pulos, e caí no 6º termo.",
    erro: [["Dividiu 8 por 3?", "Isso é conta de PA, em que os pulos se somam. Aqui eles se multiplicam, e três vezes o 2,66… como fator passa longe de 8."]],
    muda: [["“#a_3 = 20# e #a_5 = 80#”", "São 2 pulos, e a divisão dá 4. Tanto 2 quanto −2 serviriam. Quem joga fora o −2 é o trecho “termos positivos”."]],
  },

  "pg-posicao": {
    r: "8ª posição",
    fig: () => (
      <Cena h={182} t="Divido até chegar a 1 e conto as divisões" r="128, 64, 32, 16, 8, 4, 2 e 1: sete divisões por 2, que são sete pulos. A posição é a 8ª">
        <Fala x={20} y={26} n={1}>
          {"640 ÷ 5 = **128**"}
        </Fala>
        <Fala x={232} y={26} n={2}>
          {"divido por @r{2} até chegar a 1"}
        </Fala>
        <Fila t={[128, 64, 32, 16, 8, 4, 2, 1]} s={rep("÷2", 7)} pos={[null, 1, 2, 3, 4, 5, 6, 7]} w={44} g={24} h={38} y={74} ha={16} sfs={11.5} fs={16} />
        <Fala x={280} y={167} n={3} a="middle">
          {"@p{7 pulos} a partir da 1ª caixa: **8ª posição**"}
        </Fala>
      </Cena>
    ),
    p: [
      {
        t: "Tirar o 5 do caminho",
        s: "O 640 é o 5 multiplicado por 2 várias vezes. Dividindo pelo 5, sobra só o que os pulos fizeram.",
        c: ["640 ÷ 5 = 128 // o 5 multiplicado por 128 dá 640"],
      },
      {
        t: "Contar quantos 2 existem no 128",
        s: "Cada divisão por 2 desfaz um pulo. Vou até chegar a 1 e conto: 64, 32, 16, 8, 4, 2, 1. Foram sete.",
        c: ["128 = 2^{@p{7}} // 7 pulos"],
      },
      {
        t: "Virar posição",
        s: "Voltando ao enunciado, ele pediu o lugar. Sete pulos a partir da 1ª caixa param na 8ª.",
        c: ["@p{7} + 1 = @p{8} // a posição"],
      },
    ],
    ok: "Faço a ida: #5*2^7 = 5*128 = 640#.",
    erro: [
      ["Marcou a 7ª?", "O 7 é a quantidade de pulos. A 1ª caixa não pulou."],
      ["Respondeu 64?", "Dividiu 128 por 2 uma vez e parou. Uma divisão desfaz um pulo só."],
    ],
    muda: [["“E o 600, pertence?”", "#600 ÷ 5 = 120#, e dividindo por 2 aparecem 60, 30 e 15. O 15 não se divide por 2, e eu não cheguei a 1. O 600 não está na PG."]],
  },

  "pg-meio": {
    r: "#x = 12#",
    fig: () => (
      <Cena h={172} t="O mesmo tanto de quadradinhos, em duas formas" r="Um retângulo de 3 por 48 e um quadrado de 12 por 12 têm os mesmos 144 quadradinhos">
        <rect x={24} y={68} width={288} height={18} fill={cor.azulF} />
        <Grade x={24} y={68} w={288} h={18} passo={6} c="#9db1dd" e={0.7} />
        <rect x={24} y={68} width={288} height={18} fill="none" stroke={cor.tinta} strokeWidth={1.8} />
        <Tx x={168} y={58} s={15} f>
          48
        </Tx>
        <Tx x={11} y={82} s={15} f>
          3
        </Tx>
        <Tx x={360} y={84} s={26} f>
          =
        </Tx>
        <rect x={430} y={36} width={72} height={72} fill={cor.marca} />
        <Grade x={430} y={36} w={72} h={72} passo={6} c="#b59f1c" e={0.7} />
        <rect x={430} y={36} width={72} height={72} fill="none" stroke={cor.tinta} strokeWidth={1.8} />
        <Tx x={466} y={27} s={15} f>
          12
        </Tx>
        <Tx x={414} y={77} s={15} f>
          12
        </Tx>
        <Fala x={168} y={142} n={1} a="middle">
          {"os vizinhos: 3 × 48 = **144**"}
        </Fala>
        <Fala x={452} y={142} n={2} a="middle">
          {"o do meio: 12 × 12 = **144**"}
        </Fala>
      </Cena>
    ),
    p: [
      {
        t: "Trocar os vizinhos por um produto",
        s: "“Nessa ordem” põe o #x# entre o 3 e o 48. Um vizinho é o #x# dividido pela razão, o outro é o #x# vezes a razão. Quando eu multiplico os dois, a razão some, e sobra #x# vezes #x#. É por isso que o retângulo e o quadrado do desenho têm a mesma quantidade de quadradinhos.",
        c: ["x^2 = 3*48", "x^2 = 144"],
      },
      {
        t: "Achar quem, vezes ele mesmo, dá 144",
        s: "Vou testando: #10*10 = 100#, #11*11 = 121#, #12*12 = 144#. O −12 também daria 144, porém o enunciado quer termos positivos.",
        c: ["x = 12"],
      },
    ],
    ok: "Divido cada um pelo anterior: #12 ÷ 3 = 4# e #48 ÷ 12 = 4#. Deu a mesma razão, então 3, 12, 48 é PG.",
    erro: [
      ["Deu 25,5?", "Fez a média dos vizinhos, que é a conta da PA."],
      ["Deu 72?", "Dividiu 144 por 2. O quadrado pede o número que se multiplica por ele mesmo, e não a metade."],
    ],
    muda: [["“formam, nessa ordem, uma PA”", "Aí sim é a média: #(3 + 48) ÷ 2 = 25,5#."]],
  },

  "pg-inserir": {
    r: "10 e 20",
    fig: () => {
      const e = eixo(4, 58, 68);
      return (
        <Cena h={180} t="Duas caixas no meio, três pulos" r="Entre 5 e 40 entram 10 e 20. São três pulos de vezes 2">
          <Fila t={[5, 10, 20, 40]} s={rep("×2", 3)} pos={false} alvo={[1, 2]} w={58} g={68} h={42} y={46} />
          {de(0, 2).map((i) => (
            <Pos key={i} x={e.v(i)} y={67} n={i + 1} />
          ))}
          <Chave x1={e.c(1) - 29} x2={e.c(2) + 29} y={102} />
          <Fala x={280} y={125} n={1} a="middle">
            {"2 que entram, e as 2 pontas: @p{3 pulos}"}
          </Fala>
          <Fala x={280} y={156} n={2} a="middle">
            {"40 ÷ 5 = 8 = @r{2 × 2 × 2}"}
          </Fala>
          <N x={e.c(1) - 44} y={92} n={3} />
        </Cena>
      );
    },
    p: [
      {
        t: "Desenhar as caixas",
        s: "“Inserir 2 meios” deixa duas vazias entre as pontas. O 5 e o 40 já existem.",
        c: ["2 + 2 = 4 // termos ao todo", "4 - 1 = @p{3} // pulos entre eles"],
        solta: true,
      },
      {
        t: "Achar a razão",
        s: "Os três pulos juntos levam o 5 até o 40. Divido as pontas e procuro quem, três vezes, dá esse resultado.",
        c: ["40 ÷ 5 = 8 // os três pulos juntos", "2*2*2 = 8 // cada pulo multiplica por 2"],
        solta: true,
      },
      {
        t: "Preencher as vazias",
        s: "A razão ainda não é a resposta. Ele perguntou quais números entram.",
        c: ["5*@r{2} = 10 // o primeiro que entra", "10*@r{2} = 20 // o segundo"],
        solta: true,
      },
    ],
    ok: "Dou mais um pulo a partir do 20: #20*2 = 40#. Caiu na ponta que a questão deu.",
    erro: [
      ["Respondeu 2?", "Essa é a razão. Faltou voltar ao enunciado e escrever os números."],
      ["Deu perto de 16,6 e 28,3?", "Repartiu a distância por igual, somando. Isso é inserir meios aritméticos."],
    ],
    muda: [["“1 meio geométrico positivo entre 5 e 80”", "Uma caixa só é o termo do meio, da [[pg-meio]]: #x^2 = 5*80 = 400#, e entra o 20."]],
  },

  "pg-soma": {
    r: "315",
    fig: () => {
      const x = (i: number) => 92 + i * 66;
      return (
        <Cena h={196} t="Multiplico tudo por 2, e quase tudo se cancela" r="Em cima, a soma 5, 10, 20, 40, 80, 160. Embaixo, o dobro dela, 10, 20, 40, 80, 160, 320. Os iguais se cancelam, e sobram o 320 e o 5">
          <Tx x={76} y={43} s={16} a="end" f>
            S =
          </Tx>
          <Tx x={76} y={111} s={16} a="end" f>
            2 × S =
          </Tx>
          {[5, 10, 20, 40, 80, 160].map((v, i) => (
            <Caixa key={v} x={x(i)} y={20} w={52} h={36} t={v} s={16} e={i === 0 ? "alvo" : "clara"} />
          ))}
          {[10, 20, 40, 80, 160, 320].map((v, i) => (
            <Caixa key={v} x={x(i + 1)} y={88} w={52} h={36} t={v} s={16} e={i === 5 ? "alvo" : "clara"} />
          ))}
          {de(1, 5).map((i) => (
            <g key={i}>
              <path d={`M${x(i) + 6} 50L${x(i) + 46} 26M${x(i) + 6} 118L${x(i) + 46} 94`} stroke={cor.verm} strokeWidth={2.2} strokeLinecap="round" />
              <path d={`M${x(i) + 26} 61V84`} stroke={cor.verm} strokeWidth={1.3} strokeDasharray="3 3" />
            </g>
          ))}
          <Tx x={x(6) + 26} y={43} s={12.5} b={400} c={cor.cinza} f>
            não tem
          </Tx>
          <Tx x={x(0) + 26} y={111} s={12.5} b={400} c={cor.cinza} f>
            não tem
          </Tx>
          <N x={14} y={38} n={1} />
          <Fala x={280} y={154} n={2} a="middle">
            {"2 × S − S = **320 − 5**"}
          </Fala>
          <Fala x={280} y={180} a="middle">
            {"S = **315**"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Anotar os três dados da soma",
        s: "“Soma dos 6 primeiros” quer o total, então escrevo de onde a fila sai, por quanto multiplica e quantos termos entram.",
        c: ["a_1 = 5 // o primeiro", "q = 10 ÷ 5 = @r{2} // a razão", "n = @p{6} // termos somados"],
        solta: true,
      },
      {
        t: "Montar com expoente 6, e não 5",
        s: "Na soma o expoente é a quantidade de termos. O desenho mostra o motivo: o que sobra embaixo é o 320, que seria o 7º termo, e até ele são 6 pulos. A fórmula ainda divide por razão menos 1, só que aqui #2 - 1 = 1#, e dividir por 1 não muda nada.",
        v: [conta("5{o 1º termo} * (2{razão|r} ^ 6{termos|p} - 1) = 315{a soma}")],
      },
    ],
    ok: "Seis números dá para somar direto: #5 + 10 + 20 + 40 + 80 + 160 = 315#.",
    erro: [
      ["Deu 155?", "Usou expoente 5 e somou só cinco termos."],
      ["Deu 160?", "Esse é o 6º termo sozinho. A pergunta era o total."],
    ],
    muda: [["“Qual é o 6º termo?”", "Aí o que conta são os pulos, e o expoente volta a ser 5: #5*2^5 = 160#."]],
  },

  "pg-escondida": {
    r: "1.023",
    fig: () => {
      const e = eixo(7, 50, 26);
      const cima = [1, 3, 7, 15, 31, "…", "1.023"];
      const baixo = [2, 4, 8, 16, 32, "…", "1.024"];
      return (
        <Cena h={204} t="Desço para a PG, faço a conta e volto" r="Em cima, a fila 1, 3, 7, 15, 31 até 1.023. Somando 1 em cada um, aparece a PG 2, 4, 8, 16, 32 até 1.024. Do 1.024 eu tiro 1 e volto">
          {cima.map((v, i) =>
            v === "…" ? (
              <g key={i}>
                <Tx x={e.c(i)} y={56} s={20} f>
                  …
                </Tx>
                <Tx x={e.c(i)} y={142} s={20} f>
                  …
                </Tx>
              </g>
            ) : (
              <g key={i}>
                <Pos x={e.c(i)} y={16} n={i === 6 ? 10 : i + 1} cheio={i === 6} />
                <Caixa x={e.c(i) - 25} y={32} w={50} h={36} t={v} s={i === 6 ? 15 : 16} e={i === 6 ? "alvo" : "normal"} />
                <Caixa x={e.c(i) - 25} y={118} w={50} h={36} t={baixo[i]} s={i === 6 ? 15 : 16} e="escura" />
                {i < 6 ? <Seta x1={e.c(i)} y1={73} x2={e.c(i)} y2={113} c={cor.verm} /> : <Seta x1={e.c(i)} y1={113} x2={e.c(i)} y2={73} c={cor.verm} />}
                <Tx x={e.c(i) + 8} y={97} s={13} a="start" c={cor.verm} f>
                  {i < 6 ? "+1" : "−1"}
                </Tx>
              </g>
            ),
          )}
          {de(0, 3).map((i) => (
            <Arco key={i} x1={e.c(i) + 5} x2={e.c(i + 1) - 5} y={160} h={15} t="×2" baixo s={12} />
          ))}
          <N x={5} y={50} n={1} />
          <N x={e.c(0) - 18} y={93} n={2} />
          <N x={e.c(6) - 18} y={93} n={3} />
        </Cena>
      );
    },
    p: [
      {
        t: "Reparar no “quase dobra”",
        s: "O dobro de 3 é 6, e veio 7. O dobro de 7 é 14, e veio 15. Passa sempre 1. Quando a fila quase dobra e o erro é sempre o mesmo, há uma PG escondida.",
      },
      {
        t: "Somar 1 em todos",
        s: "Se você olhar a fila escura do desenho, sobra uma PG limpa: 2, 4, 8, 16, 32. Ela começa em 2 e dobra. É nela que eu faço a conta.",
      },
      {
        t: "Achar o 10º da PG e devolver o 1",
        s: "Até o 10º são 9 pulos. Como eu somei 1 para descer, tiro 1 para subir.",
        c: ["2*2^{@p{9}} = 1.024 // o 10º da PG", "1.024 - 1 = 1.023 // o 10º da fila dada"],
        solta: true,
      },
    ],
    ok: "Testo no 5º, que está escrito: #2*2^4 - 1 = 32 - 1 = 31#. Certo.",
    erro: [
      ["Deu 1.024?", "Fez a conta na PG e esqueceu de voltar para a fila dada."],
      ["Deu 511?", "Deu um pulo a menos na PG. O 511 é o 9º termo da fila dada."],
    ],
    muda: [["“2, 5, 11, 23, …”", "De novo quase dobra e passa 1. Somando 1 aparece 3, 6, 12, 24: a mesma ideia, com outro começo."]],
  },

  "pg-infinita": {
    r: "13,5",
    fig: () => {
      const X = 30;
      const u = 36;
      const p = [0, 9, 12, 13, 13 + 1 / 3];
      const f = [cor.azulF, cor.marcaF, cor.verdeF, cor.vermF];
      return (
        <Cena h={176} t="A soma encosta em 13,5 e não passa" r="Barra com 9, 3, 1 e 1/3. Os totais são 9, 12, 13 e 13,33, cada vez mais perto de 13,5">
          {[9, 3, 1, 1 / 3].map((v, i) => (
            <rect key={i} x={X + p[i] * u} y={56} width={v * u} height={40} fill={f[i]} stroke={cor.tinta} strokeWidth={1.6} />
          ))}
          <Tx x={X + 4.5 * u} y={82} s={18}>
            9
          </Tx>
          <Tx x={X + 10.5 * u} y={82} s={18}>
            3
          </Tx>
          <Tx x={X + 12.5 * u} y={82} s={16}>
            1
          </Tx>
          <Arco x1={X + 4.5 * u + 6} x2={X + 10.5 * u - 6} y={51} h={16} t="×1/3" />
          <Arco x1={X + 10.5 * u + 6} x2={X + 12.5 * u - 2} y={51} h={16} t="×1/3" s={11.5} />
          <path d={`M${X + 13.5 * u} 30V146`} stroke={cor.verm} strokeWidth={2.4} strokeDasharray="6 4" />
          <Tx x={X + 13.5 * u} y={22} s={16} c={cor.verm} f>
            13,5
          </Tx>
          {[9, 12, 13].map((v) => (
            <g key={v}>
              <path d={`M${X + v * u} 98v8`} stroke={cor.azul} strokeWidth={1.6} />
              <Tx x={X + v * u} y={121} s={13} c={cor.azul} f>
                {v}
              </Tx>
            </g>
          ))}
          <path d={`M${X + 13.3333 * u} 98V128`} stroke={cor.azul} strokeWidth={1.6} />
          <Tx x={X + 13.3333 * u - 5} y={142} s={13} a="end" c={cor.azul} f>
            13,33…
          </Tx>
          <Tx x={X + 4.5 * u} y={121} s={12.5} b={400} c={cor.azul} f>
            total até aqui:
          </Tx>
          <N x={X + 7.5 * u - 38} y={35} n={1} />
          <Fala x={30} y={164} n={2}>
            {"1 - 1/3 = **2/3**"}
          </Fala>
          <Fala x={190} y={164} n={3}>
            {"9 ÷ 2/3 = 9 × 3 ÷ 2 = **13,5**"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Achar a razão e ver se a soma existe",
        s: "Cada parcela é a terça parte da anterior. Como 1/3 fica entre −1 e 1, as parcelas encolhem sem parar, e o total encosta em um número. É só por isso que essa soma existe.",
        c: ["q = 3 ÷ 9", "q = @r{@f{1}{3}}"],
      },
      {
        t: "Resolver o #1 - q# antes de dividir",
        s: "A soma sem fim é o primeiro termo dividido por 1 menos a razão: #S = a_1 ÷ (1 - q)#. Começo pelo que está entre parênteses. O 1 inteiro são 3 terços, e tiro 1 deles.",
        c: ["1 - @f{1}{3} = @f{2}{3}"],
      },
      {
        t: "Dividir 9 por 2/3",
        s: "Dividir por uma fração é multiplicar por ela virada. Então o 3 sobe multiplicando, e o 2 desce dividindo.",
        c: ["S = 9 ÷ @f{2}{3}", "S = 9*3 ÷ 2", "S = 13,5"],
      },
    ],
    ok: "Somo as primeiras e olho para onde o total vai: 9, 12, 13, 13,33… Chega cada vez mais perto de 13,5 e não passa.",
    erro: [
      ["Deu 6?", "Multiplicou por 2/3 em vez de dividir. O total não pode ser menor que o 9, que já está dentro dele."],
      ["Deu 27?", "Dividiu por 1/3. Usou a razão no lugar de 1 menos a razão."],
    ],
    muda: [["“9 + 27 + 81 + …”", "A razão passou a ser 3, e cada parcela é maior que a anterior. O total cresce sem parar, e essa soma não existe."]],
  },

  "pg-pa": {
    r: "O B: R$ 2.420 contra R$ 2.400",
    fig: () => {
      const cx = (i: number) => 150 + i * 144;
      const linha = (y: number, nome: string, tipo: string, v: string[], s: string[], nota: string[]) => (
        <g>
          <Tx x={12} y={y + 18} s={20} a="start" f>
            {nome}
          </Tx>
          <Tx x={12} y={y + 36} s={12.5} a="start" b={400} c={cor.cinza} f>
            {tipo}
          </Tx>
          {v.map((t, i) => (
            <Caixa key={i} x={cx(i) - 40} y={y} w={80} h={40} t={t} s={17} e={nome === "B" && i === 2 ? "alvo" : "normal"} />
          ))}
          {s.map((t, i) => (
            <g key={i}>
              <Arco x1={cx(i) + 8} x2={cx(i + 1) - 8} y={y - 4} h={18} t={t} />
              <Tx x={(cx(i) + cx(i + 1)) / 2} y={y - 36} s={12} b={400} c={cor.cinza} f>
                {nota[i]}
              </Tx>
            </g>
          ))}
        </g>
      );
      return (
        <Cena h={234} t="No 1º ano empatam, no 2º o B passa" r="Salário A: 2.000, 2.200 e 2.400. Salário B: 2.000, 2.200 e 2.420. No segundo ano, os 10% são tirados de 2.200 e valem 220">
          {linha(54, "A", "soma: PA", ["2.000", "2.200", "2.400"], ["+200", "+200"], ["sempre 200", "sempre 200"])}
          {linha(158, "B", "×1,1: PG", ["2.000", "2.200", "2.420"], ["+200", "+220"], ["10% de 2.000", "10% de 2.200"])}
          <N x={52} y={67} n={1} />
          <N x={cx(2) + 56} y={74} n={2} />
          <N x={cx(2) + 56} y={178} n={3} />
          {["hoje", "1 ano", "2 anos"].map((t, i) => (
            <Tx key={t} x={cx(i)} y={218} s={13} c={cor.azul} f>
              {t}
            </Tx>
          ))}
        </Cena>
      );
    },
    p: [
      {
        t: "Ver o que cada aumento repete",
        s: "O começo é igual. O que muda é o que acontece em cada pulo:",
        tre: [
          ["R$ 200 por ano", "A mesma quantia todo ano. Soma: PA."],
          ["10% por ano", "Um pedaço do salário daquele momento. Multiplica por 1,1: PG."],
        ],
      },
      {
        t: "Andar dois anos no A",
        s: "São dois pulos de 200.",
        c: ["2.000 + 2*@r{200} = 2.400"],
      },
      {
        t: "Andar dois anos no B",
        s: "No primeiro ano, 10% de 2.000 também são 200, e os dois empatam. No segundo, os 10% saem de 2.200, que já cresceu. É aí que o B passa.",
        c: ["2.000*@r{1,1} = 2.200 // entraram 200", "2.200*@r{1,1} = 2.420 // entraram 220"],
        solta: true,
      },
    ],
    ok: "Olho só o segundo aumento: 10% de 2.200 são 220, contra os 200 fixos do A. A diferença final é de R$ 20, e #2.420 - 2.400 = 20#.",
    erro: [["Achou que empatam?", "Tirou os dois aumentos do salário inicial. “Por ano”, aqui, é sobre o que a pessoa ganha naquele ano."]],
    muda: [["“depois de 1 ano”", "Os dois estão em R$ 2.200. Começando iguais, PA e PG só se separam no 3º termo."]],
  },
};
