# Templates reutilizáveis

Modelos extraídos deste projeto para uso em outros. Nada aqui é instrução vigente do Arch Studio.

| Arquivo | Uso |
|---|---|
| `orchestrator-template.md` | Persona genérica de Project Orchestrator: hierarquia de verdade, continuidade entre sessões e regra de governança. |
| `prompt-rodadas-template.md` | Fluxo de quatro rodadas (auditoria, especificação, consolidação, verificação) com pontos de revisão humana, para conduzir uma etapa com um modelo local ou outro assistente. |

## Kit de governança

Para iniciar um projeto novo com a mesma estrutura, copie o esqueleto abaixo e esvazie o conteúdo específico:

- `docs/agents/`: uma definição por agente (missão, responsabilidades, pode, não pode, entregáveis, framework).
- `claude/context/`: `CURRENT_STATUS.md` (único lugar do estado), `PROJECT_OVERVIEW.md`, `STAKEHOLDERS.md`.
- `claude/governance/`: `APPROVED_DECISIONS.md`, `CONSTRAINTS.md`, `ACCEPTANCE_CRITERIA.md`, `RISKS.md`.
- `claude/handoff/NEXT_ACTIONS.md` e `claude/memory/CHANGE_HISTORY.md`.
- `docs/`: contexto mestre e roadmap com gate, aprovador e Definição de Pronto por etapa.
- `docs/adr/`: um arquivo por ADR, com o modelo que está em `docs/adr/README.md`.
- `docs/deliverables/stage-NN-nome/`: um entregável por etapa, com registros de revisão técnica e de aceite.

Regras que fizeram diferença neste projeto: o estado fica em um único arquivo, os agentes são definidos em um único lugar, e validação de especificação nunca é registrada como aceite de gate.
