# Próximas ações

[Estado vigente da Etapa 07](../context/CURRENT_STATUS.md) · [Registro da execução do 07.5](../../docs/deliverables/stage-07-implementation/execucao-07.5.md)

**07.7:** executar os critérios manuais da arquitetura 3D na Etapa 09.

**Página de projeto (IM07-132):** integrada à `main`. Restam duas decisões do proprietário:

- **Itálico só onde é usado (recomendação).** Declarar o itálico como fonte separada, com `preload: false`. Em teste local descartável, a página de projeto deixou de baixar os cerca de 50 KB e a principal continuou a recebê-los. A frase do Manifesto pode aparecer por um instante na fonte substituta. Cria uma variável de fonte e exige proposta de token (TC).
- **Crédito nas capas de “Outros projetos”.** A seleção da página principal mostra “Studio Arch — visualização conceitual” nas mesmas capas (IM07-130), e o bloco final não. Decidir se o aviso no topo da página basta.

**Etapa 08:** partir do [diagnóstico do Método](../../docs/deliverables/stage-08-performance/baseline-method.md) e da [auditoria Lighthouse e comparação de formatos](../../docs/deliverables/stage-08-performance/lighthouse-and-image-formats.md). O G7 segue sem aceite. Restam a medição no dispositivo de referência e a avaliação de streaming e hidratação. A configuração de entrega segue em WebP até decisão do proprietário.

0. Conferir o Motion na prévia com `noindex`. O formulário 07.5 foi registrado no commit `952eab8` e ainda tem revisão visual pendente.
1. Conferir a revisão visual de Contato a 1440, 390 e 320 px. Não criar novo commit sem autorização expressa do proprietário, com os hooks normais.
2. Antes de qualquer commit, conferir se a autoria e o committer usam o e-mail global `86580395+jhonWesleyy@users.noreply.github.com`, conforme instrução do proprietário.

- Na Etapa 09, conferir o site com leitor de tela e em aparelho físico (IM07-129).
- Antes da publicação definitiva, resolver as pendências do `content:check`, incluindo a liberação de uso das imagens, o nome profissional, o LinkedIn, o destino do crédito, a política e o domínio. Manter o `noindex` e os marcadores enquanto houver pendências.
- A auditoria do repositório público foi registrada na execução do 07.4. A recomendação é manter os registros técnicos, substituir caminhos locais por relativos e atualizar o README como estudo de caso.

<details>
<summary>Planejamento anterior à implementação do 07.3b</summary>

**Revisão vigente de 2026-12-17 — plano 0.9, IM07-61 a IM07-84.** O próximo incremento é o **07.3b — Infraestrutura e conteúdo visual de arquitetura**. A implementação aguarda a aprovação do diff de registro e a autorização do commit documental separado.

- **07.3b.** Manter os dois projetos e slugs provisórios. Usar arquivos fornecidos pelo proprietário, com origem e aprovação registradas, ou áreas reservadas e marcadas enquanto pendentes. Integrar capa e sequência às páginas existentes, SEO, indexação e testes. Comparar o CSS gerado antes e depois.

</details>

- **07.6.** Manter o Motion nesta fase, incluindo P-3 e O-3.

### Acompanhamento do portfólio conceitual

As marcações abaixo acompanham as decisões editoriais. Para contatos e formulário, as IM07-85 a IM07-98 prevalecem sobre as listas históricas anteriores, inclusive quanto ao provedor de e-mail.

- [x] **C-01b** — Descritor aprovado na Rodada 03.
- [x] **C-02** — Posicionamento aprovado na Rodada 03.
- [x] **C-06** — Quatro conceitos e descrições aprovados (IM07-102 e IM07-103).
- [x] **C-07** — Tipologias do formulário aprovadas em 21/12/2026.
- [ ] **C-08** — Definir LinkedIn antes da publicação. E-mail profissional opcional (IM07-95).
- [ ] **C-09** — Conferir processamento, logs e hospedagem para concluir a política (IM07-89).
- [x] **C-11** — Cinco etapas aprovadas na Rodada 05, atendendo à condição 2 do G6.
- [x] **C-13** — Opções de prazo para iniciar o projeto aprovadas em 21/12/2026.
- [x] **C-14** — Sem prazo de resposta prometido (IM07-91).
- [x] **C-19** — Omitir dados comerciais fictícios (IM07-93).
- [x] **IM07-57** — Grafos da IM07-126 e ausência de autoria fictícia verificados no HTML.
- [ ] **Formulário 07.5** — Revisar visualmente a demonstração e autorizar o commit (IM07-85 a IM07-91).
- [ ] **Etapa 10** — Adequar os critérios finais de publicação ao portfólio conceitual.

### Registro histórico de continuidade após o 07.3a

A revisão acima prevalece sobre a sequência e as referências a conteúdo do escritório no registro anterior. Permanecem os cuidados de ambiente, verificação e as pendências herdadas das etapas anteriores.

**Atualizado em:** 2026-12-17 (Incremento 07.3a, sistema da marca, concluído; IM07-60)

0. **Etapa 07 em andamento.** Plano: `docs/deliverables/stage-07-implementation/implementation-plan.md` 0.8; decisões IM07-01 a IM07-60 (com os complementos da IM07-48, da IM07-49 e da IM07-60 e a correção da IM07-54), TC-04 e TC-05. **07.0 concluído** (commit `090f3ca`); **07.1 concluído** (commit `40450aa`); **07.2 concluído** (commit `f04ade9`); **07.3 concluído** (commits `39aed34`, `8741583` e `543e0d6`). **Renomeação para "Studio Arch" concluída** (IM07-59; commits `1551b2e`, `d783282` e o do registro): nome real do escritório, objeto `office` ainda `provisorio: true`, URL provisória `https://studio-arch.invalid`. **Next 16.5.2** (atualização de segurança, commit `dd34052`). **07.3a concluído** (IM07-60 e complemento; C-03 resolvido; commits `3784fe3`, `5e91992` e o do registro): marca em `public/brand/`, favicon `src/app/icon.svg`, logo principal no cabeçalho (24 px abaixo de `breakpoint.sm`, 32 px a partir dele, porque a 320 px os 32 px não cabiam com o "Menu") e secundária inversa no rodapé.
   - **Próximo: Incremento 07.4 — seções em Server Components com conteúdo provisório, em sessão nova**. Entradas: UX §§5, 6, 9, 10; UX04-01, 03, 04, 09, 11, 12; IM07-02, IM07-03; ADR-005, ADR-010; P-3. Saída: as seis seções na ordem e nas superfícies aprovadas, página completa e navegável sem JavaScript, ordem de foco da UX §7.5, marcadores de conteúdo visíveis, `content:check` separado do build, imagens otimizadas (plano, seções 3 e 4).
   - **Levar para o 07.4:**
     - a página principal hoje tem só o H1 e as seções com `id` e H2 (`src/app/page.tsx`), e o conteúdo mínimo está em `src/content/` (`provisorio: true`);
     - `hasProvisionalContent` (`src/content/status.ts`) decide o `noindex` junto com a URL: conteúdo novo continua provisório e marcado;
     - descrição para buscadores e imagem de compartilhamento (C-15): hoje marcador e Twitter Card `summary`;
     - a suíte de ponta a ponta (`pnpm test:e2e`) cobre navegação no cliente, menu, foco sob o cabeçalho, rotas, sem JavaScript, axe e SEO; seções novas entram nos testes de axe, de foco e de "sem JavaScript";
     - links internos sempre pelo `Link` do 07.2, para manter a navegação no cliente (3D06-09);
     - marca (IM07-60): usar só os SVGs de `public/brand/`, sem editar; nenhuma cor literal fora deles; argila (`earth.700`) nunca sobre fundo escuro; respeitar os mínimos (140 px principal, 200 px secundária) e a área de proteção entre elementos; arquivo novo em `src/` que não seja código pode gerar classes no Tailwind (comparar as classes geradas, como no 07.3a).
   - **No começo de cada incremento:**
     - carregar o nvm no shell: `source ~/.nvm/nvm.sh && nvm use 26.15.0`; `nvm use` sem versão falha, porque o projeto tem `.node-version`, não `.nvmrc`;
     - conferir `node -v` = 26.15.0;
     - revisar se o `eslint-config-next` já aceita o ESLint 10 (migração só com aprovação);
     - usar os scripts do `package.json` (telemetria desligada) ou `NEXT_TELEMETRY_DISABLED=1` em comandos avulsos do Next.
   - **Passo fixo do começo de cada incremento — conferência de segurança (IM07-44):** `pnpm audit` e as atualizações de segurança do Next 16 (avisos do Next desligados por `experimental.agentUpgrade: false`). Achado vira proposta ao usuário; atualização só com aprovação.
   - **Verificação padrão:** `pnpm lint`, `typecheck`, `format:check`, `build`, `test` e `test:e2e`, três vezes seguidas. O `test:e2e` faz o próprio build e sobe o servidor na porta 3100. O `pnpm test` inclui o teste de build inválido (cerca de 1 a 3 s), que não escreve em `.next/`.
   - **Navegadores do Playwright:** Chromium headless shell (`chromium_headless_shell-1259`) e WebKit 27.2 (`webkit-2405`) em `~/Library/Caches/ms-playwright`. Atualizar o Playwright exige novo download, só com aprovação. No WebKit do macOS, os testes de teclado usam `Alt+Tab` (auxiliar `focusKeys` em `tests/fixtures/test.ts`).
   - **Cuidados conhecidos:**
     - depois de apagar uma rota usada no `next dev`, apagar `.next/dev` antes do `typecheck` (o `next dev` gera tipos de rota em `.next/dev/types`, incluídos pelo `tsconfig.json`);
     - `border-transparent` gera a cor literal `#0000`; usar uma cor de superfície;
     - textos acentuados podem sair escapados no `.js` gerado (buscas no bundle com trechos sem acento).
   - Regras de tokens ativas (IM07-27): classes só com tokens (sem `[…]`, `(…)`, números fora da escala `space.*`, frações nem classes montadas dinamicamente); primitivos e cores literais só em `src/styles/tokens/`. Limitações em `implementation-plan.md` §5. Um auxiliar de classes novo entra em `CLASS_HELPERS` do `eslint.config.mjs`.
   - Regra de fronteira a completar antes do primeiro código de cada camada: entrada lazy de `three/`, GSAP e Three.js (IM07-10). Concluídas: camadas internas de `components/` (07.2, IM07-40) e `motion/providers/` (07.3, IM07-50).
   - Pendências registradas:
     - provedor de e-mail (usuário, antes da Etapa 10; IM07-09);
     - plataforma de CI (Etapa 10; IM07-18);
     - URL real e `content:check` antes do deploy (IM07-03, IM07-05);
     - prévia na Vercel ativa (IM07-127): cada push na `main` gera novo deploy em `https://studio-arch-two.vercel.app`; ao definir o domínio real, atualizar `NEXT_PUBLIC_SITE_URL` na Vercel;
     - tipo `Organization` do JSON-LD a rever com o conteúdo real (`LocalBusiness`, C-19);
     - Safari real (iOS e macOS) na Etapa 09;
     - favicon para tamanhos pequenos e `apple-icon` em PNG (aba Design, com nova aprovação; IM07-60).
1. Etapa 07 — requisitos herdados (detalhados por incremento no plano, seção 4).
   Pendências da Etapa 07 vindas da Etapa 06 (`3d-architecture.md` 1.0, seções 14 e 19):
   - **navegação no cliente com `<Link>`:** todos os links internos, sem forçar recarga, inclusive na volta pelo histórico (3D06-09). Se não puder ser cumprida, a decisão volta ao usuário antes da implementação do controle "Parar animação" (condição 4 do G6). *Comprovada em teste no 07.3 (IM07-54, com correção); manter o teste verde até o 07.7;*
   - **teto de 220 KB** do pacote 3D com as versões reais. Se for ultrapassado, volta ao usuário;
   - **medição da altura real da linha do controle** em qualquer tamanho de texto, fora do foco e da leitura enquanto o controle está inativo (N-3);
   - **observação dos 48 px:** verificar se a linha pode deixar de ser reservada quando a falta de cena elegível já é conhecida no carregamento;
   - **resolução do C-11:** o G-08 só vale com três etapas ou mais no método; senão, volta ao usuário (condição 2 do G6).
   Também: implementar as seções 4 a 13 do entregável e o passo de foco da UXA-01/UXA-01.1 (nota em `ux-architecture.md` §7.5).
2. Requisitos de conteúdo ainda abertos (seção 10 do entregável da Etapa 04), a fornecer pelo escritório:
   - **P1** (bloqueiam a implementação com conteúdo real e a publicação): C-01b descritor de atividade (C-01a, nome, resolvido pela IM07-59: "Studio Arch"); C-02 frase de posicionamento; C-03 logotipo/marca *(resolvido pela IM07-60)*; C-04 projetos selecionados (4 a 8) com ficha; C-05 fotografias com direito de uso e crédito; C-06 textos dos projetos; C-07 tipologias atendidas; C-08 e-mail e WhatsApp; C-09 política de privacidade revisada.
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
