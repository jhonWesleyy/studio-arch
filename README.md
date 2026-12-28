# Studio Arch — Prime Edition

> Experiência digital de arquitetura residencial contemporânea, desenvolvida como projeto autoral de engenharia front-end para o JW.labs.

[**Explorar demonstração**](https://studio-arch-two.vercel.app) · [**Case técnico**](docs/case-studies/studio-arch.md) · [**LinkedIn**](https://www.linkedin.com/in/jhonattawesley-lm97/)

![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs)
![React 19](https://img.shields.io/badge/React-19-20232A?logo=react)
![TypeScript 6](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

## Sobre o projeto

Studio Arch é o site de um escritório fictício de arquitetura brasileira. A proposta é transformar um portfólio de projetos residenciais em uma experiência editorial, responsiva e imersiva, sem sacrificar a clareza do conteúdo, a acessibilidade ou o desempenho.

Mais do que uma landing page, o projeto serve como estudo de arquitetura de software front-end: composição server-first, design system próprio, isolamento de animações e 3D, otimização de imagens e validação automatizada. Não representa um escritório em atividade nem obras executadas; as visualizações arquitetônicas são conceituais, geradas com IA.

## Experiência implementada

- Página inicial com Hero, Manifesto, Projetos, Método, Estúdio e Contato.
- Quatro fichas de projetos, com narrativa editorial e 24 visualizações conceituais (seis por residência).
- Animações de entrada e rolagem com GSAP e ScrollTrigger e transição de capa com View Transitions API quando suportada.
- Cena 3D procedural na seção Método, carregada sob demanda, com controle de pausa e alternativa estática.
- Design responsivo, navegação por teclado, foco visível e respeito a `prefers-reduced-motion`.
- Formulário demonstrativo com preenchimento de exemplo, validação no servidor e proteções básicas contra abuso. Não envia mensagens nem grava submissões.
- Metadados por rota, Open Graph, JSON-LD, sitemap, robots e controle explícito de indexação.

## Stack tecnológica

| Área | Tecnologias |
| --- | --- |
| Aplicação | Next.js 16.5.2 (App Router), React 19, TypeScript strict |
| Interface | Tailwind CSS v4, CSS, design tokens e componentes próprios |
| Motion | GSAP, ScrollTrigger, CSS e View Transitions API |
| 3D | Three.js, React Three Fiber, WebGL 2 |
| Validação | Zod, Next.js Server Actions |
| Qualidade | Vitest, Testing Library, Playwright, axe-core, Lighthouse |
| Ferramentas | ESLint, Prettier, Husky, lint-staged, pnpm |
| Hospedagem | Vercel |

As versões exatas das dependências estão em [`package.json`](package.json) e `pnpm-lock.yaml`.

## Arquitetura

O projeto adota uma arquitetura **feature-driven e server-first**. O App Router compõe as páginas; as features encapsulam suas responsabilidades; os componentes de interface são reutilizáveis. Motion e 3D permanecem desacoplados, com carregamento progressivo e tratamento de falhas sem bloquear o conteúdo editorial.

```text
src/
├── app/          # Rotas, layout, metadados e composição
├── features/     # Hero, manifesto, projetos, método, estúdio e contato
├── components/   # Componentes compartilhados, layout e primitives
├── content/      # Conteúdo e catálogo tipado de imagens e projetos
├── lib/          # Acessibilidade, SEO, ambiente e ponte de design tokens
├── motion/       # Providers, GSAP e integração com rolagem
├── three/        # Runtime WebGL e geometria procedural
├── styles/       # Tokens, fontes, utilitários e estilos globais
└── types/        # Contratos de tipos compartilhados
public/           # Recursos de marca e imagens
tests/           # Testes de ponta a ponta e roteiros de performance
docs/            # Decisões, especificações, evidências e case técnico
claude/          # Continuidade e governança do projeto
```

As fronteiras de importação são verificadas pelo ESLint, e as principais escolhas de engenharia estão registradas em [15 ADRs](docs/adr/README.md).

## Desempenho e qualidade

Resultados documentados da auditoria Lighthouse da **prévia Prime Edition na Vercel**, em 22/12/2026. Medianas de três rodadas por página e perfil, em laboratório:

| Página | Perfil | Performance | Acessibilidade | Boas práticas | LCP | CLS |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Inicial | Desktop | 100 | 100 | 100 | 429 ms | 0 |
| Inicial | Mobile | 100 | 100 | 100 | 1.585 ms | 0,001 |
| Casa na Cota das Copas | Desktop | 100 | 100 | 100 | 551 ms | 0 |
| Casa na Cota das Copas | Mobile | 100 | 100 | 100 | 1.446 ms | 0,001 |

O SEO registrou 69 nos quatro perfis devido ao `noindex` deliberado da prévia. Os valores são resultados de laboratório, não métricas de usuários reais nem certificação de acessibilidade. A versão definitiva ainda depende da liberação das pendências de conteúdo e publicação.

A revisão documental de 22/12/2026 também confirmou **350 testes unitários e de componentes aprovados** em 35 arquivos.

[Protocolo de medição, resultados e limitações](docs/deliverables/stage-08-performance/lighthouse-and-image-formats.md#prime-edition-na-vercel).

## Executar localmente

**Pré-requisitos:** Node.js 26.15.0 (ou versão compatível com `engines` no `package.json`), pnpm 12.28.0 e Git.

```bash
git clone https://github.com/jhonWesleyy/studio-arch.git
cd studio-arch
pnpm install --frozen-lockfile
pnpm dev
```

Acesse <http://localhost:3000>.

A configuração pública `NEXT_PUBLIC_SITE_URL` é validada com Zod. Os arquivos `.env.development` e `.env.production` fornecem valores de desenvolvimento e build provisório; para outro ambiente, defina uma origem HTTP(S) absoluta, sem caminho, consulta ou fragmento. Não coloque segredos em variáveis `NEXT_PUBLIC_*`.

### Build e verificações

```bash
pnpm build
pnpm start
```

| Comando | Finalidade |
| --- | --- |
| `pnpm lint` | Verificação de código e fronteiras arquiteturais |
| `pnpm typecheck` | Verificação de tipos |
| `pnpm format:check` | Verificação de formatação |
| `pnpm test` | Testes unitários e de componentes |
| `pnpm exec playwright install chromium webkit` | Instalação dos navegadores de teste |
| `pnpm test:e2e` | Testes contra um build de produção |
| `pnpm content:check` | Gate de conteúdo para publicação definitiva; pode falhar pelas pendências conhecidas da prévia |

## Documentação de engenharia

- [Case técnico — JW.labs](docs/case-studies/studio-arch.md): problema, requisitos, implementação, decisões, validação e aprendizados.
- [Contexto mestre](docs/PROJECT%20MASTER%20CONTEXT.md) e [roadmap](docs/PROJECT%20ROADMAP.md).
- [ADRs](docs/adr/README.md) e [arquitetura base](docs/deliverables/stage-01-architecture/architecture-base.md).
- [Design tokens](docs/deliverables/stage-02-design-tokens/design-tokens.md), [design system](docs/deliverables/stage-03-design-system/design-system.md) e [arquitetura de UX](docs/deliverables/stage-04-ux-architecture/ux-architecture.md).
- [Arquitetura de motion](docs/deliverables/stage-05-motion-architecture/motion-architecture.md) e [arquitetura 3D](docs/deliverables/stage-06-3d-architecture/3d-architecture.md).
- [Auditoria de performance e imagens](docs/deliverables/stage-08-performance/lighthouse-and-image-formats.md).
- [Sistema de agentes](docs/AGENT%20OPERATING%20SYSTEM.md), [estado vigente](claude/context/CURRENT_STATUS.md) e [decisões aprovadas](claude/governance/APPROVED_DECISIONS.md).

## Autoria e uso

**Jhonatta Morais** — projeto de portfólio em desenvolvimento front-end, apresentado no JW.labs, núcleo de experimentação e engenharia da JW.dev.

[GitHub](https://github.com/jhonWesleyy) · [LinkedIn](https://www.linkedin.com/in/jhonattawesley-lm97/)

O repositório é público, mas não possui uma licença de código declarada. As imagens têm autorização de uso na prévia e crédito “Studio Arch — visualização conceitual”; isso não implica autorização geral de reutilização ou publicação definitiva.
