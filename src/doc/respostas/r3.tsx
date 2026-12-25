import { c as conta } from "../passos/tipos";
import { Arco, Caixa, Chave, Fila, Pilula, Pos, Tx, Visto, cor } from "../svg";
import { Casas, Cena, DuasLinhas, Fala, N, de, eixo } from "./pecas";
import type { Respostas } from "./tipos";

/** Caminho com cantos retos e a ponta da seta no fim. */
function Rota({ d, x, y, lado, c = cor.tinta }: { d: string; x: number; y: number; lado: "cima" | "baixo"; c?: string }) {
  const k = lado === "baixo" ? 1 : -1;
  return (
    <g>
      <path d={d} fill="none" stroke={c} strokeWidth={1.8} strokeLinejoin="round" strokeLinecap="round" />
      <path d={`M${x} ${y}l-4.5 ${-8 * k}h9Z`} fill={c} />
    </g>
  );
}

/* Parte 4: outras sequências de números. */
export const r3: Respostas = {
  "dif-pa": {
    r: "100",
    fig: () => {
      const e = eixo(7, 48, 32);
      return (
        <Cena h={188} t="Do 1º ao 10º termo, eu junto nove diferenças" r="Fila 1, 4, 9, 16, reticências, 81 e 100. As diferenças são 3, 5, 7, até 19. São nove diferenças, que somam 99">
          <Fila t={[1, 4, 9, 16, "…", 81, 100]} s={["+3", "+5", "+7", null, null, "+19"]} pos={[1, 2, 3, 4, null, 9, 10]} w={48} g={32} h={42} y={46} alvo={[6]} />
          <Arco x1={e.c(3) + 4} x2={e.c(4) - 6} y={42} h={16} tracejado />
          <Arco x1={e.c(4) + 6} x2={e.c(5) - 4} y={42} h={16} tracejado />
          <N x={e.v(0) - 30} y={22} n={1} />
          <Chave x1={e.c(0)} x2={e.c(6)} y={130} c={cor.verm} />
          <Fala x={280} y={153} n={2} a="middle">
            {"@p{9 diferenças}, de 3 até 19"}
          </Fala>
          <Fala x={280} y={179} n={3} a="middle">
            {"1 + (@r{3 + 5 + 7 + … + 19}) = 1 + 99 = **100**"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Escrever as diferenças",
        s: "#4 - 1 = 3#, #9 - 4 = 5# e #16 - 9 = 7#. Elas mudam, porém sobem de 2 em 2. Ou seja, as diferenças é que formam uma PA, de razão 2.",
      },
      {
        t: "Fazer duas contagens, uma dentro da outra",
        s: "Entre 10 termos cabem 9 diferenças. Agora eu preciso da 9ª, e saindo da 1ª diferença são 8 pulos até ela. Os dois “menos 1” têm motivos diferentes.",
        c: ["@p{10} - 1 = @p{9} // diferenças no caminho", "3 + @p{8}*@r{2} = 19 // quanto vale a última delas"],
        solta: true,
      },
      {
        t: "Somar as nove e juntar ao 1º termo",
        s: "O 10º termo é o 1 de onde eu saí mais tudo o que entrou.",
        v: [conta("1{o 1º termo} + (3{a 1ª} + 19{a 9ª}) * 9{diferenças|p} / 2 = 100{o 10º termo}")],
      },
    ],
    ok: "Agora que terminei, posso reconhecer: 1, 4, 9, 16 são os quadrados, e #10*10 = 100#. Dois caminhos, o mesmo número.",
    erro: [
      ["Deu 99?", "Somou as diferenças e esqueceu o 1, de onde a fila saiu."],
      ["Deu 121?", "Juntou 10 diferenças. Esse é o 11º termo."],
    ],
    muda: [["“Qual é o próximo termo?”", "Aí não precisa de soma nenhuma. Basta a diferença seguinte: #16 + 9 = 25#."]],
  },

  "dif-pg": {
    r: "125",
    fig: () => <DuasLinhas t="Quem triplica são os pulos, e não os termos" r="Fila 4, 5, 8, 17, 44 e 125. Os pulos são 1, 3, 9, 27 e 81, cada um o triplo do anterior" termos={[4, 5, 8, 17, 44, 125]} pulos={["+1", "+3", "+9", "+27", "+81"]} embaixo={[1, 3, 9, 27, 81]} nome="os pulos" passo="×3" />,
    p: [
      {
        t: "Escrever quanto somou em cada pulo",
        s: "#5 - 4 = 1#, #8 - 5 = 3#, #17 - 8 = 9# e #44 - 17 = 27#. A fila começou devagar e disparou, e isso já é um aviso.",
      },
      {
        t: "Testar os pulos como PA, depois como PG",
        s: "De 1 para 3 somou 2, de 3 para 9 somou 6. Não é PA. Dividindo, dá 3 nas três vezes: cada pulo é o triplo do anterior.",
        c: ["27*@r{3} = 81 // o próximo pulo"],
      },
      {
        t: "Subir de volta para a fila",
        s: "O 81 é o tamanho do pulo. Ele ainda precisa sair do último termo.",
        c: ["44 + 81 = 125 // o próximo termo"],
      },
    ],
    ok: "A mesma fila tem outra leitura: o triplo do anterior, menos 7. #3*4 - 7 = 5#, #3*5 - 7 = 8# e, no fim, #3*44 - 7 = 125#. Bateu.",
    erro: [
      ["Deu 71?", "Repetiu o pulo de 27. Ele cresce a cada vez."],
      ["Deu 132?", "Triplicou o próprio 44. Os termos não estão em PG, basta ver que #5 ÷ 4# não dá 3."],
    ],
    muda: [["Se a fila fosse 4, 5, 7, 11, 19, …", "Os pulos seriam 1, 2, 4, 8, que dobram. O próximo seria 16, e o termo, #19 + 16 = 35#."]],
  },

  fatores: {
    r: "720",
    fig: () => <DuasLinhas t="A regra está na fila dos multiplicadores" r="Fila 1, 2, 6, 24, 120 e 720. Cada termo foi multiplicado por 2, 3, 4, 5 e 6, que crescem de 1 em 1" termos={[1, 2, 6, 24, 120, 720]} pulos={["×2", "×3", "×4", "×5", "×6"]} embaixo={[2, 3, 4, 5, 6]} nome="vezes" passo="+1" />,
    p: [
      {
        t: "Largar as diferenças e escrever as divisões",
        s: "As diferenças são 1, 4, 18 e 96, e não mostram regra. Quando a fila dispara assim, eu troco de teste e vejo por quanto cada termo foi multiplicado: #2 ÷ 1 = 2#, #6 ÷ 2 = 3#, #24 ÷ 6 = 4# e #120 ÷ 24 = 5#.",
      },
      {
        t: "Ler a fila dos multiplicadores",
        s: "2, 3, 4, 5. Isso é PG? Não, pois na PG o multiplicador seria sempre o mesmo. Aqui ele sobe de 1 em 1.",
        c: ["5 + 1 = @r{6} // o próximo multiplicador"],
      },
      {
        t: "Multiplicar o último termo",
        s: "O 6 ainda não é a resposta. Ele diz por quanto o 120 vai ser multiplicado.",
        c: ["120*@r{6} = 720 // o próximo termo"],
      },
    ],
    ok: "Refaço tudo desde o começo, em uma linha só: #1*2*3*4*5*6 = 720#.",
    erro: [["Deu 600?", "Repetiu o vezes 5. O multiplicador também anda, e agora é a vez do 6."]],
    muda: [["“1, 1, 2, 6, 24, 120, …”", "É a mesma fila com um “vezes 1” no começo. Os dois termos iguais são a pista, e o próximo continua sendo 720."]],
  },

  revezam: {
    r: "67",
    fig: () => {
      const e = eixo(7, 46, 32);
      return (
        <Cena h={158} t="Um pulo em cima, outro embaixo" r="Fila 2, 6, 7, 21, 22, 66 e 67. Em cima os pulos de vezes 3, embaixo os pulos de mais 1, um de cada vez">
          <Fila t={[2, 6, 7, 21, 22, 66, 67]} pos={false} w={46} g={32} h={42} y={54} alvo={[6]} />
          {[0, 2, 4].map((i) => (
            <Arco key={i} x1={e.c(i) + 4} x2={e.c(i + 1) - 4} y={50} h={20} t="×3" />
          ))}
          {[1, 3, 5].map((i) => (
            <Arco key={i} x1={e.c(i) + 4} x2={e.c(i + 1) - 4} y={101} h={20} t="+1" baixo c={cor.azul} />
          ))}
          <N x={e.v(1) - 30} y={121} n={1} />
          <N x={e.v(0) - 30} y={30} n={2} />
          <N x={e.v(5) + 30} y={121} n={3} />
        </Cena>
      );
    },
    p: [
      {
        t: "Achar o pulo que volta",
        s: "Escrevo as diferenças: +4, +1, +14, +1, +44. O +1 aparece um sim, um não. É a pista de que há duas contas trabalhando, uma de cada vez.",
      },
      {
        t: "Descobrir a outra conta",
        s: "Tirando os +1, sobram os pulos do 2 para o 6, do 7 para o 21 e do 22 para o 66. Nos três o número triplicou.",
        c: ["2*@r{3} = 6", "7*@r{3} = 21", "22*@r{3} = 66"],
        solta: true,
      },
      {
        t: "Ver de quem é a vez",
        s: "Este é o ponto que decide. O último pulo dado, do 22 para o 66, foi “vezes 3”. Então agora trabalha o “mais 1”.",
        c: ["66 + 1 = 67"],
      },
    ],
    ok: "Leio os pulos em voz alta, na ordem: vezes 3, mais 1, vezes 3, mais 1, vezes 3, **mais 1**. Nenhum apareceu duas vezes seguidas.",
    erro: [["Deu 198?", "Triplicou de novo. A conta de multiplicar tinha acabado de ser usada."]],
    muda: [["“E o termo depois desse?”", "A vez volta para o triplo: #67*3 = 201#."]],
  },

  "pulos-bloco": {
    r: "122",
    fig: () => {
      const e = eixo(8, 42, 26);
      return (
        <Cena h={222} t="39 pulos são 13 blocos de +9" r="Fila 5, 8, 9, 14, 17, 18, 23. Os pulos mais 3, mais 1 e mais 5 somam 9 em cada bloco. São 13 blocos, e 5 mais 117 dá 122">
          <Fila t={[5, 8, 9, 14, 17, 18, 23, "…"]} s={["+3", "+1", "+5", "+3", "+1", "+5", null]} pos={false} w={42} g={26} h={38} y={44} escuras={[0, 3, 6]} fs={16} />
          <Arco x1={e.c(0) + 4} x2={e.c(3) - 5} y={86} h={24} t="+9" baixo />
          <Arco x1={e.c(3) + 5} x2={e.c(6) - 4} y={86} h={24} t="+9" baixo />
          <N x={(e.c(0) + e.c(3)) / 2 - 32} y={110} n={1} />
          <rect x={26} y={146} width={44} height={32} fill={cor.tinta} stroke={cor.tinta} strokeWidth={1.5} />
          <Tx x={48} y={167.5} s={15} c={cor.papel}>
            5
          </Tx>
          {de(0, 12).map((i) => (
            <g key={i}>
              <rect x={70 + i * 30} y={146} width={30} height={32} fill={cor.vermF} stroke={cor.verm} strokeWidth={1.3} />
              <Tx x={85 + i * 30} y={167} s={14} c={cor.verm}>
                9
              </Tx>
            </g>
          ))}
          <Tx x={472} y={168} s={18} f>
            =
          </Tx>
          <Caixa x={486} y={144} w={56} h={36} t={122} e="alvo" />
          <Chave x1={70} x2={460} y={188} c={cor.azul} />
          <Fala x={265} y={211} n={2} a="middle">
            {"39 ÷ 3 = @p{13 blocos}"}
          </Fala>
          <N x={514} y={196} n={3} />
        </Cena>
      );
    },
    p: [
      {
        t: "Achar o bloco de pulos",
        s: "Os pulos são +3, +1, +5, +3, +1, +5. Eles não são iguais, porém o trio volta inteiro, na mesma ordem. Se você olhar só as caixas escuras, 5, 14 e 23, a fila sobe sempre o mesmo tanto.",
        c: ["3 + 1 + 5 = @r{9} // quanto sobe em um bloco"],
      },
      {
        t: "Repartir os pulos em blocos",
        s: "Eu divido a quantidade de pulos, e não a posição. São 39 pulos até o 40º termo, e cada bloco gasta 3.",
        c: ["@p{40} - 1 = @p{39} // pulos", "@p{39} ÷ 3 = @p{13}, resto 0 // 13 blocos, e nenhum pulo solto"],
        solta: true,
      },
      {
        t: "Subir 13 vezes o bloco",
        s: "Como não sobrou pulo solto, a conta acaba nos blocos inteiros.",
        v: [conta("5{o 1º termo} + 13{blocos|p} * 9{por bloco|r} = 122{o 40º termo}")],
      },
    ],
    ok: "Testo em um termo escrito. O 7º tem 6 pulos, que são 2 blocos: #5 + 2*9 = 23#. Está na fila.",
    erro: [["Deu 125?", "Dividiu 40 por 3, achou resto 1 e somou mais 3. Aquele resto era da posição, e não dos pulos."]],
    muda: [["“o 41º termo”", "São 40 pulos: 13 blocos, resto 1. O pulo que sobra é o primeiro do bloco, +3, e #122 + 3 = 125#."]],
  },

  filas: {
    r: "30",
    fig: () => {
      const a = eixo(8, 42, 26);
      const b = eixo(5, 52, 48);
      const sobe = [0, 2, 4, 7];
      const desce = [0, 1, 2, 4];
      return (
        <Cena h={226} t="Tiro a fila das ímpares e dou lugares novos" r="Na fila dada, 10, 12 e 14 ocupam as posições 1, 3 e 5, e o 21º termo também é dela. Separados, eles viram 1º, 2º, 3º e 11º">
          <Fila t={[10, 1, 12, 3, 14, 5, "…", 30]} pos={[1, 2, 3, 4, 5, 6, null, 21]} w={42} g={26} h={36} y={12} escuras={[1, 3, 5]} alvo={[7]} fs={16} />
          {sobe.map((i, k) => (
            <path key={i} d={`M${a.c(i)} 79L${b.c(desce[k])} 126`} stroke={cor.cinza} strokeWidth={1.4} strokeDasharray="4 4" />
          ))}
          <Fila t={[10, 12, 14, "…", 30]} pos={[1, 2, 3, null, 11]} w={52} g={48} h={40} y={130} alvo={[4]} />
          {[0, 1].map((i) => (
            <Pilula key={i} x={b.v(i)} y={150} t="+2" />
          ))}
          <N x={a.c(0) - 34} y={30} n={1} />
          <Fala x={b.c(1) + 50} y={218} n={2} a="middle">
            {"(21 + 1) ÷ 2 = @p{11º} da fila das ímpares"}
          </Fala>
          <N x={b.c(4) + 42} y={150} n={3} />
        </Cena>
      );
    },
    p: [
      {
        t: "Separar as duas filas",
        s: "Os números sobem e descem o tempo todo. Quando isso acontece, eu leio as posições ímpares de um lado e as pares do outro: 10, 12, 14 e 1, 3, 5. Cada uma tem a própria regra.",
      },
      {
        t: "Achar o lugar do 21 dentro da fila dele",
        s: "O 21 é ímpar, então pertence à fila do 10. Nela só entram as posições 1, 3, 5, 7, que viram 1º, 2º, 3º, 4º. Os tracinhos do desenho ligam o lugar antigo ao novo, e a conta que faz essa troca é somar 1 e dividir por 2.",
        c: ["(@p{21} + 1) ÷ 2 = @p{11} // é o 11º dessa fila"],
      },
      {
        t: "Andar dentro dela",
        s: "Agora é uma PA comum: começa em 10, soma 2, e até o 11º são 10 pulos.",
        v: [conta("10{o 1º da fila} + 10{pulos|p} * 2{a razão|r} = 30{o 21º termo}")],
      },
    ],
    ok: "Testo a troca de lugar em uma posição que eu enxergo. A 5ª vira #(5 + 1) ÷ 2 = 3#, o 3º da fila das ímpares, que é o 14. Está mesmo na 5ª.",
    erro: [
      ["Deu 50?", "Deu 20 pulos, como se as duas filas fossem uma só."],
      ["Deu 21?", "Foi parar na fila do 1, que só tem posições pares."],
    ],
    muda: [["“o 22º termo”", "22 é par, e a troca fica mais simples: #22 ÷ 2 = 11#. É o 11º da outra fila, #1 + 10*2 = 21#."]],
  },

  anteriores: {
    r: "4",
    fig: () => {
      const e = eixo(4, 62, 50);
      return (
        <Cena h={222} t="Para voltar, eu tiro o que já conheço" r="Fila 4, 5, 9 e 14. O 5 mais o 9 dá 14, então o 5 é 14 menos 9. O 4 mais o 5 dá 9, então o 4 é 9 menos 5">
          <Fila t={[4, 5, 9, 14]} w={62} g={50} h={44} y={76} alvo={[0]} vazias={[1]} />
          <Chave x1={e.c(1) - 26} x2={e.c(2) + 26} y={62} cima />
          <Rota d={`M${e.v(1)} 56V40H${e.c(3)}V66`} x={e.c(3)} y={73} lado="baixo" />
          <Fala x={e.c(2) + 6} y={28} n={1} a="middle">
            {"5 + 9 = 14, então **14 - 9 = 5**"}
          </Fala>
          <Chave x1={e.c(0) - 26} x2={e.c(1) + 26} y={156} />
          <Rota d={`M${e.v(0)} 162V178H${e.c(2)}V158`} x={e.c(2)} y={151} lado="cima" />
          <Fala x={e.c(1) + 6} y={206} n={2} a="middle">
            {"4 + 5 = 9, então **9 - 5 = 4**"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Escrever o que a regra diz sobre o 4º",
        s: "O 4º é a soma dos dois que vêm antes, o 2º e o 3º. Desses três números eu já conheço dois, então o que falta sai por subtração.",
        c: ["a_2 + 9 = 14 // a regra, no 4º termo", "a_2 = 14 - 9", "a_2 = 5"],
      },
      {
        t: "Repetir uma casa antes",
        s: "Agora o 2º é conhecido, e a mesma regra vale para o 3º. Ele é o 1º mais o 2º.",
        c: ["a_1 + 5 = 9 // a regra, no 3º termo", "a_1 = 9 - 5", "a_1 = 4"],
      },
    ],
    ok: "Leio na ida, somando: 4, 5, #4 + 5 = 9#, #5 + 9 = 14#. Os dois números da questão apareceram no lugar deles.",
    erro: [["Deu 5?", "Parou no 2º termo. A pergunta era o 1º, e faltava voltar mais uma casa."]],
    muda: [["“Qual é o 5º termo?”", "Para a frente a conta é de somar: #9 + 14 = 23#."]],
  },

  "ida-volta": {
    r: "5",
    fig: () => {
      const op = (x: number, y: number, t: string, c: string) => <Pilula x={x} y={y} t={t} c={c} s={14} />;
      const meio = (x: number, y: number, t: number) => <Caixa chata x={x - 18} y={y - 13} w={36} h={26} t={t} s={14} e="clara" />;
      return (
        <Cena h={214} t="Na volta, a última conta é desfeita primeiro" r="Na ida, 5 vezes 3 mais 2 dá 17, e 17 vezes 3 mais 2 dá 53. Na volta, 53 menos 2 dividido por 3 dá 17, e 17 menos 2 dividido por 3 dá 5">
          <Rota d="M70 82V42H268V76" x={268} y={84} lado="baixo" />
          <Rota d="M292 82V42H490V76" x={490} y={84} lado="baixo" />
          <Rota d="M490 132V172H292V138" x={292} y={130} lado="cima" c={cor.azul} />
          <Rota d="M268 132V172H70V138" x={70} y={130} lado="cima" c={cor.azul} />
          {op(116, 42, "×3", cor.verm)}
          {meio(169, 42, 15)}
          {op(222, 42, "+2", cor.verm)}
          {op(338, 42, "×3", cor.verm)}
          {meio(391, 42, 51)}
          {op(444, 42, "+2", cor.verm)}
          {op(444, 172, "−2", cor.azul)}
          {meio(391, 172, 51)}
          {op(338, 172, "÷3", cor.azul)}
          {op(222, 172, "−2", cor.azul)}
          {meio(169, 172, 15)}
          {op(116, 172, "÷3", cor.azul)}
          <Caixa x={38} y={86} w={64} h={42} t={5} e="alvo" s={19} />
          <Caixa x={248} y={86} w={64} h={42} t={17} s={19} />
          <Caixa x={458} y={86} w={64} h={42} t={53} s={19} />
          <Pos x={121} y={107} n={1} cheio />
          <Pos x={331} y={107} n={2} />
          <Pos x={541} y={107} n={3} />
          <Fala x={169} y={20} n={1} a="middle">
            {"a ida: vezes 3, mais 2"}
          </Fala>
          <Fala x={391} y={206} n={2} a="middle" c={cor.azul}>
            {"a volta: menos 2, dividido por 3"}
          </Fala>
          <Fala x={169} y={206} n={3} a="middle" c={cor.azul}>
            {"de novo, igual"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Escrever a ida na ordem das palavras",
        s: "“O triplo do anterior, mais 2” são duas contas, nesta ordem: primeiro multiplica por 3, depois soma 2. Saber qual foi a última é o que resolve a questão.",
      },
      {
        t: "Voltar do 3º para o 2º",
        s: "Para desfazer, eu começo pela última coisa que foi feita. É como tirar o sapato antes da meia: o +2 sai primeiro.",
        c: ["53 - 2 = 51 // desfiz o mais 2", "51 ÷ 3 = 17 // desfiz o triplo: é o 2º termo"],
        solta: true,
      },
      {
        t: "Voltar do 2º para o 1º",
        s: "A regra é a mesma em todos os pulos, então a volta também é.",
        c: ["17 - 2 = 15", "15 ÷ 3 = 5 // o 1º termo"],
        solta: true,
      },
    ],
    ok: "Faço a ida com o 5 que achei: #3*5 + 2 = 17# e #3*17 + 2 = 53#. Cheguei ao termo do enunciado.",
    erro: [
      ["Caiu em número com vírgula?", "Dividiu antes de tirar o 2. O 53 não se divide por 3, e o número quebrado avisa que a ordem está trocada."],
      ["Respondeu 17?", "Esse é o 2º termo. Faltou voltar mais um pulo."],
    ],
    muda: [["“o triplo da soma do anterior com 2”", "Agora o mais 2 acontece primeiro, dentro do triplo. Na volta, eu divido por 3 antes de tirar 2."]],
  },

  teste: {
    r: "4",
    fig: () => {
      const e = eixo(5, 58, 48);
      const passa = [false, false, true, true];
      const fim = ["termina em 2", "termina em 1", "termina em 0", "termina em 0"];
      return (
        <Cena h={186} t="Cada termo responde à mesma pergunta" r="102 e 101 não são múltiplos de 5 e perdem 1. 100 e 20 são e vão para a quinta parte. O 5º termo é 4">
          <Fila t={[102, 101, 100, 20, 4]} s={["−1", "−1", "÷5", "÷5"]} w={58} g={48} h={42} y={46} alvo={[4]} />
          <N x={e.v(0) - 30} y={22} n={2} />
          <Fala x={e.c(0) - 43} y={134} n={1} s={12.5}>
            {"**É múltiplo de 5?** Olho o último algarismo:"}
          </Fala>
          {passa.map((p, i) => (
            <g key={i}>
              <Visto x={e.c(i) - 42} y={160} ok={p} r={8} />
              <Tx x={e.c(i) - 30} y={164} s={12} a="start" b={400} f>
                {fim[i]}
              </Tx>
            </g>
          ))}
        </Cena>
      );
    },
    p: [
      {
        t: "Trocar a divisão por um olhar",
        s: "Múltiplo de 5 termina em 0 ou em 5. Então eu não armo conta nenhuma para testar: olho só o último algarismo.",
      },
      {
        t: "Perguntar de novo a cada termo",
        s: "O resultado de uma conta volta para o teste como se fosse o primeiro. O que aconteceu com o termo anterior não importa mais.",
        c: ["102 - 1 = 101 // o 102 não passou", "101 - 1 = 100 // o 101 não passou", "100 ÷ 5 = 20 // o 100 passou", "20 ÷ 5 = 4 // o 20 também passou"],
        solta: true,
        d: "O 102 já é o 1º termo. Quatro contas me deixam no 5º.",
      },
    ],
    ok: "Escrevo o lugar embaixo de cada um: 102 é o 1º, 101 o 2º, 100 o 3º, 20 o 4º e 4 o 5º.",
    erro: [
      ["Deu 98?", "Tirou 1 em todos e não parou para testar o 100."],
      ["Deu 3?", "Fez cinco contas e foi parar no 6º termo."],
    ],
    muda: [["“Começando em 105”", "O 105 já passa no teste: 105, 21, 20, 4, 3. A regra é a mesma, e a fila inteira mudou."]],
  },

  quadrados: {
    r: "146",
    fig: () => {
      const quadro = (cx: number, n: number, d: number, r: number, base: number) => {
        const L = (n - 1) * d;
        const x0 = cx - L / 2 - d;
        return (
          <g>
            {de(0, n - 1).flatMap((i) => de(0, n - 1).map((j) => <circle key={`${i}-${j}`} cx={x0 + i * d} cy={base - j * d} r={r} fill={cor.tinta} />))}
            {[0, 1].map((k) => (
              <circle key={k} cx={x0 + L + d * (n === 12 ? 1.9 : 1.5) + k * d * (n === 12 ? 1.2 : 1)} cy={base} r={n === 12 ? r + 0.8 : r} fill={cor.verm} />
            ))}
          </g>
        );
      };
      return (
        <Cena h={196} t="Um quadrado de pontos e mais 2" r="Nas posições 1, 2, 3 e 4 há quadrados de 1, 4, 9 e 16 pontos com mais 2 soltos. Na 12ª posição, um quadrado de 144 pontos e mais 2">
          {[
            [52, 1],
            [142, 2],
            [238, 3],
            [340, 4],
          ].map(([x, n]) => (
            <g key={n}>
              {quadro(x, n, 12, 4, 118)}
              <Pos x={x} y={176} n={n} />
              <Tx x={x} y={150} s={13} f>
                {`${n * n} + 2 = ${n * n + 2}`}
              </Tx>
            </g>
          ))}
          <Tx x={402} y={118} s={20} f>
            …
          </Tx>
          {quadro(486, 12, 8, 2.8, 124)}
          <Tx x={486} y={150} s={14} f>
            144 + 2 = 146
          </Tx>
          <Pos x={486} y={176} n={12} cheio />
          <N x={52} y={92} n={1} />
          <N x={100} y={176} n={2} />
          <N x={426} y={176} n={3} />
        </Cena>
      );
    },
    p: [
      {
        t: "Desconfiar dos quadrados",
        s: "As diferenças são 3, 5, 7 e 9, os ímpares em ordem. Quando elas aparecem, há quadrados por baixo. Então eu comparo cada termo com o quadrado da posição dele.",
        c: ["1*1 + 2 = 3", "2*2 + 2 = 6", "3*3 + 2 = 11"],
        solta: true,
      },
      {
        t: "Ler a regra pela posição",
        s: "Sobram sempre 2, os pontos vermelhos do desenho. Ou seja, cada termo é a posição vezes ela mesma, mais 2. Isso me deixa ir direto a qualquer lugar da fila.",
        c: ["a_n = n*n + 2"],
      },
      {
        t: "Pôr o 12 no lugar da posição",
        v: [conta("12{a posição|p} * 12{a posição|p} + 2{sobra sempre} = 146{o 12º termo}")],
      },
    ],
    ok: "Testo no 5º, que está na lista e não usei para achar a regra: #5*5 + 2 = 27#. Bateu.",
    erro: [
      ["Deu 144?", "Achou o quadrado e esqueceu de devolver o 2."],
      ["Deu 26?", "Dobrou o 12 no lugar de multiplicar por ele mesmo."],
    ],
    muda: [["“0, 3, 8, 15, 24, …”", "Agora cada termo está 1 **abaixo** do quadrado: #12*12 - 1 = 143#."]],
  },

  fracoes: {
    r: "#5/6#",
    fig: () => {
      const e = eixo(5, 52, 54);
      const dada = ["1/6", "1/3", "1/2", "2/3", "?"];
      return (
        <Cena h={186} t="Tudo cortado em 6 partes, e a regra aparece" r="Cinco colunas cortadas em seis partes, com 1, 2, 3, 4 e 5 partes pintadas. As frações dadas, em sextos, são 1/6, 2/6, 3/6 e 4/6, e a próxima é 5/6">
          {dada.map((t, i) => (
            <g key={i}>
              <Tx x={e.c(i)} y={20} s={14} b={400} c={cor.cinza} f>
                {t}
              </Tx>
              {de(0, 5).map((k) => (
                <rect key={k} x={e.c(i) - 26} y={116 - k * 17} width={52} height={17} fill={k > i ? cor.papel : i === 4 ? cor.marca : cor.azulF} stroke={k > i ? cor.cinza : i === 4 ? cor.tinta : cor.azul} strokeWidth={1.3} />
              ))}
              <Tx x={e.c(i)} y={155} s={16} f>
                {`${i + 1}/6`}
              </Tx>
              {i < 4 && <Pilula x={e.v(i)} y={82} t="+1/6" s={11.5} />}
            </g>
          ))}
          <Tx x={e.x0 - 8} y={20} s={12} a="end" b={400} c={cor.cinza} f>
            dada
          </Tx>
          <Fala x={e.c(1) + 53} y={179} n={1} a="middle">
            {"em sextos: 1, 2, 3, 4"}
          </Fala>
          <Fala x={e.c(4)} y={179} n={2} a="middle">
            {"depois do 4, o 5"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Dar o mesmo denominador a todas",
        s: "Os denominadores são 6, 3, 2 e 3. O maior é o 6, e os outros cabem nele. Multiplico em cima e embaixo pelo mesmo número, para a fração não mudar de valor.",
        c: ["@f{1}{3} = @f{2}{6} // vezes 2 em cima e embaixo", "@f{1}{2} = @f{3}{6} // vezes 3", "@f{2}{3} = @f{4}{6} // vezes 2"],
        solta: true,
      },
      {
        t: "Ler só os números de cima",
        s: "Agora a fila é 1, 2, 3, 4, sempre sobre 6. Era uma PA o tempo todo. A banca escondeu isso quando simplificou as do meio.",
        c: ["@f{4}{6} + @r{@f{1}{6}} = @f{5}{6} // o próximo termo"],
      },
    ],
    ok: "Antes de marcar, tento simplificar. Nenhum número além do 1 divide o 5 e o 6 ao mesmo tempo, então a alternativa vai trazer 5/6 mesmo.",
    erro: [["Marcou 3/4?", "Veio de olhar só o fim, 1/2 e 2/3, e continuar 3/4. Essa regra não explica o 1/6 e o 1/3 do começo."]],
    muda: [["“E o termo depois desse?”", "#6/6#, que a banca escreveria como 1."]],
  },

  algarismos: {
    r: "51",
    fig: () => {
      const e = eixo(6, 50, 36);
      const s = ["2 + 1 = 3", "2 + 4 = 6", "3 + 0 = 3", "3 + 3 = 6", "3 + 9 = 12"];
      return (
        <Cena h={158} t="O próprio número diz o tamanho do pulo dele" r="Fila 21, 24, 30, 33, 39 e 51. Embaixo de cada um, a soma dos algarismos: 3, 6, 3, 6 e 12. Essa soma é o pulo até o seguinte">
          <Fila t={[21, 24, 30, 33, 39, 51]} s={["+3", "+6", "+3", "+6", "+12"]} pos={false} w={50} g={36} h={42} y={46} alvo={[5]} />
          {s.map((t, i) => (
            <Tx key={t} x={e.c(i)} y={109} s={13} c={i === 4 ? cor.verm : cor.tinta} f>
              {t}
            </Tx>
          ))}
          <N x={e.c(0) - 40} y={104} n={1} />
          <Fala x={e.c(4)} y={142} n={2} a="middle">
            {"39 + @r{12} = **51**"}
          </Fala>
          <Fala x={e.c(1) + 20} y={142} a="middle">
            {"somo os algarismos, e isso vira o pulo"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Testar a leitura no primeiro termo",
        s: "“Soma dos algarismos dele” é somar os dígitos do próprio número. No 21, #2 + 1 = 3#, e #21 + 3 = 24#, que é mesmo o segundo termo. Então eu li a regra certo.",
      },
      {
        t: "Aplicar no último, o 39",
        s: "Quem decide o próximo pulo é o termo de onde eu saio. O 12 tem dois algarismos, porém eu paro nele: a regra fala dos algarismos do termo, e não do resultado.",
        c: ["3 + 9 = @r{12} // a soma dos algarismos do 39", "39 + @r{12} = 51 // o próximo termo"],
        solta: true,
      },
    ],
    ok: "Passo pelos outros também: #24 + 6 = 30#, #30 + 3 = 33# e #33 + 6 = 39#. A regra serviu em todos.",
    erro: [
      ["Deu 42?", "Olhou os pulos +3, +6, +3, +6 e achou que eles se revezavam. A regra já estava no enunciado, e ela manda somar 12."],
      ["Deu 45?", "Repetiu o último pulo, +6."],
    ],
    muda: [["“E o termo depois do 51?”", "A pergunta é a mesma para o 51: #5 + 1 = 6#, e #51 + 6 = 57#."]],
  },

  tabela: {
    r: "Na 10ª linha, e é o 5º número dela",
    fig: () => {
      const L = 38;
      const linha = (y: number, nome: string, a: number, b: number) => (
        <g>
          <Tx x={44} y={y + 18} s={13} a="end" b={400} c={cor.cinza} f>
            {nome}
          </Tx>
          <Casas x={56} y={y} w={L} h={26} c={de(a, b)} fs={14} e={(i) => (a + i === 50 ? "alvo" : a + i === b ? "clara" : "normal")} />
        </g>
      );
      return (
        <Cena h={214} t="Acho onde a linha de cima parou e ando o que falta" r="As três primeiras linhas acabam em 1, 3 e 6. A 9ª linha acaba em 45. A 10ª começa em 46, e o 50 é o quinto número dela">
          {linha(8, "1ª", 1, 1)}
          {linha(36, "2ª", 2, 3)}
          {linha(64, "3ª", 4, 6)}
          <Tx x={75} y={110} s={20} f>
            …
          </Tx>
          {linha(118, "9ª", 37, 45)}
          {linha(150, "10ª", 46, 55)}
          <Fala x={184} y={82} n={1}>
            {"cada linha acaba em 1, 3, 6, 10, 15, …"}
          </Fala>
          <Fala x={410} y={136} n={2}>
            {"acaba em **45**"}
          </Fala>
          {de(1, 5).map((k) => (
            <Tx key={k} x={56 + (k - 0.5) * L} y={191} s={13} c={cor.verm} f>
              {k}
            </Tx>
          ))}
          <Fala x={262} y={196} n={3}>
            {"50 - 45 = @r{5}: ando 5 casas na 10ª"}
          </Fala>
        </Cena>
      );
    },
    p: [
      {
        t: "Ver em que número cada linha acaba",
        s: "A 1ª linha tem um número, a 2ª tem dois, a 3ª tem três. Então o último de cada uma é a soma 1 + 2 + 3 + … até ela: 1, 3, 6, 10, 15.",
      },
      {
        t: "Procurar o último total antes do 50",
        s: "Não preciso escrever todas. Testo linhas perto do 50 com a soma da PA.",
        c: ["(1 + 9)*9 ÷ 2 = 45 // fim da 9ª linha", "(1 + 10)*10 ÷ 2 = 55 // fim da 10ª: o 50 está dentro dela"],
        solta: true,
      },
      {
        t: "Andar dentro da linha",
        s: "O 45 fechou a linha de cima. O que passa dele é o lugar na linha seguinte.",
        c: ["50 - 45 = 5 // o 5º número da 10ª linha"],
      },
    ],
    ok: "A 10ª linha abre em 46. Conto nos dedos: 46, 47, 48, 49, 50. Cinco.",
    erro: [
      ["Respondeu 9ª linha?", "O 45 fecha a 9ª. Tudo o que passa dele já é da 10ª."],
      ["Deu 4º lugar?", "Fez #50 - 46#. O 46 também ocupa uma casa."],
    ],
    muda: [["“Em que linha está o 45?”", "É o limite. Ele ainda é da 9ª, pois é quem fecha."]],
  },
};
