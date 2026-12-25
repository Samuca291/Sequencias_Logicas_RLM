/*
 * Escreve docs/REVISAO.md, com a linha atual de cada seção e de cada questão no código.
 * Uso: node scripts/gerar-registro.mjs   (rode de novo depois de mexer no texto, para as linhas não envelhecerem)
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { build } from "esbuild";

const alvo = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "registro-")), "dados.cjs");
await build({
  stdin: { contents: `export { partes } from "./src/doc/indice"; export { numeroDa } from "./src/doc/questoes"; export { variacoes } from "./src/doc/conferencias"; export { misto } from "./src/doc/misto"; export { pa, pg, outras } from "./src/doc/treino";`, resolveDir: process.cwd(), loader: "tsx" },
  bundle: true, platform: "node", format: "cjs", jsx: "automatic", outfile: alvo, logLevel: "error",
});
const d = createRequire(import.meta.url)(alvo);
const pg = JSON.parse(fs.readFileSync("docs/paginas.json", "utf8"));
const info = JSON.parse(fs.readFileSync("src/assets/pdf-info.json", "utf8"));

const ler = (f) => fs.readFileSync(f, "utf8").split("\n");
const partes = Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].map((n) => [n, ler(`src/doc/partes/P${n}.tsx`)]));
const novas = ler("src/doc/questoesNovas.tsx");
const linhaDe = (l, t) => l.findIndex((x) => x.includes(t)) + 1;
const cel = (s) => String(s).replace(/\|/g, "\\|").replace(/\n/g, " ");
const tabela = (cab, lin) => [`| ${cab.join(" | ")} |`, `|${cab.map(() => "---").join("|")}|`, ...lin.map((r) => `| ${r.map(cel).join(" | ")} |`)].join("\n");

/* A: a lacuna que quase todas as seções tinham em comum. Está explicada no texto do registro. */
const A = "A";
const secoes = {
  "como-usar": ["Seção nova. Não havia orientação de estudo, e a cor azul/vermelha só era explicada na folha de fórmulas.", "O aluno lia a resposta sem se testar e não sabia ler o código de cores.", "Quatro perguntas, legenda das cores e rotas de estudo."],
  edital: ["A citação era a do edital de 2025. O edital vigente (02/2026, Anexo VIII) mudou a redação do item.", "Quem compara com o próprio edital não acha a frase.", "Citação do edital vigente, com a redação antiga identificada como tal."],
  caiu: ["Contava 25 questões: faltavam a 37 de 2012 e a 70 de 2015, as duas em Matemática. A ordem para pouco tempo punha filas antes de PA, que é pré-requisito delas.", "O aluno subestima o que cai e abre a 4.6 sem saber fazer a conta que sobra.", "27 questões, duas linhas novas na tabela, gráfico do primeiro passo refeito, ordem de estudo corrigida e justificada."],
  termo: [A], regra: [`${A}. Faltava a escrita com termo anterior, a_{n+1} = a_n + 4.`, "O aluno confunde a_{n+1} (posição) com a_n + 1 (valor).", "Subseção “Escrita com o termo anterior”."],
  procurar: [`${A}. O mapa de testes não dizia quando não deve ser usado.`, "O aluno procura regra onde o enunciado já a ditou.", "Parágrafo que manda regra dita em palavras direto para a seção certa."],
  dois: [A], resto: [`${A}. “Por que…? Pois…” não é resposta em português padrão.`, "Lê como erro de escrita.", "“Porque”. A mesma troca foi feita em 8 pontos do caderno."],
  "pa-razao": [A], "pa-tipos": [A], "pa-termo": [A], "pa-depois": [A], "pa-outro": [A], "pa-distantes": [A], "pa-posicao": [A], "pa-multiplos": [A],
  "pa-passa": [`${A}. **Erro de conceito:** a tabela mandava dar quociente + 1 pulos sempre que sobrasse resto, inclusive em “no máximo”. Para “o maior termo que não passa de 100” o certo é o próprio quociente. A pergunta pelo último antes de passar não era ensinada.`, "Resposta errada por um termo em pergunta comum da banca.", "Subseção “O último antes de passar”, com figura, e tabela refeita por tipo de pergunta."],
  "pa-meio": [A], "pa-pontas": [A], "pa-inserir": [A], "pa-soma": [A], "pa-termo-soma": [A], "pa-falta-n": [A], "pa-duas": [A],
  "pg-razao": [A], "pg-palavras": [A], "pg-tipos": [A], "pg-termo": [A], "pg-tempo": [A], "pg-distantes": [A], "pg-posicao": [A], "pg-meio": [A], "pg-inserir": [A], "pg-soma": [A],
  "pg-escondida": [`${A}. O jeito de achar o número somado só valia para razão 2. Faltava a PG na medida de uma figura, cobrada em 2012.`, "Com razão 3 o aluno tira o número errado. Em figura, confunde a razão do lado com a da área.", "Método geral com exemplo de razão 3, e subseção sobre lado e área com figura."],
  "pg-infinita": [A], "pg-pa": [A],
  "dif-pa": [A], "dif-pg": [A], fatores: [A],
  revezam: [`${A}. Só ensinava o próximo termo.`, "Em posição distante o aluno fica sem caminho.", "Subseção “Para uma posição distante”, com as duas filas separadas."],
  "pulos-bloco": [A], filas: [A], anteriores: [A], "ida-volta": [A], teste: [A], quadrados: [A], fracoes: [A], algarismos: [A],
  tabela: [`${A}. Faltavam linhas em que o pulo muda, usadas pela VUNESP em 2025.`, "O aluno procura coluna simples e não acha.", "Subseção “Linhas em que o pulo também muda”."],
  ciclo: [A], "vai-volta": [A], comeco: [A], contar: [A],
  "soma-fixa": ["Seção nova. A soma constante de vizinhos caiu no Escrevente de 2015 e não era ensinada em lugar nenhum.", "O aluno acha que falta dado e chuta.", "Seção completa, com exemplo, figura, limites, “Sua vez” e questão de prova."],
  "blocos-crescem": [A], giro: [A], andam: [A],
  "duas-mudancas": [`${A}. Só tratava mudanças dentro da mesma figura.`, "Letra e número que se revezam ficavam sem método.", "Subseção “Quando as duas mudanças se revezam”."],
  sobrepor: [A], crescem: [A], dentro: [A],
  letras: [`${A}. Faltavam grupos de letras, como AZ, BY, CX.`, "O aluno lê o grupo como um bloco só.", "Subseção “Quando as letras vêm em grupos”."],
  nomes: [A], semana: [A], escondidos: [A],
  palavras: [`${A}. A linha “menor que 100” mandava ficar no termo anterior, o contrário do que a 2.9 ensina para fila que desce.`, "Duas instruções opostas para a mesma expressão.", "Linhas separadas para fila que sobe e fila que desce."],
  traduzir: [`${A}. “Em valor absoluto” dizia que −1 “ganha de 3”, sem dizer em que comparação.`, "Frase sem sentido para quem ainda não resolveu a questão de 2023.", "Explicação completa, para a pergunta da menor diferença."],
  escolher: ["Seção nova. Nenhum exercício pedia para escolher o caminho sem o assunto no título.", "O aluno só descobre que não sabe escolher na hora da prova.", "12 enunciados curtos em que a tarefa é dizer o caminho e o sinal que o entregou."],
  conferir: [A],
  "quase-iguais": ["Faltavam os pares “primeiro que passa / último antes” e “lado / área”.", "Os dois erros novos não tinham treino de leitura.", "Dois pares novos."],
  formulas: ["Faltavam a soma fixa e a regra do primeiro que passa.", "A folha da véspera ficava incompleta.", "Duas linhas novas, sem sair de uma página."],
  "tj-pa": ["As resoluções não mostravam uma conferência independente.", "O aluno não aprende a testar a própria resposta.", "“Como eu confiro” em cada questão."],
  "tj-pg": ["Idem. Faltava a 37 de 2012.", "Idem.", "Idem, e a questão nova."],
  "tj-quadrados": ["Idem.", "Idem.", "Idem."],
  "tj-ciclos": ["Idem. Faltava a 70 de 2015.", "Idem.", "Idem, e a questão nova."],
  "tj-outros": ["Idem. Cinco questões não tinham “Se a banca mudar”.", "Idem.", "Idem, cinco variações novas e duas questões novas (TJM-SP 2023 e UNESP 2025)."],
  "tr-pa": ["O título entrega o assunto, e o gabarito só mostrava a conta.", "Acerta a conta sem saber por que aquele era o caminho.", "“O que decide” em todas, no gabarito do papel e como pista na tela."],
  "tr-pg": ["Idem.", "Idem.", "Idem."],
  "tr-outras": ["Idem.", "Idem.", "Idem."],
  "tr-misto": ["Seção nova. Não havia treino sem o assunto no título.", "O aluno não treina a decisão que a prova cobra.", "18 questões, com sinal, conta, conferência e seção para rever."],
  "tr-gabarito": ["Ver as três primeiras linhas desta parte.", "", "Gabarito das 70, começando pelo que decide o caminho."],
};

const linhasSecao = d.partes.flatMap((p) =>
  p.s.map((s, i) => {
    const r = secoes[s.id];
    if (!r) throw new Error(`seção sem registro: ${s.id}`);
    const so = r[0] === A;
    return [`${p.n}.${i + 1}`, pg[s.id], `P${p.n}.tsx:${linhaDe(partes[p.n], `<Sec id="${s.id}"`)}`, s.t, r[0], so ? "A" : r[1], so ? "A" : /^A\./.test(r[0]) ? `${r[2]} E o quadro “Antes de seguir”.` : r[2]];
  }),
);

/* onde cada enunciado foi conferido nesta revisão */
const CAD = "caderno oficial em PDF";
const GAB = "caderno e gabarito oficiais em PDF";
const fonte = {
  "25-zero": GAB, "25-algarismos": GAB, "24-fracoes": GAB, "24-teste": GAB, "24-jkln": GAB, "24-quadrados": GAB, "24-abcde": GAB,
  "23-klmn": CAD, "23-cadeias": `${CAD}, com a figura`, "21-duas-filas": CAD, "21-heptagono": `${CAD}, com a figura`, "21-vogais": CAD,
  "23-pareadas": "site de questões", "23-bloco-cinza": "site de questões, sem a figura", "23-impares": "site de questões", "18-saltos": "site de resolução", "18-paus": "site de resolução", "17-dobram": "site de resolução", "17-simbolos": "site de resolução, sem a figura",
  "15-transparencias": "site de questões, sem a figura", "15-soma-fixa": "três sites, com a figura", "14-malha": "site de resolução", "12-lado-area": "dois sites, sem a figura",
  "campinas23-pa-pg": "site de questões", "tjm23-letras": "site de resolução", "unesp25-linhas": "site de questões",
};
const p7 = partes[7];
const linhasQuestao = Object.entries(Object.fromEntries([...fs.readFileSync("src/doc/questoes.ts", "utf8").matchAll(/^ {2}"([^"]+)",$/gm)].map((m) => [m[1], 1]))).map(([k]) => {
  const emP7 = linhaDe(p7, `q="${k}"`);
  const l = emP7 ? p7 : novas;
  const onde = emP7 || linhaDe(novas, `q="${k}"`);
  const trecho = l.slice(onde - 1, onde + 60).join("\n");
  const g = "ABCDE"[+/g=\{(\d)\}/.exec(trecho)[1]];
  const nova = ["12-lado-area", "15-soma-fixa", "tjm23-letras", "unesp25-linhas"].includes(k);
  return [d.numeroDa(k), pg[`q${d.numeroDa(k)}`], `${emP7 ? "partes/P7.tsx" : "questoesNovas.tsx"}:${onde}`, /fonte="([^"]+)"/.exec(trecho)[1], g, fonte[k] ?? "não conferido de novo na fonte; só a conta", `${nova ? "**Questão nova.** " : ""}“Como eu confiro”${d.variacoes[k] ? " e “Se a banca mudar”" : ""}`];
});

const treino = ler("src/doc/treino.tsx");
const mistoL = ler("src/doc/misto.ts");
const itens = treino.map((x, i) => (x.startsWith("  { s: ") ? i + 1 : 0)).filter(Boolean);
const itensM = mistoL.map((x, i) => (x === "  {" ? i + 1 : 0)).filter(Boolean);
const linhasTreino = [
  ...[...d.pa, ...d.pg, ...d.outras].map((q, i) => [i + 1, `treino.tsx:${itens[i]}`, "ABCDE"[q.g], q.s.replace(/#/g, "")]),
  ...d.misto.map((q, i) => [53 + i, `misto.ts:${itensM[i]}`, "ABCDE"[q.g], `**Nova.** ${q.s.replace(/#/g, "")}`]),
];

const md = `# Registro de revisão

Caderno “Sequências lógicas”, Escrevente Técnico Judiciário do TJSP. Este arquivo é escrito por \`scripts/gerar-registro.mjs\`: as linhas do código são as da versão atual.

## 1. Ponto de partida

Clone completo do repositório, com histórico (4 commits, último \`dd22523\`), sem submódulos e sem Git LFS. O clone ficou intocado, e nada foi publicado no GitHub.

| Comando na versão original | Resultado |
|---|---|
| \`npm ci\` | 95 pacotes, sem erro |
| \`npx tsc --noEmit\` | sem erro |
| \`npm run build\` | sem erro, \`dist/index.html\` com 4.903 KB |
| \`node scripts/gerar-pdf.mjs\` | 134 páginas, 3.057 KB, 115 destinos, iguais aos do PDF publicado |
| \`node scripts/testar-site.mjs\` (script desta revisão) | 6 falhas, descritas na parte 7 |

O PDF não tem fonte própria. Ele é impresso a partir da página, então toda correção foi feita em \`src/doc\`, e não no PDF.

| O que | Onde se edita |
|---|---|
| Texto das seções | \`src/doc/partes/P1.tsx\` a \`P8.tsx\` |
| Quadro “Antes de seguir” e “Sua vez” | \`src/doc/fecho.ts\` e \`src/doc/vez.ts\` |
| Resposta comentada do botão “Ver a resposta” | \`src/doc/respostas/\`, conferida por \`scripts/conferir-respostas.mjs\` |
| Questões de prova | \`src/doc/partes/P7.tsx\` e \`src/doc/questoesNovas.tsx\`; a ordem e a numeração, em \`questoes.ts\` |
| “Como eu confiro” e variações extras | \`src/doc/conferencias.ts\` |
| Treino | \`src/doc/treino.tsx\`, \`misto.ts\` e \`escolher.ts\` |
| Figuras e interativos | \`src/doc/figuras*.tsx\`, \`svg.tsx\` e \`mexer.tsx\` |
| **Gerados, não edite** | \`src/assets/sequencias-logicas-tjsp.pdf\`, \`src/assets/pdf-info.json\`, \`dist/\`, \`docs/paginas.json\` e este arquivo |

## 2. Versão revisada

| Comando | Resultado |
|---|---|
| \`npx tsc --noEmit\` e \`npm run build\` | sem erro |
| \`node scripts/conferir.mjs\` | igualdades e divisões com resto do texto refeitas, 36 questões de prova, 70 de treino e 12 caminhos resolvidos por simulação, nenhuma falha |
| \`node scripts/testar-site.mjs\` | 106 questões respondidas em navegador, seis larguras de tela, nenhuma falha |
| \`node scripts/gerar-pdf.mjs\` | ${info.paginas} páginas, ${info.kb.toLocaleString("pt-BR")} KB |

Para gerar tudo de novo, nesta ordem:

\`\`\`
npm ci
npm i --no-save playwright pdfjs-dist pdf-lib && npx playwright install chromium
node scripts/conferir.mjs
npm run build && node scripts/gerar-pdf.mjs && npm run build
node scripts/conferir-figuras.mjs
node scripts/testar-site.mjs
node scripts/gerar-registro.mjs
\`\`\`

**O que foi preservado.** Comparação automática dos blocos de texto das duas versões, da frase ao rótulo de figura: dos 3.274 blocos originais, só 34 textos não aparecem iguais na versão nova, sem contar a numeração, que andou por causa das seções novas. Os 34 foram reescritos de propósito e são as correções listadas na parte 4. Nenhuma seção, questão ou figura foi retirada.

**As contas do original.** O mesmo verificador passou pelas 486 igualdades e 98 divisões com resto da versão original e não achou erro. Os problemas encontrados foram de conceito, de cobertura e de explicação.

## 3. Fontes do confronto

- Edital de Abertura nº 02/2026 (PDF, 63 páginas): item de Raciocínio Lógico, 70 questões, blocos de 16, 30 e 24, cortes de 50% e nota 5, redação com 24 e 19,2 pontos, prova em 14/03/2027. PA e PG não aparecem no edital.
- Cadernos oficiais em PDF: 2021, 2023 (Grande SP), 2024 (interior), 2024 (capital, reaplicação) e 2025. Todas as questões de 36 em diante foram varridas em busca de sequência, inclusive Matemática.
- Gabaritos oficiais: 2024 interior (versão 1: 93 A, 99 B), 2024 reaplicação (versão 3: 92 B, 94 B, 100 E) e 2025 (65 A, 69 D). Batem com o caderno.
- Provas de 2010, 2012, 2014, 2015, 2017, 2018 e 2023 (capital): sites que publicam questões ou resoluções.

**Não conferido:** as provas de 2011 e de 2013, que não consegui abrir. Os cadernos em PDF de 2014, 2015, 2017, 2018 e 2023 (capital) também não estavam acessíveis. As questões sem fonte conferida estão marcadas na parte 5.

## 4. Inventário por seção

**A** é a lacuna que se repetia: a seção explicava bem a conta, porém não dizia que pedaço do enunciado leva a ela, nem como adaptar e conferir. **Efeito:** o aluno acerta com o título à vista e trava sem ele. **Correção:** quadro “Antes de seguir”, com quatro respostas próprias daquela seção. **Verificação:** \`conferir.mjs\` falha se faltar o quadro ou o “Sua vez”, ou se uma frase se repetir em duas seções; depois, leitura no PDF.

Nas demais linhas a verificação foi a mesma, mais as contas novas refeitas por \`conferir.mjs\` e a leitura da figura e do texto na página indicada.

**Passos sem significado.** Das 114 contas em linhas próprias, 39 tinham dois ou mais resultados sem dizer o que eles queriam dizer. O aluno repetia a conta sem saber o que cada número representa. Todas ganharam explicação ao lado, e \`conferir.mjs\` passou a recusar conta de três passos ou mais sem nenhuma.

${tabela(["Seção", "PDF, p.", "Código", "Título", "Problema", "Efeito para o aluno", "Correção"], linhasSecao)}

## 5. Questões de prova

Todas foram resolvidas de novo por simulação em \`scripts/conferir.mjs\`, termo a termo, sem usar as fórmulas do caderno. As 36 respostas batem com a letra da resolução e com o índice no código.

${tabela(["Questão", "PDF, p.", "Código", "Prova", "Resposta", "Enunciado conferido em", "O que entrou"], linhasQuestao)}

## 6. Treino

Resolvidas por simulação em \`scripts/conferir.mjs\`. A coluna da direita é o “O que decide” que passou a abrir cada resposta do gabarito.

${tabela(["Treino", "Código", "Resposta", "O que decide o caminho"], linhasTreino)}

## 7. Código e apresentação

${tabela(
  ["Onde", "Problema", "Efeito", "Correção", "Verificação"],
  [
    ["index.css, `.fichas`", "Colunas sem limite: a folha de fórmulas passava 25 px da tela em 768 px", "A página inteira corre para o lado no tablet", "`minmax(0, 1fr)` e uma coluna abaixo de 58rem", "testar-site.mjs"],
    ["index.css, `.doc`", "“1A2E3I4O5U6A7E…” não quebrava: 3 px de sobra em 360 px", "Idem no celular", "`overflow-wrap: break-word`", "testar-site.mjs"],
    ["texto.tsx, `rico()`", "Contas de 19 a 34 caracteres não quebravam: 43 px de sobra em 320 px", "Idem em celular pequeno", "Classe `mat-media`, que quebra só no celular", "testar-site.mjs"],
    ["mexer.tsx, PG de razão 1/2", "Termo arredondado depois do igual, como 0,0117", "Igualdade falsa na tela", "Fração exata, como 3/256", "testar-site.mjs e leitura"],
    ["mexer.tsx, peças", "“1 casas”, “sobram 1”, “São 1 pulos”", "Erro de português", "Singular e plural corretos", "testar-site.mjs"],
    ["texto.tsx, `mat()`", "O “e” de “31, e sobram 2” saía em itálico, como variável", "O aluno procura o valor de e", "O “e” de ligação sai em letra normal", "leitura no PDF"],
    ["texto.tsx, `Questao`", "Com a resolução aberta, o aviso ainda dizia “antes de ver a conta”", "Mensagem sem sentido", "Texto muda conforme o estado", "testar-site.mjs"],
    ["gerar-pdf.mjs, marcadores", "17 títulos repetidos ou colados no painel do PDF, como “Dita em palavrasDita em palavras”", "O aluno navega por nomes quebrados", "Nomes reescritos a partir dos títulos da página", "leitura dos marcadores com PyMuPDF"],
    ["figurasNovas.tsx, `Ferramentas`", "Altura e total fixos em 25 questões", "Gráfico errado quando entra questão", "Altura calculada, total 27", "leitura no PDF"],
  ],
)}

## 8. Limites

- A conferência por simulação cobre as respostas e as contas. Clareza de texto e figura foi avaliada por leitura, sem teste com estudantes.
- As figuras de 2014, 2015 (transparências), 2017, 2018 e 2023 (capital) não foram comparadas com o original nesta revisão.
- Os textos de provas vindos de sites podem ter pequenas diferenças de pontuação em relação ao caderno impresso.

## 9. Redesenho dos SVGs

Etapa feita depois da revisão acima, a partir do commit \`e364624\`. Os 55 arquivos do repositório foram copiados e conferidos pelo hash do Git antes da primeira alteração.

**O que mudou em cada figura de explicação.**

- Título que diz o que olhar, e não só o nome do assunto.
- Notas a, b, c dentro do próprio desenho, na ordem em que a conta é feita no papel: o que marcar, por que aquele número, onde parar e qual resposta aparece quando se erra o passo.
- Montagem em etapas na tela (“Montar passo a passo”). As notas ficam guardadas até o botão ser apertado e abrem em um painel de passos numerados: o que eu faço, a conta desmontada em SVG, o motivo, a conferência e o erro comum (roteiros em src/doc/passos, conferidos por scripts/conferir-passos.mjs). O valor pedido fica com “?” até a etapa dele. No PDF a figura sai completa, com as notas e as letras embaixo.
- Cores com um papel só: vermelho é pulo, azul é posição, amarelo é o que a pergunta quer, verde é o que serve.
- No celular as notas viram texto comum embaixo do desenho.

**Figuras de enunciado.** As de prova e as do treino ganharam só acabamento e tamanho. Nenhuma recebeu título, nota ou marca que entregue a resposta.

**O texto do caderno.** Comparado por programa com a versão anterior, sem os SVGs: dos 4.728 blocos, mudou só a linha que informa o tamanho do PDF, e entrou um parágrafo na seção 1.1 sobre as letras a, b, c.

| Verificação | Resultado |
|---|---|
| \`node scripts/conferir-figuras.mjs\` (novo) | 196 figuras: nenhum texto fora do desenho ou em cima de outro, contas escritas dentro dos SVGs refeitas, 172 figuras montadas da primeira à última etapa |
| Leitura das 196 figuras em imagem | feita, com correções de sobreposição, sombra adiantada e rótulo apertado |

**Limite.** A clareza foi avaliada por leitura, sem teste com estudantes. As figuras de prova foram redesenhadas a partir das que já estavam no caderno, e não do caderno impresso.
`;

fs.mkdirSync("docs", { recursive: true });
fs.writeFileSync("docs/REVISAO.md", md);
console.log(`docs/REVISAO.md: ${linhasSecao.length} seções, ${linhasQuestao.length} questões de prova, ${linhasTreino.length} de treino`);
const sem = [...linhasSecao, ...linhasQuestao, ...linhasTreino].filter((r) => r.some((x) => x === undefined || /:0$|:undefined$/.test(String(x))));
if (sem.length) {
  console.log("sem localização:", sem.map((r) => r[0]).join(", "));
  process.exit(1);
}
