# Histórico de alterações

## 2026-12-28 — Integração da página de projeto

- O proprietário autorizou o merge do [PR 1](https://github.com/jhonWesleyy/studio-arch/pull/1), integrado à `main` por rebase no commit `e321fc0` e publicado na prévia com `noindex`.
- Na revisão, em Node 26.15.0, passaram lint, tipos, formatação, build, 350 testes unitários e 104 testes Playwright (93 no Chromium e os 11 de foco no WebKit). Ficam superadas as pendências de Node e de WebKit da entrada seguinte.
- Lighthouse mobile local, mediana de três execuções contra a `main` anterior, conforme a descrição do PR e não repetido na revisão: performance 100 → 100 na principal e 99 → 98 na página de projeto, com o LCP de 2,12 s para 2,26 s.

## 2026-12-28 — Página de projeto e itálico da Source Serif 4

- Ficha técnica em faixa, “Sobre o projeto” em duas colunas e bloco “Outros projetos” com o anterior e o próximo (IM07-132). `nextProject` deu lugar a `neighborProjects`, que devolve os dois vizinhos na ordem circular da seleção. Sem token nem dependência nova.
- `fonts.ts` passou a incluir o arquivo itálico (51.576 bytes). O `next/font` o pré-carrega também nas páginas de projeto, que não o usam. O efeito no Lighthouse ainda não foi medido.
- Lint, tipos, formatação, 350 testes unitários, build e 93 testes Playwright no Chromium passaram em Node 22, fora da versão exigida pelo projeto. Os testes no WebKit não foram executados.

## 2026-12-22 — Documentação para o JW.labs

- README atualizado para refletir a aplicação executável, arquitetura, recursos, instruções e resultados de laboratório da Prime Edition. Criado o [case técnico do Studio Arch](../../docs/case-studies/studio-arch.md), incluindo evidências, limitações e resumo para o portfólio. Validada a existência e os anchors dos links locais dos dois documentos; `pnpm test` passou com 350 testes em 35 arquivos. Alteração exclusivamente documental, sem mudança de escopo, código ou aceite de gates.

## 2026-12-22 — Validação da Prime Edition

- O teste do Hero sem JavaScript passou a verificar as dimensões de layout, que permanecem estáveis durante o zoom CSS de entrada. O roteiro de performance percorre a coluna fixa do Método com um limite calculado pela altura da seção.
- Lint, tipos, formatação, 349 testes unitários, build padrão com Turbopack e 102 testes Playwright passaram. A auditoria Lighthouse da prévia pública está no [registro de performance](../../docs/deliverables/stage-08-performance/lighthouse-and-image-formats.md#prime-edition-na-vercel).

## 2026-12-22 — Otimização da capa de projeto

- A capa ganhou `fetchpriority="high"` no preload e na imagem. O otimizador WebP ganhou variantes de 656 px e 1.280 px. Na reauditoria do Lighthouse, o LCP mediano da ficha caiu 452 ms em mobile e 141 ms em desktop. [Linha de base e reauditoria](../../docs/deliverables/stage-08-performance/lighthouse-and-image-formats.md#reauditoria-após-ajuste-da-capa).

## 2026-12-22 — Lighthouse e formatos de imagem

- Lighthouse 13.9.1 instalado em desenvolvimento com a idade mínima em modo estrito. As 12 auditorias de desktop e mobile tiveram performance entre 96 e 100, acessibilidade e boas práticas 100 e SEO 69 devido ao `noindex`.
- A comparação com AVIF ocorreu em uma cópia temporária do Next e mediu bytes, primeira resposta, fidelidade aos originais e LCP/CLS com cache aquecido. O menor peso reduziu o LCP no roteiro mobile. A configuração principal continua WebP. [Resultados e protocolo](../../docs/deliverables/stage-08-performance/lighthouse-and-image-formats.md).

## 2026-12-21 — Diagnóstico inicial da Etapa 08

- Criada `codex/08-performance` a partir de `85f13d2`. Medidos LCP, CLS, INP e intervalos entre quadros em 15 navegações do build de produção, incluindo cinco com a cena do Método em Chromium com Metal. [Protocolo e resultados](../../docs/deliverables/stage-08-performance/baseline-method.md).

## 2026-12-21 — Implementação inicial do volume 3D do Método

- Three.js e tipos 0.187.0 e React Three Fiber 9.8.2 instalados no pnpm 12.28.0 com mínimo de 1.440 minutos em modo estrito, sem Drei. A tentativa anterior com 0.188.0 foi revertida por gerar exclusões de idade mínima. Auditoria npm sem vulnerabilidades conhecidas.
- Cena procedural com pegada fixa, renderização sob demanda e pôster capturado do estado final. A amostra do quadro renderizado incluiu `color.surface.canvas` e `color.surface.raised` nas faces iluminadas. O maior WebP tem 6.546 bytes e o JPEG alternativo tem 19.345 bytes.
- O teste do build de produção observa os chunks JavaScript pedidos após o GSAP nos eventos de aproximação da cena. Medição de até 187.126 bytes gzip e 155.190 bytes Brotli, contra o teto de 220.000 bytes. A condição inicial registrou zero scripts de Three.js. O empacotamento isolado preliminar do Vite e o total incluindo GSAP não foram usados como tamanho do pacote 3D do Next.
- Testes do volume com três e cinco etapas e testes no Chromium para pausa ao navegar, perda de contexto, foco, fallback em tela estreita e altura reservada do controle com texto ampliado. Desempenho em dispositivo de referência e QA com leitor de tela seguem para as Etapas 08 e 09.

## 2026-12-21 — Implementação do 07.6

- GSAP 3.15.1 instalado com autorização do proprietário. ScrollTrigger e CustomEase vêm no mesmo pacote. O carregamento ocorre depois do evento `load` e no período ocioso, respeitando reduced motion desde a abertura e durante a visita.
- Entradas de Manifesto, Projetos, galeria e Método usam os tokens existentes. A capa de projeto usa a View Transitions API do App Router sem flag experimental. Em tela estreita, toque, preferência de movimento reduzido ou sem capa de origem disponível, a navegação é direta. A volta pelo histórico preserva a rolagem. O menu ganhou transição de fechamento em CSS com devolução imediata do foco.
- Lint, tipos, formatação, build, 342 testes unitários, 94 Playwright e auditoria npm passaram. A suíte cobre carregamento tardio, reduced motion, foco, contraste com axe, navegação sem JavaScript e transição de capa em Chromium. As verificações formais de desempenho e com leitor de tela seguem nas etapas 08 e 09.

## 2026-12-21 — Início parcial do Motion

- Implementação local de G-01 e da abertura do menu por opacidade com CSS e tokens existentes; testes E2E de Hero adicionados.
- A execução inicial foi limitada pelo bloqueio da porta local e do acesso ao registro npm. Com as permissões necessárias, o axe apontou baixo contraste no Hero durante a entrada em tela estreita. A frase e o link passaram a manter a opacidade total em todos os tamanhos, com deslocamento de entrada apenas em tela larga com ponteiro fino.
- Três ciclos completos de lint, tipos, formatação, build, 339 testes unitários e 88 E2E passaram. A auditoria npm não encontrou vulnerabilidades conhecidas. O proprietário autorizou a atualização da prévia com `noindex` e reservou o `content:check` para a publicação definitiva. GSAP e ScrollTrigger aguardam autorização de instalação.

## 2026-12-21 — 07.5 · Formulário de demonstração

- Implementados os seis campos, os exemplos e o aviso de privacidade. A demonstração valida no servidor, aplica as três proteções e confirma na página sem entregar ou gravar a submissão. [Registro da execução](../../docs/deliverables/stage-07-implementation/execucao-07.5.md).

## 2026-12-21 — 07.4 · Revisão de Estúdio e Contato

- Decisões IM07-128 a IM07-131 no commit documental `135a388`. O proprietário aprovou Estúdio e Contato em conjunto após as capturas nas três larguras.
- Ajustados espaçamento, grade e tipografia móvel com os tokens existentes. Integrados o convite aprovado e os créditos do acervo, com uso das imagens limitado à prévia com `noindex`. [Registro da execução](../../docs/deliverables/stage-07-implementation/execucao-07.4.md).

## 2026-12-19 — Prévia pública na Vercel

- IM07-127. Commit `e6be4b0`, repositório `jhonWesleyy/studio-arch` e projeto na Vercel. Prévia em `https://studio-arch-two.vercel.app`, com `noindex`. Verificado no ar: página inicial, quatro fichas de projeto e privacidade com status 200, oito imagens sem falha, canonical e `og:url` no endereço da prévia.

## 2026-12-19 — 07.4 · Passagem da revisão visual

- Hero, Manifesto e Projetos refinados e aprovados. Reposta a introdução da IM07-104. Sublinhado fixo em Projetos descartado pelo proprietário.
- Método refinado e apresentado. Os 16 px no celular são uma recomendação em avaliação. Após os ajustes, passaram o build, lint, tipos, formatação, 328 testes unitários e 81 de navegador. [Retomada local](../handoff/CONTINUAR-07.4-METODO.md).
- Corrigidas referências desatualizadas à ausência da aplicação e do Git em `CLAUDE.md`.

## 2026-12-18 — 07.4 · Fase 2 local

- Base `6e75264`, IM07-126. Implementadas as seis seções, o rodapé, a navegação circular e as fichas dos quatro estudos. Integrados 30 derivados locais, texto por uso, autoria digital sem atribuição fictícia e `content:check` separado.
- Corrigido o foco de teclado nas capas altas. Três ciclos verdes com 328 testes unitários e 81 de navegador por ciclo. Mantidos os bloqueios de publicação, incluindo `noindex`. [Registro da execução e pendências](../../docs/deliverables/stage-07-implementation/execucao-07.4.md). Sem commit, push ou deploy.

## 2026-12-18 — 07.4 · Encerramento da Fase 1D

- IM07-126. Aprovadas 01 A, 02 A e 03 A. Revisadas as referências cruzadas das Fases 1A a 1D, incluindo Hero, ordem e versões das vistas, textos alternativos, maquete e dados estruturados. Consolidado o [roteiro de abertura da Fase 2](../handoff/INICIO-07.4-FASE-2.md) para nova sessão. Sem alteração da aplicação.

## 2026-12-18 — 07.4 · Rodada única da Fase 1D

- Commit documental da Fase 1C em `ba23f03`. Revisados o grafo JSON-LD, a atribuição de autoria, a indexação, os usos de imagens e os testes. Registradas três propostas para decisão. Os 18 testes focados da base atual passaram.

## 2026-12-18 — 07.4 · Transição à Fase 1D

- IM07-125. Autorizados o commit documental da curadoria e a abertura da rodada consolidada de validação técnica.

## 2026-12-18 — 07.4 · Encerramento da Fase 1C

- IM07-124. Registradas as decisões 97 a 102. Auditadas 24 vistas, nove arquivos de prova e 55 vínculos de origem. Inventário aprovado salvo no acervo externo. Encerrada a curadoria na Rodada 20. Preparação final, implementação e publicação pendentes.

## 2026-12-18 — 07.4 · Fase 1C, Rodadas 18 e 19

- IM07-123. Registradas as decisões 92 a 96. Preparados no acervo externo o comparativo da capa da Mata, cinco recortes sociais, textos por contexto e a maquete conceitual do Campo. Abertas as decisões 97 a 102. Site e publicação inalterados.

## 2026-12-18 — 07.4 · Fase 1C, Rodadas 17 e 18

- IM07-122. Registradas as decisões 88 a 91 e a ordem de trabalho das galerias. Preservada a comparação das mesas. Corrigida a indicação de contraste em 03.04, atualizadas as 24 fichas de uso e conferidos os termos gerais da OpenAI. Testadas quatro candidatas, duas composições e seis larguras no acervo externo. Abertas as decisões 92 a 96, sem publicação.

## 2026-12-18 — 07.4 · Fase 1C, Rodadas 16 e 17

- IM07-121. Registradas as decisões 84 a 87 e atualizadas as fichas de 04.05 R02 e 04.06 R01. Curadoria final iniciada com as 24 imagens aprovadas. Conferidos os hashes e testado o painel de sequências e comparações em 360 e 1366 px. Abertas as decisões 88 a 91, sem publicação.

## 2026-12-18 — 07.4 · Fase 1C, Rodadas 15 e 16

- IM07-120. Registradas as decisões 80 a 83 e atualizadas as fichas do Litoral. Produzidas 04.05 R02 e 04.06 R01, preservando 04.05 R01. Conferidos os hashes e os painéis do Campo e das 24 vistas em 360 e 1366 px. Abertas as decisões 84 a 87, sem publicação.

## 2026-12-18 — 07.4 · Fase 1C, Rodadas 14 e 15

- IM07-119. Registradas as decisões 76 a 79 e atualizadas as duas fichas da Cidade. Produzidas 03.03 R02 e 03.06 R01. Preservada a primeira versão de 03.03. Conferidos os hashes e o painel das seis vistas do Litoral em 360 e 1366 px. Abertas as decisões 80 a 83, sem publicação.

## 2026-12-18 — 07.4 · Fase 1C, Rodadas 13 e 14

- IM07-118. Registradas as decisões 72 a 75 e atualizadas as duas fichas da Mata. Produzidas 02.05 R01 e 02.06 R02. Preservada a primeira versão de 02.06. Conferidos os hashes e o painel das seis vistas da Cidade em 360 e 1366 px. Abertas as decisões 76 a 79, sem publicação.

## 2026-12-18 — 07.4 · Fase 1C, Rodadas 12 e 13

- IM07-117. Registradas as decisões 67 a 71. Atualizadas as três fichas do Campo. Mínimo visual de C-20 atingido. Produzidas 01.04 R02 e 01.06 R01. Preservada a primeira versão de 01.04. Conferidos os hashes e o painel das seis vistas da Mata em 360 e 1366 px. Abertas as decisões 72 a 75, sem publicação.

## 2026-12-18 — 07.4 · Fase 1C, Rodadas 11 e 12

- IM07-116. Registradas as decisões 61 a 66. Encerrada a condição da Cidade e atualizadas quatro fichas de aprovação. Produzidas 04.02, 04.03 e 04.04 R01. Conferidos os hashes e o painel externo em 360 e 1366 px, com simulações de recortes do Hero. Abertas as decisões 67 a 71, sem publicação.

## 2026-12-18 — 07.4 · Fase 1C, Rodadas 10 e 11

- IM07-115. Registradas as decisões 56 a 60. Atualizadas as fichas da Cidade. Produzidas 02.03 R02 e três vistas do Litoral. Verificados os hashes e o painel externo em 360 e 1366 px. Abertas as decisões 61 a 66, sem publicação.

## 2026-12-18 — 07.4 · Fase 1C, Rodadas 09 e 10

- IM07-114. Registradas as decisões 51 a 55. Atualizadas as fichas de 01.02 R03, 01.03 R01 e 01.05 R01. Produzidas as três vistas da Cidade no ciclo 2. Verificados os arquivos e o painel externo. Abertas as decisões 56 a 60, sem publicação.

## 2026-12-18 — 07.4 · Fase 1C, Rodadas 08 e 09

- IM07-113. Registradas as decisões 45 a 50 e atualizadas as quatro fichas do ciclo 1. Produzidas as três vistas da Mata do ciclo 2. A vista 01.02 R03 usa 01.03 para alinhar o banco e o forro. Verificados os arquivos e o painel externo. Abertas as decisões 51 a 55, sem publicação.

## 2026-12-18 — 07.4 · Fase 1C, Rodadas 07 e 08

- IM07-112. Registradas as decisões 38 a 44. Geradas quatro referências R01 no acervo externo com fichas de procedência e prompts. Conferidos originais, hashes e painel de comparação. Atualizadas as reservas do portfólio. Decisões 45 a 50 em avaliação. Sem publicação.

## 2026-12-18 — 07.4 · Fase 1C, Rodadas 06 e 07

- IM07-111. Registradas as decisões 34 a 37. Segunda passagem completa executada no acervo externo. Conferidas as cinco novas perspectivas e suas câmeras. Verificada a preservação de 01.01 e das quatro geometrias G01. Página de revisão conjunta testada em desktop e celular. Decisões 38 a 44 em avaliação.

## 2026-12-18 — 07.4 · Fase 1C, Rodadas 05 e 06

- IM07-110. Registradas as decisões 31 a 33. Primeira passagem de Cidade, Litoral e Campo executada no acervo externo. Conferidos setores, quatro plantas, três volumes e visualizadores. Abertas as propostas 34 a 37. Mata preservada.

## 2026-12-18 — 07.4 · Fase 1C, Rodadas 04 e 05

- IM07-109. Registradas as decisões 24 a 30. Criado o acervo externo e executado o piloto G01 da Mata. Conferidos os 336 m² por setor, o visualizador e as exportações da planta, do volume e de 01.01. Propostas 31 a 33 em avaliação. Sem alteração na aplicação.

## 2026-12-17 — 07.4 · Fase 1C, Rodadas 03 e 04

- IM07-108. Registradas as decisões 17 a 23 em `direcao-de-arte-07.4.md`. Abertas as propostas 24 a 30 sobre ambiente externo, modelagem, revisão e piloto. Nenhum modelo ou diretório de produção criado.

## 2026-12-17 — 07.4 · Fase 1C, Rodadas 02 e 03

- IM07-107. Registradas as decisões 09 a 16 em `direcao-de-arte-07.4.md`. Abertas as propostas 17 a 23, com quatro esquemas e mapa das 24 vistas. Modelagem e produção pendentes.

## 2026-12-17 — 07.4 · Fase 1C, Rodadas 01 e 02

- IM07-106. Estratégia de produção aprovada. Registrados o modelo de procedência e as propostas de linguagem fotográfica em `docs/deliverables/stage-07-implementation/direcao-de-arte-07.4.md`. Rodada 02 em avaliação, sem produção de imagens.

## 2026-12-17 — 07.4 · Encerramento da Fase 1B e abertura da Fase 1C

- IM07-105. Decisões 39 a 44 aprovadas. Distribuição de 4, 12 e 8 vistas adicionais por ciclo e critérios de continuidade registrados no portfólio. Abertura do briefing de produção e procedência. Nenhum arquivo de imagem aprovado nesta rodada.

## 2026-12-17 — 07.4 · Fase 1B, Rodadas 04 e 05

- IM07-104. Aprovadas as decisões 33 a 38, incluindo a introdução de Projetos e a produção progressiva. Revisão de encerramento aberta, com seleção dos arquivos pendente para a Fase 1C.

## 2026-12-17 — 07.4 · Fase 1B, Rodadas 03 e 04

- IM07-103. Litoral e Campo aprovados sem ajustes. Abertura da curadoria conjunta das quatro fichas, com propostas 33 a 38 ainda em avaliação.

## 2026-12-17 — 07.4 · Fase 1B, Rodadas 02 e 03

- IM07-102. Mata e Cidade aprovados, com ajuste na introdução da Casa Duas Soleiras. Abertura das propostas de Litoral e Campo e registro de seis reservas por projeto.

## 2026-12-17 — 07.4 · Fase 1B, Rodadas 01 e 02

- Estratégia aprovada na IM07-101. Fichas de Mata e Cidade propostas em `docs/deliverables/stage-07-implementation/portfolio-07.4.md`. Reservas sem imagens aprovadas.

## 2026-12-17 — 07.4 · Encerramento da Fase 1A e abertura da Fase 1B

- Decisões 54 a 57. Consolidação aprovada com identificação e crédito juntos no rodapé e descrição SEO preservada (IM07-99).
- Início autorizado das quatro fichas conceituais. Rótulos, revisão verbal, procedência por imagem e referência editorial flexível na IM07-100.

## 2026-12-17 — 07.4 · Fase 1A, Rodadas 08 e 09

- Respostas 43 a 53 no briefing e complementos IM07-93 a IM07-98. Rodapé, SEO e requisitos para o crédito. E-mail profissional opcional. Pendências de publicação registradas no handoff.
- Correção da IM07-87 pelo proprietário. O registro anterior retirava indevidamente o tempo mínimo de preenchimento. Mantê-lo junto ao honeypot e ao limite de requisições, sem CAPTCHA.
- Aberta a revisão editorial da Rodada 09. Nenhuma autorização de implementação ou publicação.

## 2026-12-17 — 07.4 · Fase 1A, Rodada 07

- Respostas 33 a 42 em `docs/deliverables/stage-07-implementation/briefing-07.4.md`. Complementos IM07-85 a IM07-92 em `claude/governance/APPROVED_DECISIONS.md`, preservando UX04-08, UX04-10 e IM07-09 originais.
- Formulário demonstrativo no 07.5, contato profissional por e-mail e LinkedIn e prioridade ao próximo projeto na navegação individual. Pendências atualizadas em `claude/handoff/NEXT_ACTIONS.md`. Sem implementação ou aceite de gate.

## 2026-12-17 — Etapa 07 — Incremento 07.3b concluído (IM07-61 a IM07-84)

- O usuário aprovou os registros em `7ebabe9` e o código em `babeb69`, na branch `codex/07.3b-imagens`. O Studio Arch é um portfólio conceitual. O rodapé identifica essa finalidade.
- A primitiva `ArchitecturalImage` usa `next/image` e dimensões do conteúdo. Capa e galeria preservam a ordem e a proporção nas duas páginas provisórias, inclusive sem JavaScript. O otimizador aceita origens locais em `/images/**` e `/brand/**` sem consulta.
- Imagens provisórias participam da decisão de indexação. Imagens informativas aprovadas podem entrar nos metadados sociais e no `CreativeWork`. Sem arquivo válido, permanece `summary`.
- Três ciclos consecutivos de lint, typecheck, formatação, build, Vitest e Playwright passaram. Cada ciclo teve 320 testes unitários e 64 de ponta a ponta. A comparação dos builds do próprio worktree passou de 124 para 134 classes e de 23.301 para 23.827 bytes de CSS. As dez classes adicionadas têm uso na composição. Os tokens, as dependências e as versões dos pacotes foram preservados.
- A conversão do PNG de teste em WebP foi confirmada em cópia temporária do build (HTTP 200). A galeria sem JavaScript e a falha de decodificação da capa foram verificadas com dados de teste. As medições de desempenho com imagens de arquitetura ficam para a Etapa 08.
- Não foram aprovados arquivos, nomes ou slugs definitivos. O 07.4 recebe a curadoria dos quatro projetos, a integração das seções e o `content:check`. As 13 pendências seguem em `claude/handoff/NEXT_ACTIONS.md`. Estado do gate em `claude/context/CURRENT_STATUS.md`.

## 2026-12-17 — Etapa 07: Incremento 07.3a (sistema da marca) concluído (IM07-60)

- **Decisões do usuário:** IM07-60 (sistema da marca aprovado em 2026-12-16 fora do repositório, com os ajustes das respostas da Fase 1 e do plano); complemento da IM07-60 em 2026-12-17 (`@source not "./icon.svg"` no `globals.css`). Fecha o C-03.
- **Material de entrada:** `docs/deliverables/stage-07-implementation/passagem-marca.md` e `marca/` (6 SVGs), versionados no commit do registro da decisão.
- **Código:**
  - `public/brand/` (6 SVGs) e `src/app/icon.svg`, cópias idênticas aos arquivos aprovados;
  - cabeçalho com a logo principal por `next/image`, com link para `/`, `alt` = `office.name`, `h-20` mantido;
  - rodapé com a secundária inversa a 64 px, sem link, em bloco próprio com `gap-10` (área de proteção);
  - `globals.css`: o `icon.svg` fica fora da detecção de classes (gerava `.transform`, 588 bytes de CSS morto); lista de classes idêntica à de antes dele (136).
- **Tamanho da logo do cabeçalho:** 24 px de altura abaixo de `breakpoint.sm` (162 px de largura) e 32 px a partir dele (216 px). Motivo: no teste a 320 px com o "Menu", os 32 px não cabiam e a logo era espremida para 22 px de altura. Como `breakpoint.sm` é 640 px, a 390 px a logo também fica com 24 px.
- **Testes:**
  - `site-header.test.tsx` e `site-footer.test.tsx` (jsdom; axe-core direto, porque testes de `app/` não importam `components/fixtures`);
  - `src/styles/tokens/brand-assets.test.ts`: cópias idênticas, cores só dos 5 primitivos lidos de `primitive.css`, sem `earth.700` nos inversos, exclusão no `globals.css`. Fica em `src/styles/tokens/` pela regra `arch/no-primitive-tokens`; controle negativo reprovou nos 3 pontos esperados;
  - `tests/marca.spec.ts`: arquivos servidos como `image/svg+xml`, favicon no `<head>`, logos carregadas, cabeçalho com 80 px, mínimos de largura, sem rolagem horizontal nem sobreposição com o "Menu", a 1280, 390 e 320 px.
- **Documentos:** `design-system.md` 1.2 → 1.3 (seção 17.1); `ux-architecture.md` 1.2 → 1.3 (C-03 resolvido por acréscimo); `implementation-plan.md` 0.6.1 → 0.8; `APPROVED_DECISIONS.md`, `CURRENT_STATUS.md` e `NEXT_ACTIONS.md`.
- **Verificação:** `lint`, `typecheck`, `format:check`, `test` (311 testes), `build` (Next 16.5.2) e `test:e2e` (60 testes: 49 no Chromium, 11 no WebKit), todos com exit 0, sem aviso; nenhum `AGENTS.md`. Cabeçalho, rodapé e favicon conferidos e aprovados pelo usuário no navegador em 2026-12-17.
- **Limitação aceita:** favicon a 16 px só com a silhueta legível; versão para tamanhos pequenos e `apple-icon` pendentes.
- **Commits:** `3784fe3` (registro da decisão), `5e91992` (código) e o deste registro, todos com o hook.
- **Próximo:** Incremento 07.4, em sessão nova.

## 2026-12-16 — Etapa 07: atualização de segurança do Next para 16.5.2

- **Aprovação do usuário:** atualização proposta na conferência de segurança do começo do Incremento 07.3a (IM07-44), em commit separado do 07.3a.
- **Motivo:** o `pnpm audit` não acusava nada, mas a release v16.5.2 do Next (2026-12-15) corrige 8 avisos de segurança, 5 altos e 3 moderados. Alcançam o projeto: XSS por prefetch de link de outra origem no App Router (GHSA-v7pf-f7p7-pj9g) e negação de serviço na Image Optimization (GHSA-8887-pcm3-cj28, GHSA-7v27-pfr2-q832); os de Server Action importam a partir do 07.5.
- **Versões:** `next` e `eslint-config-next` de 16.5.1 para 16.5.2, versão exata, com o lockfile. A 16.5.2 era a correção estável mais recente da linha 16.5.x e já tinha passado da idade mínima do pnpm (padrão de 1440 min).
- **Documentos:** `implementation-plan.md` (seção 6 e histórico, 0.6.1).
- **Verificação:** instalação limpa com `--frozen-lockfile`; `lint`, `typecheck`, `format:check`, `test` (280 testes), `build` e `test:e2e` (55 testes: 44 no Chromium, 11 no WebKit), todos com exit 0, sem aviso; nenhum `AGENTS.md` criado.
- **Próximo:** Incremento 07.3a (sistema da marca, IM07-60), passo 2 da Fase 3.

## 2026-12-16 — Etapa 07: renomeação do projeto para "Studio Arch" (IM07-59)

- **Decisão do usuário:** IM07-59, "Studio Arch" como nome real do escritório, decidido pelo proprietário para coincidir com a logo aprovada; substitui a IM07-52 só no ponto do nome ("Arch Studio"). C-01 dividido em C-01a (nome, resolvido) e C-01b (descritor de atividade, pendente). C-03 (logotipo/marca) continua aberto.
- **Código e configuração:** `office.name` = "Studio Arch", com `provisorio: true` mantido; URL provisória `https://studio-arch.invalid` (`.env.production`, comentário do schema e testes); `package.json` `"name": "studio-arch"`; valores esperados dos testes Vitest e Playwright atualizados, sem mudança de lógica.
- **Documentos:**
  - `ux-architecture.md` 1.1 → 1.2 (seções 1, 9.1 e 10, com nota de revisão e histórico); tabela de conformidade do G4 mantida como registro;
  - `implementation-plan.md` 0.5 → 0.6 (IM07-59 na seção 5, pendência da seção 11 encerrada);
  - `README.md`, `CLAUDE.md`, `PROJECT_OVERVIEW.md` e `docs/templates/`;
  - `APPROVED_DECISIONS.md`, `CURRENT_STATUS.md` e `NEXT_ACTIONS.md` atualizados.
- **Sem alteração (registro):** linhas originais da IM07-52 e da IM07-56, registro do 07.3 no plano, entradas antigas deste histórico, `docs/archive/` e mensagens de commit.
- **Verificação:** `pnpm audit` sem vulnerabilidades no começo; `lint`, `typecheck`, `format:check`, `test` (280 testes), `build` e `test:e2e` (55 testes: 44 no Chromium, 11 no WebKit) com exit 0; título da principal "Studio Arch — [CONTEÚDO: descritor de atividade]", `noindex` mantido e JSON-LD com `"name":"Studio Arch"`; grep final só com registros históricos (R8) e registros da IM07-59.
- **Commits:** `1551b2e` (registro da decisão), `d783282` (renomeação) e o deste registro, todos com o hook.
- **Próximo:** Incremento 07.4, em sessão nova.

## 2026-12-16 — Etapa 07: Incremento 07.3 (layout, rotas, navegação no cliente e SEO) concluído

- **Decisões do usuário:**
  - IM07-46 a IM07-57, em 2026-12-12, registradas no commit `97597c2`; quatro delas com ajustes (IM07-48, 53, 55 e 56);
  - complemento da IM07-48 (troca do "Menu" por `useSyncExternalStore`), complemento da IM07-49 (isenção de `scroll-margin-top` no cabeçalho e no SkipLink) e correção da IM07-54 (sinal (c) = `performance.timeOrigin`), em 2026-12-13;
  - IM07-58 (testes de foco sob o cabeçalho também no WebKit), em 2026-12-16.
- **Documentos:**
  - `implementation-plan.md` 0.4 → 0.5: seção 5; nova seção 10, com o registro e "Por que foi feito assim — 07.3"; pendências e riscos; seções 10 a 12 renumeradas para 11 a 13;
  - `APPROVED_DECISIONS.md`, `CURRENT_STATUS.md` (inclusive Limites) e `NEXT_ACTIONS.md` atualizados;
  - `RISKS.md`: risco da navegação no cliente separado do risco do pacote 3D e marcado como mitigado, comprovado em teste no 07.3 (IM07-54 corrigida); referência aos riscos do plano corrigida para a seção 12;
  - correção de transcrição na linha da IM07-57, no plano e no `APPROVED_DECISIONS.md`: o registro de 2026-12-12 dizia "escape de `<` como `<`" (o shell tinha convertido a sequência ao gravar); passou a `\u003c`, sem mudar a decisão.
- **Versões:**
  - `@playwright/test` 1.66.0, `@axe-core/playwright` 4.14.1 e `zod` 4.6.7, conferidas no registro;
  - idade mínima do pnpm sem configuração explícita (padrão de 1440 min do pnpm 12.28.0), nenhuma bloqueada e nenhum script de build liberado;
  - navegadores: Chromium headless shell 160 (210 MB) e WebKit 27.2 (329 MB), no cache do Playwright, fora do Git (exceção aprovada; cache total de 1,1 GB, com 557 MB de outros projetos intocados).
- **Criado:**
  - rotas `/`, `/projetos/[slug]`, `/privacidade`, 404, `error` e `global-error`;
  - cabeçalho com estado por IntersectionObserver;
  - menu em `<dialog>` com fallback sem JavaScript, e rodapé;
  - metadados, sitemap, `robots.txt` sem `Disallow`, `noindex` de fonte única, JSON-LD com escape;
  - ambiente validado no build;
  - suíte Playwright com axe contra o build de produção;
  - fronteira `app/` → só `motion/providers/`.
- **Achados:**
  - o foco no cabeçalho rolava a página: isenção aprovada;
  - o sinal (c) antigo não distinguia recarga: correção aprovada;
  - `scrollbar-gutter: stable` não mantém a calha com `overflow: hidden` no Chromium 160: a trava passou para o próprio diálogo;
  - o `refine` do Zod roda após falha de formato: corrigido;
  - a fronteira barrou um teste em `lib/` que importava `app/`: teste movido;
  - a roda do mouse no WebKit exige o ponteiro sobre a página;
  - o `Tab` puro não passa pelos links no WebKit do macOS: `Alt+Tab`.
- **Verificação:**
  - `lint`, `typecheck`, `format:check`, `build`, `test` (280 testes) e `test:e2e` (55 testes: 44 no Chromium, 11 no WebKit) com exit 0 em três execuções seguidas;
  - controles negativos da fronteira, da hidratação, da prova da navegação, da isenção do cabeçalho, da trava da rolagem, do Zod no bundle, do build inválido, do `X-Robots-Tag` e do `Alt+Tab`;
  - visualizações conferidas pelo usuário;
  - documentos sem mudança nos commits de código.
- **Commits:** `39aed34` (Bloco A), `8741583` (Bloco B) e `543e0d6` (IM07-58), todos com o hook. Este registro entra no commit seguinte, sujeito à aprovação do usuário.
- **Próximo:** proposta de renomear o projeto de "Arch Studio" para "Studio Arch" (decisão e commit separados); depois, Incremento 07.4, em sessão nova.

## 2026-12-12 — Etapa 07: Incremento 07.2 (componentes do Design System) concluído

- **Decisões do usuário:** IM07-33 a IM07-43 (destinos dos componentes, superfície inversa, variantes de hover e active, preenchimento de lacunas com tokens existentes, escolha do elemento do `Link` pelo `href` com `//…` externo, `loading`, fronteira interna de `components/`, dependências de teste, visualização temporária, utilitários); **TC-05** (`text.decoration.thickness-emphasis`, sublinhado do `Link inline` no hover); IM07-44 (`next.config.ts` com `agentRules` e `agentUpgrade` desligados); IM07-45 (Tailwind só em `src/`, exclusão do `ring` e verificação do CSS gerado).
- **Documentos:** `design-tokens.md` 1.2 → 1.3 (seção 16); `design-system.md` 1.1 → 1.2 (acréscimo da IM07-36 na seção 17, cabeçalho e histórico; seção 6 inalterada); `implementation-plan.md` 0.3 → 0.4 (seções 5, 8, 9 a 12); `APPROVED_DECISIONS.md`, `CURRENT_STATUS.md`, `NEXT_ACTIONS.md` e `RISKS.md` atualizados.
- **Versões:** `jsdom` 31.2.0, `@testing-library/react` 16.3.3, `@testing-library/dom` 10.4.2, `@testing-library/user-event` 14.6.15, `axe-core` 4.14.1, conferidas no registro; nenhuma bloqueada pela idade mínima; nenhum script de build liberado. JSX compilou sem `@vitejs/plugin-react`. ESLint 10 ainda incompatível.
- **Criado:** seis componentes com testes e axe, utilitários e variantes em CSS, token TC-05, teste do `usePrefersReducedMotion` no cliente (pendência do 07.1 fechada), fronteira interna de `components/` e teste do CSS gerado.
- **Defeito encontrado:** o Tailwind lia todo o projeto; o CSS servido tinha o utilitário `ring` com cores literais (desde `40450aa`) e classes arbitrárias citadas em `docs/` (desde `de10aa1`). Corrigido e coberto por teste (IM07-45).
- **Achados:** `mode: "file"` obsoleto no `eslint-plugin-boundaries` 7 e `checkInternals` necessário; tipos do `next/link` incompatíveis com repasse de atributos opcionais (`LinkProps` restrito); `next dev` cria `AGENTS.md` mesmo com só `agentRules: false`; `.next/dev` com tipos de rota apagada quebra o `typecheck`.
- **Verificação:** lint, typecheck, format:check, build e test com exit 0 em três execuções (231 testes); sete provas de violação rejeitadas e apagadas; visualização aprovada pelo usuário e apagada; hashes dos documentos conferidos.
- **Commits:** `f04ade9` (código, com o hook). Este registro entra no commit seguinte, sujeito à aprovação do usuário.
- **Próximo:** Incremento 07.3, em sessão nova.

## 2026-12-11 — Etapa 07: Incremento 07.1 (tokens em CSS e ponte tipada) concluído

- **Decisões do usuário:** IM07-21 a IM07-32 (convenção de nomes, níveis, exceções do `@theme`, reset do tema, Vitest, regra local de lint, fontes, reduced motion, ponte só no cliente, dependências); IM07-23 registrada como interpretação, sem TC; **TC-04** (pilha de fallback de `font.family.display` com fonte substituta ajustada Times New Roman antes de Georgia), registrado como acréscimo ao baseline G2.
- **Documentos:** `design-tokens.md` 1.1 → 1.2 (só cabeçalho e seção 16; seção 6.1 inalterada; sem seção de histórico no documento). `implementation-plan.md` 0.2 → 0.3. `APPROVED_DECISIONS.md`, `CURRENT_STATUS.md` (evidência da Etapa 02 na 1.2) e `NEXT_ACTIONS.md` atualizados.
- **Versões:** `vitest` 5.1.2, `vite` 8.4.2, `@fontsource-variable/source-serif-4` e `@fontsource-variable/source-sans-3` 5.3.2, conferidas no registro; nenhuma bloqueada pela idade mínima; nenhum script de build liberado. ESLint 10 ainda incompatível (mantido o 9.39.5).
- **Criado:** tokens primitivos e semânticos em CSS, fontes locais por `next/font/local`, estilos base de `html` e `body`, ponte tipada, detecção de reduced motion, testes (sincronia, valores, níveis, reduced motion, contraste) e plugin local de lint para classes, primitivos e CSS.
- **Achado:** `color.neutral.400` e `color.neutral.800` são primitivos aprovados sem semântico; mantidos e listados como exceção no teste.
- **Verificação:** lint, typecheck, format:check, build e test com exit 0 em três execuções (178 testes); seis provas de violação rejeitadas e apagadas; hashes dos documentos conferidos.
- **Commits:** `40450aa` (código, com o hook rodando ESLint também em CSS). Este registro entra no commit seguinte, sujeito à aprovação do usuário.
- **Pendências:** teste do hook `usePrefersReducedMotion` no cliente e `@utility` de foco e grade, no 07.2.
- **Próximo:** Incremento 07.2, em sessão nova.

## 2026-12-10 — Etapa 07: Incremento 07.0 (fundação) concluído

- **IM07-20:** plano de incrementos 07.0 a 07.8 aprovado pelo usuário.
- **Ambiente:** Node 26.15.0 pelo nvm (Node do Homebrew removido pelo usuário); pnpm 12.26.0 instalado, que passou sozinho à 12.28.0 fixada em `packageManager`.
- **Versões:** reconferidas no registro antes da instalação e fixadas com versão exata (`implementation-plan.md` §6). Desvios aprovados pelo usuário: **ESLint 9.39.5** em vez do 10, porque plugins do `eslint-config-next` 16.5.1 não aceitam o 10 (risco registrado: versão fora de suporte); **`@types/node` 26.6.11** em vez da 26.6.12, bloqueada pela idade mínima de publicação do pnpm; o `pnpm-workspace.yaml` com a exceção foi apagado e não voltou.
- **Criado:** repositório Git local (`main`, sem remoto), configurações, hook de pre-commit, `src/app/` mínimo e árvore `src/`. Nenhum arquivo existente alterado (hashes idênticos). Nenhuma dependência pediu script de build.
- **Regra de fronteira:** grafo por camada e regra "nenhuma feature importa outra feature" fechada e comprovada com violação temporária.
- **Telemetria:** o primeiro build rodou com a telemetria do Next.js ligada (envio não confirmável); scripts `dev`, `build` e `start` passaram a usar `NEXT_TELEMETRY_DISABLED=1`, com aprovação do usuário.
- **Verificação:** lint, typecheck, format:check e build com exit 0 em três execuções; hook testado sem commit (positivo e negativo).
- **Commits:** `090f3ca` (fundação, com a documentação existente). Este registro entra no segundo commit, sujeito à aprovação do usuário.
- **Próximo:** Incremento 07.1, em sessão nova.

## 2026-12-10 — Etapa 07 aberta: auditoria, plano e decisões IM07-01 a IM07-19

Sessão de abertura conduzida pelo agente 05, coordenado pelo agente 00. Sem código, sem Git e sem instalação.

- **Fase 1 (somente leitura):** auditoria do ambiente (Node 26.14.0, pnpm 12.26.0, Git 2.56.1 com identidade configurada; pasta sem repositório), versões conferidas no registro npm e em nodejs.org, inventário de requisitos das Etapas 01 a 06, conflitos e lacunas, perguntas a) a m).
- **Decisões do usuário:** IM07-01 a IM07-19 (`APPROVED_DECISIONS.md`), entre elas a interpretação do gate "Build estável" (IM07-01), o conteúdo provisório marcado (IM07-02, IM07-03), o 3D antes do C-11 (IM07-04), a URL provisória (IM07-05), `skipLibCheck` (IM07-06, **fecha a R-6**), ferramental de testes e script `test` (IM07-07, IM07-08), TypeScript 6.0.x (IM07-14) e Node 26.15.0 (IM07-13).
- **Documentos:** criado `docs/deliverables/stage-07-implementation/implementation-plan.md` 0.1. `docs/PROJECT MASTER CONTEXT.md`, seção 19: nota de remissão sobre shaders (3D06-05), sem reescrever o texto. `RISKS.md` atualizado com o G6 e os riscos da Etapa 07. `CURRENT_STATUS.md` e `NEXT_ACTIONS.md` atualizados.
- **Pendente:** aprovação explícita da ordem dos incrementos; atualização do Node pelo usuário; Incremento 07.0.

## 2026-12-10 — Etapa 06: ajustes editoriais pós-aceite do G6 (1.0.1)

Ajustes pedidos pelo usuário, sem mudança de decisão e sem reabrir o gate. Não autorizam código, CSS, configuração nem Git.

- `3d-architecture.md` 1.0 → 1.0.1. A volta à página principal com a cena parada foi redigida de novo nos três lugares, com o mesmo sentido:
  - seção 9.2.4: aparece o pôster com "Retomar animação"; a cena só é recriada ao retomar, a partir do estado em memória e da rolagem atual, sem novo download do pacote 3D;
  - seção 14.1, item 10;
  - `APPROVED_DECISIONS.md`, linha "3D06-08.1 (complemento)", com a nota "redação esclarecida em 2026-12-10, sem mudança de decisão".
- Seção 16.6, linha do N-1 no quadro de tratamento: "decidida em 2026-12-10 (3D06-09) e aplicada na 9.2.4". O texto transcrito do revisor e o histórico da seção 17 não mudaram.
- Seção 18: entrada 1.0.1 ("esclarecimento editorial pós-aceite, sem decisão nova"). Na linha G6 de `APPROVED_DECISIONS.md`, nota de evidência sobre a 1.0.1.
- `CLAUDE.md`: "Etapas 01–05" → "Etapas 01–06" na linha dos entregáveis aprovados.
- `revisao-0.7-antes-depois.md` movido, sem alteração de conteúdo, para `docs/archive/etapa-06-revisao-0.7-antes-depois.md`. A única referência ao caminho antigo estava neste histórico e foi atualizada.
- Seção 16.6, linha do N-1 no quadro de tratamento: o parêntese com a redação antiga foi trocado por "(volta à página principal com a cena parada: pôster com 'Retomar animação' visível; a cena só é recriada ao retomar, sem novo download do pacote 3D)". Mantido "decidida em 2026-12-10 (3D06-09) e aplicada na 9.2.4". Seção 17 inalterada; versão continua 1.0.1.

## 2026-12-10 — Etapa 06 concluída: gate "Performance validada" aceito com condições (G6); Etapa 07 liberada

- **Navegação interna (3D06-09).** O usuário escolheu a opção (a): navegação interna no cliente, inclusive na volta pelo histórico, como requisito da Etapa 07, com `<Link>` em todos os links internos e sem forçar recarga. Contexto: o ADR-001 (App Router) já navega no cliente; o ADR-001 não foi alterado.
- **Segunda parte do N-1 e N-4 aplicadas.** Na volta, a cena parada é reexibida, recriada a partir do estado em memória e da rolagem restaurada, sem baixar o pacote 3D de novo. O estado fica só na memória da página, sem armazenamento do navegador, nem permanente nem de sessão. A condição foi retirada da linha "3D06-08.1 (complemento)".
- **Referências a "3D06-08.2".** Só existiam neste histórico e foram apontadas para "3D06-08.1 (complemento)".
- **Gate G6.** Aceito com quatro condições:
  1. orçamento não medido (Etapa 08);
  2. G-08 só com C-11 de três etapas ou mais;
  3. revisões só por leitura, sem conferência independente das versões 0.8 e 0.9, com verificação na Etapa 09;
  4. navegação no cliente na Etapa 07; se inviável, a decisão volta ao usuário antes da implementação do controle.
- **Documentos.** `3d-architecture.md` passou por 0.9 e foi promovido a 1.0, com o registro do aceite na seção 19. `ux-architecture.md` 1.1 ganhou uma nota de remissão na seção 7.5 (UXA-01, A-3, A-4), sem reescrever o texto.
- **Estado.** R-5 encerrada. Etapa 06 concluída; Etapa 07 liberada, a ser aberta pelo usuário. Sem Git nem código.

## 2026-12-10 — Etapa 06: versão 0.8 refeita com as instruções revisadas do usuário

- O usuário reenviou a conferência independente da versão 0.7 com instruções revisadas. A versão 0.8 de 2026-12-09 foi descartada e o documento foi refeito a partir da 0.7.
- **Passo 0:** os documentos aprovados não determinam se a ida a uma página de projeto acontece no cliente ou recarrega o documento.
  - Fontes: `ux-architecture.md` §4; `motion-architecture.md` §6 e MO05-01; ADR-001.
  - Aplicada a ramificação conservadora: a segunda parte do N-1 e o N-4 não foram escritos, e as opções (a), (b) e (c) foram apresentadas.
- Seção 16.6 com o texto do revisor na íntegra; só os títulos foram rebaixados dois níveis.
- Aplicados:
  - **N-1:** definição de cena elegível;
  - **N-2:** restrição à rolagem para baixo, item 17 da 14.1 e limite registrado na seção 17;
  - **N-3:** altura real da linha, fora do foco e da leitura enquanto inativa;
  - **N-5:** economia de dados na regra única e nota na linha 3D06-08;
  - a observação dos 48 px, registrada para a Etapa 07.
- Riscos: 7 atualizado e 11 acrescentado. O risco sobre a falta de decisão de A-1 a A-4 só existia no dossiê apresentado na conversa; não estava no documento.
- `APPROVED_DECISIONS.md`: a linha 3D06-08.2 de 2026-12-09 foi substituída por "3D06-08.1 (complemento)", com as escolhas do N-1, N-3 e N-4 e o limite do N-2. As do N-1 (segunda parte) e do N-4 ficam com aplicação condicionada.
- Gate pendente; sem Git nem código; correções não conferidas nesta sessão.

## 2026-12-09 — Etapa 06: conferência independente registrada e N-1 a N-5 tratados (versão 0.8)

- O usuário trouxe a conferência independente da versão 0.7. Veredito: aceitável com ressalvas, sem bloqueio; A-3 parcial; achados N-1 a N-5. Registrada como seção 16.6.
- Aplicados por decisão do usuário (registrada depois como 3D06-08.1 (complemento)):
  - **N-1:** nova definição de cena elegível e regra para a volta com a cena parada;
  - **N-2:** garantia de visibilidade só na rolagem para baixo, novo item 17 da 14.1 e limite registrado na seção 17;
  - **N-3:** a linha reserva a altura real do controle;
  - **N-5:** economia de dados na regra única. Também a nota na linha 3D06-08 de `APPROVED_DECISIONS.md`.
- Observação dos 48 px registrada para a Etapa 07.
- **N-4 parcial:** os documentos aprovados não determinam se a navegação até a página de projeto ocorre no cliente ou recarrega o documento. A frase sobre armazenamento não foi escrita, e as opções (a), (b) e (c) foram apresentadas ao usuário. Risco 10, item 10 da 14.1 e regra da 9.2.4 foram ampliados para a perda de elegibilidade na navegação interna.
- Gate pendente; sem Git nem código.

## 2026-12-09 — Etapa 06: correções da revisão independente aplicadas (versão 0.7)

- O usuário aprovou as correções A-1 a A-11: sem retorno da cena na mesma visualização (A-2, A-9); controle no topo da coluna da cena, com (a) nos itens 1 e 11 da 14.1 (A-3); link abaixo das duas colunas e ordem H2 → lista → controle → cena → link (A-4); escolha válida na aba, sem cookie nem armazenamento permanente (A-10).
- Registrados em `APPROVED_DECISIONS.md` os ajustes **3D06-08.1** e **UXA-01.1**, que alteram decisões já aprovadas; as linhas originais foram mantidas e anotadas.
- `3d-architecture.md` 0.7: correções aplicadas nas seções 1, 4, 9, 9.2.1, 9.2.3–9.2.6, 10, 11.2, 12, 14, 14.1 (itens 1, 6–8, 10, 11 e 13–16), 15, 16, 16.5 e 17 (riscos do gate atualizados).
- Antes/depois gerado em `docs/archive/etapa-06-revisao-0.7-antes-depois.md` (movido em 2026-12-10) para revisão independente. **Correções não conferidas nesta sessão**, por decisão do usuário. Gate pendente; sem Git nem código.

## 2026-12-09 — Etapa 06: revisão de acessibilidade independente registrada (versão 0.6)

- O usuário trouxe uma revisão de acessibilidade de `3d-architecture.md` 0.5, feita por sessão independente. Veredito: conforme com ressalvas, sem achado bloqueante, com A-1 a A-5 importantes e A-6 a A-11 como recomendações. Registrada como seção 16.5.
- Contraste do texto do `Button quiet` sobre `color.surface.subtle` calculado: 13,50:1 (A-5).
- Todos os achados foram classificados como "corrigir agora", com correção proposta. **Nenhuma correção foi aplicada**: A-2/A-9, A-3 (b), A-4 e A-10 exigem decisão do usuário.
- Atualizados `CURRENT_STATUS.md` e `NEXT_ACTIONS.md`. Nenhum Git, código ou token. **Gate da Etapa 06 pendente.**

## 2026-12-09 — Etapa 06: 3D06-08 e acréscimo UXA-01 aprovados; dossiê final do gate (versão 0.5)

- O usuário aprovou a proposta da seção 9.2 de `3d-architecture.md`: o controle "Parar animação", com texto, posição, comportamento, uso por teclado e o passo adicional na ordem de foco da UX §7.5.
- Registrados em `APPROVED_DECISIONS.md`:
  - **3D06-08:** opção A, com o controle "Parar animação" da seção 9.2;
  - **UXA-01:** acréscimo à ordem de foco da UX §7.5, só com cena viva. `ux-architecture.md` 1.0 não foi reescrito.
- `3d-architecture.md` passou à versão 0.5, com todas as propostas 3D06 decididas e a NC-1 corrigida na especificação. Atualizados `CURRENT_STATUS.md` e `NEXT_ACTIONS.md`.
- Dossiê final do gate apresentado ao usuário. **Gate pendente**; Etapa 06 não concluída. O Git não foi inicializado: o repositório e os hooks continuam previstos para a Etapa 07 (D8).

## 2026-12-09 — Etapa 06: 3D06-02 decidida, proposta do controle "Parar animação" e revisão de WCAG 2.2.2 e teclado (versão 0.4)

- O usuário decidiu a 3D06-02: tokens semânticos existentes, sem TC-04 e sem cores novas. A seção 6.1 foi reescrita como mapeamento semântico documentado, com `color.text.primary` como tom `neutral.900` da sombra.
- Para a 3D06-08, o usuário escolheu a opção A. Nova seção 9.2 com a proposta de interface do controle: `Button quiet`, rótulo "Parar animação"/"Retomar animação", posição abaixo da cena com linha reservada, comportamento, teclado, ordem de foco e efeitos na UX §7.5. A proposta não foi registrada como aprovada, a pedido do usuário.
- Seções 2, 9, 10, 12 e 13 ajustadas; nova seção 14.1 com os critérios de QA do 2.2.2 e de teclado.
- Revisão do agente 07 (seção 16.4): correções C-6 a C-8 e observações O-8 a O-11. A NC-1 ficou corrigida na especificação, com eficácia condicionada à aprovação da seção 9.2.
- Atualizados `APPROVED_DECISIONS.md` (3D06-02; nota sobre 3D06-08), `CURRENT_STATUS.md` e `NEXT_ACTIONS.md`. Não alterados: tokens, Design System, UX, ADRs, roadmap e agentes. **Gate da Etapa 06 pendente.**

## 2026-12-09 — Etapa 06: decisões 3D06, análise do WCAG 2.2.2 e nova revisão (versão 0.3)

- O usuário aprovou 3D06-01, 3D06-03, 3D06-05, 3D06-06 e 3D06-07 e aceitou 3D06-04 como proposta, sujeita às Etapas 07 e 08. Pediu revisão em três pontos: WCAG 2.2.2, cor da sombra e aliases, e redação sobre o LCP.
- `3d-architecture.md` passou à versão 0.3, com três mudanças:
  - Nova seção 9.1: análise do SC 2.2.2 a partir do Understanding do W3C, consultado em 2026-12-09, que trata como automático o movimento que começa ao rolar um elemento até a tela. A afirmação de conformidade da versão 0.2 foi retirada. Opções A a D, com a proposta 3D06-08 pendente; nenhum controle foi acrescentado.
  - Nova seção 6.1: a sombra é o tom `neutral.900`, o mesmo das sombras aprovadas da interface, com opacidade como parâmetro de cena. A recomendação de 3D06-02 passou a aliases por TC-04, que não foi criada.
  - O LCP passou a ser expectativa a verificar na Etapa 08, e a seção 14 ganhou os critérios de QA do 2.2.2.
- Nova revisão do agente 07 (seção 16.3): reviu a 16.2, registrou a NC-1 (WCAG 2.2.2, aberta até a 3D06-08), aplicou as correções C-3 a C-5 e acrescentou as observações O-5 a O-7.
- Atualizados `APPROVED_DECISIONS.md`, `CURRENT_STATUS.md` e `NEXT_ACTIONS.md`. Não alterados: tokens, ADRs, roadmap, agentes e entregáveis 01–05. **Gate da Etapa 06 pendente.**

## 2026-12-09 — Etapa 06: interpretações, briefing, proposta, revisões e dossiê do gate (versão 0.2)

- Análise de prontidão para a Etapa 06, somente leitura, apresentada ao usuário. Em resposta, o usuário confirmou as interpretações IN-01 a IN-04 (rolagem no 3D, parâmetros de cena sem TC, UX04-12 vale para renders, orçamento mensurável) e respondeu ao briefing (3D06-B): G-02 descartado; G-08 adotado acompanhando a rolagem; volume abstrato; canvas local na feature.
- Etapa 06 iniciada a pedido do usuário. Criado `docs/deliverables/stage-06-3d-architecture/3d-architecture.md` (0.1) e promovido à 0.2 com a revisão de orçamento e carregamento (agente 06: correções P6-C1 e P6-C2; observações P6-1 a P6-3) e a revisão de coerência (agente 07: correções C-1 e C-2; observações O-1 a O-4). R-5 confirmada; nenhum shader customizado proposto (D11).
- Propostas 3D06-01 a 3D06-07 pendentes de decisão do usuário. Nenhum token novo nem ADR novo.
- Atualizados `APPROVED_DECISIONS.md` (nova seção "Decisões da Etapa 06 validadas pelo usuário" e "Estado do gate"), `CURRENT_STATUS.md` e `NEXT_ACTIONS.md`.
- Não alterados: ADRs, roadmap, contexto mestre, `docs/agents/` e entregáveis das Etapas 01 a 05. **Gate da Etapa 06 pendente**; dossiê submetido ao usuário.

## 2026-12-08 — Alinhamento documental após revisão de continuidade

- Atualizados o contexto mestre, README, critérios de aceite, governança, roadmap, estado, stakeholders e agente técnico para refletir as Etapas 01–05 aprovadas e orientar a continuidade sem repetir status ou decisões desatualizadas.
- Corrigidas referências de tokens e da R-6; acrescentados ponteiros para critérios das etapas posteriores, riscos aceitos de G4/G5, R-3, testes da Etapa 09, indicadores UX04-15 e definição pendente de "Backup".
- Contexto mestre promovido para 1.5; seção 32 passou a apontar às fontes de status. Nenhum gate, ADR ou decisão aprovada foi alterado. B6 (simetria dos agentes 01/02) e B7 (árvore de rotas) ficaram fora do escopo por serem observações opcionais.

## 2026-12-04 — Gate da Etapa 05 aceito; Motion Architecture aprovada

- Usuário ACEITOU o gate "Experiência aprovada" da Etapa 05, sem ressalvas nem ajustes (resposta "ACEITO"; registro G5), após o dossiê com objetivos do roadmap, resultado das duas revisões e oito riscos aceitos.
- `motion-architecture.md` promovido à versão 1.0; aceite registrado na seção 17; último critério da seção 14 marcado.
- Atualizados `APPROVED_DECISIONS.md` (G5 e "Estado do gate"), `CURRENT_STATUS.md` (Etapa 05 concluída, Etapa 06 liberada e não iniciada, R-4 da Etapa 05 encerrada) e `NEXT_ACTIONS.md` (próxima ação: Etapa 06).
- `design-tokens.md` e `docs/adr/` não alterados: nenhum token novo nem ADR novo aprovado.
- Prompt `prompt-etapa-05.md` movido para `docs/archive/` com nota de execução.

## 2026-12-04 — Etapa 05: decisões, revisões e dossiê do gate (versão 0.2)

- Etapa 05 iniciada a pedido do usuário, pelo prompt `prompt-etapa-05.md` (então na pasta da etapa; hoje em `docs/archive/prompt-etapa-05.md`). Fase 1: briefing; respostas do usuário registradas como MO05-B.
- Criado `docs/deliverables/stage-05-motion-architecture/motion-architecture.md` (versão 0.1) e promovido à 0.2: MO05-01 a MO05-07 aprovados pela recomendação; MO05-01 e MO05-04 com condição; MO05-06 com número de etapas dependente do C-11. Nenhuma proposta recusada; nenhum token novo; nenhum ADR novo.
- Revisão de custo de carregamento (agente 06, seções 9 e 10): conforme, observações P-2 a P-4. Revisão de coerência (agente 07): conforme após correções de redação C-1 a C-3; observações O-1 a O-4.
- Atualizados `APPROVED_DECISIONS.md` (nova tabela "Decisões da Etapa 05 validadas pelo usuário" e "Estado do gate"), `CURRENT_STATUS.md` e `NEXT_ACTIONS.md`.
- Não alterados: `design-tokens.md`, `design-system.md`, `ux-architecture.md`, ADRs, contexto mestre, roadmap e `docs/agents/`. **Gate da Etapa 05 pendente**; dossiê submetido ao usuário.

## 2026-12-04 — Verificação de lacunas dos agentes (decisões AG-01 a AG-08 e AG-02b)

- Verificação pontual, fora do roadmap, feita como Project Orchestrator: agentes 03 e 04 comparados com as Etapas 05 e 06 e com o que foi herdado (UX §14, R-4, R-5, D16, ponte de tokens, TC-03); responsáveis pelas Etapas 07 a 10 conferidos. Encontradas 16 lacunas; nenhum agente novo foi necessário.
- Usuário aprovou AG-01 a AG-08 e AG-02b, com dois ajustes: a leitura do gate "Performance validada" virou decisão própria (AG-02b), registrada como nota no roadmap; a linha do cabeçalho no agente 03 passou a exigir compatibilidade com a D16.
- Alterados: agentes 00, 03, 04, 05, 06 e 07; `docs/PROJECT ROADMAP.md` (Etapa 06: entregável `3d-architecture.md` e nota de interpretação do gate, sem mudar o texto do gate); tabela AGENTES de `docs/AGENT OPERATING SYSTEM.md`; seção 11 de `docs/PROJECT MASTER CONTEXT.md`; `APPROVED_DECISIONS.md` (nova seção "Decisões de definição de agentes").
- Não alterados: `CURRENT_STATUS.md`, `NEXT_ACTIONS.md` (a próxima ação não mudou), `CLAUDE.md`, ADRs e entregáveis. Etapa 05 continua liberada e não iniciada.
- Em aberto: o significado de "Backup" na Etapa 10, a resolver nessa etapa.

## 2026-11-30 — Gate da Etapa 04 aceito; UX Architecture aprovada

- Usuário ACEITOU o gate "narrativa aprovada" da Etapa 04, sem ressalvas nem ajustes (resposta "ACEITO"; registro G4), após o dossiê com objetivos do roadmap, resultado da revisão, requisitos de conteúdo abertos e oito riscos aceitos.
- `ux-architecture.md` promovido à versão 1.0; aceite registrado na seção 18; último critério da seção 15 marcado.
- `design-system.md` na versão 1.1: acréscimo ao baseline G3 (nova seção 17) com `SkipLink` e `Radio` confirmados, `IconButton` e `Checkbox` retirados e TC-03 não criado; classificações das seções 4.1 e 4.2 e nota da seção 8 atualizadas. `design-tokens.md` não alterado (nenhum token novo).
- Atualizados `APPROVED_DECISIONS.md` (G4 e "Estado do gate"), `CURRENT_STATUS.md` e `NEXT_ACTIONS.md`.
- Prompt `prompt-etapa-04.md` movido para `docs/archive/` com nota de execução.
- Etapa 04 concluída; Etapa 05 liberada e não iniciada.

## 2026-11-30 — Etapa 04: decisões aplicadas e revisão de coerência (versão 0.2)

- `ux-architecture.md` promovido à versão 0.2: decisões UX04-01 a UX04-15 aplicadas (todas pela recomendação; nenhum conteúdo removido), linguagem de "proposta" passou a "decisão" nas seções 1, 4, 5, 6.4 e 12, coluna de decisão na seção 13, critérios da seção 15 conferidos, seção 16 marcada como respondida.
- Revisão de coerência como Technical Review Agent registrada na seção 15.1: conforme. O-1 (nível do heading da confirmação de sucesso, H3) segue para a Etapa 07; O-2 (três marcadores fora da lista de conteúdo) corrigida com C-20 a C-22.
- Atualizados `CURRENT_STATUS.md` e `NEXT_ACTIONS.md`. `design-system.md` e `design-tokens.md` não alterados. **Gate da Etapa 04 não aceito**; dossiê ainda não apresentado.

## 2026-11-30 — Decisões da Etapa 04 registradas (UX04-01 a UX04-15)

- Em entrevista em quatro blocos (iniciada em 2026-11-29, confirmada com "CONFIRMO" em 2026-11-30), o usuário aceitou a recomendação da seção 13 de `ux-architecture.md` versão 0.1 em todos os IDs UX04-01 a UX04-15; nenhuma alternativa foi escolhida.
- `APPROVED_DECISIONS.md`: nova tabela "Decisões da Etapa 04 validadas pelo usuário" e "Estado do gate" atualizado (Etapa 04 em andamento, gate pendente).
- Pendências herdadas do G3 resolvidas por UX04-13: `SkipLink` e `Radio` confirmados; `Checkbox` e `IconButton` retirados; TC-03 não criado.
- Registrada a existência da proposta `docs/deliverables/stage-04-ux-architecture/ux-architecture.md` versão 0.1 (2026-11-14), que não constava deste histórico.
- Atualizados `CURRENT_STATUS.md` (corrige "Etapa 04 não iniciada") e `NEXT_ACTIONS.md`.
- Não alterados: `ux-architecture.md` (segue na versão 0.1), `design-system.md` e `design-tokens.md`. Revisão de coerência e dossiê do gate ainda não feitos. **Gate da Etapa 04 não aceito.**

## 2026-11-14 — Prompt de execução da Etapa 04

- Criado `docs/deliverables/stage-04-ux-architecture/prompt-etapa-04.md`: briefing, proposta v0.1, decisões com revisão e dossiê, registro do gate G4. Não executado; nenhum estado alterado.

## 2026-11-14 — Gate da Etapa 03 aceito; Design System aprovado

- Usuário ACEITOU o gate de coerência visual da Etapa 03, sem ressalvas nem ajustes (registro G3).
- `design-system.md` promovido à versão 1.0; aceite registrado na seção 16; critério do gate marcado na seção 12.
- Atualizados `APPROVED_DECISIONS.md`, `CURRENT_STATUS.md`, `NEXT_ACTIONS.md` e README.
- Etapa 03 concluída; Etapa 04 liberada e não iniciada. Itens condicionais e TC-03 seguem para a Etapa 04.

## 2026-11-14 — Decisões da Etapa 03 registradas; dossiê do gate submetido (versão 0.3)

- Usuário aprovou DS03-01 a DS03-04 e os acréscimos de token TC-01 (`color.focus.ring-inverse` → `neutral.50`) e TC-02 (`border.width.default` 1px; `focus.ring.width` 2px; `focus.ring.offset` 2px); TC-03 adiado para a Etapa 04.
- `APPROVED_DECISIONS.md`: nova tabela "Decisões da Etapa 03 validadas pelo usuário". `design-tokens.md` na versão 1.1: TC-01 na seção 5.2, TC-02 na nova seção 8.3 e registro na nova seção 16; tokens existentes e registro G2 inalterados.
- `design-system.md` na versão 0.3: regras passam a citar os tokens aprovados, critérios de aceite conferidos, dossiê do gate (seção 13) e registro de aceite pendente (seção 16).
- Gate da Etapa 03 continua pendente; Etapa 04 não iniciada.

## 2026-11-14 — Revisão da proposta da Etapa 03: Design System (versão 0.2)

- `design-system.md` revisado para a versão 0.2: itens classificados como confirmado, feature-local ou condicional (regra de promoção do ADR-015); removidos tamanhos `sm`/`lg`, a variante `secondary` de `IconButton` e `Stack`; `loading` passou a ser estado; mapeamento de tokens por componente; tipografia de controles alinhada ao mínimo de `0.875rem`; regras de alvo de toque, formulários e `SkipLink`; removida a menção a modo escuro.
- Contrastes recalculados: `color.focus.ring` e `color.action.primary` reprovam sobre `color.surface.inverse` (2,21:1). Registradas as propostas DS03-01 a DS03-04 e de mudança de token TC-01 a TC-03, pendentes de validação. `design-tokens.md` não foi alterado.
- Atualizados `CURRENT_STATUS.md`, `NEXT_ACTIONS.md` e README. Gate da Etapa 03 continua pendente; Etapa 04 não liberada.

## 2026-11-13 — Proposta da Etapa 03: Design System (versão 0.1)

- Criado `docs/deliverables/stage-03-design-system/design-system.md` com inventário documental de componentes base, variantes, estados e guidelines.
- Preservadas as fronteiras com UX (Etapa 04), motion (Etapa 05), 3D (Etapa 06) e implementação (Etapa 07). Não foram criados componentes React ou estilos.
- Gate de coerência visual da Etapa 03 continua pendente de avaliação e aprovação do usuário.

## 2026-11-13 — Gate da Etapa 02 aceito; tokens aprovados

- Usuário aprovou integralmente, sem ajustes, a proposta de Design Tokens da versão 0.1; gate visual estratégico registrado como G2.
- Entregável promovido a `docs/deliverables/stage-02-design-tokens/design-tokens.md` versão 1.0; decisões T02-01 a T02-07 passam a compor o baseline visual.
- Etapa 02 concluída; Etapa 03 liberada e iniciada em documentação. CSS continua adiado para a Etapa 07.
- Atualizados `APPROVED_DECISIONS.md`, `CURRENT_STATUS.md`, `NEXT_ACTIONS.md` e README.

## 2026-11-13 — Proposta da Etapa 02: Design Tokens (versão 0.1)

- Criado `docs/deliverables/stage-02-design-tokens/design-tokens.md` com propostas para paleta, tipografia, espaçamento e grade, radius, shadows, z-index, breakpoints e motion tokens.
- Valores e famílias tipográficas estão explicitamente pendentes de avaliação visual estratégica do usuário; nenhuma aprovação de gate foi registrada.
- Registrada a limitação de evidência: o workspace tem referências textuais, mas não contém moodboard, logotipo ou fotografias reais para validar a direção visual.
- Nenhum arquivo CSS, fonte local, componente ou código de aplicação foi criado. A implementação continua prevista para a Etapa 07.
- `CURRENT_STATUS.md` e `NEXT_ACTIONS.md` atualizados para indicar proposta em avaliação e o gate pendente.

## 2026-11-13 — Etapa 01 concluída: ADRs validados e gate aceito

- ADRs 001–015 validados formalmente pelo usuário, proprietário do projeto, em três blocos, sem ajuste nem recusa (registros V1 a V3). Texto proposto para "Decisão" dos ADRs 009–011 aceito; parágrafo "Proposta de redação" removido e aceitação registrada em "Notas de redação". Campos "Não registrado." mantidos por escolha do usuário. Índice e "Estado de validação" de `docs/adr/README.md` atualizados. NC-1 resolvida.
- Gate da Etapa 01 ACEITO pelo usuário em 2026-11-13, sem ressalvas do aprovador (registro G1). R-4 a R-6 seguem para as Etapas 05 a 08.
- Entregável na versão 1.0: cabeçalho, seções 2, 3.1, 4.2, 4.3, 8, 10 e 11. Seções 9.1 a 9.5 inalteradas.
- Atualizados: `ACCEPTANCE_CRITERIA.md`, `APPROVED_DECISIONS.md`, `CONSTRAINTS.md`, `RISKS.md` (dois riscos encerrados), `CURRENT_STATUS.md`, `NEXT_ACTIONS.md`, `docs/PROJECT MASTER CONTEXT.md` (versão 1.4) e `CLAUDE.md`.
- `prompt-finalizacao-etapa-01.md` movido para `docs/archive/`, com nota de execução.
- Etapa 01 concluída; Etapa 02 liberada e não iniciada. Nenhum token visual definido.

## 2026-11-13 — Prompt de finalização da Etapa 01

- Criado `docs/deliverables/stage-01-architecture/prompt-finalizacao-etapa-01.md`: quatro rodadas (pré-verificação, validação dos 15 ADRs, submissão do gate, registro e verificação). Não executado; nenhum estado alterado.

## 2026-11-13 — Raiz reorganizada (decisão O5)

- `01-agents/` movida para `docs/agents/` e `03-deliverables/` para `docs/deliverables/`. `02-project/`, vazia, removida.
- A raiz passa a ter só `CLAUDE.md`, `README.md`, `claude/` e `docs/`, e fica reservada para a aplicação da Etapa 07.
- Caminhos atualizados em todos os documentos, inclusive no entregável da Etapa 01 e nos ADRs, sem mudança de conteúdo. As entradas anteriores deste histórico e `docs/archive/` mantêm os caminhos antigos.
- Nenhuma alteração de arquitetura nem de estado do gate.

## 2026-11-13 — Refinamento de arquitetura e Design System (versão 0.4; decisões D15–D18, O4)

- Usuário validou D15 (reduced motion em `lib/accessibility/`), D16 (animação em componentes compartilhados), D17 (`app/` como raiz de composição) e D18 (estrutura do Design System, sem valores).
- `architecture-base.md` na versão 0.4: seções 4.1 a 4.3 atualizadas, seção 4.5 nova, seções 5.2, 5.4, 5.6, 6.4, 6.5, 7 e 8 ajustadas, revisão complementar na seção 9.5. As seções 9.1 a 9.4 (revisão da versão 0.3) não foram alteradas.
- NC-2 e NC-3 resolvidas. Ressalvas R-1 e R-2 corrigidas; R-3 registrada na seção 7. NC-1 continua aberta.
- ADRs migrados para `docs/adr/`, um arquivo por decisão, com índice e modelo (O4). ADR-015 redigido (Design System). Notas de redação nos ADRs 007, 008 e 012. ADRs 009–011 com "Decisão" como proposta. O arquivo único anterior foi removido.
- Contexto mestre na versão 1.3 (seções 16, 18, 20 e 30). `CLAUDE.md`, README, agente 00, critérios de aceite, riscos, estado atual e próximas ações alinhados.
- Etapa 01 continua em revisão, sem aceite formal. Etapa 02 continua bloqueada.

## 2026-11-13 — Reorganização do workspace (decisões O1–O3)

- Limpeza: removidas 9 pastas vazias da raiz, 4 `.DS_Store`, `FINAL_STATUS.md`, `MIGRATION_PACKAGE.md` e `SESSION_CONTINUITY.md`.
- Agentes: `01-agents/` passou a ser a fonte única. Permissões que só existiam no sistema de agentes ou no contexto mestre foram levadas para os arquivos 01, 03, 05, 06 e 07. `docs/AGENT OPERATING SYSTEM.md` e a seção 11 do contexto mestre viraram resumo com link.
- Orquestrador: `claude/CLAUDE.md` fundido em `01-agents/00-project-orchestrator.md`; a versão genérica ficou em `docs/templates/orchestrator-template.md`.
- Estado: declarado somente em `CURRENT_STATUS.md`. README, `CLAUDE.md`, roadmap, sistema de agentes, agentes 00, 05 e 07 e contexto mestre (cabeçalho e seções 31 a 33, versão 1.2) agora apontam para ele.
- Contexto: `BUSINESS_OBJECTIVES.md` fundido em `PROJECT_OVERVIEW.md`; `PROJECT_MEMORY.md` fundido em `CURRENT_STATUS.md`. A hierarquia de governança passa a ter 5 arquivos.
- Reaproveitamento: criados `docs/templates/` (orquestrador, fluxo de prompts em quatro rodadas, kit de governança) e `docs/archive/` (prompt do OpenCode da Etapa 01, defasado).
- Não alterados: entregável da Etapa 01, ADRs, critérios de aceite e riscos. O estado do gate não mudou: Etapa 01 em revisão, Etapa 02 bloqueada.
- Pendente: destino de `02-project/` (9 subpastas vazias).

## 2026-11-13 — Revisão técnica da Etapa 01

- Revisão pelo checklist do agente 07 registrada na seção 9 do entregável. Resultado: conforme com ressalvas.
- Não conformidades abertas: NC-1 (ADRs sem validação formal), NC-2 (reduced motion inacessível para `three/`), NC-3 (regra de animação em componentes compartilhados). Ressalvas R-1 a R-6 não bloqueiam o gate.
- Critérios de aceite, estado atual e próximas ações atualizados. Nenhum conteúdo de arquitetura foi alterado pela revisão.
- Etapa 01 continua em revisão, sem aceite formal. Etapa 02 continua bloqueada.

## 2026-11-13 — Itens em aberto da Etapa 01 fechados (versão 0.3)

- Usuário validou D10 a D14: CSS de entrada do Tailwind v4, shaders (adiado para a Etapa 06), tipos por feature, padrão de erros e padrão de testes.
- `architecture-base.md` na versão 0.3: seções 4.4, 5.5 a 5.7, 7 e 8 atualizadas; não resta item de especificação em aberto.
- Contexto mestre (seções 17, 19 e 31), ADR-012, roadmap, README, `CLAUDE.md` e governança alinhados.
- Etapa 01 continua em revisão, sem aceite formal. Etapa 02 continua bloqueada.

## 2026-11-13 — Especificação da Etapa 01 (versão 0.2)

- Auditoria somente de leitura confirmou: pasta não é repositório Git; só existem arquivos Markdown; nenhuma configuração executável.
- Usuário validou as decisões de especificação D1–D9 e P10–P12, registradas em `claude/governance/APPROVED_DECISIONS.md`.
- `architecture-base.md` reescrito na versão 0.2: política de versões, fronteiras de motion e 3D, convenções, grafo de dependências, contrato de configuração, decisões adiadas, registros de revisão e de aceite (ambos pendentes).
- ADRs: campos de responsável e data adicionados; redação ajustada nos ADRs 001, 007, 008 e 009; ADRs 012–014 redigidos. Todos com validação formal pendente.
- Contexto mestre (versão 1.1), roadmap, sistema de agentes e agentes 00 e 05 alinhados: regra de precedência, aprovação de gates pelo usuário, metas Lighthouse, lista de SEO, Z-index no escopo da Etapa 02, nomes de arquivos corrigidos.
- Verificado em fontes oficiais em 2026-11-13: Next.js 16 é o major estável mais recente; Node 26 é a linha LTS ativa.
- Etapa 01 continua em revisão, sem aceite formal. Etapa 02 continua bloqueada.

## 2026-11-11 — Reavaliação da Etapa 01

- Auditoria confirmou documentação de stack e estrutura alvo, mas não encontrou convenções operacionais completas, contrato reproduzível de configurações nem evidência rastreável do gate.
- Etapa 01 reclassificada como em revisão/incompleta; Etapa 02 bloqueada.
- Criado `03-deliverables/stage-01-architecture/architecture-base.md` com estado por objetivo e checklist de fechamento.
- README, roadmap, contexto mestre, ADRs e continuidade alinhados para não afirmarem conclusão sem aceite rastreável.
