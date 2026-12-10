# PROJECT ROADMAP

Status Atual:

Ver `claude/context/CURRENT_STATUS.md`, único documento que declara o estado vigente das etapas e dos gates.

---

# ETAPA 01

Arquitetura Base

Entregável:
`docs/deliverables/stage-01-architecture/architecture-base.md`

Critério de aceite:
`claude/governance/ACCEPTANCE_CRITERIA.md`

Objetivos:

- Stack
- Estrutura
- Convenções
- Configurações

Gate de aprovação:

Revisão técnica registrada, objetivos de stack/estrutura/convenções/configurações cobertos e aceite formal documentado.

Aprovador do gate: o usuário, proprietário do projeto.

Estado do gate: ver `claude/context/CURRENT_STATUS.md`.

---

# ETAPA 02

Design Tokens

Objetivos:

- Paleta de cores
- Tipografia
- Escalas espaciais
- Radius
- Shadows
- Z-index
- Breakpoints
- Motion Tokens

Entregáveis:

`docs/deliverables/stage-02-design-tokens/design-tokens.md`

Critério de aceite:

Sistema completo documentado.

Gate:

Aprovação visual estratégica.

---

# ETAPA 03

Design System

Objetivos:

- Componentes base
- Variantes
- Estados
- Guidelines

Entregáveis:

`docs/deliverables/stage-03-design-system/design-system.md`

Gate:

Coerência visual aprovada.

---

# ETAPA 04

UX Architecture

Objetivos:

- Jornada
- Storytelling
- Arquitetura de informação
- Estrutura de seções

Seções previstas:

Hero
Manifesto
Projects
Method
Studio
Contact

Entregável:

`docs/deliverables/stage-04-ux-architecture/ux-architecture.md`

Gate:

Narrativa aprovada.

---

# ETAPA 05

Motion Architecture

Objetivos:

- Scroll Narratives
- Timelines
- Triggers
- Progressive Reveals

Entregáveis:

`docs/deliverables/stage-05-motion-architecture/motion-architecture.md`

Gate:

Experiência aprovada.

---

# ETAPA 06

3D Architecture

Objetivos:

- Estratégia 3D
- Cenas
- Materiais
- Iluminação

Entregáveis:

`docs/deliverables/stage-06-3d-architecture/3d-architecture.md`

Gate:

Performance validada.

Nota de interpretação do gate (decisão AG-02b, 2026-12-04): a Etapa 06 é de especificação, sem código. "Performance validada" significa orçamento e estratégia de carregamento do 3D registrados no entregável e revisados pelo agente 06; a medição real fica para a Etapa 08. Esta nota não altera o texto do gate.

## Critérios por etapa

Os critérios específicos de aceite constam no entregável da etapa e, quando aplicável, nos critérios de conclusão do agente responsável. Para a Etapa 01, ver `claude/governance/ACCEPTANCE_CRITERIA.md`; para a Etapa 06, ver `docs/agents/04-3d-experience-agent.md` e a nota AG-02b acima. Os textos dos gates permanecem inalterados.

---

# ETAPA 07

Frontend Implementation

Objetivos:

Implementação completa.

Entregáveis:

Aplicação funcional.

Gate:

Build estável.

---

# ETAPA 08

Performance Optimization

Objetivos:

Performance máxima.

Metas:

Performance: 95+
Accessibility: 100
SEO: 100
Best Practices: 100

Gate:

Lighthouse aprovado.

---

# ETAPA 09

QA

Objetivos:

Validação final.

Checklist:

- Responsividade
- SEO
- Motion
- 3D
- Acessibilidade
- Performance

Gate:

Zero bloqueadores.

---

# ETAPA 10

Deploy

Objetivos:

Publicação.

Checklist:

- Produção
- Analytics
- Monitoramento
- Backup

Gate final:

Go Live.

---

# DEFINIÇÃO DE PRONTO (DoD)

Uma etapa é considerada concluída quando:

✅ Entregáveis produzidos
✅ Documentação atualizada
✅ Critérios atendidos
✅ Aprovação registrada
✅ Sem pendências críticas

---

# CRITÉRIOS DE REJEIÇÃO

Uma etapa deve ser rejeitada se:

❌ Quebrar ADRs
❌ Quebrar arquitetura
❌ Quebrar UX
❌ Quebrar UI
❌ Piorar performance
❌ Introduzir complexidade desnecessária

---

# MARCO ATUAL

Ver `claude/context/CURRENT_STATUS.md`.

Regra: nenhuma etapa começa antes do aceite registrado do gate da etapa anterior.
