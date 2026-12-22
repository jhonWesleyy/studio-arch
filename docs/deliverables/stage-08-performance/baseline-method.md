# Diagnóstico inicial de performance · Método

Base `85f13d2`, branch `codex/08-performance`. O servidor local usou o build de produção do Next.js 16.5.2. O Chromium 160.0.8195.19 rodou no macOS 27.3, em um Mac com Apple M5 e 16 GB, com ANGLE Metal no perfil com 3D. O servidor e o navegador rodaram no mesmo computador.

## Protocolo

- Desktop a 1440 × 900, DPR 1, sem limitação artificial. O controle A/B usa a mesma página e desabilita WebGL somente no canvas do Método para acionar o pôster. O motion do DOM segue ativo nos dois casos.
- Mobile emulado a 390 × 844, DPR 2 e toque, com CPU 4× mais lenta e rede emulada a 150 ms de latência, 1,6 Mbit/s de download e 0,75 Mbit/s de upload. O mobile segue a política de pôster da aplicação.
- Cinco navegações por perfil, alternadas, com contexto novo e cache do navegador desativado. Uma rodada de piloto aqueceu o servidor local e o cache do otimizador de imagens antes da coleta. Os percentis entre navegações são medidas de laboratório com amostra pequena.
- O roteiro captura o LCP antes da primeira rolagem, aproxima a área do Método com eventos de roda ou toque e percorre a cena até sua base chegar ao terço superior do viewport. No perfil com 3D, aguarda o carregamento com a área ainda fora da tela, conforme a política de exibição.
- CLS usa a maior janela de deslocamentos com até 5 s e menos de 1 s entre entradas, descartando entradas com interação recente. O INP agrupa eventos por interação e inclui pausa, retomada e entrada no formulário no desktop com 3D. Os perfis com pôster incluem apenas as interações no formulário, sem envio. O limiar mínimo do observador é 16 ms. [LCP](https://web.dev/articles/lcp) · [CLS](https://web.dev/articles/cls) · [INP](https://web.dev/articles/inp) · [PerformanceEventTiming](https://developer.mozilla.org/en-US/docs/Web/API/PerformanceEventTiming)
- Tempo por quadro registra os intervalos entre callbacks de `requestAnimationFrame`. O roteiro marca separadamente os intervalos com comandos de desenho WebGL e registra tarefas longas na aproximação e durante a passagem pelo Método. A métrica de cadência inclui o ritmo de atualização do navegador. Uma duração isolada de GPU exige perfil de GPU separado.

## Resultados

| Perfil | LCP p75 por navegação | CLS máximo | CLS no Método | INP p75 por navegação | Intervalo por quadro p50 / p95 |
|---|---:|---:|---:|---:|---:|
| Desktop com 3D | 24 ms | 0 | 0 | 32 ms | 16,7 / 16,8 ms |
| Desktop com pôster | 24 ms | 0 | 0 | 16 ms | 16,7 / 16,7 ms |
| Mobile com pôster | 1.116 ms | 0,001 | 0 | 32 ms | 16,7 / 16,7 ms |

O p75 por navegação usa o método do posto mais próximo, com cinco amostras por perfil. As colunas de quadros usam a mediana dos respectivos percentis das cinco navegações. O pior intervalo observado nos três perfis foi 16,8 ms. A passagem com 3D registrou 486 intervalos com comandos WebGL, com p50 de 16,7 ms e mediana dos p95 de 16,8 ms. Todos os perfis tiveram zero intervalos acima de 25 ms e zero tarefas longas de 50 ms ou mais na aproximação e na passagem pelo Método.

| Perfil | LCP das cinco rodadas (ms) | INP das cinco rodadas (ms) |
|---|---|---|
| Desktop com 3D | 96, 24, 24, 24, 24 | 32, 32, 32, 32, 32 |
| Desktop com pôster | 24, 40, 24, 24, 24 | 16, 16, 16, 16, 16 |
| Mobile com pôster | 980, 1.100, 996, 1.116, 1.116 | 32, 32, 32, 32, 32 |

- O maior elemento pintado em todas as navegações foi a imagem do Hero. A primeira criação do contexto WebGL ocorreu entre 1.159 e 1.261 ms nas rodadas desktop com cena, após o LCP inicial. A igualdade do p75 entre os dois perfis desktop é uma observação deste cenário local.
- A pior interação nas cinco rodadas desktop com cena foi no controle do Método. Nos perfis com pôster, foi em um campo do formulário. O INP de campo segue pendente, assim como a caracterização de interações durante o download ou a compilação antes de o controle existir.
- O único deslocamento no mobile ocorreu antes da aproximação, cerca de 2,2 s após a navegação. O pôster WebP mediu 6.546 bytes e sua requisição começou cerca de 4,6 s após a navegação neste roteiro móvel, depois do LCP.
- O teste mantém como referência a medição do pacote do 07.7, com 187,1 KB em gzip e 155,2 KB em Brotli. Lighthouse e comparação WebP/AVIF foram registrados na [auditoria de laboratório](./lighthouse-and-image-formats.md). A validação formal no desktop de referência e a avaliação de streaming e hidratação seguem na Etapa 08. O G7 permanece sem aceite registrado.

## Reprodução

Use Node 26.15.0, o Chromium existente do Playwright e o lockfile da branch. Em dois terminais, na raiz do projeto:

```sh
pnpm build && pnpm start -p 3180
```

```sh
node tests/performance/measure-method.mjs > /tmp/studio-arch-08-baseline.json
```

`STUDIO_PERF_RUNS` ajusta o número de rodadas e `STUDIO_PERF_URL` define a URL. O roteiro registra as medições por navegação no JSON e usa Metal nos Macs compatíveis.

## Prime Edition com Turbopack

Em 22/12/2026, o roteiro local foi repetido no build de produção da Prime Edition, base `e05d67c`, em Chromium 160.0.8195.19. O limite de passos da rolagem passou a considerar a altura do Método para atravessar a coluna sticky. Foram três rodadas por perfil.

| Perfil | LCP mediano | CLS máximo | INP mediano no roteiro |
|---|---:|---:|---:|
| Desktop com 3D | 28 ms | 0 | 32 ms |
| Desktop com pôster | 28 ms | 0 | 24 ms |
| Mobile emulado com pôster | 1.092 ms | 0,001 | 32 ms |

O desktop com ANGLE Metal registrou 381 intervalos com comandos WebGL e p95 de 16,7 ms nas três rodadas. A aproximação e a passagem pelo Método tiveram zero tarefas longas nos três perfis. O CLS do Método foi zero em todas as rodadas. O INP mede as interações percorridas em laboratório. A auditoria do site público foi registrada no [relatório Lighthouse](./lighthouse-and-image-formats.md#prime-edition-na-vercel).

No teste de ponta a ponta, os scripts da cena ficaram fora da carga inicial. O pacote sob demanda mediu 187.144 bytes em gzip e 155.205 bytes em Brotli, dentro do teto de 220.000 bytes.
