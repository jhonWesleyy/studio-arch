# ADR-014 — Runtime Node.js LTS e pnpm

**Status:** Validado  
**Responsável pela validação:** Usuário, proprietário do projeto  
**Data da validação:** 2026-11-13

## Contexto

Decisão de especificação validada pelo usuário em 2026-11-13 (D2). O contrato está em `docs/deliverables/stage-01-architecture/architecture-base.md`, seções 3.2 e 6.1.

## Decisão

Utilizar Node.js na linha LTS vigente e pnpm como gerenciador de pacotes, com `pnpm-lock.yaml` versionado e campo `packageManager` pinado.

## Motivação

Não registrado.

## Regras e detalhes

Adiamento: as versões exatas do Node e do pnpm são fixadas na Etapa 07.

## Alternativas rejeitadas

Não registrado.

## Consequências

Não registrado.
