# Etapa 07 — Frontend Implementation: plano de implementação

**Versão:** 0.11 — 2026-12-21

A revisão visual do 07.4 e as evidências da verificação constam no [registro de execução](execucao-07.4.md). O [estado vigente](../../../claude/context/CURRENT_STATUS.md) registra o aceite e os próximos passos.

**Nota de revisão.** Aplicar a IM07-131 aos commits no modo acelerado. Um ciclo completo de verificação sem falhas basta por commit. Os três ciclos consecutivos da IM07-01 seguem como critério do G7. A conferência com leitor de tela e aparelho físico fica para a Etapa 09 (IM07-129), com axe no incremento atual.

<details>
<summary>Status da versão 0.9 antes da implementação</summary>

**Status:** Etapa 07 em andamento. O 07.3a foi concluído. O próximo incremento é o 07.3b, com escopo aprovado e implementação pendente.

**Versão:** 0.9 — 2026-12-17

</details>

<details>
<summary>Status anterior à inclusão do 07.3b</summary>

**Status:** Em andamento. Incrementos 07.0 (fundação, seção 7), 07.1 (tokens, seção 8), 07.2 (componentes, seção 9) e 07.3 (layout, rotas, navegação no cliente e SEO, seção 10) concluídos; renomeação para "Studio Arch" concluída (IM07-59); Incremento 07.3a (sistema da marca, IM07-60) concluído; próximo: 07.4.  
**Versão:** 0.8 — 2026-12-17  

</details>

**Idioma:** pt-BR  
**Responsável:** Frontend Architecture Agent (agente 05), coordenado pelo Project Orchestrator (agente 00), com revisão do Technical Review Agent (agente 07).

> Documento de acompanhamento da Etapa 07. Estado vigente da etapa e do gate: `claude/context/CURRENT_STATUS.md`. Em status de aprovação prevalece `claude/governance/APPROVED_DECISIONS.md`. As decisões IM07-NN registradas aqui foram aprovadas pelo usuário em 2026-12-10 e **não constituem o aceite do gate "Build estável"**.

## 1. Escopo

- Liberação: aceite G6 (2026-12-10).
- Objetivo do roadmap: "Implementação completa"; entregável: "Aplicação funcional"; gate: "Build estável".
- Execução em incrementos (seção 3), cada um encerrado com verificação, aprovação do usuário e commit. Cada incremento após o 07.0 é feito em sessão própria.
- Limites: nenhuma decisão aprovada (ADR-001 a ADR-015; D, AG, IN, UX04, MO05, 3D06; entregáveis 1.x das Etapas 01 a 06) é alterada. Mudança necessária vira proposta com ID; mudança de stack exige ADR novo, criado só com aprovação do usuário. Valores visuais somente dos tokens aprovados (`design-tokens.md` 1.1, com TC-01 e TC-02); valor novo só como proposta TC-NN.
- Fora do escopo: deploy, remoto Git, publicação, serviços externos, Lighthouse (Etapa 08), QA formal (Etapa 09).

## 2. Interpretação do gate "Build estável" (IM07-01, aprovada em 2026-12-10)

Registrada como interpretação aprovada; o texto do gate no roadmap não muda. O gate está cumprido quando:

1. `pnpm install --frozen-lockfile` funciona a partir de um clone limpo.
2. `pnpm lint` (zero erros e zero avisos), `pnpm typecheck`, `pnpm format:check`, `pnpm build` e `pnpm test` passam em três execuções seguidas.
3. `pnpm start` serve todas as rotas da UX04-02 (`/`, cada `/projetos/<slug>`, `/privacidade`); rota inexistente responde com status 404.
4. Os testes de ponta a ponta não registram erro de console.
5. As regras de fronteira de imports e de tokens são comprovadas por uma violação proposital que o lint rejeita.
6. GSAP e o pacote 3D ficam fora do carregamento inicial (verificado na saída do build).
7. A matriz de requisitos (seção 4) está fechada: cada requisito implementado ou adiado com aprovação do usuário.

Acréscimos do usuário:

- O gate aceita **conteúdo provisório marcado** (IM07-02). O conteúdo real é condição para a Etapa 10, não para este gate.
- O build passa com conteúdo provisório e com URL base provisória (IM07-03, IM07-05).
- Lighthouse fica para a Etapa 08.

## 3. Plano de incrementos

Ordem e escopo aprovados pelo usuário em 2026-12-10 (IM07-20).

| Inc. | Objetivo | Entradas | Saída verificável | Parada |
|---|---|---|---|---|
| 07.0 | Fundação: Git, versões, configuração, qualidade e hooks | `architecture-base.md` §§3.2, 4, 5.2, 6; IM07-06, 08, 10, 11, 13, 14, 17, 19 | `pnpm lint`, `typecheck`, `format:check` e `build` passam; hook de pre-commit dispara num commit de teste; árvore `src/` criada | Aprovação do 1º commit (código) e do 2º commit (registros) |
| 07.1 | Tokens em CSS e ponte tipada | `design-tokens.md` 1.1; ADR-015; `architecture-base.md` §4.5, §6.4; IM07-10, 16 | Tokens nos três níveis; `@theme` só com semânticos; teste de sincronia CSS ↔ ponte verde; regra contra arbitrários e primitivos ativa; fontes locais | Aprovação e commit |
| 07.2 | Componentes do Design System | `design-system.md` 1.1; DS03-01 a 04; D16 | `Button`, `Link`, `SkipLink`, `Container`, `Section`, `Grid` com testes de componente e axe verdes | Aprovação e commit |
| 07.3 | Layout, rotas, navegação no cliente e SEO | UX §§4, 7, 11; UX04-02, 05 a 07, 14; ADR-009; 3D06-09; MO05-02, 03; IM07-05 | Todas as rotas respondem; navegação interna sem recarga comprovada em teste (condição 4 do G6); metadados, sitemap, robots, canônicas e JSON-LD | Aprovação e commit; se a navegação no cliente falhar, volta ao usuário |
| 07.3a | Sistema da marca (IM07-60; acréscimo ao plano da IM07-20, sem mudar a ordem) | `passagem-marca.md`; `design-system.md` §17.1; IM07-47, IM07-49 | SVGs em `public/brand/`, favicon, logo no cabeçalho e no rodapé, testes de cor, de servir os arquivos e de largura a 320 px | Aprovação e commit só da marca |
| 07.3b | Infraestrutura e conteúdo visual de arquitetura | IM07-61 a IM07-84, UX §§6, 9 a 11, Design System §17.2, ADR-005, ADR-009 e ADR-010 | Capa e sequência nas páginas dos dois projetos provisórios, estados pendentes, SEO e indexação verificados, comparação do CSS e três ciclos da verificação padrão | Aprovação do usuário antes de cada commit, com registro separado do código |
| 07.4 | Seções em Server Components com conteúdo provisório | UX §§5, 6, 9, 10; UX04-01, 03, 04, 09, 11, 12; IM07-02 | Página completa e navegável sem JavaScript; ordem de foco da UX §7.5; marcadores de conteúdo visíveis | Aprovação e commit |
| 07.5 | Formulário de demonstração | UX §8; O-1; D13; IM07-09 e IM07-85 a IM07-91 | Seis campos e preenchimento com exemplos, validação no servidor, proteção sem CAPTCHA e confirmação em H3 com foco, inclusive sem JavaScript | Aprovação e commit |
| 07.6 | Motion | `motion-architecture.md` §§4 a 10; MO05-01 a 07; P-2, P-3, O-2, O-3; IM07-15 | GSAP fora do carregamento inicial; testes sob reduced motion (inclusive mudança durante a visita); condição de MO05-01 decidida pela verificação | Aprovação e commit |
| 07.7 | Cena 3D do Method | `3d-architecture.md` §§4 a 13 e §14 (linha 07); 3D06-01 a 09; IM07-04 | Cena parametrizada testada com 3 e 5 etapas; pacote 3D medido (≤ 220 KB); fallbacks e controle "Parar animação"; pôster gerado da cena | Aprovação e commit; pacote acima de 220 KB volta ao usuário |
| 07.8 | Estabilização e dossiê do gate | Seção 2; seção 4 | Critérios da seção 2 cumpridos; dossiê com revisão do agente 07 | Decisão do usuário sobre o gate |

Justificativa da ordem: tudo que é visual depende dos tokens; componentes vêm antes das seções; a navegação no cliente (07.3) é comprovada antes do controle do 3D, como exige a condição 4 do G6; motion e 3D são melhoria progressiva sobre uma página já completa sem JavaScript; o 3D depende do progresso produzido pelo motion e é o incremento de maior risco, por isso fica por último.

## 4. Requisitos por incremento

| Inc. | Requisito | Origem |
|---|---|---|
| 07.0 | Node e pnpm em versão exata; lockfile versionado; `packageManager` pinado | D2, D7; ADR-014; `architecture-base.md` §§3.2, 6.1; IM07-13 |
| 07.0 | Scripts canônicos `dev`, `build`, `start`, `lint`, `typecheck`, `format`, `format:check` | `architecture-base.md` §6.2 |
| 07.0 | Script `test` (acréscimo, entra quando houver testes) | IM07-08 |
| 07.0 | `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitOverride`; `moduleResolution: bundler`; alias `@/*` | ADR-003; `architecture-base.md` §§5.2, 6.3 |
| 07.0 | `skipLibCheck: true` | IM07-06 (fecha a R-6) |
| 07.0 | ESLint flat config com Next.js e TypeScript; Prettier; compatibilidade entre os dois; esqueleto da regra de fronteira | ADR-013; `architecture-base.md` §6.4; IM07-10, IM07-19 |
| 07.0 | Git, Husky e lint-staged; `.gitignore` | D8; ADR-013; `architecture-base.md` §6.6; IM07-11, IM07-12 |
| 07.0 | Árvore `src/` com `app/` mínimo | `architecture-base.md` §4; contexto mestre §16 |
| 07.0 | Liberar só os scripts de build de dependência necessários | IM07-17 |
| 07.1 | Tokens em `src/styles/tokens/` (primitivo, semântico, componente); `globals.css` como única entrada | D10, D18; ADR-012, ADR-015; `design-tokens.md` 1.1 |
| 07.1 | Ponte tipada `lib/design-tokens/` com verificação de sincronia | ADR-015; `architecture-base.md` §§4.5, 7 |
| 07.1 | Regra contra valores arbitrários e primitivos fora de `styles/tokens/` | `architecture-base.md` §6.4; IM07-10 |
| 07.1 | Fontes Source Serif 4 e Source Sans 3 servidas localmente | `design-tokens.md` §6.1; IM07-16 |
| 07.1 | Detecção de reduced motion em `lib/accessibility/` | D15 |
| 07.2 | Inventário de componentes, estados, foco, alvo de 48 px | `design-system.md` §§4 a 7; DS03-01 a 04; UX04-13 |
| 07.2 | Vitest + Testing Library | IM07-07 |
| 07.3 | Rotas, 404 e erro; `error.tsx`, `global-error.tsx`, `not-found.tsx` | UX04-02; D13 |
| 07.3 | Cabeçalho, menu em telas pequenas, rodapé, SkipLink, landmarks | UX04-05 a 07; UX §§7, 11.2 |
| 07.3 | `<Link>` em todos os links internos, sem recarga | 3D06-09; condição 4 do G6 |
| 07.3 | Estado do cabeçalho por provider de `motion/`, sem GSAP; desconto da altura em âncoras e foco | MO05-02, MO05-03; `motion-architecture.md` §5 |
| 07.3 | Metadata API, OpenGraph, Twitter Cards, JSON-LD, sitemap, robots, canônicas | ADR-009; UX04-14; UX §11; AG-04 |
| 07.3 | URL base validada, provisória sem domínio, com noindex | R-3; IM07-05 |
| 07.3 | Módulo único de ambiente validado | `architecture-base.md` §5.5 |
| 07.3 | Playwright + axe | IM07-07 |
| 07.3b | Imagens locais, modelo tipado, primitiva, proporções, otimização, textos alternativos, créditos e conteúdo pendente | IM07-63 a IM07-79 |
| 07.3b | Integrar aos dois projetos provisórios, aos metadados e à decisão de indexação. Testar inclusive falhas e navegação sem JavaScript | IM07-80 a IM07-84 |
| 07.4 | Definir e aprovar os quatro projetos, seus nomes, conceitos e slugs. Integrar as imagens às seções e concluir o `content:check` | IM07-65 a IM07-69, IM07-82 e IM07-83 |
| 07.4 | Seis seções em Server Components, ordem e superfícies | UX04-01, 03, 04, 09, 11, 12; ADR-005 |
| 07.4 | Conteúdo provisório marcado; `content:check` separado do build | IM07-02, IM07-03; C-01 a C-22 |
| 07.4 | Imagens otimizadas, carregamento antecipado perto da tela | ADR-010; P-3 |
| 07.5 | Seis campos, preenchimento com exemplos, aviso de demonstração e link de privacidade, erros e estados de envio | UX §§8.2 a 8.6; IM07-85, IM07-88 a IM07-91 |
| 07.5 | Confirmação de sucesso em H3 com foco, inclusive sem JavaScript | IM07-86; O-1 |
| 07.5 | Zod, Server Action, transporte de demonstração também em produção, campo isca, tempo mínimo e limite de requisições | IM07-09, IM07-87; UX §8.5 |
| 07.6 | Ganchos G-01, G-03 a G-07 e G-09; primitiva de reveal; GSAP sob demanda | `motion-architecture.md` §§4 a 9; MO05-01 a 07 |
| 07.6 | Lint que impede GSAP em `components/` e `app/` | `motion-architecture.md` §13; D16, D17 |
| 07.6 | Critério "telas pequenas e toque" = abaixo de lg ou sem ponteiro fino | IM07-15 |
| 07.6 | View Transitions só se estável no framework; senão corte seco | Condição de MO05-01 |
| 07.6 | Entrada na tela sem cálculo por quadro; mesma preferência de reduced motion no CSS e no JS; imagem da transição não cobre H1 nem foco | P-2; O-2; O-3 |
| 07.7 | Cena, câmera, materiais, luz, orquestração, controle, exibição, carregamento, falhas e camadas | `3d-architecture.md` §§4 a 13; 3D06-01 a 09; UXA-01, UXA-01.1 |
| 07.7 | Cena parametrizada pelo número de etapas, testada com 3 e 5; com menos de 3, só pôster e volta ao usuário | IM07-04; condição 2 do G6 |
| 07.7 | Teto de 220 KB com as versões reais; lista mínima de utilitários Drei | 3D06-04; G6 |
| 07.7 | Altura real da linha do controle (N-3); observação dos 48 px; cor por amostra; pôster da cena | `3d-architecture.md` §14; 3D06-06 |
| 07.7 | Lint que impede imports 3D fora de `three/` | D5; ADR-007 |
| 07.8 | Critérios do gate; matriz fechada; revisão do agente 07 | IM07-01 |

## 5. Decisões aprovadas pelo usuário (IM07)

Aprovadas em 2026-12-10, em resposta às perguntas da Fase 1. Registro em `claude/governance/APPROVED_DECISIONS.md`. Nenhuma é o aceite do gate.

| ID | Decisão |
|---|---|
| IM07-01 | Interpretação do gate "Build estável" (seção 2), com conteúdo provisório marcado aceito; conteúdo real é condição da Etapa 10; Lighthouse na Etapa 08. Texto do gate no roadmap inalterado |
| IM07-02 | Conteúdo provisório em `content/` com marcador visível `[CONTEÚDO: …]`, campo `provisorio: true` e páginas com `noindex` enquanto houver conteúdo provisório |
| IM07-03 | Script `content:check` separado do `pnpm build`, obrigatório antes do deploy (Etapa 10). O build passa com conteúdo provisório |
| IM07-04 | 07.7 implementado antes do C-11, com a cena parametrizada pelo número de etapas e testada com 3 e com 5. Com menos de três etapas, só o pôster, e a decisão volta ao usuário (condição 2 do G6) |
| IM07-05 | `NEXT_PUBLIC_SITE_URL` validada. Sem domínio, o build usa valor provisório e as páginas saem com `noindex`; a URL real é checagem antes do deploy, não do build (R-3) |
| IM07-06 | `skipLibCheck: true`, sem ADR: só pula a checagem de `.d.ts` de bibliotecas e não afrouxa as flags do ADR-003. Atrito de tipos 3D resolvido com adaptadores dentro de `three/`. **Fecha a R-6** |
| IM07-07 | Testes: Vitest + Testing Library (unitários e de componente); Playwright + axe (ponta a ponta e acessibilidade). Cada ferramenta instalada no incremento que a usa primeiro |
| IM07-08 | Script `test` acrescentado aos scripts canônicos. Amplia a seção 6.2 de `architecture-base.md` sem alterá-la |
| IM07-09 | Formulário: Zod no servidor; Server Action na feature `contact`; envio de e-mail atrás de uma interface, com transporte de desenvolvimento; proteção por campo isca e tempo mínimo de preenchimento, sem desafio visual. Provedor real de e-mail é decisão do usuário antes da Etapa 10 (pendência) |
| IM07-10 | Regras de lint: fronteira de imports com `eslint-plugin-boundaries`; se incompatível com o ESLint fixado, `no-restricted-imports`, com aviso ao usuário. Tokens: `@theme` zerado e só com semânticos; primitivos fora do `@theme`; regra local contra valores arbitrários e uso de primitivos fora de `styles/tokens/` |
| IM07-11 | Git: branch `main`; Conventional Commits; commit ao fim de cada incremento só com aprovação do usuário; `.gitignore` com `.DS_Store`, `node_modules`, `.next`, `.env*` (exceto `.env.example`), `coverage`, `test-results`, `*.tsbuildinfo` e `next-env.d.ts` |
| IM07-12 | Identidade do Git usada como está configurada; nenhuma alteração de configuração |
| IM07-13 | Node 26.15.0 fixado em `.node-version` e `engines.node` `">=26.15.0 <27"`. O usuário atualiza o Node antes da Fase 3; se `node -v` ainda indicar 26.14.0, o trabalho para |
| IM07-14 | TypeScript na linha 6.0.x, na última correção conferida no registro antes de instalar. Motivo: `typescript` latest é 7.0.2, mas `typescript-eslint` 8.75.0 exige `>=4.8.4 <6.1.0` |
| IM07-15 | Motion usa o mesmo critério do 3D para "telas pequenas e toque": abaixo de `breakpoint.lg` ou sem ponteiro fino. Conferido com a resposta g do MO05-B: ela define o comportamento (só reveals de opacidade, sem transição entre páginas), não o limiar; o critério só o operacionaliza, sem contradição |
| IM07-16 | Fontes pelos pacotes do Fontsource via pnpm, com arquivos servidos localmente pela aplicação. Licença confirmada na Fase 3, antes da instalação |
| IM07-17 | pnpm 12: listar as dependências que pedem scripts de build e liberar só as necessárias, com aprovação do usuário |
| IM07-18 | CI: verificações locais (hooks e scripts) até a Etapa 10; plataforma de CI é pendência da Etapa 10 |
| IM07-19 | ESLint 10 com `eslint-config-next`: compatibilidade conferida antes de instalar; se incompatível, a maior versão compatível, com aviso ao usuário |
| IM07-20 | Plano de incrementos 07.0 a 07.8 aprovado como está: ordem e escopo da seção 3 |
| IM07-21 | Convenção de nomes dos tokens em CSS: o namespace do Tailwind substitui a categoria do token (`color.surface.canvas` → `--color-surface-canvas`; `motion.duration.fast` → `--transition-duration-fast`; `layout.content-max` → `--container-content-max`); primitivos com prefixo `--primitive-`; a ponte usa o nome da Etapa 02 como chave |
| IM07-22 | Categorias de nível único (tipografia, raio, sombra, z-index, motion, layout, larguras do TC-02): o literal fica num primitivo de mesmo caminho e o nome da Etapa 02 vira o semântico que aponta para ele (ADR-015: literais só no nível primitivo) |
| IM07-23 | **Interpretação**, sem TC: `--spacing-N` é alias semântico 1:1 do primitivo `space.N`, sem valor novo. Concilia o ADR-015 (componentes só consomem semânticos) com o `design-system.md` 1.1, que usa `space.*` direto |
| IM07-24 | Exceções ao "`@theme` só com semânticos": breakpoints com valor literal num `@theme` de `primitive.css` (media queries não aceitam `var()`); `focus.ring.width`/`offset`, `layout.grid.columns.*` e `motion.distance.subtle` como semânticos fora do `@theme`, no `:root`; pesos tipográficos só dentro dos tokens `text-*` |
| IM07-25 | Tema padrão do Tailwind zerado com `--*: initial`; semânticos em `@theme static`, sem `inline` (utilitários apontam para o semântico; todas as variáveis no `:root` para a ponte) |
| IM07-26 | Vitest entra no 07.1 (coerente com a IM07-07), ambiente Node; script `test`; teste de sincronia CSS ↔ ponte e oráculo de valores do `design-tokens.md` só dentro do teste |
| IM07-27 | Regra local de lint, sem dependência nova (`@eslint/css` não adotado): classes sem valores arbitrários, numéricos fora dos tokens ou montados dinamicamente, inclusive em template literals e em auxiliares (`cn`, `clsx` e similares); primitivos e cores literais proibidos fora de `src/styles/tokens/`, também em CSS, por parser de texto local |
| IM07-28 | Fontes por `next/font/local` com os arquivos variáveis do Fontsource (latin, eixo de peso); sans com Arial ajustada. A pilha do serif é o TC-04 |
| IM07-29 | Reduced motion no CSS: durações semânticas a `0ms` e `motion.distance.subtle` a `0` sob `prefers-reduced-motion: reduce`; `lib/accessibility/` com `REDUCED_MOTION_QUERY`, `getPrefersReducedMotion`, `subscribeReducedMotion` e `usePrefersReducedMotion` (servidor = `true`) |
| IM07-30 | Sem `component.css`: o `design-system.md` 1.1 não define token de componente |
| IM07-31 | Ponte só no cliente por verificação em tempo de execução, sem o pacote `client-only` |
| IM07-32 | Dependências do 07.1: `vitest` 5.1.2, `vite` 8.4.2 (peer do Vitest), `@fontsource-variable/source-serif-4` 5.3.2 e `@fontsource-variable/source-sans-3` 5.3.2, versão exata |
| TC-04 | Acréscimo ao baseline G2: pilha de fallback de `font.family.display` passa a ser fonte substituta ajustada (Times New Roman), Georgia, `serif`; motivo: evitar CLS na troca da fonte. Seção 6.1 não reescrita; `font.family.sans` com Arial ajustada, já na pilha aprovada |
| IM07-33 | Destinos dos componentes do 07.2: `Button`, `Link` e `SkipLink` em `components/primitives/`; `Container`, `Section` e `Grid` em `components/layout/`. Um arquivo por componente, exports nomeados, sem barrel. `SkipLink` montado por `app/` (design-system.md §17) |
| IM07-34 | Superfície inversa: `Section` grava `data-surface="inverse"`; `@custom-variant inverse` aplica as cores de texto, borda e foco aos descendentes (design-system.md §5.2; TC-01). `Section` aninhada com outra superfície não é suportada; `Button primary` não é suportado em superfície inversa (nenhum uso na UX04-11) |
| IM07-35 | `@custom-variant hover-fine` (hover só com ponteiro fino, exceto `disabled` e `aria-disabled`) e `@custom-variant press` (active, com as mesmas exceções) |
| IM07-36 | Lacunas da especificação preenchidas com tokens existentes: padding horizontal do `Button` `space.6` e gap `space.2`; hover do `Button secondary` em superfície inversa = sublinhado do rótulo; anel de foco por `outline` segue o raio do controle (`radius.sm` no `Button`) no lugar do `radius.xs` da §6, registrado como acréscimo na §17 do `design-system.md` (versão 1.2), sem alterar a §6 |
| IM07-37 | Aprovação do TC-05 (hover do `Link inline` com sublinhado mais evidente, design-system.md §5.2) |
| IM07-38 | `Link` escolhe o elemento pelo `href`: `/…` (exceto `//…`) usa `next/link`, sem recarga (3D06-09); `#…` usa `<a>`; `//…`, `http(s):`, `mailto:`, `tel:` e demais são externos, com `<a>` e sem `target="_blank"` por padrão. Caso `//…` testado |
| IM07-39 | `Button` `loading`: `aria-disabled="true"` e guarda de clique só quando `loading` é verdadeiro; usado só em árvore cliente (formulário do 07.5); o andamento é anunciado pela região de status do formulário (07.5) |
| IM07-40 | Fronteira interna de `components/`: `shared` → `layout` → `primitives`; `primitives/` em modo arquivo (um componente não importa outro; só `action-styles.ts`, mapa de classes compartilhado por `Button` e `Link`); teste importa só o próprio componente |
| IM07-41 | Dependências do 07.2, versão exata: `jsdom` 31.2.0, `@testing-library/react` 16.3.3, `@testing-library/dom` 10.4.2 (peer), `@testing-library/user-event` 14.6.15, `axe-core` 4.14.1 (MPL-2.0, só desenvolvimento). Sem `jest-dom` nem `vitest-axe`; ambiente jsdom por arquivo. Sem `@vitejs/plugin-react`: se o JSX não compilar, sem mudar o `tsconfig.json` nem instalar nada, volta ao usuário |
| IM07-42 | Visualização dos componentes por rota temporária fora do Git (`src/app/preview-07-2/`), com `pnpm dev`; parada para o usuário; apagada só depois do ok do usuário, antes do commit |
| IM07-43 | `@utility` (`focus-ring`, `grid-columns-layout`) e `@custom-variant` (`inverse`, `hover-fine`, `press`) em `src/styles/utilities.css`, importado por `globals.css` |
| TC-05 | Acréscimo ao baseline G2: semântico `text.decoration.thickness-emphasis` → primitivo de traço de `2px` já existente (`--primitive-stroke-2`), sem literal novo; uso: sublinhado do `Link inline` no hover (design-system.md §5.2, "sublinhado mais evidente") |
| IM07-44 | `next.config.ts` com `agentRules: false` e `experimental.agentUpgrade: false`: o `next dev` não escreve `AGENTS.md` na raiz, reservada (CLAUDE.md). Opções documentadas no Next.js 16.5.1 (`node_modules/next/dist/docs/app/api-reference/config/next-config-js/agentRules.md` e `agentUpgrade.md`); `agentUpgrade: false` também desliga os avisos de atualização e de segurança do Next no `next dev` e no `next build`. Motivo de manter as duas: teste de 2026-12-12 só com `agentRules: false` — o `next dev` criou o `AGENTS.md` com o bloco de atualização ("Generated upgrade instructions in AGENTS.md"). Compensação: conferência de segurança (`pnpm audit` e atualizações de segurança do Next 16) como passo fixo do começo de cada incremento (`NEXT_ACTIONS.md`). `AGENTS.md` criado pelo `next dev` apagado, sem commit |
| IM07-45 | Tailwind lê só `src/` (`@import "tailwindcss" source("../")` em `globals.css`; documentação do Tailwind v4.3, "Detecting classes in source files" > "Setting your base path") e verificação automática do CSS gerado (`src/styles/tokens/generated-css.test.ts`, no `pnpm test`): falha com classe arbitrária, fração ou cor literal fora dos primitivos. Inclui `@source not inline("ring")` (mesma página, "Explicitly excluding classes"), aprovado explicitamente pelo usuário, porque "ring" dos nomes de token gerava utilitário com largura e cores literais. Corrige o defeito registrado na seção 8 |
| IM07-46 | Exceções ao Server First no 07.3, cada uma com necessidade registrada: (a) `app/error.tsx` (client exigido pelo Next); (b) `app/global-error.tsx` (client exigido pelo Next, com `<html lang="pt-BR">` e `<body>` próprios e `globals.css` importado); (c) `motion/providers/header-state-provider.tsx` (IntersectionObserver e contexto); (d) `app/_components/header-frame.tsx` (aplica o estado em `data-header-state`; o restante do cabeçalho, Server, entra como `children`); (e) `app/_components/mobile-menu.tsx` (diálogo); (f) `app/_components/anchor-focus.tsx` (foco no heading de destino). Demais rotas e componentes em Server Components; `/projetos/[slug]` com `generateStaticParams` e `dynamicParams = false` (slug desconhecido vira 404 estático) |
| IM07-47 | Cabeçalho, rodapé e menu compostos em `app/_components/` (pasta privada, ignorada pelo roteador), nunca em `components/shared/` (design-system.md §4.4). `layout.tsx` monta `SkipLink` (primeiro focável) → `HeaderStateProvider` → `<header>` com `<nav aria-label="Principal">` → `<main id="conteudo" tabIndex={-1}>` → rodapé. Rodapé = `<footer>` com `Section surface="inverse"` e `Container`, `<nav aria-label="Rodapé">` com `id="navegacao-rodape"`. Componentes do 07.2: `Link` (`standalone`; `secondary` no "Contato"), `Button quiet` ("Menu"/"Fechar"), `Container`, `Section`, `Grid` |
| IM07-48 | Menu de telas pequenas com `<dialog>` e `showModal()` (fundo inerte, `Esc`, camada superior e devolução do foco nativos); troca em `breakpoint.md`; foco no primeiro link ao abrir; `aria-expanded` no botão; fecha ao cruzar `md` e ao escolher um link, com foco no heading de destino (IM07-51). Sem JavaScript, "Menu" é um `Link` para `#navegacao-rodape` (mesmas âncoras). **Ajuste do usuário:** a troca `Link` → `Button` acontece só depois da montagem (`useEffect`), nunca na primeira renderização, para não haver erro de hidratação; o teste de erro de console cobre esse caso |
| IM07-49 | Cabeçalho `sticky top-0 z-header h-20` (5rem: controles de 48 px + `py-4`) e `scroll-padding-top: calc(var(--spacing-20) + var(--spacing-4))` no `html`, que desconta a altura nas âncoras e na rolagem que acompanha o foco (técnica W3C C43, suficiente para o WCAG 2.4.11). **Sem TC-06**: só tokens `space.*` existentes. Acoplamento entre `h-20` e o cálculo comentado e testado (altura de 80 px; foco nunca sob o cabeçalho) |
| IM07-50 | Estado "topo"/"discreto" do cabeçalho por `HeaderStateProvider` em `motion/providers/`, sem GSAP (MO05-02, MO05-03): IntersectionObserver sobre uma sentinela `aria-hidden` no topo, sem cálculo por quadro (P-2); servidor envia `data-header-state="topo"` (estado sem JavaScript); reduced motion a `0ms` pelo token `duration-fast` (IM07-29). Regra de fronteira fechada antes do primeiro arquivo de `motion/` (IM07-10): elemento `motion-providers` (`src/motion/providers`); `app/` importa só esse elemento de `motion/`; prova por violação proposital |
| IM07-51 | Foco no heading de destino (UX §§7.2 e 11.6) por delegação de clique em links internos com âncora (cabeçalho, menu, rodapé): heading com `tabIndex=-1`, `focus({ preventScroll: true })`, sem roubar o foco na volta pelo histórico. Sem JavaScript, vale o comportamento nativo da âncora |
| IM07-52 | Conteúdo provisório mínimo (IM07-02), sem adiantar o 07.4: `src/types/content.ts`, `src/content/office.ts` (nome provisório "Arch Studio") e `src/content/projects.ts` (dois projetos, `casa-provisoria-1` e `casa-provisoria-2`), todos com `provisorio: true` e marcador visível `[CONTEÚDO: …]` no H1, nos textos e no rodapé; seções da principal só com `id` e H2 (Projetos com a lista de links); e-mail e WhatsApp só como marcador, sem link (C-08) |
| IM07-53 | `@playwright/test` 1.66.0 (Apache-2.0) e `@axe-core/playwright` 4.14.1 (MPL-2.0; usa `axe-core ~4.14.1`), versão exata, só desenvolvimento; download só do Chromium headless shell (`playwright install --only-shell chromium`); WebKit na Etapa 09. Testes em `tests/*.spec.ts` contra o build de produção (`webServer` com `pnpm build && pnpm start -p 3100`, `reuseExistingServer: false`); script `test:e2e` como ampliação dos scripts canônicos (padrão da IM07-08); `blob-report/` no `.gitignore`. **Ajuste do usuário:** antes de instalar, confirmar onde a idade mínima de publicação do pnpm está configurada (inclusive `pnpm-workspace.yaml`) e o valor efetivo; se uma das versões não passar, trazer ao usuário a versão anterior que passa, sem contornar a regra |
| IM07-54 | Critério de prova da navegação no cliente (3D06-09; condição 4 do G6), em cada caso (ida principal → projeto, volta pelo histórico, âncora de outra página `/#contato`), com os três sinais juntos: (a) marcador gravado em `window` antes do clique continua existindo; (b) nenhuma requisição com `resourceType` `document`; (c) `performance.getEntriesByType('navigation').length === 1`. Na volta, também um segundo marcador gravado na página de projeto (descarta a restauração pelo bfcache após navegação real) e `scrollY` restaurado com tolerância de 1 px (só arredondamento de subpixel; `scrollY` anterior obrigatoriamente maior que 100). Na âncora, o topo do H2 abaixo da borda inferior do cabeçalho |
| IM07-55 | `noindex` sem bloquear o rastreamento: `robots.txt` sem `Disallow`; meta robots pela Metadata API e cabeçalho `X-Robots-Tag` por `headers()` no `next.config.ts`. **Ajuste do usuário:** o `X-Robots-Tag` segue o mesmo critério da meta robots (URL provisória ou conteúdo provisório), vindo de uma única fonte, não fixo; `error.tsx` e `global-error.tsx` também com `noindex` (404 pelo próprio Next); testes dos dois casos (indexável e não indexável) |
| IM07-56 | `zod` 4.6.7 (MIT) no 07.3, versão exata, com a mesma conferência de idade mínima da IM07-53; módulo único de ambiente em `src/lib/env/` (`architecture-base.md` §5.5) com `NEXT_PUBLIC_SITE_URL` obrigatória e validada, importado pelo `next.config.ts` para o `pnpm build` falhar quando a variável faltar ou for inválida; valor provisório `https://arch-studio.invalid` (TLD reservado, RFC 6761), que também define "URL provisória". `.env.development` (`http://localhost:3000`) e `.env.production` (`https://arch-studio.invalid`) versionados, como exceção ao `.gitignore` da IM07-11, só com chaves `NEXT_PUBLIC_*`, com teste que barra outras chaves. **Ajuste do usuário:** o teste de build inválido prova que falha antes de escrever em `.next/` (ou usa pasta isolada), não afeta o build da verificação e tem o tempo acrescentado informado |
| IM07-57 | JSON-LD (UX04-14) com tipos do schema.org V30.1: `Organization` (não há tipo para escritório de arquitetura; `ProfessionalService` está descontinuado) e `WebSite` na principal; `CreativeWork` e `BreadcrumbList` (`ListItem`) nas páginas de projeto. Serialização com `JSON.stringify` e escape de `<` como `\u003c` (guia JSON-LD do Next.js 16.5.1, `node_modules/next/dist/docs/app/guides/json-ld.md`), também de `>`, `&`, U+2028 e U+2029; teste com `</script>` no conteúdo |
| IM07-48 (complemento) | A troca `Link` → `Button` do "Menu" depois da hidratação usa `useSyncExternalStore` (valor do servidor `false`, do cliente `true`), sem efeito e sem `setState`. Substitui o `requestAnimationFrame` dentro do `useEffect`, que satisfazia a regra `react-hooks/set-state-in-effect` mas contornava a intenção dela. O controle negativo da hidratação foi repetido: com o valor do cliente forçado no servidor, os testes do menu falham com o erro de hidratação do React (#418) |
| IM07-49 (complemento) | Isenção do desconto no próprio cabeçalho e no `SkipLink`: `scroll-margin-top` negativo, de mesmo valor do `scroll-padding-top`, em `:where(header *, [href="#conteudo"])`. Motivo: com a página rolada, dar foco a um elemento do cabeçalho fixo fazia o navegador rolar a página para cima, para "revelá-lo" da faixa descontada (de 600 para 232 px em tela larga e para 170 px em tela estreita, teste de 2026-12-12), o que também abria o menu com a página no topo. Teste de regressão nas duas larguras |
| IM07-54 (correção) | O sinal (c) passa a ser "`performance.timeOrigin` igual ao gravado antes da navegação", no lugar de "`performance.getEntriesByType('navigation').length === 1`". Motivo: o controle negativo com navegação real (recarga) mostrou que o critério anterior não distingue recarga, porque cada documento novo também começa com uma entrada de navegação; a origem de tempo é própria de cada documento. Com recarga, o novo (c) falhou na ida e na volta, junto com (a) e (b). Os sinais (a) e (b), o segundo marcador contra o bfcache e a tolerância de 1 px na rolagem continuam como aprovados |
| IM07-58 | Testes de foco sob o cabeçalho (`tests/foco-cabecalho.spec.ts`) também no WebKit do Playwright (WebKit 27.2, revisão `webkit-2405`, mesmo Playwright 1.66.0), nas duas larguras (1280×720 e 390×844), com Shift+Tab subindo a página e foco no cabeçalho com a página rolada; o resto da suíte continua só no Chromium (amplia a IM07-53). No WebKit do macOS, `Alt+Tab` e `Alt+Shift+Tab` no lugar de `Tab` e `Shift+Tab`. Controle negativo: com `Tab` puro no WebKit, 0 de 13 links recebem foco (o foco fica no `<body>`) e os 6 testes de teclado do arquivo falham. Commit separado `test(07.3)` |
| IM07-59 | "Studio Arch" passa a ser o nome real do escritório, decidido pelo proprietário em 2026-12-16 para coincidir com a logo aprovada (logo principal horizontal, secundária empilhada e o símbolo da planta áurea). Substitui a IM07-52 somente no ponto do nome ("Arch Studio"): `office.name` = "Studio Arch", com `provisorio: true` mantido no objeto, porque descritor, posicionamento e contato ainda são marcadores (sem flag por campo; o modelo completo é do 07.4). A URL provisória da IM07-56 só muda de grafia, para `https://studio-arch.invalid` (continua `.invalid`, não indexável e acionando `isProvisionalSiteUrl`); nenhum domínio real é usado. `ux-architecture.md` 1.1 → 1.2: nome do escritório na seção 1, origem do Nome na 9.1 e C-01 dividido em C-01a (nome, resolvido) e C-01b (descritor de atividade, P1 pendente) na seção 10; tabela de conformidade do G4 mantida como registro; C-03 sem alteração. Fonte: decisão do proprietário, o que cumpre a regra "nenhum fato sobre o escritório inventado". Commits separados: registro da decisão, renomeação (`chore`) e registros |
| IM07-60 | Sistema da marca (passagem `passagem-marca.md`, aprovada pelo usuário em 2026-12-16): símbolo "planta áurea" e três versões, para fundo claro e escuro; cores só de tokens existentes, argila só sobre claro; área de proteção = altura do símbolo ÷ φ, entre elementos; mínimos de 140 px (principal) e 200 px (secundária). Incremento próprio 07.3a. SVGs em `public/brand/` e `src/app/icon.svg`, cópias sem edição, únicas exceções à cor literal da IM07-27, com teste das cores contra `primitive.css`. Logo por `next/image`: principal a 32 px no cabeçalho (24 px abaixo de `breakpoint.sm` se não couber a 320 px), link para `/`, `h-20` mantido; secundária inversa a 64 px no rodapé, sem link. Favicon fiel ao símbolo, com limitação aceita a 16 px e em abas escuras. Sem token novo. Fecha o C-03 |
| IM07-60 (complemento) | O favicon sai da detecção de classes do Tailwind: `@source not "./icon.svg"` em `src/app/globals.css`, logo depois do `@source not inline("ring")` (Tailwind v4.3, "Detecting classes in source files" > "Explicitly ignoring specific paths"). Motivo: na comparação do passo 4 da Fase 3, o `icon.svg` acrescentou uma classe ao CSS gerado, `.transform`, extraída dos atributos `transform="..."` do SVG, com cinco `@property` (`--tw-rotate-*`, `--tw-skew-*`): 137 classes e 26.732 bytes com o arquivo, 136 e 26.144 sem. Sem cor literal (o teste da IM07-45 passaria), mas CSS morto. Com a exclusão, a lista com o `icon.svg` é idêntica à de antes dele (136 classes, sem `.transform`), e `src/styles/tokens/brand-assets.test.ts` confere que a exclusão existe no `globals.css`. O `icon.svg` continua cópia sem edição |
| IM07-61 | Studio Arch é a marca definitiva do escritório fictício. O proprietário pode aprovar conteúdo conceitual como definitivo para o portfólio. |
| IM07-62 | Inserir o 07.3b entre o sistema da marca e as seções. |
| IM07-63 | Admitir fotografias autorizadas, renders e visualizações, inclusive com IA, com origem, condições de uso e aprovação do proprietário. |
| IM07-64 | Reservar a área da imagem pendente com marcador visível e `provisorio: true`. A reserva não conta para o mínimo. |
| IM07-65 | Manter os dois projetos provisórios no 07.3b. Definir e aprovar nomes, conceitos e slugs dos quatro projetos no 07.4. |
| IM07-66 | Mínimo de quatro imagens distintas por projeto, capa incluída. Objetivo editorial de seis, em ordem narrativa. |
| IM07-67 | Hero com imagem aprovada de projeto desde o primeiro quadro, texto alternativo e crédito contextuais. |
| IM07-68 | Imagem opcional do Studio, sem retratos individuais inicialmente. |
| IM07-69 | Arquivos em `public/images/` por finalidade e slug, com caminhos locais e dimensões explícitas. Slugs provisórios no 07.3b. Marca em `public/brand/`. |
| IM07-70 | Registrar origem, autoria, condições de uso, créditos e aprovação. Originais de produção sob guarda do proprietário, fora do Git. |
| IM07-71 | Modelo tipado com textos traduzíveis separados, capa e galeria ordenada, reutilizável no Hero e no Studio. |
| IM07-72 | `ArchitecturalImage` em `components/primitives/` com `next/image`, Server First, sem dependência de features, busca de dados ou animações. |
| IM07-73 | Reservar a proporção intrínseca, manter texto acessível em falhas e usar tokens existentes, sem sombra, moldura ou arredondamento. |
| IM07-74 | Usar WebP com o otimizador do Next. Comparar AVIF na Etapa 08. Qualquer dependência adicional exige nova aprovação. |
| IM07-75 | `localPatterns` limitado a `/images/**` e `/brand/**` com `search: ""`. Sem fontes remotas. Preservar a IM07-44. |
| IM07-76 | No máximo um `preload` editorial por página para a candidata clara a LCP. Demais imagens editoriais sob demanda. Preservar a marca. |
| IM07-77 | `sizes` conforme a grade e os tokens existentes para largura completa, metade e dois terços. |
| IM07-78 | Aplicar os limites de preparação abaixo, normalizar a orientação e remover GPS e metadados pessoais desnecessários, sem ferramenta adicional. |
| IM07-79 | Texto alternativo contextual, `alt=""` nas decorativas e créditos sobre superfície opaca. Identificar o portfólio conceitual e preservar o título como nome do link. |
| IM07-80 | OpenGraph e `summary_large_image` com imagem válida, `summary` sem ela. Imagens autorizadas no `CreativeWork` conceitual. |
| IM07-81 | Conteúdo conceitual aprovado pode receber `provisorio: false`. URL provisória, conteúdo provisório ou imagem obrigatória pendente mantêm `noindex`. |
| IM07-82 | O 07.3b pode antecipar validações reutilizáveis. Integrar as oito categorias abaixo ao `content:check` no 07.4, fora do build e obrigatório antes do deploy. |
| IM07-83 | Capa e sequência narrativa nas duas páginas existentes no 07.3b. Quatro projetos e seções completas no 07.4. Motion no 07.6. |
| IM07-84 | Testar imagens, acessibilidade, navegação sem JavaScript, falhas, estabilidade, antecipação, SEO e indexação. Comparar classes do Tailwind e executar três ciclos verdes. |

IM07-21 a IM07-32 e TC-04 foram aprovados pelo usuário em 2026-12-11, em resposta à Fase 1 do Incremento 07.1. A IM07-28 foi aprovada como mudança de pilha registrada como TC-04, não como IM; a IM07-23 é interpretação, sem TC.

IM07-33 a IM07-43 e TC-05 foram aprovados pelo usuário em 2026-12-12, em resposta à Fase 1 do Incremento 07.2. A IM07-36 também foi registrada como acréscimo na seção 17 do `design-system.md` (versão 1.2), e o TC-05 na seção 16 do `design-tokens.md` (versão 1.3), sem reescrever as seções 6 e 8.3 desses documentos.

IM07-44 e IM07-45 foram aprovados pelo usuário em 2026-12-12, na parada da visualização da Fase 2 do Incremento 07.2.

IM07-46 a IM07-57 foram aprovados pelo usuário em 2026-12-12, em resposta à Fase 1 do Incremento 07.3: IM07-46, 47, 49, 50, 51, 52, 54 e 57 como propostos; IM07-48, 53, 55 e 56 com os ajustes registrados na tabela. Nenhum token novo: o desconto do cabeçalho usa só `space.*` (sem TC-06).

Os complementos da IM07-48 e da IM07-49 e a correção da IM07-54 foram aprovados pelo usuário em 2026-12-13, na revisão do Bloco A do 07.3. A IM07-58 foi aprovada pelo usuário em 2026-12-16, depois do commit do Bloco B, com o download do WebKit. As linhas originais da IM07-48, da IM07-49 e da IM07-54 ficam como aprovadas em 2026-12-12; o complemento ou a correção prevalece no que altera.

A IM07-59 foi decidida pelo proprietário e aprovada pelo usuário em 2026-12-16, na proposta de renomeação anterior ao 07.4. A linha original da IM07-52 fica como aprovada em 2026-12-12; a IM07-59 prevalece no ponto do nome.

A IM07-60 foi aprovada pelo usuário em 2026-12-16: o sistema da marca fora do repositório, e os ajustes nas respostas às perguntas da Fase 1 do 07.3a (incremento próprio, `next/image`, favicon fiel com limitação, proteção entre elementos) e ao plano (teste a 320 px, atualização de pacote em commit separado, cores do teste lidas de `primitive.css`). O complemento da IM07-60 foi aprovado pelo usuário em 2026-12-17, na parada do passo 4 da Fase 3 do 07.3a; a linha original fica como aprovada em 2026-12-16, e o complemento prevalece no que altera.

**Nota de revisão de 2026-12-17 (IM07-61 a IM07-84).** O usuário aprovou o portfólio conceitual e o escopo do 07.3b. A IM07-62 acrescenta o incremento à ordem da IM07-20. A IM07-61 complementa a IM07-59 e a IM07-81 preserva a decisão central de indexação. A aprovação das regras não encerra as pendências de publicação nem o gate.

**Preparação dos arquivos (IM07-78)**

| Uso | Dimensão máxima | Peso máximo |
|---|---|---|
| Hero e capas | 2880 px no lado maior | 2 MB |
| Galeria | 2560 px no lado maior | 1,5 MB |
| Studio | 1920 px no lado maior | 1 MB |
| Compartilhamento social | 1200 × 630 px | 300 KB |

Na Etapa 08, comparar as variantes entregues pelo Next com as metas iniciais de 200 KB para o Hero em telas pequenas, 400 KB para o Hero em desktop e 250 KB por imagem da galeria. A avaliação considera resolução, densidade de tela e qualidade visual.

**Oito verificações de imagens no `content:check` (IM07-82)**

1. Existência dos arquivos e validade dos caminhos.
2. Presença das capas e da imagem obrigatória do Hero.
3. Pelo menos quatro imagens distintas por projeto, incluindo a capa.
4. Validade das dimensões declaradas.
5. Texto alternativo adequado à função informativa ou decorativa.
6. Origem registrada e crédito obrigatório presente.
7. Ausência de conteúdo pendente ou provisório. Conteúdo conceitual aprovado pode ser definitivo.
8. Presença das imagens sociais exigidas para publicação.

A revisão humana avalia a coerência arquitetônica, a fidelidade das descrições e a autorização de uso.

**Limitações aceitas do 07.3** (aprovadas com as decisões; entram também no registro do incremento):

- o Tab dentro do `<dialog>` modal nativo inclui a interface do navegador no ciclo (o resto da página fica inerte);
- o `scroll-padding` na rolagem que acompanha o foco: comprovado no WebKit 27.2 do Playwright (motor do Safari, macOS); Safari no iOS e no macOS reais continuam na Etapa 09 (redação aprovada pelo usuário em 2026-12-16, IM07-58; antes: "sem garantia no Safari; comprovação na Etapa 09, com WebKit");
- o download só do Chromium headless shell (`--only-shell`) impede depurar os testes com o navegador visível;
- o tipo `Organization` do JSON-LD será revisto com o conteúdo real (`LocalBusiness`, se houver endereço divulgado, C-19).

**Limitações conhecidas da regra de tokens (IM07-27).** A regra lê o código-fonte, não o CSS gerado:

- classes montadas em tempo de execução (concatenação com variáveis, valores vindos de props, de `content/` ou de dados) não são verificáveis; um fragmento terminado em hífen ou colado a uma expressão de template literal é rejeitado como "classe montada dinamicamente", mas um nome completo guardado em variável e passado adiante só é verificado no ponto em que aparece como texto num contexto de classe (`className`, `class`, `cn`, `clsx`, `cx`, `cva`, `twMerge`, `twJoin`, `tw`, `classNames`);
- fora desses contextos, só o padrão inequívoco de valor arbitrário (`-[` , `-(`, `[propriedade:valor]`) é rejeitado; números fora da escala e frações só são verificados nos contextos de classe;
- auxiliares com outro nome não são reconhecidos: um auxiliar novo entra na lista `CLASS_HELPERS` do `eslint.config.mjs`;
- no CSS fora de `src/styles/tokens/`: rejeita `--primitive-`, cores literais (hexadecimal e funções de cor) e classes inválidas em `@apply`; nomes de cor (`red`, `white`) e outros literais (comprimentos, durações) não são verificados;
- frações (`w-1/2`, `aspect-16/9`) e números fora da escala `space.*` são rejeitados em todos os utilitários, exceto contagens estruturais (`col-span`, `col-start`, `col-end`, `row-*`, `order`, `line-clamp`, `flex`, `grow`, `shrink`) e `opacity-0`/`opacity-100`; uma exceção nova exige decisão do usuário.

## 6. Versões fixadas no 07.0 (2026-12-10)

Fontes: registro npm (`registry.npmjs.org`; `pnpm view`, consultado em 2026-12-10 imediatamente antes da instalação) e `nodejs.org/dist/index.json` (2026-12-10). Todas instaladas com versão exata (`-E`), sem `--force`, `--legacy-peer-deps` nem overrides. O lockfile passou a política de cadeia de suprimentos do pnpm sem exceção.

| Item | Versão fixada | Observação |
|---|---|---|
| Node.js | 26.15.0 ("Lithium", LTS, 2026-12-07) | `.node-version` e `engines.node` `">=26.15.0 <27"` (IM07-13); ativo pelo nvm |
| pnpm | 12.28.0 | `packageManager`; o pnpm 12.26.0 instalado passou à 12.28.0 sozinho (opção A) |
| next | 16.5.1 | `engines.node` `>=20.9.0` |
| react / react-dom | 19.3.1 | |
| typescript | 6.0.3 | última da linha 6.0; latest 7.0.2 descartado (IM07-14) |
| tailwindcss / @tailwindcss/postcss | 4.3.5 | |
| postcss | 8.5.34 | |
| eslint | **9.39.5** | não a 10.16.0: ver abaixo e risco da seção 12 (IM07-19) |
| eslint-config-next | 16.5.1 | peer `eslint >=9.0.0`, `typescript >=4.8.4 <6.1.0` |
| eslint-plugin-boundaries | 7.4.5 | peer `eslint >=6.0.0`; compatível, sem necessidade de `no-restricted-imports` |
| eslint-config-prettier | 10.2.0 | |
| prettier | 3.10.2 | |
| husky / lint-staged | 9.1.7 / 17.7.0 | lint-staged exige Node `>=22.22.1` |
| @types/react / @types/react-dom | 19.3.3 / 19.3.0 | |
| @types/node | **26.6.11** | não a 26.6.12, publicada em 2026-12-10 e bloqueada pela idade mínima de publicação do pnpm; a 26.6.12 exigia exceção num `pnpm-workspace.yaml`, que foi apagado (decisão do usuário) |

**ESLint 10 incompatível (IM07-19).** O `eslint-config-next` 16.5.1 depende de `eslint-plugin-react` 7.37.5 (peer até `^9.7`), `eslint-plugin-import` 2.32.0 (até `^9`) e `eslint-plugin-jsx-a11y` 6.10.2 (até `^9`). Fixada a maior versão compatível, 9.39.5. O registro marca essa versão como "no longer supported"; mantida por decisão do usuário (risco na seção 12).

**Scripts de build de dependências (IM07-17).** Nenhuma dependência pediu para rodar script de instalação (`node_modules/.modules.yaml` sem builds ignorados; `sharp` 0.35.6, `@tailwindcss/oxide` e `unrs-resolver` sem script de instalação no registro). Nada foi liberado.

**Fontsource (IM07-16).** `@fontsource/source-serif-4`, `@fontsource/source-sans-3` e as variantes `-variable`, versão 5.3.2, todas com licença OFL-1.1 (registro npm, 2026-12-10), compatível com o G2. Instalação no 07.1.

**View Transitions.** O guia do Next.js (`nextjs.org/docs/app/guides/view-transitions`, atualizado em 2026-11-16) diz que funcionam no App Router sem configuração, com React 19.3, sem marcar o recurso como experimental. A condição de MO05-01 é decidida no 07.6.

**`postcss.config.mjs` e a seção 6.5 de `architecture-base.md`.** "Sem arquivo JavaScript de configuração" refere-se ao antigo `tailwind.config.js`. O `postcss.config.mjs` é exigido pela integração do Tailwind CSS v4 com o Next.js e só registra o plugin `@tailwindcss/postcss`, sem configurar tokens nem tema; o tema continua CSS-first (ADR-012).

View Transitions: o guia do Next.js (`nextjs.org/docs/app/guides/view-transitions`, atualizado em 2026-11-16) diz que funcionam no App Router sem configuração, com React 19.3, sem marcar o recurso como experimental. A condição de MO05-01 é decidida no 07.6.

**Atualização de segurança do Next (2026-12-16, aprovada pelo usuário).** `next` e `eslint-config-next` de 16.5.1 para **16.5.2**, versão exata, com o lockfile (`@next/env`, `@next/eslint-plugin-next` e `@next/swc-darwin-arm64` acompanham). Origem: conferência de segurança do começo do 07.3a (IM07-44). O `pnpm audit` não acusava nada ("No known vulnerabilities found"), mas a release v16.5.2 (`github.com/vercel/next.js/releases/tag/v16.5.2`, 2026-12-15) corrige 8 avisos, 5 altos e 3 moderados. Os que alcançam o projeto: XSS por prefetch de link de outra origem no App Router (GHSA-v7pf-f7p7-pj9g) e negação de serviço na Image Optimization (GHSA-8887-pcm3-cj28, GHSA-7v27-pfr2-q832); os de Server Action (GHSA-4f2j-f7g9-g3gf, GHSA-rq6j-fh97-5944) importam a partir do 07.5. A 16.5.2 era a correção estável mais recente da linha 16.5.x (`latest`) e já tinha passado da idade mínima de publicação do pnpm (padrão de 1440 min; `next` publicado em 2026-12-15T18:55Z, conferido em 2026-12-17T02:19Z). Verificação: instalação limpa com `--frozen-lockfile` e `lint`, `typecheck`, `format:check`, `test` (280), `build` e `test:e2e` (55: 44 no Chromium, 11 no WebKit), todos com exit 0, sem aviso e sem `AGENTS.md`. Commit separado do 07.3a. A tabela acima continua como registro do 07.0.

## 7. Registro do Incremento 07.0 — fundação (concluído em 2026-12-10)

**Commit:** `090f3ca` — `chore(07.0): fundação do projeto Next.js`, aprovado pelo usuário. Inclui também, pela primeira vez sob versionamento, a documentação e a governança existentes (raiz, `claude/`, `docs/`).

**Criado:** repositório Git local (`git init -b main`, sem remoto e sem mudança de configuração global); `.gitignore` (IM07-11, mais `.claude/settings.local.json`, aprovado pelo usuário); `.node-version`; `package.json` (`packageManager`, `engines`, scripts canônicos, `prepare: husky`, lint-staged); `pnpm-lock.yaml`; `tsconfig.json` (flags do ADR-003, `skipLibCheck`, `moduleResolution: bundler`, `@/*`); `next.config.ts`; `postcss.config.mjs`; `eslint.config.mjs`; `.prettierrc.json`; `.prettierignore` (exclui `docs/`, `claude/`, `CLAUDE.md`, `README.md` e o lockfile); `.husky/pre-commit` (lint-staged e typecheck); `src/app/` mínimo (`layout.tsx` com `lang="pt-BR"`, `page.tsx` com `<main>` vazio, `globals.css` só com `@import "tailwindcss"`); 27 `.gitkeep` da árvore `src/`. Nenhum token, componente ou seção.

**Ajustes feitos durante o incremento:**

- O `next build` acrescentou `.next/dev/types/**/*.ts` ao `include` do `tsconfig.json` e reformatou o arquivo; o arquivo foi formatado pelo Prettier e o build não o reescreve mais (mesmo hash em três execuções).
- Scripts `dev`, `build` e `start` com `NEXT_TELEMETRY_DISABLED=1` (aprovado pelo usuário; ver incidente abaixo).
- Regra de fronteira: grafo da seção 5.4 no nível das camadas, com `default: "disallow"`, e **regra "nenhuma feature importa outra feature" já fechada** (valor capturado de `src/features/*`). A completar nos incrementos seguintes: entradas públicas de `motion/` (providers) e `three/` (entrada lazy), camadas internas de `components/` e imports de GSAP e Three.js.

**Verificação (resultado real):**

| Verificação | Resultado |
|---|---|
| `pnpm lint` (`--max-warnings=0`), `pnpm typecheck`, `pnpm format:check`, `pnpm build` | exit 0 nos quatro, em três execuções seguidas e de novo após os ajustes finais |
| Regra `boundaries/dependencies` | Ativa em `src/` (`--print-config`). Violação proposital temporária (`features/projects` importando `features/hero`) falhou no `pnpm lint` com "There is no policy allowing dependencies from elements of type "feature" and captured values: feature="projects" to … feature="hero""; o import interno da própria feature passou. Arquivos de teste apagados; nenhum resto no `git status` |
| Hook, caso positivo (sem commit) | `.husky/pre-commit` com os arquivos preparados: lint-staged e `tsc` passaram, exit 0 |
| Hook, caso negativo (sem commit) | `.husky/_/pre-commit` com arquivo temporário com variável não usada: "ESLint found too many warnings (maximum: 0)", "husky - pre-commit script failed (code 1)". Arquivo retirado do índice e do disco |
| Hook no commit real | O commit `090f3ca` terminou com exit 0 passando pelo hook (`core.hooksPath` = `.husky/_`), mas a saída do hook nesse commit não foi capturada, porque a exibição foi cortada nas últimas linhas. **Comprovado no segundo commit** (`7f39878`, `docs(07.0): registros do incremento de fundação`), commit separado de registro, aprovado pelo usuário, com a saída completa: "→ lint-staged could not find any staged files matching configured tasks." seguido de "$ tsc --noEmit", exit 0. Como esse commit só tinha Markdown, que o lint-staged não verifica, o lint-staged disparou sem arquivos a checar; o typecheck rodou. A execução do lint-staged sobre arquivos de código foi comprovada no teste direto do hook (casos positivo e negativo, acima) |
| Arquivos existentes | Hashes SHA-256 dos 57 arquivos existentes (raiz, `claude/`, `docs/`) idênticos antes e depois da criação do projeto |

**Incidente: telemetria do Next.js.** O primeiro `pnpm build` rodou com a telemetria do Next.js ligada (a saída exibiu o aviso de telemetria, que envia dados anônimos de uso a um serviço externo). Não é possível confirmar se houve envio. Os builds seguintes rodaram com `NEXT_TELEMETRY_DISABLED=1`, e os scripts `dev`, `build` e `start` passaram a desligá-la (aprovado pelo usuário). Nenhuma configuração global foi gravada (`next telemetry disable` não foi usado).

## 8. Registro do Incremento 07.1 — tokens em CSS e ponte tipada (concluído em 2026-12-11)

**Commit:** `40450aa` — `feat(07.1): tokens em CSS, ponte tipada e regra de tokens`, aprovado pelo usuário, só com código e configuração (22 arquivos). Os registros entram no commit seguinte.

**Decisões:** IM07-21 a IM07-32 e TC-04 (seção 5), aprovadas em 2026-12-11. `design-tokens.md` passou à versão 1.2 só com o acréscimo TC-04 (cabeçalho e seção 16; seção 6.1 inalterada; o documento não tem seção de histórico).

**Versões instaladas** (registro npm, `pnpm view`, 2026-12-11, imediatamente antes da instalação; `pnpm add -D -E`, sem `--force` nem overrides; nenhuma bloqueada pela idade mínima de publicação, nenhuma exceção, sem `pnpm-workspace.yaml`; lockfile aprovado pela política de cadeia de suprimentos; nenhuma dependência pediu script de build):

| Pacote | Versão | Publicação | Licença | Motivo |
|---|---|---|---|---|
| vitest | 5.1.2 | 2026-11-25 | MIT | Testes de sincronia, valores, contraste e reduced motion (IM07-26) |
| vite | 8.4.2 | 2026-12-08 | MIT | Dependência obrigatória (peer) do Vitest 5 |
| @fontsource-variable/source-serif-4 | 5.3.2 | 2026-12-06 | OFL-1.1 | Arquivo `latin-wght-normal` (50,9 KB) via `next/font/local` |
| @fontsource-variable/source-sans-3 | 5.3.2 | 2026-12-06 | OFL-1.1 | Arquivo `latin-wght-normal` (28,9 KB) via `next/font/local` |

**ESLint 10:** reconferido no começo do incremento; continua incompatível (`eslint-plugin-react` 7.37.5 até `^9.7`; `eslint-plugin-import` 2.32.0 e `eslint-plugin-jsx-a11y` 6.10.2 até `^9`). Mantido o 9.39.5.

**Criado ou alterado:**

- `src/styles/tokens/primitive.css`: primitivos `--primitive-*` no `:root` (únicos literais) e `@theme static` com `--*: initial` e os breakpoints (IM07-24, IM07-25).
- `src/styles/tokens/semantic.css`: `@theme static` só com `var(--primitive-*)`; semânticos fora do `@theme` (anel de foco, colunas da grade, distância de motion); bloco de reduced motion (IM07-29).
- `src/styles/tokens/fonts.ts`: `next/font/local`, `display: swap`, substitutas ajustadas Times New Roman (serif, TC-04) e Arial (sans).
- `src/app/globals.css` (única entrada; estilos base só em `html` e `body`, com semânticos) e `src/app/layout.tsx` (variáveis das fontes no `<html>`).
- `src/lib/design-tokens/` (`tokens.ts`, `read-token.ts`) e `src/lib/accessibility/` (`reduced-motion.ts`, `use-prefers-reduced-motion.ts`).
- Testes: `src/styles/tokens/tokens.test.ts`, `contrast.test.ts`, `fixtures/css-tokens.ts`; `src/lib/design-tokens/tokens.test.ts`, `read-token.test.ts`; `src/lib/accessibility/reduced-motion.test.ts`. `vitest.config.mts` na raiz.
- `eslint.config.mjs`: plugin local `arch` (`no-arbitrary-classes`, `no-primitive-tokens`, `css-tokens` com parser de texto para `src/**/*.css`) e política de fronteira de `styles`. `package.json`: script `test` (`vitest run`); `lint-staged` com ESLint também em `*.css`.
- Sem `component.css` (IM07-30). Removidos os `.gitkeep` de `styles/tokens/`, `lib/design-tokens/` e `lib/accessibility/`.

**Ajustes feitos durante o incremento:**

- O teste de primitivos órfãos mostrou que `color.neutral.400` e `color.neutral.800` (aprovados na §5.1) não têm semântico na §5.2. Mantidos com o valor aprovado; o teste os lista como exceção explícita.
- `vitest.config.ts` renomeado para `vitest.config.mts`, para eliminar o aviso de ESM do Vite.
- `usePrefersReducedMotion`: sem DOM, testado só o valor do servidor (`true`); `get` e `subscribe` testados com `matchMedia` simulado, inclusive a mudança durante a visita. O teste do hook montado no cliente foi para o 07.2 e foi feito (seção 9).
- Limitações da regra de tokens registradas na seção 5.

**Verificação (resultado real):**

| Verificação | Resultado |
|---|---|
| `pnpm lint`, `typecheck`, `format:check`, `build`, `test` | exit 0 nos cinco, em três execuções seguidas; `test`: 5 arquivos, 178 testes |
| CSS gerado | Sem cores do tema padrão; semânticos com `var(--primitive-*)`; bloco `prefers-reduced-motion`; `@font-face` das duas fontes servidas de `/_next/static/media` e substitutas `local(Times New Roman)` e `local(Arial)` com métricas ajustadas |
| Prova 1: classe arbitrária no JSX (`p-[3px]`) | Rejeitada: "valor arbitrário" |
| Prova 2: template literal (`mt-[7px] z-37 ${…"w-1/2"…}`) | Três erros: arbitrário, número fora dos tokens, fração; `p-4` aceito |
| Prova 3: `cn("p-4", on && "bg-[#fff]", "duration-150")` | Dois erros |
| Prova 4: `--primitive-` num `.tsx` | Rejeitada (`arch/no-primitive-tokens`) |
| Prova 5: CSS fora de `styles/tokens/` com primitivo e `#ffffff` | Dois erros (`arch/css-tokens`) |
| Provas 1 a 5 | `eslint` com 9 erros e exit 1; `pnpm lint` com exit 1 |
| Prova 6: nome fora de sincronia na ponte (`color.surface.ghost`) | 2 testes falharam ("existe no CSS" e "todos os semânticos de cores estão na ponte") |
| Limpeza | Arquivos das provas apagados e ponte restaurada; `git status` sem resto |
| Hook no commit `40450aa` | lint-staged com ESLint e Prettier em 13 arquivos TS, ESLint e Prettier em 3 arquivos CSS, Prettier em 1 JSON; depois `tsc --noEmit`; exit 0 |
| Documentos | Hashes SHA-256 de `docs/`, `claude/`, `CLAUDE.md` e `README.md` comparados antes e depois: só mudaram os quatro registros autorizados (`implementation-plan.md`, `design-tokens.md`, `APPROVED_DECISIONS.md`, `CURRENT_STATUS.md`) |

**Defeito encontrado no 07.2: CSS gerado com classes e cores fora dos tokens.** Encontrado em 2026-12-12 ao inspecionar o CSS do build. O Tailwind detectava classes em todo o projeto (padrão do Tailwind v4: tudo que não está no `.gitignore`), inclusive em `docs/` e `claude/`, e o lint (IM07-27) lê só o código-fonte, não o CSS gerado. Efeitos, conferidos com `git grep` nos commits:

- desde o commit `40450aa` (07.1): a palavra "ring" dos nomes de token (por exemplo, `focus.ring` em `src/`) gerava o utilitário `ring`, sem uso, com largura literal e cores literais internas do Tailwind (`#0000`, `#fff`);
- desde o commit `de10aa1` (registros do 07.1): os exemplos de violação citados neste documento geravam `p-[3px]`, `mt-[7px]`, `bg-[#fff]` (com `background-color: #fff`), `[propriedade:valor]`, `w-1/2` e `aspect-16/9`.

Nenhuma dessas classes era usada em marcação, mas todas iam para o CSS servido. Corrigido no 07.2 (IM07-45): detecção restrita a `src/`, exclusão do `ring` e `src/styles/tokens/generated-css.test.ts`, que compila `globals.css` com o mesmo plugin PostCSS do build e falha com classe arbitrária, fração ou cor literal fora dos primitivos. Prova: com o `globals.css` anterior à correção, o teste falhou em 3 dos 4 casos, listando as 6 classes e as 13 declarações acima; com a correção, os 4 passam.

## 9. Registro do Incremento 07.2 — componentes do Design System (concluído em 2026-12-12)

**Commit:** `f04ade9` — `feat(07.2): componentes do Design System, fronteira de components/ e verificação do CSS`, aprovado pelo usuário, só com código e configuração (28 arquivos). Os registros entram no commit seguinte.

**Decisões:** IM07-33 a IM07-45 e TC-05 (seção 5), aprovadas em 2026-12-12. `design-tokens.md` passou à versão 1.3 (TC-05 na seção 16; seção 8.3 inalterada) e `design-system.md` à versão 1.2 (acréscimo da IM07-36 na seção 17, cabeçalho e histórico; seção 6 inalterada).

**Ambiente:** `node -v` falhou no começo da sessão porque o nvm não estava carregado no shell; com o nvm, v26.15.0. pnpm 12.28.0. **ESLint 10:** reconferido; continua incompatível (`eslint-config-next` 16.5.1 ainda é o latest; `eslint-plugin-react` 7.37.5 até `^9.7`, `eslint-plugin-import` 2.32.0 e `eslint-plugin-jsx-a11y` 6.10.2 até `^9`). Mantido o 9.39.5.

**Versões instaladas** (registro npm, `pnpm view`, 2026-12-12, imediatamente antes da instalação; `pnpm add -D -E`, sem `--force` nem overrides; nenhuma bloqueada pela idade mínima de publicação, nenhuma exceção; lockfile aprovado pela política de cadeia de suprimentos; nenhuma dependência pediu script de build):

| Pacote | Versão | Publicação | Licença | Motivo |
|---|---|---|---|---|
| jsdom | 31.2.0 | 2026-12-11 | MIT | Ambiente DOM dos testes de componente, por arquivo (`@vitest-environment jsdom`) |
| @testing-library/react | 16.3.3 | 2026-08-27 | MIT | Testes de componente (IM07-07) |
| @testing-library/dom | 10.4.2 | 2026-09-13 | MIT | Dependência obrigatória (peer) do pacote acima |
| @testing-library/user-event | 14.6.15 | 2026-12-10 | MIT | Teclado (Tab, Enter, Espaço) |
| axe-core | 4.14.1 | 2026-11-16 | MPL-2.0 | Acessibilidade nos testes de componente; só desenvolvimento, não vai para o site |

O JSX compilou nos testes sem `@vitejs/plugin-react` e sem mudança no `tsconfig.json`.

**Criado ou alterado:**

- `src/components/primitives/`: `action-styles.ts` (mapa de classes de Button e Link), `button.tsx`, `link.tsx`, `skip-link.tsx`; `src/components/layout/`: `container.tsx`, `section.tsx`, `grid.tsx`; testes ao lado de cada um; `src/components/fixtures/axe.ts` (auxiliar só de teste). Removidos os `.gitkeep` das duas pastas. Nenhum componente com `"use client"`.
- `src/styles/utilities.css`: `@utility focus-ring` e `grid-columns-layout`; `@custom-variant inverse`, `hover-fine` e `press`. Importado por `globals.css`.
- `src/styles/tokens/semantic.css`: `--text-decoration-thickness-emphasis` (TC-05); oráculo em `tokens.test.ts`.
- `src/app/globals.css`: `source("../")` e `@source not inline("ring")` (IM07-45). `src/styles/tokens/generated-css.test.ts`: verificação do CSS gerado.
- `src/lib/accessibility/use-prefers-reduced-motion.test.tsx`: hook montado no cliente, com mudança da preferência durante a visita, desmontagem e hidratação (pendência do 07.1, fechada).
- `eslint.config.mjs`: camadas internas de `components/` com descritores de arquivo (`boundaries/files`) e `checkInternals: true` (IM07-40). `next.config.ts`: `agentRules: false` e `experimental.agentUpgrade: false` (IM07-44).

**Ajustes feitos durante o incremento:**

- A opção `mode: "file"` do `eslint-plugin-boundaries` 7 está obsoleta (aviso do próprio plugin); a regra por arquivo usa descritores de arquivo. Sem `checkInternals`, imports entre arquivos do mesmo elemento não eram avaliados (duas provas passavam); com ele, falham.
- `LinkProps` restrito a `href`, `appearance`, `aria-current` e `children`: os tipos do `next/link` não aceitam atributos opcionais repassados com `exactOptionalPropertyTypes`.
- O teste do CSS gerado ficou em `src/styles/tokens/`, único lugar onde a regra de lint permite citar `--primitive-`.
- Defeito do CSS gerado encontrado e corrigido (seção 8, final).
- O `next dev` da visualização criou `AGENTS.md` na raiz; teste com só `agentRules: false` mostrou que o arquivo volta com o bloco de atualização, então as duas opções ficaram (IM07-44). O `next dev` também gera tipos de rota em `.next/dev/types`: depois de apagar a rota de visualização, o `typecheck` falhou até `.next/dev` ser apagado.

**Visualização (IM07-42):** rota temporária `src/app/preview-07-2/` com todas as variantes e estados, Section inverse com Button secondary, Button quiet e Link, alvo `#conteudo` e Grid de 12 células (4 → 8 colunas em 768 px, 8 → 12 em 1024 px, com fonte padrão de 16 px). Aprovada pelo usuário em 2026-12-12; servidor parado e rota apagada, sem resto no `git status`.

**Verificação (resultado real):**

| Verificação | Resultado |
|---|---|
| `pnpm lint`, `typecheck`, `format:check`, `build`, `test` | exit 0 nos cinco, em três execuções seguidas, de novo após as correções da IM07-44 e da IM07-45; `test`: 13 arquivos, 231 testes |
| Testes de componente | Renderização, variantes, estados (disabled, loading), teclado (Tab, Enter, Espaço), nome acessível, axe sem violações; `Link` interno por `next/link` (`/`, `/projetos/…`, `/#projetos`, `/privacidade`) e `<a>` para `#…`, `https:`, `//…`, `mailto:` e `tel:` |
| Provas de fronteira e tokens (temporárias) | 7 erros no `pnpm lint` (exit 1): primitivo importando primitivo; primitivo importando `layout/`; `layout/` importando o mapa de classes; teste importando outro componente; componente importando `features/`; componente importando `content/`; `p-[3px]` num componente. Imports legítimos passaram. Arquivos apagados; `git status` sem resto |
| Prova do teste do CSS gerado | Com o `globals.css` anterior à correção: 3 de 4 casos falharam (6 classes e 13 declarações com cor literal); com a correção, 4 de 4 passaram. CSS do build sem classes com `[` ou `/` |
| Hook no commit `f04ade9` | lint-staged com ESLint e Prettier em 20 arquivos TS, ESLint e Prettier em 4 CSS, Prettier em 1 JSON; depois `tsc --noEmit`; exit 0 |
| Documentos | Hashes SHA-256 de `docs/`, `claude/`, `CLAUDE.md` e `README.md` comparados com o início da sessão: só mudaram os registros autorizados (`implementation-plan.md`, `design-tokens.md`, `design-system.md`, `APPROVED_DECISIONS.md`, `CURRENT_STATUS.md`, `NEXT_ACTIONS.md`; `CHANGE_HISTORY.md` neste registro) |

**Limitações conhecidas:**

- O jsdom não calcula layout nem cor: contraste (regra `color-contrast` do axe desligada nos testes), altura real de 48 px, foco visível e hover só foram vistos na visualização; verificação automática no 07.3 (Playwright com axe) e no QA (Etapa 09).
- `loading` do `Button` só em árvore cliente (IM07-39); o anúncio do andamento é da região de status do formulário (07.5).
- `Section` aninhada com outra superfície e `Button primary` em superfície inversa não são suportados (IM07-34).
- `Button` sem `className`: largura total em telas pequenas (design-system.md §9) fica para quando um uso a pedir (07.5), como proposta.
- O teste do CSS gerado compila `globals.css` com o mesmo plugin do build, não lê a saída do `.next`.
- `experimental.agentUpgrade: false` desliga os avisos de atualização e de segurança do Next (compensado pela conferência no começo de cada incremento).

## 10. Registro do Incremento 07.3 — layout, rotas, navegação no cliente e SEO (concluído em 2026-12-16)

**Commits**, todos aprovados pelo usuário, com o hook (lint-staged e `tsc --noEmit`, exit 0):

| Commit | Data | Conteúdo |
|---|---|---|
| `97597c2` — `docs(07.3): registra as decisões IM07-46 a IM07-57` | 2026-12-12 | Só registros (Fase 2) |
| `39aed34` — `feat(07.3): layout, rotas, menu, cabeçalho e prova da navegação no cliente` | 2026-12-15 | Bloco A: código, configuração e testes (35 arquivos) |
| `8741583` — `feat(07.3): SEO, metadados, robots, sitemap, JSON-LD e ambiente validado` | 2026-12-16 | Bloco B: código, configuração e testes (38 arquivos) |
| `543e0d6` — `test(07.3): foco sob o cabeçalho também no WebKit (IM07-58)` | 2026-12-16 | Configuração e testes (3 arquivos) |

Os registros desta seção entram no commit seguinte.

**Decisões:** IM07-46 a IM07-57 (seção 5), aprovadas em 2026-12-12; complementos da IM07-48 e da IM07-49 e correção da IM07-54, aprovados em 2026-12-13; IM07-58, aprovada em 2026-12-16. Nenhum token novo (sem TC-06) e nenhum ADR novo.

**Ambiente e conferências do começo do incremento:** macOS 27.2 (arm64), Node 26.15.0 pelo nvm, pnpm 12.28.0. `pnpm audit` sem vulnerabilidades conhecidas; Next 16.5.1 é o latest, com todos os avisos de segurança do repositório do Next corrigidos até a 16.4.5. ESLint 10 reconferido: continua incompatível (`eslint-config-next` 16.5.1; mantido o 9.39.5).

**Idade mínima de publicação do pnpm (ajuste da IM07-53):** não há configuração explícita (sem `pnpm-workspace.yaml`, sem `.npmrc` no projeto ou no usuário, sem configuração global nem variável `PNPM_CONFIG_*`). Vale o padrão do pnpm 12.28.0: `minimumReleaseAge` de 1440 min, não estrito.

**Versões instaladas** (registro npm, `pnpm view`, imediatamente antes de cada instalação; `pnpm add -E`, sem `--force` nem overrides; nenhuma bloqueada pela idade mínima, nenhuma exceção; lockfile aprovado pela política de cadeia de suprimentos; nenhuma dependência pediu script de build):

| Pacote | Versão | Publicação | Licença | Tipo | Motivo |
|---|---|---|---|---|---|
| @playwright/test | 1.66.0 | 2026-12-10 (cerca de 47 h antes da instalação) | Apache-2.0 | desenvolvimento | Ponta a ponta contra o build de produção (IM07-53) |
| @axe-core/playwright | 4.14.1 | 2026-11-24 | MPL-2.0 | desenvolvimento | axe com contraste real |
| zod | 4.6.7 | 2026-10-12 | MIT | produção (só build e servidor) | Validação do ambiente (IM07-56) |

**Navegadores do Playwright** (fora do Git, exceção aprovada; `~/Library/Caches/ms-playwright`):

| Item | Tamanho real | Origem |
|---|---|---|
| `chromium_headless_shell-1259` (Chrome Headless Shell 160.0.8195.19) | 210 MB | `playwright install --only-shell chromium` (IM07-53) |
| `ffmpeg-1013` | 2,9 MB | Junto com o Chromium |
| `webkit-2405` (WebKit 27.2) | 329 MB (84,7 MiB baixados) | `playwright install webkit` (IM07-58) |

O cache já tinha 557 MB de outros projetos (`chromium-1243`, `chromium_headless_shell-1243`, `ffmpeg-1011` e uma pasta `b`), que ficaram intocados. Total depois do 07.3: 1,1 GB.

**Criado ou alterado:**

- Rotas: `src/app/page.tsx`, `projetos/[slug]/page.tsx` (`generateStaticParams`, `dynamicParams = false`), `privacidade/page.tsx`, `not-found.tsx`, `error.tsx`, `global-error.tsx`, `sitemap.ts` e `robots.ts`; `layout.tsx` com SkipLink, provider, cabeçalho, `<main id="conteudo">`, rodapé e metadados comuns.
- `src/app/_components/`: `site-header.tsx`, `header-frame.tsx`, `mobile-menu.tsx`, `anchor-focus.tsx`, `site-footer.tsx`, `navigation.ts` e `json-ld.tsx`. `src/app/_seo/site-indexing.ts`: fonte única da decisão de indexação.
- `src/motion/providers/header-state-provider.tsx`: primeiro arquivo de `motion/`, com a fronteira `app/` → só `motion/providers/` fechada antes (IM07-50).
- `src/content/office.ts`, `projects.ts` e `status.ts`; `src/types/content.ts`.
- `src/lib/env/` (`public-env-schema.ts`, `public-env.ts`) e `src/lib/seo/` (`indexing.ts`, `metadata.ts`, `json-ld.ts`).
- `globals.css`: `scroll-padding-top`, isenção do cabeçalho e do SkipLink, `scrollbar-gutter: stable` e foco sem anel nos destinos com `tabindex="-1"`.
- `next.config.ts`: importa a decisão de indexação (o que valida o ambiente ao carregar a configuração) e devolve as regras de `headers()`.
- `.env.development` e `.env.production` versionados; `.gitignore` com as duas exceções e `blob-report/`.
- `eslint.config.mjs`: elemento `motion-providers` e políticas. `package.json`: script `test:e2e`, três dependências. `playwright.config.ts`: projetos `chromium` (suíte inteira) e `webkit` (só foco sob o cabeçalho), `webServer` com `pnpm build && pnpm start -p 3100`.
- Testes do Vitest: provider, ambiente (schema, arquivos `.env`, fronteira com o cliente, build inválido), indexação, `headers()` do `next.config.ts`, metadados, JSON-LD, componente `JsonLd` e páginas de erro.
- Testes do Playwright em `tests/`: `navegacao-cliente`, `menu`, `menu-rolagem`, `foco-cabecalho`, `rotas`, `sem-javascript`, `acessibilidade`, `seo` e `bundle-cliente`, com a fixture `tests/fixtures/test.ts`, que reprova qualquer erro de console ou exceção na página.
- Removidos os `.gitkeep` de `src/content/`, `src/motion/providers/` e `src/types/`.

**Ajustes e achados durante o incremento:**

- **Foco no cabeçalho rolava a página** (complemento da IM07-49). Também era a causa de o menu abrir com a página no topo: o clique foca o "Menu", que fica no cabeçalho.
- **`scrollbar-gutter: stable` não mantém a calha com `overflow: hidden` no `html`** (Chromium 160, barra clássica de 16 px: largura útil de 374 para 390 px com e sem a propriedade). A trava da rolagem com o menu aberto passou a ser o próprio `<dialog>` em tela cheia como contêiner de rolagem, com `overscroll-contain`; a página de trás não perde a barra e não há deslocamento lateral. `scrollbar-gutter: stable` ficou para igualar a largura útil entre páginas curtas e longas. Controle: sem o `overscroll-contain`, a roda sobre o menu rola a página de 200 para 1000 px.
- No Chromium headless do macOS a barra de rolagem tem largura zero; o teste da trava força a barra clássica (`--hide-scrollbars` desligado e `::-webkit-scrollbar` de 16 px).
- **`border-transparent` gera `#0000`**, cor literal; o divisor do cabeçalho no estado "topo" usa `border-surface-canvas`.
- **Troca do "Menu"**: primeiro com `requestAnimationFrame` dentro do `useEffect` (a regra `react-hooks/set-state-in-effect` barra `setState` direto); trocada por `useSyncExternalStore` a pedido do usuário (complemento da IM07-48).
- **Sinal (c) da prova não discriminava recarga** (correção da IM07-54).
- **Regra `document-title` do axe** desligada no Bloco A (sem `<title>` até a Metadata API) e religada no Bloco B.
- **Filtro de console no 404:** o Chromium registra a resposta 404 do próprio documento como erro de console; só essa mensagem é retirada, nos testes de 404.
- **`refine` do Zod roda mesmo depois de o formato falhar**: com valor vazio, o `new URL` lançava `TypeError` cru em vez da mensagem. Corrigido com `URL.canParse` antes.
- **Precedência do valor vazio:** a variável do processo, mesmo vazia, prevalece sobre o `.env.production`; o caso "vazia" cobre a falta no build, e "ausente" fica no teste do schema.
- **Imports no `next.config.ts`:** caminhos relativos para `src/` funcionaram; nenhuma regra mudou.
- **Fronteira barrou um teste meu** em `lib/seo/` que importava o componente de `app/`; o teste de renderização foi para `app/_components/json-ld.test.tsx`, sem mudar a regra.
- **Marcador acentuado no bundle:** "Ambiente inválido" só aparecia nos source maps (no `.js` o acento sai escapado); a busca no bundle usa trechos sem acento.
- **Canônica da raiz:** o Next emite `https://arch-studio.invalid`, sem a barra final; sitemap e JSON-LD usam `https://arch-studio.invalid/`. É a mesma URL.
- **Roda do mouse no WebKit:** o ponteiro começa fora da página e a roda não rola; o teste da altura do cabeçalho move o ponteiro para a página antes (só no teste; a asserção não mudou).
- **`nvm use` sem versão** falha (o projeto tem `.node-version`, não `.nvmrc`); os comandos usam `nvm use 26.15.0`.

**Provas e controles negativos** (arquivos temporários apagados e arquivos alterados restaurados e conferidos com `cmp`; nenhum resto no `git status`):

| Prova | Resultado |
|---|---|
| Fronteira de `motion/` (IM07-50) | Imports de `app/` para dentro de `motion/` (fora de `providers/`): 2 erros no `pnpm lint` ("no policy allowing dependencies from elements of type "app" to elements of type "motion""); `app` → `providers`, `providers` → `motion` e `feature` → os dois passaram |
| Hidratação do menu (IM07-48 e complemento) | Valor do cliente forçado no servidor: testes do menu falharam com `Minified React error #418`, com o `useEffect` e de novo com o `useSyncExternalStore` |
| Prova da navegação no cliente (IM07-54) | Navegação real com recarga: ida `{"a":[false],"b":1,"c_novo":false,"c_antigo":1}`; volta `{"a":[false,false],"b":2,"c_novo":false,"c_antigo":1}`. (a), (b) e o novo (c) detectam a recarga; o (c) antigo não |
| Foco no cabeçalho com a página rolada (IM07-49) | Sem a isenção: `scrollY` de 600 para 232 (1280 px) e 170 (390 px); com ela, fica em 600 |
| Trava da rolagem do menu | Sem `overscroll-contain`, a roda rola a página de 200 para 1000 px; com ele, fica em 200 |
| Zod fora do bundle do cliente (IM07-56) | Import proposital da validação num Client Component: o teste de fronteira falhou e a busca em `.next/static` encontrou 7 marcadores em vez de nenhum. Sem ele, 0 em `.next/static` e os 5 em `.next/server` (controle positivo) |
| Build inválido (IM07-56) | Valor vazio, sem protocolo e com caminho: exit diferente de zero, "Failed to load next.config.ts" e a mensagem do Zod; impressão digital completa de `.next/` (caminhos, tamanhos e datas) igual antes e depois. Tempo acrescentado: cerca de 0,8 s com cache aquecido, 2,6 s a frio |
| `X-Robots-Tag` nos dois casos (IM07-55) | `next.config.ts` real com a decisão substituída: não indexável → `noindex` em `/:path*`; indexável → nenhuma regra |
| `Alt+Tab` no WebKit (IM07-58) | `Tab` puro: 0 de 13 links focados no WebKit (13 de 13 no Chromium); com o auxiliar forçado a `Tab`, os 6 testes de teclado do WebKit falharam |

**Verificação final** (resultado real, 2026-12-16, três execuções seguidas, depois do controle negativo do `Alt+Tab`):

| Verificação | Resultado |
|---|---|
| `pnpm lint`, `typecheck`, `format:check`, `build` | exit 0 nas três; build com 8 páginas estáticas |
| `pnpm test` | exit 0 nas três; 24 arquivos, 280 testes |
| `pnpm test:e2e` | exit 0 nas três; 55 testes (44 no Chromium, 11 no WebKit), de 6,0 a 6,9 s, sem novas tentativas (`retries: 0`) |
| Etapas anteriores | Bloco A: 14 arquivos e 236 testes no Vitest, 31 de ponta a ponta. Bloco B: 280 e 40. Cada etapa também com três execuções seguidas |
| Visualização | Bloco A e Bloco B no build de produção (`pnpm start`), páginas principal, de projeto, privacidade e 404, em tela larga e estreita, conferidas pelo usuário; servidor parado depois do ok |
| Documentos | Nenhum documento mudou nos commits de código (`git diff --quiet HEAD` em `docs/`, `claude/`, `CLAUDE.md` e `README.md`) |

**Limitações conhecidas** (além das aceitas na seção 5):

- O caso indexável (sem meta robots e sem `X-Robots-Tag`) é provado só nos testes unitários da decisão e do `next.config.ts`: não há build indexável sem conteúdo real.
- `error.tsx` e `global-error.tsx` são testados só por renderização no Vitest: não há como provocá-las no build de produção sem uma rota de teste.
- Sem imagem de compartilhamento (C-15, 07.4): Twitter Card `summary`.
- O 404 sai com duas metas `noindex` (a do critério e a injetada pelo Next); a do Next continua no caso indexável.
- O auxiliar `focusKeys` depende da plataforma: `Alt+Tab` só no WebKit do macOS; em outro sistema, `Tab`.
- O WebKit roda só os testes de foco sob o cabeçalho; o resto da suíte, só no Chromium. Safari real (iOS e macOS) na Etapa 09.
- O teste da trava da rolagem depende de opções do Chromium (`--hide-scrollbars` desligado) e só roda nele.

### Por que foi feito assim — 07.3

**Exceções ao Server First.** Tudo começa como Server Component; um arquivo só vira Client quando precisa de algo que só existe no navegador. São seis exceções, cada uma com o motivo registrado. Duas são obrigatórias no Next: `error.tsx` e `global-error.tsx` são error boundaries do React, que capturam erros durante a renderização e guardam estado no navegador, o que só existe no cliente; o `global-error` ainda substitui o layout raiz quando ele falha. As outras quatro usam APIs do navegador: o provider do cabeçalho (IntersectionObserver), a moldura do cabeçalho (aplica o estado), o menu (`showModal()`) e o foco no heading de destino (escuta cliques). O conteúdo do cabeçalho continua Server e entra na moldura como `children`, então o JavaScript enviado é só o mínimo. Metadados, JSON-LD, sitemap e robots são todos Server.

**Menu e fallback sem JavaScript.** O `<dialog>` com `showModal()` entrega de graça o que uma implementação própria teria de refazer e testar: fundo inerte, `Esc`, camada superior e devolução do foco ao botão que abriu. O servidor renderiza "Menu" como link para a navegação do rodapé, que tem as mesmas âncoras, então o site funciona sem JavaScript. Depois da hidratação ele vira botão. A troca usa `useSyncExternalStore`: no servidor e na hidratação o valor é `false` e no cliente, `true`. O React faz a troca numa renderização à parte, sem divergência de hidratação, e sem `useEffect` com `setState`, que a regra do React desaconselha. A trava da rolagem é o próprio diálogo como contêiner com `overscroll-contain`, e não `overflow: hidden` no `html`, porque a barra de rolagem sumiria e a página andaria para o lado.

**Desconto do cabeçalho via CSS.** `scroll-padding-top` no `html` informa ao navegador que a faixa do topo está coberta, e vale para âncora, `scrollIntoView` e a rolagem que acompanha o foco (técnica W3C C43, critério 2.4.11 da WCAG). Não precisa de JavaScript, de cálculo por quadro nem de token novo: é `space.20` (altura do cabeçalho) mais `space.4` de folga. O próprio cabeçalho fica dentro da faixa descontada, então o navegador tentava "revelá-lo" e rolava a página quando ele recebia foco. Um `scroll-margin-top` negativo de mesmo valor anula o desconto só no cabeçalho e no SkipLink. O teste mede o resultado nos dois motores, Chromium e WebKit.

**Provider do cabeçalho com IntersectionObserver.** O cabeçalho só precisa saber se a página está no topo. Uma sentinela invisível no topo, observada pelo IntersectionObserver, responde isso: o navegador avisa quando ela entra ou sai da tela, sem ouvir o evento de rolagem e sem cálculo a cada quadro (P-2). O servidor já envia o estado "topo", que é também o estado sem JavaScript. A transição usa o token de duração, que vai a 0 ms sob reduced motion só pelo CSS. O provider fica em `motion/providers/`, a única parte de `motion/` que `app/` pode importar, e essa regra foi fechada e provada antes do primeiro arquivo.

**Critério de prova da navegação no cliente.** Para provar "sem recarga" não basta ver a URL mudar. São três sinais independentes juntos: (a) um marcador gravado em `window` antes do clique continua lá, ou seja, é o mesmo documento; (b) o navegador não fez nenhuma requisição de documento; (c) `performance.timeOrigin`, a origem de tempo do documento, não mudou. O (c) original contava entradas de navegação, e o controle negativo com recarga mostrou que ele não distinguia nada, porque todo documento novo começa com uma entrada; por isso foi trocado. Na volta pelo histórico, um segundo marcador, gravado na página de projeto, descarta o bfcache, que poderia devolver a página antiga com o primeiro marcador. A rolagem restaurada é conferida com 1 px de tolerância, só para arredondamento de subpixel. A prova vale porque o mesmo teste falha quando há recarga.

**Escolha dos navegadores.** A suíte roda no Chromium headless shell, a versão mais leve (210 MB), porque a prova principal é do roteador do Next, não do motor. O ponto que dependia do motor era o `scroll-padding` na rolagem do foco, sem garantia documentada no Safari. Por isso só os testes de foco sob o cabeçalho também rodam no WebKit (329 MB), o motor do Safari, nas duas larguras e com Shift+Tab subindo a página. No WebKit do macOS o `Tab` sozinho não passa pelos links (preferência do sistema), então os testes usam `Alt+Tab`. O controle negativo mostrou isso: com `Tab` puro, 0 de 13 links receberam foco e os testes falharam. Safari real, no iOS e no macOS, fica para a Etapa 09.

**`noindex` sem `Disallow`.** Se o `robots.txt` bloquear o rastreamento, o buscador não baixa a página e não vê o `noindex`; ainda pode indexar a URL só pelos links que apontam para ela. Por isso o `robots.txt` libera tudo, e o `noindex` vai pela meta robots (HTML) e pelo cabeçalho HTTP `X-Robots-Tag` (cobre também o sitemap e o que não é HTML). As duas saem de uma única decisão: URL provisória (`.invalid`) ou conteúdo provisório → não indexável. Quando o site for indexável, nenhuma das duas é enviada, em vez de mandar "index", que é o padrão. A decisão mora em `app/_seo/`, a raiz de composição, porque `lib/` não pode importar `content/`.

**Validação do ambiente no build.** Variáveis `NEXT_PUBLIC_*` são embutidas no JavaScript na hora do build; uma URL errada só apareceria depois, em produção, nas canônicas e no sitemap. O `next.config.ts` importa o módulo que valida `NEXT_PUBLIC_SITE_URL` com o Zod, então o `pnpm build` falha ao carregar a configuração, com a mensagem do Zod, antes de escrever qualquer arquivo em `.next/`. O teste prova isso comparando a impressão digital da pasta antes e depois. O Zod roda só no build e no servidor: nenhum Client Component importa o módulo, e o bundle do cliente é varrido em busca dele, com um controle positivo no bundle do servidor. Os `.env` versionados só podem ter chaves `NEXT_PUBLIC_*`, e um teste barra qualquer outra.

**Escape do JSON-LD.** O JSON-LD vai dentro de `<script type="application/ld+json">`, e `JSON.stringify` não escapa `<`. Um título com `</script>` fecharia a tag e permitiria injetar HTML (XSS). O guia de JSON-LD do Next recomenda escapar o `<` como `\u003c`; por cautela, ampliamos o escape para `>` (`\u003e`), `&` (`\u0026`) e os separadores U+2028 e U+2029, que o guia não exige. As sequências `\uXXXX` são JSON válido: o buscador lê o texto original. O teste usa `</script><script>` no conteúdo e confere que sai uma única tag `<script>` e que o `JSON.parse` devolve o objeto original.

## 11. Pendências

| Pendência | Destino |
|---|---|
| ~~Renomear o projeto de "Arch Studio" para "Studio Arch" (nome provisório da IM07-52 e demais ocorrências)~~ **Concluída em 2026-12-16** pela IM07-59 (seção 5), commit `d783282` | ~~Antes do 07.4, como proposta própria do usuário, com decisão e commit separados~~ Encerrada |
| Completar a regra de fronteira: entrada lazy de `three/`, imports de GSAP e Three.js (camadas internas de `components/` concluídas no 07.2; `motion/providers/` no 07.3) | Antes do primeiro código de cada camada (IM07-10) |
| Conferência de segurança: `pnpm audit` e atualizações de segurança do Next 16 (avisos do Next desligados, IM07-44) | Começo de cada incremento; atualização só com aprovação do usuário |
| Verificação automática de contraste, altura de 48 px e foco visível: **feita no 07.3** (Playwright com axe, Chromium; foco sob o cabeçalho também no WebKit). Falta o Safari real (iOS e macOS) | Etapa 09 |
| Recortes sociais e descrições da principal e dos projetos integrados. Falta a descrição da política de privacidade | Etapa 10 (C-09, C-15) |
| Titularidade registrada e uso de imagens liberado para a prévia com `noindex`. Conferir condições e liberação para a publicação definitiva | Etapa 10 (IM07-130) |
| Largura total do `Button` em telas pequenas, se o formulário pedir | 07.5, como proposta |
| Revisão da compatibilidade do `eslint-config-next` com o ESLint 10 (reconferida no 07.2: ainda incompatível) | Começo de cada incremento; migração só com aprovação do usuário |
| Favicon para tamanhos pequenos (a 16 px só a silhueta é legível; traço escuro em abas escuras) e `apple-icon` em PNG (IM07-60) | Aba Design (versão do símbolo para tamanhos pequenos), com nova aprovação do usuário |
| Definir opções de tipologia e prazo do formulário de demonstração | 07.5 (C-07, C-13) |
| Plataforma de CI | Etapa 10 (IM07-18) |
| URL base real (domínio) e `content:check` | Antes do deploy, Etapa 10 (IM07-03, IM07-05; R-3) |
| Conteúdo C-01 a C-22 (P1 bloqueia a publicação) | Escritório; Etapa 10 |
| C-11 definido com cinco etapas, atendendo à condição 2 do G6 | Encerrado pela Rodada 05 do briefing do 07.4 |
| Estabilidade das View Transitions no framework | 07.6 (condição de MO05-01) |
| Avaliar AVIF e as metas de entrega em comparação com WebP | Etapa 08, IM07-74 e IM07-78 |
| Acompanhar as pendências do portfólio em `claude/handoff/NEXT_ACTIONS.md` e os critérios da Etapa 10 | Revisão de conteúdo e publicação |

## 12. Riscos

| Risco | Mitigação |
|---|---|
| **ESLint 9.39.5 fora de suporte** ("no longer supported" no registro). Usado só em desenvolvimento, não entra no build nem no site. Mantido porque o `eslint-config-next` 16.5.1 ainda depende de plugins que não aceitam o ESLint 10 | Revisão no começo de cada incremento; migração para o 10 só quando o `eslint-config-next` for compatível, e com aprovação do usuário |
| **Hook depende do `node` do nvm no PATH.** Commits feitos por aplicativos gráficos (por exemplo, clientes Git ou editores) podem não encontrar o Node e falhar no hook | Se acontecer: `~/.config/husky/init.sh` carregando o nvm. Arquivo não criado no 07.0 |
| Telemetria do Next.js ligada por padrão | Scripts com `NEXT_TELEMETRY_DISABLED=1`; comandos fora dos scripts (por exemplo, `pnpm exec next …`) precisam da mesma variável |
| TypeScript 7 é o `latest`, mas o ecossistema (typescript-eslint, type-check do Next) ainda exige a linha 6 ou anterior | IM07-14; reavaliar em etapa futura, com ADR se o major mudar a política |
| Plugins de lint ainda sem suporte ao ESLint 10 | IM07-10, IM07-19: alternativa sem dependência ou versão compatível |
| Bloqueio de scripts de build no pnpm 12 quebrar dependências nativas (por exemplo, compiladores do Tailwind ou do Next) | IM07-17: liberar só o necessário, com aprovação |
| Conteúdo provisório chegar à produção | IM07-02, IM07-03: marcador visível, `noindex`, `content:check` obrigatório antes do deploy |
| URL provisória em canônicas e sitemap | IM07-05: `noindex` e checagem antes do deploy |
| Sem CI remoto até a Etapa 10 | Hooks locais e critério 2 do gate (três execuções seguidas) |
| Pacote 3D acima de 220 KB com as versões reais | Medição no 07.7; volta ao usuário (risco 1 do G6) |
| Navegação no cliente não cumprida | **Comprovada em teste no 07.3** (IM07-54, com correção): ida, volta pelo histórico e âncora de outra página; o teste continua na suíte e reprova regressões antes do controle do 07.7 (condição 4 do G6) |
| Implementação do 3D antes do C-11 | IM07-04: cena parametrizada, testada com 3 e 5 etapas |
| `experimental.agentUpgrade: false` desliga os avisos de atualização e de segurança do Next | Conferência de segurança no começo de cada incremento (IM07-44; `NEXT_ACTIONS.md`) |
| Testes de componente em jsdom não verificam contraste, layout nem foco visível | Visualização aprovada no 07.2; Playwright com axe no 07.3 (feito); QA na Etapa 09 |
| Ponta a ponta só no Chromium, exceto os testes de foco sob o cabeçalho (WebKit, IM07-58) | Safari real (iOS e macOS) e demais navegadores na Etapa 09 |
| Navegadores do Playwright fora do Git (1,1 GB no cache, inclusive 557 MB de outros projetos) | Exceção aprovada; caminho e tamanhos registrados na seção 10 |
| Revisão pelo mesmo assistente que implementa | Gate decidido pelo usuário, que pode pedir revisão independente |

## 13. Histórico

| Versão | Data | Alterações |
|---|---|---|
| 0.1 | 2026-12-10 | Criação: escopo, interpretação do gate (IM07-01), plano de incrementos proposto, requisitos por incremento com origem, decisões IM07-01 a IM07-19 aprovadas pelo usuário, versões conferidas, pendências e riscos. Sem código nem Git |
| 0.1 (ajuste) | 2026-12-10 | Plano de incrementos aprovado pelo usuário (IM07-20); marcação de proposta retirada; Node 26.15.0 informado pelo usuário |
| 0.2 | 2026-12-10 | Incremento 07.0 concluído (commit `090f3ca`): versões fixadas com fontes e datas (seção 6), ESLint 9.39.5 e `@types/node` 26.6.11 com justificativa, nota do `postcss.config.mjs`, registro e verificação do 07.0 (seção 7), incidente da telemetria, regra entre features fechada, riscos do ESLint 9, do nvm no hook e da telemetria. Seções 7 a 9 renumeradas para 8 a 10 |
| 0.3 | 2026-12-11 | Incremento 07.1 concluído (commit `40450aa`): decisões IM07-21 a IM07-32 e TC-04 (seção 5), limitações da regra de tokens, versões instaladas, registro e verificação do 07.1 (seção 8), pendências do teste do hook no cliente e dos `@utility` de foco e grade. Seções 8 a 10 renumeradas para 9 a 11 |
| 0.4 | 2026-12-12 | Incremento 07.2 concluído (commit `f04ade9`): decisões IM07-33 a IM07-45 e TC-05 (seção 5), defeito do CSS gerado registrado (seção 8, final), versões instaladas, registro, verificação e limitações do 07.2 (seção 9), pendências e riscos atualizados. Seções 9 a 11 renumeradas para 10 a 12 |
| 0.4 (ajuste) | 2026-12-12 | Incremento 07.3, Fase 2: decisões IM07-46 a IM07-57 registradas na seção 5 (IM07-48, 53, 55 e 56 com ajustes do usuário) e limitações aceitas do 07.3. Sem TC-06. Nenhum código |
| 0.5 | 2026-12-16 | Incremento 07.3 concluído (commits `39aed34`, `8741583` e `543e0d6`): complementos da IM07-48 e da IM07-49, correção da IM07-54 e IM07-58 (seção 5); limitação do Safari reescrita ("comprovado no WebKit 27.2 do Playwright"); registro, versões, navegadores, provas, verificação, limitações e "Por que foi feito assim — 07.3" (seção 10); pendências e riscos atualizados. Seções 10 a 12 renumeradas para 11 a 13; referências ao risco do ESLint corrigidas para a seção 12; transcrição do escape na linha da IM07-57 corrigida (o registro de 2026-12-12 dizia "escape de `<` como `<`"; a decisão aprovada é `\u003c`), sem mudar a decisão |
| 0.6 | 2026-12-16 | Renomeação anterior ao 07.4: IM07-59 (seção 5), "Studio Arch" como nome real do escritório, substituindo a IM07-52 só no nome; URL provisória `https://studio-arch.invalid`. Commits `1551b2e` (registro da decisão), `d783282` (renomeação) e o deste registro. Pendência da seção 11 encerrada; status atualizado. Registros históricos (IM07-52, IM07-56, seção 10) sem alteração |
| 0.6.1 | 2026-12-16 | Atualização de segurança: `next` e `eslint-config-next` de 16.5.1 para 16.5.2 (seção 6), aprovada pelo usuário, em commit separado do 07.3a |
| 0.7 | 2026-12-16 | Incremento 07.3a (sistema da marca), Fase 2: IM07-60 registrada na seção 5, linha do 07.3a na seção 3 e pendência do favicon para tamanhos pequenos e do `apple-icon` na seção 11. Nenhum código. Complemento da IM07-60 (exclusão do `icon.svg` da detecção de classes), aprovado em 2026-12-17, na seção 5 |
| 0.8 | 2026-12-17 | Incremento 07.3a concluído (commits `3784fe3`, registro da decisão, e `5e91992`, código), aprovado pelo usuário depois da conferência no navegador. Logo do cabeçalho com 24 px de altura abaixo de `breakpoint.sm` e 32 px a partir dele: no teste a 320 px com o "Menu", os 32 px não cabiam (a logo era espremida para 22 px). `brand-assets.test.ts` em `src/styles/tokens/` (regra `arch/no-primitive-tokens`). Verificação: 311 testes unitários e 60 de ponta a ponta, sem erro nem aviso. Status atualizado |
| 0.9 | 2026-12-17 | Registro das IM07-61 a IM07-84. Inclusão do 07.3b nas seções 3 e 4, critérios de imagens na seção 5 e pendências na seção 11. Implementação pendente. |
| 0.10 | 2026-12-17 | 07.3b concluído com aprovação do usuário. Decisões em `7ebabe9` e código em `babeb69`. Primitiva de imagem, capa e sequência nos dois projetos provisórios, SEO e indexação. Três ciclos consecutivos aprovados com 320 testes unitários e 64 de ponta a ponta por ciclo. CSS com dez classes novas em uso e acréscimo de 526 bytes. Acervo e quatro projetos conceituais pendentes para o 07.4. |
| 0.11 | 2026-12-21 | Registra a revisão do 07.4, as IM07-128 a IM07-131 e os requisitos vigentes do formulário de demonstração. Evidências e pendências em `execucao-07.4.md`. |
