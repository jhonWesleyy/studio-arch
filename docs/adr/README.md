# Architecture Decision Records (ADRs)

Registram as decisões arquiteturais e impedem regressões técnicas. Um arquivo por decisão, todos com o mesmo modelo. Este índice substitui o antigo arquivo único `docs/ARCHITECTURE DECISIONS RECORD (ADR).md`; o conteúdo dos ADRs 001–014 foi transportado sem mudança de substância.

## Índice

| ADR | Título | Status |
|---|---|---|
| [ADR-001](ADR-001-nextjs-framework-principal.md) | Next.js como framework principal | Validado |
| [ADR-002](ADR-002-react-19.md) | React 19 | Validado |
| [ADR-003](ADR-003-typescript-strict.md) | TypeScript Strict | Validado |
| [ADR-004](ADR-004-arquitetura-feature-driven.md) | Arquitetura Feature Driven | Validado |
| [ADR-005](ADR-005-server-first.md) | Server First Architecture | Validado |
| [ADR-006](ADR-006-gsap-sistema-de-animacao.md) | GSAP como sistema oficial de animação | Validado |
| [ADR-007](ADR-007-threejs-desacoplado.md) | Three.js desacoplado | Validado |
| [ADR-008](ADR-008-motion-desacoplado.md) | Motion desacoplado | Validado |
| [ADR-009](ADR-009-seo-requisito-estrutural.md) | SEO como requisito estrutural | Validado |
| [ADR-010](ADR-010-performance-first.md) | Performance First | Validado |
| [ADR-011](ADR-011-experiencia-premium-minimalista.md) | Experiência Premium Minimalista | Validado |
| [ADR-012](ADR-012-tailwind-css-v4.md) | Tailwind CSS v4 como sistema de estilização | Validado |
| [ADR-013](ADR-013-ferramentas-de-qualidade.md) | Ferramentas de qualidade de código | Validado |
| [ADR-014](ADR-014-runtime-node-lts-pnpm.md) | Runtime Node.js LTS e pnpm | Validado |
| [ADR-015](ADR-015-arquitetura-do-design-system.md) | Arquitetura do Design System: níveis de tokens e camadas de componentes | Validado |

## Estado de validação

Atualizado em 2026-11-13.

**15 de 15 ADRs validados.** O usuário, proprietário do projeto, validou formalmente os ADRs 001–015 em 2026-11-13, um a um, em três blocos (001–005, 006–010, 011–015). Nenhum foi validado com ajuste e nenhum foi recusado. Status, responsável e data constam de cada arquivo e do índice acima. A evidência de validação é esse cabeçalho; as notas de redação não substituem.

Nos ADRs 009, 010 e 011, o texto proposto para o campo "Decisão" foi aceito na validação; a aceitação está registrada em "Notas de redação" de cada um.

Campos marcados como "Não registrado." não constavam do baseline original e não foram inventados na migração. O usuário optou por não preenchê-los na validação, e eles continuam assim; campo vazio não invalida o ADR.

Status de aprovação: `claude/governance/APPROVED_DECISIONS.md`. Contrato técnico: `docs/deliverables/stage-01-architecture/architecture-base.md`.

## Modelo

```markdown
# ADR-NNN — Título

**Status:** Redigido em AAAA-MM-DD; validação formal pendente | Validado | Substituído por ADR-NNN  
**Responsável pela validação:** pendente  
**Data da validação:** pendente

## Contexto
## Decisão
## Motivação
## Regras e detalhes      (opcional)
## Alternativas rejeitadas
## Consequências
## Notas de redação       (opcional; uma linha datada por alteração)
```

Regras: um ADR validado não é reescrito; uma mudança de decisão gera um ADR novo que substitui o anterior. Enquanto a validação formal estiver pendente, ajustes são registrados em "Notas de redação", com data e decisão de origem.
