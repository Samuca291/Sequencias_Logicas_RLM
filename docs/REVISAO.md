# Registro de revisão

Caderno “Sequências lógicas”, Escrevente Técnico Judiciário do TJSP. Este arquivo é escrito por `scripts/gerar-registro.mjs`: as linhas do código são as da versão atual.

## 1. Ponto de partida

Clone completo do repositório, com histórico (4 commits, último `dd22523`), sem submódulos e sem Git LFS. O clone ficou intocado, e nada foi publicado no GitHub.

| Comando na versão original | Resultado |
|---|---|
| `npm ci` | 95 pacotes, sem erro |
| `npx tsc --noEmit` | sem erro |
| `npm run build` | sem erro, `dist/index.html` com 4.903 KB |
| `node scripts/gerar-pdf.mjs` | 134 páginas, 3.057 KB, 115 destinos, iguais aos do PDF publicado |
| `node scripts/testar-site.mjs` (script desta revisão) | 6 falhas, descritas na parte 7 |

O PDF não tem fonte própria. Ele é impresso a partir da página, então toda correção foi feita em `src/doc`, e não no PDF.

| O que | Onde se edita |
|---|---|
| Texto das seções | `src/doc/partes/P1.tsx` a `P8.tsx` |
| Quadro “Antes de seguir” e “Sua vez” | `src/doc/fecho.ts` e `src/doc/vez.ts` |
| Questões de prova | `src/doc/partes/P7.tsx` e `src/doc/questoesNovas.tsx`; a ordem e a numeração, em `questoes.ts` |
| “Como eu confiro” e variações extras | `src/doc/conferencias.ts` |
| Treino | `src/doc/treino.tsx`, `misto.ts` e `escolher.ts` |
| Figuras e interativos | `src/doc/figuras*.tsx`, `svg.tsx` e `mexer.tsx` |
| **Gerados, não edite** | `src/assets/sequencias-logicas-tjsp.pdf`, `src/assets/pdf-info.json`, `dist/`, `docs/paginas.json` e este arquivo |

## 2. Versão revisada

| Comando | Resultado |
|---|---|
| `npx tsc --noEmit` e `npm run build` | sem erro |
| `node scripts/conferir.mjs` | igualdades e divisões com resto do texto refeitas, 36 questões de prova, 70 de treino e 12 caminhos resolvidos por simulação, nenhuma falha |
| `node scripts/testar-site.mjs` | 106 questões respondidas em navegador, seis larguras de tela, nenhuma falha |
| `node scripts/gerar-pdf.mjs` | 171 páginas, 1.720 KB |

Para gerar tudo de novo, nesta ordem:

```
npm ci
npm i --no-save playwright pdfjs-dist pdf-lib && npx playwright install chromium
node scripts/conferir.mjs
npm run build && node scripts/gerar-pdf.mjs && npm run build
node scripts/testar-site.mjs
node scripts/gerar-registro.mjs
```

**O que foi preservado.** Comparação automática dos blocos de texto das duas versões, da frase ao rótulo de figura: dos 3.274 blocos originais, só 34 textos não aparecem iguais na versão nova, sem contar a numeração, que andou por causa das seções novas. Os 34 foram reescritos de propósito e são as correções listadas na parte 4. Nenhuma seção, questão ou figura foi retirada.

**As contas do original.** O mesmo verificador passou pelas 486 igualdades e 98 divisões com resto da versão original e não achou erro. Os problemas encontrados foram de conceito, de cobertura e de explicação.

## 3. Fontes do confronto

- Edital de Abertura nº 02/2026 (PDF, 63 páginas): item de Raciocínio Lógico, 70 questões, blocos de 16, 30 e 24, cortes de 50% e nota 5, redação com 24 e 19,2 pontos, prova em 14/03/2027. PA e PG não aparecem no edital.
- Cadernos oficiais em PDF: 2021, 2023 (Grande SP), 2024 (interior), 2024 (capital, reaplicação) e 2025. Todas as questões de 36 em diante foram varridas em busca de sequência, inclusive Matemática.
- Gabaritos oficiais: 2024 interior (versão 1: 93 A, 99 B), 2024 reaplicação (versão 3: 92 B, 94 B, 100 E) e 2025 (65 A, 69 D). Batem com o caderno.
- Provas de 2010, 2012, 2014, 2015, 2017, 2018 e 2023 (capital): sites que publicam questões ou resoluções.

**Não conferido:** as provas de 2011 e de 2013, que não consegui abrir. Os cadernos em PDF de 2014, 2015, 2017, 2018 e 2023 (capital) também não estavam acessíveis. As questões sem fonte conferida estão marcadas na parte 5.

## 4. Inventário por seção

**A** é a lacuna que se repetia: a seção explicava bem a conta, porém não dizia que pedaço do enunciado leva a ela, nem como adaptar e conferir. **Efeito:** o aluno acerta com o título à vista e trava sem ele. **Correção:** quadro “Antes de seguir”, com quatro respostas próprias daquela seção. **Verificação:** `conferir.mjs` falha se faltar o quadro ou o “Sua vez”, ou se uma frase se repetir em duas seções; depois, leitura no PDF.

Nas demais linhas a verificação foi a mesma, mais as contas novas refeitas por `conferir.mjs` e a leitura da figura e do texto na página indicada.

**Passos sem significado.** Das 114 contas em linhas próprias, 39 tinham dois ou mais resultados sem dizer o que eles queriam dizer. O aluno repetia a conta sem saber o que cada número representa. Todas ganharam explicação ao lado, e `conferir.mjs` passou a recusar conta de três passos ou mais sem nenhuma.

| Seção | PDF, p. | Código | Título | Problema | Efeito para o aluno | Correção |
|---|---|---|---|---|---|---|
| 1.1 | 3 | P1.tsx:140 | Como usar este caderno | Seção nova. Não havia orientação de estudo, e a cor azul/vermelha só era explicada na folha de fórmulas. | O aluno lia a resposta sem se testar e não sabia ler o código de cores. | Quatro perguntas, legenda das cores e rotas de estudo. |
| 1.2 | 4 | P1.tsx:170 | O que o edital pede | A citação era a do edital de 2025. O edital vigente (02/2026, Anexo VIII) mudou a redação do item. | Quem compara com o próprio edital não acha a frase. | Citação do edital vigente, com a redação antiga identificada como tal. |
| 1.3 | 5 | P1.tsx:198 | O que caiu de verdade | Contava 25 questões: faltavam a 37 de 2012 e a 70 de 2015, as duas em Matemática. A ordem para pouco tempo punha filas antes de PA, que é pré-requisito delas. | O aluno subestima o que cai e abre a 4.6 sem saber fazer a conta que sobra. | 27 questões, duas linhas novas na tabela, gráfico do primeiro passo refeito, ordem de estudo corrigida e justificada. |
| 1.4 | 7 | P1.tsx:248 | Termo é o valor, posição é o lugar | A | A | A |
| 1.5 | 9 | P1.tsx:287 | De onde vem a regra | A. Faltava a escrita com termo anterior, a_{n+1} = a_n + 4. | O aluno confunde a_{n+1} (posição) com a_n + 1 (valor). | Subseção “Escrita com o termo anterior”. E o quadro “Antes de seguir”. |
| 1.6 | 11 | P1.tsx:317 | Como eu procuro a regularidade | A. O mapa de testes não dizia quando não deve ser usado. | O aluno procura regra onde o enunciado já a ditou. | Parágrafo que manda regra dita em palavras direto para a seção certa. E o quadro “Antes de seguir”. |
| 1.7 | 13 | P1.tsx:355 | Dois termos não decidem | A | A | A |
| 1.8 | 14 | P1.tsx:367 | O resto da divisão, sem calculadora | A. “Por que…? Pois…” não é resposta em português padrão. | Lê como erro de escrita. | “Porque”. A mesma troca foi feita em 8 pontos do caderno. E o quadro “Antes de seguir”. |
| 2.1 | 17 | P2.tsx:374 | PA e razão | A | A | A |
| 2.2 | 18 | P2.tsx:402 | Crescente, decrescente e constante | A | A | A |
| 2.3 | 19 | P2.tsx:417 | Termo geral: por que aparece n − 1 | A | A | A |
| 2.4 | 21 | P2.tsx:461 | “No 6º mês” e “6 meses depois” | A | A | A |
| 2.5 | 23 | P2.tsx:486 | Saindo de um termo que não é o primeiro | A | A | A |
| 2.6 | 24 | P2.tsx:501 | Razão com dois termos distantes | A | A | A |
| 2.7 | 25 | P2.tsx:516 | Que posição ocupa este número? | A | A | A |
| 2.8 | 27 | P2.tsx:557 | Quantos múltiplos cabem no intervalo | A | A | A |
| 2.9 | 28 | P2.tsx:581 | O primeiro termo que passa de um valor | A. **Erro de conceito:** a tabela mandava dar quociente + 1 pulos sempre que sobrasse resto, inclusive em “no máximo”. Para “o maior termo que não passa de 100” o certo é o próprio quociente. A pergunta pelo último antes de passar não era ensinada. | Resposta errada por um termo em pergunta comum da banca. | Subseção “O último antes de passar”, com figura, e tabela refeita por tipo de pergunta. E o quadro “Antes de seguir”. |
| 2.10 | 30 | P2.tsx:632 | O termo do meio | A | A | A |
| 2.11 | 32 | P2.tsx:661 | Termos à mesma distância das pontas | A | A | A |
| 2.12 | 33 | P2.tsx:675 | Inserir meios aritméticos | A | A | A |
| 2.13 | 34 | P2.tsx:695 | Soma dos termos | A | A | A |
| 2.14 | 36 | P2.tsx:732 | Termo ou soma: a palavra que decide | A | A | A |
| 2.15 | 38 | P2.tsx:762 | Quando a soma é dada | A | A | A |
| 2.16 | 39 | P2.tsx:802 | Duas PAs ao mesmo tempo | A | A | A |
| 3.1 | 43 | P3.tsx:330 | PG e razão | A | A | A |
| 3.2 | 44 | P3.tsx:353 | Dobro, metade e porcentagem viram razão | A | A | A |
| 3.3 | 46 | P3.tsx:398 | Crescente, decrescente, constante e alternante | A | A | A |
| 3.4 | 47 | P3.tsx:420 | Termo geral: a razão vira potência | A | A | A |
| 3.5 | 49 | P3.tsx:452 | Quando o enunciado dá o tempo | A | A | A |
| 3.6 | 50 | P3.tsx:477 | Saindo de outro termo e achando a razão | A | A | A |
| 3.7 | 52 | P3.tsx:510 | Que posição ocupa este número? | A | A | A |
| 3.8 | 53 | P3.tsx:547 | O termo do meio e os pares das pontas | A | A | A |
| 3.9 | 55 | P3.tsx:574 | Inserir meios geométricos | A | A | A |
| 3.10 | 56 | P3.tsx:589 | Soma dos termos | A | A | A |
| 3.11 | 57 | P3.tsx:612 | PG disfarçada | A. O jeito de achar o número somado só valia para razão 2. Faltava a PG na medida de uma figura, cobrada em 2012. | Com razão 3 o aluno tira o número errado. Em figura, confunde a razão do lado com a da área. | Método geral com exemplo de razão 3, e subseção sobre lado e área com figura. E o quadro “Antes de seguir”. |
| 3.12 | 59 | P3.tsx:644 | Soma infinita e produto | A | A | A |
| 3.13 | 61 | P3.tsx:662 | PA e PG lado a lado | A | A | A |
| 4.1 | 63 | P4.tsx:255 | As diferenças formam uma PA | A | A | A |
| 4.2 | 64 | P4.tsx:273 | As diferenças formam uma PG | A | A | A |
| 4.3 | 65 | P4.tsx:289 | A multiplicação muda a cada pulo | A | A | A |
| 4.4 | 66 | P4.tsx:309 | Duas operações que se revezam | A. Só ensinava o próximo termo. | Em posição distante o aluno fica sem caminho. | Subseção “Para uma posição distante”, com as duas filas separadas. E o quadro “Antes de seguir”. |
| 4.5 | 67 | P4.tsx:329 | Os pulos se repetem em bloco | A | A | A |
| 4.6 | 69 | P4.tsx:371 | Duas filas misturadas | A | A | A |
| 4.7 | 72 | P4.tsx:408 | Soma dos anteriores | A | A | A |
| 4.8 | 73 | P4.tsx:426 | Regra em palavras: ida e volta | A | A | A |
| 4.9 | 74 | P4.tsx:449 | Regra com teste: se der, senão | A | A | A |
| 4.10 | 76 | P4.tsx:488 | Quadrados, cubos, triangulares e primos | A | A | A |
| 4.11 | 78 | P4.tsx:527 | Frações | A | A | A |
| 4.12 | 80 | P4.tsx:558 | Algarismos: somar, contar e ler | A | A | A |
| 4.13 | 82 | P4.tsx:596 | Números em tabela | A. Faltavam linhas em que o pulo muda, usadas pela VUNESP em 2025. | O aluno procura coluna simples e não acha. | Subseção “Linhas em que o pulo também muda”. E o quadro “Antes de seguir”. |
| 5.1 | 85 | P5.tsx:277 | Ciclo e resto | A | A | A |
| 5.2 | 86 | P5.tsx:303 | Ciclo que vai e volta | A | A | A |
| 5.3 | 87 | P5.tsx:319 | Quando o começo não se repete | A | A | A |
| 5.4 | 88 | P5.tsx:331 | Contar quantos aparecem | A | A | A |
| 5.5 | 89 | P5.tsx:348 | Vizinhos que somam sempre o mesmo | Seção nova. A soma constante de vizinhos caiu no Escrevente de 2015 e não era ensinada em lugar nenhum. | O aluno acha que falta dado e chuta. | Seção completa, com exemplo, figura, limites, “Sua vez” e questão de prova. |
| 5.6 | 90 | P5.tsx:371 | Quando o bloco cresce | A | A | A |
| 5.7 | 91 | P5.tsx:386 | Figuras que giram e figuras espelhadas | A | A | A |
| 5.8 | 93 | P5.tsx:414 | Peças que andam pelo contorno | A | A | A |
| 5.9 | 95 | P5.tsx:450 | Duas mudanças ao mesmo tempo | A. Só tratava mudanças dentro da mesma figura. | Letra e número que se revezam ficavam sem método. | Subseção “Quando as duas mudanças se revezam”. E o quadro “Antes de seguir”. |
| 5.10 | 96 | P5.tsx:474 | Sobrepor figuras | A | A | A |
| 5.11 | 98 | P5.tsx:497 | Figuras que crescem | A | A | A |
| 5.12 | 99 | P5.tsx:526 | Números dentro da figura | A | A | A |
| 5.13 | 101 | P5.tsx:553 | Letras | A. Faltavam grupos de letras, como AZ, BY, CX. | O aluno lê o grupo como um bloco só. | Subseção “Quando as letras vêm em grupos”. E o quadro “Antes de seguir”. |
| 5.14 | 103 | P5.tsx:596 | Palavras | A | A | A |
| 5.15 | 104 | P5.tsx:626 | Dias, meses e horas | A | A | A |
| 5.16 | 106 | P5.tsx:658 | Ciclo escondido em uma conta | A | A | A |
| 6.1 | 108 | P6.tsx:92 | A palavra e a conta que ela pede | A. A linha “menor que 100” mandava ficar no termo anterior, o contrário do que a 2.9 ensina para fila que desce. | Duas instruções opostas para a mesma expressão. | Linhas separadas para fila que sobe e fila que desce. E o quadro “Antes de seguir”. |
| 6.2 | 111 | P6.tsx:154 | Palavras que escondem a pergunta | A. “Em valor absoluto” dizia que −1 “ganha de 3”, sem dizer em que comparação. | Frase sem sentido para quem ainda não resolveu a questão de 2023. | Explicação completa, para a pergunta da menor diferença. E o quadro “Antes de seguir”. |
| 6.3 | 113 | P6.tsx:204 | Só o caminho, sem a conta | Seção nova. Nenhum exercício pedia para escolher o caminho sem o assunto no título. | O aluno só descobre que não sabe escolher na hora da prova. | 12 enunciados curtos em que a tarefa é dizer o caminho e o sinal que o entregou. |
| 6.4 | 113 | P6.tsx:220 | Como eu confiro antes de marcar | A | A | A |
| 6.5 | 115 | P6.tsx:252 | Enunciados quase iguais | Faltavam os pares “primeiro que passa / último antes” e “lado / área”. | Os dois erros novos não tinham treino de leitura. | Dois pares novos. |
| 6.6 | 117 | P6.tsx:264 | Folha de fórmulas | Faltavam a soma fixa e a regra do primeiro que passa. | A folha da véspera ficava incompleta. | Duas linhas novas, sem sair de uma página. |
| 7.1 | 118 | P7.tsx:482 | PA escondida | As resoluções não mostravam uma conferência independente. | O aluno não aprende a testar a própria resposta. | “Como eu confiro” em cada questão. |
| 7.2 | 130 | P7.tsx:646 | PG escondida | Idem. Faltava a 37 de 2012. | Idem. | Idem, e a questão nova. |
| 7.3 | 134 | P7.tsx:689 | Quadrados e regra própria | Idem. | Idem. | Idem. |
| 7.4 | 137 | P7.tsx:766 | Ciclos | Idem. Faltava a 70 de 2015. | Idem. | Idem, e a questão nova. |
| 7.5 | 146 | P7.tsx:855 | Mesma banca, outras provas | Idem. Cinco questões não tinham “Se a banca mudar”. | Idem. | Idem, cinco variações novas e duas questões novas (TJM-SP 2023 e UNESP 2025). |
| 8.1 | 155 | P8.tsx:51 | PA | O título entrega o assunto, e o gabarito só mostrava a conta. | Acerta a conta sem saber por que aquele era o caminho. | “O que decide” em todas, no gabarito do papel e como pista na tela. |
| 8.2 | 156 | P8.tsx:55 | PG | Idem. | Idem. | Idem. |
| 8.3 | 157 | P8.tsx:58 | Outras sequências e ciclos | Idem. | Idem. | Idem. |
| 8.4 | 160 | P8.tsx:61 | Misturadas, sem aviso | Seção nova. Não havia treino sem o assunto no título. | O aluno não treina a decisão que a prova cobra. | 18 questões, com sinal, conta, conferência e seção para rever. |
| 8.5 | 163 | P8.tsx:66 | Gabarito com a conta | Ver as três primeiras linhas desta parte. |  | Gabarito das 70, começando pelo que decide o caminho. |

## 5. Questões de prova

Todas foram resolvidas de novo por simulação em `scripts/conferir.mjs`, termo a termo, sem usar as fórmulas do caderno. As 36 respostas batem com a letra da resolução e com o índice no código.

| Questão | PDF, p. | Código | Prova | Resposta | Enunciado conferido em | O que entrou |
|---|---|---|---|---|---|---|
| 1 | 118 | partes/P7.tsx:487 | TJSP 2025, questão 69 | D | caderno e gabarito oficiais em PDF | “Como eu confiro” |
| 2 | 119 | partes/P7.tsx:507 | TJSP 2025, questão 65 | A | caderno e gabarito oficiais em PDF | “Como eu confiro” |
| 3 | 120 | partes/P7.tsx:532 | TJSP 2024 (capital, reaplicação), questão 94 | B | caderno e gabarito oficiais em PDF | “Como eu confiro” |
| 4 | 122 | partes/P7.tsx:552 | TJSP 2023 (capital), questão 100 | E | site de questões | “Como eu confiro” |
| 5 | 123 | partes/P7.tsx:580 | TJSP 2023 (capital), questão 92 | C | site de questões, sem a figura | “Como eu confiro” |
| 6 | 124 | partes/P7.tsx:602 | TJSP 2023 (Grande SP), questão 94 | D | caderno oficial em PDF | “Como eu confiro” |
| 7 | 125 | partes/P7.tsx:621 | TJSP 2021, questão 96 | E | caderno oficial em PDF | “Como eu confiro” |
| 8 | 126 | questoesNovas.tsx:15 | TJSP 2023 (Grande SP), questão 91 | C | caderno oficial em PDF, com a figura | “Como eu confiro” |
| 9 | 127 | questoesNovas.tsx:38 | TJSP 2015, questão 93 | B | não conferido de novo na fonte; só a conta | “Como eu confiro” |
| 10 | 128 | questoesNovas.tsx:66 | TJSP 2014, questão 38, em Matemática | D | site de resolução | “Como eu confiro” |
| 11 | 129 | questoesNovas.tsx:89 | TJSP 2014, questão 55 | B | não conferido de novo na fonte; só a conta | “Como eu confiro” |
| 12 | 130 | partes/P7.tsx:649 | TJSP 2017, questão 99 | B | site de resolução | “Como eu confiro” |
| 13 | 130 | partes/P7.tsx:667 | TJSP 2018 (interior), questão 92 | E | site de resolução | “Como eu confiro” |
| 14 | 131 | questoesNovas.tsx:113 | TJSP 2014, questão 64 | D | não conferido de novo na fonte; só a conta | “Como eu confiro” |
| 15 | 133 | questoesNovas.tsx:134 | TJSP 2012, questão 37, em Matemática | A | dois sites, sem a figura | **Questão nova.** “Como eu confiro” |
| 16 | 134 | partes/P7.tsx:691 | TJSP 2023 (capital), questão 94 | D | site de questões | “Como eu confiro” |
| 17 | 135 | partes/P7.tsx:714 | TJSP 2024 (interior), questão 99 | B | caderno e gabarito oficiais em PDF | “Como eu confiro” |
| 18 | 136 | partes/P7.tsx:736 | TJSP 2024 (capital, reaplicação), questão 92 | B | caderno e gabarito oficiais em PDF | “Como eu confiro” |
| 19 | 137 | partes/P7.tsx:768 | TJSP 2024 (interior), questão 93 | A | caderno e gabarito oficiais em PDF | “Como eu confiro” |
| 20 | 138 | partes/P7.tsx:787 | TJSP 2024 (capital, reaplicação), questão 100 | E | caderno e gabarito oficiais em PDF | “Como eu confiro” |
| 21 | 139 | partes/P7.tsx:806 | TJSP 2021, questão 97 | D | caderno oficial em PDF, com a figura | “Como eu confiro” |
| 22 | 140 | partes/P7.tsx:826 | TJSP 2021, questão 98 | A | caderno oficial em PDF | “Como eu confiro” |
| 23 | 141 | questoesNovas.tsx:191 | TJSP 2018 (interior), questão 91 | C | site de resolução | “Como eu confiro” |
| 24 | 142 | questoesNovas.tsx:213 | TJSP 2017, questão 100 | B | site de resolução, sem a figura | “Como eu confiro” |
| 25 | 143 | questoesNovas.tsx:236 | TJSP 2015, questão 94 | E | site de questões, sem a figura | “Como eu confiro” |
| 26 | 144 | questoesNovas.tsx:164 | TJSP 2015, questão 70, em Matemática | B | três sites, com a figura | **Questão nova.** “Como eu confiro” |
| 27 | 145 | questoesNovas.tsx:257 | TJSP 2014, questão 57 | C | não conferido de novo na fonte; só a conta | “Como eu confiro” |
| 28 | 146 | questoesNovas.tsx:288 | TJSP 2023, Oficial de Justiça | D | não conferido de novo na fonte; só a conta | “Como eu confiro” e “Se a banca mudar” |
| 29 | 147 | questoesNovas.tsx:307 | TJSP 2015, Estatístico Judiciário | D | não conferido de novo na fonte; só a conta | “Como eu confiro” |
| 30 | 148 | questoesNovas.tsx:348 | TJSP 2024, Oficial de Justiça | A | não conferido de novo na fonte; só a conta | “Como eu confiro” e “Se a banca mudar” |
| 31 | 148 | questoesNovas.tsx:328 | VUNESP 2020, Prefeitura de Ilhabela | D | não conferido de novo na fonte; só a conta | “Como eu confiro” e “Se a banca mudar” |
| 32 | 149 | questoesNovas.tsx:368 | VUNESP 2023, Prefeitura de Pindamonhangaba | D | não conferido de novo na fonte; só a conta | “Como eu confiro” e “Se a banca mudar” |
| 33 | 150 | questoesNovas.tsx:395 | VUNESP 2023, Prefeitura de Campinas | E | site de questões | “Como eu confiro” |
| 34 | 151 | questoesNovas.tsx:424 | VUNESP 2016, Ministério Público de SP | D | não conferido de novo na fonte; só a conta | “Como eu confiro” e “Se a banca mudar” |
| 35 | 152 | questoesNovas.tsx:447 | VUNESP 2023, TJM-SP, Escrevente | D | site de resolução | **Questão nova.** “Como eu confiro” |
| 36 | 153 | questoesNovas.tsx:470 | VUNESP 2025, UNESP, Psicólogo | E | site de questões | **Questão nova.** “Como eu confiro” |

## 6. Treino

Resolvidas por simulação em `scripts/conferir.mjs`. A coluna da direita é o “O que decide” que passou a abrir cada resposta do gabarito.

| Treino | Código | Resposta | O que decide o caminho |
|---|---|---|---|
| 1 | treino.tsx:53 | C | A diferença é sempre 6, e a pergunta dá uma posição: termo de PA. |
| 2 | treino.tsx:54 | D | “5 a mais que no dia anterior” é soma fixa. “No 15º dia” é um dia só. |
| 3 | treino.tsx:55 | A | “O total” e “nos 15 primeiros dias” pedem a soma, e não um dia. |
| 4 | treino.tsx:56 | B | Dois termos com as posições deles e nenhuma razão: a razão é a primeira conta. |
| 5 | treino.tsx:57 | E | “Quantos múltiplos” pede para contar os termos de uma PA. “Maiores que” e “menores que” deixam as pontas de fora. |
| 6 | treino.tsx:58 | C | “O primeiro termo negativo” é o pulo que atravessa o zero. |
| 7 | treino.tsx:59 | D | “Formam, nessa ordem, uma PA” diz que o segundo é o termo do meio. |
| 8 | treino.tsx:60 | B | “O total de cadeiras” pede soma, e o último termo não foi dado. |
| 9 | treino.tsx:61 | C | “De 25 em 25 minutos” é a razão. “O 14º ônibus” é uma posição, com 13 pulos. |
| 10 | treino.tsx:62 | E | Uma tem “poste em cada ponta”, a outra é “pista circular”. Conto os vãos e depois olho as pontas. |
| 11 | treino.tsx:63 | D | “Aparece nas duas” pede o primeiro encontro e, dali em diante, o MMC das duas razões. |
| 12 | treino.tsx:64 | E | “Pertence” pede divisão exata. “Finita, com 20 termos” pede que a posição não passe de 20. |
| 13 | treino.tsx:65 | C | Só há nomes de meses, e o ano vira no caminho: numero os meses antes de contar os pulos. |
| 14 | treino.tsx:66 | D | A figura cresce sempre do mesmo jeito: conto as cadeiras e fico com uma fila de números. |
| 15 | treino.tsx:70 | A | Cada termo é o dobro do anterior, e a posição é distante: termo de PG. |
| 16 | treino.tsx:71 | D | “O triplo do dia anterior” multiplica. “No 5º dia” é um dia só. |
| 17 | treino.tsx:72 | E | Dois termos de PG com as posições. Do 2º ao 4º há tantos pulos quanto do 4º ao 6º. |
| 18 | treino.tsx:73 | B | “Sobre o preço do mês anterior” é PG. “Depois de 3 meses” já dá os pulos. |
| 19 | treino.tsx:74 | C | “Nessa ordem, uma PG” pede o termo do meio. A pergunta final é a razão, e não o x. |
| 20 | treino.tsx:75 | D | “A soma dos 8 primeiros” de uma fila que dobra: soma de PG, com expoente 8. |
| 21 | treino.tsx:76 | A | O valor foi dado e falta a posição: divido pelo primeiro termo e conto os fatores 3. |
| 22 | treino.tsx:77 | E | Duas filas com o mesmo segundo termo. Começo pela PG, que tem as duas pontas conhecidas. |
| 23 | treino.tsx:78 | C | Os números ganham um zero a cada três termos: três filas, cada uma PG de razão 10. |
| 24 | treino.tsx:79 | B | Os termos quase dobram: PG com o mesmo número tirado de todos. |
| 25 | treino.tsx:80 | B | Duas porcentagens seguidas: a segunda é sobre o preço novo, então os fatores se multiplicam. |
| 26 | treino.tsx:84 | B | As diferenças são 2, 4, 6, 8, e a posição é distante: o primeiro termo mais a soma de uma PA. |
| 27 | treino.tsx:85 | C | Os números descem e sobem: separo as posições ímpares das pares. |
| 28 | treino.tsx:86 | B | A regra está em palavras, e o termo conhecido é o 4º: preciso fazer a volta. |
| 29 | treino.tsx:87 | C | As frações têm denominadores diferentes, e a comparação é com 3: passo tudo para décimos. |
| 30 | treino.tsx:88 | A | Quadrados nas ímpares e uma PA nas pares. “O 20º menos o 19º” fixa a ordem da subtração. |
| 31 | treino.tsx:89 | D | Uma palavra repetida sem espaço é um ciclo do tamanho dela. |
| 32 | treino.tsx:90 | B | As figuras se repetem, e a pergunta é pela quantidade: conto os blocos e depois o resto. |
| 33 | treino.tsx:91 | D | A figura cresce e aproveita um palito. “Com 96 palitos” dá o termo e pede a posição. |
| 34 | treino.tsx:92 | E | “Daqui a 200 dias” dá os pulos, em um ciclo de 7. |
| 35 | treino.tsx:93 | C | Letras com pulos que aumentam: troco cada uma pelo número dela no alfabeto. |
| 36 | treino.tsx:94 | B | “Sobrepor” figuras de um ciclo de 6 são três divisões, e só os restos interessam. |
| 37 | treino.tsx:95 | D | A fila cresce depressa e começa com dois termos iguais: olho as divisões, e não as diferenças. |
| 38 | treino.tsx:96 | C | “Se é múltiplo… se não é” manda testar cada termo de novo. |
| 39 | treino.tsx:97 | D | “Vai e volta” avisa que as pontas aparecem uma vez só por volta. |
| 40 | treino.tsx:98 | C | Cada número aparece tantas vezes quanto ele vale: são blocos que crescem. |
| 41 | treino.tsx:99 | B | A pergunta é pelo algarismo, e não pelo número: conto as posições por tamanho. |
| 42 | treino.tsx:100 | B | “Há 150 dias” manda voltar, em um ciclo de 7. |
| 43 | treino.tsx:101 | B | Os pulos +2, +1, +4 voltam na mesma ordem: bloco de pulos. |
| 44 | treino.tsx:102 | B | Dois pontos andam com passos diferentes: uma conta para cada um, com 14 pulos. |
| 45 | treino.tsx:103 | D | Os números estão nos cantos e no meio: procuro uma regra entre os lugares e testo na segunda figura. |
| 46 | treino.tsx:104 | C | As linhas crescem um número por vez: o último de cada uma é uma soma. |
| 47 | treino.tsx:105 | D | Há duas cores, e a pergunta é por uma: conto tudo e tiro a outra. |
| 48 | treino.tsx:106 | D | Os números 1, 2, 3 aparecem cada vez mais longe um do outro: cada um fecha um bloco. |
| 49 | treino.tsx:107 | E | As palavras não têm assunto em comum: conto as letras. |
| 50 | treino.tsx:108 | E | A potência é enorme, e só o algarismo das unidades interessa: ciclo do último algarismo. |
| 51 | treino.tsx:109 | E | É uma dízima, e a casa é distante: ciclo do tamanho da parte que se repete. |
| 52 | treino.tsx:110 | B | “Contando agosto como o 1º mês” faz do 30º uma posição: 29 pulos. |
| 53 | misto.ts:9 | B | **Nova.** Os números sobem e descem: são duas filas. “O 40º menos o 41º” fixa a ordem da subtração. |
| 54 | misto.ts:18 | D | **Nova.** “3 a mais que na anterior” é soma fixa, e “ao todo” pede tudo o que entrou até a 12ª semana. |
| 55 | misto.ts:27 | A | **Nova.** “Triplica” multiplica. “A cada 4 meses” é o tamanho do pulo, e “daqui a” dá o tempo total. |
| 56 | misto.ts:36 | E | **Nova.** “A soma de quatro seguidos é sempre 26” obriga a fila a se repetir de 4 em 4. |
| 57 | misto.ts:45 | B | **Nova.** “O último mês em que ainda é menor que” não quer quem passou, quer o de antes. |
| 58 | misto.ts:54 | C | **Nova.** “Da 23ª à 71ª” é um trecho, e “a quantidade” pede contagem por bloco e por resto. |
| 59 | misto.ts:63 | E | **Nova.** “Se é par… se é ímpar” é regra com teste. Uma posição distante assim só tem saída se a fila começar a se repetir. |
| 60 | misto.ts:72 | B | **Nova.** As diferenças são 3, 6, 9, 12, 15: crescem sempre 3. E a posição é distante. |
| 61 | misto.ts:81 | A | **Nova.** Cada termo fica 1 abaixo de um quadrado: 4, 9, 16, 25, 36. A pergunta é pela posição, e não pelo termo. |
| 62 | misto.ts:90 | E | **Nova.** Há duas cores, e a pergunta é por uma: conto tudo e tiro o quadrado de dentro. |
| 63 | misto.ts:99 | D | **Nova.** Dia da semana é ciclo de 7. Como o 1º dia é a sexta, a quinta da publicação está um pulo antes dele. |
| 64 | misto.ts:108 | C | **Nova.** “O dobro do dia anterior” multiplica, e “o total” quer o acumulado, e não o dia. |
| 65 | misto.ts:117 | D | **Nova.** Letra e número se revezam: letras nas ímpares, números nas pares, cada grupo com a própria regra. |
| 66 | misto.ts:126 | A | **Nova.** “Do 4º em diante” dá a posição do 29. Para somar desde o começo, preciso voltar ao 1º termo. |
| 67 | misto.ts:135 | D | **Nova.** Duas filas lado a lado e “menor diferença”: crio a fila das diferenças e procuro o zero. |
| 68 | misto.ts:144 | C | **Nova.** Um giro sempre igual é ciclo, e “anti-horário” muda a ordem das posições. |
| 69 | misto.ts:153 | A | **Nova.** “O 100º algarismo” pede contagem por tamanho, e só os números pares entram na conta. |
| 70 | misto.ts:162 | D | **Nova.** “A mesma quantidade por dia” é PA. Dois dias separados dão a razão, e “vazio” quer a posição do zero. |

## 7. Código e apresentação

| Onde | Problema | Efeito | Correção | Verificação |
|---|---|---|---|---|
| index.css, `.fichas` | Colunas sem limite: a folha de fórmulas passava 25 px da tela em 768 px | A página inteira corre para o lado no tablet | `minmax(0, 1fr)` e uma coluna abaixo de 58rem | testar-site.mjs |
| index.css, `.doc` | “1A2E3I4O5U6A7E…” não quebrava: 3 px de sobra em 360 px | Idem no celular | `overflow-wrap: break-word` | testar-site.mjs |
| texto.tsx, `rico()` | Contas de 19 a 34 caracteres não quebravam: 43 px de sobra em 320 px | Idem em celular pequeno | Classe `mat-media`, que quebra só no celular | testar-site.mjs |
| mexer.tsx, PG de razão 1/2 | Termo arredondado depois do igual, como 0,0117 | Igualdade falsa na tela | Fração exata, como 3/256 | testar-site.mjs e leitura |
| mexer.tsx, peças | “1 casas”, “sobram 1”, “São 1 pulos” | Erro de português | Singular e plural corretos | testar-site.mjs |
| texto.tsx, `mat()` | O “e” de “31, e sobram 2” saía em itálico, como variável | O aluno procura o valor de e | O “e” de ligação sai em letra normal | leitura no PDF |
| texto.tsx, `Questao` | Com a resolução aberta, o aviso ainda dizia “antes de ver a conta” | Mensagem sem sentido | Texto muda conforme o estado | testar-site.mjs |
| gerar-pdf.mjs, marcadores | 17 títulos repetidos ou colados no painel do PDF, como “Dita em palavrasDita em palavras” | O aluno navega por nomes quebrados | Nomes reescritos a partir dos títulos da página | leitura dos marcadores com PyMuPDF |
| figurasNovas.tsx, `Ferramentas` | Altura e total fixos em 25 questões | Gráfico errado quando entra questão | Altura calculada, total 27 | leitura no PDF |

## 8. Limites

- A conferência por simulação cobre as respostas e as contas. Clareza de texto e figura foi avaliada por leitura, sem teste com estudantes.
- As figuras de 2014, 2015 (transparências), 2017, 2018 e 2023 (capital) não foram comparadas com o original nesta revisão.
- Os textos de provas vindos de sites podem ter pequenas diferenças de pontuação em relação ao caderno impresso.
