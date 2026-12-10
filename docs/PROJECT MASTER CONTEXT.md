# PROJECT MASTER CONTEXT
## Fonte Única da Verdade do Projeto

Versão: 1.5
Status: ver `claude/context/CURRENT_STATUS.md`
Data original: 2026-11-06
Última atualização: 2026-12-08
Precedência: este documento vale para visão, requisitos e arquitetura alvo. Em tudo que for status de aprovação, prevalece `claude/governance/APPROVED_DECISIONS.md`. Somente o usuário, proprietário do projeto, aprova gates.
Estado das etapas e dos gates: somente em `claude/context/CURRENT_STATUS.md`.

---

# 01. VISÃO GERAL DO PROJETO

## Nome

Landing Page Premium para Escritório de Arquitetura

## Objetivo Principal

Desenvolver uma experiência digital premium capaz de posicionar o escritório como referência em arquitetura contemporânea de alto padrão, transmitindo sofisticação, precisão, exclusividade e excelência estética.

O website deve funcionar simultaneamente como:

- Portfólio institucional
- Ferramenta de posicionamento de marca
- Mecanismo de geração de leads qualificados
- Experiência digital imersiva

---

# 02. OBJETIVOS DE NEGÓCIO

## Objetivos Primários

- Gerar leads qualificados
- Comunicar autoridade no mercado
- Demonstrar excelência técnica
- Aumentar percepção de valor
- Diferenciar o escritório da concorrência

## Objetivos Secundários

- Construção de branding
- Fortalecimento institucional
- Apresentação de metodologia
- Demonstração de projetos executados

---

# 03. POSICIONAMENTO DA MARCA

A marca deve ser percebida como:

- Premium
- Exclusiva
- Refinada
- Atemporal
- Arquitetônica
- Contemporânea
- Precisa
- Humana
- Elegante

Não deve transmitir:

- Aparência genérica
- Estética SaaS
- Visual corporativo comum
- Marketing agressivo
- Excesso visual
- Efeitos decorativos

---

# 04. REFERÊNCIAS DE DESIGN

## Referências Primárias

Apple
Aesop
Studio MK27
Norm Architects
Foster + Partners

## Referências de Experiência Digital

Active Theory
Locomotive
Resn
Basic Agency
B-Reel
Instrument

## Referências de Arquitetura

Studio MK27
Bernardes Arquitetura
Foster + Partners
Norm Architects
Pitsou Kedem

---

# 05. PERFIL DO PÚBLICO

## Público Principal

Clientes residenciais de alto padrão.

Faixa de investimento:

Residências entre R$ 800.000 e múltiplos milhões de reais.

---

## Público Secundário

- Clientes corporativos
- Investidores imobiliários
- Incorporadoras
- Parceiros estratégicos

---

# 06. PRINCÍPIOS DO PRODUTO

Este projeto NÃO é uma landing page tradicional.

Princípios fundamentais:

1. Arquitetura como narrativa.
2. Movimento como orientação.
3. Espaço negativo como linguagem.
4. Simplicidade acima de complexidade.
5. Clareza acima de ornamentação.
6. Performance acima de efeitos.
7. Elegância acima de tendências.
8. Conteúdo acima de animação.

Todo elemento deve justificar sua existência.

---

# 07. EXPERIÊNCIA DESEJADA

## Sensações

O usuário deve perceber:

- Sofisticação
- Precisão
- Controle
- Exclusividade
- Leveza
- Confiança

## Experiência

Tom editorial.

Experiência cinematográfica.

Navegação contemplativa.

Ritmo controlado.

Movimento intencional.

---

# 08. UX NORTH STAR

Palavras-chave:

Architectural
Premium
Editorial
Minimal
Immersive
Cinematic
Luxury
Precise

---

# 09. DIRETRIZES UX

## Obrigatório

- Hierarquia clara
- Leitura confortável
- Forte direcionamento visual
- Navegação intuitiva
- Legibilidade impecável

---

## Proibido

- Excessos visuais
- Efeitos gratuitos
- Cards desnecessários
- Carrosséis genéricos
- Scroll confuso
- Navegação complexa

---

# 10. DIRETRIZES UI

## Filosofia

Apple × Aesop × Studio MK27

Características:

- Muito espaço negativo
- Tipografia refinada
- Grid rígido
- Ritmo editorial
- Paleta contida
- Contraste sofisticado

Princípio:

Menos elementos.
Mais propósito.

---

# 11. ESTRUTURA DE AGENTES

A definição completa de cada agente está em `docs/agents/`, que é a fonte única. Regras comuns e hierarquia: `docs/AGENT OPERATING SYSTEM.md`.

| Nº | Agente | Responsável por |
|---|---|---|
| 00 | Project Orchestrator | Coordenação do projeto, roadmap e consistência global. Não produz implementação e não aprova gates. |
| 01 | UX Strategy | Arquitetura da informação, jornada, storytelling e estrutura de seções. |
| 02 | UI Design System | Design tokens, tipografia, espaçamento, grid e componentes base. |
| 03 | Motion Experience | Motion design com GSAP e ScrollTrigger. Motion segue a narrativa. |
| 04 | 3D Experience | Three.js e React Three Fiber. O 3D amplifica a narrativa e não compete com o conteúdo. |
| 05 | Frontend Architecture | Estrutura de código, componentização e integração em React e Next.js, produção de SEO e publicação (Etapa 10). |
| 06 | Performance | Core Web Vitals, Lighthouse e otimizações. |
| 07 | Technical Review | Revisão arquitetural e técnica; QA (Etapa 09). Nenhuma decisão visual. |

---

# 12. FLUXO OFICIAL DE DESENVOLVIMENTO

ETAPA 01
Arquitetura Base

ETAPA 02
Design Tokens

ETAPA 03
Design System

ETAPA 04
Arquitetura UX

ETAPA 05
Motion Architecture

ETAPA 06
3D Architecture

ETAPA 07
Frontend Implementation

ETAPA 08
Performance Optimization

ETAPA 09
QA

ETAPA 10
Deploy

---

# 13. STACK — ADRS VALIDADOS EM 2026-11-13

Política de versões, runtime e gerenciador de pacotes: ver `docs/deliverables/stage-01-architecture/architecture-base.md`, seção 3.2.

Framework:
Next.js com App Router — major estável mais recente, fixado na Etapa 07 (em 2026-11-13: 16)

UI:
React 19

Linguagem:
TypeScript Strict

Estilização:
Tailwind CSS v4

Motion:
GSAP
ScrollTrigger

3D:
Three.js
React Three Fiber
Drei

Qualidade:
ESLint
Prettier
Husky
lint-staged

Runtime e pacotes:
Node.js na linha LTS vigente
pnpm, com lockfile versionado

---

# 14. ARQUITETURA BASE — ADRS VALIDADOS EM 2026-11-13

## Princípio

Server First

Fluxo:

Server Component
↓
Client Component somente quando necessário
↓
Motion isolado
↓
3D isolado

---

# 15. ESTRUTURA ALVO REGISTRADA DO PROJETO

src/

├── app/
│
├── features/
│
├── components/
│
├── lib/
│
├── motion/
│
├── three/
│
├── types/
│
├── styles/
│
└── content/

---

# 16. ESTRUTURA COMPLETA

src/

├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── robots.ts
│   ├── sitemap.ts
│   └── globals.css
│
├── features/
│   ├── hero/
│   ├── manifesto/
│   ├── projects/
│   ├── method/
│   ├── studio/
│   └── contact/
│
├── components/
│   ├── primitives/
│   ├── layout/
│   └── shared/
│
├── lib/
│   ├── seo/
│   ├── accessibility/
│   ├── design-tokens/
│   ├── analytics/
│   ├── utils/
│   └── constants/
│
├── motion/
│   ├── gsap/
│   ├── scroll-trigger/
│   ├── providers/
│   └── reduced-motion/
│
├── three/
│   ├── canvas/
│   ├── lights/
│   ├── materials/
│   ├── scenes/
│   └── hooks/
│
├── types/
│
├── styles/
│   └── tokens/
│
└── content/

Acréscimos de 2026-11-13 (decisões D15, D17 e D18): `lib/design-tokens/`, `motion/providers/` e `styles/tokens/`. Detalhes em `docs/deliverables/stage-01-architecture/architecture-base.md`, seções 4.2, 4.5 e 5.4.

---

# 17. ORGANIZAÇÃO FEATURE DRIVEN

Cada feature é autônoma.

Exemplo:

features/projects/

components/
hooks/
data/
motion/
types.ts
index.ts

Cada feature deve conter:

- UI própria
- Dados próprios
- Motion próprio
- Hooks próprios
- Tipos próprios

O motion da feature contém somente timelines específicas da própria feature, construídas sobre a camada `motion/` (seção 18).

Grafo de dependências entre camadas e demais convenções: ver `architecture-base.md`, seção 5.

Tipos próprios (decisão de especificação validada em 2026-11-13): cada feature declara seus tipos em `types.ts`; os que fazem parte da API pública são reexportados pelo `index.ts`; um tipo só sobe para `src/types/` quando é usado por mais de uma camada ou feature.

---

# 18. MOTION ARCHITECTURE

Diretório:

motion/

Responsável por:

- GSAP
- ScrollTrigger
- Timelines
- Reduced Motion

Divisão de responsabilidades (decisão de especificação validada em 2026-11-13; ADR-008):

- `motion/` centraliza o setup do GSAP (registro de plugins), as primitivas compartilhadas, os providers globais e o comportamento das animações sob reduced motion.
- `features/*/motion/` pode conter timelines específicas da feature, usando essa camada.
- A detecção da preferência de reduced motion fica em `lib/accessibility/`, consumida por `motion/` e por `three/` (D15).
- `app/`, como raiz de composição, pode importar somente os providers públicos de `motion/` e a entrada lazy de `three/` (D17).

É proibido:

- Motion compartilhado espalhado
- GSAP dentro de componentes genéricos

---

# 19. 3D ARCHITECTURE

Diretório:

three/

Responsável por:

- Canvas
- Lights
- Materials
- Shaders
- Scenes

É proibido:

- Three.js dentro das features

Consumo pelas features (decisão de especificação validada em 2026-11-13; ADR-007): features montam cenas somente por um ponto de entrada lazy e client-only exportado por `three/`.

Shaders (decisão de especificação validada em 2026-11-13): se existirem, ficam exclusivamente dentro de `three/`. A necessidade e a pasta que os abriga são decididas na Etapa 06; a árvore da seção 16 não é alterada na Etapa 01.

> **Nota de remissão (2026-12-10):** a necessidade de shaders foi decidida na Etapa 06: nenhum shader customizado na v1 e nenhuma pasta nova em `three/` (decisão 3D06-05, sobre D11). Fonte: `docs/deliverables/stage-06-3d-architecture/3d-architecture.md`, seção 8. O texto acima não foi reescrito.

---

# 20. DESIGN SYSTEM

Os valores visuais são especificados na ETAPA 02; o entregável da etapa documenta as propostas e o gate visual estratégico registra o que foi aprovado. A materialização em CSS pertence à Etapa 07.

Estrutura (decisão de especificação validada em 2026-11-13, D18; ADR-015):

- Tokens em três níveis em `src/styles/tokens/`: primitivo, semântico e de componente, com dependência em um único sentido. O CSS é a única fonte dos valores.
- Componentes e features consomem somente tokens semânticos ou de componente.
- `src/components/` em três camadas: `shared` → `layout` → `primitives`. Componentes compartilhados são presentacionais.
- `motion/` e `three/` leem tokens pela ponte tipada `src/lib/design-tokens/`.

Detalhes: `docs/deliverables/stage-01-architecture/architecture-base.md`, seção 4.5.

---

# 21. MOTION PHILOSOPHY

Motion segue narrativa.

Motion guia atenção.

Motion orienta percepção.

Motion nunca existe apenas por estética.

Princípio:

Subtle First.

---

# 22. ESTRATÉGIA GSAP

Biblioteca oficial:

GSAP

Plugin oficial:

ScrollTrigger

Aplicações:

- Scroll Narratives
- Section Reveals
- Timeline Orchestration
- Pinned Sections
- Image Transitions
- Progressive Reveals

Escopo e decisões específicas de motion, incluindo a decisão de não usar pinning na v1, estão em `docs/deliverables/stage-05-motion-architecture/motion-architecture.md` (MO05-B, seção 1).

---

# 23. ESTRATÉGIA 3D

Engine:

React Three Fiber

Auxiliar:

Drei

Objetivos:

- Complementar narrativa
- Criar profundidade
- Gerar percepção premium

Nunca competir com conteúdo textual.

---

# 24. PERFORMANCE

Metas mínimas:

Performance: 95+
Accessibility: 100
SEO: 100
Best Practices: 100

---

# 25. OTIMIZAÇÕES OBRIGATÓRIAS

- RSC First
- Streaming
- Code Splitting
- Dynamic Imports
- Partial Hydration
- Lazy Motion
- Lazy 3D
- Font Optimization
- Image Optimization

R-4 adia a definição de Streaming e Partial Hydration para a Etapa 08; a estratégia de carregamento do GSAP foi definida na Etapa 05. Ver `claude/context/CURRENT_STATUS.md` e `docs/deliverables/stage-05-motion-architecture/motion-architecture.md`, seção 9.

---

# 26. SEO

Obrigatório:

Metadata API

Open Graph

Twitter Cards

JSON-LD

Robots

Sitemap

Canonical URLs

Structured Data

---

# 27. ACESSIBILIDADE

Padrão:

WCAG 2.2

Obrigatório:

- Keyboard Navigation
- Reduced Motion
- Screen Reader Support
- Focus Visible
- Semantic HTML
- Proper Heading Structure

---

# 28. TYPESCRIPT

Configuração obrigatória:

strict: true

noUncheckedIndexedAccess: true

exactOptionalPropertyTypes: true

noImplicitOverride: true

---

# 29. QUALIDADE DE CÓDIGO

Ferramentas:

ESLint

Prettier

Husky

lint-staged

Todo commit deve passar pelos validadores.

---

# 30. REGRAS INEGOCIÁVEIS

As regras abaixo que citam tecnologias refletem os ADRs 001–015, validados formalmente pelo usuário em 2026-11-13.

NUNCA:

- Alterar stack formalmente validada sem aprovação.
- Reestruturar arquitetura sem revisão e aprovação registradas.
- Misturar responsabilidades.
- Inserir Three.js dentro de features.
- Inserir GSAP ou animação narrativa em componentes compartilhados. Transições CSS de estado são permitidas, com tokens de motion e respeito a reduced motion (D16).
- Usar valores visuais literais ou tokens primitivos fora de `src/styles/tokens/` (D18).
- Criar dependências desnecessárias.
- Trocar GSAP por alternativas.
- Trocar R3F por alternativas.
- Ignorar princípios Server First.

---

# 31. STATUS DO PROJETO

O estado vigente das etapas e dos gates está somente em `claude/context/CURRENT_STATUS.md`. O status de aprovação está em `claude/governance/APPROVED_DECISIONS.md`.

---

# 32. ESTADO E DECISÕES VISUAIS

A próxima etapa e as pendências vigentes estão em `claude/context/CURRENT_STATUS.md` e `claude/handoff/NEXT_ACTIONS.md`.

O baseline visual foi aprovado no G2. Os acréscimos posteriores, incluindo decisões do Design System e de UX, estão registrados em `claude/governance/APPROVED_DECISIONS.md`. Qualquer valor visual novo exige uma proposta de token (TC) e aprovação do usuário.

---

# 33. INSTRUÇÃO PARA QUALQUER IA QUE ASSUMA O PROJETO

Este documento é a fonte única da verdade para visão, requisitos e arquitetura alvo. O status de aprovação de decisões e etapas é dado por `claude/governance/APPROVED_DECISIONS.md`, e somente o usuário aprova gates.

Ao assumir este projeto:

1. Não altere decisões formalmente validadas sem justificativa e novo aceite.
2. Não substitua tecnologias após validação formal sem registrar a mudança.
3. Não altere a estrutura sem justificativa técnica.
4. Preserve todas as decisões anteriores.
5. Considere concluídas apenas as etapas cujo aceite esteja registrado.
6. Não avance enquanto o gate vigente estiver pendente.
7. Sempre respeite os princípios UX/UI estabelecidos.

Estado atual: ver `claude/context/CURRENT_STATUS.md`.

O status deve ser alterado somente após evidências registradas em `claude/context/CURRENT_STATUS.md` e aprovação registrada em `claude/governance/APPROVED_DECISIONS.md`.
