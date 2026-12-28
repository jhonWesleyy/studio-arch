# Estado atual

Este é o único documento que declara o estado vigente das etapas e dos gates. Os demais apontam para cá. Em status de aprovação, prevalece `claude/governance/APPROVED_DECISIONS.md`.

**Atualizado em:** 2026-12-28
**Etapa 01 — Arquitetura Base:** Concluída  
**Gate da Etapa 01:** Aceito em 2026-11-13 pelo usuário, proprietário do projeto (registro G1)  
**Gate da Etapa 02:** Aceito em 2026-11-13 pelo usuário, proprietário do projeto (registro G2)  
**Etapa 02 — Design Tokens:** Concluída  
**Gate da Etapa 03:** Aceito em 2026-11-14 pelo usuário, proprietário do projeto (registro G3)  
**Etapa 03 — Design System:** Concluída  
**Gate da Etapa 04:** Aceito em 2026-11-30 pelo usuário, proprietário do projeto (registro G4)  
**Etapa 04 — UX Architecture:** Concluída  
**Gate da Etapa 05:** Aceito em 2026-12-04 pelo usuário, proprietário do projeto (registro G5)  
**Etapa 05 — Motion Architecture:** Concluída  
**Gate da Etapa 06 ("Performance validada"):** Aceito com condições em 2026-12-10 pelo usuário, proprietário do projeto (registro G6)  
**Etapa 06 — 3D Architecture:** Concluída  
**Etapa 07 — Frontend Implementation:** em andamento desde 2026-12-10. Plano de implementação na versão 0.11.

**07.4 — concluído em 21/12/2026 (`e4ae8ad`).** O proprietário aprovou Método pela IM07-128 e Estúdio e Contato após revisão conjunta a 1440, 390 e 320 px. Hero, Manifesto e Projetos já tinham aprovação na revisão anterior. A implementação e as evidências estão no [registro de execução](../../docs/deliverables/stage-07-implementation/execucao-07.4.md). Decisões IM07-128 a IM07-131 no commit documental `135a388`. O commit de implementação foi autorizado pelo proprietário.

**07.5 — em revisão visual.** Formulário de demonstração implementado em `codex/07.5-formulario`, a partir de `e4ae8ad`. Tipologias, prazos e textos aprovados pelo proprietário. Ver [registro da execução](../../docs/deliverables/stage-07-implementation/execucao-07.5.md).

**07.6 — implementado em `codex/07.6-motion`.** O proprietário autorizou GSAP e ScrollTrigger, o commit e a integração à prévia com `noindex` (IM07-131). GSAP 3.15.1 e os plugins usados são carregados sob demanda para os reveals de Manifesto, Projetos, galeria e Método. G-05 usa a View Transitions API pelo App Router para a ida da capa, com retorno sem animação. O menu abre e fecha por opacidade. A frase e o link do Hero continuam totalmente opacos desde o primeiro quadro, com deslocamento de entrada em tela larga com ponteiro fino. Lint, tipos, formatação, build, 342 testes unitários e 94 E2E passaram. A auditoria npm não encontrou vulnerabilidades conhecidas.

**07.7 — implementado em `codex/07.7-3d`, a partir de `ba81a8a`.** Three.js e tipos 0.187.0 e React Three Fiber 9.8.2 foram instalados com a idade mínima de 1.440 minutos em modo estrito, sem exceções. O Método recebe a cena procedural, pôster responsivo e controle de pausa com estado em memória. O build de produção serviu 0 KB de 3D inicialmente e até 187,1 KB em gzip e 155,2 KB em Brotli para os scripts sob demanda observados após o GSAP. O proprietário autorizou o commit e a integração na prévia com `noindex`.

**Página de projeto — revisão aprovada em 28/12/2026 (IM07-132).** Integrada à `main` no commit `e321fc0`, pelo [PR 1](https://github.com/jhonWesleyy/studio-arch/pull/1), e publicada na prévia com `noindex`.

**Prévia pública na Vercel desde 19/12/2026 (IM07-127).** `https://studio-arch-two.vercel.app`, com `noindex`. O proprietário autorizou as imagens conceituais para uso na prévia pela IM07-130. A publicação definitiva segue condicionada à liberação de uso, ao domínio e às demais pendências do `content:check`. A conferência com leitor de tela e aparelho físico fica para a Etapa 09 (IM07-129).

<details>
<summary>Histórico do 07.4 até a prévia da Vercel em 19/12/2026</summary>

**Etapa 07 — Frontend Implementation:** em andamento desde 2026-12-10. **07.3b concluído em 2026-12-17** com aprovação do usuário na branch `codex/07.3b-imagens`. Decisões IM07-61 a IM07-84 em `7ebabe9`, código em `babeb69`. O plano está na versão 0.10. O 07.4 inclui a implementação das seis seções e a definição dos quatro projetos conceituais.

**Registro de 19/12/2026.** Fases 1A a 1D concluídas. Fase 1A concluída e aprovada em 17/12/2026. Decisões 01 a 57 no briefing, complementos IM07-85 a IM07-100 e correção da IM07-87. Estratégia do portfólio aprovada (IM07-101). Mata e Cidade aprovados na Rodada 02 (IM07-102). Litoral e Campo aprovados na Rodada 03 (IM07-103). As quatro fichas estão aprovadas. Curadoria e produção progressiva aprovadas na Rodada 04 (IM07-104). Fase 1B concluída e aprovada em 17/12/2026 (IM07-105). Fase 1C, estratégia aprovada na Rodada 01 (IM07-106). Linguagem fotográfica aprovada na Rodada 02 (IM07-107). Configurações das quatro casas, plano de 24 câmeras e seis verificações aprovados na Rodada 03 (IM07-108). Rodada 04 aprovada (IM07-109). Ambiente externo criado e piloto da Mata executado. Rodada 05 aprovada (IM07-110). Mata G01 aprovada e 01.01 G01/C01 mantida para revisão conjunta. Primeira passagem concluída. Rodada 06 aprovada (IM07-111). Quatro geometrias preliminares G01 aprovadas e segunda passagem executada. Quinze representações geradas. Rodada 07 aprovada (IM07-112). Seis perspectivas validadas. Quatro referências fotorrealistas R01 produzidas. Rodada 08 aprovada (IM07-113). Quatro referências R01 e identidade visual conjunta aprovadas. Ciclo 2 iniciado pela Mata. Rodada 09 aprovada (IM07-114). Continuidade da Mata aprovada. Rodada 10 registrada (IM07-115). Rodada 11 aprovada (IM07-116). Condição da Cidade encerrada e continuidade do Litoral aprovada. Rodada 12 aprovada (IM07-117). Continuidade do Campo aprovada e mínimo visual de C-20 atingido. Rodada 13 aprovada (IM07-118). Continuidade e sequência editorial das seis vistas da Mata aprovadas. Rodada 14 aprovada (IM07-119). Continuidade e sequência editorial das seis vistas da Cidade aprovadas. Rodada 15 aprovada (IM07-120). Continuidade e sequência editorial das seis vistas do Litoral aprovadas. Rodada 16 aprovada (IM07-121). As quatro sequências e as 24 vistas têm aprovação visual. Rodada 17 registrada (IM07-122). As 24 visualizações conceituais foram mantidas. Ordem, quatro capas e Hero 01.03 aprovados (IM07-123). Rodada 19 aprovada (IM07-124). Auditoria da Rodada 20 concluída em 18/12/2026. Curadoria encerrada com 24 vistas, cinco recortes sociais e uma maquete. Fase 1C registrada em `ba23f03`. Fase 1D concluída e aprovada em 18/12/2026 (IM07-125 e IM07-126). Fase 2 em execução local na main, a partir de `6e75264`. Blocos A e B implementados. Verificações automatizadas do Bloco C aprovadas em três ciclos consecutivos. [Evidências e limites](../../docs/deliverables/stage-07-implementation/execucao-07.4.md). Revisão visual de 19/12/2026 em [passagem para o Claude Code](../handoff/CONTINUAR-07.4-METODO.md). Hero, Manifesto e Projetos aprovados pelo proprietário, sem sublinhado permanente nos títulos de Projetos. Seis refinamentos de Método autorizados e aplicados. Resultado visual do Método ainda aguarda avaliação do proprietário. Pendentes a conferência com leitor de tela e a revisão das seções seguintes. Titularidade, créditos, autorização de publicação e aceite do incremento pendentes. **Prévia pública na Vercel desde 19/12/2026 (IM07-127):** `https://studio-arch-two.vercel.app`, com `noindex`; não é a publicação da Etapa 10.

</details>

<details>
<summary>Histórico da Etapa 07 até o sistema da marca (07.3a)</summary>

**Etapa 07 — Frontend Implementation:** Em andamento desde 2026-12-10. Plano em `docs/deliverables/stage-07-implementation/implementation-plan.md` (versão 0.8); decisões IM07-01 a IM07-60 (com os complementos da IM07-48, da IM07-49 e da IM07-60 e a correção da IM07-54), TC-04 e TC-05 aprovadas (não são o aceite do gate). **Incremento 07.0 (fundação) concluído em 2026-12-10**, commit `090f3ca`. **Incremento 07.1 (tokens em CSS e ponte tipada) concluído em 2026-12-11**, commit `40450aa`. **Incremento 07.2 (componentes do Design System) concluído em 2026-12-12**, commit `f04ade9`. **Incremento 07.3 (layout, rotas, navegação no cliente e SEO) concluído em 2026-12-16**, commits `39aed34`, `8741583` e `543e0d6`, aprovados pelo usuário; navegação interna sem recarga comprovada em teste, inclusive na volta pelo histórico (3D06-09). Renomeação para "Studio Arch" concluída em 2026-12-16 (IM07-59): nome real do escritório, commits `1551b2e`, `d783282` e o do registro. Atualização de segurança do Next para 16.5.2 em 2026-12-16, commit `dd34052`. **Incremento 07.3a (sistema da marca) concluído em 2026-12-17** (IM07-60 e complemento; fecha o C-03), aprovado pelo usuário depois da conferência no navegador; commits `3784fe3` (registro da decisão), `5e91992` (código) e o do registro. Logo do cabeçalho com 24 px de altura abaixo de `breakpoint.sm` e 32 px a partir dele: a 320 px, os 32 px não cabiam com o "Menu" (a logo era espremida para 22 px). Próximo: Incremento 07.4 (seções em Server Components com conteúdo provisório), em sessão nova.  

</details>

**Gate da Etapa 07 ("Build estável"):** Não avaliado. Interpretação aprovada em IM07-01.

**Etapa 08 — diagnóstico em `codex/08-performance`.** Medições locais de LCP, CLS, INP e cadência de quadros com rolagem até o Método. Auditoria Lighthouse e comparação WebP/AVIF concluídas em laboratório. A entrega segue em WebP. O preload prioritário e as novas larguras da capa reduziram o LCP mediano da ficha de 2.781 para 2.329 ms em mobile e de 825 para 684 ms em desktop. O proprietário autorizou o commit e a integração à prévia com `noindex`. [Medição do Método](../../docs/deliverables/stage-08-performance/baseline-method.md) · [Auditoria e comparação](../../docs/deliverables/stage-08-performance/lighthouse-and-image-formats.md).

## Evidência

- **Revisão de 2026-12-17 (07.3b).** O Design System 1.4 (§17.2) e a arquitetura de UX 1.4 (§§9.3 e 10) complementam as versões anteriores abaixo. O plano de implementação 0.10 registra a conclusão no histórico da seção 13. Os três ciclos consecutivos da verificação padrão passaram, cada um com 320 testes unitários e 64 de ponta a ponta.
- Entregável `docs/deliverables/stage-01-architecture/architecture-base.md` na versão 1.0: política de versões, fronteiras de motion e 3D, detalhes da árvore, estrutura do Design System, convenções de código (incluindo erros e testes), grafo de dependências com `app/` como raiz de composição, contrato de configuração e decisões adiadas. Aceite na seção 10.
- Entregável da Etapa 02 em `docs/deliverables/stage-02-design-tokens/design-tokens.md`, versão 1.3: sistema de tokens aprovado pelo usuário no gate G2, com os acréscimos TC-01 e TC-02 aprovados em 2026-11-14, TC-04 aprovado em 2026-12-11 e TC-05 aprovado em 2026-12-12 (seção 16); materializado em CSS na Etapa 07 (Incremento 07.1).
- Entregável da Etapa 03 em `docs/deliverables/stage-03-design-system/design-system.md`, versão 1.3: Design System aprovado pelo usuário no gate G3 (2026-11-14), com decisões DS03-01 a DS03-04, TC-01 e TC-02. Aceite na seção 16. Acréscimo de 2026-11-30 (G4, seção 17): `SkipLink` e `Radio` confirmados; `IconButton` e `Checkbox` retirados; TC-03 não criado. Acréscimo de 2026-12-12 (IM07-36, seção 17): o anel de foco segue o raio do controle. Acréscimo de 2026-12-16 (IM07-60, seção 17.1): sistema da marca. Componentes React e CSS continuam adiados para a Etapa 07.
- Entregável da Etapa 04 em `docs/deliverables/stage-04-ux-architecture/ux-architecture.md`, versão 1.3: arquitetura de UX aprovada pelo usuário no gate G4 (2026-11-30), com decisões UX04-01 a UX04-15 e revisão de coerência (seção 15.1). Aceite na seção 18. Versão 1.2 (2026-12-16, IM07-59): nome do escritório nas seções 1 e 9.1 e C-01 dividido em C-01a (nome, resolvido) e C-01b (descritor, pendente) na seção 10. Versão 1.3 (2026-12-16, IM07-60): C-03 (logotipo/marca) resolvido, por acréscimo, nas seções 9.1 e 10.
- Entregável da Etapa 05 em `docs/deliverables/stage-05-motion-architecture/motion-architecture.md`, versão 1.0: especificação de motion aprovada pelo usuário no gate G5 (2026-12-04), com decisões MO05-B e MO05-01 a MO05-07, revisão de custo de carregamento (seção 14.1) e revisão de coerência (seção 14.2). Aceite na seção 17. Nenhum token novo nem ADR novo; código e CSS continuam adiados para a Etapa 07.
- Entregável da Etapa 06 em `docs/deliverables/stage-06-3d-architecture/3d-architecture.md`, versão 1.0: arquitetura 3D aprovada pelo usuário no gate G6 (2026-12-10), aceito com quatro condições. Inclui IN-01 a IN-04, 3D06-B (G-02 descartado; G-08 adotado com rolagem; volume abstrato; canvas local), 3D06-01 a 3D06-09, 3D06-08.1 e complemento, UXA-01 e UXA-01.1. Revisões nas seções 16.1 a 16.6 (agentes 06 e 07, revisão de acessibilidade independente e conferência das correções). Aceite na seção 19. Nenhum token novo nem ADR novo. `ux-architecture.md` passou à versão 1.1 só com uma nota de remissão na seção 7.5.
- Decisões de especificação D1–D18 e P10–P12 validadas pelo usuário em 2026-11-13.
- ADR-001 a ADR-015 em `docs/adr/`, validados formalmente pelo usuário em 2026-11-13 (registros V1 a V3).
- Não conformidades NC-1 a NC-3 resolvidas; os critérios de aceite da Etapa 01 em `claude/governance/ACCEPTANCE_CRITERIA.md` foram atendidos.

## Ressalvas que seguem para outras etapas

- **R-4:** parte da Etapa 05 encerrada no G5 (carregamento sob demanda do GSAP definido em `motion-architecture.md`, seção 9; MO05-07). Seguem para a Etapa 08: "Partial Hydration" e "Streaming".
- **R-5:** posição da Etapa 05 registrada (`motion-architecture.md`, seção 11); viabilidade confirmada na Etapa 06 (`3d-architecture.md`, seção 9). **Encerrada no G6** (2026-12-10).
- **R-6:** **encerrada em 2026-12-10** pela IM07-06 (`skipLibCheck: true`, sem ADR; atrito de tipos 3D resolvido com adaptadores dentro de `three/`).
- **R-3:** URL base tratada pela IM07-05 (valor provisório com `noindex` no build; URL real verificada antes do deploy). Domínio continua pendente para a Etapa 10.

## O que segue da Etapa 06 (registro G6)

- **Condições do aceite:**
  1. Orçamento especificado e revisado, mas não medido: validação na Etapa 08.
  2. O G-08 só vale com C-11 de três etapas ou mais; senão, volta ao usuário.
  3. Revisões só por leitura; correções das versões 0.8 e 0.9 sem conferência independente; verificação real na Etapa 09.
  4. Navegação interna no cliente é requisito da Etapa 07 (3D06-09); se não puder ser cumprida, volta ao usuário antes da implementação do controle. *Comprovada em teste no Incremento 07.3 (IM07-54, com correção); o teste segue na suíte até o controle do 07.7.*
- **Etapa 07:**
  - navegação no cliente com `<Link>`, sem forçar recarga;
  - teto de 220 KB com as versões reais;
  - medição da altura real da linha do controle (N-3);
  - observação dos 48 px;
  - implementação das seções 4 a 13 e da linha 07 da seção 14 do entregável.
- **Etapa 08:** medição do orçamento com rolagem real (seção 11.3).
- **Etapa 09:** critérios da seção 14.1 (1 a 17).
- **Conteúdo:** C-11 (condição 2).
- **Riscos aceitos com o gate:** os riscos 1 a 11 da seção 17 do entregável.

## O que segue da Etapa 05 (registro G5)

- **Etapa 06:** *atendido no G6.* Posição sobre R-5 (`motion-architecture.md`, seção 11); ganchos G-02 (Hero, presença espacial) e G-08 (Method, opção de baixa prioridade); sem pinning, sem GSAP na primeira tela, reduced motion e telas pequenas conforme a seção 11. TC-03 só volta com nova proposta TC se a Etapa 06 propuser texto sobre imagem.
- **Etapa 07:** condição de MO05-01 (View Transitions API só com suporte estável do framework; senão corte seco, sem nova decisão); observações P-2, P-3, O-2 e O-3.
- **Etapa 08:** condição de MO05-04 (se a entrada da frase do Hero afetar o LCP, só deslocamento, sem nova decisão); observação P-4.
- **Etapa 09:** testes da seção 13 do entregável (sem JavaScript, reduced motion, telas pequenas, teclado, volta com rolagem restaurada, âncoras e foco sob o cabeçalho).
- **Riscos aceitos com o gate:** os oito da seção 17 do entregável.

## O que segue da Etapa 04 (registro G4)

- **Etapa 05:** ganchos de motion da seção 14 do entregável. *Atendido no G5.*
- **Etapa 07:** observação O-1 (confirmação de sucesso em H3); requisitos do formulário (seção 8.5); rotas, metadados e dados estruturados (seções 4 e 11).
- **Etapa 10:** indicadores de UX04-15, sem meta numérica.
- **Conteúdo do escritório:** requisitos C-01 a C-22 abertos, exceto o C-01a (nome), resolvido pela IM07-59, e o C-03 (logotipo/marca), resolvido pela IM07-60; P1 (C-01 a C-09) bloqueia a implementação com conteúdo real e a publicação.
- **Revisão do conteúdo em 2026-12-17 (IM07-61, IM07-63, IM07-66 e IM07-81).** Studio Arch é a marca definitiva de um escritório fictício. O proprietário pode aprovar conteúdo conceitual como definitivo. O C-20 exige pelo menos quatro imagens distintas por projeto, incluindo a capa, com objetivo editorial de seis. Faltam os arquivos e a conferência do acervo. As demais pendências de publicação continuam em acompanhamento.
- **Riscos aceitos com o gate:** jornadas não validadas com usuários; conteúdo real inexistente; estrutura do Method não confirmada; privacidade sem parecer jurídico; domínio indefinido (R-3).

## Limites

- **Desde o Incremento 07.0:** repositório Git local (branch `main`, sem remoto), `package.json` com `pnpm-lock.yaml`, configurações executáveis (TypeScript, ESLint, Prettier, Next.js, PostCSS), hooks (Husky e lint-staged) e a árvore `src/` documentada, com `app/` mínimo e as demais pastas ainda vazias.
- **Desde o Incremento 07.1:** tokens da Etapa 02 (1.2) materializados em CSS em `src/styles/tokens/`, fontes locais, ponte tipada em `src/lib/design-tokens/`, detecção de reduced motion em `src/lib/accessibility/`, Vitest e regra local de tokens no ESLint.
- **Desde o Incremento 07.2:** componentes `Button`, `Link` e `SkipLink` em `src/components/primitives/` e `Container`, `Section` e `Grid` em `src/components/layout/`, com testes de componente e axe (jsdom, Testing Library); utilitários e variantes em `src/styles/utilities.css`; token TC-05; fronteira interna de `components/` no ESLint; Tailwind lendo só `src/`, com teste do CSS gerado; `next dev` sem `AGENTS.md`. Os componentes ainda não são usados por nenhuma página.
- **Desde o Incremento 07.3:**
  - **Rotas:** `/`, `/projetos/[slug]` (dois projetos provisórios; slug desconhecido vira 404), `/privacidade`, 404, `error` e `global-error`.
  - **Layout:** SkipLink, cabeçalho persistente com estado "topo"/"discreto", menu de telas pequenas em `<dialog>` com fallback sem JavaScript e rodapé, compostos em `src/app/_components/` com os componentes do 07.2.
  - **Motion:** primeiro código em `src/motion/`, só o provider do cabeçalho em `motion/providers/`, sem GSAP; fronteira `app/` → só `motion/providers/`.
  - **SEO:** metadados por página, canônicas, OpenGraph, Twitter Cards, sitemap, `robots.txt` sem `Disallow`, `noindex` (meta e `X-Robots-Tag`) enquanto a URL ou o conteúdo forem provisórios, JSON-LD com serialização segura.
  - **Ambiente:** `NEXT_PUBLIC_SITE_URL` validada com Zod no build (`src/lib/env/`); `.env.development` e `.env.production` versionados só com `NEXT_PUBLIC_*`; URL provisória `https://studio-arch.invalid` (grafia da IM07-59).
  - **Testes de ponta a ponta:** Playwright com axe em `tests/`, contra o build de produção (`pnpm test:e2e`): suíte no Chromium headless shell; testes de foco sob o cabeçalho também no WebKit 27.2. Navegadores no cache do Playwright (`~/Library/Caches/ms-playwright`, fora do Git, exceção aprovada).
  - **Conteúdo:** só o mínimo provisório (nome "Studio Arch", real pela IM07-59, com o objeto ainda `provisorio: true`; dois projetos, seções da principal só com `id` e H2), com `provisorio: true` e marcadores `[CONTEÚDO: …]` visíveis.
- **Limites do 07.3:**
  - o Tab no `<dialog>` modal inclui a interface do navegador;
  - foco sob o cabeçalho comprovado no WebKit 27.2 do Playwright (motor do Safari, macOS); Safari no iOS e no macOS reais continuam na Etapa 09;
  - resto da suíte só no Chromium;
  - o caso indexável só tem testes unitários, porque não há build indexável sem conteúdo real;
  - `error` e `global-error` só testados por renderização;
  - sem imagem de compartilhamento (C-15);
  - o tipo `Organization` será revisto com o conteúdo real (`LocalBusiness`, se houver endereço, C-19).
- **Desde o Incremento 07.3a (IM07-60):** os 6 SVGs da marca em `public/brand/` e o favicon `src/app/icon.svg`, cópias sem edição dos arquivos aprovados (`docs/deliverables/stage-07-implementation/marca/`), únicas exceções à cor literal, com teste das cores contra `primitive.css` (`src/styles/tokens/brand-assets.test.ts`); `icon.svg` fora da detecção de classes do Tailwind (complemento da IM07-60). Cabeçalho com a logo principal por `next/image`, com link para `/` (24 px de altura abaixo de `breakpoint.sm`, 32 px a partir dele, `h-20` mantido); rodapé com a secundária inversa a 64 px, sem link. Testes unitários do cabeçalho e do rodapé e `tests/marca.spec.ts` (arquivos servidos, favicon, 1280, 390 e 320 px).
- **Limites do 07.3a:** favicon fiel ao símbolo, só a silhueta legível a 16 px e traço escuro quase invisível em abas escuras; versão para tamanhos pequenos e `apple-icon` (PNG) pendentes (aba Design, com nova aprovação).
- **Desde o 07.3b.** As duas rotas provisórias usam `ProjectCover` e `ProjectGallery` de `src/features/projects/components/`. Cada página reserva uma capa e três posições na galeria. O rodapé identifica o portfólio conceitual. O site mantém `noindex` e o cartão `summary` enquanto faltam os conteúdos e a imagem social.
- **Limites do 07.3b.** Não há imagens de arquitetura aprovadas no repositório. As reservas não contam para o C-20. Os testes de carregamento e falha usaram dados de teste. Continuam pendentes as seções completas, o formulário, o Motion narrativo, o 3D e a medição de desempenho com o acervo definitivo.

<details>
<summary>Limite anterior à primeira composição em src/features/projects/</summary>

- **Ainda não existem:** as seis seções com conteúdo e as features (`src/features/`), o formulário de contato, código de motion além do provider do cabeçalho (GSAP) e de 3D (`src/three/`).

</details>

## Memória do projeto

Fatos duráveis que não mudam a cada sessão (antes em `claude/memory/PROJECT_MEMORY.md`):

- O roadmap anterior declarava a Etapa 01 concluída sem evidência suficiente. A conclusão só passou a valer com o aceite registrado em 2026-11-13.
- O usuário é o aprovador dos gates. Validação de especificação não é aceite do gate.
- ADR-001 a ADR-015 estão validados. Um ADR validado não é reescrito: mudança de decisão gera um ADR novo que o substitui.
- A estrutura do Design System (níveis de tokens, camadas de componentes, ponte de tokens) está definida desde a Etapa 01 (D18, ADR-015); os valores são da Etapa 02.
- Código, configurações executáveis, Git e hooks pertencem à Etapa 07.
- Em 2026-11-13 o workspace foi reorganizado (decisões O1–O5): definição dos agentes somente em `docs/agents/`, estado somente neste arquivo, templates reutilizáveis em `docs/templates/` e raiz reservada para a aplicação da Etapa 07.
