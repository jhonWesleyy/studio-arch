# Lighthouse e comparação de formatos de imagem

Branch `codex/08-performance`, código de produção em `85f13d2`. O Lighthouse 13.9.1 foi instalado como dependência de desenvolvimento com idade mínima de 1.440 minutos em modo estrito. O diagnóstico usa builds de produção locais. A prévia mantém a política de `noindex` e o WebP aprovado na IM07-74.

## Lighthouse

Três rodadas por página e perfil no Chrome 159.0.8154.113. Desktop usa o preset desktop, a 1350 × 940 e DPR 1. Mobile usa o preset padrão, a 412 × 823 e DPR 1,75, com CPU 4× mais lenta e rede simulada. Os relatórios mostram a mediana de cada grupo. [CLI do Lighthouse](https://github.com/GoogleChrome/lighthouse) · [Pontuação de performance](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring)

| Página | Perfil | Performance | Acessibilidade | Boas práticas | SEO | LCP mediano | CLS mediano |
|---|---|---:|---:|---:|---:|---:|---:|
| Inicial | Desktop | 100 | 100 | 100 | 69 | 327 ms | 0 |
| Inicial | Mobile | 100 | 100 | 100 | 69 | 1.433 ms | 0,001 |
| Casa na Cota das Copas | Desktop | 99 | 100 | 100 | 69 | 825 ms | 0 |
| Casa na Cota das Copas | Mobile | 96 | 100 | 100 | 69 | 2.781 ms | 0,001 |

- Performance ficou entre 96 e 100 nas 12 rodadas. A ficha mobile registrou LCP de 2.182, 2.781 e 2.781 ms. Em duas rodadas, a capa ficou acima do limiar de 2,5 s. [Limiar de LCP](https://web.dev/articles/lcp)
- A auditoria de SEO identificou apenas `is-crawlable`, afetada pelo `noindex` presente na meta robots e no cabeçalho `X-Robots-Tag`. A meta formal de SEO 100 segue pendente para a configuração indexável.
- O preload do Hero e da capa estava descobrível no HTML. O Lighthouse apontou a ausência da indicação de prioridade alta no preload. Na ficha desktop, o navegador pediu a variante `w=1920` para uma capa exibida a 1.215 px. A origem disponível tinha 1.536 px.
- A avaliação do Método com rolagem, incluindo INP e quadros WebGL, está no [diagnóstico inicial](./baseline-method.md).

### Reprodução

Suba `pnpm build && pnpm start -p 3180` e execute as duas variantes abaixo para `/` e `/projetos/casa-na-cota-das-copas`, com três rodadas por combinação. Os relatórios podem ser gravados com `--output-path`.

```sh
pnpm exec lighthouse http://localhost:3180/ --throttling-method=simulate --output=json
pnpm exec lighthouse http://localhost:3180/ --preset=desktop --throttling-method=simulate --output=json
```

## Reauditoria após ajuste da capa

Em 22/12/2026, o preload responsivo e o elemento da capa receberam `fetchpriority="high"`. Os candidatos de 656 px e 1.280 px foram acrescentados aos tamanhos do otimizador para aproximar a entrega da largura usada no perfil mobile e desktop. Os preloads editoriais seguem únicos por rota. A cobertura do Playwright compara `srcset` e `sizes` entre o preload e a imagem e verifica a seleção de 656 px sem JavaScript. O formato WebP, o parâmetro `q=75` e a composição visual foram preservados. [Fetch Priority](https://web.dev/articles/fetch-priority) · [Tamanhos responsivos do Next.js](https://nextjs.org/docs/app/api-reference/components/image#devicesizes)

O Lighthouse 13.9.1 foi repetido em produção local com o mesmo Chrome 159 e três rodadas por página e perfil, conforme o protocolo da linha de base.

| Página e perfil | LCP mediano antes → depois | Variação | Performance antes → depois | CLS mediano antes → depois |
|---|---:|---:|---:|---:|
| Ficha mobile | 2.781 → 2.329 ms | −452 ms | 96 → 98 | 0,001 → 0,001 |
| Ficha desktop | 825 → 684 ms | −141 ms | 99 → 100 | 0 → 0 |
| Inicial mobile | 1.433 → 1.355 ms | −78 ms | 100 → 100 | 0,001 → 0,001 |
| Inicial desktop | 327 → 325 ms | −2 ms | 100 → 100 | 0 → 0 |

- Na ficha mobile, as três rodadas após o ajuste registraram 2.254, 2.330 e 2.329 ms de LCP. Na ficha desktop, registraram 704, 684 e 684 ms. A primeira rodada da inicial mobile ficou em 1.995 ms, seguida por duas a 1.355 ms.
- A capa mobile caiu de 93.400 para 72.368 bytes em WebP (−22,5%), com URL de 750 para 656 px. A capa desktop caiu de 401.186 para 237.190 bytes (−40,9%), com URL de 1.920 para 1.280 px. Antes, a origem de 1.536 px limitava o tamanho efetivo da variante desktop pedida a 1.920 px.
- A reauditoria confirmou prioridade alta no preload da capa e uma única requisição dessa variante por navegação. Como os tamanhos são compartilhados no Next.js, o Hero mobile também passou a escolher 656 px, reduzindo seu peso de 25.094 para 19.846 bytes. Acessibilidade e boas práticas ficaram em 100, e SEO em 69 devido ao `noindex`.
- Lint, tipos, formatação, build de produção, 349 testes unitários e 99 testes Playwright passaram.

## WebP e AVIF no otimizador do Next

Uma cópia temporária do mesmo projeto foi compilada com `images.formats: ["image/avif", "image/webp"]`. O roteiro descobriu as variantes por `currentSrc` em desktop a 1440 × 900 e DPR 1 e mobile a 390 × 844 e DPR 2. WebP e AVIF foram solicitados para o mesmo URL de otimização, com os mesmos parâmetros de largura e `q=75`, alterando o cabeçalho `Accept`. Foram medidas as 20 fotos das quatro galerias em cada perfil, além do Hero e da capa de Casa na Cota das Copas. A qualidade nominal é o parâmetro do Next. Cada codec tem seu próprio encoder e nível de perda. [Negociação de formatos no Next.js](https://nextjs.org/docs/app/api-reference/components/image#formats)

| Uso | WebP | AVIF | Redução |
|---|---:|---:|---:|
| Hero em ambos os perfis, 750 × 500 | 25,1 KB | 14,4 KB | 42,6% |
| Galerias desktop, soma de 20 imagens | 1.447,7 KB | 787,5 KB | 45,6% |
| Galerias mobile, soma de 20 imagens | 862,0 KB | 447,7 KB | 48,1% |
| Capa da ficha testada em desktop, 1.536 × 1.024 | 401,2 KB | 181,0 KB | 54,9% |
| Capa da ficha testada em mobile, 750 × 500 | 93,4 KB | 42,8 KB | 54,2% |

- O peso da maior foto de galeria caiu de 146,3 para 74,1 KB no desktop e de 80,2 para 38,7 KB no mobile. O Hero e todas as variantes de galeria já estavam dentro das metas de 200 KB no Hero mobile, 400 KB no Hero desktop e 250 KB por foto de galeria em ambos os formatos. KB nesta comparação equivale a 1.000 bytes.
- Em 42 URLs únicas, todas as primeiras respostas registraram `MISS` nos dois formatos. A mediana da primeira resposta local foi 59,5 ms com WebP e 124 ms com AVIF. Esse tempo inclui geração e transferência local do arquivo.
- Nos recortes pareados, o AVIF suavizou detalhes de folhagem e texturas de concreto e pedra no `q=75` atual. O PSNR da variante em relação ao original já publicado, redimensionado à mesma dimensão, caiu de 35,81 para 34,07 dB no Hero. A mediana da diferença AVIF menos WebP nas galerias foi −1,80 dB no desktop e −1,73 dB no mobile. O roteiro gera uma folha de cinco recortes à escala de pixels, com WebP à esquerda e AVIF à direita. As linhas mostram Hero, Mata, Cidade, Litoral e Campo.

### A/B de navegação

O Chromium 160 realizou 40 navegações, cinco por combinação de perfil, formato e página, com contexto novo e cache do otimizador aquecido. O mobile usou CPU 4× mais lenta, 150 ms de latência e 1,6 Mbit/s de download. O LCP é medido na abertura. Na ficha, o roteiro depois percorre as cinco fotos e mede o CLS até o final da galeria.

| Página e perfil | LCP WebP | LCP AVIF | Diferença | CLS máximo WebP / AVIF |
|---|---:|---:|---:|---:|
| Inicial desktop | 52 ms | 40 ms | −12 ms | 0 / 0 |
| Ficha desktop | 32 ms | 32 ms | 0 ms | 0 / 0 |
| Inicial mobile | 1.012 ms | 696 ms | −316 ms | 0,001 / 0,001 |
| Ficha mobile | 2.140 ms | 1.376 ms | −764 ms | 0,001 / 0,001 |

A imagem foi o elemento de LCP nas 40 navegações. Nas fichas, o CLS máximo após percorrer a galeria ficou igual ao valor da abertura, nos dois formatos. O ganho mobile medido vale para as variantes já geradas. A latência de geração e o detalhe visual no `q=75` diferiram entre os formatos. A configuração principal segue com WebP conforme a IM07-74.

### Reprodução

Em uma cópia de trabalho, configure `images.formats` como `["image/avif", "image/webp"]`, faça o build e suba a cópia na porta 3181. Com o servidor rodando, execute na raiz do projeto:

```sh
node tests/performance/compare-images.mjs
```

O roteiro grava `variantes.json`, `navegacoes.json` e `comparacao.png`. `STUDIO_IMAGE_URL`, `STUDIO_IMAGE_RUNS` e `STUDIO_IMAGE_OUTPUT` permitem ajustar servidor, rodadas e pasta de saída.

## Prime Edition na Vercel

Em 22/12/2026, o Lighthouse 13.9.1 auditou a versão pública Prime Edition em Chrome 159, com os mesmos perfis de desktop e mobile e throttling simulado. Foram três rodadas por combinação na inicial e na ficha Casa na Cota das Copas. Resultados de laboratório, em medianas.

| Página | Perfil | Performance | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Inicial | Desktop | 100 | 100 | 100 | 69 | 429 ms | 0 | 0 ms |
| Inicial | Mobile | 100 | 100 | 100 | 69 | 1.585 ms | 0,001 | 21 ms |
| Casa na Cota das Copas | Desktop | 100 | 100 | 100 | 69 | 551 ms | 0 | 0 ms |
| Casa na Cota das Copas | Mobile | 100 | 100 | 100 | 69 | 1.446 ms | 0,001 | 2,5 ms |

- Performance ficou entre 99 e 100 nas 12 rodadas. O maior LCP foi 1.976 ms na inicial mobile. O preload responsivo e a prioridade alta das duas imagens de abertura passaram na auditoria.
- A única perda de SEO foi `is-crawlable`, pelo `noindex` deliberado da prévia (IM07-127). O Lighthouse apontou margem para compressão adicional das fotos. A entrega segue com o WebP e a qualidade já adotados.
- Para reproduzir, use o procedimento acima com a URL pública da Vercel e `--chrome-flags=--headless`. As medições anteriores no servidor local seguem como referência de outro ambiente.
