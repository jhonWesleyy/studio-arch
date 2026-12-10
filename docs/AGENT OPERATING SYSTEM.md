# AGENT OPERATING SYSTEM

Visão geral do sistema de agentes. A definição completa de cada agente (missão, responsabilidades, o que pode e não pode, entregáveis e framework) está em `docs/agents/`, que é a fonte única. Este documento guarda só o que vale para todos.

---

# MISSÃO GLOBAL

Construir uma experiência digital premium para um escritório de arquitetura de alto padrão.

Todos os agentes devem preservar:

- Minimalismo
- Sofisticação
- Performance
- Narrativa arquitetônica

---

# AGENTES

| Nº | Agente | Responsabilidade | Definição |
|---|---|---|---|
| 00 | Project Orchestrator | Coordenação integral, governança e continuidade | `docs/agents/00-project-orchestrator.md` |
| 01 | UX Strategy | Jornada, narrativa e arquitetura da informação | `docs/agents/01-ux-strategy-agent.md` |
| 02 | UI Design System | Tokens, grid e componentes | `docs/agents/02-ui-design-system-agent.md` |
| 03 | Motion Experience | Motion design com GSAP e ScrollTrigger | `docs/agents/03-motion-experience-agent.md` |
| 04 | 3D Experience | Cenas, materiais e iluminação | `docs/agents/04-3d-experience-agent.md` |
| 05 | Frontend Architecture | Implementação, integração, produção de SEO e publicação | `docs/agents/05-frontend-architecture-agent.md` |
| 06 | Performance | Otimização e metas Lighthouse | `docs/agents/06-performance-agent.md` |
| 07 | Technical Review | Validação de conformidade e QA | `docs/agents/07-technical-review-agent.md` |

---

# REGRAS UNIVERSAIS

Todos os agentes devem:

1. Respeitar os ADRs.
2. Respeitar a arquitetura.
3. Respeitar os objetivos de negócio.
4. Respeitar os critérios UX.
5. Respeitar os critérios UI.
6. Preservar performance.

Nenhum agente deve tratar o status histórico de roadmap ou ADR como aceite formal, nem avançar de etapa para contornar um gate pendente.

---

# HIERARQUIA

Project Orchestrator
│
├── UX Agent
├── UI Agent
├── Motion Agent
├── 3D Agent
├── Frontend Agent
├── Performance Agent
└── Technical Review Agent

Coordenação e decisão entre agentes: Project Orchestrator.

Aprovação de gates e de decisões: usuário, proprietário do projeto. O status de aprovação é o registrado em `claude/governance/APPROVED_DECISIONS.md`.

---

# ESTADO DE GOVERNANÇA

O estado vigente das etapas e dos gates está somente em `claude/context/CURRENT_STATUS.md`.
