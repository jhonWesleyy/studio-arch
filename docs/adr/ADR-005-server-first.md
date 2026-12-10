# ADR-005 — Server First Architecture

**Status:** Validado  
**Responsável pela validação:** Usuário, proprietário do projeto  
**Data da validação:** 2026-11-13

## Contexto

Não registrado.

## Decisão

Todos os elementos deverão nascer como Server Components.

## Motivação

- Performance
- SEO
- Menor hidratação

## Regras e detalhes

Fluxo oficial:

```text
Server Component
↓
Client Component apenas quando necessário
↓
Motion isolado
↓
3D isolado
```

## Alternativas rejeitadas

Não registrado.

## Consequências

Não registrado.
