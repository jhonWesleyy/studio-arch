# ADR-007 — Three.js desacoplado

**Status:** Validado  
**Responsável pela validação:** Usuário, proprietário do projeto  
**Data da validação:** 2026-11-13

## Contexto

Não registrado.

## Decisão

Todo código 3D deve existir exclusivamente dentro da camada `three/`.

## Motivação

- Separação de responsabilidades
- Manutenção
- Escalabilidade

## Regras e detalhes

Nenhuma feature pode conter lógica Three.js.

Consumo: features montam cenas somente por um ponto de entrada lazy e client-only exportado por `three/`. Nenhum import de `three`, React Three Fiber ou Drei fora de `three/`.

`app/`, como raiz de composição, também pode importar esse ponto de entrada lazy (por exemplo, para um canvas persistente no layout), e nada mais de `three/`.

A preferência de reduced motion é consultada em `lib/accessibility/`.

## Alternativas rejeitadas

Não registrado.

## Consequências

Não registrado.

## Notas de redação

- 2026-11-13: o trecho de consumo pelas features foi acrescentado por validação do usuário como decisão de especificação da Etapa 01 (D5).
- 2026-11-13: acrescentados o acesso de `app/` à entrada lazy (D17) e a consulta de reduced motion em `lib/accessibility/` (D15).
