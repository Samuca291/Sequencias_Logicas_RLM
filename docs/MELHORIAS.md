# Desempenho e navegação

Etapa feita a partir do commit `1a6362b`, o mais recente da `main`. Os 81 arquivos foram copiados e conferidos pelo hash do Git antes da primeira alteração. O texto das questões e das explicações não mudou.

## 1. O que travava

| Causa | Onde | Correção |
|---|---|---|
| As 200 páginas montadas de uma vez: 47.242 elementos em uma página de 182.530 px | `Documento.tsx` | Uma seção por vez. A maior tem 1.265 elementos |
| Cada seção que passava na rolagem trocava um estado do `App`, e o caderno inteiro era redesenhado | `App.tsx` | O texto fica isolado da moldura e só muda quando a seção muda |
| PDF de 3,4 MB decodificado byte a byte na abertura, seguido de outro redesenho completo | `App.tsx` | Só vira arquivo quando alguém clica (`src/app/pdf.ts`) |
| Notas, letras e resoluções do papel montadas e escondidas na tela | `svg.tsx`, `texto.tsx` | Só são montadas no papel (`src/doc/modo.ts`) |
| O texto marcado (`**`, `#`, `@p{}`) relido a cada clique | `texto.tsx` | O resultado fica lembrado |
| Tela branca até o último byte chegar | `index.html` | Aviso de abertura antes do programa |

## 2. Antes e depois

Mesmo roteiro e mesmo Chromium nas duas versões.

| Medida | Antes | Depois |
|---|---|---|
| Pronto no computador | 2,4 s | 0,3 s |
| Pronto com processador 6x mais lento | 15,6 s | 1,8 s |
| Quadro mais lento em 95% da rolagem, 6x mais lento | 1.288 ms | 17 ms |
| Marcar uma alternativa, 6x mais lento | 349 ms | cerca de 50 ms |
| Memória do JavaScript | 56 MB | 9 MB |
| Primeira imagem em 10 Mbps, processador 4x mais lento | 8,6 s | 0,2 s |
| Pronto em 10 Mbps, processador 4x mais lento | 12,5 s | 4,4 s |

O arquivo continua com o mesmo tamanho (3,9 MB comprimido), pois o PDF viaja dentro dele. Compactar mais o PDF sem perda renderia menos de 4%.

## 3. Outros defeitos corrigidos

- Recarregar a página apagava todas as respostas.
- Depois de “Ver a resolução” o botão sumia e o foco do teclado voltava ao começo da página.
- Só a última alternativa errada ficava riscada, e não havia como refazer a questão nem fechar a resolução.
- O índice do celular deixava a página rolar atrás dele e não prendia o foco.
- O título da aba era sempre o mesmo, e o histórico do navegador ficava ilegível.
- A linha do trilho do passo a passo passava por cima do número.
- O painel do passo a passo era cortado em janela estreita com barra de rolagem.
- `conferir-figuras.mjs` acusava três contas certas, como “10 pulos de 3 = 30”.

## 4. O que há de novo

Navegação por seção, com Anterior e Seguir, setas do teclado e “Voltar para” depois de uma referência; índice com o que já foi feito; busca sem acento e por número (`/` ou `Ctrl K`); folha de fórmulas por cima de qualquer página; simulado com relógio; desempenho com lista de revisão; seções e questões guardadas; anotações; fundo escuro; tamanho da letra; impressão de uma seção; cópia do progresso.

Os endereços antigos (`#pa-termo`, `#q12`) continuam valendo. As questões do treino ganharam os seus (`#t40`).

## 5. Como o código está dividido

| Pasta | O que tem |
|---|---|
| `src/doc` | O caderno: textos, figuras, questões. É a única fonte do conteúdo |
| `src/app/acervo.ts` | Lê `src/doc/partes` e tira dali as seções, a lista de questões e o texto da busca. Seção ou questão nova entra sozinha |
| `src/app/guarda.ts` | O que a pessoa fez, no `localStorage` |
| `src/app/rota.ts` | Endereço, histórico e altura da rolagem |
| `src/app/*.tsx` | As telas |

`index.html?tudo` desenha o caderno inteiro em uma página, como era antes. Serve aos scripts que geram o PDF e conferem o conteúdo, e não aparece em nenhum link.

## 6. Conferência

| Comando | Resultado |
|---|---|
| Texto impresso das duas versões, página por página | 200 páginas e 321.058 caracteres iguais |
| `gerar-pdf.mjs` em uma cópia do projeto | Mesmo texto do PDF publicado, que não foi trocado |
| `conferir.mjs`, `conferir-passos.mjs`, `conferir-respostas.mjs`, `conferir-figuras.mjs`, `testar-site.mjs` | nenhuma falha |
| `testar-leitor.mjs` (novo) | 90 páginas em 6 combinações de largura e letra, mais respostas, busca, simulado, impressão e PDF: nenhuma falha |

```
npm ci
npm i --no-save playwright pdfjs-dist pdf-lib && npx playwright install chromium
npm run build
node scripts/testar-leitor.mjs
```

**Não conferido:** Firefox e Safari, que não abriram no ambiente de teste, e aparelhos de verdade. A lentidão do celular foi simulada no Chromium.
