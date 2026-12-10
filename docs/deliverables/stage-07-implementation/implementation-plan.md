# Etapa 07 — Frontend Implementation: plano de implementação

**Status:** Em andamento. Incremento 07.0 (fundação) a iniciar.  
**Versão:** 0.1 — 2026-12-10  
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
| 07.4 | Seções em Server Components com conteúdo provisório | UX §§5, 6, 9, 10; UX04-01, 03, 04, 09, 11, 12; IM07-02 | Página completa e navegável sem JavaScript; ordem de foco da UX §7.5; marcadores de conteúdo visíveis | Aprovação e commit |
| 07.5 | Formulário de contato | UX §8; UX04-08, 10; O-1; D13; IM07-09 | Fluxos de sucesso, erro de validação e falha testados; confirmação em H3; proteção sem desafio visual | Aprovação e commit |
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
| 07.4 | Seis seções em Server Components, ordem e superfícies | UX04-01, 03, 04, 09, 11, 12; ADR-005 |
| 07.4 | Conteúdo provisório marcado; `content:check` separado do build | IM07-02, IM07-03; C-01 a C-22 |
| 07.4 | Imagens otimizadas, carregamento antecipado perto da tela | ADR-010; P-3 |
| 07.5 | Campos, validação no envio, resumo de erros, estados de envio | UX04-08; UX §§8.2 a 8.6 |
| 07.5 | Confirmação de sucesso em H3 com foco | UX04-10; O-1 |
| 07.5 | Zod, Server Action, transporte de e-mail atrás de interface, campo isca e tempo mínimo | IM07-09; UX §8.5 |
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

## 6. Versões conferidas (retrato de 2026-12-10)

Fonte: registro npm (`registry.npmjs.org`, dist-tag `latest`) e `nodejs.org/dist/index.json`, lidos em 2026-12-10. Serão conferidas de novo imediatamente antes da instalação, na Fase 3.

| Item | Versão | Observação |
|---|---|---|
| Node.js LTS | 26.15.0 ("Lithium", 2026-12-07) | Instalado em 2026-12-10: 26.14.0 (IM07-13) |
| pnpm | 12.28.0 | Instalado em 2026-12-10: 12.26.0 |
| next / eslint-config-next | 16.5.1 | `engines.node` `>=20.9.0` |
| react / react-dom | 19.3.1 | |
| typescript | 6.0.x — **não verificado** | latest 7.0.2 descartado (IM07-14) |
| tailwindcss / @tailwindcss/postcss | 4.3.5 | |
| eslint | 10.16.0 | compatibilidade com `eslint-config-next` não verificada (IM07-19) |
| typescript-eslint | 8.75.0 | peer `typescript` `>=4.8.4 <6.1.0` |
| prettier / eslint-config-prettier | 3.10.2 / 10.2.0 | |
| husky / lint-staged | 9.1.7 / 17.7.0 | |
| @types/react / @types/node | 19.3.3 / 26.6.12 | |

View Transitions: o guia do Next.js (`nextjs.org/docs/app/guides/view-transitions`, atualizado em 2026-11-16) diz que funcionam no App Router sem configuração, com React 19.3, sem marcar o recurso como experimental. A condição de MO05-01 é decidida no 07.6.

## 7. Pendências

| Pendência | Destino |
|---|---|
| Correção exata do TypeScript 6.0.x; compatibilidade ESLint 10 × `eslint-config-next` e `eslint-plugin-boundaries`; scripts de build no pnpm 12; licença do Fontsource | Fase 3 |
| Provedor real de e-mail | Usuário, antes da Etapa 10 (IM07-09) |
| Plataforma de CI | Etapa 10 (IM07-18) |
| URL base real (domínio) e `content:check` | Antes do deploy, Etapa 10 (IM07-03, IM07-05; R-3) |
| Conteúdo C-01 a C-22 (P1 bloqueia a publicação) | Escritório; Etapa 10 |
| C-11 (número de etapas do método) | Escritório; condição 2 do G6 |
| Estabilidade das View Transitions no framework | 07.6 (condição de MO05-01) |

## 8. Riscos

| Risco | Mitigação |
|---|---|
| TypeScript 7 é o `latest`, mas o ecossistema (typescript-eslint, type-check do Next) ainda exige a linha 6 ou anterior | IM07-14; reavaliar em etapa futura, com ADR se o major mudar a política |
| Plugins de lint ainda sem suporte ao ESLint 10 | IM07-10, IM07-19: alternativa sem dependência ou versão compatível |
| Bloqueio de scripts de build no pnpm 12 quebrar dependências nativas (por exemplo, compiladores do Tailwind ou do Next) | IM07-17: liberar só o necessário, com aprovação |
| Conteúdo provisório chegar à produção | IM07-02, IM07-03: marcador visível, `noindex`, `content:check` obrigatório antes do deploy |
| URL provisória em canônicas e sitemap | IM07-05: `noindex` e checagem antes do deploy |
| Sem CI remoto até a Etapa 10 | Hooks locais e critério 2 do gate (três execuções seguidas) |
| Pacote 3D acima de 220 KB com as versões reais | Medição no 07.7; volta ao usuário (risco 1 do G6) |
| Navegação no cliente não cumprida | Teste no 07.3; volta ao usuário antes do controle (condição 4 do G6) |
| Implementação do 3D antes do C-11 | IM07-04: cena parametrizada, testada com 3 e 5 etapas |
| Revisão pelo mesmo assistente que implementa | Gate decidido pelo usuário, que pode pedir revisão independente |

## 9. Histórico

| Versão | Data | Alterações |
|---|---|---|
| 0.1 | 2026-12-10 | Criação: escopo, interpretação do gate (IM07-01), plano de incrementos proposto, requisitos por incremento com origem, decisões IM07-01 a IM07-19 aprovadas pelo usuário, versões conferidas, pendências e riscos. Sem código nem Git |
| 0.1 (ajuste) | 2026-12-10 | Plano de incrementos aprovado pelo usuário (IM07-20); marcação de proposta retirada; Node 26.15.0 informado pelo usuário |
