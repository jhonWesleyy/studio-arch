# Etapa 01 — Arquitetura Base

**Status:** Concluída; gate aceito em 2026-11-13  
**Versão:** 1.0 — aceita pelo usuário em 2026-11-13  
**Idioma:** pt-BR

> Este documento é o entregável da Etapa 01. Ele incorpora as decisões de especificação validadas pelo usuário em 2026-11-13 (D1 a D8, D10 a D18, P10 a P12). As decisões D15 a D18 resolvem as não conformidades NC-2 e NC-3 e acrescentam a raiz de composição e a estrutura do Design System; elas entraram depois da revisão técnica da versão 0.3 e têm revisão complementar na seção 9.5. A NC-1 foi resolvida com a validação formal dos ADRs 001–015 pelo usuário em 2026-11-13. O gate foi aceito pelo usuário em 2026-11-13 (seção 10).

## 1. Objetivo e escopo

Consolidar a arquitetura técnica necessária antes das etapas de design e implementação. O roadmap estabelece quatro objetivos para a etapa: stack, estrutura, convenções e configurações.

Nesta etapa o resultado é **documental**. Nenhum código de aplicação, manifesto, lockfile ou arquivo executável de configuração é criado: a implementação pertence à Etapa 07.

Legenda usada neste documento:

- **Validado:** decisão de especificação validada pelo usuário, com data.
- **Registrado:** consta do baseline (contexto mestre/ADRs), sem validação formal rastreada.
- **Pendente:** ainda sem decisão.
- **Adiado:** decisão atribuída a outra etapa, com justificativa.

## 2. Estado por objetivo

| Objetivo | Estado em 2026-11-13 | Observação |
|---|---|---|
| Stack | Especificada; política de versões validada | Versões exatas de Node e pnpm serão fixadas na Etapa 07. |
| Estrutura | Especificada como alvo; fronteiras validadas | `src/` não existe; criação física na Etapa 07. Detalhes da árvore (seção 4.4) e estrutura do Design System (seção 4.5) validados. |
| Convenções | Especificadas e validadas | Seção 5, incluindo erros (5.6) e testes (5.7). |
| Configurações | Contrato especificado e validado | Seção 6. Arquivos executáveis adiados para a Etapa 07. |
| Revisão e gate | Revisão realizada; gate aceito em 2026-11-13 | Revisão técnica de 2026-11-13: conforme com ressalvas. NC-1 a NC-3 resolvidas (seção 8). Aceite registrado na seção 10. |

## 3. Stack

### 3.1 Tecnologias registradas no baseline

- Next.js com App Router
- React 19
- TypeScript em modo estrito
- Tailwind CSS v4
- GSAP e ScrollTrigger
- Three.js, React Three Fiber e Drei
- ESLint, Prettier, Husky e lint-staged

Cada tecnologia está coberta por ADR validado formalmente pelo usuário em 2026-11-13 (`docs/adr/`).

### 3.2 Política de versões — validado em 2026-11-13 (D2, D3)

| Item | Contrato | Verificação feita em 2026-11-13 |
|---|---|---|
| Next.js | Fixar o major estável mais recente | Major estável atual: 16 (última versão publicada 16.4.6). Fonte: endoflife.date e documentação oficial do Next.js. |
| React / React DOM | 19.x compatível com o major do Next.js fixado | A documentação de instalação do Next.js indica React 19 para o App Router. |
| TypeScript | Major compatível com o Next.js fixado | Mínimo exigido pela documentação do Next.js: 5.1.0. |
| Node.js | Linha LTS vigente | LTS ativo atual: linha 26 (LTS desde 2026-10-28). Mínimo exigido pelo Next.js: 20.9. |
| Gerenciador de pacotes | pnpm | Sem verificação de versão; ver abaixo. |
| Demais dependências (Tailwind 4, GSAP 3, three, R3F, Drei) | Um major fixado por dependência | Compatibilidade com React 19 e com o Next.js fixado a conferir na Etapa 07. |

Regras do contrato:

- A **versão exata do Node e do pnpm será fixada na Etapa 07**, no momento da criação do projeto.
- O lockfile (`pnpm-lock.yaml`) é versionado no repositório.
- O campo `packageManager` do `package.json` é pinado com a versão exata do pnpm.
- Os números da coluna "Verificação" são um retrato de 2026-11-13 e devem ser conferidos novamente na Etapa 07.

## 4. Estrutura alvo

### 4.1 Árvore registrada

```text
src/
├── app/          # raiz de composição: rotas, layouts e metadados Next.js
├── features/     # hero, manifesto, projects, method, studio, contact
├── components/   # primitives, layout e shared (seção 4.5)
├── lib/          # SEO, acessibilidade (inclui detecção de reduced motion),
│                 # design-tokens (ponte tipada), analytics, utils e constantes
├── motion/       # setup GSAP/ScrollTrigger, primitivas, providers e
│                 # comportamento das animações sob reduced motion
├── three/        # cenas e recursos Three.js/R3F
├── types/        # tipos compartilhados
├── styles/       # tokens/ (primitivo, semântico, de componente) e parciais globais
└── content/      # conteúdo editorial estruturado
```

A árvore é uma especificação, não uma descrição de arquivos existentes.

### 4.2 Fronteira de motion — validado em 2026-11-13 (D4, D15, D16)

- `src/motion/` centraliza o setup do GSAP (registro de plugins), as primitivas compartilhadas, os providers globais de motion (`motion/providers/`) e o comportamento das animações sob reduced motion (`motion/reduced-motion/`).
- `features/*/motion/` pode conter timelines específicas da feature, sempre construídas sobre essa camada.
- **Reduced motion (D15).** A detecção da preferência do usuário fica em `src/lib/accessibility/` e é consumida por `motion/` e por `three/`. `motion/reduced-motion/` guarda somente o que as animações GSAP fazem nessa condição. Resolve a NC-2.
- **Componentes compartilhados (D16).** Componentes de `src/components/` não contêm GSAP nem animação narrativa (entrada, scroll ou timeline). Transições CSS de estado (hover, foco, ativo, desabilitado) são permitidas, desde que usem tokens de motion e respeitem reduced motion. Resolve a NC-3.

Essa divisão resolve a contradição entre a redação anterior do ADR-008 e a seção 17 do contexto mestre. O ADR-008 foi reescrito e validado formalmente pelo usuário em 2026-11-13.

### 4.3 Fronteira de 3D — validado em 2026-11-13 (D5, D15, D17)

- Features montam cenas somente por um ponto de entrada lazy e client-only exportado por `src/three/`.
- Nenhum import de `three` ou de React Three Fiber/Drei fora de `src/three/`.
- `app/`, como raiz de composição, também pode importar esse ponto de entrada lazy (seção 5.4).
- Cenas consultam a preferência de reduced motion em `src/lib/accessibility/` (D15).

Esclarece o ADR-007, validado formalmente pelo usuário em 2026-11-13.

### 4.4 Detalhes da árvore — validado em 2026-11-13 (D10, D11, D12)

1. **CSS de entrada (D10).** `src/app/globals.css` é o único CSS de entrada: importa o Tailwind e os arquivos de `src/styles/`. `src/styles/` guarda os arquivos de tema (`@theme`) e demais parciais globais, sem ser importado diretamente por nenhuma outra camada. O conteúdo de tema só é preenchido na Etapa 02.
2. **Shaders (D11).** Shaders, se existirem, ficam exclusivamente dentro de `src/three/`. A necessidade de shaders e a pasta que os abriga (`three/shaders/` ou `three/materials/`) são decididas na Etapa 06. A árvore alvo não é alterada na Etapa 01.
3. **Tipos por feature (D12).** Cada feature declara seus tipos em `features/<nome>/types.ts`. Tipos que fazem parte da API pública da feature são reexportados pelo `index.ts`. Um tipo só sobe para `src/types/` quando é usado por mais de uma camada ou feature.

### 4.5 Estrutura do Design System — validado em 2026-11-13 (D18)

Esta seção define **estrutura**, sem nenhum valor visual. Nomes, categorias e valores dos tokens são definidos na Etapa 02; os componentes, na Etapa 03. ADR correspondente: ADR-015.

**Níveis de tokens.** Os tokens ficam em `src/styles/tokens/`, em três níveis:

| Nível | Arquivo | Conteúdo | Pode referenciar |
|---|---|---|---|
| Primitivo | `primitive.css` | Escalas brutas, sem significado de uso. Único lugar com valores literais. | nada |
| Semântico | `semantic.css` | Tokens com papel na interface (superfície, texto, borda, duração de uma transição). | primitivos |
| De componente | `component.css` | Opcional. Só quando um componente precisa de um valor que nenhum semântico expressa. | semânticos |

Regras:

1. A dependência tem um único sentido: componente → semântico → primitivo.
2. O CSS é a única fonte dos valores. Não existe cópia em JavaScript.
3. Os tokens semânticos e de componente são expostos pelo `@theme` do Tailwind v4; os primitivos ficam como custom properties internas.
4. Componentes e features consomem somente tokens semânticos ou de componente. Não usam primitivos diretamente nem valores arbitrários.
5. A Etapa 02 preenche os níveis e pode refinar a nomenclatura, mas não inverte o sentido das dependências.

**Camadas de `src/components/`.**

| Camada | Conteúdo | Pode importar de (dentro de `components/`) |
|---|---|---|
| `primitives/` | Elementos base, sem conhecimento de outros componentes. | nada |
| `layout/` | Estrutura de página: grid, container, seção. | `primitives` |
| `shared/` | Composições reutilizadas por mais de uma feature. | `primitives`, `layout` |

Regras:

1. Componentes compartilhados são presentacionais: recebem dados por props, não buscam dados e não conhecem features nem `content/`.
2. Um componente nasce dentro da feature. Só sobe para `components/` quando é usado por mais de uma feature (mesma regra dos tipos, seção 4.4, item 3).
3. Animação em componentes compartilhados segue a seção 4.2 (D16).

**Ponte de tokens para JavaScript.** `src/lib/design-tokens/` expõe uma leitura tipada das custom properties CSS em tempo de execução. É a única forma de `motion/` e `three/` obterem durações, easings e cores; nenhuma dessas camadas declara esses valores como literais. A ponte funciona somente no cliente, o que é compatível com `motion/` e `three/`, que já são client-only. A sincronização entre os nomes no CSS e os tipos da ponte é verificada por um mecanismo definido na Etapa 07.

## 5. Convenções de código — validado em 2026-11-13 (D6, D17)

### 5.1 Nomes

- Arquivos e pastas em kebab-case.
- Componentes React em PascalCase.
- Hooks com prefixo `use` no identificador e `use-*` no nome do arquivo.

### 5.2 Exports e imports

- Exports nomeados; export default somente onde o Next.js exige (por exemplo, `page.tsx` e `layout.tsx`).
- Cada feature expõe uma API pública por um único `index.ts`. Não há outros barrel files.
- `motion/` e `three/` têm entradas públicas importadas diretamente, sem barrel: os providers de `motion/providers/` e o ponto de entrada lazy de `three/`. O restante dessas camadas é interno para quem está fora de `features/`.
- Alias `@/*` apontando para `src/`.

### 5.3 Server e Client Components

- Todo componente nasce como Server Component.
- `"use client"` é declarado **na menor fronteira client necessária**.

### 5.4 Grafo de dependências entre camadas

1. `app/` é a raiz de composição: compõe features e componentes compartilhados, acessa `lib/` e `content/` e pode importar as entradas públicas de `motion/` (providers) e de `three/` (ponto de entrada lazy), e nada mais dessas duas camadas (D17).
2. `features/*` podem depender de `components/`, `motion/`, entradas 3D (ponto de entrada lazy de `three/`), `lib/`, `content/` e `types/`.
3. Nenhuma feature importa outra feature.
4. `components/`, `motion/` e `three/` não têm dependência entre si.
5. `types/` é folha: não importa nenhuma camada.
6. `components/`, `motion/` e `three/` podem importar `lib/` e `types/`. Dentro de `components/`, vale o sentido `shared` → `layout` → `primitives` (seção 4.5).
7. `lib/` e `content/` importam somente `types/`.
8. `app/` também pode importar `types/` e os estilos globais.
9. Nenhuma camada importa `app/`. Ciclos são proibidos.

| Camada | Pode importar de |
|---|---|
| `app/` | `features`, `components`, providers de `motion`, entrada lazy de `three`, `lib`, `content`, `types`, estilos globais |
| `features/*` | `components`, `motion`, entradas 3D de `three`, `lib`, `content`, `types` |
| `components/` | `lib`, `types` |
| `motion/` | `lib`, `types` |
| `three/` | `lib`, `types` |
| `lib/` | `types` |
| `content/` | `types` |
| `types/` | nenhuma |

Consequência registrada (D17, altera a redação validada em D6): elementos globais, como um provider de scroll ou um canvas persistente no layout, são montados por `app/` a partir das entradas públicas de `motion/` e `three/`. Não é preciso criar uma feature que não corresponda a uma seção da página. `app/` continua sem acesso a primitivas de GSAP, timelines e internos de `three/`.

A composição entre features acontece em `app/`.

### 5.5 Ambiente

Variáveis de ambiente são lidas por um único módulo validado, que separa valores públicos (`NEXT_PUBLIC_*`) de valores secretos.

### 5.6 Tratamento e propagação de erros — validado em 2026-11-13 (D13)

- Falhas esperadas (validação e envio do formulário de contato, por exemplo) são devolvidas como valor de resultado tipado, não lançadas.
- Falhas inesperadas são lançadas e tratadas pelos arquivos de convenção do Next.js em `app/` (`error.tsx`, `global-error.tsx`). Rota inexistente é tratada por `not-found.tsx`.
- Dados externos (conteúdo, variáveis de ambiente, entrada de formulário) são validados na fronteira em que entram.
- Falha de motion ou de 3D nunca bloqueia o conteúdo: a página permanece legível e navegável sem animação e sem canvas.
- Nenhum erro é silenciado. A ferramenta de registro e monitoramento é adiada para a Etapa 10; a biblioteca de validação é escolhida na Etapa 07.

### 5.7 Local e nomenclatura de testes — validado em 2026-11-13 (D14)

- Testes unitários e de componente ficam ao lado do arquivo testado, com sufixo `.test.ts` ou `.test.tsx`.
- Testes de ponta a ponta e de acessibilidade ficam em `tests/`, na raiz do projeto e fora de `src/`, com sufixo `.spec.ts`.
- Fixtures e mocks ficam em uma pasta `fixtures/` junto dos testes que os usam.
- Arquivos de teste nunca são exportados pelo `index.ts` da feature.
- O ferramental continua adiado: Etapa 07 para a escolha, Etapa 09 para a execução no QA.

## 6. Contrato de configuração — validado em 2026-11-13 (D7, D8)

Tudo nesta seção é contrato documental. Os arquivos correspondentes são criados na Etapa 07.

### 6.1 Runtime e pacotes

- Node.js na linha LTS vigente; versão exata fixada na Etapa 07.
- pnpm como gerenciador de pacotes; versão exata fixada na Etapa 07.
- `pnpm-lock.yaml` versionado; `packageManager` pinado.

### 6.2 Scripts canônicos

| Script | Finalidade |
|---|---|
| `dev` | servidor de desenvolvimento |
| `build` | build de produção |
| `start` | servidor de produção |
| `lint` | ESLint pela CLI do ESLint |
| `typecheck` | verificação de tipos sem emitir arquivos |
| `format` | Prettier com escrita |
| `format:check` | Prettier em modo verificação |

Nota verificada em 2026-11-13: a partir do Next.js 16, `next build` não executa o linter automaticamente; o lint roda pelo script próprio.

### 6.3 TypeScript

- Flags obrigatórias: `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitOverride`.
- `moduleResolution: bundler`, alias `@/*` para `src/`, tipos do Next.js incluídos.
- `target`: valor exato definido na Etapa 07, conforme o padrão do Next.js fixado.

### 6.4 ESLint e Prettier

- ESLint em flat config, com as regras do Next.js e do TypeScript.
- Compatibilidade com Prettier para evitar conflito entre lint e formatação.
- Regra de fronteira de imports que aplica o grafo da seção 5.4, as fronteiras das seções 4.2 e 4.3 e as camadas de `components/` da seção 4.5.
- Regra que impede valores arbitrários e uso direto de tokens primitivos fora de `src/styles/tokens/` (seção 4.5). O mecanismo é escolhido na Etapa 07.
- Prettier como único formatador.

### 6.5 Tailwind CSS v4

- Configuração CSS-first, sem arquivo JavaScript de configuração.
- CSS de entrada: `src/app/globals.css`, que importa os arquivos de `src/styles/` (seção 4.4, item 1).
- Nenhum token visual é definido nesta etapa; tokens pertencem à Etapa 02. A estrutura que os recebe está na seção 4.5.

### 6.6 Git, Husky e lint-staged

- A pasta do projeto **não é um repositório Git** (verificado em 2026-11-13: `git -C` retorna `fatal: não é um repositório git`).
- O repositório será criado na Etapa 07, junto com os hooks.
- **Husky e lint-staged são adiados para a Etapa 07.** Justificativa: hooks de commit dependem de um diretório `.git` e de um `package.json`, e nenhum dos dois existe nesta etapa. A exigência "todo commit deve passar pelos validadores" passa a valer a partir da criação do repositório.

### 6.7 Verificações obrigatórias de CI

`lint`, `typecheck`, `format:check` e `build`. A plataforma de CI não está decidida e acompanha a decisão de hospedagem (seção 7).

## 7. Decisões adiadas — validado em 2026-11-13 (P12)

| Decisão adiada | Etapa responsável | Base documental |
|---|---|---|
| Hospedagem e plataforma de deploy | Etapa 10 | Roadmap, Etapa 10 ("Produção") |
| Analytics e monitoramento | Etapa 10; integração em `lib/analytics` na Etapa 07 | Roadmap, Etapa 10 ("Analytics", "Monitoramento") |
| Backend do formulário de contato | Etapa 07, com requisitos vindos da Etapa 04 | Seção Contact prevista na Etapa 04 |
| Fonte e formato do conteúdo (`src/content`) | Etapa 04 (estrutura); Etapa 07 (implementação) | Roadmap, Etapa 04 ("Arquitetura de informação") |
| Ferramental de testes | Etapa 07 (ferramental); Etapa 09 (execução no QA) | Roadmap, Etapas 07 e 09 |
| Shaders: necessidade e pasta dentro de `three/` | Etapa 06 | Seção 4.4, item 2 |
| Biblioteca de validação de dados | Etapa 07 | Seção 5.6 |
| Arquivos executáveis de configuração, Git e hooks | Etapa 07 | Seção 6 deste documento |
| Versões exatas de Node e pnpm | Etapa 07 | Seção 3.2 deste documento |
| Nomes, categorias e valores dos design tokens | Etapa 02 | Seção 4.5 |
| Verificação de sincronia entre tokens CSS e a ponte tipada; regra contra valores arbitrários | Etapa 07 | Seções 4.5 e 6.4 |
| URL base do site (domínio), necessária para canônicas, sitemap e metadados | Etapa 07, antes da hospedagem da Etapa 10 | Ressalva R-3 da revisão técnica |

## 8. Pendências para o gate

- [x] Registrar a revisão técnica (seção 9). Realizada em 2026-11-13.
- [x] NC-1: resolvida em 2026-11-13. ADRs 001–015 validados formalmente pelo usuário, um a um, com responsável e data; texto proposto para "Decisão" dos ADRs 009–011 aceito.
- [x] NC-2: resolvida em 2026-11-13 pela decisão D15 (seção 4.2).
- [x] NC-3: resolvida em 2026-11-13 pela decisão D16 (seção 4.2).
- [x] Ressalvas R-1 e R-2 corrigidas; dependência de R-3 registrada na seção 7.
- [x] Aceite do gate registrado em 2026-11-13 (seção 10); Etapa 02 liberada.

As ressalvas R-4 a R-6 da seção 9.3 seguem para as etapas indicadas e não bloqueiam o gate.

## 9. Registro da revisão técnica

**Estado: REALIZADA em 2026-11-13. Resultado: conforme com ressalvas. Não equivale ao aceite do gate.**

> **Escopo temporal:** as seções 9.1 a 9.4 registram a revisão da versão 0.3; a seção 9.5 registra a revisão complementar da versão 0.4. As pendências e recomendações nelas descritas refletem o estado de cada revisão naquela data, não o estado final da versão 1.0. A atualização final está registrada na seção 9.6.

| Campo | Valor |
|---|---|
| Responsável | Technical Review Agent (agente 07), executado pelo assistente Claude Code a pedido do usuário |
| Data | 2026-11-13 |
| Objeto revisado | Este documento na versão 0.3; ADRs 001–014; contexto mestre 1.1; roadmap; sistema de agentes; `docs/agents/`; arquivos de `claude/` |
| Método | Leitura integral dos documentos e conferência cruzada. Sem execução de build, lint, typecheck ou testes: não existe aplicação nem configuração executável |
| Resultado | Conforme com ressalvas |
| Recomendação ao aprovador | Aceite possível depois de resolvidas as não conformidades NC-1 a NC-3; as ressalvas R-1 a R-6 podem seguir para as etapas indicadas |

### 9.1 Conformidades

| Área do checklist | Verificação | Resultado |
|---|---|---|
| Arquitetura | Os quatro objetivos do roadmap (stack, estrutura, convenções, configurações) estão cobertos pelas seções 3 a 6 | Conforme |
| Arquitetura | O grafo da seção 5.4 é acíclico e compatível com os ADRs 004, 005, 007 e 008 | Conforme |
| Arquitetura | As contradições apontadas na auditoria entre o ADR-008 e a seção 17 do contexto mestre, e a lacuna de consumo de 3D do ADR-007, estão resolvidas no texto | Conforme |
| Arquitetura | Nenhum arquivo não Markdown existe na pasta; `src/`, `package.json`, lockfile e `.git` ausentes, como previsto para a Etapa 01 | Conforme |
| Qualidade | As quatro flags de TypeScript do ADR-003 constam do contrato (seção 6.3) | Conforme |
| Qualidade | Scripts, lint, formatação e verificações de CI estão definidos; adiamentos têm justificativa e etapa responsável (seções 6 e 7) | Conforme |
| UX | Nenhuma decisão de UX foi tomada nesta etapa; as seis seções previstas no roadmap coincidem com as features do ADR-004 | Conforme (sem entregável de UX a revisar) |
| UI | Nenhum token visual foi definido; `src/styles/` fica vazio de tema até a Etapa 02 | Conforme |
| Motion | Setup, primitivas e reduced motion centralizados em `motion/`; componentes compartilhados sem GSAP | Conforme |
| 3D | Three.js restrito a `three/`, com consumo por entrada lazy e client-only | Conforme |
| SEO | A estrutura prevê `app/robots.ts`, `app/sitemap.ts` e `lib/seo/`; a lista do ADR-009 está alinhada à seção 26 do contexto mestre | Conforme, com a ressalva R-3 |
| Performance | Server First, 3D lazy e `"use client"` na menor fronteira necessária sustentam as metas do ADR-010 | Conforme, com a ressalva R-4 |
| Acessibilidade | Reduced motion previsto; falha de motion ou 3D não bloqueia o conteúdo (seção 5.6) | Conforme, com a não conformidade NC-2 |
| Governança | Todos os documentos indicam Etapa 01 em revisão e Etapa 02 bloqueada; nenhum afirma gate aprovado | Conforme |

### 9.2 Não conformidades

Impedem o aceite até serem resolvidas ou formalmente dispensadas pelo aprovador.

- **NC-1. ADRs sem validação formal.** Os 14 ADRs têm "Responsável pela validação" e "Data da validação" pendentes. O critério de aceite exige status, responsável e data rastreáveis. Além disso, os ADRs 009, 010 e 011 não têm o campo "Decisão", e só os ADRs 001, 004 e 006 registram alternativas rejeitadas.
- **NC-2. Reduced motion inacessível para a camada 3D.** O suporte a reduced motion fica em `motion/` (seção 4.2), mas `three/` não pode importar `motion/` (seção 5.4, item 4). Pela especificação atual, uma cena não tem como consultar a preferência do usuário sem violar o grafo. Proposta: a detecção da preferência fica em `lib/accessibility/` (pasta já prevista no contexto mestre), consumida por `motion/` e por `three/`; `motion/reduced-motion/` mantém apenas o comportamento das animações GSAP. Exige decisão do usuário.
- **NC-3. Regra de animação em componentes compartilhados com duas redações.** A seção 30 do contexto mestre proíbe "inserir animações em componentes compartilhados"; o ADR-008 e a seção 4.2 proíbem apenas GSAP. Não está definido se transições CSS de estado (hover, foco) são permitidas em componentes compartilhados. Proposta: proibir GSAP e qualquer animação narrativa; permitir transições CSS de estado, que respeitem reduced motion. Exige decisão do usuário.

### 9.3 Ressalvas

Não impedem o aceite; cada uma tem etapa de destino.

- **R-1.** `docs/agents/06-performance-agent.md` lista as metas sem "Best Practices 100", presente no ADR-010 e no contexto mestre. Correção de redação, Etapa 01.
- **R-2.** A seção 5.6 cita `not-found.tsx` entre os tratadores de falhas inesperadas; esse arquivo trata rota inexistente, não erro inesperado. Correção de redação, Etapa 01.
- **R-3.** URLs canônicas, sitemap e metadados dependem de um domínio/URL base. A seção 7 adia a hospedagem para a Etapa 10, mas a URL base é necessária já na Etapa 07. Registrar a dependência.
- **R-4.** "Lazy Motion" é obrigatório (ADR-010 e seção 25 do contexto mestre), mas a especificação não define como o GSAP é carregado sob demanda. Definir na Etapa 05. "Partial Hydration" e "Streaming", na mesma seção 25, não têm definição no contexto de uma landing page; esclarecer na Etapa 08.
- **R-5.** Uma cena 3D controlada por scroll precisa ser orquestrada pela feature, porque `motion/` e `three/` não se importam. É consequência correta do grafo; confirmar a viabilidade nas Etapas 05 e 06.
- **R-6.** A convenção de `skipLibCheck` e o atrito de `exactOptionalPropertyTypes` com os tipos das bibliotecas de 3D não estão decididos. Avaliar na Etapa 07; exceção exige alteração do ADR-003.

### 9.4 Riscos

- Os números de versão da seção 3.2 são um retrato de 2026-11-13 e podem mudar até a Etapa 07.
- Nenhuma verificação desta revisão foi feita sobre código: as regras de fronteira só serão comprovadas quando a regra de ESLint existir.
- A revisão foi feita pelo mesmo assistente que redigiu a versão 0.3 do entregável, com as decisões do usuário. Não há segundo revisor independente.

### 9.5 Revisão complementar da versão 0.4

**Realizada em 2026-11-13. Não equivale ao aceite do gate.** As seções 9.1 a 9.4 registram a revisão da versão 0.3 e foram mantidas como estavam.

> **Retrato da versão 0.4:** neste ponto, NC-1 ainda estava aberta e a validação formal dos ADRs e o aceite do gate ainda não haviam sido registrados. O resultado abaixo é histórico; a atualização posterior consta na seção 9.6.

| Campo | Valor |
|---|---|
| Responsável | Assistente Claude, atuando como engenheiro de software com foco em Design System e clean architecture, a pedido do usuário |
| Objeto | Alterações da versão 0.4: decisões D15 a D18, correções R-1 a R-3 e migração dos ADRs para `docs/adr/` (um arquivo por ADR, ADR-015 novo) |
| Método | Leitura e conferência cruzada dos documentos. Sem código para verificar |

| Item | Verificação | Resultado |
|---|---|---|
| NC-2 | Com a detecção em `lib/accessibility/`, `motion/` e `three/` consultam a preferência sem se importarem (itens 4 e 6 da seção 5.4) | Resolvida (D15) |
| NC-3 | Seção 4.2, ADR-008 e seção 30 do contexto mestre têm a mesma regra | Resolvida (D16) |
| NC-1 | Os 15 ADRs seguem com responsável e data pendentes; os ADRs 009–011 têm "Decisão" apenas como proposta | **Aberta** |
| Grafo de camadas | Com D17, `app/` passa a depender de `motion/` e `three/`, e nenhuma camada depende de `app/`; o grafo continua acíclico | Conforme |
| Design System | Tokens e camadas de `components/` têm dependência em sentido único; a ponte em `lib/` não importa `styles/` nem `motion/`/`three/` | Conforme |
| Escopo | Nenhum nome, categoria ou valor de token foi definido | Conforme |
| R-1 | `docs/agents/06-performance-agent.md` lista "Best Practices 100" | Corrigida |
| R-2 | Seção 5.6 separa `not-found.tsx` dos tratadores de falha inesperada | Corrigida |
| R-3 | Dependência da URL base registrada na seção 7 | Registrada |
| ADRs | Conteúdo dos ADRs 001–014 transportado para `docs/adr/` sem mudança de substância, salvo as notas de redação datadas | Conforme |

Riscos novos:

- A ponte de tokens lê valores em tempo de execução. O custo e o momento da leitura (antes da primeira animação ou do primeiro frame 3D) precisam ser confirmados nas Etapas 05 e 06.
- As regras de tokens e de camadas só serão comprovadas quando as regras de lint existirem (Etapa 07).
- Esta revisão complementar foi feita pelo mesmo assistente que redigiu as alterações. Não há segundo revisor independente.

Recomendação ao aprovador: o aceite depende agora somente da NC-1 (validação formal dos ADRs) e do registro na seção 10.

### 9.6 Atualização final da versão 1.0

**Atualizada em 2026-11-13, após as validações formais e o registro do gate.** Esta atualização reconcilia os estados históricos das revisões anteriores; não representa uma nova revisão independente nem uma validação de código.

| Item | Estado final registrado |
|---|---|
| NC-1 — validação formal dos ADRs | Resolvida pelos registros V1–V3 em `claude/governance/APPROVED_DECISIONS.md`; os ADRs 001–015 constam como validados no índice e em cada arquivo. |
| NC-2 e NC-3 | Resolvidas pelas decisões D15 e D16, conforme seção 8. |
| Recomendação pendente da seção 9.5 | Superada: validações V1–V3 e aceite G1 estão registrados; ver seção 10. |
| Verificação de implementação | Não aplicável nesta etapa: não há aplicação nem configurações executáveis; as regras arquiteturais ainda dependem de validação quando implementadas. |
| Independência da revisão | Não houve segundo revisor independente, conforme riscos registrados na seção 9.4 e na revisão complementar. |

O estado vigente do gate e das etapas também está em `claude/context/CURRENT_STATUS.md`. O registro de aprovação prevalece em `claude/governance/APPROVED_DECISIONS.md`.

## 10. Registro do aceite do gate

**Estado: ACEITO em 2026-11-13.** A Etapa 01 está concluída.

| Campo | Valor |
|---|---|
| Aprovador | Usuário, proprietário do projeto (definido em 2026-11-13, D1) |
| Data do aceite | 2026-11-13 |
| Resultado | ACEITO |
| Ressalvas | Nenhuma ressalva do aprovador. As ressalvas técnicas R-4 (Etapas 05 e 08), R-5 (Etapas 05 e 06) e R-6 (Etapa 07), da seção 9.3, seguem para as etapas indicadas. |

O aceite foi dado após a apresentação do dossiê do gate, que incluiu os riscos das seções 9.4 e 9.5: revisões feitas pelo mesmo assistente que redigiu o entregável, nenhuma regra comprovada em código e números de versão como retrato de 2026-11-13.

## 11. Critério de aceite

A Etapa 01 só poderá ser marcada como concluída quando os quatro objetivos do roadmap estiverem cobertos por este documento, as pendências da seção 8 estiverem resolvidas ou justificadas, e a revisão técnica e o aceite estiverem registrados nas seções 9 e 10. Essas condições foram cumpridas em 2026-11-13, e a Etapa 02 foi liberada.
