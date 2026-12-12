# Próximas ações

**Atualizado em:** 2026-12-11 (Incremento 07.1 concluído)

0. **Etapa 07 em andamento.** Plano: `docs/deliverables/stage-07-implementation/implementation-plan.md` 0.3; decisões IM07-01 a IM07-32 e TC-04. **07.0 concluído** (commit `090f3ca`); **07.1 concluído** (commit `40450aa`).
   - **Próximo: Incremento 07.2 — componentes do Design System, em sessão nova.** Entradas: `design-system.md` 1.1; DS03-01 a 04; D16; IM07-07; tokens do 07.1 (`src/styles/tokens/`, convenção IM07-21). Saída: `Button`, `Link`, `SkipLink`, `Container`, `Section`, `Grid` com testes de componente e axe verdes (plano, seções 3 e 4).
   - **Levar para o 07.2:** teste do `usePrefersReducedMotion` montado no cliente, com mudança da preferência durante a visita (pendência do 07.1: sem DOM, só o valor do servidor foi testado); instalar Testing Library e o ambiente DOM com aprovação do usuário (IM07-07); `@utility` do anel de foco (`--focus-ring-width`, `--focus-ring-offset`) e das colunas da grade (`--layout-grid-columns-*`) (IM07-24); camadas internas de `components/` na regra de fronteira antes do primeiro componente (IM07-10).
   - **No começo do 07.2:** carregar o nvm no shell (`node -v` = 26.15.0); revisar se o `eslint-config-next` já aceita o ESLint 10 (migração só com aprovação); usar os scripts do `package.json` (telemetria desligada) ou `NEXT_TELEMETRY_DISABLED=1` em comandos avulsos do Next.
   - Regras de tokens ativas (IM07-27): classes só com tokens (sem `[…]`, `(…)`, números fora da escala `space.*`, frações nem classes montadas dinamicamente); primitivos e cores literais só em `src/styles/tokens/`. Limitações em `implementation-plan.md` §5. Um auxiliar de classes novo entra em `CLASS_HELPERS` do `eslint.config.mjs`.
   - Regra de fronteira a completar antes do primeiro código de cada camada: entradas públicas de `motion/` e `three/`, camadas internas de `components/`, GSAP e Three.js (IM07-10).
   - Pendências registradas: provedor de e-mail (usuário, antes da Etapa 10; IM07-09); plataforma de CI (Etapa 10; IM07-18); URL real e `content:check` antes do deploy (IM07-03, IM07-05).
1. Etapa 07 — requisitos herdados (detalhados por incremento no plano, seção 4).
   Pendências da Etapa 07 vindas da Etapa 06 (`3d-architecture.md` 1.0, seções 14 e 19):
   - **navegação no cliente com `<Link>`:** todos os links internos, sem forçar recarga, inclusive na volta pelo histórico (3D06-09). Se não puder ser cumprida, a decisão volta ao usuário antes da implementação do controle "Parar animação" (condição 4 do G6);
   - **teto de 220 KB** do pacote 3D com as versões reais. Se for ultrapassado, volta ao usuário;
   - **medição da altura real da linha do controle** em qualquer tamanho de texto, fora do foco e da leitura enquanto o controle está inativo (N-3);
   - **observação dos 48 px:** verificar se a linha pode deixar de ser reservada quando a falta de cena elegível já é conhecida no carregamento;
   - **resolução do C-11:** o G-08 só vale com três etapas ou mais no método; senão, volta ao usuário (condição 2 do G6).
   Também: implementar as seções 4 a 13 do entregável e o passo de foco da UXA-01/UXA-01.1 (nota em `ux-architecture.md` §7.5).
2. Requisitos de conteúdo ainda abertos (seção 10 do entregável da Etapa 04), a fornecer pelo escritório:
   - **P1** (bloqueiam a implementação com conteúdo real e a publicação): C-01 nome e descritor de atividade; C-02 frase de posicionamento; C-03 logotipo/marca; C-04 projetos selecionados (4 a 8) com ficha; C-05 fotografias com direito de uso e crédito; C-06 textos dos projetos; C-07 tipologias atendidas; C-08 e-mail e WhatsApp; C-09 política de privacidade revisada.
   - **P2** (antes do lançamento): C-10 manifesto; C-11 etapas reais do método (define também o número de etapas do escalonamento de MO05-06); C-12 texto institucional; C-13 faixas de prazo e investimento; C-14 prazo de retorno; C-15 descrição para buscadores e imagem de compartilhamento; C-16 imagem do Hero; C-20 mínimo de imagens por projeto.
   - **P3** (opcionais): C-17 pessoas; C-18 reconhecimentos; C-19 endereço, redes e dados legais; C-21 imagem do estúdio; C-22 frase do rodapé.
   - Requisitos novos da Etapa 05: nenhum.
   - Requisitos novos da Etapa 06: nenhum (volume abstrato, 3D06-B). O C-11 define o número de estados da cena do Method e condiciona o G-08: com menos de três etapas, a decisão volta ao usuário.
3. Para a Etapa 07: observação O-1 da revisão da Etapa 04 (confirmação de sucesso do formulário em H3) e requisitos do formulário da seção 8.5. Da Etapa 05 (seção 13 do entregável): condição de MO05-01 (suporte estável do framework à View Transitions API, senão corte seco) e observações P-2, P-3, O-2 e O-3.
4. Para a Etapa 08: condição de MO05-04 (impacto da entrada da frase do Hero no LCP, senão só deslocamento) e observação P-4 da Etapa 05. Da Etapa 06: medir o orçamento da seção 11 de `3d-architecture.md` com rolagem real, inclusive a expectativa de nenhum impacto no LCP inicial (condição 1 do G6).
5. Para a Etapa 09: executar os testes e verificações de motion definidos em `docs/deliverables/stage-05-motion-architecture/motion-architecture.md`, seção 13, além dos testes da arquitetura na seção 5.7 de `architecture-base.md` e dos critérios 1 a 17 da seção 14.1 de `3d-architecture.md` (WCAG 2.2.2, 2.3.1, teclado, zoom, leitores de tela; condição 3 do G6).
6. Para a Etapa 10: acompanhar os indicadores UX04-15 (seção 13 da UX), sem meta numérica aprovada; esclarecer o significado de "Backup", ainda em aberto desde a revisão das definições dos agentes de 2026-12-04.

Ressalvas da Etapa 01 que seguem para outras etapas (seção 9.3 do entregável):

- **R-4:** parte da Etapa 05 encerrada no G5; esclarecer "Partial Hydration" e "Streaming" na Etapa 08.
- **R-5:** encerrada no G6 (2026-12-10); viabilidade confirmada em `3d-architecture.md`, seção 9, sob a interpretação IN-01.
- **R-6:** encerrada em 2026-12-10 (IM07-06).
- **R-3:** URL provisória com `noindex` no build (IM07-05); domínio real a definir antes do deploy (Etapa 10).

Prompts executados e arquivados (somente referência): `docs/archive/prompt-finalizacao-etapa-01.md`; `docs/archive/prompt-etapa-04.md`; `docs/archive/prompt-etapa-05.md`.
