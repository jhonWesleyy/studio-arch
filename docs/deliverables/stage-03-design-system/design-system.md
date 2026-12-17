# Etapa 03 — Design System

**Status:** Design System aprovado no G3 em 2026-11-14. Acréscimo aprovado na Etapa 07.

**Versão:** 1.4 — 2026-12-17

<details>
<summary>Status e versão anteriores à revisão de 2026-12-17</summary>

**Status:** aprovado pelo usuário; gate de coerência visual aceito em 2026-11-14 (registro G3); acréscimos de 2026-11-30 (G4), de 2026-12-12 (Etapa 07, IM07-36) e de 2026-12-16 (Etapa 07, IM07-60, sistema da marca) na seção 17  
**Versão:** 1.3  

</details>

**Etapa:** 03 — Design System  
**Gate:** coerência visual aprovada pelo usuário  
**Aprovador do gate:** usuário, proprietário do projeto

> Esta especificação traduz os tokens aprovados na Etapa 02 (gate G2) em regras para componentes base, variantes, estados e uso. Foi aprovada pelo usuário no gate de coerência visual da Etapa 03 (G3). Não implementa React/CSS e não define a jornada nem as seções da página.

## 1. Objetivos e limites

### Objetivos

- Tornar componentes base previsíveis, acessíveis e consistentes com os tokens aprovados.
- Definir somente as variantes e os estados que têm uso claro, sem criar componentes por antecipação.
- Indicar, para cada regra visual, qual token aprovado ela usa, de modo que a Etapa 07 não precise inventar valores.
- Permitir que o usuário aprove ou peça ajustes item a item (seções 11 a 13).

### Fora do escopo

| Assunto | Etapa responsável |
|---|---|
| Jornada, storytelling, arquitetura de informação, seções e sua ordem, conteúdo e textos | 04 — UX Architecture |
| Animações narrativas, timelines, reveals, integração GSAP/ScrollTrigger | 05 — Motion Architecture |
| Cenas, materiais, iluminação e componentes 3D | 06 — 3D Architecture |
| Componentes React, CSS, APIs finais, biblioteca de ícones, configuração | 07 — Frontend Implementation |

### Fontes

- Tokens aprovados: [`design-tokens.md`](../stage-02-design-tokens/design-tokens.md), versão 1.1 (G2 e acréscimos TC-01 e TC-02).
- Estrutura do Design System: [ADR-015](../../adr/ADR-015-arquitetura-do-design-system.md) e [Arquitetura Base, seção 4.5](../stage-01-architecture/architecture-base.md).
- Escopo e gate da etapa: [Roadmap, Etapa 03](../../PROJECT%20ROADMAP.md).
- Acessibilidade e princípios de UI: [Contexto Mestre, seções 9, 10, 27 e 30](../../PROJECT%20MASTER%20CONTEXT.md).
- Status de aprovação: [`APPROVED_DECISIONS.md`](../../../claude/governance/APPROVED_DECISIONS.md).

## 2. Base visual aprovada e regra de tokens

O sistema segue os tokens do gate G2:

- paleta de neutros quentes, carvão, argila escura e verde mineral;
- Source Serif 4 em títulos editoriais e Source Sans 3 em texto e interface;
- escala espacial de base 4 px, grade responsiva e larguras máximas;
- radius pequenos e sombras raras;
- foco visível, contraste AA e reduced motion;
- CSS como fonte única dos valores, materializado na Etapa 07.

Regras desta especificação:

1. Componentes usam somente tokens **semânticos** (ou de componente). Primitivos aparecem aqui apenas para explicar contraste.
2. Nenhum valor visual novo é criado nesta etapa. Quando falta um token, a lacuna é registrada como proposta de mudança (`TC-xx`, seção 11.2) e aguarda validação do usuário. TC-01 e TC-02 foram aprovados em 2026-11-14 e entraram em `design-tokens.md` (versão 1.1) como acréscimo ao baseline G2, sem alterar tokens existentes.
3. Tokens de componente só serão criados quando um semântico aprovado não expressar a necessidade.

## 3. Organização de componentes

Camadas do ADR-015 e da Arquitetura Base, seção 4.5:

| Camada | Responsabilidade | Pode importar de (dentro de `components/`) |
|---|---|---|
| `primitives/` | Elementos base, sem conhecimento de outros componentes | nada |
| `layout/` | Estrutura de página: container, seção, grade | `primitives/` |
| `shared/` | Composições presentacionais reutilizadas por mais de uma feature | `primitives/` e `layout/` |

**Padrão especificado não é componente compartilhado.** Esta etapa especifica a aparência e o comportamento de cada padrão. Onde o código vive é decidido pela regra 2 da seção 4.5: um componente nasce na feature e só sobe para `components/` quando é usado por mais de uma feature. Por isso, cada item do inventário recebe uma classificação:

| Classificação | Significado |
|---|---|
| **Confirmado** | Reutilização entre features já é evidente pelas seis features registradas no roadmap e no contexto mestre (`hero`, `manifesto`, `projects`, `method`, `studio`, `contact`). Destino previsto: `components/`. |
| **Feature-local** | Uso previsto em uma única feature. O código nasce nela e segue esta especificação; sobe para `primitives/` no segundo uso. |
| **Condicional** | A necessidade depende de decisão da Etapa 04. Se não for confirmada, o item sai do inventário. |

Componentes compartilhados recebem dados por props, não buscam dados e não conhecem features nem `content/`. Não contêm GSAP nem animação narrativa; transições CSS de estado são permitidas, com tokens de motion e respeito a reduced motion (D16).

## 4. Inventário de componentes base

### 4.1 Ações e navegação

| Padrão | Papel | Variantes | Classificação |
|---|---|---|---|
| `Button` | Executa uma ação na página (`<button>`) | `primary`, `secondary`, `quiet`; tamanho único | Confirmado |
| `Link` | Leva a outro recurso ou ponto da página (`<a>`) | `inline`, `standalone`; pode adotar a aparência `primary` ou `secondary` de `Button` | Confirmado |
| `IconButton` | Ação compacta identificada por ícone | variante única (aparência `quiet`); tamanho único | **Retirado** em 2026-11-30 (UX04-13, G4): sem uso na Etapa 04; sai do inventário (seção 17). Era condicional |
| `SkipLink` | Atalho "pular para o conteúdo" (WCAG 2.4.1) | nenhuma | **Confirmado** em 2026-11-30 (UX04-13, G4): a Etapa 04 definiu cabeçalho com navegação; vive na composição da página, não em feature (seção 17). Era condicional |

Justificativa das variantes de `Button`:

- `primary`: a ação principal de uma área. No máximo uma por grupo.
- `secondary`: alternativa com menos peso, ao lado de uma `primary` ou sozinha em área de apoio.
- `quiet`: ação de baixo peso (por exemplo, abrir ou fechar algo) onde um botão com borda criaria ruído. Difere de `Link standalone` pela semântica: `quiet` age na página; o link navega.

Removido em relação à v0.1: tamanhos `sm` e `lg` em `Button`, `IconButton` e `TextField` (nenhum uso documentado); segunda variante de `IconButton` (`secondary`). Um tamanho ou variante nova entra só com uso demonstrado e proposta registrada.

### 4.2 Formulário

O formulário previsto está na feature `contact`. Os padrões abaixo são especificados agora para garantir coerência e acessibilidade, mas o código nasce em `features/contact/` e só sobe para `primitives/` quando outra feature usar o mesmo controle.

| Padrão | Papel | Variantes | Classificação |
|---|---|---|---|
| `TextField` | Entrada de texto em uma linha (nome, e-mail, telefone) | variante única; tamanho único | Feature-local (`contact`) |
| `TextArea` | Entrada de texto em várias linhas (mensagem) | variante única; altura inicial por conteúdo esperado | Feature-local (`contact`) |
| `Checkbox` | Escolha independente, por exemplo consentimento | variante única; estado `indeterminate` só para seleção agregada real | **Retirado** em 2026-11-30 (UX04-13, G4): aviso de privacidade sem checkbox; sai do inventário (seção 17). Era condicional |
| `Radio` | Escolha única entre opções relacionadas | variante única | **Confirmado** em 2026-11-30 (UX04-13, G4): feature-local (`contact`) (seção 17). Era condicional |

Rótulo, texto de ajuda e mensagem de erro fazem parte de cada padrão de campo; não são componentes separados.

`Select`, `Switch`, `Badge`, `Tooltip` e outros continuam fora do inventário até que a Etapa 04 demonstre necessidade. Não criar componente que apenas replica um elemento HTML sem acrescentar consistência ou acessibilidade.

### 4.3 Layout

| Padrão | Papel | Variantes | Classificação |
|---|---|---|---|
| `Container` | Limita a largura e aplica o gutter da página | `content` (`layout.content-max`), `reading` (`layout.reading-max`) | Confirmado (todas as features) |
| `Section` | Região estrutural com espaçamento vertical e superfície | superfície `canvas`, `subtle` ou `inverse` | Confirmado (todas as features) |
| `Grid` | Alinha conteúdo nas colunas responsivas dos tokens | nenhuma; colunas e gap vêm dos tokens | Confirmado como padrão; destino em `layout/` se usado por mais de uma feature |

Removido em relação à v0.1: `Stack`. Disposição em um eixo é coberta pelos utilitários de layout com tokens de espaço, sem um wrapper que só acrescenta nome (a própria v0.1 desaconselhava esse tipo de wrapper).

`Section` não define headings automaticamente nem presume ordem narrativa. Quando funcionar como região nomeada, recebe o nome pelo próprio heading.

### 4.4 Shared

Nenhuma composição compartilhada é proposta. Depois da Etapa 04, só entram aqui composições usadas de fato por mais de uma feature. Não criar `ProjectCard`, `Hero`, cabeçalho ou rodapé por antecipação.

## 5. Aplicação dos tokens

### 5.1 Tipografia nos componentes

| Uso | Token | Motivo |
|---|---|---|
| Rótulo de `Button` e `Link` com aparência de botão | `type.body.md` | Texto essencial; mínimo de `0.875rem` (tokens, seção 6.3) |
| Texto digitado em `TextField` e `TextArea` | `type.body.md` | Leitura confortável; `1rem` evita zoom automático em navegadores móveis |
| Rótulo de campo, ajuda e mensagem de erro | `type.body.sm` | Essencial e no mínimo permitido (`0.875rem`) |
| Metadados curtos, não essenciais | `type.label.md` | `0.8125rem` fica abaixo do mínimo para texto essencial; não usar em rótulos de controle, erros ou instruções |
| Títulos | `type.display.*`, `type.heading.*` (serif) | Apenas hierarquia editorial; o nível do heading é semântico e independe do tamanho |

### 5.2 Ações

Todos os controles usam `font.family.sans`, `radius.sm` (tokens, seção 8.1), `shadow.none` e, quando têm borda, `border.width.default`.

| Padrão / variante | Fundo | Texto | Borda | Hover (ponteiro fino) |
|---|---|---|---|---|
| `Button primary` | `color.action.primary` | `color.text.inverse` | nenhuma | Fundo `color.surface.inverse` (DS03-01, aprovado) |
| `Button secondary` | transparente | `color.text.primary` | `color.border.strong` | Borda e texto em `color.action.primary` |
| `Button quiet` | transparente | `color.text.primary` | nenhuma | Sublinhado do rótulo |
| `Link inline` | — | `color.action.primary`, sempre sublinhado | — | Sublinhado mais evidente; a cor nunca é o único sinal |
| `Link standalone` | — | `color.text.primary` | — | Sublinhado; contexto (lista, navegação) identifica o link |
| `IconButton` | transparente | ícone em `color.text.primary` | nenhuma | Ícone em `color.action.primary` |

Em `Section inverse`, as ações usam `color.text.inverse` para texto, ícone e borda, e o foco usa `color.focus.ring-inverse`. `color.action.primary` e `color.action.secondary` não são usados sobre `color.surface.inverse` (contraste 2,21:1 e 2,04:1; seção 10).

### 5.3 Campos

| Elemento | Token |
|---|---|
| Fundo do campo | `color.surface.raised` |
| Borda do campo | `border.width.default` em `color.border.strong` (5,49:1 sobre `surface.raised`; `color.border.subtle` não delimita campo, 1,45:1) |
| Texto digitado e rótulo | `color.text.primary` |
| Ajuda e placeholder | `color.text.secondary` |
| Erro: borda e mensagem | `color.status.danger`, sempre com texto |
| Marca de `Checkbox`/`Radio` selecionado | `color.action.primary` com forma (visto ou ponto), não só cor |
| Radius | `radius.sm` em campos e `Checkbox`; `radius.full` em `Radio` |
| Espaço entre rótulo, campo e ajuda | `space.2` |
| Espaço entre campos | `space.6` |

### 5.4 Layout

| Padrão | Tokens |
|---|---|
| `Container` | `layout.page-gutter` nas laterais; largura máxima `layout.content-max` ou `layout.reading-max` |
| `Section` | `layout.section-space` vertical; fundo `color.surface.canvas`, `color.surface.subtle` ou `color.surface.inverse`; texto `color.text.primary` ou, em `inverse`, `color.text.inverse` |
| `Grid` | `layout.grid.columns.mobile` / `.tablet` / `.desktop`; `layout.grid.gap`; 4 colunas abaixo de `breakpoint.md`, 8 entre `breakpoint.md` e `breakpoint.lg`, 12 a partir de `breakpoint.lg` (DS03-04, aprovado) |
| Camadas | `SkipLink` visível usa `z.system`; demais camadas seguem a tabela de z-index dos tokens, sem valores ad hoc |

Qual superfície cada seção usa é decisão da Etapa 04.

## 6. Estados e interação

| Estado | Aplica-se a | Regra visual e semântica |
|---|---|---|
| Padrão | Todos | Aparência da seção 5; sem movimento contínuo |
| Hover | Controles, com ponteiro fino | Mudança da seção 5.2; nunca é o único feedback nem o único meio de descobrir uma ação |
| Focus-visible | Todos os interativos | Contorno de `focus.ring.width` em `color.focus.ring`, `radius.xs`, afastado do controle por `focus.ring.offset`; sobre `color.surface.inverse`, cor `color.focus.ring-inverse` (TC-01, TC-02). Nunca remover o contorno sem substituto visível |
| Active | `Button`, `IconButton`, `Link` com aparência de botão | Mudança breve, igual ao hover; não representa estado persistente (não há botão de alternância no inventário) |
| Disabled | `Button`, campos | Atributo nativo `disabled`; fundo `color.surface.subtle`, texto `color.text.secondary`, sem hover. Preferir manter o botão habilitado e explicar o erro a desabilitá-lo sem explicação |
| Loading | `Button` que dispara ação assíncrona (envio do formulário) | **Estado**, não variante: mantém o rótulo acessível, impede ativação duplicada e anuncia o andamento; o resultado é comunicado por mensagem de status |
| Invalid | Campos | Borda e mensagem em `color.status.danger`, texto explicando como corrigir, associação programática e estado inválido exposto à tecnologia assistiva |
| Checked | `Checkbox`, `Radio` | Forma visível (visto, ponto) além da cor |
| Indeterminate | `Checkbox` agregado | Só para seleção parcial real |

Transições de estado: `motion.duration.fast` com `motion.ease.standard`; `motion.duration.instant` para resposta ao toque. Sob reduced motion, duração `0ms`: o estado final aparece imediatamente e o feedback continua por cor, borda ou forma (tokens, seção 11.2; D16).

## 7. Acessibilidade

Base: WCAG 2.2 AA (contexto mestre, seção 27) e as regras de contraste dos tokens (seção 5.3).

### 7.1 Semântica e teclado

- Elemento nativo correspondente: `<button>` para ação, `<a href>` para navegação, controles de formulário nativos. `Button` declara `type` (`button`, `submit` ou `reset`).
- Ordem de tabulação segue a ordem visual; nada recebe foco sem ser interativo.
- Todo controle funciona por teclado (Enter/Espaço conforme o elemento nativo) e tem nome acessível. `IconButton` exige rótulo acessível; tooltip não substitui o nome.
- O foco não se move de forma inesperada. Diálogo, menu ou lightbox, se a Etapa 04 os criar, terão regras de foco especificadas junto deles.

### 7.2 Foco e contraste

- Contorno de foco com contraste mínimo de 3:1 contra a cor adjacente (WCAG 1.4.11). `color.focus.ring` atende sobre `canvas`, `subtle` e `raised` (6,12:1 a 7,23:1), mas **não** sobre `surface.inverse` (2,21:1). Nessa superfície, usar `color.focus.ring-inverse` (14,75:1; TC-01).
- Texto normal, 4,5:1; texto grande e limites essenciais de componente, 3:1. Pares conferidos na seção 10.
- Cor nunca é o único indicador de estado, link ou erro.

### 7.3 Toque e tamanho de alvo

- Mínimo obrigatório: alvo de 24 × 24 px CSS ou espaçamento equivalente (WCAG 2.2, critério 2.5.8).
- Regra do projeto: altura mínima de `space.12` (`3rem`, 48 px) para controles, também na área de toque de `IconButton`, `Checkbox` e `Radio` (incluindo o rótulo clicável). DS03-02, aprovado.
- Links dentro de texto corrido seguem a exceção de alvo em linha do critério 2.5.8.

### 7.4 Formulários

- Rótulo visível e persistente para cada campo; placeholder só como exemplo curto.
- Campo obrigatório indicado em texto (por exemplo, "obrigatório"), não só por asterisco ou cor.
- Atributo `autocomplete` adequado em campos de dados pessoais (WCAG 1.3.5).
- Validação no envio, não a cada tecla. Com erros, levar o foco ao primeiro campo inválido (ou a um resumo de erros, se houver mais de um) e explicar como corrigir.
- Resultado do envio (sucesso ou falha) anunciado por região de status, com `color.status.success` ou `color.status.danger` acompanhados de texto.

### 7.5 Movimento

- Respeitar reduced motion em todos os estados (seção 6). Nenhum estado funcional depende de animação.
- Componentes base não têm animação de entrada, parallax ou movimento contínuo.

### 7.6 Texto de ações

- Rótulos de botões e links descrevem a ação ou o destino; evitar "clique aqui" e rótulos vagos. O texto em si é definido na Etapa 04.

## 8. Guidelines visuais

- Fotografia, material, proporção e composição dos projetos fornecem o impacto visual; a interface fica discreta.
- Imagens: `radius.none` e `shadow.none`; texto alternativo descreve o projeto, não "imagem de"; imagens decorativas têm `alt` vazio.
- Texto sobre fotografia: só com superfície opaca (`color.surface.canvas` ou `color.surface.inverse`) enquanto não houver token de scrim (TC-03, adiado para a Etapa 04 e criado só se ela pedir). *Acréscimo de 2026-11-30 (G4): TC-03 não criado; a Etapa 04 não tem texto sobre fotografia (seção 17).*
- Divisores e separações: `color.border.subtle`; não converter conteúdo editorial em cartões por padrão; `shadow.subtle` e `shadow.overlay` só nos usos da tabela de shadows dos tokens.
- Serif apenas em hierarquia editorial; interface e leitura longa em sans-serif.
- Proibidos valores de cor, espaçamento, radius, sombra, z-index e duração fora dos tokens.
- Alinhamento, escala e contraste consistentes, sem exigir simetria em toda composição.
- Motion em controles só como feedback curto; motion narrativo é da Etapa 05.
- Conteúdo, ordem de seções e mensagens de marca não fazem parte desta especificação.

## 9. Responsividade

- Mobile-first, com os breakpoints da Etapa 02 como ponto de partida; ajustar ao conteúdo, não a modelos de dispositivo.
- Reorganizar estrutura em telas estreitas sem remover conteúdo essencial e sem depender de hover.
- `Grid` muda o número de colunas (4, 8, 12); gutter, gap e ritmo continuam vindo dos tokens.
- Botões, campos e rótulos permanecem legíveis e acionáveis em viewport estreito e com zoom de 200%; botões podem ocupar a largura do `Container` em telas pequenas.
- O sistema tem **um único tema** (claro). Blocos escuros usam `color.surface.inverse` e as regras de superfície inversa das seções 5.2 e 7.2; não há modo escuro nos tokens aprovados.

## 10. Contraste verificado

Calculado com a fórmula de luminância relativa da WCAG 2.2 sobre os valores aprovados em `design-tokens.md` (seção 5.1).

| Primeiro plano | Fundo | Razão | Uso | Resultado |
|---|---|---|---|---|
| `text.primary` (`#22221F`) | `surface.canvas` (`#F7F6F2`) | 14,75:1 | Texto principal | Passa AA |
| `text.secondary` (`#6B6962`) | `surface.canvas` | 5,08:1 | Ajuda, placeholder | Passa AA |
| `text.secondary` | `surface.subtle` (`#EEECE6`) | 4,65:1 | Texto de botão desabilitado | Passa AA (margem pequena) |
| `text.inverse` (`#F7F6F2`) | `action.primary` (`#70503D`) | 6,69:1 | `Button primary` | Passa AA |
| `text.inverse` | `surface.inverse` (`#22221F`) | 14,75:1 | Texto e hover de `primary` | Passa AA |
| `action.primary` / `focus.ring` | `surface.canvas` | 6,69:1 | Link, foco | Passa |
| `focus.ring` | `surface.raised` (`#FFFFFF`) | 7,23:1 | Foco em campo | Passa |
| `focus.ring` | `surface.subtle` | 6,12:1 | Foco em seção alternada | Passa |
| `border.strong` (`#6B6962`) | `surface.raised` | 5,49:1 | Borda de campo | Passa 3:1 |
| `border.subtle` (`#D9D6CE`) | `surface.raised` | 1,45:1 | Divisor | Não serve como limite de controle |
| `status.danger` (`#8C3D34`) | `surface.raised` | 7,41:1 | Erro em campo | Passa AA |
| `status.success` (`#365B45`) | `surface.canvas` | 7,09:1 | Mensagem de sucesso | Passa AA |
| `status.warning` (`#79521F`) | `surface.canvas` | 6,39:1 | Aviso | Passa AA |
| `action.secondary` (`#46564A`) | `surface.canvas` | 7,22:1 | Detalhe de marca | Passa AA |
| `focus.ring` / `action.primary` | `surface.inverse` | 2,21:1 | Foco ou link em bloco escuro | **Reprova**: não usar; ver seção 5.2 |
| `focus.ring-inverse` (`#F7F6F2`) | `surface.inverse` | 14,75:1 | Foco em bloco escuro (TC-01) | Passa 3:1 |
| `action.secondary` | `surface.inverse` | 2,04:1 | — | **Reprova**: não usar |

## 11. Propostas e decisões do usuário

Respostas do usuário em 2026-11-14, registradas em `claude/governance/APPROVED_DECISIONS.md`:

| ID | Resultado |
|---|---|
| DS03-01 a DS03-04 | Aprovados como recomendados |
| TC-01, TC-02 | Aprovados; incorporados a `design-tokens.md` versão 1.1 (seções 5.2, 8.3 e 16) como acréscimo ao baseline G2 |
| TC-03 | Adiado para a Etapa 04, como proposto |

As tabelas abaixo mantêm as propostas como foram submetidas na versão 0.2.

### 11.1 Decisões de uso (sem mudança de token)

| ID | Proposta | Recomendação e motivo | Alternativa |
|---|---|---|---|
| DS03-01 | Hover de `Button primary` | Fundo `color.surface.inverse`: usa token aprovado, contraste 14,75:1 e mudança perceptível sem novo valor | Novo primitivo de argila mais escuro, via proposta de token |
| DS03-02 | Altura mínima de controles | `space.12` (48 px): atende com folga o 24 px obrigatório e o alvo confortável de toque | `space.10` (40 px), mais compacto; ainda acima do mínimo AA |
| DS03-03 | Inventário enxuto | Aprovar a seção 4 com as classificações confirmado / feature-local / condicional, a remoção de tamanhos e de `Stack` | Manter tamanhos `sm`/`lg` só se o usuário antever uso concreto |
| DS03-04 | Troca de colunas do `Grid` | 4 colunas abaixo de `breakpoint.md`, 8 entre `md` e `lg`, 12 a partir de `breakpoint.lg` | Validar com conteúdo real e mover para `breakpoint.sm`/`xl` se a composição pedir |

### 11.2 Propostas de mudança de token (TC)

Registradas sem alterar `design-tokens.md`. Se aprovadas pelo usuário, entram como acréscimo ao baseline G2 com o registro correspondente em `APPROVED_DECISIONS.md`.

| ID | Lacuna | Proposta | Motivo |
|---|---|---|---|
| TC-01 | Foco em superfície inversa reprova (2,21:1) | Semântico `color.focus.ring-inverse` → `neutral.50` (14,75:1 sobre `surface.inverse`) | WCAG 1.4.11; sem ele, blocos escuros não podem conter controles |
| TC-02 | Não há tokens de largura de borda nem de anel de foco | `border.width.default` = `1px`; `focus.ring.width` = `2px`; `focus.ring.offset` = `2px` | Evitar valores literais em bordas e foco na Etapa 07 |
| TC-03 | Não há token de scrim/opacidade | Criar somente se a Etapa 04 exigir texto sobre fotografia | Evitar token sem uso; até lá, superfície opaca (seção 8) |

## 12. Critérios de aceite

Cada item pode ser verificado lendo este documento. Marcação da conferência documental de 2026-11-14, versão 0.3:

- [x] Todo item do inventário (seção 4) tem papel, variantes justificadas e classificação confirmado / feature-local / condicional.
- [x] Nenhuma variante sem uso descrito; nenhuma duplicação entre `Button`, `Link` e `IconButton`.
- [x] Toda primitiva interativa tem os estados aplicáveis da seção 6, incluindo foco, desabilitado e, quando houver, carregando e inválido.
- [x] Toda regra visual cita token do baseline (G2 e acréscimos TC-01 e TC-02); nenhum valor novo. *Conferido comparando os nomes de token citados com `design-tokens.md` versão 1.1.*
- [x] Os pares de cor usados têm contraste conferido (seção 10); os que reprovam têm restrição de uso ou token aprovado.
- [x] Teclado, foco, alvo de toque, formulários e reduced motion têm regras objetivas (seção 7).
- [x] As camadas `primitives/`, `layout/` e `shared/` e a regra de promoção seguem o ADR-015.
- [x] Nada define jornada, ordem de seções, conteúdo, animação narrativa, 3D ou código.
- [x] DS03-01 a DS03-04 e TC-01 a TC-03 decididos pelo usuário (seção 11).
- [x] O usuário aprova a coerência visual no gate da Etapa 03. *Aceito em 2026-11-14 (G3; seção 16).*

## 13. Dossiê do gate de coerência visual

Submetido ao usuário em 2026-11-14 para decisão do gate. Roadmap: "Coerência visual aprovada".

| Objetivo do roadmap | Onde está | Situação |
|---|---|---|
| Componentes base | Seção 4 (inventário e classificações) | Decidido em DS03-03 |
| Variantes | Seções 4.1 a 4.3 e 5 | Uma variante por propósito; tamanho único |
| Estados | Seção 6 | Completo para cada primitiva interativa |
| Guidelines | Seções 5, 7, 8 e 9 | Tokens por componente, acessibilidade, guidelines visuais e responsividade |

Conformidade:

- Tokens: somente baseline G2 e acréscimos TC-01 e TC-02 aprovados; nenhum valor novo (seção 12).
- Arquitetura: camadas e regra de promoção do ADR-015 respeitadas; componentes compartilhados presentacionais, sem GSAP (D16).
- Acessibilidade: WCAG 2.2 AA; contrastes conferidos na seção 10; alvo de toque de 48 px (DS03-02).
- Limites: nada da Etapa 04 (jornada, seções, conteúdo), 05 (motion narrativo), 06 (3D) ou 07 (código, CSS).

Pendências que **não** bloqueiam o gate, por pertencerem a outras etapas:

- Itens condicionais (`IconButton`, `SkipLink`, `Checkbox`, `Radio`) e TC-03: confirmados ou retirados na Etapa 04.
- Revisão com fotografias e conteúdo reais: os materiais não estão no workspace (limitação já aceita no G2).
- Validação visual em tela: só possível na implementação (Etapa 07).

Decisão do usuário em 2026-11-14: **ACEITO** (seção 16).

## 14. Decisões que pertencem a outras etapas

- Composições compartilhadas, cabeçalho, rodapé, menu, lightbox e o conteúdo do formulário: Etapa 04. Quando definidos, confirmam ou retiram os itens condicionais.
- Comportamento de animações narrativas: Etapa 05.
- Interação com cenas 3D: Etapa 06.
- Implementação, APIs finais, biblioteca de ícones, nomes de props e estilos: Etapa 07.

## 15. Histórico do documento

| Versão | Data | Alterações |
|---|---|---|
| 0.1 | 2026-11-13 | Proposta inicial: inventário, variantes, estados e guidelines. |
| 0.2 | 2026-11-14 | Revisão de coerência: classificação dos itens pela regra de promoção do ADR-015; remoção de tamanhos `sm`/`lg`, da variante `secondary` de `IconButton` e de `Stack`; `loading` tratado como estado; mapeamento de tokens por componente; tipografia de controles alinhada ao mínimo de `0.875rem`; tabela de contraste com a reprovação do foco em superfície inversa; regras de alvo de toque, formulários e `SkipLink`; remoção da menção a modo escuro; propostas DS03-01 a DS03-04 e TC-01 a TC-03; critérios de aceite verificáveis; referências cruzadas. |
| 0.3 | 2026-11-14 | Registradas as decisões do usuário: DS03-01 a DS03-04 aprovados, TC-01 e TC-02 aprovados e incorporados aos tokens (versão 1.1), TC-03 adiado. Regras de foco, borda, alvo de toque e grade passam a citar os tokens aprovados. Critérios de aceite conferidos; dossiê do gate na seção 13. |
| 1.0 | 2026-11-14 | Gate de coerência visual aceito pelo usuário (G3). Conteúdo da versão 0.3 aprovado sem ajustes; registro na seção 16. |
| 1.1 | 2026-11-30 | Acréscimo ao baseline G3 pelo aceite G4: classificação dos itens condicionais atualizada nas seções 4.1 e 4.2 (`SkipLink` e `Radio` confirmados; `IconButton` e `Checkbox` retirados); nota sobre TC-03 não criado na seção 8; nova seção 17. Nada aprovado em G3 foi alterado além da classificação dos itens condicionais. |
| 1.2 | 2026-12-12 | Acréscimo ao baseline G3 aprovado pelo usuário na Etapa 07 (IM07-36, Incremento 07.2): raio do anel de foco, registrado na seção 17. A seção 6 não foi reescrita. |
| 1.3 | 2026-12-16 | Acréscimo aprovado pelo usuário na Etapa 07 (IM07-60, Incremento 07.3a): sistema da marca, registrado na seção 17 (linha da tabela e seção 17.1). Nenhuma seção aprovada foi reescrita; nenhum token novo. |
| 1.4 | 2026-12-17 | Acréscimo da primitiva de imagem na seção 17.2 (IM07-72, IM07-73, IM07-76, IM07-77 e IM07-79), sem novos tokens ou alteração da marca. |

## 16. Registro do aceite do gate

**Estado: ACEITO em 2026-11-14.** A Etapa 03 está concluída e a Etapa 04 está liberada.

| Campo | Valor |
|---|---|
| Aprovador | Usuário, proprietário do projeto |
| Data | 2026-11-14 |
| Resultado | ACEITO, sem ressalvas nem ajustes solicitados |
| Escopo | Versão 0.3 promovida a 1.0: inventário, variantes, estados e guidelines das seções 3 a 10; decisões DS03-01 a DS03-04, TC-01 e TC-02 |
| Segue para a Etapa 04 | Confirmar ou retirar os itens condicionais (`IconButton`, `SkipLink`, `Checkbox`, `Radio`); decidir TC-03 (scrim) |
| Limite | A aprovação especifica o Design System; não autoriza componentes React nem CSS, que permanecem na Etapa 07 |

## 17. Acréscimos ao baseline G3

Acréscimo registrado no aceite do gate da Etapa 04 (G4, 2026-11-30), a partir da decisão UX04-13 (`docs/deliverables/stage-04-ux-architecture/ux-architecture.md`, seção 12). Resolve os itens que o registro G3 (seção 16) enviou à Etapa 04. Não altera variantes, estados, tokens nem regras aprovadas em G3. A linha "Raio do anel de foco" (2026-12-12) foi acrescentada depois, na Etapa 07 (IM07-36, `claude/governance/APPROVED_DECISIONS.md`), e é a única que ajusta uma regra aprovada em G3 (seção 6), sem reescrevê-la. A linha "Sistema da marca" (2026-12-16, IM07-60) também é da Etapa 07; acrescenta a marca ao sistema, sem alterar componente, variante, token ou regra aprovada.

| Item | Data | Resultado | Motivo (Etapa 04) |
|---|---|---|---|
| `SkipLink` | 2026-11-30 | Confirmado | Há cabeçalho persistente com navegação (UX04-05) |
| `Radio` | 2026-11-30 | Confirmado, feature-local (`contact`) | Tipo de projeto, prazo e faixa de investimento são escolhas únicas (UX04-08) |
| `IconButton` | 2026-11-30 | Retirado; sai do inventário | Menu com rótulo de texto (UX04-06); sem lightbox (UX04-04) |
| `Checkbox` | 2026-11-30 | Retirado; sai do inventário | Aviso de privacidade sem checkbox; nenhum campo de escolha independente |
| TC-03 (scrim) | 2026-11-30 | Não criado | Nenhum texto sobre fotografia (UX04-12); menu em superfície opaca. Volta a ser avaliado só com nova proposta TC nas Etapas 05 ou 06 |
| Raio do anel de foco | 2026-12-12 | O contorno de foco segue o raio do próprio controle (`radius.sm` no `Button`) no lugar do `radius.xs` da seção 6, que não é reescrita. Aprovado pelo usuário na Etapa 07 (IM07-36) | Motivo (Etapa 07, não Etapa 04): o foco é desenhado com `outline`, que segue o raio do elemento e continua visível em modo de alto contraste, ao contrário de `box-shadow`; o `outline` não tem raio próprio |
| Sistema da marca | 2026-12-16 | Símbolo "planta áurea" e três versões (principal, secundária, símbolo), cada uma para fundo claro e escuro; detalhe na seção 17.1. Aprovado pelo usuário na Etapa 07 (IM07-60); fecha o C-03 | Motivo (Etapa 07, não Etapa 04): a marca foi aprovada pelo usuário fora do repositório e passa a ser usada no cabeçalho, no rodapé e no favicon |

As regras já escritas para `IconButton` e `Checkbox` nas demais seções (por exemplo, alvo de toque em DS03-02) ficam sem aplicação enquanto esses itens estiverem fora do inventário. Um item retirado volta somente com uso demonstrado e proposta registrada (seção 4.1). Registro: `claude/governance/APPROVED_DECISIONS.md` (UX04-13 e G4).

### 17.1 Sistema da marca (IM07-60, 2026-12-16)

Acréscimo da Etapa 07. Registro: `claude/governance/APPROVED_DECISIONS.md` (IM07-60); material de entrada: `docs/deliverables/stage-07-implementation/passagem-marca.md`.

**Símbolo — planta áurea.** Retângulo áureo (1 : 1,618) dividido em quadrados sucessivos, como uma planta baixa em que cada cômodo é um quadrado; a espiral áurea atravessa os cômodos como circulação e termina numa semente.

| Versão | Arranjo | Uso | Arquivos (`public/brand/`) |
|---|---|---|---|
| Principal | Horizontal: símbolo + `STUDIO ARCH` numa linha | Primeira escolha: cabeçalho do site, assinatura de e-mail, documentos, apresentações | `studio-arch-principal.svg`, `studio-arch-principal-inverso.svg` |
| Secundária | Empilhada: símbolo + `STUDIO` pequeno sobre `ARCH` grande | Quando a principal não cabe bem: rodapé, seção Estúdio, avatar, capa do portfólio, impressos | `studio-arch-secundaria.svg`, `studio-arch-secundaria-inverso.svg` |
| Símbolo | Só a planta áurea | Favicon (`src/app/icon.svg`), ícone de aplicativo, avatares pequenos | `studio-arch-simbolo.svg`, `studio-arch-simbolo-inverso.svg` |

- **Tipografia:** Source Sans 3, caixa alta; STUDIO em peso 400, ARCH em 600 (pesos já existentes). Espaçamento entre letras: principal 0,18em; secundária 0,32em no rótulo e 0,08em em ARCH. Nos arquivos, o texto está em contorno.
- **Cores (tokens existentes, nenhum TC):** fundo claro — símbolo e ARCH em `neutral.900`, STUDIO em `color.text.secondary` (`neutral.600`), espiral e semente em `earth.700`; fundo escuro (`color.surface.inverse`) — símbolo e ARCH em `color.text.inverse`, STUDIO em `neutral.400`. Argila nunca sobre o escuro (2,21:1).
- **Área de proteção:** altura do símbolo ÷ φ em todos os lados, medida **entre a marca e outros elementos**; a margem da página (`layout.page-gutter`) é a borda do layout.
- **Espaço entre símbolo e texto:** altura do símbolo ÷ φ².
- **Tamanho mínimo:** principal 140 px de largura; secundária 200 px. Abaixo disso, só o símbolo.
- **Não:** distorcer, girar ou recolorir; aplicar sobre foto sem superfície opaca; trocar fonte, peso ou caixa; misturar com variantes descartadas.
- **No site:** cabeçalho com a principal, link para a página inicial; rodapé com a secundária inversa sobre `Section inverse`; favicon com o símbolo claro. Imagens por arquivo (não inline), com `alt` igual ao nome do escritório e dimensões explícitas. Nenhum componente ou variante nova.
- **Cor literal:** os SVGs de marca são a única exceção à proibição de cor literal da IM07-27; as cores deles são verificadas contra os primitivos por teste.
- **Limitação aceita:** a 16 px, o favicon só mostra a silhueta, e o traço escuro quase some em abas escuras. A versão para tamanhos pequenos e o `apple-icon` (PNG) estão pendentes.

### 17.2 Imagens de arquitetura (07.3b)

**Nota de revisão de 2026-12-17 (IM07-72, IM07-73, IM07-76, IM07-77 e IM07-79).** Acrescenta-se ao inventário da seção 4 a primitiva `ArchitecturalImage` em `components/primitives/`. Ela usa `next/image` com abordagem Server First e recebe os dados da composição. Não busca conteúdo, não conhece features e não incorpora GSAP, Three.js ou animações narrativas.

- Reservar a proporção intrínseca e preservar o enquadramento sempre que possível. Em caso de falha, manter a área, o texto e os links acessíveis. Para conteúdo pendente, usar superfície neutra e marcador visível.
- Usar a grade e os tokens existentes para largura completa, metade e dois terços. Ajustar `sizes` à largura efetiva. Manter as imagens sem sombra, moldura ou arredondamento.
- Descrever espaço, materiais e luz no texto alternativo das imagens informativas. Usar `alt=""` nas decorativas. O título dá nome ao link do projeto. Legendas e créditos ficam sobre superfície opaca, separados da imagem (UX04-12).
- Reservar o `preload` explícito para no máximo uma imagem editorial por página, quando houver candidata clara a LCP. Preservar o carregamento da marca da seção 17.1.
