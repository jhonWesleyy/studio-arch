# ADR-013 — Ferramentas de qualidade de código

**Status:** Validado  
**Responsável pela validação:** Usuário, proprietário do projeto  
**Data da validação:** 2026-11-13

## Contexto

As ferramentas já constavam das seções 13 e 29 do contexto mestre, sem ADR próprio. O contrato está em `docs/deliverables/stage-01-architecture/architecture-base.md`, seções 6.2, 6.4, 6.6 e 6.7.

## Decisão

Utilizar ESLint (flat config), Prettier, Husky e lint-staged. As verificações obrigatórias são lint, typecheck, format check e build.

## Motivação

Não registrado.

## Regras e detalhes

Adiamento: Husky e lint-staged são adiados para a Etapa 07, porque dependem de um repositório Git e de um `package.json`, que não existem na Etapa 01.

## Alternativas rejeitadas

Não registrado.

## Consequências

Não registrado.
