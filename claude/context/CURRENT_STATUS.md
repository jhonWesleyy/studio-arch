# Estado atual

Este é o único documento que declara o estado vigente das etapas e dos gates. Os demais apontam para cá. Em status de aprovação, prevalece `claude/governance/APPROVED_DECISIONS.md`.

**Atualizado em:** 2026-12-12  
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
**Etapa 07 — Frontend Implementation:** Em andamento desde 2026-12-10. Plano em `docs/deliverables/stage-07-implementation/implementation-plan.md` (versão 0.4); decisões IM07-01 a IM07-45, TC-04 e TC-05 aprovadas (não são o aceite do gate). **Incremento 07.0 (fundação) concluído em 2026-12-10**, commit `090f3ca`. **Incremento 07.1 (tokens em CSS e ponte tipada) concluído em 2026-12-11**, commit `40450aa`. **Incremento 07.2 (componentes do Design System) concluído em 2026-12-12**, commit `f04ade9`, aprovados pelo usuário. Próximo: Incremento 07.3 (layout, rotas, navegação no cliente e SEO), em sessão nova.  
**Gate da Etapa 07 ("Build estável"):** Não avaliado. Interpretação aprovada em IM07-01.

## Evidência

- Entregável `docs/deliverables/stage-01-architecture/architecture-base.md` na versão 1.0: política de versões, fronteiras de motion e 3D, detalhes da árvore, estrutura do Design System, convenções de código (incluindo erros e testes), grafo de dependências com `app/` como raiz de composição, contrato de configuração e decisões adiadas. Aceite na seção 10.
- Entregável da Etapa 02 em `docs/deliverables/stage-02-design-tokens/design-tokens.md`, versão 1.3: sistema de tokens aprovado pelo usuário no gate G2, com os acréscimos TC-01 e TC-02 aprovados em 2026-11-14, TC-04 aprovado em 2026-12-11 e TC-05 aprovado em 2026-12-12 (seção 16); materializado em CSS na Etapa 07 (Incremento 07.1).
- Entregável da Etapa 03 em `docs/deliverables/stage-03-design-system/design-system.md`, versão 1.2: Design System aprovado pelo usuário no gate G3 (2026-11-14), com decisões DS03-01 a DS03-04, TC-01 e TC-02. Aceite na seção 16. Acréscimo de 2026-11-30 (G4, seção 17): `SkipLink` e `Radio` confirmados; `IconButton` e `Checkbox` retirados; TC-03 não criado. Acréscimo de 2026-12-12 (IM07-36, seção 17): o anel de foco segue o raio do controle. Componentes React e CSS continuam adiados para a Etapa 07.
- Entregável da Etapa 04 em `docs/deliverables/stage-04-ux-architecture/ux-architecture.md`, versão 1.0: arquitetura de UX aprovada pelo usuário no gate G4 (2026-11-30), com decisões UX04-01 a UX04-15 e revisão de coerência (seção 15.1). Aceite na seção 18.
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
  4. Navegação interna no cliente é requisito da Etapa 07 (3D06-09); se não puder ser cumprida, volta ao usuário antes da implementação do controle.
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
- **Conteúdo do escritório:** requisitos C-01 a C-22 abertos; P1 (C-01 a C-09) bloqueia a implementação com conteúdo real e a publicação.
- **Riscos aceitos com o gate:** jornadas não validadas com usuários; conteúdo real inexistente; estrutura do Method não confirmada; privacidade sem parecer jurídico; domínio indefinido (R-3).

## Limites

- **Desde o Incremento 07.0:** repositório Git local (branch `main`, sem remoto), `package.json` com `pnpm-lock.yaml`, configurações executáveis (TypeScript, ESLint, Prettier, Next.js, PostCSS), hooks (Husky e lint-staged) e a árvore `src/` documentada, com `app/` mínimo e as demais pastas ainda vazias.
- **Desde o Incremento 07.1:** tokens da Etapa 02 (1.2) materializados em CSS em `src/styles/tokens/`, fontes locais, ponte tipada em `src/lib/design-tokens/`, detecção de reduced motion em `src/lib/accessibility/`, Vitest e regra local de tokens no ESLint.
- **Desde o Incremento 07.2:** componentes `Button`, `Link` e `SkipLink` em `src/components/primitives/` e `Container`, `Section` e `Grid` em `src/components/layout/`, com testes de componente e axe (jsdom, Testing Library); utilitários e variantes em `src/styles/utilities.css`; token TC-05; fronteira interna de `components/` no ESLint; Tailwind lendo só `src/`, com teste do CSS gerado; `next dev` sem `AGENTS.md`. Os componentes ainda não são usados por nenhuma página.
- **Ainda não existem:** layout com cabeçalho e rodapé, rotas além de `/`, SEO, seções e features, código de motion (`src/motion/`) e de 3D (`src/three/`).

## Memória do projeto

Fatos duráveis que não mudam a cada sessão (antes em `claude/memory/PROJECT_MEMORY.md`):

- O roadmap anterior declarava a Etapa 01 concluída sem evidência suficiente. A conclusão só passou a valer com o aceite registrado em 2026-11-13.
- O usuário é o aprovador dos gates. Validação de especificação não é aceite do gate.
- ADR-001 a ADR-015 estão validados. Um ADR validado não é reescrito: mudança de decisão gera um ADR novo que o substitui.
- A estrutura do Design System (níveis de tokens, camadas de componentes, ponte de tokens) está definida desde a Etapa 01 (D18, ADR-015); os valores são da Etapa 02.
- Código, configurações executáveis, Git e hooks pertencem à Etapa 07.
- Em 2026-11-13 o workspace foi reorganizado (decisões O1–O5): definição dos agentes somente em `docs/agents/`, estado somente neste arquivo, templates reutilizáveis em `docs/templates/` e raiz reservada para a aplicação da Etapa 07.
