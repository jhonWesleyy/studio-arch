# ADR-008 — Motion desacoplado

**Status:** Validado  
**Responsável pela validação:** Usuário, proprietário do projeto  
**Data da validação:** 2026-11-13

## Contexto

Não registrado.

## Decisão

A camada `motion/` centraliza o setup do GSAP (registro de plugins), as primitivas compartilhadas, os providers globais de motion e o comportamento das animações sob reduced motion.

Cada feature pode conter, em `features/*/motion/`, timelines específicas da própria feature, sempre construídas sobre a camada `motion/`.

## Motivação

- Reutilização
- Consistência
- Debug simplificado

## Regras e detalhes

Nenhum componente compartilhado pode possuir GSAP interno nem animação narrativa (entrada, scroll ou timeline). Transições CSS de estado (hover, foco, ativo, desabilitado) são permitidas em componentes compartilhados, desde que usem tokens de motion e respeitem reduced motion.

A detecção da preferência de reduced motion fica em `lib/accessibility/`, consumida por `motion/` e por `three/`. `motion/reduced-motion/` guarda somente o comportamento das animações GSAP nessa condição.

`app/`, como raiz de composição, pode importar somente os providers públicos de `motion/` (`motion/providers/`).

## Alternativas rejeitadas

Não registrado.

## Consequências

Não registrado.

## Notas de redação

- 2026-11-13: a formulação anterior, "toda lógica de animação deve existir exclusivamente na camada motion/", contradizia a seção 17 do contexto mestre, que prevê motion próprio em cada feature. A divisão foi validada pelo usuário como decisão de especificação da Etapa 01 (D4).
- 2026-11-13: detecção de reduced motion movida para `lib/accessibility/` (D15, resolve a NC-2); regra de animação em componentes compartilhados definida (D16, resolve a NC-3); acesso de `app/` aos providers públicos (D17).
