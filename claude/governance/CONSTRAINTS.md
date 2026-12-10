# Restrições vigentes

- Documentação e entregáveis do projeto em português brasileiro.
- O baseline visual foi aprovado no G2; os acréscimos TC-01 e TC-02 foram aprovados depois e estão registrados em `APPROVED_DECISIONS.md`. Qualquer valor visual novo exige proposta de token (TC) e aprovação do usuário.
- A stack e a arquitetura alvo descritas no contexto mestre e nos ADRs 001–015 foram validadas formalmente pelo usuário em 2026-11-13. Mudança de decisão gera um ADR novo que substitui o anterior.
- A arquitetura alvo é Server First, com isolamento das camadas `motion/` e `three/` conforme os documentos do projeto.
- Não declarar etapa concluída sem entregáveis, critérios atendidos e aceite registrado. Somente o usuário aprova gates.
- Em status de aprovação, `APPROVED_DECISIONS.md` prevalece sobre os demais documentos; o contexto mestre vale para visão e arquitetura alvo.
- Não criar arquivos executáveis de configuração como prova artificial de conclusão; a aplicação, o repositório Git e os hooks estão planejados para a Etapa 07. O contrato documental de configuração está no entregável da Etapa 01.
- A organização oficial do workspace é: `CLAUDE.md`, `README.md`, `claude/` (estado e governança) e `docs/` (contexto, ADRs, `agents/`, `deliverables/`, `templates/`, `archive/`). Não criar outras pastas na raiz sem decisão explícita: ela fica reservada para a aplicação, criada na Etapa 07 (decisões O1 e O5).
- O estado das etapas e dos gates é declarado somente em `claude/context/CURRENT_STATUS.md`, e os agentes são definidos somente em `docs/agents/`. Os demais documentos apontam para essas fontes, sem repetir o conteúdo (decisão O2).
