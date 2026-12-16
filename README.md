# Studio Arch — Landing page premium de arquitetura

Workspace de estratégia, arquitetura e especificações para uma experiência digital de um escritório de arquitetura de alto padrão. Ainda não contém aplicação executável.

## Documentos principais

1. [Contexto mestre](docs/PROJECT%20MASTER%20CONTEXT.md) — visão, requisitos e arquitetura alvo.
2. [ADRs](docs/adr/README.md) — um arquivo por decisão técnica, com índice, modelo e estado de validação.
3. [Roadmap](docs/PROJECT%20ROADMAP.md) — etapas, gates e critérios de aceite.
4. [Sistema de agentes](docs/AGENT%20OPERATING%20SYSTEM.md) — visão geral; a definição de cada agente está em `docs/agents/`.
5. [Arquitetura Base — Etapa 01](docs/deliverables/stage-01-architecture/architecture-base.md) — entregável, revisões técnicas e registro do aceite.
6. [Design Tokens — Etapa 02](docs/deliverables/stage-02-design-tokens/design-tokens.md) — sistema visual aprovado no gate G2, com acréscimos TC-01 e TC-02 (versão 1.1).
7. [Design System — Etapa 03](docs/deliverables/stage-03-design-system/design-system.md) — componentes base, variantes, estados e guidelines aprovados no gate G3.
8. [UX Architecture — Etapa 04](docs/deliverables/stage-04-ux-architecture/ux-architecture.md) — arquitetura de informação, jornadas e requisitos, aprovada no gate G4 (versão 1.0).
9. [Motion Architecture — Etapa 05](docs/deliverables/stage-05-motion-architecture/motion-architecture.md) — especificação de motion, aprovada no gate G5 (versão 1.0).

## Estado atual

O estado vigente das etapas e dos gates está somente em [`claude/context/CURRENT_STATUS.md`](claude/context/CURRENT_STATUS.md). O status de aprovação está em [`claude/governance/APPROVED_DECISIONS.md`](claude/governance/APPROVED_DECISIONS.md).

## Estrutura

A raiz tem só `CLAUDE.md`, `README.md`, `claude/` e `docs/`. Ela fica livre porque a aplicação (`src/`, `public/`, `tests/`, `package.json`) será criada na raiz na Etapa 07.

- `docs/`: documentação do projeto.
  - contexto mestre, roadmap e sistema de agentes;
  - `adr/`: um arquivo por decisão técnica;
  - `agents/`: definições dos agentes especializados (fonte única);
  - `deliverables/`: entregáveis formais por etapa, incluindo rascunhos de trabalho da etapa;
  - `templates/`: modelos reutilizáveis em outros projetos;
  - `archive/`: material já executado, mantido só como referência.
- `claude/`: estado, governança, histórico e próximas ações.
