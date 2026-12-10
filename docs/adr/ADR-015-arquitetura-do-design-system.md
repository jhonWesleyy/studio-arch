# ADR-015 — Arquitetura do Design System: níveis de tokens e camadas de componentes

**Status:** Validado  
**Responsável pela validação:** Usuário, proprietário do projeto  
**Data da validação:** 2026-11-13

## Contexto

A seção 20 do contexto mestre deixava o Design System indefinido até a Etapa 02. Os valores visuais continuam reservados para essa etapa, mas faltava a estrutura que os recebe. Além disso, `motion/` (GSAP) e `three/` (materiais) precisam de durações, easings e cores em JavaScript, e a especificação não dizia como obtê-los sem duplicar valores. Decisão de especificação validada pelo usuário em 2026-11-13 (D18). O contrato está em `docs/deliverables/stage-01-architecture/architecture-base.md`, seção 4.5.

## Decisão

Organizar os design tokens em três níveis, com dependência em um único sentido (componente → semântico → primitivo), em `src/styles/tokens/`. O CSS é a única fonte dos valores.

Organizar `src/components/` em três camadas, com dependência em um único sentido (`shared` → `layout` → `primitives`).

Expor os tokens para JavaScript somente por uma ponte tipada em `src/lib/design-tokens/`, que lê as custom properties CSS em tempo de execução.

## Motivação

- Uma única fonte de verdade para valores visuais
- Troca de tema ou de valor sem tocar em componentes
- Componentes compartilhados previsíveis e sem conhecimento de features
- Motion e 3D coerentes com o restante do sistema visual

## Regras e detalhes

- Valores literais existem somente no nível primitivo.
- Componentes e features consomem somente tokens semânticos (ou de componente). Não usam primitivos diretamente nem valores arbitrários.
- Componentes compartilhados são presentacionais: recebem dados por props, não buscam dados e não conhecem features nem `content/`.
- Um componente nasce na feature e só sobe para `components/` quando é usado por mais de uma feature.
- `motion/` e `three/` não declaram durações, easings nem cores literais: leem pela ponte.
- Este ADR define estrutura. Nomes, categorias e valores dos tokens são definidos na Etapa 02.

## Alternativas rejeitadas

- Tokens definidos em TypeScript como fonte, gerando o CSS: exigiria uma etapa de build própria e contraria a configuração CSS-first do ADR-012.
- Valores repetidos à mão em CSS e em JavaScript: cria duas fontes de verdade.

## Consequências

- A ponte só funciona no cliente. `motion/` e `three/` já são client-only, então não há leitura de tokens em Server Components por esse caminho.
- Os nomes dos tokens precisam ficar sincronizados entre o CSS e os tipos da ponte. A verificação automática é definida na Etapa 07.
