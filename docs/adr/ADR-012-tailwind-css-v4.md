# ADR-012 — Tailwind CSS v4 como sistema de estilização

**Status:** Validado  
**Responsável pela validação:** Usuário, proprietário do projeto  
**Data da validação:** 2026-11-13

## Contexto

A tecnologia já constava da seção 13 do contexto mestre, sem ADR próprio. O contrato está em `docs/deliverables/stage-01-architecture/architecture-base.md`, seção 6.5.

## Decisão

Utilizar Tailwind CSS v4 com configuração CSS-first, sem arquivo JavaScript de configuração.

## Motivação

Não registrado.

## Regras e detalhes

CSS de entrada: `src/app/globals.css` é o único CSS de entrada e importa os arquivos de `src/styles/`, que guardam o tema (`@theme`) e demais parciais globais. Tokens visuais pertencem à Etapa 02.

A organização dos tokens dentro de `src/styles/` está no ADR-015.

## Alternativas rejeitadas

Não registrado.

## Consequências

Não registrado.

## Notas de redação

- 2026-11-13: acrescentada a referência ao ADR-015 (D18).
