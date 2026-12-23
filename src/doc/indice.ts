export type Secao = { id: string; t: string };
export type ParteInfo = { n: number; id: string; t: string; r: string; s: Secao[] };

/** Ordem oficial do caderno. Os números das seções saem daqui. */
export const partes: ParteInfo[] = [
  {
    n: 1,
    id: "base",
    t: "Sequência, termo e posição",
    r: "O que o edital pede e as três palavras que aparecem em toda questão.",
    s: [
      { id: "como-usar", t: "Como usar este caderno" },
      { id: "edital", t: "O que o edital pede" },
      { id: "caiu", t: "O que caiu de verdade" },
      { id: "termo", t: "Termo é o valor, posição é o lugar" },
      { id: "regra", t: "De onde vem a regra" },
      { id: "procurar", t: "Como eu procuro a regularidade" },
      { id: "dois", t: "Dois termos não decidem" },
      { id: "resto", t: "O resto da divisão, sem calculadora" },
    ],
  },
  {
    n: 2,
    id: "pa",
    t: "Progressão aritmética",
    r: "De um termo para o outro, soma sempre o mesmo número.",
    s: [
      { id: "pa-razao", t: "PA e razão" },
      { id: "pa-tipos", t: "Crescente, decrescente e constante" },
      { id: "pa-termo", t: "Termo geral: por que aparece n − 1" },
      { id: "pa-depois", t: "“No 6º mês” e “6 meses depois”" },
      { id: "pa-outro", t: "Saindo de um termo que não é o primeiro" },
      { id: "pa-distantes", t: "Razão com dois termos distantes" },
      { id: "pa-posicao", t: "Que posição ocupa este número?" },
      { id: "pa-multiplos", t: "Quantos múltiplos cabem no intervalo" },
      { id: "pa-passa", t: "O primeiro termo que passa de um valor" },
      { id: "pa-meio", t: "O termo do meio" },
      { id: "pa-pontas", t: "Termos à mesma distância das pontas" },
      { id: "pa-inserir", t: "Inserir meios aritméticos" },
      { id: "pa-soma", t: "Soma dos termos" },
      { id: "pa-termo-soma", t: "Termo ou soma: a palavra que decide" },
      { id: "pa-falta-n", t: "Quando a soma é dada" },
      { id: "pa-duas", t: "Duas PAs ao mesmo tempo" },
    ],
  },
  {
    n: 3,
    id: "pg",
    t: "Progressão geométrica",
    r: "De um termo para o outro, multiplica sempre pelo mesmo número.",
    s: [
      { id: "pg-razao", t: "PG e razão" },
      { id: "pg-palavras", t: "Dobro, metade e porcentagem viram razão" },
      { id: "pg-tipos", t: "Crescente, decrescente, constante e alternante" },
      { id: "pg-termo", t: "Termo geral: a razão vira potência" },
      { id: "pg-tempo", t: "Quando o enunciado dá o tempo" },
      { id: "pg-distantes", t: "Saindo de outro termo e achando a razão" },
      { id: "pg-posicao", t: "Que posição ocupa este número?" },
      { id: "pg-meio", t: "O termo do meio e os pares das pontas" },
      { id: "pg-inserir", t: "Inserir meios geométricos" },
      { id: "pg-soma", t: "Soma dos termos" },
      { id: "pg-escondida", t: "PG disfarçada" },
      { id: "pg-infinita", t: "Soma infinita e produto" },
      { id: "pg-pa", t: "PA e PG lado a lado" },
    ],
  },
  {
    n: 4,
    id: "outras",
    t: "Outras sequências de números",
    r: "Quando nem a subtração nem a divisão dão sempre o mesmo resultado.",
    s: [
      { id: "dif-pa", t: "As diferenças formam uma PA" },
      { id: "dif-pg", t: "As diferenças formam uma PG" },
      { id: "fatores", t: "A multiplicação muda a cada pulo" },
      { id: "revezam", t: "Duas operações que se revezam" },
      { id: "pulos-bloco", t: "Os pulos se repetem em bloco" },
      { id: "filas", t: "Duas filas misturadas" },
      { id: "anteriores", t: "Soma dos anteriores" },
      { id: "ida-volta", t: "Regra em palavras: ida e volta" },
      { id: "teste", t: "Regra com teste: se der, senão" },
      { id: "quadrados", t: "Quadrados, cubos, triangulares e primos" },
      { id: "fracoes", t: "Frações" },
      { id: "algarismos", t: "Algarismos: somar, contar e ler" },
      { id: "tabela", t: "Números em tabela" },
    ],
  },
  {
    n: 5,
    id: "figuras",
    t: "Figuras, letras e ciclos",
    r: "O resto da divisão diz em que ponto do bloco a posição caiu.",
    s: [
      { id: "ciclo", t: "Ciclo e resto" },
      { id: "vai-volta", t: "Ciclo que vai e volta" },
      { id: "comeco", t: "Quando o começo não se repete" },
      { id: "contar", t: "Contar quantos aparecem" },
      { id: "soma-fixa", t: "Vizinhos que somam sempre o mesmo" },
      { id: "blocos-crescem", t: "Quando o bloco cresce" },
      { id: "giro", t: "Figuras que giram e figuras espelhadas" },
      { id: "andam", t: "Peças que andam pelo contorno" },
      { id: "duas-mudancas", t: "Duas mudanças ao mesmo tempo" },
      { id: "sobrepor", t: "Sobrepor figuras" },
      { id: "crescem", t: "Figuras que crescem" },
      { id: "dentro", t: "Números dentro da figura" },
      { id: "letras", t: "Letras" },
      { id: "nomes", t: "Palavras" },
      { id: "semana", t: "Dias, meses e horas" },
      { id: "escondidos", t: "Ciclo escondido em uma conta" },
    ],
  },
  {
    n: 6,
    id: "ler",
    t: "Que conta montar",
    r: "Da palavra do enunciado para a conta no papel.",
    s: [
      { id: "palavras", t: "A palavra e a conta que ela pede" },
      { id: "traduzir", t: "Palavras que escondem a pergunta" },
      { id: "escolher", t: "Só o caminho, sem a conta" },
      { id: "conferir", t: "Como eu confiro antes de marcar" },
      { id: "quase-iguais", t: "Enunciados quase iguais" },
      { id: "formulas", t: "Folha de fórmulas" },
    ],
  },
  {
    n: 7,
    id: "tjsp",
    t: "Questões do TJSP no papel",
    r: "Vinte e sete questões de Escrevente, de 2012 a 2025, e nove da mesma banca em outras provas.",
    s: [
      { id: "tj-pa", t: "PA escondida" },
      { id: "tj-pg", t: "PG escondida" },
      { id: "tj-quadrados", t: "Quadrados e regra própria" },
      { id: "tj-ciclos", t: "Ciclos" },
      { id: "tj-outros", t: "Mesma banca, outras provas" },
    ],
  },
  {
    n: 8,
    id: "treino",
    t: "Agora sozinho",
    r: "Questões que eu criei no formato da VUNESP. A resolução vem no fim.",
    s: [
      { id: "tr-pa", t: "PA" },
      { id: "tr-pg", t: "PG" },
      { id: "tr-outras", t: "Outras sequências e ciclos" },
      { id: "tr-misto", t: "Misturadas, sem aviso" },
      { id: "tr-gabarito", t: "Gabarito com a conta" },
    ],
  },
];

const mapa = new Map<string, { num: string; t: string }>();
for (const p of partes) {
  mapa.set(p.id, { num: `Parte ${p.n}`, t: p.t });
  p.s.forEach((s, i) => mapa.set(s.id, { num: `${p.n}.${i + 1}`, t: s.t }));
}

export function secao(id: string) {
  const s = mapa.get(id);
  if (!s) throw new Error(`Seção sem registro no índice: ${id}`);
  return s;
}
